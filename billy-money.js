const MOVED={town:4500,start:20,max:100}
const movedNow=()=>Number.isFinite(notebook.moved)?Math.max(0,Math.min(MOVED.max,notebook.moved)):0
const movedPick=()=>Number.isFinite(notebook.moved)?movedNow():MOVED.start
const movedSum=n=>`If ${MOVED.town.toLocaleString('en-CA')} neighbours each did the same: <strong>${money(n*MOVED.town)} a month</strong>.`
const movedSay=n=>n?movedSum(n):'Nothing moved. No amount comes with you.'
const moneyTower=()=>BT.tab===3?'':`<div id="bt-move"><h2>What if you spent some of your money somewhere else?</h2>
 <label for="moveEach">Money moved each month <output id="moveOut" for="moveEach">${money(movedPick())}</output></label>
 <input type="range" id="moveEach" min="0" max="${MOVED.max}" step="5" value="${movedPick()}" aria-valuetext="${money(movedPick())} a month">
 <p id="moveSum" role="status">${movedSay(movedPick())}</p>
 <p class="note">Practice, with made-up numbers. Nothing is sent. The amount comes with you to the wheel and into parley.</p></div>`
const moneyWheel=()=>!sector&&movedNow()?`<div class="aim"><b>You brought ${money(movedNow())} a month from <span class="lc">billy</span></b><p>${movedSum(movedNow())} <span class="sub">Practice numbers.</span></p></div>`:''
const moneyParley=i=>movedNow()&&[0,5].includes(i)?`<div class="aim" id="pw-money"><b>What if we put that money together instead?</b><p>You brought ${money(movedNow())} a month from <span class="lc">billy</span>. ${movedSum(movedNow())} <span class="sub">Practice numbers.</span></p><a class="next" href="#pool" data-movepool>See what it could pay for<span aria-hidden="true">→</span></a></div>`:''
const moneyPool=()=>movedNow()&&notebook.poolMoved&&notebook.pool[2]===movedNow()?`<p class="sub" id="poolMoved">This starts with the ${money(movedNow())} a month you brought from <span class="lc">billy</span>.</p>`:''
document.addEventListener('input',e=>{
 if(e.target.id!=='moveEach')return
 const n=notebook.moved=e.target.valueAsNumber
 e.target.setAttribute('aria-valuetext',money(n)+' a month')
 $('moveOut').textContent=money(n);$('moveSum').innerHTML=movedSay(n)
 persist()
})
document.addEventListener('click',e=>{
 if(e.target.closest('[data-movepool]')){
  if(notebook.poolMoved!==movedNow())notebook.pool=[MOVED.town,100,movedNow()]
  notebook.poolMoved=movedNow();persist()
 }
 else if($('moveEach')&&e.target.closest('#bt-wheel a[href="#wheel-0"],[data-window="0"]')){notebook.moved=movedPick();persist()}
},true)
