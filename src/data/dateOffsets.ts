export type DateOffsetOperation = "add" | "subtract";

export interface DateOffsetPreset {
  /** URL segment under /add-subtract/. */
  slug: string;
  /** Number of calendar days to shift. */
  amount: number;
  operation: DateOffsetOperation;
  /** Visible label, e.g. "30 days from today". */
  label: string;
  /** Compact chip label, e.g. "+30 days". */
  shortLabel: string;
  /** Page title without the site suffix. */
  title: string;
  /** Meta description. */
  description: string;
  /** Intro paragraph shown under the H1. */
  intro: string;
}

export const DATE_OFFSETS: DateOffsetPreset[] = [
  {
    slug: "7-days-from-today",
    amount: 7,
    operation: "add",
    label: "7 days from today",
    shortLabel: "+7 days",
    title: "7 Days From Today – Date, Weekday and Day of Year",
    description:
      "What is the date 7 days from today? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Seven days from today is one calendar week ahead. Use this page to see the exact date, its weekday and how many days remain in the year.",
  },
  {
    slug: "14-days-from-today",
    amount: 14,
    operation: "add",
    label: "14 days from today",
    shortLabel: "+14 days",
    title: "14 Days From Today – Date, Weekday and Day of Year",
    description:
      "What is the date 14 days from today? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Fourteen days from today is two weeks ahead. Use this page to see the exact date and its calendar details.",
  },
  {
    slug: "30-days-from-today",
    amount: 30,
    operation: "add",
    label: "30 days from today",
    shortLabel: "+30 days",
    title: "30 Days From Today – Date, Weekday and Day of Year",
    description:
      "What is the date 30 days from today? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Thirty days from today is roughly one month ahead, though the exact date changes with the length of the month. This page shows the precise result.",
  },
  {
    slug: "60-days-from-today",
    amount: 60,
    operation: "add",
    label: "60 days from today",
    shortLabel: "+60 days",
    title: "60 Days From Today – Date, Weekday and Day of Year",
    description:
      "What is the date 60 days from today? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Sixty days from today is about two months ahead. This page shows the exact date, weekday and week number.",
  },
  {
    slug: "90-days-from-today",
    amount: 90,
    operation: "add",
    label: "90 days from today",
    shortLabel: "+90 days",
    title: "90 Days From Today – Date, Weekday and Day of Year",
    description:
      "What is the date 90 days from today? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Ninety days from today is roughly three months ahead. Use this page to see the exact date and its calendar details.",
  },
  {
    slug: "30-days-ago",
    amount: 30,
    operation: "subtract",
    label: "30 days ago",
    shortLabel: "30 days ago",
    title: "30 Days Ago – Date, Weekday and Day of Year",
    description:
      "What was the date 30 days ago? See the exact date, weekday, day of year and ISO week, then calculate any other date offset.",
    intro:
      "Thirty days ago is roughly one month in the past, though the exact date depends on the current month. This page shows the precise result.",
  },
];

export const DATE_OFFSET_BY_SLUG: Record<string, DateOffsetPreset> = Object.fromEntries(
  DATE_OFFSETS.map((preset) => [preset.slug, preset]),
);
