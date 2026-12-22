let pageIndex=0,originButton
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
function finishBook(){
 $('carry').setAttribute('hidden','')
 $('reader').hidden=!state.book
 $('desk').hidden=!!state.book
 $('desk').style.opacity=$('spread').style.opacity=''
 $('board').style.transform=''
 $('spread').querySelectorAll('.turning').forEach(p=>p.remove())
}
function openBook(reverse,v=state){
 stop()
 setPages(v)
 $('desk').hidden=false
 $('reader').hidden=true
 render(v.poses,true)
 const matrix=model.getScreenCTM(),origin=$('workspace').getBoundingClientRect()
 $('desk').hidden=true
 $('reader').hidden=false
 const rect=$('right').getBoundingClientRect()
 const end={x:rect.left-origin.left+rect.width/2,y:rect.top-origin.top+rect.height/2}
 const pose=v.poses[v.b],p=camera(pose)(0,0,0)
 const start={...pose,x:p[0]*matrix.a+matrix.e-origin.left,y:p[1]*matrix.d+matrix.f-origin.top,v:0,scale:matrix.a}
 const goal={...start,...end,w:rect.height,h:12,d:rect.width,yaw:-Math.PI/2,pitch:0,scale:1,decor:0}
 const out={...start,x:start.x-42,y:start.y+20,scale:start.scale*1.12}
 const done=()=>{
  stop()
  if(reverse)(originButton?.isConnected?originButton:$('list').children[v.b])?.focus()
  else $('chapter').focus({preventScroll:true})
 }
 if(!motion){done();return}
 moving=true
 const begin=performance.now()
 function animate(now){
  const progress=clamp((now-begin)/(reverse?900:1450))
  if(progress>=1){done();return}
  const t=reverse?1-progress:progress
  const lift=ease(t/.24),rotate=ease((t-.18)/.38),open=ease((t-.59)/.41)
  const transfer=ease((t-.50)/.07)
  $('desk').hidden=t>=.24
  $('desk').style.opacity=1-lift
  $('reader').hidden=t<.24
  $('spread').style.opacity=transfer
  $('board').style.transform='rotateY('+(-180*open)+'deg)'
  $('carry').toggleAttribute('hidden',transfer===1)
  if(transfer<1){
   const s=between(between(start,out,lift),goal,rotate)
   s.y-=Math.sin(rotate*Math.PI)*40
   $('carry').style.opacity=1-transfer
   $('carry').innerHTML=box(s,false,false)
  }
  frame=requestAnimationFrame(animate)
 }
 animate(begin)
}
const squareAt=(k,rows,cls)=>'<rect'+(cls?' class="'+cls+'"':'')+' x="'+(Math.floor(k/rows)*11+.5)+'" y="'+(k%rows*11+.5)+'" width="9" height="9"/>'
function marketSquares(label,firms){
 const tone=i=>/^All other/i.test(firms[i][0])?'o':Math.min(i,5)
 const owner=firms.flatMap(([,share],i)=>Array(Math.round(share)).fill(tone(i)))
 const alt=label+': '+firms.map(([name,share])=>name+' '+share+'%').join(', ')+'.'
 return '<figure class="squares"><figcaption>'+esc(label)+'</figcaption><svg viewBox="0 0 220 55" role="img" aria-label="'+esc(alt)+'">'+
 Array.from({length:100},(_,k)=>squareAt(k,5,k<owner.length?'s'+owner[k]:'')).join('')+'</svg><p class="math">Each square is 1 in 100.</p><ul class="shareKey">'+
 firms.map(([name,share],i)=>'<li><i class="s'+tone(i)+'"></i><span>'+esc(name)+'</span><b>'+share+'%</b></li>').join('')+
 (owner.length<100?'<li><i></i><span>The rest</span></li>':'')+'</ul></figure>'
}
function scaleSquares([label,,bars],{per,math}){
 return '<figure class="squares"><figcaption>'+esc(label)+'</figcaption>'+bars.map(([name,value,text])=>{
  const n=Math.max(1,Math.round(value/per))
  return '<div class="scale"><p><span>'+esc(name)+'</span><b>'+esc(text)+'</b></p><svg viewBox="0 0 462 55" aria-hidden="true">'+Array.from({length:n},(_,k)=>squareAt(k,5,'s0')).join('')+'</svg></div>'
 }).join('')+'<p class="math">'+esc(math)+'</p></figure>'
}
function chartHTML([label,max,bars]){
 const stacked=bars.some(([key,,value])=>String(key).length>4||String(value).length>11)
 const wide=bars.some(([key])=>String(key).length>14)
 return '<figure class="bars'+(stacked?' stacked':'')+(wide?' wide':'')+'"><figcaption>'+esc(label)+'</figcaption>'+bars.map(([year,value,text])=>
 '<div class="barrow"><span>'+esc(year)+'</span><span class="track" aria-hidden="true"><i style="width:'+100*value/max+'%"></i></span><b>'+esc(text)+'</b></div>').join('')+'</figure>'
}
function pictureHTML({kind,label,alt,math,weeks,parts,strips}){
 const draw=kind==='week'?'<div class="weeks">'+weeks.map(([name,free,years])=>
  '<div class="week"><b>'+esc(name)+'</b><span>'+free+' hours a week free</span><svg viewBox="0 0 262 75" aria-hidden="true">'+
  Array.from({length:168},(_,i)=>'<rect'+(i<free?' class="on"':'')+' x="'+(i%24*11+.5)+'" y="'+(Math.floor(i/24)*11+.5)+'" width="8" height="8"/>').join('')+
  '</svg><span class="years">'+esc(years)+'</span></div>').join('')+'</div>'
 :strips.map(([year,...shares])=>'<div class="shares"><b>'+esc(year)+'</b><div class="strip">'+shares.map(n=>'<i style="width:'+n+'%"></i>').join('')+
  '</div><div class="parts">'+shares.map((n,i)=>'<span>'+esc(parts[i])+' <b>'+n+'%</b></span>').join('')+'</div></div>').join('')
 return '<figure class="picture">'+(label?'<figcaption>'+esc(label)+'</figcaption>':'')+'<div role="img" aria-label="'+esc(alt)+'">'+draw+'</div><p class="math">'+esc(math)+'</p></figure>'
}
function findingHTML(id){
 const f=records[id]
 const links=(f.links||[]).map(([name,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'" aria-label="'+esc(name+' · '+f.cite)+' (opens a new tab)">'+esc(name)+' ↗︎</a>').join('')
 return '<section class="finding"><p class="claim">'+esc(f.claim.replace(/^(Cuts against|Against this): /,''))+'</p>'+
 (drawingHTML(id)||(f.chart?(f.squares==='share'?marketSquares(f.chart[0],f.chart[2]):f.squares?scaleSquares(f.chart,f.squares):chartHTML(f.chart)):''))+(f.picture?pictureHTML(f.picture):'')+(f.limit?'<aside>'+esc(f.limit.replace(/^Nearby, not a test\. ?/,''))+'</aside>':'')+
 (f.against?'<p class="against"><b>The other side.</b> '+esc(f.against)+'</p>':'')+
 (f.quote?'<details class="quote"><summary>What the source says</summary><p>'+esc(f.quote)+'</p></details>':'')+
 '<p class="src">'+esc(f.cite)+'</p><div class="links">'+links+'</div></section>'
}
function setPages(v){
 const {book,b}=v
 const {question,copy,ids,billy,sort}=book.pages[pageIndex]
 const intro='<h2>'+esc(question)+'</h2>'+copy.split('\n').map(p=>'<p>'+esc(p)+'</p>').join('')
 const drawn=ids.filter(id=>records[id].picture||records[id].chart||drawingHTML(id)),backs=id=>!/^(Cuts against|Against this)/.test(records[id].claim)
 const first=sort?ids[0]:drawn.find(backs)||ids[0]
 const shown=sort?ids.slice(0,sort.open):[first,...drawn.filter(id=>id!==first)].slice(0,3).filter(Boolean)
 const against=sort?.against?ids.slice(-sort.against):[],others=ids.filter(id=>!shown.includes(id)&&!against.includes(id))
 const list=(name,some)=>some.length?'<details class="related"'+(matchesExtra(some)?' open':'')+'><summary>'+name+' ('+some.length+')</summary>'+some.map(findingHTML).join('')+'</details>':''
 const evidence=shown.map(findingHTML).join('')
 const extra=list(sort?'More research':'More on this question',others)+list('Research that points the other way',against)
 $('reader').style.setProperty('--cloth',palette[v.rows[b].color])
 $('cover').querySelector('strong').textContent=book.title
 $('cover').querySelector('span').textContent=num(b)
 $('series').textContent=num(b)+' / '+book.title
 $('words').innerHTML=intro
 $('words').classList.toggle('long',copy.length>400)
 $('caption').textContent='Research Library'
 $('running').textContent=book.title
 $('chapter').innerHTML='<div class="mwords">'+intro+'</div><small class="side">'+(first==='Ship'||first==='Stock'?'One forecast':'The evidence')+'</small>'+(billy&&billy[0].startsWith('markets')?billyPanels(billy)+evidence:evidence+billyPanels(billy))+extra
 $('verso').textContent=(pageIndex+1)+' / '+book.n
 $('number').textContent=(pageIndex+1)+' / '+book.n
 $('range').textContent=(pageIndex+1)+' of '+book.n
 $('contents').replaceChildren(...book.pages.map((p,i)=>new Option((i+1)+'. '+p.question,i)))
 $('contents').value=pageIndex
 $('prev').disabled=pageIndex===0
 $('next').textContent=pageIndex+1<book.n?'Next page →':b+1<books.length?'Next book →':'All books'
 $('next').title=pageIndex+1<book.n?book.pages[pageIndex+1].question:books[b+1]?.title||'All books'
}
function leafFace(id,side){
 const face=$(id).cloneNode(true)
 face.removeAttribute('id')
 face.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 face.className='page '+side+(id==='left'?' paper-left':'')
 return face
}
function goTo(n,animate){
 const v=state
 if(!v.book||n<0||n>=v.book.n||n===pageIndex)return
 stop()
 const forward=n>pageIndex, phone=matchMedia('(max-width:800px)').matches
 const movingPage=motion&&animate
 const held=movingPage&&!phone?leafFace(forward?'left':'right','held'):null
 const old=movingPage?leafFace(phone||forward?'right':'left','frontside'):null
 pageIndex=n
 history.replaceState({...history.state,page:n},'')
 setPages(v)
 if(movingPage){
  const leaf=document.createElement('div')
  leaf.inert=true
  leaf.className='turning '+(forward?'forward':'backward')
  if(phone)leaf.append(forward?old:leafFace('right','frontside'))
  else leaf.append(old,leafFace(forward?'left':'right','backside'))
  if(held){
   held.classList.add('turning',forward?'backward':'forward')
   held.inert=true
   $('spread').append(held)
  }
  $('spread').append(leaf)
  const from=phone&&!forward?-104:0
  const to=phone?(forward?-104:0):(forward?-180:180)
  const angle=x=>({transform:'rotateY('+x+'deg)'})
  const animation=leaf.animate([angle(from),angle(to)],{duration:phone?400:590,easing:'cubic-bezier(.35,0,.18,1)'})
  animation.onfinish=()=>{leaf.remove();held?.remove()}
 }
 $('chapter').focus({preventScroll:true})
 if($('reader').getBoundingClientRect().top<0)$('reader').scrollIntoView()
}
function turn(delta){goTo(pageIndex+delta,true)}
$('contents').onchange=e=>goTo(Number(e.target.value),false)
$('close').onclick=()=>$('back').click()
$('again').onclick=()=>openBook(false)
$('prev').onclick=()=>turn(-1)
$('next').onclick=()=>{
 if(pageIndex<state.book.n-1)return turn(1)
 if(state.b===books.length-1)return $('back').click()
 const next=state.b+1
 history.replaceState({...history.state,page:0,via:next},'',state.rows[next].to)
 navigate(location.hash)
 $('reader').scrollIntoView()
}
new ResizeObserver(([e])=>$('left').style.setProperty('--words',e.target.offsetHeight+'px')).observe($('words'))
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'')}
function query(){return norm($('query').value.trim())}
function has(id,q){const r=records[id];return norm([r.claim,r.limit,r.cite,r.against,r.quote].filter(Boolean).join(' ')).includes(q)}
function matchesExtra(ids){const q=query();return !!q&&ids.some(id=>has(id,q))}
function search(){
 const q=query(),target=$('results')
 target.replaceChildren()
 $('clear').disabled=!q
 if(q)books.forEach((b,i)=>b.pages.forEach((p,j)=>{
  if(!norm([b.title,p.question,p.copy].join(' ')).includes(q)&&!p.ids.some(id=>has(id,q))&&!norm(billyText(p.billy)).includes(q))return
  const btn=document.createElement('button')
  btn.textContent=b.title+' · '+p.question
  btn.onclick=()=>openObject(i,j)
  target.append(btn)
 }))
 const n=target.childElementCount
 $('matches').textContent=!q?'':n?n+(n===1?' matching page':' matching pages'):'No matching pages. Try another word or open a book below.'
}
$('query').oninput=search
$('clear').onclick=()=>{$('query').value='';search();$('query').focus()}
search()
