function add(id,claim,limit,cite,url,chart){
 records[id]={claim,limit,cite,links:[['Read the source',url]],chart}
}
const doi=code=>'https://doi.org/'+code
add('Land','Across 14 economies, researchers traced most of the rise in house prices after World War II to the rising price of land.',
 'The countries differed widely. This history alone can’t explain the rent on any one street.',
 'Knoll, Schularick and Steger, No Price Like Home, 2017. Abstract.',doi('10.1257/aer.20150501'))
add('Invent','US children whose parents were in the top 1% by income were ten times as likely to become inventors as children from families below the median.',
 'The gap remained among children with similar early maths scores. A patent shows one kind of invention. Plenty of ideas never get one.',
 'Bell and colleagues, Who Becomes an Inventor in America? November 2018 version, summary. Published in the Quarterly Journal of Economics, 2019.',
 'https://opportunityinsights.org/wp-content/uploads/2019/01/patents_paper.pdf')
add('Alaska','Since 1982, Alaska has paid a yearly cash dividend to almost everyone who has lived there a year. No strings. A study of 1982 to 2014 found it “had no effect on employment”. The share of Alaskans working part time went up 1.8 percentage points.',
 'The researchers compared Alaska with a combination of other states. Alaska pays once a year from a public fund. Residents must meet the residency rules in the next entry.',
 'Jones and Marinescu, American Economic Journal: Economic Policy, 2022, p. 315.',doi('10.1257/pol.20190299'))
add('School','In 36 Barcelona schools, children with greener school surroundings made greater gains in working memory over a year.',
 'The children already attended these schools. Differences in traffic pollution could explain part of the link.',
 'Dadvand and colleagues, PNAS, 2015. Abstract.',doi('10.1073/pnas.1503402112'))
add('Play','Teachers at schools with Playworks reported less bullying and a quicker return to lessons after recess.',
 'Researchers randomly assigned 29 schools that wanted the programme. These results come from teachers’ reports.',
 'Fortson and colleagues, Evaluation of Playworks, May 2013, executive summary.',
 'https://www.playworks.org/wp-content/uploads/2017/11/Mathematica-Study.pdf')
add('Green','People who moved to greener urban areas in Britain reported better mental health in each of the next three years than before they moved.',
 'People chose where to move. Other changes in their lives could have helped.',
 'Alcock and colleagues, Environmental Science & Technology, 2014. Abstract.',doi('10.1021/es403688w'))
add('Lots','In Philadelphia, people living near vacant lots that crews planted and tended reported feeling depressed less often than those near untouched lots.',
 'Researchers assigned groups of lots at random. The difference on a broader measure of poor mental health was less clear.',
 'South and colleagues, JAMA Network Open, 2018. Abstract.',doi('10.1001/jamanetworkopen.2018.0298'))
add('Make','US adults were more likely to say they made or performed art in 2022 than in 2017.',
 'The survey compares only activities it asked about in similar ways in both years.',
 'National Endowment for the Arts, By All Means, the Arts, August 2025, p. 3.',
 'https://www.arts.gov/sites/default/files/SPPA_Comprehensive_Report_FINAL.pdf',
 ['US adults who made or performed art',100,[['2017',31.9,'31.9%'],['2022',42.8,'42.8%']]])
add('Time','In a US survey, nearly a third of adults who wanted to see a particular show or exhibit but attended neither said time mattered most.',
 'The survey asked about attending an event. Making art at home can take a different kind of time.',
 'National Endowment for the Arts, When Going Gets Tough, January 2015, key findings from 2012.',
 'https://www.arts.gov/sites/default/files/when-going-gets-tough-revised2.pdf')
add('Headlines','In tests at Upworthy, readers clicked more often when a headline used more negative words.',
 'These were tests of headlines for one publisher. A click tells us little about what someone wanted from their day.',
 'Robertson and colleagues, Nature Human Behaviour, 2023.',doi('10.1038/s41562-023-01538-4'))
add('Feed','Twitter’s ranking showed people more posts hostile to political opponents than they saw with the newest posts first.',
 'People in the study said those posts made them feel worse about the other side. The study tested a particular feed.',
 'Milli and colleagues, PNAS Nexus, 2025.',doi('10.1093/pnasnexus/pgaf062'))
add('Ideas','Across a review of creative tasks, people who used AI scored better on average. Their ideas were also more alike.',
 'The tasks and tools varied. The authors combined 28 studies in this preprint.',
 'Holzner, Maier and Feuerriegel, Generative AI and Creativity, May 2025.','https://arxiv.org/abs/2505.17241v1')
const robotPDF='https://institute.bankofamerica.com/content/dam/transformation/physical-ai-part-2.pdf'
add('Ship','How many humanoid robots might factories ship in a year?',
 'Each point is one year of shipments worldwide. A robot shipped can sit in storage.',
 'BofA Global Research forecast, Bank of America Institute, 12 March 2026, exhibit 2.',robotPDF+'#page=2',
 ['Forecast · annual shipments worldwide',10000000,[['2026',90000,'90,000'],['2030',1200000,'1.2 million'],['2035',10000000,'10 million']]])
