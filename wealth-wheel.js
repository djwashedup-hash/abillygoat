const WHEEL_BOOKS=[
 ['The Water Slide Protocol',3,'This is the main thing'],
 ['What we can do about it',3,'Nobody does this stuff alone'],
 ['Economics of Intelligence',1,'Literacy rates are going down'],
 ['Freedom and Dignity',3,'Regeneration is more fruitful than extraction'],
 ['The Case for Beauty',4,'Freedom to be creative'],
 ['Live Long and Prosper',3,'Make real life great again'],
 ['A New Social Contract',1,'Power should be democratic'],
 ['Live Long and Prosper',1,'There’s no excuse for that']
]
const WHEEL_SCREENS={numbers:[0],proud:[1,6],city:[0,1,2,3,4,5,6,7],campaign:[6,0],union:[6,1],billy:[0,6],receipt:[0],lookup:[0,6],brand:[0,6],pool:[0,7],twenty:[0,7],'parley-2':[1,4],'parley-3':[6],'parley-4':[1,6],'parley-5':[0]}
const WHEEL_FIELD=[['Ottawa’s Good Food Box, Canada','1-0'],['Québec’s collective kitchens, Canada','1-2'],['Québec’s collective kitchens, Canada','1-2'],['Community markets in Toronto, Canada','1-3'],['Community markets in Toronto, Canada','1-3'],['Ottawa’s Good Food Box, Canada','1-0'],['Québec’s collective kitchens, Canada','1-2'],['Fairview in Halifax, Canada','1-1']]
const WHEEL_SITES=[[0,6],[1,5],[6],[0,3],[0,4],[0],[6]]
const WHEEL_PLACES=[[6,1],[0],[1],[0,3],[2],[3,7],[0,1,2,3,4,5,6,7]]
const WHEEL_LIBRARY={'Human Potential':2,'Freedom and Dignity':6,'Live Long and Prosper':7,'Economics of Intelligence':2,'The Age of Automation':6,'Monopolies':0,'Levers of Power':6,'What most people want':6,'Lobbying Correlations':6,'Moving away':7,'A New Social Contract':6,'What we can do about it':1,'The Water Slide Protocol':0,'Climate Change':3,'The Case for Beauty':4}
const wheelThread=slices=>slices?`<div class="wthread" role="group" aria-label="On the Wealth Wheel"><span>On the Wealth Wheel</span>${slices.map(i=>`<a href="#wheel-${i}">${forms[i][0]}</a>`).join('')}</div>`:''
function topWheel(){
 const a=$('topwheel'),on=WHEEL_SCREENS[screen==='parley'?'parley-'+PW.stop:screen]||[]
 a.hidden=screen==='wheel'
 a.href='#wheel-'+(on[0]??0)
 const at=(t,r)=>(18+Math.sin(t)*r).toFixed(1)+' '+(18-Math.cos(t)*r).toFixed(1)
 a.innerHTML=`<svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">${forms.map((_,i)=>{const m=i*Math.PI/4,w=Math.PI/8-.05,r=14
  return `<path d="M${at(m-w,5)}L${at(m-w,r)}A${r} ${r} 0 0 1 ${at(m+w,r)}L${at(m+w,5)}Z" fill="${on.includes(i)?'#f4ce64':'none'}" stroke="currentColor" stroke-width="1"/>`}).join('')}</svg><span>Wealth Wheel</span>`
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#wheel-"]')
 if(a&&!a.closest('dialog')&&a.getAttribute('href')===location.hash)$('plate').scrollIntoView({block:'start'})
})
function wheelInLibrary(){
 const at=WHEEL_BOOKS.findIndex(([b,p])=>b===libNow.title&&p===libNow.page),i=at>=0?at:WHEEL_LIBRARY[libNow.title],a=$('readWheel')
 if(i===undefined){a.href='#wheel-0';a.textContent='Wealth Wheel';return}
 a.href='#wheel-'+i
 a.textContent='On the wheel: '+forms[i][0]
}
const WHEEL_KEYS=['financial','social','human','natural','cultural','spiritual','political','care']
const WHEEL_COUNTRY={USA:'United States',CAN:'Canada',JPN:'Japan',ISL:'Iceland',AUT:'Austria',FIN:'Finland',IND:'India',DNK:'Denmark',MEX:'Mexico',BRA:'Brazil',DEU:'Germany',ESP:'Spain',GBR:'United Kingdom',CHE:'Switzerland',LKA:'Sri Lanka',AUS:'Australia',PRT:'Portugal',VEN:'Venezuela',GRC:'Greece',CRI:'Costa Rica'}
const WHEEL_DATA={state:'idle',rows:[]}
async function wheelPlacesLoad(again=false){
 if(WHEEL_DATA.state!=='idle'&&!again)return
 WHEEL_DATA.state='loading'
 try{
  const rows=await liveTable('parallel_place_directions?select=wealth_key,why,source_url,verified_at,place:parallel_places(name,country,status,hidden_at)&verified_at=not.is.null&limit=500')
  if(!Array.isArray(rows))throw new Error('shape')
  WHEEL_DATA.rows=rows.filter(r=>r.place&&r.place.name&&r.why&&!r.place.hidden_at&&r.place.status==='running'&&liveSafe(r.source_url))
  WHEEL_DATA.state='found'
 }catch{WHEEL_DATA.state='failed'}
 if(screen==='wheel'&&$('wplaces'))$('wplaces').innerHTML=wheelPlaces()
}
function wheelPlaces(){
 const name=forms[sector][0]
 if(WHEEL_DATA.state==='failed')return `<h2>Who does this well</h2><p role="status">billy’s list of places could not load just now.</p>${realRetry('wheelRetry')}`
 if(WHEEL_DATA.state!=='found')return '<h2>Who does this well</h2><p role="status">Loading places from billy…</p>'
 const wiki=r=>/wikipedia\.org/.test(r.source_url)
 const rows=WHEEL_DATA.rows.filter(r=>r.wealth_key===WHEEL_KEYS[sector]).sort((a,b)=>wiki(a)-wiki(b)||a.place.name.localeCompare(b.place.name))
 if(!rows.length)return `<h2>Who does this well</h2><p>No place on record for ${name} yet.</p>`
 const li=r=>`<li><a href="${esc(liveSafe(r.source_url))}" target="_blank" rel="noopener noreferrer">${esc(r.place.name)}</a>${WHEEL_COUNTRY[r.place.country]?', '+WHEEL_COUNTRY[r.place.country]:''}. ${esc(r.why)}${liveDate(r.verified_at)?` <span class="sub">Checked ${esc(liveDate(r.verified_at))}.</span>`:''}</li>`
 return `<h2>Who does this well</h2><p class="sub">Real places, from <span class="lc">billy’s</span> records.</p><ul>${rows.slice(0,3).map(li).join('')}</ul>${rows.length>3?`<details><summary>${rows.length-3} more for ${name}</summary><ul>${rows.slice(3).map(li).join('')}</ul></details>`:''}`
}
const WHEEL_STORY={0:()=>`<h2>A city that kept more of its spending local</h2>
 <p>In Preston, England, a research group called CLES looked at what the big local institutions were buying. Over the five years since 2012/13, more of that spending stayed in the city.</p>
 <div class="wbars" role="img" aria-label="Share of that spending kept in Preston: 5% in 2012/13, 18.2% five years on">
 <span>2012/13</span><i style="width:${5/18.2*100}%"></i><b>5%</b><span>Five years on</span><i style="width:100%"></i><b>18.2%</b></div>
 <p class="sub">Share of that spending kept in Preston. “Over the five years since 2012/13, locally retained spend had increased within Preston from 5% to 18.2%”. <a href="https://cles.org.uk/community-wealth-building-in-preston/" target="_blank" rel="noopener noreferrer">CLES, community wealth building in Preston ↗︎</a>, read Dec 22, 2026.</p>`}
