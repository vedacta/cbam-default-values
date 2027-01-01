import csv
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
try:  # the installed package when there is one, else the source tree
    import cbam_default_values as cbam
except ImportError:
    sys.path.insert(0, str(ROOT / "python" / "src"))
    import cbam_default_values as cbam


class PackageTests(unittest.TestCase):
    def test_data_copies_are_byte_identical(self):
        packaged = ROOT / "python" / "src" / "cbam_default_values" / "data"
        for name in ("default-values.json", "default-values.csv", "default-values-2027.csv", "benchmarks.json", "uk-default-values.json", "uk-default-values.csv"):
            self.assertEqual((ROOT / name).read_bytes(), (packaged / name).read_bytes())

    def test_exact_lookup(self):
        row = cbam.default_value("Albania", "25232900")
        self.assertIsNotNone(row)
        self.assertEqual(row["cn"], "25232900")
        with (ROOT / "default-values.csv").open(encoding="utf-8", newline="") as f:
            expected = next(r for r in csv.DictReader(f) if r["table"] == "Albania" and r["cn"] == "25232900")
        self.assertEqual(row["description"], expected["description"])

    def test_spaced_code(self):
        self.assertEqual(cbam.default_value("Albania", "2523 29 00"), cbam.default_value("Albania", "25232900"))

    def test_unknown_country(self):
        self.assertIsNone(cbam.default_value("Atlantis", "25232900"))

    def test_short_code(self):
        self.assertIsNone(cbam.default_value("Albania", "2523"))

    def test_invalid_code(self):
        with self.assertRaises(ValueError):
            cbam.default_value("Albania", "2523-29-00")

    def test_country_count_matches_csv(self):
        with (ROOT / "default-values.csv").open(encoding="utf-8", newline="") as f:
            distinct = {row["table"] for row in csv.DictReader(f)}
        self.assertEqual(len(cbam.countries()), len(distinct))

class ImportYearTests(unittest.TestCase):
    def test_amended_rows_require_the_import_year(self):
        self.assertIsNone(cbam.default_value("Türkiye", "25232900"))
        self.assertIsNone(cbam.default_value("Türkiye", "25232900", 2026))
        self.assertEqual(cbam.default_value("Türkiye", "25232900", 2027)["total"], .885)
        self.assertEqual(cbam.default_value("Egypt", "72061000", 2027)["total"], .102)
        self.assertIsNone(cbam.default_value("Egypt", "72061000", 2026))
        self.assertEqual(cbam.default_value("India", "731815", 2027), cbam.default_value("India", "731815", 2026))
        for year in (2025, 2035, 2026.5, "2027", None, True):
            with self.assertRaises(ValueError):
                cbam.default_value("Türkiye", "25232900", year)


    def test_every_row_uses_its_import_year(self):
        data = cbam.load()
        for year in (2026, 2027, 2028):
            tables = {**data["tables"], **(data["tablesFrom2027"] if year >= 2027 else {})}
            for country, rows in tables.items():
                for row in rows:
                    self.assertEqual(cbam.default_value(country, row["cn"], year), row)


if __name__ == "__main__":
    unittest.main()
