const TABLE=[
 ['Cereal box','Who owns it?','',0,392,128],
 ['Receipt','What did I buy? · practice','receipt',-1,228,424],
 ['Shopping bag','Where else can I go?','',4,607,262],
 ['Kitchen scale','Where does my money go? · practice','basket',-1,512,420],
 ['Newspaper','What is on public record?','',3,196,262],
 ['Phone','Who do I call? · practice','site-2',-1,206,96],
 ['Wealth Wheel','Who does this well?','wheel-0',-1,662,104]
]
const TABLE_SLICE=[0,0,0,6,1]
function tableWindow(w,h,lit){
 const cx=w/2,cy=h*.43,r=h*.36
 const house=(x,s,c,roof)=>rect(x,h-s,s,s,c)+poly([[x-3,h-s],[x+s/2,h-s*1.6],[x+s+3,h-s]],ink,1.2,1,roof)+rect(x+s*.36,h-s*.5,s*.28,s*.5,ink)
 const at=(t,k)=>[cx+Math.sin(t)*k,cy-Math.cos(t)*k]
 return rect(-6,-6,w+12,h+12,'#fffbed')+rect(0,0,w,h,'#bcdfec')+`<path d="M0 ${h}V${h*.72}Q${w*.3} ${h*.55} ${w*.6} ${h*.72}T${w} ${h*.68}V${h}z" fill="#a9cf83" stroke="${ink}" stroke-width="1.2"/>`+
  house(w*.05,h*.2,'#f3dfbd','#ee906d')+house(w*.27,h*.16,'#e3e9f0','#739cea')+house(w*.61,h*.17,'#f3dfbd','#ee906d')+house(w*.8,h*.21,'#e3e9f0','#739cea')+
  line([cx,0],[cx,cy-r],ink,1.6)+
  `<g class="tw-wheel">`+loop(8,i=>{const m=i*Math.PI/4,k=Math.PI/8-.03,on=i===lit
   return `<path d="M${P(at(m,3))}L${P(at(m-k,on?r*1.14:r))}A${r} ${r} 0 0 1 ${P(at(m+k,on?r*1.14:r))}Z" fill="${on?'#efbc55':'#fffbed'}" stroke="${ink}" stroke-width="${on?2:1.1}"/>`})+circle(cx,cy,r*.2,'#fffbed')+'</g>'+
  rect(-10,h+4,w+20,7,'#d9a86f')
}
function tableArt(){
 const oak='#d9a86f',white='#fffbed',gold='#efbf53',coral='#e6835c',jade='#61bfa0',leaf='#b4cc67',blue='#769fdf'
 const on=(u,v)=>[150+u+v,318+.39*(u-v)]
 const leg=(u,v)=>{const [x,y]=on(u,v);return slab(x,y+72,13,13,62,oak)}
 const part=(i,body)=>`<g class="pick tb tb-${i}" data-table="${i}">${body}</g>`
 const name=BT_COMPANIES.find(c=>c[0]===BT.id)?.[1]||towerName(BT.id)
 const box=(()=>{
  const [x,y]=on(62,136),bands=[[24,palette[4]],[22,palette[3]],[46,white],[20,palette[1]],[20,palette[0]]]
  let z=0
  return bands.map(([h,c],k)=>{
   const words=(name.length>36?name.slice(0,35)+'…':name).split(' ').reduce((l,w)=>{if(l.length&&(l.at(-1)+' '+w).length<=12)l[l.length-1]+=' '+w;else l.push(w);return l},[]),size=words.length>1?Math.min(11,30/words.length):Math.min(19,120/Math.max(1,name.length))
   const print=k===2?wall(x,y-z,rect(5,-h+4,74,h-8,white)+words.map((w,n)=>textAt(42,-h/2+size*.36+(n-(words.length-1)/2)*(size+1.5),esc(w),size)).join('')):k===4?wall(x,y-z,textAt(42,-6,'WHO OWNS',11,'middle',ink,'Archivo')):''
   const out=`<g class="bx" style="--up:${-k*15}px">${slab(x,y-z,84,36,h,c)}${print}</g>`
   z+=h
   return out
  }).join('')
 })()
 const flat=(u,v,body)=>{const [x,y]=on(u,v);return `<g transform="matrix(1 .39 1 -.39 ${x} ${y})">${body}</g>`}
 const receipt=flat(108,8,`<path d="M0 0L6 5L12 0L18 5L24 0L30 5L36 0L42 5L48 0V92H0z" fill="${white}" stroke="${ink}" stroke-width="1.4"/>`+
  loop(5,k=>`<g class="rl" style="--k:${k}">${rect(6,74-k*13,36,9,k===4?ink:'#cdf0dc')}</g>`)+rect(8,84,32,4,ink)+`<g class="rs">${line([-5,86],[53,86],'#1e43c4',3)}</g>`)
 const bag=(()=>{const [x,y]=on(150,168)
  return `<g class="bi">${slab(x+20,y-50,22,16,50,jade)+wall(x+20,y-50,rect(4,-40,14,18,white))}</g>`+slab(x,y,56,34,70,'#cfa06c')+wall(x,y,`<path d="M18 -52v-16a10 10 0 0 1 20 0v16" fill="none" stroke="${ink}" stroke-width="2.4"/>`+rect(12,-42,32,22,leaf)+textAt(28,-27,'LOCAL',10,'middle',ink,'Archivo'))
 })()
 const scale=(()=>{const [x,y]=on(184,66)
  return slab(x,y,48,40,38,blue)+wall(x,y,circle(24,-19,15,white)+loop(5,k=>circle(24+11*Math.sin(-1.2+k*.6),-19-11*Math.cos(-1.2+k*.6),1,ink))+`<g transform="translate(24 -17)"><g class="nd">${line([0,2],[0,-11],'#c0392b',2.4)}</g></g>`)+
   `<ellipse cx="${x+44}" cy="${y-44}" rx="46" ry="16" fill="${white}" stroke="${ink}" stroke-width="1.6"/><ellipse cx="${x+44}" cy="${y-46}" rx="34" ry="10" fill="#dfe7e2" stroke="${ink}"/>`+
   circle(x+34,y-54,10,coral)+circle(x+52,y-53,10,leaf)
 })()
 const paperSheet=(k)=>rect(0,0,66,78,white)+rect(6,62,54,10,ink)+rect(6,34,24,22,k?jade:blue)+loop(6,j=>line([34,56-j*4.4],[60,56-j*4.4],ink,1.2))+loop(6,j=>line([6,28-j*4.4],[60,28-j*4.4],ink,1.2))
 const news=flat(14,46,rect(5,-5,66,78,'#d8d2bb')+`<g class="nw">${paperSheet(1)}</g>`+paperSheet(0))
 const phone=wall(60,370,rect(96,-178,66,96,'#b9a1dd')+circle(129,-124,24,white)+loop(9,k=>circle(129+17*Math.sin(.6+k*.6),-124+17*Math.cos(.6+k*.6),3,ink))+`<g class="ph">${rect(88,-172,82,17,ink)+rect(84,-172,20,28,ink)+rect(154,-172,20,28,ink)}</g>`+`<path d="M108 -82q-8 22 6 26t4 24" fill="none" stroke="${ink}" stroke-width="2.4"/>`,true)
 const points={1:[282,362],3:[446,366],4:[232,300]}
 const marks=TABLE.map(([label,,,,x,y],i)=>`<g class="pick" data-table="${i}">${points[i]?line([x,y],points[i],ink,1.4):''}<circle cx="${x}" cy="${y}" r="30" fill="transparent"/>${tag(x,y,i+1,white)}</g>`).join('')
 return `<g transform="translate(-32 14) scale(.9)" class="table">
  <g class="room">${interiors.base('#e0b45f')}</g>
  ${part(6,wall(380,245.2,groupAt(120,-186,1,tableWindow(166,128,-1))))}${part(5,phone)}
  <g class="room">${interiors.plant(640,356,.8)}${leg(4,212)+leg(4,4)+leg(212,212)+leg(212,4)}${slab(150,330,230,230,12,oak)}</g>
  ${part(4,news)}${part(0,box)}${part(2,bag)}${part(1,receipt)}${part(3,scale)}
  <g class="room marks">${marks}</g></g>`
}
const tableKey=()=>`<div id="bt-table" role="group" aria-label="On the table">${TABLE.map(([name,q],i)=>`<button data-table="${i}" id="tb-${i}"><span class="num">${num(i+1)}</span><span><b>${name}</b><small>${q}</small></span></button>`).join('')}</div>`
const TABLE_MS=720
let tableTimer
function tableOpen(i){
 const [,,route,tab]=TABLE[i],from=location.hash
 const leave=()=>{
  if(location.hash!==from)return
  if(tab<0)return go(route)
  Object.assign(BT,{tab,pick:-1});go('billy-'+BT.id)
 }
 clearTimeout(tableTimer)
 if(!motion||!BT.table)return leave()
 for(const g of art.querySelectorAll('.tb'))g.classList.toggle('opening',+g.dataset.table===i)
 art.querySelector('.table')?.classList.add('busy')
 tableTimer=setTimeout(leave,TABLE_MS)
}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-table]')
 if(t)return tableOpen(+t.dataset.table)
 const w=e.target.closest('[data-window]')
 if(w)go('wheel-'+w.dataset.window)
})
