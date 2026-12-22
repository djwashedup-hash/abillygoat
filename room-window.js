const roomWindow=(()=>{
 const dlg=$('inside'),scene=$('roomScene')
 let room,frame=0,progress=0,origin,previous,closing=false
 const white='#fffbed'
 function casing(name,c){
  const facade=(side)=>rect(0,-211,320,211,c)+rect(0,-211,320,211,'url(#stippling)').replace('<rect','<rect opacity=".27"')+
  loop(side?4:3,k=>rect(18+k*76,-135,54,side?95:88,ink)+rect(22+k*76,-131,46,side?87:80,'#b7dacc')+line([47+k*76,-130],[47+k*76,-51],ink,3))+
  (side?'':rect(246,-130,56,130,ink)+rect(251,-125,46,69,white)+circle(258,-41,4,gold))+
  loop(16,j=>rect(j*20,-157,20,26,j%2?c:paper))+rect(0,-12,320,12,ink)
  return `<g id="roomCasing"><g id="frontL">${facade(false)}</g><g id="frontR">${facade(true)}</g>
   <g id="roofLift">${slab(51,161,329,329,13,c)}${wall(72,161,rect(0,-71,291,56,paper)+textAt(145,-34,name.toUpperCase(),Math.min(23,390/name.length),'middle',ink,'Archivo'))}</g></g>`
 }
 const gold='#efbf53'
 function pose(t){
  const zoom=ease(t/.46),lift=ease((t-.34)/.37),swing=ease((t-.48)/.44)
  const set=(id,tr)=>$(id).setAttribute('transform',tr)
  const reveal=ease((t-.68)/.32)
  const z=mix(origin.size,.77,zoom)+.23*reveal
  const x=mix(origin.x,380,zoom),y=mix(origin.y,423,zoom)-53*reveal
  set('roomModel',`translate(${x} ${y}) scale(${z}) translate(-380 -370)`)
  $('mapModel').style.opacity=1-ease((t-.15)/.18)
  set('roofLift',`translate(0 ${-154*lift})`)
  $('roofLift').style.opacity=1-ease((lift-.4)/.6)
  const a=Math.PI*swing/2,dx=Math.cos(a)-Math.sin(a),dy=.39*(Math.sin(a)+Math.cos(a))
  set('frontL',`matrix(${dx} ${dy} 0 1 60 370)`)
  set('frontR',`matrix(${-dx} ${dy} 0 1 700 370)`)
  $('roomCasing').style.opacity=ease((t-.15)/.18)*(1-ease((swing-.30)/.43))
  $('roomCasing').style.visibility=t===1?'hidden':'visible'
  $('cutaway').style.opacity=ease((t-.27)/.25)
  $('roomDetail').style.opacity=ease((t-.48)/.38)
  $('roomNotes').style.opacity=ease(t/.32)
  $('mapModel').style.visibility=t>.34?'hidden':'visible'
 }
 function play(reverse){
  cancelAnimationFrame(frame)
  const begin=performance.now(),from=progress
  const step=now=>{
   progress=motion?clamp(from+(now-begin)/(reverse?-680:1180)):reverse?0:1
   pose(progress)
   if(reverse?progress>0:progress<1)frame=requestAnimationFrame(step)
   else if(reverse){
    if(previous)history.back()
    else{history.replaceState(null,'','#'+room.map);render()}
   }
  }
  step(begin)
 }
 function open(local,i,from){
  if(dlg.open)dispose()
  const map=local?'parley':'city',hash=(local?'place-':'site-')+i
  previous=from===map || (!local&&from==='') || from==='billy'  // the phone on billy's table goes back to the table
  if(!previous||!art.querySelector(`[data-route="${hash}"]`))streetsPage(local)
  const source=art.querySelector(`[data-route="${hash}"] > g`)?.getBoundingClientRect()
  room=interiors.create(local,i)
  room.map=map
  closing=false
  $('insideLabel').textContent=room.name
  document.title=room.name+' · Field guide'
  $('mapExit').textContent=from==='billy'?'Kitchen table':local?'Neighbourhood':'City block'
  $('roomTitle').textContent=room.title
  $('roomIntro').textContent=room.intro
  $('roomWheel').innerHTML=wheelThread((local?WHEEL_PLACES:WHEEL_SITES)[i])
  $('roomCaption').textContent=room.hint
  $('roomModel').innerHTML=`<g id="cutaway">${room.drawing()}</g>${casing(room.name,room.color)}<g id="mapModel">${groupAt(380,370,3.9,building(i,local))}</g>`
  dlg.showModal()
  $('roomSpread').scrollTop=0
  $('exitRoom').focus({preventScroll:true})
  const target=scene.getScreenCTM().inverse()
  const pt=source&&source.width?new DOMPoint(source.left+source.width/2,source.bottom-source.width*.22).matrixTransform(target):{x:380,y:370}
  origin={x:pt.x,y:pt.y,size:Math.min(.42,(source?.width||120)*target.a/640)}
  progress=0
  select(0,false)
  play(false)
 }
 function dispose(){
  if(!dlg.open)return
  cancelAnimationFrame(frame)
  dlg.close()
  $('roomModel').replaceChildren()
  $('roomDetail').replaceChildren()
  $('objectList').replaceChildren()
  room=null
 }
 function exit(){
  if(!room||closing)return
  closing=true
  play(true)
 }
 function select(n,focus=true){
  room.selected=n
  $('objectList').innerHTML=room.labels.map((name,i)=>`<button data-select="${i}" aria-pressed="${i===n}"><span>${num(i+1)}</span> ${name}</button>`).join('')
  scene.querySelectorAll('[data-object]').forEach(el=>el.classList.toggle('picked',+el.dataset.object===n))
  $('roomDetail').innerHTML=room.detail(n)
  if($('roomCasing').style.visibility==='hidden')$('roomDetail').style.opacity=1
  if($('registerAmount'))$('registerAmount').textContent=money((cur.products[n].alts[switched[n]]||cur.products[n]).price)
  if(focus){
   const control=$('objectList').children[n]
   control.focus({preventScroll:true})
   if($('roomDetail').getBoundingClientRect().top>innerHeight*.8)control.scrollIntoView({block:'center'})
  }
 }
 dlg.addEventListener('click',e=>{
  if(!room||closing)return
  if(e.target===dlg||e.target.closest('[data-exit]'))return exit()
  const target=e.target.closest('[data-object],[data-select]')
  if(target)return select(+(target.dataset.object??target.dataset.select))
  if(e.target.closest('[data-turn]')){
   const card=dlg.querySelector('.pack'),back=card.classList.toggle('flipped')
   card.setAttribute('aria-pressed',back)
   card.setAttribute('aria-label',back?'Show the front':'Turn the package over')
   $('ownerSlip').hidden=!back
   dlg.querySelector('button.under[data-turn]').textContent=back?'Show front ↻':'Turn it over ↻'
  }
  const swap=e.target.closest('[data-alt]')
  if(swap){
   const n=room.selected,j=+swap.dataset.alt
   if(switched[n]===j)delete switched[n];else switched[n]=j
   persist()
   $('cutaway').innerHTML=room.drawing()
   select(n,false)
   dlg.querySelector(`[data-alt="${j}"]`).focus({preventScroll:true})
  }
  room.interact?.(e.target,room.selected,select)
 })
 dlg.addEventListener('input',e=>room?.input?.(e.target,room.selected))
 dlg.oncancel=e=>{e.preventDefault();exit()}
 return {open,dispose}
})()
