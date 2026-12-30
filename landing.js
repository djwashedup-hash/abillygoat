const LAND_SRC={
 ilo:['International Labour Organization, Global Wage Report 2024–25','https://www.ilo.org/sites/default/files/2024-11/GWR2024_English_ExecutiveSummary_WEB.pdf'],
 wir:['World Inequality Report 2026','https://wid.world/document/world-inequality-report-2026/'],
 bc:['Civic Economics, Independent BC, 2013','https://ccednet-rcdec.ca/sites/ccednet-rcdec.ca/wp-content/uploads/2022/09/independant_bc_small_and_the_british_colombia_economy.pdf']
}
const landSrc=(k,extra='')=>`<p class="lsrc">${extra}<a href="${LAND_SRC[k][1]}" target="_blank" rel="noopener noreferrer">${LAND_SRC[k][0]} ↗︎</a></p>`
const landArt=(body,box='0 0 620 510')=>`<svg viewBox="${box}" aria-hidden="true">${body}</svg>`
const landGo=(hash,label)=>`<a class="lgo" href="#${hash}">${label}<span aria-hidden="true">→</span></a>`
const landRead=(book,label,page=0)=>`<button class="lgo" data-read="lib:${book}" data-page="${page}">${label}<span aria-hidden="true">→</span></button>`

const landMove=()=>{
 const label=JOIN[MOVE.join][1]?' ('+JOIN[MOVE.join][1].replace('Canada',landName())+')':'',ca=moveHomes()*SPEND[0].year*.1,us=moveHomesUS()*SPEND[0].us*.1,stay=ca*(SPEND[0].near-SPEND[0].chain)/100
 const top=`<b class="lbig">${inUS()?usMoney(us):bigMoney(ca)} a year</b><p>In ${landName()}, if ${whole(hereHomes())} homes${label} moved a tenth of their groceries.</p>`
 return inUS()?top+`<p><b>In Canada: ${bigMoney(ca)} a year</b>, if ${whole(moveHomes())} homes did the same.</p>`
  :top+`<p class="lmove">Moved to independent shops, about <strong>${bigMoney(stay)}</strong> more could stay in the province, if it all goes to chains now. Our estimate, from one 2013 British Columbia study of all kinds of shops, not only grocers.</p><p><b>In the United States: ${usMoney(us)} a year</b>, if ${whole(moveHomesUS())} homes did the same.</p>`
}
const landOwn=two=>inUS()?[two[1],two[0]]:two
const landTook=()=>inUS()?`<h3>And two of the biggest sellers: what each sold in the United States in its latest year</h3>${[...BILLS_US].sort((a,b)=>b.took-a.took).map(b=>`<p class="ltook"><b>${usMoney(b.took*1e6)}</b><span>${b.name}</span></p>`).join('')}`
 :`<h3>And the phone bill: what Canada’s three big companies took in from all their businesses, 2025</h3>${[...BILLS].sort((a,b)=>b.took-a.took).map(b=>`<p class="ltook"><b>${bigMoney(b.took*1e6)}</b><span>${b.name==='Bell'?'BCE (Bell)':b.name}</span></p>`).join('')}`
const landSpend=()=>`<div class="lspend"><h3>What one home spends in a year</h3><div class="ltwo">${landOwn([['Canada','year','C$'],['United States','us','US$']]).map(([land,k,cur])=>`<div><h4>${land}</h4>${SPEND.map(s=>`<p><span>${s.name}</span><b>${cur}${whole(s[k])}</b><i style="width:${s[k]/SPEND[0][k]*100}%"></i></p>`).join('')}</div>`).join('')}</div>
 ${landTook()}</div>`

const landDeal=()=>`<ol class="ldeal">
 <li><b>1935</b><span><em>United States.</em> Social Security: pensions, and help when you lose your job.</span></li>
 <li><b>1962</b><span><em>Canada.</em> Saskatchewan, a province, starts public insurance for doctors’ care.</span></li>
 <li><b>1965</b><span><em>United States.</em> Medicare for older people, Medicaid for people with low incomes.</span></li>
 <li><b>1971</b><span><em>Canada.</em> By now, every province has a public medical plan.</span></li></ol>`

const LAND_LEVERS=[['Your money','Move it somewhere else.','numbers'],['Your vote','Choose the next boycott.','union'],['Your voice','Call the people who represent you.','campaign'],['Your neighbours','Build what’s missing.','parley-0']]

const LAND_DOORS=[['city','Consumer Union','See who owns what you buy, and act together.'],['billy','billy','Follow your money.'],['parley','parley','Take stock with your neighbours and decide together.'],['union','The ballot','Vote on the next boycott.'],['numbers','What we could move','Try it with real spending.'],['wheel-0','Wealth Wheel','Places that do this well.'],['guide','Features','What both apps do.'],['apps','Get the apps','billy and parley, on your phone.']]

