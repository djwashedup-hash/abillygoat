const startBook=()=>({projects:[],twenty:[0,0],pool:[4500,30,10],following:[]})
let notebook=startBook(),chosen=-1,photoURL='',lookup='',featureQuery=''
const cities=[
 ['Companies','Who owns the brands on the shelf?','Look inside a company. A different label can lead back to the same owner.','lookup','Look up a brand'],
 ['Social media','What if we moved our money together?','People can coordinate their time as well as their spending.','numbers','See what we could move'],
 ['Speed Dial','Who can change the rules?','An elected representative can raise the issue in Parliament or Congress.','campaign','This month’s boycott'],
 ['Groceries','What could grocery money do?','Try moving some of it and see how much could stay close to home.','numbers','See what we could move'],
 ['Subscriptions','Would a company notice?','See what could move if homes join together.','numbers','See what we could move'],
 ['Banks','Where does a monthly fee go?','Check who owns each bank before considering a switch.','lookup','Explore company records'],
 ['The ballot box','Who should we boycott next?','Read the demands and vote for one. You can change your mind.','union','Open the ballot']
]
const places=[
 ['Community hall','Which idea should we work on?','Before any plan, we want to ask the people who live there.','proud','Ask a neighbourhood'],
 ['Treasury','What could we afford together?','Set a monthly contribution and decide how to use it.','pool','Try pooling resources'],
 ['Alliances','What could neighbours share?','Two neighbourhoods could take turns hosting a market or share the cost of a delivery.','guide10','Explore shared resources'],
 ['Market','Follow your money','Look inside a company. A different label can lead back to the same owner.','billy','Open billy'],
 ['Workshop','Who could help?','A project can have enough money and still need someone who knows how to repair a tool.','proud','Ask a neighbourhood'],
 ['Community garden','Could we grow more here?','Try putting a shared garden into the neighbourhood budget.','pool','Explore a garden budget'],
 ['Wealth Wheel','What do we have between us?','Choose any of the eight slices and see who does it well.','wheel-0','Turn the wheel']
]
const followButton=(route,label)=>`<button class="under follow" data-follow="${route}" aria-pressed="${notebook.following.some(x=>x.route===route)}">${notebook.following.some(x=>x.route===route)?'Following · unfollow':'Follow this'}<span class="sr"> ${esc(label)}</span></button>`
function streetsPage(local){
 const all=local?places:cities,prefix=local?'place':'site'
 const linksList=all.map(([name],j)=>`<a href="#${prefix}-${j}" class="key" data-mark="${j}"><span class="num" style="--fill:${tone[j]}">${num(j+1)}</span>${name}<span>↗︎</span></a>`).join('')
 if(local)return parleyPage()
 show('01   /   Consumer Union',streets(false),'Choose a place on the map or by name.',
  `<div class="cu"><svg viewBox="0 0 56 54" width="43" height="42" aria-hidden="true"><path d="M6 4V29A22 22 0 0 0 50 29V4M19 4V29A9 9 0 0 0 37 29V4" fill="none" stroke="currentColor" stroke-width="9"/></svg><span>Consumer<br>Union</span></div><h1>Power to the people</h1><p>See who owns what you buy. Move your money together. Decide what your neighbourhood needs.</p><div class="keys">${linksList}</div>${action('numbers','What if we moved our money together?')}${action('union','Vote on the next real boycott','secondary')+action('campaign','This month’s boycott')}`,'map')
}
function toggleProject(i){
   const a=notebook.projects
   if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i)
}
const buildingDetail=(i,local=false)=>i<2?groupAt(310,389,2.36,building(i,local)):groupAt(310,335,2.8,building(i,local))
const pills=(arr)=>arr.map(([route,label])=>`<a class="row" href="#${route}"><b class="grow">${label}</b>↗︎</a>`).join('')
function catalogue(i=-1){
 chosen=i
 const s=sections[i]
 const trial=['receipt','lookup','billy','numbers','union','campaign','wheel-0','parley-4','parley-3','proud','place-2','updates']
 show('04   /   Feature catalogue',books(),'Pick a book or search across both apps.',
 `<div class="eyebrow">${s?'<span class="lc">'+s.app+'</span> · Book '+num(i+1):'<span class="lc">billy</span> + <span class="lc">parley</span>'}</div><h1>${s?s.title:'The field guide'}</h1>
 <p>Some features may be unavailable in your version.</p>
 ${s?s.rows.map(([title,detail,,off])=>`<details><summary>${title}</summary><p>${detail}</p>${off?`<p><b>${off==='soon'?'Coming with <span class="lc">billy’s</span> newest version':'Not in the app right now'}</b></p>`:''}</details>`).join('')+action(trial[i],'Try a related example','secondary')+action('guide','All twelve books'):
 `<label for="find">Search features</label><input id="find" type="search" value="${esc(featureQuery)}" placeholder="Try receipt, vote or alliance"><div id="matches"></div>`}`)
 if(!s)listFeatures()
}
function listFeatures(){
 const q=featureQuery.trim().toLowerCase()
 $('matches').innerHTML=sections.map((s,i)=>{
 const matched=s.rows.filter(([t,b])=>(t+' '+b).toLowerCase().includes(q))
 if(!matched.length&&!(s.title+' '+s.app).toLowerCase().includes(q))return ''
 return `<a class="row" href="#guide${i}"><span class="num" style="--fill:${palette[i%7]}">${num(i+1)}</span><span class="grow"><b>${s.title}</b>${s.app}${q?' · '+matched.map(r=>r[0]).join(', '):''}</span>↗︎</a>`
 }).join('')||'<p>No match in these books.</p><button class="under" id="clearFind">Show all features</button>'
}