add('Stock','How many humanoid robots might be in use at once?',
 'These forecasts count robots in use at one time, including ones shipped in earlier years. BofA’s covers homes as well as workplaces. Citi’s comes from a different model for 2050 and may count differently.',
 'BofA Global Research forecast, Bank of America Institute, 12 March 2026: the drawing (exhibit 3) is on p. 2 and has no value labels; the figures are in the text on pp. 1 and 3. Citi Institute, Exec-X, August 2025, p. 22.',robotPDF+'#page=3',
 ['Forecasts · robots in use worldwide',3000000000,[['2040 · BofA',300000000,'300 million'],['2050 · Citi',648000000,'648 million'],['2060 · BofA',3000000000,'3 billion']]])
records.Stock.links=[['BofA report (figures on p. 3)',robotPDF+'#page=3'],['Citi Institute report (p. 22)','https://www.citigroup.com/rcs/citigpa/storage/public/Citi_Institute_Exec-X_Report.pdf']]
const cpq3='https://www.counterpointresearch.com/en/insights/global-humanoid-robot-shipments-top-16000-units-in-q3-2026-as-service'
const cph1='https://www.counterpointresearch.com/en/insights/global-humanoid-robot-shipments-soar-nearly-300-percent-yoy-in-h1-2026'
const cpvla='https://www.counterpointresearch.com/en/reports/humanoid-robot-insights-vla-development-and-market'
const iarev='https://interactanalysis.com/wp-content/uploads/Humanoid-Robot-report-PR-May-2026.pdf'
const iaprod='https://interactanalysis.com/insight/humanoid-robot-production-surges/'
const autoAdd=(id,claim,limit,cite,links,chart)=>{records[id]={claim,limit,cite,links,chart}}
autoAdd('ShipOthers','Two other firms forecast fewer. Counterpoint Research projects more than 50,000 humanoid robots shipped in 2026, and more than 550,000 by 2030. Interact Analysis forecasts more than 700,000 shipped in 2035.',
 'Counterpoint’s page says “by 2030” and does not say “a year”. Showing it as the 2030 figure is our reading. Interact says its figure depends on reaching a viable cost, and its June 2026 page limits it to real-world uses, so it may count less than BofA does. Our math: BofA’s 10 million is about 14 times Interact’s 700,000 (10,000,000 / 700,000 = 14.3). The firms may not count the same thing.',
 'Counterpoint Research, 20 August 2026; Counterpoint Research report page, 21 October 2026, updated 3 December 2026; Interact Analysis press release, 19 May 2026.',
 [['Counterpoint, first half of 2026',cph1],['Counterpoint, 2030 report page',cpvla],['Interact, 2035 press release',iarev]],
 ['Forecasts · humanoid robots shipped, worldwide',10000000,[['2026 · Counterpoint',50000,'more than 50,000'],['2030 · Counterpoint',550000,'more than 550,000'],['2035 · Interact',700000,'more than 700,000'],['2035 · BofA',10000000,'10 million']]])
autoAdd('Count','Counted so far, not forecast. Interact Analysis counts more than 20,000 humanoid robots made in 2025, up from fewer than 2,000 in 2024. Counterpoint Research counts more than 22,000 shipped in the first half of 2026. It counts more than 16,000 in the third quarter, and more than 38,000 in 2026 up to the end of that quarter.',
 'Interact counts robots made. Counterpoint counts robots shipped. Different firms count different things, so these numbers do not add up to one total. BofA puts 2024 shipments at 3,000, which differs from Interact’s count for that year.',
 'Interact Analysis, June 2026; Counterpoint Research, 20 August 2026 and 3 December 2026.',
 [['Interact, 2025 production',iaprod],['Counterpoint, first half of 2026',cph1],['Counterpoint, third quarter of 2026',cpq3]],
 ['Counted · humanoid robots, worldwide',40000,[['2024 · Interact',2000,'fewer than 2,000'],['2025 · Interact',20000,'more than 20,000'],['H1 2026 · Counterpoint',22000,'more than 22,000'],['Q3 2026 · Counterpoint',16000,'more than 16,000'],['To Q3 2026 · Counterpoint',38000,'more than 38,000']]])
autoAdd('Makers','By Counterpoint’s count, five makers shipped 85% of the humanoid robots shipped in the third quarter of 2026: AGIBOT 28.8%, Unitree 26.1%, UBTECH 19.8%, Booster Robotics 5.3% and Galbot 5.0%.',
 'Our math: the five shares add to 85.0%, the total Counterpoint gives. This is one quarter, and one firm’s count.',
 'Counterpoint Research, 3 December 2026.',
 [['Counterpoint, third quarter of 2026',cpq3]],
 ['Share of Q3 2026 shipments, percent',100,[['AGIBOT',28.8,'28.8%'],['Unitree',26.1,'26.1%'],['UBTECH',19.8,'19.8%'],['Booster Robotics',5.3,'5.3%'],['Galbot',5.0,'5.0%']]])
autoAdd('Tests','The Forecasting Research Institute asked 214 experts, 55 superforecasters and 630 members of the public when a robot will first pass two tests. The coffee test is making a cup of coffee in three different, unfamiliar environments. The appendectomy test is performing the operation on a live human, without physical human help. Verbal coaching is allowed. These are the median answers, for robots in general, not only humanoid robots.',
 'These are opinions about the future, not measurements. The survey ran 9 to 31 March 2026. Bar length is years after 2026 (our math); the number on the right is the year.',
 'Forecasting Research Institute, LEAP Wave 7: Robotics, published 19 April 2026.',
 [['LEAP Wave 7 report','https://leap.forecastingresearch.org/reports/wave7']],
 ['Median year a robot first passes the test',14,[['Coffee, superforecasters',6,'2032'],['Coffee, experts',8,'2034'],['Coffee, public',13,'2039'],['Surgery, superforecasters',9,'2035'],['Surgery, public',13,'2039'],['Surgery, experts',14,'around 2040']]])
