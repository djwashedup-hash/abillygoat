const PWI={map:false,again:false,raf:0,timers:[],feed:0,writing:false,mine:[],shown:1,top:0}
const pwTown=()=>PARLEY.nodes.rows.find(x=>x.id===PARLEY.pick)?.name||'Your town'
const pwTag=()=>'#parleybybilly #'+pwTown().normalize('NFD').replace(/[^A-Za-z0-9]/g,'')
const PW_POSTS=[
 ['Made-up neighbour','neighbour.example','#60bea0','Found a set of keys by the library steps. They’re at the front desk.','just now',0,0,2],
 ['Made-up cook','cook.example','#f4ce64','Soup night is Thursday at the hall. Bring a bowl.','4m',2,1,6],
 ['Made-up town over','town.example','#739cea','We asked for a crosswalk by the school. It gets painted in spring.','20m',3,4,11,1],
 ['Made-up gardener','gardener.example','#ee906d','Does anyone have a ladder I could borrow on Saturday?','1h',1,0,3]
]
const pwFace=c=>`<svg class="pwi-face" viewBox="0 0 36 36" width="34" height="34" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="${c}" stroke="${ink}" stroke-width="1.6"/><circle cx="18" cy="14.5" r="6.2" fill="${paper}" stroke="${ink}" stroke-width="1.6"/><path d="M7.5 31a10.6 9 0 0 1 21 0" fill="${paper}" stroke="${ink}" stroke-width="1.6"/></svg>`
const pwCount=(n,a,b)=>n+' '+(n===1?a:b)
const pwCounts=(r,s,l)=>`${pwCount(r,'reply','replies')} · ${pwCount(s,'share','shares')} · ${pwCount(l,'like','likes')}`
const pwPostLi=([who,at,c,words,when,r,s,l],cls='')=>`<li class="${cls}"><div class="pwi-post">${pwFace(c)}<div><p class="pwi-who"><b>${who}</b> <span>@${at} · ${when}</span></p><p>${words}</p><p class="pwi-counts">${pwCounts(r,s,l)}</p></div></div></li>`
const pwMine=(m,cls='')=>pwPostLi(['You','you.example','#b7a5d5',esc(m.words)+` <span class="pwi-tag">${esc(m.tag)}</span>`,'just now',...m.n],cls+' pwi-own')
const pwOwn=()=>PWI.mine.filter(m=>PWI.feed||m.tag===pwTag())
const pwFeed=()=>{const all=PW_POSTS.filter(p=>PWI.feed||!p[8]);return pwOwn().map(m=>pwMine(m)).join('')+all.slice(Math.max(0,all.length-PWI.shown)).map(p=>pwPostLi(p)).join('')}
const PW_TABS=[[0,'Neighbour­hoods','M8 1.5a5 5 0 0 0-5 5c0 4 5 8.5 5 8.5s5-4.5 5-8.5a5 5 0 0 0-5-5zM8 5v3'],[2,'Villages','M1 8 8 2l7 6M3 7v7h10V7'],[3,'Town hall','M2 6 8 2l6 4zM3 14h10M4 6v8M8 6v8M12 6v8'],[6,'Social','M2 3h12v8H7l-3 3v-3H2z']]
const pwWrite=()=>`<div class="pwi-compose"><p class="pwi-title">Write a post</p><label for="pwi-text">What do your neighbours need to know?</label>
 <textarea id="pwi-text" rows="4" maxlength="200">Who wants to start a tool library with me?</textarea><p class="pwi-small">Added at the end: ${esc(pwTag())}</p>
 <div class="pwi-two"><button type="button" id="pwi-cancel">Cancel</button><button type="button" class="pwi-write" id="pwi-post">Post</button></div><p class="pwi-small" id="pwi-said" role="status">Try it. Only you see it, and nothing is sent.</p></div>`