function shopping(){
 const basketArt=slab(114,297,220,163,60,'#65b89f')+
  loop(4,i=>groupAt(146+77*i,261+((i%2)*36),1,slab(0,0,54,34,86+i*16,tone[i])+wall(0,0,rect(4,-80,46,37,paper)+'')))+
  wall(114,297,rect(0,-57,220,57,'#6eceaf')+loop(12,i=>rect(8+i*17,-48,10,38,paper)))+
  wall(114,238,rect(0,-6,220,8,'#8cd6c3'))+
  path([[160,249],[243,96],[368,145],[311,310]],ink,7)
 return `<g data-route="receipt" class="pick">${groupAt(319,-6,.55,receipt(false))}${tag(379,32,2,paper)}</g>
 <g data-route="lookup" class="pick">${groupAt(134,180,1.08,building(0))}${tag(44,40,1,paper)}</g>
 <g data-route="billy" class="pick">${groupAt(-14,109,.91,basketArt)}${tag(72,396,3,paper)}</g>`
}
function searchForm(body=''){
 return `<form id="brandForm"><input type="search" aria-label="Brand or company" placeholder="Try Quaker or PepsiCo" value="${esc(lookup)}" id="brandInput"><button>Search</button></form><div id="brandBody">${body}</div>`
}
const normalizeName=t=>t.toLowerCase().replace(/[’']/g,'').trim()
function receiptPage(){
 show('02   /   Receipt',receipt(true),'Photograph a receipt, or type a brand.',
 `<div class="eyebrow lc">billy · Receipt</div><h1>What’s on your receipt?</h1>
 <p>Photograph your own receipt and look up a name from it. Your photo stays here.</p>
 <label for="picture">Take or choose a photo</label><input type="file" id="picture" accept="image/*" capture="environment">
 <div id="photoState" role="status"></div>${searchForm()}
 <p>Or tap a brand.</p><div class="tags">${['Quaker','Gatorade','Coca-Cola','Starbucks'].map(n=>`<a href="#lookup" data-look="${n}">${n}</a>`).join('')}</div>`)
}
function photo(file){
 if(!file)return
 if(photoURL)URL.revokeObjectURL(photoURL)
 const status=$('photoState')
 if(!['image/png','image/jpeg','image/webp','image/avif'].includes(file.type)){status.textContent='Choose a JPEG, PNG, WebP or AVIF file.';return}
 status.textContent='Opening your photo…'
 const image=new Image(),url=photoURL=URL.createObjectURL(file)
 image.alt='Your receipt'
 const fail=()=>{if(url===photoURL)status.textContent='Couldn’t open this photo. Choose another.'}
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
 show('03   /   Shared budget',parleyPlaces(),'A check on the garden shows when you choose a raised garden bed. Select a place to explore it.',
 `<div class="eyebrow lc">parley · Real prices</div><h1>What could we afford together?</h1>
 <p>Everyone who joins contributes the same amount for a year. Try different numbers. No money is collected: parley never holds or touches your money.</p>${moneyPool()}
 ${['Residents','Share joining (%)','Canadian dollars each month'].map((t,i)=>`<label>${t} <output id="v${i}"></output><input type="range" data-pool="${i}" aria-label="${t}" min="${[100,0,0][i]}" max="${[10000,100,100][i]}" step="${i?1:100}" value="${notebook.pool[i]}"></label>`).join('')}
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
 ${action('twenty','What could a pool build in twenty years?','secondary')}${action('parley-3','See what neighbours want')}${action('wheel-0','What else would we need?')}`,'map')
 updatePool()
}
function updatePool(){
 const [res,pct,each]=notebook.pool,n=Math.floor(res*pct/100),monthly=n*each,annual=monthly*12
 dropStalePicks()
 const cost=Math.round(chosenCards().reduce((s,r)=>s+countedCost(r),0))
 notebook.pool.forEach((v,i)=>$('v'+i).textContent=v.toLocaleString('en-CA'))
 $('totalPool').innerHTML=`<b>${peopleText(n)} · ${money(monthly)} a month</b><h2>${money(annual)} a year</h2>${money(Math.abs(annual-cost))} ${annual<cost?'short. Remove a project or change the contributions.':(chosenCards().length?'left after these projects, before other expenses.':'to spend. Choose a project to start.')}`
 $('poolNote').textContent=`Chosen projects: ${money(cost)}. In Canadian dollars. Example amount. Nobody has pooled any money.`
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
 show('03   /   Twenty years','','One made-up neighbourhood, today to year 20.',
 `<div class="eyebrow lc">parley · Made-up example</div><h1>What could a pool build in twenty years?</h1>
 <p>Say you and your neighbours each put in a little money every month. This picture shows one made-up neighbourhood, from today to twenty years on, and what could go up along the way.</p>
 <p>parley is the app where neighbours take stock and decide together. The money stays with your group: parley never holds or touches it.</p>
 <label>Move the slider through twenty years <output id="twentyOut"></output><input type="range" id="twentyYear" aria-label="Move the slider through twenty years" min="0" max="8" step="1" value="${year}"></label>
 <fieldset class="paywith"><legend>Paid for with</legend>${LANES.map((t,i)=>`<label><input type="radio" name="twentyLane" value="${i}" ${i===lane?'checked':''}> ${t}</label>`).join('')}</fieldset>
 <div class="statement" id="twentyText" role="status"></div>
 <p class="note" id="twentyNote">The picture is a made-up example of a big neighbourhood, of about 5,000 people. Its years are a story: they were not worked out from what anything costs, or from what any group puts in. A group of ten friends would start much smaller. It is not a budget. It does not change with the sliders on the budget page.</p>
 ${action('pool','Back to the real prices','secondary')}${action('parley-3','See what neighbours want')}`,'map')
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
const STORES={billy:[['App Store','https://apps.apple.com/app/id6766128365'],['Google Play','https://play.google.com/store/apps/details?id=com.abilli.app']],parley:[['App Store','https://apps.apple.com/us/app/parley-by-billy/id6808828003']]}
const DISCORD='https://discord.gg/wbSURfHUk6'
const storeRow=(...apps)=>`<div class="stores">${apps.map(a=>`<div><img src="logos/${a==='parley'?'parley-head':'billy-app-icon'}.png" width="44" height="44" alt=""><b>Get ${a}</b>${STORES[a].map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="Get ${a}: ${n}">${n} ↗︎</a>`).join('')}</div>`).join('')}</div>`
const appTop=(app,title,line)=>`<div class="app-top${app==='parley'?' parley-heading':''}"><div class="eyebrow lc">${app}</div><h1>${title}</h1><p>${line}</p>${storeRow(app).replace('</div></div>',`<a class="discord" href="${DISCORD}" target="_blank" rel="noopener" aria-label="Join us on Discord">Discord ↗︎</a></div></div>`)}</div>`
const appLinks=`<h2 class="appname"><img src="logos/billy-app-icon.png" width="40" height="40" alt="">billy</h2><p class="sub">Collective intelligence and collective action</p><div class="tags"><a href="https://apps.apple.com/app/id6766128365" target="_blank" rel="noopener">App Store ↗︎</a><a href="https://play.google.com/store/apps/details?id=com.abilli.app" target="_blank" rel="noopener">Google Play ↗︎</a></div><h2 class="appname"><img src="logos/parley-app-icon.png" width="40" height="40" alt="">parley</h2><p class="sub">Collective agency</p><a href="https://apps.apple.com/us/app/parley-by-billy/id6808828003" target="_blank" rel="noopener">App Store ↗︎</a>`
function updatesPage(){
 show('05   /   Following',buildingDetail(1),'Your selections stay in this tab.',
 `<h1>Following</h1><p>Open a page you saved. It stays in this tab. No messages are sent.</p>
 ${notebook.following.map(({route,label,last,page})=>`<div class="rowline">${last!==statusFor(route)?'<small class="fresh">Updated</small>':''}${route.startsWith("book:")?`<button class="under" data-read="${esc(route.slice(5))}" data-page="${Number(page)||0}"><b>${esc(label)}</b></button>`:`<a href="#${esc(route)}"><b>${esc(label)}</b></a>`}<p>${statusFor(route)}</p>${followButton(route,label)}</div>`).join('')||'<p>Use “Follow this” on a page to add it here.</p>'+action('city','Explore the city','secondary')}
 ${action('apps','Get the apps')}`)
 for(const item of notebook.following)item.last=statusFor(item.route)
}
function updateBadge(){
 const n=notebook.following.filter(x=>x.last!==statusFor(x.route)).length
 $('following').textContent=n?'Following ('+n+')':'Following'
}
function statusFor(route){
 if(route.startsWith('wheel-'))return forms[Number(route.slice(-1))][0]
 if(route==='parley')return chosenCards().length+' projects selected.'
 if(route==='campaign')return REAL.month.c?'The real boycott this month: '+esc(REAL.month.c.company_name)+'.':'Open it to read this month’s real boycott.'
 if(route==='pool')return 'A pool of '+money(Math.floor(notebook.pool[0]*notebook.pool[1]/100)*notebook.pool[2]*12)+' a year · '+chosenCards().length+' projects selected.'
 return 'Saved in this tab.'
}
function extraRoutes(i){
 return {
 city:['Consumer Union','',()=>streetsPage(false)],
 campaign:['This month','city',currentPage],
 billy:['billy','city',billyHome],
 receipt:['Receipt','billy',receiptPage],
 lookup:['Brand search','billy',lookupPage],
 brand:['Company record','lookup',()=>brandPage(i%7)],
 owner:['Who owns it','union',ownerPage],
 parley:['parley','city',()=>streetsPage(true)],
 pool:['Shared budget','parley',poolPage],
 twenty:['Twenty years','pool',twentyPage],
 guide:['All features','city',()=>catalogue()],
 ...Object.fromEntries(sections.map((s,k)=>['guide'+k,[s.title,'guide',()=>catalogue(k)]])),
 apps:['Get the apps','city',()=>show('06   /   The apps',shopping(),'Choose a picture to try it.',`<h1>Get the apps</h1><p>The real vote is here on the web and in the billy app.</p>${appLinks}${action('guide','Compare features')}`)],
 numbers:['What we could move','union',numbersPage],
 proud:['Ask a neighbourhood','parley',pridePage],
 updates:['Following','city',updatesPage]
 }
}
function decorate(){
 const route=screen==='billy'?'billy':location.hash.slice(1).match(/^[a-z]+[0-9]*(-[0-9])?$/)?.[0]||'city'
 const local=['parley','place','pool','twenty','wheel','proud'].includes(screen)
 const tab=local?'parley':['billy','lookup','receipt','brand','owner'].includes(screen)?'billy':screen.startsWith('guide')?'features':screen==='updates'?'following':screen==='start'?'':'home'
 document.querySelectorAll('nav a').forEach(a=>{if(a.id===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})
 $('parley').href='#parley'
 $('menu').setAttribute('aria-expanded','false')
 $('nav').classList.remove('open')
 $('plate').classList.toggle('show-selection',screen==='site'||screen==='place')
 const title=panel.querySelector('h1')?.textContent||$('crumb').textContent
 $('follow').innerHTML=['updates','apps','city','union','account','brand','owner'].includes(screen)?'':followButton(route,title)
 if(screen!=='parley')panel.insertAdjacentHTML('beforeend',wheelThread(WHEEL_SCREENS[screen]))
}
function setupField(){
 $('menu').onclick=()=>{$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))}
 $('getApps').innerHTML=storeRow('billy','parley')
 const getShow=on=>{$('get').classList.toggle('open',on);$('getBtn').setAttribute('aria-expanded',on)}
 $('getBtn').onclick=()=>getShow(!$('get').classList.contains('open'))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('get').classList.contains('open')){getShow(false);$('getBtn').focus()}})
 document.addEventListener('click',e=>{if(!e.target.closest('#getBtn'))getShow(false)})
 $('get').addEventListener('focusout',e=>{if(e.relatedTarget&&!$('get').contains(e.relatedTarget))getShow(false)})
 const shut=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav').classList.contains('open')){shut();$('menu').focus()}})
 document.addEventListener('click',e=>{if($('nav').classList.contains('open')&&!e.target.closest('header')){e.preventDefault();e.stopPropagation();shut()}},true)
 panel.addEventListener('submit',e=>{
  e.preventDefault()
  if(e.target.id==='brandForm'){lookup=$('brandInput').value.trim();go('lookup')}
  persist()
 })
 panel.addEventListener('input',e=>{
  const t=e.target
  if(t.id==='find'){featureQuery=t.value;listFeatures()}
  if(t.id==='brandInput')brandTyping(t.value)
  if(t.id==='twentyYear'){notebook.twenty[0]=t.valueAsNumber;updateTwenty();persist()}
  if(t.dataset.pool!==undefined){notebook.pool[+t.dataset.pool]=t.valueAsNumber;updatePool();if($('poolMoved')&&!moneyPool())$('poolMoved').remove();persist()}
 })
 panel.addEventListener('change',e=>{
  if(e.target.id==='picture')photo(e.target.files[0])
  if(e.target.name==='twentyLane'){notebook.twenty[1]=+e.target.value;updateTwenty();persist()}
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
  if(b.id==='clearBrand'){lookup='';lookupPage()}
  if(b.id==='discard'){URL.revokeObjectURL(photoURL);photoURL='';receiptPage()}
  persist()
 })
 for(const event of ['mouseover','focusin','mouseout','focusout'])panel.addEventListener(event,e=>{
  const a=e.target.closest('[data-mark]')
  if(a)art.querySelectorAll('.building')[a.dataset.mark]?.classList.toggle('hover',['mouseover','focusin'].includes(event))
 })
}
