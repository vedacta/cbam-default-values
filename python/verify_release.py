"""Offline release gate: exact captured live hashes, every CSV/JSON row, optional source checkout."""
import csv
import hashlib
import json
import sys
from pathlib import Path
from decimal import Decimal

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / "release-source.json").read_text())
def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))
def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def check_csv(path, tables):
    columns = ["table", "cn", "description", "sector", "direct", "indirect", "total", "route"]
    expected = {(k, r["cn"]): r for k, rows in tables.items() for r in rows}
    assert len(expected) == sum(map(len, tables.values()))
    with path.open(encoding="utf-8", newline="") as stream:
        reader = csv.DictReader(stream)
        assert reader.fieldnames == columns
        count = 0
        for row in reader:
            original = expected.pop((row["table"], row["cn"]))
            for field in columns[1:]:
                if field in ("direct", "indirect", "total"):
                    assert (None if row[field] == "" else Decimal(row[field])) == (None if original[field] is None else Decimal(str(original[field])))
                else:
                    assert row[field] == (original[field] or "")
            count += 1
    assert not expected
    return count

for name, expected in MANIFEST["files"].items():
    for dir in (ROOT, ROOT / "js/data", ROOT / "python/src/cbam_default_values/data"):
        assert digest(dir / name) == expected, (dir, name)
data = read_json(ROOT / "default-values.json")
base = data["tables"]
amended = data["tablesFrom2027"]
assert set(amended) == {"Türkiye", "Egypt"}
assert check_csv(ROOT / "default-values.csv", base) == 11170
assert check_csv(ROOT / "default-values-2027.csv", {**base, **amended}) == 11369
bench = read_json(ROOT / "benchmarks.json")
assert len({(r["cn"], r["row"]) for r in bench["rows"]}) == len(bench["rows"]) == 1804
uk = read_json(ROOT / "uk-default-values.json")
with (ROOT / "uk-default-values.csv").open(encoding="utf-8", newline="") as f:
    rows = list(csv.DictReader(f))
assert len({r["cn"] for r in rows}) == len(rows) == len(uk["values"]) == 570
assert (uk["status"], uk["from"], uk["to"]) == ("official", "2027-01-01", "2028-12-31")
assert set(uk["descriptions"]) == set(uk["values"])
source_uk_path = ROOT / "sources/uk-default-values.json"
assert digest(source_uk_path) == MANIFEST["ukSourceSha256"]
assert hashlib.sha1(f"blob {source_uk_path.stat().st_size}\0".encode() + source_uk_path.read_bytes()).hexdigest() == MANIFEST["sourceBlobs"]["uk-default-values.json"]
assert read_json(source_uk_path) == {k: v for k, v in uk.items() if k != "descriptions"}
for r in rows:
    assert [r["value"], r["sector"]] == uk["values"][r["cn"]]
    assert r["description"] == uk["descriptions"][r["cn"]]
    assert r["status"] == uk["status"]
for name in ("uk-default-values.csv", "uk-default-values.json"):
    copies = [digest(p / name) for p in (ROOT, ROOT / "js/data", ROOT / "python/src/cbam_default_values/data")]
    assert all(value == MANIFEST["ukFiles"][name] for value in copies)

# Optional only when the reviewed exact cbam-pack source checkout is locally available.
if len(sys.argv) == 2:
    source = Path(sys.argv[1]) / "src/data"
    import subprocess
    for name, expected in MANIFEST["sourceBlobs"].items():
        assert subprocess.check_output(["git", "hash-object", str(source / name)], text=True).strip() == expected
    def named(k, r):
        return dict(cn=k, description=r[4], sector=r[5], direct=r[0], indirect=r[1], total=r[2], route=r[3] or None)
    compact = read_json(source / "cbam-default-values.json")
    overrides = read_json(source / "cbam-default-values-2027.json")
    for k, raw in compact.items():
        name = {"OTHER": "Other countries and territories", "ANNEX_IV": "Unknown origin (Annex IV, precursors only)"}.get(k, k)
        expected = {cn: named(cn, r) for cn, r in raw.items()}
        if k == "ANNEX_IV":
            for row in expected.values():
                row["total"] = row["total"] if row["total"] is not None else row["direct"]
                row["direct"] = row["indirect"] = None
        assert expected == {r["cn"]: r for r in base[name]}, name
        if k in overrides:
            assert {**expected, **{cn: named(cn, r) for cn, r in overrides[k].items()}} == {r["cn"]: r for r in amended[name]}, name
    assert sum(map(len, overrides.values())) == 203
    bm = read_json(source / "cbam-benchmarks.json")
    expected = {(cn, i+1): dict(cn=cn, description=r[4] if r[4] is not None else rows[0][4], row=i+1, columnA=r[0], routeA=r[1], columnB=r[2], routeB=r[3]) for cn, rows in bm.items() for i, r in enumerate(rows)}
    assert expected == {(r["cn"], r["row"]): r for r in bench["rows"]}
    source_uk = read_json(source / "uk-default-values.json")
    assert (source / "uk-default-values.json").read_bytes() == source_uk_path.read_bytes()
    assert source_uk == {k:v for k,v in uk.items() if k != "descriptions"}
    print("Exact site source: 11,170 baseline + 203 amended + 1,804 benchmarks + 570 UK rows agree.")
print("All four EU live file SHA-256s, both package copies, 11,170 + 11,369 CSV rows, 1,804 benchmarks, 570 official UK rows and exact compact UK source agree.")
