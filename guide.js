let sector=0,screen,tried=Array(8).fill(null) // the visitor's own grades, kept in this tab; null is not set
const STORE='interactive-guide-dec19-v1'
const panel=$('panel'),art=$('art'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const go=hash=>{if(location.hash==='#'+hash)render(false);else location.hash=hash}
const money=n=>'$'+Number(n).toLocaleString('en-CA',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})
const action=(hash,label,tone='')=>`<a class="next ${tone}" href="#${hash}">${label}<span aria-hidden="true">→</span></a>`
const read=(ref,label)=>`<button class="under" data-read="${ref}">${label} ↗︎</button>`
const GONE={practice:'union',case:'union',talk:'union',compare:'union',results:'union',mine:'union',pledge:'union',review:'union',
 signin:'account',call:'campaign',basket:'billy',gaps:'billy',neighbourhood:'billy',gap:'parley-0',coffee:'parley-0',proposals:'parley-0',plan:'wheel'}
function goneTo(hash){
 const [mode,n]=String(hash).split('-')
 if(!Object.hasOwn(GONE,mode))return null
 return GONE[mode]==='wheel'?'wheel-'+(forms[n]?Number(n):0):GONE[mode]
}
function persist(){
 updateBadge()
 try{sessionStorage.setItem(STORE,JSON.stringify({notebook,tried}))}catch{$("spoken").textContent="This browser could not save your choices. Keep this tab open."}
}
function restore(){
 try{
  const s=JSON.parse(sessionStorage.getItem(STORE))
  if(!s)return
  notebook={...startBook(),...s.notebook}
  if(Array.isArray(s.tried)&&s.tried.length===8)tried=s.tried.map(n=>Number.isInteger(n)&&n>=0&&n<=100?n:null)
  notebook.following=(Array.isArray(notebook.following)?notebook.following:[]).filter(x=>x&&typeof x.route==='string'&&!goneTo(x.route))
   .map(x=>x.route.startsWith('book:principles')&&x.label?{...x,route:'book:pr:'+x.label}:x)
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
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
const lcNames=h=>String(h).replace(/\b(billy|parley)\b/g,'<span class="lc">$1</span>')
function wheelRows(){
 const [book,page,title]=WHEEL_BOOKS[sector],[place,report]=WHEEL_FIELD[sector],month=REAL.month.c
 const row=(n,kind,label,target,at)=>`<${target.startsWith('#')?'a href="'+target+'"':'button data-read="'+esc(target)+'"'+(at===undefined?'':' data-page="'+at+'"')} class="row">
 <span class="num">${n}</span><span class="grow"><small>${kind}</small><b>${label}</b></span><span aria-hidden="true">↗︎</span></${target.startsWith('#')?'a':'button'}>`
 return row('01','Our Principles · '+book,title,'lib:'+book,page)+row('02','Field report',place,report)+row('03','This month’s boycott',month?esc(month.company_name):'See who and why','#campaign')
}
function wheelPage(){
 PW.stop=PW.shown=1
 wheelPlacesLoad()
 if(!account.signedIn()||MYW.state!=='found'||MYW.who!==account.id())mywLoad();else mywReasons()
 if(REAL.month.state==='idle')realMonth()
 show('03   /   parley',wheel(),'Drag a slice to grade it, or press and hold the middle to join the Union.',
 `${pwHeading()}${pwStops(1)}
 <section class="pw-detail" id="pw-detail" aria-label="Stop ${pwAt(1)+1} of ${PW_NAMES.length}">
 <p class="pw-where">Real places</p><h2 id="pw-title" tabindex="-1">${forms[sector][1]}</h2>
 <div class="line"><select id="sector" aria-label="Choose a slice">${forms.map(([name],i)=>`<option value="${i}" ${i===sector?'selected':''}>${num(i+1)} · ${name}</option>`).join('')}</select></div>
 <div id="wtry">${wheelTry()}</div>
 <div id="wmoney">${moneyWheel()}</div>
 <div id="wstory">${WHEEL_STORY[sector]?.()||''}</div>
 <div id="wplaces">${wheelPlaces()}</div>
 <div id="wbridge">${wheelBridge()}</div>
 <div class="rows" id="wrows">${wheelRows()}</div>
 <div id="wreal">${wheelReal()}</div>
 <details class="wapp" open><summary>How it works in the app</summary>${pwStop(1).replace(' id="pw-title" tabindex="-1"','')}</details>
 </section>${pwPager(1)}`,'wheel')
 pwShowStop()
}
const TABS=['start','city','billy','parley','guide','updates']
let trail=[]
const screenOf=hash=>hash.split('-')[0].replace(/^wheel$/,'parley')
function backTo(prev){
 const here=trail.findIndex(h=>screenOf(h)===screenOf(screen)),before=trail.slice(0,here<0?trail.length:here)
 return (screen!=='campaign'&&before.find(h=>screenOf(h)===screenOf(prev)))||before.at(-1)||prev
}
function stepOn(){
 const hash=location.hash.slice(1)||'start',at=trail.findIndex(h=>screenOf(h)===screenOf(screen))
 trail=TABS.includes(screen)?[hash]:[...trail.slice(0,at<0?trail.length:at),hash]
 try{sessionStorage.setItem(STORE+'-trail',JSON.stringify(trail))}catch{}
}
function render(focus=true,from=null){
 if(location.hash==='#parley'&&screen!=='place')PW.stop=0
 if(location.hash==='#parley-1'||location.hash==='#parley'&&PW.stop===1)history.replaceState(history.state,'','#wheel-'+sector)
 const moved=goneTo(location.hash.slice(1))
 if(moved)history.replaceState(history.state,'','#'+moved)
 let [mode,n]=(location.hash.slice(1)||'start').split('-')
 if(mode==='live'){history.replaceState(null,'','#union');mode='union'}
 let i=Number(n)
 if(!Number.isInteger(i)||!forms[i])i=0
 if(mode==='controls')return
 if(mode==='wheel')sector=i
 if(photoURL){URL.revokeObjectURL(photoURL);photoURL=""}
 const routes={
  start:['Welcome','',landingPage],
  union:['Ballot','city',livePage],
  wheel:['parley','city',wheelPage],
  account:['Your billy account','union',accountPage],...extraRoutes(i)
 }
 if(mode==='site'||mode==='place'){
  screen=mode
  landingToggle(false)
  roomWindow.open(screen==='place',i%7,from)
  accountLabel()
  stepOn()
  return
 }
 roomWindow.dispose()
 screen=Object.hasOwn(routes,mode)?mode:'city'
 landingToggle(screen==='start')
 const [label,parent,paint]=routes[screen]
 const prev=parent&&backTo(parent)
 $('crumb').innerHTML=lcNames(esc(label))
 $('back').hidden=!prev
 $('back').textContent='← '+({union:'Ballot',wheel:'Wheel',billy:'billy'}[prev.split('-')[0]]||'Back')
 $('back').onclick=()=>go(prev)
 $('home').removeAttribute('aria-current')
 $('parley').removeAttribute('aria-current')
 $('billy').removeAttribute('aria-current')
 $(screen==='wheel'?'parley':screen==='billy'?'billy':'home').setAttribute('aria-current','page')
 $('footwheel').href='#wheel-'+sector
 panel.dataset.page=screen==='wheel'?'parley':screen
 panel.classList.toggle('onwheel',screen==='wheel')
 document.title=label+' · Parallel Systems'
 paint()
 decorate()
 topWheel()
 stepOn()
 accountLabel()
 persist()
 if(focus){
  (screen==='start'?$('landing').querySelector('h1'):panel).focus({preventScroll:true})
  if(screen==='twenty'&&document.activeElement!==panel){const h=panel.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}
  window.scrollTo(0,0)
 }
}
function clearAll(){
 notebook=startBook();lookup=featureQuery=""
 sector=0;tried=Array(8).fill(null)
 pwForget()
}
const accountLabel=()=>{$('acct').textContent=account.signedIn()?'Your billy account':'Sign in'}
function chooseSlice(i){
 if(i===sector&&screen==='wheel')return
 history.replaceState(null,'','#wheel-'+i)
 render(false)
}
const myGrade=i=>{const k=WHEEL_KEYS[i],n=gradingReal()?MYW.draft[k]??MYW.ring.mine?.[k]:null;return Number.isInteger(n)?n:tried[i]}
const gradingReal=()=>account.signedIn()&&MYW.state==='found'&&MYW.who===account.id()&&!!MYW.ring?.checked_in
const gradeWord=i=>myGrade(i)===null?'Not set yet':mywWord(myGrade(i))
function wheelTry(){
 if(gradingReal())return '<p class="sub">Drag the slice, then save your grade below.</p>'
 return `<label for="range">Your grade for ${forms[sector][0]}: <output id="rating" for="range">${gradeWord(sector)}</output></label>
 <input type="range" id="range" min="0" max="100" value="${myGrade(sector)??50}" aria-valuetext="${gradeWord(sector)}">
 <p class="sub">How is your neighbourhood doing? Only you can see this. ${account.signedIn()?'':'<a href="#account">Sign in</a> to save it.'}</p>`
}
function setGrade(n){
 n=Math.round(clamp(n/100)*100)
 if(gradingReal())MYW.draft[mywKey()]=n;else tried[sector]=n
 $('drawing').innerHTML=wheel()
 for(const [box,out] of [['range','rating'],['mywGrade','mywWord']])if($(box)){$(box).value=n;$(box).setAttribute('aria-valuetext',mywWord(n));$(out).textContent=mywWord(n)}
}
let drag
art.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||screen!=='wheel')return
 const g=e.target.closest('[data-sector]')
 if(!g)return
 chooseSlice(Number(g.dataset.sector))
 art.setPointerCapture(e.pointerId)
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,on:false}
}
art.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId||screen!=='wheel')return
 if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 drag.on=true
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(art.querySelector('svg').getScreenCTM().inverse())
 setGrade((Math.hypot(p.x-310,p.y-255)-68)/1.25)
}
art.ondragstart=e=>e.preventDefault()
art.onlostpointercapture=()=>{if(drag?.on)persist();drag=null}
art.onclick=e=>{
 const slice=e.target.closest('[data-sector],[data-form]')
 if(slice){chooseSlice(Number(slice.dataset.sector??slice.dataset.form));return}
 const g=e.target.closest('[data-route],[data-i],[data-floor]')
 if(!g){if(screen==='site'||screen==='place')go(screen==='site'?'city':'parley');return}
 const d=g.dataset
 if(d.route)go(d.route)
 else if(d.floor!==undefined)towerPick(Number(d.floor))
 else go('guide'+d.i)
}
panel.oninput=e=>{if(e.target.id==='range'){setGrade(Number(e.target.value));persist()}}
panel.onchange=e=>{
 if(e.target.id==='sector'){
  chooseSlice(Number(e.target.value))
  $('sector').focus({preventScroll:true})
 }
}
document.addEventListener('click',e=>{
 const look=e.target.closest('[data-look]')
 if(look)lookup=look.dataset.look
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.read)openLibrary(b.dataset.read,Number(b.dataset.page)||0)
 if(b.id==='acct'){if(screen==='account'&&!account.signedIn())panel.querySelector('input')?.focus();else go('account')}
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
 frame.title='Our Principles'
 $('bookFollow').hidden=true
 $('readWheel').href='#wheel-0';$('readWheel').textContent='Wealth Wheel'
 $('bookSaved').replaceChildren()
 libNow.title='';libNow.page=0
 $('nav').classList.remove('open')
 $('menu').setAttribute('aria-expanded','false')
 libWhere=''
 frame.src=libraryAddress(ref,page)
 $('bookSpace').replaceChildren(frame)
 if(!$('reader').open)libOpener=location.hash.slice(1)||'start'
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
document.querySelector('.skip').onclick=e=>{e.preventDefault();(screen==='start'?$('landing').querySelector('h1'):panel).focus()}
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
 if($('cg-card'))cgRun()
}
$('motion').onclick=()=>setMotion(!motion)
reduced.onchange=()=>setMotion(!reduced.matches)
setMotion(!reduced.matches)
history.scrollRestoration='manual'
setupField()
try{const t=JSON.parse(sessionStorage.getItem(STORE+'-trail'));if(Array.isArray(t)&&t.at(-1)===location.hash.slice(1)&&!t.some(goneTo))trail=t.map(String)}catch{}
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

