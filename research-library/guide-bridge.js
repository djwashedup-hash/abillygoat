if(parent!==window)parent.postMessage({lib:'where',where:'books'},'*')
;(()=>{
 const m=location.hash.match(/^#book=([^&]*)(?:&page=(\d+))?$/)
 if(!m)return
 const title=decodeURIComponent(m[1]),i=books.findIndex(b=>b.title===title)
 const page=Math.max(0,Math.min(i>=0?books[i].n-1:0,Number(m[2])||0))
 history.replaceState({page},'',i>=0?'#group-0-book-'+i:'#all')
})()
addEventListener('load',()=>{
 if(parent===window)return
 let last=''
 const tell=()=>setTimeout(()=>{
  const now=JSON.stringify([state.book?.title||'',state.book?pageIndex:0])
  if(now===last)return
  last=now
  parent.postMessage({lib:'page',title:state.book?.title||'',page:state.book?pageIndex:0},'*')
 },0)
 for(const type of ['click','keyup','change','popstate'])addEventListener(type,tell)
 tell()
})
addEventListener('DOMContentLoaded',()=>{
 const a=document.getElementById('toPrinciples')
 if(!a)return
 a.href='../principles/index.html'+location.search+'#all'
 a.onclick=e=>{e.preventDefault();location.replace(a.href)}
})
