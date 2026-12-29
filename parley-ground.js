const CG_ASK='What’s making life harder than it should be?'
const CG_SAYS=['Rent takes too much of what we earn.','Cars get too much of the street.','There’s nowhere cheap to just be together.','Rules make it too hard to build anything.','Phones take up too much of our evenings.','It takes too long to see a doctor.']
const CG_HUES=['#4F7F9C','#93B4C8','#355A72','#6E9AB4','#B9CFDC','#41697F']
const CG_CROWD='+++-++ +++-++ ++0-++ +++--+ +++-++ 0++-+0 +++0++ +-+-++ +++-0+ ++--++ +++-+- +-++++ +-+++- 0-++-+ +-0+++ +-+++0 +-++-+ -0++++ +-++0+ +-+0++ ++++++ +--+-+'.split(' ').map(r=>[...r].map(c=>c==='+'?1:c==='-'?-1:0))
const CG_NEED=3 // shared lines that make the bridge whole
const CG={mine:{},on:-1,raf:0,crossed:false}
const cgList=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const CG_BANK=(()=>{
 const n=CG_CROWD.length,k=CG_SAYS.length,mean=cgList(k,j=>CG_CROWD.reduce((a,r)=>a+r[j],0)/n),X=CG_CROWD.map(r=>r.map((v,j)=>v-mean[j]))
 const C=cgList(k,i=>cgList(k,j=>X.reduce((a,r)=>a+r[i]*r[j],0)/n)),axes=cgList(2,d=>{
  let v=cgList(k,j=>1+j*.37+d*(j%2?-2:1)),size=0
  for(let t=0;t<200;t++){const w=C.map(r=>r.reduce((a,c,j)=>a+c*v[j],0));size=Math.hypot(...w);v=w.map(x=>x/size)}
  for(let i=0;i<k;i++)for(let j=0;j<k;j++)C[i][j]-=size*v[i]*v[j]
  return v
 })
 const p=X.map(r=>axes.map(a=>r.reduce((s,x,j)=>s+x*a[j],0))),xs=p.map(q=>q[0])
 let c=[p[xs.indexOf(Math.min(...xs))],p[xs.indexOf(Math.max(...xs))]],g=[]
 for(let t=0;t<20;t++){g=p.map(q=>Math.hypot(q[0]-c[0][0],q[1]-c[0][1])<=Math.hypot(q[0]-c[1][0],q[1]-c[1][1])?0:1);c=c.map((o,w)=>{const m=p.filter((_,i)=>g[i]===w);return m.length?[0,1].map(d=>m.reduce((a,q)=>a+q[d],0)/m.length):o})}
 return g[0]?g.map(x=>1-x):g
})()
const cgDone=()=>Object.keys(CG.mine).map(Number)
function cgYours(){
 const did=cgDone()
 if(did.length<3||did.every(j=>!CG.mine[j]))return -1
 const far=[0,1].map(w=>{const m=CG_CROWD.filter((_,i)=>CG_BANK[i]===w);return did.reduce((a,j)=>a+(CG.mine[j]-m.reduce((s,r)=>s+r[j],0)/m.length)**2,0)})
 return Math.abs(far[0]-far[1])<1e-6?-1:far[0]<far[1]?0:1
}
function cgTally(j,bank){
 const yours=cgYours(),v=CG_CROWD.filter((_,i)=>bank===undefined||CG_BANK[i]===bank).map(r=>r[j])
 if(j in CG.mine&&(bank===undefined||bank===yours))v.push(CG.mine[j])
 return {n:v.length,yes:v.filter(x=>x>0).length,no:v.filter(x=>x<0).length}
}
const cgShared=()=>cgDone().filter(j=>[0,1].every(w=>{const t=cgTally(j,w);return t.yes/t.n>.6})).sort((a,b)=>a-b)
function pwGround(){
 return `<div class="cg-scene">${brScene()}</div><div class="cg-card" id="cg-card"></div>`
}
function cgFlow(time){
 brRibbons(CG.now||CG_SAYS.map((_,j)=>cgTally(j).yes),time).forEach(([d,l],j)=>{$('cg-b'+j).setAttribute('d',d);$('cg-l'+j).setAttribute('d',l)})
 const light=$('cg-light').children
 brGlints(brIn,BR_S,BR_RUN,light.length,time).forEach(([d,v],k)=>{light[k].setAttribute('d',d);light[k].setAttribute('opacity',(v*(k%3?.85:.5)).toFixed(2))})
}
function cgPut(el,to,way){
 const from=el._at
 el._at=to;el.style.transform=`translate(${to[0]}px,${to[1]}px)`
 if(from&&pwMotion()&&(from[0]!==to[0]||from[1]!==to[1]))el.animate([from,...(way||[]),to].map(([x,y])=>({transform:`translate(${x}px,${y}px)`})),{duration:way?2600:900,easing:'ease-in-out'})
}
let cgPlanks=0
function cgDraw(focus,said=''){
 if(!$('cg-card'))return
 const shared=cgShared(),all=cgDone().length===CG_SAYS.length,yours=cgYours(),planks=Math.min(shared.length,CG_NEED),cross=planks===CG_NEED&&all,open=CG.on>=0||cgDone().length>0
 $('cg-ribbons').classList.toggle('up',open);$('cg-names').classList.toggle('up',open)
 CG_SAYS.forEach((_,j)=>{
  const glow=shared.includes(j),b=$('cg-b'+j)
  b.style.fill=glow?cgGlow(CG_HUES[j]):CG_HUES[j];b.classList.toggle('on',CG.on===j)
  b.setAttribute('stroke-width',glow?2.2:1)
  $('cg-t'+j).textContent=(glow?'★ ':j in CG.mine?{1:'✓ ',[-1]:'✕ ',0:'– '}[CG.mine[j]]:'')+CG_SHORT[j]
 })
 const near=yours<0?1:yours,size=w=>CG_BANK.filter(b=>b===w).length
 BR_NEAR.forEach((_,i)=>$('br-p0-'+i).classList.toggle('gone',i>=size(near)));BR_FAR.forEach((_,i)=>$('br-p1-'+i).classList.toggle('gone',i>=size(1-near)))
 const grew=planks>cgPlanks,from=cgPlanks,move=pwMotion()&&!CG.fresh
 if(grew&&move)brBuild(from,planks,cross?()=>brMeet(true):null)
 else if(planks!==from||CG.fresh)brDeck(planks)
 cgPlanks=planks
 if(cross&&!CG.crossed&&!(grew&&move))brMeet(move)
 CG.crossed=cross
 $('cg-card').innerHTML=cgCard(shared,cross,all,yours,said)
 if(focus)$(focus)?.focus({preventScroll:true})
 cgFlow(CG.time||0)
}
function cgReset(){
 PWI.timers.forEach(clearTimeout);PWI.timers=[]
 $('cg-card').previousElementSibling.innerHTML=brScene()
 BR.met=false;cgPlanks=0;CG.crossed=false;CG.fresh=true;CG.now=null;brDeck(0);brLook(false)
}
function cgCard(shared,whole,all,yours,said){
 const live=`<p class="cg-live" role="status" id="cg-live">${said}</p>`,j=CG.on
 if(j<0&&!all)return `<p class="cg-n">An example · made-up neighbours</p><p class="cg-ask">${CG_ASK}</p><div class="cg-row"><button type="button" class="go" id="cg-start">Read what people said</button><p>Each ribbon in the water is one answer. The wider it is, the more people agree. What both sides agree on builds the bridge.</p></div>${live}`
 if(j<0){
  const w=yours<0?(cgDone().every(k=>!CG.mine[k])?'You passed on everything, so neither side is yours.':'Your answers sit right between the two sides.'):'The people on your side of the water answered most like you.'
  return `<p class="cg-n">An example · made-up neighbours</p><p class="cg-ask" id="cg-end" tabindex="-1">${whole?'That’s common ground.':'The bridge isn’t finished.'}</p><p>${w} ${whole?`People on both sides agree on ${shared.length} of ${CG_SAYS.length} answers, enough to build the bridge:`:shared.length?'People on both sides agree on:':'No answer has most people on both sides behind it.'}</p>${shared.length?`<ul>${shared.map(k=>`<li><i style="background:${CG_HUES[k]}"></i>${CG_SAYS[k]}</li>`).join('')}</ul>`:''}<div class="cg-row"><button type="button" class="go" id="cg-again">Try other answers</button></div>${live}`
 }
 const v=CG.mine[j]
 return `<p class="cg-n">Example · ${CG_ASK}</p><div class="cg-line"><i style="background:${CG_HUES[j]}"></i><p class="cg-ask" id="cg-say">${CG_SAYS[j]}</p></div>
 <div class="cg-votes" role="group" aria-labelledby="cg-say">${[[1,'Agree'],[-1,'Disagree'],[0,'Pass']].map(([n,t])=>`<button type="button" id="cg-v${n}" data-cg="${n}" aria-pressed="${v===n}">${t}</button>`).join('')}</div>
 <div class="cg-row"><button type="button" id="cg-prev" aria-label="The answer before">←</button><span class="cg-n">${j+1} of ${CG_SAYS.length}</span><button type="button" id="cg-next" aria-label="The next answer">→</button>${live}</div>`
}
function cgVote(v){
 const j=CG.on,before=cgShared().length
 CG.mine[j]=v
 const t=cgTally(j),shared=cgShared(),left=CG_SAYS.map((_,k)=>k).filter(k=>!(k in CG.mine)),next=left.find(k=>k>j)??left[0]??-1
 const said=`${{1:'You agreed',[-1]:'You disagreed',0:'You passed'}[v]}. ${t.yes} of ${t.n} agree.${shared.includes(j)?' Most people on both sides do, so planks go down.':cgDone().length?' The two sides differ on that one.':''}`
 CG.on=next
 cgDraw(next<0?'cg-end':'cg-v'+v,next<0?'':said+` Next: ${CG_SAYS[next]}`)
}
function cgRun(){
 cancelAnimationFrame(CG.raf)
 if(!pwMotion()){CG.now=null;if($('cg-b0'))cgFlow(CG.time||0);return}
 const begin=performance.now()-(CG.time||0)*1000
 let last=0
 const step=now=>{
  if(!$('cg-b0'))return
  if(!pwMotion()){CG.now=null;cgFlow(CG.time||0);return}
  if(now-last>30){
   last=now;CG.time=(now-begin)/1000
   const want=CG_SAYS.map((_,j)=>cgTally(j).yes);CG.now=(CG.now||want).map((v,j)=>v+(want[j]-v)*.08)
   cgFlow(CG.time)
  }
  CG.raf=requestAnimationFrame(step)
 }
 CG.raf=requestAnimationFrame(step)
}
const cgStart=()=>{cgReset();cgDraw();CG.fresh=false;cgRun()}
PWIN[4]={get eye(){const [x,y]=PWG(211.5,66),f=BR_K/BR_S;return [x+((narrow.matches?291:310)-BR_AT[0])*f,y+(185-BR_AT[1])*f]},tall:370*BR_K/BR_S,lie:[1,0,0,1],html:pwGround,hint:'An example with made-up neighbours. Nothing is saved or sent.',ready:cgStart,during:t=>{const s=art.querySelector('.cg-scene');if(s)s.style.opacity=clamp((t-.12)/.3)}}
document.addEventListener('click',e=>{
 if(!$('cg-card'))return
 const v=e.target.closest('[data-cg]'),band=e.target.closest('[data-cg-band]'),id=e.target.closest('button')?.id,n=CG_SAYS.length
 if(v)cgVote(+v.dataset.cg)
 else if(band){CG.on=+band.dataset.cgBand;cgDraw('cg-v1')}
 else if(id==='cg-start'){CG.on=0;cgDraw('cg-v1')}
 else if(id==='cg-prev'||id==='cg-next'){CG.on=(CG.on+(id==='cg-next'?1:n-1))%n;cgDraw(id,CG_SAYS[CG.on])}
 else if(id==='cg-again'){CG.mine={};CG.on=0;cgReset();cgDraw('cg-v1');CG.fresh=false}
})
