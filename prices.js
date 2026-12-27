const READ_ON='December 20, 2026'
const FX={rate:1.4426,date:'December 18, 2026',url:'https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/'}
const PRICES=[
 {id:'meal',read:READ_ON,notChoosable:'Not a project to choose: this is the price of one meal.',kind:'yearly',cur:'USD',low:2.56,high:6.28,title:'one meal, county by county across the US',
  what:'Feeding America\u2019s 2024 national average cost of one meal is $3.70. County meal costs run from $2.56 to $6.28. This is an average across the US, not one program\u2019s cost.',
  place:'United States (county range)',src:'Feeding America, Map the Meal Gap',url:'https://www.feedingamerica.org/research/map-the-meal-gap/overall-executive-summary',pageDate:'published July 28, 2026'},
 {id:'bed',read:READ_ON,name:'Raised garden bed',kind:'once',cur:'USD',low:50,high:150,title:'a raised garden bed',
  what:'NC State\u2019s materials list for school gardens puts one raised bed, 4 by 8 feet, at roughly $50 to $150 to build and fill, depending on the soil. Bagged soil costs about three times as much as bulk soil, the list says.',
  place:'United States',src:'NC State University, Plants for Human Health Institute, School Garden Materials List',url:'https://stem.plantsforhumanhealth.ncsu.edu/school-garden-materials-list/',pageDate:''},
 {id:'books',read:READ_ON,name:'Little free library',kind:'once',cur:'USD',low:5,high:150,title:'a little free library',
  what:'The group that runs the network says building one costs from $5 with recycled materials to $150 with all new ones. A post usually adds $30 to $40, and registering a library is a one-time $49.95.',
  place:'United States',src:'Little Free Library',url:'https://littlefreelibrary.org/docs/how-much-does-it-cost-to-start-a-library/',pageDate:'page updated September 24, 2026'},
 {id:'tools',read:READ_ON,grantAward:true,notChoosable:'Not a price to choose: this is what one grant paid, not what the whole project cost.',kind:'once',cur:'USD',low:12000,high:12000,title:'a city grant to set up a tool library',
  what:'The City of Seattle awarded $12,000 in 2017 to Sustainable Ballard for a project to establish the Ballard Tool Library. The group pledged a match of $29,301. The City\u2019s own page today says a match can be volunteer time, donated supplies, professional help or cash. This is one example, not an average.',
  place:'Seattle, WA',src:'City of Seattle Neighborhood Matching Funds (dataset pr2n-4pn6), Seattle Department of Neighborhoods, via data.seattle.gov',url:'https://data.seattle.gov/d/pr2n-4pn6',pageDate:''},
 {id:'care',read:READ_ON,name:'Child care',counted:'Counted as one year of fees for one child.',kind:'yearly',cur:'CAD',low:5220,high:5220,title:'a year of full-time child care at a centre (Canada, average fee)',
  what:'Statistics Canada found that parents in Canada paid an average of $435 a month in 2025 for a child aged 0 to 5 in full-time care at a child care centre. Full-time means 30 hours or more a week. Our math: $435 times 12 months is $5,220 a year. It is a national average, and the survey left out children living on reserve. The page says the average fell from $663 a month in 2022 to $508 in 2023 and $435 in 2025, at the same time as the Canada-wide program (CWELCC) was put in place at the centres that take part.',
  place:'Canada (national average)',src:'Adapted from Statistics Canada, The Daily, Child care arrangements, 2025 (Oct 21, 2025). This does not constitute an endorsement by Statistics Canada of this product.',url:'https://www150.statcan.gc.ca/n1/daily-quotidien/251021/dq251021c-eng.htm',pageDate:''},
 {id:'solar',read:READ_ON,name:'Solar carport',kind:'once',cur:'USD',low:18100,high:18100,title:'a solar roof over one parking spot',
  what:'EnergySage says a one-car, 5 kW solar carport typically costs about $18,100 in 2026, or $3.62 a watt. The figure comes from EnergySage\u2019s own marketplace data, and it varies by place, installer and size.',
  place:'United States',src:'EnergySage, Solar Carports: Do They Make Sense for You in 2026?',url:'https://www.energysage.com/solar/alternatives-to-rooftop-solar/what-is-a-solar-panel-carport/',pageDate:'page updated July 9, 2026'},
 {id:'ev',read:READ_ON,name:'Electric car conversion',kind:'once',cur:'USD',low:8000,high:20000,title:'turn a gas car into an electric one',
  what:'One 2024 Electrify News article puts a gas-to-electric conversion at $8,000 to $20,000. The article does not say where the range comes from.',
  place:'United States',src:'Electrify News, Electric Vehicle Conversion: Saving Money by Reducing Emissions',url:'https://electrifynews.com/news/auto/electric-vehicle-conversion-saving-money-by-reducing-emissions/',pageDate:'article dated January 19, 2024'},
 {id:'forest',read:READ_ON,grantAward:true,notChoosable:'Not a price to choose: this is what one grant paid, not what the whole project cost.',kind:'once',cur:'USD',low:86295,high:86295,title:'a city grant for a food forest',
  what:'In 2012 the City of Seattle awarded $86,295 to Friends of Beacon Food Forest. The record describes the project as a plan to \u2018build and install a gathering space pavilion tool shed, and watering system\u2019 in 2013, with the outcome \u2018the first stage of an edible urban forest garden\u2019. The group pledged a match of $183,965. The City\u2019s own page today says a match can be volunteer time, donated supplies, professional help or cash. This is one grant plus a pledged match, and one example.',
  place:'Seattle, WA',src:'City of Seattle Neighborhood Matching Funds (dataset pr2n-4pn6), Seattle Department of Neighborhoods, via data.seattle.gov',url:'https://data.seattle.gov/d/pr2n-4pn6',pageDate:''},
 {id:'land',read:READ_ON,name:'Food forest land',kind:'once',cur:'USD',low:157384,high:157384,title:'the land for a food forest',
  what:'A SaportaReport article, first posted May 14, 2019, says an Atlanta City Council committee voted to buy land on Browns Mill Road for a food forest for $157,384, to be paid from development impact fees. The full council had still to vote, and the article does not say how that went. The article says a residential developer once paid $747,000 for the land.',
  place:'Atlanta, GA',src:'Saporta Report, Atlanta to have pick-your-own food forest',url:'https://saportareport.com/atlanta-to-have-pick-your-own-food-forest-with-vegetables-nuts-berries/',pageDate:'article updated February 17, 2023'}
]
const GRANTS=[
 {id:'bc',read:READ_ON,cur:'CAD',up:500,title:'British Columbia: Neighbourhood Small Grants',
  what:'Anyone who lives in British Columbia can ask for up to $500 for a project that brings their community together, through the Neighbourhood Small Grants community they belong to. An informal group can apply. Nonprofits, businesses and other registered organizations cannot. A committee of local volunteers decides. The page says nothing about a match.',
  place:'British Columbia',src:'Neighbourhood Small Grants (Vancouver Foundation)',url:'https://www.neighbourhoodsmallgrants.ca/faqs',pageDate:''},
 {id:'sea',read:READ_ON,cur:'USD',up:50000,title:'Seattle: Neighborhood Matching Fund, Community Partnership Fund',
  what:'Seattle\u2019s Neighborhood Matching Fund offers a Community Partnership Fund, with awards of up to $50,000. The community must match every award with volunteer time, donated supplies and materials, in-kind professional services or cash. Both 2026 application rounds were closed when we looked.',
  place:'Seattle, WA',src:'City of Seattle, Neighborhood Matching Fund',url:'https://www.seattle.gov/neighborhoods/community-grants/neighborhood-matching-fund',pageDate:''}
]
const valid=r=>!!(r&&r.url&&String(r.url).startsWith('https://')&&r.src&&r.read)
const shownPrices=()=>PRICES.filter(valid)
const shownGrants=()=>GRANTS.filter(valid)
const cadOf=u=>{const v=u*FX.rate;return v<10?Math.round(v*100)/100:v<1000?Math.round(v):Math.round(v/100)*100}
const cadText=v=>'C$'+v.toLocaleString('en-CA',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2})
const priceText=(r,a,b)=>{
 const sym=r.cur==='USD'?'US$':'C$',f=v=>sym+v.toLocaleString('en-CA',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2})
 return a===b?f(a):f(a)+' to '+f(b)
}
const cadRange=(r,a,b)=>r.cur==='USD'?(a===b?'about '+cadText(cadOf(a)):'about '+cadText(cadOf(a))+' to '+cadText(cadOf(b))):''
const peopleText=n=>n<5?'Fewer than 5 people':n.toLocaleString('en-CA')+' people'
const countedCost=r=>r.cur==='USD'?r.high*FX.rate:r.high
const BUILDING={bed:5}
const choosable=r=>!!r.name
const chosenCards=()=>shownPrices().filter(r=>choosable(r)&&notebook.projects.includes(r.id))
const dropStalePicks=()=>{notebook.projects=notebook.projects.filter(id=>shownPrices().some(r=>choosable(r)&&r.id===id))}
const isChosen=id=>notebook.projects.includes(id)
