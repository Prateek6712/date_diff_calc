import type {
  CountryCode,
  HolidayRule,
  HolidayRuleDefinition,
} from "../lib/holidayTypes";

const fixed = (month: number, day: number): HolidayRule => ({
  kind: "fixed",
  month,
  day,
});

const nth = (month: number, weekday: number, n: number): HolidayRule => ({
  kind: "nth-weekday",
  month,
  weekday,
  nth: n,
});

const beforeDate = (
  month: number,
  day: number,
  weekday: number,
): HolidayRule => ({
  kind: "before-date",
  month,
  day,
  weekday,
});

const easter = (offset: number): HolidayRule => ({
  kind: "easter",
  offset,
});

const explicit = (dates: Record<number, string>): HolidayRule => ({
  kind: "explicit",
  dates,
});

type RuleOptions = Partial<
  Pick<
    HolidayRuleDefinition,
    | "slug"
    | "shortName"
    | "localName"
    | "type"
    | "observed"
    | "coverageStart"
    | "coverageEnd"
    | "aliases"
    | "contentId"
  >
>;

function h(
  country: CountryCode,
  id: string,
  name: string,
  rule: HolidayRule,
  options: RuleOptions = {},
): HolidayRuleDefinition {
  return {
    country,
    id,
    slug: options.slug ?? id,
    name,
    rule,
    type: options.type ?? "Public",
    observed: options.observed ?? true,
    coverageStart: options.coverageStart ?? 2025,
    coverageEnd: options.coverageEnd ?? 2100,
    ...options,
  };
}

/* ------------------------------------------------------------------ */
/* United States                                                       */
/* ------------------------------------------------------------------ */

const US: HolidayRuleDefinition[] = [
  h("US", "new-years-day", "New Year's Day", fixed(1, 1), { type: "Federal" }),
  h("US", "mlk-day", "Martin Luther King Jr. Day", nth(1, 1, 3), {
    type: "Federal",
  }),
  h("US", "presidents-day", "Presidents' Day", nth(2, 1, 3), { type: "Federal" }),
  h("US", "memorial-day", "Memorial Day", nth(5, 1, -1), { type: "Federal" }),
  h("US", "juneteenth", "Juneteenth National Independence Day", fixed(6, 19), {
    type: "Federal",
    shortName: "Juneteenth",
    aliases: ["juneteenth national independence day", "freedom day"],
  }),
  h("US", "independence-day", "Independence Day", fixed(7, 4), {
    type: "Federal",
    contentId: "independence-day-us",
    aliases: ["fourth of july", "4th of july"],
  }),
  h("US", "labor-day", "Labor Day", nth(9, 1, 1), {
    type: "Federal",
    contentId: "labor-day-us",
  }),
  h("US", "columbus-day", "Columbus Day", nth(10, 1, 2), { type: "Federal" }),
  h("US", "veterans-day", "Veterans Day", fixed(11, 11), { type: "Federal" }),
  h("US", "thanksgiving", "Thanksgiving Day", nth(11, 4, 4), {
    type: "Federal",
    contentId: "thanksgiving-us",
  }),
  h("US", "christmas", "Christmas Day", fixed(12, 25), {
    type: "Federal",
    contentId: "christmas",
    aliases: ["christmas"],
  }),
];

/* ------------------------------------------------------------------ */
/* United Kingdom                                                      */
/* ------------------------------------------------------------------ */