Object.assign(records.T03,{
 claim:'When researchers repeated experiments on scarcity and thinking, few of the original positive results held up.',
 limit:'The authors corrected which results counted in the comparison.',
 cite:'O’Donnell and colleagues, PNAS, 2021, with correction.',
 links:[['Paper',doi('10.1073/pnas.2103313118')],['Correction',doi('10.1073/pnas.2217321119')]]
})
records.T21.links=[['Original paper',doi('10.3982/ECTA17945')],['Correction',doi('10.3982/ECTA22886')]]
records.T21.claim='In one Kenyan county, researchers estimated that each dollar given generated $2.44 in local activity over 29 months.'
records.T21.limit='The estimate was too uncertain to say whether the gain exceeded the amount given.'
records.B08.links=[['Museum experiment',doi('10.1111/aphw.70131')]]
records.B08.claim='People who viewed art in a museum reported less stress and greater wellbeing than those doing either of two other activities.'
records.B08.limit='The researchers found no clear difference in heart rate or changes in cortisol between groups.'
records.F02.claim='In Sweden, children who had free school lunches throughout primary school earned about 3% more over their working lives, the researchers estimate.'
records.F02.limit='The gains were larger for children from poorer households. Researchers found no clear gain on a thinking test taken by men at enlistment.'
records.P76.claim='At Middlebury College, students who could use AI to study did better on an unaided test right afterwards.'
records.P76.limit='A week later the difference was smaller and uncertain. This was a randomised study at one college, reported in a preprint.'
records.P54.claim='A review of 91 studies found broad support for rules that give people a say in managing resources they share.'
records.P54.limit='The review looked at several rules together. It cannot tell a new group which one will matter most.'
records.P54.cite='Cox, Arnold and Villamayor Tomás, Ecology and Society, 2010.'
records.P86.claim='In a US study of boycotts, companies publicly conceded about 23% of the time.'
records.P86.limit='The authors counted 203 pairings of a boycott and a listed company covered by six large newspapers between 1990 and 2007. Smaller actions may be missing.'
records.P24.claim='US child poverty fell to 5.2% in 2021, when families got extra support. It rose to 12.4% in 2022, after that support ended.'
records.P24.limit='Measured by the Supplemental Poverty Measure. The Census Bureau attributed part of the rise to the end of expanded tax credits and stimulus payments.'
records.P01=records.P24

records.P30.claim='In a US trial, people who received $1,000 a month for three years spent about an hour less each week in paid work.'
records.P30.limit='An estimate from a working paper. It tells us little about how each person used that time.'
records.F17.limit='This was one weekend of discussion in the US. Participants could move closer and still disagree.'
records.F18.limit='The estimate applies to voters the canvassers reached. Some doors went unanswered.'
Object.assign(records.P16,{
 claim:'In 2024, it took about 205 hours at the US federal minimum wage to cover one month’s median gross rent. A full-time month is about 173 hours.',
 chart:['Hours of work for one month’s rent',205,[['1950',56,'56 hours'],['2024',205,'205 hours']]],
 limit:'Our calculation uses pay before tax. The full-time month is 40 hours a week, 52 weeks, divided by 12. In 1950, $42 divided by $0.75 gave 56 hours. In 2024, $1,487 divided by $7.25 gave about 205. The federal minimum covered fewer workers in 1950. Many states set higher minimums today.',
 cite:'US Census Bureau, median gross rent, 1950 to 2000 and 2024. US Department of Labor, federal minimum wage history.',
 links:[['1950 rents','https://www2.census.gov/programs-surveys/decennial/tables/time-series/coh-grossrents/grossrents-unadj.txt'],['2024 rents','https://data.census.gov/table/ACSDT1Y2024.B25064'],['Wages','https://www.dol.gov/agencies/whd/minimum-wage/history/chart']]
})
records.P32.claim='The FBI sent letters to donors supporting a breakfast programme. A list of people backing a cause can put them at risk.'
records.P10.claim='A fund helped poorer countries pay the costs of joining the ozone treaty. Those countries also had more time to make the changes.'
records.P10.limit='This was an agreement between governments. It shows one way to share the cost of a change.'
records.P61.links=[['Trial',doi('10.1007/s11292-005-8126-y')],['Review (Strang and others)',doi('10.4073/csr.2013.12')]]
records.P61.cite='Canberra restorative justice trials, 2005. Strang, Sherman, Mayo-Wilson, Woods and Ariel, Campbell Systematic Reviews 2013:12, section 4.6.8.'
records.P97.claim='In Portland, Oregon, neighbours arranged to buy solar panels together. Between 2009 and 2011, 560 homes took part.'
records.P97.limit='A federal grant helped pay the organisers. The project has since ended.'
records.T08.links=[['Journal article',doi('10.1093/qje/qjae044')]]
records.T08.cite='Brynjolfsson, Li and Raymond, Generative AI at Work, Quarterly Journal of Economics, 2025.'
records.T08.claim='At one firm and its contractors, support staff using AI resolved 15% more customer issues per hour.'
records.P40.claim='Investigators found that one of the pilots of Asiana flight 214 lacked key manual flying skills despite years of experience.'
records.P40.limit='One crash investigation. The report discusses how hard it is to keep a skill without regular practice.'
add('Care','In Canada, eligible residents can apply for public health insurance through their province or territory. It covers medically necessary care from doctors and hospitals.',
 'Each province and territory decides who qualifies as a resident and which services it considers necessary.',
 'Health Canada, About Canada’s health care system. Copy saved 14 November 2026.',
 'https://www.canada.ca/en/health-canada/services/canada-health-care-system.html')
