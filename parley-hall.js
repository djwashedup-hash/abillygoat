const TH_NEED=8
const TH_ASKS=[['A crosswalk at the school',7,'#f4ce64',['Cross-','walk']],['A tool library',5,'#60bea0',['Tool','library']],['Fix the roof on the rec centre',11,'#ee906d',['Rec','roof']]]
const TH={on:'home',backed:{},mine:null}
const thAll=()=>[...TH_ASKS,...(TH.mine?[TH.mine]:[])]
const thCount=k=>(k===3&&TH.young?1:thAll()[k][1])+(TH.backed[k]?1:0)
const thSays=n=>n>=TH_NEED?'Enough neighbours want this. It will be researched next, to find out what it would take to build.':n<5?`Fewer than 5 backers so far. It needs ${TH_NEED} to be researched.`:`${n} backers so far. It needs ${TH_NEED} to be researched.`
function pwForget(){
 Object.assign(PWI,{map:false,writing:false,feed:0,mine:[]})
 Object.assign(CG,{mine:{},on:-1})
 Object.assign(TH,{on:'home',backed:{},mine:null,used:false,young:false})
 Object.assign(PARLEY,{pick:null,find:''})
}
function thWrap(words,room,rows){
 const out=['']
 for(const w of words.split(/\s+/)){const last=out.length-1;if(!out[last])out[last]=w;else if((out[last]+' '+w).length<=room)out[last]+=' '+w;else out.push(w)}
 return out.slice(0,rows).map((l,i)=>(l.length>room||i===rows-1&&out.length>rows)?l.slice(0,room-1)+'…':l)
}
const HR={A:325,B:255,H:124,x:272,y:131}
const hrP=(a,b,z=0)=>[HR.x+a-(HR.B-b),HR.y+.39*(a+HR.B-b)-z]
const hrPress=(x,y)=>`<g class="th-dot"><circle cx="${x}" cy="${y}" r="8.500" fill="#f4ce64" stroke="${ink}" stroke-width="1.600"/><path d="M${x-3.500} ${y}h7m-3 -3l3 3l-3 3" fill="none" stroke="${ink}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></g>`
function thRoom(){
 const N=narrow.matches,{A,B,H}=HR,p=(a,b,z)=>P(hrP(a,b,z)),word=(x,y,t,s=13,c=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Archivo" font-weight="700" font-size="${s}" fill="${c}">${t}</text>`
 const right=body=>`<g transform="matrix(1 .39 0 1 ${HR.x} ${HR.y})">${body}</g>`,left=body=>`<g transform="matrix(1 -.39 0 1 ${HR.x-B} ${HR.y+.39*B})">${body}</g>`
 const quad=(ps,c,w=1.4,extra='')=>`<path d="M${ps.map(q=>p(...q)).join('L')}z" fill="${c}" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`
 const box=(a,b,w,d,z,h,c)=>quad([[a+w,b,z],[a+w,b+d,z],[a+w,b+d,z+h],[a+w,b,z+h]],blend(c,ink,.2))+quad([[a,b,z],[a+w,b,z],[a+w,b,z+h],[a,b,z+h]],c)+quad([[a,b,z+h],[a+w,b,z+h],[a+w,b+d,z+h],[a,b+d,z+h]],blend(c,paper,.45))
 const go=(id,body)=>`<g class="th-go${TH.on===id?' on':''}" data-th="${id}">${body}</g>`
 const bg=`<rect width="620" height="370" fill="#a9cdb9"/><rect width="620" height="370" fill="url(#stippling)" opacity=".35"/>`
 const floor=box(-6,-6,A+12,B+12,-9,9,'#c98f56')+quad([[0,0,0],[A,0,0],[A,B,0],[0,B,0]],'#dcb383')+cgList(12,k=>`<path d="M${p(0,(k+1)*B/13,0)}L${p(A,(k+1)*B/13,0)}" stroke="${ink}" stroke-width=".8" opacity=".45"/>`).join('')+cgList(26,k=>{const r=k%13,a=20+brRand(k)*(A-40);return `<path d="M${p(a,r*B/13,0)}L${p(a,(r+1)*B/13,0)}" stroke="${ink}" stroke-width=".8" opacity=".45"/>`}).join('')
 const light=quad([[128,0,.2],[178,0,.2],[206,150,.2],[100,150,.2]],'#fff3bd',0,'opacity=".5"')
 const rug=quad([[96,58,.3],[232,58,.3],[232,168,.3],[96,168,.3]],'#7ea3b8',1.3)+quad([[104,66,.4],[224,66,.4],[224,160,.4],[104,160,.4]],'none',1.2,'stroke-dasharray="5 4"')
 const wallR=right(`<rect y="${-H}" width="${A}" height="${H}" fill="#f1ead0" stroke="${ink}" stroke-width="1.6"/><rect y="-25" width="${A}" height="25" fill="#87bea2" stroke="${ink}" stroke-width="1.2"/>${loop(20,k=>`<path d="M${15*(k+1)} -25v25" stroke="${ink}" stroke-width=".8" opacity=".6"/>`)}<rect y="-28" width="${A}" height="4" fill="#c98f56" stroke="${ink}" stroke-width="1"/>`)
 const wallL=left(`<rect y="${-H}" width="${B}" height="${H}" fill="#ddd5b6" stroke="${ink}" stroke-width="1.6"/><rect y="${-H}" width="${B}" height="${H}" fill="url(#hatch)" opacity=".22"/><rect y="-25" width="${B}" height="25" fill="#6ea88c" stroke="${ink}" stroke-width="1.2"/>${loop(16,k=>`<path d="M${15*(k+1)} -25v25" stroke="${ink}" stroke-width=".8" opacity=".6"/>`)}<rect y="-28" width="${B}" height="4" fill="#b67f43" stroke="${ink}" stroke-width="1"/>`)
 const top=quad([[0,B,H],[A,B,H],[A,B+7,H],[-7,B+7,H]],'#c98f56')+quad([[0,0,H],[0,B,H],[-7,B+7,H],[-7,0,H]],'#d9a96f')
 const board=right(`<rect x="8" y="-118" width="309" height="86" fill="#b98b5a" stroke="${ink}" stroke-width="2.2"/><rect x="8" y="-118" width="309" height="86" fill="url(#stippling)" opacity=".5"/>`+cgList(4,k=>{
  const x=16+k*75,w=68,y=-111,h=72,a=thAll()[k],mid=x+w/2
  if(!a)return go('new',`<rect class="th-paper" x="${x}" y="${y}" width="${w}" height="${h}" fill="${paper}" opacity=".92" stroke="${ink}" stroke-width="1.3" stroke-dasharray="4 4"/>${word(mid,y+34,'+',24)}${word(mid,y+54,'Yours',N?15:13.5)}${hrPress(x+w-2,y+h-1)}`)
  const n=thCount(k),done=n>=TH_NEED,tilt=[-1.2,.9,-.6,1.1][k]
  return go(k,`<g transform="rotate(${tilt} ${mid} ${y})"><rect x="${x+2}" y="${y+3}" width="${w}" height="${h}" fill="#12372e44"/><rect class="th-paper" x="${x}" y="${y}" width="${w}" height="${h}" fill="${done?'#fff0a8':'#fffef7'}" stroke="${ink}" stroke-width="1.3"/><rect x="${x}" y="${y}" width="${w}" height="8" fill="${a[2]}" stroke="${ink}" stroke-width="1.1"/>${(a[3]||thWrap(a[0],8,2).map(esc)).map((l,i)=>word(mid,y+25+i*15,l,N?15:13.5)).join('')}${n<5?word(mid,y+61,'under 5',11):cgList(TH_NEED,q=>`<circle cx="${mid-21+(q%4)*14}" cy="${y+(q<4?50:62)}" r="4.600" fill="${q<n?(TH.backed[k]&&q===Math.min(n,TH_NEED)-1?'#739cea':ink):paper}" stroke="${ink}" stroke-width="1.1"/>`).join('')}<circle cx="${mid}" cy="${y+2}" r="3.600" fill="#ee906d" stroke="${ink}" stroke-width="1.1"/></g>${hrPress(x+w-2,y+h-1)}`)
 }).join(''))
 const wave=(x,y,w)=>CG_HUES.map((c,j)=>`<path d="M${x} ${y+j*6.4}q${w/4} -7 ${w/2} 0t${w/2} 0v6.400q${-w/4} 7 ${-w/2} 0t${-w/2} 0z" fill="${c}" stroke="${ink}" stroke-width=".7"/>`).join('')
 const doorX=14,items=left(
  go('billy',`<rect class="th-paper" x="${doorX}" y="-101" width="54" height="101" fill="#f4ce64" stroke="${ink}" stroke-width="2.200"/><rect x="${doorX+8}" y="-73" width="38" height="28" fill="#cfe4f7" stroke="${ink}" stroke-width="1.300"/><path d="M${doorX+12} -50l16 -19" stroke="${paper}" stroke-width="4"/><circle cx="${doorX+46}" cy="-33" r="2.800" fill="${ink}"/>${word(doorX+27,-81,'billy',N?17:15.5)}${hrPress(doorX+52,-6)}`)+
  go('week',`<rect class="th-paper" x="86" y="-108" width="72" height="50" fill="#285b48" stroke="#8a5a34" stroke-width="4"/><rect x="84" y="-110" width="76" height="54" fill="none" stroke="${ink}" stroke-width="1.200"/>${word(122,-91,'This',N?15:13,paper)}${word(122,-76,'week',N?15:13,paper)}<path d="M98 -66h48" stroke="${paper}" stroke-width="2" stroke-linecap="round"/><rect x="88" y="-55" width="68" height="4" fill="#c98f56" stroke="${ink}" stroke-width="1"/>${hrPress(157,-57)}`)+
  go('ask',`<rect class="th-paper" x="174" y="-110" width="70" height="58" fill="${paper}" stroke="${ink}" stroke-width="2.600"/>${wave(178,-103,62)}<rect x="178" y="-49" width="62" height="${N?32:29}" fill="${paper}" stroke="${ink}" stroke-width="1.100"/>${word(209,N?-36:-37,'Ask a',N?13.500:12)}${word(209,N?-22:-25,'question',N?13.500:12)}${hrPress(243,-53)}`))
 const at=(a,b,c,k,look,i)=>[hrP(a,b)[1],`<g transform="translate(${P(hrP(a,b))})"><g transform="scale(${look} 1)">${brPerson(c,k,1,i)}</g></g>`]
 const bench=(a,b,w)=>[hrP(a+w/2,b+8)[1],box(a+4,b+3,4,10,0,11,'#b67f43')+box(a+w-8,b+3,4,10,0,11,'#b67f43')+box(a,b,w,16,11,4,'#e2b273')]
 const table=[hrP(300,168)[1],box(262,170,46,44,0,26,'#d9a261')+box(258,166,54,52,26,4,'#edc48a')+(()=>{const [x,y]=hrP(276,196,30),[u,v]=hrP(298,188,30);return `<path d="M${x-9} ${y}h18v-13h-18z" fill="#60bea0" stroke="${ink}" stroke-width="1.200"/><path d="M${x+9} ${y-10}q7 0 7 4t-7 4" fill="none" stroke="${ink}" stroke-width="1.800"/><path d="M${u-5} ${v}h10l1.500 -10h-13z" fill="${paper}" stroke="${ink}" stroke-width="1.100"/>`})()]
 const plant=[hrP(18,232)[1],(()=>{const [x,y]=hrP(18,236);return `<path d="M${x-9} ${y}h18l3 -17h-24z" fill="#ee906d" stroke="${ink}" stroke-width="1.300"/>${[[-14,-44,-12],[0,-54,0],[14,-44,12],[-19,-30,-18],[19,-30,18]].map(([dx,dy,q])=>`<path d="M${x} ${y-17}Q${x+q} ${y+dy+6} ${x+dx} ${y+dy}Q${x+dx*.2} ${y+dy+12} ${x} ${y-17}z" fill="#8fbf6a" stroke="${ink}" stroke-width="1.100"/>`).join('')}`})()]
 const stuff=[bench(70,34,92),bench(196,34,92),table,plant,at(66,150,'#60bea0',1.75,1,3),at(158,214,'#b7a5d5',1.65,1,8),at(214,196,'#ee906d',1.7,-1,2),at(206,146,'#b9d67c',1.8,-1,5),at(286,70,'#60bea0',2,-1,6),at(40,84,'#b7a5d5',1.9,1,9),at(118,16,'#ee906d',2.05,1,11),at(232,14,'#739cea',2.1,-1,14)].sort((x,y)=>x[0]-y[0]).map(x=>x[1]).join('')
 const [ya,yb]=typeof TH.on==='number'?[46+75*TH.on,222]:{home:[158,112],new:[271,232],ask:[34,196],week:[34,118],billy:[36,46]}[TH.on],you=hrP(ya,yb),turn=['ask','week','billy'].includes(TH.on)?-1:1
 return bg+floor+light+rug+wallL+wallR+top+items+board+stuff+`<g class="cg-p" id="th-you"><g transform="scale(${turn} 1)">${brPerson('#f4ce64',2,1,0)}</g><text y="-54" text-anchor="middle" font-family="Mono" font-size="13" font-weight="700" fill="${ink}" stroke="${paper}" stroke-width="4" paint-order="stroke">YOU</text></g><i data-x="${you[0]}" data-y="${you[1]}"></i>`
}
const thLeaf=side=>`<svg class="th-leaf ${side}" viewBox="0 0 90 370" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h90v370H0z" fill="${ink}"/><path d="M${side==='l'?34:0} 34h56v191h-56z" fill="${paper}"/></svg>`
const pwHall=()=>`<div class="cg-scene th-scene"><svg class="cg-map th-map" id="th-room" viewBox="0 0 620 370" aria-hidden="true"></svg><div class="th-door">${thLeaf('l')}${thLeaf('r')}</div></div><div class="cg-card" id="th-card"></div>`
function thCard(said){
 const live=`<p class="cg-live" role="status">${said}</p>`,back='<button type="button" data-th="home">← All options</button>',k=TH.on
 if(k==='home')return `<p class="cg-n">An example · made-up proposals</p><p class="cg-ask" id="th-ask" tabindex="-1">Come in. What would you like to do?</p><p>Press anything on the walls, or choose here.</p><div class="th-opts">${[[0,'Back a proposal'],['new','Propose something'],['ask','Ask a question'],['week','This week here'],['billy','See who owns what you buy']].map(([id,t])=>`<button type="button" data-th="${id}">${t}</button>`).join('')}</div>${live}`
 if(k==='new')return `<label class="cg-ask" for="th-text">What should exist here that doesn’t?</label><input id="th-text" maxlength="60" value="${esc(TH.mine?.[0]||'A community garden')}" autocomplete="off"><div class="cg-row"><button type="button" class="go" id="th-put">Put it on the board</button>${back}</div>${live}`
 if(k==='ask')return `<p class="cg-ask" id="th-ask" tabindex="-1">Something neighbours see differently?</p><p>Ask one question. Short lines, agree or disagree, until common ground shows.</p><div class="cg-row"><button type="button" class="go" data-stop="4">Try one at the bridge →</button>${back}</div>${live}`
 if(k==='week')return `<p class="cg-ask" id="th-ask" tabindex="-1">This week here</p><p><b>12</b> neighbours switched · <b>6</b> backed a boycott · <b>9</b> answered a question</p><p class="cg-n">Example numbers. The app counts neighbours, never names. Under five is not given as a number.</p><div class="cg-row">${back}</div>${live}`
 if(k==='billy')return `<p class="cg-ask" id="th-ask" tabindex="-1">See who owns what you buy</p><p>The town hall’s last door goes to <span class="lc">billy</span>, the app for what you buy and who gets the money.</p><div class="cg-row"><a class="action" href="#billy">Go to billy →</a>${back}</div>${live}`
 const mine=TH.mine&&k===3,n=thAll().length
 return `<p class="cg-n">Example proposal ${k+1} of ${n}${mine?' · yours':''}</p><p class="cg-ask" id="th-ask" tabindex="-1">${esc(thAll()[k][0])}</p><p role="status">${TH.backed[k]?'<b>You back this.</b> ':''}${thSays(thCount(k))}</p>
 <div class="cg-row">${`<button type="button" class="${TH.backed[k]?'':'go'}" id="th-back">${TH.backed[k]?'Undo your support':'Back this'}</button>`}<button type="button" id="cg-prev" data-th-step="-1" aria-label="The proposal before">←</button><button type="button" id="cg-next" data-th-step="1" aria-label="The next proposal">→</button>${mine?'<button type="button" data-th="new">Change it</button>':''}${back}</div>`
}
function thDraw(focus,said=''){
 const svg=$('th-room'),was=$('th-you')?._at
 if(!svg)return
 svg.innerHTML=thRoom()
 svg.classList.toggle('fresh',!TH.used)
 const you=$('th-you'),to=[+svg.querySelector('[data-x]').dataset.x,+svg.querySelector('[data-x]').dataset.y]
 you._at=was;cgPut(you,to)
 $('th-card').innerHTML=thCard(said)
 if(focus)$(focus)?.focus({preventScroll:true})
}
const TH_TALL=.8 // the door's height, as a share of the room's picture
function thSwing(t){
 const s=art.querySelector('.th-scene'),door=s?.querySelector('.th-door');if(!s)return
 const w=s.offsetWidth,h=s.offsetHeight,dh=h*TH_TALL,half=dh*16/33/2,open=ease(clamp((t-.3)/.4)),grow=ease(clamp((t-.5)/.5))
 const from=[[-half,-dh/2-.39*half],[half,-dh/2+.39*half],[half,dh/2+.39*half],[-half,dh/2-.39*half]],to=[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]]
 s.style.clipPath=t<1?`polygon(${from.map(([x,y],i)=>`${mix(x,to[i][0],grow)+w/2}px ${mix(y,to[i][1],grow)+h/2}px`).join(',')})`:''
 door.style.cssText=open>=1?'display:none':`left:${w/2-half}px;top:${h/2-dh/2}px;width:${2*half}px;height:${dh}px`
 for(const l of door.children)l.style.transform=`scaleX(${1-open})`
}
PWIN[3]={eye:[300.6,232.6],tall:20.5/TH_TALL,lie:[1,0,0,1],html:pwHall,hint:'An example of the town hall. Proposals and numbers are made up.',ready:()=>{TH.on='home';TH.young=false;thDraw()},during:thSwing}
document.addEventListener('click',e=>{
 if(!$('th-card'))return
 const id=e.target.closest('button')?.id,step=e.target.closest('[data-th-step]'),to=e.target.closest('[data-th]')
 if(id==='th-back'){TH.backed[TH.on]=!TH.backed[TH.on];thDraw('th-back')}
 else if(id==='th-put'){
  const words=$('th-text').value.trim()
  if(!words){$('th-card').querySelector('.cg-live').textContent='Type something first.';return}
  TH.mine=[words,5,'#b7a5d5'];TH.young=pwMotion();TH.used=true;TH.backed[3]=false;TH.on=3;thDraw('th-ask')
  if(TH.young)pwLater(()=>{TH.young=false;if(TH.mine&&TH.on===3)thDraw(document.activeElement?.id)},2600)
 }
 else if(step){const n=thAll().length;TH.on=(TH.on+ +step.dataset.thStep+n)%n;thDraw(step.id)}
 else if(to){const v=to.dataset.th;TH.used=true;TH.on=/\d/.test(v)?+v:v;thDraw(TH.on==='new'?'th-text':'th-ask');$('th-text')?.select()}
})