const GB: HolidayRuleDefinition[] = [
  h("GB", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "Bank Holiday",
  }),
  h("GB", "good-friday", "Good Friday", easter(-2), {
    type: "Bank Holiday",
  }),
  h("GB", "easter-monday", "Easter Monday", easter(1), {
    type: "Bank Holiday",
  }),
  h("GB", "early-may-bank-holiday", "Early May Bank Holiday", nth(5, 1, 1), {
    type: "Bank Holiday",
  }),
  h("GB", "spring-bank-holiday", "Spring Bank Holiday", nth(5, 1, -1), {
    type: "Bank Holiday",
  }),
  h("GB", "summer-bank-holiday", "Summer Bank Holiday", nth(8, 1, -1), {
    type: "Bank Holiday",
  }),
  h("GB", "christmas", "Christmas Day", fixed(12, 25), {
    type: "Bank Holiday",
    contentId: "christmas",
  }),
  h("GB", "boxing-day", "Boxing Day", fixed(12, 26), {
    type: "Bank Holiday",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* Canada                                                              */
/* ------------------------------------------------------------------ */

const CA: HolidayRuleDefinition[] = [
  h("CA", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "Statutory",
  }),
  h("CA", "family-day", "Family Day", nth(2, 1, 3), {
    type: "Statutory",
  }),
  h("CA", "good-friday", "Good Friday", easter(-2), {
    type: "Statutory",
  }),
  h("CA", "victoria-day", "Victoria Day", beforeDate(5, 25, 1), {
    type: "Statutory",
  }),
  h("CA", "canada-day", "Canada Day", fixed(7, 1), {
    type: "Statutory",
  }),
  h("CA", "labour-day", "Labour Day", nth(9, 1, 1), {
    type: "Statutory",
    contentId: "labour-day-ca",
  }),
  h("CA", "truth-and-reconciliation", "National Day for Truth and Reconciliation", fixed(9, 30), {
    type: "Federal",
    shortName: "Truth and Reconciliation",
  }),
  h("CA", "thanksgiving", "Thanksgiving Day", nth(10, 1, 2), {
    type: "Statutory",
    contentId: "thanksgiving-ca",
  }),
  h("CA", "remembrance-day", "Remembrance Day", fixed(11, 11), {
    type: "Federal",
  }),
  h("CA", "christmas", "Christmas Day", fixed(12, 25), {
    type: "Statutory",
    contentId: "christmas",
  }),
  h("CA", "boxing-day", "Boxing Day", fixed(12, 26), {
    type: "Federal",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* Australia                                                           */
/* ------------------------------------------------------------------ */

const AU: HolidayRuleDefinition[] = [
  h("AU", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "National",
  }),
  h("AU", "australia-day", "Australia Day", fixed(1, 26), {
    type: "National",
  }),
  h("AU", "good-friday", "Good Friday", easter(-2), {
    type: "National",
  }),
  h("AU", "easter-monday", "Easter Monday", easter(1), {
    type: "National",
  }),
  h("AU", "anzac-day", "ANZAC Day", fixed(4, 25), {
    type: "National",
    observed: false,
  }),
  h("AU", "kings-birthday", "King's Birthday", nth(6, 1, 2), {
    type: "National",
  }),
  h("AU", "christmas", "Christmas Day", fixed(12, 25), {
    type: "National",
    contentId: "christmas",
  }),
  h("AU", "boxing-day", "Boxing Day", fixed(12, 26), {
    type: "National",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* France                                                              */
/* ------------------------------------------------------------------ */

const FR: HolidayRuleDefinition[] = [
  h("FR", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "National",
    localName: "Jour de l'An",
    observed: false,
  }),
  h("FR", "easter-monday", "Easter Monday", easter(1), {
    type: "National",
    localName: "Lundi de Pâques",
    observed: false,
  }),
  h("FR", "labor-day", "Labor Day", fixed(5, 1), {
    type: "National",
    localName: "Fête du Travail",
    contentId: "labor-day-fr",
    observed: false,
  }),
  h("FR", "victory-day", "WWII Victory Day", fixed(5, 8), {
    type: "National",
    localName: "Victoire 1945",
    contentId: "victory-day-fr",
    observed: false,
  }),
  h("FR", "ascension-day", "Ascension Day", easter(39), {
    type: "National",
    localName: "Ascension",
    observed: false,
  }),
  h("FR", "whit-monday", "Whit Monday", easter(50), {
    type: "National",
    localName: "Lundi de Pentecôte",
    observed: false,
  }),
  h("FR", "bastille-day", "Bastille Day", fixed(7, 14), {
    type: "National",
    localName: "Fête Nationale",
    observed: false,
  }),
  h("FR", "assumption-day", "Assumption Day", fixed(8, 15), {
    type: "National",
    localName: "Assomption",
    observed: false,
  }),
  h("FR", "all-saints-day", "All Saints' Day", fixed(11, 1), {
    type: "National",
    localName: "Toussaint",
    observed: false,
  }),
  h("FR", "armistice-day", "Armistice Day", fixed(11, 11), {
    type: "National",
    localName: "Armistice 1918",
    observed: false,
  }),
  h("FR", "christmas", "Christmas Day", fixed(12, 25), {
    type: "National",
    localName: "Noël",
    contentId: "christmas",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* Germany                                                             */
/* ------------------------------------------------------------------ */

const DE: HolidayRuleDefinition[] = [
  h("DE", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "Federal",
    localName: "Neujahr",
    observed: false,
  }),
  h("DE", "good-friday", "Good Friday", easter(-2), {
    type: "Federal",
    localName: "Karfreitag",
    observed: false,
  }),
  h("DE", "easter-monday", "Easter Monday", easter(1), {
    type: "Federal",
    localName: "Ostermontag",
    observed: false,
  }),
  h("DE", "labor-day", "Labor Day", fixed(5, 1), {
    type: "Federal",
    localName: "Tag der Arbeit",
    contentId: "labor-day-de",
    observed: false,
  }),
  h("DE", "ascension-day", "Ascension Day", easter(39), {
    type: "Federal",
    localName: "Christi Himmelfahrt",
    observed: false,
  }),
  h("DE", "whit-monday", "Whit Monday", easter(50), {
    type: "Federal",
    localName: "Pfingstmontag",
    observed: false,
  }),
  h("DE", "german-unity-day", "German Unity Day", fixed(10, 3), {
    type: "Federal",
    localName: "Tag der Deutschen Einheit",
    observed: false,
  }),
  h("DE", "christmas", "Christmas Day", fixed(12, 25), {
    type: "Federal",
    localName: "1. Weihnachtstag",
    contentId: "christmas",
    observed: false,
  }),
  h("DE", "st-stephens-day", "St. Stephen's Day", fixed(12, 26), {
    type: "Federal",
    localName: "2. Weihnachtstag",
    contentId: "st-stephens-day",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* Italy                                                               */
/* ------------------------------------------------------------------ */

const IT: HolidayRuleDefinition[] = [
  h("IT", "new-years-day", "New Year's Day", fixed(1, 1), {
    type: "National",
    localName: "Capodanno",
    observed: false,
  }),
  h("IT", "epiphany", "Epiphany", fixed(1, 6), {
    type: "National",
    localName: "Epifania",
    observed: false,
  }),
  h("IT", "easter-monday", "Easter Monday", easter(1), {
    type: "National",
    localName: "Lunedì dell'Angelo",
    observed: false,
  }),
  h("IT", "liberation-day", "Liberation Day", fixed(4, 25), {
    type: "National",
    localName: "Festa della Liberazione",
    observed: false,
  }),
  h("IT", "labor-day", "Labor Day", fixed(5, 1), {
    type: "National",
    localName: "Festa del Lavoro",
    contentId: "labor-day-it",
    observed: false,
  }),
  h("IT", "republic-day", "Republic Day", fixed(6, 2), {
    type: "National",
    localName: "Festa della Repubblica",
    observed: false,
  }),
  h("IT", "ferragosto", "Ferragosto / Assumption Day", fixed(8, 15), {
    type: "National",
    localName: "Ferragosto",
    observed: false,
  }),
  h("IT", "all-saints-day", "All Saints' Day", fixed(11, 1), {
    type: "National",
    localName: "Tutti i Santi",
    observed: false,
  }),
  h("IT", "immaculate-conception", "Immaculate Conception", fixed(12, 8), {
    type: "National",
    localName: "Immacolata Concezione",
    observed: false,
  }),
  h("IT", "christmas", "Christmas Day", fixed(12, 25), {
    type: "National",
    localName: "Natale",
    contentId: "christmas",
    observed: false,
  }),
  h("IT", "st-stephens-day", "St. Stephen's Day", fixed(12, 26), {
    type: "National",
    localName: "Santo Stefano",
    contentId: "st-stephens-day",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* India                                                               */
/* ------------------------------------------------------------------ */

const IN: HolidayRuleDefinition[] = [
  h("IN", "republic-day", "Republic Day", fixed(1, 26), {
    type: "National",
    contentId: "republic-day-in",
    observed: false,
  }),
  h("IN", "maha-shivratri", "Maha Shivratri", explicit({
    2025: "2025-02-26",
    2026: "2026-02-15",
    2027: "2027-03-06",
    2028: "2028-02-23",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "holi", "Holi", explicit({
    2025: "2025-03-14",
    2026: "2026-03-04",
    2027: "2027-03-23",
    2028: "2028-03-11",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "eid-ul-fitr", "Eid-ul-Fitr", explicit({
    2025: "2025-03-31",
    2026: "2026-03-20",
    2027: "2027-03-10",
    2028: "2028-02-27",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "mahavir-jayanti", "Mahavir Jayanti", explicit({
    2025: "2025-04-10",
    2026: "2026-03-31",
    2027: "2027-04-19",
    2028: "2028-04-07",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "good-friday", "Good Friday", easter(-2), {
    type: "Gazetted",
    observed: false,
  }),
  h("IN", "buddha-purnima", "Buddha Purnima", explicit({
    2025: "2025-05-12",
    2026: "2026-05-01",
    2027: "2027-05-20",
    2028: "2028-05-08",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "bakrid", "Bakrid / Eid-ul-Adha", explicit({
    2025: "2025-06-07",
    2026: "2026-05-27",
    2027: "2027-05-17",
    2028: "2028-05-06",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "muharram", "Muharram", explicit({
    2025: "2025-07-06",
    2026: "2026-06-25",
    2027: "2027-06-16",
    2028: "2028-06-04",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "independence-day", "Independence Day", fixed(8, 15), {
    type: "National",
    contentId: "independence-day-in",
    observed: false,
  }),
  h("IN", "janmashtami", "Janmashtami", explicit({
    2025: "2025-08-16",
    2026: "2026-09-04",
    2027: "2027-08-25",
    2028: "2028-08-13",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "milad-un-nabi", "Milad-un-Nabi / Id-e-Milad", explicit({
    2025: "2025-09-05",
    2026: "2026-08-26",
    2027: "2027-08-15",
    2028: "2028-08-03",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "gandhi-jayanti", "Mahatma Gandhi Jayanti", fixed(10, 2), {
    type: "National",
    observed: false,
  }),
  h("IN", "dussehra", "Dussehra / Vijayadashami", explicit({
    2025: "2025-10-02",
    2026: "2026-10-20",
    2027: "2027-10-09",
    2028: "2028-09-27",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "diwali", "Diwali / Deepavali", explicit({
    2025: "2025-10-20",
    2026: "2026-11-08",
    2027: "2027-10-29",
    2028: "2028-10-17",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "guru-nanak-jayanti", "Guru Nanak Jayanti", explicit({
    2025: "2025-11-05",
    2026: "2026-11-24",
    2027: "2027-11-14",
    2028: "2028-11-02",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2028,
  }),
  h("IN", "christmas", "Christmas Day", fixed(12, 25), {
    type: "Gazetted",
    contentId: "christmas",
    observed: false,
  }),
];

export const HOLIDAY_RULES: HolidayRuleDefinition[] = [
  ...US,
  ...GB,
  ...CA,
  ...AU,
  ...FR,
  ...DE,
  ...IT,
  ...IN,
];

export function getRulesForCountry(country: CountryCode): HolidayRuleDefinition[] {
  return HOLIDAY_RULES.filter((rule) => rule.country === country);
}

export function findRuleBySlug(
  country: CountryCode,
  slug: string,
): HolidayRuleDefinition | undefined {
  return HOLIDAY_RULES.find(
    (rule) => rule.country === country && rule.slug === slug,
  );
}

export function findRuleById(
  country: CountryCode,
  id: string,
): HolidayRuleDefinition | undefined {
  return HOLIDAY_RULES.find(
    (rule) => rule.country === country && rule.id === id,
  );
}