const wheelBridge=()=>`<h2>What could we do here?</h2><p>${sector?'':'It can start with one question: where does our money go? '}In <span class="lc">parley</span>, neighbours ask together.</p>${action('parley-0','Step into the neighbourhood')}`
document.addEventListener('click',e=>{
 if(e.target.closest('#wheelRetry')){wheelPlacesLoad(true);if($('wplaces'))$('wplaces').innerHTML=wheelPlaces()}
 const a=e.target.closest('#readWheel')
 if(a){e.preventDefault();leaveLibrary(a.getAttribute('href').slice(1))}
})
const JOIN_MS=900
let joinTimer
const joinButton=()=>`<g id="joinHold" role="button" tabindex="0" aria-label="${account.signedIn()?'You are signed in. Press and hold to see your account':'Join the Consumer Union. Press and hold'}">
 <circle cx="310" cy="255" r="44" class="joinface"/><circle cx="310" cy="255" r="40" class="joinring" pathLength="100"/>
 <g transform="translate(294 224) scale(.58)" fill="none" stroke="currentColor" stroke-width="9"><path d="M6 4V29A22 22 0 0 0 50 29V4M19 4V29A9 9 0 0 0 37 29V4"/></g>
 <text x="310" y="279" text-anchor="middle"${account.signedIn()?' style="font-size:12px"':''}>${account.signedIn()?'YOU’RE IN':'JOIN'}</text></g>`
const joinStop=()=>{clearTimeout(joinTimer);joinTimer=0;$('joinHold')?.classList.remove('holding')}
$('art').addEventListener('pointerdown',e=>{
 const b=e.target.closest('#joinHold')
 if(!b||!e.isPrimary||e.button!==0)return
 joinStop();b.classList.add('holding')
 joinTimer=setTimeout(()=>{joinStop();go('account')},JOIN_MS)
})
for(const end of ['pointerup','pointercancel','pointerleave'])$('art').addEventListener(end,()=>{
 if(!joinTimer)return
 joinStop();$('hint').textContent='Keep holding the middle until the ring closes.'
})
$('art').addEventListener('contextmenu',e=>{if(e.target.closest('#joinHold'))e.preventDefault()})
$('art').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('#joinHold')){e.preventDefault();go('account')}})
