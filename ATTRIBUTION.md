# Attribution & Data Sources

This dataset is a **derived product**: monthly and annual mean near-surface air
temperature per city, produced by [GeoRank.place](https://georank.place). It is
licensed **CC-BY-4.0**.

## Methodology (summary)

- **Base:** CHELSA v2.1 near-surface air temperature (`tas`), 1981–2010
  climatological normals, native ~1 km resolution.
- **Processing:** each of the 12 monthly layers is warped to a 0.05° global grid
  and converted to °C. City values are sampled at each city's coordinates (with a
  neighbour-median fallback for coastal / masked cells).
- **Derived fields:** `annual_c` is the mean of the 12 monthly normals;
  `warmest_month` / `coldest_month` are the extremes of the monthly cycle.

Full pipeline documentation lives at [georank.place/temperature-map](https://georank.place/temperature-map).

## Upstream sources

| Source | Role | License |
|--------|------|---------|
| CHELSA v2.1 (`tas`) | Monthly air-temperature normals | CC-BY 4.0 |
| GeoNames | City catalog / coordinates | CC-BY 4.0 |

## How to cite

> GeoRank.place — World Temperature Dataset (2026). Monthly mean air temperature
> per city, derived from CHELSA v2.1 (1981–2010). https://georank.place/temperature-map

CHELSA: Karger, D.N. et al. (2017/2021). *Climatologies at high resolution for the
earth's land surface areas.* Scientific Data. https://chelsa-climate.org/
