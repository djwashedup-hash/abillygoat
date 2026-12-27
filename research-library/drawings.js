const SC={ink:"#1c1b19",paper:"#f8f6e9",red:"#c8432f",blue:"#2d5d8c",ochre:"#d99a2b",green:"#3e7d5a",grey:"#bcb2a3"};
/* pictograms in a 20 x 20 box; one flat colour each */
const FL="M10 1.5C11 6 16 7.6 16 12.6A6 6 0 0 1 4 12.6C4 9.6 6 8.4 6.6 6.2C7.6 8 8.6 8.6 9.4 8.4C8.6 6 9 3.6 10 1.5Z";
const BK="M2.5 4H9.2C9.8 4 10 4.6 10 5.2V18C10 17 9.4 16.6 8.6 16.6H2.5ZM17.5 4H10.8C10.2 4 10 4.6 10 5.2V18C10 17 10.6 16.6 11.4 16.6H17.5Z";
const GLYPH={
 person:c=>`<circle cx="10" cy="4.2" r="3.4" fill="${c}"/><path d="M4.2 20V12.6C4.2 9.6 6.2 8.6 10 8.6S15.8 9.6 15.8 12.6V20Z" fill="${c}"/>`,
 coin:c=>`<circle cx="10" cy="10" r="8.6" fill="${c}"/><circle cx="10" cy="10" r="5.4" fill="none" stroke="${SC.paper}" stroke-width="1.4" opacity=".55"/>`,
 drop:c=>`<path d="M10 1.5C10 1.5 3.6 9.4 3.6 13.2A6.4 6.4 0 0 0 16.4 13.2C16.4 9.4 10 1.5 10 1.5Z" fill="${c}"/>`,
 book:c=>`<path d="${BK}" fill="${c}"/>`,
 bookOff:c=>`<path d="${BK}" fill="none" stroke="${SC.grey}" stroke-width="1.4"/>`,
 bulb:c=>`<circle cx="10" cy="8" r="6.6" fill="${c}"/><rect x="7" y="14.4" width="6" height="2.4" fill="${c}"/><rect x="7.6" y="17.6" width="4.8" height="1.8" fill="${c}"/>`,
 rise:c=>`<path d="M2 18L8 11L11.5 14L17 6.5" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M12.6 4.6L18.6 4.2L18.2 10.2Z" fill="${c}"/>`,
 doc:c=>`<path d="M4 2H12.5L16.5 6V18H4Z" fill="${c}"/><path d="M12.5 2V6H16.5" fill="${SC.paper}" opacity=".5"/>`,
 basket:c=>`<path d="M6 8.5A4 4 0 0 1 14 8.5" fill="none" stroke="${c}" stroke-width="2"/><path d="M2 8.5H18L16 18H4Z" fill="${c}"/>`,
 clock:c=>`<circle cx="10" cy="10" r="8.6" fill="${c}"/><path d="M10 4.8V10L13.6 12.2" fill="none" stroke="${SC.paper}" stroke-width="1.8" stroke-linecap="round"/>`,
 clockOff:c=>`<circle cx="10" cy="10" r="7.8" fill="none" stroke="${SC.grey}" stroke-width="1.6"/>`,
 flame:c=>`<path d="${FL}" fill="${c}"/>`,
 flameOff:c=>`<path d="${FL}" fill="none" stroke="${SC.ink}" stroke-width="1.4" stroke-dasharray="2.5 2"/>`,
 shield:c=>`<path d="M10 1.5L17 4.2V9.6C17 14.2 13.6 17.4 10 18.6C6.4 17.4 3 14.2 3 9.6V4.2Z" fill="${c}"/>`,
 flag:c=>`<rect x="3" y="2" width="1.8" height="17" fill="${c}"/><path d="M4.8 2.6H17L14.4 6.8L17 11H4.8Z" fill="${c}"/>`,
 flagOff:c=>`<rect x="3" y="2" width="1.6" height="17" fill="${SC.grey}"/><path d="M4.6 2.6H17L14.4 6.8L17 11H4.6Z" fill="none" stroke="${SC.grey}" stroke-width="1.4"/>`,
 group:c=>`<circle cx="5" cy="6" r="2.4" fill="${c}"/><circle cx="15" cy="6" r="2.4" fill="${c}"/><circle cx="10" cy="4.6" r="2.8" fill="${c}"/><path d="M1.5 18V12C1.5 10 3 9.2 5 9.2S8.5 10 8.5 12V18ZM11.5 18V12C11.5 10 13 9.2 15 9.2S18.5 10 18.5 12V18Z" fill="${c}"/><path d="M6 19V11.4C6 9 7.6 8.2 10 8.2S14 9 14 11.4V19Z" fill="${c}"/>`,
 personOff:c=>`<circle cx="10" cy="4.2" r="2.7" fill="none" stroke="${SC.grey}" stroke-width="1.4"/><path d="M4.9 19.3V12.6C4.9 10 6.6 9.3 10 9.3S15.1 10 15.1 12.6V19.3Z" fill="none" stroke="${SC.grey}" stroke-width="1.4"/>`,
 groupOff:c=>`<circle cx="10" cy="5" r="3" fill="none" stroke="${SC.grey}" stroke-width="1.4"/><path d="M4.5 18.5V12.4C4.5 10 6.6 9 10 9S15.5 10 15.5 12.4V18.5Z" fill="none" stroke="${SC.grey}" stroke-width="1.4"/>`,
 screen:c=>`<rect x="5" y="1.5" width="10" height="17" rx="2" fill="${c}"/><rect x="6.6" y="4" width="6.8" height="10.6" fill="${SC.paper}" opacity=".45"/>`,
 square:c=>`<rect x="2" y="2" width="16" height="16" fill="${c}"/>`,
 squareHatch:c=>`<rect x="2.6" y="2.6" width="14.8" height="14.8" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M3 11L11 3M3 17L17 3M9 17L17 9" stroke="${c}" stroke-width="1.6"/>`
};
const SGAP=4,SU=20;
let clipN=0;
/* one row of n symbols (n may be fractional: the last one is cut), wrapped at per */
function rowSvg(parts,per){
  const items=[];parts.forEach(p=>{const whole=Math.floor(p.n+1e-9),fr=+(p.n-whole).toFixed(3);for(let i=0;i<whole;i++)items.push({g:p.g,c:p.c,f:1});if(fr>0.004)items.push({g:p.g,c:p.c,f:fr})});
  const lines=Math.max(1,Math.ceil(items.length/per)),W=per*(SU+SGAP)-SGAP,H=lines*(SU+SGAP)-SGAP;
  let o="";items.forEach((it,i)=>{const x=(i%per)*(SU+SGAP),y=Math.floor(i/per)*(SU+SGAP);let inner=GLYPH[it.g](SC[it.c]||it.c);
    if(it.f<1){const id="cl"+(++clipN);inner=`<clipPath id="${id}"><rect x="0" y="0" width="${(SU*it.f).toFixed(2)}" height="${SU}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`}
    o+=`<g transform="translate(${x} ${y})"><g class="s" style="--i:${i}">${inner}</g></g>`});
  return {svg:`<svg class="syms" viewBox="0 0 ${W} ${H}" aria-hidden="true">${o}</svg>`,count:items.length}}


