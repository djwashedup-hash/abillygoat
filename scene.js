(()=>{
const CAST=100,CAST_INK=['#60bea0','#739cea','#f4ce64','#ec8866','#b79ad8'],RED='#d5483c',INK='#0f302e'
const HOLDS=[...Array(CAST).keys()].map(i=>i<50?2/50:i<90?23/40:i<99?38/9:37) // even share = 1
const SCENE={people:[],raf:0,beat:'',p:0,show:{},sync:0,cam:0}
const PANE={pay:.5,contract:.48,money:.5,cut:.48,decide:.48,fair:.555,levers:.5,dial:.52,principles:.5,needs:.48}
const seeded=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)}
const clamp01=x=>Math.max(0,Math.min(1,x)),span=(p,a,b)=>clamp01((p-a)/(b-a)),ease=x=>x*x*(3-2*x)

const STAND={
 hope:(i,p,t,b)=>{const a=seeded(i,1)*6.283,r=Math.sqrt(seeded(i,2)),w=t/9000
  return {x:b.cx+Math.cos(a+w*(.6+seeded(i,3)))*r*b.w*.5+Math.sin(w*2+i)*14,y:b.cy+Math.sin(a+w*(.5+seeded(i,4)))*r*b.h*.5,s:(b.phone?.8:1.1)+seeded(i,5)*.9}},
 pay:(i,p,t,b)=>{const n=i<29?i:i-29,col=i<29?0:1,on=i<44,up=ease(span(p,.1,.6)),step=Math.min(b.h/30,24)
  return on?{x:b.cx+(col?1:-1)*b.w*.2,y:b.y1-12-n*step*up,s:step/15,c:col?'#ec8866':'#60bea0'}:{x:b.x0+(i-44)/55*b.w,y:b.y1+26,s:.5,a:0}},
 contract:(i,p,t,b)=>{const r=Math.min(b.w,b.h)*.44,close=.35+.65*ease(span(p,.1,.65)),a=-1.571+(i/CAST-.5)*6.283*close+t/40000
  return {x:b.cx+Math.cos(a)*r,y:b.cy+Math.sin(a)*r,s:b.phone?.8:1.25}},
 money:STORY.money.stand,
 cut:(i,p,t,b)=>({x:b.x0+((i%20)+.5)/20*b.w,y:b.y1-8-Math.floor(i/20)*Math.min(26,b.h*.045),s:.85}),
 decide:(i,p,t,b)=>{const q=(i/CAST+p*1.15)%1.15,drop=q>.82;return drop?{x:b.cx,y:b.cy-b.h*.1+(q-.82)*b.h*.5,s:.8,a:1-span(q,.9,1)}:
  {x:b.cx+Math.sin(q*13)*b.w*.42*(1-q),y:b.y1-(b.h*.72)*q/.82,s:.85}},
 fair:(i,p,t,b)=>({x:b.fx+(i+.5)*b.fw,y:b.base+13,s:Math.min(1,b.fw/11),c:i===99?RED:undefined}),
 tide:(i,p,t,b)=>{const lane=i%4;return {x:b.fx+((i*.618034)%1)*b.fw*100,y:tideAt(b.fx+((i*.618034)%1)*b.fw*100,p,t,b)-7+lane*13,s:.95+lane*.12,k:'boat'}},
 needs:(i,p,t,b)=>{const u=Math.min(b.w,b.h)*.42,x=b.cx,y=b.cy-u*.1,on=(a,c,k)=>({x:a[0]+(c[0]-a[0])*k,y:a[1]+(c[1]-a[1])*k})
  const L=[[[x-u*.6,y+u*.7],[x-u*.6,y-u*.1],18],[[x-u*.8,y],[x,y-u*.75],18],[[x,y-u*.75],[x+u*.8,y],18],[[x+u*.6,y-u*.1],[x+u*.6,y+u*.7],18],[[x-u*1.1,y+u*.9],[x+u*1.1,y+u*.9],28]]
  let n=i;for(const [a,c,k] of L){if(n<k)return {...on(a,c,(n+.5)/k),s:1};n-=k}return {x,y,s:1}},
 tao:(i,p,t,b)=>({x:b.fx+(i+.5)*b.fw,y:b.H*.8+Math.sin(i*.16+t/2600)*b.H*.035,s:.9}),
 now:(i,p,t,b)=>{const free=ease(span(p,.42,.7)),g=Math.min(b.fw*100/20,b.H*.07),x=b.W/2+((i%20)-9.5)*g,y=b.H*.8+(Math.floor(i/20)-2)*g*.72,h=STAND.hope(i,p,t,{cx:b.W/2,cy:b.H*.78,w:b.W*.9,h:b.H*.34})
  return {x:x+(h.x-x)*free,y:y+(h.y-y)*free,s:1,k:free<.3?'square':'person',c:free<.3?'#8fa3a0':undefined}},
 levers:STORY.levers.stand,dial:STORY.dial.stand,principles:STORY.principles.stand,
 aside:(i,p,t,b)=>{const left=i%2,y=((i/CAST+t/90000)%1)*(b.H+60)-30;return {x:left?b.gut*.5:b.W-b.gut*.5,y,s:.72,a:0}}
}
const tideAt=(x,p,t,b)=>{const up=ease(span(p,0,.55));return b.base-up*b.u+Math.sin(x/b.W*7+t/1900)*b.u*.09+Math.sin(x/b.W*13-t/1300)*b.u*.04}