records.P10.links=[['Multilateral Fund', 'https://www.multilateralfund.org/our-impact']]
records.P20.links=records.P10.links
records.P32.links=[['Senate report, book III (PDF)','https://www.intelligence.senate.gov/sites/default/files/94755_III.pdf']]
records.P30.links=[['Working paper','https://www.nber.org/papers/w32719']]
records.P97.links=[['Solarize guidebook (PDF)','https://www.nlr.gov/docs/fy12osti/54738.pdf']]
records.P31.claim='Alaska’s 2026 dividend rules required applicants to have lived in the state throughout 2025 and to intend to stay.'
records.P31.limit='There were other conditions, including rules for time spent away from Alaska.'
records.P31.cite='Alaska Department of Revenue, Permanent Fund Dividend, 2026 eligibility requirements.'
records.P31.links=[['Eligibility rules','https://pfd.alaska.gov/eligibility/eligibility-requirements']]
records.B11.claim='In the US, people aged 15 and over spent an average of 21 minutes a day mainly relaxing or thinking in 2025.'
records.B11.limit='We converted 0.35 hours to minutes. The survey counts reading, TV and time with friends separately.'
records.P80.claim='After filtering out automated visits, Wikimedia reported roughly 8% fewer human page views than in the same months of 2024.'
records.P80.limit='The comparison alone can’t tell us how much of that change came from AI.'
records.P69.claim='Across 50 countries, maths and science scores helped explain differences in economic growth beyond what years of schooling could explain.'
records.P69.limit='The researchers modelled growth per person from 1960 to 2000. They couldn’t establish cause and effect.'
records.P61.claim='In Canberra, researchers randomly assigned violent crime cases to court or a meeting. Afterwards, they asked victims if they would harm the offender given the chance. In the court group, 45% said yes. In the meeting group, 9% did.'
records.P61.limit='This question measured what people said they would do. It didn’t measure later acts of violence.'
records.P90.claim='On the day of a US shopping boycott in February 2025, fewer households bought from Amazon, Target or Walmart than on an average Friday.'
records.P90.limit='The researchers couldn’t be sure the drop in sales was more than normal variation. The comparison covers one day.'
records.F04.limit='The researchers studied US wages. They didn’t test how workers could share the gains from a new machine. We read the abstract.'
records.F27.claim='People who practised fractions with AI solved 57% of the final problems on their own. The comparison group solved 74%.'
records.F27.limit='The final test had three problems. More people left the comparison group, which may have made the gap look larger. This is a preprint.'
records.F28.claim='Judges rated stories 8.1% more original when writers could request up to five ideas from AI. Across writers, the stories grew more alike.'
records.F28.limit='Writers’ own ratings showed no clear difference. Writers could decide how many ideas to request.'
records.F16.claim='Eleven years after a programme in Sierra Leone, researchers still found improvements in shared facilities and local trade. Changes in how people governed were smaller.'
records.F16.limit='The programme funded communities in two districts after a civil war. It differed from giving cash directly to individuals.'
records.P82.claim='Canada’s Competition Bureau found that most Canadians buy groceries from one of five companies.'
records.P82.limit='This national study doesn’t tell us which stores a particular family can reach.'
records.P35.claim='In the same Sierra Leone study, some of the early economic gains faded. The authors estimated about a third had gone by the later follow-up.'
records.P35.limit='This is a second result from the same programme.'
const airStudy='https://competition-bureau.canada.ca/en/how-we-foster-competition/education-and-outreach/publications/cleared-take-elevating-airline-competition'
const airTitle='Competition Bureau Canada, Cleared for take-off, 19 June 2025.'
add('Flights','The Competition Bureau found that most Canadian routes had one airline. Most passengers flew on routes with a choice of airlines.',
 'A few busy routes carried many passengers. Counting passengers gives those routes more weight than counting routes does.',
 airTitle+' Passenger and route concentration.',airStudy)
add('Fares','The Bureau estimated that fares fell by 9% on average when one more airline began flying between two cities.',
 'This is an average across routes. It can’t predict the price of a particular ticket.',
 airTitle+' Competition and fares.',airStudy)
add('Lease','Canada’s Competition Bureau found that restrictions on how a property can be used can prevent a competing grocer from opening there.',
 'The study describes a barrier to entry. You’d have to read the agreement for a particular site to know whether it applies there.',
 'Competition Bureau Canada, Canada Needs More Grocery Competition, June 2023, p. 28.',
 records.P82.links[0][1])
