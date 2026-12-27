const STORY=(()=>{
const INK='#0f302e',CREAM='#fffdf4',RED='#d5483c'
const C01=x=>Math.max(0,Math.min(1,x)),sp=(p,a,b)=>C01((p-a)/(b-a)),es=x=>x*x*(3-2*x),st=(p,a,b)=>es(sp(p,a,b)),mx=(a,b,k)=>a+(b-a)*k
const say=(c,t,x,y,size,align='left',ink=INK,face='Archivo,Arial,sans-serif',weight=650)=>{c.font=`${weight} ${size}px ${face}`;c.textAlign=align;c.textBaseline='middle';c.fillStyle=ink;c.fillText(t,x,y)}
const keep=(c,t,x,align,size)=>{c.font=`650 ${size}px Archivo,Arial`;const w=c.measureText(t).width,l=align==='center'?w/2:align==='right'?w:0;return Math.max(l+6,Math.min(innerWidth-6-(w-l),x))}
const fit=(c,t,x,y,w,size,...r)=>{c.font=`650 ${size}px Archivo,Arial`;const n=c.measureText(t).width;say(c,t,x,y,n>w?size*w/n:size,...r)}
const wrap=(c,t,x,y,w,size,max=3)=>{c.font=`400 ${size}px Book,Georgia,serif`;c.textAlign='left';c.textBaseline='middle';c.fillStyle=INK;let l='',n=0;for(const k of t.split(' ')){if(c.measureText(l+k).width>w&&l){c.fillText(n===max-1?l.trim()+'…':l,x,y+n*size*1.12);l='';if(++n===max)return n*size*1.12}l+=k+' '}c.fillText(l,x,y+n*size*1.12);return (n+1)*size*1.12}
const box=(c,x,y,w,h,fill,r=0,line=2)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(line){c.strokeStyle=INK;c.lineWidth=line;c.stroke()}}
const disc=(c,x,y,r,fill,line=1.5)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();if(line){c.strokeStyle=INK;c.lineWidth=line;c.stroke()}}
const tick=(c,x,y,r,ink='#1f7a5c')=>{c.strokeStyle=ink;c.lineWidth=r*.34;c.lineCap='round';c.beginPath();c.moveTo(x-r*.6,y);c.lineTo(x-r*.1,y+r*.5);c.lineTo(x+r*.7,y-r*.6);c.stroke();c.lineCap='butt'}
function tower(c,x,y,w,h,fill,lit=1){
 const d=w*.34,dy=w*.17
 c.lineWidth=2;c.strokeStyle=INK;c.lineJoin='round'
 c.fillStyle=blend(fill,INK,.22);c.beginPath();c.moveTo(x+w,y);c.lineTo(x+w+d,y-dy);c.lineTo(x+w+d,y-h-dy);c.lineTo(x+w,y-h);c.closePath();c.fill();c.stroke()
 c.save();c.clip();c.globalAlpha*=.35;c.lineWidth=1;for(let k=-h;k<h*1.2;k+=5){c.beginPath();c.moveTo(x+w,y-k);c.lineTo(x+w+d,y-k-d*1.3);c.stroke()}c.restore()
 c.fillStyle=blend(fill,'#faf7e8',.5);c.lineWidth=2;c.strokeStyle=INK;c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w,y-h);c.lineTo(x+w+d,y-h-dy);c.lineTo(x+d,y-h-dy);c.closePath();c.fill();c.stroke()
 c.fillStyle=fill;c.fillRect(x,y-h,w,h);c.strokeRect(x,y-h,w,h)
 const cols=4,rows=Math.max(3,Math.round(h/w*3.2));for(let i=0;i<cols*rows;i++){c.fillStyle=((i*17)%(cols*rows))/(cols*rows)<lit?'#f4ce64':'#23403e';c.fillRect(x+w*(.1+.21*(i%cols)),y-h+h*(.06+.88*Math.floor(i/cols)/rows),w*.14,h*.5/rows)}
}

