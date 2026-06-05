import { test } from "node:test";
import assert from "node:assert/strict";
import { cities, byCity, byCountry } from "../index.mjs";

test("cities() returns 270 rows", () => {
  assert.equal(cities().length, 270);
});

test("byCity finds Lisbon, PT with monthly + annual", () => {
  const l = byCity("Lisbon", "PT");
  assert.ok(l);
  assert.equal(l.countryIso2, "PT");
  assert.equal(typeof l.monthly.jul, "number");
  assert.ok(l.annualC > 10 && l.annualC < 25);
  assert.equal(l.coldestMonth, "jan");
});

test("monthly has 12 finite months", () => {
  const l = byCity("Lisbon");
  const keys = Object.keys(l.monthly);
  assert.equal(keys.length, 12);
  assert.ok(keys.every((k) => Number.isFinite(l.monthly[k])));
});

test("byCity returns null for unknown city", () => {
  assert.equal(byCity("Atlantis"), null);
});

test("byCountry returns matching cities", () => {
  const es = byCountry("ES");
  assert.ok(es.length >= 1);
  assert.ok(es.every((c) => c.countryIso2 === "ES"));
});

test("annualC is consistent with monthly mean", () => {
  const l = byCity("Lisbon");
  const mean =
    Object.values(l.monthly).reduce((a, b) => a + b, 0) / 12;
  assert.ok(Math.abs(mean - l.annualC) < 0.6);
});
