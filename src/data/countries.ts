import type { CountryCode, CountryInfo } from "../lib/holidayTypes";

export const COUNTRIES: Record<CountryCode, CountryInfo> = {
  US: {
    code: "US",
    slug: "us",
    businessSlug: "us",
    name: "United States",
    shortName: "US",
    flag: "🇺🇸",
    flagUrl: "/flags/us.svg",
    adjective: "US Federal",
    observedRule: "us-federal",
    businessSeoTitle: "US Business Days & Holiday Calculator",
    businessSeoDescription: (year: number) =>
      `Count business days in the US between two dates, excluding weekends and US federal holidays using observed dates. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How US federal holidays affect the count",
      intro:
        "The United States federal calendar includes eleven annual public holidays, from New Year's Day and Martin Luther King Jr. Day through Thanksgiving and Christmas Day.",
      rules:
        "Under federal rules, a holiday falling on Saturday is observed on the preceding Friday, while a holiday falling on Sunday is observed on the following Monday. When calculating business days, this tool excludes the observed weekday rather than the weekend calendar date.",
      scheduleNote:
        "Federal agencies, the US Postal Service, and bond markets close on all eleven federal holidays, while many private employers and retail banks also follow the Federal Reserve schedule. State-level observances such as Patriots' Day or local election days are not included automatically.",
    },
  },
  GB: {
    code: "GB",
    slug: "gb",
    businessSlug: "uk",
    name: "United Kingdom",
    shortName: "UK",
    flag: "🇬🇧",
    flagUrl: "/flags/gb.svg",
    adjective: "UK Bank",
    observedRule: "next-weekday",
    businessSeoTitle: "UK Business Days & Holiday Calculator",
    businessSeoDescription: (year: number) =>
      `Count business days in the UK between two dates, excluding weekends and UK public holidays using observed dates. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How UK bank holidays affect the count",
      intro:
        "The standard England and Wales calendar covers eight annual bank holidays: New Year's Day, Good Friday, Easter Monday, two May bank holidays, the August Summer Bank Holiday, Christmas Day, and Boxing Day.",
      rules:
        "Whenever a fixed UK bank holiday lands on Saturday or Sunday, a substitute day is moved to the next available weekday. If Christmas Day and Boxing Day both fall over a weekend, two consecutive substitute weekdays are assigned (such as Monday and Tuesday) so neither holiday is lost.",
      scheduleNote:
        "Clearing banks, government departments, and most corporate offices close on bank holidays. Scotland and Northern Ireland observe additional regional dates such as St Andrew's Day or the Battle of the Boyne that can be handled by adjusting non-working days.",
    },
  },
  CA: {
    code: "CA",
    slug: "ca",
    businessSlug: "canada",
    name: "Canada",
    shortName: "Canada",
    flag: "🇨🇦",
    flagUrl: "/flags/ca.svg",
    adjective: "Canadian Statutory",
    observedRule: "next-weekday",
    businessSeoTitle: "Canada Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in Canada between two dates, excluding weekends and Canadian statutory holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How Canadian statutory holidays affect the count",
      intro:
        "Canada mixes nationwide federal statutory holidays—such as New Year's Day, Good Friday, Canada Day, Labour Day, Thanksgiving, and Christmas—with widely observed civic and provincial holidays including Family Day and Victoria Day.",
      rules:
        "When New Year's Day, Canada Day, Remembrance Day, Christmas Day, or Boxing Day falls on a weekend, federal workplaces and banks observe a substitute holiday on the next available weekday, advancing Boxing Day further if Christmas already claimed Monday.",
      scheduleNote:
        "Because employment standards in Canada are divided between federal industries and ten provinces plus three territories, certain holidays such as Family Day, Civic Holiday, or National Day for Truth and Reconciliation vary by province and employer.",
    },
  },
  AU: {
    code: "AU",
    slug: "au",
    businessSlug: "australia",
    name: "Australia",
    shortName: "Australia",
    flag: "🇦🇺",
    flagUrl: "/flags/au.svg",
    adjective: "Australian National",
    observedRule: "next-weekday",
    businessSeoTitle: "Australia Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in Australia between two dates, excluding weekends and Australian public holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How Australian public holidays affect the count",
      intro:
        "Australia's national public holiday framework includes New Year's Day, Australia Day, Good Friday, Easter Monday, ANZAC Day, King's Birthday, Christmas Day, and Boxing Day.",
      rules:
        "Most Australian fixed holidays—except ANZAC Day—receive a substitute or additional weekday public holiday when they fall on a Saturday or Sunday, ensuring consecutive substitute days when Christmas and Boxing Day overlap the weekend.",
      scheduleNote:
        "Individual Australian states and territories add regional dates like Melbourne Cup Day in Victoria or distinct King's Birthday dates in Queensland and Western Australia, so verify state gazettes for local payroll or court deadlines.",
    },
  },
  FR: {
    code: "FR",
    slug: "fr",
    businessSlug: "france",
    name: "France",
    shortName: "France",
    flag: "🇫🇷",
    flagUrl: "/flags/fr.svg",
    adjective: "French National",
    observedRule: "none",
    businessSeoTitle: "France Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in France between two dates, excluding weekends and French public holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How French public holidays (jours fériés) affect the count",
      intro:
        "Metropolitan France recognises eleven statutory public holidays (jours fériés), combining civil anniversaries like Bastille Day, Victory Day, and Armistice Day with movable Christian feasts tied to Easter.",
      rules:
        "France does not shift weekend public holidays onto the following Monday or preceding Friday. If Bastille Day or Assumption Day falls on a Saturday or Sunday, no substitute weekday is granted automatically, so the working-day count only drops when the holiday lands Monday through Friday.",
      scheduleNote:
        "May in France frequently concentrates Labour Day, Victory Day, Ascension Day, and Whit Monday within a few weeks, creating popular 'faire le pont' bridge days where offices take an extra Friday off—though only statutory dates are excluded automatically.",
    },
  },
  DE: {
    code: "DE",
    slug: "de",
    businessSlug: "germany",
    name: "Germany",
    shortName: "Germany",
    flag: "🇩🇪",
    flagUrl: "/flags/de.svg",
    adjective: "German Federal",
    observedRule: "none",
    businessSeoTitle: "Germany Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in Germany between two dates, excluding weekends and German public holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How German federal holidays (Feiertage) affect the count",
      intro:
        "Germany observes nine nationwide public holidays across all sixteen Bundesländer: New Year's Day, Good Friday, Easter Monday, Tag der Arbeit, Ascension Day, Whit Monday, German Unity Day, and both days of Christmas.",
      rules:
        "Under German law, public holidays remain fixed on their actual calendar date with no weekend carry-over. When German Unity Day or Christmas falls on a Saturday or Sunday, offices do not close on Monday in lieu.",
      scheduleNote:
        "Several additional Christian and regional holidays—including Epiphany, Corpus Christi, All Saints' Day, and Reformation Day—apply only in specific German states such as Bavaria, Baden-Württemberg, or North Rhine-Westphalia.",
    },
  },
  IT: {
    code: "IT",
    slug: "it",
    businessSlug: "italy",
    name: "Italy",
    shortName: "Italy",
    flag: "🇮🇹",
    flagUrl: "/flags/it.svg",
    adjective: "Italian National",
    observedRule: "none",
    businessSeoTitle: "Italy Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in Italy between two dates, excluding weekends and Italian public holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How Italian national holidays affect the count",
      intro:
        "Italy observes twelve national public holidays across civil milestones—Liberation Day, Labour Day, and Festa della Repubblica—and Catholic feast days such as Epiphany, Ferragosto, All Saints' Day, Immaculate Conception, Christmas, and St. Stephen's Day.",
      rules:
        "Italian statutory holidays are not shifted to a nearby weekday when they fall on a weekend, so only holidays landing between Monday and Friday reduce the working-day count.",
      scheduleNote:
        "In addition to the national calendar, major Italian cities close offices for their patron saint's feast day—such as San Giovanni in Turin and Florence, or Saints Peter and Paul in Rome on June 29—and many businesses slow down around mid-August Ferragosto.",
    },
  },
  IN: {
    code: "IN",
    slug: "in",
    businessSlug: "india",
    name: "India",
    shortName: "India",
    flag: "🇮🇳",
    flagUrl: "/flags/in.svg",
    adjective: "Indian Gazetted",
    observedRule: "none",
    businessSeoTitle: "India Business Days & Holidays",
    businessSeoDescription: (year: number) =>
      `Count business days in India between two dates, excluding weekends and Indian gazetted holidays. See working days remaining in ${year}.`,
    businessGuide: {
      heading: "How Indian gazetted holidays affect the count",
      intro:
        "India's central calendar spans three fixed national holidays—Republic Day, Independence Day, and Gandhi Jayanti—alongside major Hindu, Islamic, Sikh, Jain, Buddhist, and Christian gazetted holidays whose dates shift each year by lunar calendars.",
      rules:
        "Central gazetted holidays in India are observed on their exact calendar date without shifting off weekends, so a festival falling on Sunday is not automatically carried over to Monday.",
      scheduleNote:
        "While central government offices follow the main gazetted list, Indian banks follow state-specific Negotiable Instruments Act calendars and private businesses often combine Saturday half-days or alternate Saturdays with state festival holidays.",
    },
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

/**
 * Regional groupings for cross-linking related country pages.
 * Each region shows countries from different continents/regions.
 */
export const RELATED_COUNTRIES: Record<CountryCode, CountryCode[]> = {
  US: ["CA", "GB", "AU"],
  CA: ["US", "GB", "AU"],
  GB: ["US", "CA", "DE", "FR"],
  FR: ["GB", "DE", "US", "CA"],
  DE: ["GB", "FR", "US", "CA", "IT"],
  IT: ["GB", "FR", "US", "DE"],
  IN: ["GB", "US", "CA", "AU"],
  AU: ["US", "CA", "GB"],
};
