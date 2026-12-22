const interiors=(()=>{
 const gold='#efbf53', coral='#e6835c', blue='#769fdf', jade='#61bfa0', leaf='#b4cc67', lilac='#b9a1dd'
 const white='#fffbed', oak='#d9a86f'
 const txt=(x,y,t,size=14,c=ink)=>textAt(x,y,t,size,'middle',c,'Archivo')
 const g=(x,y,content)=>groupAt(x,y,1,content)
 const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${ink}" stroke-width="1.5"/>`
 const shadow=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.29}" fill="#12372e24"/>`
 const marker=(i,x,y)=>g(x,y,circle(0,0,21,white)+textAt(0,6,num(i+1),17))
 const part=(i,body,x,y)=>`<g class="specimen" data-object="${i}">${body}${marker(i,x,y)}</g>`
 const face=(left,s)=>left?wall(60,370,s,true):wall(380,245.2,s)
 const mat=(x,y,w,d,c)=>poly([[x,y],[x+w,y+.39*w],[x+w+d,y+.39*(w-d)],[x+d,y-.39*d]],ink,1.5,1,c)
 function base(c,tile=false){
  const lines=loop(9,j=>{
   const a=32*(j+1)
   return line([60+a,370-.39*a],[380+a,494.8-.39*a],ink,.9,.28)+line([60+a,370+.39*a],[380+a,245.2+.39*a],ink,.9,.28)
  })
  const floor=tile?loop(50,k=>{
   const v=Math.floor(k/5)*32,u=(k%5)*64+v%64
   return mat(60+u+v,370+(u-v)*.39,32,32,'#14373010').replace('stroke-width="1.5"','stroke-width="0"')
  }):''
  return mat(71,385,322,322,'#bbc1aa')+slab(60,388,320,320,18,'#d6ca9c')+floor+lines+
   [true,false].map(left=>face(left,rect(0,-208,320,208,blend(c,white,left?.54:.72))+
   rect(0,-208,320,208,'url(#stippling)').replace('<rect','<rect opacity=".15"')+
   rect(0,-48,320,48,c)+loop(20,k=>line([k*16,-48],[k*16,0],ink,.7,.6))+
   rect(0,-51,320,5,white)+rect(0,-8,320,8,ink)+rect(0,-211,320,8,c)+
   rect(left?0:313,-206,7,206,c))).join('')+rect(375,35,10,210,c)
 }
 function clockFace(x,y){
  return g(x,y,circle(0,0,22,gold)+circle(0,0,18,white)+loop(12,i=>circle(14*Math.sin(i*Math.PI/6),14*Math.cos(i*Math.PI/6),.75,ink))+path([[-8,-4],[0,0],[6,-11]],ink,2.6))
 }
 function plant(x,y,s=1){
  return groupAt(x,y,s,shadow(4,3,25)+poly([[-19,-31],[-14,0],[14,0],[19,-31]],ink,2,1,coral)+rect(-21,-34,42,7,oak)+
   loop(7,j=>`<g transform="rotate(${(j-3)*22} 0 -35)">${oval(0,-53-j%3*3,7,25,j%2?jade:leaf)}${line([0,-32],[0,-70],ink,1)}</g>`))
 }
 function glass(x,y,w,h){
  return g(x,y,rect(-5,-5,w+10,h+10,white)+rect(0,0,w,h,'#bcdfec')+
   loop(6,k=>rect(k*w/6,h-15-9*(k%3),w/6,15+9*(k%3),k%2?'#7d9a96':'#97b9af'))+
   line([0,h/2],[w,h/2],white,4)+line([w/2,0],[w/2,h],white,4)+rect(-8,h+4,w+16,7,oak))
 }
 function label(i){
  const c=[gold,jade,coral,blue][i]
  const emblem=[
   circle(0,0,25,'#f6d976')+loop(7,j=>{const x=j*7-21;return g(x,15-Math.sin(j*.5)*8,oval(0,0,6,3,coral))})+`<path d="M-30,9 Q0,55 30,9Z" fill="${white}" stroke="${ink}" stroke-width="2"/>`,
   loop(3,j=>`<g transform="rotate(${j*26-26} 0 20)">${line([0,26],[0,-24],ink,1.6)}${loop(4,k=>oval(k%2?5:-5,8-k*9,5,7,gold))}</g>`),
   oval(21,6,12,10,white)+`<path d="M-22,0 Q-19,42 22,20 L25,0 Z" fill="${white}" stroke="${ink}" stroke-width="2"/><path d="M-10,-7 q-7,-7 0,-14t0,-13 M6,-7 q-7,-7 0,-14t0,-13" fill="none" stroke="${ink}" stroke-width="2"/>`+oval(1,0,24,6,'#784834'),
   loop(6,k=>circle(19*Math.sin(k),k*9-23,k%2?7:4,white))
  ]
  return rect(0,0,100,144,c)+rect(5,5,90,134,'url(#stippling)').replace('<rect','<rect opacity=".22"')+
   rect(5,8,90,42,white)+txt(50,26,['Morning','Bright','Breakwater','Daylight'][i],i===2?14:17)+txt(50,43,['Mill','Oats','Coffee','Soda'][i],16)+
   g(50,88,emblem[i])+rect(9,121,82,12,white)+txt(50,131,['CORN FLAKES','ROLLED OATS','COFFEE','SPARKLING'][i],9)
 }
 function rack(i){
  const packet=(x,y)=>groupAt(x,y,.34,label(i))
  const stock=loop(4,k=>packet(5+k*34,-138))+loop(5,k=>{
   const x=8+k*26,c=[coral,leaf,blue,jade,gold][(i+k)%5]
   return k%2?rect(x+5,-74,10,11,c)+rect(x,-65,20,37,white)+rect(x,-56,20,17,c):
   rect(x,-69,20,41,c)+rect(x+3,-60,14,14,white)+rect(x,-75,20,6,ink)
  })
  return rect(0,-175,146,171,oak)+rect(3,-141,140,124,'#647970')+stock+
    [-88,-26].map(y=>rect(-2,y,150,8,white)+rect(54,y-2,38,14,gold)+txt(73,y+9,money(cur.products[i].price),10)).join('')+
    rect(3,-173,140,29,white)+txt(73,-153,['CEREAL','OATS','COFFEE','DRINKS'][i],16)
 }
 function cart(){
  const packed=mySwitches()
  const bag=k=>rect(0,0,98,144,white)+rect(7,7,84,130,[leaf,jade,coral,blue][k])+path([[19,46],[39,66],[79,26]],ink,9)+txt(49,98,num(k+1),27)
  return g(477,385,shadow(55,18,78)+[8,78].map(x=>circle(x,23+.39*x,10,ink)+circle(x,23+.39*x,5,white)).join('')+
   path([[-24,-87],[-5,-78],[10,15],[86,44]],ink,4)+slab(0,3,94,46,42,'#9ebeb1')+
   loop(4,k=>packed.includes(k)?groupAt(10+21*k,-77+8*k,.29,bag(k)):'')+
   wall(0,3,rect(0,-42,94,42,jade)+loop(9,k=>rect(4+k*10,-36,5,30,white)))+
   line([-24,-87],[16,-102],ink,7))
 }
 function shop(){
  const shelves=cur.products.map((p,i)=>{
   const x=11+(i%2)*153
   return part(i,face(i<2,g(x,0,rack(i))),i<2?60+x+73:380+x+73,i<2?370-.39*(x+73)-207:245+.39*(x+73)-207)
  }).join('')
  const fruit=slab(235,300,100,60,48,oak)+loop(4,k=>loop(5,j=>circle(249+j*18+k*13,246+.39*(j*18-k*13),9,[leaf,coral,gold,leaf][k])))+
   wall(235,300,rect(13,-39,76,28,paper)+txt(51,-20,'FRESH',14))
  const till=slab(149,387,166,66,61,jade)+slab(141,326,174,74,7,oak)+
   wall(149,387,rect(13,-49,140,34,white)+txt(83,-26,'NORTH FOODS',17))+
   slab(169,314,69,42,26,blue)+slab(198,270,66,12,32,ink)+
   wall(198,270,rect(5,-28,56,22,'#ade7bd')+txt(33,-11,'',15).replace('<text','<text id="registerAmount"'))+
   loop(4,k=>loop(3,j=>slab(175+k*14+j*9,287+k*5.46-j*3.51,10,6,3,white)))+
   slab(273,350,33,37,4,ink)+line([281,341],[307,351],gold,3)
  return base(jade,true)+shelves+fruit+plant(627,368,.83)+cart()+till
 }
 function productCard(i){
  const p=cur.products[i],o=p.owner,alt=switched[i],selected=basket().includes(i)
  const options=p.alts.map((a,j)=>`<button class="pick-alt" data-alt="${j}" aria-pressed="${j===alt}">
   <span>${a.name}<small>${a.where} · ${money(a.price)} each</small></span><strong>${alt===j?'Undo':'+ Swap'}</strong></button>`).join('')
  const change=alt===undefined?'':`<p class="ticket">${p.alts[alt].name} · ${money(costOf(i))} per month, ${money(Math.abs(costOf(i)-itemCost(p)))} ${costOf(i)>itemCost(p)?'more':'less'}.</p>`
  return `<div class="product-info"><button class="pack" data-turn aria-pressed="false" aria-label="Turn the package over">
   <span class="turner"><svg viewBox="-1 -1 102 146" aria-hidden="true">${label(i)}</svg>
   <span class="packback">${p.name}<span>${o.kind==='none'?'No record':o.company}</span><i></i></span></span></button>
   <div><h2>${p.name}</h2><p>${p.what} · ${money(p.price)} each</p><button class="under" data-turn>Turn it over ↻</button></div></div>
   <div id="ownerSlip" hidden>${o.kind==='none'?'No ownership record for this drink.':`${p.name} → ${o.company} → ${o.owner}.`} <a href="#lookup">Search billy’s real records ↗</a></div>
   ${!selected?`<p>This item isn’t in your pledge.</p>${action('pledge','Change your products')}`:options?`<div class="receipt-line">${p.perMonth} per month · ${money(itemCost(p))} before swaps</div>${options}${change}`:`<p>No alternative on file. Could you share an order with neighbours?</p>${action('coffee','Propose a coffee order')}`}
   ${action('basket','See my basket · '+money(basket().reduce((sum,k)=>sum+costOf(k),0))+' / month','secondary')}
   <a class="under" href="#campaign">This month’s real boycott</a>`
 }
 function display(kind,c){
  const panel=rect(24,-181,272,146,oak)+rect(30,-175,260,134,white)
  const notes=loop(8,k=>g(42+k%4*60,-162+Math.floor(k/4)*57,
   rect(0,0,48,45,[gold,white,leaf,coral,white,blue,white,gold][k])+circle(24,4,3,ink)+loop(3,j=>line([7,16+j*8],[39-j*5,16+j*8],ink,1.5))))
  if(kind==='screen')return rect(23,-181,274,147,ink)+rect(29,-175,262,135,'#2a5657')+
   loop(12,k=>rect(35+k*21,-173,10,8,white)+rect(35+k*21,-51,10,8,white))+
   circle(160,-107,41,white)+poly([[148,-128],[148,-86],[182,-107]],ink,2,1,c)
  if(kind==='clock')return rect(30,-172,260,136,ink)+loop(28,k=>{const h=18+Math.sin(k*.72)*14+22*Math.cos(k*.3)**2;return line([44+k*8.5,-104-h],[44+k*8.5,-104+h],jade,4)})+groupAt(161,-104,2.35,clockFace(0,0))
  if(kind==='press')return panel+txt(160,-142,'PUBLIC RECORD',20)+rect(45,-126,68,66,c)+loop(7,k=>line([128,-124+k*10],[267-k%3*14,-124+k*10],ink,2))+loop(4,k=>rect(52+k*14,-70-9*k,10,10+9*k,white))
  if(kind==='graph')return panel+loop(5,k=>rect(52,-157+22*k,208-k*34,14,tone[k])+circle(43,-150+22*k,3,ink))
  if(kind==='map')return panel+loop(12,k=>rect(36+k%4*63,-167+Math.floor(k/4)*40,58,35,[leaf,white,jade][k%3]))+path([[46,-76],[135,-102],[170,-143],[262,-112]],ink,4)+[[46,-76],[135,-102],[170,-143],[262,-112]].map(([x,y])=>circle(x,y,8,coral)).join('')
  if(kind==='tools')return rect(27,-180,266,142,oak)+rect(27,-180,266,142,'url(#stippling)')+loop(5,k=>g(60+49*k,-116,rect(-5,-5,10,60,k%2?jade:coral)+(k%2?rect(-21,-20,42,21,white):circle(0,-21,15,blue)+circle(0,-21,7,white))))
  if(kind==='garden')return glass(29,-179,262,139)+loop(4,k=>plant(65+65*k,-31,.62))
  if(kind==='wheel')return panel+loop(8,k=>{const p=a=>[160+60*Math.cos(a),-108+60*Math.sin(a)];return poly([[160,-108],p(k*Math.PI/4),p((k+1)*Math.PI/4)],ink,2,1,tone[k%7])})+circle(160,-108,12,white)
  return panel+notes
 }
 function cabinet(c){
  return slab(446,289,146,42,131,c)+wall(446,289,loop(6,k=>g(6+k%2*70,-126+Math.floor(k/2)*42,
   rect(0,0,65,36,blend(c,white,.42))+rect(17,7,31,12,white)+rect(21,24,23,4,ink))))
 }
 function shelves(cinema){
  const item=cinema?poly([[0,0],[5,39],[31,39],[36,0]],ink,1.5,1,white)+
    loop(3,j=>rect(7+8*j,0,4,38,coral))+loop(6,j=>circle(4+5*j,-(j%2)*6,6,gold)):
    rect(0,0,34,40,white)+rect(0,0,34,9,jade)+line([17,35],[17,16],ink,2)+oval(10,20,7,4,leaf)+oval(24,26,7,4,jade)
  return slab(446,289,146,42,131,oak)+wall(446,289,loop(2,k=>g(6,-124+59*k,
    rect(0,0,134,54,'#5b786b')+loop(3,j=>g(8+j*42,13,item)))))
 }
 function vault(c){
  return slab(451,290,140,83,142,'#7b9590')+wall(451,290,rect(6,-136,128,130,'#94bab8')+
   circle(70,-72,52,ink)+circle(70,-72,47,c)+loop(8,k=>line([70,-72],[70+34*Math.sin(k*.785),-72+34*Math.cos(k*.785)],ink,5))+
   circle(70,-72,14,white)+rect(125,-118,13,29,oak)+rect(125,-55,13,29,oak))
 }
 function desk(kind,c){
  const top=slab(190,391,161,71,61,c)+slab(183,330,174,81,9,oak)
  const book=wall(229,319,rect(0,-64,61,65,white)+rect(61,-64,61,65,white)+loop(5,j=>line([9,-53+j*10],[51,-53+j*10],ink,1.4)+line([71,-53+j*10],[111,-53+j*10],ink,1.4)))
  if(kind==='vote')return slab(223,394,119,95,109,gold)+wall(223,394,rect(8,-86,103,62,white)+txt(59,-46,'VOTE',26))+line([289,273],[353,298],ink,8)+wall(297,275,rect(0,-68,51,68,white)+path([[10,-42],[24,-29],[42,-56]],ink,4))
  if(kind==='beds')return loop(2,k=>g(177+k*124,389+k*48,slab(0,0,97,100,32,oak)+mat(4,-32,89,92,'#66433b')+loop(4,j=>plant(37+j%2*39+Math.floor(j/2)*43,-33+j%2*16-Math.floor(j/2)*17,.54))))
  if(kind==='phone')return top+slab(225,317,113,54,25,ink)+wall(251,311,rect(0,-82,101,81,c)+circle(51,-39,30,white)+loop(10,k=>circle(51+21*Math.sin(k*.628),-39+21*Math.cos(k*.628),4,ink))+rect(-15,-95,130,19,ink)+rect(-18,-94,30,32,ink)+rect(89,-94,30,32,ink))
  if(kind==='coins')return top+loop(3,k=>loop(3+k*3,j=>oval(242+k*48,310+k*17-j*7,23,9,gold)))
  if(kind==='laptop')return top+slab(212,320,122,45,5,ink)+wall(256,297,rect(0,-83,122,83,ink)+rect(6,-77,110,71,white)+loop(5,k=>rect(15+k*19,-30-k*9,14,17+k*9,tone[k])))
  if(kind==='seats')return loop(2,j=>loop(3,k=>g(253+64*k-87*j,344+k*25+34*j,slab(0,0,52,47,34,c)+slab(0,0,52,10,75,c)+wall(0,0,rect(5,-67,42,39,blend(c,white,.25))+txt(26,-40,num(j*3+k+1),18)))))
  if(kind==='crate')return top+loop(3,k=>slab(214+k*47,315+k*18,42,44,43+k%2*20,oak)+wall(214+k*47,315+k*18,rect(7,-35,28,19,white)+line([11,-27],[31,-27],ink,2)))
  return top+book
 }
 const cityRooms=[
  ['press','laptop',['Annual report','Brand files','Search desk'],['brand-0','brand-1','lookup']],
  ['clock','laptop',['Time away','Ad policy','Compare views'],['','case-3','talk-3']],
  ['press','phone',['Public notice','Company line','Call your MP'],['campaign','call','call']],
  null,
  ['screen','seats',['Monthly bill','Snack bar','Audience vote'],['','case-4','talk-4']],
  ['graph','coins',['Fees','Bank vault','Compare views'],['','case-5','talk-5']],
  ['graph','vote',['Leaderboard','Statements','Ballot box'],['practice','talk-0','union']]
 ]
 const neighbourhoodRooms=[
  ['notes','ledger',['Noticeboard','Budget files','Proposal book'],['proposals','pool','proposals']],
  ['graph','coins',['Contributions','Vault','Projects'],['pool','pool','proposals']],
  ['map','crate',['Delivery route','Agreements','Joint order'],['pool','guide10','coffee']],
  ['notes','crate',['Market stalls','Shopping lists','Coffee crate'],['pool','gaps','coffee']],
  ['tools','ledger',['Tool wall','Skills list','Repair book'],['pool','proposals','guide10'],{1:['Offer a skill','Choose a practice neighbourhood and offer to help with a project.'],2:['Fix it together','See how neighbours can share tools, skills and space.']}],
  ['garden','beds',['Greenhouse','Seed packets','Planting beds'],['pool','guide10','proposals'],{1:['Share what you grow','See how neighbours can share seeds, tools and space.'],2:['Want a garden near you?','Choose a practice neighbourhood and propose one, or offer to help.']}],
  ['wheel','ledger',['Wealth Wheel','Local needs','Proposal book'],['wheel-0','gaps','proposals']]
 ]
 const prompts={
  'brand-0':['Who owns this brand?','billy follows the brand up to its company, with the source and date.','Look up a brand','Quaker'],
  'brand-1':['Compare the labels','A different label can lead back to the same company.','Look up a brand','PepsiCo'],
  lookup:['Try a brand','Look up a product and follow it back to the company behind it.','Look up a brand'],
  campaign:['This month’s boycott','Read billy’s record of why, with sources and dates.','Read the real boycott'],
  practice:['Who’s ahead?','Read the reasons for each boycott. You can move your practice vote at any time.','Open the leaderboard'],
  pool:['Try a shared budget','Change how many neighbours join and what each person puts in each month.','Adjust the budget'],
  proposals:['Bring an idea to the hall','Choose a practice neighbourhood to propose a project or offer to help.','Visit the hall'],
  coffee:['One delivery for several households','Find out what the group still needs to arrange.','Plan a coffee order'],
  gaps:['What couldn’t you replace?','Take a missing item from the basket and see what neighbours could do together.','Follow the basket'],
  guide10:['What could we share?','Explore the field guide to shared resources and alliances.','Open the field guide'],
  'wheel-0':['Turn the wheel','Choose a slice to see how it changes a proposal.','Explore the wheel']
 }
 function otherRoom(local,i,name,title,intro){
  const [poster,table,labels,routes,own={}]=(local?neighbourhoodRooms:cityRooms)[i]
  const safe=local?i===1:i===5,c=local?[jade,gold,blue,coral,jade,leaf,gold][i]:tone[i]
  const project=local&&shownPrices().find(r=>choosable(r)&&BUILDING[r.id]===i)
  const drawing=()=>base(c)+face(false,glass(24,-171,125,81)+clockFace(260,-151))+
   part(0,face(true,display(poster,c)),210,99)+
   mat(169,368,205,180,blend(c,white,.4))+mat(186,368,188,163,c)+
   part(1,safe?vault(c):['beds','seats'].includes(table)?shelves(table==='seats'):cabinet(c),536,132)+plant(631,375,1.15)+
   (table==='beds'?plant(381,285,1.34):plant(141,364,.85))+
   part(2,desk(table,c),322,460)
  function detail(n){
   const route=routes[n]
   if(!route)return estimate(i)+action('case-'+(i===1?3:i),'Read the demand and vote')+action(cities[i][3],cities[i][4],'secondary')
   if(route==='call'){
    const contact=cur.calls[2-n]
    return `<h2>${contact.who}</h2><p>“${contact.say}”</p><small>Practice only. No call is placed.</small>${action('call','Try Speed Dial')}`
   }
   if(route.startsWith('case-')||route.startsWith('talk-')){
    const item=cases[+route.slice(-1)],talk=route.startsWith('talk-')
    return `<h2>${talk?'Let’s find out what we have in common':item.name}</h2><p>${talk?item.statement:item.demand}</p>${action(route,talk?'Try it out':'Read the case and vote')}`
   }
   if(project&&n===0){
    const on=isChosen(project.id)
    return `<h2>${project.name} · C${money(Math.round(countedCost(project)))}</h2><p>${statusFor('pool')}</p><button class="next secondary" data-fund aria-pressed="${on}">${on?'Remove from my budget':'Add to my budget'}</button>${action('pool','See what’s left')}`
   }
   if(local&&i===1&&n===1)return `<h2>Inside the vault</h2><p>${statusFor('pool')}</p>${action('pool','Review projects')}`
   if(!local&&i===6&&n===2)return `<h2>My ballot</h2><p>${statusFor('practice')}</p>${action('practice',vote<0?'Practice: choose a boycott':'Practice: change my vote')}${action('union','Open the real ballot','secondary')}`
   const [title,about,cta,name]=prompts[route],[heading,desc]=own[n]||[title,about]
   return `<h2>${heading}</h2><p>${desc}</p>${name?action('lookup',cta).replace('<a','<a data-look="'+name+'"'):action(route,cta)}`
  }
  function interact(target,n,select){
   if(!target.closest('[data-fund]'))return
   toggleProject(project.id)
   persist()
   select(n,false)
   $('roomDetail').querySelector('[data-fund]').focus({preventScroll:true})
  }
  return {name,title,intro,color:c,hint:'Tap a numbered object or choose its name.',labels,drawing,detail,input:updateEstimate,interact}
 }
 function create(local,i){
  const [name,title,intro]=(local?places:cities)[i]
  if(!local&&i===3)return {name:'North Foods',title:'Pick something off the shelf',intro:'Turn a packet over to see who owns the brand. Try a swap and watch your basket change.',color:jade,hint:'Choose a product by number or tap a shelf.',labels:cur.products.map(p=>p.what),drawing:shop,detail:productCard}
  return otherRoom(local,i,name,title,intro)
 }
 return {create,base,plant}
})()
