const REAL={q:null,state:'idle',rows:[],rec:{},month:{state:'idle'},seq:0}
const realClean=t=>String(t||'').replace(/[’‘`]/g,"'").replace(/[^\p{L}\p{N} .&'-]/gu,' ').replace(/\s+/g,' ').trim().slice(0,40)
const realId=t=>typeof t==='string'&&/^[a-z0-9_]{1,80}$/.test(t)
const realDay=d=>typeof d==='string'&&d?liveDate(d):''
const realSrc=(url,date)=>{
 const u=liveSafe(url),when=realDay(date)
 return `${when?'<span class="sub">as of '+esc(when)+'</span>':''}${u?` <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">source ↗</a>`:''}`
}
const realTodayLine=()=>`<p class="sub">Read from billy’s database on ${esc(liveDate(new Date().toLocaleDateString('en-CA')))}.</p>`
const realEnd=t=>/[.!?]$/.test(String(t??'').trim())?'':'.'
const realRetry=id=>`<div class="controls"><button class="choice" id="${id}">Try again</button></div>`

async function realSearch(q){
 const seq=++REAL.seq
 REAL.q=q;REAL.state='loading';REAL.rows=[]
 try{
  const like=encodeURIComponent('*'+q+'*')
  const [b,c]=await Promise.all([
   liveTable('brand_mappings?select=brand_name,company_id,source_url,as_of,last_verified_at&review_status=eq.published&source_url=like.'+encodeURIComponent('https://*')+'&or=(as_of.not.is.null,last_verified_at.not.is.null)&brand_name=ilike.'+like+'&limit=40'),
   liveTable('companies?select=id,name&review_status=eq.published&name=ilike.'+like+'&limit=40')
  ])
  if(!Array.isArray(b)||!Array.isArray(c))throw new Error('shape')
  const norm=t=>String(t).toLowerCase().replace(/[’']/g,'')
  const nq=norm(q),groups=new Map()
  for(const r of c)if(realId(r.id)&&r.name)groups.set(r.id,{label:String(r.name),name:String(r.name),company_id:r.id,brand:false})
  for(const r of b){
   if(!realId(r.company_id)||!r.brand_name)continue
   const label=String(r.brand_name),g=groups.get(r.company_id)
   if(!g){groups.set(r.company_id,{label,name:null,company_id:r.company_id,brand:true,src:r.source_url,when:r.as_of||r.last_verified_at});continue}
   const clean=t=>/^[\p{L}\p{N} .&'-]+$/u.test(t)?0:1
   if(g.brand&&(clean(label)-clean(g.label)||label.length-g.label.length)<0)Object.assign(g,{label,src:r.source_url,when:r.as_of||r.last_verified_at})
  }
  const need=[...groups.values()].filter(g=>!g.name).map(g=>g.company_id)
  if(need.length){
   const n=await liveTable('companies?select=id,name&review_status=eq.published&id=in.('+need.slice(0,40).join(',')+')').catch(()=>null)
   if(Array.isArray(n))for(const r of n)if(realId(r.id)&&r.name&&groups.has(r.id))groups.get(r.id).name=String(r.name)
  }
  const own=new Set([...groups.values()].filter(g=>!g.brand).map(g=>norm(g.name)))
  const rows=[...groups.values()].filter(g=>!g.brand||!own.has(norm(g.label)))
  const key=r=>r.name||r.label
  const rank=r=>norm(key(r)).startsWith(nq)?0:norm(r.label).startsWith(nq)?1:2
  rows.sort((x,y)=>rank(x)-rank(y)||key(x).length-key(y).length)
  if(seq!==REAL.seq)return
  REAL.more=Math.max(0,rows.length-7);REAL.capped=b.length>=40||c.length>=40
  REAL.rows=rows.slice(0,7)
  REAL.state=REAL.rows.length?'found':'none'
 }catch{if(seq!==REAL.seq)return;REAL.state='failed'}
 brandPaint()
}
let brandWait
function brandTyping(value){
 lookup=value.trim()
 clearTimeout(brandWait)
 brandWait=setTimeout(brandPaint,350)
}
function brandPaint(){if($('brandBody'))$('brandBody').innerHTML=lookup||screen==='lookup'?brandBody():''}
function brandBody(){
 const q=realClean(lookup)
 if(q&&REAL.q!==q)realSearch(q)
 let body
 if(!q)body='<p>Type a brand or a company. billy shows who owns it, with the source and date. Try Quaker or PepsiCo.</p>'
 else if(REAL.state==='loading')body='<p role="status">Looking in billy’s records…</p>'
 else if(REAL.state==='failed')body=`<p role="status">billy’s records could not load just now.</p>${realRetry('brandRetry')}`
 else if(REAL.state==='none')body=`<p role="status"><b>No ownership record</b> for “${esc(q)}”. billy shows only owners it has checked. Check the spelling, or try the company’s name.</p>`
 else body=`${realTodayLine()}${REAL.rows.map((r,k)=>`<a class="row" href="#brand-${k}"><span class="grow"><b>${esc(r.name||r.label)}</b>${r.brand?(r.name?'Brand: '+esc(r.label):'Brand'):'Company'}</span>↗</a>`).join('')}${REAL.more||REAL.capped?`<p class="sub" role="status">${REAL.capped?'billy may have more matches':REAL.more+' more '+(REAL.more===1?'company matches':'companies match')}. Type more of the name to narrow the list.</p>`:''}`
 return body
}
function lookupPage(){
 const body=brandBody()
 show('03   /   Brand search',buildingDetail(0),'Look up a name to see the company behind it.',
 `<div class="eyebrow lc">billy · Public records</div><h1>Who owns what?</h1>${searchForm(body)}
 <div class="tags"><button class="under" id="clearBrand">Clear search</button><a href="#receipt">Practice receipt</a><a href="#apps">Get billy</a></div>`)
}

const realOnce=l=>l.filter((x,i)=>x.resolved_name&&l.findIndex(y=>y.resolved_name===x.resolved_name)===i)
async function realRecord(id){
 const rec=REAL.rec[id]={state:'loading'}
 try{
  const chain=[]
  let at=id
  for(let n=0;n<5&&realId(at);n++){
   const r=await liveTable('companies?select=id,name,parent_id,source_url,as_of,logo_url&review_status=eq.published&id=eq.'+at)
   if(!Array.isArray(r))throw new Error('shape')
   if(!r.length)break
   chain.push(r[0]);at=r[0].parent_id
   if(chain.some((x,i)=>i<chain.length-1&&x.id===at))break
  }
  if(!chain.length){rec.state='none'}
  else{
   const top=chain[chain.length-1].id
   const held=of=>liveTable('ownership_links_resolved?select=resolved_name,resolved_title,percentage,percentage_basis,source_url,as_of&company_id=eq.'+of+'&is_active=eq.true&is_verified=eq.true&order=percentage.desc.nullslast&limit=50')
   const [h,o,a]=await Promise.all([held(top),top===id?[]:held(id),
    liveTable('alternatives?select=id,name,description,is_local,is_cooperative,is_independent,region,source_url,last_verified_at&review_status=eq.published&source_url=like.'+encodeURIComponent('https://*')+'&alternative_to_company_ids=cs.%7B'+id+'%7D&order=name&limit=500')
   ])
   if(!Array.isArray(h)||!Array.isArray(o)||!Array.isArray(a))throw new Error('shape')
   Object.assign(rec,{state:'found',chain,holders:realOnce(h),own:realOnce(o),alts:a.filter((x,i)=>x.name&&a.findIndex(y=>y.name===x.name)===i)})
  }
 }catch{rec.state='failed'}
 if(screen==='billy')towerRefresh(id)
 if(screen==='brand'||screen==='owner')render(false)
}
function ownerPage(){
 const id=location.hash.slice(7)
 if(!realId(id)){go('union');return}
 const chain=REAL.rec[id]&&REAL.rec[id].chain,c=(LIVE.rows||[]).map(o=>o.c).find(c=>c.company_id===id)
 brandPage(0,{label:chain?String(chain[0].name):c?String(c.company_name):'Company record',company_id:id,brand:false,ballot:true})
}
function brandPage(k,r=REAL.rows[k]){
 if(!r){
  show('03   /   Ownership tower',buildingDetail(0),'Look up a name to see the company behind it.',
  `<div class="eyebrow lc">billy · Public records</div><h1>Search again</h1><p>billy reads each record when you open it, so a reloaded page has no search to show.</p>${searchForm()}${action('lookup','Back to the search','secondary')}`)
  return
 }
 const rec=REAL.rec[r.company_id]
 if(!rec||rec.state==='idle')realRecord(r.company_id)
 const st=REAL.rec[r.company_id].state
 if(st==='loading'||st==='failed'||st==='none'){
  show('03   /   Ownership tower',buildingDetail(0),'Open a floor to read the record.',
  `<div class="eyebrow lc">billy · Public records</div><h1>${esc(r.label)}</h1>
  ${st==='loading'?'<p role="status">Reading the record…</p>':st==='failed'?`<p role="status">billy’s records could not load just now.</p>${realRetry('recRetry')}`:'<p role="status"><b>No ownership record</b> for this name.</p>'}
  ${r.ballot?action('union','Back to the ballot','secondary'):''}${action('lookup',r.ballot?'Look up a brand':'Find another brand','secondary')}`)
  return
 }
 const {chain}=REAL.rec[r.company_id]
 if(BT.rec!==r.company_id)Object.assign(BT,{tab:0,pick:-1})
 BT.rec=r.company_id;BT.ballot=!!r.ballot
 show('03   /   Ownership tower','','',
 `<div class="eyebrow lc">billy · Public record</div>${liveLogoOk(chain[0].logo_url)&&!r.brand?`<img class="livelogo" src="${esc(chain[0].logo_url)}" alt="" referrerpolicy="no-referrer">`:''}<h1>${esc(r.label)}</h1>${realTodayLine()}
 ${r.brand?`<p><b>${esc(r.label)}</b> is a brand of <b>${esc(chain[0].name)}</b>${realEnd(chain[0].name)} ${realSrc(r.src,r.when)}</p>`:''}
 <div id="tower">${towerHtml(r.company_id,BT.ballot)}</div>
 ${r.ballot?action('union','Back to the ballot','secondary'):''}${action('lookup',r.ballot?'Look up a brand':'Find another brand','secondary')}`)
 towerDraw()
}
async function realMonth(){
 const m=REAL.month
 m.state='loading'
 try{
  const pick=await liveRpc('get_this_months_boycott')
  const c=pick&&LIVE_ID.test(pick.campaign_id)?await liveRpc('get_public_campaign',{p_id:pick.campaign_id}):null
  m.more=null
  if(c)try{m.more=await liveRpc('get_public_campaign_more',{p_id:pick.campaign_id})}catch{}
  if(!c)Object.assign(m,{state:'none',c:null})
  else{
   if(typeof c.reason!=='string')throw new Error('shape')
   Object.assign(m,{state:c.phase==='active'?'found':'none',c,readOn:new Date().toLocaleDateString('en-CA')})
  }
 }catch{m.state='failed'}
 if(screen==='campaign')currentPage()
 if(screen==='billy'&&$('tower'))towerPaint()
 if(screen==='wheel'&&$('wrows'))$('wrows').innerHTML=wheelRows()
}
function currentPage(){
 const m=REAL.month
 if(m.state==='idle'||m.state==='failed'&&!m.tried){m.tried=m.state==='failed';realMonth()}
 let body
 if(m.state==='loading'||m.state==='idle')body='<p role="status">Loading this month’s boycott from billy…</p>'
 else if(m.state==='failed')body=`<p role="status">This month’s boycott could not load just now.</p>${realRetry('monthRetry')}`
 else if(m.state==='none')body='<p role="status">No boycott is open this month.</p>'
 else{
  const c=m.c
  const ev=(c.evidence||[]).filter(e=>liveSafe(e.url))
  const alts=(c.alternatives||[]).filter(a=>a&&a.name)
  const [first,...rest]=liveReason(c.reason).split(/\n\n/).filter(p=>p.trim()).map(p=>`<p>${esc(p)}</p>`)
  body=`<div class="eyebrow">This month · read from <span class="lc">billy</span></div><h1>${esc(c.company_name)}</h1>
  ${c.asks?`<p><b>The ask:</b> ${esc(c.asks)}</p>`:''}
  ${first||''}${action('union','The real ballot for next month')}
  ${rest.length?`<details><summary>Why</summary>${rest.join('')}</details>`:''}
  ${targetsBlock(m.more&&m.more.targets,c.reason)}
  ${houseBlock(c)}
  ${c.who_it_costs?`<details><summary>Who it costs</summary><p>${esc(c.who_it_costs)}</p></details>`:''}
  ${altsBlock(alts)}
  ${ev.length?`<details><summary>Sources · ${ev.length}</summary><ul>${ev.map(e=>`<li><a href="${esc(liveSafe(e.url))}" target="_blank" rel="noopener noreferrer">${esc(e.title||e.url)}</a> <span class="sub">${esc([e.source,liveDate(e.date)].filter(Boolean).join(', '))}</span></li>`).join('')}</ul></details>`:''}
  <p class="sub">Read from billy’s database on ${esc(liveDate(m.readOn))}. No count of people is shown.</p>`
 }
 show('01   /   This month',buildingDetail(3),'This month’s boycott, read from billy.',
 `${body}
 <div class="tags"><a href="#union">The real vote</a><a href="#practice">Practice ballot</a><a href="#pledge">Practice pledge</a></div>
 ${m.state==='found'?'':action('union','The real ballot for next month')}${read('principles','Open the Research Library')}`)
}
document.addEventListener('click',e=>{
 const id=e.target.closest('button')?.id
 if(id==='brandRetry'){REAL.q=null;lookupPage()}
 if(id==='recRetry'&&screen==='billy'){delete REAL.rec[BT.id];towerPaint()}
 else if(id==='recRetry'){const r=screen==='owner'?{company_id:location.hash.slice(7)}:REAL.rows[Number(location.hash.split('-')[1])];if(r){delete REAL.rec[r.company_id];render(false)}}
 if(id==='monthRetry'){REAL.month.state='idle';currentPage()}
})

const PARLEY={nodes:{state:'idle',rows:[]},rules:{state:'idle',rows:[]},pick:null,info:{}}
const FLOOR=LIVE.floor
async function parleyLoad(){
 const n=PARLEY.nodes,r=PARLEY.rules
 if(n.state==='idle'||n.state==='failed'){
  n.state='loading'
  try{
   const rows=await liveTable('community_nodes?select=id,name,region,governance_model&is_active=eq.true&id=not.in.('+[...PW_LEFT_OUT].join(',')+')&order=name&limit=200')
   if(!Array.isArray(rows))throw new Error('shape')
   n.rows=rows.filter(x=>x.name&&LIVE_ID.test(x.id)&&!PW_LEFT_OUT.has(x.id));n.state=n.rows.length?'found':'none'
  }catch{n.state='failed'}
 }
 if(r.state==='idle'||r.state==='failed'){
  r.state='loading'
  try{
   const rows=await liveTable('village_rules?select=key,value_int,note&order=key')
   if(!Array.isArray(rows))throw new Error('shape')
   r.rows=rows.filter(x=>x.note);r.state=r.rows.length?'found':'none'
  }catch{r.state='failed'}
 }
 if(screen==='parley')streetsPage(true)
}
async function parleyInfo(id){
 const info=PARLEY.info[id]={state:'loading'}
 try{
  const v=await liveTable('villages_public?select=id,status&status=eq.active&home_node_id=eq.'+id)
  if(!Array.isArray(v))throw new Error('shape')
  const rows=await liveTable('rpc/get_neighbourhood_questions?p_node_id='+id)
  if(!Array.isArray(rows))throw new Error('shape')
  const q=rows.filter(x=>x.status==='open'&&(!x.closes_at||Date.parse(x.closes_at)>Date.now())).map(x=>({from_company:x.from_company,closes_at:x.closes_at}))
  Object.assign(info,{state:'found',villages:v.length,questions:q})
 }catch{info.state='failed'}
 if(screen==='parley'&&PARLEY.pick===id&&PARLEY.info[id]===info){const active=document.activeElement?.id;streetsPage(true);if(active)$(active)?.focus({preventScroll:true})}
}
document.addEventListener('input',e=>{
 if(e.target.id!=='nodeFind')return
 PARLEY.find=e.target.value;$('nodeOut').innerHTML=pwMatches()
})
document.addEventListener('keydown',e=>{
 if(e.target.id!=='nodeFind'||e.key!=='Enter')return
 e.preventDefault()
 if(pwFound().length)nodeChoose(pwFound()[0].id)
})
function nodeChoose(id){
 PARLEY.pick=id;PARLEY.find='';streetsPage(true)
 $(id?'nodeChange':'nodeFind')?.focus({preventScroll:true})
 document.querySelector('.pw-record')?.scrollIntoView({block:'nearest'})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-nodepick]')
 if(b)nodeChoose(b.dataset.nodepick)
 else if(e.target.closest('#nodeChange'))nodeChoose(null)
})
document.addEventListener('click',e=>{
 const id=e.target.closest('button')?.id
 if(id==='parleyRetry'){PARLEY.nodes.state='idle';PARLEY.rules.state='idle';streetsPage(true)}
 if(id==='parleyInfoRetry'){delete PARLEY.info[PARLEY.pick];streetsPage(true)}
 if(id==='parleyRulesRetry'){PARLEY.rules.state='idle';streetsPage(true)}
})

document.addEventListener('error',e=>{if(e.target.matches&&e.target.matches('#panel:is([data-page=brand],[data-page=owner]) img.livelogo'))e.target.remove()},true)
