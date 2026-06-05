from world_temperature_data import cities, by_city, by_country


def test_cities_count():
    assert len(cities()) == 270


def test_by_city_lisbon():
    l = by_city("Lisbon", "PT")
    assert l is not None
    assert l["country_iso2"] == "PT"
    assert 10 < l["annual_c"] < 25
    assert l["coldest_month"] == "jan"


def test_monthly_has_twelve():
    l = by_city("Lisbon")
    assert len(l["monthly"]) == 12
    assert all(isinstance(v, float) for v in l["monthly"].values())


def test_by_city_unknown():
    assert by_city("Atlantis") is None


def test_by_country():
    es = by_country("ES")
    assert len(es) >= 1
    assert all(c["country_iso2"] == "ES" for c in es)


def test_annual_matches_monthly_mean():
    l = by_city("Lisbon")
    mean = sum(l["monthly"].values()) / 12
    assert abs(mean - l["annual_c"]) < 0.6
