const whole=n=>Number(n).toLocaleString('en-CA')

function productsBlock(rows){
 const names=(Array.isArray(rows)?rows:[]).filter(p=>!/ownership|shareholder/i.test(String(p&&p.revenue||''))).map(p=>typeof p==='string'?p:p&&p.name).filter(n=>typeof n==='string'&&n.trim())
 return names.length?`<details><summary>What it sells · ${names.length}</summary><ul>${names.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><p class="sub">As listed in <span class="lc">billy’s</span> boycott record. Not ranked by sales.</p></details>`:''
}
const LOBBY_LICENCE='https://www.lobbycanada.gc.ca/en/open-data/open-data-licence-agreement/'
const lobbyUrl=u=>/^https:\/\/lobbycanada\.gc\.ca\//.test(u||'')?u:''
function lobbyBlock(s){
 if(!s||!Number.isInteger(s.contacts)||s.contacts<1||!Number.isInteger(s.reports)||!s.since||!s.latest)return ''
 const top=(list,n)=>(Array.isArray(list)?list:[]).filter(t=>t&&t.label&&t.label!=='Other'&&Number.isInteger(t.count)).slice(0,n)
 const rows=(title,list)=>list.length?`<h3>${title}</h3><ul>${list.map(t=>`<li><b>${esc(t.label)}</b>${t.detail?`, ${esc(t.detail)}`:''} · ${whole(t.count)}</li>`).join('')}</ul>`:''
 const month=new Date(String(s.since).slice(0,10)+'T12:00:00Z').toLocaleDateString('en-CA',{month:'long',year:'numeric',timeZone:'UTC'})
 const latest=lobbyUrl(s.recent&&s.recent[0]&&s.recent[0].source_url)
 return `<details class="lobby"><summary>Who they lobbied in Canada, and what for</summary>
 <p>Its lobbyists talked to Canada’s federal officials ${s.contacts===1?'once':whole(s.contacts)+' times'} since ${esc(month)}. They filed ${s.reports===1?'1 report':whole(s.reports)+' reports'}. A report that names three officials counts as three times. Latest ${esc(liveDate(s.latest))}.</p>
 ${rows('What it was about, by number of reports',top(s.by_subject,4))}${rows('Where, by number of times',top(s.by_institution,4))}${rows('Who they lobbied most, by number of times',top(s.by_party,5))}
 ${latest?`<p><a href="${esc(latest)}" target="_blank" rel="noopener noreferrer">The latest report in Canada’s lobbying register</a></p>`:''}
 <p class="sub">Each title is one filed for that person. It may not be the job they held when they were lobbied. <a href="${LOBBY_LICENCE}" target="_blank" rel="noopener noreferrer">Contains information licensed under the Open Data Licence Agreement — Office of the Commissioner of Lobbying.</a></p></details>`
}
async function ballotExtras(n,ids,cids){
 n.products={};n.lobby={}
 const [goods,...lobby]=await Promise.allSettled([liveTable('boycott_campaigns?select=id,products&id=in.('+ids.join(',')+')'),...cids.map(id=>liveRpc('company_lobbying_summary',{p_company_id:id}))])
 if(goods.status==='fulfilled'&&Array.isArray(goods.value))for(const r of goods.value)if(r&&r.id)n.products[r.id]=r.products
 lobby.forEach((r,i)=>{if(r.status==='fulfilled'&&r.value)n.lobby[cids[i]]=r.value})
}

