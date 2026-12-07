/**
 * Calendar-date math.
 *
 * All dates are represented as `YYYY-MM-DD` strings and converted to UTC
 * midnight internally. Working in UTC keeps calendar days stable across
 * daylight-saving transitions: a date never becomes 23 or 25 hours long.
 */

export type ISODate = string;

const MS_PER_DAY = 86_400_000;

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

const LONG_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const SHORT_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const MONTH_DAY_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function makeISODate(year: number, month: number, day: number): ISODate {
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid calendar date: ${year}-${month}-${day}`);
  }
  return `${year}-${pad2(month)}-${pad2(day)}`;
}

export function parseISODate(iso: ISODate): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new RangeError(`Invalid ISO date: ${iso}`);
  }
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid ISO date: ${iso}`);
  }
  return date;
}

export function toISODate(date: Date): ISODate {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(
    date.getUTCDate(),
  )}`;
}

/** Today's calendar date in the visitor's local timezone. */
export function todayISO(now: Date = new Date()): ISODate {
  return `${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(
    now.getDate(),
  )}`;
}

export function isISODate(value: unknown): value is ISODate {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  try {
    parseISODate(value);
    return true;
  } catch {
    return false;
  }
}

export function compareISODate(a: ISODate, b: ISODate): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function minISODate(a: ISODate, b: ISODate): ISODate {
  return a < b ? a : b;
}

export function maxISODate(a: ISODate, b: ISODate): ISODate {
  return a > b ? a : b;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInYear(year: number): 365 | 366 {
  return isLeapYear(year) ? 366 : 365;
}

/** Month is 1-12. */
export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function addDays(iso: ISODate, amount: number): ISODate {
  const date = parseISODate(iso);
  date.setUTCDate(date.getUTCDate() + amount);
  return toISODate(date);
}

/**
 * Add calendar months. If the target month is shorter, the day is clamped to
 * the final valid day (Jan 31 + 1 month -> Feb 28/29).
 */
export function addMonths(iso: ISODate, amount: number): ISODate {
  const date = parseISODate(iso);
  const day = date.getUTCDate();
  const monthIndex = date.getUTCMonth() + amount;
  const year = date.getUTCFullYear() + Math.floor(monthIndex / 12);
  const month = ((monthIndex % 12) + 12) % 12;
  const lastDay = daysInMonth(year, month + 1);
  return makeISODate(year, month + 1, Math.min(day, lastDay));
}

/** Add calendar years. Feb 29 is clamped to Feb 28 in non-leap years. */
export function addYears(iso: ISODate, amount: number): ISODate {
  return addMonths(iso, amount * 12);
}

export interface CalendarShift {
  years?: number;
  months?: number;
  weeks?: number;
  days?: number;
}

/**
 * Apply a combined calendar shift in a fixed, predictable order:
 * years -> months -> weeks -> days.
 */
export function shiftCalendarDate(iso: ISODate, shift: CalendarShift): ISODate {
  let result = iso;
  if (shift.years) result = addYears(result, shift.years);
  if (shift.months) result = addMonths(result, shift.months);
  const totalDays = (shift.weeks ?? 0) * 7 + (shift.days ?? 0);
  if (totalDays) result = addDays(result, totalDays);
  return result;
}

export function diffCalendarDays(start: ISODate, end: ISODate): number {
  return Math.round(
    (parseISODate(end).getTime() - parseISODate(start).getTime()) / MS_PER_DAY,
  );
}

export function dayOfWeek(iso: ISODate): number {
  return parseISODate(iso).getUTCDay();
}

export function dayOfYear(iso: ISODate): number {
  const date = parseISODate(iso);
  const start = Date.UTC(date.getUTCFullYear(), 0, 1);
  return Math.floor((date.getTime() - start) / MS_PER_DAY) + 1;
}

export function daysRemainingInYear(iso: ISODate): number {
  const year = parseISODate(iso).getUTCFullYear();
  return daysInYear(year) - dayOfYear(iso);
}

/** ISO-8601 week number (weeks start on Monday, week 1 contains Jan 4). */
export function isoWeekNumber(iso: ISODate): number {
  const date = parseISODate(iso);
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil(((date.getTime() - yearStart.getTime()) / MS_PER_DAY + 1) / 7);
}

export function formatDateLong(iso: ISODate): string {
  return LONG_DATE_FORMATTER.format(parseISODate(iso));
}

export function formatDateShort(iso: ISODate): string {
  return SHORT_DATE_FORMATTER.format(parseISODate(iso));
}

export function formatMonthDay(iso: ISODate): string {
  return MONTH_DAY_FORMATTER.format(parseISODate(iso));
}

export function formatWeekday(iso: ISODate): string {
  return WEEKDAY_NAMES[dayOfWeek(iso)];
}

export function formatWeekdayShort(iso: ISODate): string {
  return WEEKDAY_SHORT[dayOfWeek(iso)];
}

export function formatMonthName(month: number): string {
  return MONTH_NAMES[month - 1] ?? "";
}

export function formatOrdinal(value: number): string {
  const abs = Math.abs(value);
  const mod100 = abs % 100;
  const suffix =
    mod100 >= 11 && mod100 <= 13
      ? "th"
      : abs % 10 === 1
        ? "st"
        : abs % 10 === 2
          ? "nd"
          : abs % 10 === 3
            ? "rd"
            : "th";
  return `${value}${suffix}`;
}

/** Human label relative to a reference date (defaults to today). */
export function relativeDayLabel(
  targetISO: ISODate,
  fromISO: ISODate = todayISO(),
): string {
  const diff = diffCalendarDays(fromISO, targetISO);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  if (diff > 1) return `In ${diff} days`;
  return `${Math.abs(diff)} days ago`;
}

export interface DurationBreakdown {
  years: number;
  months: number;
  days: number;
}

/**
 * Break a date span into whole years, whole months and remaining days using
 * real month lengths (not a 30-day average).
 */
export function breakdownCalendarDuration(
  startISO: ISODate,
  endISO: ISODate,
): DurationBreakdown {
  let start = startISO;
  let end = endISO;
  if (compareISODate(start, end) > 0) {
    [start, end] = [end, start];
  }

  let years = 0;
  while (years < 1000 && compareISODate(addYears(start, years + 1), end) <= 0) {
    years += 1;
  }

  const yearCursor = addYears(start, years);
  let months = 0;
  while (months < 12 && compareISODate(addMonths(yearCursor, months + 1), end) <= 0) {
    months += 1;
  }

  const cursor = addMonths(yearCursor, months);
  const days = diffCalendarDays(cursor, end);
  return { years, months, days };
}

export function formatDurationBreakdown(parts: DurationBreakdown): string {
  const chunks: string[] = [];
  if (parts.years > 0) {
    chunks.push(`${parts.years} ${parts.years === 1 ? "year" : "years"}`);
  }
  if (parts.months > 0) {
    chunks.push(`${parts.months} ${parts.months === 1 ? "month" : "months"}`);
  }
  if (parts.days > 0 || chunks.length === 0) {
    chunks.push(`${parts.days} ${parts.days === 1 ? "day" : "days"}`);
  }
  return chunks.join(", ");
}

/** Latest weekday on or before the given month/day in a year. */
export function weekdayOnOrBefore(
  year: number,
  month: number,
  day: number,
  weekday: number,
): ISODate {
  let date = makeISODate(year, month, day);
  while (dayOfWeek(date) !== weekday) {
    date = addDays(date, -1);
  }
  return date;
}

export function currentYear(now: Date = new Date()): number {
  return now.getFullYear();
}
