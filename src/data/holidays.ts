/**
 * Compatibility layer.
 *
 * Holiday data is now generated from recurrence rules in
 * `src/data/holidayRules.ts` and `src/lib/holidayEngine.ts`. This module keeps
 * the old import surface available for pages that only need the country list.
 */
export { COUNTRIES, COUNTRY_LIST, COUNTRY_BY_SLUG } from "./countries";
export {
  getOccurrencesForCountry,
  getOccurrencesForYears,
  getObservedHolidayDates,
  effectiveDate,
} from "../lib/holidayEngine";

import { COUNTRY_LIST } from "./countries";
import { getOccurrencesForYears, effectiveDate } from "../lib/holidayEngine";
import type { CountryCode } from "../lib/holidayTypes";

export interface Holiday {
  date: string;
  name: string;
  localName?: string;
  type: string;
  observedDate?: string | null;
  slug?: string;
}

const START_YEAR = 2025;
const END_YEAR = 2035;

export const HOLIDAYS_BY_COUNTRY: Record<string, Holiday[]> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [
    country.code,
    getOccurrencesForYears(country.code as CountryCode, START_YEAR, END_YEAR).map(
      (occurrence) => ({
        date: occurrence.date,
        name: occurrence.definition.name,
        localName: occurrence.definition.localName,
        type: occurrence.definition.type,
        observedDate: effectiveDate(occurrence),
        slug: occurrence.definition.slug,
      }),
    ),
  ]),
);