const TARGET_LIMITS=['Companies people buy from filed their own lobbying on the Canada Labour Code, the law Bill C-39 changes. None names Bill C-39.','Membership does not show what any one member asked for.']
function targetsBlock(list,reason=''){
 const rows=(Array.isArray(list)?list:[]).filter(t=>t&&t.name&&liveSafe(t.url))
 return rows.length?`<h2>Companies named, and why</h2><p>${rows.map(t=>esc(t.name)).join(', ')}</p><details><summary>Why each is named</summary>${TARGET_LIMITS.filter(s=>String(reason||'').includes(s)).map(s=>`<p>${esc(s)}</p>`).join('')}<ul>${rows.map(t=>`<li><b>${esc(t.name)}</b> <a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.label||t.url)}</a></li>`).join('')}</ul></details>`:''
}
const HOUSE={state:'idle',bill:null,card:null,rows:[],q:''}
const billOf=name=>(/^Bill ([CS]-\d+)$/.exec(String(name||'').trim())||[])[1]||null
const houseUrl=u=>/^https:\/\/www\.ourcommons\.ca\//.test(u||'')?u:''
async function houseLoad(bill){
 HOUSE.state='loading';HOUSE.bill=bill
 try{
  const cards=await liveRpc('ca_bill_vote_cards',{p_limit:60,p_offset:0})
  if(!Array.isArray(cards))throw new Error('shape')
  const mine=cards.filter(c=>c&&c.bill_number===bill).sort((a,b)=>String(b.held_on).localeCompare(String(a.held_on))||b.division-a.division)
  const now=mine.filter(c=>c.parliament===mine[0].parliament&&c.session===mine[0].session)
  const card=now.find(c=>/^3rd reading/i.test(c.subject||''))||now[0]
  if(!card)Object.assign(HOUSE,{state:'none',card:null,rows:[]})
  else{
   const rows=await liveRpc('ca_vote_mps',{p_parliament:card.parliament,p_session:card.session,p_division:card.division})
   if(!Array.isArray(rows))throw new Error('shape')
   Object.assign(HOUSE,{card,rows:rows.filter(r=>r&&r.full_name),state:rows.length?'found':'none'})
  }
 }catch{HOUSE.state='failed'}
 if(screen==='campaign'&&$('house'))$('house').innerHTML=houseBody()
}
const plainWords=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const VOTED={Yea:'Voted yes',Nay:'Voted no',Paired:'Paired: agreed with a member on the other side that neither would vote'}
function houseMatches(){
 const q=plainWords(HOUSE.q)
 if(q.length<2)return '<p class="sub">Type at least two letters.</p>'
 const hits=HOUSE.rows.filter(r=>plainWords(r.full_name+' '+(r.constituency||'')).includes(q))
 if(!hits.length)return '<p>No one found by that name or district. Check the spelling, or try the district’s full name. This vote was in Canada’s House of Commons, so only its members (MPs) are listed.</p>'
 return `<ul class="plain">${hits.slice(0,6).map(r=>`<li><b>${esc(r.full_name)}</b> <span class="sub">${esc([r.party,r.constituency].filter(Boolean).join(' · '))}</span><b>${VOTED[r.vote]||'Not on the record of this vote'}</b>${Number.isInteger(r.house_person_id)?` <a href="https://www.ourcommons.ca/members/en/${r.house_person_id}" target="_blank" rel="noopener noreferrer">Office phone and email</a>`:''}</li>`).join('')}</ul>${hits.length>6?`<p class="sub">${hits.length-6} more. Keep typing to narrow it down.</p>`:''}`
}
function houseBody(){
 if(HOUSE.state==='failed')return `<h2>How your elected official voted</h2><p role="status">The vote record could not load just now.</p>${realRetry('houseRetry')}`
 if(HOUSE.state==='none')return ''
 if(HOUSE.state!=='found')return '<h2>How your elected official voted</h2><p role="status">Loading the vote from billy…</p>'
 const c=HOUSE.card,src=houseUrl(c.source_url)
 return `<h2>How your elected official voted</h2><p>${esc(liveDate(c.held_on))}. ${esc(c.subject)}. ${esc(c.result)}, ${whole(c.yeas)} to ${whole(c.nays)}.${src?` <a href="${esc(src)}" target="_blank" rel="noopener noreferrer">The record of Canada’s House of Commons</a>`:''}</p>
 <label for="mpFind">Their name or district (a riding, in Canada)</label><input id="mpFind" type="search" autocomplete="off" value="${esc(HOUSE.q)}" placeholder="Try Halifax">
 <div id="mpOut" role="status">${HOUSE.q?houseMatches():''}</div>`
}
function houseBlock(c){
 const bill=billOf(c&&c.company_name)
 if(!bill)return ''
 if(HOUSE.bill!==bill||HOUSE.state==='idle')houseLoad(bill)
 return `<div id="house">${houseBody()}</div>`
}


