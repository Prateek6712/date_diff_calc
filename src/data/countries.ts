import type { CountryCode, CountryInfo } from "../lib/holidayTypes";

export const COUNTRIES: Record<CountryCode, CountryInfo> = {
  US: {
    code: "US",
    slug: "us",
    businessSlug: "us",
    name: "United States",
    flag: "🇺🇸",
    flagUrl: "/flags/us.svg",
    adjective: "US Federal",
    observedRule: "us-federal",
  },
  GB: {
    code: "GB",
    slug: "gb",
    businessSlug: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    flagUrl: "/flags/gb.svg",
    adjective: "UK Bank",
    observedRule: "next-weekday",
  },
  CA: {
    code: "CA",
    slug: "ca",
    businessSlug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    flagUrl: "/flags/ca.svg",
    adjective: "Canadian Statutory",
    observedRule: "next-weekday",
  },
  AU: {
    code: "AU",
    slug: "au",
    businessSlug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    flagUrl: "/flags/au.svg",
    adjective: "Australian National",
    observedRule: "next-weekday",
  },
  FR: {
    code: "FR",
    slug: "fr",
    businessSlug: "france",
    name: "France",
    flag: "🇫🇷",
    flagUrl: "/flags/fr.svg",
    adjective: "French National",
    observedRule: "none",
  },
  DE: {
    code: "DE",
    slug: "de",
    businessSlug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    flagUrl: "/flags/de.svg",
    adjective: "German Federal",
    observedRule: "none",
  },
  IT: {
    code: "IT",
    slug: "it",
    businessSlug: "italy",
    name: "Italy",
    flag: "🇮🇹",
    flagUrl: "/flags/it.svg",
    adjective: "Italian National",
    observedRule: "none",
  },
  IN: {
    code: "IN",
    slug: "in",
    businessSlug: "india",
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

export const COUNTRY_BY_BUSINESS_SLUG: Record<string, CountryInfo> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [country.businessSlug, country]),
);

/**
 * Resolve a country from any URL-friendly value. Accepts the ISO code (`GB`),
 * the holiday slug (`gb`) and the business-days slug (`uk`), so old links and
 * parameterized deep links keep working.
 */
export function resolveCountryParam(
  value: string | null | undefined,
): CountryInfo | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return COUNTRY_LIST.find(
    (country) =>
      country.code.toLowerCase() === normalized ||
      country.slug.toLowerCase() === normalized ||
      country.businessSlug.toLowerCase() === normalized,
  );
}

export function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && value in COUNTRIES;
}
