;(()=>{
 const l=location,home=l.protocol==='file:'||l.hostname==='localhost'||l.hostname==='127.0.0.1'
 if(home)return
 if(l.protocol==='http:')l.replace('https://'+l.host+l.pathname+l.search+l.hash)
 let framed=window.top!==window.self
 try{if(framed&&window.top.location.origin===l.origin)framed=false}catch{}
 if(framed)document.documentElement.style.display='none'
})()
