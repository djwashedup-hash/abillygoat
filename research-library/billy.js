const BILLY={
 url:'https://dqtqktrfblinhemrikgv.supabase.co/rest/v1/',
 key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxdHFrdHJmYmxpbmhlbXJpa2d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE3ODE2NzQsImV4cCI6MjA4NzM1NzY3NH0.S9oBTfaifUXfEizZRVh8i24QftGvnEfaTv-1WZ_2AeY',
 timeout:8000,
 state:'copy',
 data:JSON.parse(JSON.stringify(BILLY_SNAPSHOT)),
 asked:false
}
const billyTables=[
 ['monopoly_markets','&checked=eq.true&order=sort.asc,id.asc'],
 ['monopoly_market_firms','&order=market_id.asc,sort.asc'],
 ['monopoly_market_companies',''],
 ['monopoly_lessons','&checked=eq.true&order=sort.asc,id.asc'],
 ['monopoly_readings','&checked=eq.true&order=published_on.desc,id.asc'],
 ['people_levers','&checked=eq.true&order=position.asc']
]
const billyLong=iso=>{
 const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||'')
 return m?new Date(Date.UTC(+m[1],+m[2]-1,+m[3],12)).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):''
}
const billyWhen=(iso,precision)=>{
 const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(iso||'')
 if(!m)return ''
 if(precision==='year')return m[1]
 if(precision==='month')return new Date(Date.UTC(+m[1],+m[2]-1,1,12)).toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
 return billyLong(iso)
}
const billyUrl=u=>typeof u==='string'&&/^https:\/\/[^\s"'<>]+$/.test(u)?u:''
const billyLink=(url,label)=>billyUrl(url)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'" aria-label="'+esc(label+' (opens a new tab)')+'">'+esc(label)+' ↗︎</a>':''
function billyRead(table,query){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),BILLY.timeout)
 return fetch(BILLY.url+table+'?select=*'+query,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',
  headers:{apikey:BILLY.key,Authorization:'Bearer '+BILLY.key}})
  .then(r=>{if(!r.ok)throw new Error('status '+r.status);return r.json()})
  .finally(()=>clearTimeout(timer))
}
function billyAsk(){
 if(BILLY.asked)return
 BILLY.asked=true
 BILLY.state='loading'
 Promise.all(billyTables.map(([t,q])=>billyRead(t,q))).then(rows=>{
  if(!rows.every(Array.isArray))throw new Error('shape')
  const data={readAt:BILLY.data.readAt}
  billyTables.forEach(([t],i)=>data[t]=rows[i])
  const ok=new Set(data.monopoly_markets.map(m=>m.id))
  data.monopoly_market_firms=data.monopoly_market_firms.filter(f=>ok.has(f.market_id))
  data.monopoly_market_companies=data.monopoly_market_companies.filter(c=>ok.has(c.market_id))
  BILLY.data=data
  BILLY.state='live'
 }).catch(()=>{BILLY.state='failed'}).finally(billyRepaint)
}
const billyCopyDate=()=>billyLong(BILLY_SNAPSHOT.readAt)
function billyStatus(kind,n,total,noun){
 const total_=total+' '+noun+(total===1?'':'s')+' in all'
 if(!n)return BILLY.state==='live'?'billy has no checked records here yet.':'The copy read on '+billyCopyDate()+' has no checked records here.'
 if(BILLY.state==='live')return 'Read from billy’s database just now. '+n+' shown here, '+total_+'.'
 if(BILLY.state==='failed')return 'billy’s database didn’t answer. This is the copy read on '+billyCopyDate()+'. '+n+' shown here, '+total_+'.'
 return 'Copy read on '+billyCopyDate()+'. '+(BILLY.state==='loading'?'Checking billy’s database now. ':'')+n+' shown here, '+total_+'.'
}
function billyMarket(m,firms,companies){
 const mine=firms.filter(f=>f.market_id===m.id)
 const parents=mine.filter(f=>f.parent)
 const names=[...new Set(companies.filter(c=>c.market_id===m.id).map(c=>c.named_as))]
 const chart=mine.length?marketSquares(m.measure.charAt(0).toUpperCase()+m.measure.slice(1)+', as of '+billyLong(m.as_of),
  [...mine].sort((a,b)=>/^All other/.test(a.name)-/^All other/.test(b.name)).map(f=>[f.name,Math.min(100,Math.max(0,Number(f.share_percent)))])):''
 return '<div class="bm"><h4>'+esc(m.name)+'</h4>'+(chart||'<p class="none">No shares stored for this market.</p>')+
  (parents.length?'<p class="named">Parent on file: '+esc(parents.map(f=>f.name+' ('+f.parent+')').join(', '))+'.</p>':'')+
  (m.note?'<aside>'+esc(m.note)+'</aside>':'')+
  (names.length?'<p class="named">Companies billy has a page for here: '+esc(names.join(', '))+'.</p>':'')+
  '<p class="src">'+esc([m.publisher,m.source_title].filter(Boolean).join(', '))+'</p><div class="links">'+billyLink(m.source_url,'Read the source')+'</div></div>'
}
const BILLY_LAND={CA:'Canada',US:'United States'}
function billyLesson(l,withAction){
 const when=l.happened_on?billyWhen(l.happened_on,l.date_precision):''
 return '<li class="bl"><h4>'+(when?'<span class="when">'+esc(when)+'</span> ':'')+(BILLY_LAND[l.country]?'<span class="when">'+BILLY_LAND[l.country]+'</span> ':'')+esc(l.title)+'</h4><p>'+esc(l.body)+'</p>'+
  (l.expert?'<p class="by">'+esc(l.expert)+'</p>':'')+
  '<p class="src">'+esc(l.source_title||'')+'</p><div class="links">'+
  (withAction&&l.action_url?billyLink(l.action_url,l.action_label||'Open the page'):'')+billyLink(l.source_url,'Read the source')+'</div></li>'
}
function billyReading(r){
 const date=billyWhen(r.published_on,r.date_precision)
 return '<li class="bl"><h4>'+esc(r.title)+'</h4><p class="src">'+esc([r.authors,r.outlet,date].filter(Boolean).join(', '))+'</p><p>'+esc(r.summary)+'</p><div class="links">'+
  billyLink(r.url,r.free_to_read?'Read it (free)':'Find it')+'</div></li>'
}
function billyLever(l){
 const when=l.source_date?', '+billyLong(l.source_date):''
 return '<li class="bl"><h4>'+esc(l.title)+'</h4><p>'+esc(l.line)+'</p><details><summary>How it works, and who used it</summary>'+
  '<p>'+esc(l.how_it_works)+'</p><p>'+esc(l.who_used_it)+'</p><p><b>What it takes.</b> '+esc(l.what_it_takes)+'</p><p><b>Start here.</b> '+esc(l.start_here)+'</p></details>'+
  '<p class="src">'+esc(l.source_title+when)+'</p><div class="links">'+billyLink(l.source_url,'Read the source')+'</div></li>'
}
const BILLY_TOLD='markets:4,15'
function billyPanel(kind){
 if(kind===BILLY_TOLD)return ''
 const d=BILLY.data,[what,arg]=kind.split(':')
 let head,n,total,noun,body
 if(what==='markets'){
  const want=arg.split(',').map(Number)
  const rows=d.monopoly_markets.filter(m=>want.includes(m.id))
  n=rows.length;total=d.monopoly_markets.length;noun='market'
  head='Market shares from billy’s own records'
  body=rows.map(m=>billyMarket(m,d.monopoly_market_firms,d.monopoly_market_companies)).join('')
 }else if(what==='lessons'){
  const rows=d.monopoly_lessons.filter(l=>l.kind===arg)
  n=rows.length;total=d.monopoly_lessons.length;noun='lesson'
  if(arg==='history'){rows.sort((a,b)=>String(a.happened_on).localeCompare(String(b.happened_on)))}
  head=arg==='history'?'The timeline in billy':arg==='idea'?'Ideas in billy':'Ways to act, from billy'
  const list='<ol class="bls">'+rows.map(l=>billyLesson(l,arg==='lever')).join('')+'</ol>'
  body=arg==='lever'?list:'<details><summary>Read all '+n+(arg==='history'?' events':' ideas')+'</summary>'+list+'</details>'
 }else if(what==='readings'){
  const other=arg==='the-other-side'
  const rows=d.monopoly_readings.filter(r=>other?r.topic===arg:r.topic!=='the-other-side')
  n=rows.length;total=d.monopoly_readings.length;noun='reading'
  head=other?'Readings that argue the other side':'More to read'
  const list='<ol class="bls">'+rows.map(billyReading).join('')+'</ol>'
  body=other?list:'<details><summary>Read all '+n+' more readings</summary>'+list+'</details>'
 }else{
  const rows=d.people_levers
  n=rows.length;total=n;noun='way'
  head='Ways people have pulled a lever, from billy’s own records'
  body='<ol class="bls">'+rows.map(billyLever).join('')+'</ol>'
 }
 return '<section class="billy" data-billy="'+esc(kind)+'" aria-label="'+esc(head)+'"><h3>'+esc(head)+'</h3><p class="status" role="status">'+esc(billyStatus(kind,n,total,noun))+'</p>'+body+'</section>'
}
function billyPanels(kinds){
 if(!kinds||!kinds.length)return ''
 billyAsk()
 return kinds.map(billyPanel).join('')
}
function billyRepaint(){
 document.querySelectorAll('section.billy[data-billy]').forEach(el=>{
  const open=[...el.querySelectorAll('details')].map(x=>x.open)
  const tpl=document.createElement('template')
  tpl.innerHTML=billyPanel(el.dataset.billy)
  const fresh=tpl.content.firstElementChild
  fresh.querySelectorAll('details').forEach((x,i)=>{x.open=!!open[i]})
  el.replaceWith(fresh)
 })
}
function billyText(kinds){
 if(!kinds)return ''
 return kinds.map(k=>{
  const d=BILLY_SNAPSHOT,[what,arg]=k.split(':')
  if(what==='markets'){const w=arg.split(',').map(Number);return d.monopoly_markets.filter(m=>w.includes(m.id)).map(m=>m.name+' '+m.note+' '+d.monopoly_market_firms.filter(f=>f.market_id===m.id).map(f=>f.name).join(' ')).join(' ')}
  if(what==='lessons')return d.monopoly_lessons.filter(l=>l.kind===arg).map(l=>l.title+' '+l.body).join(' ')
  if(what==='readings')return d.monopoly_readings.filter(r=>(arg==='the-other-side')===(r.topic==='the-other-side')).map(r=>r.title+' '+r.authors+' '+r.summary).join(' ')
  return d.people_levers.map(l=>l.title+' '+l.line+' '+l.who_used_it).join(' ')
 }).join(' ')
}
