const $=id=>document.getElementById(id)
const drawing=$('drawing')
const palette=['#60bea0','#739cea','#c1d971','#efbc55','#ec8866','#b7a5d5','#80c9d2']
const clamp=x=>Math.max(0,Math.min(1,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
const mix=(a,b,t)=>a+(b-a)*t
const blend=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(mix(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('')
const P=p=>p.map(x=>x.toFixed(2)).join(',')
const path=(pts,c,w=1,o=1,fill='none',other='')=>`<path d="M${pts.map(P).join('L')}" stroke="${c}" stroke-width="${w}" opacity="${o}" fill="${fill}" ${other}/>`
const poly=(pts,...args)=>path([...pts,pts[0]],...args)
const line=(a,b,...args)=>path([a,b],...args)
const loop=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const ink='#143730',paper='#faf7e8'
function materials(){
 $('grid').innerHTML=loop(4,i=>{
  const x=i%2?558:42,y=i<2?28:512
  return line([x-8,y],[x+8,y],ink,1,.56)+line([x,y-8],[x,y+8],ink,1,.56)
 })
 $('materials').innerHTML=`
 <pattern id="stippling" width="5" height="5" patternUnits="userSpaceOnUse">
   <circle cx="1" cy="1" r=".72" fill="${ink}"/>
   <circle cx="3.5" cy="3.5" r=".72" fill="${ink}"/>
 </pattern>
 <pattern id="hatch" width="4.3" height="4.3" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
   <path d="M0 0V4.3" stroke="${ink}" stroke-width="1.7"/>
 </pattern>`
}
function printOn(o,u,v,content){
 const tr=[u[0]-o[0],u[1]-o[1],v[0]-o[0],v[1]-o[1],...o]
 return '<g transform="matrix('+tr.join(' ')+')">'+content+'</g>'
}
function layout(v){
 const n=v.rows.length,book=v.kind===1
 const occupied=book?462:232
 const gaps=book?7:46
 let offset=-(occupied+(n-1)*gaps)/2
 return v.rows.map((r,i)=>{
  const size=book?occupied/n:occupied*r.n/v.total
  const pose={x:book?322:284,y:book?230:270,w:book?310:252,
   d:book?122:252,h:size,v:offset+size/2,
   roll:book?-Math.PI/2:0,yaw:book?-.42:.7854,pitch:book?.32:.307,
   alpha:1,scale:1,idx:i,color:r.color,kind:v.kind,decor:1}
  offset+=size+gaps
  return pose
 })
}
function camera(s){
 const cr=Math.cos(s.roll),sr=Math.sin(s.roll),ca=Math.cos(s.yaw),sa=Math.sin(s.yaw)
 const cp=Math.cos(s.pitch),sp=Math.sin(s.pitch)
 return (x,y,z)=>{
  y+=s.v
  const X=x*cr-y*sr,Y=x*sr+y*cr,Z=z*ca-X*sa
  return [s.x+s.scale*(X*ca+z*sa),s.y+s.scale*(Y*cp+Z*sp)]
 }
}
function box(s,lit,canTap){
 const f=camera(s),c=palette[s.color],book=s.kind===1
 const [w,h,d]=[s.w/2,s.h/2,s.d/2],weight=lit?2.65:1.55
 const a=f(-w,-h,d),b=f(w,-h,d),e=f(w,h,d),g=f(-w,h,d)
 const A=f(-w,-h,-d),B=f(w,-h,-d),E=f(w,h,-d),G=f(-w,h,-d)
 const X=Math.sin(s.yaw)*Math.cos(s.roll)+Math.tan(s.pitch)*Math.sin(s.roll)
 const Y=Math.tan(s.pitch)*Math.cos(s.roll)-Math.sin(s.yaw)*Math.sin(s.roll)
 const left=X>0?[A,a,g,G]:[B,b,e,E], top=Y>0?[A,B,b,a]:[G,E,e,g]
 const face=(pts,fill,texture,opacity)=>poly(pts,ink,weight,1,fill)+
   (texture?poly(pts,'none',0,opacity,'url(#'+texture+')'):'')
 const dark=blend(c,ink,.19),pale=blend(c,paper,.55)
 const faces=face(left,book?paper:c,book?'':'stippling',.42)+
   face(top,book?dark:pale,book?'hatch':'',.55)+
   face([a,b,e,g],book?c:dark,book?'stippling':'hatch',book?.30:.65)
 let detail=''
 if(book){
   if(X<0){
    detail+=poly([f(w,-h+2,-d+3),f(w,-h+2,d-4),f(w,h-2,d-4),f(w,h-2,-d+3)],ink,1,1,paper)
    detail+=loop(Math.floor(h/2),j=>{
     const pos=-h+4+j*4
     return line(f(w,pos,-d+4),f(w,pos,d-4),ink,.7,.52)
    })
   }
   detail+=[-.91,-.87,-.58,.84,.88].map(k=>line(f(w*k,-h,d),f(w*k,h,d),ink,1.25)).join('')
   const size=Math.min(30,h*1.25)
   detail+=printOn(f(0,0,d),f(0,1,d),f(-1,0,d),`
    <circle cy="${w*.73}" r="${Math.min(h*.48,10)}" fill="${ink}"/>
    <circle cy="${w*.73}" r="${Math.min(h*.22,5)}" fill="${paper}"/>`)
 }else if(Y>0){
   const margin=9
   detail=poly([f(-w+margin,-h,-d+margin),f(w-margin,-h,-d+margin),
    f(w-margin,-h,d-margin),f(-w+margin,-h,d-margin)],ink,1,.76)
 }
 return `<g ${canTap?'data-i="'+s.idx+'"':''}>${faces}<g opacity="${s.decor}" pointer-events="none">${detail}</g></g>`
}
function marker(s,_,list){
 const f=camera(s),i=s.idx
 const color=ink
 let p=s.kind===1?f(-s.w/2,0,s.d/2):f(s.w/2,0,s.d/2)
 const scale=document.getElementById('model').getScreenCTM()?.a||1
 const fs=Math.max(17,Math.ceil(14.5/scale))
 let rad=Math.max(21,Math.round(fs*1.25)),y=478
 if(s.kind===1&&list){
  const xs=list.map(o=>camera(o)(-o.w/2,0,o.d/2)[0]).sort((m,n)=>m-n)
  const gap=Math.min(...xs.slice(1).map((v,k)=>v-xs[k]))
  if(gap<2*rad+4){rad=Math.max(19,Math.round(fs*1.02));y=i%2?459+2*rad+6:459}
  if(2*gap<2*rad+4)return ''
 }
 const [x]=s.kind===1?[p[0]]:[526]
 if(s.kind!==1)y=p[1]-32
 return `<g data-i="${i}" style="--tag:${palette[s.color]}">${line(p,[x,y],color,1.4,.84)}
 <circle cx="${x}" cy="${y}" r="${rad}" fill="${paper}" stroke="${color}" stroke-width="1.2"/>
 <text x="${x}" y="${y+fs*.35}" text-anchor="middle" font-size="${fs}" fill="${color}">${num(i+(state.offset||0))}</text></g>`
}
function render(poses,interactive=false,markers=interactive){
 const list=poses.slice()
 if(list[0]?.kind!==1)list.reverse()
 drawing.innerHTML='<g opacity="'+(list[0]?.alpha??1)+'">'+list.map(s=>box(s,false,interactive)).join('')+'</g>'+
 (markers?list.map((s,k,all)=>marker(s,k,all)).join(''):'')
}
function between(a,b,k){
 const r={...a}
 for(const key of ['x','y','w','d','h','v','yaw','pitch','roll','alpha','scale','decor'])r[key]=mix(a[key],b[key],k)
 return r
}
function flight(old,next,which,t,reverse){
 const focus=old[which],target=next[0]
 const take=ease(t/.34),turn=ease((t-.28)/.41),split=ease((t-.69)/.31)
 const shell={...target,v:0,h:next.reduce((n,b)=>n+b.h,0),decor:0}
 const p=camera(focus)(0,0,0)
 const picked={...focus,v:0,x:p[0],y:p[1]}
 const out={...picked,x:196,y:290,scale:1.08,decor:0}
 const moving=between(between(picked,out,take),shell,turn)
 moving.y-=36*Math.sin(turn*Math.PI)
 moving.yaw+=.36*Math.sin(turn*Math.PI)
 const others=old.filter(s=>s!==focus).map(s=>({...s,x:s.x+115*take,
   y:s.y-32*take,scale:1-.39*take,alpha:1-ease(t/.46)}))
 if(t<.69){
  render(others,reverse&&t<.28,false)
  drawing.insertAdjacentHTML('beforeend',box(moving,true,reverse&&t<.18))
 }else{
  let offset=-shell.h/2
  render(next.map((s,i)=>{
   const start={...s,v:offset+s.h/2,decor:0}
   offset+=s.h
   const opened=between(start,s,split)
   opened.v+=Math.sin(split*Math.PI)*(s.v*.085)
   opened.y-=Math.sin(split*Math.PI)*Math.sin(1.3*i)*7
   return opened
  }),!reverse,false)
 }
}
