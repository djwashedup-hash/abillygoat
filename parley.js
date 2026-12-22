const PW_ORDER=[1,0,2,3,4,5,6]
const pwAt=i=>PW_ORDER.indexOf(i)
const PW={stop:1,shown:-1,raf:0}
const PW_LEFT_OUT=new Set(['21e63d16-de41-433f-a778-2f63444d98d4'])
const PW_NAMES=['Neighbourhood','Wealth Wheel','Villages','Town hall','Common ground','Treasury','Bluesky']
const PW_WHERE=[
 'In the app · Neighbourhoods tab',
 'In the app · Neighbourhoods tab · called Community health',
 'In the app · Villages tab',
 'In the app · Town hall tab',
 'In the app · inside a village',
 'In the app: the pot · Planned: a credit union account',
 'In the app · Social tab'
]
const PWG=(a,b,z=0)=>[30+a+b,292+.39*(a-b)-z]
const PW_PATH=[[6,10],[48,34],[76,40],[100,96],[124,164],[202,64],[196,199],[264,176]]
const pwTrail=()=>PW_PATH.map(([a,b])=>PWG(a,b))
function pwLengths(){
 const pts=pwTrail(),len=[0]
 for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]))
 return {pts,len}
}
function pwPoint(d){
 const {pts,len}=pwLengths()
 let i=1
 while(i<len.length-1&&len[i]<d)i++
 const t=clamp((d-len[i-1])/(len[i]-len[i-1]))
 return [mix(pts[i-1][0],pts[i][0],t),mix(pts[i-1][1],pts[i][1],t)]
}
const pwPawn=(c,s=1)=>`<g transform="scale(${s})"><ellipse cx="2" cy="0" rx="7" ry="2.6" fill="#12372e30"/><path d="M-6 0v-8a6 6 0 0 1 12 0v8z" fill="${c}" stroke="${ink}" stroke-width="1.4"/><circle cy="-18" r="4.8" fill="${c}" stroke="${ink}" stroke-width="1.4"/></g>`
function pwHouse(a0,b0,c,roof,w=30,d=26,h=19,r=13){
 const f=(a,b,z)=>PWG(a0+a,b0+b,z),[x,y]=f(0,0,0)
 const front=[f(0,0,h),f(w,0,h),f(w,d/2,h+r),f(0,d/2,h+r)]
 return slab(x,y,w,d,h,c)+wall(x,y,rect(w/2-4,-12,8,12)+rect(4,-14,6,6,paper)+rect(w-10,-14,6,6,paper))+
  lift(poly([f(w,0,h),f(w,d,h),f(w,d/2,h+r)],ink,1.6,1,blend(roof,ink,.2))+poly(front,ink,1.6,1,roof)+poly(front,'none',0,.3,'url(#hatch)'))
}
const pwFlag=(a,b,c)=>{const [x,y]=PWG(a,b);return rect(x-1,y-40,2,40)+poly([[x+1,y-40],[x+19,y-34],[x+1,y-28]],ink,1.4,1,c)}
function pwPin(a,b){
 const [x,y]=PWG(a,b),drop=`M${x} ${y}c-14-20-22-31-22-43a22 22 0 0 1 44 0c0 12-8 23-22 43z`
 return `<ellipse cx="${x+3}" cy="${y}" rx="19" ry="7" fill="#12372e26"/>`+
  lift(`<path d="${drop}" fill="#ee906d" stroke="${ink}" stroke-width="1.8"/><path d="${drop}" fill="url(#stippling)" opacity=".25"/>`+circle(x,y-43,9,paper))
}
function pwCommon(a,b){
 const [x,y]=PWG(a,b)
 const ring=(dx,c)=>`<ellipse cx="${x+dx}" cy="${y}" rx="44" ry="17" fill="${c}" stroke="${ink}" stroke-width="1.6"/>`
 const at=(px,py,c)=>`<g transform="translate(${x+px} ${y+py})">${pwPawn(c)}</g>`
 return ring(-24,'#bfe6d6')+ring(24,'#ddd2ee')+
  `<path d="M${x} ${y-14.2}A44 17 0 0 1 ${x} ${y+14.2}A44 17 0 0 1 ${x} ${y-14.2}z" fill="#f4ce64" stroke="${ink}" stroke-width="1.6"/>`+
  lift(at(-52,-2,'#60bea0')+at(-35,7,'#60bea0')+at(52,-2,'#b7a5d5')+at(36,7,'#b7a5d5'))
}
function pwWheel(a0,b0,r=34,z=7){
 const [x,y]=PWG(a0,b0),rx=r*Math.SQRT2,ry=rx*.39
 const hue=['#997ac9','#8da7e2','#70c5be','#a5cb73','#e5cd57']
 const slice=(v,i)=>{
  const R=(r-3)*(.42+.58*v/100),t0=i*Math.PI/4+.04,t1=(i+1)*Math.PI/4-.04
  const rim=Array.from({length:5},(_,k)=>{const t=mix(t0,t1,k/4);return PWG(a0+R*Math.cos(t),b0+R*Math.sin(t),z)})
  return poly([PWG(a0,b0,z),...rim],ink,1.2,1,hue[Math.min(4,Math.floor(v/20))])
 }
 return `<ellipse cx="${x+3}" cy="${y+2}" rx="${rx+3}" ry="${ry+2}" fill="#12372e26"/>`+
  `<path d="M${x-rx} ${y-z}v${z}A${rx} ${ry} 0 0 0 ${x+rx} ${y}v${-z}z" fill="#c9b68d" stroke="${ink}" stroke-width="1.6"/>`+
  `<ellipse cx="${x}" cy="${y-z}" rx="${rx}" ry="${ry}" fill="${paper}" stroke="${ink}" stroke-width="1.6"/>`+
  `<ellipse cx="${x}" cy="${y-z}" rx="${rx*.9}" ry="${ry*.9}" fill="none" stroke="${ink}" stroke-dasharray="2 4" opacity=".55"/>`+
  lift(defaults.map(slice).join('')+`<ellipse cx="${x}" cy="${y-z}" rx="5" ry="2.2" fill="${paper}" stroke="${ink}" stroke-width="1.2"/>`)
}
function pwBoard(a0,b0){
 const [x,y]=PWG(a0,b0)
 const cloud=(cx,cy,r)=>`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*.45}" fill="${paper}" stroke="${ink}" stroke-width="1.1"/>`
 return wall(x+4,y+1.56,rect(6,-22,4,22,'#b98b5a')+rect(54,-22,4,22,'#b98b5a'),true)+
  lift(slab(x,y-20,4,64,58,'#8fc4ef')+wall(x+4,y-18.44,cloud(19,-42,10)+cloud(45,-36,8)+rect(0,-19,64,19,paper)+textAt(32,-5.5,'BLUESKY',10.5,'middle',ink,'Archivo'),true))
}
function parleyScene(sel){
 const pts=pwTrail(),d='M'+pts.map(P).join('L'),at=(a,b)=>PWG(a,b)
 const trail=`<path d="${d}" fill="none" stroke="#fbf6df" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${ink}" stroke-width="1.3" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>`
 const hall=groupAt(318,236.3,.62,building(0,true)),vault=groupAt(425,251.6,.56,building(1,true))
 const village=pwHouse(14,128,'#f3dfbd','#ee906d')+pwFlag(44,118,'#f4ce64')+pwHouse(26,88,'#f3dfbd','#ee906d')+pwHouse(58,112,'#f3dfbd','#ee906d')
 const village2=pwHouse(252,128,'#e3e9f0','#739cea',26,22,17,11)+pwFlag(230,98,'#739cea')+pwHouse(240,104,'#e3e9f0','#739cea',26,22,17,11)
 const trees=(...list)=>list.map(([a,b,s])=>tree(...at(a,b),s)).join('')
 const things=[[3,hall],[5,vault],[2,village],[0,pwPin(28,34)],[-1,trees([168,174,.9])],[6,pwBoard(250,200)],[-1,trees([152,100,.8],[84,8,.8])],[1,pwWheel(128,38)],[2,village2],[4,pwCommon(202,64)]]
 const tags=[[70,172,88,230,'NEIGHBOURHOOD'],[100,420,165,341,'WEALTH WHEEL',1],[190,128,203,224,'VILLAGES'],[352,86,327,158,'TOWN HALL'],[236,432,266,361,'COMMON GROUND',1],[452,128,432,214,'TREASURY'],[566,180,526,218,'BLUESKY']]
 const [wx,wy]=pts[sel+1]
 return `<g class="pw-ground">${slab(30,300,280,280,8,'#cfe1a6')}${trail}</g>`+
  things.map(([i,body])=>i<0?`<g>${body}</g>`:`<g class="pw-stop pw-o${i===sel?' picked':''}" data-stop="${i}"><g class="pw-obj">${body}</g></g>`).join('')+
  `<g id="pwWalker" transform="translate(${wx.toFixed(1)} ${wy.toFixed(1)})">${pwPawn('#f4ce64',1.25)}</g>`+
  tags.map(([tx,ty,ax,ay,name,below],i)=>`<g class="pw-stop pw-t${i===sel?' picked':''}" data-stop="${i}"><circle class="pw-hit" cx="${tx}" cy="${ty}" r="36" fill="transparent"/>${line([tx,ty],[ax,ay],ink,1.4)}${tag(tx,ty,pwAt(i)+1,paper)}${textAt(tx,below?ty+40:ty-31,name,11,'middle',ink)}</g>`).join('')
}
function parleyPlaces(selected=-1){
 const trail='M'+pwTrail().map(P).join('L'),at=(a,b,s,i)=>{const [x,y]=PWG(a,b);return [x+82*s,y,s,building(i,true)]}
 const houses=pwHouse(14,128,'#f3dfbd','#ee906d')+pwFlag(44,118,'#f4ce64')+pwHouse(26,88,'#f3dfbd','#ee906d')+pwHouse(58,112,'#f3dfbd','#ee906d')
 const trees=[[30,44,.95],[168,174,.9],[152,100,.8],[84,8,.8],[262,150,.9]].map(([a,b,s])=>tree(...PWG(a,b),s)).join('')
 const spots=[
  [0,[318,236.3,.62,building(0,true)],352,86,327,158],[1,[425,251.6,.56,building(1,true)],452,128,432,214],
  [2,[0,0,1,houses],190,128,203,224],[3,at(216,192,.56,3),566,180,508,268],
  [6,[0,0,1,pwWheel(128,38)],100,420,165,341,1],[4,at(216,96,.56,4),476,430,424,362,1],[5,at(172,38,.62,5),262,440,292,364,1]]
 return `<g class="pw-ground" opacity="${selected<0?1:.28}">${slab(30,300,280,280,8,'#cfe1a6')}<path d="${trail}" fill="none" stroke="#fbf6df" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/><path d="${trail}" fill="none" stroke="${ink}" stroke-width="1.3" stroke-dasharray="2 6" stroke-linecap="round" opacity=".7"/>${trees}</g>`+
  spots.map(([i,[x,y,s,body],px,py,ax,ay,below])=>{
   const funded=chosenCards().some(r=>BUILDING[r.id]===i),on=selected===i
   return [on?1:0,`<g style="--x:${x}px;--y:${y}px;--dx:${310-x}px;--dy:${357-y}px;--grow:${(1.93/s).toFixed(2)}" class="building ${on?'selected':''} ${funded?'funded':screen==='pool'&&Object.values(BUILDING).includes(i)?'future':''}" data-route="${on?'parley':'place-'+i}">
  ${groupAt(x,y,s,body)}${line([px,py],[ax,ay],ink,1.4)}
  ${tag(px,py,i+1,funded?'#92dca6':paper)}${textAt(px,below?py+40:py-31,places[i][0].toUpperCase(),11).replace('<text','<text class="pw-name"')}
  ${funded?circle(px+16,py-16,11,ink)+textAt(px+16,py-11,'✓',14,'middle',paper,'Arial'):''}
  </g>`]
  }).sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('')
}
const pwPlain=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
function pwFound(){
 const q=pwPlain(PARLEY.find)
 if(!q)return []
 const rank=x=>{const n=pwPlain(x.name);return n.startsWith(q)?0:n.split(/[\s-]+/).some(w=>w.startsWith(q))?1:pwPlain(x.region).split(/[\s,]+/).some(w=>w.startsWith(q))||pwPlain(x.region).startsWith(q)?2:9}
 return PARLEY.nodes.rows.filter(x=>!PW_LEFT_OUT.has(x.id)).map(x=>[rank(x),x]).filter(p=>p[0]<9).sort((a,b)=>a[0]-b[0]||a[1].name.localeCompare(b[1].name)).map(p=>p[1])
}
function pwMatches(){
 const all=pwFound(),q=(PARLEY.find||'').trim()
 if(!q)return `<p role="status">Type the first letters. A province or state works too.</p>`
 if(!all.length)return `<p role="status">No match for “${esc(q)}”. Try a bigger town nearby, or your province or state.</p>`
 return `<p role="status">${all.length>5?`The first 5 of ${all.length}. Keep typing to narrow it down.`:all.length===1?'1 match.':all.length+' matches.'}</p><ul>${all.slice(0,5).map(x=>`<li><button type="button" data-nodepick="${esc(x.id)}"><b>${esc(x.name)}</b>${x.region?`<span>${esc(x.region)}</span>`:''}</button></li>`).join('')}</ul>`
}
function pwRecord(i){
 const n=PARLEY.nodes,r=PARLEY.rules
 if(n.state==='idle'||r.state==='idle')parleyLoad()
 const rows=n.rows.filter(x=>!PW_LEFT_OUT.has(x.id))
 const sel=rows.find(x=>x.id===PARLEY.pick)
 let info=null
 if(sel){if(!PARLEY.info[sel.id])parleyInfo(sel.id);info=PARLEY.info[sel.id]}
 const nodeMessage=n.state==='loading'||n.state==='idle'?'<p role="status">Loading neighbourhoods from billy…</p>':n.state==='failed'?`<p role="status">billy’s records could not load just now.</p>${realRetry('parleyRetry')}`:n.state==='none'?`<p role="status">No neighbourhood on record.</p>${realRetry('parleyRetry')}`:''
 const infoMessage=info?.state==='loading'?'<p role="status">Reading the public record…</p>':info?.state==='failed'?`<p role="status">The public record could not load just now.</p>${realRetry('parleyInfoRetry')}`:''
 const picker=nodeMessage||(sel?`<div class="pw-chosen"><span><b>${esc(sel.name)}</b>${sel.region?' · '+esc(sel.region):''}</span><button type="button" class="under" id="nodeChange" aria-label="Change neighbourhood">Change</button></div>`:
  `<div class="pw-find"><label for="nodeFind">Find your town or city</label><input id="nodeFind" type="search" autocomplete="off" enterkeyhint="search" value="${esc(PARLEY.find||'')}" placeholder="Try Boston"><div id="nodeOut">${pwMatches()}</div></div>`)+infoMessage
 const found=sel&&info?.state==='found'
 let lines=''
 if(i===0)lines=sel?`<p>Its villages and questions are at the Villages and Town hall stops.</p>`:n.state==='found'?`<p>${rows.length} neighbourhoods so far.</p>`:''
 if(i===2){
  const ruleText={deciding_floor_members:v=>`A village can ask its first question once it has ${v} members.`,neighbourhood_question_days:v=>`Neighbours have ${v} days to answer a question.`,keeper_term_days:v=>`Review the village keeper’s term after ${v} days.`,objection_window_days:v=>`Neighbours have ${v} days to raise an objection.`}
  const known=r.rows.filter(x=>ruleText[x.key]&&Number.isInteger(x.value_int))
  const rules=r.state==='found'&&known.length?`<details class="pw-rules"><summary>Village rules on record</summary><ul>${known.map(x=>`<li>${esc(ruleText[x.key](x.value_int))}</li>`).join('')}</ul></details>`:r.state==='found'||r.state==='none'?'<p>No village rules are on record.</p>':r.state==='failed'?`<p role="status">The village rules could not load.</p>${realRetry('parleyRulesRetry')}`:'<p role="status">Reading village rules…</p>'
  lines=(found?`<p>${info.villages>=FLOOR?`${info.villages} open villages are based here.`:`Fewer than ${FLOOR} open villages, so no count is shown.`}</p>`:'')+rules
 }
 if(i===3){
  const q=info?.questions||[]
  lines=found?'<p class="pw-sub">Questions <span class="lc">billy</span> has asked here:</p>'+(q.length?`<ul>${q.map(x=>`<li>${x.from_company?'Where do we go instead of '+esc(x.from_company)+'?':'Where do we go instead?'}${x.closes_at?` <span class="sub">Closes ${esc(liveDate(x.closes_at))}</span>`:''}</li>`).join('')}</ul>`:`<p>No open question on record for ${esc(sel.name)}.</p>`):''
 }
 const readDate=found?` · read ${esc(liveDate(new Date().toLocaleDateString('en-CA')))}`:''
 return `<div class="pw-record"><h3>From <span class="lc">billy’s</span> records${readDate}</h3>${picker}${lines}</div>`
}
const pwNone=text=>`<p class="pw-record pw-line"><b>From <span class="lc">billy’s</span> records:</b> ${text}</p>`
const pwTry=links=>`<div class="pw-try tags"><span>Practice · made-up examples</span>${links.map(([hash,label])=>`<a href="#${hash}"${hash.startsWith('place-')?` data-mark="${hash.slice(6)}"`:''}>${label}</a>`).join('')}</div>`
function pwStop(i){
 return [
  ()=>`<h2 id="pw-title" tabindex="-1">Find your neighbourhood</h2>
   <p>Pick the place you live. You can look around before you sign in.</p>
   ${pwRecord(0)}${pwTry([['gaps','Follow my spending']])}`,
  ()=>`<h2 id="pw-title" tabindex="-1">Take stock on the Wealth Wheel</h2>
   <p>Grade your neighbourhood on eight kinds of wealth: money, trust, skills, nature, culture, spirit, agency and care.</p>
   <p>Pull a slice out to warm it up, push it in to cool it down. Say why, in a line, and see why neighbours graded it.</p>
   <p>Sign in and join a neighbourhood to see its wheel. Check in to grade it. Your grades start counting a week after you first check in. A kind of wealth fills in once five neighbours’ grades count.</p>
   ${pwNone('No public record. Only people who have joined a neighbourhood see its grades.')}${pwTry([['place-6','Wealth Wheel room']])}
   <p class="pw-line pw-example"><b>Practice · a made-up example:</b> Say a neighbourhood of 4,500 people comes together to vote on something useful for their community, like fixing their roads so their cars don’t get damaged as much. Everyone who joins contributes the same amount each month, just like your Netflix subscription.</p>
   <div class="tags"><a href="#pool">Try a practice budget</a></div>`,
  ()=>`<h2 id="pw-title" tabindex="-1">Join a village, or start one</h2>
   <p>A village is your own project, movement, or cause. Anyone can found one. Founding and tending it are free.</p>
   <p>What a neighbourhood is deciding is decided inside its villages.</p>
   ${pwRecord(2)}${pwTry([['place-2','Alliances'],['place-4','Workshop']])}`,
  ()=>`<h2 id="pw-title" tabindex="-1">See what neighbours want</h2>
   <p>Propose something. Neighbours back it. Once enough do, it is researched next, to find out what it would take to build.</p>
   <p>The town hall also shows what happened here this week. Sign in to see proposals and add yours.</p>
   ${pwRecord(3)}${pwTry([['proud','What would make you proud here?'],['place-0','Community hall'],['place-3','Market'],['proposals','Make a practice proposal']])}`,
  ()=>`<h2 id="pw-title" tabindex="-1">Find common ground</h2>
   <p>Inside a village, the square is where the whole village answers a question together. Write your own answer and say what you think of the others. One person, one say.</p>
   <p>It works the way Pol.is does: it marks the answers every opinion group agrees on.</p>
   ${pwNone('No public record yet.')}${pwTry([['talk-0','Try a practice conversation']])}`,
  ()=>`<h2 id="pw-title" tabindex="-1">Save for something together</h2>
   <p>In the app this is the pot, on each village’s page. Today the village’s keeper can link its own fundraiser page, outside parley (iPhone only, for now). parley never holds the money and takes no cut.</p>
   <div class="pw-planned"><h3>Planned · how a treasury could start</h3><ol><li>Neighbours decide what to save for.</li><li>The village opens its own credit union account.</li><li>Its treasurer links the account to parley, read-only.</li><li>Members pitch in, and see the balance and each payment.</li></ol></div>
   ${pwNone('No public treasury record yet.')}${pwTry([['place-1','Treasury'],['place-5','Community garden'],['pool','Try a practice budget']])}`,
  ()=>`<h2 id="pw-title" tabindex="-1">Talk in public, on Bluesky</h2>
   <p>The Social tab is where neighbours talk in public. It runs on Bluesky, so every post is a Bluesky post.</p>
   <p>Read your neighbourhood’s posts, your villages’ public feeds, or everyone’s on parley. Reading needs no account.</p>
   <p>To write, sign in to parley and connect your Bluesky account. You sign in on Bluesky’s own page. parley never sees your password. Before you post, parley shows the tags it adds.</p>
   <p class="pw-record pw-line">No posts are shown on this page.</p>`
 ][i]()
}
const pwStops=i=>`<div class="pw-stops" role="group" aria-label="Stops on the walk">${PW_ORDER.map((k,n)=>`<button type="button" id="pw-stop-${k}" data-stop="${k}" aria-pressed="${k===i}"><span>${num(n+1)}</span> ${PW_NAMES[k]}</button>`).join('')}</div>`
const pwPager=k=>{const i=pwAt(k),last=PW_NAMES.length-1;return `<div class="pw-pager"><button type="button" id="pw-prev" data-pw-step="-1" ${i?'':'disabled'}>← Previous</button><span>${i+1} of ${last+1}</span>${i<last?`<button type="button" id="pw-next" data-pw-step="1">Next: ${PW_NAMES[PW_ORDER[i+1]]} →</button>`:`<a id="pw-next" href="#apps">Get the apps →</a>`}</div>`}
const pwHeading=()=>`<div class="parley-heading"><div class="eyebrow lc">parley · Collective agency</div><h1>Your neighbourhood</h1>
  <p>parley is the app where neighbours take stock and decide together.</p></div>`
