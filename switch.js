const SPEND=[
 {id:'food',name:'Groceries',year:8579,near:45,chain:17},
 {id:'out',name:'Eating out',year:3316,near:65,chain:30},
 {id:'wear',name:'Clothes',year:2716,near:39.3,chain:13.6}
]
const HOMES=14978940
const BILLS=[
 {id:'bell',name:'Bell',month:57.36,one:'phone line',took:24468,owner:'BCE, Bell’s owner,',src:'BCE annual report, 2025',url:'https://www.bce.ca/cs-assets/2025-bce-annual-financial-report.pdf-blt5d552f866d8a58a3'},
 {id:'telus',name:'TELUS',month:57.01,one:'phone line',took:20346,owner:'TELUS',src:'TELUS annual report, 2025',url:'https://assets.ctfassets.net/fltupc9ltp8m/oDbBn1dVdosXG5EbYF27G/c87fdad994e358e155179aa886bd8ad2/Feb2726_TELUS_AR25_Eng_FINAL-s.pdf'},
 {id:'rogers',name:'Rogers',month:136.30,one:'cable account',took:21712,owner:'Rogers',src:'Rogers annual report, 2025',url:'https://about.rogers.com/wp-content/uploads/Rogers-2025-Annual-Report.pdf'}
]
const JOIN=[[100],[1000],[10000],[100000],[Math.ceil(HOMES*.035),'3.5% of homes in Canada'],[Math.ceil(HOMES*.05),'1 in 20 homes in Canada'],[Math.ceil(HOMES*.1),'1 in 10 homes in Canada']]
const PART=[[.1,'A tenth'],[.25,'A quarter'],[.5,'Half'],[1,'All of it']]
const THINGS=['care','bed','solar','ev']
const MOVE={pick:['food'],join:2,part:0,thing:'care',bill:'bell'}
const moveHomes=()=>JOIN[MOVE.join][0]
const movePicked=()=>SPEND.filter(s=>MOVE.pick.includes(s.id))
const moveSum=f=>movePicked().reduce((n,s)=>n+moveHomes()*PART[MOVE.part][0]*f(s),0)
const moveTotal=()=>moveSum(s=>s.year)
const moveStays=()=>moveSum(s=>s.year*(s.near-s.chain)/100)
const moveThing=()=>shownPrices().find(r=>r.id===MOVE.thing)
const moveCount=()=>Math.floor(moveStays()/countedCost(moveThing()))
const bigMoney=n=>n>=1e9?'$'+(n/1e9).toFixed(1).replace(/\.0$/,'')+' billion':n>=1e6?'$'+(n/1e6).toFixed(1).replace(/\.0$/,'')+' million':money(Math.round(n))
const moveNoun={care:['child','children'],bed:['raised garden bed','raised garden beds'],solar:['solar carport','solar carports'],ev:['gas car made electric','gas cars made electric']}
const moveCounted=n=>whole(n)+' '+moveNoun[MOVE.thing][n===1?0:1]
const moveSaid=n=>(MOVE.thing==='care'?'A year of child care fees for ':'')+moveCounted(n)
const THINGNAME={care:'Child care',bed:'Garden beds',solar:'Solar carports',ev:'Electric cars'}
const moveStep=n=>{for(let p=1;;p*=10)for(const k of [1,2,5])if(n<=48*k*p)return k*p}
const HOUSEMARK='<path d="M-12 11V-3L0 -13L12 -3V11Z"/><path d="M-3 11V3H3V11"/>'
const THINGMARK={
 care:'<circle cy="-6" r="6"/><path d="M-9 12c0-9 4-12 9-12s9 3 9 12Z"/>',
 bed:'<path d="M-13 2H13V12H-13Z"/><path d="M-7 2c-4-5-3-9-1-11c3 3 4 7 1 11M1 2c-4-6-3-11 0-14c3 3 4 9 0 14M8 2c-3-4-2-8 0-10c3 3 3 7 0 10"/>',
 solar:'<path d="M-13 1L-7 -10H13L7 1Z"/><path d="M-10 -4.500H10M-1 -10L-5 1M6 -10L2 1M-9 1V12M5 1V12"/>',
 ev:'<path d="M-13 7V0L-8 -2L-4 -9H6L10 -2L13 0V7Z"/><circle cx="-7" cy="8" r="3.500"/><circle cx="7" cy="8" r="3.500"/>'
}
const THINGFILL={care:'#efbc55',bed:'#c1d971',solar:'#739cea',ev:'#60bea0'}
const moveMarks=(n,step,y,mark,fill)=>`<g fill="${fill}" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">${loop(Math.max(1,Math.ceil(n/step)),i=>`<g transform="translate(${90+i%12*40} ${y+Math.floor(i/12)*33})">${mark}</g>`)}</g>`
function moveArt(){
 if(!movePicked().length)return textAt(310,250,'Choose something to move.',word(20))
 const homes=moveHomes(),n=moveCount()
 return sheet(510,textAt(310,38,whole(homes)+' homes move',word(16))+textAt(310,88,bigMoney(moveTotal()),narrow.matches?54:50,'middle','#194887','Book')+
  moveMarks(homes,moveStep(homes),126,HOUSEMARK,'#f5cd61')+
  `<path d="M310 252V276M302 268L310 277L318 268" fill="none" stroke="${ink}" stroke-width="2"/>`+
  (narrow.matches?textAt(310,300,bigMoney(moveStays())+' more could',25)+textAt(310,326,'stay in the province',25):textAt(310,312,bigMoney(moveStays())+' more could stay in the province',16))+
  (n?moveMarks(n,moveStep(n),346,THINGMARK[MOVE.thing],THINGFILL[MOVE.thing]):textAt(310,390,'Not enough for one yet.',word(18))))
}
function moveHint(){
 if(!movePicked().length)return 'Pick groceries, eating out or clothes.'
 const a=moveStep(moveHomes()),n=moveCount(),b=moveStep(Math.max(1,n))
 return `Each house: ${a===1?'1 home':'up to '+whole(a)+' homes'}.${n?` Each picture below: ${b===1?moveCounted(1):'up to '+moveCounted(b)}.`:''}`
}
const moveBill=()=>BILLS.find(b=>b.id===MOVE.bill)
function billOut(){
 const b=moveBill(),lost=moveHomes()*b.month*12,share=lost/(b.took*1e6)*100
 return `<b>${bigMoney(lost)} a year</b><p>That is about how much less ${b.name} would take in if ${whole(moveHomes())} homes each moved one average ${b.one} to a different company. It is ${share<.1?'less than 0.1%':'about '+share.toFixed(1)+'%'} of what ${b.owner} took in from all its businesses in 2025.${share<1?' Try more homes.':''}</p>`
}
function moveOut(){
 const ok=movePicked().length,j=JOIN[MOVE.join],n=moveCount()
 panel.querySelectorAll('[data-spend]').forEach(b=>b.setAttribute('aria-pressed',MOVE.pick.includes(b.dataset.spend)))
 panel.querySelectorAll('[data-part]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.part===MOVE.part))
 panel.querySelectorAll('[data-thing]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.thing===MOVE.thing))
 const said=whole(j[0])+' homes'+(j[1]?' · '+j[1]:'')
 $('joinOut').textContent=said;$('joinHomes').setAttribute('aria-valuetext',said)
 $('moveTotal').innerHTML=ok?`<small>Money moved in a year · Canadian dollars</small><b>${bigMoney(moveTotal())}</b><p>If it all goes to chains now, moving it to independent shops could keep about <strong>${bigMoney(moveStays())}</strong> more in the province. That is our estimate, from one 2013 BC study.</p>`:'<p>Choose at least one thing to move.</p>'
 $('moveCould').innerHTML=ok?(n?`<b>${moveSaid(n)}</b><p>That is what ${bigMoney(moveStays())} a year could buy if neighbours pooled it all. In real life it would be spread across wages, suppliers and owners.</p>`:'<p>Not enough for one yet. Add more homes.</p>'):''
 panel.querySelectorAll('[data-bill]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.bill===MOVE.bill))
 $('moveBill').innerHTML=billOut()
 $('hint').textContent=moveHint();draw(moveArt())
}
function numbersPage(){
 const r=t=>shownPrices().find(p=>p.id===t)
 show('01   /   Together',moveArt,moveHint(),
 `<div class="eyebrow">Consumer Union · Real spending, published prices</div><h1>What if we moved our money together?</h1>
 <h2>1. What would you move?</h2>
 <div class="controls" role="group" aria-label="What to move">${SPEND.map(s=>`<button class="choice" data-spend="${s.id}">${s.name}</button>`).join('')}</div>
 <h2>2. How much of it?</h2>
 <div class="controls" role="group" aria-label="How much of it">${PART.map((p,i)=>`<button class="choice" data-part="${i}">${p[1]}</button>`).join('')}</div>
 <h2><label for="joinHomes">3. How many homes join?</label></h2>
 <output id="joinOut" for="joinHomes"></output><input type="range" id="joinHomes" min="0" max="${JOIN.length-1}" step="1" value="${MOVE.join}">
 <div class="aim" id="moveTotal" role="status"></div>
 <h2>What could that do?</h2>
 <div class="controls" role="group" aria-label="What it could pay for">${THINGS.filter(r).map(t=>`<button class="choice" data-thing="${t}">${THINGNAME[t]}</button>`).join('')}</div>
 <div class="aim" id="moveCould" role="status"></div>
 <h2>Would a company notice?</h2>
 <div class="controls" role="group" aria-label="Which company">${BILLS.map(b=>`<button class="choice" data-bill="${b.id}">${b.name}</button>`).join('')}</div>
 <div class="aim" id="moveBill" role="status"></div>
 <blockquote class="movequote">“At times, we have faced product boycotts resulting from political activism, which have reduced demand for our products.”<cite>Coca-Cola, to its investors, February 2026. It does not say which boycotts, or how much. <a href="https://www.sec.gov/Archives/edgar/data/21344/000162828026010047/ko-20251231.htm" target="_blank" rel="noopener noreferrer">Its annual report</a></cite></blockquote>
 <h2>How we would do it</h2>
 <ol class="movesteps">
  <li><a href="#billy"><b><span class="lc">billy</span> shows who gets your money</b><span>Look up a brand. See who owns it and where else to go.</span></a></li>
  <li><a href="#union"><b>We choose one boycott together</b><span>See the real ballot, and vote.</span></a></li>
  <li><a href="#parley-0"><b><span class="lc">parley</span> is where neighbours decide</b><span>Find your town and see what you could build.</span></a></li>
  <li><a href="research-library/index.html"><b>Why it can’t wait</b><span>Read the research.</span></a></li>
 </ol>
 <details><summary>How we worked it out</summary>
  <p>In 2023, the average home in Canada spent ${money(8579)} on groceries, ${money(3316)} on eating out and ${money(2716)} on clothes. Canada had ${whole(HOMES)} homes in the 2021 census. The sums are our math. <a href="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110022201" target="_blank" rel="noopener noreferrer">Statistics Canada, Survey of Household Spending, 2023</a></p>
  <p>One BC study found that 45 cents of each dollar spent at independent shops stayed in the province. At chains it was 17 cents. For restaurants it was 65 and 30. For clothes it was 39 and 14. The study is from 2013 and was done for a union. Most of the independent shops it asked were in the United States. Your province may differ. <a href="https://ccednet-rcdec.ca/sites/ccednet-rcdec.ca/wp-content/uploads/2022/09/independant_bc_small_and_the_british_colombia_economy.pdf" target="_blank" rel="noopener noreferrer">Civic Economics, Independent BC</a></p>
  <p>The phone and cable figures are each company’s own monthly average for one customer in 2025, times 12. Phones and other equipment are not counted. One home can have several phone lines. ${BILLS.map(b=>`<a href="${b.url}" target="_blank" rel="noopener noreferrer">${b.src}</a>`).join(' · ')}</p>
  <p>We count all the money as spent at chains today, so the real change would be smaller. Money that stays is spread across wages, suppliers and owners. It is not one pot. Neighbours would still have to choose to pool some of it. That is what <span class="lc">parley</span> is for.</p>
  <p>The prices are published ones. Garden beds, solar carports and electric cars are US prices, shown in Canadian dollars. We used the top of each range. The electric car article does not say where its range comes from. Each price has its source on <a href="#pool">the price list</a>.</p>
  <p>Why 3.5%? It comes from Erica Chenoweth’s research on mass movements against governments. It counts the share of a country’s people taking part at a movement’s peak. She calls it a tendency, not a law. It was not a study of boycotts, and no percentage guarantees that one will work. <a href="https://www.hks.harvard.edu/sites/default/files/2024-05/Erica%20Chenoweth_2020-005.pdf" target="_blank" rel="noopener noreferrer">Harvard Kennedy School, 2020</a></p>
 </details>`)
 moveOut()
}
document.addEventListener('input',e=>{if(e.target.id==='joinHomes'){MOVE.join=e.target.valueAsNumber;moveOut()}})
document.addEventListener('click',e=>{
 const b=e.target.closest('button'),d=b&&b.dataset
 if(!b||screen!=='numbers')return
 if(d.spend)MOVE.pick=MOVE.pick.includes(d.spend)?MOVE.pick.filter(x=>x!==d.spend):[...MOVE.pick,d.spend]
 else if(d.part)MOVE.part=+d.part
 else if(d.thing)MOVE.thing=d.thing
 else if(d.bill)MOVE.bill=d.bill
 else return
 moveOut()
})
