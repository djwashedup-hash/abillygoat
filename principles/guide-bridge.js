;(()=>{
 const m=location.hash.match(/^#book=([^&]*)$/)
 if(!m)return
 const title=decodeURIComponent(m[1]),i=groups[0].books.findIndex(b=>b.title===title)
 history.replaceState(null,'',i>=0?'#group-0-book-'+i:'#all')
})()
if(parent!==window)parent.postMessage({lib:'where',where:'principles'},'*')
