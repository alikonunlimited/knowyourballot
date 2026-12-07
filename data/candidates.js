/* ============================================================
   KnowYourBallot candidate data — fact-checked October 2026.
   Every item carries `src` (a working news / official / court URL).
   Wikipedia is used ONLY for photos (see WIKI_TITLES), never as a source.
   Severity: high = conviction, liability or indictment;
             mid  = official investigation, lawsuit or settlement;
             low  = public criticism or dispute.
   ============================================================ */
const DATA_AS_OF = "December 2026";
const CANDIDATES = {

  "donald trump": {
    name: "Donald J. Trump", initials: "DT", party: "R", partyLabel: "Republican",
    level: "Federal", state: "National", office: "47th President of the United States",
    since: "Jan 20, 2025",
    status: "Not on the 2026 ballot. Term ends January 20, 2029.",
    born: "1946-06-14", birthplace: "Queens, New York City",
    education: "B.S. Economics, Wharton School, University of Pennsylvania (1968)",
    bio: "Real-estate developer and television personality who won the presidency in 2016, lost re-election in 2020, and won again in 2024 — the second president, after Grover Cleveland, to serve non-consecutive terms. His second term has been defined by sweeping tariffs, cuts to the federal workforce, and the One Big Beautiful Bill Act.",
    elections: [
      {year:"2024", race:"President", result:"won", detail:"312–226 electoral votes; 49.8% of the popular vote to Kamala Harris's 48.3%", src:"https://www.archives.gov/electoral-college/2024"},
      {year:"2020", race:"President", result:"lost", detail:"232–306 electoral votes; 46.8% to Joe Biden's 51.3%", src:"https://www.archives.gov/electoral-college/2020"},
      {year:"2016", race:"President", result:"won", detail:"304–227 electoral votes; lost popular vote 46.1% to Hillary Clinton's 48.2%", src:"https://www.archives.gov/electoral-college/2016"},
    ],
    record: [
      {name:"Bipartisan American Affordability and Jobs Act (permitting overhaul)", stance:"signed", date:"Dec 3, 2026", detail:"Signed the permitting law at the Interior Department after the House passed it earlier that week. It sets a two-year target for major environmental reviews and narrows reviews under the National Environmental Policy Act and the Clean Water Act. He called it \"one of the most monumental acts of economic legislation in American history.\" Rep. Jared Huffman, the top Democrat on the House Natural Resources Committee, called it \"the biggest rollback of environmental protections in modern history.\"", src:"https://www.aljazeera.com/news/2026/12/3/trump-signs-permitting-bill-for-development-despite-environment-concerns"},
      {name:"Executive order on John Wayne names in California", stance:"signed", date:"Dec 4, 2026", detail:"Signed an executive order titled \"Renaming Geographic Features in the State of California to Preserve the Legacy of American Icon John Wayne,\" after the Orange County Board of Supervisors voted 3–2 on Dec 1 to rename John Wayne Airport as Orange County Airport. He had posted that the county \"unfairly decided to strip the name of the Great John Wayne\" and that \"The Federal Government is 100% against this move, and will act accordingly.\"", src:"https://www.whitehouse.gov/presidential-actions/2026/12/renaming-geographic-features-in-the-state-of-california-to-preserve-the-legacy-of-american-icon-john-wayne-5f4c/"},
      {name:"\"Fake\" GDP figures claim (FactCheck.org)", stance:"action", date:"Dec 2, 2026", detail:"FactCheck.org found no evidence for his Nov 26 claims that the Bureau of Economic Analysis's earlier growth estimate was \"FAKE\" and \"a massive, and purposeful, error.\" The Nov 25 release date had been announced on Oct 29, so it was not late. The White House did not respond to a request for evidence. PolitiFact also rated the claim Pants on Fire (Dec 3).", src:"https://www.factcheck.org/2026/12/trump-offers-no-evidence-to-support-his-claims-of-fake-gdp-figures/"},
      {name:"Claim that the UN \"debunked\" climate science (FactCheck.org)", stance:"action", date:"Nov 23, 2026", detail:"Posted on Truth Social: \"Well, their Climate Science has now been debunked, withdrawn, and taken down by the UN IPCC.\" FactCheck.org (Dec 2) found no evidence the IPCC withdrew any climate science; the IPCC had said an April paper on emissions scenarios was \"incorrectly attributed to the IPCC.\"", src:"https://www.factcheck.org/2026/12/trump-incorrectly-claims-extreme-climate-science-was-debunked/"},
      {name:"BBC suit: appeals court denies BBC bid to end case", stance:"action", date:"Dec 1, 2026", detail:"The federal appeals court in Atlanta denied, without a written opinion, the BBC's petition for a writ of mandamus that would have forced dismissal of his defamation suit over the Panorama edit. The case continues before U.S. District Judge Jeffrey Kuntz in Miami.", src:"https://www.claimsjournal.com/news/national/2026/12/02/341623.htm"},
      {name:"Demand for investigation of GDP revision", stance:"action", date:"Nov 26, 2026", detail:"After the Bureau of Economic Analysis revised third-quarter growth from 3.4% to 4.3% on Nov 25, he posted on Thanksgiving that the earlier figure was \"FAKE,\" asked \"Why wasn't the correct number issued before the Election? I am asking for an immediate investigation of this situation,\" and called it \"A RECORD SETTING ERROR.\" On Oct 29 the White House had described the 3.4% figure as \"the strongest pace in a year.\"", src:"https://www.newsweek.com/trump-calls-gdp-fake-his-white-house-called-it-a-surge-in-october-12772108"},
      {name:"Overdose-decline credit claims (FactCheck.org)", stance:"action", date:"Nov 25, 2026", detail:"FactCheck.org found his administration overstated its role in the drop in drug deaths: deaths began falling in 2023, about two-thirds of the decline came under President Biden, and experts found little evidence that border policy or boat strikes were major causes. Trump had said at an Oct 17 Kentucky rally that \"fentanyl overdoses in Kentucky are down almost 80% from the Biden era.\"", src:"https://www.factcheck.org/2026/11/trump-officials-overstate-role-in-drug-death-decline/"},
      {name:"Auto plants and tariffs claims (FactCheck.org)", stance:"action", date:"Nov 24, 2026", detail:"FactCheck.org examined his claims that \"we're building more auto plants than we've ever built before\" because of tariffs and that the U.S. went \"49 years\" without a new plant. It found at least 19 new foreign-automaker plants in the past 44 years; analysts said Toyota, Honda and Audi chose their sites for market reasons, and Honda's planned new Ohio plant is tied to demand for hybrids. FactCheck.org said it \"can't say that Trump's tariffs are the sole or even primary reason\" for the plans.", src:"https://www.factcheck.org/2026/11/factchecking-trumps-auto-plants-claims/"},
      {name:"Memorandum on federal death sentences", stance:"signed", date:"Nov 23, 2026", detail:"Signed a presidential memorandum, \"Expeditious Enforcement of Capital Sentences and the Pursuit of Justice for Victims of Heinous Crimes,\" directing the Attorney General to seek the death penalty in federal cases involving first-degree murder of a minor and murders committed during rape, sexual abuse, child sexual exploitation, sex trafficking, kidnapping or human trafficking, and to carry out federal death sentences \"as expeditiously as possible.\"", src:"https://www.whitehouse.gov/fact-sheets/2026/11/fact-sheet-president-donald-j-trump-ensures-expeditious-enforcements-of-capital-sentences-and-the-pursuit-of-justice-for-victims-of-heinous-crimes/"},
      {name:"Backed return of Nvidia CEO Jensen Huang", stance:"action", date:"Nov 22–23, 2026", detail:"Posted \"I hope the Board of Nvidia rehires Jensen Huang\"; after the board reinstated Huang on Nov 23, wrote that it \"made the correct and proper decision\" and that the government \"has no reason to believe that Jensen's return to NVIDIA poses any risk to National Security,\" calling him \"a Great Patriot and National Treasure.\"", src:"https://time.com/article/2026/11/23/trump-nvidia-jensen-huang-reinstated/"},
      {name:"Claim that \"they\" waited until after the election to lower gas prices (FactCheck.org)", stance:"action", date:"Nov 17–20, 2026", detail:"Posted Nov 17: \"Biggest drop in gasoline in 18 years\" and \"Notice that they waited until after the 'Election?'\" Said Nov 20: \"Crude oil prices have plummeted right since the end of the election. I wonder how that happened.\" FactCheck.org found retail gas prices had been falling for more than a month before Nov 3, that crude fell from $110 a barrel on Oct 19 to $100 the day before the election (EIA), and that the \"18 years\" claim was inaccurate.", src:"https://www.factcheck.org/2026/11/trumps-misguided-claim-that-they-waited-to-lower-gas-prices-until-after-the-midterms/"},
      {name:"Threatened tax on overseas data centers", stance:"action", date:"Nov 20, 2026", detail:"At a White House news conference said, \"We're not allowing data centers to go into other countries,\" and that American companies building them abroad would face \"a tremendous tax.\" He gave no details.", src:"https://www.scrippsnews.com/politics/the-president/trump-to-hold-white-house-press-conference-following-meeting-with-putin-xi"},
      {name:"BBC suit: deposition deadline extended", stance:"action", date:"Nov 17, 2026", detail:"Judge Jeffrey T. Kuntz extended the deadline for his sworn deposition in the BBC Panorama defamation suit from Dec 11 to Jan 22, 2027, and ordered both sides to be ready for trial by May 3, 2027. Trump seeks at least $5 billion on each of two claims; the BBC has apologized for the edit and denies he suffered real harm.", src:"https://www.euronews.com/2026/11/18/trump-ordered-to-give-sworn-testimony-in-bbc-defamation-case-by-january"},
      {name:"Executive order on contractors and congressional requests", stance:"signed", date:"Nov 20, 2026", detail:"Signed Executive Order 14438, \"Protecting the Executive's Privileges and Enhancing Efficiencies in Federal Contracting.\" It requires federal contractors and subcontractors to \"notify the White House and the contracting agencies of any pending or future congressional request\" about their work with the executive branch and to \"abide by any instructions\" to withhold communications deemed privileged; agencies must consider \"the potential termination or cancellation of contracts\" for noncompliance. Rep. Robert Garcia, the top Democrat on House Oversight, called it a \"blatant attack on Congress' constitutional right to conduct oversight.\"", src:"https://www.whitehouse.gov/presidential-actions/2026/11/protecting-the-executives-privileges-and-enhancing-efficiencies-in-federal-contracting/"},
      {name:"Wildfire-suppression water-rule exemption", stance:"signed", date:"Nov 10, 2026", detail:"Signed a presidential determination exempting federal wildfire-suppression work, including aerial fire-retardant drops by the Forest Service, Interior Department and contractors, from federal, state and local water-pollution requirements for one year, finding it \"in the paramount interest of the United States.\"", src:"https://www.whitehouse.gov/presidential-actions/2026/11/presidential-determination-concerning-wildfire-suppression-activities-in-the-united-states/"},
      {name:"60 Minutes interview on midterm losses", stance:"action", date:"Nov 8, 2026", detail:"Asked about Republican midterm losses: \"They didn't like the war. They didn't like the fact that gasoline went up.\"", src:"https://www.whitehouse.gov/releases/2026/11/icymi-president-trump-on-60-minutes-we-have-historically-good-numbers/"},
      {name:"Claim about the Ohio Senate result", stance:"action", date:"Nov 8, 2026", detail:"On 60 Minutes said Jon Husted \"was 15 down\" and lost \"by a point, maybe less than a point.\" FactCheck.org found polls never showed a 15-point gap and that, with 98% counted, AP had Brown ahead by 4.8 points.", src:"https://www.factcheck.org/2026/11/factchecking-trumps-post-election-60-minutes-interview/"},
      {name:"Defamation suit against the BBC", stance:"action", date:"Nov 10, 2026", detail:"U.S. District Judge Jeffrey T. Kuntz (S.D. Fla.) let his defamation claim over a Panorama edit of his Jan. 6, 2021 speech proceed and dismissed his Florida Deceptive and Unfair Trade Practices Act claim. He called it a \"huge victory against Fake News BBC\"; the BBC said, \"We are surprised by this decision but respect the Court's authority.\"", src:"https://www.aljazeera.com/news/2026/11/11/judge-rules-trumps-10bn-bbc-defamation-suit-can-proceed"},
      {name:"Response to 2026 midterm results", stance:"action", date:"Nov 3–8, 2026", detail:"On election night he told the New York Times, \"I am absolutely willing to accept those results,\" and wrote on Truth Social that he \"wasn't on the Ballot.\" On Nov 8 he posted that \"America took a giant step back in History with the results of the last Election\" and \"we will be back, BIGGER AND STRONGER THAN EVER BEFORE!\"", src:"https://www.newsweek.com/donald-trump-midterm-election-results-truth-social-12681983"},
      {name:"Veto warning to incoming Democratic Congress", stance:"action", date:"Nov 4, 2026", detail:"Told CBS News, \"congratulations to the Democrats, and I look forward to working with you for the good of our country,\" adding, \"I have total veto power, and I'm sure we'll be able to work things out\"; otherwise \"I'd just veto everything.\"", src:"https://thegrio.com/2026/11/04/trump-threatens-veto-black-voters-deliver-major-losses-to-republicans/"},
      {name:"Oval Office National Monument proclamation", stance:"signed", date:"Nov 5, 2026", detail:"Signed a proclamation designating the Oval Office and Cabinet Room a national monument, which he said would prevent future changes to the rooms; he said it would go to Congress for ratification.", src:"https://rollcall.com/factbase/trump/transcript/donald-trump-remarks-executive-order-oval-office-november-5-2026/"},
      {name:"One Big Beautiful Bill Act", stance:"signed", date:"Jul 4, 2025", detail:"Signed the GOP's signature tax-and-spending law at a July 4 White House ceremony.", src:"https://www.axios.com/2025/07/04/trump-signs-big-beautiful-bill-tax-spending-budget"},
      {name:"Broad import tariffs", stance:"action", date:"2025", detail:"Imposed tariffs on imports from nearly every trading partner, pushing U.S. tariff levels to their highest since the Great Depression.", src:"https://www.thefiscaltimes.com/2025/08/07/Trump-Pushes-Tariffs-Highest-Level-Great-Depression"},
    ],
    controversies: [
      {title:"Felony conviction — NY hush-money case", date:"2024–2025", sev:"high", body:"A Manhattan jury convicted him in May 2024 on 34 felony counts of falsifying business records.", outcome:"Sentenced Jan 10, 2025 to an unconditional discharge (no jail, fine or probation); conviction stands. His state appeal was argued in the Appellate Division on Nov 5, 2026. On Nov 23, 2026 a 2nd U.S. Circuit panel (Judges Raymond Lohier Jr., John Walker Jr. and José Cabranes) ruled that the late Judge Alvin Hellerstein \"erred in holding that removal is categorically unavailable in a state criminal case,\" sent the case back to a federal judge to decide whether it can be moved to federal court, and asked that \"no further proceedings occur in the state courts\" in the meantime, pausing the state appeal. The guilty verdict remains in place.", src:"https://www.wfsb.com/2026/11/24/federal-appeals-court-gives-president-donald-trump-path-erasing-hush-money-conviction/"},
      {title:"Civil fraud case — Trump Organization", date:"2024–2025", sev:"high", body:"A New York judge found him liable for inflating his net worth and ordered a penalty of roughly $355 million plus interest.", outcome:"Aug 21, 2025: appeals court upheld the fraud liability but threw out the monetary penalty as excessive.", src:"https://www.pbs.org/newshour/politics/trumps-massive-civil-fraud-penalty-for-exaggerating-financial-statements-is-thrown-out-by-appeals-court"},
      {title:"E. Jean Carroll verdicts", date:"2023–2025", sev:"high", body:"Juries found him liable for sexual abuse and defamation, awarding $5 million and $83.3 million.", outcome:"Both verdicts upheld on appeal. The Supreme Court declined to hear his appeal of the $5 million verdict (Jun 29, 2026) and denied rehearing (Aug 17, 2026); on his petition over the $83.3 million award, the Justice Department urged the Court to take the case and Carroll filed her opposition Oct 30, 2026, saying there is no need \"to bail out this President from the consequences of his repeated litigation choices\"; Trump filed his reply Nov 16, 2026, and the petition (No. 26-141) was distributed for the justices' Dec 4, 2026 conference.", src:"https://www.supremecourt.gov/docket/docketfiles/html/public/26-141.html"},
      {title:"Two impeachments", date:"2019–2021", sev:"mid", body:"Impeached by the House in Dec 2019 (abuse of power, obstruction of Congress) and Jan 2021 (incitement of insurrection).", outcome:"Acquitted by the Senate both times; in 2021, 57 senators (including 7 Republicans) voted to convict, short of the 67 needed.", src:"https://www.senate.gov/about/powers-procedures/impeachment/impeachment-list.htm"},
      {title:"Federal 2020-election case dismissed", date:"2023–2024", sev:"mid", body:"Indicted by Special Counsel Jack Smith over efforts to overturn the 2020 election.", outcome:"Dismissed Nov 25, 2024 at Smith's request after Trump won the election, citing DOJ policy against prosecuting a sitting president.", src:"https://www.axios.com/2024/11/25/jack-smith-trump-dc-case-dismissed"},
      {title:"Georgia election case dropped", date:"2023–2025", sev:"mid", body:"Indicted in Fulton County in Aug 2023 on racketeering and related charges.", outcome:"Dropped Nov 26, 2025 by the replacement prosecutor.", src:"https://www.knkx.org/2025-11-26/the-georgia-election-interference-case-against-trump-and-others-has-been-dropped"},
      {title:"Trump Foundation misuse", date:"2019", sev:"mid", body:"New York's attorney general sued over misuse of the charity's funds; the foundation dissolved in 2018.", outcome:"Nov 2019: judge ordered Trump to pay $2 million to charities.", src:"https://www.boston.com/news/politics/2019/11/07/judge-orders-trump-to-pay-2-million-for-charity-foundation-misuse/"},
      {title:"Trump University fraud suits", date:"2016", sev:"mid", body:"Former students and New York's attorney general sued alleging fraud.", outcome:"Settled for $25 million in November 2016.", src:"https://www.fox9.com/news/trump-university-lawsuits-settled-for-25-million"},
    ],
    career: [
      {year:"1971", event:"Takes over family real-estate business", detail:"Renamed The Trump Organization"},
      {year:"2004", event:"Hosts NBC's The Apprentice", detail:"Through 2015"},
      {year:"2017", event:"Inaugurated 45th President", detail:"Served 2017–2021"},
      {year:"2021", event:"Leaves office after losing 2020 election", detail:""},
      {year:"2025", event:"Inaugurated 47th President", detail:"Jan 20, 2025"},
    ],
    money: {
      note: "Presidential campaign filings are public at the FEC.",
      figures: [],
      filings: [{label:"FEC candidate filings", url:"https://www.fec.gov/data/candidate/P80001571/"}]
    },
    endorsements: [],
    links: [
      {label:"White House", url:"https://www.whitehouse.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Donald_Trump"},
      {label:"FEC filings", url:"https://www.fec.gov/data/candidate/P80001571/"},
    ]
  },

  "kamala harris": {
    name: "Kamala D. Harris", initials: "KH", party: "D", partyLabel: "Democrat",
    level: "Federal", state: "California", office: "Former Vice President of the United States (2021–2025)",
    since: "Left office Jan 20, 2025",
    status: "Not on the 2026 ballot. Declined to run for California governor in 2026. Campaigned for Democrats in Georgia, Mississippi, Nevada, New Hampshire and Wisconsin before the midterms. After Democrats won the House and Senate on Nov 3, 2026, she urged elected Democrats to \"hold this administration accountable\" (theGrio). In October she said of a 2028 presidential run, \"I haven't decided yet\" (Reuters); in November she told Switzerland's Tages-Anzeiger, \"I won't set a timeline for this, but my decision will largely depend on my family\" (Washington Sun, Nov 10).",
    born: "1964-10-20", birthplace: "Oakland, California",
    education: "B.A., Howard University (1986); J.D., UC Hastings College of the Law (1989)",
    bio: "Former San Francisco district attorney, California attorney general and U.S. senator who served as the 49th vice president under Joe Biden. She became the Democratic presidential nominee in July 2024 after Biden withdrew and lost to Donald Trump. Since leaving office she published the campaign memoir 107 Days.",
    elections: [
      {year:"2024", race:"President", result:"lost", detail:"226–312 electoral votes; 48.3% of the popular vote to Trump's 49.8%", src:"https://www.archives.gov/electoral-college/2024"},
      {year:"2020", race:"Vice President (with Biden)", result:"won", detail:"306–232 electoral votes", src:"https://www.archives.gov/electoral-college/2020"},
      {year:"2016", race:"U.S. Senate, California", result:"won", detail:"62% over fellow Democrat Loretta Sanchez", src:"https://ballotpedia.org/Kamala_Harris"},
      {year:"2014", race:"California Attorney General", result:"won", detail:"Re-elected over Republican Ronald Gold", src:"https://ballotpedia.org/Kamala_Harris"},
      {year:"2010", race:"California Attorney General", result:"won", detail:"46.0% to Republican Steve Cooley's 45.5%", src:"https://ballotpedia.org/Kamala_Harris"},
    ],
    record: [
      {name:"Statement on Chuck Schumer's retirement", stance:"action", date:"Dec 6, 2026", detail:"After Senate Democratic leader Chuck Schumer announced he will not seek reelection in 2028, she praised him on X: \"As a United States Senator and Vice President, I witnessed his leadership firsthand.\"", src:"https://www.foxnews.com/politics/obama-ocasio-cortez-lead-democratic-praise-chuck-schumer-announces-2028-retirement"},
      {name:"Meeting with French President Macron", stance:"action", date:"Nov 20, 2026", detail:"Met President Emmanuel Macron at the Élysée Palace; his office described it as a short \"courtesy meeting.\"", src:"https://www.nampa.org/text/23070840"},
      {name:"Statement on midterm results", stance:"action", date:"Nov 4, 2026", detail:"Said on social media that \"On Election Day, the American people spoke loud and clear\" and \"Now, the work begins to actually deliver results,\" urging elected Democrats to \"hold this administration accountable for its deep-seated corruption.\"", src:"https://thegrio.com/2026/11/04/kamala-harris-2026-midterms/"},
      {name:"Tie-breaking votes as Vice President", stance:"action", date:"2021–2025", detail:"Cast 33 tie-breaking votes — more than any vice president in history.", src:"https://www.senate.gov/legislative/TieVotes.htm"},
      {name:"American Rescue Plan Act (2021)", stance:"for", date:"2021", detail:"Her tie-breaking votes advanced the $1.9 trillion COVID relief law, which no Senate Republican supported.", src:"https://www.senate.gov/legislative/TieVotes.htm"},
      {name:"Inflation Reduction Act (2022)", stance:"for", date:"Aug 2022", detail:"Broke a 50–50 tie to pass the climate, health-care and tax law.", src:"https://www.senate.gov/legislative/TieVotes.htm"},
    ],
    controversies: [
      {title:"Prosecutorial record", date:"2004–2016", sev:"low", body:"Critics on the left said her record as DA and attorney general was harsher than her 'progressive prosecutor' label, including defending convictions in contested cases.", outcome:"A recurring issue in her 2019 and 2024 campaigns; no legal findings.", src:"https://www.axios.com/2024/08/03/kamala-harris-prosecutor-district-attorney-record"},
    ],
    career: [
      {year:"1990", event:"Deputy District Attorney, Alameda County", detail:""},
      {year:"2004", event:"San Francisco District Attorney", detail:"Elected 2003 with 56%"},
      {year:"2011", event:"California Attorney General", detail:"2011–2017"},
      {year:"2017", event:"U.S. Senator, California", detail:"2017–2021"},
      {year:"2021", event:"49th Vice President", detail:"2021–2025"},
      {year:"2024", event:"Democratic presidential nominee", detail:"Lost to Donald Trump"},
      {year:"2025", event:"Publishes 107 Days; rules out 2026 governor run", detail:"", },
    ],
    money: {
      note: "Campaign filings are public at the FEC.",
      figures: [],
      filings: [{label:"FEC candidate filings", url:"https://www.fec.gov/data/candidate/P00009423/"}]
    },
    endorsements: [],
    links: [
      {label:"2028 decision timeline (Washington Sun, Nov 10, 2026)", url:"https://www.washingtonsun.com/campaigns/the-clock-is-ticking-for-kamala-harris"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Kamala_Harris"},
      {label:"Won't run for governor (PBS)", url:"https://www.pbs.org/newshour/politics/former-vice-president-harris-will-not-run-for-california-governor-in-2026"},
      {label:"FEC filings", url:"https://www.fec.gov/data/candidate/P00009423/"},
    ]
  },

  "bernie sanders": {
    name: "Bernie Sanders", initials: "BS", party: "I", partyLabel: "Independent (caucuses with Democrats)",
    level: "Federal", state: "Vermont", office: "U.S. Senator, Vermont",
    since: "Jan 3, 2007",
    status: "Not on the 2026 ballot. Re-elected in 2024; term ends January 2031. Plans to reclaim the chairmanship of the Senate HELP Committee when Democrats take the Senate majority in January 2027, and said the committee would be \"very aggressive about moving toward 'Medicare for All'\" (VTDigger).",
    born: "1941-09-08", birthplace: "Brooklyn, New York City",
    education: "B.A. Political Science, University of Chicago (1964)",
    bio: "The longest-serving independent in congressional history. Mayor of Burlington in the 1980s, Vermont's lone House member for 16 years, and a senator since 2007. Finished second in the 2016 and 2020 Democratic presidential primaries. Since 2025 he has led the \"Fighting Oligarchy\" rallies against the Trump administration and is ranking member of the Senate HELP Committee.",
    elections: [
      {year:"2024", race:"U.S. Senate, Vermont", result:"won", detail:"Re-elected to a fourth term", src:"https://ballotpedia.org/Bernie_Sanders"},
      {year:"2018", race:"U.S. Senate, Vermont", result:"won", detail:"67% over Lawrence Zupan", src:"https://ballotpedia.org/Bernie_Sanders"},
      {year:"2012", race:"U.S. Senate, Vermont", result:"won", detail:"71% over John MacGovern", src:"https://ballotpedia.org/Bernie_Sanders"},
      {year:"2020", race:"Democratic presidential primary", result:"lost", detail:"Finished second to Joe Biden", src:"https://ballotpedia.org/Bernie_Sanders"},
      {year:"2016", race:"Democratic presidential primary", result:"lost", detail:"Won 23 contests and about 46% of pledged delegates; finished second to Hillary Clinton", src:"https://ballotpedia.org/Bernie_Sanders"},
      {year:"1981", race:"Mayor of Burlington", result:"won", detail:"Won by 10 votes after a recount", src:"https://ballotpedia.org/Bernie_Sanders"},
    ],
    record: [
      {name:"California vessel-emissions disapproval resolutions (H.J.Res. 210, H.J.Res. 213)", stance:"against", date:"Dec 3, 2026", detail:"Voted no as the Senate passed Congressional Review Act resolutions overturning EPA approvals of California's ocean-going vessel at-berth rule (51–46, roll call 288) and commercial harbor craft rule (50–39, roll call 291).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00291.htm"},
      {name:"Keeps Democratic outreach chair post", stance:"action", date:"Dec 3, 2026", detail:"Named chair of outreach on Leader Schumer's Senate Democratic leadership team for the 120th Congress, a post he has held since 2017.", src:"https://www.yahoo.com/news/politics/articles/chuck-schumer-reveals-senate-democratic-230345128.html"},
      {name:"Declares AI a \"national emergency\" in floor speech", stance:"action", date:"Dec 2, 2026", detail:"In a Senate floor speech: \"Yes, in my view AI is a national emergency and demands immediate and bold action from Congress\" and \"we should act NOW to prevent a catastrophe for humanity.\" Called for legislation that \"pauses advanced AI and bans superintelligence.\"", src:"https://www.sanders.senate.gov/press-releases/prepared-remarks-sanders-declares-a-national-emergency-on-ai/"},
      {name:"ICE student-visa rule and ESA \"harm\" rule disapproval motions", stance:"for", date:"Dec 2–3, 2026", detail:"Voted yes on motions to take up S.J.Res. 213, disapproving an ICE rule setting fixed admission periods for foreign students and exchange visitors (rejected 46–52, roll call 285), and S.J.Res. 204, disapproving the rescission of the Endangered Species Act definition of \"harm\" (rejected 36–51, roll call 292).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00285.htm"},
      {name:"Lame-duck district judge confirmations", stance:"against", date:"Nov 30–Dec 2, 2026", detail:"Voted against confirming Kyle Reardon (D. Alaska, 59–36, roll call 280), Daniel Ballou (E.D. Ky., 53–46, roll call 281), Robert Long Jr. (M.D. Fla., 52–46, roll call 282), Peter Mansfield (E.D. La., 56–43, roll call 283) and Jesus Osete (W.D. Mo., 52–45, roll call 284).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00284.htm"},
      {name:"Statement after Schumer re-elected Democratic leader", stance:"action", date:"Dec 1, 2026", detail:"\"Needless to say, I am disappointed with the results of today's election for Senate Majority Leader. I strongly supported Sen. Chris Van Hollen.\" Added that he is \"pleased that Leader Schumer has made clear that he wants to move the party forward under the banner of economic populism.\"", src:"https://www.sanders.senate.gov/press-releases/sanders-statement-on-the-senate-majority-leader-election/"},
      {name:"GAO report on pension decline", stance:"action", date:"Nov 23, 2026", detail:"Released a GAO report he requested finding the share of private-sector workers with a single-employer defined-benefit pension fell from 27% in 1975 to 5% in 2023: \"This report confirms what we already know: We have a retirement crisis in America that is getting worse every day.\" Pointed to his Pensions for All Act.", src:"https://www.sanders.senate.gov/press-releases/news-new-gao-report-finds-defined-benefit-plans-have-dramatically-declined-and-bold-action-is-needed/"},
      {name:"Backs Van Hollen for Democratic leader", stance:"action", date:"Nov 12–13, 2026", detail:"Endorsed Sen. Chris Van Hollen's challenge to Chuck Schumer for Senate Democratic leader. The caucus vote is set for Dec. 1.", src:"https://www.pbs.org/newshour/politics/van-hollens-bid-to-replace-schumer-puts-pressure-on-democrats-to-take-sides"},
      {name:"Iran war powers resolution (H.Con.Res. 93)", stance:"for", date:"Nov 19, 2026", detail:"Voted yes on the House-passed resolution directing the removal of U.S. forces from hostilities with Iran; it failed 48–51 (roll call 269). Republicans Collins, Murkowski and Paul voted yes; Democrat Fetterman voted no.", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00269.htm"},
      {name:"Permitting overhaul final passage (H.R. 2347)", stance:"against", date:"Nov 19, 2026", detail:"Voted no as the Senate passed the Capito–Heinrich permitting bill 62–33 (roll call 270). He also voted no on the substitute amendment (69–27) and cloture (65–31) on Nov 18 (roll calls 267, 268).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00270.htm"},
      {name:"Lame-duck judicial confirmations", stance:"against", date:"Nov 16–20, 2026", detail:"Voted against confirming Daniel Domenico to the 10th Circuit (51–46, roll call 263), Anna St. John to the 5th Circuit (52–46, roll call 265) and Richard Bennett as a Texas district judge (49–43, roll call 272).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00265.htm"},
      {name:"Medicare for All phase-in plan", stance:"action", date:"Nov 18–19, 2026", detail:"Laid out a four-year plan to pursue as expected HELP Committee chair: lower Medicare eligibility to 55 in year one, adding dental, vision and hearing coverage and covering children through 18, then to 45, then 35, then everyone. \"This is where the American people are\" and \"This is no longer a utopian vision.\" Also backs a $20 minimum wage, the PRO Act and a moratorium on new AI data centers.", src:"https://www.sanders.senate.gov/in-the-news/ap-exclusive-sen-bernie-sanders-unveils-how-hell-push-for-medicare-for-all-when-democrats-take-power/"},
      {name:"Rules out 2028 presidential run", stance:"action", date:"Nov 19, 2026", detail:"\"No, I'm not running for president.\"", src:"https://thehill.com/homenews/campaign/6231265-sanders-rules-out-presidential-run/amp/"},
      {name:"Op-ed: \"No more excuses; Democrats must deliver\"", stance:"action", date:"Nov 14, 2026", detail:"Wrote: \"There can be no more excuses. The new Democratic majority must now deliver for a long-neglected working class.\" Called for a 5% wealth tax on billionaires and a minimum wage of \"at least $20 an hour\": \"Election Day gave Democrats an extraordinary opportunity. Let's not blow it.\"", src:"https://www.sanders.senate.gov/op-eds/no-more-excuses-democrats-must-deliver/"},
      {name:"Opposes Schumer as Democratic leader", stance:"action", date:"Nov 10, 2026", detail:"At a Capitol news conference with Sen. Elissa Slotkin: \"The time is now for change\" and \"I will not be supporting Chuck to be reelected as the Democratic leader.\"", src:"https://www.wcax.com/2026/11/11/bernie-sanders-wont-support-schumer-senate-democratic-leader-saying-its-time-change/"},
      {name:"Response to 2026 midterm results", stance:"action", date:"Nov 3–8, 2026", detail:"After voting in Burlington he said, \"I am convinced you have a president that is an authoritarian and doesn't believe in the rule of law.\" After Democrats won both chambers he said, \"Trump's illegal and unconstitutional actions cannot be ignored. He has got to be held accountable. Period.\"", src:"https://vtdigger.org/2026/11/08/vermonts-sen-bernie-sanders-poised-to-get-back-powerful-committee-chair-in-new-congress/"},
      {name:"2026 midterm campaign tour", stance:"action", date:"Oct 2026", detail:"Held 20 major events in seven states in October for Democratic candidates and sent money to others, including Sherrod Brown; called it \"the most important midterm election in the modern history of our country.\"", src:"https://www.thenation.com/article/politics/bernie-sanders-midterms-campaign/"},
      {name:"Solar for All funding letter", stance:"action", date:"Oct 26, 2026", detail:"With Reps. Emanuel Cleaver and Lizzie Fletcher, led a letter signed by 111 colleagues demanding the Trump administration restore the Solar for All program, saying \"nearly $7 billion\" is \"sitting idle in the EPA's bank account.\"", src:"https://www.sanders.senate.gov/press-releases/sanders-cleaver-fletcher-111-colleagues-demand-trump-stop-illegally-blocking-solar-for-all/"},
      {name:"Bill to ban artificial superintelligence", stance:"for", date:"Oct 2026", detail:"Introduced legislation with Rep. Greg Casar to create a federal body overseeing advanced AI, pause advanced AI development until it can ensure the technology is safe, and ban artificial superintelligence.", src:"https://www.sanders.senate.gov/op-eds/dont-let-big-tech-dictate-humanitys-future/"},
      {name:"Iraq War authorization (2002)", stance:"against", date:"Oct 2002", detail:"Voted no in the House.", src:"https://clerk.house.gov/evs/2002/roll455.xml"},
      {name:"USA PATRIOT Act (2001)", stance:"against", date:"Oct 2001", detail:"Voted no; the bill passed the House 357–66.", src:"https://clerk.house.gov/evs/2001/roll398.xml"},
      {name:"Gun-maker liability shield — PLCAA (2005)", stance:"for", date:"Oct 2005", detail:"Voted yes; he later said he would vote to repeal it.", src:"https://clerk.house.gov/evs/2005/roll534.xml"},
      {name:"Inflation Reduction Act (2022)", stance:"for", date:"Aug 2022", detail:"Voted yes while calling it a modest first step.", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1172/vote_117_2_00325.htm"},
      {name:"Resolutions to block arms sales to Israel", stance:"for", date:"Jul 2025", detail:"Sponsored the resolutions; they failed, but drew support from 27 senators, a majority of the Democratic caucus.", src:"https://www.duckworth.senate.gov/news/in-the-news/senate-votes-down-israel-arms-sales-ban-despite-growing-democrat-support"},
      {name:"\"Fighting Oligarchy\" rallies", stance:"action", date:"2025", detail:"Drew record crowds on a national tour opposing the Trump administration and Elon Musk.", src:"https://www.wfae.org/politics/2025-03-22/bernie-sanders-is-drawing-record-crowds-as-he-pushes-democrats-to-fight-oligarchy"},
    ],
    controversies: [],
    career: [
      {year:"1981", event:"Mayor of Burlington, Vermont", detail:"1981–1989"},
      {year:"1991", event:"U.S. House, Vermont at-large", detail:"1991–2007"},
      {year:"2007", event:"U.S. Senator", detail:"Re-elected 2012, 2018, 2024"},
      {year:"2013", event:"Chair, Veterans' Affairs Committee", detail:"2013–2015"},
      {year:"2021", event:"Chair, Budget Committee", detail:"2021–2023"},
      {year:"2023", event:"Chair, HELP Committee", detail:"2023–2025; ranking member since 2025"},
    ],
    money: {
      note: "Senate campaign filings are public at the FEC.",
      figures: [],
      filings: [{label:"FEC candidate search", url:"https://www.fec.gov/data/candidates/?q=Bernie%20Sanders"}]
    },
    endorsements: [],
    links: [
      {label:"Senate office", url:"https://www.sanders.senate.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Bernie_Sanders"},
      {label:"FEC filings", url:"https://www.fec.gov/data/candidates/?q=Bernie%20Sanders"},
    ]
  },

  "mike dewine": {
    name: "Mike DeWine", initials: "MD", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "70th Governor of Ohio",
    since: "Jan 14, 2019",
    status: "Term-limited; leaves office January 2027. Democrat Amy Acton, his former health director, won the Nov 3, 2026 election to succeed him (AP call; results certified by Secretary of State Frank LaRose Dec 4, 2026); public inauguration Jan 11, 2027.",
    born: "1947-01-05", birthplace: "Springfield, Ohio",
    education: "B.S. Education, Miami University (1969); J.D., Ohio Northern University (1972)",
    bio: "A fixture of Ohio politics for five decades: Greene County prosecutor, state senator, congressman, lieutenant governor, two-term U.S. senator and attorney general before becoming governor. He drew national attention for early COVID-19 restrictions, signed Ohio's 2019 six-week abortion ban, vetoed a 2023 ban on gender-affirming care for minors (overridden), and in June 2026 called for abolishing the death penalty.",
    elections: [
      {year:"2022", race:"Governor", result:"won", detail:"62.4% over Nan Whaley (37.4%); won primary with 48.1%", src:"https://www.ohiosos.gov/elections/election-results-and-data/2022-official-election-results/"},
      {year:"2018", race:"Governor", result:"won", detail:"50.4% over Richard Cordray (46.7%)", src:"https://www.ohiosos.gov/elections/election-results-and-data/2018-official-elections-results/"},
      {year:"2006", race:"U.S. Senate", result:"lost", detail:"Lost re-election to Sherrod Brown, 43.8% to 56.2%", src:"https://ballotpedia.org/Mike_DeWine"},
    ],
    record: [
      {name:"Reviewing lame-duck bills (HB 249, SB 278 and others)", stance:"action", date:"Dec 3, 2026", detail:"Gave no indication whether he will sign or veto bills passed in the lame-duck session, including House Bill 249 (which would bar adult-cabaret performances, a category that would include drag, outside adult cabarets where children could be present) and Senate Bill 278 (concealed carry at 18): \"We've got to look at the language.\" He called it \"kind of a typical lame duck session.\"", src:"https://www.statenews.org/government-politics/2026-12-03/ohios-governor-giving-no-hints-about-whether-hell-sign-some-controversial-bills"},
      {name:"Senate Bill 61 sent to him (attorney general role; limits on court orders blocking state laws)", stance:"action", date:"Dec 3, 2026", detail:"The legislature sent him SB 61, which would make state lawmakers a client of the attorney general when a state law is challenged and would let only the Ohio Supreme Court block a state law statewide. It passed weeks before Democrat John Kulewicz takes office as attorney general. DeWine had not said whether he will sign it.", src:"https://www.statenews.org/government-politics/2026-12-03/republicans-pass-bill-on-authority-of-ohio-attorney-general-before-democrat-takes-that-office"},
      {name:"Senate Bill 214 (short-barreled rifles, shotguns and suppressors)", stance:"signed", date:"Nov 24, 2026", detail:"Signed without comment a bill that removes most state restrictions on short-barreled rifles and shotguns and removes suppressors from Ohio's list of \"dangerous ordnance.\" It takes effect in 90 days.", src:"https://www.statenews.org/government-politics/2026-11-24/dewine-oks-bill-deregulating-short-barreled-rifles-shotguns-in-ohio"},
      {name:"SB 278: officer safety \"a prime consideration\"", stance:"action", date:"Nov 20, 2026", detail:"Asked about SB 278 at a Highway Patrol graduation: \"I'm going to look at this from the point of view of the law enforcement officer, and his or her safety. That will be a prime consideration.\" No decision had been announced as of Nov 30.", src:"https://www.wosu.org/2026-11-20/gov-dewine-says-he-will-consider-law-enforcement-angle-of-gun-bills"},
      {name:"House Bills 347 and 324 (abortion waiting period; in-person exam for high-risk drugs)", stance:"action", date:"Nov 18, 2026", detail:"The legislature sent him HB 347, which requires a 24-hour waiting period before an abortion, and HB 324, which requires an in-person exam before prescribing drugs on the federal high-risk (REMS) list, including the abortion pill mifepristone. Senate Democrats urged vetoes. He had not announced a decision as of Nov 24.", src:"https://www.wosu.org/2026-11-18/republicans-in-ohio-senate-send-controversial-abortion-related-bills-to-dewine"},
      {name:"Weighing Senate Bill 278 (concealed carry at 18)", stance:"action", date:"Nov 20, 2026", detail:"Had not said whether he will sign or veto SB 278, passed Nov 18, which would lower the concealed-carry age from 21 to 18 and allow a loaded gun within reach in a vehicle: \"I'm going to be thinking about what it would be like to be a trooper or a sheriff's deputy\" and \"We have to do everything we can to protect the men and women who keep us safe every single day.\" House Democrats sent him a letter Nov 18 urging a veto.", src:"https://www.yahoo.com/news/politics/articles/gov-mike-dewine-noncommittal-ohio-224518537.html"},
      {name:"Honorary co-chair of Acton's inaugural committee", stance:"action", date:"Nov 19, 2026", detail:"Named, with all five living former Ohio governors, an honorary co-chair of Gov.-elect Amy Acton's inaugural committee for the Jan 11, 2027 inauguration.", src:"https://www.yahoo.com/news/politics/articles/living-ohio-governors-join-amy-230000977.html"},
      {name:"Explains death-sentence commutation review", stance:"action", date:"Nov 16, 2026", detail:"Said he may act where condemned people were blocked from relief in the courts: \"The governor has additional authority to look at that and maybe see something else that is in there\" — \"that maybe the jury legally couldn't have looked at or the judge legally couldn't have looked at.\"", src:"https://theintercept.com/2026/11/19/death-penalty-commutations-execution-newsom-dewine/"},
      {name:"End-of-term clemency review", stance:"action", date:"Nov 10, 2026", detail:"Said he is reviewing death-penalty and other cases for possible clemency: \"It's nothing unusual what normally happens at the end of a governor's term.\" Lou Tobin of the Ohio Prosecuting Attorneys Association called the process \"extremely troubling.\"", src:"https://www.statenews.org/government-politics/2026-11-10/dewines-possible-death-penalty-commutations-have-prosecutors-concerned"},
      {name:"New Honda auto plant", stance:"action", date:"Nov 9, 2026", detail:"Announced with Honda a new plant in Marysville between its Marysville and East Liberty plants: about $3 billion for the plant and $3.38 billion in all, with 2,390 new jobs; production is expected to begin in 2029. The Ohio Tax Credit Authority approved a tax credit that morning.", src:"https://content.govdelivery.com/accounts/OHIOGOVERNOR/bulletins/432141f"},
      {name:"Opposes curbing the next governor's powers", stance:"action", date:"Nov 5, 2026", detail:"Asked whether he would veto lame-duck bills reducing Gov.-elect Amy Acton's powers: \"No governor is going to sign a bill that dramatically took away powers of the governor,\" adding, \"I just don't think that's appropriate.\"", src:"https://www.news5cleveland.com/news/politics/ohio-politics/ohio-gov-mike-dewine-reject-ideas-of-limiting-dr-amy-actons-powers"},
      {name:"Ohio Tax Credit Authority projects", stance:"action", date:"Oct 26, 2026", detail:"Announced 10 projects expected to create 1,359 jobs, retain 1,824 and bring more than $2.2 billion in investment, including Bayer in New Albany (606 positions).", src:"https://governor.ohio.gov/media/news-and-media/governor-dewine-announces-10-projects-set-to-create-1359-jobs-more-than-2-2-billion-in-investments"},
      {name:"Called for Ramaswamy ad to come down", stance:"action", date:"Oct 22, 2026", detail:"Said the Ramaswamy campaign ad featuring Amy Acton's estranged mother is \"deeply, deeply, deeply troubling\" and \"needs to come down,\" while keeping his endorsement: \"I endorse the whole ticket.\"", src:"https://www.news5cleveland.com/news/politics/ohio-politics/just-wrong-ohio-gov-mike-dewine-tells-ramaswamy-to-immediately-take-down-controversial-ad"},
      {name:"Domestic violence programs", stance:"action", date:"Oct 22, 2026", detail:"Announced $1 million in one-time grants for Ohio's 55 domestic violence shelters ($18,000 each) and new grant programs for police ballistic shields, lethality-assessment training and victim-advocate co-responders.", src:"https://governor.ohio.gov/media/news-and-media/governor-dewine-announces-new-programs-to-support-domestic-violence-survivors-law-enforcement"},
      {name:"Executive Order 2026-05D (dyed diesel)", stance:"action", date:"Oct 21, 2026", detail:"Temporarily allowed dyed diesel on public highways, following a federal order deferring certain diesel tax payments.", src:"https://www.wsaz.com/2026/10/21/governor-dewine-signs-executive-order-use-dyed-diesel-public-highways/"},
      {name:"Rural health awards", stance:"action", date:"Oct 16, 2026", detail:"Announced $92 million in federal Rural Health Transformation Program awards, including $30.3 million for maternal care and $30.3 million split among 22 rural hospitals.", src:"https://governor.ohio.gov/media/news-and-media/governor-dewine-announces-92-million-to-expand-access-to-quality-healthcare-in-rural-ohio"},
      {name:"Six-week abortion ban (\"Heartbeat Bill\")", stance:"signed", date:"Apr 11, 2019", detail:"Banned abortion once cardiac activity is detected, with no exceptions for rape or incest.", src:"https://www.npr.org/2019/04/11/712455980/a-bill-banning-most-abortions-becomes-law-in-ohio"},
      {name:"House Bill 6 (nuclear/coal bailout)", stance:"signed", date:"Jul 2019", detail:"Signed the energy bill later found to have been passed through a FirstEnergy bribery scheme.", src:"https://www.news5cleveland.com/news/politics/ohio-politics/new-texts-show-firstenergy-allegedly-working-with-gov-dewine-to-pass-house-bill-6"},
      {name:"Gun proposals after Dayton shooting", stance:"action", date:"Aug 2019", detail:"Proposed a 17-point plan including a red-flag law; the legislature did not pass it.", src:"https://www.npr.org/2019/08/06/748805187/ohio-governor-proposes-new-gun-control-laws-marking-shift-from-past-gop-leadersh"},
      {name:"HB 68 — gender-affirming care ban for minors", stance:"against", date:"Dec 2023", detail:"Vetoed the bill; the legislature overrode his veto in January 2024.", src:"https://www.wvxu.org/2024-01-10/ohio-house-votes-to-override-veto-of-gender-affirming-care-ban"},
      {name:"Calls to abolish the death penalty", stance:"action", date:"Jun 16, 2026", detail:"Said Ohio should abolish capital punishment because it is not a deterrent; no executions have taken place during his tenure.", src:"https://www.news4jax.com/news/national/2026/06/16/republican-gov-mike-dewine-says-ohio-should-abolish-the-death-penalty-saying-it-is-not-a-deterrent/"},
    ],
    controversies: [
      {title:"FirstEnergy / House Bill 6 texts", date:"2019–2024", sev:"mid", body:"Texts released in 2024 showed FirstEnergy executives describing working with DeWine's team to pass HB 6, the law at the center of Ohio's largest bribery scandal.", outcome:"DeWine has not been charged; former House Speaker Larry Householder was convicted in the scheme.", src:"https://www.news5cleveland.com/news/politics/ohio-politics/new-texts-show-firstenergy-allegedly-working-with-gov-dewine-to-pass-house-bill-6"},
      {title:"COVID-19 restrictions", date:"2020–2022", sev:"low", body:"Early shutdown orders earned national praise and a GOP backlash.", outcome:"Survived a 2022 primary challenge with 48.1% and won the general election by 25 points.", src:"https://www.washingtonpost.com/national/coronavirus-ohio-dewine-outbreak/2020/03/16/9bde6b1e-67b2-11ea-9923-57073adce27c_story.html"},
    ],
    career: [
      {year:"1977", event:"Greene County Prosecutor", detail:"1977–1981"},
      {year:"1983", event:"U.S. House, Ohio's 7th District", detail:"1983–1991"},
      {year:"1991", event:"Lieutenant Governor of Ohio", detail:"Under George Voinovich, 1991–1994"},
      {year:"1995", event:"U.S. Senator from Ohio", detail:"1995–2007"},
      {year:"2011", event:"Ohio Attorney General", detail:"2011–2019"},
      {year:"2019", event:"Governor of Ohio", detail:"Re-elected 2022"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Governor's office", url:"https://governor.ohio.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Mike_DeWine"},
      {label:"Ohio campaign finance", url:"https://www.ohiosos.gov/campaign-finance/search/"},
    ]
  },

  "andrew ginther": {
    name: "Andrew J. Ginther", initials: "AG", party: "D", partyLabel: "Democrat",
    level: "Local", state: "Ohio", office: "Mayor of Columbus",
    since: "Jan 1, 2016",
    status: "Not on the 2026 ballot. Seeking a fourth term in 2027. Council President Shannon Hardin (announced Aug 20, 2026) state Rep. Munira Abdullahi (D-Columbus, announced Nov 21, 2026) and progressive activist Samantha Baker are challenging him (Axios, Nov 30); the nonpartisan primary is May 4, 2027, and the top two advance to November (WOSU).",
    born: "1975-04-27", birthplace: "Columbus, Ohio",
    education: "B.A. Political Science, Earlham College (1997)",
    bio: "Columbus's 53rd mayor, now in his third term. Previously a Columbus school board member and the youngest City Council president in the city's history. Served as president of the U.S. Conference of Mayors in 2024–2025. His tenure includes new local gun rules, a 2021 climate plan, and the July 2024 ransomware attack on city systems. In 2026 he has clashed publicly with Council President Shannon Hardin over storm repairs and the city budget.",
    elections: [
      {year:"2023", race:"Mayor of Columbus", result:"won", detail:"64% over independent Joe Motil", src:"https://ballotpedia.org/Andrew_Ginther"},
      {year:"2019", race:"Mayor of Columbus", result:"won", detail:"Re-elected unopposed", src:"https://ballotpedia.org/Andrew_Ginther"},
      {year:"2015", race:"Mayor of Columbus", result:"won", detail:"59% over Republican Zach Scott", src:"https://ballotpedia.org/Andrew_Ginther"},
    ],
    record: [
      {name:"South Side homeless encampment", stance:"action", date:"Dec 4, 2026", detail:"The city posted a trespass notice in mid-November ordering residents of a camp near Heer Park to leave by Dec. 1; his administration delayed clearing the camp until residents make progress connecting to shelter. On council's plan to fund hotel rooms for residents, Ginther said: \"I will consider every option and work with every partner willing to help keep people warm.\"", src:"https://www.yahoo.com/news/us/articles/columbus-council-announces-plan-put-154600992.html"},
      {name:"Flock license-plate cameras dropped", stance:"action", date:"Dec 2, 2026", detail:"After council said it would not renew the city's Flock camera contract, which expires Dec. 25, Ginther said that \"While Flock will no longer be part of our public safety efforts,\" the city will keep giving officers tools under safeguards, privacy protections and accountability: \"Those are nonnegotiable.\" He had paused the city's use of the cameras in September after an officer was found to have searched one vehicle's location more than 200 times.", src:"https://www.wosu.org/politics-government/2026-12-02/columbus-will-not-renew-flock-camera-contract-after-reported-misuse-by-police-officers"},
      {name:"City keeps top bond ratings", stance:"action", date:"Nov 27, 2026", detail:"Columbus kept the highest possible ratings from Fitch, Moody's and S&P Global. Two of the three agencies cited the debt-service-fund guardrails council approved in November over Ginther's objection; he did not sign that legislation but allowed it to become law. Ginther: \"Few cities can match Columbus' record of financial strength.\"", src:"https://www.yahoo.com/news/politics/articles/columbus-keeps-prized-bond-rating-151200563.html"},
      {name:"Asks DeWine to veto SB 278 gun bill", stance:"action", date:"Nov 25, 2026", detail:"In a joint letter with Office of Violence Prevention Director Rena Shak, asked Gov. DeWine to veto Substitute Senate Bill 278, which would lower the minimum age for permitless concealed carry and loosen rules on loaded guns in vehicles: \"Columbus has made substantial progress in reducing violence, and this bill does nothing to help\" and \"This legislation would put both residents and police officers at greater risk.\"", src:"https://abc6onyourside.com/news/local/columbus-mayor-andrew-ginther-has-asked-oh-gov-mike-dewine-to-veto-concealed-carry-bill-today-news-politics-update-firearm-weapon-gun-controversy-second-amendment-rights-debate"},
      {name:"Response to new mayoral challenger", stance:"action", date:"Nov 20, 2026", detail:"Said of state Rep. Munira Abdullahi's entry into the 2027 race: \"This is the beauty of America. This is democracy at work and competition always makes everybody better.\"", src:"https://wosu.org/politics-government/2026-11-20/state-rep-munira-abdullahi-to-run-for-columbus-mayor-in-2027-challenging-ginther-and-hardin"},
      {name:"Lufthansa flight subsidy", stance:"action", date:"Nov 16, 2026", detail:"Ginther and Franklin County each committed up to $1 million over three years to back a Lufthansa Columbus–Frankfurt route starting May 2027, payable only if the route misses revenue targets. City Council voted 9-0 to remove the first $300,000 from a One Columbus grant and passed the amended $700,000 grant. Council President Pro Tem Rob Dorans said the deal was made without council; the administration said the mayor must be able to negotiate \"at the speed of business.\"", src:"https://www.yahoo.com/news/politics/articles/columbus-council-delays-decision-subsidy-181512355.html"},
      {name:"2027 budget: health centers and Columbus Promise", stance:"action", date:"Nov 12, 2026", detail:"His proposed 2027 budget includes $0 for federally qualified health centers such as PrimaryOne Health (council had added $1.8 million in 2026) and $1 million for Columbus Promise, though $6 million would be needed in 2027 to meet his $10 million, three-year pledge. It funds three fire and two police recruit classes and $13 million for the Community Shelter Board. Ginther: \"My 2027 operating budget is focused on disciplined spending and stretching our dollars wisely and efficiently.\" PrimaryOne CEO Fikru Nigusse: \"This will take us backward.\"", src:"https://www.yahoo.com/news/politics/articles/ginther-budget-cuts-health-spending-172558630.html"},
      {name:"2027 operating budget proposed", stance:"action", date:"Nov 12, 2026", detail:"Proposed a record $1.3 billion 2027 operating budget, with nearly $900 million for police and fire, $44 million in projected safety overtime, about $6 million for the alternative crisis-response team (down from more than $7 million) and $1 million for Columbus Promise. Plans to veto council legislation limiting his use of an income-tax fund, saying it \"will require a $5 million reduction out of the general fund budget.\"", src:"https://www.wosu.org/politics-government/2026-11-12/columbus-mayor-andrew-ginther-says-1-3-billion-operating-budget-proposal-reflects-growing-costs"},
      {name:"Greenleaf Park groundbreaking", stance:"action", date:"Nov 5, 2026", detail:"Broke ground on an 8.9-acre park at Brown and Greenleaf roads in southwest Columbus, part of the plan that replaced the McCoy Park renovation; completion is estimated for late 2027. Ginther: \"We know that for far too long southwest Columbus has not had the level of park and recreation space that its residents deserve.\"", src:"https://www.yahoo.com/news/articles/city-leaders-break-ground-greenleaf-194112085.html"},
      {name:"2027 budget priorities", stance:"action", date:"Oct 29, 2026", detail:"Said public safety will be the top priority of the 2027 operating budget he planned to introduce \"in the coming days\"; police and fire have both exceeded their overtime budgets.", src:"https://www.yahoo.com/news/us/articles/columbus-mayors-proposed-budget-expected-230113312.html"},
      {name:"Local gun regulations", stance:"for", date:"Dec 2022", detail:"Proposed and won council approval for a ban on magazines over 30 rounds, safe-storage penalties and a straw-purchase ban.", src:"https://www.wosu.org/politics-government/2022-12-06/columbus-city-council-approves-new-gun-rules"},
      {name:"Climate Action Plan", stance:"action", date:"2021", detail:"Targets a 45% emissions cut by 2030 and carbon neutrality by 2050.", src:"https://www.nbc4i.com/news/local-news/columbus/columbus-climate-change-plan-aims-for-carbon-neutral-city-by-2050/"},
      {name:"2025 city budget", stance:"action", date:"Nov 2024", detail:"Proposed a $1.23 billion general fund with $774 million for neighborhood safety.", src:"https://abc6onyourside.com/news/local/mayor-ginther-proposes-123-billion-budget-focusing-neighborhood-safety-city-columbus-central-ohio-november-2024"},
    ],
    controversies: [
      {title:"Moreno letter on Ghana nursing partnership", date:"Oct 2026", sev:"low", body:"Sen. Bernie Moreno sent Ginther a letter saying $225,000 the city directed toward recruiting Ghanaian nurses should go to Ohio nursing students. Ginther called the claims \"misleading clickbait\" and said \"No city funding is being used for it.\"", outcome:"The city said the $225,000 is an annual grant to Greater Columbus Sister Cities International for staff and operating costs, separate from the Sept 15, 2026 nurse partnership with Accra. No further action reported.", src:"https://www.wosu.org/politics-government/2026-10-30/sen-moreno-criticizes-columbus-mayor-in-letter-about-ghana-nurse-program"},
      {title:"Call to judge in bus-station case", date:"2023–2024", sev:"mid", body:"Franklin County Judge Stephanie Mingo said Ginther called her while the city sought to close a west-side Greyhound/Barons station; she recused. A special prosecutor reviewed whether charges were warranted.", outcome:"Dec 18, 2024: special prosecutor found no crime was committed; no charges filed.", src:"https://www.wosu.org/politics-government/2024-12-18/no-criminal-charges-for-columbus-mayor-andrew-ginther-over-phone-call-to-judge-about-bus-station-1"},
      {title:"$195K settlement over campaign work", date:"2024", sev:"mid", body:"A former mayor's-office assistant said she was required to do work for Ginther's 2023 re-election campaign.", outcome:"The city paid a $195,000 settlement; no admission of wrongdoing reported.", src:"https://ohiocapitaljournal.com/2024/10/04/ex-columbus-employee-gets-195k-settlement-after-claim-she-was-required-to-do-ginther-campaign-work/"},
      {title:"July 2024 city ransomware attack", date:"2024", sev:"mid", body:"Personal data of hundreds of thousands of residents was posted to the dark web. The city sued a security researcher who publicized the scope of the breach.", outcome:"Class-action lawsuits were filed against the city; the mayor said most stolen data was unusable.", src:"https://www.cnbc.com/2024/09/15/dark-web-expert-warned-us-hometown-about-big-hack-the-city-is-suing.html"},
      {title:"Redflex bribery probe", date:"2015", sev:"low", body:"A federal probe into red-light camera vendor Redflex surfaced during his first mayoral race; a Redflex executive was convicted of bribery.", outcome:"Ginther was never named in court documents and said he was not a target.", src:"https://www.wosu.org/news/2015-06-22/ginther-im-not-a-target-of-a-redflex-investigation"},
    ],
    career: [
      {year:"2001", event:"Columbus Board of Education", detail:"2001–2007"},
      {year:"2007", event:"Columbus City Council", detail:"Appointed Feb 2007, then elected"},
      {year:"2011", event:"City Council President", detail:"Youngest in city history; 2011–2015"},
      {year:"2016", event:"Mayor of Columbus", detail:"Re-elected 2019 and 2023"},
      {year:"2024", event:"President, U.S. Conference of Mayors", detail:"2024–2025"},
    ],
    money: {
      note: "Columbus city campaign reports are filed with the Franklin County Board of Elections.",
      figures: [],
      filings: [{label:"Franklin County campaign finance", url:"https://vote.franklincountyohio.gov/candidates/campaign-finance"}]
    },
    endorsements: [],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Andrew_Ginther"},
      {label:"Ginther vs. Hardin (ABC6, Oct 2026)", url:"https://abc6onyourside.com/news/local/ginther-hardin-spar-over-storm-repairs-as-2027-columbus-mayoral-race-takes-shape"},
      {label:"Franklin County campaign finance", url:"https://vote.franklincountyohio.gov/candidates/campaign-finance"},
    ]
  },

  "shannon hardin": {
    name: "Shannon G. Hardin", initials: "SH", party: "D", partyLabel: "Democrat",
    level: "Local", state: "Ohio", office: "President, Columbus City Council (District 9)",
    since: "Council 2014; President since Jan 2018",
    status: "Not on the 2026 ballot. Announced Aug 20, 2026 that he is running for mayor of Columbus in 2027 against Andrew Ginther; state Rep. Munira Abdullahi entered the race Nov 21, 2026, and progressive activist Samantha Baker is also running (Axios, Nov 30). The nonpartisan primary is May 4, 2027 (WOSU).",
    born: "1987-04-07", birthplace: "Columbus, Ohio",
    education: "B.A., Morehouse College",
    bio: "Columbus native who worked for Mayor Michael B. Coleman before being appointed to City Council in 2014. Became council president in 2018, the first openly gay person in the role. He helped develop the LinkUS transit plan, whose COTA levy voters approved in November 2024. In 2026 he has publicly challenged Mayor Ginther over storm repairs and city finances.",
    elections: [
      {year:"2023", race:"Columbus City Council, District 9", result:"won", detail:"Unopposed", src:"https://ballotpedia.org/Shannon_Hardin"},
      {year:"2021", race:"Columbus City Council", result:"won", detail:"Re-elected", src:"https://ballotpedia.org/Shannon_Hardin"},
      {year:"2017", race:"Columbus City Council", result:"won", detail:"Re-elected", src:"https://ballotpedia.org/Shannon_Hardin"},
      {year:"2015", race:"Columbus City Council", result:"won", detail:"70% over Republican Ashley Wnek", src:"https://ballotpedia.org/Shannon_Hardin"},
    ],
    record: [
      {name:"Hotel housing for South Side camp residents", stance:"for", date:"Dec 4, 2026", detail:"With Councilmember Tiara Ross, sponsored up to $600,000 for up to four months of temporary housing and services at the Relax Inn, starting Dec. 18, for residents of the homeless camp near Heer Park, paid from councilmembers' discretionary funds, unspent grant balances and cannabis tax revenue; a council vote was set for Dec. 7. Hardin: \"Simply removing people from place to place, when shelters are already full, does not solve homelessness.\"", src:"https://www.wosu.org/politics-government/2026-12-04/columbus-city-council-to-fund-temporary-housing-for-residents-of-south-side-homeless-encampment"},
      {name:"Flock camera contract not renewed", stance:"action", date:"Dec 2, 2026", detail:"Announced that \"Council will not take up any legislation to renew the Flock contract, which is set to expire on Dec. 25,\" saying a majority of members, including himself, would not support renewal: \"we cannot ask residents to choose between safer streets and civil liberties.\"", src:"https://www.wosu.org/politics-government/2026-12-02/columbus-will-not-renew-flock-camera-contract-after-reported-misuse-by-police-officers"},
      {name:"Credits council guardrails for bond ratings", stance:"action", date:"Nov 27, 2026", detail:"After Columbus kept top ratings from Fitch, Moody's and S&P Global, two of which cited the debt-service-fund limits he championed, said: \"That's why City Council delayed the bond sale, placed legislative guardrails on our debt service fund\" and \"The City isn't out of the woods yet.\" Mayor Ginther did not sign the measure but allowed it to become law.", src:"https://www.yahoo.com/news/politics/articles/columbus-keeps-prized-bond-rating-151200563.html"},
      {name:"Criticizes city spending", stance:"action", date:"Nov 2026", detail:"On the mayor's 2027 budget: \"We have been concerned all year that the city lacks a true plan to rein in overall spending.\" Council passed a debt-service-fund measure 8-0 that Ginther has declined to sign.", src:"https://www.yahoo.com/news/politics/articles/ginther-budget-cuts-health-spending-172558630.html"},
      {name:"Response to new mayoral challenger", stance:"action", date:"Nov 20, 2026", detail:"His campaign manager, D. Richard Merritt, said of Rep. Munira Abdullahi's entry: \"Every candidate has the right to make their case to Columbus voters\" and \"a competitive primary is a healthy part of our democracy.\"", src:"https://wosu.org/politics-government/2026-11-20/state-rep-munira-abdullahi-to-run-for-columbus-mayor-in-2027-challenging-ginther-and-hardin"},
      {name:"Questions proposed water rate increase", stance:"action", date:"Nov 12, 2026", detail:"At a council hearing on a proposed 18% water rate increase (about $123 a year for the average household) tied to the $2.5 billion Home Road treatment plant: \"Recognizing the need for infrastructure does not mean we should automatically accept every proposed rate increase.\"", src:"https://www.wosu.org/politics-government/2026-11-13/columbus-could-see-another-double-digit-water-rate-hike-to-pay-for-water-infrastructure-projects"},
      {name:"Response to the 2027 budget", stance:"action", date:"Nov 12, 2026", detail:"Disagreed with using the income-tax fund to close the budget gap and said council will hold public hearings and may amend the mayor's budget to avoid a deficit while fully funding city services.", src:"https://www.wosu.org/politics-government/2026-11-12/columbus-mayor-andrew-ginther-says-1-3-billion-operating-budget-proposal-reflects-growing-costs"},
      {name:"Issue 9: council expansion approved", stance:"for", date:"Nov 3, 2026", detail:"Voters approved Issue 9, the council-backed charter amendment Hardin supported, with about 57% (unofficial). It adds four at-large seats (two in 2027, two in 2029) for 13 members. Voters also passed Issue 8 (district-only voting), about 82%.", src:"https://abc6onyourside.com/newsletter-daily/changes-coming-to-how-council-is-elected-after-issues-8-9-pass-in-columbus-midterms-city-councilmembers-issue-ohio"},
      {name:"Police and fire staffing plan", stance:"action", date:"Oct 29, 2026", detail:"Ahead of the 2027 budget, called for a four- to five-year plan to expand police and fire training classes: \"We need more than one fire class per year and police... And that's what I have not heard — a real plan.\"", src:"https://www.yahoo.com/news/us/articles/columbus-mayors-proposed-budget-expected-230113312.html"},
      {name:"Police and fire overtime review", stance:"for", date:"Oct 19, 2026", detail:"Council unanimously passed legislation requiring the city auditor to provide 10 years of police and fire overtime data before 2027 budget decisions; overtime is projected to run at least $23 million over budget this year. Hardin: \"This is just about accountability.\"", src:"https://abc6onyourside.com/on-your-side/columbus-councilmembers-pass-legislation-related-to-police-and-fire-overtime-underbudget-costs-administration-firefighters-officers-mayor-andrew-ginther-council-president-shannon-hardin"},
      {name:"LinkUS transit levy", stance:"for", date:"Nov 2024", detail:"Helped develop the bus-rapid-transit plan; voters approved the COTA levy.", src:"https://ballotpedia.org/Shannon_Hardin"},
      {name:"Barack Center storm repairs", stance:"action", date:"Oct 2026", detail:"Led council approval of $2.5M in emergency repairs and accused the mayor of mismanaging city finances.", src:"https://abc6onyourside.com/news/local/ginther-hardin-spar-over-storm-repairs-as-2027-columbus-mayoral-race-takes-shape"},
    ],
    controversies: [],
    career: [
      {year:"2014", event:"Appointed to Columbus City Council", detail:"Oct 7, 2014"},
      {year:"2015", event:"Elected to Council", detail:"70%"},
      {year:"2018", event:"Council President", detail:"First openly gay council president"},
      {year:"2024", event:"APTA Distinguished Service Award", detail:"For LinkUS transit work"},
    ],
    money: {
      note: "Columbus city campaign reports are filed with the Franklin County Board of Elections.",
      figures: [],
      filings: [{label:"Franklin County campaign finance", url:"https://vote.franklincountyohio.gov/candidates/campaign-finance"}]
    },
    endorsements: [
      {name:"IAFF Local 67 (Columbus firefighters)", detail:"Endorsed Hardin for mayor on Nov 11, 2026, citing fire staffing shortfalls and an aging fleet. Hardin pledged a fire and emergency services modernization initiative in his first 100 days. Ginther's campaign called Ginther \"the most pro-labor mayor in Columbus history.\"", src:"https://www.yahoo.com/news/politics/articles/hardin-lands-early-firefighters-union-160328700.html"},
    ],
    links: [
      {label:"Council's Issue 9 proposal and Hardin's comments (ABC6, Aug 2026)", url:"https://abc6onyourside.com/news/columbus-city-council-proposal-would-expand-body-to-13-members-add-district-voting"},
      {label:"City Council profile", url:"https://www.columbus.gov/Government/City-Council/Councilmembers/President-Shannon-G.-Hardin"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Shannon_Hardin"},
      {label:"Named council president (WOSU)", url:"https://wosu.org/news/2018-01-03/shannon-hardin-named-columbus-city-council-president"},
      {label:"First openly gay president (WCBE)", url:"https://www.wcbe.org/news/2018-01-03/hardin-becomes-city-councils-first-openly-gay-president"},
    ]
  },

  "kevin boyce": {
    name: "Kevin L. Boyce", initials: "KB", party: "D", partyLabel: "Democrat",
    level: "Local", state: "Ohio", office: "Franklin County Commissioner",
    since: "Jan 3, 2017",
    status: "Not on the 2026 ballot. Re-elected unopposed in 2024.",
    born: "1971-10-05", birthplace: "Columbus, Ohio",
    education: "B.A. Political Science, University of Toledo (1995); M.P.A., Central Michigan University (2004)",
    bio: "Long-time Columbus Democrat who served on City Council, was appointed Ohio Treasurer in 2009 (losing the 2010 election to Josh Mandel), then served in the Ohio House before joining the Franklin County Board of Commissioners in 2017. His treasurer tenure drew scrutiny after his former deputy, Amer Ahmad, was convicted in a bribery scheme.",
    elections: [
      {year:"2024", race:"Franklin County Commissioner", result:"won", detail:"Unopposed", src:"https://ballotpedia.org/Kevin_Boyce"},
      {year:"2020", race:"Franklin County Commissioner", result:"won", detail:"64.8% over Andrew Littler (R)", src:"https://ballotpedia.org/Kevin_Boyce"},
      {year:"2016", race:"Franklin County Commissioner", result:"won", detail:"58.7% over Terry Boyd (R); beat incumbent Paula Brooks in primary", src:"https://www.wosu.org/news/2016-03-16/franklin-county-commission-challenger-pushes-out-incumbent"},
      {year:"2010", race:"Ohio Treasurer", result:"lost", detail:"40.2% to Josh Mandel (R) 54.9%", src:"https://ballotpedia.org/Kevin_Boyce"},
    ],
    record: [],
    controversies: [
      {title:"Former deputy convicted of bribery", date:"2013–2014", sev:"mid", body:"Amer Ahmad, Boyce's deputy treasurer, was indicted on bribery and fraud charges tied to state contracts; Boyce had recommended him for Chicago comptroller while receiving federal subpoenas about him.", outcome:"Ahmad pleaded guilty, fled to Pakistan, was sentenced to 15 years in absentia (Dec 2014) and was extradited in 2015 to serve it. Boyce was not charged.", src:"https://www.justice.gov/usao-sdoh/pr/former-ohio-deputy-treasurer-extradited-pakistan-serve-15-year-sentence-bribery"},
      {title:"KeyBank contract and fundraiser", date:"2009", sev:"low", body:"His treasurer's office awarded KeyBank a check-processing contract about a week before KeyBank lobbyists hosted a $500-a-head fundraiser for him.", outcome:"His office said the contract was competitively bid and unrelated to donations.", src:"https://www.toledoblade.com/State/2009/07/29/KeyBank-wins-state-job-hosts-big-fund-raiser.html"},
    ],
    career: [
      {year:"2000", event:"Columbus City Council", detail:"2000–2009"},
      {year:"2009", event:"Ohio Treasurer (appointed)", detail:"2009–2011"},
      {year:"2012", event:"Ohio House, 25th District", detail:"2012–2016"},
      {year:"2017", event:"Franklin County Commissioner", detail:"Re-elected 2020, 2024"},
    ],
    money: {
      note: "County campaign reports are filed with the Franklin County Board of Elections.",
      figures: [],
      filings: [{label:"Franklin County campaign finance", url:"https://vote.franklincountyohio.gov/candidates/campaign-finance"}]
    },
    endorsements: [],
    links: [
      {label:"County commissioners", url:"https://www.franklincountyohio.gov/County-Government/Meet-Your-Commissioners"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Kevin_Boyce"},
    ]
  },

  "ohio state board of education": {
    name: "Ohio State Board of Education", initials: "BE", party: "I", partyLabel: "Nonpartisan board",
    level: "State", state: "Ohio", office: "State Board of Education — becoming a 7-member appointed board",
    since: "",
    status: "No board seats on the 2026 ballot. The 2025 state budget (HB 96) eliminates all 11 elected seats as current terms end; HB 455 (effective Oct 9, 2026) sets the appointed board at seven members.",
    born: null, birthplace: "", education: "",
    bio: "Historically a 19-member board — 11 elected by district and 8 appointed by the governor. A 2023 budget law (HB 33) moved most of its powers to the new governor-controlled Department of Education and Workforce. The 2025 budget (HB 96) goes further: it phases out every elected seat and shrinks the board to five gubernatorial appointees (raised to seven by HB 455 in 2026) representing rural, suburban and urban districts, community schools and private schools.",
    elections: [],
    record: [
      {name:"HB 455 — new license-revocation offenses", stance:"action", date:"Oct 9, 2026 (effective)", detail:"Adds strangulation, grooming and domestic violence to the \"absolute bar\" offenses that lead to permanent revocation of an educator license, and adds strangulation and grooming to the offenses that bar school employment.", src:"https://sboe.ohio.gov/wps/portal/gov/sboe/home/news-and-events/all-news/sboe-news-item-professional-conduct-legislative-changes-2026"},
      {name:"HB 455 — appointed board set at seven", stance:"action", date:"Oct 9, 2026 (effective)", detail:"Raises the appointed board from five to seven members, all named by the governor with Senate consent; seats vacant on Jan 1, 2027 must be filled by that date.", src:"https://codes.ohio.gov/assets/laws/revised-code/authenticated/33/3301/3301.01/10-9-2026/3301.01-10-9-2026.pdf"},
      {name:"HB 33 — powers moved to governor's agency", stance:"action", date:"Jul 2023", detail:"Most board duties transferred to the Department of Education and Workforce.", src:"https://www.news5cleveland.com/news/state/overhaul-of-ohios-k-12-education-system-is-unconstitutional-new-lawsuit-says"},
      {name:"HB 96 — elected seats eliminated", stance:"action", date:"Jul 2025", detail:"Ends all 11 elected seats and cuts appointees from 8 to 5; DeWine did not veto these provisions.", src:"https://www.ohioschoolboards.org/node/727075"},
    ],
    controversies: [
      {title:"Board members sue over 2023 takeover", date:"2023", sev:"mid", body:"Seven elected board members sued the state and Gov. DeWine, arguing the HB 33 overhaul was unconstitutional and was added to the budget in violation of Ohio's single-subject rule.", outcome:"Filed Sept 2023; the changes took effect.", src:"https://www.news5cleveland.com/news/state/overhaul-of-ohios-k-12-education-system-is-unconstitutional-new-lawsuit-says"},
    ],
    career: [
      {year:"2023", event:"HB 33 transfers powers", detail:"Board loses most authority"},
      {year:"2025", event:"HB 96 eliminates elected seats", detail:"Board shrinking to 5 appointees"},
      {year:"2026", event:"HB 455 takes effect", detail:"Appointed board set at 7 members"},
    ],
    money: { note: "", figures: [], filings: [] },
    endorsements: [],
    links: [
      {label:"Board members", url:"https://sboe.ohio.gov/about-us/board-members/02-board-members"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Ohio_State_Board_of_Education"},
      {label:"Elected seats eliminated (13abc)", url:"https://www.13abc.com/2025/06/26/plan-eliminate-elected-members-state-board-education-heads-ohio-governor/"},
    ]
  },

  "sherrod brown": {
    name: "Sherrod Brown", initials: "SB", party: "D", partyLabel: "Democrat",
    level: "Federal", state: "Ohio", office: "U.S. Senator-elect, Ohio (won Nov 3, 2026 special election)",
    since: "",
    status: "WON the Nov 3, 2026 U.S. Senate special election over Sen. Jon Husted (R), per AP; Secretary of State Frank LaRose certified the statewide results on Dec 4, 2026. Agri-Pulse reported Dec 3 that he is set to be sworn in later in December; no date had been announced. Husted's term runs to Dec 15 under Ohio law. Brown wrote on Nov 20 that \"the Senate has to be in session for swearing in\" and \"if the Senate gavels out before December 15th, I won't be sworn in to office until January 3rd.\" He is seeking to chair the Senate Agriculture Committee (Spectrum News). He will serve the rest of JD Vance's term, which ends in January 2029.",
    born: "1952-11-09", birthplace: "Mansfield, Ohio",
    education: "B.A., Yale University (1974); M.A. and M.P.A., Ohio State University",
    bio: "Former Ohio secretary of state, congressman and three-term senator who chaired the Senate Banking Committee from 2021 to 2025. Lost his 2024 re-election bid to Bernie Moreno. Launched the Dignity of Work Institute in 2025 and in August 2025 announced a comeback run for the Senate seat held by appointed Sen. Jon Husted, which he won on Nov 3, 2026 (unofficial).",
    elections: [
      {year:"2026", race:"U.S. Senate special — general", result:"won", detail:"50.0% to Jon Husted's 45.2% (unofficial; 2,301,042 to 2,077,750 votes, Decision Desk HQ count as of Nov 5)", src:"https://votes.decisiondeskhq.com/races/2026-11-03/ohio-us-senate-special-election-general"},
      {year:"2026", race:"U.S. Senate special — Democratic primary", result:"won", detail:"Won the May 5, 2026 primary; faces Jon Husted Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2024", race:"U.S. Senate", result:"lost", detail:"46.5% to Bernie Moreno's 50.1%", src:"https://www.ohiosos.gov/elections/election-results-and-data/2024-official-election-results/"},
      {year:"2018", race:"U.S. Senate", result:"won", detail:"53.4% over Jim Renacci", src:"https://ballotpedia.org/Sherrod_Brown"},
      {year:"2012", race:"U.S. Senate", result:"won", detail:"50.7% over Josh Mandel", src:"https://ballotpedia.org/Sherrod_Brown"},
      {year:"2006", race:"U.S. Senate", result:"won", detail:"56.2% over incumbent Mike DeWine", src:"https://ballotpedia.org/Sherrod_Brown"},
    ],
    record: [
      {name:"SNAP restoration as \"day-one\" priority", stance:"action", date:"Dec 3, 2026", detail:"Told Agri-Pulse that restoring SNAP food benefits is a day-one priority for the 120th Congress: \"That's already affected hundreds of thousands of families. It's going to affect more every day.\" He and Sen. Michael Bennet are both seeking the Agriculture Committee gavel.", src:"https://www.agri-pulse.com/articles/25601-sherrod-brown"},
      {name:"On serving with Sen. Moreno", stance:"action", date:"Dec 1, 2026", detail:"Told Spectrum News, \"I don't look at the person. I look at what they're doing and what we can do together,\" while saying Moreno \"always looks out for himself.\"", src:"https://spectrumnews1.com/oh/columbus/news/2026/12/01/brown-moreno-relationship-senate"},
      {name:"Fundraising for 2028 re-election", stance:"action", date:"Nov 30, 2026", detail:"A campaign fundraising email warned that Republicans \"are already signaling that Sherrod will be their top target for defeat,\" after NRSC Chair Bernie Moreno said he plans to \"make Sherrod Brown a two-year senator.\"", src:"https://www.washingtontimes.com/news/2026/nov/30/not-sworn-already-targeted-sen-elect-brown-raises-money-2028/"},
      {name:"Seeks Agriculture Committee gavel", stance:"action", date:"Nov 24, 2026", detail:"Said he is seeking to chair the Senate Agriculture Committee rather than return to Banking: \"I think I can have more impact as chair of the Agriculture Committee.\" Sen. Michael Bennet (D-Colo.) is also seeking the post; Spectrum News reported caucus rules erase seniority when a member leaves Congress, so Brown would need an exception, and that he plans to run for a full term in 2028.", src:"https://spectrumnews1.com/wi/madison/news/2026/11/24/sherrod-brown-banking-agriculture-committee"},
      {name:"Q&A on swearing-in, committees and Senate leader", stance:"action", date:"Nov 20, 2026", detail:"Wrote that \"the Senate has to be in session for swearing in\" and \"if the Senate gavels out before December 15th, I won't be sworn in to office until January 3rd\"; said \"I hope to rejoin this committee and lead the fight\" (Agriculture). On the leadership contest: \"Senator Schumer has led our caucus through difficult times and has the experience necessary to lead\" and \"I have great respect for Senator Van Hollen and we have worked well together in the past.\"", src:"https://sherrodbrown.substack.com/p/answering-your-questions"},
      {name:"Post-election interview on rail safety and tariffs", stance:"action", date:"Nov 13, 2026", detail:"Told WKRC he will renew his rail-safety bill after the East Palestine derailment (\"We were this close to getting it enacted\"; \"I'll be going back to East Palestine\"), said Congress could override the tariffs in a bipartisan way, and said \"people believe the system's rigged.\"", src:"https://local12.com/news/local/people-believe-the-system-is-rigged-sherrod-brown-speaks-on-issues-return-to-congress-politics-political-democrats-democrat-gop-republican-policies-war-iran-east-palestine-cincinnati-ohio"},
      {name:"Named Senate chief of staff", stance:"action", date:"Nov 13, 2026", detail:"Named Abigail Duggan, his former legislative director and most recently chief of staff to Rep. John Mannion (D-N.Y.): \"Under Abby's leadership, we'll hit the ground running.\"", src:"https://www.tribtoday.com/news/local-news/2026/11/sen-elect-brown-appoints-chief-of-staff/"},
      {name:"Backs Schumer for Democratic leader", stance:"action", date:"Nov 12, 2026", detail:"Said he will support Chuck Schumer for Senate Democratic leader: \"Why? Because I think he knows how to govern.\" Said he expects to be sworn in \"no later than Dec. 16.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-senator-elect-sherrod-brown-233000836.html"},
      {name:"Election-night victory speech", stance:"action", date:"Nov 3, 2026", detail:"\"You sent an undeniable message tonight: Ohio is not for sale.\" Also said, \"Starting today, Ohio has a Senator who puts working people first.\"", src:"https://www.fox19.com/2026/11/04/ohio-is-not-sale-sherrod-browns-triumphant-return-us-senate/"},
      {name:"Post-election priorities for Democrats", stance:"action", date:"Nov 6, 2026", detail:"Said Democrats should first \"fight to end the war,\" then \"fight to end the tariffs,\" then focus on cutting costs for middle- and working-class people.", src:"https://www.wcpo.com/news/politics/brown-wins-ohio-senate-seat-calls-on-democrats-to-focus-on-war-tariffs-and-costs"},
      {name:"Cleveland rally with Barack Obama", stance:"action", date:"Oct 25, 2026", detail:"Brown said \"Jon Husted led the charge to bring 226 data centers to our communities\"; Obama urged voters to \"vote for Sherrod.\"", src:"https://www.sherrodbrown.com/2026/10/25/president-barack-obama-and-sherrod-brown-rally-in-cleveland/"},
      {name:"Immigration positions", stance:"action", date:"Oct 29, 2026", detail:"Opposes abolishing ICE (\"You deport those who have committed those violent crimes\") and says TPS holders who are contributing should not be deported.", src:"https://www.statenews.org/government-politics/2026-10-29/2026-race-for-u-s-senate-in-ohio-the-candidates-thoughts-on-data-centers-war-in-iran-immigr"},
      {name:"Iraq War authorization (2002)", stance:"against", date:"Oct 2002", detail:"Voted no in the House.", src:"https://clerk.house.gov/evs/2002/roll455.xml"},
      {name:"USA PATRIOT Act (2001)", stance:"against", date:"Oct 2001", detail:"Voted no in the House.", src:"https://clerk.house.gov/evs/2001/roll398.xml"},
      {name:"Inflation Reduction Act (2022)", stance:"for", date:"Aug 2022", detail:"Voted yes.", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1172/vote_117_2_00325.htm"},
    ],
    controversies: [
      {title:"Late property taxes and credits", date:"2023", sev:"low", body:"NBC News reported he paid Cleveland property taxes late seven times and claimed owner-occupancy credits on homes in two counties.", outcome:"He paid the bills, repaid Franklin County and said he would stop claiming the credit.", src:"https://www.nbcnews.com/politics/congress/sen-sherrod-brown-received-extra-property-tax-credit-rcna82048"},
    ],
    career: [
      {year:"1975", event:"Ohio House of Representatives", detail:"1975–1983"},
      {year:"1983", event:"Ohio Secretary of State", detail:"1983–1991"},
      {year:"1993", event:"U.S. House, Ohio's 13th District", detail:"1993–2007"},
      {year:"2007", event:"U.S. Senator", detail:"2007–2025; Banking Chair 2021–2025"},
      {year:"2025", event:"Announces 2026 Senate comeback", detail:"Aug 18, 2025"},
    ],
    money: {
      note: "Senate campaign filings are public at the FEC.",
      figures: [],
      filings: [{label:"FEC candidate search", url:"https://www.fec.gov/data/candidates/?q=Sherrod%20Brown"}]
    },
    endorsements: [
      {name:"Akron Beacon Journal editorial board", detail:"Endorsed Brown over Husted (Oct 29, 2026)", src:"https://www.yahoo.com/news/politics/articles/endorsed-sherrod-brown-over-jon-154932100.html"},
      {name:"Columbus Dispatch editorial board", detail:"Endorsed Brown over Husted (Oct 2026), citing Congress's role as a check on presidential power", src:"https://www.yahoo.com/news/politics/articles/top-5-reasons-endorsed-sherrod-083110789.html"},
    ],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Sherrod_Brown"},
      {label:"Comeback launch (Politico)", url:"https://www.politico.com/news/2025/08/18/sherrod-brown-ohio-senate-campaign-launch-2026-00513314"},
      {label:"FEC filings", url:"https://www.fec.gov/data/candidates/?q=Sherrod%20Brown"},
    ]
  },

  "bernie moreno": {
    name: "Bernie Moreno", initials: "BM", party: "R", partyLabel: "Republican",
    level: "Federal", state: "Ohio", office: "U.S. Senator, Ohio (senior senator)",
    since: "Jan 3, 2025",
    status: "Not on the 2026 ballot. Term ends January 2031. Elected chair of the National Republican Senatorial Committee for the 2028 cycle on Nov 10, 2026.",
    born: "1967-02-14", birthplace: "Bogotá, Colombia",
    education: "B.B.A., University of Michigan",
    bio: "Colombian-born car dealer who built a chain of Ohio dealerships before entering politics. Backed by Donald Trump, he won the 2024 GOP primary and unseated Sherrod Brown, helped by more than $40 million in crypto-industry spending. He serves on the Banking, Budget, Commerce and Homeland Security committees.",
    elections: [
      {year:"2024", race:"U.S. Senate", result:"won", detail:"50.1% to Sherrod Brown's 46.5%", src:"https://www.ohiosos.gov/elections/election-results-and-data/2024-official-election-results/"},
      {year:"2024", race:"U.S. Senate — GOP primary", result:"won", detail:"50.5% over Matt Dolan (32.9%) and Frank LaRose (16.7%)", src:"https://ballotpedia.org/Bernie_Moreno"},
    ],
    record: [
      {name:"Resolution overturning California harbor-craft emissions rule", stance:"for", date:"Dec 3, 2026", detail:"The Senate passed his Congressional Review Act effort to overturn the EPA's approval of California's Commercial Harbor Craft rule, 50–39 on the House version, H.J.Res. 213 (roll call 291): \"Ohio families shouldn't foot the bill for higher shipping costs because California's radical left-wing bureaucrats say so.\" He also voted yes on the at-berth vessel resolution H.J.Res. 210 (51–46, roll call 288).", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-resolution-scrapping-california-environmental-policy-passes-senate/"},
      {name:"Lame-duck votes and nominations package", stance:"for", date:"Nov 30–Dec 3, 2026", detail:"Voted to confirm five district judges, Reardon, Ballou, Long, Mansfield and Osete (roll calls 280–284). Voted no on taking up disapproval of the ICE student-visa rule (46–52, roll call 285) and the Endangered Species Act \"harm\" rule (36–51, roll call 292). Voted yes as cloture was invoked 51–36 on S.Res. 979, his resolution for en bloc consideration of nominations (roll call 293).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00293.htm"},
      {name:"Chinese-vehicle ban agreement (Connected Vehicle Security Act)", stance:"for", date:"Dec 2, 2026", detail:"Announced a bipartisan, bicameral agreement with Sen. Elissa Slotkin and Reps. John Moolenaar and Debbie Dingell on a bill banning the import, manufacture and sale of vehicles and connected-vehicle technology linked to China and other foreign adversaries, with bans phasing in from Jan 1, 2027: \"Today's bipartisan, bicameral agreement sends a clear message to the Chinese Communist Party.\"", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-slotkin-moolenaar-dingell-reach-bipartisan-bicameral-agreement-to-ban-chinese-vehicles-from-american-soil/"},
      {name:"Floor remarks on Epstein Files Transparency Act II", stance:"action", date:"Dec 2, 2026", detail:"Before the Senate passed the bill by unanimous consent, asked Democrats, \"Will you commit to returning every single dollar?\" of Jeffrey Epstein's political donations, then said \"I'm not going to object. I think we should release every single last file.\"", src:"https://townhall.com/news/scott-mcclallen/2026/12/02/bernie-moreno-puts-democrats-on-the-spot-over-epstein-files-return-every-single-dollar-n2687397"},
      {name:"Letter urging FBI probe of Medicaid fraud, trucking and cargo theft", stance:"action", date:"Dec 1, 2026", detail:"Asked FBI Director Kash Patel to have the National Fraud Detection Center work with Ohio authorities to cross-reference records of Ohio Medicaid providers, trucking companies and cargo-theft cases: \"Ohioans should not have to wonder whether the truck beside them is operated by a qualified driver.\"", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-urges-fbi-to-investigate-links-between-ohio-medicaid-fraud-trucking-and-cargo-theft/"},
      {name:"Remarks on serving with Sherrod Brown", stance:"action", date:"Dec 1, 2026", detail:"Told Spectrum News, \"Some people just don't know when to leave. It's sad,\" and that his welcome to Brown was \"rent, don't buy,\" while saying \"My door is, always has been, and will continue to be wide open.\" As NRSC chair he has said he plans to \"make Sherrod Brown a two-year senator.\"", src:"https://spectrumnews1.com/oh/columbus/news/2026/12/01/brown-moreno-relationship-senate"},
      {name:"Space Academy site letter", stance:"action", date:"Nov 20, 2026", detail:"Led a 17-member Ohio delegation letter, including Sen. Husted, to President Trump and NASA Administrator Jared Isaacman urging that the new U.S. Space Academy (created by Executive Order 14423) be founded at Wright-Patterson Air Force Base Area B in Dayton: \"No other site in America can open its doors as quickly or at a lower cost.\"", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-leads-ohio-congressional-delegation-push-to-bring-space-academy-to-ohio/"},
      {name:"NRSC chair on the 2028 map", stance:"action", date:"Nov 18, 2026", detail:"Told Politico the 2028 Senate map is \"absolutely a savagely brutal map\" and that in Ohio he wants \"somebody who can beat the crap out of Sherrod Brown.\" Republicans must defend 19 seats in 2028, Politico reported.", src:"https://www.yahoo.com/news/politics/articles/savagely-brutal-map-senate-gop-120000382.html"},
      {name:"Iran war powers resolution (H.Con.Res. 93)", stance:"against", date:"Nov 19, 2026", detail:"Voted no; the resolution directing the removal of U.S. forces from hostilities with Iran failed 48–51 (roll call 269).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00269.htm"},
      {name:"Lame-duck judicial confirmations", stance:"for", date:"Nov 16–20, 2026", detail:"Voted to confirm Daniel Domenico (10th Circuit, 51–46, roll call 263), Anna St. John (5th Circuit, 52–46, roll call 265) and Richard Bennett (S.D. Texas, 49–43, roll call 272).", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00265.htm"},
      {name:"Resolution honoring Fiona the hippo (S.Res. 967)", stance:"action", date:"Nov 20, 2026", detail:"Sponsored a resolution honoring the Cincinnati Zoo hippo, who died Nov 19; the Senate agreed to it by unanimous consent.", src:"https://www.moreno.senate.gov/about/legislation-and-voting-record/"},
      {name:"Elected NRSC chairman", stance:"action", date:"Nov 10, 2026", detail:"Elected to chair the National Republican Senatorial Committee for the 2028 cycle: \"I am honored my colleagues elected me to chair the NRSC for the 2028 cycle.\" Also said, \"Senate Democrats have been overrun by a wave of far-left extremists.\"", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-elected-nrsc-chairman/"},
      {name:"Permitting overhaul advances (Bipartisan American Affordability and Jobs Act)", stance:"for", date:"Nov 9, 2026", detail:"Voted yes as the Senate invoked cloture, 73–25, to take up the Capito–Heinrich permitting and data-center ratepayer bill (roll call 257, on H.R. 2347). He voted yes again as the Senate passed it 62–33 on Nov 19, 2026 (roll call 270); it returns to the House.", src:"https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00270.htm"},
      {name:"Lame-duck legislative push", stance:"action", date:"Nov 5, 2026", detail:"Urged Republicans to pass their priorities before Democrats take control in January: \"We can work on Mondays. We can work on Fridays. We can work on weekends.\"", src:"https://www.washingtonsun.com/congress/republicans-lame-duck-funding-government-debt-ceiling"},
      {name:"Open letter to Chillicothe Mayor Luke Feeney", stance:"action", date:"Oct 31, 2026", detail:"Criticized Feeney's criticism of Sen. Husted over the Chillicothe paper mill closure (\"What I will not accept is cheap political stunts and petty attacks\") and said a buyer his and Husted's offices recruited has restored 210 of the 862 jobs lost.", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-blasts-chillicothe-mayor-for-cheap-political-attacks/"},
      {name:"Congratulated Brown and Acton", stance:"action", date:"Nov 3, 2026", detail:"Posted on X: \"Congratulations to @SherrodBrown and @amyactonoh on their victories this evening. I will work with anyone who focuses on making the lives of Americans better, growing our middle class, keeping our communities safe, and helping make life more affordable for the people of Ohio.\"", src:"https://x.com/berniemoreno/status/2117837857708503431"},
      {name:"Letter to Columbus Mayor Ginther on Ghana nursing partnership", stance:"action", date:"Oct 28, 2026", detail:"Said $225,000 the city directed toward the Ghana–Columbus nursing partnership should go to Ohio nursing students: \"You were elected to serve the citizens of Columbus, not the citizens of Ghana.\" Ginther called the claims \"misleading clickbait\"; the city said the $225,000 is an annual grant to Greater Columbus Sister Cities International, not funding for the nurse program.", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-slams-columbus-mayor-for-supporting-ghanaian-nurses-over-american-workers/"},
      {name:"Trump Accounts expansion", stance:"for", date:"Oct 20, 2026", detail:"Said he will lead a Senate effort to expand Trump Account eligibility to all Americans under 40 (no bill number yet).", src:"https://www.moreno.senate.gov/newsroom/press-releases/moreno-statement-on-expansion-of-trump-account-eligibility-and-plans-for-senate-bill/"},
      {name:"RECLAIM Act (data-center incentives)", stance:"for", date:"Oct 15, 2026", detail:"Introduced a bill placing a 100% federal excise tax on state or local grants and tax breaks that large tech companies use for data centers, and barring federal subsidies for them: \"Taxpayers will not subsidize data centers, period.\"", src:"https://www.moreno.senate.gov/newsroom/press-releases/new-moreno-bill-targets-incentives-for-data-centers-with-one-hundred-percent-federal-tax/"},
      {name:"Exclusive Citizenship Act (S.3283)", stance:"for", date:"Dec 2025", detail:"Introduced a bill requiring dual citizens to renounce their other citizenship.", src:"https://www.congress.gov/bill/119th-congress/senate-bill/3283"},
      {name:"Chillicothe paper mill closure delay", stance:"action", date:"Apr 2025", detail:"Negotiated a one-year pause in the mill's closure with H.I.G. Capital.", src:"https://abc6onyourside.com/news/local/chillicothe-paper-mill-closure-paused-senator-bernie-moreno-intervention-pixelle-specialty-solutions-ohio-hig-capital"},
    ],
    controversies: [
      {title:"Dealership wage-theft and discrimination suits", date:"2023–2024", sev:"mid", body:"His dealerships settled more than a dozen wage-theft suits; a judge rebuked him for shredding documents potentially related to one case.", outcome:"Settled, including over $400,000 to two former employees.", src:"https://www.businessinsider.com/bernie-moreno-ohio-shredded-documents-employee-massachusetts-lawsuit-2024-1"},
      {title:"Adult-website account", date:"2024", sev:"low", body:"AP reported a 2008 adult-website profile created with his email address.", outcome:"His lawyer said a former intern created it as a prank; no further findings.", src:"https://apnews.com/article/ohio-senate-election-2024-bernie-moreno-09e34f6331708c192c89d7c1727c2458"},
      {title:"MBA claim in bio", date:"2024", sev:"low", body:"A Cleveland Foundation bio and an application said he held an MBA; he does not.", outcome:"Campaign blamed a staff mistake.", src:"https://ohiocapitaljournal.com/2024/09/11/ohio-us-senate-candidate-bernie-moreno-doesnt-hold-an-mba-but-bio-and-application-claimed-he-does/"},
      {title:"AI-generated images in Colombia memo", date:"2025", sev:"low", body:"Gave President Trump a memo urging sanctions on Colombian President Gustavo Petro that included AI-generated images of Petro and Nicolás Maduro in prison uniforms.", outcome:"No formal action.", src:"https://www.nbcnews.com/politics/donald-trump/trump-colombia-bernie-moreno-fake-image-petro-rcna243142"},
    ],
    career: [
      {year:"2026", event:"Elected NRSC chairman", detail:"For the 2028 cycle (Nov 10, 2026)"},
      {year:"2005", event:"Buys first Ohio dealership", detail:"North Olmsted Mercedes-Benz"},
      {year:"2019", event:"Sells 7 franchises for blockchain venture", detail:"Ownum"},
      {year:"2021", event:"First Senate bid", detail:"Dropped out Feb 2022"},
      {year:"2025", event:"U.S. Senator", detail:"Senior senator after JD Vance became VP"},
    ],
    money: {
      note: "Senate campaign filings are public at the FEC.",
      figures: [{label:"Crypto-industry spending backing his 2024 race", value:"$40M+", src:"https://www.wired.com/story/sec-is-giving-up-biggest-crypto-lawsuits/"}],
      filings: [{label:"FEC candidate search", url:"https://www.fec.gov/data/candidates/?q=Bernie%20Moreno"}]
    },
    endorsements: [{name:"Donald Trump", detail:"Endorsed Dec 2023 ahead of the GOP primary", src:"https://www.13abc.com/2023/12/20/cleveland-businessman-bernie-moreno-lands-trump-endorsement-ohios-us-senate-gop-primary"}],
    links: [
      {label:"Senate office", url:"https://www.moreno.senate.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Bernie_Moreno"},
      {label:"FEC filings", url:"https://www.fec.gov/data/candidates/?q=Bernie%20Moreno"},
    ]
  },

  "dave yost": {
    name: "Dave Yost", initials: "DY", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Former Ohio Attorney General (2019–2026)",
    since: "Resigned Jun 7, 2026",
    status: "Not on the 2026 ballot. Dropped his governor bid in May 2025; resigned as AG in June 2026 to join Alliance Defending Freedom. Andy Wilson is interim AG; Democrat John Kulewicz won the Nov 3, 2026 AG election (certified Dec 4, 2026) and takes office in January 2027.",
    born: "1956-12-22", birthplace: "",
    education: "B.A. Journalism, Ohio State University; J.D., Capital University Law School",
    bio: "Former Columbus Citizen-Journal reporter who became Delaware County auditor and prosecutor, two-term state auditor and Ohio's 51st attorney general. As AG he sued to stop HB 6 nuclear-bailout fees, sued Norfolk Southern over East Palestine, and brought state charges in the HB 6 bribery case. He ran for governor in 2025 but withdrew after the state GOP endorsed Vivek Ramaswamy, then resigned in June 2026.",
    elections: [
      {year:"2022", race:"Attorney General", result:"won", detail:"60.1% over Jeffrey Crossman", src:"https://www.ohiosos.gov/elections/election-results-and-data/2022-official-election-results/"},
      {year:"2018", race:"Attorney General", result:"won", detail:"52.2% over Steve Dettelbach", src:"https://www.ohiosos.gov/elections/election-results-and-data/2018-official-elections-results/"},
      {year:"2014", race:"Auditor of State", result:"won", detail:"57.0% over John Patrick Carney", src:"https://ballotpedia.org/Dave_Yost"},
      {year:"2010", race:"Auditor of State", result:"won", detail:"50.2% over David Pepper", src:"https://ballotpedia.org/Dave_Yost"},
    ],
    record: [
      {name:"Lawsuit to block HB 6 bailout fees", stance:"action", date:"Sep 2020", detail:"Sued to stop the nuclear-bailout charges on customer bills.", src:"https://www.ohioattorneygeneral.gov/Media/News-Releases/September-2021/AG-Yost-Has-Spent-Past-Year-Eradicating-Corrupt-HB"},
      {name:"Norfolk Southern lawsuit", stance:"action", date:"2023", detail:"Filed a 58-count civil suit over the East Palestine derailment.", src:"https://ohiocapitaljournal.com/briefs/ohio-attorney-general-yost-sues-norfolk-southern-over-east-palestine-train-derailment/"},
      {name:"Six-week abortion ban", stance:"for", date:"Jun 2022", detail:"Moved to lift the injunction on the ban after Dobbs.", src:"https://www.news5cleveland.com/news/politics/ohio-politics/ohio-ag-files-motion-to-dissolve-injunction-on-six-week-abortion-ban-bill"},
      {name:"Nitrogen-gas executions", stance:"for", date:"2024", detail:"Backed adding nitrogen gas as an execution method.", src:"https://www.clickondetroit.com/news/national/2024/01/30/ohio-could-begin-nitrogen-gas-executions-under-bill-backed-by-states-republican-attorney-general/"},
    ],
    controversies: [
      {title:"Questioned 10-year-old rape victim report", date:"Jul 2022", sev:"low", body:"Said it was \"more likely that this is a fabrication\" that a 10-year-old Ohio rape victim traveled to Indiana for an abortion.", outcome:"The report was confirmed and a suspect arrested the next day; he rejected calls to resign.", src:"https://web.archive.org/web/20220713224420/https://www.washingtonpost.com/politics/2022/07/13/abortion-girl-rape-victim-arrest-ohio/"},
      {title:"HB 6 trial texts", date:"2023", sev:"low", body:"Texts in the HB 6 corruption trial showed a lobbyist saying Yost privately viewed the bailout as a bad bill but didn't oppose it publicly because of FirstEnergy support.", outcome:"No allegation of wrongdoing. He later gave a $10,000 contribution traced to FirstEnergy-linked money to charity, and in 2024 declined to explain his role, citing pending cases.", src:"https://ohiocapitaljournal.com/2023/02/03/corruption-trial-texts-oh-ag-yost-didnt-speak-out-against-bailout-because-of-utility-support/"},
    ],
    career: [
      {year:"1999", event:"Delaware County Auditor", detail:"Appointed"},
      {year:"2003", event:"Delaware County Prosecutor", detail:""},
      {year:"2011", event:"Ohio Auditor of State", detail:"2011–2019"},
      {year:"2019", event:"Ohio Attorney General", detail:"2019–2026"},
      {year:"2025", event:"Runs for governor, then withdraws", detail:"Jan–May 2025"},
      {year:"2026", event:"Resigns as AG", detail:"Effective Jun 7, 2026"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Dave_Yost"},
      {label:"Drops governor bid (WOUB)", url:"https://woub.org/2025/05/16/dave-yost-suspends-run-republican-nomination-ohio-governor/"},
      {label:"Resignation (WHIZ)", url:"https://www.whiznews.com/gov-mike-dewine-accepts-resignation-from-attorney-general-dave-yost/"},
    ]
  },

  "sharon kennedy": {
    name: "Sharon L. Kennedy", initials: "SK", party: "R", partyLabel: "Republican",
    level: "State", cat: "judicial", state: "Ohio", office: "Chief Justice, Supreme Court of Ohio",
    since: "Jan 1, 2023",
    status: "Not on the 2026 ballot. Chief justice term runs through 2028.",
    born: "1962-03-15", birthplace: "Hamilton County, Ohio",
    education: "B.A., University of Cincinnati School of Social Work (1984); J.D., University of Cincinnati College of Law (1991)",
    bio: "Former Hamilton, Ohio police officer who became a Butler County domestic-relations judge, then joined the Ohio Supreme Court in 2012. Elected chief justice in 2022 over Democrat Jennifer Brunner, she leads a Republican-majority court (6–1, becoming 5–2 in January 2027 after Democrats won both Supreme Court races on Nov 3, 2026). A Federalist Society member since 2012.",
    elections: [
      {year:"2022", race:"Chief Justice", result:"won", detail:"56.1% over Jennifer Brunner (43.9%)", src:"https://www.wvxu.org/2022-11-08/sharon-kennedy-wins-race-for-ohio-supreme-court-chief-justice-gop-justices-win-re-election-bids"},
      {year:"2012", race:"Ohio Supreme Court", result:"won", detail:"57.0% over incumbent Democrat Yvette McGee Brown", src:"https://ballotpedia.org/Sharon_Kennedy"},
    ],
    record: [
      {name:"State v. Kincaid", stance:"ruling", date:"Nov 17, 2026", detail:"Wrote the 6–1 majority holding that a Meigs County deputy unconstitutionally prolonged a traffic stop for a canine sniff: \"prolonging a traffic stop to ensure officer safety before conducting a canine sniff is unconstitutional.\" Justice Shanahan dissented.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1117/241184.asp"},
      {name:"Column on jail veteran-screening law", stance:"action", date:"Nov 5, 2026", detail:"Wrote on a state law effective Sept 23, 2026 requiring jails to check inmates' veteran status within three days of booking through the VA's Veterans Reentry Search Service: \"I urge every judge in Ohio to understand what verified veteran status data can mean for their docket.\"", src:"https://www.courtnewsohio.gov/happening/2026/Veterans_110526.asp"},
      {name:"Ohio High School Athletic Assn. v. Fifth Dist. Court of Appeals", stance:"ruling", date:"Nov 5, 2026", detail:"Joined the decision dismissing the Ohio High School Athletic Association's challenge to an appeals court order letting Massillon's Feister brothers play the rest of the season.", src:"https://www.supremecourt.ohio.gov/rod/docs/pdf/0/2026/2026-Ohio-4393.pdf"},
      {name:"Estate of Price v. Kidney Care Specialists", stance:"ruling", date:"Nov 2, 2026", detail:"Joined Justice Deters' 7–0 majority holding that a trial court must weigh all of a prospective juror's answers on a for-cause challenge, overruling two earlier precedents but affirming the verdict.", src:"https://courtnewsohio.gov/cases/2026/SCO/1102/241373.asp"},
      {name:"A.A. v. S.P.", stance:"ruling", date:"Oct 28, 2026", detail:"Joined the majority holding that a party to a civil stalking protection order must first file objections in the trial court before raising errors on appeal, and joined Justice Brunner's concurrence calling for forms that warn parties of that consequence.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1028/251374_251563.asp"},
      {name:"State v. Dowell", stance:"ruling", date:"Oct 21, 2026", detail:"Wrote the 6–1 majority holding that a person who resists an emergency mental-health commitment can be charged with obstructing official business even without proof of an illegal act; Justice Brunner dissented.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1021/251103_251210.asp"},
    ],
    controversies: [
      {title:"Redistricting remarks to GOP group", date:"Mar 2022", sev:"low", body:"While redistricting cases were pending, told a Republican audience that redistricting was \"the fight of our life\" and criticized parties to the cases, prompting ethics questions.", outcome:"No disciplinary action reported.", src:"https://spectrumnews1.com/oh/columbus/news/2022/03/15/legal-analyst-discusses-ohio-justice-kennedy-s-redistricting-comments"},
    ],
    career: [
      {year:"1985", event:"Police officer, Hamilton, Ohio", detail:"1985–1989"},
      {year:"1999", event:"Butler County Common Pleas Judge", detail:"Domestic Relations, 1999–2012"},
      {year:"2012", event:"Ohio Supreme Court Justice", detail:"2012–2022"},
      {year:"2023", event:"Chief Justice", detail:"Elected 2022"},
    ],
    money: {
      note: "Judicial campaign reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Sharon_Kennedy"},
      {label:"Supreme Court of Ohio", url:"https://www.supremecourt.ohio.gov"},
    ]
  },

  "jennifer brunner": {
    name: "Jennifer Brunner", initials: "JB", party: "D", partyLabel: "Democrat",
    level: "State", cat: "judicial", state: "Ohio", office: "Justice, Supreme Court of Ohio",
    since: "Jan 2, 2021",
    status: "Re-elected Nov 3, 2026, over Colleen O'Donnell (R), 51.4%–48.6% (unofficial count; results certified Dec 4, 2026). She will be one of two Democrats on a 5–2 Republican court once Marilyn Zayas takes office in January 2027.",
    born: "1957-02-05", birthplace: "Springfield, Ohio",
    education: "B.A., Miami University (1978); J.D., Capital University Law School (1982)",
    bio: "Election lawyer who served as Ohio Secretary of State from 2007 to 2011, then as a Tenth District appeals judge before winning a Supreme Court seat in 2020. Lost the 2022 chief justice race to Sharon Kennedy. She sued to remove party labels from Ohio Supreme Court ballots, arguing they conflict with judicial ethics rules; a federal judge ruled against her in October 2026.",
    elections: [
      {year:"2026", race:"Ohio Supreme Court", result:"won", detail:"51.4% over Colleen O'Donnell (48.6%); unofficial count reported Nov 4; results certified Dec 4, 2026", src:"https://www.yahoo.com/news/politics/articles/democratic-candidates-jennifer-brunner-marilyn-222656700.html"},
      {year:"2022", race:"Chief Justice", result:"lost", detail:"43.9% to Sharon Kennedy's 56.1%", src:"https://www.wvxu.org/2022-11-08/sharon-kennedy-wins-race-for-ohio-supreme-court-chief-justice-gop-justices-win-re-election-bids"},
      {year:"2020", race:"Ohio Supreme Court", result:"won", detail:"55.3% over incumbent Judith French", src:"https://ballotpedia.org/Jennifer_Brunner"},
      {year:"2010", race:"U.S. Senate — Democratic primary", result:"lost", detail:"45% to Lee Fisher's 55%", src:"https://ballotpedia.org/Jennifer_Brunner"},
      {year:"2006", race:"Ohio Secretary of State", result:"won", detail:"55.0% over Greg Hartmann", src:"https://ballotpedia.org/Jennifer_Brunner"},
    ],
    record: [
      {name:"Comments on the court's new lineup", stance:"action", date:"Dec 4, 2026", detail:"In an interview about joining Justice-elect Marilyn Zayas as the court's two Democrats in January, said she expects possible review of home rule, due process and longstanding precedent, and plans to share dissent-writing duties: \"I think what the voters did was to say we think that a court should look more diverse.\"", src:"https://www.yahoo.com/news/politics/articles/ohio-supreme-courts-2-democratic-034101562.html"},
      {name:"State v. Kincaid", stance:"ruling", date:"Nov 17, 2026", detail:"Joined Chief Justice Kennedy's 6–1 majority holding that officer safety does not justify prolonging a traffic stop to conduct a canine sniff, so the evidence must be suppressed. Justice Shanahan dissented.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1117/241184.asp"},
      {name:"Ohio High School Athletic Assn. v. Fifth Dist. Court of Appeals (concurrence)", stance:"ruling", date:"Nov 5, 2026", detail:"Concurred in dismissing the OHSAA's challenge to an appeals court order letting Massillon's Feister brothers play, writing that \"the only issue before this court is whether the Fifth District had jurisdiction to issue the injunction.\"", src:"https://www.supremecourt.ohio.gov/rod/docs/pdf/0/2026/2026-Ohio-4393.pdf"},
      {name:"Estate of Price v. Kidney Care Specialists", stance:"ruling", date:"Nov 2, 2026", detail:"Concurred in judgment only in the 7–0 ruling on disqualifying jurors for cause; the majority, by Justice Deters, overruled two earlier precedents.", src:"https://courtnewsohio.gov/cases/2026/SCO/1102/241373.asp"},
      {name:"A.A. v. S.P. (concurrence)", stance:"ruling", date:"Oct 28, 2026", detail:"Joined the majority and wrote a concurrence, joined by Chief Justice Kennedy, saying protection-order forms should \"include a conspicuous notice regarding the potential consequences of a party's failure to file objections.\"", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1028/251374_251563.asp"},
      {name:"Lawsuit against judicial party labels", stance:"action", date:"Nov 2023 – Oct 2026", detail:"Sued to remove party labels from Supreme Court and appeals court ballots under the 2021 law. On Oct 14, 2026, U.S. District Judge Benita Pearson ruled for the state, finding Brunner had not shown the law violates the First or Fifth Amendments or equal protection. As of Oct 27, Brunner had not said whether she will appeal (Signal Ohio).", src:"https://www.wfmj.com/news/local-news/judge-rejects-bid-to-take-political-party-tags-off-ohio-judicial-ballots/article_b47f437f-17ce-4fb4-b948-6169eb5ed743.html"},
      {name:"State v. Dowell (dissent)", stance:"ruling", date:"Oct 21, 2026", detail:"Lone dissent from the 6–1 ruling that resisting an emergency mental-health commitment can be charged as obstructing official business.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1021/251103_251210.asp"},
    ],
    controversies: [
      {title:"2008 election rulings as Secretary of State", date:"2008", sev:"low", body:"Republicans challenged her handling of voter-registration mismatches and absentee ballots.", outcome:"The U.S. Supreme Court sided with her on registration mismatches; courts upheld her absentee-ballot order.", src:"https://ballotpedia.org/Jennifer_Brunner"},
    ],
    career: [
      {year:"2000", event:"Franklin County Common Pleas Judge", detail:"2000–2005"},
      {year:"2007", event:"Ohio Secretary of State", detail:"2007–2011"},
      {year:"2015", event:"Tenth District Court of Appeals", detail:"2015–2020"},
      {year:"2021", event:"Ohio Supreme Court Justice", detail:"Elected 2020"},
    ],
    money: {
      note: "Judicial campaign reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [
      {name:"Judge4Yourself bar ratings", detail:"Cleveland Metropolitan Bar Assn.: Excellent; Cuyahoga Criminal Defense Lawyers Assn.: Excellent; Norman S. Minor Bar Assn.: Excellent (updated Oct 16, 2026)", src:"https://www.judge4yourself.com/judicial-candidate-ratings/"},
    ],
    links: [
      {label:"Ballotpedia", url:"https://ballotpedia.org/Jennifer_Brunner"},
      {label:"Party-label lawsuit (WOSU)", url:"https://www.wosu.org/politics-government/2023-11-08/ohio-supreme-court-justice-sues-to-remove-partisan-labels-from-judicial-races"},
      {label:"2026 primary recap (Vorys)", url:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
    ]
  },

  "pat fischer": {
    name: "Pat Fischer", initials: "PF", party: "R", partyLabel: "Republican",
    level: "State", cat: "judicial", state: "Ohio", office: "Justice, Supreme Court of Ohio",
    since: "Jan 1, 2017",
    status: "Not on the 2026 ballot. Dropped his bid to challenge Brunner in August 2025 after the GOP screening panel passed him over. Current term runs through 2028.",
    born: "1957-12-30", birthplace: "Covington, Kentucky",
    education: "Harvard University (undergraduate and law degrees)",
    bio: "Cincinnati lawyer and former president of both the Cincinnati and Ohio State bar associations who served on the First District Court of Appeals before joining the Supreme Court in 2017. He launched a 2026 bid for Jennifer Brunner's seat in May 2025, then withdrew in August 2025 when a state GOP panel recommended a different candidate.",
    elections: [
      {year:"2022", race:"Ohio Supreme Court", result:"won", detail:"56.9% over Democrat Terri Jamison", src:"https://ballotpedia.org/Pat_Fischer"},
      {year:"2016", race:"Ohio Supreme Court", result:"won", detail:"50.3% over Democrat John P. O'Donnell", src:"https://ballotpedia.org/Pat_Fischer"},
    ],
    record: [
      {name:"State v. Kincaid", stance:"ruling", date:"Nov 17, 2026", detail:"Joined Chief Justice Kennedy's 6–1 majority holding that officer safety does not justify prolonging a traffic stop to conduct a canine sniff, so the evidence must be suppressed. Justice Shanahan dissented.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1117/241184.asp"},
      {name:"Ohio High School Athletic Assn. v. Fifth Dist. Court of Appeals", stance:"ruling", date:"Nov 5, 2026", detail:"Joined the decision dismissing the Ohio High School Athletic Association's challenge to an appeals court order letting Massillon's Feister brothers play the rest of the season.", src:"https://www.supremecourt.ohio.gov/rod/docs/pdf/0/2026/2026-Ohio-4393.pdf"},
      {name:"Estate of Price v. Kidney Care Specialists", stance:"ruling", date:"Nov 2, 2026", detail:"Joined Justice Deters' 7–0 majority holding that a trial court must weigh all of a prospective juror's answers on a for-cause challenge, overruling two earlier precedents but affirming the verdict.", src:"https://courtnewsohio.gov/cases/2026/SCO/1102/241373.asp"},
      {name:"O'Malley v. Laborers' Local 860", stance:"ruling", date:"Oct 27, 2026", detail:"Wrote the unanimous opinion holding that the Cuyahoga County Juvenile Court's disputes with its union under two bargaining agreements must go to arbitration.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1027/241369.asp"},
      {name:"A.A. v. S.P. (partial dissent)", stance:"ruling", date:"Oct 28, 2026", detail:"Concurred in part and dissented in part, arguing the appeals court lacked jurisdiction without trial-court objections and would have dismissed the appeal.", src:"https://www.courtnewsohio.gov/cases/2026/SCO/1028/251374_251563.asp"},
      {name:"Upheld Ohio's death penalty law", stance:"ruling", date:"Apr 2018", detail:"Joined the majority rejecting a challenge to Ohio's capital sentencing law.", src:"https://www.wcpo.com/news/state/state-ohio/ohio-supreme-court-rejects-challenge-to-states-death-penalty-law"},
    ],
    controversies: [
      {title:"Bid to unseat a colleague", date:"2025", sev:"low", body:"Announced a run against fellow Justice Jennifer Brunner rather than for his own seat, an unusual move criticized as partisan.", outcome:"Withdrew in August 2025 after the GOP screening panel recommended Ron Lewis.", src:"https://signalakron.org/fischer-drops-out-of-2026-ohio-supreme-court-election/"},
    ],
    career: [
      {year:"2006", event:"President, Cincinnati Bar Association", detail:"2006–2007"},
      {year:"2010", event:"First District Court of Appeals", detail:"2010–2016"},
      {year:"2012", event:"President, Ohio State Bar Association", detail:"2012–2013"},
      {year:"2017", event:"Ohio Supreme Court Justice", detail:"Re-elected 2022"},
      {year:"2025", event:"Launches, then drops, 2026 bid vs. Brunner", detail:"May–Aug 2025"},
    ],
    money: {
      note: "Judicial campaign reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Supreme Court bio", url:"https://www.supremecourt.ohio.gov/courts/judicial-system/supreme-court-of-ohio/justices-overview/patrick-fischer/"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Pat_Fischer"},
      {label:"Drops out (Signal Akron)", url:"https://signalakron.org/fischer-drops-out-of-2026-ohio-supreme-court-election/"},
    ]
  },

  "keith faber": {
    name: "Keith Faber", initials: "KF", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Ohio Auditor of State",
    since: "Jan 2019",
    status: "Lost the 2026 Attorney General race to John Kulewicz (D), 49.7% to 50.3% (unofficial count, Nov 3, 2026; results certified by Secretary of State Frank LaRose Dec 4, 2026); conceded Nov 4. Remains Auditor of State until his term ends in January 2027, then plans to return to private law practice.",
    born: "1966-01-19", birthplace: "Troy, Missouri",
    education: "B.A., Oakland University; J.D., Ohio State University",
    bio: "Celina attorney who served in the Ohio House and Senate, including four years as Senate President (2013–2016), before winning election as state auditor in 2018. Term-limited as auditor, he won the 2026 Republican nomination for attorney general. In June 2026 he publicly opposed Gov. DeWine's call to abolish the death penalty.",
    elections: [
      {year:"2026", race:"Attorney General", result:"lost", detail:"49.7% (2,256,710) to John Kulewicz's 50.3% (2,285,117), unofficial; conceded Nov 4", src:"https://www.wfmj.com/news/local-news/john-kulewicz-to-serve-as-next-ohio-attorney-general/article_bf8755e4-ebc8-4e48-a485-3164c81aee85.html"},
      {year:"2026", race:"Attorney General — GOP primary", result:"won", detail:"Faces Democrat John Kulewicz Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2022", race:"Auditor of State", result:"won", detail:"58.8% over Tyler Sappington", src:"https://www.ohiosos.gov/elections/election-results-and-data/2022-official-election-results/"},
      {year:"2018", race:"Auditor of State", result:"won", detail:"49.7% over Zack Space (46.3%)", src:"https://www.ohiosos.gov/elections/election-results-and-data/2018-official-elections-results/"},
    ],
    record: [
      {name:"Plans after attorney general loss", stance:"action", date:"Nov 6, 2026", detail:"Said he will finish his term as auditor, help Auditor-elect Frank LaRose prepare to take over, and then return to his Mercer County law firm: \"Unfortunately, we weren't successful. And that means we've got to look at other options.\"", src:"https://www.wcsmradio.com/index.php/news/84546/15/Faber-Thanks-Local-Voters-Plans-Return-to-Law-Practice-After-Attorney-General-Loss"},
      {name:"Concedes attorney general race", stance:"action", date:"Nov 4, 2026", detail:"Said in a social media post that he called Kulewicz to wish him well and expects him to be the next attorney general \"unless there is some unusual vote pattern in the provisional and UCAVA voters.\"", src:"https://www.whio.com/news/local/election-2026-keith-faber-concedes-tight-race-ohio-attorney-general/3CJYZWRIMNEHPFIGG463GOKFLU/"},
      {name:"Attorney general race positions", stance:"action", date:"Oct 30, 2026", detail:"Said of the FirstEnergy House Bill 6 case, \"We're going to prosecute that case\"; said it is \"key\" that local police cooperate with federal immigration enforcement; backs multistate lawsuits when federal actions threaten Ohio's sovereignty.", src:"https://www.yahoo.com/news/politics/articles/race-ohio-attorney-general-pits-074509628.html"},
      {name:"Response to cyberattack on Auditor's office", stance:"action", date:"Oct 25, 2026", detail:"The office took its web server and online accounts offline after an attack from overseas; state and federal law enforcement are investigating. Faber said it \"was not ransomware,\" no data was lost thanks to backups, and there is no evidence Ohioans' financial information was accessed.", src:"https://abc6onyourside.com/news/local/ohio-auditors-office-investigates-after-it-was-hit-by-an-overseas-cyberattack-crime-hacker-hack-hacking-tech-today-now"},
      {name:"Attorney general debate positions", stance:"action", date:"Oct 19, 2026", detail:"At the Youngstown State debate: \"I support capital punishment,\" saying it must be carried out fairly and transparently while it is law; said the FirstEnergy prosecution will go forward at the January retrial.", src:"https://www.tribtoday.com/news/local-news/2026/10/attorney-general-candidates-debate-on-ysu-campus/"},
      {name:"Flock camera safeguards", stance:"action", date:"Oct 2026", detail:"Proposes treating Flock license-plate camera databases like other police databases, with defined penalties for misuse, and requiring a warrant to use them to track a suspect.", src:"https://www.daytondailynews.com/local/election-2026-ohio-auditor-columbus-area-councilman-vie-to-become-state-attorney-general/article_49d4f813-92ca-5e79-a224-9aef91b5d95d.html"},
      {name:"Ohio Medicaid performance audit", stance:"action", date:"Oct 15, 2026", detail:"His office's audit of the Department of Medicaid's Next Generation initiative found no current strategic or operational plans and more than $145 million in unplanned expenses in a sample of contracts.", src:"https://highlandcountypress.com/news/audit-nonexistent-strategic-planning-culture-compliance-hampering-improvements-ohio-department"},
      {name:"Opposes abolishing the death penalty", stance:"against", date:"Jun 2026", detail:"Rejected Gov. DeWine's call to end capital punishment.", src:"https://www.dailysignal.com/2026/06/19/dewines-stance-death-penalty/"},
    ],
    controversies: [
      {title:"Tax-delinquency penalties", date:"2018", sev:"low", body:"An AP investigation found Faber and his businesses incurred property-tax delinquency penalties from 2008 to 2015 — after his campaign attacked his opponent over late taxes.", outcome:"His bookkeeper took responsibility; he won the race.", src:"https://www.wcpo.com/news/government/elections-local/tax-penalty-questions-swirl-in-race-for-ohio-auditor"},
    ],
    career: [
      {year:"2001", event:"Ohio House, 84th District", detail:"2001–2007"},
      {year:"2007", event:"Ohio Senate, 12th District", detail:"2007–2016"},
      {year:"2013", event:"Ohio Senate President", detail:"2013–2016"},
      {year:"2017", event:"Returns to Ohio House", detail:"2017–2018"},
      {year:"2019", event:"Ohio Auditor of State", detail:"Re-elected 2022"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Auditor's office", url:"https://ohioauditor.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Keith_Faber"},
      {label:"AG run announced (Dispatch)", url:"https://www.dispatch.com/story/news/politics/state/2025/01/27/republican-keith-faber-ohio-attorney-general/77969170007/"},
    ]
  },

  "robert sprague": {
    name: "Robert Sprague", initials: "RS", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Ohio Treasurer of State",
    since: "Jan 2019",
    status: "Lost the 2026 Secretary of State race to Allison Russo (D), 46.8% to 50.3% (unofficial count, Nov 3, 2026; results certified by Secretary of State Frank LaRose Dec 4, 2026); conceded election night. Remains Treasurer of State until his term ends in January 2027.",
    born: "1973-04-18", birthplace: "Findlay, Ohio",
    education: "B.S. Mechanical Engineering, Duke University; MBA, UNC Chapel Hill",
    bio: "Former Findlay city treasurer and auditor who served in the Ohio House from 2011 to 2018 before being elected state treasurer. Launched OhioCrypto.com, letting businesses pay some taxes in cryptocurrency (suspended after a 2019 AG opinion), and has opposed ESG investing. Briefly ran for governor in 2025 before switching to the Secretary of State race and endorsing Vivek Ramaswamy.",
    elections: [
      {year:"2026", race:"Secretary of State", result:"lost", detail:"46.8% (2,129,981) to Allison Russo's 50.3% (2,287,160); Libertarian Tom Pruss 2.9%. Unofficial; conceded", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Secretary of State — GOP primary", result:"won", detail:"Defeated Marcell Strbich; faces Democrat Allison Russo Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2022", race:"Treasurer of State", result:"won", detail:"58.6% over Scott Schertzer", src:"https://ballotpedia.org/Robert_Sprague"},
      {year:"2018", race:"Treasurer of State", result:"won", detail:"53.3% over Rob Richardson", src:"https://ballotpedia.org/Robert_Sprague"},
    ],
    record: [
      {name:"Concedes Secretary of State race", stance:"action", date:"Nov 3, 2026", detail:"Conceded to Allison Russo on election night; afterward declined to comment through a spokesman.", src:"https://signalohio.org/democrat-allison-russo-wins-ohio-secretary-of-state-election-2026-midterm/"},
      {name:"Comment on Ramaswamy ad", stance:"action", date:"Oct 22, 2026", detail:"Asked about the Ramaswamy ad featuring Amy Acton's mother: \"Ohio citizens are going to decide what's truthful and what's good and what is fair.\"", src:"https://wtov9.com/news/local/ohio-treasurer-sprague-weighs-on-ad-tied-to-ramaswamy-campaign-ohio-secretary-of-state-robert-sprague-vivek-ramaswamy-issue-3-photo-identification-election-security-wtov"},
      {name:"Secretary of State debate dispute", stance:"action", date:"Oct 23, 2026", detail:"Said he agreed to a Spectrum News debate that Allison Russo declined and called her explanation \"a cop out\"; Russo's campaign said the date conflicted and that Sprague had skipped other forums.", src:"https://www.yahoo.com/news/politics/articles/ohio-secretary-state-race-2026-075503651.html"},
      {name:"Secretary of State platform", stance:"action", date:"Oct 20, 2026", detail:"Proposes photo ID for mail ballots, citizenship checks at registration, ending drop boxes and a new office division to help voters get ID; supports State Issue 3 (voter photo ID amendment).", src:"https://signalohio.org/ohio-secretary-of-state-candidate-robert-sprague-wants-upfront-citizenship-checks-when-registering-november-election-2026/"},
      {name:"Comments on SB 5 and the 2020 election", stance:"action", date:"Oct 20, 2026", detail:"Called his 2011 vote for Senate Bill 5, the collective-bargaining law voters repealed, \"a mistake.\" Asked whether Joe Biden won in 2020, he first said \"I don't know what happened,\" then: \"Yes. I guess Joe Biden rightfully won.\"", src:"https://signalohio.org/ohio-secretary-of-state-candidate-robert-sprague-wants-upfront-citizenship-checks-when-registering-november-election-2026/"},
      {name:"OhioCrypto.com", stance:"action", date:"2018", detail:"Let businesses pay certain state taxes in cryptocurrency; suspended after a 2019 AG opinion said it needed Board of Deposit approval.", src:"https://ballotpedia.org/Robert_Sprague"},
      {name:"Anti-ESG letters to asset managers", stance:"action", date:"2023", detail:"Joined 21 state financial officers questioning asset managers' ESG practices.", src:"https://ballotpedia.org/States_send_letters_and_questionnaires_inquiring_about_ESG_at_firms_%282023%29"},
    ],
    controversies: [
      {title:"Double-taxation lawsuit", date:"2021–2022", sev:"low", body:"Community Legal Aid sued Sprague and the tax commissioner over withheld municipal income taxes.", outcome:"Dismissed by the Ohio Supreme Court in 2022.", src:"https://www.cleveland.com/news/2022/10/ohio-supreme-court-dismisses-lawsuit-claiming-the-state-illegally-double-taxes-some-residents.html"},
    ],
    career: [
      {year:"2011", event:"Ohio House, 83rd District", detail:"2011–2018"},
      {year:"2019", event:"Ohio Treasurer of State", detail:"Re-elected 2022"},
      {year:"2025", event:"Switches from governor to SOS race", detail:"Feb 5, 2025"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Treasurer's office", url:"https://www.tos.ohio.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Robert_Sprague"},
      {label:"Enters SOS race (Ohio Capital Journal)", url:"https://ohiocapitaljournal.com/briefs/ohio-republican-treasurer-robert-sprague-enters-2026-gop-primary-for-secretary-of-state/"},
    ]
  },

  "frank larose": {
    name: "Frank LaRose", initials: "FL", party: "R", partyLabel: "Republican",
    level: "State", state: "Ohio", office: "Ohio Secretary of State; Auditor of State-elect",
    since: "Jan 2019",
    status: "WON: Elected Ohio Auditor of State Nov 3, 2026, 50.8% to 49.2% over Annette Blackwell (D) (unofficial count; AP call; results certified Dec 4, 2026, with Assistant Secretary of State Kimberly Burns certifying this race). Takes office January 2027; remains Secretary of State until then.",
    born: "1979-04-18", birthplace: "Akron, Ohio",
    education: "B.S., Ohio State University",
    bio: "Army Special Forces (Green Beret) veteran with a Bronze Star from Iraq, who served in the Ohio Senate from 2011 to 2018 before becoming Ohio's chief elections officer. He championed the failed August 2023 Issue 1 to raise the threshold for constitutional amendments, finished third in the 2024 GOP Senate primary, and in 2025 referred more than 1,000 alleged voter-fraud cases to the Justice Department.",
    elections: [
      {year:"2026", race:"Auditor of State", result:"won", detail:"50.8% (2,310,105) to Annette Blackwell's 49.2% (2,237,955), a 72,150-vote margin; unofficial. The only Republican to win one of Ohio's five executive offices in 2026", src:"https://www.statenews.org/government-politics/2026-11-05/2026-election-in-ohio-delivered-close-races-surprise-endings-and-historic-results"},
      {year:"2026", race:"Auditor of State — GOP primary", result:"won", detail:"Faces Democrat Annette Blackwell Nov 3", src:"https://www.vorys.com/publication-ohio-2026-primary-election-recap"},
      {year:"2024", race:"U.S. Senate — GOP primary", result:"lost", detail:"Third with 16.7%, behind Bernie Moreno and Matt Dolan", src:"https://ballotpedia.org/Frank_LaRose"},
      {year:"2022", race:"Secretary of State", result:"won", detail:"59.3% over Chelsea Clark", src:"https://www.ohiosos.gov/elections/election-results-and-data/2022-official-election-results/"},
      {year:"2018", race:"Secretary of State", result:"won", detail:"About 51% over Kathleen Clyde", src:"https://www.ohiosos.gov/elections/election-results-and-data/2018-official-elections-results/"},
    ],
    record: [
      {name:"Certifies Nov. 3 general election", stance:"action", date:"Dec 4, 2026", detail:"Certified the official results of the Nov. 3 election after the canvass by Ohio's 88 county boards of elections; his office reported a record 4,745,127 voters, 59.2% of 8,018,054 registered. Assistant Secretary of State Kimberly Burns certified the auditor's race, in which LaRose was a candidate. LaRose said, \"Ohioans deserve to know that their elections are fair, accurate, and accountable\" and \"Election Night results are unofficial for a reason.\"", src:"https://www.ohiosos.gov/office/media-center/categories/press-releases/2026-12-04"},
      {name:"Response to uncounted Lucas County ballots", stance:"action", date:"Dec 1, 2026", detail:"After the Lucas County Board of Elections found 2,567 early in-person ballots left out of its certified totals, which reversed the Ohio House District 44 result, LaRose called the board's deficiencies \"wholly unacceptable,\" sent a bipartisan team from his office to the county, ordered a recount covering 10% of paper ballots instead of the usual 5%, and said accountability \"will start with new leadership.\" On Dec. 4 the board certified Democrat David Fournier the winner over Republican Rep. Ed Schimmel.", src:"https://www.wpxi.com/news/politics/ohio-county/KWRBC3NFOAZZNIRNUYFXKAAUEM/"},
      {name:"Declines to break board-of-elections ties on provisional ballots", stance:"action", date:"Nov 20, 2026", detail:"The Hamilton and Delaware county boards split 2-2 on whether to count provisional ballots from voters who moved between Ohio counties without updating their registration and voted at a polling place; Republican candidates' lawyers had asked six counties not to count them. LaRose wrote, \"Because I find that this matter is not suitable for a tie-vote determination, I will not issue a substantive decision\"; his office said counting them needs a 3-1 vote, so 740 Hamilton County ballots go uncounted unless a court orders otherwise. He called the group affected \"an exceedingly small group\" and said, \"You've got to follow the law.\" The League of Women Voters of Ohio criticized the decision. (The boards later reversed and counted the ballots; see Controversies.)", src:"https://www.yahoo.com/news/politics/articles/larose-says-cant-break-ties-220957833.html"},
      {name:"Response to Senate Bill 494 (auditor performance audits)", stance:"action", date:"Nov 20, 2026", detail:"SB 494, introduced Nov 18 by Sens. Andrew Brenner and George Lang, would let the auditor run performance audits of the governor's, secretary of state's, treasurer's and attorney general's offices, with the auditor's own office exempt. LaRose said the bill did not come from him but \"I'm very open to that,\" and of Russo, \"I would hope that she would welcome us.\" House Speaker Matt Huffman said, \"I'm trying to figure out exactly how that falls into the auditor's lane.\"", src:"https://www.statenews.org/government-politics/2026-11-20/auditor-elect-says-bill-giving-that-office-more-power-didnt-come-from-him-but-hes-open-to-that"},
      {name:"Proposes auditor review of voter rolls", stance:"action", date:"Nov 17, 2026", detail:"As auditor-elect, asked Republican legislative leaders for a bill letting the auditor's office check the voter rolls and flag inaccuracies: \"It is a huge task to maintain the accuracy of our voter rolls\" and \"I think having an outside validator to look at that and audit that would be useful.\" He said the secretary of state and county boards would still maintain the lists. Secretary of State-elect Allison Russo said it \"raises serious questions about conflicts of interest.\"", src:"https://signalohio.org/frank-larose-wants-some-oversight-of-ohio-voter-rolls-when-he-becomes-state-to-auditor/"},
      {name:"Lucas County elections board placed under top-level oversight", stance:"action", date:"Nov 6, 2026", detail:"Placed the Lucas County Board of Elections under Level 3 Administrative Oversight, the state's highest level, citing absentee ballots scanners could not read because of off-brand ink, a missed results promise (counting finished at 1:43 a.m.) and inadequate pre-election testing. The board must meet weekly with state election staff, submit a corrective-action plan and complete staff performance evaluations by Dec 11.", src:"https://www.yahoo.com/news/politics/articles/lucas-county-board-elections-placed-195101481.html"},
      {name:"Election Day monitoring", stance:"action", date:"Nov 3, 2026", detail:"His office monitored 8,834 precincts at 3,042 polling places; he reported no major problems in Ohio and noted results stay unofficial until the canvass, with an automatic recount for any race within a quarter percent.", src:"https://www.statenews.org/government-politics/2026-11-03/as-millions-cast-ballots-secretary-of-states-office-monitoring-election-activity-around-ohio"},
      {name:"Disputes Toledo extended-voting order", stance:"action", date:"Nov 3, 2026", detail:"After a bomb threat closed Toledo's Beverly Elementary polling site for nearly two hours, Lucas County Judge Ken Walz, ruling on an Ohio Democratic Party lawsuit, let voters cast sealed provisional ballots until 9:15 p.m. LaRose said, \"I very much disagree with this decision,\" and predicted \"the validity of those provisional ballots will end up being challenged.\"", src:"https://www.yahoo.com/news/politics/articles/larose-disputes-extended-voting-toledo-014242144.html"},
      {name:"Record turnout announced", stance:"action", date:"Nov 4, 2026", detail:"His office reported 4,658,250 unofficial ballots counted, above the 2022 governor's-race total of 4,134,877; he said, \"Ohio is the Gold Standard, and another record breaking election year is worth celebrating.\"", src:"https://spectrumnews1.com/oh/columbus/news/2026/11/05/unofficial-ballots-break-ohio-gubernatorial-voting-record"},
      {name:"Final early-voting weekend", stance:"action", date:"Oct 30, 2026", detail:"Said Ohio was breaking its midterm record for in-person early voting and urged voters to report problems to their county board of elections or his Election Integrity Unit.", src:"https://www.journal-news.com/local/ohio-sec-of-state-urges-patience-vigilance-during-last-weekend-of-early-voting/article_63b4968c-981a-5b0a-8fc3-f539678c7a17.html"},
      {name:"Referral of Field Forward Ohio", stance:"action", date:"Oct 27, 2026", detail:"Referred the voter-registration group Field Forward Ohio to local law enforcement and the U.S. Justice Department over registration forms delivered after Ohio's 10-day deadline (about 600 in Franklin County, plus forms in other counties), saying there could be charges or sanctions for the group. The group said the delay violated its own policies. No charges had been reported as of Nov 2.", src:"https://www.news5cleveland.com/news/politics/ohio-politics/ohio-sec-larose-refers-progressive-group-to-federal-law-enforcement"},
      {name:"Response to threat mailed to his office", stance:"action", date:"Oct 14, 2026", detail:"Postal inspectors intercepted a mailing with a white powdery substance addressed to his office; the FBI is handling it. He told county boards to stay alert and said, \"Voters can have absolute confidence that the election process remains safe and secure.\"", src:"https://www.ohiosos.gov/office/media-center/categories/press-releases/2026-10-14a"},
      {name:"August 2023 Issue 1 (60% threshold)", stance:"for", date:"Aug 2023", detail:"Campaigned for raising the vote needed to amend the constitution to 60%; voters rejected it in the August 2023 special election.", src:"https://news.ballotpedia.org/2023/08/09/ohio-voters-defeat-issue-1-in-special-election/"},
      {name:"Voter-fraud referrals to DOJ", stance:"action", date:"Nov 2025", detail:"Sent more than 1,000 alleged cases to the Trump Justice Department; many involved registration mismatches or clerical errors. Ohio's crime-statistics dashboard (Oct 2026) shows no more than 16 felony convictions (nine for illegal voting, seven for illegal registration) from the 1,200+ cases he has referred since 2019, out of more than 35 million ballots cast; the attorney general's office says the data may be incomplete (Ohio Capital Journal, Oct 26, 2026).", src:"https://ohiocapitaljournal.com/2025/11/06/ohio-secretary-of-state-sends-voter-fraud-allegations-to-trump-justice-department/"},
      {name:"Proof-of-citizenship to register", stance:"for", date:"Nov 2025", detail:"Endorsed a bill requiring documentary proof of citizenship.", src:"https://ohiocapitaljournal.com/2025/11/05/ohio-secretary-of-state-endorses-proof-of-citizenship-elections-bill-warns-rollout-will-take-time/"},
    ],
    controversies: [
      {title:"Named in federal suit over provisional ballots", date:"Nov 23, 2026", sev:"mid", body:"The Ohio Democratic Party and Ohio House candidate Jonathan Bradner sued Secretary of State LaRose, the Hamilton County Board of Elections and its members in federal court, asking that about 740 provisional ballots from voters who moved within Ohio without updating their registration be counted, after LaRose declined to break the board's 2-2 tie.", outcome:"On Nov 24 the Hamilton County board voted to count 739 of the ballots, and the Delaware County board also reversed and counted 587. Bradner won his race by 381 votes. The plaintiffs then voluntarily dismissed the federal case (Ohio Democratic Party v. LaRose, S.D. Ohio No. 2:26-cv-01707).", src:"https://www.democracydocket.com/cases/ohio-hamilton-county-provisional-ballots-challenge/"},
      {title:"2019 voter purge list errors", date:"2019", sev:"mid", body:"About 40,000 of roughly 235,000 registrations slated for removal were found to be in error after outside groups reviewed the list.", outcome:"Those voters were kept on the rolls.", src:"https://www.nytimes.com/2019/10/14/us/politics/ohio-voter-purge.html"},
      {title:"Issue 1 ballot language (2024)", date:"2024", sev:"mid", body:"As Ballot Board chair, LaRose oversaw summary language for the 2024 redistricting amendment that backers called misleading, and they sued.", outcome:"The Ohio Supreme Court ordered minor changes but let most of the wording stand; the amendment failed in November 2024.", src:"https://www.wvxu.org/2024-09-16/ohio-supreme-court-lets-stand-most-of-ballot-board-language-on-issue-1-in-lawsuit-over-wording"},
    ],
    career: [
      {year:"1998", event:"U.S. Army; later Green Beret", detail:"Bronze Star, Iraq"},
      {year:"2011", event:"Ohio Senate, 27th District", detail:"2011–2018"},
      {year:"2019", event:"Ohio Secretary of State", detail:"Re-elected 2022"},
      {year:"2024", event:"U.S. Senate primary", detail:"Third place"},
      {year:"2025", event:"Announces run for Auditor", detail:"Feb 6, 2025"},
    ],
    money: {
      note: "State campaign finance reports are searchable at the Ohio Secretary of State.",
      figures: [],
      filings: [{label:"Ohio SOS campaign finance search", url:"https://www.ohiosos.gov/campaign-finance/search/"}]
    },
    endorsements: [],
    links: [
      {label:"Secretary of State", url:"https://www.ohiosos.gov"},
      {label:"Ballotpedia", url:"https://ballotpedia.org/Frank_LaRose"},
      {label:"Auditor run (News 5)", url:"https://news5cleveland.com/news/state/ohio-elections-chief-frank-larose-will-run-for-state-auditor-in-2026"},
    ]
  },
};
