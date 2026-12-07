import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays,
  addMonths,
  addYears,
  breakdownCalendarDuration,
  dayOfYear,
  daysInYear,
  diffCalendarDays,
  isoWeekNumber,
  shiftCalendarDate,
} from "../dateMath";

test("adds months with end-of-month clamping", () => {
  assert.equal(addMonths("2026-01-31", 1), "2026-02-28");
  assert.equal(addMonths("2028-01-31", 1), "2028-02-29");
  assert.equal(addMonths("2026-03-31", -1), "2026-02-28");
});

test("clamps leap day when adding a year", () => {
  assert.equal(addYears("2028-02-29", 1), "2029-02-28");
  assert.equal(addYears("2028-02-29", 4), "2032-02-29");
});

test("applies years, months and days in a predictable order", () => {
  assert.equal(shiftCalendarDate("2026-01-31", { months: 1, days: 1 }), "2026-03-01");
  assert.equal(
    shiftCalendarDate("2026-01-31", { years: 1, months: 1, days: 1 }),
    "2027-03-01",
  );
});

test("counts calendar days across leap years", () => {
  assert.equal(diffCalendarDays("2028-02-28", "2028-03-01"), 2);
  assert.equal(diffCalendarDays("2027-12-31", "2028-01-01"), 1);
  assert.equal(diffCalendarDays("2026-01-01", "2026-01-01"), 0);
});

test("reports day of year and year length", () => {
  assert.equal(dayOfYear("2026-01-01"), 1);
  assert.equal(dayOfYear("2028-12-31"), 366);
  assert.equal(daysInYear(2028), 366);
  assert.equal(daysInYear(2100), 365);
});

test("computes ISO week numbers at year boundaries", () => {
  assert.equal(isoWeekNumber("2026-01-01"), 1);
  assert.equal(isoWeekNumber("2027-01-01"), 53);
  assert.equal(isoWeekNumber("2026-12-31"), 53);
});

test("breaks durations into real calendar months", () => {
  assert.deepEqual(breakdownCalendarDuration("2026-01-01", "2026-12-31"), {
    years: 0,
    months: 11,
    days: 30,
  });
  assert.deepEqual(breakdownCalendarDuration("2026-01-31", "2026-03-01"), {
    years: 0,
    months: 1,
    days: 1,
  });
});

test("adds days across month and year boundaries", () => {
  assert.equal(addDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
});