const usAg='https://ers.usda.gov/sites/default/files/_laserfiche/publications/106795/EIB-256.pdf?v=13378'
const usAgTitle='MacDonald, Dong and Fuglie, US Department of Agriculture, Economic Information Bulletin 256, June 2023.'
add('Seeds','In 2018–20, two companies supplied the seed planted on 72% of US corn acres and 66% of US soybean acres.',
 'The researchers counted planted acres. The figures don’t tell us what a farmer paid or how many varieties were available.',
 usAgTitle+' Seed markets.',usAg,
 ['Share of planted acres supplied by two companies',100,[['Corn',72,'72%'],['Soy',66,'66%']]])
add('Packers','In 2019, four companies bought and processed 85 of every 100 cattle in the United States. In 1980, the top four took 36.',
 'Cattle here means steers and heifers, not cows and bulls. The top four can differ by animal. A national share can’t tell us how many plants would buy from one farm.',
 usAgTitle+' Table 6.',usAg,
 ['Share of US slaughter handled by the top four',100,[['Steers and heifers',85,'85%'],['Hogs',67,'67%']]])
add('Strike','Air Canada said it issued a lockout notice after the union representing its flight attendants gave notice of a strike.',
 'This is the airline’s account of the notices. It doesn’t tell us what the workers ultimately won or lost.',
 'Air Canada, notice concerning CUPE, 13 August 2025.',
 'https://www.aircanada.com/media/air-canada-receives-72-hour-strike-notice-from-cupe-and-issues-lockout-notice-in-response/')
add('Taiwan','In Taiwan, organisers invited taxi drivers, Uber drivers, passengers and the wider public into an online discussion about Uber’s place in the transport market.',
 'Participants chose to take part. Their responses can reveal points of agreement without representing the whole population.',
 'Small and colleagues, Recerca, 2021, pp. 11–12. Analysis of the vTaiwan discussion.',doi('10.6035/recerca.5516'))
add('Assembly','France’s Citizens’ Convention for Climate paid participants €84 a day. It also offered help with child care and lost income.',
 'The researchers described how organisers paid for participation. That alone can’t tell us who would otherwise have stayed home.',
 'Giraudet and colleagues, Humanities and Social Sciences Communications, 2022.',doi('10.1057/s41599-022-01212-6'))
add('Threshold','In 2005, a majority in 77 of British Columbia’s 79 electoral districts supported changing the voting system. The proposal still fell short.',
 'It needed majorities in at least 48 districts and 60% of valid votes across the province. It received 57.69% province-wide.',
 'Elections BC, Chief Electoral Officer’s report on the 17 May 2005 referendum.',
 'https://elections.bc.ca/docs/rpt/2005-CEOreportRefOnElectoralReform.pdf')
add('Groceries','In a Canadian survey, 72% wanted Ottawa to do more about grocery costs. Asked whether new competitors would help reduce prices, 52% said yes.',
 'Léger surveyed 1,529 adults online. The two percentages come from different questions. We can’t tell who gave both answers from these totals.',
 'Léger, Inflation at the Grocery Store, 16–18 February 2024.',
 'https://leger360.com/wp-content/uploads/2024/04/Leger-X-CP_-Grocery_Prices.pdf',
 ['Share of respondents in favour',100,[['More action',72,'72%'],['Rivals would help',52,'52%']]])
add('Housing','In a Canadian survey, 79% backed more government-supplied affordable housing. The same share backed more incentives for builders and developers to build affordable rental homes.',
 'Léger asked 1,537 adults online. People could support both options. The survey did not ask them to choose between the two.',
 'Léger, The Housing Crisis in Canada, 18–20 August 2023.',
 'https://leger360.com/wp-content/uploads/2024/02/Leger-X-CP_The-Housing-Crisis-in-Canada.pdf')
const pewPoll='https://www.pewresearch.org/wp-content/uploads/sites/20/2023/09/PP_2023.09.19_views-of-politics_TOPLINE.pdf'
add('Influence','In the US, 73% of those asked said lobbyists and special interest groups had too much influence over decisions by members of Congress.',
 'Pew asked 4,233 adults this question. It measured their views. It didn’t trace how any one vote came about.',
 'Pew Research Center, US survey, 10–16 July 2023, question REPR_INFL, form 1.',pewPoll)
add('Limits','In a US survey, 72% wanted limits on how much individuals and organisations could spend to support political campaigns.',
 'Both party groups include independents who lean towards that party. The question left the size of the limit open.',
 'Pew Research Center, survey of US adults, 10–16 July 2023. Results published 19 September.',
 'https://www.pewresearch.org/politics/2023/09/19/money-power-and-the-influence-of-ordinary-people-in-american-politics/',
 ['Support for campaign spending limits',100,[['Democrats',76,'76%'],['Republicans',71,'71%']]])
records.Limits.links.push(['Question wording (PDF)',pewPoll])
const registerURL='https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId='
const voteURL='https://www.ourcommons.ca/members/en/votes/45/1/178'
add('Contact','A report for the Canadian Parks and Wilderness Society names MP Patrick Weiler and gives 23 September 2026 as the date of contact.',
 'The description mentions Bill C-39, impact assessments and protection of the environment. The report gives no transcript of the conversation.',
 'Canadian Registry of Lobbyists, communication 706294, posted 20 October 2026.',registerURL+'706294')
