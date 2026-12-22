const num=i=>String(i+1).padStart(2,'0')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let motion=!reduced.matches&&!location.search.includes('still'),state,frame,hover=-1,moving=false
function view(hash){
 const m=hash.match(/^#group-(\d+)(?:-book-(\d+))?$/)
 const a=m?Number(m[1]):groups.length===1?0:-1,b=Number(m?.[2])
 const parent=groups[a],book=parent?.books[b]
 const kind=book?2:parent?1:0
 const rows=parent?parent.books.map((q,i)=>({title:q.title,n:Math.max(.6,q.findings.length),found:q.findings.length,color:(a+i)%palette.length,to:'#group-'+a+'-book-'+i})):
  groups.map((g,i)=>({title:g.title,n:g.n,color:i,to:'#group-'+i}))
 const v={kind,rows,parent,book,b,id:book?hash:groups.length===1||!parent?'#all':'#group-'+a,parentId:groups.length===1?'#all':'#group-'+a,
  title:book?.title||(groups.length===1?'Our principles':parent?.title)||'Explore the library',
  total:rows.reduce((s,r)=>s+r.n,0),
  hint:parent?'Choose a spine to open the principle.':'Choose a slice to pull it out.'}
 v.poses=layout({...v,kind:parent?1:0})
 return v
}
function noun(n){return n===1?'spread':'spreads'}
function count(r){return r.found===undefined?r.n+' '+noun(r.n):r.found?r.found+(r.found===1?' finding':' findings'):'no research yet'}
function paintInfo(){
 if(parent!==window)parent.postMessage({lib:'title',ref:location.hash,label:state.book?.title},'*')
 const v=state
 $('section').hidden=v.kind!==0
 $('home').hidden=$('back').hidden=v.kind===0||(v.kind===1&&groups.length===1)
 $('crumb').textContent=v.parent&&groups.length>1?' / '+v.parent.title:''
 if(v.book)return
 $('figure').textContent=v.kind?(groups.length===1?'Fig. 01 / Principles':'Fig. '+num(1+groups.indexOf(v.parent))+' / Books'):'Fig. 01 / Layers'
 $('title').textContent=v.title
 $('desc').textContent=v.kind?'Each book opens on one principle, with the research behind it on the facing page. Wider books hold more research.':'Open a layer to find the books inside. The thicker the layer, the more pages it holds.'
 $('type').textContent=v.kind?v.rows.length+(groups.length===1?' principles':' books'):groups.length+' groups'
 $('list').innerHTML=v.rows.map((r,i)=>`<button class="pick" style="--tag:${palette[r.color]}" data-i="${i}"><span class="num">${num(i)}</span><span>${r.title}</span><span>${count(r)}</span><span aria-hidden="true">↗︎</span></button>`).join('')
 if(v.kind===1&&groups.length===1)$('list').insertAdjacentHTML('beforeend','<h2 class="shelf2">The research books</h2><a class="pick shelf" href="../research-library/index.html'+location.search+'#all"><span class="num">→</span><span>Monopolies, Levers of Power, Lobbying Correlations, The Age of Automation and the rest</span><span>studies and records</span><span aria-hidden="true">↗︎</span></a>')
 $('read').textContent=v.hint
}
function mark(i){
 if(moving||i===hover)return
 hover=i
 const r=state.rows[i]
 $('read').textContent=!r?state.hint:r.title+' · '+count(r)
 document.querySelectorAll('[data-i]').forEach(b=>b.classList.toggle('over',+b.dataset.i===i))
}
function stop(){
 cancelAnimationFrame(frame)
 moving=false
 finishBook()
 if(state.book)return
 hover=-1
 document.querySelectorAll('.pick').forEach(b=>b.classList.remove('over'))
 $('read').textContent=state.hint
 render(state.poses,true)
}
function play(from,to,which,reverse=false){
 stop()
 if(!motion||!to.poses.length||(from&&!from.poses[which]))return
 const intro=!from,start=performance.now(),length=intro?900:reverse?880:1200
 moving=true
 $('read').textContent=intro?'Opening the collection':reverse?'Returning to '+state.title:'Opening '+state.title
 function step(now){
  const t=clamp((now-start)/length)
  if(t>=1){stop();return}
  if(intro){
   const k=ease(t),v=to.poses
   let off=-v.reduce((n,s)=>n+s.h,0)/2
   render(v.map(s=>{
    const start={...s,v:off+s.h/2,yaw:s.yaw-.28,scale:.88}
    off+=s.h
    return between(start,s,k)
   }),true,false)
  }else flight(from.poses,to.poses,which,reverse?1-t:t,reverse)
  frame=requestAnimationFrame(step)
 }
 step(start)
}
function navigate(hash,direction=1,selected=-1){
 if(parent!==window)parent.postMessage({lib:'depth',depth:history.state?.pos||0},'*')
 const was=state
 state=view(hash)
 if(innerWidth<=800)document.querySelector('.trail').scrollIntoView({block:'start'})
 paintInfo()
 if(state.book){
  pageIndex=Math.max(0,Math.min(state.book.n-1,Number(new URLSearchParams(location.search).get('page'))||0))
  openBook(false)
  return
 }
 if(was?.book&&state.id===was.parentId){
  openBook(true,was)
  return
 }
 if(direction<0){
  const i=state.rows.findIndex(r=>r.to===(was.book?was.parentId:was.id))
  if(i>=0)play(state,was,i,true)
  else play(null,state)
 }else if(selected>=0)play(was,state,selected)
 else play(null,state)
 $('panel').focus({preventScroll:true})
}
function openObject(i){
 const r=state.rows[i]
 if(!r||state.book)return
 history.pushState({pos:(history.state?.pos||0)+1,root:history.state?.root||state.id,depth:(history.state?.depth||0)+1,from:state.id,via:i},'',r.to)
 navigate(r.to,1,i)
}
const index=e=>Number(e.target.closest('[data-i]')?.dataset.i??-1)
for(const area of [drawing,$('list')]){
 area.onpointermove=e=>{if(e.pointerType==='mouse')mark(index(e))}
 area.onpointerleave=()=>mark(-1)
}
const model=$('model')
let press
model.onpointerdown=e=>{
 const i=index(e)
 if(i<0||e.button!==0||!e.isPrimary)return
 press={i,x:e.clientX,y:e.clientY,state,id:e.pointerId}
 model.setPointerCapture(e.pointerId)
}
model.onpointerup=e=>{
 if(press?.id!==e.pointerId)return
 const start=press
 press=null
 if(start.state===state&&Math.hypot(e.clientX-start.x,e.clientY-start.y)<12)openObject(start.i)
}
model.onpointercancel=()=>press=null
drawing.onclick=e=>{if(!e.detail)openObject(index(e))}
$('list').onclick=e=>{const a=e.target.closest('a.shelf');if(a){e.preventDefault();location.replace(a.href);return}openObject(index(e))}
$('list').onfocusin=e=>mark(index(e))
$('list').onfocusout=()=>mark(-1)
$('back').onclick=()=>{
 if(state.kind===1&&groups.length===1)return
 if(history.state?.depth)history.back()
 else if(state.kind){const target=state.kind===2?state.parentId:'#all';history.replaceState({depth:0,pos:history.state?.pos||0},'',target);navigate(target,-1)}
}
$('home').onclick=()=>{
 if(history.state?.depth&&history.state?.root==='#all')history.go(-history.state.depth)
 else{history.replaceState({depth:0,pos:history.state?.pos||0},'','#all');navigate('#all',-1)}
}
window.onpopstate=e=>{
 const via=e.state?.via
 if(e.state?.from===state.id&&state.rows[via]?.to===location.hash)navigate(location.hash,1,via)
 else navigate(location.hash,-1)
}
document.onkeydown=e=>{
 if(e.key==='Escape'&&parent===window)$('back').click()
 if(e.altKey||e.ctrlKey||e.metaKey||!state.book)return
 if(e.key==='ArrowRight')turn(1)
 if(e.key==='ArrowLeft')turn(-1)
}
function motionMode(enabled){
 motion=enabled
 $('motion').textContent=motion?'Motion on':'Motion off'
 $('motion').setAttribute('aria-pressed',motion)
 $('again').hidden=$('replay').hidden=!motion
 if(!motion)stop()
}
$('motion').onclick=()=>motionMode(!motion)
reduced.onchange=()=>motionMode(!reduced.matches)
$('replay').onclick=()=>{
 const from=history.state?.from
 if(from)play(view(from),state,history.state.via)
 else play(null,state)
}
history.scrollRestoration='manual'
materials()
state=view(location.hash)
paintInfo()
motionMode(motion)
if(state.book)openBook(false)
else play(null,state)

addEventListener('keydown',e=>{if(e.key==='Escape'&&parent!==window)parent.postMessage('close-library','*')})
