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
function receipt(scanned){
 return `<path d="M148 40H472V466l-9 -6${'-9 6 -9 -6 '.repeat(17)}-9 6Z" fill="#fffdf3" stroke="${ink}" stroke-width="2"/>`+
 textAt(310,108,'YOUR RECEIPT',32,'middle',ink,'Archivo')+line([173,149],[447,149],ink)+
 loop(4,i=>rect(171,167+53*i,278,46,scanned?'#cdf0dc':paper)+rect(184,186+53*i,110+i*37%70,8,'#9fb5ab')+rect(400,186+53*i,34,8,'#9fb5ab'))+
 loop(60,i=>rect(190+i*4,416,1+(i*i%5)/3,34))+(scanned?'<path class="scan" d="M121 377H499" stroke="#183fc1" stroke-width="4"/>':'')
}
const wheelRings=()=>loop(4,i=>`<circle cx="310" cy="255" r="${84+34*i}" fill="none" stroke="${ink}" stroke-dasharray="2 5" opacity=".6"/>`)
const wheelXY=(a,r)=>[310+Math.sin(a)*r,255-Math.cos(a)*r]
function wheelSlice(i,n,picked){
 const arc=Math.PI/4,R=n===null?144:68+n*1.25,start=arc*i-arc/2+.025
 const point=(k,j)=>wheelXY(start+(arc-.05)*j/5,51+(R-51)*k/4)
 return poly([wheelXY(start,45),...Array.from({length:6},(_,j)=>wheelXY(start+(arc-.05)*j/5,208)),wheelXY(start+arc-.05,45)],'none',0,1,'transparent')+loop(4,k=>loop(5,j=>{
  const A=point(k,j),B=point(k+1,j),C=point(k+1,j+1),D=point(k,j+1)
  const color=n!==null?['#997ac9','#8da7e2','#70c5be','#a5cb73','#e5cd57'][Math.min(4,Math.floor(n/20))]:picked?'#f4ce64':'#cfe1a6'
  return poly([A,B,C],ink,.85,1,blend(color,paper,((j+k)%4)*.11))+poly([A,D,C],ink,.85,1,blend(color,ink,.075*((j+k)%3)))
 }))
}
const wheelName=(i,on)=>{const [x,y]=wheelXY(Math.PI/4*i,225);return textAt(x,y+6,forms[i][0],on?21:17,'middle',on?'#183fc1':ink,on?'Book':'Mono')}
function wheel(){
 return wheelRings()+
 loop(8,i=>{
  const n=screen==='wheel'?myGrade(i):null
  return `<g class="sector" data-sector="${i}">${wheelSlice(i,n,i===sector&&screen==='wheel')}</g><g data-form="${i}" style="cursor:pointer">${wheelName(i,i===sector)}</g>`
 })+(screen==='wheel'?joinButton():textAt(310,262,num(sector+1),22))
}
function books(){
 const poses=layout({kind:1,total:sections.length,rows:sections.map((_,i)=>({n:1,color:i%7}))})
 return poses.map((s,i)=>box({...s,x:301,w:282},chosen===i,true)).join('')
}
