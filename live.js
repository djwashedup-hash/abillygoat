const LIVE={
 url:'https://dqtqktrfblinhemrikgv.supabase.co/rest/v1/rpc/',
 key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxdHFrdHJmYmxpbmhlbXJpa2d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3ODE2NzQsImV4cCI6MjA4NzM1NzY3NH0.S9oBTfaifUXfEizZRVh8i24QftGvnEfaTv-1WZ_2AeY',
 floor:5,timeout:10000,
 state:'idle',vote:null,rows:[],readAt:null
}
function liveNow(){return new Date()}
function liveVotingMonth(now=liveNow()){
 const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'numeric'}).formatToParts(now).map(x=>[x.type,x.value]))
 let y=+p.year,m=+p.month+1
 if(m>12){m=1;y++}
 return y+'-'+String(m).padStart(2,'0')+'-01'
}
const liveMonthName=raw=>/^\d{4}-\d{2}-\d{2}/.test(raw||'')?new Date(raw.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-CA',{month:'long',timeZone:'UTC'}):null
const liveNoticeText=()=>{
 const n=LIVE.notice
 if(!n||n.who!==account.id())return ''
 if(n.month&&LIVE.vote&&LIVE.vote.raw===n.month)return n.text
 return n.saved&&liveMonthName(n.month)?`Your vote for ${liveMonthName(n.month)} is saved.`:''
}
let liveSaid=''
function liveSay(text,loud){
 const el=$(loud?'alertline':'spoken');if(!el||!text)return
 if(!loud&&text===liveSaid&&el.textContent===text)return
 liveSaid=text;el.textContent='';setTimeout(()=>{el.textContent=text},60)
}
const CHECKING='We couldn’t confirm your vote. Checking…'
const LIVE_ID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
function liveTable(path){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),LIVE.timeout)
 return fetch(LIVE.url.replace('/rpc/','/')+path,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',
  headers:{apikey:LIVE.key,Authorization:'Bearer '+LIVE.key}})
  .then(r=>{if(!r.ok)throw new Error('status '+r.status);return r.json()})
  .finally(()=>clearTimeout(timer))
}
function liveRpc(name,args={},token=null){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),LIVE.timeout)
 return fetch(LIVE.url+name,{method:'POST',signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',
  headers:{apikey:LIVE.key,Authorization:'Bearer '+(token||LIVE.key),'Content-Type':'application/json'},
  body:JSON.stringify(args)})
  .then(r=>{if(!r.ok)throw new Error('status '+r.status);return r.json()})
  .finally(()=>clearTimeout(timer))
}
async function loadLive(again=false){
 const c0=liveVotingMonth() // the clock's month when this read began
 LIVE.state='loading'
 const seq=LIVE.seq=(LIVE.seq||0)+1
 const wasIn=typeof account!=='undefined'&&account.signedIn()
 try{
  const me=typeof account!=='undefined'?await account.token():null
  const forAccount=me?account.id():null
  const n={}
  const [d,pick]=await Promise.all([liveRpc('get_monthly_action_consensus',{},me),liveRpc('get_this_months_boycott')])
  if(!d||!Array.isArray(d.candidates)||!pick||typeof pick.why!=='string')throw new Error('no list')
  const ids=[...new Set(d.candidates.map(c=>c&&c.campaign_id).filter(id=>LIVE_ID.test(id)))]
  const res=await Promise.allSettled(ids.map(id=>liveRpc('get_public_campaign',{p_id:id})))
  const backing=await liveTable('boycott_campaigns?select=id,consent_count,support_count&id=in.('+ids.join(',')+')')
  const backed=Object.fromEntries((Array.isArray(backing)?backing:[]).map(b=>[b.id,(Number(b.consent_count)||0)+(Number(b.support_count)||0)]))
  if(!Array.isArray(backing))throw new Error('no backing')
  const counts=Object.fromEntries(d.candidates.map(c=>[c.campaign_id,c.vote_count]))
  if(res.some(r=>r.status==='rejected'))throw new Error('part failed')
  const open=res.map((r,k)=>r.value&&r.value.id===ids[k]&&r.value.phase==='active'?{c:r.value,votes:counts[ids[k]]}:null).filter(Boolean)
  const chosen=pick.why==='chosen'&&typeof pick.company_id==='string'&&pick.company_id.trim()?pick.company_id.trim():null
  const featured=chosen&&open.some(o=>o.c.company_id===chosen)?chosen:null
  n.mine=LIVE_ID.test(d.my_vote_campaign_id)?d.my_vote_campaign_id:null
  const others=featured?open.filter(o=>o.c.company_id!==featured||o.c.id===n.mine):open
  n.rows=(others.length?others:open).map((o,k)=>({...o,k})).sort((a,b)=>(backed[b.c.id]||0)-(backed[a.c.id]||0)||a.k-b.k)
  const cids=[...new Set(n.rows.map(o=>o.c.company_id).filter(x=>typeof x==='string'&&/^[a-z0-9_]+$/.test(x)))]
  n.logos={}
  if(cids.length)try{
   const rows=await liveTable('companies?select=id,logo_url&id=in.('+cids.join(',')+')')
   for(const r of Array.isArray(rows)?rows:[])if(r&&liveLogoOk(r.logo_url))n.logos[r.id]=r.logo_url
  }catch{}
  n.ratings={}
  if(cids.length)try{
   const rows=await liveTable('alternative_ratings?select=company_id,rater,rating_name,rating_label,scale_note,source_url&rater=eq.World%20Benchmarking%20Alliance&company_id=in.('+cids.join(',')+')&order=rating_name')
   for(const r of Array.isArray(rows)?rows:[])if(r&&r.rating_name&&r.rating_label)(n.ratings[r.company_id]=n.ratings[r.company_id]||[]).push(r)
  }catch{}
  await ballotExtras(n,ids,cids)
  const removed=featured&&others.length?open.find(o=>o.c.company_id===featured&&o.c.id!==n.mine):null
  n.leftOut=removed?removed.c.company_name:null
  const month=liveMonthName(d.month)
  n.vote={raw:typeof d.month==='string'?d.month.slice(0,10):null,month,quorum:d.has_quorum===true,need:Number.isInteger(d.min_voters)?d.min_voters:null,total:Number.isInteger(d.total_voters)?d.total_voters:null}
  n.readAt=new Date()
  if(seq!==LIVE.seq)return
  if(forAccount!==(typeof account!=='undefined'&&account.signedIn()?account.id():null))return loadLive(again)
  if(!again&&liveVotingMonth()!==c0)return loadLive(true)
  Object.assign(LIVE,n,{forAccount})
  if(LIVE.notice&&LIVE.notice.unconfirmed)LIVE.notice=null
  LIVE.state=n.rows.length?'ready':'empty'
 }catch(e){if(seq!==LIVE.seq)return;LIVE.state='failed'}
 LIVE.settled=LIVE.state
 if(screen==='union'){LIVE.justRendered=true;render(false)}
 else if(screen==='account'&&wasIn&&!account.signedIn())liveRedrawAccount()
}
function liveRedrawAccount(){
 const keep=['realEmail','otp'].map(id=>[id,$(id)&&$(id).value,document.activeElement&&document.activeElement.id===id])
 render(false)
 keep.forEach(([id,v,f])=>{const el=$(id);if(el){if(v)el.value=v;if(f)el.focus()}})
}
function liveEndSave(job,text,who=job.who,saved=false){
 if(LIVE.saving!==job)return
 LIVE.saving=null
 LIVE.notice=text&&who===account.id()?{text,who,saved,month:saved?job.month:(LIVE.vote&&LIVE.vote.raw)||job.month}:null
 if(screen==='union'||screen==='account'){
  if(screen==='account'){LIVE.justRendered=false;liveRedrawAccount()}
  else{LIVE.justRendered=LIVE.state!=='idle';render(false)}
 }
}
const liveLogoOk=u=>typeof u==='string'&&/^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/[^"'<>\s]+$/.test(u)
const liveLetter=n=>[...String(n||'?').replace(/^The\s+/i,'')][0].toUpperCase()
const liveWbaOk=u=>typeof u==='string'&&/^https:\/\/www\.worldbenchmarkingalliance\.org\/[^"'<>\s]*$/.test(u)?u:''
const liveSafe=u=>typeof u==='string'&&/^https?:\/\//i.test(u)?u:''
function liveReason(t){return String(t==null?'':t).replace(/This research was done with AI tools\.\s*/g,'').trim()}
function liveDate(d){
 if(!d)return ''
 const p=String(d).slice(0,10).split('-'),m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+p[1]-1]
 return p.length===3&&m?`${m} ${+p[2]}, ${p[0]}`:String(d)
}
const livePeople=n=>typeof n==='number'&&n>=LIVE.floor?n.toLocaleString('en-CA')+' people on billy have joined this boycott.':''
const liveParas=text=>String(text||'').split(/\n\s*\n/).filter(p=>p.trim()).map(p=>`<p>${esc(p.trim())}</p>`).join('')
const NO_ALT=/^We don[’']t have alternatives (for this|here) yet\.\s*(Know one\?)?\s*/
function altsBlock(alts){
 const bare=a=>!NO_ALT.test(a.description||'')&&!/^General steps/.test(a.description||'')&&!liveSafe(a.source_url)&&!/\bSource: |\bread (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w* \d/.test(a.description||'')
 const item=(a,d)=>`<li><b>${esc(a.name)}</b>${d||bare(a)?` <span class="sub">${esc([d,bare(a)?'No source on file yet.':''].filter(Boolean).join(' '))}</span>`:''}</li>`
 const none=alts.filter(a=>NO_ALT.test(a.description||'')),some=alts.filter(a=>!none.includes(a))
 return alts.length?`<details><summary>Where else to go · ${some.length}</summary>${some.length?`<ul>${some.map(a=>item(a,a.description)).join('')}</ul>`:''}${none.length?`<p><b>billy has no alternative yet for:</b></p><ul>${none.map(a=>item(a,String(a.description).replace(NO_ALT,''))).join('')}</ul>`:''}</details>`:''
}
function liveOne({c,votes}){
 const ev=(c.evidence||[]).filter(e=>liveSafe(e.url))
 const alts=(c.alternatives||[]).filter(a=>a&&a.name)
 const people=livePeople(c.people_count)
 const tally=LIVE.vote.quorum&&Number.isInteger(votes)?`<div class="tally"><p class="sub">${votes.toLocaleString('en-CA')} votes</p><i style="width:${Math.max(0,Math.round(100*votes/Math.max(1,...LIVE.rows.map(r=>Number.isInteger(r.votes)?r.votes:0))))}%"></i></div>`:''
 const mine=typeof account!=='undefined'&&account.signedIn()&&LIVE.forAccount===account.id()&&LIVE.mine===c.id
 const name=esc(c.company_name)
 const voteBtn=typeof account==='undefined'?'':account.signedIn()&&LIVE.forAccount!==account.id()?'<p class="sub">Loading your vote…</p>':account.signedIn()?
  (mine?`<p class="marked"><b>Your vote.</b> <span class="sub">Mark another to change it.</span></p>`:`<div class="controls"><button class="choice mark" data-realvote="${esc(c.id)}"${LIVE.saving?' disabled':''}>${LIVE.mine?'Move my vote to '+name:'Vote for '+name}</button></div>`):''
 return `<article class="livecase" data-id="${esc(c.id)}"><div class="livehead"><span class="box${mine?' on':''}" aria-hidden="true">${mine?'✓':''}</span>${LIVE.logos&&LIVE.logos[c.company_id]?`<img class="livelogo" src="${esc(LIVE.logos[c.company_id])}" alt="" loading="lazy" referrerpolicy="no-referrer" data-letter="${esc(liveLetter(c.company_name))}">`:`<span class="livering" aria-hidden="true">${esc(liveLetter(c.company_name))}</span>`}<h2>${esc(c.company_name)}</h2></div>${tally}${voteBtn}
 ${c.asks?`<p><b>The ask:</b> ${esc(c.asks)}</p>`:''}
 ${liveReason(c.reason)?`<details><summary>Why</summary>${liveParas(liveReason(c.reason))}</details>`:''}
 ${people?`<p class="sub">${esc(people)}</p>`:''}
 ${realId(c.company_id)?`<p><a class="under" href="#owner-${esc(c.company_id)}">Who owns ${name}?</a></p>`:''}
 ${altsBlock(alts)}
 ${c.who_it_costs?`<details><summary>Who it costs</summary>${liveParas(c.who_it_costs)}</details>`:''}
 ${productsBlock(LIVE.products&&LIVE.products[c.id])}
 ${billOf(c.company_name)?'':lobbyBlock(LIVE.lobby&&LIVE.lobby[c.company_id])}
 ${(()=>{const rs=LIVE.ratings&&LIVE.ratings[c.company_id]||[];if(!rs.length)return ''
  const link=rs.map(r=>liveWbaOk(r.source_url)).find(Boolean)
  return `<details><summary>World Benchmarking Alliance scores · ${rs.length}</summary><p class="sub">Their scores, not billy’s.</p><ul>${rs.map(r=>`<li><b>${esc(r.rating_name)}:</b> ${esc(r.rating_label)}${r.scale_note?` <span class="sub">${esc(r.scale_note)}</span>`:''}</li>`).join('')}</ul>${link?`<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">See their page for ${esc(c.company_name)}</a>`:''}</details>`})()}
 ${ev.length?`<details><summary>Sources · ${ev.length}</summary><ul>${ev.map(e=>`<li><a href="${esc(liveSafe(e.url))}" target="_blank" rel="noopener noreferrer">${esc(e.title||e.url)}</a> <span class="sub">${esc([e.source,liveDate(e.date)].filter(Boolean).join(', '))}</span></li>`).join('')}</ul></details>`:'<p class="sub">billy has no sources listed for this boycott yet.</p>'}
 </article>`
}
function livePage(){
 if(!LIVE.justRendered&&(LIVE.state!=='loading'||LIVE.forAccount!==(account.signedIn()?account.id():null)))loadLive()
 LIVE.justRendered=false
 const v=LIVE.vote,month=v&&v.month?v.month:'next month'
 const top=`<div class="eyebrow">Ballot · live from <span class="lc">billy</span></div><h1>The real vote for ${esc(month)}</h1>`
 const retry=`<div class="controls"><button class="choice" id="liveRetry">Try again</button></div>`
 let body
 const busy=LIVE.state==='loading'||LIVE.state==='idle'
 const st=busy&&LIVE.settled!=='failed'?LIVE.settled||'loading':busy?'loading':LIVE.state
 if(st==='loading')body=`${top}<p role="status">Loading the vote from billy…</p>`
 else if(st==='failed')body=`${top}<p role="status">The live vote could not load just now. <a href="#practice">The practice ballot</a> still works.</p><p id="voteMsg" role="status">${esc(liveNoticeText())}</p>${retry}`
 else if(st==='empty')body=`${top}<p role="status">No boycotts are on the ballot right now.</p><p id="voteMsg" role="status">${esc(liveNoticeText())}</p><p class="sub"><a href="#practice">The practice ballot</a> uses made-up names.</p>`
 else body=`${top}<p>Mark one boycott for ${esc(month)}. These are the real choices billy has checked, read from billy’s database at ${LIVE.readAt.toLocaleTimeString('en-CA',{hour:'numeric',minute:'2-digit'}).replace(/\.$/,'')}.
  ${v.quorum?'':v.need?` Totals show once ${v.need} people have voted.`:''}</p>
  ${LIVE.leftOut?`<p>${esc(LIVE.leftOut)} is this month’s boycott, so it is left out.</p>`:''}
  ${typeof account!=='undefined'&&!account.signedIn()?`<p>One vote for each billy account. You can change it until the month ends.</p>${action('account','Sign in to vote','secondary')}`:''}
  <div class="livelist ballot" role="group" aria-label="Ballot for ${esc(month)}">${LIVE.rows.map(liveOne).join('')}</div>
  <p id="voteMsg" role="status">${LIVE.saving?(LIVE.saving.who===account.id()?(LIVE.saving.checking?CHECKING:'Saving your vote…'):'Finishing an earlier vote. One moment.'):esc(liveNoticeText())}</p>
  ${typeof account!=='undefined'&&account.signedIn()?'<p class="sub">Signed in with your billy account. <a href="#account">Your account</a></p>':''}
  ${action('numbers','What if we moved our money together?','secondary')}${action('parley','What neighbours could build with it','secondary')}${action('apps','Get the billy app')}<p class="sub">Want to try the steps first? <a href="#practice">The practice ballot</a> uses made-up names.</p>`
 show('Ballot  /  The real vote',buildingDetail(6),'Real boycotts, read from billy when you opened this page.',body+action('city','Back to the city'))
 panel.querySelectorAll('img.livelogo').forEach(img=>img.addEventListener('error',()=>{const r=document.createElement('span');r.className='livering';r.setAttribute('aria-hidden','true');r.textContent=img.dataset.letter;img.replaceWith(r)},{once:true}))
 panel.querySelectorAll('[data-realvote]').forEach(b=>b.onclick=async()=>{
  if(LIVE.saving)return
  LIVE.notice=null;LIVE.refocus=true
  const id=b.dataset.realvote,who=account.id()
  const readMonth=LIVE.vote&&LIVE.vote.raw
  const job=LIVE.saving={id,who,month:readMonth||null}
  panel.querySelectorAll('[data-realvote]').forEach(x=>x.disabled=true)
  $('voteMsg').textContent='Saving your vote…'
  const loaded=()=>LIVE.state==='ready'||LIVE.state==='empty'
  const moved=()=>{const n=loaded()&&LIVE.vote&&LIVE.vote.raw!==readMonth?liveMonthName(LIVE.vote.raw):null;return n?`The vote moved on to ${n}.`:'The vote moved on to a new month.'}
  const reread=async()=>{try{LIVE.state='idle';LIVE.justRendered=false;await loadLive()}catch{}}
  const endMoved=async()=>{
   await reread()
   if(loaded())liveEndSave(job,`${moved()} Here is the new ballot, so check your choice and vote again.`)
   else{liveEndSave(job,'Your vote was not saved, because the vote moved on to a new month. Try again in a moment.');if(LIVE.notice)LIVE.notice.unconfirmed=true}
  }
  try{
   await account.vote(id,who,job.month)
   if(account.id()===who){await reread()}
   const shown=LIVE.vote&&LIVE.vote.raw
   if(job.month&&shown&&shown!==job.month)liveEndSave(job,`Your vote for ${liveMonthName(job.month)} is saved. ${liveMonthName(shown)}’s ballot is open now.`)
   else liveEndSave(job,'Your vote is saved.',undefined,true)
  }catch(err){
   if(/month_moved/.test(String(err&&err.message))){await endMoved()}
   else if(err&&!err.status&&(err.name==='AbortError'||err.name==='TypeError')&&account.id()===who){
    job.checking=true
    if($('voteMsg'))$('voteMsg').textContent=CHECKING
    await reread()
    const shown=LIVE.vote&&LIVE.vote.raw
    if(loaded()&&shown!==job.month){liveEndSave(job,'We couldn’t confirm your vote, and the month moved on. Check the new ballot.');if(LIVE.notice)LIVE.notice.unconfirmed=true}
    else if(loaded()&&LIVE.forAccount===who&&LIVE.mine===id)liveEndSave(job,'Your vote is saved.',undefined,true)
    else if(loaded()&&LIVE.forAccount===who)liveEndSave(job,accountTrouble(err))
    else{liveEndSave(job,'We couldn’t confirm your vote, and the ballot did not load. Try again in a moment.');if(LIVE.notice)LIVE.notice.unconfirmed=true}
   }
   else if(/not_signed_in/.test(String(err&&err.message))&&!account.signedIn()){
    LIVE.state='idle'
    liveEndSave(job,'Your sign-in ended. Sign in again to vote.',null)
   }else if(/session_changed/.test(String(err&&err.message)))liveEndSave(job,null)
   else liveEndSave(job,accountTrouble(err))
  }
 })
 panel.querySelectorAll('.livecase .box').forEach(box=>{
  const row=box.closest('.livecase'),btn=row&&row.querySelector('[data-realvote]')
  const signedOut=typeof account!=='undefined'&&!account.signedIn()
  if(!btn&&!signedOut)return
  box.classList.add('press')
  box.onclick=()=>{if(btn){if(!btn.disabled)btn.click()}else go('account')}
 })
 {const n=LIVE.notice,msg=$('voteMsg')&&$('voteMsg').textContent
  if(st==='loading')liveSay('Loading the vote from billy.')
  else if(st==='failed')liveSay('The live vote could not load just now.',true)
  else if(st==='empty')liveSay('No boycotts are on the ballot right now.')
  else if(LIVE.saving)liveSay(msg)
  else if(msg)liveSay(msg,!(n&&n.saved)&&!/^Your vote for .* is saved\.$/.test(msg))
  else if(LIVE.announceLoad!==LIVE.readAt){liveSay('The real vote for '+month+' has loaded. '+LIVE.rows.length+' choices.')}
  if(st==='ready')LIVE.announceLoad=LIVE.readAt
  if(LIVE.refocus&&!LIVE.saving){LIVE.refocus=false
   const t=panel.querySelector('.livecase .marked')?.closest('.livecase')||$('voteMsg')
   if(t){t.setAttribute('tabindex','-1');t.focus({preventScroll:true})}}}
 const r=$('liveRetry')
 if(r)r.onclick=()=>{if(LIVE.state==='loading')return;LIVE.notice=null;LIVE.state='idle';LIVE.justRendered=false;render(false)}
}
