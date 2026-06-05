import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CSV_PATH = fileURLToPath(
  new URL("./world_temperature_data/world-temperature.csv", import.meta.url),
);

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun",
  "jul", "aug", "sep", "oct", "nov", "dec"];

function parseLine(line) {
  // No quoted fields in this dataset, but stay safe.
  return line.split(",");
}

function load() {
  const text = readFileSync(CSV_PATH, "utf-8").trim();
  const [, ...rows] = text.split("\n");
  return rows.filter(Boolean).map((line) => {
    const f = parseLine(line);
    const monthly = {};
    MONTHS.forEach((m, i) => {
      monthly[m] = Number(f[4 + i]);
    });
    return {
      city: f[0],
      countryIso2: f[1],
      lat: Number(f[2]),
      lon: Number(f[3]),
      monthly,
      annualC: Number(f[16]),
      warmestMonth: f[17],
      coldestMonth: f[18],
      source: f[19],
    };
  });
}

const DATA = load();

/** All 270 cities. */
export function cities() {
  return DATA.slice();
}

/** Find a city by name (case-insensitive), optionally disambiguated by ISO-3166 alpha-2. */
export function byCity(name, countryIso2) {
  const n = String(name).toLowerCase();
  const c = countryIso2 ? String(countryIso2).toUpperCase() : null;
  return (
    DATA.find(
      (r) => r.city.toLowerCase() === n && (c === null || r.countryIso2 === c),
    ) || null
  );
}

/** All cities in a country, by ISO-3166 alpha-2 code. */
export function byCountry(countryIso2) {
  const c = String(countryIso2).toUpperCase();
  return DATA.filter((r) => r.countryIso2 === c);
}

export default { cities, byCity, byCountry };