const landScene=(id,words,o={})=>`<section class="lscene s-${id}" data-beat="${id}" data-side="${o.side||'r'}" style="--tall:${o.tall||190}vh"><div class="lsay">${words}</div></section>`
const landTao=(lead,old,end,ch)=>landScene('tao',`<div class="ltao"><p class="ltlead">${lead}</p><blockquote>${old}</blockquote>${end?`<p class="ltend">${end}</p>`:''}<footer><cite>Lao Tzu, Tao Te Ching, chapter ${ch}. Translated by James Legge, 1891.</cite></footer></div>`,{tall:150})
const landTool=([id,words,preview])=>`<section class="lstep l-${id}" data-beat="aside"><div class="lwords">${words}</div>${preview?`<div class="lprev">${preview}</div>`:''}</section>`
const LAND_DIAL=[['The world’s problems are actually quite simple to fix.','It’s just a matter of political will. That’s what billy is for.'],
 ['Every month, we hold one company and one politician accountable.','Because waiting four years for accountability isn’t working. You pick the politician and the company.'],
 ['Then you show us your receipts.','We tally up how much money we’ve moved away from that company.'],
 ['Your elected leaders, on speed dial.','When you and your neighbours decide what you want done, write the message together. Or elect one neighbour you all respect to write it.'],
 ['Let them know how you feel. And what would change your mind.','You just say yes. Everybody in your neighbourhood sends that letter with their own signature, or calls. Then team up with other neighbourhoods and send it together, whenever you want.'],
 ['We call them Honourable. Let’s hold them to it.','An honourable leader is well informed, stands on real data, and answers the people they work for. We’ve let that slide, because we’re too busy trying to get through the day and pay our bills. So we keep track of whether they’ve answered the phone calls or emails.'],
 ['We’ve built an accountability system.','It makes the system more accountable to the people every day, not just every four years. It’s starting in Canada and America. We hope to go worldwide, because these problems are easy to fix.']]
const LAND_DIAL_NOW=['','Voting on the company works in billy now. Picking the politician is coming.','Adding receipts works in billy now. The shared total is coming.','Coming to billy.','On iPhone, you can call your MP or member of Congress from billy now. Sending letters together is coming.','Coming to billy.']
const landDialSay=t=>inUS()?t.replace(/onourable/g,'onorable').replace('waiting four years for accountability','waiting for the next election for accountability'):t
const landDial=()=>`<section class="lscene s-dial lparts" data-beat="dial" data-side="r" style="--tall:1080vh">
 ${LAND_DIAL.map(([h,s],i)=>`<div class="lpart" style="--part:${100/LAND_DIAL.length}%"><div class="lsay"><h2>${landDialSay(h)}</h2><p>${landDialSay(s)}</p>${LAND_DIAL_NOW[i]?`<p class="lsrc">${LAND_DIAL_NOW[i]}</p>`:''}${i===LAND_DIAL.length-1?`<p class="lsrc">In billy now: vote on the company and add your receipts. On iPhone, you can also call your MP or member of Congress. Coming: picking the politician, the total we’ve moved together, writing a letter with your neighbours or electing someone to write it, sending it, and tracking answers.${inUS()?' In the United States, billy has office phone numbers but no email addresses, so you’d call or send a letter.':''}</p>${landGo('billy','See billy')}<button type="button" class="lgo" data-jump="office">Find my elected official<span aria-hidden="true">→</span></button>`:''}</div></div>`).join('')}</section>`
const landPrinciples=()=>`<section class="lscene s-principles lparts" data-beat="principles" data-side="r" style="--tall:420vh">
 <div class="lpart" style="--part:48%"><div class="lsay"><h2>Our Principles</h2><p class="lsub">Backed with empirical data</p><p>Every problem here is part of one system. When people struggle just to stay alive, everything else breaks: our time, our health, our minds, our say and our planet. Each part feeds the next.</p></div></div>
 <div class="lpart" style="--part:52%"><div class="lsay"><h2>So we reboot the system.</h2><p>With accountability and agency for everyone in it. Government shouldn’t be a buffer against the real demands of the people it governs.</p><p class="lbooks">${LAND_LOOP.map(([a,b],i)=>`<button data-read="lib:${b}"><i style="background:${['#60bea0','#739cea','#c1d971','#efbc55','#ec8866'][i]}"></i>${b}</button>`).join('')}</p><button class="lgo" data-read="principles">Open Our Principles<span aria-hidden="true">→</span></button><p class="lsrc">This is our case. The books show the evidence for each part, and what cuts against it.</p></div></div></section>`
