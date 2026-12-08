/**
 * Server-side summaries used to render realistic default results in the static
 * HTML. The client scripts recompute the same values with the visitor's actual
 * current date on load.
 */
import {
  addDays,
  breakdownCalendarDuration,
  compareISODate,
  daysInYear,
  diffCalendarDays,
  formatDateShort,
  formatDurationBreakdown,
  type ISODate,
} from "./dateMath";
import {
  countBusinessDays,
  effectiveDate,
  getOccurrencesForYears,
} from "./holidayEngine";
import type { CountryCode, HolidayOccurrence } from "./holidayTypes";

export interface HolidayInRange {
  name: string;
  localName?: string;
  type: string;
  actual: ISODate;
  observed?: ISODate;
}

export interface RangeSummary {
  from: ISODate;
  to: ISODate;
  reversed: boolean;
  totalDays: number;
  businessDays: number;
  weekendDays: number;
  weeks: number;
  remainder: number;
  percent: number;
  breakdownText: string;
  rangeText: string;
  hours: string;
  minutes: string;
  seconds: string;
  holidays: HolidayInRange[];
}

function toHoliday(occurrence: HolidayOccurrence): HolidayInRange {
  return {
    name: occurrence.definition.name,
    localName: occurrence.definition.localName,
    type: occurrence.definition.type,
    actual: occurrence.date,
    observed:
      occurrence.observedDate && occurrence.observedDate !== occurrence.date
        ? occurrence.observedDate
        : undefined,
  };
}

/** Holidays whose actual or observed date falls inside the range. */
export function holidaysInRange(
  country: CountryCode,
  from: ISODate,
  to: ISODate,
): HolidayInRange[] {
  const startYear = Number(from.slice(0, 4));
  const endYear = Number(to.slice(0, 4));
  return getOccurrencesForYears(country, startYear - 1, endYear + 1)
    .filter((occurrence) => {
      const actual = occurrence.date;
      const observed = effectiveDate(occurrence);
      return (
        (compareISODate(actual, from) >= 0 && compareISODate(actual, to) <= 0) ||
        (compareISODate(observed, from) >= 0 &&
          compareISODate(observed, to) <= 0)
      );
    })
    .map(toHoliday);
}

export interface HomeRangeOptions {
  includeEnd?: boolean;
  excludeHolidays?: boolean;
}

export function summarizeRange(
  country: CountryCode,
  start: ISODate,
  end: ISODate,
  options: HomeRangeOptions = {},
): RangeSummary {
  const includeEnd = options.includeEnd ?? false;
  const excludeHolidays = options.excludeHolidays ?? true;

  const reversed = compareISODate(start, end) > 0;
  const from = reversed ? end : start;
  const to = reversed ? start : end;
  const elapsed = diffCalendarDays(from, to);
  const totalDays = elapsed + (includeEnd ? 1 : 0);

  const holidayItems = holidaysInRange(country, from, to);
  const holidaySet = new Set(
    holidayItems.map((holiday) => holiday.observed ?? holiday.actual),
  );

  let businessDays = 0;
  let weekendDays = 0;
  let cursor = from;
  const stop = includeEnd ? addDays(to, 1) : to;
  while (compareISODate(cursor, stop) < 0) {
    const dow = new Date(`${cursor}T00:00:00Z`).getUTCDay();
    if (dow === 0 || dow === 6) {
      weekendDays += 1;
    } else if (!excludeHolidays || !holidaySet.has(cursor)) {
      businessDays += 1;
    }
    cursor = addDays(cursor, 1);
  }

  const breakdown = breakdownCalendarDuration(from, to);
  const weeks = Math.floor(totalDays / 7);
  const remainder = totalDays % 7;
  const yearLength = daysInYear(Number(from.slice(0, 4)));

  return {
    from,
    to,
    reversed,
    totalDays,
    businessDays,
    weekendDays,
    weeks,
    remainder,
    percent: (totalDays / yearLength) * 100,
    breakdownText: `${formatDurationBreakdown(breakdown)}${
      reversed ? " (dates were reversed)" : ""
    }${includeEnd ? " · end day included" : ""}`,
    rangeText: `${formatDateShort(from)} → ${formatDateShort(to)}`,
    hours: (totalDays * 24).toLocaleString(),
    minutes: (totalDays * 24 * 60).toLocaleString(),
    seconds: (totalDays * 24 * 3600).toLocaleString(),
    holidays: holidayItems,
  };
}

export interface BusinessRangeOptions {
  weekend?: number[];
  inclusiveEnd?: boolean;
  excludeHolidays?: boolean;
}

export interface BusinessRangeSummary {
  from: ISODate;
  to: ISODate;
  reversed: boolean;
  businessDays: number;
  calendarDays: number;
  weekendDays: number;
  holidayDays: number;
  holidayDates: ISODate[];
  holidayNames: Record<string, string>;
  rangeText: string;
  hoursBadge: string;
}

export function summarizeBusinessRange(
  country: CountryCode,
  start: ISODate,
  end: ISODate,
  options: BusinessRangeOptions = {},
): BusinessRangeSummary {
  const weekend = options.weekend ?? [0, 6];
  const inclusiveEnd = options.inclusiveEnd ?? true;
  const excludeHolidays = options.excludeHolidays ?? true;

  const reversed = compareISODate(start, end) > 0;
  const from = reversed ? end : start;
  const to = reversed ? start : end;
  const startYear = Number(from.slice(0, 4));
  const endYear = Number(to.slice(0, 4));

  const occurrences = getOccurrencesForYears(
    country,
    startYear - 1,
    endYear + 1,
  );
  const holidayNames: Record<string, string> = {};
  for (const occurrence of occurrences) {
    holidayNames[effectiveDate(occurrence)] = occurrence.definition.name;
  }

  const breakdown = countBusinessDays(from, to, {
    weekend,
    holidays: excludeHolidays ? Object.keys(holidayNames) : [],
    inclusiveEnd,
  });

  return {
    from,
    to,
    reversed,
    businessDays: breakdown.businessDays,
    calendarDays: breakdown.calendarDays,
    weekendDays: breakdown.weekendDays,
    holidayDays: breakdown.holidayDays,
    holidayDates: breakdown.holidayDates,
    holidayNames,
    rangeText: `${formatDateShort(from)} → ${formatDateShort(to)}`,
    hoursBadge: `≈ ${(breakdown.businessDays * 8).toLocaleString()} work hours at 8h/day`,
  };
}
