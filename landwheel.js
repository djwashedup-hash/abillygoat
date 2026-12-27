const LW={at:0,note:'',busy:false,home:null}
const LW_INK=['#60bea0','#739cea','#f4ce64','#7fbf6a','#ec8866','#b79ad8','#e2b04a','#8fc7d6']
function landWheelArt(){
 return `<svg id="lwArt" viewBox="30 5 560 500" role="group" aria-label="The Wealth Wheel">${wheelRings()}${loop(8,i=>`<g data-lw="${i}" aria-hidden="true">${wheelSlice(i,myGrade(i),i===LW.at)}${wheelName(i,i===LW.at)}</g>`)}
  <a href="#account" aria-label="${account.signedIn()?'Your account':'Join the Consumer Union'}"><g class="lwjoin"><circle cx="310" cy="255" r="44"/><g transform="translate(294 224) scale(.58)" fill="none" stroke="currentColor" stroke-width="9"><path d="M6 4V29A22 22 0 0 0 50 29V4M19 4V29A9 9 0 0 0 37 29V4"/></g><text x="310" y="279" text-anchor="middle"${account.signedIn()?' style="font-size:12px"':''}>${account.signedIn()?'YOU’RE IN':'JOIN'}</text></g></a></svg>`
}
const lwDone=()=>`${forms.filter((_,i)=>myGrade(i)!==null).length} of 8 graded`
const lwPlace=()=>notebook.lwPlace||null
function lwTools(){
 const p=lwPlace(),n=myGrade(LW.at),q=(PARLEY.find||'').trim(),st=PARLEY.nodes.state
 const list=!q?'':st==='loading'||st==='idle'?'<p role="status">Loading places…</p>':st!=='found'?'<p role="status">The places could not load just now. Try again in a minute.</p>':pwMatches().replace(/data-nodepick/g,'data-lwpick')
 return `<p class="lwstep"><span class="num" style="--fill:${LW_INK[LW.at]}">1</span><label for="lwRange"><b>${forms[LW.at][0]}.</b> ${MYW_ASK[LW.at]} <output id="lwWord" for="lwRange">${gradeWord(LW.at)}</output></label></p>
 <input type="range" id="lwRange" ${n===null?'class="unset"':''} min="0" max="100" value="${n??50}" aria-valuetext="${gradeWord(LW.at)}">
 <p class="lwnav"><span id="lwDone">${lwDone()}</span><button type="button" class="under" id="lwNext">Next: ${forms[(LW.at+1)%8][0]}</button></p>
 <div class="lwstep"><span class="num" style="--fill:#739cea">2</span>${p?`<p><b>${esc(p.name)}</b>${p.region?', '+esc(p.region):''} <button type="button" class="under" id="lwChange">Change</button></p>`:`<div><label for="lwFind"><b>Choose your community</b></label><input id="lwFind" type="search" autocomplete="off" enterkeyhint="search" value="${esc(PARLEY.find||'')}" placeholder="Town, city or province"><div id="lwOut">${list}</div></div>`}</div>
 <div class="lwstep"><span class="num" style="--fill:#ec8866">3</span><div>${account.signedIn()?`<button type="button" class="lgo" id="lwSave" ${LW.busy?'aria-disabled="true"':''}>Save my wheel<span aria-hidden="true">→</span></button>`:`${landGo('account','Sign in to save it')}<p class="lwsmall">Your grades and your community wait for you in this tab.</p>`}<p id="lwNote" role="status">${esc(LW.note)}</p>
 <p class="lwsmall">Saving makes it your community in billy and parley. No name shows beside a grade. A slice of your community’s wheel shows once five neighbours have graded that slice. If you’re new, your grades count after about a week.</p></div></div>`
}
const landWheel=()=>`<div class="lwbox"><div id="lwDraw">${landWheelArt()}</div><div id="lwTools">${lwTools()}</div></div>`
function lwDraw(focus){if(!$('lwDraw'))return;$('lwDraw').innerHTML=landWheelArt();$('lwTools').innerHTML=lwTools();if(focus&&$(focus))$(focus).focus({preventScroll:true})}
function lwGrade(n){
 n=Math.round(clamp(n/100)*100)
 if(gradingReal())MYW.draft[WHEEL_KEYS[LW.at]]=n;else tried[LW.at]=n
 $('lwDraw').innerHTML=landWheelArt();$('lwRange').value=n;$('lwRange').classList.remove('unset');$('lwRange').setAttribute('aria-valuetext',mywWord(n));$('lwWord').textContent=mywWord(n);$('lwDone').textContent=lwDone()
}
const lwSay=text=>{LW.note=text;if($('lwNote'))$('lwNote').textContent=text}
async function lwHome(who,t){
 const r=await fetch(LIVE.url.replace('/rpc/','/')+'members?select=community_id&auth_user_id=eq.'+who,{credentials:'omit',referrerPolicy:'no-referrer',headers:{apikey:LIVE.key,Authorization:'Bearer '+t}})
 if(!r.ok)throw new Error('status '+r.status)
 const rows=await r.json();return rows[0]?.community_id||null
}
async function lwSave(){
 if(LW.busy)return
 const p=lwPlace(),grades=forms.map((_,i)=>[i,myGrade(i)]).filter(g=>g[1]!==null)
 if(!grades.length){lwSay('Grade at least one slice first.');return}
 if(!p){lwSay('Choose your community first.');$('lwFind')?.focus();return}
 LW.busy=true;lwSay('Saving…');let done=0
 try{
  const who=account.id(),t=await account.token()
  if(!t||account.id()!==who)throw new Error('account_required')
  const home=await lwHome(who,t)
  if(home&&home!==p.id){const had=PARLEY.nodes.rows.find(x=>x.id===home);LW.busy=false;lwSay(`Your community in billy is ${had?had.name:'a different one'}. Choose it here, or change it in the app first.`);return}
  if(!home){const j=await liveRpc('join_community_node',{p_auth_user_id:who,p_community_slug:p.slug},t);if(!j||j.error||j.community_id!==p.id)throw new Error('join')}
  if(account.id()!==who)throw new Error('account_required')
  const inn=await mywCall('wealth_ring_check_in')
  for(const [i,n] of grades){await mywCall('wealth_ring_set_grade',{p_form:WHEEL_KEYS[i],p_temperature:n});done++}
  LW.busy=false;MYW.who=null
  const from=inn.counts_from&&new Date(inn.counts_from)>new Date()?` ${done===1?'It starts':'They start'} counting on ${liveDate(String(inn.counts_from).slice(0,10))}.`:''
  lwSay(`Saved for ${p.name}: ${done} ${done===1?'grade':'grades'}.${from}`)
 }catch(e){LW.busy=false;lwSay(done?`${done} of ${grades.length} grades saved. Press Save to finish.`:MYW_TROUBLE[e.message]||'That did not go through. Try again.')}
}
document.addEventListener('input',e=>{
 if(e.target.id==='lwRange')lwGrade(e.target.valueAsNumber)
 if(e.target.id==='lwFind'){
  PARLEY.find=e.target.value
  const show=()=>{if(!$('lwOut'))return;const box=document.createElement('div');box.innerHTML=lwTools();$('lwOut').replaceChildren(...box.querySelector('#lwOut').childNodes)}
  if(['idle','failed'].includes(PARLEY.nodes.state))parleyLoad().then(show);show()
 }
})
document.addEventListener('change',e=>{if(e.target.id==='lwRange')persist()})
document.addEventListener('click',e=>{
 const b=e.target.closest?.('#lwTools button');if(!b)return
 if(b.id==='lwNext'){LW.at=(LW.at+1)%8;lwDraw('lwRange')}
 else if(b.id==='lwChange'){notebook.lwPlace=null;PARLEY.find='';persist();lwDraw('lwFind')}
 else if(b.id==='lwSave'&&!b.getAttribute('aria-disabled'))lwSave()
 else if(b.dataset.lwpick){const x=PARLEY.nodes.rows.find(n=>n.id===b.dataset.lwpick);notebook.lwPlace={id:x.id,name:x.name,region:x.region,slug:x.slug};PARLEY.find='';LW.note='';persist();lwDraw(account.signedIn()?'lwSave':'lwChange')}
})
let lwDrag=null
document.addEventListener('pointerdown',e=>{
 const g=e.target.closest?.('#lwDraw [data-lw]');if(!g||!e.isPrimary||e.button)return
 const m=$('lwArt').getScreenCTM().inverse();LW.at=+g.dataset.lw;lwDrag={id:e.pointerId,m,x:e.clientX,y:e.clientY,on:false};lwDraw()
})
document.addEventListener('pointermove',e=>{
 if(!lwDrag||lwDrag.id!==e.pointerId||!$('lwArt'))return
 if(!lwDrag.on&&Math.hypot(e.clientX-lwDrag.x,e.clientY-lwDrag.y)<6)return
 lwDrag.on=true;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(lwDrag.m);lwGrade((Math.hypot(p.x-310,p.y-255)-68)/1.25)
})
for(const k of ['pointerup','pointercancel'])document.addEventListener(k,e=>{if(lwDrag?.id===e.pointerId){if(lwDrag.on)persist();lwDrag=null}})