const USDA_URL='https://ers.usda.gov/sites/default/files/_laserfiche/publications/106795/EIB-256.pdf?v=13378'
const landMoneyUS=()=>`<div class="lpart" style="--part:32%"><div class="lsay"><h2>On groceries, a third goes to four chains.</h2><p>The average American household spends about US${money(Math.round(TYPICAL.total))} a month on groceries. About ${TYPICAL.rows[0].cents} cents of each dollar goes to the country’s four biggest grocery chains.</p><p class="lsrc">Our math: 2023 spending times a 2019 national share. Inside metropolitan areas, the biggest chains hold considerably more. <a href="${US_SPEND_URL}" target="_blank" rel="noopener noreferrer">US Bureau of Labor Statistics ↗︎</a>, <a href="${USDA_URL}" target="_blank" rel="noopener noreferrer">US Department of Agriculture, 2023, printed page 38 ↗︎</a>. The survey counts “consumer units”, close to homes but not the same.</p></div></div>
 <div class="lpart" style="--part:36%"><div class="lsay"><h2>Meet Alex.</h2><p>Alex’s household is an example. It spends the same US${money(Math.round(TYPICAL.total))}. But some of the groceries come from a neighbourhood grocer, a food co-op and a farmers market. That’s about ${TYPICAL.moved.filter(r=>r.local).reduce((a,r)=>a+r.cents,0)} cents of each dollar.</p><p>Alex’s phone says 66% independent.</p>${landGo('billy','Follow your money')}<p class="lsrc">The 66% counts the US$294 billy can place, out of US$${Math.round(TYPICAL.total)}.</p></div></div>`
const landMoney=()=>`<section class="lscene s-money lparts" data-beat="money" data-side="r" style="--tall:640vh">
 <div class="lpart" style="--part:32%"><div class="lsay"><h2>See how much of your money goes to big corporations.</h2><p>billy shows you with each scan. Add your receipts, and it adds up where it all went.</p></div></div>
 ${inUS()?landMoneyUS():`<div class="lpart" style="--part:32%"><div class="lsay"><h2>On groceries and cell phones, most of it.</h2><p>Canada’s average household spends about C${money(Math.round(TYPICAL.total))} a month on groceries and cell phone service. By our estimate, about ${Math.round(TYPICAL.big/TYPICAL.total*100)} cents of each dollar goes to eight big companies.</p><p class="lsrc">Our math: 2023 spending times national shares. Rounded, so parts may not add up exactly. Grocery shares are 2020 figures from the grocers’ own industry group. Loblaw, Sobeys and Metro together are the five biggest grocers’ 79%, less Costco and Walmart. Cell phone shares are from late 2022 and count customers, not dollars. Adapted from <a href="${SPEND_URL}" target="_blank" rel="noopener noreferrer">Statistics Canada, table 11-10-0222-01 ↗︎</a>, which doesn’t endorse this. ${LAND_MONEY.map(([a,b])=>`<a href="${b}" target="_blank" rel="noopener noreferrer">${a} ↗︎</a>`).join(', ')}</p></div></div>
 <div class="lpart" style="--part:36%"><div class="lsay"><h2>Meet Sam.</h2><p>Sam’s household is an example. It spends the same C${money(Math.round(TYPICAL.total))}. But most of the groceries come from a neighbourhood grocer, a food co-op and a farmers market. That’s about ${TYPICAL.moved.filter(r=>r.local).reduce((a,r)=>a+r.cents,0)} cents of each dollar across both bills.</p><p>Sam’s phone says 66% independent.</p>${landGo('billy','Follow your money')}<p class="lsrc">The 66% counts the C$673 billy can place, out of C$${Math.round(TYPICAL.total)}.</p></div></div>`}</section>`
