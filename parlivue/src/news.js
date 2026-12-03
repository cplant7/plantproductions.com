/* ================= PARTIES, RIDINGS, NEWS ================= */
const PARTY={
 lib:{name:"Liberal Party of Canada",color:"var(--p-lib)",src:["Wikipedia: 30th Canadian Ministry","https://en.wikipedia.org/wiki/30th_Canadian_Ministry"]},
 ndp:{name:"BC NDP",color:"var(--p-ndp)",src:["Wikipedia: Eby ministry","https://en.wikipedia.org/wiki/Eby_ministry"]},
 con:{name:"Conservative Party of BC",color:"var(--p-con)",src:["The Canadian Press: List of the new B.C. Conservative cabinet (Nov 20 2026, via InfoNews)","https://infonews.ca/news/7990273/a-list-of-who-is-in-the-new-british-columbia-conservative-cabinet/"]},
 ind:{name:"No party label (municipal)",color:"var(--p-ind)",src:["Capital Daily, Oct 17 2026 results","https://www.capitaldaily.ca/news/greater-victoria-municipal-election-results-2026"]},
 ps:{name:"Non-partisan public servant",color:"var(--rule)",src:null}
};
const RIDING_SRC=["House of Commons: Ministry list","https://www.ourcommons.ca/members/en/ministries"];
const RIDING={carney:"Nepean, ON",ali:"Brampton—Chinguacousy Park, ON",alty:"Northwest Territories",anand:"Oakville East, ON",anandasangaree:"Scarborough—Guildwood—Rouge Park, ON",
 champagne:"Saint-Maurice—Champlain, QC",chartrand:"Churchill—Keewatinook Aski, MB",dabrusin:"Toronto—Danforth, ON",diab:"Halifax West, NS",fraser:"Central Nova, NS",
 gullmasty:"Abitibi—Baie-James—Nunavik—Eeyou, QC",hajdu:"Thunder Bay—Superior North, ON",hodgson:"Markham—Thornhill, ON",joly:"Ahuntsic-Cartierville, QC",leblanc:"Beauséjour, NB",
 lightbound:"Louis-Hébert, QC",macdonald:"Malpeque, PE",mackinnon:"Gatineau, QC",mcguinty:"Ottawa South, ON",mcknight:"Delta, BC",michel:"Papineau, QC",
 miller:"Ville-Marie—Le Sud-Ouest—Île-des-Soeurs, QC",olszewski:"Edmonton Centre, AB",robertson:"Vancouver Fraserview—South Burnaby, BC",sidhu:"Brampton East, ON",
 solomon:"Toronto Centre, ON",thompson:"St. John's East, NL",valdez:"Mississauga—Streetsville, ON"};
const SOS_RIDING={"Ruby Sahota":"Brampton North—Caledon, ON","Buckley Belanger":"Desnethé—Missinippi—Churchill River, SK","Stephen Fuhr":"Kelowna, BC","Anna Gainey":"Notre-Dame-de-Grâce—Westmount, QC",
 "Wayne Long":"Saint John—Kennebecasis, NB","Stephanie McLean":"Esquimalt—Saanich—Sooke, BC","Nathalie Provost":"Châteauguay—Les Jardins-de-Napierville, QC","Randeep Sarai":"Surrey Centre, BC",
 "Adam van Koeverden":"Burlington North—Milton West, ON","John Zerucelli":"Etobicoke North, ON"};

const BC_TRANSITION={
 text:"<b>New government.</b> BC's snap election on Oct 24, 2026 gave the BC Conservatives a majority. The final count gave the Conservatives 64 seats, the NDP 27 and the Greens 2, and judicial recounts in Kelowna Centre and Ladysmith-Oceanside confirmed both leaders in late November. Lorne Doerkson was sworn in as Premier on Nov 20, 2026.",
 srcs:[["The Canadian Press: Judicial recount confirms winner of two ridings in B.C. provincial election, Nov 25 2026","https://ca.news.yahoo.com/judicial-recount-confirms-winner-two-161942470.html"],["The Hub, Oct 26 2026","https://thehub.ca/2026/10/26/b-c-conservatives-win-majority-as-ebys-snap-election-gamble-ends-ndp-rule/"],["Victoria Buzz, Oct 26 2026","https://victoriabuzz.com/2026/10/whats-next-for-premier-elect-doerkson-and-the-bc-conservatives/"],["Wikipedia: 2026 BC general election","https://en.wikipedia.org/wiki/2026_British_Columbia_general_election"]]
};
const NOT_RUNNING_SRC=["Wikipedia: 2026 BC general election","https://en.wikipedia.org/wiki/2026_British_Columbia_general_election"];