add('UnionContact','A separate report for the British Columbia Teachers’ Federation names MP Aaron Gunn. Its description mentions Bill C-39 and the government’s power to end strikes.',
 'These organisations raised different parts of the bill. Neither report tells us what the MP said in response.',
 'Canadian Registry of Lobbyists, communication 702699, 25 September 2026, posted 8 October.',registerURL+'702699')
records.UnionContact.links.push(['Compare the first report',registerURL+'706294'])
add('Division','Canada’s House of Commons voted on Bill C-39 twice. At second reading, on 8 October 2026, Patrick Weiler and Aaron Gunn both voted yes. At third reading, on 3 December 2026, the bill passed 169 to 153. Weiler voted yes and Gunn voted no. The bill became law on 16 December 2026 as Chapter 36.',
 'Second reading passed 296 to 26. At both votes, every MP who voted voted the same way as the rest of their party. These votes show how each MP voted, not why.',
 'House of Commons, 45th Parliament, first session, votes 178 (8 October 2026) and 239 (3 December 2026); Senate Journals, 16 December 2026.',voteURL)
records.Division.links.push(['Third reading vote',voteURL.replace('/178','/239')],['Senate Journals, 16 December 2026','https://sencanada.ca/en/content/sen/chamber/451/journals/116jr_2026-12-16-e'])
add('Posted','The Canadian Parks and Wilderness Society lists 23 September as the day it spoke with Patrick Weiler. The House voted on 8 October. The report became public on 20 October.',
 'A search on voting day would have missed this report. The order of events alone can’t establish that the contact changed a vote.',
 'Registry of Lobbyists, report 706294, and House of Commons, vote 178, 2026.',registerURL+'706294')
