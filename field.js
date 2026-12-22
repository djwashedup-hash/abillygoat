const startBook=()=>({projects:[],twenty:[0,0],pool:[4500,30,10],proposals:[],area:'',following:[],reasons:{},statement:'',offer:false})
let notebook=startBook(),chosen=-1,photoURL='',lookup='',featureQuery=''
const cities=[
 ['Companies','Who owns the brands on the shelf?','Look inside a company. A different label can lead back to the same owner.','lookup','Look up a brand'],
 ['Social media','What is an hour of attention worth?','Try a day away from a fictional ad-funded service. People can coordinate their time as well as their spending.','talk-3','Compare views'],
 ['Speed Dial','Who can change the rules?','A store can change its labels. An elected representative can raise the issue in Parliament. Rehearse both calls.','call','Try Speed Dial'],
 ['Groceries','What changed in this box?','Practice shop. A made-up shop, North Foods, sells a smaller pack for the same price. Ask it to show the change on its shelf labels.','practice','Try the practice ballot'],
 ['Subscriptions','What would a month off add up to?','Try pausing a fictional streaming service together. Count renewals people intend to skip, then compare what they actually did.','practice','See the practice ballot'],
 ['Banks','Where does a monthly fee go?','Compare two sample account fees. Check the services you need and who owns each bank before considering a switch.','lookup','Explore company records'],
 ['The ballot box','Who should we boycott next?','Read the demands, vote for one and see where people agree. You can change your mind.','union','Open the ballot']
]
const places=[
 ['Community hall','Which idea should we work on?','Try making a proposal and find a role that suits you.','proposals','Visit the hall'],
 ['Treasury','What could we afford together?','Set a monthly contribution and decide how to use it.','pool','Try pooling resources'],
 ['Alliances','What could neighbours share?','Two neighbourhoods could take turns hosting a market or share the cost of a delivery.','guide10','Explore shared resources'],
 ['Market','What’s missing nearby?','Take an unmet need from a shopping basket into a neighbourhood proposal.','gaps','Follow the basket'],
 ['Workshop','Who could help?','A project can have enough money and still need someone who knows how to repair a tool.','proposals','Offer a skill'],
 ['Community garden','Could we grow more here?','Try putting a shared garden into the neighbourhood budget.','pool','Explore a garden budget'],
 ['Wealth Wheel','What do we have between us?','Move any of the eight slices and see how a proposal changes.','wheel-0','Turn the wheel']
]
const followButton=(route,label)=>`<button class="under follow" data-follow="${route}" aria-pressed="${notebook.following.some(x=>x.route===route)}">${notebook.following.some(x=>x.route===route)?'Following · unfollow':'Follow this'}<span class="sr"> ${esc(label)}</span></button>`
function streetsPage(local){
 const all=local?places:cities,prefix=local?'place':'site'
 const linksList=all.map(([name],j)=>`<a href="#${prefix}-${j}" class="key" data-mark="${j}"><span class="num" style="--fill:${tone[j]}">${num(j+1)}</span>${name}<span>↗</span></a>`).join('')
 if(local)return parleyPage()
 show('01   /   Consumer Union',streets(false),'Choose a place on the map or by name.',
  `<div class="eyebrow lc">Consumer Union</div><h1>What could we change together?</h1><p>Choose a building to see how a boycott works. Try a vote, follow the money and see what neighbours could build with it.</p><div class="keys">${linksList}</div>${action('numbers','What if we moved our money together?')}${action('union','Vote on the next real boycott','secondary')+action('campaign','This month’s boycott')}
  <div class="tags"><a href="#union">The real vote</a><a href="#talk-0">Let’s find out what we have in common</a><a href="#results">What changed?</a></div>`,'map')
}
function updateEstimate(t){
  if(t.closest('.estimate')){
   const n=$('people').valueAsNumber,v=$('cost').valueAsNumber
   $('heads').textContent=n;$('each').textContent=v
   $('amount').textContent=t.closest('.estimate').dataset.kind==='1'?(n*v/60).toLocaleString('en-CA',{maximumFractionDigits:1}):money(n*v)
  }
}
function toggleProject(i){
   const a=notebook.projects
   if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i)
}
function estimate(i){
 const [unit,cost,what]=({1:['minutes off per person',30,'hours away in one day'],4:['monthly subscription in dollars',15,'in paused renewals'],5:['monthly fee difference in dollars',6,'in lower fees per month'],3:['monthly spending in dollars',25,'in intended switches per month']})[i]
 return `<div class="estimate" data-kind="${i}"><label>People <output id="heads">500</output><input type="range" id="people" aria-label="People" min="0" max="5000" step="10" value="500"></label><label>${unit} <output id="each">${cost}</output><input type="range" id="cost" aria-label="${unit}" min="0" max="120" value="${cost}"></label><div class="aim"><b id="amount">${i===1?250:money(cost*500)}</b> ${what}</div><small>Illustration only. This cannot tell us a company’s lost sales.</small></div>`
}
function resultsPage(){
 show('01   /   Checking the result',buildingDetail(0),'Example records · No live campaign results.',
 `<div class="eyebrow">Practice cases · made-up</div><h1>What changed?</h1><p>January · North Foods has yet to answer. Check shelf labels against earlier receipts before counting the demand as met.</p>
 <h2>December · Example closed</h2><p>A sample shop promised to list delivery charges before checkout. Three neighbours tried different postcodes. One still showed a fee only at checkout. Result: partly met.</p>
 ${action('practice','See the practice ballot','secondary')}${read('0-0','How to compare prices')}`)
}
const buildingDetail=(i,local=false)=>i<2?groupAt(310,389,2.36,building(i,local)):groupAt(310,335,2.8,building(i,local))
const pills=(arr)=>arr.map(([route,label])=>`<a class="row" href="#${route}"><b class="grow">${label}</b>↗</a>`).join('')
function catalogue(i=-1){
 chosen=i
 const s=sections[i]
 const trial=['receipt','lookup','basket','basket','practice','call','wheel-0','talk-0','proposals','pool','place-2','updates']
 show('04   /   Feature catalogue',books(),'Pick a book or search across both apps.',
 `<div class="eyebrow">${s?'<span class="lc">'+s.app+'</span> · Book '+num(i+1):'<span class="lc">billy</span> + <span class="lc">parley</span>'}</div><h1>${s?s.title:'The field guide'}</h1>
 <p>Some features may be unavailable in your version.</p>
 ${s?s.rows.map(([title,detail,,off])=>`<details><summary>${title}</summary><p>${detail}</p>${off?'<p><b>Not in the app right now</b></p>':''}</details>`).join('')+action(trial[i],'Try a related example','secondary')+action('guide','All twelve books'):
 `<label for="find">Search features</label><input id="find" type="search" value="${esc(featureQuery)}" placeholder="Try receipt, vote or alliance"><div id="matches"></div>`}`)
 if(!s)listFeatures()
}
function listFeatures(){
 const q=featureQuery.trim().toLowerCase()
 $('matches').innerHTML=sections.map((s,i)=>{
 const matched=s.rows.filter(([t,b])=>(t+' '+b).toLowerCase().includes(q))
 if(!matched.length&&!(s.title+' '+s.app).toLowerCase().includes(q))return ''
 return `<a class="row" href="#guide${i}"><span class="num" style="--fill:${palette[i%7]}">${num(i+1)}</span><span class="grow"><b>${s.title}</b>${s.app}${q?' · '+matched.map(r=>r[0]).join(', '):''}</span>↗</a>`
 }).join('')||'<p>No match in these books.</p><button class="under" id="clearFind">Show all features</button>'
}

