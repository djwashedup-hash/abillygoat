let sector=0,ratings=defaults.slice(),issue=0,vote=-1,extra=false,screen
let signedIn=false,pledge=null,draft={items:[],manual:''},pending=null,switched={},steps={},proposed={},after=null
const answers=[],support=[],helpers=[]
const STORE='interactive-guide-dec19-v1',cur=campaign.current
const panel=$('panel'),art=$('art'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const go=hash=>{if(location.hash==='#'+hash)render(false);else location.hash=hash}
const money=n=>'$'+Number(n).toLocaleString('en-CA',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})
const tally=i=>cases[i].votes+Number(vote===i)
const badge=i=>`<span class="num" style="--fill:${palette[[0,3,1,4,5,6][i%6]]}">${num(i+1)}</span>`
const action=(hash,label,tone='')=>`<a class="next ${tone}" href="#${hash}">${label}<span aria-hidden="true">→</span></a>`
const read=(ref,label)=>`<button class="under" data-read="${ref}">${label} ↗</button>`
const cu=`<div class="cu"><svg viewBox="0 0 56 54" width="43" height="42" aria-hidden="true"><path d="M6 4V29A22 22 0 0 0 50 29V4M19 4V29A9 9 0 0 0 37 29V4" fill="none" stroke="currentColor" stroke-width="9"/></svg>Consumer<br>Union<small>Practice campaign<br>Fictional data</small></div>`
function persist(){
 updateBadge()
 try{sessionStorage.setItem(STORE,JSON.stringify({notebook,switched,steps,proposed,signedIn,vote,pledge,draft,answers:[...answers].map(x=>x||null),extra,ratings,support:[...support].map(Boolean),helpers:[...helpers].map(Boolean)}))}catch{$("spoken").textContent="This browser could not save the demo. Keep this tab open."}
}
function restore(){
 try{
  const s=JSON.parse(sessionStorage.getItem(STORE))
  if(!s)return
  notebook={...startBook(),...s.notebook}
  notebook.following=notebook.following.map(x=>x.route?.startsWith('book:principles')&&x.label?{...x,route:'book:pr:'+x.label}:x)
  switched=s.switched||{};steps=s.steps||{};proposed=s.proposed||{}
  signedIn=!!s.signedIn;vote=Number.isInteger(s.vote)&&cases[s.vote]?s.vote:-1;pledge=s.pledge;draft=s.draft||draft
  s.answers.forEach((a,i)=>{if(a)answers[i]=a});s.support.forEach((a,i)=>{if(a)support[i]=true});s.helpers.forEach((a,i)=>{if(a)helpers[i]=true})
  extra=!!s.extra;if(Array.isArray(s.ratings)&&s.ratings.length===defaults.length)ratings=s.ratings
 }catch{}
}
restore()
let chartNow=null
narrow.addEventListener('change',()=>{if(chartNow)draw(chartNow())})
function show(figure,graphic,hint,body,cls=''){
 $('fig').innerHTML=lcNames(esc(figure))
 $('hint').textContent=hint
 chartNow=typeof graphic==='function'?graphic:null
 draw(chartNow?chartNow():graphic,cls)
 panel.innerHTML=body
}
const pledgedNow=()=>cur.pledged+(pledge?.amount||0)
const membersNow=()=>cur.members+(pledge?1:0)
const itemCost=p=>p.price*p.perMonth
const CAP=9999
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const lcNames=h=>String(h).replace(/\b(billy|parley)\b/g,'<span class="lc">$1</span>')
function readAmount(raw){
 const t=String(raw??'').trim().replace(/^\$\s*/,'').replace(/\s*\$$/,'')
 let m
 if(t==='')return{n:0}
 if(/^[1-9]\d{0,2}(,\d{3})+(\.\d{0,2})?$/.test(t))m=t.replace(/,/g,'')
 else if(/^[1-9]\d{0,2}([ \u00a0\u202f]\d{3})+([.,]\d{0,2})?$/.test(t))m=t.replace(/[ \u00a0\u202f]/g,'').replace(',','.')
 else if(/^[1-9]\d{0,2}(\.\d{3})+,\d{0,2}$/.test(t))m=t.replace(/\./g,'').replace(',','.')
 else if(/^\d*[.,]?\d{0,2}$/.test(t))m=t.replace(',','.')
 else return{err:'Enter an amount like 12.50'}
 const n=Number(m)||0
 return n>CAP?{err:'Enter '+money(CAP)+' or less'}:{n}
}
const draftTotal=()=>{const a=readAmount(draft.manual);return a.n>0?a.n:a.err?0:draft.items.reduce((s,i)=>s+itemCost(cur.products[i]),0)}
const amountLine=()=>{const a=readAmount(draft.manual),t=draftTotal();return a.err?a.err+'.':t?'Your pledge: '+money(t)+' a month':'No amount yet'}
function draftFromPledge(){
 if(!pledge)return
 draft={items:(pledge.items||[]).slice(),manual:pledge.manual??(pledge.items?.length||!pledge.amount?'':String(pledge.amount)),noamount:pledge.amount===null}
}
function clearAll(){
 notebook=startBook();lookup=featureQuery=""
 answers.length=support.length=helpers.length=0
 vote=-1;signedIn=false;pledge=null;draft={items:[],manual:''};pending=null;switched={};steps={};proposed={}
 extra=false
 ratings=defaults.slice()
 sector=issue=0
}
const dial=c=>`<div class="call"><div class="grow"><b>${c.who}</b><span class="sub">${c.where}. ${c.ask}</span><button data-script class="under" aria-expanded="false">Rehearse this call</button><p hidden>“${c.say}”</p></div></div>`
const sampleNote='<small class="note">Practice only. Names, votes and amounts are fictional.</small>'
function union(){
 const order=cases.map((c,i)=>i).sort((a,b)=>tally(b)-tally(a))
 const best=Math.max(1,tally(order[0])),tied=order.filter(i=>tally(i)===best)
 const rows=order.map(i=>{
  const c=cases[i],mine=i===vote
  const gap=tally(order[0])-tally(order[1]??order[0]),lead=i===order[0]&&gap>0
  const place=lead?`Leading by ${gap} ${gap===1?'vote':'votes'}`:tally(i)===best?'Tied for the lead':`${best-tally(i)} behind the leader`
  return `<div class="cand" data-case="${i}"><a class="row" href="#case-${i}">${badge(i)}
 <span class="grow"><b>${c.name}${mine?' · Your vote':''}</b><span class="sub">${c.demand}</span></span>
 <span class="stat">${tally(i)}<br>votes</span></a>
 <span class="bar"><i style="width:${100*tally(i)/best}%"></i></span>
 <small class="lead">${place}</small>
 <p class="meta">${c.aim?money(c.aim)+" a month":"A day away"} · ${c.products.slice(0,3).join(', ')}</p>
 <div class="controls"><button class="choice" data-vote="${i}" aria-pressed="${mine}">${mine?'Your vote · withdraw':vote>=0?'Move my vote here':'Vote for '+c.name}</button><a class="under" href="#case-${i}">The case and who to call</a></div></div>`
 }).join('')
 if(!order.length){show('Vote',buildingDetail(6),'No ballot open.',action('city','Back to the city'));return}
 show('Fig. 01  /  '+campaign.nextMonth+' vote',unionChart,'Bars show votes so far. Choose a bar to read its case.',
 `${cu}<p class="note"><b>Practice ballot.</b> Made-up names and votes, for trying the steps. <a href="#union">The real ballot</a></p><details><summary>Practice boycott · ${cur.company}</summary><p><b>${cur.demand}.</b> ${cur.example}</p>
 <div class="aim"><b>${money(cur.aim)} a month</b> is what ${campaign.month}’s boycott of ${cur.company} aims to move.
 <span class="bar"><i style="width:${Math.min(100,100*pledgedNow()/cur.aim)}%"></i></span>
 <span class="sub">${money(pledgedNow())} pledged by ${membersNow()} people so far.</span>
 ${pledge?action('mine','My '+campaign.month+' pledge','secondary'):action('pledge','Pledge to switch','secondary')}
 <a class="under" href="#call">Who to call about ${cur.company}</a></div></details>
 ${action('numbers','What if we moved our money together?','secondary')}
 <h1>Practice: who should we boycott next?</h1>
 <p>Vote once for ${campaign.nextMonth}. Choose a bar to read the demand. Move or withdraw your vote at any time.</p><a class="under" href="#talk-0">Try it out · Pol.is</a>
 <div class="rows cands">${rows}</div>
 ${tied.length>1?'<p>'+tied.map(i=>cases[i].name).join(' and ')+' are tied. There is no single leader yet.</p>':''}
 ${action('talk-'+(firstOpen()<0?issue:firstOpen()),'Let’s find out what we have in common','secondary')}
 ${action('gaps','What if I can’t switch shops?')}${sampleNote}`)
}
function ballot(){
 const c=cases[issue],mine=vote===issue
 show('Fig. 01  /  Case '+num(issue+1),()=>unionChart(issue),'Choose another bar to read another case.',
 `${cu}<div class="eyebrow">${c.name} · ${tally(issue)} votes</div><h1>${c.demand}</h1>
 <p>${c.why}</p>
 <p class="aim"><b>${c.aim?"Aim to move "+money(c.aim)+" a month":"Take one day away"}</b> if ${campaign.nextMonth}’s boycott is ${c.name}.</p>
 <h2>Products and services</h2><p>${c.products.map((p,k)=>(k+1)+'. '+p).join(' · ')}</p>
 <h2>The reply</h2><p>${c.reply}</p><h2>What would settle it?</h2><p>${c.check}</p>
 <h2>Who to call</h2>${c.calls.map(dial).join('')}${sampleNote}
 ${read(c.book,'Open the related library book')}
 <button class="next" data-vote="${issue}">${mine?'Withdraw my vote':vote<0?'Vote for this boycott':'Move my vote from '+cases[vote].name} <span>→</span></button>
 ${issue<3?action('gap-'+issue,'What if I can’t switch shops?','secondary'):action('city','Explore other actions','secondary')}
 <div class="tags"><a href="#talk-${firstOpen()<0?issue:firstOpen()}">Let’s find out what we have in common</a><a href="#practice">See all practice cases</a></div>`)
}
function talk(i){
 const c=cases[i],choices=['Agree','Disagree','Pass'],n=cases.length
 const buttons=choices.map(a=>`<button class="choice" aria-pressed="${answers[i]===a}" data-answer="${a}">${a}</button>`).join('')
 show('Fig. 02  /  Example responses',()=>opinions(i),'Two groups of 20. Your answer stays separate.',
 `<div class="eyebrow">Consumer Union · Pol.is-style exercise</div>
 <h1>Let’s find out what we have in common</h1>
 <p>In this Pol.is example, people with similar answers form groups. Look for ideas both groups support. Try ${n} statements. You can change any answer. Your boycott vote stays separate.</p>
 <div class="statement"><small>Try it out · Statement ${i+1} of ${n}</small><h2>${c.statement}</h2>
 <div class="controls">${buttons}</div></div>
 <p>${firstOpen()<0?'All statements answered.':'Unanswered: '+cases.map((_,j)=>j).filter(j=>!answers[j]).map(j=>'statement '+(j+1)).join(', ')+'.'}</p>
 <p>In the example, ${c.groups[0]} of 20 in group one and ${c.groups[1]} of 20 in group two agree.</p>
 <div class="tags">${cases.map((q,j)=>`<a href="#talk-${j}" ${i===j?'aria-current="step"':''}>${num(j+1)} · ${answers[j]||'Open'}</a>`).join('')}</div>
 ${action('compare',firstOpen()<0?'Compare all statements':'See results now, with gaps','secondary')}
 <a href="#case-${issue}">Return to ${cases[issue].name}</a>`)
}
function compare(){
 const top=cases.reduce((b,c,i)=>c.groups[0]+c.groups[1]>cases[b].groups[0]+cases[b].groups[1]?i:b,0),t=cases[top]
 show('Fig. 02  /  '+t.demand,()=>opinions(top),t.demand+' drew the most agreement overall.',
 `<div class="eyebrow">Pol.is-style exercise · Fixed sample</div><h1>One thing both groups want</h1>
 <p>${t.groups[0]} of 20 people in one group and ${t.groups[1]} of 20 in the other agree: “${t.statement}” That still leaves a question. Would they boycott over it?</p>
 <small>Agree out of 20 · Group 1 / Group 2</small>
 <div class="rows">${cases.map((c,i)=>`<a class="row" href="#talk-${i}"><span class="grow"><b>${c.demand}</b><span class="sub">Your answer · ${answers[i]||'Unanswered'}</span></span><span class="stat">${c.groups.join(' / ')}</span> ↗</a>`).join('')}</div>
 ${firstOpen()<0?'':'<p>You have not answered every statement. <a href="#talk-'+firstOpen()+'">Answer the rest</a>.</p>'}
 ${read('0-3','What can these answers tell us?')}
 ${action('case-'+issue,'Open the ballot for '+cases[issue].name)}
 <a href="#practice">Choose another case</a>`)
}
function signinPage(){
 const why=pending?.join?'Sign in to confirm your pledge.':pending?.vote!==undefined?'Sign in to cast your vote for '+cases[pending.vote].name+'. One vote for each account.':'Sign in to pledge and vote.'
 show('Fig. 02  /  Take part',unionChart,'You do not need to install billy to take part.',
 `${cu}<div class="eyebrow">Consumer Union · Practice</div><h1>Practice sign-in</h1><p>${why}</p>
 <button class="next" id="demo">Use a demo account <span>→</span></button>
 <p class="note">This is practice. The demo keeps your choices in this tab only, with no email, password or network. Closing the tab or signing out clears them. Ready for the real one? <a href="#account">Sign in to vote</a></p>
 <a href="#${pending?.back||'practice'}">Cancel</a>`)
}
function pledgePage(){
 const t=draftTotal(),rows=cur.products.map((p,i)=>{const on=draft.items.includes(i)
  return `<button class="row" data-item="${i}" aria-pressed="${on}"><span class="grow"><b>${p.name}</b><span class="sub">${p.what} · ${money(p.price)} × ${p.perMonth} a month</span></span><span class="stat">${money(itemCost(p))}<br>a month</span><span aria-hidden="true">${on?'✓':'+'}</span></button>`}).join('')
 show('Fig. 03  /  Your pledge',unionChart,'Your amount stays private. The group sees totals.',
 `${cu}<div class="eyebrow">${campaign.month} · ${cur.company}</div><h1>What would you switch?</h1>
 <p>Pick what you usually buy from ${cur.company}. Each line is what you would move to a local or independent seller each month.</p>
 <div class="rows">${rows}</div>
 <label for="manual">Or enter your own monthly amount. It replaces the products above.</label>
 <input id="manual" inputmode="decimal" autocomplete="off" maxlength="14" value="${esc(draft.manual)}" aria-describedby="ptotal"> 
 <div class="sum"><b id="ptotal" aria-live="polite">${amountLine()}</b></div>
 <button class="next" id="toReview" ${t?'':'disabled'}>Review my pledge <span>→</span></button>
 <button class="under" data-noamount="1">Join without an amount</button>
 <a href="#${pledge?'mine':'practice'}" data-cancel>Cancel</a>`)
}
function reviewPage(){
 const a=draft.noamount?null:draftTotal()
 show('Fig. 03  /  Review',unionChart,'Nothing is sent. This is a practice pledge.',
 `${cu}<div class="eyebrow">${campaign.month} · ${cur.company}</div><h1>Review your pledge</h1>
 <div class="statement"><small>You would switch</small><h2>${a?money(a)+' a month':'No amount, just counted in'}</h2>
 ${a?`<p>If ${cur.members} people each switched ${money(a)}, that would move about ${money(a*cur.members)} a month. The aim is ${money(cur.aim)}.</p>`:'<p>You still count as a member and can add an amount later.</p>'}</div>
 <p>Only group totals are shown to others. Your amount and vote stay yours.</p>
 ${signedIn?`<button class="next" id="confirm">Confirm my pledge <span>→</span></button>`:`<button class="next" id="needSignin">Sign in to confirm <span>→</span></button>`}
 <a href="#pledge">Change my pledge</a>`)
}
function minePage(){
 const lines=[]
 show('Fig. 03  /  My pledge',unionChart,signedIn?'Demo account · this tab only':'Sign in to see your pledge.',
 !signedIn?`${cu}<h1>My pledge</h1><p>Sign in to see your pledge and vote.</p><button class="next" id="needSignin2">Sign in <span>→</span></button>`:
 `${cu}<div class="eyebrow">Demo account · ${campaign.month}</div><h1>My pledge</h1>
 ${pledge?`<div class="statement"><small>${cur.company} · ${campaign.month}</small><h2>${pledge.amount?money(pledge.amount)+' a month':'Counted in, no amount'}</h2>
 <p>${money(pledgedNow())} pledged by ${membersNow()} people so far, of the ${money(cur.aim)} aim.</p></div>
 <a class="next secondary" href="#pledge">Change my pledge<span aria-hidden="true">→</span></a>
 <button class="under" id="leave">Leave the boycott</button>
 ${action('basket','Where your money goes')}`:`<p>You have no ${campaign.month} pledge yet.</p>${action('pledge','Pledge to switch','secondary')}`}
 <h2>My vote for ${campaign.nextMonth}</h2><p>${vote>=0?'You voted for '+cases[vote].name+'.':'You have not voted yet.'}</p>
 ${action('practice',vote>=0?'See the practice ballot':'Try the practice ballot')}
 ${action('call','Who to call about '+cur.company,'secondary')}
 <button class="under" id="signout">Sign out and clear this demo</button>`)
}
function callPage(){
 show('Fig. 03  /  Speed dial',unionChart,'Practice only. No call is placed.',
 `${cu}<div class="eyebrow">${campaign.month} · ${cur.company}</div><h1>Who to call</h1>
 <p>Choose an office to see a sample script. No call is placed.</p>${cur.calls.map(dial).join('')}${sampleNote}
 ${action('mine','My pledge','secondary')}<a href="#practice">Back to the practice ballot</a>`)
}

