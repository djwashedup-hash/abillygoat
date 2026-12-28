;(()=>{
const EVERY=50 // seconds of rest before it plays again by itself

/* how the picture sheet is laid out. These match make_pictures.py, except RATE: made at 24 a second, played at 26, so it is over in under five
   seconds. Longer than that and a page has to offer a way to stop it */
const FRAMES=126,RATE=26,ACROSS=5,SHARP=2.5,W=216,H=40,CUT=33
/* where the real logo sits on each picture: the corner of its 29 box, and the start of the words' line, at a letter size of 22 */
const MARK={x:4.77,y:5.57,size:29},WORDS={x:44.756,y:26.44,size:22,wide:7.528}
const FADE=.16,LONG=FRAMES/RATE,PAD=12

const brand=document.querySelector('a.brand'),svg=brand?.querySelector('svg'),text=[...brand?.childNodes||[]].find(n=>n.nodeType===3&&n.data.trim())
if(!svg||!text)return
const from=new URL('logo-glass.webp',document.currentScript.src).href
const still=matchMedia('(prefers-reduced-motion: reduce)'),plain=matchMedia('(forced-colors: active)')
/* the site's own Motion button counts too, on a page that has one */
const wanted=()=>!still.matches&&!plain.matches&&(!document.getElementById('motion')||document.documentElement.hasAttribute('data-anim'))
let sheet=null,asked=false,seen=false,arrived=false,began=0,playing=false,shown=-1,timer=0,spots=[]

const parts=[0,CUT].map((x,i)=>{const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.hidden=true;return{c,x,w:i?W-CUT:CUT,ink:c.getContext('2d')}})
/* how far the words' line sits below the top of their box. Browsers round this in their own ways, so ask with a letter nobody sees */
function lineOf(){const e=document.createElement('span'),dot=document.createElement('i');e.setAttribute('aria-hidden','true');e.style.cssText='position:absolute;visibility:hidden';dot.style.display='inline-block';e.append('x',dot);brand.append(e)
 const r=document.createRange();r.selectNodeContents(e.firstChild);const n=dot.getBoundingClientRect().bottom-r.getBoundingClientRect().top;e.remove();return n}
/* put each picture exactly over the real triangle and the real words, whatever size they are on this screen */
function fit(){
 const a=brand.getBoundingClientRect(),s=svg.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(text)
 const t=r.getBoundingClientRect(),size=parseFloat(getComputedStyle(brand).fontSize),dots=Math.min(devicePixelRatio||1,4)
 if(!s.width||Math.abs(t.width/size/WORDS.wide-1)>.02)return false // hidden, or the lettering is not in its own font
 const box=Math.min(s.width,s.height)
 const at=[{k:box/MARK.size,left:s.left+(s.width-box)/2,top:s.top+(s.height-box)/2,...MARK},{k:size/WORDS.size,left:t.left,top:t.top,...WORDS}]
 spots=parts.map(({c,x,w},i)=>{const{k,left,top}=at[i],o=at[i],px=n=>Math.round(n*dots)
  /* the triangle's box starts a whole number of dots from the real one, so the browser rounds both the same way. Words are not rounded, so
     theirs starts on a whole dot and the rest of the way is drawn */
  const whole=n=>Math.floor(n*dots)/dots,bx=i?whole(left)-left:0,by=i?whole(top)-top:0 // and the browser puts the line itself on a whole dot
  const dx=PAD-bx+(x-o.x)*k,dy=PAD+(i?px(top+lineOf())/dots-whole(top):0)-o.y*k,cw=px(Math.ceil(dx+w*k)+1),ch=px(Math.ceil(dy+H*k)+1)
  if(c.width!==cw||c.height!==ch){c.width=cw;c.height=ch}
  Object.assign(c.style,{left:left+bx-a.left-PAD+'px',top:top+by-a.top-PAD+'px',width:cw/dots+'px',height:ch/dots+'px'})
  return[dx*dots,dy*dots,w*k*dots,H*k*dots]})
 return true}
function paint(i){const sx=i%ACROSS*W,sy=Math.floor(i/ACROSS)*H
 parts.forEach(({c,x,w,ink},j)=>{ink.clearRect(0,0,c.width,c.height);ink.imageSmoothingQuality='high';ink.drawImage(sheet,(sx+x)*SHARP,sy*SHARP,w*SHARP,H*SHARP,...spots[j])})}
function rest(){clearTimeout(timer);timer=setTimeout(play,EVERY*1000)}
function stop(){playing=false;brand.classList.remove('logo-glass');for(const{c}of parts)c.hidden=true;rest()}
function play(){
 if(playing)return
 if(!wanted()||document.hidden||!seen)return rest()
 if(!sheet){load();return rest()}
 if(!fit())return rest()
 clearTimeout(timer);arrived=playing=true;began=0;shown=-1;requestAnimationFrame(step)}
function step(now){
 if(!playing)return
 if(!wanted()||document.hidden)return stop()
 began=began||now;const t=(now-began)/1000;if(t>=LONG)return stop()
 const i=Math.floor(t*RATE)
 /* if a picture can't be drawn, the real logo comes back and stays */
 if(i!==shown)try{paint(shown=i)}catch(e){sheet=null;return stop()}
 /* the glass comes up over the real logo before that goes, and the real logo is back before the glass goes */
 const show=Math.min(1,t/FADE,(LONG-t)/FADE);for(const{c}of parts){c.style.opacity=show;c.hidden=false}
 brand.classList.toggle('logo-glass',t>=FADE&&t<LONG-2*FADE)
 requestAnimationFrame(step)}
function load(){if(asked||!wanted())return;asked=true;const i=new Image;i.decoding='async';i.fetchPriority='low';i.src=from
 i.decode().then(()=>document.fonts?.ready).then(()=>{sheet=i;brand.append(...parts.map(p=>p.c));play()},()=>{})} // no picture: the real logo just stays

new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen&&sheet&&!arrived)play()}).observe(brand)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sheet&&!arrived)play()})
brand.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')play()})
brand.addEventListener('focus',()=>{let keys=true;try{keys=brand.matches(':focus-visible')}catch(e){}if(keys)play()})
addEventListener('resize',()=>{if(playing&&!fit())stop()})
/* wait until the page itself is done and the browser has a quiet moment */
const later=()=>window.requestIdleCallback?requestIdleCallback(load,{timeout:3000}):setTimeout(load,800)
if(document.readyState==='complete')later();else addEventListener('load',later,{once:true})
})()