// News items: summaries are written here in plain words; follow the source link for the full story.
/* Key events: only those that change a scorecard (budgets, Public Accounts, elections, Cabinet changes). Newest first. */
const NEWS=[
 {date:"2026-12-01",tag:"Legislature",title:"Québec: National Assembly opens; Jean-François Arsenault elected President",text:"The 44th legislature opened on December 1, 2026. MNAs elected Jean-François Arsenault (PQ, Granby) as President of the National Assembly, with Nathalie Boisclair, Pier-Luc Bujold and Frantz Benjamin as first, second and third vice-presidents.",
  ents:[],go:"qcleg",src:["Gouvernement du Québec (CNW), Dec 1 2026","https://www.quebec.ca/nouvelles/actualites/details/44e-legislature-de-lassemblee-nationale-du-quebec-election-de-la-presidence-et-des-membres-de-la-vice-presidence-73282"]},
 {date:"2026-11-20",tag:"Cabinet",title:"B.C.: Premier Lorne Doerkson and Cabinet sworn in",text:"The new Cabinet has 18 ministers, 6 ministers of state and 12 parliamentary secretaries. Ministries went from 23 to 18. Claire Rattée is Deputy Premier and Minister of Social Development; Peter Milobar is Minister of Finance. FY 2026–27 figures on the B.C. scorecard still follow the old ministry structure.",
  ents:[["bc","hub"],["bc","rattee"],["bc","milobar"]],go:"bc",src:["The Canadian Press via InfoNews, Nov 20 2026","https://infonews.ca/news/7990273/a-list-of-who-is-in-the-new-british-columbia-conservative-cabinet/"]},
 {date:"2026-11-06",tag:"Public accounts",title:"Public Accounts of Canada 2026 tabled",text:"The audited federal results for FY 2025–26 were tabled with the Supplementary Estimates (B), 2026–27 and the 2025–26 Departmental Results Reports. The Public Accounts report an annual deficit of $39.3 billion: revenues of $526.4 billion, program expenses of $498.5 billion, public debt charges of $53.5 billion and net actuarial losses of $13.6 billion.",
  ents:[["federal","hub"]],go:"fedscore",src:["Public Accounts of Canada 2026, Volume II, Section 1, Table 1","https://www.tpsgc-pwgsc.gc.ca/recgen/cpc-pac/2026/vol2/s1/ecrc-csre-eng.html"]},
 {date:"2026-11-05",tag:"Budget",title:"Federal Budget 2026 tabled",text:"The federal budget sets out fiscal projections and new measures by department. It is not yet in the FY 2026–27 department figures; see the Budget 2026 page.",
  ents:[["federal","hub"]],go:"fedbudget",src:["Government of Canada: Budget 2026","https://budget.canada.ca"]},
 {date:"2026-11-01",tag:"Election",title:"Six federal by-elections called for December 7",text:"By-elections will be held on December 7, 2026. Results may change seat counts in the House of Commons.",
  ents:[["federal","hub"]],src:["PMO, Nov 1 2026","https://www.pm.gc.ca/en/news/news-releases/2026/11/01/prime-minister-carney-announces-elections"]},
 {date:"2026-10-24",tag:"Election",title:"B.C. election: BC Conservatives win a majority",text:"The final count gave the Conservatives 64 seats, the NDP 27 and the Greens 2, and judicial recounts in late November confirmed the two closest seats. Lorne Doerkson was sworn in as Premier on Nov 20.",
  ents:[],people:[["Lorne Doerkson","con"],["David Eby","ndp"]],go:"bcscore",src:BC_TRANSITION.srcs[0]},
 {date:"2026-10-21",tag:"Government",title:"Québec: Paul St-Pierre Plamondon sworn in as Premier",text:"The Parti Québécois formed a minority government after the October 5, 2026 election, with 60 of 127 seats. The Premier named a Conseil des ministres of 22 ministers. See the new National Assembly page.",
  ents:[],go:"qcleg",src:["CTV News / The Canadian Press, Oct 21 2026","https://www.ctvnews.ca/montreal/article/quebec-premier-designate-paul-st-pierre-plamondon-to-be-sworn-in-and-unveil-cabinet/"]},
 {date:"2026-03-26",tag:"Budget",title:"Ontario 2026 Budget tabled",text:"Ontario's fiscal plan for FY 2026–27 to FY 2028–29: a $13.8 billion deficit planned for FY 2026–27.",
  ents:[],go:"onscore",src:["2026 Ontario Budget","https://budget.ontario.ca/2026/brief.html"]},
 {date:"2026-02-17",tag:"Budget",title:"B.C. Budget 2026 tabled",text:"B.C.'s fiscal plan and Estimates for FY 2026–27, with service plans for each ministry.",
  ents:[],go:"bcscore",src:["B.C. Budget 2026","https://www.bcbudget.gov.bc.ca/2026/"]}
];
/* Coming up: scheduled releases that will update the scorecards. Latest date first, like every other list on the site. */
const COMING=[
 ["Summer–fall 2027","B.C. and Ontario Public Accounts for FY 2026–27"],
 ["Spring 2027","Federal Main Estimates and 2027–28 Departmental Plans; B.C. and Ontario budgets"],
 ["Jan 12, 2027","Mississauga: proposed 2027–2030 Business Plan & 2027 Budget published; Budget Committee reviews it in late January"],
 ["December 2026","New Brunswick Public Accounts, Volume II (department results for FY 2025–26); last year's volume was tabled Dec 19"],
 ["Dec 7, 2026","Six federal by-elections"]
];
/* Site updates: data changes on ParliVue. Add a line each time a scorecard's data changes. Newest first. */
const SITE_UPDATES=[
 ["2026-12-03","fedscore","Scorecards: every year now has the same set of graphs. Federal department pages add a Goals met card to each year; FY 2026–27 (federal, B.C., Ontario and other provinces) shows Spent, Over budget and Goals met at zero until results are reported in 2027. Gauges now use one colour scheme and caption style and sit level across each row. Fixed the Ontario FY 2024–25 overview, which did not open."],
 ["2026-12-03","fedscore","Department and ministry pages (federal, provinces and territories): the summary cards now sit inside the year you pick, under the year buttons, instead of above them; staff and goals cards follow the financial cards."],
 ["2026-12-03","abscore","All scorecards: page intros tightened to one short paragraph that wraps evenly, without a word or two left on the last line."],
 ["2026-12-02","fedscore","Federal departments: \"B · Additional funding\" now lists each initiative Parliament funded, not just vote totals, for all 31 departments in FY 2024–25, FY 2025–26 and FY 2026–27 (from the Treasury Board's Supplementary Estimates explanation-of-requirements files). Each list adds up exactly to the department's total. Finance Canada's FY 2025–26 section adds its December 31, 2025 quarterly report next to the audited year-end."],
 ["2026-12-02","fedscore","Federal: Budget 2025 planned reductions (Comprehensive Expenditure Review, Annex 3) added to each department's FY 2026–27 section and as a column in the FY 2026–27 table. The FY 2025–26 \"What happened\" panel now has the audited government-wide results from the Annual Financial Report (revenues $526,400M, deficit $39,300M, federal debt $1,306,100M) and the Auditor General's clean opinion and observations; National Defence's page notes the inventory observation."],
 ["2026-12-02","bcleg","B.C.: judicial recounts confirmed Kristina Loewen in Kelowna Centre (46 votes) and Stephanie Higginson in Ladysmith-Oceanside (47 votes). Final standings: Conservatives 64, NDP 27, Greens 2."],
 ["2026-12-02","fedscore","Department and ministry pages (federal, provinces and territories): the left Sections menu is replaced by the same big year buttons used on the overview pages."],
 ["2026-12-02","qcleg","Québec: deputy ministers (sous-ministres) added for all 18 ministries, with Frédéric Guay as Secrétaire général et greffier du Conseil exécutif and Julie Blackburn as Secrétaire du Conseil du trésor, from the Secrétariat aux emplois supérieurs list of November 11, 2026. The municipal ministry now has its full name, Affaires municipales, Régions et Occupation du territoire. Québec solidaire is shown as the third opposition group under the agreement among the parties in late November 2026. No seating plan for the new legislature had been tabled as of December 2."],
 ["2026-12-02","vicscore","Victoria and Mississauga: the scorecard buttons now read Council Scorecard, and the repeated \"What happened in 2025\" heading is removed."],
 ["2026-12-02","bcscore","All provincial, territorial and city scorecards now use the federal layout: large year buttons (newest first) switch the summary cards, the \"What happened\" panel and the table to that year. Each province and territory now has FY 2026–27 plans, its latest results and the year before as separate views; B.C. adds staff by ministry next to spending. Notes that sat under the tables moved into How to read this page. Page intros are one shorter paragraph and How to read this page is a single line."],
 ["2026-12-02","fedscore","Federal Departments Scorecard: simpler layout. Pick a fiscal year and the summary cards, the \"What happened\" panel (FY 2025–26) and the table all switch to that year, so FY 2026–27, FY 2025–26 and FY 2024–25 look the same. FY 2024–25 now has its own summary cards. The notes under the table and the amounts line moved into How to read this page. Home page links are now plain text links, and the footer is smaller."],
 ["2026-12-02","qcleg","Québec National Assembly: Jean-François Arsenault (PQ, Granby) is shown in the President's chair, elected December 1, 2026, with the three vice-presidents. The page now notes the parliamentary groups: PQ government, Liberal Official Opposition, Conservative second opposition group; the Assembly lists Québec solidaire's 9 MNAs under Independents (a group needs 12 MNAs or 20% of the vote)."],
 ["2026-12-02","fedscore","All scorecards: dates now run newest first everywhere. Fiscal-year buttons, summary rows, table columns and year-by-year tables start with the latest year (FY 2026–27, then FY 2025–26, then FY 2024–25); city tables start with the latest calendar year. Staff figures now sit right after the financial figures for the same fiscal year."],
 ["2026-12-02","fedscore","Federal Departments Scorecard: the Goals set column is removed from the FY 2026–27 table, and the Goals set card from each department's FY 2026–27 and FY 2025–26 sections. Goals met (FY 2025–26 and FY 2024–25 results) stays."],
 ["2026-12-01","qcleg","Québec: National Assembly page added. All 127 MNAs elected October 5, 2026 (PQ 60, PLQ 39, PCQ 19, QS 9) from the Assemblée nationale's member list, with Premier Paul St-Pierre Plamondon's Conseil des ministres (22 ministers, as listed on quebec.ca, updated Nov 3, 2026) and 18 portfolios. Seats are grouped by party until the Assembly publishes a seating plan; the President (Speaker) will be added once elected."],
 ["2026-12-01","bcleg","British Columbia: deputy ministers added for all 18 ministries and the Office of the Premier, from the Deputy Ministers' Council page (updated Nov 25, 2026). Kim Henderson is shown as Deputy Minister to the Premier, Cabinet Secretary and Head of the Public Service. Seats stay grouped by party until the Legislature publishes its seating plan."],
 ["2026-11-30","fedscore","Federal Departments Scorecard: easier to read. The summary now shows one fiscal year per row (FY 2025–26 results first, then FY 2026–27 plans); each gauge says what it is measured against; the departments table shows one fiscal year at a time and sorts by any column; a glossary is added under How to read this page; department pages note large transfers between departments, such as the Coast Guard's move to National Defence."],
 ["2026-11-30","fedbudget","Federal Budget 2026: each section's main figure is shown before you open it; the date notes and a glossary are under How to read this page; the FY 2025–26 audited deficit ($39.3 billion, Annual Financial Report, Nov 6, 2026) is added to Projections compared with results."],
 ["2026-11-20","bc","British Columbia: Cabinet wheel and Legislature page now show Premier Lorne Doerkson's Cabinet (sworn in Nov 20, 2026) and the 18 new ministries, with MLAs from the final count. Deputy ministers for renamed or new ministries are not yet announced. Seats stay grouped by party until the Legislature publishes its seating plan."],
 ["2026-11-20","mississauga","Mississauga: Alvin Tedjo is now shown as Mayor and the ward members as Councillors. The 2026 to 2030 term began November 15, 2026."],
 ["2026-11-14","vicscore","Victoria: Council pages and scorecard now use the City's Declaration of Official Election Results (certified Oct 21, 2026) instead of the preliminary counts."],
 ["2026-11-14","fedscore","Federal Departments Scorecard: \"What happened in FY 2025–26\" panel added, from the Public Accounts, the Annual Financial Report and the 2025–26 Departmental Results Reports."],
 ["2026-11-14","fedscore","Federal Departments Scorecard: Supplementary Estimates (B), 2026–27 (tabled Nov 6, 2026) added to the FY 2026–27 Financials for all 31 departments."],
 ["2026-11-14","fedscore","Federal Departments Scorecard: FY 2025–26 results for all 31 departments from the 2025–26 Departmental Results Reports: spending and staff by program, and 1,821 goals with the target, result and the department's own rating (Treasury Board open data, Nov 12, 2026)."],
 ["2026-11-13","fedscore","Federal Departments Scorecard: FY 2025–26 audited spending for all 31 departments from the Public Accounts of Canada 2026 (tabled Nov 6, 2026): budget, additional funding, changes and transfers, carry over, total approved, spent and lapsed, with every line item."],
 ["2026-11-13","abscore","Alberta Ministries Scorecard: FY 2024–25 results added for 22 ministries, from the 2024–25 ministry annual reports (Lapse/Encumbrance statements), in that year's ministry structure."],
 ["2026-11-13","abscore","Alberta, Saskatchewan and Manitoba scorecards: goals added to each ministry and department page — performance measures with targets and FY 2025–26 results from the 2025–26 annual reports (77, 51 and 143 measures)."],
 ["2026-11-13","skscore","\"What happened in FY 2025–26\" panels added for Saskatchewan, Manitoba, Alberta, Nova Scotia, Newfoundland and Labrador, PEI, Yukon, Québec and New Brunswick, and for Nunavut (FY 2024–25), using each government's own explanations."],
 ["2026-11-13","ntscore","Northwest Territories scorecard: \"What happened in FY 2025–26\" panel added (wildfires, carbon tax offsets, delayed energy projects, results against plan), using the Government's own variance explanations."],
 ["2026-11-13","qcscore","Québec Portfolios Scorecard added: 25 portfolios, FY 2025–26 and FY 2024–25 Public Accounts (Volume 2), the 2026-2027 Expenditure Budget, and FY 2025–26 whole-government results."],
 ["2026-11-13","nuscore","Nunavut Departments Scorecard added: 14 departments, FY 2024–25 Public Accounts (the latest tabled), the FY 2026–27 Main Estimates, and FY 2024–25 whole-government results. FY 2025–26 results to follow when tabled."],
 ["2026-11-13","ntscore","Northwest Territories Departments Scorecard added: 10 departments with activity detail and the Government's variance explanations, FY 2025–26 and FY 2024–25 Public Accounts (Section II), the FY 2026–27 Main Estimates, and FY 2025–26 whole-government results."],
 ["2026-11-13","ykscore","Yukon Departments Scorecard added: 21 departments and votes with program detail (O&M and capital), FY 2025–26 and FY 2024–25 Public Accounts (Schedule 4), the FY 2026–27 Main Estimates, and FY 2025–26 whole-government results."],
 ["2026-11-13","pescore","Prince Edward Island Departments Scorecard added: 26 departments and agencies with program detail, FY 2025–26 and FY 2024–25 Public Accounts (Volume II), the FY 2026–27 Operating Estimates, and FY 2025–26 whole-government results."],
 ["2026-11-13","nlscore","Newfoundland and Labrador Departments Scorecard added: 22 departments and accounts, FY 2025–26 and FY 2024–25 results from the Report on the Program Expenditures and Revenues of the Consolidated Revenue Fund, the FY 2026–27 Estimates, and FY 2025–26 whole-government results."],
 ["2026-11-13","nsscore","Nova Scotia Departments Scorecard added: 22 departments and accounts, FY 2025–26 and FY 2024–25 Public Accounts results and the FY 2026–27 Estimates, plus FY 2025–26 whole-government results."],
 ["2026-11-12","nbscore","New Brunswick Departments Scorecard added: 20 departments, FY 2024–25 Public Accounts and FY 2026–27 Main Estimates, plus FY 2025–26 whole-government results. FY 2025–26 department results to follow when published."],
 ["2026-11-12","mbscore","Manitoba Departments Scorecard added: 25 departments and service headings, FY 2024–25 and FY 2025–26 results by appropriation, FY 2026–27 Estimates, FY 2025–26 whole-government results."],
 ["2026-11-12","skscore","Saskatchewan Ministries Scorecard added: 34 ministries and offices, FY 2024–25 and FY 2025–26 Public Accounts by program, FY 2026–27 Estimates, FY 2025–26 whole-government results."],
 ["2026-11-12","abscore","Alberta Ministries Scorecard added: 25 ministries, FY 2025–26 results from the ministry annual reports, FY 2026–27 Estimates, FY 2025–26 whole-government results."],
 ["2026-11-08","onscore","Ontario Ministries Scorecard added: 35 ministries and offices, FY 2024–25 and FY 2025–26 Public Accounts, FY 2026–27 Estimates by program, key performance indicators from the 2025–26 plans, 2026 Budget fiscal plan."],
 ["2026-11-08","bcscore","B.C. scorecard completed: FY 2024–25 and FY 2025–26 goals, FY 2026–27 service plan targets, Budget 2026 fiscal plan, and a \"What happened in FY 2025–26\" panel."],
 ["2026-11-08","vicscore","Victoria and Mississauga scorecards: \"What happened in 2025\" panels added; timing and status-label notes moved into How to read."],
 ["2026-11-08","fedscore","Federal scorecard: FY 2025–26 Financials (Main and Supplementary Estimates, transfers) for all 31 departments, labelled not audited yet; 2026–27 Departmental Plans added."],
 ["2026-11-07","fedscore","Federal scorecard: FY 2026–27 Financials for all 31 departments; FY 2024–25 line items from the Public Accounts 2025."],
 ["2026-11-07","bcscore","B.C. Ministries Scorecard added: 27 ministries and offices."]
];