records.Posted.links.push(['House vote',voteURL])
Object.assign(records,{
 LC05:{
 "claim": "Our math: 265 reports of communications in the federal register named Bill C-39, posted by 30 November 2026. They were filed under 33 client numbers, which are 27 client names.",
 "quote": "Canada. Our math, from the Commissioner's open-data export: 265 communication reports whose subject text names C-39 and whose communication date is on or after 1 Sep 2026 (the bill had first reading on 21 Sep 2026). Communication dates run from 2026-09-21 to 2026-11-17. 33 distinct client numbers. Most reports under one client number: Canadian Labour Congress 72; British Columbia Teachers' Federation 34; Canadian Pacific Railway Company 22; ELECTRICITY CANADA 21; Environmental Defence Canada 18; The Mosaic Company 14. 9 of the 265 amend an earlier report.",
 "limit": "The export stops at reports posted by 30 November 2026. December contacts (third reading on 3 December, royal assent on 16 December) are missing. We count only reports whose text writes the bill number, so a report about the bill that never writes it is missed. One report is one communication and can name several officials. One organisation can file under more than one client number: the Saskatchewan Association of Rural Municipalities appears under 7, which is why 33 numbers are 27 names. Checked again on 21 December 2026 against billy's copy of the register: 265 reports posted by 30 November, and 280 in all as of 14 December.",
 "cite": "Office of the Commissioner of Lobbying of Canada (Registry of Lobbyists), open-data export of communication reports, postings to 30 November 2026. Read 20 December 2026.",
 "links": [
  [
   "Open-data export (zip file)",
   "https://lobbycanada.gc.ca/media/mqbbmaqk/communications_ocl_cal.zip"
  ]
 ]
},
 LC06:{
 "claim": "Our math: of those 265 reports, 153 name at least one official in the House of Commons. Senators and officials in several departments are named too.",
 "quote": "Canada. Our math: of the 265 reports, 153 name at least one House of Commons official. Officials named, counted once per report and official: House of Commons 166; Senate of Canada 49; Privy Council Office 25; Transport Canada 25; Employment and Social Development Canada 9; Environment and Climate Change Canada 9; Natural Resources Canada 8; Prime Minister's Office 7; Finance Canada 6; Agriculture and Agri-Food Canada 6; Justice Canada 5.",
 "limit": "House of Commons is the institution as filed. We did not check each official's title, so it may include staff as well as MPs. The export has the same limits as the count above.",
 "cite": "Office of the Commissioner of Lobbying of Canada (Registry of Lobbyists), open-data export of communication reports, postings to 30 November 2026. Read 20 December 2026.",
 "links": [
  [
   "Open-data export (zip file)",
   "https://lobbycanada.gc.ca/media/mqbbmaqk/communications_ocl_cal.zip"
  ]
 ]
},
 LC07:{
 "claim": "Environmental Defence Canada, Electricity Canada, the Canadian Labour Congress, the Canadian Association of Petroleum Producers and Imperial Oil all filed reports of communications naming Bill C-39. Each describes the bill in its own words.",
 "quote": "Canada. Subject text word for word, one report each. Environmental Defence Canada (708702): “Seeking amendments to the fall 2026 Bill C-39 Building Canada Strong Act which proposes to amend the IAA, Fisheries Act, Navigable Waters Act, and SARA to fast track industrial projects, weaken environmental protection measures and reduce public transparency and access to the courts.” ELECTRICITY CANADA (705162): “amendments to the Fisheries Act and Species at Risk Act proposed in Bill C-39 (45-1)” ... “and efforts to streamline and clarify regulatory processes.” Canadian Labour Congress (713339): “Bill C-39 and the expanded powers given to the Minister to use Section 107 of the Canada Labour Code to end legal strikes”. Canadian Association of Petroleum Producers (705688): “more specifically those provisions related to major projects, trade, transportation and labour relations.” Imperial Oil Limited (712735): “as it relates to excise taxes on exported products.”",
 "limit": "The subject text is the filer's own summary, not a record of the meeting. A report says what the client wanted to discuss. Only some say a position, such as Environmental Defence's “Seeking amendments”. We chose five examples from 33 clients.",
 "cite": "Office of the Commissioner of Lobbying of Canada (Registry of Lobbyists), reports 708702, 705162, 713339, 705688 and 712735, posted 15 October to 19 November 2026. Read in the Commissioner's open-data export, 20 December 2026.",
 "links": [
  [
   "Environmental Defence Canada, report 708702",
   "https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId=708702"
  ],
  [
   "Electricity Canada, report 705162",
   "https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId=705162"
  ],
  [
   "Canadian Labour Congress, report 713339",
   "https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId=713339"
  ],
  [
   "Canadian Association of Petroleum Producers, report 705688",
   "https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId=705688"
  ],
  [
   "Imperial Oil, report 712735",
   "https://lobbycanada.gc.ca/app/secure/ocl/lrs/do/cmmLgPblcVw?comlogId=712735"
  ]
 ]
},
 LC08:{
 "claim": "Our math: the first reports naming Bill C-39 were posted on 8 October 2026, the day of the second reading vote. Reports of contacts from before the vote kept appearing for more than five weeks after it.",
 "quote": "Canada. Our math: the earliest posting date of any of the 265 reports is 2026-10-08, the day of vote 178. 63 reports have a communication date before 8 Oct. Of those, 34 were posted on 8 Oct and 29 later (2 on 13 Oct, 7 on 15 Oct, 3 on 19 Oct, 1 on 20 Oct, 2 on 12 Nov, 2 on 13 Nov, 12 on 16 Nov). Across all 265 reports, days from communication to posting: shortest 2, median 17, longest 50. For the 9 amended reports this uses the amended version's posting date.",
 "limit": "Posting dates have no time, so the 34 posted on 8 October may have appeared before or after the vote at 15:15. We did not read the reporting deadline at source, so this says nothing about whether any report was on time. Checked again on 21 December 2026 against billy's copy of the register: 63 reports dated before the vote, 34 of them posted on 8 October, first posting 8 October.",
 "against": "The export keeps only the latest version of an amended report, so earlier versions are missing. Report 702712 (contact on 25 September, posted on 8 October) amends 702711, whose first posting date is not in the file and could have been before 8 October.",
 "cite": "Office of the Commissioner of Lobbying of Canada (Registry of Lobbyists), open-data export of communication reports, postings to 30 November 2026; House of Commons, vote 178, 8 October 2026. Read 20 December 2026.",
 "links": [
  [
   "Open-data export (zip file)",
   "https://lobbycanada.gc.ca/media/mqbbmaqk/communications_ocl_cal.zip"
  ],
  [
   "House vote 178",
   "https://www.ourcommons.ca/members/en/votes/45/1/178"
  ]
 ]
},
 LC12:{
 "claim": "In written briefs to the Commons committee studying Bill C-39, a federally regulated employers' group and a union took opposite sides on the bill's strike powers, in public and in their own words.",
 "quote": "Canada. Two briefs to the Legislative Committee on Bill C-39 (CC39), both dated October 26, 2026. FETCO (Federally Regulated Employers - Transportation and Communications), on Section 107: “Some have argued that the use of Section 107 as spelled out in this Bill is unconstitutional, and that it violates the right to strike. FETCO respectfully and strongly disagrees. In fact, a PROACTIVE use of Section 107 in exceptional circumstances is also in line with the Canadian Charter of Rights and Freedoms”. It “urges this Legislative Committee on Bill C-39 to sponsor or support amendments to this bill, as noted in Appendix A.” Appendix A proposes a Section 107(2) under which the Minister may direct the Board to order operations resumed “If a strike or lockout not prohibited under this Part occurs or may occur”, only after considering “the special mediator's report” and if the Minister is of the opinion the strike or lockout “adversely affects or may” adversely affect “the national interest”. Teamsters Canada: “We recommend removing the provisions relating to section 107 from Bill C-39.”",
 "limit": "Two briefs out of the committee's set. We did not read the other six we saved (ALPA, CTWA, CUPE, IAM, Unifor, USW). A brief states a group's position to the committee. It does not show how any MP responded. FETCO is not among the 33 client numbers whose register reports write the bill number, so its contacts may be filed under other wording that our count would miss. FETCO's own proposal keeps a ministerial power that the Teamsters ask to remove. Calling them opposite sides is our reading of the two texts, which disagree on Section 107 in their own words.",
 "cite": "House of Commons of Canada, committee brief pages for the Legislative Committee on Bill C-39: FETCO brief, p. 3 and Appendix A (p. 9); Teamsters Canada brief, p. 3. Both dated 26 October 2026. Read 20 December 2026.",
 "links": [
  [
   "FETCO brief (PDF)",
   "https://www.ourcommons.ca/Content/Committee/451/CC39/Brief/BR14327537/br-external/FederallyRegulatedEmployersTransportationAndCommunications-e.pdf"
  ],
  [
   "Teamsters Canada brief (PDF)",
   "https://www.ourcommons.ca/Content/Committee/451/CC39/Brief/BR14329515/br-external/TeamstersCanada-e.pdf"
  ]
 ]
}
})
const ncuaYear=y=>'https://ncua.gov/files/publications/analysis/quarterly-data-summary-'+y+'-Q4.pdf'
const ncuaName='US National Credit Union Administration, Quarterly Credit Union Data Summary, fourth quarters of 2019 and 2025, p. i.'
add('Members','Federally insured US credit unions reported 120.4 million memberships at the end of 2019 and 144.7 million at the end of 2025.',
 'The reports count memberships at credit unions. They don’t track people moving their accounts from banks.',
 ncuaName,ncuaYear(2025),
 ['Memberships at year end',150,[['2019',120.4,'120.4 million'],['2025',144.7,'144.7 million']]])