const KIND={big:'Big corporation',local:'Local',independent:'Independent','co-op':'Co-op',none:'No ownership record',public:'Public body'}
const basket=()=>pledge?.items?.length?pledge.items:draft.items.length?draft.items:cur.products.map((_,i)=>i)
const kindOf=i=>switched[i]!==undefined?cur.products[i].alts[switched[i]].kind:cur.products[i].owner.kind
const costOf=i=>switched[i]!==undefined?cur.products[i].alts[switched[i]].price*cur.products[i].perMonth:itemCost(cur.products[i])
function split(){
 const s={big:0,local:0,none:0}
 for(const i of basket()){const c=costOf(i),k=kindOf(i);if(k==='big')s.big+=c;else if(['local','independent','co-op'].includes(k))s.local+=c;else s.none+=c}
 return s
}
const mySwitches=()=>{const b=basket();return Object.keys(switched).map(Number).filter(i=>switched[i]!==undefined&&b.includes(i))}
const movedByMe=()=>mySwitches().reduce((t,i)=>t+itemCost(cur.products[i]),0)
const ctr=campaign.counter
function switchNote(i){
 const now=split(),was=switched[i]
 delete switched[i]
 const before=split()
 switched[i]=was
 return `<p class="note" data-result="${i}">${money(itemCost(cur.products[i]))} before · ${money(costOf(i))} now · ${money(Math.abs(costOf(i)-itemCost(cur.products[i])))} ${costOf(i)>=itemCost(cur.products[i])?"more":"less"}. Before this switch, ${money(before.big)} a month of this basket went to big corporations. Now ${money(now.big)} does, and ${money(now.local)} goes to local, independent and co-op sellers.</p>`
}
function billyPage(){
 const ids=basket(),s=split()
 const own=ids.map(i=>{const p=cur.products[i],o=p.owner;return `<div class="rowline"><b>${p.name}</b> <span class="sub">${o.kind==='none'?'No ownership record':p.name+' → '+o.company+(o.owner?' → '+o.owner:'')}</span>
  <span class="sub"><span class="tagk">${KIND[o.kind]}${o.billionaire?' · a billionaire owner is on record':''}</span>${o.source?' · '+o.source+', checked '+o.checked:''}</span></div>`}).join('')
 const alts=ids.map(i=>{const p=cur.products[i]
  if(!p.alts.length)return `<div class="rowline"><b>${p.what}</b><span class="sub">Nothing local, independent or co-op on file nearby yet. Ask your neighbours about other options.</span><a class="under" href="#gaps">Take this to parley →</a></div>`
  return `<div class="rowline"><b>${p.what}, instead of ${p.name}</b>`+p.alts.map((a,j)=>`<div class="alt"><span class="grow"><b>${a.name}</b><span class="sub">${KIND[a.kind]} · ${a.where} · ${money(a.price)} · ${a.note}</span></span><button class="choice" data-switch="${i}-${j}" aria-pressed="${switched[i]===j}">${switched[i]===j?'Switched · undo':'Record a switch'}</button></div>${switched[i]===j?switchNote(i):''}`).join('')+'</div>'}).join('')
 show('Fig. 04  /  Where the money goes',()=>gaugeArt(s),'Needle left: big corporations. Right: local, independent, co-op.',
 `<div class="eyebrow"><span class="lc">billy</span> · Practice basket · made-up shop, owners and prices</div><h1>Where your money goes</h1>
 <p>billy follows each product to its owner, then shows where else the money could go. It never scores a company.</p>
 <p class="note">${pledge?.items?.length||draft.items.length?'Using the products you picked for your pledge.':'Sample basket: all four North Foods products. Pick products in your pledge to change it.'}</p>
 <div class="aim"><b>${money(s.big)} a month</b> of this basket goes to big corporations${s.big?', about '+money(s.big*12)+' a year':''}.</div>
 <h2>1 · Who owns it</h2>${own}
 <h2>2 · Where it could go instead</h2>${alts}
 <h2>3 · What members have switched</h2>
 <div class="statement"><small>Sample counter · invented numbers</small>
 <h2>${money(ctr.moved+movedByMe())} a month moved by ${ctr.switched+mySwitches().length} switches</h2>
 <p>The average switch is ${money(ctr.average)} a month.${mySwitches().length?' Your '+mySwitches().length+' switch'+(mySwitches().length>1?'es are':' is')+' counted here.':''}</p>
 <p class="note">This counter is a demo with made-up figures. billy’s real community counter stays off until the totals are big enough to mean something.</p></div>
 ${action('gaps','What could the neighbourhood do with this?','secondary')}
 ${action('city','Back to the city')}`)
}
function neighbourhoodPage(){
 const stay=mySwitches().reduce((t,i)=>t+costOf(i),0)
 const missing=basket().filter(i=>!cur.products[i].alts.length)
 show('02   /   Local spending',buildingDetail(3),'Example amounts. Ownership alone cannot tell us how much stays local.',
 `<div class="eyebrow lc">billy → parley · Practice, made-up amounts</div><h1>What’s missing nearby?</h1>
 <p>${movedByMe()?`${money(movedByMe())} a month at the original shops would become ${money(stay)} at the new sellers.`:'No switches in your practice basket yet. Choose one there to see where the money would go.'}</p>
 ${missing.length?missing.map(i=>`<h2>${cur.products[i].what} · ${money(itemCost(cur.products[i]))} a month</h2><p>No matching seller on file. Would neighbours like to try a shared order?</p>${action('coffee','Propose a coffee order','secondary')}`).join(''):'<p>Each product has an option on file. What would make it easier to switch?</p>'}
 ${action('proposals','Make a neighbourhood proposal')}${action('pool','Try pooling resources')}${action('basket','Check your basket')}`)
}
function gap(){
 show('Fig. 03  /  A shared order',orderPlate,extra?'$50 of $50 · The order qualifies for delivery.':'$43 of $50 · Still $7 short.',
 `<div class="eyebrow"><span class="lc">billy</span> → <span class="lc">parley</span> · Example</div><h1>Two shops. One owner.</h1>
 <p><b>${proposed[2]?'Coffee order · ':''}${cases[issue].name}</b> · ${cases[issue].request}</p>
 <p>Switching from Shop A to Shop D still pays the same owner. Another supplier will deliver to one address for orders of $50 or more.</p>
 <div class="sum"><b id="total">${totalText()}</b>
 <button id="extra" class="under" aria-pressed="${extra}">${extra?'Remove the fourth order':'Add a neighbour’s $7 order'}</button></div>
 <h2>What gets in your way?</h2><p>Choose one to try on parley’s Wealth Wheel.</p>
 <div class="rows">${barriers.map(([i,q,s])=>extra&&i===0?`<a class="row" href="#wheel-1"><span class="grow"><b>We reached $50</b><span class="sub">Next: who pays first, and how does everyone check the bill?</span></span>→</a>`:`<a class="row" href="#wheel-${i}"><span class="grow"><b>${q}</b><span class="sub">${s}</span></span>→</a>`).join('')}</div>
 <a href="#wheel-0">I could help from home →</a>`)
}
const firstOpen=(from=0)=>{const n=cases.length;for(let k=0;k<n;k++){const j=(from+k)%n;if(!answers[j])return j}return -1}
const totalText=()=>extra?'$50 together. Who can take the delivery?':'Three households have $43. They need $7 more.'
function orderPlate(){
 const shop=(x,name,c)=>slab(x,204,120,75,67,c)+wall(x,204,loop(4,i=>rect(6+i*28,-39,22,39,i===2?ink:paper))+loop(8,i=>rect(i*15,-62,15,19,i%2?paper:c)))+textAt(x+97,286,name,word(23))
 let x=60
 return sheet(510,rect(216,24,188,49,paper)+textAt(310,57,'One owner',word(23))+path([[153,115],[153,92],[467,92],[467,115]],ink,2)+line([310,73],[310,92],ink,2)+
 shop(56,'Shop A',palette[0])+shop(370,'Shop D',palette[3])+line([60,314],[560,314],ink,1)+
 textAt(60,354,'Another supplier',word(20),'start')+textAt(560,354,'$50 minimum',word(18),'end')+
 [14,17,12,7].map((n,i)=>{
 const left=x;x+=10*n
 const missing=i===3&&!extra
 return rect(left,378,n*10,65,missing?paper:palette[i])+textAt(left+n*5,418,missing?'?':'$'+n,word(24))+textAt(left+n*5,472,missing?'Short':'Home '+(i+1),word(16))
 }).join(''))
}

