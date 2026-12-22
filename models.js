const tone=['#77a4ec','#e5af59','#a494db','#65c5a7','#ee906d','#a8c26f','#efc74e']
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="1.5"/>`
const groupAt=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
const lift=body=>`<g class="lift">${body}</g>`
function tree(x,y,s=1){
 return groupAt(x,y,s,`<ellipse cx="6" cy="0" rx="15" ry="5" fill="#19372b22"/>${rect(-1,-22,2,22)}<ellipse cy="-26" rx="11" ry="20" fill="#bfda74" stroke="${ink}" stroke-width="1.5"/><ellipse cy="-26" rx="11" ry="20" fill="url(#stippling)"/>`)
}
const windowRow=(n,y,w=11)=>loop(n,k=>rect(6+k*(w+5),y,w,12,k%3===2?paper:ink))
function building(i,local=false){
 const c=local?['#87bea2','#dcaa65','#7aa3e1','#df895e','#8fc9b6','#c4d778','#dfbc69'][i]:tone[i]
 const base=slab(-82,0,98,66,7,'#d4d3b0')
 const shell=(h,w=90,d=56)=>slab(-73,-7,w,d,h,c)
 const front=body=>wall(-73,-7,body)
 const sign=(y,label)=>front(rect(4,y,82,23,paper)+textAt(45,y+17,label,15,'middle',ink,'Archivo'))
 const roof=(h,extra='')=>lift(slab(-78,-7-h,95,61,6,c)+extra)
 const shade=front(loop(8,j=>poly([[j*11,-45],[j*11+11,-45],[j*11+6,-36],[j*11-5,-36]],ink,1,1,j%2?c:paper)))
 const door=front(rect(37,-33,16,33)+rect(40,-30,10,17,paper)+rect(6,-30,25,20,paper)+rect(59,-30,25,20,paper))
 let b
 if(local&&i===0){
  b=shell(68)+door+sign(-63,'HALL')+roof(68,slab(-32,-83,36,36,32,paper)+wall(-32,-83,circle(18,-16,11,paper)+path([[18,-24],[18,-16],[24,-15]],ink,2))+slab(-36,-115,40,40,5,c))
 }else if(local&&i===1){
  b=shell(42)+door+roof(42,loop(3,j=>slab(-56+j*22,-60+j*8.58,17,32,9+8*j,'#f1cd54')))
 }else if(local&&i===2){
  b=shell(48)+door+roof(48,slab(-58,-61,39,31,14,'#96b7c9')+slab(-53,-75,33,27,10,'#e6bc7b')+slab(-48,-85,29,25,9,paper))
 }else if(local&&i===4){
  b=shell(52)+front(rect(9,-40,54,39,paper)+loop(5,j=>rect(10,-38+7*j,52,1,ink))+rect(69,-32,14,32))+roof(52,slab(-22,-75,19,17,33,'#b9694c'))
 }else if(local&&i===5){
  b=loop(3,k=>slab(-73+32*k,-7+12.48*k,23,55,9,'#b2895b')+loop(4,j=>circle(-62+32*k+j*13,-25+12.48*k-j*5,7,k%2?'#89b870':'#c2d96e')))
 }else if(local&&i===6){
  b=lift(loop(8,k=>{const point=a=>[42*Math.cos(a),-33+42*Math.sin(a)];return poly([[0,-33],point(k*.785),point((k+1)*.785)],ink,1.5,1,palette[k%7])})+circle(0,-33,10,paper))
 }else if(i===0){
  b=shell(107)+front(loop(5,k=>windowRow(5,-99+k*19)))+wall(17,28,loop(5,k=>windowRow(3,-99+k*19)),true)+roof(107,slab(-34,-123,39,30,15,c))
 }else if(i===1){
  b=shell(29)+front(windowRow(5,-22))+roof(29)+lift(path([[-28,-45],[0,-139],[26,-25],[-20,-62],[15,-68],[-10,-91],[10,-94],[-28,-45]],ink,3)+
   loop(3,k=>`<path d="M${-14-k*10} ${-126-k*6}q-17 16 0 ${32+k*9} M${14+k*10} ${-126-k*6}q17 16 0 ${32+k*9}" fill="none" stroke="${ink}" stroke-width="2.6"/>`)+circle(0,-113,9,'#f18662'))
 }else if(i===2||i===5){
  b=shell(52)+front(loop(5,k=>rect(6+17*k,-46,10,45,paper)))+roof(52,front(poly([[-4,-58],[45,-88],[94,-58]],ink,1.5,1,paper)+circle(45,-70,6,c))+(i===2?rect(-2,-122,2,35)+rect(0,-122,27,16,'#e98564'):''))
 }else if(i===3){
  b=shell(48)+door+shade+roof(48,sign(-74,local?'MARKET':'SHOP'))
 }else if(i===4){
  b=shell(71)+door+roof(71,sign(-68,'CINEMA')+front(loop(8,j=>circle(10+10*j,-40,2,paper))))+wall(17,28,circle(28,-41,17,paper)+poly([[24,-50],[24,-32],[36,-41]],ink,1,1,ink),true)
 }else{
  b=shell(48)+sign(-38,'VOTE')+roof(48,line([-28,-69],[25,-48],ink,5)+wall(-17,-65,rect(0,-47,33,47,paper)+path([[5,-28],[15,-18],[27,-38]],ink,3)))
 }
 return base+b
}
const spots=[[310,150],[131,182],[489,185],[310,277],[122,333],[498,336],[310,444]]
const pins=[[413,62],[50,112],[568,122],[219,232],[41,402],[568,401],[412,460]]
function streets(local,selected=-1){
 const road=(x,y,z,t)=>line([x,y],[z,t],'#d7d9c9',21)+`<path d="M${x},${y} L${z},${t}" stroke="#fffcee" stroke-width="2" stroke-dasharray="9 8"/>`
 let s=road(33,108,576,320)+road(42,313,579,103)+road(44,257,571,463)+road(41,463,576,254)
 s+=loop(7,k=>line([276+k*6,199+k*2.34],[288+k*6,194+k*2.34],paper,3))
 s+=[[204,132],[228,138],[395,134],[40,231],[68,244],[549,246],[575,235],[217,370],[242,382],[376,378],[401,369],[160,426],[462,424]].map(([x,y],k)=>tree(x,y,(local?1.05:.78)+.1*(k%3))).join('')
 return `<g opacity="${selected<0?1:.28}">${s}</g>`+spots.map(([x,y],i)=>{
  const [px,py]=pins[i],route=(local?'place':'site')+'-'+i
  const funded=local&&chosenCards().some(r=>BUILDING[r.id]===i)
  return `<g style="--x:${x}px;--y:${y}px;--dx:${310-x}px;--dy:${(i<2?357:300)-y}px" class="building ${selected===i?'selected':''} ${funded?'funded':screen==='pool'&&Object.values(BUILDING).includes(i)?'future':''}" data-route="${i===selected?(local?'parley':'city'):route}">
  ${line([px,py],[x,y-12],ink,1.4)}${groupAt(x,y,1,building(i,local))}
  ${tag(px,py,i+1,funded?'#92dca6':selected===i?'#f4ce64':paper)}
  ${funded?circle(px+16,py-16,11,ink)+textAt(px+16,py-11,'✓',14,'middle',paper,'Arial'):''}
  </g>`
 }).map((v,i)=>[i===selected?1:0,v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')
}
