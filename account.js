const account=(()=>{
 const base=LIVE.url.replace('/rest/v1/rpc/','')
 const store='guide.real.auth'
 const get=()=>{try{return JSON.parse(sessionStorage.getItem(store))}catch{return null}}
 const put=s=>{try{s?sessionStorage.setItem(store,JSON.stringify(s)):sessionStorage.removeItem(store);return true}catch{return false}}
 let gen=0,refreshing=null
 async function call(path,body,token){
  const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),15000)
  try{
   const r=await fetch(base+path,{method:'POST',signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer',
    headers:{apikey:LIVE.key,'Content-Type':'application/json',Authorization:'Bearer '+(token||LIVE.key)},
    body:JSON.stringify(body||{})})
   const text=await r.text();let data=null
   try{data=text?JSON.parse(text):null}catch{}
   if(!r.ok){const msg=(data&&(data.message||data.msg||data.error_description||data.error))||'';throw Object.assign(new Error(String(msg)),{status:r.status})}
   return data
  }finally{clearTimeout(t)}
 }
 function read(s){
  const session={access:s&&s.access_token,refresh:s&&s.refresh_token,expires:Math.floor(Date.now()/1000)+Number(s&&s.expires_in||3600),id:s&&s.user&&s.user.id,anon:!!(s&&s.user&&s.user.is_anonymous)}
  if(!session.access||!session.refresh||!session.id)throw new Error('bad session')
  return session
 }
 async function token(){
  const s=get();if(!s)return null
  if(s.expires-60>=Date.now()/1000)return s.access
  if(!refreshing){
   const mine=gen
   refreshing=call('/auth/v1/token?grant_type=refresh_token',{refresh_token:s.refresh})
    .then(r=>{const n=read(r);if(mine!==gen||!get())return null;put(n);return n.access})
    .catch(()=>{if(mine===gen)put(null);return null})
    .finally(()=>{refreshing=null})
  }
  return refreshing
 }
 const api={
  email:'',
  signedIn:()=>{const s=get();return !!s&&!s.anon},
  id:()=>{const s=get();return s&&s.id||null},
  cancel:()=>{gen++},
  token,
  sendCode:email=>{gen++;return call('/auth/v1/otp',{email,create_user:true})},
  async checkCode(email,code){
   const mine=gen
   const s=read(await call('/auth/v1/verify',{email,token:code,type:'email'}))
   if(s.anon)throw new Error('anonymous')
   try{await call('/rest/v1/rpc/register_member',{p_auth_user_id:s.id,p_tier:'participant',p_auth_method:'email',p_first_seen_platform:'web'},s.access)}
   catch(e){try{await call('/auth/v1/logout?scope=local',{},s.access)}catch{}throw e}
   if(mine!==gen||!put(s)){try{await call('/auth/v1/logout?scope=local',{},s.access)}catch{}throw new Error(mine!==gen?'superseded':'storage_blocked')}
   gen++
   LIVE.notice='' // a new sign-in ends the old "sign-in ended" line
   return s
  },
  async signOut(){
   const s=get();gen++;refreshing=null;put(null)
   LIVE.notice=''
   if(s&&s.access)try{await call('/auth/v1/logout?scope=local',{},s.access)}catch{}
  },
  async vote(campaignId,who,month){
   if(!LIVE_ID.test(campaignId))throw new Error('bad id')
   const g=gen
   const t=await token()
   if(g!==gen)throw new Error('session_changed')
   if(!t||(who&&api.id()!==who))throw new Error('not_signed_in')
   if(!month)throw new Error('month_moved')
   return call('/rest/v1/rpc/vote_monthly_action',{p_campaign_id:campaignId,p_month:month},t)
  }
 }
 return api
})()
function accountTrouble(e){
 const m=String(e&&e.message||'')
 if(/storage_blocked/.test(m))return 'This browser is blocking saved sign-ins for this site. Allow site data, or use the billy app.'
 if(/superseded/.test(m))return 'You started another sign-in, so this one was ended.'
 if(/rate_limited|rate limit|too many/i.test(m)||e&&e.status===429)return 'Too many tries. Wait a minute and try again.'
 if(/permanent_account_required|anonymous/.test(m))return 'Voting needs a full billy account, not a guest one.'
 if(/not_signed_in|auth_required/.test(m))return 'Your sign-in ended. Sign in again to vote.'
 if(/invalid_campaign/.test(m))return 'That boycott is no longer on the ballot.'
 if(/expired|invalid.*(otp|token)|otp/i.test(m))return 'That code did not work. Check it, or ask for a new one.'
 return 'That did not go through. Check your connection and try again.'
}
function accountVoteLine(){
 const known=LIVE.forAccount&&LIVE.forAccount===account.id()&&(LIVE.state==='ready'||LIVE.state==='empty')
 if(LIVE.saving&&LIVE.saving.who===account.id())return 'Your vote is still saving.'
 if(!known)return 'Your vote shows on the real vote page.'
 const mo=liveMonthName(LIVE.vote&&LIVE.vote.raw)||'next month'
 if(!LIVE.mine)return `billy has no vote from you for ${mo} yet.`
 const row=(LIVE.rows||[]).find(o=>o.c.id===LIVE.mine)
 return `billy has your vote for ${mo}${row?': '+esc(row.c.company_name):''}. It is saved with your billy account.`
}
function accountPage(){
 const back=action('union','Back to the ballot')
 if(account.signedIn()){
  show('Live  /  Your account',buildingDetail(6),'Signed in with your billy account.',
   `<div class="eyebrow">Live from <span class="lc">billy</span></div><h1>You’re signed in</h1><p>${accountVoteLine()}</p>
   <div class="controls"><button class="choice" id="realOut">Sign out</button></div>${back}`)
  $('realOut').onclick=async()=>{await account.signOut();LIVE.state='idle';go('union')}
  return
 }
 const form=account.email?
  `<p>We sent a code to ${esc(account.email)}.</p><form id="codeForm"><label for="otp">Code from your email</label><input id="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" required><button>Check the code</button></form><button class="under" id="otherEmail">Use another email or get a new code</button>`:
  `<form id="emailForm"><label for="realEmail">Email address</label><input id="realEmail" type="email" autocomplete="email" required><button>Send me a code</button></form>`
 show('Live  /  Sign in',buildingDetail(6),'The same account as the billy app.',
  `<div class="eyebrow">Live from <span class="lc">billy</span></div><h1>Sign in to <span class="lc">billy</span></h1><p>Vote on the next boycott and grade your own neighbourhood. Use the email you use in the billy app. New to billy? A code also starts your account.${signedIn?' Your practice account is separate and stays in this tab.':''}</p>
  ${form}<p id="realMsg" role="status">${esc(liveNoticeText())}</p>${back}`)
 const msg=t=>{$('realMsg').textContent=t}
 const start=(f,line)=>{const job=account.busy={id:f.id,line};const btn=f.querySelector('button');if(btn)btn.disabled=true;msg(line);return job}
 const fail=(job,err)=>{if(account.busy!==job)return;account.busy=null;const now=$(job.id),btn=now&&now.querySelector('button');if(btn)btn.disabled=false;msg(accountTrouble(err))}
 if(account.busy&&$(account.busy.id)){$(account.busy.id).querySelector('button').disabled=true;msg(account.busy.line)}
 if($('emailForm'))$('emailForm').onsubmit=async e=>{
  e.preventDefault();const email=$('realEmail').value.trim()
  const job=start(e.target,'Sending a code…')
  try{await account.sendCode(email);if(account.busy!==job)return;account.busy=null;account.email=email;render(false);$('otp')&&$('otp').focus()}
  catch(err){fail(job,err)}
 }
 if($('codeForm'))$('codeForm').onsubmit=async e=>{
  e.preventDefault()
  const job=start(e.target,'Checking the code…')
  try{await account.checkCode(account.email,$('otp').value.trim());if(account.busy!==job)return;account.busy=null;account.email='';LIVE.state='idle';go('union')}
  catch(err){fail(job,err)}
 }
 if($('otherEmail'))$('otherEmail').onclick=()=>{account.cancel();account.busy=null;account.email='';render(false)}
}