const level=()=>Math.floor(ratings[sector]/20)
const angle=()=>['low','low','mid','high','high'][level()]
const tier=()=>{const t=({low:0,mid:1,high:2})[angle()];return sector===0&&extra&&t===0?1:t}
const stage=()=>['low','mid','high'][tier()]
const act=()=>links[sector].acts[tier()]
const key=()=>sector*3+tier()
const moneyNote=()=>sector!==0||!extra&&angle()!=='low'?'':extra?' The group reached $50. The open question now is who pays first and who collects.':' Right now the group has $43 and needs $7 more. One more $7 order would cover it.'
const context=()=>`<div class="eyebrow">Practice · <span class="lc">parley</span> · ${proposed[2]?'Coffee order':'Shared grocery order'}</div>`
function wheelRows(){
 const s=links[sector],[book,page,title]=WHEEL_BOOKS[sector],month=REAL.month.c
 const row=(n,kind,label,target,at)=>`<${target.startsWith('#')?'a href="'+target+'"':'button data-read="'+esc(target)+'"'+(at===undefined?'':' data-page="'+at+'"')} class="row">
 <span class="num">${n}</span><span class="grow"><small>${kind}</small><b>${label}</b></span><span aria-hidden="true">↗</span></${target.startsWith('#')?'a':'button'}>`
 return row('01','Neighbourhood proposal',act().proposal,'#plan-'+sector)+row('02','Research Library · '+book,title,'lib:'+book,page)+row('03','In practice',s.place,s.field)+row('04','This month’s boycott',month?esc(month.company_name):'See who and why','#campaign')
}
function wheelPage(){
 const s=links[sector]
 PW.stop=PW.shown=1
 wheelPlacesLoad()
 if(!account.signedIn()||MYW.state!=='found'||MYW.who!==account.id())mywLoad();else mywReasons()
 if(REAL.month.state==='idle')realMonth()
 show('02   /   parley',wheel(),'',
 `${pwHeading()}${pwStops(1)}
 <section class="pw-detail" id="pw-detail" aria-label="Stop ${pwAt(1)+1} of ${PW_NAMES.length}">
 <p class="pw-where">Real places · practice grades</p><h2 id="pw-title" tabindex="-1">${forms[sector][1]}</h2>
 <div class="line"><select id="sector" aria-label="Choose a slice">${forms.map(([name],i)=>`<option value="${i}" ${i===sector?'selected':''}>${num(i+1)} · ${name}</option>`).join('')}</select></div>
 <div id="wmoney">${moneyWheel()}</div>
 <div id="wstory">${WHEEL_STORY[sector]?.()||''}</div>
 <div id="wplaces">${wheelPlaces()}</div>
 <div id="wbridge">${wheelBridge()}</div>
 <p class="pw-where wprac">Practice wheel · made-up grades</p>
 <div class="line"><b>${forms[sector][0]}</b><output for="range" id="rating"></output></div>
 <div class="slider"><button data-step="-1" aria-label="Less">−</button><input type="range" min="0" max="99" id="range" aria-label="${forms[sector][0]} available in this example" aria-describedby="signal"><button data-step="1" aria-label="More">+</button></div>
 <div class="rows" id="wrows">${wheelRows()}</div>
 <p class="wtag">Practice · a made-up ${proposed[2]?'coffee order':'grocery order'}</p>
 <p id="signal" aria-live="polite"></p>${proposed[2]?action('coffee','Your coffee order','secondary'):''}
 <div id="wreal">${wheelReal()}</div>
 <details class="wapp" open><summary>How it works in the app</summary>${pwStop(1).replace(' id="pw-title" tabindex="-1"','')}</details>
 </section>${pwPager(1)}`,'wheel')
 pwShowStop()
 updateWheel(false)
}
function updateWheel(repaint=true){
 const label=words[level()]
 if(repaint)$('drawing').innerHTML=wheel()
 $('range').value=ratings[sector]
 $('range').setAttribute('aria-valuetext',label)
 $('rating').textContent=label
 $('signal').textContent=links[sector].title+' '+links[sector][stage()]+moneyNote()
 if($('wrows'))$('wrows').innerHTML=wheelRows()
 $('hint').textContent='A longer slice means more of it. Drag one, or press and hold the middle to join the Union.'
}
function plan(){
 const s=links[sector]
 show('Fig. 05  /  '+forms[sector][0],wheel(),'Choose another slice to explore a different need.',
 `${context()}<h1>${act().proposal}</h1>
 <p>${s[stage()]}${moneyNote()}</p>
 <h2>One way to help · ${act().role.toLowerCase()}</h2><p>${act().task}</p>
 <p><b>Still needed</b> · ${act().need}.</p>
 <div class="controls"><button class="choice" id="support"></button><button class="choice" id="help"></button></div>
 <p id="offer" role="status"></p>
 <small>Practice only. No one receives your offer.</small>
 <div class="tags">${read(s.book,act().ask)}${read(s.field,s.place)}</div>
 <button id="takePlan" class="next">Take this idea to the hall →</button>${action('wheel-'+sector,'Back to the Wealth Wheel','secondary')}
 <a href="#case-${issue}">Back to the request for ${cases[issue].name}</a>`,'wheel')
 offers()
}
function offers(){
 const k=key()
 $('support').textContent=support[k]?'Withdraw support':'Support this idea'
 $('help').textContent=helpers[k]?'Take back my offer':'Offer to help'
 $('help').setAttribute('aria-pressed',!!helpers[k])
 $('support').setAttribute('aria-pressed',!!support[k])
 $('offer').textContent=(support[k]?'You back this proposal. ':'')+(helpers[k]?'You offered to help. Your task is to '+act().task.toLowerCase():'You can help without placing an order.')
}
const TABS=['city','billy','parley','guide','updates']
let trail=[]
const screenOf=hash=>hash.split('-')[0].replace(/^wheel$/,'parley')
function backTo(prev){
 const here=trail.findIndex(h=>screenOf(h)===screenOf(screen)),before=trail.slice(0,here<0?trail.length:here)
 return (screen!=='campaign'&&before.find(h=>screenOf(h)===screenOf(prev)))||before.at(-1)||prev
}
function stepOn(){
 if(screen==='signin'||screen==='review')return
 const hash=location.hash.slice(1)||'city',at=trail.findIndex(h=>screenOf(h)===screenOf(screen))
 trail=TABS.includes(screen)?[hash]:[...trail.slice(0,at<0?trail.length:at),hash]
 try{sessionStorage.setItem(STORE+'-trail',JSON.stringify(trail))}catch{}
}
function render(focus=true,from=null){
 if(location.hash==='#parley-1'||location.hash==='#parley'&&PW.stop===1)history.replaceState(history.state,'','#wheel-'+sector)
 let [mode,n]=location.hash.slice(1).split('-')
 if(mode==='live'){history.replaceState(null,'','#union');mode='union'}
 let i=Number(n)
 if(!Number.isInteger(i)||!links[i])i=0
 if(mode==='controls')return
 if(mode!=='signin'&&mode!=='review')pending=null
 if(['case','gap'].includes(mode))issue=cases[i]?i:0
 if(mode==='coffee'){proposed[2]=true;issue=1}
 const local=mode==='wheel'||mode==='plan'||mode==='neighbourhood'
 if(local)sector=i
 if(photoURL){URL.revokeObjectURL(photoURL);photoURL=""}
 const routes={
  union:['Ballot','city',livePage],
  practice:['Practice ballot','union',union],
  case:['Practice case','practice',ballot],
  talk:['Compare views','case-'+issue,()=>talk(cases[i]?i:0)],
  compare:['Group answers','practice',compare],
  gap:['Other options','case-'+issue,gap],
  wheel:['parley','city',wheelPage],
  plan:['Proposal','wheel-'+sector,plan],
  signin:['Sign in','practice',signinPage],
  pledge:['Pledge','practice',pledgePage],
  review:['Review','pledge',reviewPage],
  mine:['My pledge','practice',minePage],
  call:['Who to call','practice',callPage],
  billy:['billy','union',billyPage],
  neighbourhood:['The neighbourhood','billy',neighbourhoodPage],
  account:['Your billy account','union',accountPage],...extraRoutes(i)
 }
 if(mode==='site'||mode==='place'){
  screen=mode
  roomWindow.open(screen==='place',i%7,from)
  if(!account.signedIn())$('acct').textContent='Sign in'
  stepOn()
  return
 }
 roomWindow.dispose()
 screen=Object.hasOwn(routes,mode)?mode:'city'
 if(screen==='review'&&!draft.noamount&&!draftTotal()){history.replaceState(null,'','#pledge');screen='pledge'}
 const [label,parent,paint]=routes[screen]
 const prev=parent&&backTo(parent)
 $('crumb').innerHTML=lcNames(esc(label))
 $('back').hidden=!prev
 $('back').textContent='← '+({case:'Practice case',union:'Ballot',practice:'Practice ballot',gap:'Shared order',wheel:'Wheel',pledge:'Pledge',billy:'billy'}[prev.split('-')[0]]||'Back')
 $('back').onclick=()=>go(prev)
 $('home').removeAttribute('aria-current')
 $('parley').removeAttribute('aria-current')
 $('billy').removeAttribute('aria-current')
 $(local?'parley':screen==='billy'?'billy':'home').setAttribute('aria-current','page')
 $('footwheel').href='#wheel-'+sector
 panel.dataset.page=screen==='wheel'?'parley':screen
 panel.classList.toggle('onwheel',screen==='wheel')
 document.title=label+' · Parallel Systems'
 paint()
 decorate()
 topWheel()
 stepOn()
 $('acct').textContent=account.signedIn()?'Your billy account':realDoor()?'Sign in':signedIn?'Practice: sign out':'Practice sign-in'
 persist()
 const pressed=after&&panel.querySelector(after)
 after=null
 if(pressed){pressed.focus({preventScroll:true});pressed.scrollIntoView({block:'center'})}
 else if(focus){
  panel.focus({preventScroll:true})
  if(screen==='twenty'&&document.activeElement!==panel){const h=panel.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}
  const top=matchMedia('(max-width:760px)').matches
  if(top&&screen==='plan')panel.scrollIntoView()
  else if(top)window.scrollTo(0,0)
  else window.scrollTo(0,0)
 }
}
function chooseSlice(i){
 if(i===sector&&screen==='wheel')return
 history.replaceState(null,'','#wheel-'+i)
 render(false)
}
let drag
art.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 const g=e.target.closest('[data-sector],[data-form]')
 if(!g)return
 const i=Number(g.dataset.sector??g.dataset.form)
 const matrix=art.querySelector('svg').getScreenCTM().inverse()
 chooseSlice(i)
 if(g.dataset.sector===undefined)return
 art.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,matrix,x:e.clientX,y:e.clientY}
}
art.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||screen!=='wheel')return
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(drag.matrix)
 ratings[sector]=Math.round(clamp((Math.hypot(p.x-310,p.y-255)-68)/124.74)*99)
 updateWheel()
}
art.onlostpointercapture=()=>{drag=null;persist()}
art.onclick=e=>{
 const g=e.target.closest('[data-route],[data-i],[data-go],[data-floor]')
 if(!g){if(screen==='site'||screen==='place')go(screen==='site'?'city':'parley');return}
 const d=g.dataset
 if(d.route)go(d.route)
 else if(d.floor!==undefined)towerPick(Number(d.floor))
 else if(d.i!==undefined)go('guide'+d.i)
 else if(d.go?.startsWith('chain')){lookup='';go('lookup')}
 else if(d.go?.startsWith('case'))go('case-'+d.go.slice(-1))
}
panel.onchange=e=>{
 if(e.target.id==='sector'){
  chooseSlice(Number(e.target.value))
  $('sector').focus({preventScroll:true})
 }
}
panel.oninput=e=>{
 if(e.target.id==='manual'){
  const v=e.target.value
  draft.manual=v;draft.noamount=false;if(v.trim())draft.items=[]
  panel.querySelectorAll('[data-item]').forEach(r=>{r.setAttribute('aria-pressed','false');r.lastElementChild.textContent='+'})
  $('ptotal').textContent=amountLine();$('toReview').disabled=!draftTotal()
  persist()
 }
 if(e.target.id==='range'){ratings[sector]=Number(e.target.value);updateWheel();persist()}
}
const PRACTICE_SCREENS=['practice','case','talk','compare','gap','plan','signin','pledge','review','mine','call','proposals','updates','basket','coffee','neighbourhood']
const realDoor=()=>!PRACTICE_SCREENS.includes(screen)
function highlight(e,active){
 const row=e.target.closest('[data-case]')
 if(row)art.querySelector('[data-go="case'+row.dataset.case+'"]')?.classList.toggle('linked',active)
}
panel.onmouseover=panel.onfocusin=e=>highlight(e,true)
panel.onmouseout=panel.onfocusout=e=>highlight(e,false)
document.addEventListener('click',e=>{
 if(e.target.closest('[data-cancel]')){draftFromPledge();persist();return}
 const look=e.target.closest('[data-look]')
 if(look)lookup=look.dataset.look
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.read)openLibrary(d.read,Number(d.page)||0)
 if(d.item!==undefined){
  const i=Number(d.item);draft.manual='';draft.noamount=false
  draft.items=draft.items.includes(i)?draft.items.filter(x=>x!==i):[...draft.items,i]
  pledgePage();$('panel').querySelector('[data-item="'+i+'"]').focus({preventScroll:true})
 }
 if(d.noamount){draft.noamount=true;draft.manual='';go('review')}
 if(d.switch){const [i,j]=d.switch.split('-').map(Number);if(switched[i]===j)delete switched[i];else switched[i]=j;billyPage();$('panel').querySelector('[data-switch="'+d.switch+'"]').focus({preventScroll:true});$('spoken').textContent=switched[i]===j?'Switch recorded in the practice counter.':'Switch undone.'}
 if(d.propose){proposed[d.propose]=!proposed[d.propose];neighbourhoodPage();$('panel').querySelector('[data-propose="'+d.propose+'"]').focus({preventScroll:true})}
 if(d.step2){steps[d.step2]=!steps[d.step2];neighbourhoodPage();$('panel').querySelector('[data-step2="'+d.step2+'"]').focus({preventScroll:true})}
 if(d.vote!==undefined){
  const n=Number(d.vote)
  if(!signedIn){pending={vote:n,back:location.hash.slice(1)||'practice'};go('signin');return}
  vote=vote===n?-1:n
  $('spoken').textContent=vote===-1?'Vote withdrawn.':'You voted for '+cases[vote].name
  issue=n;after='[data-vote="'+n+'"]'
  go('practice')
 }
 if(d.answer){
  const i=Number(location.hash.split('-')[1])||0
  answers[i]=d.answer
  {const nx=firstOpen(i+1);go(nx<0?'compare':'talk-'+nx)}
 }
 if(d.step){
  ratings[sector]=Math.max(0,Math.min(99,ratings[sector]+Number(d.step)*20))
  updateWheel()
 }
 if(b.id==='demo'){
  signedIn=true
  const p=pending;pending=null
  if(p?.vote!==undefined){vote=p.vote;issue=vote;$('spoken').textContent='Signed in with a demo account. You voted for '+cases[vote].name+'.';after='[data-vote="'+vote+'"]';go(p.back)}
  else if(p?.join){go('review')}
  else go(p?.back==='signin'?'mine':p?.back||'mine')
 }
 if(b.id==='needSignin'){pending={join:true,back:'review'};go('signin')}
 if(b.id==='needSignin2'){pending={back:'mine'};go('signin')}
 if(b.id==='toReview'){draft.noamount=false;go('review')}
 if(b.id==='confirm'){
  if(!draft.noamount&&!draftTotal())go('pledge')
  else{pledge={amount:draft.noamount?null:draftTotal(),items:draft.items.slice(),manual:draft.manual};$('spoken').textContent='Pledge confirmed.';go('mine')}
 }
 if(b.id==='leave'){pledge=null;draft={items:[],manual:''};$('spoken').textContent='You left the boycott.';minePage();panel.focus({preventScroll:true})}
 if(b.id==='acct'&&screen==='account'&&!account.signedIn())panel.querySelector('input')?.focus()
 else if(b.id==='acct'&&(account.signedIn()||realDoor())){go('account')}
 else if(b.id==='signout'||b.id==='acct'&&signedIn){
  if(!confirm('Sign out and clear your practice vote, pledge, proposals and followed pages in this tab?'))return
  clearAll()
  $('spoken').textContent='Signed out. Your choices in this demo are cleared.';go('practice');render(false)
 }else if(b.id==='acct'){pending={back:location.hash.slice(1)||'city'};go('signin')}
 if(b.id==='extra'){
  extra=!extra
  gap()
  $('extra').focus({preventScroll:true})
  $('spoken').textContent=totalText()
 }
 if(b.id==='help'||b.id==='support'){
  const list=b.id==='help'?helpers:support
  list[key()]=!list[key()]
  offers()
 }
 persist()
})
const NEW_LIBRARY='research-library/'
function libraryAddress(ref,page){
 const still=motion?'':'?still'
 if(ref.startsWith('lib:'))return NEW_LIBRARY+'index.html'+still+'#book='+encodeURIComponent(ref.slice(4))+'&page='+(page||0)
 if(ref.startsWith('pr:'))return 'principles/index.html'+still+'#book='+encodeURIComponent(ref.slice(3))
 if(/^(all-)?principles/.test(ref))return NEW_LIBRARY+'index.html'+still+'#all'
 return 'library/index.html?'+(motion?'':'still&')+'page='+page+'#'+(ref==='all'?'all':'group-'+ref.replace('-','-book-'))
}
let libDepth=0,libOpener=null,libReturn=null,libTimer=0
const libNow={title:'',page:0}
let libWhere=''
function openLibrary(ref,page=0){
 const frame=document.createElement('iframe')
 frame.title='Research Library'
 $('bookFollow').hidden=true
 $('readWheel').href='#wheel-0';$('readWheel').textContent='Wealth Wheel'
 $('bookSaved').replaceChildren()
 libNow.title='';libNow.page=0
 $('nav').classList.remove('open')
 $('menu').setAttribute('aria-expanded','false')
 libWhere=''
 frame.src=libraryAddress(ref,page)
 $('bookSpace').replaceChildren(frame)
 if(!$('reader').open)libOpener=location.hash.slice(1)||'city'
 $('reader').showModal()
 libDepth=0
 if(!history.state?.library)history.pushState({library:true},'')
}
function shutLibrary(){if($('reader').open)$('reader').close();$('bookSpace').replaceChildren();libDepth=0}
function leaveLibrary(target){
 libReturn=target
 clearTimeout(libTimer)
 if(history.state?.library){
  history.go(-(libDepth+1))
  libTimer=setTimeout(finishLeaving,450)
 }else finishLeaving()
}
function finishLeaving(){
 clearTimeout(libTimer)
 const target=libReturn
 libReturn=null
 shutLibrary()
 if(target==null)return
 if(target===libOpener){
  if(location.hash.slice(1)!==target||history.state?.library){history.replaceState(null,'','#'+target);render(false)}
  else if(screen!==target.split('-')[0])render(false)
 }else go(target)
}
const closeLibrary=()=>leaveLibrary(libOpener??'city')
addEventListener('popstate',()=>{
 if(history.state?.library)return
 if(libReturn!=null)finishLeaving()
 else shutLibrary()
})
document.querySelector('.skip').onclick=e=>{e.preventDefault();panel.focus()}
$('closeRead').onclick=closeLibrary
$('readHome').onclick=e=>{e.preventDefault();leaveLibrary('city')}
$('bookSaved').onclick=e=>{if(e.target.closest('a')){e.preventDefault();leaveLibrary('updates')}}
$('reader').addEventListener('cancel',e=>{e.preventDefault();closeLibrary()})
addEventListener('message',e=>{
 if(e.source!==$('bookSpace').querySelector('iframe')?.contentWindow)return
 if(e.data==='close-library')closeLibrary()
 if(e.data?.lib==='where')libWhere=String(e.data.where)
 if(e.data?.lib==='depth')libDepth=Number(e.data.depth)||0
 const b=$('bookFollow')
 if(e.data?.lib==='title'){
  const here=libWhere||($('bookSpace').firstChild.src.includes('/'+NEW_LIBRARY)?'books':'')
  const inNew=here==='books',inPr=here==='principles'
  const m=String(e.data.ref).match(/^#group-(\d+)-book-(\d+)$/)
  b.hidden=!m||!e.data.label
  if(b.hidden)return
  b.dataset.follow=inPr?'book:pr:'+e.data.label:inNew?'book:lib:'+e.data.label:'book:'+m[1]+'-'+m[2]
  b.dataset.label=String(e.data.label)
  const on=notebook.following.some(x=>x.route===b.dataset.follow)
  b.textContent=on?'Unfollow book':'Follow book'
  b.setAttribute('aria-pressed',on)
 }
 if(e.data?.lib==='page'){
  libNow.title=String(e.data.title||'');libNow.page=Number(e.data.page)||0
  wheelInLibrary()
  const kept=notebook.following.find(x=>x.route==='book:lib:'+libNow.title)
  if(kept&&kept.page!==libNow.page){kept.page=libNow.page;persist()}
 }
})
$('reset').onclick=()=>{$('restart').returnValue='';$('restart').showModal()}
$('restart').onclose=()=>{
 if($('restart').returnValue!=='reset')return
 clearAll()
 trail=[]
 try{sessionStorage.removeItem(STORE);sessionStorage.removeItem(STORE+'-trail')}catch{}
 history.replaceState(null,'','#city')
 render()
}
let motion
function setMotion(value){
 motion=value&&!reduced.matches
 document.documentElement.toggleAttribute('data-anim',motion)
 $('motion').textContent=motion?'Motion on':'Motion off'
 $('motion').setAttribute('aria-pressed',motion)
 $('motion').disabled=reduced.matches
}
$('motion').onclick=()=>setMotion(!motion)
reduced.onchange=()=>setMotion(!reduced.matches)
setMotion(!reduced.matches)
history.scrollRestoration='manual'
setupField()
try{const t=JSON.parse(sessionStorage.getItem(STORE+'-trail'));if(Array.isArray(t)&&t.at(-1)===location.hash.slice(1))trail=t.map(String)}catch{}
window.onhashchange=e=>{
 const from=new URL(e.oldURL).hash.slice(1)
 render(true,from)
 const m=/^(site|place)-(\d)$/.exec(from)
 if(m&&screen===(m[1]==='place'?'parley':'city')){
  const key=panel.querySelector('[data-mark="'+m[2]+'"]')
  if(key){
   key.focus({preventScroll:true})
   if(screen==='parley')key.scrollIntoView({block:'nearest'})
  }
 }
}
render(false)