const landBoth=()=>landTool(['both',`${inUS()?`<h2>Meet Sam, across the border.</h2><p>Sam’s household spends what the average Canadian one does: about C${money(Math.round((8579+1494)/12))} a month on groceries and cell phone service.</p>`:`<h2>Meet Alex, across the border.</h2><p>Alex’s household spends what the average American one does: about US${money(Math.round((6053+1270)/12))} a month on the same two bills.</p>`}<p>On both sides, a few big chains take a big part of the grocery money.</p>${landGo('numbers','See what we could move')}<p class="lsrc">${inUS()?'Sam':'Alex'} is an example too. Spending is for 2023: adapted from <a href="${SPEND_URL}" target="_blank" rel="noopener noreferrer">Statistics Canada, table 11-10-0222-01 ↗︎</a>, which doesn’t endorse this, and the <a href="${US_SPEND_URL}" target="_blank" rel="noopener noreferrer">US Bureau of Labor Statistics ↗︎</a>. The US survey counts “consumer units”, close to homes but not the same. Rounded, so parts may not add up exactly. The two shares count different numbers of companies in different years (Canada 2020, United States 2019), so don’t rank them. The Canadian filing puts the US at 51%, and doesn’t give a year for it. Canada: ${LAND_MONEY.slice(0,1).map(([a,b])=>`<a href="${b}" target="_blank" rel="noopener noreferrer">${a} ↗︎</a>`)}. United States: <a href="https://ers.usda.gov/sites/default/files/_laserfiche/publications/106795/EIB-256.pdf?v=13378" target="_blank" rel="noopener noreferrer">US Department of Agriculture, 2023, printed page 38 ↗︎</a>. We found no share for each US company that we could use.</p>`,
 `<div class="lsides">${landOwn([[inUS()?'Sam':'Average home','Canada','C$',8579,1494,79,'five biggest grocers, Costco and Walmart among them, 2020'],[inUS()?'Average home':'Alex','United States','US$',6053,1270,34,'four biggest grocery chains, 2019']]).map(([who,land,cur,food,phone,cut,few])=>`<div><h3>${who} <small>${land}</small></h3><p><span>Groceries, a month</span><b>${cur}${whole(Math.round(food/12))}</b></p><p><span>Cell phone, a month</span><b>${cur}${whole(Math.round(phone/12))}</b></p><div class="lcoins" aria-hidden="true">${[...Array(100).keys()].map(i=>`<i${i<cut?' class="on"':''}></i>`).join('')}</div><p class="lofeach"><b>${cut}¢</b> of each grocery dollar goes to the country’s ${few}.</p></div>`).join('')}</div>`])
const landFair=()=>`<section class="lscene s-fair lparts" data-beat="fair" style="--tall:800vh">
 <div class="lpart" style="--part:24%"><div class="lsay"><h2>Society doesn’t give people a fair shake.</h2><p>These 100 people stand for every adult on Earth. If the world’s wealth were shared evenly, it would look like this.</p></div></div>
 <div class="lpart" style="--part:18%"><div class="lsay"><h2>This is how it actually is.</h2><p>The poorest 50 hold 2% of it, all together. The next 40 hold 23%. The next 9 hold 38%.</p></div></div>
 <div class="lpart" style="--part:36%"><div class="lsay lnote"><p><b>This is still one person.</b></p><p>Keep going.</p><button class="lskip" type="button" id="landSkip">Skip the climb</button></div></div>
 <div class="lpart" style="--part:10%"><div class="lsay"><h2>The richest 1 in 100 hold 37%.</h2><p>And that’s their average. The 56 richest people hold about $53 billion each, on average. If an even share were as tall as you, theirs would stand hundreds of kilometres high, out in space.</p></div></div>
 <div class="lpart" id="landDown" style="--part:12%"><div class="lsay"><h2>Everyone else is still down here.</h2>${landRead('Monopolies','See who holds the power')}${landSrc('wir','Personal wealth, whole world, 2025. An estimate, drawn at each group’s average. The shares are from Figure 1.3. The $53 billion is adjusted for 2025 purchasing power. The heights are our math. ')}</div></div></section>`
