const TYPICALS=(()=>{
 const food=8579/12,phone=1494/12
 const rows=[['Loblaw, Sobeys and Metro',food*.6],['Costco',food*.11],['Walmart',food*.08],['Rogers',phone*.303],['Bell',phone*.285],['TELUS',phone*.278],['Everyone else',food*.21+phone*.134,1]].map(([who,month,other])=>({who,month,other}))
 const share=rows=>{const total=rows.reduce((s,r)=>s+r.month,0),exact=rows.map(r=>r.month/total*100),cents=exact.map(Math.floor)
 exact.map((x,i)=>[x%1,i]).sort((a,b)=>b[0]-a[0]).slice(0,100-cents.reduce((a,b)=>a+b)).forEach(([,i])=>cents[i]++)
 rows.forEach((r,i)=>r.cents=cents[i]);return rows}
 const moved=[['Neighbourhood grocer',222],['Food co-op',133],['Farmers market',89]].map(([who,month])=>({who,month,local:1})).concat([{who:rows[0].who,month:food*.79-444},...rows.slice(3).map(r=>({...r}))])
 const foodUS=6053/12,chains='Four biggest grocery chains'
 const rowsUS=[[chains,foodUS*.34],['Everyone else',foodUS*.66,1]].map(([who,month,other])=>({who,month,other}))
 const movedUS=[['Neighbourhood grocer',97,1],['Food co-op',58,1],['Farmers market',39,1],[chains,100],['Everyone else',foodUS-294,0,1]].map(([who,month,local,other])=>({who,month,local,other}))
 const person=(name,cur,rows,moved)=>{
 share(rows);share(moved);const total=rows.reduce((s,r)=>s+r.month,0)
 const coin=rows.flatMap((r,i)=>Array(r.cents).fill(i)),left=moved.map(r=>r.cents)
 const then=coin.map(k=>{const i=moved.findIndex(r=>r.who===rows[k].who);return i>=0&&left[i]-->0?i:-1});left.forEach((n,i)=>{if(n<0)left[i]=0})
 then.forEach((k,i)=>{if(k<0){const j=left.findIndex(n=>n>0);left[j]--;then[i]=j}})
 return {name,cur,total,rows,coin,moved,then,big:total-rows.at(-1).month}}
 return {CA:person('Sam','C$',rows,moved),US:person('Alex','US$',rowsUS,movedUS)}
})()
let TYPICAL=TYPICALS[MOVE.land]
const LAND_MONEY=[['Retail Council of Canada, 2022','https://competition-bureau.canada.ca/sites/default/files/attachments/2023/RCC-Market-Study-Submission.pdf'],['Competition Bureau, 2023','https://competition-bureau.canada.ca/sites/default/files/attachments/2023/CB-Retail-Grocery-Market-Study-Report-EN-2023-06-23.pdf']]