const PULL=[['Your money','#60bea0'],['Your vote','#739cea'],['Your voice','#f4ce64'],['Your neighbours','#ec8866']]
const joined=(p,k)=>st(p,.1+k*.17,.24+k*.17)
function arm(p,t,b){
 const load=[0,1,2,3].reduce((s,k)=>s+joined(p,k),0)/4,top=es(C01((load-.45)/.5))
 const th=mx(-.17,.15,top)+Math.sin(t/1400)*.006,px=b.x0+b.w*.34,py=b.y1-b.h*.17,at=(s,up=0)=>({x:px+s*Math.cos(th)+up*Math.sin(th),y:py+s*Math.sin(th)-up*Math.cos(th)})
 return {th,px,py,at,L:b.w*.34,R:b.w*.66,top}
}
const levers={
 stand:(i,p,t,b)=>{
  const a=arm(p,t,b),k=i%4,n=Math.floor(i/4),on=joined(p,k),g=Math.min(a.R*.042,b.h*.05),c=PULL[k][1]
  const up=a.at(a.R*(.17+.25*k)+(n%5-2)*g,g*.62+Math.floor(n/5)*g*1.05),down={x:b.x0+b.w*(.36+.64*((i*.618034)%1)),y:b.y1+b.h*.055-g*.62-(i%3)*g*.12}
  const hop=Math.sin(on*3.1416)*b.h*.16
  return {x:mx(down.x,up.x,on),y:mx(down.y,up.y,on)-hop,s:g/12.5,c}},
 back(c,p,t,b){
  const a=arm(p,t,b),w=b.w*.17,h=b.h*.44
  c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.moveTo(b.x0,b.y1+b.h*.055);c.lineTo(b.x1,b.y1+b.h*.055);c.stroke()
  c.save();const e=a.at(-a.L*.96,b.h*.012);c.translate(e.x,e.y);c.rotate(a.th);tower(c,0,0,w,h,'#ec8866',1-.7*a.top);c.restore()
  c.beginPath();c.moveTo(a.px,a.py+2);c.lineTo(a.px-b.w*.07,b.y1+b.h*.055);c.lineTo(a.px+b.w*.07,b.y1+b.h*.055);c.closePath();c.fillStyle='#b79ad8';c.fill();c.lineWidth=2;c.strokeStyle=INK;c.stroke()
  const l=a.at(-a.L),r=a.at(a.R);c.lineCap='round';c.lineWidth=b.phone?9:15;c.strokeStyle=INK;c.beginPath();c.moveTo(l.x,l.y);c.lineTo(r.x,r.y);c.stroke();c.lineWidth=b.phone?5:10;c.strokeStyle='#c9a26b';c.stroke();c.lineCap='butt'
  disc(c,a.px,a.py,b.phone?6:10,CREAM,2)
  const g=Math.min(a.R*.042,b.h*.05);PULL.forEach(([name],k)=>{const q=a.at(a.R*(.17+.25*k),g*6.6),al=c.globalAlpha;c.globalAlpha=al*sp(joined(p,k),.6,1);const word=name.replace('Your ','').replace(/^./,x=>x.toUpperCase());say(c,word,keep(c,word,q.x,'center',b.phone?12:17),q.y,b.phone?12:17,'center');c.globalAlpha=al})
 }}

