import type { ISODate } from "../lib/dateMath";

export type CountryCode = "US" | "FR" | "IT" | "IN" | "GB" | "DE" | "CA" | "AU";

export type ObservedRule = "us-federal" | "next-weekday" | "none";

export interface CountryBusinessGuide {
  heading: string;
  intro: string;
  rules: string;
  scheduleNote: string;
}

export interface CountryInfo {
  code: CountryCode;
  /** Slug used by the holiday pages (/holidays/[slug]/). */
  slug: string;
  /** Human-friendly slug used by the business-days pages (/business-days/[slug]/). */
  businessSlug: string;
  name: string;
  /** Short label used in tight SEO titles (e.g. "US", "UK", "Australia"). */
  shortName: string;
  flag: string;
  flagUrl: string;
  adjective: string;
  observedRule: ObservedRule;
  businessSeoTitle: string;
  businessSeoDescription: (year: number) => string;
  businessGuide: CountryBusinessGuide;
}

export type HolidayRule =
  | { kind: "fixed"; month: number; day: number }
  | { kind: "nth-weekday"; month: number; weekday: number; nth: number }
  | { kind: "before-date"; month: number; day: number; weekday: number }
  | { kind: "easter"; offset: number }
  | { kind: "explicit"; dates: Record<number, string> };

export interface HolidayRuleDefinition {
  /** Unique within a country. */
  id: string;
  /** URL segment. Unique within a country. */
  slug: string;
  country: CountryCode;
  name: string;
  /** Optional concise name for SEO titles under 60 characters. */
  shortName?: string;
  localName?: string;
  type: string;
  rule: HolidayRule;
  /** Whether the country's weekend-observation rule applies. */
  observed?: boolean;
  coverageStart?: number;
  coverageEnd?: number;
  aliases?: string[];
  /** Key into the holiday content map. Defaults to `id`. */
  contentId?: string;
}

export interface HolidayContent {
  summary: string;
  about: string;
  history?: string;
  observance?: string;
  planning?: string;
}

export interface HolidayDefinition extends HolidayRuleDefinition, HolidayContent {}

export interface HolidayOccurrence {
  definition: HolidayRuleDefinition;
  /** The actual calendar date of the holiday. */
  date: ISODate;
  year: number;
  /**
   * The weekday on which offices observe the holiday when the actual date
   * falls on a weekend. `null` when no substitution is needed.
   */
  observedDate: ISODate | null;
}
