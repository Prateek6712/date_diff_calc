import {
  addDays,
  compareISODate,
  dayOfWeek,
  daysInMonth,
  formatDateLong,
  makeISODate,
  todayISO,
  type ISODate,
} from "./dateMath";
import { COUNTRIES } from "../data/countries";
import { HOLIDAY_RULES } from "../data/holidayRules";
import type {
  CountryCode,
  HolidayOccurrence,
  HolidayRule,
  HolidayRuleDefinition,
  ObservedRule,
} from "./holidayTypes";

/* ------------------------------------------------------------------ */
/* Rule resolution                                                     */
/* ------------------------------------------------------------------ */

/** Gregorian Easter Sunday (anonymous algorithm). */
export function easterSunday(year: number): ISODate {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return makeISODate(year, month, day);
}

function nthWeekdayOfMonth(
  year: number,
  month: number,
  weekday: number,
  nth: number,
): ISODate {
  if (nth > 0) {
    const first = makeISODate(year, month, 1);
    const offset = (weekday - dayOfWeek(first) + 7) % 7;
    return addDays(first, offset + (nth - 1) * 7);
  }

  // Negative nth counts back from the end of the month (-1 = last).
  const last = makeISODate(year, month, daysInMonth(year, month));
  const offset = (dayOfWeek(last) - weekday + 7) % 7;
  return addDays(last, -offset + (nth + 1) * 7);
}