const items=campaign.current.products.map(p=>[p.name,'$'+p.price.toFixed(2)])
function shopping(){
 const basketArt=slab(114,297,220,163,60,'#65b89f')+
  loop(4,i=>groupAt(146+77*i,261+((i%2)*36),1,slab(0,0,54,34,86+i*16,tone[i])+wall(0,0,rect(4,-80,46,37,paper)+textAt(27,-56,['Mill','Oats','Brew','Soda'][i],16))))+
  wall(114,297,rect(0,-57,220,57,'#6eceaf')+loop(12,i=>rect(8+i*17,-48,10,38,paper)))+
  wall(114,238,rect(0,-6,220,8,'#8cd6c3'))+
  path([[160,249],[243,96],[368,145],[311,310]],ink,7)
 return `<g data-route="receipt" class="pick">${groupAt(319,-6,.55,receipt(false))}${tag(379,32,2,paper)}</g>
 <g data-route="lookup" class="pick">${groupAt(134,180,1.08,building(0))}${tag(44,40,1,paper)}</g>
 <g data-route="basket" class="pick">${groupAt(-14,109,.91,basketArt)}${tag(72,396,3,paper)}</g>`
}
function searchForm(body=''){
 return `<form id="brandForm"><input type="search" aria-label="Brand or company" placeholder="Try Quaker or PepsiCo" value="${esc(lookup)}" id="brandInput"><button>Search</button></form><div id="brandBody">${body}</div>`
}
const normalizeName=t=>t.toLowerCase().replace(/[’']/g,'').trim()
function receiptPage(){
 show('03   /   Receipt',receipt(true),'Choose a sample line to trace its brand.',
 `<div class="eyebrow lc">billy · Receipt</div><h1>What’s on your receipt?</h1>
 <p>This receipt is made up. Photograph your own receipt and look up a name from it. Your photo stays here. Type the item and price in by hand.</p>
 <label for="picture">Take or choose a photo</label><input type="file" id="picture" accept="image/*" capture="environment">
 <div id="photoState" role="status"></div>${searchForm()}<h2>Practice receipt · made-up shop and prices</h2>${items.map(([n,p])=>`<p class="row"><b class="grow">${n}</b>${p}</p>`).join('')}${action('basket','Compare the basket','secondary')}`)
}
function photo(file){
 if(!file)return
 if(photoURL)URL.revokeObjectURL(photoURL)
 const status=$('photoState')
 if(!['image/png','image/jpeg','image/webp','image/avif'].includes(file.type)){status.textContent='Choose a JPEG, PNG, WebP or AVIF file, or use the sample.';return}
 status.textContent='Opening your photo…'
 const image=new Image(),url=photoURL=URL.createObjectURL(file)
 image.alt='Your receipt'
 const fail=()=>{if(url===photoURL)status.textContent='Couldn’t open this photo. Choose another or try the sample.'}
 const timeout=setTimeout(fail,8000)
 image.onerror=fail
 image.onload=()=>{clearTimeout(timeout);if(photoURL!==url)return;status.replaceChildren(image);status.insertAdjacentHTML('beforeend','<button class="under" id="discard">Remove photo</button>')}
 image.src=url
}
const sources=r=>`<p class="src">${r.place} · <a href="${r.url}" target="_blank" rel="noopener">${r.src}</a> · ${r.pageDate?r.pageDate+' · ':''}read ${r.read}</p>`
const priceCard=r=>`<article class="price" data-price="${r.id}"><details><summary><h3>${r.title}</h3> <span class="cost"><b>${priceText(r,r.low,r.high)}</b>${r.cur==='USD'?` <span>(${cadRange(r,r.low,r.high)}, our math)</span>`:''}</span></summary><p>${r.what}</p>${sources(r)}
 ${r.grantAward?'':`<p class="you" data-you="${r.id}"></p>`}${r.name?r.counted?`<small>${r.counted}</small>`:'':`<small>${r.notChoosable}</small>`}</details>
 ${r.name?`<button class="row" data-budget="${r.id}"><span class="grow">Choose this · ${r.name}</span>C${money(Math.round(countedCost(r)))}<span></span></button>`:''}</article>`
const grantCard=r=>`<article class="price" data-grant="${r.id}"><details><summary><h3>${r.title}</h3> <span class="cost"><b>up to ${priceText(r,r.up,r.up)}</b>${r.cur==='USD'?` <span>(up to ${cadRange(r,r.up,r.up)}, our math)</span>`:''}</span></summary><p>${r.what}</p>${sources(r)}</details></article>`
function poolPage(){
 show('02   /   Shared budget',parleyPlaces(),'A check on the garden shows when you choose a raised garden bed. Select a place to explore it.',
 `<div class="eyebrow lc">parley · Real prices</div><h1>What could we afford together?</h1>
 <p>Everyone who joins contributes the same amount for a year. Try different numbers. No money is collected: parley never holds or touches your money.</p>${moneyPool()}
 ${['Residents','Share joining (%)','Dollars each month'].map((t,i)=>`<label>${t} <output id="v${i}"></output><input type="range" data-pool="${i}" aria-label="${t}" min="${[100,0,0][i]}" max="${[10000,100,100][i]}" step="${i?1:100}" value="${notebook.pool[i]}"></label>`).join('')}
 <div class="statement" id="totalPool" role="status"></div><small id="poolNote"></small>
 <h2>What could this pay for?</h2>
 <p>Choose one or more cards to add them to a plan. The total is set against a year of this pool. Each choice counts at the higher end of its range, in Canadian dollars. Grants are money in, so they are not added or taken off.</p>
 <p>Real prices for things a neighbourhood might build, each with its source. Each card shows what this pool would cover, worked out on its own, as if it all went to that one thing. It is simple math, not a plan.</p>
 ${shownPrices().map(priceCard).join('')}
 <p class="note">Where a price is a range, the sums use the higher end.</p>
 <p class="note">Older prices are shown as they were, not raised for today’s costs.</p>
 <p class="note" id="fxNote">Prices in US dollars are also shown in Canadian dollars, at the <a href="${FX.url}" target="_blank" rel="noopener">Bank of Canada</a> rate for ${FX.date}: US$1 = C$${FX.rate}. The Canadian amounts are our math: the US price times that rate, rounded. Rates change, so they are a guide.</p>
 <h2>What kind of grants?</h2>
 <p>Some cities and foundations give money to groups of neighbours. Each has its own rules about where you must live and what it pays for. Two examples:</p>
 ${shownGrants().map(grantCard).join('')}
 ${action('twenty','What could a pool build in twenty years?','secondary')}${action('proposals','Propose a project')}${action('wheel-0','What else would we need?')}`,'map')
 updatePool()
}
function updatePool(){
 const [res,pct,each]=notebook.pool,n=Math.floor(res*pct/100),monthly=n*each,annual=monthly*12
 dropStalePicks()
 const cost=Math.round(chosenCards().reduce((s,r)=>s+countedCost(r),0))
 notebook.pool.forEach((v,i)=>$('v'+i).textContent=v.toLocaleString('en-CA'))
 $('totalPool').innerHTML=`<b>${peopleText(n)} · ${money(monthly)} a month</b><h2>${money(annual)} a year</h2>${money(Math.abs(annual-cost))} ${annual<cost?'short. Remove a project or change the contributions.':(chosenCards().length?'left after these projects, before other expenses.':'to spend. Choose a project to start.')}`
 $('poolNote').textContent=`Chosen projects: ${money(cost)}. In Canadian dollars. A practice sum: nobody has pooled any money.`
 panel.querySelectorAll('[data-budget]').forEach(b=>{const on=isChosen(b.dataset.budget);b.setAttribute('aria-pressed',on);b.lastElementChild.textContent=on?'✓':'+'})
 art.querySelectorAll('.funded').forEach(g=>g.classList.toggle('short',annual<cost))
 for(const r of shownPrices()){
  const el=panel.querySelector(`[data-you="${r.id}"]`);if(!el)continue
  const hi=r.cur==='USD'?r.high*FX.rate:r.high
  if(monthly<=0)el.textContent='With your numbers, nothing is pooled.'
  else if(r.kind==='yearly'){const k=Math.floor(annual/hi);el.textContent=k>=1?`With your numbers, a year of pooling pays for about ${k.toLocaleString('en-CA')} of these.`:'With your numbers, a year of pooling pays for less than one of these.'}
  else{const m=Math.ceil(hi/monthly),y=Math.ceil(m/12);el.textContent=m>240?'With your numbers, this takes more than 20 years.':m<=12?`With your numbers, enough for this within ${m} month${m>1?'s':''}.`:`With your numbers, enough for this within ${y} years.`}
 }
}
const TWENTY=[
 ['Today','Gas heat, an empty lot, a parking lot full of gas cars, an old garage, and a creek that runs in a pipe under the road.',null,'y00_alone',null],
 ['Year 1','Garden beds go in on the empty lot. A stand opens at the corner where neighbours borrow electric bikes. Neighbours start checking on older neighbours.',null,'y01_alone',null],
 ['Year 2','A fridge on the street that anyone can fill and anyone can take from. A seed library, where neighbours swap seeds.',null,'y02_alone',null],
 ['Year 3','Shared child care opens.','Shared child care opens. With a grant, part of the parking lot is dug up for planting, and the neighbourhood hall gets a room with filtered air for smoky days.','y03_alone','y03_grants'],
 ['Year 5','A tool library opens, where neighbours borrow tools, and a repair café, where they fix things together. Vines and gardens climb the walls.','A tool library and a repair café open, and vines climb the walls. With grants, the empty lot becomes a young food forest, with fruit and nut trees anyone can pick from. A heated greenhouse grows greens all year.','y05_alone','y05_grants'],
 ['Year 8','Nothing new is built on pooled money alone. With grants, more would be here by now.','With grants, the creek is dug out of its pipe and runs in the open again. Rain gardens go in: planted dips that soak up storm water. A belt of trees grows around the edge, and empty corners are cleaned up and planted.','y08_alone','y08_grants'],
 ['Year 10','Still nothing new on pooled money alone. The drawing is the same as year 8.','With a grant, one shared heating system replaces the gas furnaces.','y08_alone','y10_grants'],
 ['Year 15','Nothing new here either.','Nothing new is built. The trees keep growing.','y15_alone','y15_grants'],
 ['Year 20','The street in the middle becomes a garden with a small canal, where kids play.',null,'y20_alone','y20_grants']
]
const LANES=['pooled money only','pooled money, plus grants']
function twentyPage(){
 const [year,lane]=notebook.twenty
 show('02   /   Twenty years','','One made-up neighbourhood, today to year 20.',
 `<div class="eyebrow lc">parley · Made-up example</div><h1>What could a pool build in twenty years?</h1>
 <p>Say you and your neighbours each put in a little money every month. This picture shows one made-up neighbourhood, from today to twenty years on, and what could go up along the way.</p>
 <p>parley is the app where neighbours take stock and decide together. The money stays with your group: parley never holds or touches it.</p>
 <label>Move the slider through twenty years <output id="twentyOut"></output><input type="range" id="twentyYear" aria-label="Move the slider through twenty years" min="0" max="8" step="1" value="${year}"></label>
 <fieldset class="paywith"><legend>Paid for with</legend>${LANES.map((t,i)=>`<label><input type="radio" name="twentyLane" value="${i}" ${i===lane?'checked':''}> ${t}</label>`).join('')}</fieldset>
 <div class="statement" id="twentyText" role="status"></div>
 <p class="note" id="twentyNote">The picture is a made-up example of a big neighbourhood, of about 5,000 people. Its years are a story: they were not worked out from what anything costs, or from what any group puts in. A group of ten friends would start much smaller. It is not a budget. It does not change with the sliders on the budget page.</p>
 ${action('pool','Back to the real prices','secondary')}${action('proposals','Propose a project')}`,'map')
 updateTwenty()
}
function updateTwenty(){
 const [year,lane]=notebook.twenty,[when,alone,grants,imgAlone,imgGrants]=TWENTY[year]
 const text=lane&&grants?grants:alone,file=lane&&imgGrants?imgGrants:imgAlone
 const label=grants?', '+LANES[lane]:''
 const alt=`Drawing of one made-up neighbourhood, ${when.toLowerCase()}${label}. ${text}`
 $('art').innerHTML=`<figure class="twfig"><span class="exlabel">Made-up example · not a budget</span><img src="build/build_${file}.png" width="1140" height="612" alt="${alt}"></figure>`
 $('twentyOut').textContent=when
 $('twentyYear').setAttribute('aria-valuetext',when)
 $('twentyText').innerHTML=`<span class="exlabel">Made-up example · not a budget</span><h2>${when}</h2><p>${grants?`<b>${LANES[lane][0].toUpperCase()+LANES[lane].slice(1)}.</b> `:''}${text}</p>`
}
function hall(){
 if(!signedIn){
 show('02   /   Community hall',buildingDetail(0,true),'Try the neighbourhood without using a real address.',
 `<div class="eyebrow lc">parley · Demo</div><h1>Join a neighbourhood</h1><p>Sign in to a sample neighbourhood to try a proposal. Only you can see what you write.</p><button class="next secondary" data-login="proposals">Use a demo account →</button>${action('pool','Try the budget first')}${action('apps','Find your real neighbourhood in parley')}`)
 return
 }
 const n=notebook
 show('02   /   Community hall',parleyPlaces(0),'Choose another place to explore the neighbourhood.',
 `<div class="eyebrow lc">parley · Practice only</div><h1>Community hall</h1>
 <label for="area">Your demo neighbourhood</label><select id="area"><option value="">Choose a neighbourhood</option>${['Harbour Hill','Orchard Park'].map(t=>`<option ${t===n.area?'selected':''}>${t}</option>`).join('')}</select>
 ${n.area?`<p>Only this tab sees your proposals. Leave out personal details.</p>
 <form id="proposalForm"><input id="idea" value="${esc(n.pendingIdea)}" maxlength="140" placeholder="What could we do?" aria-label="Your proposal" required><button>Propose</button></form>
 ${n.proposals.map((p,i)=>p.area===n.area?`<div class="rowline"><b>${esc(p.title)}</b><div class="tags"><button class="under" data-helpidea="${i}">${p.help?'Withdraw offer':'Offer a skill'}</button><button class="under" data-drop="${i}">Withdraw proposal</button></div></div>`:'').join('')||'<p>No proposals of yours yet. Try adding one above.</p>'}

 ${chosenCards().length?`<button class="under" id="budgetIdea">Propose the selected projects</button>`:''}`:'<p>Choose a place to see or add proposals.</p>'}
 ${action('coffee','Try a shared coffee order','secondary')}${action('pool','Compare a budget')}${action('apps','Open app options')}`,'map')
}
function coffeePage(){
 show('02   /   Coffee proposal',buildingDetail(3),'A missing record is a reason to ask around.',
 `<div class="eyebrow lc">parley · Practice proposal</div><h1>Find a coffee supplier</h1>
 <p>There’s no matching seller in this example. Could a neighbourhood order make delivery affordable?</p>
 <div class="statement"><b>Should we ask for a price that includes delivery?</b><div class="controls">${['Agree','Disagree','Pass'].map(t=>`<button class="choice" data-coffee="${t}" aria-pressed="${notebook.coffee===t}">${t}</button>`).join('')}</div></div>
 <button class="next secondary" id="supplier">${notebook.offer?'Withdraw my offer':'Offer to contact a supplier'}</button>
 ${action('gap-1','Test the minimum order')}${action('wheel-0','Check money and trust on the wheel')}
 ${read('1-0','Read how Ottawa’s Good Food Box works')}<button class="next" id="takeCoffee">Take it to the hall →</button>`)
}

const appLinks=`<h2 class="appname"><img src="logos/billy-app-icon.png" width="40" height="40" alt="">billy</h2><p class="sub">Collective intelligence and collective action</p><div class="tags"><a href="https://apps.apple.com/app/id6766128365" target="_blank" rel="noopener">App Store ↗</a><a href="https://play.google.com/store/apps/details?id=com.abilli.app" target="_blank" rel="noopener">Google Play ↗</a></div><h2 class="appname"><img src="logos/parley-app-icon.png" width="40" height="40" alt="">parley</h2><p class="sub">Collective agency</p><a href="https://apps.apple.com/us/app/parley-by-billy/id6808828003" target="_blank" rel="noopener">App Store ↗</a>`
function updatesPage(){
 show('05   /   Following',buildingDetail(1),'Your selections stay in this tab.',
 `<div class="eyebrow">Demo account</div><h1>Following</h1><p>Open a place you saved to check what changed. These updates reflect this demo only. No messages are sent.</p>
 ${notebook.following.map(({route,label,last,page})=>`<div class="rowline">${last!==statusFor(route)?'<small class="fresh">Updated</small>':''}${route.startsWith("book:")?`<button class="under" data-read="${esc(route.slice(5))}" data-page="${Number(page)||0}"><b>${esc(label)}</b></button>`:`<a href="#${esc(route)}"><b>${esc(label)}</b></a>`}<p>${statusFor(route)}</p>${followButton(route,label)}</div>`).join('')||'<p>Use “Follow this” on a page to add it here.</p>'+action('city','Explore the city','secondary')}
 ${signedIn?action('mine','My pledge and vote'):action('signin','Try signing in')}
 ${action('apps','Get the apps')}`)
 for(const item of notebook.following)item.last=statusFor(item.route)
}
function updateBadge(){
 const n=notebook.following.filter(x=>x.last!==statusFor(x.route)).length
 $('following').textContent=n?'Following ('+n+')':'Following'
}
function statusFor(route){
 if(route.startsWith('wheel-')){const i=Number(route.slice(-1));return forms[i][0]+' · '+words[Math.floor(ratings[i]/20)]}
 if(route.startsWith('talk-')||route==='compare')return answers.filter(Boolean).length+' statements answered.'
 if(route==='parley')return chosenCards().length+' projects selected · '+notebook.proposals.length+' proposals.'
 if(route==='billy')return money(split().big)+' a month goes to big companies in the sample.'

 if(route==='campaign')return REAL.month.c?'The real boycott this month: '+esc(REAL.month.c.company_name)+'.':'Open it to read this month’s real boycott.'
 if(route==='pledge')return money(pledgedNow())+' pledged in this exercise.'
 if(route==='practice'||route.startsWith('case-'))return vote>=0?'You voted for '+cases[vote].name+'.':'No vote from you yet.'
 if(route==='coffee')return notebook.offer?'You offered to contact a supplier.':'Someone is needed to ask about delivery.'
 if(route==='pool')return 'Practice pool: '+money(Math.floor(notebook.pool[0]*notebook.pool[1]/100)*notebook.pool[2]*12)+' a year · '+chosenCards().length+' projects selected.'
 if(route==='proposals')return notebook.proposals.length+' of your proposals in this tab.'
 if(route==='basket')return mySwitches().length+' switches in this basket.'
 return 'Saved in this tab.'
}
function extraRoutes(i){
 return {
 city:['Consumer Union','',()=>streetsPage(false)],
 campaign:['This month','city',currentPage],
 results:['What changed?','campaign',resultsPage],
 billy:['billy','city',billyHome],
 receipt:['Receipt','billy',receiptPage],
 lookup:['Brand search','billy',lookupPage],
 brand:['Company record','lookup',()=>brandPage(i%7)],
 owner:['Who owns it','union',ownerPage],
 basket:['Basket','billy',billyPage],
 parley:['parley','city',()=>streetsPage(true)],
 pool:['Shared budget','parley',poolPage],
 twenty:['Twenty years','pool',twentyPage],
 proposals:['Community hall','parley',hall],
 coffee:['Coffee proposal','parley',coffeePage],
 gaps:['From billy to parley','parley',neighbourhoodPage],
 guide:['All features','city',()=>catalogue()],
 ...Object.fromEntries(sections.map((s,k)=>['guide'+k,[s.title,'guide',()=>catalogue(k)]])),
 apps:['Get the apps','city',()=>show('06   /   The apps',shopping(),'Demo choices stay in this guide.',`<h1>Get the apps</h1><p>The real vote is here on the web and in the billy app. The practice account stays in this guide.</p>${appLinks}${action('guide','Compare features')}`)],
 numbers:['What we could move','union',numbersPage],
 proud:['Ask a neighbourhood','parley',pridePage],
 updates:['Following','city',updatesPage]
 }
}
function decorate(){
 const route=screen==='billy'?'billy':location.hash.slice(1).match(/^[a-z]+[0-9]*(-[0-9])?$/)?.[0]||'city'
 const local=['parley','place','pool','twenty','proposals','coffee','gaps','neighbourhood','wheel','plan','gap','proud'].includes(screen)
 const tab=local?'parley':['billy','basket','lookup','receipt','brand','owner'].includes(screen)?'billy':screen.startsWith('guide')?'features':screen==='updates'?'following':'home'
 document.querySelectorAll('nav a').forEach(a=>{if(a.id===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $('parley').href='#parley'
 $('menu').setAttribute('aria-expanded','false')
 $('nav').classList.remove('open')
 $('plate').classList.toggle('show-selection',screen==='site'||screen==='place')
 const title=panel.querySelector('h1')?.textContent||$('crumb').textContent
 $('follow').innerHTML=['updates','signin','review','mine','apps','city','live','union','account','brand','owner'].includes(screen)?'':followButton(route,title)
 panel.insertAdjacentHTML('beforeend',wheelThread(WHEEL_SCREENS[screen==='parley'?'parley-'+PW.stop:screen]))
 if(screen==='case'||screen==='compare'){
 const k=screen==='case'?'reason'+issue:'statement'
 panel.insertAdjacentHTML('beforeend',`<h2>${screen==='case'?'Why this demand?':'Suggest a statement'}</h2><p>Private practice. Your words stay in this tab.</p><form id="reasonForm" data-key="${k}"><input aria-label="Your reason or statement" id="reasonText" maxlength="180" value="${esc(notebook.reasons[k])}" required><button>Save</button></form><p role="status" id="savedReason"></p>`)
 }

}
function setupField(){
 $('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
 const shut=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){shut();$('menu').focus()}})
 document.addEventListener('click',e=>{if($('nav').classList.contains('open')&&!e.target.closest('header')){e.preventDefault();e.stopPropagation();shut()}},true)
 panel.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='brandForm'){lookup=$('brandInput').value.trim();go('lookup')}
  if(e.target.id==='reasonForm'){notebook.reasons[e.target.dataset.key]=$('reasonText').value.trim();$('savedReason').textContent='Saved in this tab.'}
  if(e.target.id==='proposalForm'){
   const title=$('idea').value.trim()
   if(!title){$('idea').focus();return}
   notebook.pendingIdea='';notebook.proposals.push({area:notebook.area,title,help:false})
   hall()
  }
  persist()
 })
 panel.addEventListener('input',e=>{
  const t=e.target
  if(t.id==='find'){featureQuery=t.value;listFeatures()}
  if(t.id==='brandInput')brandTyping(t.value)
  updateEstimate(t)
  if(t.id==='twentyYear'){notebook.twenty[0]=t.valueAsNumber;updateTwenty();persist()}
  if(t.dataset.pool!==undefined){notebook.pool[+t.dataset.pool]=t.valueAsNumber;updatePool();if($('poolMoved')&&!moneyPool())$('poolMoved').remove();persist()}
 })
 panel.addEventListener('change',e=>{
  if(e.target.id==='picture')photo(e.target.files[0])
  if(e.target.name==='twentyLane'){notebook.twenty[1]=+e.target.value;updateTwenty();persist()}
  if(e.target.id==='area'){notebook.area=e.target.value;persist();hall();$('area').focus()}
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if(d.follow){
   const a=notebook.following,i=a.findIndex(x=>x.route===d.follow)
   if(i>=0)a.splice(i,1)
   else a.push({route:d.follow,last:statusFor(d.follow),label:b.dataset.label||panel.querySelector('h1').textContent,...(b.id==='bookFollow'&&libNow.title===b.dataset.label?{page:libNow.page}:{})})
   if(screen==='updates')updatesPage();else decorate()
   if(b.id==='bookFollow'){
    b.textContent=i>=0?'Follow book':'Unfollow book'
    b.setAttribute('aria-pressed',i<0)
    $('bookSaved').innerHTML=(i>=0?'Removed from Following.':'Saved to Following.')+' <a href="#updates">'+$('following').textContent+'</a>'
   }
   $('spoken').textContent=i>=0?'Removed from Following.':'Saved to Following.'
  }
  if(b.id==='clearFind'){featureQuery='';$('find').value='';listFeatures();$('find').focus()}
  if(d.budget!==undefined){
   toggleProject(d.budget)
   draw(parleyPlaces(),'map');updatePool()
  }
  if(b.id==='budgetIdea'){$('idea').value=chosenCards().map(r=>r.name).join(' + ').slice(0,140);$('idea').focus()}
  if(b.id==='clearBrand'){lookup='';lookupPage()}
  if(b.id==='discard'){URL.revokeObjectURL(photoURL);photoURL='';receiptPage()}
  if(b.id==='takePlan'){notebook.pendingIdea=(proposed[2]?'Coffee order · ':'')+act().proposal;go('proposals')}
  if(b.id==='takeCoffee'){notebook.pendingIdea='Arrange a neighbourhood coffee order';go('proposals')}
  if(d.login){signedIn=true;hall();$('acct').textContent=account.signedIn()?'Your billy account':'Practice: sign out'}
  if(d.helpidea!==undefined){const p=notebook.proposals[+d.helpidea];p.help=!p.help;hall()}
  if(d.drop!==undefined){notebook.proposals.splice(+d.drop,1);hall()}
  if(d.coffee){notebook.coffee=d.coffee;coffeePage()}
  if(b.id==='supplier'){notebook.offer=!notebook.offer;coffeePage()}
  if(d.script!==undefined){b.nextElementSibling.hidden=!b.nextElementSibling.hidden;b.setAttribute('aria-expanded',!b.nextElementSibling.hidden)}
  if(b.id==='demo'||d.login){if(!/You voted/.test($('spoken').textContent))$('spoken').textContent='Demo account open in this tab.'}
  persist()
 })
 for(const event of ['mouseover','focusin','mouseout','focusout'])panel.addEventListener(event,e=>{
  const a=e.target.closest('[data-mark]')
  if(a)art.querySelectorAll('.building')[a.dataset.mark]?.classList.toggle('hover',['mouseover','focusin'].includes(event))
 })
}
