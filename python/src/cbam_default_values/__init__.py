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


def default_value(country: str, cn: str):
    """Return an exact country and CN row, or None when no exact row exists."""
    code = cn.replace(" ", "")
    if not re.fullmatch(r"[0-9]+", code):
        raise ValueError("CN code may contain digits and spaces only")
    return next((row for row in load()["tables"].get(country, []) if row["cn"] == code), None)


def countries():
    """Return the sorted names of countries represented in the dataset."""
    return sorted(load()["tables"])