const APP={}
const moneyPic=()=>inUS()?'money-moved-us':'money-moved'
const pic=n=>{if(!APP[n]){APP[n]=new Image();APP[n].onload=()=>{SCENE.key=''};APP[n].src='app/'+n+'.webp'}return APP[n].naturalWidth?APP[n]:null}
const PICS=['scan-rest','scan-walmart','scan-costco','scan-eggs','found-walmart','found-costco','found-eggs','needle-walmart','needle-costco','needle-eggs','money-moved','money-moved-us','letter-read','letter-answered']
const TALL=844/390 // the phone the pictures were taken on
const show=(c,z,n,down=0,fade=1)=>{const im=pic(n);if(!im||fade<=0)return;const a=c.globalAlpha,s=z.in/390;c.globalAlpha=a*fade;c.drawImage(im,z.x+z.edge,z.y+z.edge-down*s,z.in,im.naturalHeight/im.naturalWidth*z.in);c.globalAlpha=a}
const phone=(x,y,w,h=1e4)=>{const edge=w*.028,wide=w-edge*2;return {x,y,w,edge,in:wide,h:Math.min(h,wide*TALL+edge*2)}}
function onPhone(c,z,draw){
 c.save();c.shadowColor='#0f302e3d';c.shadowBlur=22;c.shadowOffsetY=10;box(c,z.x,z.y,z.w,z.h,'#050505',z.w*.12,0);c.restore()
 c.save();c.beginPath();c.roundRect(z.x+z.edge,z.y+z.edge,z.in,z.h-z.edge*2,z.w*.095);c.clip();c.fillStyle='#141414';c.fillRect(z.x,z.y,z.w,z.h);draw();c.restore()}
const tap=(c,z,x,y,k)=>{if(k<=0||k>=1)return;const s=z.in/390,a=c.globalAlpha;c.globalAlpha=a*Math.sin(k*3.14);disc(c,z.x+z.edge+x*s,z.y+z.edge+y*s,(14+16*k)*s,'#ffffff66',0);disc(c,z.x+z.edge+x*s,z.y+z.edge+y*s,13*s,'#ffffffaa',0);c.globalAlpha=a}

