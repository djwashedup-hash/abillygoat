const num=n=>String(n).padStart(2,'0')
const textAt=(x,y,t,size=17,anchor='middle',color=ink,font='Mono')=>`<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="${font}" text-anchor="${anchor}">${t}</text>`
const tag=(x,y,n,c)=>`<circle cx="${x}" cy="${y}" r="22" fill="${c}" stroke="${ink}" stroke-width="1.6"/>${textAt(x,y+6,num(n))}`
const narrow=matchMedia('(max-width:760px)')
const word=n=>narrow.matches?Math.max(n,25):n
const sheet=(h,body)=>narrow.matches?`<g data-sheet="${h}">${body}</g>`:body
const wrapAt=(x,y,t,n,size,anchor='middle')=>t.split(' ').reduce((l,w)=>{const k=l.length-1;if(l[k]&&(l[k]+' '+w).length>n)l.push(w);else l[k]=l[k]?l[k]+' '+w:w;return l},['']).map((s,i)=>textAt(x,y+i*(size+6),s,size,anchor))
function draw(content,cls=''){
 const tall=/^<g data-sheet="(\d+)">/.exec(content)?.[1]
 $('art').innerHTML=`<svg class="${cls}${tall?' sheet':''}" viewBox="0 0 620 ${tall||510}" aria-hidden="true"><defs id="materials"></defs><g id="grid"></g><g id="drawing"></g></svg>`
 materials()
 if(tall)$('grid').replaceChildren()
 $('drawing').innerHTML=content
}
const slab=(x,y,w,d,h,c)=>{
 const f=(a,b,z)=>[x+a+b,y+.39*(a-b)-z]
 const face=(ps,col,tex='')=>poly(ps,ink,1.6,1,col)+(tex?poly(ps,'none',0,.5,'url(#'+tex+')'):'')
 return face([f(w,0,0),f(w,d,0),f(w,d,h),f(w,0,h)],blend(c,ink,.18),'hatch')+
 face([f(0,0,0),f(w,0,0),f(w,0,h),f(0,0,h)],c,'stippling')+
 face([f(0,0,h),f(w,0,h),f(w,d,h),f(0,d,h)],blend(c,paper,.52))
}
const wall=(x,y,body,side=false)=>`<g transform="matrix(1 ${side?-.39:.39} 0 1 ${x} ${y})">${body}</g>`
const rect=(x,y,w,h,c=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${ink}" stroke-width="1.4"/>`
function town(active=-1){
 const shop=slab(40,329,217,134,12,'#d7d6b9')+slab(68,304,181,103,96,palette[0])+
 wall(68,304,loop(6,i=>rect(8+28*i,-58,24,i===2||i===3?58:42,ink)+rect(11+28*i,-55,18,32,'#bce5d5'))+
 loop(12,i=>rect(i*15,-80,15,25,i%2?paper:'#239778')))+
 wall(249,375,loop(3,i=>rect(12+28*i,-58,22,42,ink)),true)+
 slab(64,213,189,110,11,palette[0])+wall(103,218,rect(0,-44,112,39,paper)+textAt(56,-18,'SHOP',26,'middle',ink,'Archivo'))+
 loop(12,i=>poly([[68+i*15,224+i*5.85],[83+i*15,229.85+i*5.85],[66+i*15,248+i*5.85],[51+i*15,242.15+i*5.85]],ink,1,1,i%2?paper:palette[0]))+
 line([150,367],[119,416],ink,1.5)+tag(110,430,1,paper)
 const mill=slab(103,169,165,114,11,'#dfdbc2')+slab(120,151,146,97,61,palette[3])+
 wall(120,151,loop(6,i=>rect(9+22*i,-47,17,29)))+wall(266,208,rect(14,-46,69,46)+loop(6,i=>rect(16,-44+i*7,65,4,palette[3])),true)+
 loop(3,i=>slab(134+i*32,87+i*12.48,23,23,50,palette[3])+slab(131+i*32,39+i*12.48,29,29,6,ink))+
 line([130,104],[77,90],ink,1.5)+tag(57,84,2,paper)
 const tower=slab(343,333,138,115,11,'#dfdbc2')+slab(360,309,113,92,212,palette[1])+
 loop(9,i=>wall(360,309,loop(5,j=>rect(7+j*21,-203+i*22,15,14,i===8&&[2,3].includes(j)?paper:ink)))+
 wall(473,353,loop(4,j=>rect(7+j*21,-203+i*22,15,14,'#cddffd')),true))+
 slab(355,99,123,102,9,palette[1])+slab(410,91,51,40,20,palette[1])+
 line([493,81],[523,40],ink,1.5)+tag(534,28,3,paper)
 const trees=[[71,207],[97,218],[337,256],[316,247],[357,420],[383,431],[409,442],[523,415]]
 const map=loop(2,i=>line(i? [66,192]:[54,390],i?[567,387]:[540,200],ink,29,.08))+
 loop(8,i=>line([305+i*5,315+i*2],[322+i*5,308+i*2],ink,2,.54))+
 trees.map(([x,y])=>`<path d="M${x} ${y}v-28" stroke="${ink}" stroke-width="3"/><ellipse cx="${x}" cy="${y-29}" rx="11" ry="19" fill="#c1d971" stroke="${ink}" stroke-width="1.5"/><ellipse cx="${x+3}" cy="${y-27}" rx="8" ry="16" fill="url(#stippling)"/>`).join('')
 return map+[shop,mill,tower].map((t,i)=>`<g class="pick ${active===i?'lit':''}" data-go="case${i}" opacity="${active<0||active===i?1:.48}"><g transform="${['translate(7 108) scale(.805)','translate(6 12) scale(.84)','translate(74 34) scale(.855)'][i]}">${t}</g></g>`).join('')
}
function receipt(scanned){
 return `<path d="M148 40H472V466l-9 -6${'-9 6 -9 -6 '.repeat(17)}-9 6Z" fill="#fffdf3" stroke="${ink}" stroke-width="2"/>`+
 textAt(310,95,'NORTH FOODS',32,'middle',ink,'Archivo')+textAt(310,125,'SAMPLE   /   CAD')+
 line([173,149],[447,149],ink)+items.map(([brand,price],i)=>`<g data-go="chain${i}" class="pick">${rect(171,167+53*i,278,46,scanned?'#cdf0dc':paper)}${textAt(184,196+53*i,brand,18,'start')}${textAt(434,196+53*i,price,18,'end')}</g>`).join('')+
 textAt(184,404,'TOTAL',21,'start')+textAt(432,404,money(cur.products.reduce((s,p)=>s+p.price,0)),21,'end')+
 loop(60,i=>rect(190+i*4,416,1+(i*i%5)/3,34))+(scanned?'<path class="scan" d="M121 377H499" stroke="#183fc1" stroke-width="4"/>':'')
}
function tower(group,pick){
 const poses=layout({kind:0,total:100,rows:group.shares.map(([name,n],i)=>({n,color:[0,1,3,5][i]}))})
 return poses.reverse().map(q=>{
  const s={...q,x:290,w:202,d:202,pitch:.245,y:260}
  const y=camera(s)(101,0,101)[1], i=s.idx, ty=104+i*99
  const closedOffset=(poses.length-1-2*i)*12*Math.cos(s.pitch)
  const logo=pick===i?printOn(camera(s)(-101,-s.h/2,101),camera(s)(-100,-s.h/2,101),camera(s)(-101,1-s.h/2,101),textAt(101,s.h/2+6,group.shares[i][0],17,'middle',ink,'Archivo')):''
  return box(s,pick===i,true).replace(/<\/g>$/,logo+'</g>').replace('<g data-i',`<g style="--gather:${closedOffset}px" class="floor ${pick===i?'lit':''}" data-i`)+
  `<g data-go="owner${item}${i}">${line([430,y],[491,ty],ink,1.4)}${tag(504,ty,i+1,paper)}${textAt(537,ty+6,group.shares[i][1]+'%',18,'start')}</g>`
 }).join('')+textAt(298,493,pick<0?group.name.toUpperCase()+'  /  EQUITY':group.shares[pick][0]+'  ·  '+group.shares[pick][1]+'%',18)
}
function wheel(){
 const xy=(a,r)=>[310+Math.sin(a)*r,255-Math.cos(a)*r]
 const arc=Math.PI/4
 return loop(4,i=>`<circle cx="310" cy="255" r="${84+34*i}" fill="none" stroke="${ink}" stroke-dasharray="2 5" opacity=".6"/>`)+
 loop(8,i=>{
  const a=arc*i, R=68+ratings[i]*1.26, start=a-arc/2+.025
  const point=(k,j)=>xy(start+(arc-.05)*j/5,51+(R-51)*k/4)
  const [x,y]=xy(a,225)
  const parts=loop(4,k=>loop(5,j=>{
   const A=point(k,j),B=point(k+1,j),C=point(k+1,j+1),D=point(k,j+1)
   const color=['#997ac9','#8da7e2','#70c5be','#a5cb73','#e5cd57'][Math.floor(ratings[i]/20)]
   return poly([A,B,C],ink,.85,1,blend(color,paper,((j+k)%4)*.11))+poly([A,D,C],ink,.85,1,blend(color,ink,.075*((j+k)%3)))
  }))
  return `<g class="sector" data-sector="${i}">${poly([xy(start,45),...Array.from({length:6},(_,j)=>xy(start+(arc-.05)*j/5,208)),xy(start+arc-.05,45)],'none',0,1,'transparent')}${parts}</g><g data-form="${i}" style="cursor:pointer">${textAt(x,y+6,forms[i][0],i===sector?21:17,'middle',i===sector?'#183fc1':ink,i===sector?'Book':'Mono')}</g>`
 })+(screen==='wheel'?joinButton():textAt(310,262,num(sector+1),22))
}
function books(){
 const poses=layout({kind:1,total:sections.length,rows:sections.map((_,i)=>({n:1,color:i%7}))})
 return poses.map((s,i)=>box({...s,x:301,w:282},chosen===i,true)).join('')
}
function opinions(k){
 return sheet(510,[0,1].map((g)=>{
 const y=76+g*212,n=cases[k].groups[g]
 return textAt(73,y,'Group '+(g+1),word(22),'start')+textAt(547,y,n+' of 20 agree',word(18),'end')+
 loop(20,i=>{const x=93+i%10*48,b=y+36+Math.floor(i/10)*60
 return `<g fill="${i<n?palette[0]:paper}" stroke="${ink}" stroke-width="1.6"><circle cx="${x}" cy="${b}" r="9"/><path d="M${x-15} ${b+35}v-9a15 15 0 0 1 30 0v9Z"/></g>`})
 }).join('')+textAt(310,475,'Filled = agreed   /   Example responses',word(16)))
}

function unionChart(active=-1){
 const cur=campaign.current,got=cur.pledged+(typeof pledge!=='undefined'&&pledge&&pledge.amount?pledge.amount:0)
 const order=cases.map((c,i)=>i).sort((a,b)=>tally(b)-tally(a)),best=Math.max(1,...order.map(tally)),W=500
 const share=Math.min(1,got/cur.aim)
 const bar=(k,x,y,w,h,on)=>rect(x,y,w,h,palette[[0,3,1,4,5,6][k%6]]).replace('<rect',on?'<rect':'<rect opacity=".5"')
 if(narrow.matches){
  const note=wrapAt(20,156,'Spending we aim to move away from '+cur.company,36,25,'start'),top=156+note.length*31
  return sheet(top+56+order.length*74,textAt(20,40,(campaign.month+' aim').toUpperCase(),25,'start')+textAt(20,72,money(got)+' of '+money(cur.aim)+' a month',25,'start')+
   rect(20,88,580,32,paper)+rect(20,88,Math.max(2,580*share),32,blue())+note.join('')+line([20,top-12],[600,top-12],ink,1,.5)+
   textAt(20,top+24,(campaign.nextMonth+' vote').toUpperCase(),25,'start')+
   order.map((k,r)=>{
    const y=top+66+r*74,w=Math.max(3,580*tally(k)/best),on=active===k,inside=w>500
    return `<g class="pick ${on?'lit':''}" data-go="case${k}" style="cursor:pointer">${textAt(20,y,cases[k].name,27,'start',ink,'Archivo')}${bar(k,20,y+10,w,30,active<0||on)}${textAt(inside?w+10:w+30,y+34,String(tally(k)),25,inside?'end':'start')}</g>`
   }).join(''))
 }
 let out=textAt(60,44,(campaign.month+' aim').toUpperCase(),16,'start')+
  textAt(560,44,money(got)+' of '+money(cur.aim)+' a month',16,'end')+
  rect(60,58,W,26,paper)+rect(60,58,Math.max(2,W*share),26,blue())+
  textAt(60,112,'Spending we aim to move away from '+cur.company,15,'start')+line([60,136],[560,136],ink,1,.5)+
  textAt(60,170,(campaign.nextMonth+' vote').toUpperCase(),16,'start')
 const rowH=Math.min(74,(490-190)/order.length)
 order.forEach((k,r)=>{
  const y=196+r*rowH,w=Math.max(3,W*tally(k)/best),on=active===k
  out+=`<g class="pick ${on?'lit':''}" data-go="case${k}" style="cursor:pointer">`+
   textAt(60,y+4,cases[k].name,19,'start',ink,'Archivo')+
   bar(k,60,y+14,w,rowH>50?24:18,active<0||on)+
   textAt(60+w+8>520?552:60+w+8,y+(rowH>50?32:28),String(tally(k)),18,60+w+8>520?'end':'start')+`</g>`
 })
 return out
}
const blue=()=>'#183fc1'

function gaugeArt(s){
 const cx=310,cy=300,R1=210,R2=150,N=24,counted=s.big+s.local
 const pt=(a,r)=>[cx+Math.cos(a)*r,cy-Math.sin(a)*r]
 const cols=['#ec8866','#efbc55','#c1d971','#60bea0']
 let out=textAt(310,44,'MONEY SCREEN · SAMPLE BASKET',word(16))
 for(let i=0;i<N;i++){
  const a0=Math.PI*(1-i/N),a1=Math.PI*(1-(i+1)/N)-.012,c=cols[Math.min(3,Math.floor(i/N*4))]
  out+=poly([pt(a0,R1),pt(a1,R1),pt(a1,R2),pt(a0,R2)],ink,1.2,1,c)
 }
 const p=counted?s.local/counted:.5,a=Math.PI*(1-p),tip=pt(a,R1-10),base=pt(a,28)
 out+=line([cx,cy],tip,ink,5)+`<circle cx="${cx}" cy="${cy}" r="14" fill="${ink}"/>`
 if(narrow.matches){
  let y=cy+192
  const say=t=>{const l=wrapAt(310,y,t,36,25);y+=l.length*31+8;return l.join('')}
  out+=textAt(20,cy+36,'Big corporations',25,'start')+wrapAt(600,cy+36,'Local, independent, co-op',20,25,'end').join('')+
   textAt(310,cy+118,money(s.big)+' a month',44,'middle',ink,'Archivo')+textAt(310,cy+148,counted?'goes to big corporations':'Nothing placed yet.',25)
  if(!counted)out+=say('The needle rests.')
  else out+=say(money(counted)+' in purchases with a known seller type')
  if(s.none>0)out+=say(money(s.none)+' a month has no ownership record, so it is not counted')
  return sheet(y-10,out)
 }
 out+=textAt(cx-R1,cy+30,'Big corporations',15,'start')+textAt(cx+R1,cy+30,'Local, independent, co-op',15,'end')
 out+=textAt(310,cy+86,money(s.big)+' a month',40,'middle',ink,'Archivo')+textAt(310,cy+116,counted?'goes to big corporations':'Nothing placed yet. The needle rests.',18)
 if(counted)out+=textAt(310,cy+150,money(counted)+' in purchases with a known seller type',17)
 if(s.none>0)out+=textAt(310,cy+180,money(s.none)+' a month has no ownership record, so it is not counted',14)
 return out
}
