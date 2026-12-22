const MYW={state:'idle',who:null,ring:null,why:{},draft:{},text:{},note:null,busy:false,seq:0,ask:{}}
const MYW_ASK=['Can people here get by, and does money stay local?','Do people here know and look out for each other?','Are skills and know-how shared here?','Are the land, water and food here looked after?','Are the stories, languages and arts here alive?','Is there room here for meaning, rest and belonging?','Do people here have a real say in what happens?','Is there care for children, elders and anyone who needs it?']
const MYW_WORDS=['Really short','Short','Getting by','Strong','Plenty']
const mywWord=n=>MYW_WORDS[Math.max(0,Math.min(4,Math.floor(n/20)))]
const mywKey=()=>WHEEL_KEYS[sector]
const MYW_TROUBLE={account_required:'Sign in to grade your neighbourhood.',no_neighbourhood:'Pick your neighbourhood first.',check_in_needed:'Check in first.',rate_limited:'That’s a lot at once. Try again in a little while.',bad_length:'A reason needs between 3 and 280 characters.',own_reason:'You can’t vote on your own reason.',not_found:'That reason is gone.'}
const mywTrouble=code=>MYW_TROUBLE[code]||'That did not go through. Try again.'
async function mywCall(name,args={}){
 const who=account.id(),t=await account.token()
 if(!t||account.id()!==who)throw new Error('account_required')
 const r=await liveRpc(name,args,t)
 if(account.id()!==who)throw new Error('account_required')
 if(!r||r.ok!==true)throw new Error(r&&r.error||'unknown')
 return r
}
function mywDraw(focus){
 const box=$('wreal')
 if(screen!=='wheel'||!box)return
 const had=focus||(box.contains(document.activeElement)&&document.activeElement.id)
 box.innerHTML=wheelReal()
 if(had&&$(had))$(had).focus({preventScroll:true})
}
async function mywLoad(quiet=false){
 const seq=++MYW.seq
 if(!account.signedIn()){Object.assign(MYW,{state:'out',who:null,ring:null,why:{},draft:{},text:{},note:null,busy:false});return}
 const who=account.id()
 if(MYW.who!==who)Object.assign(MYW,{who,ring:null,why:{},draft:{},text:{},note:null,busy:false})
 if(!quiet)MYW.state='loading'
 try{
  const ring=await mywCall('wealth_ring_get')
  if(seq!==MYW.seq)return
  MYW.ring=ring;MYW.state='found'
  mywReasons()
 }catch(e){
  if(seq!==MYW.seq)return
  MYW.state=e.message==='no_neighbourhood'?'noplace':account.signedIn()?'failed':'out'
 }
 mywDraw()
}
async function mywReasons(again=false,key=mywKey()){
 const who=MYW.who
 if(MYW.state!=='found'||MYW.why[key]&&!again)return
 if(!MYW.why[key])MYW.why[key]={state:'loading',rows:[]}
 const turn=MYW.ask[key]=(MYW.ask[key]||0)+1 // an older, slower answer never replaces a newer one
 try{
  const r=await mywCall('wealth_ring_reasons',{p_form:key})
  if(MYW.who!==who||turn!==MYW.ask[key])return
  MYW.why[key]={state:'found',rows:(Array.isArray(r.reasons)?r.reasons:[]).filter(x=>x&&LIVE_ID.test(x.id)&&x.body)}
 }catch{if(MYW.who!==who||turn!==MYW.ask[key])return;MYW.why[key]={state:'failed',rows:[]}}
 mywDraw()
}
async function mywSend(at,name,args,done,after,focus){
 if(MYW.busy)return
 const who=MYW.who,key=mywKey(),say=text=>{MYW.note={key,at,text};if(key===mywKey()&&screen==='wheel')$('spoken').textContent=text}
 MYW.busy=true;MYW.note={key,at,text:'Saving…'};mywDraw(focus)
 try{
  const r=await mywCall(name,args)
  if(MYW.who!==who)return
  await after(r,key)
  if(MYW.who!==who)return
  MYW.busy=false;say(done)
 }catch(e){
  if(MYW.who!==who)return
  MYW.busy=false
  if(MYW_TROUBLE[e.message]||e.message==='unknown'){say(mywTrouble(e.message));if(e.message==='not_found')await mywReasons(true,key)}
  else{say('We couldn’t confirm that. Look before you try again.');mywLoad(true);await mywReasons(true,key)}
 }
 mywDraw(key===mywKey()?focus:'')
}
const mywNote=at=>MYW.note&&MYW.note.key===mywKey()&&MYW.note.at===at?`<p class="mywnote">${esc(MYW.note.text)}</p>`:''
function mywReason(x){
 const tag=[x.mine?'Yours':'',x.bridges?'Agreed across the wheel':'',{most_agree:'Most agree',most_disagree:'Most disagree',split:'Split'}[x.agreement]||''].filter(Boolean).join(' · ')
 const off=MYW.busy?'aria-disabled="true"':'',by=`aria-describedby="why-${x.id}"`
 return `<li><p id="why-${x.id}">${esc(x.body)}</p>${tag?`<p class="sub">${tag}</p>`:''}<div class="controls">${x.mine?`<button class="under" id="del-${x.id}" data-mywdel="${x.id}" ${by} ${off}>Delete my reason</button>`:
  ['agree','disagree','pass'].map(v=>`<button class="choice" id="${v}-${x.id}" data-mywvote="${v}" data-of="${x.id}" ${by} aria-pressed="${x.my_reaction===v}" ${off}>${v[0].toUpperCase()+v.slice(1)}</button>`).join('')+`<button class="under" id="flag-${x.id}" data-mywflag="${x.id}" ${by} ${off}>Report</button>`}</div>${mywNote(x.id)}</li>`
}
function wheelReal(){
 const head='<h2>Grade your own neighbourhood</h2>',name=forms[sector][0]
 if(!account.signedIn())return `${head}<p>Say how your neighbourhood is doing, and why. Agree or disagree with your neighbours’ reasons.</p>${action('account','Sign in with your billy account','secondary')}`
 if(MYW.state==='noplace')return `${head}<p>Pick your neighbourhood in the billy app first. Then come back here.</p>${action('apps','Get the apps','secondary')}<button class="under" id="mywRetry">I’ve picked it</button>`
 if(MYW.state==='failed')return `${head}<p role="status">Your neighbourhood’s wheel could not load just now.</p>${realRetry('mywRetry')}`
 if(MYW.state!=='found')return `${head}<p role="status">Loading your neighbourhood’s wheel…</p>`
 const r=MYW.ring,key=mywKey(),off=MYW.busy?'aria-disabled="true"':''
 if(!r.checked_in)return `${head}<p>Check in to say you live in the neighbourhood you picked in the billy app. If you’ve moved, change it there first. We don’t ask for your location.</p><button class="next" id="mywIn" ${off}>Check in <span aria-hidden="true">→</span></button>${mywNote('in')}`
 const saved=r.mine&&Number.isInteger(r.mine[key])?r.mine[key]:null,at=MYW.draft[key]??saved??50
 const all=(Array.isArray(r.forms)?r.forms:[]).find(f=>f&&f.form===key&&f.shown===true)
 const wait=r.counts_from&&new Date(r.counts_from)>new Date()
 const lo=all&&mywWord(all.low),hi=all&&mywWord(all.high),mid=all&&mywWord(all.middle)
 const why=MYW.why[key]||{state:'loading',rows:[]}
 return `${head}<p>${MYW_ASK[sector]}</p>
 <label for="mywGrade">Your grade for ${name}: <output id="mywWord" for="mywGrade">${mywWord(at)}</output></label>
 <input type="range" id="mywGrade" min="0" max="100" value="${at}" aria-valuetext="${mywWord(at)}">
 <button class="next secondary" id="mywSave" ${off}>${saved===null?'Save my grade':'Change my grade'} <span aria-hidden="true">→</span></button>${mywNote('grade')}${mywNote('in')}
 ${wait?`<p class="sub">Your grades start counting on ${esc(liveDate(String(r.counts_from).slice(0,10)))}, a week after you first checked in.</p>`:''}
 <h3>Your neighbourhood</h3><p>${all?`The middle grade is “${mid.toLowerCase()}”.${lo!==hi?` Most fall between “${lo.toLowerCase()}” and “${hi.toLowerCase()}”.`:''}`:`Nothing shows for ${name} until five neighbours’ grades count.`}</p>
 <h3>Why</h3>${why.state==='failed'?`<p role="status">The reasons could not load just now.</p>${realRetry('mywWhy')}`:why.state!=='found'?'<p role="status">Loading reasons…</p>':why.rows.length?`<ul class="plain mywlist">${why.rows.map(mywReason).join('')}</ul>`:'<p>Nobody has said why yet. Yours can be the first.</p>'}
 <label for="mywText">Say why, in a line</label><textarea id="mywText" rows="2" maxlength="280">${esc(MYW.text[key]||'')}</textarea>
 <button class="next secondary" id="mywAdd" ${off}>Add my reason <span aria-hidden="true">→</span></button>${mywNote('add')}
 <p class="note">Only people who picked your neighbourhood can see this. It updates once a day. No name is shown beside a grade or a reason. Three reports hide a reason.</p>`
}
document.addEventListener('input',e=>{
 if(e.target.id==='mywGrade'){const n=Number(e.target.value);MYW.draft[mywKey()]=n;$('mywWord').textContent=mywWord(n);e.target.setAttribute('aria-valuetext',mywWord(n))}
 if(e.target.id==='mywText')MYW.text[mywKey()]=e.target.value
})
document.addEventListener('click',e=>{
 const b=e.target.closest('#wreal button')
 if(!b)return
 const key=mywKey(),d=b.dataset
 if(b.id==='mywRetry'){mywLoad();mywDraw()}
 else if(b.id==='mywWhy'){MYW.why[key]=null;mywReasons();mywDraw()}
 else if(b.getAttribute('aria-disabled'))return
 else if(b.id==='mywIn')mywSend('in','wealth_ring_check_in',{},'You’re checked in.',r=>{MYW.ring.checked_in=true;MYW.ring.counts_from=r.counts_from},'mywGrade')
 else if(b.id==='mywSave'){
  const n=Number($('mywGrade').value)
  mywSend('grade','wealth_ring_set_grade',{p_form:key,p_temperature:n},'Your grade is saved: '+mywWord(n).toLowerCase()+'.',(r,k)=>{MYW.ring.mine={...MYW.ring.mine,[k]:n};delete MYW.draft[k]},'mywSave')
 }else if(b.id==='mywAdd'){
  const text=(MYW.text[key]||'').trim()
  if(text.length<3){MYW.note={key,at:'add',text:mywTrouble('bad_length')};$('spoken').textContent=MYW.note.text;mywDraw('mywText');return}
  mywSend('add','wealth_ring_add_reason',{p_form:key,p_body:text},'Added. Neighbours can vote on it now.',(r,k)=>{MYW.text[k]='';return mywReasons(true,k)},'mywAdd')
 }else if(d.mywvote)mywSend(d.of,'wealth_ring_react',{p_reason_id:d.of,p_reaction:d.mywvote},'Your vote is saved.',(r,k)=>mywReasons(true,k),b.id)
 else if(d.mywdel)mywSend('add','wealth_ring_delete_reason',{p_reason_id:d.mywdel},'Your reason is deleted.',(r,k)=>mywReasons(true,k),'mywText')
 else if(d.mywflag)mywSend(d.mywflag,'wealth_ring_report_reason',{p_reason_id:d.mywflag},'Reported. A reason is hidden once three neighbours report it.',(r,k)=>mywReasons(true,k),b.id)
})
