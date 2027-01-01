"""Unofficial compilation of European Commission data; Official Journal texts are binding. Data DOI: https://doi.org/10.5281/zenodo.23778086."""

import json
import re
from functools import lru_cache
from importlib.resources import files


@lru_cache(maxsize=1)
def load():
    """Return the parsed default values dataset."""
    return json.loads(files(__package__).joinpath("data/default-values.json").read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def benchmarks():
    """Return the parsed benchmarks dataset."""
    return json.loads(files(__package__).joinpath("data/benchmarks.json").read_text(encoding="utf-8"))


SOURCE = load()["source"]
NOTE = load()["note"]


def default_value(country: str, cn: str, year: int = 2026):
    """Return an exact country/CN row for the import year, or None. Omitted year means 2026."""
    if type(year) is not int or not 2026 <= year <= 2034:
        raise ValueError("Import year must be an integer from 2026 to 2034")
    code = cn.replace(" ", "")
    if not re.fullmatch(r"[0-9]+", code):
        raise ValueError("CN code may contain digits and spaces only")
    data = load()
    rows = data["tables"].get(country, [])
    if year >= 2027:
        rows = data["tablesFrom2027"].get(country, rows)
    return next((row for row in rows if row["cn"] == code), None)


def countries():
    """Return the sorted names of countries represented in the dataset."""
    return sorted(load()["tables"])


@lru_cache(maxsize=1)
def _uk_data():
    return json.loads(files(__package__).joinpath("data/uk-default-values.json").read_text(encoding="utf-8"))


def uk_default_value(cn: str):
    """Return an exact eight-digit UK row with its official notice status, or None. Value is a decimal string."""
    if not isinstance(cn, str):
        return None
    code = cn.replace(" ", "")
    if not re.fullmatch(r"[0-9]{8}", code):
        return None
    data = _uk_data()
    row = data["values"].get(code)
    if row is None:
        return None
    value, sector = row
    return dict(cn=code, description=data["descriptions"][code], value=value, sector=sector,
                **{k: data[k] for k in ("status", "source", "url", "published", "updated", "from", "to")})
