import test from "node:test";
import assert from "node:assert/strict";
import {
  addBusinessDays,
  countBusinessDays,
  easterSunday,
  getNextOccurrence,
  getOccurrencesForCountry,
} from "../holidayEngine";
import { findRuleById } from "../../data/holidayRules";

test("calculates Gregorian Easter Sunday", () => {
  assert.equal(easterSunday(2026), "2026-04-05");
  assert.equal(easterSunday(2027), "2027-03-28");
  assert.equal(easterSunday(2028), "2028-04-16");
});

test("observes US Saturday holidays on the preceding Friday", () => {
  const independence = getOccurrencesForCountry("US", 2026).find(
    (occurrence) => occurrence.definition.slug === "independence-day",
  );
  assert.equal(independence?.date, "2026-07-04");
  assert.equal(independence?.observedDate, "2026-07-03");
});

test("moves UK weekend holidays to the next free weekday", () => {
  const christmas = getOccurrencesForCountry("GB", 2027).filter((occurrence) =>
    ["christmas", "boxing-day"].includes(occurrence.definition.slug),
  );
  assert.equal(christmas.find((item) => item.definition.slug === "christmas")?.observedDate, "2027-12-27");
  assert.equal(christmas.find((item) => item.definition.slug === "boxing-day")?.observedDate, "2027-12-28");
});

test("rolls the next occurrence forward past the current year", () => {
  const thanksgiving = findRuleById("US", "thanksgiving")!;
  const next = getNextOccurrence(thanksgiving, "2026-12-02");
  assert.equal(next?.date, "2027-11-25");
});

test("counts business days with observed holidays excluded", () => {
  const holidays = getOccurrencesForCountry("US", 2026)
    .map((occurrence) => occurrence.observedDate ?? occurrence.date);
  const result = countBusinessDays("2026-12-01", "2026-12-31", {
    holidays,
    inclusiveEnd: true,
  });
  assert.equal(result.calendarDays, 31);
  assert.equal(result.weekendDays, 8);
  assert.equal(result.holidayDays, 1);
  assert.equal(result.businessDays, 22);
});

test("adds business days across weekends and holidays", () => {
  const holidays = [
    ...getOccurrencesForCountry("US", 2026),
    ...getOccurrencesForCountry("US", 2027),
  ].map((occurrence) => occurrence.observedDate ?? occurrence.date);
  const result = addBusinessDays("2026-12-24", 5, { holidays });
  assert.equal(result.date, "2027-01-04");
  assert.deepEqual(result.skippedHolidays, ["2026-12-25", "2027-01-01"]);
});