const landWhere=()=>`<div class="lwhere" role="group" aria-label="Where do you live?"><span>Where do you live?</span>${[['CA','Canada'],['US','United States']].map(([k,name])=>`<button type="button" data-where="${k}" aria-pressed="${MOVE.land===k}">${name}</button>`).join('')}</div>`
function landUse(k){
 if(k===MOVE.land)return
 MOVE.land=k;TYPICAL=TYPICALS[k]
 const y=scrollY;landingPage();scrollTo({top:y,behavior:'instant'})
 document.querySelector(`#landing .lwhere [data-where="${k}"]`).focus({preventScroll:true})
}
const landStory=()=>[
 landScene('hope',`<h1 tabindex="-1">There is a palpable hunger for a better life. So let’s eat.</h1><p>When people have to struggle just to stay alive, everything else breaks.</p>${landWhere()}<p class="ldown" aria-hidden="true">↓</p>`,{tall:150}),
 landScene('pay',`<h2>Workers produce 29% more. Their pay rose 15%.</h2><p>That’s in the world’s richer countries since 1999, after inflation.</p>${landSrc('ilo','High-income countries, 1999 to 2024: output per worker beside average wages. 2024 is preliminary, from its first six months (<a href="https://www.ilo.org/sites/default/files/2024-11/GWR-2024_Layout_E_RGB_Web.pdf#page=40" target="_blank" rel="noopener noreferrer">full report, Figure 3.5 ↗︎</a>). Most of the gap opened by 2006. ')}`),
 landScene('contract',`<h2>We need a new social contract.</h2><p>One that benefits the many over the few. The deal has changed before, because people changed it.</p>${landDeal()}${landRead('A New Social Contract','See how it has changed')}<p class="lsrc"><a href="https://parks.canada.ca/culture/designation/evenement-event/greve-medecins-doctors-strike" target="_blank" rel="noopener noreferrer">Parks Canada, Saskatchewan Doctors’ Strike ↗︎</a>, <a href="https://www.archives.gov/milestone-documents/social-security-act" target="_blank" rel="noopener noreferrer">US National Archives, 1935 ↗︎</a>, <a href="https://www.archives.gov/milestone-documents/medicare-and-medicaid-act" target="_blank" rel="noopener noreferrer">1965 ↗︎</a></p>`,{side:'l'}),
 landMoney(),
 landBoth(),
 landTool(['bargain',`<h2>You already pay for billionaire profits.</h2><p>So it’s time to talk to the manager and bargain for a better deal. That’s the Consumer Union.</p>${landGo('city','Open the Consumer Union')}`,`<a class="lpic" href="#city" tabindex="-1" aria-hidden="true">${landArt(streets(false))}<p>The Consumer Union, drawn as a town. Each building opens a different part.</p></a>`]),
 landScene('cut',`<h2>Together, we can cut them off until they meet our demands.</h2><p>One person leaving is easy to ignore. Watch what happens when we go together, and take our money somewhere better.</p><p>${landOwn(['In British Columbia, Canada, one 2013 study estimated that 17 cents of a chain-store dollar stays in the province. At an independent business, it was 45.','In Maine, in the United States, one small study found about 14 cents of a big-box dollar stayed in the state, and 53 of a local business’s.']).join(' ')}</p><p class="lsrc"><a href="${LAND_SRC.bc[1]}" target="_blank" rel="noopener noreferrer">BC, 2013 ↗︎</a>, done for a union: estimates for all kinds of shops, not only grocers. Only 12 of the more than 140 independent businesses it surveyed were in BC; the rest were in the United States. <a href="https://ilsr.org/wp-content/uploads/files/midcoaststudy.pdf" target="_blank" rel="noopener noreferrer">Maine, 2003 ↗︎</a>, by a group that argues for local business: eight local businesses, 2002 accounts, and an estimate for one big-box store. 53 is our math.</p>`,{side:'l',tall:260}),
 landTool(['together',`<h2>See what we all spend. Then move it.</h2><p>Slide it and see what happens when we take it somewhere else.</p>
  <label for="landHomes">How many homes join? <output id="landOut" for="landHomes"></output></label><input type="range" id="landHomes" min="0" max="${JOIN.length-1}" step="1" value="${MOVE.join}">
  <div id="landMove" role="status"></div>${landGo('numbers','Try the whole thing')}`,landSpend()+`<p class="lsrc">Spending, 2023: adapted from <a href="${SPEND_URL}" target="_blank" rel="noopener noreferrer">Statistics Canada, table 11-10-0222-01 ↗︎</a>, which doesn’t endorse this, and the <a href="${US_SPEND_URL}" target="_blank" rel="noopener noreferrer">US Bureau of Labor Statistics ↗︎</a>. ${inUS()?'Companies':'Phone companies'}: ${billsHere().map(b=>`<a href="${b.url}" target="_blank" rel="noopener noreferrer">${b.src} ↗︎</a>`).join(', ')}. Each country’s bars compare only with each other. “Clothes” also counts clothing services, plus jewellery and accessories in Canada and shoes in the United States. The US survey counts “consumer units”, close to homes but not the same. ${inUS()?'Walmart’s year ended January 31, 2026, and leaves out Sam’s Club. Amazon’s is 2025, and counts its cloud business.':'Everything they sell, not only to homes.'} <a href="#numbers">Sources and math</a></p>`]),
 landScene('decide',`<h2>Every month, vote on who we cut off next.</h2><p>And why. One vote each. In parley, neighbours put ideas forward and find what they agree on, the way Pol.is does. That part is coming back.</p><p class="lsrc">For now the vote guides us. A person at billy makes the final call.</p>${landGo('union','See the real ballot')}${landGo('parley-4','How we find common ground')}`),
 landScene('levers',`<h2>Then we use every lever we have.</h2><p>One person can’t move it. Watch what happens when everyone gets on.</p><ul class="lpull">${LAND_LEVERS.map(([a,b,h],i)=>`<li><a href="#${h}"><i style="background:${['#60bea0','#739cea','#f4ce64','#ec8866'][i]}"></i><b>${a}</b> ${b}</a></li>`).join('')}</ul>${landGo('site-2','See this month’s boycott')}${landRead('Levers of Power','See all the levers')}`,{side:'l',tall:300}),
 landTool(['flow',`<h2>Then we put our answers together.</h2>
  <p>That’s <b>Clarity Consensus</b>, in parley. It works the way Pol.is does, and finds what people with different views agree on.</p>
  <p>A healthy community takes care of everybody’s needs. That’s how it becomes a safe, trusting one.</p>
  <p class="lsrc">Coming back. It isn’t switched on in parley yet. Here’s an example you can try.</p>`,
  `<h3 id="flowTitle">What people say we can do about it</h3>
  <div class="lflow"><svg id="flowArt" viewBox="0 0 1200 340" preserveAspectRatio="none" aria-hidden="true"></svg><canvas id="flowFolk" aria-hidden="true"></canvas><div id="flowNames" aria-hidden="true"></div></div>
  <p id="flowNote">Example ideas. They start the same size, because nobody has voted here. Agree with one and more people come over to it.</p>
  <div id="flowList" role="group" aria-labelledby="flowTitle"></div>
  <form id="flowForm"><label for="flowMine">What do you think we should do about it?</label><div><input id="flowMine" type="text" maxlength="280" autocomplete="off"><button class="lgo" type="submit">Add it<span aria-hidden="true">→</span></button></div></form>
  <p id="flowSaid" role="status"></p>`]),
 landDial(),
 landTool(['office',`<h2>Who speaks for you?</h2><p>Find the people elected to represent you in Washington or Ottawa, and how to reach them.</p>${landGo('site-2','See this month’s boycott')}`,landOffice()]),
 landFair(),
 landScene('tide',`<h2>But we can change that together.</h2><p>The same wealth, shared, lifts every boat. A liveable world is better than bunkers for the few. Let’s stop living in survival. We can build a more considerate and fair world.</p><p class="lsrc">A picture of the same total, spread evenly. Not a plan or a forecast.</p>`,{tall:240}),
 landTool(['wheel',`<h2>Lock in with your neighbours. Build alliances with other neighbourhoods.</h2><p>How is your neighbourhood doing? Pull a slice out if there’s plenty, in if it’s short.</p><p>When you decide together what you want done, take it to your elected officials. Any day, not just every four years.</p><button type="button" class="lgo" data-jump="dial">See how Speed Dial works<span aria-hidden="true">→</span></button>`,landWheel()+`<div class="lafter"><a class="lpic" href="#parley-6" tabindex="-1" aria-hidden="true">${landArt(parleyScene(6))}</a><div><p>Then see places that do it well, and talk it over in public, on Bluesky, inside parley.</p>${landGo('wheel-0','See places that do it well')}${landGo('parley-6','See Bluesky in parley')}</div></div>`]),
 landScene('needs',`<h2>Name what your neighbourhood needs.</h2><p>Start by naming something playful, like a pool or an outdoor gym. Or maybe you want better roads, or housing for those who need it. Say it plainly in parley, and see how many neighbours back it.</p><p>billy finds you alternatives. parley gives you a place to create them, and to build alliances with people who want to live in the same kind of world. A need with a name is an opening for a small business.</p><p>parley never holds the money. We help you organize, and we use <a href="https://en.wikipedia.org/wiki/Pol.is" target="_blank" rel="noopener noreferrer">Pol.is ↗︎</a> to find common ground.</p>${landGo('proud','Try some example ideas')}${landGo('parley-3','See the town hall')}`,{side:'l',tall:210}),
 landTao('In the ancient words of Lao Tzu, on the way of man:','“He takes away from those who have not enough to add to his own superabundance.”','',77),
 landTao('And on the best leaders:','“Their work was done and their undertakings were successful, while the people all said, ‘We are as we are, of ourselves!’”','We stand behind this centuries-old wisdom, and we put it into action.',17),
 landScene('now',`<h2>Workers of the world still have this power. The time is now.</h2><p>We could lose it to automation. Every month there’s a new problem and a new way to act on it, so that when automation takes over, it’s democratic and not authoritarian.</p>${landRead('The Age of Automation','Read The Age of Automation')}`,{tall:230}),
 landPrinciples()
].join('')
const LAND_JUMP=[['hope','The start'],['money','Where your money goes'],['both','Canada and the United States'],['cut','Cutting them off'],['decide','The monthly vote'],['levers','Every lever we have'],['flow','What we could do'],['dial','Speed Dial'],['office','Find your elected official'],['fair','Who holds the wealth'],['tide','How we change it'],['wheel','The Wealth Wheel'],['needs','What your neighbourhood needs'],['doors','Everything else']]
const landJump=()=>`<details class="ljump" id="landJump"><summary><i aria-hidden="true">☰</i><span>Jump to</span></summary><div>${LAND_JUMP.map(([k,name])=>`<button type="button" data-jump="${k}">${name}</button>`).join('')}</div></details>`
function landTo(k){
 const at=$('landing').querySelector(`.s-${k},.l-${k},.l${k}`),h=at.querySelector('h1,h2');$('landJump').open=false
 scrollTo({top:scrollY+at.getBoundingClientRect().top+(at.matches('.lscene:not(.s-hope)')?innerHeight*.22:0),behavior:'instant'})
 h.tabIndex=-1;h.focus({preventScroll:true})
}
const LAND_LOOP=[['Struggling to stay alive','Freedom and Dignity'],['Less time and health','Live Long and Prosper'],['Less room to think','Economics of Intelligence'],['Less say','Levers of Power'],['Power and wealth pile up','Monopolies']]
function landUpdate(){
 if(!$('landHomes'))return
 const said=whole(hereHomes())+' homes'
 $('landOut').textContent=said;$('landHomes').setAttribute('aria-valuetext',said)
 $('landMove').innerHTML=landMove()
}
const FLOW_START=['Ask our elected official to vote on it.','Move our money to a credit union.','Build affordable housing.','Pool our money and open businesses we own together.']
const FLOW_INK=['#60bea0','#739cea','#f4ce64','#ec8866','#b79ad8','#8fc7d6','#d9a441']
let FLOW=[],flowTick=0
const flowPick=()=>[...FLOW].reverse().find(b=>b.mine&&b.on)||[...FLOW].reverse().find(b=>b.on)
function flowDraw(at){
 const W=1200,H=340,N=48,phone=innerWidth<761,amp=reduced.matches?0:phone?12:22,total=FLOW.reduce((s,b)=>s+b.now,0),k=(H-2*amp-8)/Math.max(total,5)
 const xs=[...Array(N+1).keys()],grow=(b,u)=>b.from+(b.now-b.from)*(phone?1-(1-u)**4:u*u*(3-2*u))
 let floor=xs.map(i=>{const u=i/N,sum=FLOW.reduce((s,b)=>s+grow(b,u),0)*k;return H/2+sum/2+amp*(1-.7*u)*Math.sin(2*Math.PI*(u*(phone?.6:1.3)-at/9000))+amp*.45*Math.sin(2*Math.PI*(u*2.7+at/14000))*(1-u)})
 flowMid=[]
 $('flowArt').innerHTML=FLOW.map((b,n)=>{
  const top=floor.map((y,i)=>y-grow(b,i/N)*k),p=(ys,back)=>(back?[...xs].reverse():xs).map(i=>(i*W/N).toFixed(1)+' '+ys[i].toFixed(1)).join('L')
  const d='M'+p(top)+'L'+p(floor,1)+'Z';flowMid.push(xs.map(i=>(top[i]+floor[i])/2/H));floor=top
  const at=Math.round(N*(phone?.74:.84)),name=$('flowNames').children[n];if(name)name.style.top=((top[at]+top[at]+grow(b,at/N)*k)/2/H*100).toFixed(2)+'%'
  return `<path d="${d}" fill="${b.ink}"/>`
 }).join('')
 flowFolk(at,phone)
}
let flowMid=[],flowSpot=[]
function flowFolk(at,phone){
 const el=$('flowFolk'),r=el.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2),c=el.getContext('2d'),n=phone?22:40
 if(el.width!==Math.round(r.width*k)||el.height!==Math.round(r.height*k)){el.width=Math.round(r.width*k);el.height=Math.round(r.height*k)}
 c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,r.width,r.height)
 const total=FLOW.reduce((s,b)=>s+b.now,0)
 for(let i=0;i<n;i++){
  let left=((i*.569840+.13)%1)*total,on=0;while(on<FLOW.length-1&&left>FLOW[on].now)left-=FLOW[on++].now
  const u=((i*.754878+(reduced.matches?0:at/52000))%1)*(phone?.98:.99),mid=flowMid[on],j=u*(mid.length-1),y=(mid[Math.floor(j)]+(mid[Math.min(mid.length-1,Math.ceil(j))]-mid[Math.floor(j)])*(j%1))*r.height
  const fade=Math.min(1,u*12,Math.max(0,((phone?.24:.66)-u)*12));if(fade<=0)continue
  flowSpot[i]=flowSpot[i]===undefined||reduced.matches?y:flowSpot[i]+(y-flowSpot[i])*.12
  const z=phone?6:9,x=u*r.width,Y=flowSpot[i]+(i%3-1)*(phone?3:7);c.globalAlpha=fade;c.fillStyle='#fffdf4';c.strokeStyle='#0f302e';c.lineWidth=1.4
  c.beginPath();c.moveTo(x-z*.85,Y+z);c.quadraticCurveTo(x-z*.85,Y-z*.1,x,Y-z*.1);c.quadraticCurveTo(x+z*.85,Y-z*.1,x+z*.85,Y+z);c.closePath();c.fill();c.stroke();c.beginPath();c.arc(x,Y-z*.6,z*.5,0,7);c.fill();c.stroke()
 }
}
function flowRun(){
 cancelAnimationFrame(flowTick)
 let last=0
 const step=t=>{
  if(!$('flowArt'))return
  if(t-last>32){
   let moving=false
   FLOW.forEach(b=>{const gap=b.to-b.now;if(Math.abs(gap)>.004){b.now+=reduced.matches?gap:gap*.12;moving=true}else b.now=b.to})
   const box=$('flowArt').getBoundingClientRect()
   if(moving||!last||(!reduced.matches&&box.bottom>0&&box.top<innerHeight))flowDraw(t)
   last=t
   if(reduced.matches&&!moving)return
  }
  flowTick=requestAnimationFrame(step)
 }
 flowTick=requestAnimationFrame(step)
}
function flowList(){
 $('flowNames').replaceChildren(...FLOW.map(b=>{const s=document.createElement('span');s.textContent=(b.on?'✓ ':'')+b.text;return s}))
 const list=$('flowList');list.replaceChildren(...FLOW.map((b,i)=>{
  const el=document.createElement('button');el.type='button';el.dataset.flow=i;el.setAttribute('aria-pressed',b.on)
  el.style.setProperty('--ink-band',b.ink)
  const say=document.createElement('span');say.textContent=b.text
  const does=document.createElement('b');does.textContent=b.on?'✓ You agree':'+ Agree'
  el.append(say,does);return el
 }).reverse())
}
function flowStart(){
 FLOW=FLOW_START.map((text,i)=>({text,ink:FLOW_INK[i],now:1,from:.4,to:1,on:false}));flowList();flowRun()
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='flowForm')return
 e.preventDefault()
 const text=$('flowMine').value.trim()
 if(text.length<3){$('flowSaid').textContent='Write a few words first.';$('flowMine').focus();return}
 const old=FLOW.findIndex(b=>b.mine),mine={text,ink:FLOW_INK[4],now:0,from:0,to:2,on:true,mine:true}
 if(old>=0)FLOW[old]=mine;else FLOW.push(mine)
 $('flowMine').value='';flowList();flowRun();$('flowSaid').textContent='Your idea is in the chart. It stays on this page.'
})
document.addEventListener('click',e=>{
 const pick=e.target.closest?.('[data-flow]')
 if(pick){const i=+pick.dataset.flow,b=FLOW[i];b.on=!b.on;b.to=b.on?2:1;flowList();flowRun();$('flowList').querySelector(`[data-flow="${i}"]`).focus({preventScroll:true})}
})
function landingPage(){
 TYPICAL=TYPICALS[MOVE.land]
 draw('')
 const textures=$('materials').innerHTML
 $('art').replaceChildren()
 $('landing').innerHTML=`<canvas id="landCast" aria-hidden="true"></canvas><svg class="ltex" width="0" height="0" aria-hidden="true"><defs>${textures}</defs></svg>`+landStory()+
  `<section class="lstep ldoors" data-beat="aside"><h2>Have a look around</h2><div>${LAND_DOORS.map(([h,a,b])=>`<a href="#${h}"><b>${a}</b><span>${b}</span></a>`).join('')}<button data-read="principles"><b>Our Principles</b><span>Backed with empirical data.</span></button></div></section>`+landJump()
 landUpdate();flowStart();sceneStart(`<svg xmlns="http://www.w3.org/2000/svg" width="620" height="510" viewBox="0 0 620 510"><defs>${textures}</defs>${groupAt(310,330,2.7,building(6))}</svg>`)
}
function landingToggle(on){
 document.body.classList.toggle('landing-on',on)
 $('landing').hidden=!on
 if(!on)$('landing').replaceChildren()
}
document.addEventListener('click',e=>{if(e.target.closest?.('#landSkip')){$('landDown').scrollIntoView({block:'start',behavior:'instant'});$('landDown').querySelector('button').focus({preventScroll:true})}const jump=e.target.closest?.('[data-jump]');if(jump)landTo(jump.dataset.jump);const where=e.target.closest?.('[data-where]');if(where)landUse(where.dataset.where)})
document.addEventListener('input',e=>{if(e.target.id==='landHomes'){MOVE.join=e.target.valueAsNumber;landUpdate()}})