add('Unions','Over the same period the number of federally insured US credit unions fell from 5,236 to 4,287.',
 'These are institutions. A single credit union can operate many branches. The totals don’t tell us which branches opened or closed.',
 ncuaName,ncuaYear(2025),
 ['Federally insured credit unions at year end',5500,[['2019',5236,'5,236'],['2025',4287,'4,287']]])
for(const id of ['Members','Unions'])records[id].links=[['2019 report (PDF)',ncuaYear(2019)],['2025 report (PDF)',ncuaYear(2025)]]
add('Shares','Central Co-op in Washington state says workers and shoppers can buy shares. Members can vote in elections or serve on the board.',
 'The co-op says anyone can shop there. Buying groceries and joining the co-op are separate choices.',
 'Central Co-op, Membership, page saved 24 October 2026.','https://www.centralcoop.coop/membership')
add('CoopAccounts','Central Co-op reported a 4% increase in sales in 2024. Its operating loss shrank from US$647,000 in 2023 to US$272,000 in 2024.',
 'The co-op still spent more running the business than it earned from operations. One co-op’s accounts tell us little about other stores.',
 'Central Co-op, 2024 annual report, management report and financial statements.',
 'https://www.centralcoop.coop/s/2024-Annual-Report-Final.pdf')
const confederacy='https://www.haudenosauneeconfederacy.com/who-we-are/'
const onondaga='https://www.onondaganation.org/government/'
add('Councils','The Haudenosaunee Confederacy explains that each nation has its own council for its internal affairs. The Grand Council deals with matters that affect the nations together.',
 'The Confederacy describes the purpose of coming together as finding a peaceful way to make decisions. Its account leaves the exact founding date open.',
 'Haudenosaunee Confederacy, Who We Are, page saved 22 November 2026.',confederacy)
add('Clans','The Onondaga Nation explains that a Clan Mother chooses the chief who represents her clan. After warnings, she can remove a chief who fails to represent them.',
 'The Nation describes the Clan Mother and chief working together to represent their people. This is the Nation’s account of its own government.',
 'Onondaga Nation, Clan Mothers, page saved 22 November 2026.',onondaga+'clan-mothers/')
add('Agreement','The Onondaga Nation describes three groups of chiefs called benches. Each bench must reach agreement before passing a decision on. All three must agree.',
 'The Nation describes each chief as having an equal voice and responsibility in the Grand Council.',
 'Onondaga Nation, Chiefs, page saved 22 November 2026.',onondaga+'chiefs/')
add('Future','The Onondaga Nation says chiefs have a duty to look seven generations ahead when making decisions.',
 'Arthur C. Parker’s 1916 written account also describes a duty to consider people yet to be born. The seven generations wording comes from the Nation’s page.',
 'Onondaga Nation, Chiefs, saved 22 November 2026. Parker, The Constitution of the Five Nations, 1916, section 28, pp. 38–39.',onondaga+'chiefs/')
records.Future.links.push(['Parker, section 28','https://archive.org/details/cu31924101928012/page/38/mode/2up'])
add('History','The Confederacy’s account describes the belief that its constitution served as a model for the US Constitution.',
 'How far that influence went remains an open question here. This account alone can’t establish which provisions the US authors adopted or why.',
 'Haudenosaunee Confederacy, Who We Are, page saved 22 November 2026.',confederacy)
records.Emissions={claim:'The Intergovernmental Panel on Climate Change reports that the 10% of households with the highest emissions per person contribute 34% to 45% of household emissions worldwide. The bottom half contributes 13% to 15%.',
 limit:'It counts what households use and buy. It doesn’t show that giving money or buying shared green things would cut emissions.',
 cite:'IPCC, Sixth Assessment Report, Working Group III, Summary for Policymakers, paragraph B.3.4, 2022, read 6 December 2026.'}
records.B10.chart=['Hours a week left after necessary work, for a single working mother',68,[['US',48,'48 hours'],['Sweden',68,'68 hours']]]
records.P04.picture={kind:'shares',label:'US household wealth',parts:['Richest 1%','Everyone in between','Bottom half'],
 strips:[['1989',22.8,73.7,3.5],['Mid-2026',29.1,68.5,2.4]],
 math:'The middle share is our math: 100 minus the two shares shown.',
 alt:'From 1989 to mid-2026 the richest 1% of US households went from 22.8% to 29.1% of household wealth, while the bottom half went from 3.5% to 2.4%.'}
records.Makers.squares='share'

delete records.ShipOthers.chart
