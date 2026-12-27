/**
 * Days Since preset calculators.
 * Each preset defines a unique milestone tracker without duplicate slugs.
 */

export interface DaysSincePreset {
  /** URL slug for the page */
  slug: string;
  /** Display name of the calculator */
  title: string;
  /** Meta description (110-158 chars for clean SERP snippets) */
  description: string;
  /** Natural FAQ question phrasing */
  faqQuestion: string;
  /** Heading for the benefits card */
  benefitsHeading: string;
  /** Preset-specific explanation rendered on the detail page */
  whyTrack: string;
  /** Icon to display */
  icon: string;
  /** Category for grouping */
  category: "health" | "relationships" | "education" | "life";
  /** Suggested placeholder text for the date input */
  placeholder: string;
  /** Whether to show money-saved calculation (for consumable habits) */
  showMoneySaved?: boolean;
  /** Default cost per day for money-saved calculation */
  defaultCostPerDay?: number;
  /** Key milestones to display (days) */
  milestones: number[];
  /** Whether to show as elapsed ("since") vs countdown ("until") */
  mode: "since" | "until";
}

export const DAYS_SINCE_PRESETS: DaysSincePreset[] = [
  {
    slug: "last-cigarette",
    title: "Days Since Last Cigarette",
    description:
      "Track your smoke-free days, hours, and money saved since your last cigarette. See cigarettes avoided and celebrate health milestones from day 1 to year 2.",
    faqQuestion: "How do I count how many days since my last cigarette?",
    benefitsHeading: "Why track days since your last cigarette?",
    whyTrack:
      "Counting every smoke-free day makes early progress tangible during cravings and lets you measure cigarettes avoided and money saved alongside recovery milestones at 2 weeks, 3 months, and 1 year.",
    icon: "🚭",
    category: "health",
    placeholder: "When was your last cigarette?",
    showMoneySaved: true,
    defaultCostPerDay: 5.5,
    milestones: [1, 3, 7, 14, 30, 60, 90, 180, 365, 730],
    mode: "since",
  },
  {
    slug: "last-drink",
    title: "Days Since Last Drink",
    description:
      "Count your alcohol-free days and sobriety milestones in real time, plus estimate money saved since your last drink.",
    faqQuestion: "How do I track days since my last drink?",
    benefitsHeading: "Why track your alcohol-free days?",
    whyTrack:
      "Keeping a clear day count reinforces consistency during Dry January, sobriety goals, or mindful breaks from alcohol while showing how much you save week over week.",
    icon: "🍷",
    category: "health",
    placeholder: "When was your last drink?",
    showMoneySaved: true,
    defaultCostPerDay: 35,
    milestones: [1, 3, 7, 14, 30, 60, 90, 180, 365],
    mode: "since",
  },
  {
    slug: "quit-vaping",
    title: "Days Since Quit Vaping",
    description:
      "Track your vape-free streak with exact days, hours, and estimated savings since you stopped vaping.",
    faqQuestion: "How many days have passed since I quit vaping?",
    benefitsHeading: "Why track your vape-free streak?",
    whyTrack:
      "Seeing each nicotine-free day stack up helps break habitual triggers and highlights the recurring savings from pods, disposables, and e-liquids.",
    icon: "🚭",
    category: "health",
    placeholder: "Your quit vaping date",
    showMoneySaved: true,
    defaultCostPerDay: 25,
    milestones: [1, 3, 7, 14, 30, 60, 90, 180],
    mode: "since",
  },
  {
    slug: "started-diet",
    title: "Days Since Started Diet",
    description:
      "Count the exact days since you started your nutrition plan or diet, with progress milestones from week 1 through 1 year.",
    faqQuestion: "How many days has it been since I started my diet?",
    benefitsHeading: "Why track days on your nutrition plan?",
    whyTrack:
      "Sustainable nutrition habits take weeks to establish. Tracking total days helps you measure consistency across 30-day and 90-day phases rather than focusing only on daily scale fluctuations.",
    icon: "🥗",
    category: "health",
    placeholder: "When did you start your diet?",
    milestones: [1, 3, 7, 14, 30, 60, 90, 180, 365],
    mode: "since",
  },
  {
    slug: "last-workout",
    title: "Days Since Last Workout",
    description:
      "Check how many days have passed since your last workout or training session so you stay consistent and schedule rest days.",
    faqQuestion: "How do I check how many days since my last workout?",
    benefitsHeading: "Why track days since your last workout?",
    whyTrack:
      "Knowing the exact gap between workouts helps balance recovery with momentum so a short rest break does not quietly stretch into weeks off.",
    icon: "🏋️",
    category: "health",
    placeholder: "Your last workout date",
    milestones: [1, 3, 7, 14, 30],
    mode: "since",
  },
  {
    slug: "surgery",
    title: "Days Since Surgery",
    description:
      "Track post-operative recovery days and weeks since your surgery date with an exact elapsed day and hour count.",
    faqQuestion: "How do I count recovery days since surgery?",
    benefitsHeading: "Why track post-surgery recovery days?",
    whyTrack:
      "Post-op instructions and follow-up appointments are often measured in exact days or weeks after a procedure—such as 14-day suture checks or 6-week mobility milestones.",
    icon: "🫂",
    category: "health",
    placeholder: "Your surgery date",
    milestones: [1, 7, 14, 30, 60, 90, 180],
    mode: "since",
  },
  {
    slug: "wedding",
    title: "Days Since Wedding",
    description:
      "Count the exact days, hours, and anniversary milestones since your wedding day, including 1-year and 5-year markers.",
    faqQuestion: "How many days have we been married since our wedding?",
    benefitsHeading: "Why count the days since your wedding?",
    whyTrack:
      "Beyond annual anniversaries, couples love celebrating milestone day counts like 100 days, 500 days, 1,000 days, and 5-year (1,825-day) markers.",
    icon: "💍",
    category: "relationships",
    placeholder: "Your wedding date",
    milestones: [30, 90, 180, 365, 730, 1095, 1460, 1825],
    mode: "since",
  },
  {
    slug: "first-date",
    title: "Days Since First Date",
    description:
      "Calculate how many days you have been together since your first date or day you met, with live hours and milestone progress.",
    faqQuestion: "How many days have we been together since our first date?",
    benefitsHeading: "Why track days since your first date?",
    whyTrack:
      "Whether you celebrate monthly milestones or surprise your partner on day 500 or 1,000 together, an exact day count turns any calendar date into a memorable milestone.",
    icon: "💕",
    category: "relationships",
    placeholder: "Your first date",
    milestones: [7, 14, 30, 90, 180, 365, 730, 1095],
    mode: "since",
  },
  {
    slug: "birthday",
    title: "Days Since Birthday",
    description:
      "Find out how many days old you are or how many days have passed since any birthday, complete with hours and milestone markers.",
    faqQuestion: "How do I calculate how many days since my birthday?",
    benefitsHeading: "Why count the days since your birth date?",
    whyTrack:
      "Measuring age in days lets you spot fun milestones like your 10,000th day alive, or quickly check exact days since your most recent birthday.",
    icon: "🎂",
    category: "life",
    placeholder: "Enter your birth date",
    milestones: [365, 730, 1095, 1825, 2555, 3650],
    mode: "since",
  },
  {
    slug: "baby-born",
    title: "Days Since Baby Born",
    description:
      "Track your newborn's exact age in days, weeks, and hours since their birth date through the first full year.",
    faqQuestion: "How many days old is my baby since birth?",
    benefitsHeading: "Why track days since your baby was born?",
    whyTrack:
      "Pediatric checkups, sleep regressions, and early developmental stages move fast in the first 365 days, making an exact day and week counter handy for parents.",
    icon: "👶",
    category: "life",
    placeholder: "Your baby's birth date",
    milestones: [1, 7, 30, 90, 180, 365],
    mode: "since",
  },
  {
    slug: "moved-to-city",
    title: "Days Since Moving to New City",
    description:
      "Track how long you have lived in a new city or home since move-in day, from your first month through multi-year milestones.",
    faqQuestion: "How many days have I lived here since moving?",
    benefitsHeading: "Why track days since moving to a new city?",
    whyTrack:
      "Settling into a new city takes time—plus exact residence day counts are often needed for leases, tax residency rules, and driver's license deadlines.",
    icon: "🏙️",
    category: "life",
    placeholder: "Your move-in date",
    milestones: [30, 90, 180, 365, 730, 1095],
    mode: "since",
  },
  {
    slug: "new-job",
    title: "Days Since New Job",
    description:
      "Calculate your exact tenure in days since starting a new job—great for 90-day probation checks and work anniversaries.",
    faqQuestion: "How many days have I worked at my new job?",
    benefitsHeading: "Why track days since starting a new job?",
    whyTrack:
      "Employers commonly tie probation reviews, benefits eligibility, and stock or bonus cliffs to 30-, 60-, 90-, and 365-day tenure checkpoints.",
    icon: "💼",
    category: "life",
    placeholder: "Your start date at this job",
    milestones: [30, 60, 90, 180, 365, 730, 1095],
    mode: "since",
  },
  {
    slug: "graduation",
    title: "Days Since Graduation",
    description:
      "Count the exact days and years since your graduation ceremony, tracking milestones from your first 90 days to 5 years post-grad.",
    faqQuestion: "How many days have passed since graduation?",
    benefitsHeading: "Why track days since graduation?",
    whyTrack:
      "From tracking post-graduation grace periods on student loans and visas to celebrating 1-year and 5-year alumni milestones, an exact day count keeps every date clear.",
    icon: "🎓",
    category: "education",
    placeholder: "Your graduation date",
    milestones: [30, 90, 180, 365, 730, 1095, 1825],
    mode: "since",
  },
];

export const DAYS_SINCE_BY_SLUG: Record<string, DaysSincePreset> = Object.fromEntries(
  DAYS_SINCE_PRESETS.map((preset) => [preset.slug, preset]),
);

/**
 * Get all unique categories from presets
 */
export function getAllCategories(): string[] {
  return Array.from(new Set(DAYS_SINCE_PRESETS.map((p) => p.category)));
}

/**
 * Get presets filtered by category
 */
export function getPresetsByCategory(category: string): DaysSincePreset[] {
  return DAYS_SINCE_PRESETS.filter((p) => p.category === category);
}
