import type { HolidayContent } from "../lib/holidayTypes";

/**
 * Country-specific holiday copy for holidays shared across two or more
 * countries, keyed as `<country_lower>:<slug>` (e.g. `us:christmas`).
 * Each entry opens with the country name and includes country-specific
 * observance, legal/substitute-day rules, and local planning details so
 * sibling holiday pages stay factually accurate and distinct.
 */
export const SHARED_HOLIDAY_CONTENT: Record<string, HolidayContent> = {
  /* ---------------- New Year's Day (US, GB, CA, AU, FR, DE, IT) ---------------- */
  "us:new-years-day": {
    summary:
      "New Year's Day on January 1 is a US federal holiday. Live countdown, next five years of dates and US observed weekday rules.",
    about:
      "In the United States, New Year's Day opens the civil year on January 1 and is one of eleven federal holidays established under Title 5 of the U.S. Code. Federal agencies, the US Postal Service, and major financial exchanges close for the day.",
    history:
      "Congress designated January 1 as a federal holiday for District of Columbia workers in 1870 and extended it nationwide in 1885. Modern US traditions center on Times Square in New York City, college football bowl games, and the Rose Parade in Pasadena.",
    observance:
      "Under US federal observance rules, if January 1 falls on a Saturday, federal offices close on Friday, December 31; if it falls on a Sunday, offices close on Monday, January 2. Private employers and retail chains often remain open on New Year's Day while banks and courts stay closed.",
    planning:
      "Because federal offices and Automated Clearing House (ACH) bank transfers pause on January 1 (or its US observed weekday), payroll runs and wire settlements around year-end frequently clear one business day later.",
  },
  "gb:new-years-day": {
    summary:
      "New Year's Day on January 1 is a UK bank holiday. Live countdown, five-year calendar and UK substitute-day rules.",
    about:
      "In the United Kingdom, New Year's Day on January 1 is a statutory bank holiday across England, Wales, Scotland, and Northern Ireland. High-street banks, government departments, and the London Stock Exchange remain closed.",
    history:
      "New Year's Day became a bank holiday in Scotland under the Bank Holidays Act 1871 and was added for England, Wales, and Northern Ireland in 1974 by royal proclamation under the Banking and Financial Dealings Act 1971.",
    observance:
      "When January 1 falls on a Saturday or Sunday in the UK, a substitute bank holiday is moved to the following Monday. In Scotland, January 2 is also a separate bank holiday (moved to Tuesday if January 1 or 2 clashes with a weekend) as part of Hogmanay celebrations.",
    planning:
      "UK rail networks and London Underground frequently run reduced Sunday-style timetables on January 1, and BACS/CHAPS clearing does not process until the next working day.",
  },
  "ca:new-years-day": {
    summary:
      "New Year's Day on January 1 is a Canadian statutory holiday. Live countdown, five-year dates and federal observed rules.",
    about:
      "In Canada, New Year's Day on January 1 is a nationwide statutory holiday recognised under the Canada Labour Code as well as every provincial and territorial employment act.",
    history:
      "Celebrated as Jour de l'An in Quebec and New Year's Day across English-speaking provinces, January 1 has been anchored in Canadian federal statute since Confederation in 1867, carrying over earlier British North American customs.",
    observance:
      "For federally regulated workplaces in Canada, when January 1 falls on a Saturday or Sunday, employees receive a paid holiday on the preceding Friday or following Monday (typically Monday in banking and civil service schedules). Provincial rules determine whether private-sector staff take Monday off in lieu.",
    planning:
      "Government offices, Canada Post, and Canadian chartered banks close on January 1 (and on the Monday substitute day for clearing), while major urban transit agencies run holiday schedules.",
  },
  "au:new-years-day": {
    summary:
      "New Year's Day on January 1 is an Australian national public holiday. Live countdown, next five years and state substitute rules.",
    about:
      "In Australia, New Year's Day is a nationwide public holiday marked in mid-summer across all eight states and territories, under the Fair Work Act's National Employment Standards.",
    history:
      "January 1 carries extra historical significance in Australia because the Commonwealth of Australia was officially inaugurated on January 1, 1901, when the six colonies federated.",
    observance:
      "Across Australian states and territories, when New Year's Day falls on a Saturday or Sunday, an additional or substitute public holiday is declared on Monday, January 2 or January 3—though exact penalty-rate rules for working on the actual January 1 versus Monday differ between New South Wales, Victoria, and Western Australia.",
    planning:
      "Expect summer beach crowds, Sydney Harbour clean-up traffic, and restricted retail trading hours in states like South Australia and Western Australia alongside full bank and government closures.",
  },
  "fr:new-years-day": {
    summary:
      "New Year's Day (Jour de l'An) on January 1 is a French public holiday. Live countdown and the next five years of dates.",
    about:
      "In France, January 1—known locally as Jour de l'An—is one of the eleven statutory public holidays (jours fériés) defined in Article L3133-1 of the French Labour Code (Code du travail).",
    history:
      "France formally standardized January 1 as the start of the civil year under the Edict of Roussillon issued by King Charles IX in 1564, long before the Gregorian reform.",
    observance:
      "French labour law does not shift Jour de l'An onto Monday when January 1 falls on a Saturday or Sunday. Because it falls during the school Christmas holidays (vacances de Noël), schools remain closed regardless of the weekday.",
    planning:
      "French town halls, prefectures, post offices (La Poste), and most neighbourhood bakeries or supermarkets close on January 1, and SNCF intercity trains operate a lighter holiday timetable.",
  },
  "de:new-years-day": {
    summary:
      "New Year's Day (Neujahr) on January 1 is a German federal holiday. Live countdown and five-year calendar for Germany.",
    about:
      "In Germany, Neujahr on January 1 is a legal public holiday across all sixteen federal states (Bundesländer), governed by each state's holiday statute (Feiertagsgesetz).",
    history:
      "January 1 was established uniformly across German territories alongside the Gregorian calendar and later codified in modern state holiday laws following 1949, following Silvester celebrations on December 31.",
    observance:
      "German law never moves Neujahr to a Monday when January 1 falls on a weekend. Retail stores and supermarkets are required to close under state shop-closing laws (Ladenöffnungsgesetze), aside from exemptions at major train stations and airports.",
    planning:
      "In Germany, plan grocery shopping before December 31 evening, as supermarkets close early on Silvester and stay shut throughout January 1.",
  },
  "it:new-years-day": {
    summary:
      "New Year's Day (Capodanno) on January 1 is an Italian national holiday. Live countdown and next five years of dates for Italy.",
    about:
      "In Italy, January 1 is celebrated as Capodanno and recognised nationwide as a civil public holiday under Law 260 of 1949, bridging New Year's Eve (San Silvestro) and the Epiphany season.",
    history:
      "Continuing the Roman calendar's choice of January 1—when new consuls took office—modern Italy keeps Capodanno as a day of family lunches, traditional lentil dishes, and municipal concerts.",
    observance:
      "Italy does not grant a substitute Monday off when Capodanno falls on Saturday or Sunday, so working-day reductions only apply when January 1 lands between Monday and Friday.",
    planning:
      "Government offices, banks, schools, and most retail shops close across Italy on January 1, while some state museums participate in free or holiday-hour cultural openings.",
  },

  /* ---------------- Christmas Day (US, GB, CA, AU, FR, DE, IT, IN) ---------------- */
  "us:christmas": {
    summary:
      "Christmas Day on December 25 is a US federal holiday. Live countdown, next five years of dates and US observed rules.",
    about:
      "In the United States, Christmas Day on December 25 is one of the eleven federal public holidays, marked nationwide across both religious services and secular family gatherings.",
    history:
      "December 25 became a US federal holiday in 1870 when Congress passed legislation designating Christmas, New Year's Day, Independence Day, and Thanksgiving as paid days off for federal workers in Washington, D.C.",
    observance:
      "When December 25 falls on a Saturday in the US, the federal government observes Christmas on Friday, December 24; when it falls on a Sunday, the federal holiday moves to Monday, December 26. The New York Stock Exchange and Nasdaq close on the observed federal date.",
    planning:
      "Nearly all US retail stores, grocery chains, banks, and parcel carriers halt operations on December 25, with reduced hours on Christmas Eve.",
  },
  "gb:christmas": {
    summary:
      "Christmas Day on December 25 is a UK bank holiday. Live countdown, five-year calendar and UK substitute-day rules.",
    about:
      "In the United Kingdom, Christmas Day on December 25 is a traditional common-law and statutory bank holiday across England, Wales, Scotland, and Northern Ireland.",
    history:
      "Under the Bank Holidays Act 1871 and subsequent Banking and Financial Dealings Act 1971, Christmas Day (together with Good Friday) holds special status in England and Wales as a customary public holiday backed by Royal Proclamation whenever weekend substitutions apply.",
    observance:
      "If Christmas Day lands on Saturday in the UK, Boxing Day lands on Sunday—so Monday, December 27 and Tuesday, December 28 become consecutive substitute bank holidays. If Christmas Day falls on Sunday, Monday, December 26 serves for Boxing Day and Tuesday, December 27 becomes the Christmas substitute bank holiday.",
    planning:
      "Most UK rail operators run zero train services on December 25, London Underground shuts down completely, and large shops over 280 square metres in England and Wales are barred from opening by the Christmas Day (Trading) Act 2004.",
  },
  "ca:christmas": {
    summary:
      "Christmas Day on December 25 is a Canadian statutory holiday. Live countdown, five-year dates and substitute-day rules.",
    about:
      "In Canada, Christmas Day on December 25 is a universal statutory public holiday across all provinces, territories, and federally regulated industries.",
    history:
      "Established in Canadian statutory law since the 19th century, December 25 is followed by Boxing Day on December 26, forming a two-day holiday period in federal workplaces and Ontario.",
    observance:
      "Under the Canada Labour Code, when December 25 falls on a Saturday or Sunday, federal employees receive a substitute holiday on the next working day (typically Monday, December 27, pushing Boxing Day observation to Tuesday when both fall on the weekend).",
    planning:
      "Canadian chartered banks, federal offices, schools, and nearly all retail outlets close on December 25, with intercity transit running holiday schedules.",
  },
  "au:christmas": {
    summary:
      "Christmas Day on December 25 is an Australian national public holiday. Live countdown, five-year dates and substitute rules.",
    about:
      "In Australia, Christmas Day on December 25 is a nationwide public holiday occurring in early summer, recognised under the Fair Work Act across every state and territory.",
    history:
      "Brought by British settlers in the 18th and 19th centuries, Christmas in Australia evolved distinct summer customs—such as Carols by Candlelight, outdoor barbecues, and seafood lunches—while retaining December 25 statutory protection.",
    observance:
      "When December 25 falls on a Saturday or Sunday in Australia, states declare an additional or substitute Monday/Tuesday public holiday alongside December 25 itself, so employees working December 25 still qualify for public holiday penalty rates in most jurisdictions.",
    planning:
      "Major supermarkets and department stores close across Australia on December 25 under restricted trading laws, while major airports and beaches see peak summer holiday travel.",
  },
  "fr:christmas": {
    summary:
      "Christmas Day (Noël) on December 25 is a French public holiday. Live countdown and five-year calendar for France.",
    about:
      "In France, December 25 is celebrated as Noël and is one of the country's eleven official jours fériés under the French Labour Code.",
    history:
      "French Christmas customs blend Catholic traditions—such as Réveillon dinners on December 24 and midnight Mass—with municipal Christmas markets (marchés de Noël), especially in Alsace.",
    observance:
      "Across mainland France, December 25 never shifts to Monday if it lands on a weekend. In the eastern départements of Bas-Rhin, Haut-Rhin, and Moselle (Alsace-Moselle), December 26 (Saint-Étienne) is also a statutory local holiday.",
    planning:
      "French public offices, banks, and schools (on winter break) close on December 25, though many bakeries and brasseries open briefly in the morning.",
  },
  "de:christmas": {
    summary:
      "Christmas Day (1. Weihnachtstag) on December 25 is a German federal holiday. Live countdown and five-year dates for Germany.",
    about:
      "In Germany, December 25 is the First Day of Christmas (Erster Weihnachtstag) and is a mandatory statutory holiday in all sixteen federal states.",
    history:
      "Following Heiligabend (Christmas Eve) on December 24—when gift exchanges and evening family meals typically occur—December 25 and December 26 (Zweiter Weihnachtstag) form two consecutive legal holidays.",
    observance:
      "Germany does not assign substitute Mondays if December 25 falls on Saturday or Sunday. Under state shop-closing acts, retail stores remain shut throughout both December 25 and December 26.",
    planning:
      "Shop early on December 24 before midday/14:00 closing deadlines in Germany, as supermarkets stay closed for two full consecutive days on December 25–26.",
  },
  "it:christmas": {
    summary:
      "Christmas Day (Natale) on December 25 is an Italian national holiday. Live countdown and five-year calendar for Italy.",
    about:
      "In Italy, December 25 is Natale, a national civil and religious holiday recognised across the entire country and followed immediately by Santo Stefano on December 26.",
    history:
      "Italian Christmas traditions date back to early Christian Rome and St. Francis of Assisi's 13th-century nativity scenes (presepi), stretching across a festive season from December 8 through Epiphany on January 6.",
    observance:
      "Natale remains fixed on December 25 with no Monday substitute day if it falls on a weekend. Most workplaces, banks, and shops stay closed on both December 25 and December 26.",
    planning:
      "Restaurants often require advance reservations for Christmas lunch in Italy, and local buses and regional Trenitalia lines run reduced holiday timetables.",
  },
  "in:christmas": {
    summary:
      "Christmas Day on December 25 is a gazetted holiday in India. Live countdown, five-year calendar and closure details for India.",
    about:
      "In India, Christmas Day (Bada Din) on December 25 is a central government gazetted public holiday observed across all states and union territories.",
    history:
      "Christianity has deep historical roots in India—particularly in Kerala, Goa, Mumbai, and the northeastern states—making December 25 one of the country's nationwide religious holidays alongside Hindu, Islamic, Sikh, Jain, and Buddhist observances.",
    observance:
      "Central government offices, courts, schools, and scheduled banks close across India on December 25 without weekend carry-over. In Christian-majority states such as Goa, Mizoram, Meghalaya, and Nagaland, festivities and regional closures often extend across Christmas Eve and December 26.",
    planning:
      "While banks and government offices close nationwide on December 25, retail malls, restaurants, and tourist hubs across India generally stay open with extended festive hours.",
  },

  /* ---------------- Good Friday (GB, CA, AU, DE, IN) ---------------- */
  "gb:good-friday": {
    summary:
      "Good Friday before Easter Sunday is a UK bank holiday. Live countdown, next five years of dates and UK trading rules.",
    about:
      "In the United Kingdom, Good Friday is a statutory bank holiday observed two days before Easter Sunday across England, Wales, Scotland, and Northern Ireland.",
    history:
      "Historically treated as a common-law holiday alongside Christmas Day in England and Wales, Good Friday was formally listed in the Bank Holidays Act 1871 for Scotland and codified across the UK in the Banking and Financial Dealings Act 1971.",
    observance:
      "Because Good Friday always falls on a Friday in late March or April, it never requires weekend substitution. Together with Easter Monday (except where Easter Monday is omitted in parts of Scotland), it creates a four-day long weekend across England, Wales, and Northern Ireland.",
    planning:
      "UK clearing banks, schools, government offices, and the London Stock Exchange close on Good Friday, while many supermarkets stay open on Sunday-style or slightly shorter hours.",
  },
  "ca:good-friday": {
    summary:
      "Good Friday is a Canadian statutory holiday before Easter Sunday. Live countdown, five-year dates and provincial rules.",
    about:
      "In Canada, Good Friday is a federal statutory holiday under the Canada Labour Code and a public holiday across almost every province and territory.",
    history:
      "Following British legal traditions, Good Friday has been observed in Canadian employment statutes since the 19th century as the primary spring public holiday ahead of Easter.",
    observance:
      "In nine provinces and all three territories, Good Friday is a statutory holiday, while Quebec employment law allows employers to choose either Good Friday or Easter Monday as the paid statutory day off (most financial and federal workplaces close on Good Friday).",
    planning:
      "Federal offices, Canada Post, schools, and Canadian financial markets (TSX) close on Good Friday; Easter Monday is a non-statutory holiday mainly affecting federal civil servants and schools.",
  },
  "au:good-friday": {
    summary:
      "Good Friday is an Australian national public holiday. Live countdown, five-year dates and Australian trading restrictions.",
    about:
      "In Australia, Good Friday is one of the few strictly observed national public holidays across every state and territory under the Fair Work Act.",
    history:
      "Good Friday has long been treated as one of Australia's most restricted trading days of the year, alongside Christmas Day and ANZAC Day morning.",
    observance:
      "Good Friday always lands on a Friday and carries mandatory retail, hospitality, and liquor-licensing restrictions across most Australian states, with major supermarket chains required to close nationwide.",
    planning:
      "Stock up on groceries on Thursday before Good Friday in Australia, as supermarkets and bottle shops are closed in most states and public transport runs on Sunday timetables.",
  },
  "de:good-friday": {
    summary:
      "Good Friday (Karfreitag) is a German federal holiday. Live countdown, five-year calendar and German silent-day rules.",
    about:
      "In Germany, Karfreitag (Good Friday) is a statutory public holiday observed across all sixteen federal states (Bundesländer).",
    history:
      "Rooted in Christian observance of the Passion, Karfreitag became a nationwide protected public holiday across German states and carries special statutory status as a silent day (stiller Tag).",
    observance:
      "All German states enforce Tanzverbot (a ban on public dancing, live club music, and certain public sporting or entertainment events) on Karfreitag, though the exact hours vary by Bundesland. Combined with Ostermontag, it creates a four-day Easter weekend.",
    planning:
      "Retail shops and supermarkets across Germany stay closed on Karfreitag, open for normal Saturday shopping between Good Friday and Easter Sunday, and close again on Easter Sunday and Easter Monday.",
  },
  "in:good-friday": {
    summary:
      "Good Friday is a central gazetted holiday in India. Live countdown, five-year dates and Indian bank closure details.",
    about:
      "In India, Good Friday is listed as a central government gazetted holiday observed two days before Easter Sunday, governed by the Negotiable Instruments Act for banks.",
    history:
      "Introduced as an official holiday during the 19th century and retained in independent India's central calendar, Good Friday reflects the country's recognition of major religious observances across communities.",
    observance:
      "Central government offices, courts, and banks in most Indian states close on Good Friday, though a few state governments list it as a restricted or regional holiday depending on local state calendars.",
    planning:
      "Verify state bank holiday schedules and stock market calendars (NSE/BSE typically close on Good Friday) before scheduling settlement deadlines in late March or April.",
  },

  /* ---------------- Easter Monday (GB, AU, FR, DE, IT) ---------------- */
  "gb:easter-monday": {
    summary:
      "Easter Monday is a UK bank holiday after Easter Sunday. Live countdown, five-year calendar and regional UK notes.",
    about:
      "In the United Kingdom, Easter Monday is a statutory bank holiday in England, Wales, and Northern Ireland, closing out the four-day Easter weekend.",
    history:
      "Codified in the Bank Holidays Act 1871 for England, Wales, and Ireland, Easter Monday has long been marked as a spring leisure day featuring fairs, sports fixtures, and family travel.",
    observance:
      "Note that Easter Monday is not a statutory bank holiday in Scotland (where local authorities set separate spring school and council holidays), though UK-wide clearing banks and London financial markets remain closed.",
    planning:
      "Expect heavy motorway traffic on Monday afternoon across England and Wales, reduced rail engineering schedules, and Sunday-like trading hours at many retail parks.",
  },
  "au:easter-monday": {
    summary:
      "Easter Monday is an Australian public holiday after Easter Sunday. Live countdown, five-year dates and state rules.",
    about:
      "In Australia, Easter Monday is a public holiday across every state and territory under the Fair Work Act, completing the four-day national Easter break.",
    history:
      "Observed since colonial times alongside Good Friday, Easter Monday is a traditional day for regional shows, sporting events, and family travel back from coastal holiday towns.",
    observance:
      "All Australian states and territories treat Easter Monday as a public holiday (with Easter Saturday and Easter Sunday also gazetted as public holidays in several states such as NSW, Victoria, Queensland, and South Australia).",
    planning:
      "Banks, post offices, and government offices stay closed on Easter Monday in Australia, while most major supermarkets and shopping centres reopen under public-holiday hours.",
  },
  "fr:easter-monday": {
    summary:
      "Easter Monday (Lundi de Pâques) is a French public holiday. Live countdown and five-year calendar for France.",
    about:
      "In France, Lundi de Pâques (Easter Monday) is one of the eleven statutory jours fériés listed in Article L3133-1 of the French Labour Code.",
    history:
      "Traditionally marking the start of the Octave of Easter in Catholic Europe, Easter Monday became a civil public holiday in France under the Concordat era and remains protected under modern labour law.",
    observance:
      "Unlike Labour Day on May 1, Easter Monday work and overtime rules depend on collective agreements, though public administrations, schools, and banks close across France.",
    planning:
      "Expect busy Autoroute traffic returning to Paris and Lyon on Monday evening, with museums and tourist attractions mostly open while post offices and town halls remain closed.",
  },
  "de:easter-monday": {
    summary:
      "Easter Monday (Ostermontag) is a German federal holiday. Live countdown and five-year dates for Germany.",
    about:
      "In Germany, Ostermontag (Easter Monday) is a nationwide legal public holiday in all sixteen federal states, completing the four-day Osterwochenende.",
    history:
      "Retained across Protestant and Catholic German states alike after centuries of church observance, Ostermontag is celebrated with family lunches, Easter egg hunts, and traditional Osterwanderungen (spring walks).",
    observance:
      "Unlike Karfreitag, Ostermontag does not impose silent-day dancing bans, though state shop-closing laws keep retail stores and supermarkets shut across Germany.",
    planning:
      "Remember that German supermarkets are closed on Karfreitag, Sunday, and Ostermontag—only Saturday in between offers regular retail opening hours.",
  },
  "it:easter-monday": {
    summary:
      "Easter Monday (Pasquetta) is an Italian national holiday. Live countdown, five-year dates and Pasquetta customs.",
    about:
      "In Italy, Easter Monday—officially Lunedì dell'Angelo and universally called Pasquetta ('Little Easter')—is a nationwide public holiday.",
    history:
      "Introduced as a national civil holiday after World War II to extend Easter Sunday, Pasquetta recalls the Gospel account of the disciples on the road to Emmaus.",
    observance:
      "Unlike Easter Sunday, when families gather indoors, Pasquetta in Italy is traditionally spent outdoors on countryside picnics, coastal trips, and town festivals.",
    planning:
      "Government offices, banks, and schools close across Italy on Pasquetta; roads to lakes, beaches, and agriturismi are especially busy, while many tourist museums remain open.",
  },

  /* ---------------- Boxing Day (GB, CA, AU) ---------------- */
  "gb:boxing-day": {
    summary:
      "Boxing Day on December 26 is a UK bank holiday. Live countdown, five-year calendar and UK substitute-day rules.",
    about:
      "In the United Kingdom, Boxing Day on December 26 is a statutory bank holiday across England, Wales, Scotland, and Northern Ireland.",
    history:
      "The name dates to 18th- and 19th-century customs of giving Christmas boxes of money or gifts to tradespeople and domestic staff on the first weekday after Christmas; Boxing Day was codified as a bank holiday in England, Wales, and Ireland in 1871 and added in Scotland in 1974.",
    observance:
      "When December 26 falls on Saturday or Sunday in the UK, a substitute bank holiday is declared on Monday, December 28 (or Tuesday, December 28 if Christmas Day already moved to Monday, December 27).",
    planning:
      "Boxing Day is traditionally a major UK retail sales day and Premier League/rugby football fixture date, though banks, post offices, and government services remain closed.",
  },
  "ca:boxing-day": {
    summary:
      "Boxing Day on December 26 is a Canadian federal holiday. Live countdown, five-year dates and provincial differences.",
    about:
      "In Canada, Boxing Day on December 26 is a statutory holiday for federally regulated workers—such as banks, telecoms, and federal ministries—and a provincial statutory holiday in Ontario.",
    history:
      "Inherited from British Commonwealth tradition, December 26 evolved in Canada from charitable gift-giving and sporting fixtures into a major post-Christmas retail and family day.",
    observance:
      "Outside Ontario and federally regulated industries, Boxing Day is an optional or non-statutory holiday in provinces like British Columbia, Alberta, and Quebec, even when many corporate offices stay closed between Christmas and New Year.",
    planning:
      "When December 26 falls on a weekend, federal employers and Canadian banks move the observed day to Monday (or Tuesday if Christmas claimed Monday). Retail stores across Canada typically open for Boxing Week sales.",
  },
  "au:boxing-day": {
    summary:
      "Boxing Day on December 26 is an Australian public holiday. Live countdown, five-year dates and state rules.",
    about:
      "In Australia, December 26 is a nationwide public holiday—called Boxing Day across most of the country and Proclamation Day in South Australia.",
    history:
      "Observed since Australia's colonial era, December 26 is anchored in national culture by the Boxing Day Test cricket match at the Melbourne Cricket Ground and the start of the Sydney to Hobart Yacht Race.",
    observance:
      "When December 26 lands on a Saturday or Sunday in Australia, states assign an additional or substitute Monday or Tuesday public holiday (coordinating with Christmas Day substitutions when both fall over the weekend).",
    planning:
      "Australian banks, government agencies, and post offices close on December 26, while major shopping centres open early for Boxing Day clearance sales.",
  },

  /* ---------------- St. Stephen's Day (DE, IT) ---------------- */
  "de:st-stephens-day": {
    summary:
      "St. Stephen's Day (2. Weihnachtstag) on December 26 is a German federal holiday. Live countdown and five-year dates.",
    about:
      "In Germany, December 26 is officially Zweiter Weihnachtstag (Second Day of Christmas, also linked to St. Stephen) and is a mandatory statutory holiday in all sixteen federal states.",
    history:
      "Germany has long observed two consecutive legal Christmas holidays so extended families can visit relatives on December 26 after quieter celebrations on Christmas Eve and December 25.",
    observance:
      "German holiday law makes no weekend substitution if December 26 falls on Saturday or Sunday. Under state shop-closing laws, all general retail stores and supermarkets remain shut on December 26.",
    planning:
      "Expect two full consecutive days of supermarket closures across Germany on December 25 and 26; restaurants typically require reservations for Zweiter Weihnachtstag lunches.",
  },
  "it:st-stephens-day": {
    summary:
      "St. Stephen's Day (Santo Stefano) on December 26 is an Italian national holiday. Live countdown and five-year dates.",
    about:
      "In Italy, December 26 is Santo Stefano, a nationwide civil and Catholic public holiday honouring Saint Stephen, the first Christian martyr, immediately following Natale.",
    history:
      "Santo Stefano was added to Italy's official public holiday list by Law 260 of 1949 to give workers an additional post-Christmas day of rest alongside family visits.",
    observance:
      "Like other Italian national holidays, Santo Stefano does not move to Monday if December 26 falls on a Saturday or Sunday. Offices, banks, and schools stay closed across the country.",
    planning:
      "Many Italian families use Santo Stefano to visit nativity scenes (presepi), attend midday lunches, or travel to mountain resorts, while transit runs on holiday schedules.",
  },

  /* ---------------- Ascension Day (FR, DE) ---------------- */
  "fr:ascension-day": {
    summary:
      "Ascension Day (l'Ascension) is a French public holiday 39 days after Easter. Live countdown and five-year dates.",
    about:
      "In France, Jeudi de l'Ascension falls on the Thursday 39 days after Easter Sunday and is one of France's eleven statutory jours fériés.",
    history:
      "Celebrated by the Western Christian church since the fourth century, Ascension Thursday was retained in French civil law under Article L3133-1 of the Code du travail.",
    observance:
      "Because Ascension always lands on a Thursday in May or early June, it is the single most common occasion in France for 'faire le pont'—taking Friday off for a four-day weekend. Schools in France frequently close on the Friday after Ascension (Pont de l'Ascension).",
    planning:
      "Government offices, banks, and schools close across France on Ascension Thursday, and many small businesses also close on Friday.",
  },
  "de:ascension-day": {
    summary:
      "Ascension Day (Christi Himmelfahrt) is a German federal holiday 39 days after Easter. Live countdown and five-year dates.",
    about:
      "In Germany, Christi Himmelfahrt falls on the Thursday 39 days after Easter Sunday and is a legal public holiday across all sixteen federal states.",
    history:
      "Observed since medieval times as a feast of the Ascension, the Thursday holiday also became widely celebrated across Germany as Vatertag (Father's Day) or Herrentag in the late 19th century.",
    observance:
      "Many German employees take the following Friday as a Brückentag (bridge day), while retail stores and offices must close on Thursday itself under state holiday laws.",
    planning:
      "Expect quiet retail streets on Thursday, busy hiking trails and beer gardens for Vatertag outings, and heavier regional train travel through Sunday.",
  },

  /* ---------------- Whit Monday (FR, DE) ---------------- */
  "fr:whit-monday": {
    summary:
      "Whit Monday (Lundi de Pentecôte) is a French public holiday 50 days after Easter. Live countdown and five-year dates.",
    about:
      "In France, Lundi de Pentecôte falls on the Monday after Pentecost (50 days after Easter Sunday) and remains one of the eleven statutory jours fériés in the French Labour Code.",
    history:
      "Between 2005 and 2007, France briefly made Lundi de Pentecôte the default unpaid 'Journée de solidarité pour l'autonomie' to fund elder and disability care; since 2008, employers and unions may choose another day instead.",
    observance:
      "As a result, French schools and public administrations close on Whit Monday in most cases, while some private companies stay open and assign employees to work it as their solidarity day.",
    planning:
      "Confirm directly with French offices, banks, or suppliers whether they observe Lundi de Pentecôte as a day off or designate it as their Journée de solidarité.",
  },
  "de:whit-monday": {
    summary:
      "Whit Monday (Pfingstmontag) is a German federal holiday 50 days after Easter. Live countdown and five-year dates.",
    about:
      "In Germany, Pfingstmontag (Whit Monday) falls 50 days after Easter Sunday and is a mandatory statutory public holiday across every federal state.",
    history:
      "Marking the second day of Pentecost (Pfingsten), Pfingstmontag has remained protected uniformly in all sixteen Bundesländer, often opening a week or two of school Pfingstferien in southern states like Bavaria and Baden-Württemberg.",
    observance:
      "There is no optional 'solidarity day' exception in Germany: shops, banks, schools, and public offices close nationwide on Pfingstmontag.",
    planning:
      "Plan around retail closures on both Whit Sunday and Whit Monday in Germany, and expect peak Autobahn holiday traffic in southern Germany.",
  },

  /* ---------------- All Saints' Day (FR, IT) ---------------- */
  "fr:all-saints-day": {
    summary:
      "All Saints' Day (Toussaint) on November 1 is a French public holiday. Live countdown and five-year dates for France.",
    about:
      "In France, November 1—known locally as La Toussaint—is one of the eleven statutory jours fériés, dedicated to honouring saints and remembering deceased relatives.",
    history:
      "Rooted in early Christian commemorations fixed to November 1 in the eighth and ninth centuries, La Toussaint became integrated into the French autumn school calendar (vacances de la Toussaint).",
    observance:
      "French law does not shift November 1 if it falls on a weekend. Families traditionally visit cemeteries to place potted chrysanthemums on graves ahead of or on November 1.",
    planning:
      "French town halls, banks, and post offices close on November 1, while florists and cemetery areas see heavy local foot traffic.",
  },
  "it:all-saints-day": {
    summary:
      "All Saints' Day (Tutti i Santi) on November 1 is an Italian national holiday. Live countdown and five-year dates.",
    about:
      "In Italy, November 1 is Festa di Ognissanti (or Tutti i Santi), a nationwide civil and Catholic public holiday recognised under Italian law.",
    history:
      "Fixed to November 1 by Pope Gregory IV in the ninth century, Ognissanti precedes the Commemoration of the Dead (Il Giorno dei Morti) on November 2, which is not a public holiday itself.",
    observance:
      "When November 1 falls on Saturday or Sunday in Italy, no substitute Monday off is granted. On weekdays, schools, public offices, and most businesses close nationwide.",
    planning:
      "Expect busy cemetery roads on November 1 and 2 across Italy, alongside holiday-level public transport timetables on November 1.",
  },

  /* ---------------- India Republic Day (separates IN from IT) ---------------- */
  "republic-day-in": {
    summary:
      "Republic Day in India on January 26 celebrates the 1950 Constitution. Live countdown and five-year calendar for India.",
    about:
      "Republic Day is one of India's three national public holidays, celebrated annually on January 26 to honour the date in 1950 when the Constitution of India came into effect and replaced the Government of India Act 1935.",
    history:
      "January 26 was chosen specifically because the Indian National Congress had proclaimed Purna Swaraj (complete independence) on January 26, 1930. The main ceremony features the Republic Day parade along Kartavya Path in New Delhi.",
    observance:
      "Observed nationwide across all Indian states and union territories on January 26 without weekend substitution, Republic Day is mandatory under national holiday rules for government agencies, schools, banks, and courts.",
    planning:
      "Central and state government offices, scheduled banks, and Indian stock exchanges (NSE/BSE) close on January 26, with major traffic restrictions and security perimeters in central New Delhi during morning parade hours.",
  },
};