const DIAL_INK=['#60bea0','#739cea','#f4ce64','#ec8866','#b79ad8'] // the same five as CAST_INK in scene.js
const DIAL_AT=[0,1,2,3,3.48,4,5,6]
const dialP=p=>{const u=Math.min(6.9999,Math.max(0,p*7)),k=Math.floor(u);return mx(DIAL_AT[k],DIAL_AT[k+1],u-k)/6}
const dialSteps=p=>[0,1,2,3,4,5].map(k=>st(p,k/6+.0125,k/6+(k===5?.06:.1)))
const dialPhone=b=>{const w=b.phone?b.w*.5:Math.min(b.w*.48,b.h*.55);return phone(b.x1-w,b.y0-(b.phone?0:b.h*.03),w)}
const dialAt=(i,b)=>{const g=b.w*.036,col=(i+9)%10,row=Math.floor((i+9)/10)%10;return {g,col,row,x:b.x0+b.w*.2+(col-4.5)*g+((row%2)*.5)*g,y:b.y1-(9-row)*g*.92}}
const dialMail=p=>[st(p,.51,.585),st(p,.58,.655)]
const dialSent=(i,p,b)=>{const [yes,go]=dialMail(p),{col,row}=dialAt(i,b),d=Math.hypot(col,row)/12.8;return d<.42?st(yes,.35+d*.9,.55+d*.9):st(go,.1+(d-.42)*1.1,.3+(d-.42)*1.1)}
const dialPair=b=>{const y=b.y1-b.w*.036*(b.phone?11.8:11.6),w=b.w*.115;return [{x:b.x0+b.w*.03,y,w,h:b.h*.4},{x:b.x0+b.w*.225,y,w,h:b.h*.31}]}
const paper=(c,x,y,w,fill=CREAM)=>{const h=w*.68;box(c,x-w/2,y-h/2,w,h,fill,1,1.3)}
const envelope=(c,x,y,w,fill)=>{const h=w*.68;paper(c,x,y,w,fill);c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x,y+h*.1);c.lineTo(x+w/2,y-h/2);c.stroke()}
const receipt=(c,x,y,w)=>{const h=w*1.5,l=x-w/2,u=y-h/2;c.beginPath();c.moveTo(l,u);c.lineTo(l+w,u);c.lineTo(l+w,u+h);for(let k=5;k>=0;k--)c.lineTo(l+w*k/6,u+h-(k%2?w*.16:0));c.closePath();c.fillStyle=CREAM;c.fill();c.strokeStyle=INK;c.lineWidth=1.3;c.stroke();c.beginPath();for(const [k,e] of [[.22,.8],[.42,.65],[.62,.8]]){c.moveTo(l+w*.2,u+h*k);c.lineTo(l+w*e,u+h*k)}c.stroke()}
const EARTH=['-168 66 -156 71 -125 70 -95 72 -82 68 -86 64 -94 59 -90 56.5 -82 55 -79 51.5 -78 60 -70 61 -64 58.5 -56 52.5 -60 50 -66 49.5 -61 46 -66 44 -70 43.5 -74 40 -76 35 -81 31 -80 25.5 -83 29.5 -90 29.5 -97 27 -97 21.5 -91 18.5 -87 21 -88 16 -83.5 15 -83 10 -78 8.5 -81 7.5 -86 11.5 -94 16 -105 20 -109 25 -113 31 -117 32.5 -124 40 -124 48 -132 55 -145 60.5 -152 59.5 -163 55 -158 58.5 -166 62','-55 82 -30 83.5 -18 78 -22 70 -40 65 -44 60 -52 65 -54 70 -68 76','-80 73 -62 66 -66 62 -78 65 -88 70','-90 76 -62 82.5 -90 81.5','-117 73 -102 73 -102 69 -117 69','-85 22 -75 20 -77 21.5','-78 8 -72 12 -62 10.5 -52 5 -50 0 -35 -5.5 -39 -13 -41 -22 -48 -26 -54 -34 -58 -38 -65 -42 -68 -50 -69 -55 -75 -50 -73 -38 -70 -19 -76 -14 -81 -5 -79 1','-6 35.5 10 37 11 33.5 20 31 32 31 37 21 43 12 51 12 47 4 40 -4 40 -15 35 -20 32 -28 26 -34 18 -34 12 -17 13 -6 9 1 8 4.5 -4 5 -9 5 -16 12 -17 21 -10 29','49 -12 50 -16 47 -25 44 -23 44 -17','-9 37 -9 43 -1.5 44 -4 48.5 4 52 8 54 10 57.5 12 54.5 20 55 23 59.5 29 60 22 61 25 65.5 18 61 17 57 13 55.7 11 59 5 59 6 62.5 14 68 26 71 40 67 44 68.5 60 69 70 73 90 75.5 105 77.5 115 73.5 140 72.5 160 70 179 69 178 63 163 60 162 56 157 51 156 58 142 59 135 54.5 140 48 131 43 127.5 39.5 129 35.5 126.5 35 125 39.5 118 39 122 37 119 35 122 30 117 23.5 108 21.5 109 12 105 9 100.5 13.5 103.5 1.5 98.5 8 97 16.5 91 22.5 80 15.5 80 10 77.5 8 73 19 67 25 57 26 50 30 56 24.5 59.5 22.5 52 16 43 13 35 28 36 36 27 37 26 40 34 42 41 41.5 37 45.5 31 46.5 28 42 23 40 24 37 22 36.5 19 41 13 45.5 18 40 16 38 12 42 9 44 3 42.5 0 39 -2 36.8','-5 50 1 51 -1 54.5 -2 57.5 -5 58.5 -3 54','-10 52 -6 52 -6 55 -9 54','-24 65.5 -14 66 -14 64.5 -22 63.5','130 32 135 34 140 35.5 142 40 145 43.5 141.5 45.5 140 40 136 36.5 131 34','95 5.5 106 -5.5 103 -4 99 0','109 1.5 117 7 118 1 115 -4 110 -2.5','105 -6 114 -7 115 -8.5 106 -7.7','120 1 124 1 122 -4 120 -5','131 -1 141 -2.5 150 -10 143 -9 138 -8','120 18 122 18 126 7 122 7','114 -22 122 -18 130 -11.5 136 -12 136 -15 140 -17.5 142 -11 146 -19 153 -26 150 -37.5 144 -38.5 138 -35 131 -31.5 124 -33.5 115 -34.5','173 -35 178 -38 174 -41.5 167 -46 171 -43'].map(s=>{const a=s.split(' ').map(Number),o=[];for(let i=0;i<a.length;i+=2){const n=(i+2)%a.length;for(let k=0;k<4;k++)o.push([mx(a[i],a[n],k/4),mx(a[i+1],a[n+1],k/4)])}return o})
const FIRST=[[-123,49],[-114,51],[-97,50],[-79,44],[-71,47],[-63,45],[-122,38],[-112,34],[-105,40],[-95,30],[-88,42],[-84,34],[-74,41]]
const NEXT=[[-99,19],[-74,5],[-47,-23],[-58,-34],[-70,-33],[-38,-9],[0,51],[2,48],[13,52],[-4,40],[12,42],[18,59],[3,6],[-17,15],[-7,33],[-90,15],[-67,10],[-77,-12],[-21,64]]
function world(c,x,y,r,lon,first,next){
 const at=(l,f)=>{const a=(l-lon)*.0174533,h=f*.0174533,k=.45,z=Math.sin(k)*Math.sin(h)+Math.cos(k)*Math.cos(h)*Math.cos(a);let u=Math.cos(h)*Math.sin(a),v=Math.cos(k)*Math.sin(h)-Math.sin(k)*Math.cos(h)*Math.cos(a);if(z<0){const m=Math.hypot(u,v)||1;u/=m;v/=m}return [x+u*r,y-v*r,z]}
 disc(c,x,y,r,'#a9cdea',0);c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip()
 for(const o of EARTH){const q=o.map(k=>at(...k));if(!q.some(k=>k[2]>0))continue;c.beginPath();q.forEach((k,i)=>i?c.lineTo(k[0],k[1]):c.moveTo(k[0],k[1]));c.closePath();c.fillStyle='#8fc79f';c.fill();c.strokeStyle=INK;c.lineWidth=1.2;c.stroke()}
 c.restore();c.beginPath();c.arc(x,y,r,0,7);c.strokeStyle=INK;c.lineWidth=2.5;c.stroke()
 const al=c.globalAlpha,dots=(list,k,ink)=>list.forEach(([l,f],i)=>{const q=at(l,f),on=st(k,i/list.length*.6,i/list.length*.6+.4);if(q[2]>.05&&on>.02){c.globalAlpha=al*on;disc(c,q[0],q[1],r*.034*(2-on),ink,1.4)}})
 dots(NEXT,next,CREAM);dots(FIRST,first,'#f4ce64');c.globalAlpha=al
}
const dial={
 stand:(i,P,t,b)=>{
  const p=dialP(P)
  const [,,,mail,,all]=dialSteps(p),q=dialAt(i||100,b),g=q.g,sent=i?dialSent(i,p,b):1,pale=mail*(1-sent)
  const cheer=i%7===0?Math.abs(Math.sin(t/260+i))*g*.4*all:0
  return {x:q.x,y:q.y-cheer-Math.sin((i?sent:0)*3.14)*g*.5,s:g/15,c:blend(i===1?'#183fc1':DIAL_INK[i%5],'#e3e4d6',pale)}},
 back(c,P,t,b){
  const p=dialP(P)
  const [w0,pick,rec,mail,ans,all]=dialSteps(p),g=b.w*.036,cx=b.x0+b.w*.2,al=c.globalAlpha,f=b.phone?.62:1,z=dialPhone(b),[co,po]=dialPair(b),top=b.y1-g*10
  const fly=(n,ms,a,draw)=>{if(a<=.02)return;for(let k=0;k<n;k++){const lap=t/ms+k/n,u=lap%1,q=a*Math.min(1,Math.sin(u*3.14)*2);if(q>.02){c.globalAlpha=al*q;draw(u,k,Math.floor(lap))}}}
  const globe=Math.max(w0*(1-rec),all);if(globe>.01){const r=Math.min(b.w*.225,b.h*.36);c.globalAlpha=al*globe;world(c,b.x1-r-(b.phone?0:b.w*.02),b.y0+b.h*(b.phone?.5:.42),r,-92+22*Math.sin(t/7000)*(1-all),all,st(p,.89,.935))}
  if(pick>.01){c.globalAlpha=al*pick;tower(c,co.x,co.y,co.w,co.h*(.3+.7*pick),'#ec8866',1-.72*rec);tower(c,po.x,po.y,po.w,po.h*(.3+.7*pick),'#739cea',.3+.65*ans)}
  fly(12,3000,pick*(1-rec),(u,k)=>{const o=k%2?po:co,x=mx(cx+Math.sin(k*2.4)*g*4,o.x+o.w*.5,u),y=mx(top,o.y-o.h*.45,u);box(c,x-7*f,y-5*f,14*f,10*f,CREAM,1,1);tick(c,x,y,4.4*f)})
  const show2=rec*(1-all);if(show2>.01){c.globalAlpha=al*show2;const zz={...z,y:z.y+mx(b.h*.2,0,show2)},[yes,go]=dialMail(p),l=sp(mail,.05,.4),r=sp(ans,.1,.5);onPhone(c,zz,()=>{
    show(c,zz,moneyPic());show(c,zz,'letter-read',0,l);tap(c,zz,118,424,sp(yes,.1,.45));tap(c,zz,195,755,sp(go,.02,.4));show(c,zz,'letter-answered',0,r)})
   const note=(word,a)=>{if(a<=.01)return;c.globalAlpha=al*show2*a;fit(c,word,zz.x+zz.w/2,zz.y-(b.phone?8:15),zz.w,b.phone?11:15,'center')};note('An example month',1-l);note(inUS()?'A letter, from Canada':'An example letter',l*(1-r));note(inUS()?'Answered, from Canada':'Another example, answered',r)}
  fly(9,3200,rec*(1-mail),(u,k)=>{const side=k%3-1;receipt(c,mx(cx+side*g*3,z.x+z.w*.1,u),mx(top+g*2,z.y+z.w*.75,u)-Math.sin(u*3.14)*b.h*.1+side*g,17*f)})
  fly(14,2600,mail*(1-ans),(u,k,lap)=>{const i=1+(k*37+lap*13)%(CASTN-1),a=dialSent(i,p,b);if(a<.02)return;c.globalAlpha*=a;const q=dialAt(i,b);envelope(c,mx(q.x,po.x+po.w*.6,u)+(k%2?1:-1)*Math.sin(u*3.14)*b.w*.09,mx(q.y-g,po.y-po.h*.5,u),21*f)})
  fly(4,3600,ans*(1-all),(u,k)=>envelope(c,po.x+po.w*.6+(k%2?.6:-1)*Math.sin(u*2.4)*b.w*.14,mx(po.y-po.h*.6,top+g*2,u),27*f,'#f4ce64'))
  if(pick>.01){c.globalAlpha=al*pick;for(const [o,long,short] of [[co,'One company','Company'],[po,'One politician','Politician']]){const x=o.x+o.w*.6,w=(b.phone?short.length*6.4:long.length*7.6),h=17*f;c.fillStyle='#f8f6e9';c.fillRect(x-w/2,o.y+13*f-h*.72,w,h);say(c,b.phone?short:long,x,o.y+13*f,b.phone?11:14,'center')}}
  c.globalAlpha=al
 }}