function sceneBox(id,side){
 const W=innerWidth,H=innerHeight,phone=W<=760,gut=Math.max(W*.043,(W-1440)/2)
 const x0=phone?W*.07:side==='l'?gut+10:W*.52,x1=phone?W*.93:side==='l'?W*.47:W-gut-10,y0=phone?H*(id==='hope'?.62:.09):H*.15,y1=phone?H*(id==='hope'?.93:.45):H*.86
 const fx=W*.045,fw=W*.91/100,base=phone?H*(id==='tide'?.84:.5):H*.8,u=(phone?H*.38:H*.62)/5
 return {W,H,phone,gut,x0,x1,y0,y1,w:x1-x0,h:y1-y0,cx:(x0+x1)/2,cy:(y0+y1)/2,fx,fw,base,u}
}
function scenePerson(c,q,t,sync){
 const breath=1+.09*Math.sin(t/1500+(1-sync)*q.i*2.4),r=8*q.s*breath
 c.globalAlpha=q.a;c.fillStyle=q.c;c.strokeStyle=INK;c.lineWidth=Math.min(1.4,r*.2)
 c.beginPath()
 if(q.k==='square'){c.rect(q.x-r,q.y-r,r*2,r*2);c.fill();return}
 if(q.k==='coin'){c.arc(q.x,q.y,r,0,7);c.fill();c.stroke();c.fillStyle=INK;c.font=`600 ${r*1.25}px Archivo,Arial`;c.textAlign='center';c.textBaseline='middle';c.fillText('¢',q.x,q.y+r*.06);return}
 c.moveTo(q.x-r*.85,q.y+r);c.quadraticCurveTo(q.x-r*.85,q.y-r*.1,q.x,q.y-r*.1);c.quadraticCurveTo(q.x+r*.85,q.y-r*.1,q.x+r*.85,q.y+r);c.closePath();c.fill();c.stroke()
 c.beginPath();c.arc(q.x,q.y-r*.6,r*.5,0,7);c.fill();c.stroke()
 if(q.k==='boat'){c.fillStyle='#fffdf4';c.beginPath();c.moveTo(q.x-r*1.7,q.y+r*.7);c.lineTo(q.x+r*1.7,q.y+r*.7);c.lineTo(q.x+r*1.1,q.y+r*1.7);c.lineTo(q.x-r*1.1,q.y+r*1.7);c.closePath();c.fill();c.stroke()}
}
const label=(c,text,x,y,size,align='left',ink=INK,face='Archivo,Arial,sans-serif',weight=650)=>{c.font=`${weight} ${size}px ${face}`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=ink;c.fillText(text,x,y)}