function pwPanel(){
 const i=PW.stop
 return `${pwHeading()}${pwStops(i)}
  <section class="pw-detail" id="pw-detail" aria-label="Stop ${pwAt(i)+1} of ${PW_NAMES.length}"><p class="pw-where">${PW_WHERE[i]}</p>${moneyParley(i)}${pwStop(i)}</section>
  ${pwPager(i)}`
}
const pwMotion=()=>{try{return !!motion}catch{return false}}
function pwMove(from,to){
 cancelAnimationFrame(PW.raf)
 const walker=$('pwWalker'),{len}=pwLengths()
 const place=d=>{const [x,y]=pwPoint(d);walker.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`)}
 const mark=()=>art.querySelectorAll('.pw-stop').forEach(g=>g.classList.toggle('picked',+g.dataset.stop===to))
 if(from===to||!pwMotion()){mark();place(len[to+1]);return}
 const a=len[from+1],b=len[to+1],begin=performance.now(),time=Math.min(900,260+Math.abs(b-a)*2.2)
 const step=now=>{
  const t=clamp((now-begin)/time)
  if(!$('pwWalker'))return
  place(mix(a,b,ease(t)))
  if(t<1)PW.raf=requestAnimationFrame(step)
 }
 PW.raf=requestAnimationFrame(now=>{mark();step(now)})
}
function parleyPage(){
 const m=location.hash.match(/^#parley-([0-6])$/)
 if(m)PW.stop=+m[1]
 else if(location.hash==='#parley'&&PW.stop)history.replaceState(null,'','#parley-'+PW.stop)
 const from=art.querySelector('svg.pw')&&PW.shown>=0?PW.shown:PW.stop
 const held=panel.contains(document.activeElement)?document.activeElement.id:''
 show('02   /   parley',parleyScene(from),'Choose a stop on the path or by name.',pwPanel(),'pw')
 PW.shown=PW.stop
 pwMove(from,PW.stop)
 pwShowStop()
 if(held)$(held)?.focus({preventScroll:true})
}
function pwShowStop(){const s=panel.querySelector('.pw-stops'),b=$('pw-stop-'+PW.stop);if(s&&b)s.scrollLeft=b.offsetLeft-s.offsetLeft-20}
function pwGo(i,focusId){
 i=Math.max(0,Math.min(PW_NAMES.length-1,i))
 if(i===PW.stop&&location.hash==='#parley-'+i)return
 history.replaceState(null,'','#parley-'+i)
 render(false)
 $('spoken').textContent=`Stop ${pwAt(i)+1} of ${PW_NAMES.length}: ${PW_NAMES[i]}.`
 $(focusId)?.focus({preventScroll:true})
 const top=$('pw-detail').getBoundingClientRect().top,plate=$('plate').getBoundingClientRect()
 if(top<0||top>innerHeight*.6||narrow.matches&&(plate.top<0||plate.bottom>innerHeight))$('plate').scrollIntoView({block:'start',behavior:pwMotion()?'smooth':'auto'})
}
document.addEventListener('click',e=>{
 if(screen!=='parley'&&screen!=='wheel')return
 const stop=e.target.closest('[data-stop]'),step=e.target.closest('[data-pw-step]')
 if(e.target.closest('#pw-detail a[href^="#place-"]'))history.replaceState(null,'','#parley')
 if(stop){const i=+stop.dataset.stop;pwGo(i,'pw-stop-'+i)}
 else if(step){const to=PW_ORDER[pwAt(PW.stop)+ +step.dataset.pwStep];if(to!==undefined)pwGo(to,'pw-title')}
})
