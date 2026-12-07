import type { CountryCode, CountryInfo } from "../lib/holidayTypes";

export const COUNTRIES: Record<CountryCode, CountryInfo> = {
  US: {
    code: "US",
    slug: "us",
    name: "United States",
    flag: "🇺🇸",
    flagUrl: "/flags/us.svg",
    adjective: "US Federal",
    observedRule: "us-federal",
  },
  GB: {
    code: "GB",
    slug: "gb",
    name: "United Kingdom",
    flag: "🇬🇧",
    flagUrl: "/flags/gb.svg",
    adjective: "UK Bank",
    observedRule: "next-weekday",
  },
  CA: {
    code: "CA",
    slug: "ca",
    name: "Canada",
    flag: "🇨🇦",
    flagUrl: "/flags/ca.svg",
    adjective: "Canadian Statutory",
    observedRule: "next-weekday",
  },
  AU: {
    code: "AU",
    slug: "au",
    name: "Australia",
    flag: "🇦🇺",
    flagUrl: "/flags/au.svg",
    adjective: "Australian National",
    observedRule: "next-weekday",
  },
  FR: {
    code: "FR",
    slug: "fr",
    name: "France",
    flag: "🇫🇷",
    flagUrl: "/flags/fr.svg",
    adjective: "French National",
    observedRule: "none",
  },
  DE: {
    code: "DE",
    slug: "de",
    name: "Germany",
    flag: "🇩🇪",
    flagUrl: "/flags/de.svg",
    adjective: "German Federal",
    observedRule: "none",
  },
  IT: {
    code: "IT",
    slug: "it",
    name: "Italy",
    flag: "🇮🇹",
    flagUrl: "/flags/it.svg",
    adjective: "Italian National",
    observedRule: "none",
  },
  IN: {
    code: "IN",
    slug: "in",
    name: "India",
    flag: "🇮🇳",
    flagUrl: "/flags/in.svg",
    adjective: "Indian Gazetted",
    observedRule: "none",
  },
};

export const COUNTRY_LIST = Object.values(COUNTRIES);

export const COUNTRY_BY_SLUG: Record<string, CountryInfo> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [country.slug, country]),
);

export function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && value in COUNTRIES;
}