function resolveRuleDate(rule: HolidayRule, year: number): ISODate | null {
  switch (rule.kind) {
    case "fixed":
      return makeISODate(year, rule.month, rule.day);
    case "nth-weekday":
      return nthWeekdayOfMonth(year, rule.month, rule.weekday, rule.nth);
    case "before-date": {
      let date = makeISODate(year, rule.month, rule.day);
      // "Monday before May 25" must be strictly before the anchor date.
      date = addDays(date, -1);
      while (dayOfWeek(date) !== rule.weekday) {
        date = addDays(date, -1);
      }
      return date;
    }
    case "easter":
      return addDays(easterSunday(year), rule.offset);
    case "explicit":
      return rule.dates[year] ?? null;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Occurrences                                                         */
/* ------------------------------------------------------------------ */

function isCovered(rule: HolidayRuleDefinition, year: number): boolean {
  const start = rule.coverageStart ?? 2025;
  const end = rule.coverageEnd ?? 2100;
  return year >= start && year <= end;
}

export function getOccurrence(
  rule: HolidayRuleDefinition,
  year: number,
): HolidayOccurrence | null {
  if (!isCovered(rule, year)) return null;
  const date = resolveRuleDate(rule.rule, year);
  if (!date) return null;
  return {
    definition: rule,
    date,
    year,
    observedDate: null,
  };
}

const MAX_SCAN_YEARS = 60;

export function getOccurrencesForCountry(
  country: CountryCode,
  year: number,
): HolidayOccurrence[] {
  const occurrences: HolidayOccurrence[] = [];
  for (const rule of HOLIDAY_RULES) {
    if (rule.country !== country) continue;
    const occurrence = getOccurrence(rule, year);
    if (occurrence) occurrences.push(occurrence);
  }
  occurrences.sort((a, b) => compareISODate(a.date, b.date));
  return resolveObservedDates(country, occurrences);
}

/**
 * Assign observed dates for a country's holidays in one year.
 *
 * US federal rules use the nearest weekday (Sat -> Fri, Sun -> Mon). Countries
 * using `next-weekday` push a weekend holiday to the next weekday, and skip
 * forward if that weekday is already claimed (e.g. Christmas and Boxing Day
 * both falling on a weekend).
 */
export function resolveObservedDates(
  country: CountryCode,
  occurrences: HolidayOccurrence[],
): HolidayOccurrence[] {
  const rule: ObservedRule = COUNTRIES[country]?.observedRule ?? "none";
  if (rule === "none") {
    return occurrences.map((occurrence) => ({ ...occurrence, observedDate: null }));
  }

  const claimed = new Set<ISODate>();
  const resolved = [...occurrences].sort((a, b) => compareISODate(a.date, b.date));

  for (const occurrence of resolved) {
    if (occurrence.definition.observed === false) {
      occurrence.observedDate = null;
      continue;
    }

    const weekday = dayOfWeek(occurrence.date);
    if (weekday !== 0 && weekday !== 6) {
      occurrence.observedDate = null;
      continue;
    }

    let candidate: ISODate;
    if (rule === "us-federal") {
      candidate = addDays(occurrence.date, weekday === 6 ? -1 : 1);
    } else {
      candidate = addDays(occurrence.date, 1);
      while (dayOfWeek(candidate) === 0 || dayOfWeek(candidate) === 6) {
        candidate = addDays(candidate, 1);
      }
    }

    while (claimed.has(candidate)) {
      candidate = addDays(candidate, 1);
      while (dayOfWeek(candidate) === 0 || dayOfWeek(candidate) === 6) {
        candidate = addDays(candidate, 1);
      }
    }

    claimed.add(candidate);
    occurrence.observedDate = candidate;
  }

  return resolved;
}

/** Actual or office-observed date, whichever applies. */
export function effectiveDate(occurrence: HolidayOccurrence): ISODate {
  return occurrence.observedDate ?? occurrence.date;
}

export function getOccurrencesForYears(
  country: CountryCode,
  startYear: number,
  endYear: number,
): HolidayOccurrence[] {
  const occurrences: HolidayOccurrence[] = [];
  for (let year = startYear; year <= endYear; year += 1) {
    occurrences.push(...getOccurrencesForCountry(country, year));
  }
  return occurrences;
}

/**
 * First occurrence whose actual date is on or after `fromISO`.
 * Returns null when the holiday has no data in the scanning window.
 */
export function getNextOccurrence(
  rule: HolidayRuleDefinition,
  fromISO: ISODate = todayISO(),
): HolidayOccurrence | null {
  const fromYear = Number(fromISO.slice(0, 4));
  for (let year = fromYear - 1; year <= fromYear + MAX_SCAN_YEARS; year += 1) {
    const occurrence = getOccurrence(rule, year);
    if (!occurrence) continue;
    if (compareISODate(occurrence.date, fromISO) >= 0) {
      const resolved = getOccurrencesForCountry(rule.country, year);
      return (
        resolved.find(
          (item) =>
            item.definition.id === rule.id && item.definition.country === rule.country,
        ) ?? occurrence
      );
    }
  }
  return null;
}

export function getUpcomingOccurrences(
  rule: HolidayRuleDefinition,
  fromISO: ISODate = todayISO(),
  count = 5,
): HolidayOccurrence[] {
  const results: HolidayOccurrence[] = [];
  const fromYear = Number(fromISO.slice(0, 4));
  let year = fromYear - 1;
  while (results.length < count && year <= fromYear + MAX_SCAN_YEARS) {
    const occurrence = getOccurrence(rule, year);
    if (occurrence && compareISODate(occurrence.date, fromISO) >= 0) {
      results.push(occurrence);
    }
    if (year - fromYear > MAX_SCAN_YEARS) break;
    year += 1;
  }

  // Resolve observed dates against the whole country year so Christmas and
  // Boxing Day collisions stay correct.
  return results.map((occurrence) => {
    const resolved = getOccurrencesForCountry(rule.country, occurrence.year);
    return (
      resolved.find(
        (item) =>
          item.definition.id === rule.id && item.definition.country === rule.country,
      ) ?? occurrence
    );
  });
}

/** Every rule for a country, with next occurrence precomputed. */
export function getCountryHolidayOverview(
  country: CountryCode,
  fromISO: ISODate = todayISO(),
): Array<{
  rule: HolidayRuleDefinition;
  next: HolidayOccurrence | null;
}> {
  return HOLIDAY_RULES.filter((rule) => rule.country === country).map((rule) => ({
    rule,
    next: getNextOccurrence(rule, fromISO),
  }));
}

/* ------------------------------------------------------------------ */
/* Business-day helpers                                                */
/* ------------------------------------------------------------------ */

export interface BusinessDayOptions {
  /** Weekday numbers, 0 = Sunday. Defaults to Saturday and Sunday. */
  weekend?: number[];
  /** Dates to exclude (normally observed public holidays). */
  holidays?: ISODate[];
  /** Count the end date when it falls inside the range. Defaults to true. */
  inclusiveEnd?: boolean;
}

export interface BusinessDayBreakdown {
  calendarDays: number;
  weekendDays: number;
  holidayDays: number;
  businessDays: number;
  holidayDates: ISODate[];
}

function normalizeRange(start: ISODate, end: ISODate, inclusiveEnd: boolean): ISODate[] {
  const dates: ISODate[] = [];
  let cursor = start;
  const stop = inclusiveEnd ? addDays(end, 1) : end;
  while (compareISODate(cursor, stop) < 0) {
    dates.push(cursor);
    cursor = addDays(cursor, 1);
  }
  return dates;
}

export function countBusinessDays(
  start: ISODate,
  end: ISODate,
  options: BusinessDayOptions = {},
): BusinessDayBreakdown {
  const weekend = new Set(options.weekend ?? [0, 6]);
  const holidays = new Set(options.holidays ?? []);
  const inclusiveEnd = options.inclusiveEnd ?? true;

  let orderedStart = start;
  let orderedEnd = end;
  if (compareISODate(orderedStart, orderedEnd) > 0) {
    [orderedStart, orderedEnd] = [orderedEnd, orderedStart];
  }

  const dates = normalizeRange(orderedStart, orderedEnd, inclusiveEnd);
  const holidayDates: ISODate[] = [];
  let weekendDays = 0;
  let holidayDays = 0;
  let businessDays = 0;

  for (const date of dates) {
    if (weekend.has(dayOfWeek(date))) {
      weekendDays += 1;
      continue;
    }
    if (holidays.has(date)) {
      holidayDays += 1;
      holidayDates.push(date);
      continue;
    }
    businessDays += 1;
  }

  return {
    calendarDays: dates.length,
    weekendDays,
    holidayDays,
    businessDays,
    holidayDates,
  };
}

/** Observed public-holiday dates for a country between two years. */
export function getObservedHolidayDates(
  country: CountryCode,
  startYear: number,
  endYear: number,
): ISODate[] {
  const dates: ISODate[] = [];
  for (let year = startYear; year <= endYear; year += 1) {
    for (const occurrence of getOccurrencesForCountry(country, year)) {
      dates.push(effectiveDate(occurrence));
    }
  }
  return dates.sort(compareISODate);
}

/** Add `amount` business days to a date (weekends and holidays excluded). */
export function addBusinessDays(
  fromISO: ISODate,
  amount: number,
  options: BusinessDayOptions = {},
): { date: ISODate; skippedHolidays: ISODate[] } {
  const weekend = new Set(options.weekend ?? [0, 6]);
  const holidays = new Set(options.holidays ?? []);
  const direction = amount < 0 ? -1 : 1;
  let remaining = Math.abs(amount);
  let cursor = fromISO;
  const skippedHolidays: ISODate[] = [];

  while (remaining > 0) {
    cursor = addDays(cursor, direction);
    if (weekend.has(dayOfWeek(cursor))) continue;
    if (holidays.has(cursor)) {
      if (direction > 0) skippedHolidays.push(cursor);
      continue;
    }
    remaining -= 1;
  }

  return { date: cursor, skippedHolidays };
}

/** Human-readable date used across holiday pages. */
export function describeDate(iso: ISODate): string {
  return formatDateLong(iso);
}
