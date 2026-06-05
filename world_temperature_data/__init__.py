"""world-temperature-data -- monthly mean air temperature for 270 cities.

Mean monthly and annual near-surface air temperature (degrees Celsius) derived
from CHELSA v2.1 climatological normals (1981-2010). Licensed CC-BY-4.0.
Methodology and interactive map: https://georank.place/temperature-map
"""
from __future__ import annotations

import csv
from importlib.resources import files

__version__ = "0.1.0"
__all__ = ["cities", "by_city", "by_country", "CityTemperature"]

MONTHS = ["jan", "feb", "mar", "apr", "may", "jun",
          "jul", "aug", "sep", "oct", "nov", "dec"]


class CityTemperature(dict):
    """A city's temperature record. Behaves as a dict; attributes also work."""

    __getattr__ = dict.get


def _load():
    raw = files(__package__).joinpath("world-temperature.csv").read_text(encoding="utf-8")
    rows = []
    for r in csv.DictReader(raw.splitlines()):
        rows.append(
            CityTemperature(
                city=r["city"],
                country_iso2=r["country_iso2"],
                lat=float(r["lat"]),
                lon=float(r["lon"]),
                monthly={m: float(r[f"{m}_c"]) for m in MONTHS},
                annual_c=float(r["annual_c"]),
                warmest_month=r["warmest_month"],
                coldest_month=r["coldest_month"],
                source=r["source"],
            )
        )
    return rows


_DATA = _load()


def cities():
    """Return all 270 city records as a list."""
    return list(_DATA)


def by_city(name, country_iso2=None):
    """Find a city by name (case-insensitive), optionally disambiguated by ISO-3166 alpha-2."""
    n = str(name).lower()
    c = str(country_iso2).upper() if country_iso2 else None
    for r in _DATA:
        if r["city"].lower() == n and (c is None or r["country_iso2"] == c):
            return r
    return None


def by_country(country_iso2):
    """Return all cities in a country, by ISO-3166 alpha-2 code."""
    c = str(country_iso2).upper()
    return [r for r in _DATA if r["country_iso2"] == c]