/* rows: [label, number shown, parts]. A part is [shape, colour, how many]. key: [shape, colour, what one stands for]. per: shapes in a line. */
const of100=(g,c,n)=>[[g,c,n],[g+'Off','grey',Math.floor(100-n)]]
const ROWS={
 F05:{title:'US jobs held by 22 to 25 year olds in work most exposed to AI',key:['person','red','1 in 100 of the jobs there would be, had they kept pace with less exposed work'],per:25,rows:[['Had it kept pace with less exposed work','100%',[['person','blue',100]]],['June 2026','81%',of100('person','red',81)]],note:'The number of these jobs fell about 11% from November 2022 to June 2026. Less exposed work grew about 10%.'},
 T08:{title:'Customer issues solved per hour, compared with no AI',key:['doc','green','one-tenth of the usual hourly number'],per:12,rows:[['Without AI','the usual number',[['doc','blue',10]]],['With AI','about 15% more',[['doc','green',11.5]]]]},
 F27:{title:'Final problems solved without help',key:['square','green','1 in 100 problems'],per:25,rows:[['Practised with AI','57%',[['square','red',57]]],['Practised without','74%',[['square','green',74]]]]},
 P61:{title:'Canberra violence victims who said they would harm the offender, given the chance',key:['person','red','1 in 100 victims interviewed'],per:25,rows:[['Case sent to court','45%',of100('person','red',45)],['Case sent to a meeting','9%',of100('person','green',9)]]},
 Groceries:{title:'What people in Canada said about grocery costs, February 2024',key:['person','green','1 in 100 people asked'],per:25,rows:[['Ottawa should do more','72%',of100('person','green',72)],['New competitors would help','52%',of100('person','blue',52)]]},
 Housing:{title:'Back more government-supplied affordable housing',key:['person','green','1 in 100 people asked'],per:25,rows:[['Canada, August 2023','79%',of100('person','green',79)]]},
 Influence:{title:'Say lobbyists have too much influence on Congress',key:['person','red','1 in 100 people asked'],per:25,rows:[['US, July 2023','73%',of100('person','red',73)]]},
 Limits:{title:'Want limits on campaign spending, US, July 2023',key:['person','blue','1 in 100 people asked'],per:25,rows:[['Democrats','76%',of100('person','blue',76)],['Republicans','71%',of100('person','red',71)]]},
 Threshold:{title:'BC districts where most voters said yes, 2005',key:['square','green','1 electoral district'],per:20,rows:[['Yes','77 of 79',[['square','green',77],['square','grey',2]]]]},
 F14:{title:'BC’s 2005 vote, and the bar it had to clear',key:['person','green','1 in 100 votes'],per:20,rows:[['Voted yes','57.69%',[['person','green',57.69]]],['Needed','60%',[['personOff','grey',60]]]]},
 P86:{title:'Boycotted companies that publicly gave way, US newspapers, 1990 to 2007',key:['flag','green','1 in 100 boycotted companies in the study'],per:25,rows:[['Gave way','23%',of100('flag','green',23)]]},
 Members:{title:'Credit union memberships in the US',key:['person','green','10 million memberships'],per:15,rows:[['End of 2019','120.4 million',[['person','blue',12.04]]],['End of 2025','144.7 million',[['person','green',14.47]]]]},
 Unions:{title:'Credit unions in the US',key:['square','red','100 credit unions'],per:20,rows:[['End of 2019','5,236',[['square','blue',52.36]]],['End of 2025','4,287',[['square','red',42.87]]]]},
 Seeds:{title:'US acres planted with seed from two companies, 2018–20',key:['square','red','1 in 100 acres'],per:25,rows:[['Corn','72%',[['square','red',72],['square','grey',28]]],['Soybeans','66%',[['square','red',66],['square','grey',34]]]]},
 M01:{title:'Profits of Canada’s three largest grocers',key:['coin','red','$100 million'],per:18,rows:[['2019','$2.4 billion',[['coin','blue',24]]],['2022','$3.6 billion',[['coin','red',36]]]]},
 M05:{title:'Air Canada routes between Canada’s top 35 cities where WestJet competes',key:['square','blue','1 in 100 of Air Canada’s routes that year'],per:25,rows:[['2019','72%',[['square','blue',72],['square','grey',28]]],['2023','61%',[['square','red',61],['square','grey',39]]]],note:'Air Canada flew 12% fewer of these routes in 2023 than in 2019.'},
 M06:{title:'US farm prices: what cost $1 in 1990 cost this much in 2020',key:['coin','red','10 cents'],per:20,rows:[['In 1990','$1',[['coin','blue',10]]],['Crop prices, 2020','$1.56',[['coin','ochre',15.6]]],['Corn, soybean and cotton seed, 2020','$5.63',[['coin','red',56.3]]]],note:'Our math from the rises in the report: 56% and 463%.'},
 M09:{title:'Share of US food retail sales made by the four largest chains',key:['basket','red','1 in 100 dollars of all US food retail sales'],per:20,rows:[['1990','13%',[['basket','blue',13],['basket','grey',87]]],['2019','34%',[['basket','red',34],['basket','grey',66]]]]},
 L05:{title:'UK petitions listed on 23 November 2026 that had a government response',key:['doc','green','1 in 40 petitions'],per:20,rows:[['Had a government response','about 1 in 40',[['doc','green',1],['doc','grey',39]]]]},
 L07:{title:'Campaigns to topple a government or win independence that fully succeeded, 1900 to 2019',key:['flag','green','1 in 100 campaigns'],per:25,rows:[['Nonviolent','51%',of100('flag','green',51)],['Violent','26%',of100('flag','red',26)]],note:'Another 16% of nonviolent and 12% of violent campaigns had limited success.'},
 L08:{title:'Average size of a nonviolent campaign at its peak',key:['person','green','1 in every 1,000 people in the country'],per:27,rows:[['1980s','about 2%',[['person','blue',20]]],['1990s','2.7%',[['person','green',27]]],['2010 to 2019','1.3%',[['person','red',13]]]]},
 LC06:{title:'Lobbying reports naming Bill C-39, posted to 30 November 2026',key:['doc','red','1 report'],per:30,rows:[['Name someone in the House of Commons','153 of 265',[['doc','red',153],['doc','grey',112]]]]},
 Division:{title:'The final vote on Bill C-39, 3 December 2026',key:['person','ink','1 member of Parliament'],per:26,rows:[['Yes','169',[['person','green',169]]],['No','153',[['person','red',153]]]]},
 P47:{title:'The US Senate vote for a six-hour day, 1933',key:['person','ink','1 senator'],per:27,rows:[['Yes','53',[['person','green',53]]],['No','30',[['person','red',30]]]]},
 P83:{title:'Online ad money in Canada, 2022',key:['coin','red','1 in 100 dollars'],per:20,rows:[['Two platforms','about 80%',[['coin','red',80],['coin','grey',20]]]]},
 P84:{title:'Ad money in 2025, in US dollars',key:['coin','ochre','$10 billion'],per:15,rows:[['Meta','$196.2 billion',[['coin','blue',19.62]]],['Google','$294.7 billion',[['coin','red',29.47]]]]},
 P89:{title:'UK personal current account customers who changed banks in a year',key:['person','green','1 in 100 personal current account customers'],per:25,rows:[['Changed, 2016 report','3%',of100('person','green',3)]]},
 F17:{title:'Proposals where US Republicans and Democrats ended up closer together',key:['doc','green','1 proposal'],per:13,rows:[['Gap got smaller','22 of 26',[['doc','green',22],['doc','grey',4]]]]},
 T27:{title:'Climate proposals France’s president said he would support',key:['doc','green','1 proposal'],per:25,rows:[['Promised','146 of 149',[['doc','green',146],['doc','grey',3]]]]},
 P98:{title:'Straight from a national centre to local branches',key:['group','red','1 membership group'],per:16,rows:[['Groups that stayed that way','6 of 46',[['group','red',6],['groupOff','grey',40]]]]},
 P26:{title:'Cultural and prescribed burn projects in BC',key:['flame','red','1 burn project'],per:25,rows:[['Completed in 2025','76',[['flame','red',76]]],['Planned for 2026','almost 150',[['flameOff','ink',150]]]]},
 P33:{title:'US household wealth held by the richest 1%',key:['coin','red','1 in 100 dollars'],per:20,rows:[['1989','22.8%',[['coin','blue',22.8]]],['Mid-2026','29.1%',[['coin','red',29.1]]]]},
 P15:{title:'Years of full-time pay for the median Vancouver home',key:['clock','red','1 year of full-time pay'],per:18,rows:[['1971, minimum wage','8.6 years',[['clock','blue',8.6]]],['2021, minimum wage','34.6 years',[['clock','red',34.6]]],['1971, factory pay','3.2 years',[['clock','blue',3.2]]],['2021, factory pay','17.3 years',[['clock','red',17.3]]]],note:'Our math. 1971 counts detached houses only. 2021 counts all owned homes, condos included. Factory pay is Vancouver’s in 1971 and BC’s in 2021.'},
 Count:{title:'Humanoid robots counted so far',key:['square','ink','1,000 robots'],per:20,rows:[['Made in 2024','fewer than 2,000',[['square','blue',2]]],['Made in 2025','more than 20,000',[['square','blue',20]]],['Shipped in 2026, to the end of September','more than 38,000',[['square','red',38]]]]},
 M03:{title:'Canadians who said only one or two grocery stores are within 15 minutes of home',key:['person','ink','1 in 100 people asked'],per:25,rows:[['Everyone asked','24%',of100('person','blue',24)],['Those who walk to the store','39%',of100('person','red',39)]],note:'By the way they usually travel. Most people drive. Another 5% of everyone asked said there were none.'},
 M13:{title:'The bread price-fixing fine',key:['coin','ink','$1 million'],per:25,rows:[['Canada Bread, 2023','$50 million',[['coin','red',50]]]]},
 M15:{title:'Highly concentrated industries in Canada',key:['square','ink','1 industry'],per:14,rows:[['2005','19',[['square','blue',19]]],['2018','27',[['square','red',27]]]],note:'Out of a little over 300 industries. Industries with withheld figures are not counted.'},
 Fares:{title:'A $100 fare, with one more airline on the route',key:['coin','ink','$1'],per:25,rows:[['Without the extra airline','$100',[['coin','blue',100]]],['With it, on average','$91',[['coin','green',91],['coin','grey',9]]]],note:'Our example. The Bureau found fares 9% lower on average, or $27.80.'},
 M14:{title:'Average price change after European mergers',key:['square','ink','1% added to the price'],per:25,rows:[['Less concentrated markets','around zero',[]],['More concentrated markets','6.5% to 9.7%',[['square','red',6.5],['squareHatch','red',3.2]]]],note:'Averages from the paper’s Table 4, across four ways of measuring concentration. Solid is the lowest average, striped runs to the highest. Small sample.'},
 P70:{title:'How much of the productivity slowdown in many OECD countries is put down to this',key:['square','ink','one-sixth of the slowdown'],per:12,rows:[['Slower growth in what people know and can do','nearly one-sixth',[['square','red',1],['square','grey',5]]]]},
 P80:{title:'Human page views on Wikipedia, for every 100 a year before',key:['doc','ink','1 in 100 of the page views in the same months of 2024'],per:25,rows:[['Those months in 2024','100%',[['doc','blue',100]]],['The same months in 2025','about 92%',[['doc','red',92],['doc','grey',8]]]]},
 CoopAccounts:{title:'Central Co-op’s operating loss',key:['coin','ink','US$10,000'],per:22,rows:[['2023','US$647,000',[['coin','red',64.7]]],['2024','US$272,000',[['coin','blue',27.2]]]]},
 P96:{title:'Montgomery’s bus boycott, month by month',key:['square','ink','1 month'],per:13,rows:[['The whole boycott','13 months',[['square','green',13]]],['The last month, with no carpool','1 month',[['square','red',1]]]]},
 T21:{title:'Estimated local activity for each dollar given, one Kenyan county',key:['coin','ink','10 cents'],per:25,rows:[['Given','$1',[['coin','blue',10]]],['Local activity over 29 months','$2.44',[['coin','green',24.4]]]],note:'A rough estimate. The study can’t rule out that the true figure is $1 or less.'},
 P35:{title:'Sierra Leone: the early economic gains, by the later follow-up',key:['rise','ink','a third of the gains'],per:6,rows:[['Still there','about two-thirds',[['rise','green',2],['rise','grey',1]]]],note:'Our math: the paper says one-third had gone.'},
 B05:{title:'Shootings near the lots, compared with lots left alone, Philadelphia',key:['square','ink','1 in 100 of the shootings expected if the lots were left alone'],per:25,rows:[['Near cleaned lots','90.8%',[['square','blue',90.8]]],['Near greened lots','93.2%',[['square','green',93.2]]]],note:'Our math from the falls in the study: 9.2% and 6.8%.'},
 Make:{title:'US adults who made or performed art',key:['person','green','1 in 100 adults'],per:25,rows:[['2017','31.9%',of100('person','blue',31.9)],['2022','42.8%',of100('person','green',42.8)]]}
}
 /* days: what happened when, on one line. A point is [day of the year, date, what happened]. */