const BACK={
 pay(c,p,t,b,a){const step=Math.min(b.h/30,24),up=ease(span(p,.1,.6));for(const [n,col,word] of [[29,-1,'What they produce'],[15,1,'What they’re paid']]){
  const x=b.cx+col*b.w*.2;label(c,'+'+Math.round(n*up)+'%',x,b.y1-24-n*step*up,b.phone?26:38,'center',INK,'Book,Georgia,serif',400);label(c,word,x,b.y1+8+(b.phone?6:0),b.phone?(b.W<361?11.5:14):17,'center')}},
 contract(c,p,t,b,a){const q=SCENE.people;c.strokeStyle='#194887';c.lineWidth=2;c.beginPath();q.forEach((o,i)=>{if(i&&Math.hypot(o.x-q[i-1].x,o.y-q[i-1].y)<b.w*.2)c.lineTo(o.x,o.y);else c.moveTo(o.x,o.y)});c.stroke()},
 money:STORY.money.back,levers:STORY.levers.back,dial:STORY.dial.back,principles:STORY.principles.back,
 cut(c,p,t,b,a){
  const gone=span(p,.18,.82)*CAST,bw=b.w*.34,bh=b.h*.42,bx=b.cx-bw/2,by=b.y0,shops=6
  SCENE.people.forEach((o,i)=>{const free=(i*37)%CAST<gone,sx=b.x0+(((i*37)%shops)+.5)/shops*b.w,sy=b.y0+b.h*.6;c.strokeStyle=free?'#2f8f74':'#a63a1f';c.globalAlpha=a*(free?.5:.38);c.lineWidth=1.2
   c.beginPath();c.moveTo(o.x,o.y-8);if(free)c.quadraticCurveTo(o.x,sy+30,sx,sy+12);else c.quadraticCurveTo(o.x,by+bh+40,b.cx,by+bh);c.stroke()});c.globalAlpha=a
  c.fillStyle='#ec8866';c.strokeStyle=INK;c.lineWidth=2;c.fillRect(bx,by,bw,bh);c.strokeRect(bx,by,bw,bh)
  const cols=6,rows=7;for(let i=0;i<cols*rows;i++){const lit=((i*17)%(cols*rows))/(cols*rows)>=gone/CAST;c.fillStyle=lit?'#f4ce64':'#23403e';c.fillRect(bx+bw*(.08+.86*(i%cols)/cols),by+bh*(.07+.86*Math.floor(i/cols)/rows),bw*.09,bh*.075)}
  for(let s=0;s<shops;s++){const w=Math.min(54,b.w/shops*.72),x=b.x0+(s+.5)/shops*b.w,y=b.y0+b.h*.6;c.globalAlpha=a*(.35+.65*gone/CAST);c.fillStyle=CAST_INK[s%5];c.fillRect(x-w/2,y-w*.5,w,w*.6);c.strokeRect(x-w/2,y-w*.5,w,w*.6);c.fillStyle='#fffdf4';c.beginPath();c.moveTo(x-w*.62,y-w*.5);c.lineTo(x+w*.62,y-w*.5);c.lineTo(x+w*.45,y-w*.8);c.lineTo(x-w*.45,y-w*.8);c.closePath();c.fill();c.stroke()}},
 decide(c,p,t,b,a){const w=Math.min(b.w,b.h)*1.05;if(SCENE.ballot.naturalWidth)c.drawImage(SCENE.ballot,b.cx-w/2,b.cy-w*.36,w,w*510/620)},
 fair(c,p,t,b,a){
  const even=1-ease(span(p,.24,.34)),grow=ease(span(p,.24,.34)),climb=SCENE.cam,mono=b.phone?14:16
  const top=b.base-5*b.u;c.strokeStyle=INK;c.lineWidth=b.phone?3:6;c.strokeRect(b.fx-10,top,b.fw*100+20,b.base-top+34)
  if(climb>0){c.lineWidth=1;for(let n=5;n<=35;n+=5){const y=b.base-n*b.u;c.globalAlpha=a*.35;c.beginPath();c.moveTo(b.fx,y);c.lineTo(b.fx+b.fw*100,y);c.stroke();c.globalAlpha=a;label(c,n+' times an even share',b.fx+b.fw*100-(b.phone?18:96),y-14,mono,'right')}}
  HOLDS.forEach((h,i)=>{const tall=(even*Math.min(1,span(p,.06,.16))+grow*h)*b.u,w=i===99?Math.max(b.fw*.92,b.phone?10:0):b.fw*.92;c.fillStyle=grow<.04?'#3a9c9f':RED;c.fillRect(b.fx+(i+1)*b.fw-w,b.base-tall,w,tall)})
  c.globalAlpha=a*span(p,.06,.12)*even;c.setLineDash([7,6]);c.strokeStyle='#17696c';c.lineWidth=2;c.beginPath();c.moveTo(b.fx,b.base-b.u);c.lineTo(b.fx+b.fw*100,b.base-b.u);c.stroke();c.setLineDash([])
  c.globalAlpha=a*span(p,.36,.4);const name=(txt,from,to,h)=>{const x=b.fx+(from+to)/2*b.fw;label(c,txt,x,b.base-h*b.u-16,b.phone?12:17,'center')}
  name(b.phone?'poorest 50':'The poorest 50',0,50,.04);name(b.phone?'next 40':'The next 40',50,90,.575);name(b.phone?'9':'The next 9',90,99,4.23)
  c.globalAlpha=a;if(climb>.97)label(c,'One person in 100. 37 times an even share.',b.fx+b.fw*100-(b.phone?18:96),b.base-37*b.u-24,b.phone?14:24,'right',RED)},
 tide(c,p,t,b,a){
  const melt=ease(span(p,0,.45));HOLDS.forEach((h,i)=>{const tall=h*(1-melt)*b.u;c.fillStyle=RED;c.fillRect(b.fx+i*b.fw,b.base-tall,b.fw*.92,tall)})
  for(const [lift,ink] of [[0,'#a9cdea'],[16,'#8dbbe2'],[34,'#74a9d8']]){c.fillStyle=ink;c.beginPath();c.moveTo(0,b.H+400);for(let x=0;x<=b.W+20;x+=20)c.lineTo(x,tideAt(x+lift*9,p,t+lift*40,b)+lift);c.lineTo(b.W+20,b.H+400);c.closePath();c.fill()}
  c.globalAlpha=a*.7*(1-span(p,.6,.8));c.setLineDash([7,6]);c.strokeStyle=INK;c.lineWidth=1.5;c.beginPath();c.moveTo(b.fx,b.base-b.u);c.lineTo(b.W-b.fx,b.base-b.u);c.stroke();c.setLineDash([]);label(c,'An even share',b.fx,b.base-b.u-14,b.phone?13:16)}
}