// Leadership changes (person out → person in)
const CHANGES=[
 {date:"2026-07-13",level:"Federal",seat:"Commissioner of Revenue (CRA)",out:"Bob Hamilton",in:"Heather Evans",ent:["federal","o_cra"],src:["CRA Commissioner page","https://www.canada.ca/en/revenue-agency/corporate/about-canada-revenue-agency-cra/commissioners.html"]},
 {date:"2026-03-23",level:"Federal",seat:"Deputy Minister of Veterans Affairs",in:"Nancy Gardiner",ent:["federal","o_vac"],src:["VAC department officials","https://www.veterans.gc.ca/en/about-vac/who-we-are/department-officials"]},
 {date:"2026-03-04",level:"Federal",seat:"Seven deputy minister posts",in:"Thangaraj (Foreign Affairs), Purves (Trade), Termorshuizen (Development), Vandergrift (Transport), Gallivan (IRCC), MacKinnon (DFO), Gardiner (VAC)",ent:["federal","o_gac"],src:["PMO, Mar 4 2026","https://www.pm.gc.ca/en/news/news-releases/2026/03/04/prime-minister-carney-announces-changes-senior-ranks-public-service"]},
 {date:"2026-01-28",level:"Federal",seat:"Deputy Minister of National Defence",out:"Stefanie Beck",in:"Christiane Fox",ent:["federal","o_dnd"],src:["Wikipedia: Stefanie Beck","https://en.wikipedia.org/wiki/Stefanie_Beck"]}
];
