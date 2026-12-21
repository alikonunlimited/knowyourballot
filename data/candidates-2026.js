/* ============================================================
   2026 ballot challengers & open-seat candidates — fact-checked Oct 2026.
   Same rules as candidates.js: every item has a working source; no Wikipedia.
   Merged into CANDIDATES at load.
   ============================================================ */
const MONEY_STATE = { note: "State campaign finance reports are searchable at the Ohio Secretary of State.", figures: [], filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}] };
const MONEY_FED = (q) => ({ note: "Senate campaign filings are public at the FEC.", figures: [], filings: [{label:"FEC candidate search", url:`https://www.fec.gov/data/candidates/?q=${q}`}] });

Object.assign(CANDIDATES, {

  "jon husted": {
    name: "Jon Husted", initials: "JH", party: "R", partyLabel: "Republican",
    level: "Federal", state: "Ohio", office: "Former U.S. Senator, Ohio (appointed Jan 21, 2025; lost Nov 3, 2026 special election; term ended Dec 15, 2026)",
    since: "Jan 21, 2025",
    status: "Lost the Nov 3, 2026 U.S. Senate special election to Sherrod Brown (D) and conceded on election night; statewide results were certified by Secretary of State Frank LaRose on Dec 4, 2026. His term ended Dec 15, 2026 under Ohio law; the Secretary of State's office said LaRose \"will follow the law, which requires Senator Husted to fulfill his full term.\" On his future he said, \"I am not ruling anything in or out, but I could very well see myself not running for office again\" (NBC4, Nov 19).",
    born: "1967-08-25", birthplace: "Royal Oak, Michigan (raised in Montpelier, Ohio)",
    education: "Bachelor's and master's degrees, University of Dayton",
    bio: "Former Ohio House Speaker, state senator, two-term Secretary of State and Lieutenant Governor under Mike DeWine. DeWine appointed him in January 2025 to the Senate seat JD Vance left to become vice president. He lost the Nov 3, 2026 special election for the rest of that term to former Sen. Sherrod Brown, in what AdImpact reported was the most expensive Senate race of the 2026 cycle.",
    elections: [
      {year:"2026", race:"U.S. Senate special — general", result:"lost", detail:"45.2% to Sherrod Brown's 50.0% (unofficial; 2,077,750 to 2,301,042 votes, Decision Desk HQ count as of Nov 5)", src:"https://votes.decisiondeskhq.com/races/2026-11-03/ohio-us-senate-special-election-general"},
      {year:"2026", race:"U.S. Senate special — GOP primary", result:"won", detail:"Won the nomination; faces Sherrod Brown Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2014", race:"Ohio Secretary of State", result:"won", detail:"59.8% over Nina Turner (35.5%)", src:"https://ballotpedia.org/Jon_Husted"},
      {year:"2010", race:"Ohio Secretary of State", result:"won", detail:"53.7% over Maryellen O'Shaughnessy", src:"https://ballotpedia.org/Jon_Husted"},
    ],
    record: [
      {name:"Stopgap funding bill (H.R. 1520)", stance:"for", date:"Dec 11, 2026", detail:"Voted yes on cloture (85–14, roll call 303), on waiving budget rules (70–25, roll call 304) and on final passage (82–14, roll call 305) of the stopgap funding the government into March 2027.", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00305.htm"},
      {name:"Judicial votes and en bloc nominations resolution", stance:"for", date:"Dec 7–11, 2026", detail:"Voted for S.Res. 979, allowing nominations to be considered en bloc (agreed to 51–43, roll call 294), to confirm district judges Trevor Pemberton (53–43, roll call 296) and Zachary West (51–46, roll call 301), and for cloture on James Hiland for the 8th Circuit (51–41, roll call 306).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00306.htm"},
      {name:"Year-end package and FY2027 budget resolution", stance:"for", date:"Dec 9, 2026", detail:"Voted yes on cloture to take up H.R. 2913, a House bill on Ukraine support used as the vehicle for the Senate's year-end funding package (rejected 45–50, roll call 300), and yes on taking up S.Con.Res. 40, a fiscal 2027 budget resolution (rejected 40–58, roll call 299).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00300.htm"},
      {name:"Next steps after leaving the Senate", stance:"action", date:"Dec 4, 2026", detail:"Told 10TV, \"I just don't know where that's going to be at this point in time,\" and \"I don't think it's fair to my family or anybody else to say, hey, I'm going to do this or I'm going to do that.\"", src:"https://www.yahoo.com/news/politics/articles/husted-weighs-next-steps-prepares-002718074.html"},
      {name:"Lame-duck votes", stance:"for", date:"Nov 30–Dec 3, 2026", detail:"Voted to confirm five district judges, Reardon, Ballou, Long, Mansfield and Osete (roll calls 280–284). Voted yes on the Congressional Review Act resolutions overturning EPA approvals of California's vessel at-berth rule (51–46, roll call 288) and harbor-craft rule (50–39, roll call 291), and on cloture for the S.Res. 979 en bloc nominations resolution (51–36, roll call 293). Voted no on taking up disapproval of the ICE student-visa rule (46–52, roll call 285) and the Endangered Species Act \"harm\" rule (36–51, roll call 292).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00291.htm"},
      {name:"Future plans after the Senate", stance:"action", date:"Nov 19, 2026", detail:"\"I am not ruling anything in or out, but I could very well see myself not running for office again.\" Said he will \"give myself time to explore every option before I decide what to do next.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-jon-husted-says-may-181144139.html"},
      {name:"Benefits-cliff hearing (Upward Mobility Act)", stance:"action", date:"Nov 19, 2026", detail:"At a Senate Aging Committee hearing, pressed his Upward Mobility Act, a five-state pilot combining federal benefit funding streams: \"No one should have to turn down a raise out of fear they will leave their household unable to make ends meet.\"", src:"https://www.husted.senate.gov/media/press-releases/husted-highlights-how-federal-benefits-cliff-discourages-work-and-economic-advancement/"},
      {name:"Farewell speech on the Senate floor", stance:"action", date:"Nov 18, 2026", detail:"Said \"we did get four bills passed and signed by the president,\" called the Upward Mobility Act his \"passion\" and said \"I hope others will pick up where I left off.\" Also: \"Public service has given me a daily purpose in life. I'm grateful for it, and I'm sure I'll miss it.\" Majority Leader John Thune and Sens. Roger Wicker and Bill Cassidy spoke in tribute.", src:"https://www.husted.senate.gov/media/press-releases/husted-delivers-farewell-speech-on-the-senate-floor/"},
      {name:"Iran war powers resolution (H.Con.Res. 93)", stance:"against", date:"Nov 19, 2026", detail:"Voted no; the resolution directing the removal of U.S. forces from hostilities with Iran failed 48–51 (roll call 269).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00269.htm"},
      {name:"Lame-duck judicial confirmations", stance:"for", date:"Nov 16–20, 2026", detail:"Voted to confirm Daniel Domenico (10th Circuit, 51–46, roll call 263), Anna St. John (5th Circuit, 52–46, roll call 265) and Richard Bennett (S.D. Texas, 49–43, roll call 272).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00263.htm"},
      {name:"Military Families Affordable Homes Act", stance:"action", date:"Nov 17, 2026", detail:"Introduced with Sen. Jon Ossoff (D-Ga.) a bill to help service members afford homes near bases such as Wright-Patterson \"without spending a single new taxpayer dollar.\"", src:"https://www.husted.senate.gov/media/press-releases/husted-ossoff-lead-bipartisan-bill-to-expand-affordable-housing-access-for-military-families/"},
      {name:"Law Enforcement Officers Equity Act", stance:"action", date:"Nov 16, 2026", detail:"Introduced with Sens. Cory Booker and Susan Collins a bill extending law-enforcement retirement benefits to more federal officers: \"Federal law enforcement officers who put their lives on the line shouldn't be shortchanged in retirement.\"", src:"https://www.husted.senate.gov/media/press-releases/husted-booker-collins-introduce-bipartisan-bill-to-ensure-federal-law-enforcement-officers-receive-fair-retirement-benefits/"},
      {name:"Lame-duck judicial confirmation", stance:"for", date:"Nov 12, 2026", detail:"Voted to confirm Gregory Carl Cook as U.S. District Judge for the Northern District of Alabama (confirmed 49–27, roll call 260).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00260.htm"},
      {name:"Permitting overhaul advances (Bipartisan American Affordability and Jobs Act)", stance:"for", date:"Nov 9, 2026", detail:"Voted yes as the Senate invoked cloture, 73–25, to take up the Capito–Heinrich permitting bill, which changes NEPA, Clean Water Act and Endangered Species Act reviews and includes a Ratepayer Protection Act meant to make new data centers pay their own power costs (roll call 257, on H.R. 2347). He voted yes again as the Senate passed it 62–33 on Nov 19, 2026 (roll call 270), saying \"Permitting reform is affordability\" and that it includes \"language I secured to protect Ohio families, farmers and small businesses from footing the bill.\" It returns to the House.", src:"https://www.husted.senate.gov/media/press-releases/husted-backed-package-to-advance-americas-permitting-process-lower-energy-costs-passes-senate/"},
      {name:"Dayton Aviation Heritage park expansion", stance:"for", date:"Nov 11, 2026", detail:"His bill expanding the boundary of Dayton Aviation Heritage National Historical Park, co-led by Sen. Moreno, passed the Senate by unanimous consent on Nov 10 (S. 2434): \"I'm proud to support efforts that keep Dayton Aviation Heritage National Park showcasing its accomplishments.\"", src:"https://www.husted.senate.gov/media/press-releases/husted-led-bill-to-expand-dayton-aviation-heritage-national-historical-park-passes-senate/"},
      {name:"Concession speech", stance:"action", date:"Nov 3, 2026", detail:"\"I honor the decision of the voters, and I congratulate Sherrod Brown and all of those who won elections tonight in Ohio.\" Also said, \"No matter whether you're a Democrat or Republican, I want you to succeed.\"", src:"https://www.yahoo.com/news/politics/articles/sen-jon-husted-said-election-182743733.html"},
      {name:"Chillicothe rally with President Trump", stance:"action", date:"Oct 28, 2026", detail:"Said of Brown: \"He's been in office for over 50 years. Can you name a single thing that he's done to make your life better?\"", src:"https://www.wvxu.org/2026-10-29/president-donald-trump-rallies-supporters-in-chillicothe-in-third-ohio-rally-ahead-of-midterms"},
      {name:"Health care positions", stance:"action", date:"Oct 29, 2026", detail:"Says he is working across party lines on \"renewing the premium tax credit\"; backs more frequent Medicaid eligibility checks; sponsored a bill to make more drugs available over the counter.", src:"https://www.statenews.org/government-politics/2026-10-29/2026-race-for-u-s-senate-where-the-candidates-stand-on-health-issues"},
      {name:"Southbound cartel inspections bill (S.1138)", stance:"for", date:"Oct 14, 2026", detail:"Joined the bipartisan Hassan–Lankford bill requiring inspection of at least 10% of vehicles headed into Mexico and adding Homeland Security Investigations agents to counter gun, cash and drug smuggling.", src:"https://www.husted.senate.gov/media/press-releases/husted-joins-bill-to-disrupt-cartel-operations-prevent-flow-of-deadly-drugs-into-the-u-s/"},
      {name:"Ramaswamy ad featuring Acton's mother", stance:"action", date:"Oct 21, 2026", detail:"Said he would not have run the ad.", src:"https://www.statenews.org/government-politics/2026-10-21/what-effect-will-ramaswamys-controversial-ad-have-on-the-campaign-for-ohio-governor"},
      {name:"Repeal of Biden-era appliance efficiency rule", stance:"for", date:"2025", detail:"Sponsored the Congressional Review Act resolution, which became his first bill signed into law (May 2025).", src:"https://spectrumnews1.com/oh/columbus/news/2025/05/15/husted-appliance-law-energy-efficiency"},
      {name:"Iran war powers resolutions", stance:"against", date:"2026", detail:"Voted against resolutions requiring congressional approval to continue the Iran war.", src:"https://ohiocapitaljournal.com/2026/03/05/on-war-with-iran-no-ohio-u-s-senate-candidate-gives-his-unqualified-support/"},
    ],
    controversies: [
      {title:"FirstEnergy's $1M dark-money payment", date:"2017 (revealed 2024)", sev:"mid", body:"FirstEnergy secretly gave $1 million to the nonprofit Freedom Frontier, which funded a super PAC backing Husted's 2018 governor bid, at the start of the HB 6 bribery scheme.", outcome:"His spokeswoman said he had no affiliation with the group. Neither Husted nor DeWine has been accused of wrongdoing.", src:"https://www.wcbe.org/wcbe-news/2024-04-10/firstenergy-made-secret-1-million-payment-in-2017-to-support-husted-campaign-in-ohio"},
      {title:"Testimony in FirstEnergy executives' trial", date:"Mar 2026", sev:"low", body:"Testified as a defense witness that he dined with the two executives in 2018 while gathering information on candidates for the state's utility-regulator post.", outcome:"Not accused of wrongdoing. The March 2026 trial ended in a mistrial; the two former executives were reindicted in June 2026 and face a retrial in January.", src:"https://www.cbsnews.com/pittsburgh/news/bribery-investigation-ohio-firstenergy-jones-dowling-reindicted/"},
    ],
    career: [
      {year:"2001", event:"Ohio House of Representatives", detail:"Speaker 2005–2009"},
      {year:"2009", event:"Ohio Senate", detail:"2009–2011"},
      {year:"2011", event:"Ohio Secretary of State", detail:"2011–2019"},
      {year:"2019", event:"Lieutenant Governor", detail:"Under Mike DeWine, 2019–2025"},
      {year:"2025", event:"Appointed U.S. Senator", detail:"Replacing JD Vance"},
    ],
    money: MONEY_FED("Jon%20Husted"),
    endorsements: [
      {name:"Donald Trump", detail:"Endorsed Apr 9, 2025", src:"https://www.ohiomfg.com/our-communities/trump-endorses-jon-husted-for-senate/"},
      {name:"Fraternal Order of Police of Ohio", detail:"Endorsed Jul 21, 2026", src:"https://www.jonhustedforsenate.com/press-releases/jon-husted-earns-endorsement-of-fraternal-order-of-police-of-ohio/"},
    ],
    links: [
      {label:"Senate office", url:"https://www.husted.senate.gov/"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Jon_Husted"},
    ],
    opponents: ["sherrod brown"],
  },

  "vivek ramaswamy": {
    name: "Vivek Ramaswamy", initials: "VR", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Former candidate for Governor of Ohio",
    since: "",
    status: "Lost the Nov 3, 2026 governor's race to Amy Acton (D) by nearly 8 points (AP call; results certified by Secretary of State Frank LaRose Dec 4, 2026). Conceded on election night.",
    born: "1985-08-09", birthplace: "Cincinnati, Ohio",
    education: "B.A. Biology, Harvard (2007); J.D., Yale Law School (2013)",
    bio: "Cincinnati-born biotech entrepreneur who founded Roivant Sciences and co-founded Strive Asset Management, an anti-ESG investment firm. Ran for the 2024 GOP presidential nomination, finishing fourth in Iowa before endorsing Trump, and was briefly named co-lead of the Department of Government Efficiency before leaving to run for governor. Endorsed by Donald Trump, the Ohio Republican Party and Gov. DeWine.",
    elections: [
      {year:"2026", race:"Governor", result:"lost", detail:"Unofficial: lost to Amy Acton by nearly 8 points (364,388 votes)", src:"https://woub.org/2026/11/06/2026-election-ohio-close-races-surprise-endings-historic-results/"},
      {year:"2026", race:"Governor — GOP primary", result:"won", detail:"Over 82% (unofficial); faces Amy Acton Nov 3", src:"https://www.wyso.org/2026-05-05/vivek-ramaswamy-scores-big-win-in-gop-primary-for-governor-will-face-amy-acton-this-fall"},
      {year:"2024", race:"Republican presidential primary", result:"lost", detail:"Withdrew on Jan 15, 2024, after the Iowa caucuses, and endorsed Trump", src:"https://ballotpedia.org/Vivek_Ramaswamy"},
    ],
    record: [
      {name:"Concession", stance:"action", date:"Nov 3, 2026", detail:"Conceded in Columbus, calling it a \"tough night for us here in Ohio\" and saying \"It was a tough race. It was a bitter race, at times, in both directions.\" He said he called Acton and left a message.", src:"https://www.citybeat.com/news/amy-acton-wins-ohio-governors-race-2026/"},
      {name:"Day-one executive orders pledge", stance:"action", date:"Oct 30, 2026", detail:"Pledged to sign seven executive orders \"before midnight the first day I take office,\" targeting places where property taxes more than doubled since 2020, sanctuary-city policies, data-center approvals and Medicaid fraud; some would need a federal waiver or legislative action.", src:"https://www.yahoo.com/news/politics/articles/election-day-days-away-ramaswamy-205157621.html"},
      {name:"Tax plan", stance:"action", date:"Oct 21, 2026", detail:"Proposes eliminating the state income tax and capital gains tax, starting in 2027, and rolling property tax bills back to 2021 levels with a cap on future growth.", src:"https://www.wosu.org/2026-10-21/2026-race-for-ohio-governor-the-candidates-on-tax-policies-theyd-put-in-place"},
      {name:"Data centers", stance:"action", date:"Oct 2026", detail:"Opposes property-tax breaks for data centers and says they should supply their own power and cover neighbors' electricity costs; said he would sell his data-center-related investments if elected.", src:"https://www.statenews.org/government-politics/2026-10-26/candidates-for-ohio-governor-focus-on-data-centers-in-last-week-of-campaign"},
    ],
    controversies: [
      {title:"Ad featuring Acton's estranged mother", date:"Oct 2026", sev:"low", body:"His campaign took responsibility for an ad in which Amy Acton's estranged mother calls her a liar. FactCheck.org and 13abc found records support key parts of Acton's account. Gov. DeWine said it should come down; Sen. Husted, Sec. of State LaRose and Auditor Faber said they would not have run it. Protesters appeared at GOP bus-tour stops on Oct 23.", outcome:"He said it \"had nothing, nothing to do with childhood abuse.\" From Oct 23 the campaign ran a 30-second version. On Oct 29 Ramaswamy said the ad's planned run was over. The campaign had said it would spend $4M on it; AdImpact data showed about $1M spent (AP, Oct 30).", src:"https://www.fox19.com/2026/10/30/controversial-attack-ad-featuring-democrats-estranged-mother-is-off-air-ohio/"},
      {title:"Complaint over campaign credit-card reporting", date:"2026", sev:"mid", body:"State Sen. Kent Smith (D) filed a complaint after the campaign reported more than $500,000 in credit-card expenses without the required itemized details.", outcome:"Sept 16, 2026: the Secretary of State's Election Integrity Unit found \"no violation\" after the campaign revised its reports to itemize the charges; Smith says problems remain and has not appealed.", src:"https://ohiocapitaljournal.com/2026/10/07/ohio-election-integrity-unit-finds-no-violation-with-ramaswamys-campaign-credit-card-reporting/"},
      {title:"Called Jan. 6 an \"inside job\"", date:"Dec 2023", sev:"low", body:"Said at a presidential debate that \"Jan. 6 now does look like it was an inside job.\"", outcome:"PolitiFact rated the claim Pants on Fire.", src:"https://api.politifact.com/factchecks/2023/dec/07/vivek-ramaswamy/vivek-ramaswamy-said-jan-6-was-an-inside-job-at-al/"},
      {title:"Bodyguard arrested on drug charges", date:"Jan 2026", sev:"low", body:"An employee of the firm guarding his family was charged with fentanyl and methamphetamine trafficking.", outcome:"The campaign fired the security firm; no wrongdoing by Ramaswamy was alleged. Dec 17, 2026: former Ark Protection Group employee Justin Salsburey was sentenced to more than eight years in federal prison after pleading guilty to conspiracy to distribute methamphetamine and fentanyl (WOSU, https://www.wosu.org/2026-12-17/former-ramaswamy-bodyguard-sentenced-to-more-than-eight-years-in-prison-on-drug-charges).", src:"https://www.wyso.org/2026-01-16/vivek-ramaswamy-fires-security-firm-after-bodyguard-was-arrested-for-drug-trafficking"},
    ],
    career: [
      {year:"2014", event:"Founds Roivant Sciences", detail:"CEO until 2021"},
      {year:"2022", event:"Co-founds Strive Asset Management", detail:"Left in 2023"},
      {year:"2023", event:"Runs for president", detail:"Withdrew Jan 2024"},
      {year:"2025", event:"Launches governor campaign", detail:"Feb 24, 2025"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [
      {label:"Pre-general campaign finance report (Oct 2026)", value:"Raised $1.5M; spent $51.1M; made another $5M personal loan to his campaign (total outstanding debt $41.3M)", src:"https://www.yahoo.com/news/politics/articles/final-ohio-campaign-finance-report-080045388.html"},
      {label:"Top donors to pro-Ramaswamy super PAC V-PAC", value:"Jeff Yass $10M · Elon Musk $5M · Ratmir Timashev $5M", src:"https://ohiocapitaljournal.com/2026/07/21/massive-spending-gap-in-ohio-governor-race-ramaswamy-drops-9m-on-ads-acton-spends-just-100k/"},
      ],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [
      {name:"Donald Trump", detail:"Endorsed three times, including on primary night", src:"https://www.wyso.org/2026-05-05/vivek-ramaswamy-scores-big-win-in-gop-primary-for-governor-will-face-amy-acton-this-fall"},
      {name:"Ohio Republican Party", detail:"Endorsed May 9, 2025, a year before the primary", src:"https://spectrumnews1.com/oh/columbus/news/2025/05/09/vivek-ramaswamy-republican-party-s-endorsement"},
      {name:"Gov. Mike DeWine", detail:"Endorsed Jan 7, 2026", src:"https://spectrumnews1.com/oh/columbus/news/2026/01/07/gov--dewine-endorses-vivek-ramaswamy-for-governor"},
    ],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Vivek_Ramaswamy"},
    ],
    opponents: ["amy acton"],
  },

  "amy acton": {
    name: "Amy Acton", initials: "AA", party: "D", partyLabel: "Democrat",
    level: "State", state: "Ohio", office: "Governor-elect of Ohio",
    since: "",
    status: "GOVERNOR-ELECT: Won the Nov 3, 2026 governor's race over Vivek Ramaswamy (R) by nearly 8 points (AP call; results certified by Secretary of State Frank LaRose Dec 4, 2026). Takes office January 2027; public ceremonial inauguration Jan 10, 2027. Running mate: David Pepper.",
    born: "1966-02-16", birthplace: "Youngstown, Ohio",
    education: "B.S., Youngstown State University; M.D., Northeast Ohio Medical University (1990); M.P.H., Ohio State University",
    bio: "Physician and public-health official who, as Gov. DeWine's Director of Health, led Ohio's early COVID-19 response in 2020 — the first woman in that job. She resigned in June 2020 amid legislative efforts to curb her authority and protests at her home. Her campaign centers on health-care costs, Medicaid and affordability.",
    elections: [
      {year:"2026", race:"Governor", result:"won", detail:"Unofficial: beat Vivek Ramaswamy by nearly 8 points (364,388 votes); first woman elected Ohio governor", src:"https://woub.org/2026/11/06/2026-election-ohio-close-races-surprise-endings-historic-results/"},
      {year:"2026", race:"Governor — Democratic primary", result:"won", detail:"Unopposed; faces Vivek Ramaswamy Nov 3", src:"https://www.wyso.org/2026-05-05/vivek-ramaswamy-scores-big-win-in-gop-primary-for-governor-will-face-amy-acton-this-fall"},
    ],
    record: [
      {name:"Names three cabinet nominees", stance:"action", date:"Dec 15, 2026", detail:"Named Adam Ward (Agriculture), Terry Cosby (Natural Resources) and Mike Shelton (Environmental Protection Agency) as nominees for agency directors, saying, \"I am honored to nominate Adam Ward, Terry Cosby and Mike Shelton as directors of these critical agencies.\"", src:"https://abc6onyourside.com/news/local/gov-elect-acton-names-3-nominees-for-her-administration-adam-ward-director-ohio-department-agriculture-terry-cosby-department-natural-resources-mike-shelton-environmental-protection-agency-epa-dnr"},
      {name:"Picks Bride Rose Sweeney as budget director", stance:"action", date:"Dec 9, 2026", detail:"Named state Rep. Bride Rose Sweeney (D-Westlake), the ranking Democrat on the House Finance Committee, to direct the Office of Budget and Management. Acton cited Sweeney's \"deep knowledge of the state budget.\" Sweeney, elected to the Ohio Senate in November, will leave that seat when Acton takes office.", src:"https://ohiocapitaljournal.com/2026/12/09/acton-picks-cleveland-lawmaker-sweeney-as-state-of-ohio-budget-director/"},
      {name:"Inauguration weekend announced", stance:"action", date:"Dec 7, 2026", detail:"Her inaugural committee announced inauguration weekend events in Columbus, with a public ceremony at noon on Sunday, Jan. 10, 2027, the day before her term officially begins.", src:"https://www.statenews.org/government-politics/2026-12-07/gov-elect-acton-announces-plans-for-public-inauguration-the-day-before-officially-taking-office"},
      {name:"Affordability Task Force; Richard Cordray named chair", stance:"action", date:"Dec 1, 2026", detail:"Announced an Affordability Task Force to identify and rank steps her administration can take to lower costs, and named former Consumer Financial Protection Bureau Director Richard Cordray chair. Acton: \"From high healthcare costs to utility bills, Ohioans are struggling and need immediate relief.\" She said the group \"will be bipartisan\" and will help shape first-day executive orders and budget proposals; focus areas include consumer fraud, price gouging, wage theft, hidden fees and medical debt.", src:"https://ohiocapitaljournal.com/2026/12/02/acton-taps-richard-cordray-for-new-ohio-affordability-task-force/"},
      {name:"Thanksgiving food distribution in Cincinnati", stance:"action", date:"Nov 24, 2026", detail:"With Lt. Gov.-elect David Pepper, helped St. Vincent de Paul hand out Thanksgiving meals to about 1,000 families in Cincinnati's West End. Named medical-debt relief, property-tax relief, a child tax credit and electricity costs as priorities: \"I'll work with anyone who wants to solve problems to make life better for Ohioans.\"", src:"https://www.axios.com/local/cincinnati/2026/11/24/ohio-governor-amy-acton-david-pepper-cincinnati-home-rule"},
      {name:"Call to public service", stance:"action", date:"Nov 16, 2026", detail:"Urged Ohioans, \"especially our young people,\" to apply for jobs in her administration: \"Ohio was clear; we are ready for a new era of public service.\"", src:"https://govelectacton.com/newsroom/governor-elect-acton-announces-major-call-to-public-service-urges-ohioans-to-joi"},
      {name:"Transition board of advisors", stance:"action", date:"Nov 12, 2026", detail:"Named a 12-member transition board of advisors, including Senate Minority Leader Nickie Antonio, House Minority Leader Dani Isaacsohn, Ohio AFL-CIO President Tim Burga, Hamilton County Commissioner Denise Driehaus and Ohio Legislative Black Caucus President Terrence Upchurch.", src:"https://govelectacton.com/newsroom/governor-elect-amy-acton-announces-transition-board-of-advisors"},
      {name:"Inaugural committee named", stance:"action", date:"Nov 19, 2026", detail:"Named Gov. Mike DeWine and all five living former governors (Ted Strickland, Richard Celeste, John Kasich, Bob Taft and Nancy Putnam Hollister) honorary co-chairs of her inaugural committee, with Kimberly Padilla as chair and Jacob Dretzka as executive director: \"This inauguration is about all of us.\"", src:"https://www.yahoo.com/news/politics/articles/living-ohio-governors-join-amy-230000977.html"},
      {name:"Pushes back on efforts to limit the governor's powers", stance:"action", date:"Nov 17, 2026", detail:"Responding to Republican proposals such as House Joint Resolution 11 (Rep. Ron Ferguson), which would lower the vote needed to override a veto from three-fifths to a simple majority, said she would \"stand up if anyone's getting in the way of the well-being of this state\" and \"They don't want antics. They want us solving problems.\" Also: \"I think it's very exciting that we did break the supermajority in this election.\" She said more than 5,000 people had applied to work in her administration, that she plans to build on DeWine's review of death-row cases and her team is examining pardons, and that she plans day-one executive orders on affordability.", src:"https://www.newsfromthestates.com/node/438645"},
      {name:"Plans to continue some DeWine programs", stance:"action", date:"Nov 17, 2026", detail:"Named school funding and property-tax relief among her top priorities and said she would continue some of Gov. DeWine's work: \"There are programs he has done that I care deeply about, all his children's work, the mental health work, H2Ohio.\" On child care: \"We're going to work on childcare. … We subsidize, in Ohio, 49th out of 50.\"", src:"https://www.yahoo.com/news/politics/articles/amy-acton-plans-continue-mike-103000006.html"},
      {name:"More than 4,100 job applications", stance:"action", date:"Nov 13, 2026", detail:"Her transition reported more than 4,100 applications for administration jobs in the first week after its website launched Nov 5: \"I'm committed to changing the tenor and professionalizing what happens in state government.\"", src:"https://www.yahoo.com/news/politics/articles/amy-acton-received-over-41-113000740.html"},
      {name:"Transition co-chairs named", stance:"action", date:"Nov 2026", detail:"Named three co-chairs under transition chair John Haseley: Elisabeth Hire (operations), Gale King (talent) and Janetta King (policy).", src:"https://warrencountypost.com/g/lebanon-oh/n/398328/governor-elect-amy-acton-announces-transition-co-chairs"},
      {name:"First post-election interview", stance:"action", date:"Nov 6, 2026", detail:"Told NBC4 her early priorities include \"transparency around the voucher situation\" and preparing for Medicaid cuts she said \"are going to be devastating in January '27.\" Pledged at least one Republican in her cabinet. On not answering Vivek Ramaswamy's concession call: \"I am not going to normalize this behavior.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-next-governor-amy-acton-224737688.html"},
      {name:"Victory speech", stance:"action", date:"Nov 3, 2026", detail:"Said \"Tonight, Ohio has chosen unity and decency over division and hate\" and \"I will work with anyone and everyone, as I always have, to make life better for Ohioans.\"", src:"https://www.fox19.com/2026/11/04/amy-acton-elected-ohios-71st-governor/"},
      {name:"Transition team", stance:"action", date:"Nov 6, 2026", detail:"Launched the transition website govelectacton.com, which takes applications for administration jobs, and named John Haseley, former chief of staff to Gov. Ted Strickland, to chair her transition.", src:"https://www.morningjournalnews.com/news/local-news/2026/11/acton-launches-transition-website-names-team-chairman/"},
      {name:"Closing pledge on taxes", stance:"action", date:"Oct 30, 2026", detail:"Told voters \"I will not be raising taxes\" and said she is \"ready to come in fighting on day one\" on costs, citing her working-families tax cut, child tax credit, medical-debt relief and property-tax proposals; several would need legislative approval.", src:"https://www.yahoo.com/news/politics/articles/election-day-days-away-ramaswamy-205157621.html"},
      {name:"Tax and property-tax plan", stance:"action", date:"Oct 21, 2026", detail:"Proposes a \"working families' tax cut\" (an earned income tax credit and child tax credits up to $1,000 for incomes up to $85,000), a $50,000 income cap for the homestead exemption, rebates of up to $1,000 when property taxes rise more than 4%, and full funding of the Fair School Funding Plan.", src:"https://www.wosu.org/2026-10-21/2026-race-for-ohio-governor-the-candidates-on-tax-policies-theyd-put-in-place"},
      {name:"Data-center moratorium", stance:"action", date:"Jul 2026", detail:"Called for a conditional moratorium on new data centers until they pay their own taxes, provide their own energy and meet labor, environmental and community-agreement conditions; it would need legislation.", src:"https://www.statenews.org/government-politics/2026-10-26/candidates-for-ohio-governor-focus-on-data-centers-in-last-week-of-campaign"},
      {name:"Ohio Department of Health director", stance:"action", date:"2019–2020", detail:"Signed Ohio's early COVID-19 public-health orders, including school closures and gathering limits; resigned June 11, 2020.", src:"https://abcnews.com/US/amy-acton-ohios-embattled-health-director-resigns-amid/story?id=71202353"},
      {name:"Health-care cost platform", stance:"action", date:"Feb 2026", detail:"Campaign plan focused on lowering health-care costs.", src:"https://ohiocapitaljournal.com/2026/02/12/ohio-democratic-governor-candidate-amy-acton-makes-pitch-for-addressing-health-care-costs/"},
    ],
    controversies: [
      {title:"COVID-19 orders challenged in court", date:"2020", sev:"mid", body:"Thirty-five gyms sued over her closure order; a Lake County judge blocked penalties for gyms following safety rules.", outcome:"Dismissed as moot after she signed an order letting gyms reopen.", src:"https://www.news-herald.com/news/ohio-officials-appealing-grant-of-preliminary-injunction-in-gym-lawsuit/article_4a6b0938-bf99-11ea-9a5d-df9add5394bd.html"},
    ],
    career: [
      {year:"2019", event:"Director, Ohio Department of Health", detail:"First woman in the role"},
      {year:"2020", event:"Resigns as health director", detail:"June 11, 2020"},
      {year:"2025", event:"Launches governor campaign", detail:"Jan 7, 2025"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [
      {label:"Pre-general campaign finance report (Oct 2026)", value:"Raised $3.9M; spent $26.2M", src:"https://www.yahoo.com/news/politics/articles/final-ohio-campaign-finance-report-080045388.html"},
    ],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [
      {name:"Ironton Tribune editorial board", detail:"Endorsed Acton Oct 29, 2026", src:"https://irontontribune.com/2026/10/29/endorsement-editorial-acton-is-the-clear-choice-for-governor/"},
      {name:"Cleveland Plain Dealer editorial board", detail:"Reversed its no-endorsement policy to endorse Acton (Oct 2026), citing the Ramaswamy ad", src:"https://www.newsweek.com/ohios-newspaper-breaks-endorsement-policy-slam-vivek-ramaswamy-ohio-midterms-amy-acton-advert-12617572"},
      {name:"Columbus Dispatch editorial board", detail:"Endorsed Acton (Oct 2026)", src:"https://www.axios.com/local/columbus/2026/10/21/vivek-ramaswamy-amy-acton-ad-mother-reaction"},
    ],
    links: [
      {label:"Campaign launch (Statehouse News)", url:"https://www.statenews.org/government-politics/2025-01-07/amy-acton-former-odh-director-to-run-for-ohio-governor-as-a-democrat"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Amy_Acton"},
    ],
    opponents: ["vivek ramaswamy"],
  },

  "john kulewicz": {
    name: "John J. Kulewicz", initials: "JK", party: "D", partyLabel: "Democrat",
    level: "State", state: "Ohio", office: "Ohio Attorney General-elect; Upper Arlington City Council",
    since: "",
    status: "WON: Elected Ohio Attorney General Nov 3, 2026, 50.3% to 49.7% over Keith Faber (R) (Faber conceded Nov 4; results certified by Secretary of State Frank LaRose Dec 4, 2026). To be sworn in Jan 11, 2027 as Ohio's 53rd attorney general.",
    born: null, birthplace: "",
    education: "B.A. American History, Ohio State University; J.D., Yale Law School",
    bio: "Retired after 44 years as a litigation and appeals partner at Columbus law firm Vorys, Sater, Seymour and Pease, where he argued cases at the U.S. and Ohio Supreme Courts. Elected to Upper Arlington City Council in 2019. His campaign stresses fair electric rates, consumer-fraud enforcement and wage-theft protection.",
    elections: [
      {year:"2026", race:"Attorney General", result:"won", detail:"50.3% (2,285,117) to Keith Faber's 49.7% (2,256,710), a 28,407-vote margin; unofficial, Faber conceded Nov 4", src:"https://www.wfmj.com/news/local-news/john-kulewicz-to-serve-as-next-ohio-attorney-general/article_bf8755e4-ebc8-4e48-a485-3164c81aee85.html"},
      {year:"2026", race:"Attorney General — Democratic primary", result:"won", detail:"63.1% over Elliot Forhan (36.9%)", src:"https://ballotpedia.org/John_Kulewicz"},
    ],
    record: [
      {name:"Response to Senate Bill 61", stance:"action", date:"Dec 3, 2026", detail:"After the legislature passed SB 61, which would make lawmakers a client of the attorney general in cases challenging state laws and limit court orders blocking those laws, said \"I urge all parties to proceed cautiously,\" that it \"could have unintended consequences and unnecessary complications,\" and \"Any answer would be speculative at this point.\"", src:"https://www.statenews.org/government-politics/2026-12-03/republicans-pass-bill-on-authority-of-ohio-attorney-general-before-democrat-takes-that-office"},
      {name:"NBC4 interview on plans for the office", stance:"action", date:"Nov 16, 2026", detail:"Said voters \"have given us not a victory, but a responsibility\" and that he will focus on consumer fraud, wage theft, discrimination, monopoly pricing and electric rates, shifting resources from national \"Washington issues\" cases to in-state enforcement: \"If I can get $500 back for somebody who's been scammed, that could be a new set of tires.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-next-attorney-general-plans-120000777.html"},
      {name:"Transition director named", stance:"action", date:"Nov 13, 2026", detail:"Named campaign manager Colin Flanagan transition director. \"I have been in continuous communication with all former living Ohio Attorneys General.\"", src:"https://warrencountypost.com/g/lebanon-oh/n/398161/ohio-attorney-general-elect-kulewicz-names-transition-director-he-prepares"},
      {name:"Priorities as attorney general-elect", stance:"action", date:"Nov 10, 2026", detail:"Listed \"consumer fraud, wage theft, monopoly pricing, utility rate discrimination\" as priorities. On federal claims of \"billions of dollars of Medicaid provider fraud,\" said prosecutions \"only amount to millions of dollars\" and \"I want to find out why.\" Said the attorney general \"has standing to challenge the fairness of the rates.\"", src:"https://www.springfieldnewssun.com/local/incoming-ohio-ag-says-he-ll-put-pocketbook-paycheck-issues-front-and-center/article_4776d005-82f5-5b12-a63b-f56ee1356343.html"},
      {name:"Claims victory; plans as attorney general", stance:"action", date:"Nov 4, 2026", detail:"Said Faber called to concede and that \"in seventy days, I will begin serving\" as attorney general. Named Medicaid fraud enforcement a priority and said he would continue the FirstEnergy executives' prosecution.", src:"https://kutv.com/news/nation-world/ohios-presumed-ag-elect-wants-to-investigate-fraud-allegation-prosecution-gap-justice-crime-investigation-public-policy"},
      {name:"Attorney general debate positions", stance:"action", date:"Oct 19, 2026", detail:"At the Youngstown State debate, said a warrant should be required to search Flock camera records more than 48 hours old, that the death penalty should be reserved for the most severe offenses, and that he would proceed with the FirstEnergy retrial.", src:"https://www.tribtoday.com/news/local-news/2026/10/attorney-general-candidates-debate-on-ysu-campus/"},
      {name:"Price-gouging and false-claims laws", stance:"action", date:"Oct 2026", detail:"Proposes working with the legislature on a price-gouging ban, noting Ohio is one of few states without one, and says a state false claims law is \"urgently\" needed.", src:"https://www.daytondailynews.com/local/election-2026-ohio-auditor-columbus-area-councilman-vie-to-become-state-attorney-general/article_49d4f813-92ca-5e79-a224-9aef91b5d95d.html"},
      {name:"Campaign priorities", stance:"action", date:"2026", detail:"Fair electric rates, fighting consumer fraud and protecting workers from wage theft.", src:"https://www.wfmj.com/news/political/kulewicz-projected-to-win-democratic-primary-for-oh-attorney-general/article_f61c29ab-ce8a-4880-a71d-69aea84af29a.html"},
    ],
    controversies: [],
    career: [
      {year:"1980", event:"Joins Vorys, Sater, Seymour and Pease", detail:"Partner; retired 2024"},
      {year:"2019", event:"Upper Arlington City Council", detail:"Re-elected 2023"},
      {year:"2025", event:"Announces AG campaign", detail:"Sept 2025"},
    ],
    money: MONEY_STATE, endorsements: [],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/John_Kulewicz"},
      {label:"Joins AG race (Salem News)", url:"https://www.salemnews.net/news/local-news/2025/09/upper-arlington-dem-joins-ag-race/"},
    ],
    opponents: ["keith faber"],
  },

  "allison russo": {
    name: "Allison Russo", initials: "AR", party: "D", partyLabel: "Democrat",
    level: "State", state: "Ohio", office: "Ohio Secretary of State-elect; State Representative, Ohio House District 7",
    since: "Jan 2019",
    status: "WON: Elected Ohio Secretary of State Nov 3, 2026, 50.3% to Robert Sprague's (R) 46.8% (unofficial count; AP call; Sprague conceded; results certified by Secretary of State Frank LaRose Dec 4, 2026). Takes office January 2027, succeeding Frank LaRose.",
    born: "1976-10-15", birthplace: "",
    education: "B.S., Mississippi University for Women; M.P.H. (epidemiology), University of Alabama at Birmingham; Ph.D. health policy, George Washington University",
    bio: "Health-policy researcher who has served in the Ohio House since 2019 and led House Democrats as Minority Leader from 2022 to 2025. Sat on the Ohio Redistricting Commission, where she voted for the 2023 legislative maps. Lost a 2021 special election for Congress before winning the 2026 Democratic nomination for Secretary of State.",
    elections: [
      {year:"2026", race:"Secretary of State", result:"won", detail:"50.3% (2,287,160) over Robert Sprague (46.8%) and Libertarian Tom Pruss (2.9%); unofficial, a 157,179-vote margin", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Secretary of State — Democratic primary", result:"won", detail:"67.4% over Bryan Hambley", src:"https://ballotpedia.org/Allison_Russo"},
      {year:"2021", race:"U.S. House, Ohio 15th (special)", result:"lost", detail:"41.7% to Mike Carey's 58.3%", src:"https://ohiocapitaljournal.com/2021/11/02/republican-mike-carey-wins-oh-15-special-election/"},
      {year:"2018", race:"Ohio House, District 24", result:"won", detail:"57% over Erik Yassenoff", src:"https://ballotpedia.org/Allison_Russo"},
    ],
    record: [
      {name:"Comment on Lucas County board actions", stance:"action", date:"Dec 16, 2026", detail:"Called the uncounted Lucas County ballots a \"very serious mistake that requires our immediate and undivided attention\" and said it reflected failures across several levels of review, as the Secretary of State demanded the county board's resignation.", src:"https://www.democracydocket.com/news-alerts/ohio-secretary-of-state-demands-resignation-of-county-election-officials/"},
      {name:"Comments on uncounted Lucas County ballots", stance:"action", date:"Dec 3, 2026", detail:"Said in a statement on the 2,567 early ballots left out of Lucas County's certified totals: \"An issue of this magnitude does not happen in isolation.\"", src:"https://www.news5cleveland.com/news/politics/ohio-politics/scandal-statehouse-leaders-defending-ohio-elections-after-lucas-county-certifies-wrong-candidate"},
      {name:"Comments on Senate Bill 494", stance:"action", date:"Nov 18, 2026", detail:"Said her \"biggest concern\" with the bill letting the auditor run performance audits of other statewide offices is that it could become \"political fodder,\" and that after talking with LaRose she is not convinced the voter-roll duties need to change.", src:"https://www.wvxu.org/2026-11-18/republican-senators-want-to-allow-state-auditor-to-audit-other-statewide-offices"},
      {name:"Opposes LaRose's voter-roll audit proposal", stance:"action", date:"Nov 18, 2026", detail:"Said LaRose has maintained the voter lists for eight years and \"His push to now audit his own work raises serious questions about conflicts of interest.\" She said she shares \"the goal of maintaining accurate and up-to-date voter registration lists,\" warned against a \"backdoor attempt\" to keep sharing Ohioans' data with the federal government, and said Ohioans deserve assurance that \"the privacy of their personal information will not be compromised for political purposes.\"", src:"https://irontontribune.com/2026/11/23/russo-takes-issue-with-laroses-claim-of-audit-authority/"},
      {name:"Priorities as secretary of state-elect", stance:"action", date:"Nov 13, 2026", detail:"Said \"my intention is to work as hard as I can to help protect those access points to our elections\" and that her office is looking at the budget so \"our election workers have the resources that they need for safe, secure, and fair elections.\" She has met with LaRose.", src:"https://www.cleveland19.com/2026/11/14/ohios-newly-elected-secretary-state-outlines-election-priorities/"},
      {name:"Transition leaders named", stance:"action", date:"Nov 10, 2026", detail:"Named Hamilton County Democratic Party Chairman Alex Linser transition director and Rachel Rossi, her senior adviser for more than seven years, deputy transition director.", src:"https://www.vindy.com/news/2026/11/kulewicz-russo-name-transition-directors/"},
      {name:"Comments on Issue 3 voter ID amendment", stance:"action", date:"Nov 4, 2026", detail:"After the voter photo ID amendment passed, said she is concerned about its effect on early, mail-in and drop-box voting: \"I suspect some of those questions will end up being challenged in the judicial process.\"", src:"https://abc6onyourside.com/news/election/ohio-secretary-of-state-elect-voices-concerns-after-voter-id-measure-passes-allison-russo-abc-investigates-constitution-issue-3-representative-ohio-supreme-court-legal-action-questions"},
      {name:"Plans as Secretary of State", stance:"action", date:"Nov 9, 2026", detail:"Said reviewing LaRose's directives with county election officials would be \"one of the first orders of business,\" and that she will look at early-voting hours and propose plain, unbiased ballot language.", src:"https://www.yahoo.com/news/politics/articles/incoming-dem-ohio-secretary-state-085525160.html"},
      {name:"Secretary of State platform", stance:"action", date:"Oct 20, 2026", detail:"Opposes State Issue 3 because it would lock a narrow list of IDs into the constitution; supports more than one ballot drop box per county; says \"I have no issue with voter ID or even photo ID\" but objects to rules that exclude groups of voters.", src:"https://signalohio.org/ohio-secretary-of-state-candidate-allison-russo-wants-more-voter-drop-boxes-november-election-2026/"},
      {name:"2023 legislative maps", stance:"for", date:"Sep 2023", detail:"Joined Republicans on the Redistricting Commission in unanimously approving new maps, calling it \"the best of two bad options.\"", src:"https://signalohio.org/ohio-democratic-secretary-of-state-candidate-allison-russo-criticized-for-past-vote-on-gop-map/"},
      {name:"Speaker vote", stance:"action", date:"Jan 2023", detail:"Backed moderate Republican Jason Stephens for Speaker along with House Democrats.", src:"https://ohiocapitaljournal.com/2023/01/04/moderate-republican-jason-stephens-snatches-ohio-house-speaker-position-in-surprise-upset/"},
    ],
    controversies: [
      {title:"Caucus employment lawsuit", date:"2025", sev:"mid", body:"A former House Democratic Caucus attorney filed a federal complaint alleging gender discrimination and retaliation.", outcome:"Pending.", src:"https://www.cleveland.com/news/2025/01/former-ohio-house-democrats-attorney-alleges-gender-discrimination-retaliation-in-federal-complaint.html"},
    ],
    career: [
      {year:"2019", event:"Ohio House of Representatives", detail:"District 24, then District 7"},
      {year:"2022", event:"House Minority Leader", detail:"Jan 2022 – Jun 2025"},
      {year:"2025", event:"Announces Secretary of State run", detail:"Aug 2025"},
    ],
    money: MONEY_STATE, endorsements: [],
    links: [
      {label:"Ohio House profile", url:"https://ohiohouse.gov/members/c-allison-russo/biography"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Allison_Russo"},
    ],
    opponents: ["robert sprague"],
  },

  "annette blackwell": {
    name: "Annette Blackwell", initials: "AB", party: "D", partyLabel: "Democrat",
    level: "State", state: "Ohio", office: "Mayor of Maple Heights",
    since: "Mayor since 2016",
    status: "Lost the 2026 Auditor of State race to Frank LaRose (R), 49.2% to 50.8% (unofficial count, Nov 3, 2026; results certified Dec 4, 2026); conceded Nov 4. Remains Mayor of Maple Heights.",
    born: null, birthplace: "",
    education: "Bachelor's degree, Ursuline College",
    bio: "Maple Heights' first Black and first woman mayor, in office since 2016. Before that she spent years as a property-tax analyst and worked at KeyBank and University Hospitals. She led the city out of state fiscal emergency; it has since received clean-audit awards from the Auditor's office.",
    elections: [
      {year:"2026", race:"Auditor of State", result:"lost", detail:"49.2% (2,237,955) to Frank LaRose's 50.8% (2,310,105); unofficial", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Auditor of State — Democratic primary", result:"won", detail:"Unopposed; faces Frank LaRose Nov 3", src:"https://ballotpedia.org/Annette_Blackwell"},
    ],
    record: [
      {name:"Maple Heights fiscal recovery", stance:"action", date:"2016–2026", detail:"Led the city's fiscal recovery plan after a state fiscal emergency; the city most recently received a clean-audit award in February 2026.", src:"https://ohiocapitaljournal.com/2026/08/05/democratic-candidate-for-ohio-auditor-continues-a-life-of-learning-as-she-aims-for-top-job/"},
    ],
    controversies: [],
    career: [
      {year:"2016", event:"Mayor of Maple Heights", detail:"First Black and first woman mayor"},
      {year:"2026", event:"Democratic nominee for Auditor", detail:""},
    ],
    money: MONEY_STATE, endorsements: [],
    links: [
      {label:"Concession (USA Today Network via Yahoo, Nov 4, 2026)", url:"https://www.yahoo.com/news/politics/articles/ohio-auditor-election-results-democrat-230127313.html"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Annette_Blackwell"},
      {label:"Profile (Ohio Capital Journal)", url:"https://ohiocapitaljournal.com/2026/08/05/democratic-candidate-for-ohio-auditor-continues-a-life-of-learning-as-she-aims-for-top-job/"},
    ],
    opponents: ["frank larose"],
  },

  "jay edwards": {
    name: "Jay Edwards", initials: "JE", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Former State Representative",
    since: "",
    status: "Lost the 2026 Treasurer race to Seth Walsh (D), 49.4% to 50.6% (unofficial count, Nov 3, 2026; results certified by Secretary of State Frank LaRose Dec 4, 2026); conceded Nov 4.",
    born: null, birthplace: "Nelsonville, Ohio",
    education: "B.A. Mathematics, Ohio University",
    bio: "Former realtor and property investor from Nelsonville who represented Ohio House District 94 from 2017 to 2024 and chaired the House Finance Committee in 2023–2024. Backed by Vice President JD Vance, he narrowly won the 2026 GOP primary for Treasurer over state Sen. Kristina Roegner.",
    elections: [
      {year:"2026", race:"Treasurer", result:"lost", detail:"49.4% (2,232,758) to Seth Walsh's 50.6% (2,282,546), a 49,788-vote margin; unofficial, conceded", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Treasurer — GOP primary", result:"won", detail:"53.1% over Kristina Roegner (46.9%)", src:"https://ballotpedia.org/Jay_Edwards"},
      {year:"2022", race:"Ohio House, District 94", result:"won", detail:"60.4% over Tanya Conrath", src:"https://ballotpedia.org/Jay_Edwards"},
      {year:"2016", race:"Ohio House, District 94", result:"won", detail:"57.8% over Sarah Grace", src:"https://ballotpedia.org/Jay_Edwards"},
    ],
    record: [
      {name:"Concedes Treasurer race", stance:"action", date:"Nov 4, 2026", detail:"Wrote on Facebook: \"Last night didn't go our way\" and \"I lost this one. I'm not done.\"", src:"https://www.wosu.org/politics-government/2026-11-04/kulewicz-apparently-wins-race-for-ohio-attorney-general-dems-win-and-lead-in-other-statewide-races"},
      {name:"Browns stadium unclaimed funds", stance:"against", date:"Sep–Oct 2026", detail:"Has voiced opposition to using $600 million in unclaimed funds for a Browns stadium. His campaign received $15,000 each from Browns owners Jimmy and Dee Haslam; he says the donations don't affect his views.", src:"https://www.daytondailynews.com/local/former-gop-lawmaker-cincy-councilman-compete-for-ohio-treasurer-election-2026/article_52510efe-5bea-57e8-8910-534371cd62bd.html"},
      {name:"Vote on expelling Speaker Larry Householder", stance:"against", date:"Jun 2021", detail:"Was one of 21 House Republicans who voted against expelling the indicted former speaker; the House expelled him 75–21.", src:"https://ohiocapitaljournal.com/2021/06/16/nearly-a-year-after-a-racketeering-indictment-ohio-house-expels-householder/"},
      {name:"Chair, House Finance Committee", stance:"action", date:"2023–2024", detail:"Led the committee that writes the state budget.", src:"https://ballotpedia.org/Jay_Edwards"},
      {name:"Unclaimed funds for sports stadiums", stance:"action", date:"2026", detail:"Said the money \"could have been spent a better way\" but he isn't opposed to such projects if the state can afford them.", src:"https://ohiocapitaljournal.com/?p=38743"},
    ],
    controversies: [],
    career: [
      {year:"2017", event:"Ohio House, District 94", detail:"2017–2024 (term-limited)"},
      {year:"2023", event:"House Finance Committee chair", detail:"2023–2024"},
    ],
    money: MONEY_STATE,
    endorsements: [{name:"JD Vance", detail:"Endorsed in the GOP primary", src:"https://ohiocapitaljournal.com/?p=38743"}],
    links: [{label:"Ballotpedia", url:"https://ballotpedia.org/Jay_Edwards"}],
    opponents: ["seth walsh"],
  },

  "seth walsh": {
    name: "Seth Walsh", initials: "SW", party: "D", partyLabel: "Democrat",
    level: "Local", state: "Ohio", office: "Ohio Treasurer-elect; Cincinnati City Council",
    since: "Council since late 2022",
    status: "WON: Elected Ohio Treasurer Nov 3, 2026, 50.6% to 49.4% over Jay Edwards (R) (unofficial count; Edwards conceded; results certified by Secretary of State Frank LaRose Dec 4, 2026). Takes office Jan. 11, 2027. On leave from Cincinnati City Council since Nov 9; he said he would resign once the election was certified, and Gabe Davis has been named to succeed him.",
    born: null, birthplace: "",
    education: "",
    bio: "Cincinnati City Council member, appointed in 2022 and elected in 2023 and 2025. Previously CEO of the College Hill Community Urban Redevelopment Corporation, which he says had a $2 million-plus operating budget and over $30 million in assets. Lost a 2016 race for Hamilton County Treasurer.",
    elections: [
      {year:"2026", race:"Treasurer", result:"won", detail:"50.6% (2,282,546) to Jay Edwards' 49.4% (2,232,758), a 49,788-vote margin; unofficial", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Treasurer — Democratic primary", result:"won", detail:"Unopposed; faces Jay Edwards Nov 3", src:"https://ballotpedia.org/Seth_Walsh"},
      {year:"2025", race:"Cincinnati City Council", result:"won", detail:"Re-elected (7.2%, top-nine at-large)", src:"https://ballotpedia.org/Seth_Walsh"},
      {year:"2023", race:"Cincinnati City Council", result:"won", detail:"9.0%, top-nine at-large", src:"https://ballotpedia.org/Seth_Walsh"},
    ],
    record: [
      {name:"Priorities as treasurer-elect", stance:"action", date:"Nov 24, 2026", detail:"Said \"we want to become a proactive office that gets out there and goes out to our communities,\" and plans to promote existing programs such as OMAP, Ag-LINK and Ohio Homebuyer Plus in his first months: \"Predictability is really important.\" He said Treasurer Robert Sprague reached out after the election and the two are working together on the transition.", src:"https://www.yahoo.com/news/politics/articles/seth-walsh-prioritizing-outreach-ohio-120000490.html"},
      {name:"Successor named to Cincinnati council seat", stance:"action", date:"Nov 23, 2026", detail:"Council Member Meeka Owens, Walsh's charter-designated successor designee, named Ohio Justice & Policy Center CEO Gabe Davis, a former Justice Department Civil Rights Division prosecutor, to fill Walsh's seat. Davis will be sworn in once Walsh resigns after the state certifies the treasurer's race, expected in early December.", src:"https://www.wvxu.org/politics/2026-11-23/seth-walsh-replacement-cincinnati-city-council-gabe-davis"},
      {name:"Leave of absence from Cincinnati council", stance:"action", date:"Nov 9, 2026", detail:"Began a leave of absence from Cincinnati City Council and will resign once the election is certified; pay received during the leave goes back to the city's general fund. He and Councilmember Meeka Owens will select his successor.", src:"https://www.wlwt.com/article/seth-walsh-cincinnati-council-leave-of-absence-state-treasurer/74358611"},
      {name:"Victory statement", stance:"action", date:"Nov 4, 2026", detail:"Said \"Ohioans made their voices heard and chose a future rooted in accountability and transparency.\"", src:"https://www.fox19.com/2026/11/04/two-cincinnati-council-members-leave-by-end-year-what-happens-next/"},
      {name:"Council succession plan", stance:"action", date:"Nov 5, 2026", detail:"Under the city charter he and Council Member Meeka Owens each named the other in their succession plans; he said he expects his successor to be chosen before the holidays.", src:"https://local12.com/news/local/how-will-cincinnati-replace-two-council-members-who-were-elected-new-roles-seth-walsh-meeka-owens-election-elect-voting-voters-november-ballot-treasurer-commissioner-democrat-democrats"},
      {name:"Browns stadium unclaimed funds", stance:"against", date:"Sep–Oct 2026", detail:"Says the treasurer should join the lawsuit over using unclaimed funds for a Browns stadium (\"that's real peoples' money\") and called Edwards' acceptance of Haslam donations suspicious.", src:"https://www.daytondailynews.com/local/former-gop-lawmaker-cincy-councilman-compete-for-ohio-treasurer-election-2026/article_52510efe-5bea-57e8-8910-534371cd62bd.html"},
    ],
    controversies: [],
    career: [
      {year:"2022", event:"Appointed to Cincinnati City Council", detail:"Replacing Greg Landsman"},
      {year:"2026", event:"Democratic nominee for Treasurer", detail:""},
    ],
    money: MONEY_STATE, endorsements: [],
    links: [
      {label:"Running for Treasurer (WYSO)", url:"https://www.wyso.org/2026-01-07/council-seth-walsh-running-ohio-treasurer"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Seth_Walsh"},
    ],
    opponents: ["jay edwards"],
  },

  "colleen o'donnell": {
    name: "Colleen O'Donnell", initials: "CO", party: "R", partyLabel: "Republican",
    level: "State", cat: "judicial", state: "Ohio", office: "Former Franklin County Common Pleas Judge",
    since: "",
    status: "Lost the Nov 3, 2026 Ohio Supreme Court race to Justice Jennifer Brunner (D), 48.6%–51.4% (unofficial count; results certified Dec 4, 2026).",
    born: null, birthplace: "",
    education: "B.A. Political Science, Miami University (2003); J.D., Case Western Reserve University (2006)",
    bio: "Served as a Franklin County Common Pleas judge from 2013 to 2023 after work as a federal law clerk, an assistant attorney general in consumer protection and a Columbus litigator. Lost bids for the Tenth District Court of Appeals in 2020 and re-election in 2022, then won a four-way 2026 GOP primary for the Supreme Court seat held by Jennifer Brunner.",
    elections: [
      {year:"2026", race:"Ohio Supreme Court", result:"lost", detail:"48.6% to Jennifer Brunner (51.4%); unofficial count reported Nov 4; results certified Dec 4, 2026", src:"https://www.yahoo.com/news/politics/articles/democratic-candidates-jennifer-brunner-marilyn-222656700.html"},
      {year:"2026", race:"Ohio Supreme Court — GOP primary", result:"won", detail:"Won four-way primary over Andrew King, Jill Flagg Lanzinger and Ronald Lewis", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2022", race:"Franklin County Common Pleas", result:"lost", detail:"44.8% to Andria Noble", src:"https://ballotpedia.org/Colleen_O%27Donnell"},
      {year:"2020", race:"Tenth District Court of Appeals", result:"lost", detail:"48.5% to Michael Mentel", src:"https://ballotpedia.org/Colleen_O%27Donnell"},
      {year:"2014", race:"Franklin County Common Pleas", result:"won", detail:"57.1% over Monica Hawkins", src:"https://ballotpedia.org/Colleen_O%27Donnell"},
    ],
    record: [],
    controversies: [
      {title:"Judicial-ethics finding over use of \"judge\" title", date:"Apr 2026", sev:"low", body:"A three-judge panel found she violated judicial campaign conduct rules by sharing an Ohio Value Voters endorsement that repeatedly called her \"Judge O'Donnell,\" although she left the bench in January 2023.", outcome:"Apr 21, 2026: the panel recommended no sanction, calling the violation technical; the case was closed (Board of Professional Conduct No. 2026-006). Her campaign said there was \"nothing to this.\"", src:"https://news.bloomberglaw.com/litigation/ohio-justice-candidate-violated-ethics-rules-wont-be-punished"},
    ],
    career: [
      {year:"2013", event:"Franklin County Common Pleas Judge", detail:"2013–2023"},
      {year:"2026", event:"GOP nominee for Ohio Supreme Court", detail:""},
    ],
    money: MONEY_STATE, endorsements: [
      {name:"Police groups and Ohio Right to Life", detail:"Reported Oct 27, 2026", src:"https://signalohio.org/is-ohio-on-the-cusp-of-an-all-republican-state-supreme-court/"},
      {name:"Judge4Yourself bar ratings", detail:"Cleveland Metropolitan Bar Assn.: Satisfactory; Cuyahoga Criminal Defense Lawyers Assn.: Not Recommended; Norman S. Minor Bar Assn.: Good (updated Oct 16, 2026)", src:"https://www.judge4yourself.com/judicial-candidate-ratings/"},
      {name:"Ohio Chamber of Commerce PAC, Ohio Business Roundtable, NFIB-Ohio, Ohio Manufacturers' Association, Ohio Farm Bureau", detail:"Endorsed Aug 18, 2026", src:"https://wysu.org/ohio-news/2026-08-18/business-groups-again-endorse-republicans-for-ohio-supreme-court-but-say-its-not-partisan"},
    ],
    links: [{label:"Ballotpedia", url:"https://ballotpedia.org/Colleen_O%27Donnell"}],
    opponents: ["jennifer brunner"],
  },

  "dan hawkins": {
    name: "Dan Hawkins", initials: "DH", party: "R", partyLabel: "Republican",
    level: "State", cat: "judicial", state: "Ohio", office: "Justice, Supreme Court of Ohio (term ends Dec 31, 2026)",
    since: "Dec 10, 2024",
    status: "Lost the Nov 3, 2026 race for a full term to Marilyn Zayas (D), 49.0%–51.0% (unofficial count; results certified Dec 4, 2026). His current term ends Dec 31, 2026.",
    born: null, birthplace: "",
    education: "B.S. Criminal Justice, Bowling Green State University (1998); J.D., Ohio State University (2001)",
    bio: "Former Franklin County assistant prosecutor, municipal judge and Common Pleas judge who won a 2024 special election for the Ohio Supreme Court and took office in December 2024. His current term ends Dec 31, 2026.",
    elections: [
      {year:"2026", race:"Ohio Supreme Court", result:"lost", detail:"49.0% to Marilyn Zayas (51.0%); unofficial count reported Nov 4; results certified Dec 4, 2026", src:"https://www.yahoo.com/news/politics/articles/democratic-candidates-jennifer-brunner-marilyn-222656700.html"},
      {year:"2026", race:"Ohio Supreme Court — GOP primary", result:"won", detail:"Unopposed; faces Marilyn Zayas Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2024", race:"Ohio Supreme Court (special)", result:"won", detail:"55.0% over Lisa Forbes (45.0%)", src:"https://ballotpedia.org/Dan_Hawkins_(Ohio)"},
      {year:"2018", race:"Franklin County Common Pleas", result:"won", detail:"50.3% over Carl Aveni", src:"https://ballotpedia.org/Dan_Hawkins_(Ohio)"},
    ],
    record: [
      {name:"State v. Striblin (guns in bars)", stance:"action", date:"Dec 16, 2026", detail:"Wrote the court's 6–1 opinion upholding the state law that bars firearms in rooms of liquor-permit establishments where anyone is drinking, holding it constitutional under the Second Amendment as applied to intoxicated people, and reinstating the defendant's conviction. Chief Justice Kennedy dissented.", src:"https://www.leagle.com/decision/inohco20261216796"},
      {name:"State v. Jackson", stance:"ruling", date:"Dec 11, 2026", detail:"Joined Justice Fischer's 6–1 majority upholding a longer sentence imposed on resentencing. Justice Brunner dissented.", src:"https://courtnewsohio.gov/cases/2026/SCO/1211/251430.asp"},
      {name:"State v. D.T.", stance:"ruling", date:"Dec 11, 2026", detail:"Joined Justice DeWine's 6–1 majority holding that a guilty plea in adult court gives up challenges to nonjurisdictional errors from juvenile court proceedings. Justice Brunner dissented.", src:"https://courtnewsohio.gov/cases/2026/SCO/1211/241276.asp"},
      {name:"North Canton v. C.F. Homes", stance:"ruling", date:"Dec 10, 2026", detail:"Joined Justice DeWine's majority holding that North Canton's administrative search warrant for a rental property was improperly issued. Justice Fischer concurred in judgment only; Justice Brunner dissented.", src:"https://courtnewsohio.gov/cases/2026/SCO/1210/250458.asp"},
      {name:"State v. Jones (concurrence)", stance:"ruling", date:"Dec 8, 2026", detail:"Concurred with a separate opinion, joined by Chief Justice Kennedy, in the ruling that drugs found in a safe would inevitably have been discovered lawfully. Justice Brunner dissented.", src:"https://courtnewsohio.gov/cases/2026/SCO/1208/241768.asp"},
      {name:"State v. Kincaid", stance:"ruling", date:"Nov 17, 2026", detail:"Joined Chief Justice Kennedy's 6–1 majority holding that officer safety does not justify prolonging a traffic stop to conduct a canine sniff, so the evidence must be suppressed. Justice Shanahan dissented.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1117/241184.asp"},
      {name:"Estate of Price v. Kidney Care Specialists", stance:"ruling", date:"Nov 2, 2026", detail:"Joined Justice Deters' 7–0 majority holding that a trial court must weigh all of a prospective juror's answers on a for-cause challenge, overruling two earlier precedents but affirming the verdict.", src:"https://courtnewsohio.gov/cases/2026/SCO/1102/241373.asp"},], controversies: [],
    career: [
      {year:"2001", event:"Franklin County Prosecutor's Office", detail:""},
      {year:"2019", event:"Franklin County Common Pleas Judge", detail:"Elected 2018"},
      {year:"2024", event:"Ohio Supreme Court Justice", detail:"Took office Dec 10, 2024"},
    ],
    money: MONEY_STATE, endorsements: [
      {name:"Judge4Yourself bar ratings", detail:"Cleveland Metropolitan Bar Assn.: Satisfactory; Cuyahoga Criminal Defense Lawyers Assn.: Satisfactory; Norman S. Minor Bar Assn.: Not Recommended (updated Oct 16, 2026)", src:"https://www.judge4yourself.com/judicial-candidate-ratings/"},
      {name:"Ohio Chamber of Commerce PAC, Ohio Business Roundtable, NFIB-Ohio, Ohio Manufacturers' Association, Ohio Farm Bureau", detail:"Endorsed Aug 18, 2026", src:"https://wysu.org/ohio-news/2026-08-18/business-groups-again-endorse-republicans-for-ohio-supreme-court-but-say-its-not-partisan"},
    ],
    links: [{label:"Ballotpedia", url:"https://ballotpedia.org/Dan_Hawkins_(Ohio)"}],
    opponents: ["marilyn zayas"],
  },

  "marilyn zayas": {
    name: "Marilyn Zayas", initials: "MZ", party: "D", partyLabel: "Democrat",
    level: "State", cat: "judicial", state: "Ohio", office: "Judge, Ohio First District Court of Appeals; Ohio Supreme Court justice-elect",
    since: "Nov 2016",
    status: "Won the Nov 3, 2026 Ohio Supreme Court race over Justice Dan Hawkins (R), 51.0%–49.0% (unofficial count; results certified Dec 4, 2026). Takes office in January 2027, making the court 5–2 Republican.",
    born: null, birthplace: "",
    education: "B.A., City College of New York (1987); J.D., University of Cincinnati College of Law (1997)",
    bio: "Cincinnati appeals judge since 2016 who previously worked as an IT manager at Procter & Gamble and spent nearly 20 years in private law practice. She has served as a visiting judge on the Ohio Supreme Court and sits on its Ethics, Professionalism and Diversity Committee. She lost a 2022 Supreme Court race to Justice Pat DeWine. State Court Report wrote that her 2026 win made her \"the first Latina elected to the state's supreme court.\"",
    elections: [
      {year:"2026", race:"Ohio Supreme Court", result:"won", detail:"51.0% over Justice Dan Hawkins (49.0%); unofficial count reported Nov 4; results certified Dec 4, 2026", src:"https://www.yahoo.com/news/politics/articles/democratic-candidates-jennifer-brunner-marilyn-222656700.html"},
      {year:"2026", race:"Ohio Supreme Court — Democratic primary", result:"won", detail:"Unopposed; faces Dan Hawkins Nov 3", src:"https://ballotpedia.org/Marilyn_Zayas"},
      {year:"2024", race:"First District Court of Appeals", result:"won", detail:"56.2% over Stacy Lefton", src:"https://ballotpedia.org/Marilyn_Zayas"},
      {year:"2022", race:"Ohio Supreme Court", result:"lost", detail:"43.7% to Pat DeWine (56.3%)", src:"https://ballotpedia.org/Marilyn_Zayas"},
      {year:"2016", race:"First District Court of Appeals", result:"won", detail:"50.6% over incumbent Peter Stautberg", src:"https://ballotpedia.org/Marilyn_Zayas"},
    ],
    record: [
      {name:"Priorities as justice-elect", stance:"action", date:"Dec 4, 2026", detail:"Said she expects cases on data centers, utilities and state constitutional issues such as education, citing the EdChoice voucher case the state has appealed to the Supreme Court: \"To me this is really about accountability\" and \"It's about all seven of us being respectful and inclusive.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-supreme-courts-2-democratic-034101562.html"},
    ], controversies: [],
    career: [
      {year:"2016", event:"First District Court of Appeals", detail:"Re-elected 2018, 2024"},
      {year:"2022", event:"Runs for Ohio Supreme Court", detail:"Lost to Pat DeWine"},
    ],
    money: MONEY_STATE, endorsements: [
      {name:"Judge4Yourself bar ratings", detail:"Cleveland Metropolitan Bar Assn.: Excellent; Cuyahoga Criminal Defense Lawyers Assn.: Excellent; Norman S. Minor Bar Assn.: Good (updated Oct 16, 2026)", src:"https://www.judge4yourself.com/judicial-candidate-ratings/"},
    ],
    links: [
      {label:"First Latina elected to the court (State Court Report, Nov 10, 2026)", url:"https://statecourtreport.org/our-work/analysis-opinion/ballot-box-vote-judicial-diversity"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Marilyn_Zayas"},
      {label:"2022 candidate profile (WCPO)", url:"https://www.wcpo.com/news/government/state-government/ohio-state-government-news/governor-dewines-son-appeals-court-judge-run-for-ohio-supreme-court-talk-about-integrity"},
    ],
    opponents: ["dan hawkins"],
  },
});

/* Head-to-head races on the Nov 3, 2026 ballot. winner = AP calls; Ohio Secretary of State certified the results Dec 4, 2026. */
const RACES_2026 = [
  {race:"U.S. Senate (special)", a:"jon husted", b:"sherrod brown", winner:"sherrod brown"},
  {race:"Governor", a:"vivek ramaswamy", b:"amy acton", winner:"amy acton"},
  {race:"Attorney General", a:"keith faber", b:"john kulewicz", winner:"john kulewicz"},
  {race:"Secretary of State", a:"robert sprague", b:"allison russo", winner:"allison russo"},
  {race:"Auditor of State", a:"frank larose", b:"annette blackwell", winner:"frank larose"},
  {race:"Treasurer", a:"jay edwards", b:"seth walsh", winner:"seth walsh"},
  {race:"Ohio Supreme Court", a:"colleen o'donnell", b:"jennifer brunner", winner:"jennifer brunner"},
  {race:"Ohio Supreme Court", a:"dan hawkins", b:"marilyn zayas", winner:"marilyn zayas"},
];
const OPPONENT_PAIRS = RACES_2026.reduce((m,r)=>{ (m[r.a]=m[r.a]||[]).push(r.b); (m[r.b]=m[r.b]||[]).push(r.a); return m; }, {});
