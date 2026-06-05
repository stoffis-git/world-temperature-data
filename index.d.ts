export interface MonthlyTemperature {
  jan: number; feb: number; mar: number; apr: number; may: number; jun: number;
  jul: number; aug: number; sep: number; oct: number; nov: number; dec: number;
}

export interface CityTemperature {
  /** City name. */
  city: string;
  /** ISO-3166 alpha-2 country code. */
  countryIso2: string;
  /** Latitude (decimal degrees). */
  lat: number;
  /** Longitude (decimal degrees). */
  lon: number;
  /** Mean monthly air temperature in degrees Celsius. */
  monthly: MonthlyTemperature;
  /** Mean annual air temperature in degrees Celsius. */
  annualC: number;
  /** Warmest month, lowercase 3-letter (e.g. "aug"). */
  warmestMonth: string;
  /** Coldest month, lowercase 3-letter (e.g. "jan"). */
  coldestMonth: string;
  /** Data source / methodology label. */
  source: string;
}

/** All 270 cities. */
export function cities(): CityTemperature[];

/** Find a city by name (case-insensitive), optionally disambiguated by ISO-3166 alpha-2 country. */
export function byCity(name: string, countryIso2?: string): CityTemperature | null;

/** All cities in a country, by ISO-3166 alpha-2 code. */
export function byCountry(countryIso2: string): CityTemperature[];

declare const _default: {
  cities: typeof cities;
  byCity: typeof byCity;
  byCountry: typeof byCountry;
};
export default _default;
