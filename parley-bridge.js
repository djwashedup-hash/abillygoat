const BR={a0:206,a1:217,b0:46,b1:86,n:20,mid:[6,11]}
const brBank=(a,side)=>66+2.2*Math.sin(a/11)+side*(13+.9*Math.sin(a/5+side))
const brRise=b=>1.4+4.4*Math.sin(Math.PI*clamp((b-BR.b0)/(BR.b1-BR.b0)))
const brRand=n=>{const x=Math.sin(n*127.1+11.7)*43758.5453;return x-Math.floor(x)}
function brStream(pr,s,o){
 const p=(a,b,z=0)=>P(pr(a,b,z)),as=cgList(Math.round((o.to-o.from)/3)+1,i=>o.from+i*3),W=-3.2,sw=v=>(v*Math.min(1.5,.75+s/12)).toFixed(2)
 const path=(f,z)=>as.map(a=>p(a,f(a),z)),lo=a=>brBank(a,-1),hi=a=>brBank(a,1),end=o.to
 let d=''
 d+=`<path d="M${path(hi,0).join('L')}L${path(hi,W).reverse().join('L')}z" fill="#b99a6b" stroke="${ink}" stroke-width="${sw(1)}"/>`
 if(o.fine)d+=`<path d="M${path(hi,0).join('L')}L${path(hi,W).reverse().join('L')}z" fill="url(#stippling)" opacity=".8"/>`+as.flatMap((a,i)=>[0,1,2].map(k=>{const q=a+k,x=pr(q,hi(q),0),l=5+8*brRand(i*3+k);return `<path d="M${x[0]-4} ${x[1]-1.600}q1 ${l} 4 ${l*.9}q3 ${-l*.2} 4 ${-l*.8}" fill="#a9c97a" stroke="${ink}" stroke-width=".9"/>`})).join('')
 d+=`<path class="br-water" d="M${path(hi,W).join('L')}L${path(lo,W+(o.fine?0:0)).reverse().join('L')}z" fill="#8fc4ef" stroke="${ink}" stroke-width="${sw(1)}"/>`
 const inside=f=>a=>mix(lo(a),hi(a),f)
 d+=`<path d="M${path(hi,W).join('L')}L${path(inside(.8),W).reverse().join('L')}z" fill="#5f9bd0" opacity=".55"/><path d="M${path(hi,W).join('L')}L${path(inside(.8),W).reverse().join('L')}z" fill="url(#hatch)" opacity=".5"/>`
 if(o.fall)d+=`<path d="M${p(end,lo(end),W)}L${p(end,hi(end),W)}l0 ${(o.fall*s).toFixed(1)}L${P([pr(end,lo(end),W)[0],pr(end,lo(end),W)[1]+o.fall*s])}z" fill="#b7daf5" stroke="${ink}" stroke-width="${sw(1)}"/>`+cgList(4,k=>{const q=pr(end,mix(lo(end),hi(end),(k+1)/5),W);return `<path d="M${P(q)}v${(o.fall*s*.8).toFixed(1)}" stroke="${paper}" stroke-width="${sw(1)}"/>`}).join('')
 return d
}
const brGlints=(pr,s,o,n,time=0)=>cgList(n,k=>{
 const run=o.to-o.from-10,go=(brRand(k)+time*(.010+.008*brRand(k+9)))%1,a=o.from+2+run*go,f=.1+.8*((k*.618)%1),l=2.5+5*brRand(k+40),b=q=>mix(brBank(q,-1),brBank(q,1),f)
 return [`M${P(pr(a,b(a),-3.1))}Q${P(pr(a+l/2,b(a+l/2)+.5,-3.1))} ${P(pr(a+l,b(a+l),-3.1))}`,Math.min(1,go*9,(1-go)*9)]
})
const brLight=(pr,s,o,n)=>brGlints(pr,s,o,n).map(([d,v],k)=>`<path class="br-glint" d="${d}" fill="none" stroke="${k%3?paper:'#3f78ad'}" stroke-width="${k%3?(s>3?2.2:.9):(s>3?1.5:.7)}" stroke-linecap="round" opacity="${(v*(k%3?.95:.6)).toFixed(2)}"/>`).join('')
function brRibbons(weights,time=0){
 const all=weights.reduce((x,y)=>x+y,0),o=BR_RUN,as=cgList(31,i=>o.from+i*(o.to-o.from)/30),drift=a=>.028*Math.sin(a/9-time*.55),edge=(a,f)=>brIn(a,mix(brBank(a,1),brBank(a,-1),f+drift(a)),-3.1)
 let at=0
 return weights.map(w=>{
  const f0=.06+.88*at/all;at+=w
  const f1=.06+.88*at/all,mid=(f0+f1)/2,end=brRail(mix(brBank(188,1),brBank(188,-1),mid))-4
  return ['M'+as.map(a=>P(edge(a,f0))).join('L')+'L'+as.map(a=>P(edge(a,f1))).reverse().join('L')+'z','M'+cgList(16,i=>end-(15-i)*4).map(a=>{const q=edge(a,mid);return q[0].toFixed(1)+' '+(q[1]+6).toFixed(1)}).join('L')]
 })
}
function brShadow(pr,open){
 const near=a=>brBank(a,-1),far=a=>brBank(a,1),part=(f,g)=>`<path class="br-shadow" d="M${[[BR.a0+3,f(209)],[BR.a1+3,f(220)],[BR.a1+3,g(220)],[BR.a0+3,g(209)]].map(([a,b])=>P(pr(a,b,-3.1))).join('L')}z" fill="#12372e" opacity=".28"/>`
 return open?part(near,()=>58)+part(()=>70,far):part(near,far)
}
function brBridge(pr,s,missing=[],bare=missing){
 const {a0,a1,b0,b1,n}=BR,step=(b1-b0)/n,p=(a,b,z)=>P(pr(a,b,z)),has=i=>!missing.includes(i),held=i=>!bare.includes(i),big=s>3,sw=v=>big?v*1.35:v*.8,wood=['#e2b273','#d9a261','#edc48a']
 const stone=(b,w)=>{const f=(a,q,z)=>p(a,q,z);return `<path d="M${[f(a0-1.5,b,0),f(a1+1.5,b,0),f(a1+1.5,b,2.6),f(a0-1.5,b,2.6)].join('L')}z" fill="#c9c6b1" stroke="${ink}" stroke-width="${sw(1)}"/><path d="M${[f(a1+1.5,b,0),f(a1+1.5,b+w,0),f(a1+1.5,b+w,2.6),f(a1+1.5,b,2.6)].join('L')}z" fill="#aaa78f" stroke="${ink}" stroke-width="${sw(1)}"/><path d="M${[f(a0-1.5,b,2.6),f(a1+1.5,b,2.6),f(a1+1.5,b+w,2.6),f(a0-1.5,b+w,2.6)].join('L')}z" fill="#e4e1cd" stroke="${ink}" stroke-width="${sw(1)}"/>`}
 let back=stone(b1-4,6),front=''
 const run=(test,f)=>{let out='',i=0;while(i<n){if(!test(i)){i++;continue}let j=i;while(j<n&&test(j))j++;out+=f(i,j);i=j}return out}
 const arc=(a,i,j,dz)=>cgList((j-i)*2+1,k=>{const b=b0+(i+k/2)*step;return p(a,b,brRise(b)+dz)})
 const beam=(a,c)=>run(held,(i,j)=>`<path d="M${arc(a,i,j,0).join('L')}L${arc(a,i,j,-2.3).reverse().join('L')}z" fill="${c}" stroke="${ink}" stroke-width="${sw(1.1)}"/>`+(big?`<path d="M${arc(a,i,j,0).join('L')}L${arc(a,i,j,-2.3).reverse().join('L')}z" fill="url(#hatch)" opacity=".7"/>`:''))
 const rail=(a,z)=>run(held,(i,j)=>{
  const posts=cgList(j-i+1,k=>i+k).filter(k=>k%3===0||k===i||k===j).map(k=>{const b=b0+k*step,r=brRise(b);return `<path d="M${p(a,b,r)}L${p(a,b,r+z+.8)}" stroke="${ink}" stroke-width="${big?6.4:1.7}" stroke-linecap="round"/>`+(big?`<path d="M${p(a,b,r)}L${p(a,b,r+z+.8)}" stroke="#c98f4e" stroke-width="3.6" stroke-linecap="round"/>`:'')}).join('')
  const bar=(dz,w)=>`<path d="M${arc(a,i,j,dz).join('L')}" fill="none" stroke="${ink}" stroke-width="${big?w+2.8:1.5}" stroke-linecap="round"/>`+(big?`<path d="M${arc(a,i,j,dz).join('L')}" fill="none" stroke="#e2b273" stroke-width="${w}" stroke-linecap="round"/>`:'')
  return posts+(big?bar(z*.5,2.6):'')+bar(z,4.6)
 })
 back+=rail(a0+.5,5.2)
 for(let i=n-1;i>=0;i--)if(has(i)){
  const b=b0+i*step,c=b+step*.9,q=[p(a0,b,brRise(b)),p(a1,b,brRise(b)),p(a1,c,brRise(c)),p(a0,c,brRise(c))]
  back+=`<g class="br-plank" data-plank="${i}"><path d="M${q.join('L')}z" fill="${wood[(i*7)%3]}" stroke="${ink}" stroke-width="${sw(1)}"/>${big?`<path d="M${p(a0+2,b+step*.45,brRise(b+step*.45))}L${p(a0+6,b+step*.45,brRise(b+step*.45))}" stroke="${ink}" stroke-width=".8" opacity=".45"/>`:''}</g>`
 }
 back+=beam(a1,'#b67f43')
 front=rail(a1-.2,5.2)+stone(b0-2,5)
 return [back,front]
}
const CG_INK=j=>{const c=CG_HUES[j],l=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*l[0]+.7152*l[1]+.0722*l[2]>.27?ink:'#ffffff'}
const cgGlow=c=>{const [R,G,B]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(R,G,B),m=Math.min(R,G,B),l=(M+m)/2,d=M-m,s=d?d/(1-Math.abs(2*l-1)):0,h=d?60*(M===R?((G-B)/d+6)%6:M===G?(B-R)/d+2:(R-G)/d+4):0;return `hsl(${h.toFixed(0)} ${(Math.min(1,s+.3)*100).toFixed(0)}% ${(Math.min(1,l+.06)*100).toFixed(0)}%)`}
const CG_SHORT=['Rent','Cars','Places to meet','Rules','Phones','Doctors']
const brRail=b=>{let at=BR.a0;for(let q=BR.b0;q<b;q+=.25)if(q+(brRise(q)+6.2)/.78>=b){at=BR.a0-(b-q);break}return at}
const BR_S=8,BR_AT=[338,206]
const brIn=(a,b,z=0)=>[BR_AT[0]+(a-211.5+b-66)*BR_S,BR_AT[1]+(.39*((a-211.5)-(b-66))-z)*BR_S]
const BR_FAR=[[176,34,1.35],[214,62,1.55],[262,30,1.4],[296,72,1.7],[338,44,1.45],[374,90,1.8],[402,30,1.35],[430,66,1.6],[540,96,1.7],[596,128,1.9],[604,196,2.05],[238,92,1.75]]
const BR_NEAR=[[22,236,2],[66,292,2.2],[124,268,2.1],[28,342,2.5],[140,318,2.35],[88,362,2.6],[236,338,2.4],[196,364,2.6],[318,352,2.5],[384,340,2.4],[446,364,2.6],[276,367,2.6]]
const brTuft=(x,y,k,c='#5d8f4e')=>`<path d="M${x-3*k} ${y}q${-1*k} ${-5*k} ${-3*k} ${-7*k}M${x} ${y}q0 ${-6*k} ${1*k} ${-10*k}M${x+3*k} ${y}q${1*k} ${-4*k} ${4*k} ${-6*k}" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round"/>`
const brReed=(x,y,h)=>`<path d="M${x} ${y}q${h*.05} ${-h*.5} ${h*.12} ${-h}" fill="none" stroke="${ink}" stroke-width="1.7"/><path d="M${x+h*.1} ${y-h*.82}l${h*.03} ${-h*.26}" stroke="#8a5a34" stroke-width="5.500" stroke-linecap="round"/>`
const brStone=(x,y,r)=>`<path d="M${x-r} ${y}q${r*.1} ${-r*.9} ${r*.9} ${-r*.85}t${r*1.1} ${r*.85}z" fill="#d8d5c0" stroke="${ink}" stroke-width="1.3"/><path d="M${x-r*.1} ${y-r*.1}q${r*.6} 0 ${r*.7} ${-r*.35}" fill="none" stroke="${ink}" stroke-width=".9" opacity=".6"/>`
const BR_SKIN=['#f1d3b3','#c68d63','#8a5a3c','#e5b58d','#6f4630'],BR_HAIR=['#2b2320','#6b4226','#c9772f','#e8c46a','#8d8a86','#3d2a1e']
const brHead=(look,n)=>{
 const c=BR_HAIR[(n*5+1)%6],h=d=>`<path d="${d}" fill="${c}" stroke="${ink}" stroke-width=".7" stroke-linejoin="round"/>`,face=`<circle cy="-18" r="4.800" fill="${BR_SKIN[(n*3+1)%5]}" stroke="${ink}" stroke-width=".95"/>`,x=v=>v*look
 return [
  h(`M${x(-4.6)} -20q${x(-2.6)} 7 ${x(-.6)} 9.500h${x(4)}z`)+face+h(`M${x(3.6)} -21.500q${x(-3)} -3.800 ${x(-7)} -1q${x(-2.400)} 2.400 ${x(-1.200)} 6.400q${x(2.200)} -1.400 ${x(2.400)} -4.200q${x(3.400)} .4 ${x(5.800)} -1.200z`),
  face+h(`M${x(3.800)} -21q${x(-1.600)} -3.200 ${x(-5.400)} -2.400q${x(-3.400)} 1 ${x(-3.200)} 5.200l${x(1.700)} -.4q${x(.4)} -2.400 ${x(2.200)} -2.600z`),
  `<circle cx="${x(-4.4)}" cy="-23" r="2.500" fill="${c}" stroke="${ink}" stroke-width=".7"/>`+face+h(`M${x(4)} -20.800q${x(-2)} -3.200 ${x(-5.600)} -2.200q${x(-3.400)} 1.400 ${x(-3)} 4.800q${x(5.400)} .4 ${x(8.600)} -2.600z`),
  cgList(7,k=>{const q=Math.PI*(1.02+k*.15);return `<circle cx="${(x(-.8)+5*Math.cos(q)).toFixed(1)}" cy="${(-18.600+5*Math.sin(q)).toFixed(1)}" r="2.300" fill="${c}" stroke="${ink}" stroke-width=".6"/>`}).join('')+face+h('M4.600 -19.400A4.900 4.900 0 0 0 -4.700 -19.400Q-3 -20.600 -1 -20.800T4.600 -19.400z'),
  face+`<path d="M${x(-4.700)} -17.400q${x(-.4)} -2.200 ${x(.8)} -3.400" fill="none" stroke="${c}" stroke-width="1.700"/>`,
  face+`<path d="M${x(-5)} -19.600q${x(.4)} -4.600 ${x(5)} -4.400q${x(4)} .4 ${x(4.400)} 3.600l${x(3)} .8q${x(-6)} 1.200 ${x(-12.400)} 0z" fill="${['#d9793f','#3f78ad','#285b48'][n%3]}" stroke="${ink}" stroke-width=".8"/>`,
  face+h(`M${x(4.200)} -20.500l${x(-1.400)} -3.600l${x(-1.800)} 1l${x(-1.600)} -2l${x(-1.600)} 1.800l${x(-2.200)} -.8l${x(.2)} 2.400l${x(-1.400)} 1.400l${x(1.300)} 2.500q${x(1.400)} -2 ${x(4)} -2z`)
 ][n%7]
}
const brPerson=(c,k,look=1,hat=0)=>`<g transform="scale(${k})"><ellipse cx="3" cy="0" rx="8.500" ry="2.800" fill="#12372e33"/><path d="M-6 0v-8a6 6 0 0 1 12 0v8z" fill="${c}" stroke="${ink}" stroke-width=".95"/><path d="M${2*-look} -.6v-7.4a4 4 0 0 0 ${-3.4*look} -3.6V-.6z" fill="${ink}" opacity=".16"/><path d="M${3.200*look} -9.200q${3*look} 2.200 ${1.600*look} 5" fill="none" stroke="${ink}" stroke-width=".9"/>${brHead(look,hat)}<circle cx="${2.500*look}" cy="-17" r=".65" fill="${ink}"/></g>`
const BR_RUN={from:120,to:300,fine:true}
const BR_WALK=[[1,0,70.5,210],[1,5,79,212.5],[0,0,57,209.5],[0,1,49,212.5]] // who crosses: far bank?, which of them, how far along the bridge, where on it
const brGap=n=>BR.gap.slice(n).flat()
BR.gap=[[6,7],[8,9],[10,11]]
const brBody=(side,i,c,k)=>`<g class="br-turn">${brPerson(c,k,1,i*2+(side?1:4))}</g>`
const brTone=(side,i)=>blend(['#b7a5d5','#60bea0'][side],i%3?paper:ink,i%3*.13+.04)
function brScene(){
 const grass=`<rect width="620" height="370" fill="${blend('#cfe1a6',paper,.52)}"/><rect width="620" height="370" fill="url(#stippling)" opacity=".10"/>`
 const edge=(side,n,off)=>cgList(n,k=>{const a=134+k*(160/n)+3*brRand(k+side*9);return [brIn(a,brBank(a,side)+off*(.6+brRand(k+3)*1.4)),k,a]}).filter(q=>q[2]>223||q[2]<(side<0?176:196))
 const far=edge(1,17,1.6).map(([q,k])=>k%5===3?brStone(q[0],q[1],6+4*brRand(k)):brTuft(q[0],q[1],.8+.4*brRand(k)))
 const near=edge(-1,34,-1.2).map(([q,k,a])=>k%7===2?brStone(q[0],q[1],8+5*brRand(k+7)):k%4===0&&(a>222||a<158)?brReed(q[0],q[1]+3,34+16*brRand(k))+brReed(q[0]+8,q[1]+5,26+12*brRand(k+2))+brTuft(q[0]+3,q[1]+5,1.2):brTuft(q[0],q[1],1.1+.5*brRand(k)))
 const lawn=cgList(26,k=>[620*brRand(k+70),370*brRand(k+170)]).filter(([x,y])=>{const u=(x-BR_AT[0])/8,v=(y-BR_AT[1])/(.39*8),b=66+(u-v)/2,a=211.5+(u+v)/2;return (b<52||b>81)&&(a<199||a>224||b<36||b>96)}).map(([x,y])=>brTuft(x,y,.6,'#9dbb74'))
 const crowd=(side,list)=>list.map(([x,y,k],i)=>[y,`<g class="br-p" id="br-p${side}-${i}" data-side="${side}" transform="translate(${x} ${y})">${brBody(side,i,brTone(side,i),k)}</g>`]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('')
 return `<svg class="cg-map" viewBox="${narrow.matches?'8 0 566 370':'0 0 620 370'}" aria-hidden="true">${grass}${lawn.join('')}${groupAt(136,28,1.4,tree(0,0))}${brStream(brIn,BR_S,BR_RUN)}
 <g id="cg-ribbons">${CG_SAYS.map((_,j)=>`<path id="cg-b${j}" class="cg-band" data-cg-band="${j}" stroke="${ink}"/>`).join('')}</g><g id="cg-light">${brLight(brIn,BR_S,BR_RUN,34)}</g>
 <g id="cg-names">${CG_SAYS.map((_,j)=>`<path id="cg-l${j}" fill="none"/><text id="cg-w${j}" font-family="Archivo" font-weight="700" font-size="${narrow.matches?18.5:15.5}" fill="${CG_INK(j)}" stroke="${CG_INK(j)===ink?paper:ink}" stroke-width="${CG_INK(j)===ink?2.6:3}" stroke-linejoin="round" paint-order="stroke"><textPath href="#cg-l${j}" startOffset="99.5%" text-anchor="end" id="cg-t${j}"></textPath></text>`).join('')}</g>
 <g id="cg-shade"></g><g id="cg-rings"></g>${far.join('')}<g id="br-far">${crowd(1,BR_FAR)}</g><g id="cg-back"></g><g id="br-on"></g><g id="cg-front"></g>${near.join('')}<g id="br-near">${crowd(0,BR_NEAR)}<g class="br-p" id="br-you" transform="translate(${BR_YOU})">${`<g class="br-turn">${brPerson('#f4ce64',2.4,1,0)}</g>`}<text y="-66" text-anchor="middle" font-family="Mono" font-size="13" font-weight="700" fill="${ink}" stroke="${paper}" stroke-width="4" paint-order="stroke">YOU</text></g></g></svg>`
}
const BR_YOU=[176,292]
function brDeck(n,rails=n){
 const [back,front]=brBridge(brIn,BR_S,brGap(n),brGap(rails))
 $('cg-back').innerHTML=back;$('cg-front').innerHTML=front;$('cg-shade').innerHTML=brShadow(brIn,n<BR.gap.length)
}
function brLook(all,seed=0){
 for(const [i,p] of [...document.querySelectorAll('#br-far .br-p,#br-near .br-p')].entries()){
  const across=p.dataset.side==='1'?-1:1,away=!all&&p.id!=='br-you'&&(i*5+seed)%3===0
  p.querySelector('.br-turn').style.transform=`scaleX(${away?-across:across})`
 }
}
function brBuild(from,to,then){
 const list=BR.gap.slice(from,to).flat()
 brDeck(to,from);brLook(true)
 for(const [q,i] of list.entries()){
  const g=$('cg-back').querySelector(`[data-plank="${i}"]`),wait=q*520
  g.animate([{transform:'translateY(-150px)',opacity:0,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translateY(-90px)',opacity:1,offset:.25,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translateY(5px)',offset:.68,easing:'ease-out'},{transform:'translateY(-2px)',offset:.84,easing:'ease-in-out'},{transform:'none'}],{duration:760,delay:wait,fill:'backwards'})
  const b=BR.b0+(i+.5)*(BR.b1-BR.b0)/BR.n,[x,y]=brIn(211.5,b,-3.2)
  $('cg-rings').insertAdjacentHTML('beforeend',[0,220].map(()=>`<ellipse cx="${x}" cy="${y}" rx="46" ry="18" fill="none" stroke="${paper}" stroke-width="2.4" opacity="0"/>`).join(''))
  ;[...$('cg-rings').children].slice(-2).forEach((r,k)=>{r.style.transformOrigin=`${x}px ${y}px`;r.animate([{transform:'scale(.35)',opacity:.95},{transform:'scale(1.7)',opacity:0}],{duration:1300,delay:wait+520+k*220,easing:'ease-out'}).onfinish=()=>r.remove()})
 }
 pwLater(()=>{if($('cg-back')&&cgPlanks===to){brDeck(to);then?.()}},list.length*520+320)
 pwLater(()=>{if($('br-far')&&!BR.met)brLook(false,to)},list.length*520+2600)
}
const brPlace=(p,[x,y])=>p.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)
function brMeet(slow){
 BR.met=true;brLook(true)
 const walkers=[...BR_WALK.map(([far,i,b,a])=>[$(`br-p${far}-${i}`),far,b,a,far?BR_FAR[i]:BR_NEAR[i]]),[$('br-you'),0,64,212.5,BR_YOU]].filter(w=>w[0]).map(([el,far,b,a,home],n)=>{
  const deck=q=>brIn(a,q,brRise(q)),start=far?86:46,steps=Math.max(2,Math.round(Math.abs(b-start)/2))
  const way=[home,brIn(a,far?91:42,0),brIn(a,start,2.6),...cgList(steps,k=>deck(mix(start,b,(k+1)/steps)))],len=[0]
  for(let i=1;i<way.length;i++)len.push(len[i-1]+Math.hypot(way[i][0]-way[i-1][0],way[i][1]-way[i-1][1]))
  return {el,way,len,b,wait:el.id==='br-you'?0:[500,1500,900,1900][n]||0}
 })
 const settle=()=>{const on=$('br-on');[...on.children].sort((p,q)=>+p.getAttribute('transform').split(/[ )]/)[1]-+q.getAttribute('transform').split(/[ )]/)[1]).forEach(p=>on.append(p))}
 const put=(w,d)=>{
  let i=1;while(i<w.len.length-1&&w.len[i]<d)i++
  const f=clamp((d-w.len[i-1])/(w.len[i]-w.len[i-1])),[x0,y0]=w.way[i-1],[x1,y1]=w.way[i],end=d>=w.len.at(-1)
  brPlace(w.el,[mix(x0,x1,f),mix(y0,y1,f)-(end?0:Math.abs(Math.sin(d/9))*2.6)])
  if(i>1&&w.el.parentNode.id!=='br-on')$('br-on').append(w.el)
  return end
 }
 if(!slow){walkers.forEach(w=>put(w,w.len.at(-1)));settle();return}
 const begin=performance.now()
 const step=now=>{
  if(!$('br-on')||!BR.met)return
  let done=true
  for(const w of walkers){const u=clamp((now-begin-w.wait)/(w.len.at(-1)/62*1000)),e=u<.12?u*u/.24:u>.88?1-(1-u)*(1-u)/.24:u;if(!put(w,clamp((e-.0)/1)*w.len.at(-1)))done=false}
  settle()
  if(!done)requestAnimationFrame(step)
 }
 requestAnimationFrame(step)
}
const BR_K=1.34
function pwCommon(){
 const at0=PWG(211.5,66),k=BR_K,pr=(a,b,z=0)=>[at0[0]+(a-211.5+b-66)*k,at0[1]+(.39*((a-211.5)-(b-66))-z)*k],o={from:187,to:211.5+68.5/k,fall:8/k},[back,front]=brBridge(pr,k)
 const at=(a,b,c)=>`<g transform="translate(${P(pr(a,b))})">${pwPawn(c,.85)}</g>`,[x,y]=pr(187,66),pond=(rx,ry,line)=>`<ellipse cx="${x}" cy="${y+4}" rx="${rx}" ry="${ry}" fill="#8fc4ef"${line?` stroke="${ink}" stroke-width="1.200"`:''}/>`
 return pond(21,10,true)+brStream(pr,k,o)+pond(20.4,9.4)+brLight(pr,k,o,11)+brShadow(pr)+`<g class="pw-mini">${at(201,87,'#60bea0')}</g>`+lift(back+front)+`<g class="pw-mini">${at(206,38,'#b7a5d5')}</g>`
}