const DAYS={
 Posted:{title:'Talked, voted, then made public',pts:[[266,'23 September','They talked'],[281,'8 October','The House voted'],[293,'20 October','The report became public']]}
}
/* lines: a run of years, drawn like the robot line graph. A point is [year, value, label or nothing]; gap: the years with no figure, dashed. */
const LINES={
 Packers:{title:'Share of US animals bought and processed by the four largest companies',max:100,step:25,unit:'%',ticks:[1980,1995,2010,2019],lines:[{c:'red',name:'Cattle',pts:[[1980,36,'36%'],[1995,81,'Cattle 81%'],[2010,85,'85%'],[2019,85,'85%']]},{c:'blue',name:'Hogs',pts:[[1980,34,'34%',1],[1995,46,'Hogs 46%',1],[2010,65,'65%',1],[2019,67,'67%',1]]}]},
 P99:{title:'Wages and profits as a share of the US economy',max:60,step:20,unit:'%',ticks:[1952,1970,1990,2010,2025],lines:[{c:'red',name:'Wages and salaries',thin:1,pts:[[1952,50.5],[1953,51.1],[1954,50.5],[1955,49.9],[1956,51],[1957,50.6],[1958,50.1],[1959,49.8],[1960,50.3],[1961,49.9],[1962,49.6],[1963,49.4],[1964,49.4],[1965,49],[1966,49.2],[1967,49.9],[1968,50.2],[1969,50.9],[1970,51.4,'Wages and salaries 51.4%'],[1971,50.2],[1972,49.9],[1973,49.7],[1974,50],[1975,48.4],[1976,48],[1977,47.8],[1978,47.7],[1979,47.7],[1980,48.1],[1981,47.1],[1982,47.5],[1983,46.2],[1984,45.7],[1985,45.7],[1986,45.9],[1987,46.5],[1988,46.6],[1989,45.8],[1990,46],[1991,45.7],[1992,45.5],[1993,44.9],[1994,44.4],[1995,44.7],[1996,44.8],[1997,45.2],[1998,46.1],[1999,46.3],[2000,47.1],[2001,46.8],[2002,45.7],[2003,44.9],[2004,44.4],[2005,43.6],[2006,43.8],[2007,44.2],[2008,44.2],[2009,43.2],[2010,42.3],[2011,42.5],[2012,42.6],[2013,42.1],[2014,42.5],[2015,43],[2016,43],[2017,43.2],[2018,43.1],[2019,43.3],[2020,44.3],[2021,43.5],[2022,42.7],[2023,42.2],[2024,42.3],[2025,42.2,'42.2%']]},{c:'blue',name:'Company profits after tax',thin:1,pts:[[1952,6],[1953,6],[1954,6],[1955,7],[1956,6.9],[1957,6.4],[1958,5.5],[1959,6.4],[1960,5.9],[1961,5.6],[1962,5.9],[1963,6.1],[1964,6.6],[1965,7.2],[1966,7.1],[1967,6.6],[1968,6.5],[1969,5.9],[1970,5.1,'Company profits 5.1%',-34],[1971,5.5],[1972,6],[1973,7.1],[1974,7.4],[1975,6.4],[1976,7.3],[1977,7.7],[1978,8.2],[1979,8.4],[1980,7.2],[1981,6.4],[1982,5.4],[1983,5.4],[1984,5.4],[1985,4.8],[1986,3.8],[1987,4.6],[1988,5.1],[1989,4.8],[1990,4.8],[1991,5],[1992,5.1],[1993,5.2],[1994,6],[1995,6.6],[1996,6.7],[1997,6.9],[1998,5.9],[1999,5.9],[2000,5.4],[2001,5.2],[2002,5.9],[2003,6.8],[2004,8.3],[2005,10.2],[2006,10.6],[2007,9.8],[2008,8],[2009,9],[2010,10.7],[2011,10.2],[2012,11.6],[2013,11],[2014,11.1],[2015,10.1],[2016,9.9],[2017,10.2],[2018,9.8],[2019,9.6],[2020,10.3],[2021,12.2],[2022,11.5],[2023,11.7],[2024,11.9],[2025,11.3,'11.3%']]}],note:'Every year from 1952 to 2025. Our math from Federal Reserve tables: each divided by GDP. Wages leave out benefits such as health plans and pensions.'},
 P16:{title:'Hours of work at the US federal minimum wage for one month’s rent',max:240,step:60,ticks:[1950,1970,1990,2010,2024],lines:[{c:'red',pts:[[1950,56,'56 hours',1],[1960,71],[1970,67.5],[1980,78.4],[1990,117.6,'118 hours'],[2000,116.9],[2024,205.1,'205 hours']],gap:2000}],note:'Our math. 1950 to 2000 are census figures; 2024 is from a different Census Bureau survey. Rent includes utilities. Some states set a higher minimum wage. The dashed part has no figures in between.'},
 P14:{title:'Years of full-time factory pay for the median US home',max:7,step:1,ticks:[1950,1970,1990,2010,2024],lines:[{c:'red',pts:[[1950,2.7,'2.7 years'],[1960,2.7],[1970,2.5],[1980,3.2],[1990,3.5,'3.5 years'],[2000,4],[2024,6.2,'6.2 years']],gap:2000}],note:'Our math, using factory workers’ average pay all the way through. 1950 to 2000 are single-family homes from the census; 2024 is from a different Census Bureau survey. The dashed part has no figures in between.'},
 P24:{title:'US children in poverty, by the Supplemental Measure',max:16,step:4,unit:'%',ticks:[2017,2018,2019,2020,2021,2022],lines:[{c:'red',pts:[[2017,14.2,'14.2%'],[2018,13.7],[2019,12.6],[2020,9.7,'9.7%'],[2021,5.2,'5.2%',1],[2022,12.4,'12.4%']]}],note:'The Census Bureau changed part of its method in 2019. All six figures come from the same table.'},
 P74:{title:'UK students who pasted AI text into assessed work',max:16,step:4,unit:'%',ticks:[2024,2025,2026],lines:[{c:'red',pts:[[2024,3,'3%'],[2025,8,'8%'],[2026,12,'12%']]}]},
 P22:{title:'Workers who are in a union',max:40,step:10,unit:'%',ticks:[1983,1997,2025],lines:[{c:'red',name:'Canada',pts:[[1997,30.9,'Canada 30.9%'],[2025,28.5,'28.5%']]},{c:'blue',name:'US',pts:[[1983,20.1,'US 20.1%'],[2025,10,'10.0%']]}],note:'First and last figures only. The straight lines join them; they don’t show the years between.'},
 P91:{title:'Loblaw food sales growth in the same stores',max:8,step:2,unit:'%',ticks:[2023.45,2024.2,2024.45],names:['Spring 2023','Early 2024','Boycott, spring'],lines:[{c:'red',pts:[[2023.45,6.1,'6.1%'],[2024.2,3.4,'3.4%'],[2024.45,.2,'0.2%']]}],note:'Growth over the same weeks a year before.'},
 L06:{title:'New energy co-ops registered in Germany each year',max:240,step:60,ticks:[2008,2010,2012,2014,2016],lines:[{c:'green',pts:[[2008,41,'41',1],[2009,91],[2010,146],[2011,199,'199'],[2012,174],[2013,175,'175'],[2014,65],[2015,49],[2016,27,'27']]}]},
 M10:{title:'US prescription claims managed by the three largest',max:100,step:25,unit:'%',ticks:[2004,2010,2016,2023],lines:[{c:'red',pts:[[2004,52,'52%'],[2016,70,'70%'],[2023,79,'79%']]}],note:'Three figures. The lines join them.'}
}
LINES.P01=LINES.P24
function lineHTML({title,max,step,unit='',ticks,names,lines,note}){
 const all=lines.flatMap(l=>l.pts),x0=Math.min(...all.map(p=>p[0])),x1=Math.max(...all.map(p=>p[0]))
 const X=v=>70+(v-x0)/(x1-x0)*430,Y=v=>250-v/max*220,f=n=>n.toFixed(1)
 let o=''
 for(let v=0;v<=max;v+=step)o+='<line x1="54" x2="530" y1="'+f(Y(v))+'" y2="'+f(Y(v))+'" stroke="#151413" stroke-opacity="'+(v?.14:1)+'"/><text x="46" y="'+f(Y(v)+5)+'" text-anchor="end" class="ax">'+v+unit+'</text>'
 ticks.forEach((t,i)=>{o+='<text x="'+f(X(t))+'" y="274" text-anchor="'+(names&&i===ticks.length-1?'end':'middle')+'" class="ax"'+(names&&i===ticks.length-1?' dx="40"':names&&i===1?' dx="-24"':'')+'>'+(names?names[i]:t)+'</text>'})
 lines.forEach(({c,pts,gap,thin})=>{const col=SC[c]
  pts.slice(1).forEach((p,i)=>{const a=pts[i];o+='<line x1="'+f(X(a[0]))+'" y1="'+f(Y(a[1]))+'" x2="'+f(X(p[0]))+'" y2="'+f(Y(p[1]))+'" stroke="'+col+'" stroke-width="3" stroke-linecap="round"'+(a[0]===gap?' stroke-dasharray="2 8"':'')+'/>'})
  pts.forEach(([x,y,label,below])=>{if(!thin||label)o+='<circle data-v="'+y+'" cx="'+f(X(x))+'" cy="'+f(Y(y))+'" r="5" fill="'+col+'"/>'
   if(label)o+='<text x="'+f(X(x))+'" y="'+f(Y(y)+(below===1?24:below||-13))+'" text-anchor="'+(x===x1?'end':x===x0?'start':'middle')+'"'+(x===x1?' dx="10"':x===x0?' dx="-6"':'')+' class="lb" fill="'+col+'">'+esc(label)+'</text>'})})
 const alt=title+': '+lines.map(l=>(l.name?l.name+' ':'')+l.pts.map((p,i)=>(names?names[i]:p[0])+', '+p[1]+unit).join('; ')).join('. ')+'.'
 return '<figure class="drawnChart line"><figcaption class="top">'+esc(title)+'</figcaption><svg viewBox="-12 0 572 286" role="img" aria-label="'+esc(alt)+'">'+o+'</svg>'+(note?'<figcaption>'+esc(note)+'</figcaption>':'')+'</figure>'
}
function rowsHTML({title,key,per,rows,note}){
 return '<figure class="shapes"><figcaption>'+esc(title)+'</figcaption><p class="one"><svg width="22" height="22" viewBox="0 0 20 20" aria-hidden="true">'+GLYPH[key[0]](SC.ink)+'</svg>= '+esc(key[2])+'</p>'+
 rows.map(([label,n,parts])=>'<div class="shapeRow"><p><b>'+esc(n)+'</b> '+esc(label)+'</p>'+rowSvg(parts.map(([g,c,n])=>({g,c,n})),per).svg.replace(/<svg.*><\/svg>$/,s=>parts.length?s:'')+'</div>').join('')+(note?'<p class="one">'+esc(note)+'</p>':'')+'</figure>'
}
function daysHTML({title,pts}){
 const a=pts[0][0],z=pts[pts.length-1][0],X=d=>20+(d-a)/(z-a)*520
 return '<figure class="drawnChart line"><figcaption class="top">'+esc(title)+'</figcaption><svg viewBox="0 0 560 126" role="img" aria-label="'+esc(pts.map(p=>p[1]+': '+p[2]).join('. '))+'"><line x1="20" x2="540" y1="56" y2="56" stroke="'+SC.ink+'" stroke-width="3"/>'+
 pts.map(([d,date,what],i)=>{const at=' x="'+X(d).toFixed(1)+'" text-anchor="'+(i===0?'start':i===pts.length-1?'end':'middle')+'"';return '<circle cx="'+X(d).toFixed(1)+'" cy="56" r="8" fill="'+SC[['green','red','blue'][i%3]]+'"/><text y="32" class="lb"'+at+'>'+esc(date)+'</text><text y="'+(i&&i<pts.length-1?112:88)+'" class="ax"'+at+'>'+esc(what)+'</text>'}).join('')+'</svg></figure>'
}
function posterHTML({svg,key,note}){
 return '<figure class="poster">'+svg+'<ul>'+key.map(([c,l])=>'<li><i style="'+(c==='ring'?'border-radius:50%':c?'background:'+c:'border-style:dashed')+'"></i>'+esc(l)+'</li>').join('')+'</ul>'+(note?'<figcaption>'+esc(note)+'</figcaption>':'')+'</figure>'
}
climateDrawings()
function drawingHTML(id){
 if(DRAWN[id])return '<figure class="drawnChart">'+DRAWN[id]+(DRAWN_KEY[id]?'<figcaption>'+esc(DRAWN_KEY[id])+'</figcaption>':'')+'</figure>'
 if(POSTER_FOR[id])return posterHTML(POSTERS[POSTER_FOR[id]])
 if(ROWS[id])return rowsHTML(ROWS[id])
 if(LINES[id])return lineHTML(LINES[id])
 if(DAYS[id])return daysHTML(DAYS[id])
 return ''
}