const WISHES=['A place to fix things instead of throwing them out.','Streets where kids can walk to school safely.','A shared garden we all look after.','More local shops on the main street.','A free place to meet that isn’t a café.']
const PRIDE={at:0,said:[]}
function boothArt(){
 const g='#12372e',leaf='#60bea0',sun='#f4ce64'
 return sheet(500,`<g transform="translate(166 34) scale(1.18)"><rect x="20" y="372" width="200" height="14" rx="7" fill="${g}" opacity=".18"/><path d="M40 70 120 30 200 70Z" fill="${leaf}" stroke="${ink}" stroke-width="1.4"/><rect x="64" y="44" width="34" height="12" rx="2" fill="${g}" transform="rotate(-26 81 50)"/><rect x="142" y="44" width="34" height="12" rx="2" fill="${g}" transform="rotate(26 159 50)"/><circle cx="70" cy="66" r="10" fill="#c1d971"/><circle cx="170" cy="66" r="9" fill="#c1d971"/><circle cx="120" cy="40" r="7" fill="${sun}"/><rect x="52" y="70" width="136" height="300" rx="14" fill="${sun}" stroke="${ink}" stroke-width="1.4"/><rect x="64" y="84" width="112" height="272" rx="8" fill="${paper}"/><rect x="78" y="104" width="84" height="64" rx="6" fill="${g}"/><rect x="88" y="116" width="44" height="6" rx="3" fill="#c1d971"/><rect x="88" y="130" width="62" height="5" rx="2.5" fill="${paper}"/><rect x="88" y="142" width="54" height="5" rx="2.5" fill="${paper}"/><rect x="78" y="182" width="84" height="30" rx="5" fill="#e8e4cf" stroke="${ink}"/><g fill="${g}"><rect x="84" y="188" width="10" height="7" rx="2"/><rect x="98" y="188" width="10" height="7" rx="2"/><rect x="112" y="188" width="10" height="7" rx="2"/><rect x="126" y="188" width="10" height="7" rx="2"/><rect x="140" y="188" width="16" height="7" rx="2"/><rect x="90" y="200" width="60" height="6" rx="2"/></g><rect x="104" y="232" width="32" height="54" rx="6" fill="#e8e4cf" stroke="${ink}"/><path d="M120 286q0 30-26 34" fill="none" stroke="${g}" stroke-width="3"/><text x="120" y="338" text-anchor="middle" font-family="Book" font-size="17" fill="${g}">billy · parley</text><path d="M188 300q22-20 16-60-14 22-16 60z" fill="${leaf}"/><path d="M52 320q-24-16-20-54 16 20 20 54z" fill="${leaf}"/></g>`)
}
function pridePoll(){
 if(PRIDE.at<WISHES.length)return `<div class="statement"><small>Idea ${PRIDE.at+1} of ${WISHES.length}</small><h2>${WISHES[PRIDE.at]}</h2><div class="controls">${['Agree','Disagree','Pass'].map(a=>`<button class="choice" data-wish="${a}">${a}</button>`).join('')}</div></div>`
 const said={Agree:'You agree',Disagree:'You disagree',Pass:'You passed'}
 return `<div class="statement"><h2 id="prideDone" tabindex="-1">Your answers</h2><ul>${WISHES.map((w,i)=>`<li>${w} <b>${said[PRIDE.said[i]]}</b></li>`).join('')}</ul><p>With your neighbours’ answers, the ideas most people agree on would rise to the top.</p><button class="under" id="prideAgain">Start again</button></div>`
}
function pridePage(){
 show('02   /   Ask a neighbourhood',boothArt,'An idea: a booth with a screen and a keyboard in every neighbourhood.',
 `<div class="eyebrow"><span class="lc">parley</span> · Example ideas</div><h1>What would make you proud of your neighbourhood?</h1>
 <p>Before any plan, we want to ask the people who live there. Everyone would add ideas and vote on each other’s. You would see what most neighbours agree on.</p>
 <div id="pride">${pridePoll()}</div>
 <p class="note">Example ideas. Nothing you tap is sent or kept.</p>
 <h2>The phone booth</h2><p>Not everyone has a phone that works for this. We want a booth in every neighbourhood, free to use, where anyone can answer.</p>
 ${action('parley-3','See what neighbours want')}`)
}

document.addEventListener('input',e=>{
 const t=e.target
 if(t.id==='mpFind'){HOUSE.q=t.value.slice(0,60);$('mpOut').innerHTML=HOUSE.q.trim()?houseMatches():''}
})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.id==='houseRetry'){HOUSE.state='idle';houseLoad(HOUSE.bill);if($('house'))$('house').innerHTML=houseBody()}
 if(b.dataset.wish||b.id==='prideAgain'){
  if(b.dataset.wish)PRIDE.said[PRIDE.at++]=b.dataset.wish
  else{PRIDE.at=0;PRIDE.said=[]}
  $('pride').innerHTML=pridePoll()
  ;($('prideDone')||$('pride').querySelector('button')).focus({preventScroll:true})
 }
})