function pwPhone(){
 const town=esc(pwTown())
 return `<div class="pwi-phone" role="group" aria-label="A drawing of parley’s Social tab, with example posts"><div class="pwi-screen">${PWI.writing?pwWrite():`
  <p class="pwi-title">Social</p><p class="pwi-small">${town}</p>
  <p class="pwi-sky">Signed in to <b>Bluesky</b> as @you.example</p>
  <div class="pwi-chips">${[town,'Everyone on parley'].map((t,k)=>`<button type="button" id="pwi-feed-${k}" data-pwi-feed="${k}" aria-pressed="${PWI.feed===k}">${t}</button>`).join('')}</div>
  <button type="button" class="pwi-write" id="pwi-write">Write a post</button>
  <ul id="pwi-list" aria-label="Example posts">${pwFeed()}</ul>`}</div>
  <div class="pwi-tabs" role="group" aria-label="The app’s four tabs">${PW_TABS.map(([i,name,d])=>`<button type="button" ${i===6?'aria-current="true"':`data-stop="${i}"`}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d}"/></svg><span>${name}</span></button>`).join('')}</div></div>`
}
const pwMini=(x,y)=>`<g class="pw-mini" transform="translate(${x} ${y})"><rect width="37.2" height="60" rx="5" fill="${paper}" stroke="${ink}" stroke-width="1.5"/>${textAt(12,11,'Social',7,'middle',ink,'Book')}<rect x="3.6" y="14" width="30" height="4.6" fill="#8fc4ef" stroke="${ink}" stroke-width=".5"/><rect x="3.6" y="21" width="30" height="5" rx="1" fill="#f4ce64" stroke="${ink}" stroke-width=".7"/>${[['#60bea0',32],['#ee906d',42]].map(([c,h])=>`<circle cx="7" cy="${h}" r="3" fill="${c}" stroke="${ink}" stroke-width=".7"/><path d="M12.500 ${h-2}h17M12.500 ${h+1.500}h12" stroke="${ink}" stroke-width=".9" fill="none"/>`).join('')}<path d="M0 50.500h37.200" stroke="${ink}" stroke-width=".9"/>${[6,14.500,23,31.200].map((q,k)=>`<circle cx="${q}" cy="55" r="1.900" fill="${k===3?'#f4ce64':'none'}" stroke="${ink}" stroke-width=".7"/>`).join('')}</g>`
const PWIN={
 6:{eye:[516,231.6],tall:60,lie:[1,-.39,0,1],html:pwPhone,hint:'An example of the Social tab. Neighbours and posts are made up.',arrive:pwArrive}
}
const pwInside=()=>!!PWIN[PW.stop]&&!PWI.map
function pwCam(t){
 const it=PWIN[PW.stop],cam=$('pwCam'),box=$('pwIn'),thing=box?.querySelector('.pwi-stage').firstElementChild
 if(!it||!cam||!thing)return
 const w=box.clientWidth,h=box.clientHeight,k=Math.min(w/620,h/510),ox=(w-620*k)/2,oy=(h-510*k)/2
 const cx=thing.offsetLeft+thing.offsetWidth/2,cy=thing.offsetTop+thing.offsetHeight/2,full=thing.offsetHeight/(it.tall*k)
 const e=ease(t),s=Math.exp(Math.log(full)*e),turn=ease(clamp((t-.3)/.7)),x=mix(ox+it.eye[0]*k,cx,e),y=mix(oy+it.eye[1]*k,cy,e)
 const [a,b,c,d]=it.lie,D=a*d-b*c,N=[mix(1,d/D,turn),mix(0,-b/D,turn),mix(0,-c/D,turn),mix(1,a/D,turn)]
 cam.setAttribute('transform',`translate(${(x-ox)/k} ${(y-oy)/k}) matrix(${N.map(v=>v*s)} 0 0) translate(${-it.eye[0]} ${-it.eye[1]})`)
 it.during?.(t)
 const r=s/full
 thing.style.transform=t<1?`translate(${x-cx}px,${y-cy}px) matrix(${[N[0]*a+N[2]*b,N[1]*a+N[3]*b,N[0]*c+N[2]*d,N[1]*c+N[3]*d].map(v=>v*r)},0,0)`:''
}
function pwEnter(from){
 cancelAnimationFrame(PWI.raf);PWI.timers.forEach(clearTimeout);PWI.timers=[]
 const it=PWIN[PW.stop],svg=art.querySelector('svg.pw'),drawing=$('drawing')
 if(from!==PW.stop)PWI.map=false
 art.classList.toggle('pwin',pwInside())
 for(const n in PWIN)art.classList.toggle('pwin-'+n,pwInside()&&+n===PW.stop)
 if(!it||PWI.map||!svg)return
 const again=PWI.again,still=from===PW.stop&&!again||!pwMotion()
 PWI.again=false
 if(!still)PWI.shown=1
 drawing.innerHTML=`<g id="pwCam">${drawing.innerHTML}</g>`
 art.insertAdjacentHTML('beforeend',`<div id="pwIn"><div class="pwi-stage">${it.html()}</div><button type="button" class="pwi-out" id="pwi-out">← Back to the map</button></div>`)
 $('hint').textContent=it.hint
 it.ready?.()
 if(still){pwCam(1);it.arrive?.();return}
 pwRoll(0,1,1200,()=>it.arrive?.())
}
function pwRoll(a,b,time,then){
 const begin=performance.now()
 pwCam(a)
 const step=now=>{
  if(!$('pwCam'))return
  const t=clamp((now-begin)/time)
  pwCam(mix(a,b,t))
  if(t<1)PWI.raf=requestAnimationFrame(step);else then?.()
 }
 PWI.raf=requestAnimationFrame(step)
}
addEventListener('resize',()=>{if($('pwCam'))pwCam(1)})
narrow.addEventListener('change',()=>{if($('pwCam')&&PWIN[PW.stop].ready){pwRedo();PWIN[PW.stop].ready()}})
function pwOut(){
 cancelAnimationFrame(PWI.raf);PWI.timers.forEach(clearTimeout);PWI.timers=[]
 $('pwi-out').hidden=true
 const done=()=>{PWI.map=true;PWI.writing=false;render(false);$('pw-stop-'+PW.stop)?.focus({preventScroll:true});$('spoken').textContent='The map of the neighbourhood.'}
 if(pwMotion())pwRoll(1,0,700,done);else done()
}
const pwLater=(f,ms)=>PWI.timers.push(setTimeout(f,ms))
function pwArrive(){
 const all=()=>PW_POSTS.filter(p=>PWI.feed||!p[8])
 if(!pwMotion()){PWI.shown=9;pwRedo();return}
 const next=()=>{
  const list=$('pwi-list'),a=all()
  if(PWI.shown>=a.length)return
  PWI.shown++
  if(list){const own=pwOwn().length,at=list.children[own],li=document.createElement('template');li.innerHTML=pwPostLi(a[a.length-PWI.shown],'pwi-new');list.insertBefore(li.content,at||null)}
  pwLater(next,1700)
 }
 pwLater(next,700)
}
function pwPost(){
 const words=$('pwi-text').value.trim()
 if(!words){$('pwi-said').textContent='Type something first.';return}
 const m={words,tag:pwTag(),n:[0,0,0]}
 PWI.mine.unshift(m);PWI.writing=false;pwRedo('pwi-write')
 const li=$('pwi-list').firstElementChild
 if(pwMotion())li.classList.add('pwi-new')
 art.querySelector('.pwi-screen').scrollTop=0
 $('spoken').textContent='Your example post is at the top of the feed.'
 const grow=n=>{m.n=n;const c=$('pwi-list')?.children[pwOwn().includes(m)?pwOwn().indexOf(m):1e3]?.querySelector('.pwi-counts');if(c){c.textContent=pwCounts(...n);if(pwMotion()){c.classList.remove('pwi-bump');void c.offsetWidth;c.classList.add('pwi-bump')}}}
 if(pwMotion()){pwLater(()=>grow([0,0,1]),1500);pwLater(()=>grow([1,0,2]),2700);pwLater(()=>grow([1,1,4]),4000)}else grow([1,1,4])
}
document.addEventListener('click',e=>{
 if(screen!=='parley'||!$('pwIn'))return
 const id=e.target.closest('button')?.id,feed=e.target.closest('[data-pwi-feed]')
 if(id==='pwi-out')pwOut()
 else if(id==='pwi-write'){PWI.writing=true;pwRedo('pwi-text');$('pwi-text').select()}
 else if(id==='pwi-cancel'){PWI.writing=false;pwRedo('pwi-write')}
 else if(id==='pwi-post')pwPost()
 else if(feed){PWI.feed=+feed.dataset.pwiFeed;PWI.shown=9;pwRedo('pwi-feed-'+PWI.feed)}
})
function pwRedo(id){
 const s=art.querySelector('.pwi-stage')
 if(!s)return
 s.innerHTML=PWIN[PW.stop].html()
 if(id)$(id)?.focus({preventScroll:true})
}