function sceneFrame(t){
 const canvas=$('landCast');if(!canvas)return
 SCENE.raf=requestAnimationFrame(sceneFrame)
 if(document.hidden)return
 const still=reduced.matches,W=innerWidth,H=innerHeight,ratio=Math.min(devicePixelRatio||1,2),mid=H*.5
 if(canvas.width!==Math.round(W*ratio)||canvas.height!==Math.round(H*ratio)){canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio)}
 let on=null,r=null,before='';for(const el of document.querySelectorAll('#landing [data-beat]')){const q=el.getBoundingClientRect();if(q.top<=mid||!on){before=on?.dataset.beat;on=el;r=q}}
 if(!on)return
 $('landJump').classList.toggle('waits',W<=760&&scrollY<70)
 const key=[on.dataset.beat,Math.round(r.top),W,H].join();if(still&&key===SCENE.key)return;SCENE.key=key
 if(W<=760)for(const say of document.querySelectorAll('#landing .lsay')){const h=say.offsetHeight+'px';if(say.style.getPropertyValue('--say')!==h)say.style.setProperty('--say',h)}
 for(const say of document.querySelectorAll(W>760?'#landing .lscene:not(.s-hope) .lsay':'#landing .s-tide .lsay,#landing .s-tao .lsay')){
  const top=say.firstElementChild.getBoundingClientRect().top;say.style.opacity=top>H*1.2?0:clamp01((H*.66-top)/(H*.2)).toFixed(2)}
 const id=on.dataset.beat,raw=clamp01((mid-r.top)/r.height),fresh=id!==SCENE.beat;SCENE.beat=id
 SCENE.p=still||fresh?raw:SCENE.p+(raw-SCENE.p)*.16
 const p=still&&!['fair','dial'].includes(id)?1:SCENE.p,time=still?0:t,b=sceneBox(id,on.dataset.side)
 SCENE.sync+=((['hope','pay','contract','money','fair','levers'].includes(id)?0:1)-SCENE.sync)*(still?1:.02)
 SCENE.cam=id==='fair'?ease(span(p,.42,.78))*(1-ease(span(p,.88,.97))):0
 const away=id==='fair'?SCENE.cam*(37*b.u-b.H*.35):0
 const c=canvas.getContext('2d');c.setTransform(ratio,0,0,ratio,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);c.save()
 if(b.phone){
  const cut=PANE[id]*H,from=PANE[before]?0:Math.max(0,Math.min(r.top,cut));c.fillStyle='#f8f6e9'
  if(cut){c.fillRect(0,from,W,cut-from);c.beginPath();c.rect(0,from,W,cut-from);c.clip()}
  else if(PANE[before]&&r.top>0){c.fillRect(0,0,W,r.top)}
  if(id==='aside'){c.beginPath();c.rect(0,0,W,Math.max(0,r.top));c.clip()}
 }
 c.translate(0,away)
 for(const k in BACK){const s=SCENE.show[k]=still?+(k===id):(SCENE.show[k]||0)+((k===id?1:0)-(SCENE.show[k]||0))*.12;if(s>.02&&(k===id||k!=='fair')){c.save();c.globalAlpha=s;BACK[k](c,k===id?p:1,time,k===id?b:sceneBox(k,document.querySelector(`[data-beat="${k}"]`)?.dataset.side),s);c.restore()}}
 const at=STAND[id]||STAND.aside
 for(let i=0;i<CAST;i++){
  const q=SCENE.people[i],g=at(i,p,time,b),pull=still||!q.live?1:.055+.05*seeded(i,9)
  q.x+=(g.x-q.x)*pull;q.y+=(g.y-q.y)*pull;q.s+=(g.s-q.s)*pull;q.a+=((g.a??1)*(b.phone&&id==='aside'?0:1)-q.a)*(still?1:.1);q.c=g.c||CAST_INK[i%5];q.k=g.k;q.live=1
  if(q.a>.02&&q.y+away>-40&&q.y+away<H+40)scenePerson(c,q,time,SCENE.sync)
 }
 c.restore()
 canvas.dataset.now=id
}
function sceneStart(ballot){
 SCENE.ballot=new Image();SCENE.ballot.src='data:image/svg+xml,'+encodeURIComponent(ballot)
 STORY.pics();cancelAnimationFrame(SCENE.raf);SCENE.beat='';SCENE.key='';SCENE.show={}
 SCENE.people=[...Array(CAST).keys()].map(i=>({i,x:0,y:0,s:1,a:1,c:CAST_INK[i%5]}))
 SCENE.raf=requestAnimationFrame(sceneFrame)
}
Object.assign(window,{HOLDS,SCENE,sceneStart})
})()
