;(()=>{
 const box=document.getElementById('opening')
 if(!box||typeof OPENING==='undefined')return
 const at=title=>books.findIndex(b=>b.title===title)
 box.innerHTML=OPENING.map(([line,titles])=>`<div><p>${esc(line)}</p>${titles.length?`<p class="to">${titles.map(t=>`<button data-book="${at(t)}">${esc(t)}</button>`).join('')}</p>`:''}</div>`).join('')
 const show=()=>{box.hidden=!!state.book||!state.kind||!!$('query').value.trim()}
 box.onclick=e=>{const b=e.target.closest('[data-book]');if(b)$('list').children[b.dataset.book].click()}
 new MutationObserver(show).observe($('title'),{childList:true})
 $('query').addEventListener('input',show)
 $('clear').addEventListener('click',()=>setTimeout(show))
 show()
})()
