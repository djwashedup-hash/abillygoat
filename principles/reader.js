let pageIndex=0
const plates={
 tree:'<path d="M140 74V112M65 144V112H215V144"/><rect x="95" y="20" width="90" height="54"/><circle cx="65" cy="175" r="31"/><circle cx="215" cy="175" r="31"/>',
 calendar:'<rect x="35" y="34" width="210" height="164" rx="5"/><path d="M35 72H245M79 14V53M201 14V53"/>'+loop(15,i=>'<circle cx="'+(64+i%5*38)+'" cy="'+(99+Math.floor(i/5)*36)+'" r="'+(i===4?14:4)+'" fill="'+(i===4?paper:ink)+'"/>'),
 receipt:'<path d="M64 14H216V210L197 197L178 210L159 197L140 210L121 197L102 210L83 197L64 210Z"/><path d="M86 43H194M86 69H145M172 69H194M86 89H128M172 89H194M86 109H138M172 109H194M86 132H194" stroke-width="4"/>'+loop(25,i=>'<path stroke-width="'+(i%3+1)+'" d="M'+(89+i*4.2)+' 149v28"/>'),
 clock:'<circle cx="140" cy="110" r="94"/>'+loop(12,i=>'<path transform="rotate('+i*30+' 140 110)" d="M140 25v11"/>')+'<path fill="none" stroke-width="5" d="M140 53V110L195 135"/><circle cx="140" cy="110" r="6" fill="'+ink+'"/>',
 tally:loop(10,i=>'<circle cx="'+(52+i%5*44)+'" cy="'+(82+Math.floor(i/5)*52)+'" r="17" fill="'+(i<5?ink:i<8?'var(--cloth)':paper)+'"/>')
}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
function whereFrom(w){
 if(w.who==='new')return ''
 const p=PAGES[w.from]
 const lead=w.who==='note'?'From ':'From the '
 const name=p.url?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">'+esc(p.name)+' (opens a new tab)</a>':esc(p.name)
 return '<cite>'+esc(lead)+name+', '+esc(p.date)+'</cite>'
}
function wordsHTML(book){
 return '<small class="side">The principle</small>'+book.words.map(w=>'<blockquote class="q-'+w.who+'"><p>'+esc(w.q)+'</p>'+whereFrom(w)+'</blockquote>').join('')
}
function findingHTML(id){
 const f=FINDINGS[id]
 const source=f.cite||f.source+(f.year?', '+f.year:'')
 const links=(f.links||[]).map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(label)+' (opens a new tab)</a>').join('')
 const shows=SHOWS[id]?'<p class="shows"><b>What it shows:</b> '+esc(SHOWS[id])+(NEARBY.includes(id)?' <em>Nearby, not a test of this idea.</em>':'')+'</p>':''
 return '<section class="finding"><p class="claim">'+esc(f.claim)+'</p>'+shows+(f.limit?'<aside>'+esc(f.limit)+'</aside>':'')+'<p class="src">'+esc(source)+'</p>'+links+'</section>'
}
function setPages(v){
 const {book,b}=v
 const ids=book.pages[pageIndex]
 $('reader').style.setProperty('--cloth',palette[v.rows[b].color])
 $('volume').textContent='Principle '+num(b)
 $('series').textContent='Principle '+num(b)+' of '+v.rows.length
 $('cover').querySelector('strong').textContent=$('booktitle').textContent=book.title
 $('cover').querySelector('span').textContent=num(b)
 $('smallPlate').innerHTML=$('plate').innerHTML='<svg viewBox="0 0 280 225" fill="var(--cloth)" stroke="'+ink+'" stroke-width="2.5">'+plates[book.plate]+'</svg>'
 $('caption').textContent='Fig. '+num(1+b)+' / '+book.plate
 $('words').innerHTML=wordsHTML(book)
 $('running').textContent=book.title
 const phoneWords=pageIndex===0?'<div class="mwords"><div class="mhead"><h2>'+esc(book.title)+'</h2><span class="mplate" aria-hidden="true">'+$('plate').innerHTML+'</span></div>'+wordsHTML(book)+'</div>':''
 const research=ids.length?ids.map(findingHTML).join(''):'<p class="none">No checked research on file yet.</p>'
 const count=book.findings.length
 $('chapter').innerHTML=phoneWords+'<small class="side">Related research'+(count?' \u00b7 '+(pageIndex*PER_PAGE+1)+(ids.length>1?'\u2013'+(pageIndex*PER_PAGE+ids.length):'')+' of '+count:'')+'</small>'+research
 $('verso').textContent=num(pageIndex*2)
 $('number').textContent=num(pageIndex*2+1)
 $('range').textContent=(pageIndex+1)+' of '+book.n
 if(parent!==window)parent.postMessage({lib:'page',ref:location.hash,page:pageIndex},'*')
 $('prev').disabled=pageIndex===0
 $('next').textContent=pageIndex+1===book.n?'Close book':'Next \u2192'
}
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
  if(reverse)$('list').children[v.b]?.focus({preventScroll:true})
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
function turn(delta){
 const next=pageIndex+delta
 if(next<0||next>=state.book.n)return
 stop()
 const leaf=$(delta===1?'right':'left').cloneNode(true)
 leaf.removeAttribute('id')
 leaf.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'))
 leaf.inert=true
 leaf.className='page turning '+(delta===1?'forward':'backward')
 pageIndex=next
 setPages(state)
 if(motion){
  $('spread').append(leaf)
  const angle=delta===1?-180:180
  const animation=leaf.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+angle+'deg)'}],{duration:610,easing:'cubic-bezier(.4,0,.18,1)'})
  animation.onfinish=()=>leaf.remove()
 }
 $('chapter').focus({preventScroll:true})
 if($('spread').getBoundingClientRect().top<0)$('spread').scrollIntoView({block:'start'})
}
$('close').onclick=()=>$('back').click()
$('again').onclick=()=>openBook(false)
$('prev').onclick=()=>turn(-1)
$('next').onclick=()=>pageIndex===state.book.n-1?$('back').click():turn(1)
