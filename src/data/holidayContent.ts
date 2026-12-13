import type { HolidayContent, HolidayRuleDefinition } from "../lib/holidayTypes";
import { COUNTRIES } from "./countries";
import { SHARED_HOLIDAY_CONTENT } from "./sharedHolidayContent";

export const HOLIDAY_CONTENT: Record<string, HolidayContent> = {
  "new-years-day": {
    summary:
      "New Year's Day marks the start of the Gregorian calendar year and is a public holiday in all eight countries covered here.",
    about:
      "New Year's Day is the first day of the civil year in the Gregorian calendar. It is a public holiday in the United States, United Kingdom, Canada, Australia, France, Germany, Italy and India, although local customs vary widely.",
    history:
      "The January 1 date comes from the Roman calendar; much of Europe adopted it as the start of the year during the medieval and early modern periods.",
    planning:
      "Banks, government offices and many businesses close, and transport often runs a reduced timetable. Book travel and appointments early if you need something on or around January 1.",
  },
  "mlk-day": {
    summary:
      "Martin Luther King Jr. Day honours the civil rights leader and falls on the third Monday in January.",
    about:
      "Martin Luther King Jr. Day is a US federal holiday that remembers the life and work of the civil rights leader. It is observed on the third Monday in January, close to his birthday on January 15.",
    history:
      "The holiday was signed into federal law in 1983 and was first observed in 1986; it became a national day of service in 1994.",
    planning:
      "Federal offices, schools and many banks close. It is a good date to check before scheduling government business or a US delivery.",
  },
  "presidents-day": {
    summary:
      "Presidents' Day falls on the third Monday in February and honours US presidents, especially George Washington and Abraham Lincoln.",
    about:
      "Presidents' Day is a US federal holiday observed on the third Monday in February. It began as a celebration of George Washington's birthday and now honours the office of the presidency more broadly.",
    history:
      "The Uniform Monday Holiday Act moved the observance to a Monday in 1971, and many states also use the date to honour Abraham Lincoln.",
    planning:
      "Expect federal offices, post offices and many schools to be closed. Retailers often run long weekend sales, so travel and delivery times can be busier than usual.",
  },
  "memorial-day": {
    summary:
      "Memorial Day is the US day of remembrance for military personnel who died in service, observed on the last Monday in May.",
    about:
      "Memorial Day honours members of the US armed forces who died while serving. It is observed on the last Monday in May and is often treated as the unofficial start of summer.",
    history:
      "The holiday grew out of Decoration Day ceremonies held after the American Civil War and became a federal holiday in 1971.",
    planning:
      "Government offices and many businesses close. Roads and airports are usually busy, and some services run on a holiday schedule.",
  },
  juneteenth: {
    summary:
      "Juneteenth marks the end of slavery in the United States and is observed on June 19.",
    about:
      "Juneteenth National Independence Day commemorates the announcement of emancipation in Galveston, Texas, on June 19, 1865. It became a US federal holiday in 2021.",
    history:
      "The date had been celebrated in Texas and other states for more than a century before it was recognised nationally.",
    planning:
      "Federal offices and many banks close. Community events and parades are common, so check local listings if you plan to attend.",
  },
  "independence-day-us": {
    summary:
      "Independence Day celebrates the adoption of the US Declaration of Independence on July 4, 1776.",
    about:
      "Independence Day is the national day of the United States. It marks the adoption of the Declaration of Independence and is celebrated with fireworks, parades and family gatherings.",
    history:
      "The Continental Congress adopted the Declaration on July 4, 1776, and the date became a federal holiday in 1870.",
    planning:
      "Federal offices and many businesses close. When July 4 falls on a weekend, the observed federal holiday moves to the nearest weekday.",
  },
  "labor-day-us": {
    summary:
      "Labor Day honours workers and is observed on the first Monday in September in the United States.",
    about:
      "Labor Day is a US federal holiday dedicated to the social and economic achievements of workers. It falls on the first Monday in September and is often seen as the end of the summer season.",
    history:
      "The first Labor Day parade was held in New York in 1882, and the holiday became federal law in 1894.",
    planning:
      "Many offices, schools and banks close, and long weekend travel is common. Check opening hours before planning errands.",
  },
  "columbus-day": {
    summary:
      "Columbus Day is a US federal holiday observed on the second Monday in October.",
    about:
      "Columbus Day commemorates Christopher Columbus's arrival in the Americas in 1492. It is observed on the second Monday in October and is known by different names in some states and cities.",
    history:
      "It became a federal holiday in 1937 and was moved to a Monday by the Uniform Monday Holiday Act in 1971.",
    planning:
      "Federal offices and some banks close, but state and local observances vary. Confirm locally before relying on a closure.",
  },
  "veterans-day": {
    summary:
      "Veterans Day honours all who served in the US armed forces and is observed on November 11.",
    about:
      "Veterans Day pays tribute to everyone who has served in the US military, in wartime or peacetime. It is observed on November 11, the anniversary of the armistice that ended World War I.",
    history:
      "It began as Armistice Day in 1919 and was renamed Veterans Day in 1954.",
    planning:
      "Federal offices and many schools close. When November 11 falls on a weekend, the observed federal holiday moves to a nearby weekday.",
  },
  "thanksgiving-us": {
    summary:
      "Thanksgiving Day is a US federal holiday celebrated on the fourth Thursday in November.",
    about:
      "Thanksgiving Day is a national holiday centred on gratitude and shared meals. It falls on the fourth Thursday in November and is followed by Black Friday.",
    history:
      "The modern date was fixed by Congress in 1941, building on earlier harvest festivals and presidential proclamations.",
    planning:
      "Most offices, schools and banks close, and travel is heavy in the days before and after. Grocery and delivery schedules can change.",
  },
  christmas: {
    summary:
      "Christmas Day is celebrated on December 25 and is a public holiday in all eight countries covered here.",
    about:
      "Christmas Day marks the Christian celebration of the birth of Jesus and is a public holiday in the United States, United Kingdom, Canada, Australia, France, Germany, Italy and India. Many people also treat it as a secular family holiday.",
    history:
      "December 25 has been associated with Christmas since at least the fourth century, and the date became a fixed part of the Western calendar.",
    planning:
      "Most offices, banks and many shops close or run reduced hours. Travel and delivery networks are especially busy in the week before Christmas.",
  },
  "good-friday": {
    summary:
      "Good Friday is the Friday before Easter Sunday and a public holiday in several of the countries covered here.",
    about:
      "Good Friday commemorates the crucifixion of Jesus and falls two days before Easter Sunday. It is a public holiday in the United Kingdom, Canada, Australia, Germany and India.",
    history:
      "The date is tied to the movable Easter calendar, so it falls between late March and late April.",
    planning:
      "Many offices, banks and schools close. In some countries shops and restaurants remain open but run Sunday or holiday hours.",
  },
  "easter-monday": {
    summary:
      "Easter Monday is the day after Easter Sunday and a public holiday in the UK, Canada, France, Germany and Italy.",
    about:
      "Easter Monday is the Monday after Easter Sunday and part of the Easter holiday period. It is a public holiday in several European countries and in parts of Canada.",
    history:
      "The date follows the Western Easter calculation, which is based on the first full moon after the spring equinox.",
    planning:
      "Banks and government offices usually close. In some countries it is a popular day for family outings and short trips.",
  },
  "early-may-bank-holiday": {
    summary:
      "The Early May Bank Holiday is the first Monday in May in the United Kingdom.",
    about:
      "The Early May Bank Holiday is a UK public holiday observed on the first Monday in May. It opens the spring bank holiday season.",
    history:
      "It was introduced in 1978 as a fixed Monday holiday, replacing the movable Whit Monday in England and Wales.",
    planning:
      "Banks and many offices close, and long weekend travel is common. Check local event schedules if you plan a trip.",
  },
  "spring-bank-holiday": {
    summary:
      "The Spring Bank Holiday is the last Monday in May in the United Kingdom.",
    about:
      "The Spring Bank Holiday is a UK public holiday observed on the last Monday in May. It is sometimes called the late May bank holiday.",
    history:
      "It was introduced in 1971 as part of the move to fixed Monday bank holidays.",
    planning:
      "Expect closures at banks and government offices, plus busy roads and airports over the long weekend.",
  },
  "summer-bank-holiday": {
    summary:
      "The Summer Bank Holiday is the last Monday in August in England and Wales.",
    about:
      "The Summer Bank Holiday is a public holiday in England and Wales, observed on the last Monday in August. Scotland uses a different date earlier in the month.",
    history:
      "The holiday dates from the Bank Holidays Act of 1871 and was fixed to the last Monday in August in 1971.",
    planning:
      "Many offices close and travel is busy. Some attractions keep extended hours for the long weekend.",
  },
  "boxing-day": {
    summary:
      "Boxing Day is celebrated on December 26 in the UK, Canada, Australia and other Commonwealth countries.",
    about:
      "Boxing Day is the day after Christmas and a public holiday in the United Kingdom, Canada and Australia. Its origins are linked to charitable giving and to servants receiving boxes of gifts.",
    history:
      "The name has been used since the 18th century, and the date became a bank holiday in the UK in 1871.",
    planning:
      "Many shops open with sales, while banks and government offices close. When December 26 falls on a weekend, the observed holiday moves to the next weekday.",
  },
  "family-day": {
    summary:
      "Family Day is a statutory holiday in several Canadian provinces, usually on the third Monday in February.",
    about:
      "Family Day is a public holiday in several Canadian provinces, including Ontario, Alberta and British Columbia. It falls on the third Monday in February in most participating provinces.",
    history:
      "Alberta introduced the holiday in 1990, and other provinces adopted their own versions over the following decades.",
    planning:
      "Provincial offices, schools and many businesses close. The date varies by province, so confirm locally.",
  },
  "victoria-day": {
    summary:
      "Victoria Day is a Canadian holiday celebrated on the Monday before May 25.",
    about:
      "Victoria Day honours Queen Victoria's birthday and is celebrated in Canada on the Monday before May 25. It also marks the unofficial start of summer in many communities.",
    history:
      "The holiday has been observed since 1845 and was fixed to the Monday before May 25 in 1952.",
    planning:
      "Many offices and schools close, and fireworks are common in some cities. Travel can be busy over the long weekend.",
  },
  "canada-day": {
    summary: "Canada Day celebrates Canadian Confederation on July 1.",
    about:
      "Canada Day marks the anniversary of the confederation of Canada on July 1, 1867. It is a statutory holiday across the country.",
    history:
      "It was originally called Dominion Day and was renamed Canada Day in 1982.",
    planning:
      "Government offices and many businesses close. When July 1 falls on a weekend, the observed holiday moves to the next weekday.",
  },
  "labour-day-ca": {
    summary:
      "Labour Day in Canada honours workers and falls on the first Monday in September.",
    about:
      "Labour Day is a Canadian statutory holiday dedicated to workers and the labour movement. It is observed on the first Monday in September.",
    history:
      "Canada's labour movement helped establish the holiday in the late 19th century, and it became a national observance in 1894.",
    planning:
      "Schools and many offices close, and it is the last long weekend of the summer for many families.",
  },
  "truth-and-reconciliation": {
    summary:
      "The National Day for Truth and Reconciliation is observed on September 30 in Canada.",
    about:
      "The National Day for Truth and Reconciliation honours the survivors of Canada's residential school system and the children who did not return home. It is observed on September 30.",
    history:
      "The date was established as a federal statutory holiday in 2021, following the Truth and Reconciliation Commission's calls to action.",
    planning:
      "Federal offices and some provincial and territorial offices close. Community events and educational activities are common.",
  },
  "thanksgiving-ca": {
    summary:
      "Thanksgiving Day in Canada falls on the second Monday in October.",
    about:
      "Thanksgiving Day is a Canadian statutory holiday centred on gratitude and the harvest. It is observed on the second Monday in October.",
    history:
      "The modern date was fixed in 1957, building on earlier harvest celebrations and parliamentary proclamations.",
    planning:
      "Many offices, schools and banks close. Travel and family gatherings are common over the long weekend.",
  },
  "remembrance-day": {
    summary:
      "Remembrance Day honours military personnel who died in service and is observed on November 11 in Canada.",
    about:
      "Remembrance Day commemorates members of the armed forces who died in the line of duty. It is observed on November 11, the anniversary of the armistice that ended World War I.",
    history:
      "The date has been observed in Canada since 1919 and is a federal statutory holiday.",
    planning:
      "Ceremonies are held across the country, and many offices and schools observe a moment of silence at 11 a.m.",
  },
  "australia-day": {
    summary:
      "Australia Day is celebrated on January 26 and marks the arrival of the First Fleet in 1788.",
    about:
      "Australia Day is the national day of Australia, observed on January 26. It commemorates the arrival of the First Fleet at Sydney Cove in 1788 and has become a focus of debate about national identity.",
    history:
      "The date has been marked since the early 19th century and became a national public holiday in 1994.",
    planning:
      "Government offices and many businesses close. When January 26 falls on a weekend, the observed holiday moves to the following Monday.",
  },
  "anzac-day": {
    summary:
      "ANZAC Day honours Australian and New Zealand military personnel and is observed on April 25.",
    about:
      "ANZAC Day commemorates the Australian and New Zealand Army Corps landing at Gallipoli in 1915 and honours all who served in later conflicts. It is observed on April 25.",
    history:
      "The first ANZAC Day was held in 1916, one year after the Gallipoli landing.",
    planning:
      "Many businesses close or open later, and dawn services are held across the country. Most states do not substitute a Monday when April 25 falls on a weekend.",
  },
  "kings-birthday": {
    summary:
      "The King's Birthday is a public holiday in Australia, observed on the second Monday in June in most states.",
    about:
      "The King's Birthday honours the reigning British monarch and is a public holiday in Australia. Most states observe it on the second Monday in June, while Western Australia and Queensland use different dates.",
    history:
      "The holiday was previously known as the Queen's Birthday and was renamed after King Charles III acceded to the throne in 2022.",
    planning:
      "Many offices and schools close. The date varies by state, so check your local public holiday calendar.",
  },
  "labor-day-fr": {
    summary:
      "Labour Day in France is observed on May 1 and is also known as Fête du Travail.",
    about:
      "Labour Day in France is a public holiday on May 1. It is associated with workers' rights and is also the day when lily of the valley is traditionally exchanged.",
    history:
      "May 1 became an official paid holiday in France in 1947, building on earlier international labour movement traditions.",
    planning:
      "Many businesses, banks and government offices close. Some shops open with reduced hours, and public transport may run a Sunday schedule.",
  },
  "victory-day-fr": {
    summary:
      "Victory in Europe Day is observed on May 8 in France and marks the end of World War II in Europe.",
    about:
      "Victory Day in France commemorates the Allied victory in Europe on May 8, 1945. It is a national public holiday.",
    history:
      "The date has been observed since 1945, with a brief interruption in the late 1950s and 1960s.",
    planning:
      "Government offices and many businesses close. Ceremonies are held in Paris and other cities.",
  },
  "ascension-day": {
    summary:
      "Ascension Day is a Christian holiday observed 39 days after Easter Sunday and a public holiday in France and Germany.",
    about:
      "Ascension Day commemorates the Christian belief that Jesus ascended into heaven forty days after his resurrection. It is a public holiday in France and Germany.",
    history:
      "The date is tied to the movable Easter calendar and always falls on a Thursday.",
    planning:
      "Banks and many offices close. In France and Germany it is a common day for short breaks and family visits.",
  },
  "whit-monday": {
    summary:
      "Whit Monday is the Monday after Pentecost and a public holiday in France and Germany.",
    about:
      "Whit Monday follows Pentecost, which falls 49 days after Easter Sunday. It is a public holiday in France and Germany.",
    history:
      "The date is part of the movable Easter cycle and has been observed since the early Christian church.",
    planning:
      "Many offices and banks close. In some regions it is a popular long weekend for travel.",
  },
  "bastille-day": {
    summary: "Bastille Day is the French national day, celebrated on July 14.",
    about:
      "Bastille Day commemorates the storming of the Bastille in 1789 and the beginning of the French Revolution. It is the national day of France.",
    history:
      "The date became a national holiday in 1880, nearly a century after the event it commemorates.",
    planning:
      "Government offices and many businesses close. Military parades and fireworks are held across the country.",
  },
  "assumption-day": {
    summary:
      "Assumption Day is a Christian holiday observed on August 15 and a public holiday in France and Italy.",
    about:
      "Assumption Day commemorates the Christian belief that Mary was taken into heaven. It is a public holiday in France and Italy, where it is also a major summer holiday.",
    history:
      "The date has been observed since the early Christian era and was fixed to August 15 in the seventh century.",
    planning:
      "Many businesses close, especially in Italy, where the date falls in the middle of the summer holiday season.",
  },
  "all-saints-day": {
    summary:
      "All Saints' Day is observed on November 1 and is a public holiday in France and Italy.",
    about:
      "All Saints' Day honours all Christian saints and is a public holiday in France and Italy. Families often visit cemeteries to remember relatives.",
    history:
      "The date was established in the Western church in the eighth century.",
    planning:
      "Government offices and many businesses close. Cemeteries and churches are busy, and public transport may run a holiday schedule.",
  },
  "armistice-day": {
    summary:
      "Armistice Day is observed on November 11 in France and marks the end of World War I.",
    about:
      "Armistice Day commemorates the armistice that ended fighting in World War I on November 11, 1918. It is a national public holiday in France.",
    history:
      "The date has been observed since 1918 and became a public holiday in France in 1922.",
    planning:
      "Ceremonies are held across France, and many offices and schools close or observe a moment of silence.",
  },
  "labor-day-de": {
    summary:
      "Labour Day in Germany is observed on May 1 and is a federal public holiday.",
    about:
      "Labour Day, or Tag der Arbeit, is a public holiday in Germany on May 1. It celebrates workers and the labour movement.",
    history:
      "May 1 was declared a public holiday in Germany in 1933 and remained a holiday after reunification.",
    planning:
      "Banks and many offices close. Large demonstrations and street festivals are common in German cities.",
  },
  "german-unity-day": {
    summary:
      "German Unity Day is the national day of Germany, celebrated on October 3.",
    about:
      "German Unity Day commemorates the reunification of Germany in 1990. It is a federal public holiday and the country's national day.",
    history:
      "The date was chosen to mark the formal accession of the German Democratic Republic to the Federal Republic of Germany.",
    planning:
      "Government offices and many businesses close. Celebrations are held in a different German city each year.",
  },
  "st-stephens-day": {
    summary:
      "St. Stephen's Day is observed on December 26 and is a public holiday in Germany and Italy.",
    about:
      "St. Stephen's Day honours the first Christian martyr and is a public holiday in Germany and Italy. It is the second day of the Christmas period in both countries.",
    history:
      "The date has been observed since the early Christian church and is a legal holiday in both countries.",
    planning:
      "Most offices and banks close, and many shops operate reduced hours. Travel can be busy during the Christmas period.",
  },
  epiphany: {
    summary:
      "Epiphany is celebrated on January 6 and is a public holiday in Italy.",
    about:
      "Epiphany commemorates the visit of the Magi to the infant Jesus. In Italy it is a national public holiday and is associated with the Befana tradition.",
    history:
      "The date has been celebrated since the early Christian church and remains a major holiday in Italy and other countries.",
    planning:
      "Government offices and many businesses close. Children often receive small gifts, and public transport may run a holiday schedule.",
  },
  "liberation-day": {
    summary:
      "Liberation Day in Italy is observed on April 25 and marks the end of the Nazi occupation.",
    about:
      "Liberation Day commemorates the Italian resistance and the end of the Nazi occupation in 1945. It is a national public holiday in Italy.",
    history:
      "The date was established in 1946 and has been a national holiday since then.",
    planning:
      "Government offices and many businesses close. Ceremonies and parades are held across the country.",
  },
  "labor-day-it": {
    summary:
      "Labour Day in Italy is observed on May 1 and is a national public holiday.",
    about:
      "Labour Day, or Festa del Lavoro, is a public holiday in Italy on May 1. It celebrates workers and the labour movement.",
    history:
      "May 1 has been observed in Italy since the late 19th century and became a public holiday after World War II.",
    planning:
      "Many offices, banks and shops close. Concerts and political events are common in Italian cities.",
  },
  "republic-day": {
    summary:
      "Republic Day in Italy is celebrated on June 2 and marks the birth of the Italian Republic.",
    about:
      "Republic Day commemorates the 1946 referendum in which Italians voted to replace the monarchy with a republic. It is a national public holiday.",
    history:
      "The date was established in 1948 and is celebrated with a military parade in Rome.",
    planning:
      "Government offices and many businesses close. The main celebrations take place in Rome along Via dei Fori Imperiali.",
  },
  ferragosto: {
    summary:
      "Ferragosto is celebrated on August 15 in Italy and coincides with Assumption Day.",
    about:
      "Ferragosto is a major Italian summer holiday that coincides with the Catholic feast of the Assumption. Many businesses close and families head to the coast or mountains.",
    history:
      "The holiday dates back to the Roman festival of Augustus and was later adopted by the Christian church.",
    planning:
      "Expect widespread closures, especially in cities, and busy beaches and transport. Some restaurants and shops remain open for tourists.",
  },
  "immaculate-conception": {
    summary:
      "The Immaculate Conception is observed on December 8 and is a public holiday in Italy.",
    about:
      "The Feast of the Immaculate Conception celebrates the Catholic belief that Mary was conceived without original sin. It is a national public holiday in Italy.",
    history:
      "The doctrine was defined in 1854, and the date has been a public holiday in Italy since the 19th century.",
    planning:
      "Many offices and shops close, and the date marks the beginning of the Christmas season in Italy.",
  },
  "maha-shivratri": {
    summary:
      "Maha Shivratri is a Hindu festival dedicated to Lord Shiva, observed on a date that changes each year.",
    about:
      "Maha Shivratri is a Hindu festival celebrated in honour of Lord Shiva. It is a gazetted public holiday in many Indian states and falls on the fourteenth night of the waning moon in the Hindu month of Phalguna.",
    history:
      "The festival has ancient roots and is observed with fasting, night-long vigils and temple visits.",
    planning:
      "Government offices and many businesses close in states where it is a gazetted holiday. Temple crowds are heavy, especially in the evening.",
  },
  holi: {
    summary:
      "Holi is the Hindu festival of colours, celebrated in March on a date that changes each year.",
    about:
      "Holi is a major Hindu festival that celebrates the arrival of spring and the victory of good over evil. It is a gazetted public holiday in many Indian states.",
    history:
      "The festival has been celebrated for centuries and is linked to the legend of Holika and Prahlad.",
    planning:
      "Many offices and schools close. Expect colourful street celebrations and reduced business hours in some areas.",
  },
  "eid-ul-fitr": {
    summary:
      "Eid-ul-Fitr marks the end of Ramadan and is a gazetted holiday in India.",
    about:
      "Eid-ul-Fitr is the Islamic festival that marks the end of the month of Ramadan. In India it is a gazetted public holiday, and the exact date depends on the sighting of the new moon.",
    history:
      "The festival has been celebrated since the time of the Prophet Muhammad and is one of the two major Islamic holidays.",
    planning:
      "Government offices and many businesses close. The date can be confirmed only shortly before the holiday because it depends on moon sighting.",
  },
  "mahavir-jayanti": {
    summary:
      "Mahavir Jayanti celebrates the birth of Lord Mahavir and is a gazetted holiday in India.",
    about:
      "Mahavir Jayanti honours the birth of Lord Mahavir, the 24th Tirthankara of Jainism. It is a gazetted public holiday in India and is observed by Jain communities across the country.",
    history:
      "The date falls in the Hindu month of Chaitra and has been celebrated for centuries.",
    planning:
      "Many offices and businesses close. Jain temples hold special ceremonies and processions.",
  },
  "buddha-purnima": {
    summary:
      "Buddha Purnima celebrates the birth, enlightenment and death of Gautama Buddha.",
    about:
      "Buddha Purnima, also called Vesak, commemorates the birth, enlightenment and passing of Gautama Buddha. It is a gazetted holiday in India and falls on the full moon in April or May.",
    history:
      "The festival has been observed by Buddhist communities for more than two millennia.",
    planning:
      "Government offices and many businesses close. Buddhist temples and monasteries hold special services.",
  },
  bakrid: {
    summary:
      "Bakrid, or Eid-ul-Adha, is the Islamic Festival of Sacrifice and a gazetted holiday in India.",
    about:
      "Bakrid, also known as Eid-ul-Adha, commemorates the willingness of Ibrahim to sacrifice his son as an act of obedience to God. It is a gazetted public holiday in India, and the date depends on the Islamic calendar.",
    history:
      "The festival is one of the two major Islamic holidays and is celebrated with prayers, charity and shared meals.",
    planning:
      "Government offices and many businesses close. The date is confirmed by moon sighting and can vary by region.",
  },
  muharram: {
    summary:
      "Muharram is the first month of the Islamic calendar and a gazetted holiday in India.",
    about:
      "Muharram marks the beginning of the Islamic year and includes Ashura, a day of mourning for Shia Muslims. It is a gazetted public holiday in India, and the date depends on the Islamic calendar.",
    history:
      "The observance commemorates the Battle of Karbala and has been marked for centuries.",
    planning:
      "Government offices and many businesses close. Processions and mourning gatherings are common in some communities.",
  },
  "independence-day-in": {
    summary:
      "Independence Day in India is celebrated on August 15 and marks the end of British rule.",
    about:
      "Independence Day commemorates India's independence from British rule on August 15, 1947. It is a national public holiday.",
    history:
      "The date was marked by Jawaharlal Nehru's 'Tryst with Destiny' speech and has been celebrated annually since 1947.",
    planning:
      "Government offices, schools and many businesses close. The prime minister addresses the nation from the Red Fort in Delhi.",
  },
  janmashtami: {
    summary:
      "Janmashtami celebrates the birth of Lord Krishna and is a gazetted holiday in India.",
    about:
      "Janmashtami marks the birth of Lord Krishna, one of the most important Hindu deities. It is a gazetted public holiday in many Indian states and falls in August or September.",
    history:
      "The festival has been celebrated for centuries and is especially popular in Mathura and Vrindavan.",
    planning:
      "Many offices and schools close. Temples hold night-long celebrations and dramatic re-enactments of Krishna's life.",
  },
  "milad-un-nabi": {
    summary:
      "Milad-un-Nabi celebrates the birth of the Prophet Muhammad and is a gazetted holiday in India.",
    about:
      "Milad-un-Nabi, also called Id-e-Milad, commemorates the birth of the Prophet Muhammad. It is a gazetted public holiday in India and falls in the Islamic month of Rabi' al-awwal.",
    history:
      "The observance has been part of Islamic tradition for centuries and is marked with prayers and processions.",
    planning:
      "Government offices and many businesses close. The date depends on the Islamic calendar and moon sighting.",
  },
  "gandhi-jayanti": {
    summary:
      "Gandhi Jayanti celebrates the birth of Mahatma Gandhi on October 2.",
    about:
      "Gandhi Jayanti honours the birth of Mahatma Gandhi, a leader of India's independence movement. It is a national public holiday and is also observed as the International Day of Non-Violence.",
    history:
      "The date has been observed since 1948, the year after India's independence.",
    planning:
      "Government offices, schools and many businesses close. Prayer meetings and commemorative events are held across the country.",
  },
  dussehra: {
    summary:
      "Dussehra, or Vijayadashami, celebrates the victory of good over evil and is a gazetted holiday in India.",
    about:
      "Dussehra marks the defeat of the demon king Ravana by Lord Rama and the victory of goddess Durga over Mahishasura. It is a gazetted public holiday in many Indian states.",
    history:
      "The festival follows the nine nights of Navaratri and has been celebrated for centuries.",
    planning:
      "Many offices and schools close. Effigy burnings and Ramlila performances are common in northern India.",
  },
  diwali: {
    summary:
      "Diwali, or Deepavali, is the Hindu festival of lights and a gazetted holiday in India.",
    about:
      "Diwali celebrates the victory of light over darkness and is one of the most widely observed festivals in India. It is a gazetted public holiday in many states and falls in October or November.",
    history:
      "The festival is linked to the return of Lord Rama to Ayodhya and has been celebrated for centuries.",
    planning:
      "Many offices and businesses close. Expect fireworks, lamps and busy markets in the days before the festival.",
  },
  "guru-nanak-jayanti": {
    summary:
      "Guru Nanak Jayanti celebrates the birth of Guru Nanak and is a gazetted holiday in India.",
    about:
      "Guru Nanak Jayanti, also called Gurpurab, honours the birth of Guru Nanak, the founder of Sikhism. It is a gazetted public holiday in India and falls in October or November.",
    history:
      "The date follows the lunar calendar and has been observed by Sikh communities for centuries.",
    planning:
      "Many offices and businesses close. Gurdwaras hold processions and community meals.",
  },
};

export function getHolidayContent(rule: HolidayRuleDefinition): HolidayContent {
  const countryKey = `${rule.country.toLowerCase()}:${rule.slug}`;
  if (SHARED_HOLIDAY_CONTENT[countryKey]) {
    return SHARED_HOLIDAY_CONTENT[countryKey];
  }

  const key = rule.contentId ?? rule.id;
  if (SHARED_HOLIDAY_CONTENT[key]) {
    return SHARED_HOLIDAY_CONTENT[key];
  }

  const content = HOLIDAY_CONTENT[key];
  if (content) return content;

  const country = COUNTRIES[rule.country];
  return {
    summary: `${rule.name} is a public holiday in ${country.name}.`,
    about: `${rule.name} is observed as a public holiday in ${country.name}. The date and weekday change from year to year according to the holiday's calendar rule.`,
    planning: `Because ${rule.name} is a public holiday, government offices, banks and many businesses may close or run reduced hours. Check local opening times before making plans.`,
  };
}