const pile=(b,near=0)=>{const pw=mx(Math.min(b.w*.47,b.h*.5),Math.min(b.w*.74,b.h*(b.phone?.71:.6)),near),px=b.x0+4+near*b.w*.1,py=b.y0-(b.phone?4:b.h*.04),z=phone(px,py,pw,b.phone?b.h*mx(1.03,2,near):1e4);return {...z,near:px+pw+b.w*.05,room:b.x1-px-pw-b.w*.05}}
const GAUGE_AT=196
const early=p=>Math.min(1,p/.7)
const piles=(z,b,rows=TYPICAL.rows)=>{const top=b.phone?14:26,after=b.phone?9:18,lines=rows.map(r=>Math.ceil(r.cents/12)),n=lines.length,g=Math.min(z.room/13,(b.h*1.06-n*(top+after))/lines.reduce((a,x)=>a+x)/1.02);let y=b.y0;return {g,at:lines.map(l=>{const t=y;y+=top+l*g*1.02+after;return t})}}
const money={
 stand:(i,P,t,b)=>{
  const p=early(P)
  const z=pile(b),k=TYPICAL.coin[i],n=TYPICAL.coin.indexOf(k),go=st(p,.55+.2*i/100,.63+.2*i/100),{g,at}=piles(z,b),j=i-n
  const to={x:z.near+g*(.7+(j%12)*1.02),y:at[k]+(b.phone?14:26)+Math.floor(j/12)*g*1.02},from={x:z.x+z.w-g*.3,y:z.y+Math.min(z.h,b.h)*(.3+.05*k)}
  const m=TYPICAL.then[i],mv=st(P,.62+.06*i/100,.69+.06*i/100),q=piles(z,b,TYPICAL.moved),w=i-TYPICAL.then.reduce((a,x,j)=>j<i&&x!==m?a+1:a,0)
  const end={x:z.near+q.g*(.7+(w%12)*1.02),y:q.at[m]+(b.phone?14:26)+Math.floor(w/12)*q.g*1.02},row=TYPICAL.rows[k],now=TYPICAL.moved[m]
  return {x:mx(mx(from.x,to.x,go),end.x,mv),y:mx(mx(from.y,to.y,go)-Math.sin(go*3.14)*b.h*.06,end.y,mv),s:mx(g,q.g,mv)/17,k:go>0?'coin':undefined,c:blend(row.other?'#f4ce64':'#b7aef2',now.local?'#60bea0':now.other?'#f4ce64':'#b7aef2',mv),a:sp(go,.02,.25)}},
 back(c,P,t,b){
  const p=early(P),z=pile(b,1-st(p,.42,.52)),al=c.globalAlpha,rise=(1-st(p,0,.06))*b.h*.7,n=SCANS.length,u=p<.42?p/.42*n:n-.001,k=Math.min(n-1,Math.floor(u)),s=SCANS[k],v=u-k,turn=st(p,.42,.5)
  z.y+=rise
  onPhone(c,z,()=>{
   if(turn<1){
    show(c,z,k?'scan-'+SCANS[k-1]:'scan-rest');tap(c,z,195,k===1?826:k?788:604,sp(v,.02,.16))
    if(v>.12){show(c,z,'found-'+s);const im=pic('needle-'+s),f=Math.min(13,Math.floor(sp(v,.14,.42)*14)),q=z.in/390;if(im&&f<13)c.drawImage(im,f*330,0,330,317,z.x+z.edge+30*q,z.y+z.edge+108*q,330*q,317*q);show(c,z,'scan-'+s,0,sp(v,.46,.56))}}
   show(c,z,'scan-rest',0,turn);show(c,z,moneyPic(),GAUGE_AT,st(P,.59,.64))})
  if(!b.phone)say(c,(P<.6?'billy':TYPICAL.name+'’s phone')+' · example',z.x+z.w*.5,z.y-14,15,'center')
  const zz=pile(b),names=(rows,A)=>{const tops=piles(zz,b,rows).at;rows.forEach((r,i)=>{c.globalAlpha=al*A(i);fit(c,(b.phone?'':r.cents+'¢ to ')+(b.phone?r.who+' '+r.cents+'¢':r.who),zz.near,tops[i],zz.room,b.phone?11:18)})}
  names(TYPICAL.rows,i=>{const at=.55+.2*TYPICAL.coin.indexOf(i)/100;return st(p,at+.02,at+.1)*(1-st(P,.6,.63))});names(TYPICAL.moved,()=>st(P,.72,.75));c.globalAlpha=al
 }}
