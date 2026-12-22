const BT={id:'pepsico',tab:0,pick:-1,extra:{},table:false}
const BT_TABS=['Who owns it','What it owns','Brands','Public record','Where else to go']
const BT_COMPANIES=[['pepsico','PepsiCo'],['coca_cola','Coca-Cola'],['procter_gamble','P&G'],['unilever','Unilever'],['amazon','Amazon'],['loblaw','Loblaw'],['starbucks','Starbucks']]
const BT_KIND={lobbying:'Lobbying',politicalDonation:'Political money',laborRelations:'Work and workers',environmental:'Environment',regulatoryAction:'Regulators',legalProceeding:'Courts',philanthropy:'Giving',other:'Other'}
const btTitle=t=>String(t).replace(/(^|[\s-])(\p{L})/gu,(_,a,b)=>a+b.toUpperCase()).replace(/(^|\s)([^\saeiouy]{2,3})(?=\s|$)/giu,(_,a,b)=>a+b.toUpperCase())
const btShare=(p,basis)=>!(p>0)?'share not stated':basis==='equity_computed'?'about '+Number(p).toFixed(1)+'%':Number(p).toFixed(1)+'%'+(basis==='voting_power'?' of the vote':'')
const btKey=t=>String(t).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const btBrandOk=t=>!/-ko$|[*#]/i.test(t)&&btKey(t)
async function towerLoad(id){
 const x=BT.extra[id]={state:'loading'}
 try{
  const https='&source_url=like.'+encodeURIComponent('https://*')
  const kids=await liveTable('companies?select=id,name,source_url,as_of&review_status=eq.published&parent_id=eq.'+id+https+'&order=name&limit=100')
  if(!Array.isArray(kids))throw new Error('shape')
  const own=kids.filter(k=>realId(k.id)&&k.name),name=Object.fromEntries(own.map(k=>[k.id,String(k.name)]))
  const [b,a]=await Promise.all([
   liveTable('brand_mappings?select=brand_name,company_id,source_url,source_type,as_of,last_verified_at,licensed_from,licence_source_url,closed_year&review_status=eq.published'+https+'&or=(as_of.not.is.null,last_verified_at.not.is.null)&company_id=in.('+[id,...own.map(k=>k.id)].join(',')+')&limit=1000'),
   liveTable('public_actions?select=id,description,category,action_date,url,source&review_status=eq.published&url=like.'+encodeURIComponent('https://*')+'&company_id=eq.'+id+'&order=action_date.desc.nullslast&limit=300')
  ])
  if(!Array.isArray(b)||!Array.isArray(a))throw new Error('shape')
  const short=r=>btKey(r.brand_name).length<4?1:0
  const rank=r=>r.closed_year?3:({sec_filing:0,official_website:0,corporate_registry:1})[r.source_type]??2
  const seen=new Set(),brands=[],left=b.filter(r=>r.brand_name&&!btBrandOk(r.brand_name)).length
  const ids=[...new Set(b.map(r=>r.licensed_from).filter(realId))]
  const from=ids.length?await liveTable('companies?select=id,name&review_status=eq.published&id=in.('+ids.join(',')+')').catch(()=>[]):[]
  const fromName=t=>(Array.isArray(from)?from:[]).find(r=>r.id===t)?.name||(realId(t)?'':t)||''
  for(const r of b.filter(r=>r.brand_name&&btBrandOk(r.brand_name)).sort((p,q)=>rank(p)-rank(q)||short(p)-short(q)||p.brand_name.length-q.brand_name.length||p.brand_name.localeCompare(q.brand_name))){
   const k=btKey(r.brand_name)
   if(seen.has(k))continue
   seen.add(k);brands.push({name:btTitle(r.brand_name),by:name[r.company_id]||'',notes:[r.licence_source_url?`Made under licence${fromName(r.licensed_from)?' from '+fromName(r.licensed_from):''}.`:'',r.closed_year?`Stores closed in ${r.closed_year}.`:''].filter(Boolean).join(' '),url:r.source_url,when:r.as_of||r.last_verified_at})
  }
  const count={},acts=a.filter(r=>r.description&&!/^SEC 8-K material event filing|^The latest [\d,]+ SEC filings/.test(r.description))
  Object.assign(x,{state:'found',kids:own,brands,left,all:acts.length,acts:acts.map(r=>[(count[r.category]=(count[r.category]||0)+1)<=2?0:1,r]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])})
 }catch{x.state='failed'}
 towerRefresh(id)
}
const towerId=()=>screen==='billy'?BT.id:BT.rec
function towerRefresh(id){if(['billy','brand','owner'].includes(screen)&&towerId()===id&&$('tower'))towerPaint()}
function towerLists(id,ballot){
 const rec=REAL.rec[id]||{},x=BT.extra[id]||{},chain=rec.chain||[],top=chain.at(-1)
 const src=(u,w)=>`<span class="sub">${realSrc(u,w)}</span>`
 const asRow=h=>({name:String(h.resolved_name),n:h.percentage>0?Number(h.percentage):0,value:h.percentage>0?btShare(h.percentage,h.percentage_basis).replace('about ','~').replace(' of the vote',''):'',
  html:`<b>${esc(h.resolved_name)}</b> <strong>${btShare(h.percentage,h.percentage_basis)}</strong><span class="sub">${esc(h.resolved_title||'')} ${realSrc(h.source_url,h.as_of)}</span>`})
 const above=(rec.holders||[]).map(asRow),own=(rec.own||[]).map(asRow),holders=above.length?above:own,of=above.length?top:chain[0]
 const also=above.length&&own.length?`<h3>Who holds shares in ${esc(chain[0].name)}</h3><ul>${own.map(r=>`<li class=""><div>${r.html}</div></li>`).join('')}</ul>`:''
 const up=chain.slice(0,-1).map((c,i)=>`<li><b>${esc(c.name)}</b> is owned by <button class="under" data-company="${esc(chain[i+1].id)}">${esc(chain[i+1].name)}</button> ${src(c.source_url,c.as_of)}</li>`).join('')
 const kinds=a=>[a.is_cooperative?'co-op':'',a.is_local?'local':'',a.is_independent?'independent':''].filter(Boolean).join(' · ')
 const wait=x.state==='failed'?`<p role="status">billy’s records could not load just now.</p>${realRetry('towerRetry')}`:x.state==='found'?'':'<p role="status">Reading the records…</p>'
 return [
  {count:holders.length,rows:holders.length||chain.length<2?holders:[...chain].reverse().map(c=>({name:String(c.name),html:`<b>${esc(c.name)}</b>${src(c.source_url,c.as_of)}`})),lead:`${top?`<ol class="plain">${up}<li><b>${esc(top.name)}</b> is the top company billy has on record ${src(top.source_url,top.as_of)}</li></ol>`:''}${also}${above.length?'':`<p>No ownership record of holders for ${esc(top?.name)}${realEnd(top?.name)}</p>`}${holders.length?`<h3>Who holds shares in ${esc(of.name)}</h3>`:''}`,
   note:holders.length?'These are the holders billy has checked. They may not be all of them.':''},
  {rows:(x.kids||[]).map(k=>({name:String(k.name),html:`<button class="under" data-company="${esc(k.id)}">${esc(k.name)}</button>${src(k.source_url,k.as_of)}`})),lead:wait||(x.kids.length?'':'<p>No companies under it on billy’s record.</p>')},
  {rows:(x.brands||[]).map(b=>({name:b.name,html:`<b>${esc(b.name)}</b>${b.by?` <span class="sub">through ${esc(b.by)}</span>`:''}${b.notes?` <span class="sub">${esc(b.notes)}</span>`:''}${src(b.url,b.when)}`})),lead:wait||(x.brands.length?'':'<p>No brand record yet.</p>'),note:x.left?`${x.left} list ${x.left===1?'code is':'codes are'} left out of the names.`:''},
  {rows:(x.acts||[]).map(a=>({name:BT_KIND[a.category]||'Other',value:String(a.action_date||'').slice(0,4),html:`<b>${BT_KIND[a.category]||'Other'}</b> <span class="sub">${esc(realDay(a.action_date))}</span><span>${esc(a.description)}</span><a href="${esc(liveSafe(a.url))}" target="_blank" rel="noopener noreferrer">${esc(a.source||'source')} ↗</a>`})),
   count:x.all,lead:wait||(x.acts.length?`<p class="sub">The newest two of each kind first, then the rest: ${x.all} listed. Routine SEC filing notices are left out.</p>`:'<p>Nothing on public record in billy under this name yet.</p>'+(chain[1]?`<p><button class="under" data-company="${esc(chain[1].id)}">See ${esc(chain[1].name)}, which owns it →</button></p>`:''))},
  {rows:ballot?[]:(rec.alts||[]).map(a=>({name:String(a.name),html:`<b>${esc(a.name)}</b> <span class="sub">${esc([kinds(a),a.region].filter(Boolean).join(' · '))}</span>${a.description?`<span class="sub">${esc(a.description)}</span>`:''}${src(a.source_url,a.last_verified_at)}`})),
   lead:ballot?'<p>Where else to go is listed under it on <a href="#union">the ballot</a>.</p>':(rec.alts||[]).length?'':'<p>No checked alternative on record yet.</p>'}
 ]
}
const BT_FLOORS=6
function towerArt(list,pick){
 const rows=list.rows.slice(0,BT_FLOORS)
 if(!rows.length)return buildingDetail(0)
 const shares=rows.every(r=>r.n>0),n=r=>shares?r.n:1
 const poses=layout({kind:0,total:rows.reduce((t,r)=>t+n(r),0),rows:rows.map((r,i)=>({n:n(r),color:i%7}))})
 const step=Math.min(99,372/Math.max(1,rows.length-1)),first=270-step*(rows.length-1)/2
 return `<g transform="translate(48 50) scale(.9)">`+poses.reverse().map(q=>{
  const s={...q,x:250,w:236,d:236,pitch:.245,y:262},i=s.idx,r=rows[i],ty=first+i*step
  const f=camera(s),[ex,ey]=f(118,0,118),short=r.name.length>25?r.name.slice(0,24)+'…':r.name,size=Math.min(17,390/short.length)
  const words=s.h>=19||pick===i?printOn(f(-118,-s.h/2,-118),f(-118,-s.h/2,-117),f(-118,1-s.h/2,-118),textAt(118,s.h/2+size*.36,esc(short),size,'middle',ink,'Archivo')):''
  return `<g style="--gather:${(poses.length-1-2*i)*12*Math.cos(s.pitch)}px" class="floor pick ${pick===i?'lit':''}" data-floor="${i}">${box(s,pick===i,true).replace(/ ?data-i="\d+"/,'').replace(/<\/g>$/,words+'</g>')}`+
   `${line([ex,ey],[482,ty],ink,1.4)}${tag(504,ty,i+1,paper)}${r.value?textAt(534,ty+6,esc(r.value),17,'start'):''}</g>`
 }).join('')+'</g>'
}
function towerHtml(id,ballot){
 const rec=REAL.rec[id]
 if(!rec||rec.state==='idle')realRecord(id)
 if(!BT.extra[id])towerLoad(id)
 const st=REAL.rec[id].state
 if(st!=='found')return st==='loading'?'<p role="status">Reading the record…</p>':st==='failed'?`<p role="status">billy’s records could not load just now.</p>${realRetry('recRetry')}`:'<p role="status"><b>No ownership record</b> for this name.</p>'
 const lists=towerLists(id,ballot),row=(r,i)=>`<li class="${BT.pick===i?'on':''}">${i<BT_FLOORS?`<button class="bt-num" data-tfloor="${i}" aria-pressed="${BT.pick===i}" aria-label="Floor ${i+1}: ${esc(r.name)}" style="background:${palette[i%7]}">${num(i+1)}</button>`:'<span class="bt-num"></span>'}<div>${r.html}</div></li>`
 return `<div class="bt-tabs" role="group" aria-label="What billy has on this company">${BT_TABS.map((t,i)=>{const c=lists[i].count??lists[i].rows.length;return `<button id="bt-tab-${i}" data-ttab="${i}" aria-pressed="${BT.tab===i}">${t}${c?` <span>${c}</span>`:''}</button>`}).join('')}</div>
 ${lists.map((l,i)=>`<section class="bt-list" ${BT.tab===i?'':'hidden'} aria-label="${BT_TABS[i]}">${l.lead}${l.note?`<p class="sub">${l.note}</p>`:''}${l.rows.length?`<ul>${l.rows.slice(0,BT_FLOORS).map(row).join('')}</ul>`:''}${l.rows.length>BT_FLOORS?`<details><summary>${l.rows.length-BT_FLOORS} more</summary><ul>${l.rows.slice(BT_FLOORS).map((r,k)=>row(r,k+BT_FLOORS)).join('')}</ul></details>`:''}</section>`).join('')}
 <div id="bt-wheel">${moneyTower()}${towerWheel()}</div>`
}
function towerDraw(){
 if(screen==='billy'&&BT.table){
  if(art.querySelector('.table.busy'))return  // a read that lands while a thing is opening must not snap it shut
  draw(tableArt(),'kitchen');$('hint').textContent='Choose something on the table to open it.';return}
 const id=towerId(),found=REAL.rec[id]?.state==='found',slice=TABLE_SLICE[BT.tab]
 draw((found?towerArt(towerLists(id,BT.ballot)[BT.tab],BT.pick):buildingDetail(0))+`<g class="pick" data-window="${slice}">${groupAt(20,14,1,tableWindow(104,80,slice))}${textAt(72,122,forms[slice][0],14)}</g>`,BT.pick>=0?'pulled':'stack')
 const rows=found?towerLists(id,BT.ballot)[BT.tab].rows.slice(0,BT_FLOORS):[]
 $('hint').textContent=rows.length>1&&rows.every(r=>r.n>0)?'Choose a floor. Heights compare these holders with each other, not with the whole company.':rows.length?'Choose a floor to pull it out.':'Choose a company to see its record.'
}
function towerPaint(){
 const held=panel.contains(document.activeElement)?document.activeElement.id||(document.activeElement.dataset.tfloor?'[data-tfloor="'+document.activeElement.dataset.tfloor+'"]':''):''
 $('tower').innerHTML=towerHtml(towerId(),BT.ballot)
 if($('bt-name'))$('bt-name').textContent=towerName(BT.id)
 if($('bt-companies'))$('bt-companies').innerHTML=towerCompanies()
 if($('bt-top'))$('bt-top').innerHTML=billyTop()
 towerDraw()
 if(held)(held[0]==='['?panel.querySelector('.bt-list:not([hidden]) '+held):$(held))?.focus({preventScroll:true})
}
const towerName=id=>REAL.rec[id]?.chain?.[0]?.name||BT_COMPANIES.find(c=>c[0]===id)?.[1]||'Company record'
function towerCompanies(){
 const m=REAL.month.state==='found'?REAL.month.c:null
 return BT_COMPANIES.map(([id,name])=>`<button class="choice" id="bt-co-${id}" data-company="${id}" aria-pressed="${BT.id===id}">${esc(name)}</button>`).join('')+
  (m?`<a href="#campaign">This month’s boycott: ${esc(m.company_name)} →</a>`:'')
}
const billyTop=()=>BT.table?tableKey():'<a class="under" href="#billy">← Back to the table</a>'
const towerWheel=()=>{const i=TABLE_SLICE[BT.tab];return `<a class="next secondary" href="#wheel-${i}">${i?'See who does this well: '+forms[i][0]:'See a city that kept more of its spending local'}<span aria-hidden="true">→</span></a>`}
function towerFromTable(){if(screen==='billy'&&BT.table){BT.table=false;history.pushState(null,'','#billy-'+BT.id)}}
function billyHome(){
 if(REAL.month.state==='idle')realMonth()
 BT.ballot=false
 const at=location.hash.slice(7),id=realId(at)?at:BT.id
 BT.table=!realId(at)
 if(id!==BT.id)Object.assign(BT,{id,tab:0,pick:-1})
 show('03   /   billy','','',
 `<div class="eyebrow lc">billy</div><p class="sub tagline">Collective intelligence and collective action</p><h1>Where does your money go?</h1>
 ${searchForm()}
 <div id="bt-top">${billyTop()}</div>
 <div id="bt-companies" role="group" aria-label="Companies on record">${towerCompanies()}</div>
 <h2 id="bt-name" tabindex="-1">${esc(towerName(BT.id))}</h2><div id="tower">${towerHtml(BT.id,false)}</div>
 <h2>More to do here</h2>
 ${pills([['campaign','01   This month’s boycott'],['union','02   The real ballot'],['lookup','03   Search every record'],['receipt','04   Practice receipt (made-up shop)'],['basket','05   Practice basket (made-up shop)']])}
 ${action('basket',pledge?'See my pledge in billy':'Try the practice basket','secondary')}${action('gaps','What if I can’t find an alternative?')}`)
 towerDraw()
}
function towerOpen(id){
 if(!realId(id))return
 if(screen!=='billy'){go('billy-'+id);return}
 Object.assign(BT,{id,tab:0,pick:-1,table:false})
 if(location.hash!=='#billy-'+id)history.pushState(null,'','#billy-'+id)
 towerPaint()
 $('spoken').textContent=towerName(id)
 $('bt-name').focus({preventScroll:true})
 if($('bt-name').getBoundingClientRect().top<0)$('bt-name').scrollIntoView({block:'start'})
}
function towerPick(i){
 towerFromTable()
 BT.pick=BT.pick===i?-1:i
 towerPaint()
 if(BT.pick>=0)panel.querySelector('.bt-list:not([hidden]) li.on')?.scrollIntoView({block:'nearest'})
 const r=towerLists(towerId(),BT.ballot)[BT.tab].rows[i]
 $('spoken').textContent=BT.pick>=0&&r?`Floor ${i+1}: ${r.name} ${r.value||''}`:'Floor put back.'
}
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-company]'),t=e.target.closest('[data-ttab]'),f=e.target.closest('[data-tfloor]')
 if(c)towerOpen(c.dataset.company)
 else if(t){towerFromTable();BT.tab=Number(t.dataset.ttab);BT.pick=-1;towerPaint()}
 else if(f)towerPick(Number(f.dataset.tfloor))
 else if(e.target.closest('#towerRetry')){delete BT.extra[towerId()];towerPaint()}
})