const SCANS=['walmart','costco','eggs']

const ROUND=[['Struggling to stay alive','Enough to live on'],['Less time and health','Time and health'],['Less room to think','Room to think'],['Less say','A real say'],['Power and wealth pile up','Power is shared']]
const RING=['#60bea0','#739cea','#c1d971','#efbc55','#ec8866']
const turned=p=>st(p,.44,.66)
const principles={
 stand:(i,p,t,b)=>{
  const f=turned(p),R=Math.min(b.w,b.h)*(b.phone?.33:.38),u=((i*.618034+t/14000)%1),a0=-1.571+i%5*1.2566+(1-u)*5.2,r0=R*(.12+.95*u)
  const a1=-1.571+(i/CASTN)*6.283+t/30000,r1=R*(.93+.07*Math.sin(i*2.4)),x0=b.cx+Math.cos(a0)*r0,y0=b.cy+Math.sin(a0)*r0*.92,x1=b.cx+Math.cos(a1)*r1,y1=b.cy+Math.sin(a1)*r1
  return {x:mx(x0,x1,f),y:mx(y0,y1,f),s:mx((b.phone?.45:.6)+(b.phone?.5:.9)*u,b.phone?.75:1.25,f),a:mx(i%10<5?C01((u-.24)*5):0,1,f),c:blend(RING[i%5],'#5f7471',(1-u)*.85*(1-f))}},
 back(c,p,t,b){
  const f=turned(p),R=Math.min(b.w,b.h)*(b.phone?.33:.38),al=c.globalAlpha
  if(f<1){c.lineWidth=b.phone?5:9;for(let k=0;k<5;k++){c.globalAlpha=al*(1-f)*.5;c.strokeStyle=RING[k];c.beginPath();for(let j=0;j<=46;j++){const u=j/46,a=-1.571+k*1.2566+(1-u)*5.2,r=R*(.1+.97*u);c[j?'lineTo':'moveTo'](b.cx+Math.cos(a)*r,b.cy+Math.sin(a)*r*.92)}c.stroke()}
   c.globalAlpha=al*(1-f);const w=R*.24;tower(c,b.cx-w*.6,b.cy+R*.2,w,R*mx(.42,.62,sp(p,.08,.4)),RED,1)}
  if(f>0){c.globalAlpha=al*f;c.strokeStyle='#2f8f74';c.lineWidth=b.phone?3:5;c.beginPath();c.arc(b.cx,b.cy,R*.93,-1.571,-1.571+6.283*f);c.stroke()
   ;[3,4,2,0,1].sort((x,y)=>Math.sin(-1.571+x*1.2566)-Math.sin(-1.571+y*1.2566)).forEach((k,n)=>{const a=-1.571+k*1.2566,g=st(p,.55+n*.05,.72+n*.05),w=R*.2;if(g>.02)tower(c,b.cx+Math.cos(a)*R*.46-w*.65,b.cy+Math.sin(a)*R*.42+R*.2,w,R*.36*g,RING[k],1)})}
  ROUND.forEach(([bad,good],k)=>{const a=-1.571+k*1.2566,r=R*1.17,x=b.cx+Math.cos(a)*r*(b.phone?.98:1.05),y=b.cy+Math.sin(a)*r*1.02,side=Math.abs(Math.cos(a))<.1?'center':Math.cos(a)>0?'left':'right',z=b.phone?10.5:17
   const words=(s,A)=>{if(A<.02)return;c.globalAlpha=al*A;c.font=`650 ${z}px Archivo,Arial`;const w=s.split(' '),mid=Math.ceil(w.length/2),L=side==='center'||s.length<11?[s]:[w.slice(0,mid).join(' '),w.slice(mid).join(' ')];L.forEach((q,j)=>say(c,q,keep(c,q,x,side,z),y+(j-(L.length-1)/2)*z*1.15,z,side))}
   words(bad,(1-f*2)*sp(p,.03+k*.05,.08+k*.05));words(good,sp(f,.5,1))});c.globalAlpha=al
 }}
const CASTN=100
return {levers,dial,money,principles,pics:()=>PICS.forEach(pic),ready:()=>PICS.every(n=>pic(n))}
})()
