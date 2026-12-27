const OFF={q:'',html:'',ca:null,run:0}
const offCard=(name,line,links)=>`<li><b>${esc(name)}</b><span>${esc(line)}</span>${links}</li>`
const offLink=(href,text)=>`<a href="${esc(href)}" ${href.startsWith('tel:')?'':'target="_blank" rel="noopener noreferrer"'}>${esc(text)}</a>`
async function offUS(zip){
 const r=await liveRpc('us_representatives_for_zip',{p_zip:zip})
 const at=d=>d.state+(d.district?'-'+d.district:'')
 const seats=(r?.districts||[]).map(d=>d.member?{...d.member,line:['House of Representatives',d.member.party,at(d)]}:d.vacant?{name:'This seat is empty',line:['House of Representatives',at(d)]}:null).filter(Boolean)
 const all=[...seats,...(r?.senators||[]).map(s=>({...s,line:['Senate',s.party,s.state]}))]
 if(!all.length)return '<p>No one found for that ZIP code. Check the five numbers.</p>'
 const ids=all.map(m=>m.bioguide_id).filter(x=>/^[A-Z]\d{6}$/.test(x||''))
 const phones=ids.length?await liveTable('us_member_phones?select=bioguide_id,phone,as_of&bioguide_id=in.('+ids.join(',')+')').catch(()=>[]):[]
 return `<ul>${all.map(m=>{
  const p=phones.find(x=>x.bioguide_id===m.bioguide_id),safe=/^https:\/\/(www\.congress\.gov|clerk\.house\.gov)\//.test(m.source_url||'')
  return offCard(m.name,m.line.filter(Boolean).join(' · '),(p?.phone?offLink('tel:+1'+p.phone.replace(/\D/g,''),'Call '+p.phone):'')+(safe?offLink(m.source_url,'Official page ↗︎'):''))}).join('')}</ul>
 <p class="lsrc">${seats.length>1?'This ZIP code crosses more than one district, so more than one House member is listed. ':''}${phones[0]?.as_of?`Phone numbers from Congress.gov, as of ${esc(liveDate(phones[0].as_of))}.`:''}</p>`
}
async function offCA(q){
 if(!OFF.ca){
  const cards=await liveRpc('ca_bill_vote_cards',{p_limit:1,p_offset:0}),c=cards?.[0];if(!c)throw new Error('none')
  const rows=await liveRpc('ca_vote_mps',{p_parliament:c.parliament,p_session:c.session,p_division:c.division});if(!Array.isArray(rows)||!rows.length)throw new Error('none')
  OFF.ca=rows
 }
 const w=plainWords(q),hits=OFF.ca.filter(r=>plainWords(r.full_name+' '+(r.constituency||'')).includes(w))
 if(!hits.length)return '<p>No one found by that riding or name in Canada’s House of Commons. Try one word of the riding. For the United States, type a five-number ZIP code.</p>'
 return `<ul>${hits.slice(0,6).map(r=>offCard(r.full_name,['House of Commons',r.party,r.constituency].filter(Boolean).join(' · '),Number.isInteger(r.house_person_id)?offLink('https://www.ourcommons.ca/members/en/'+r.house_person_id,'Office phone and email ↗︎'):'')).join('')}</ul>${hits.length>6?`<p>${hits.length-6} more. Type more letters to narrow it down.</p>`:''}`
}
async function offFind(q){
 q=q.trim();OFF.q=q
 const run=++OFF.run,put=h=>{if(run!==OFF.run)return;OFF.html=h;if($('offOut'))$('offOut').innerHTML=h}
 if(/^[a-z]\d[a-z]/i.test(q))return put('<p>That looks like a Canadian postal code. This search needs your riding (your voting district) or your MP’s name.</p>')
 const zip=/^(\d{5})(-\d{4})?$/.exec(q)
 if(!zip&&plainWords(q).length<3)return put('<p>Type a five-number ZIP code, or at least three letters of a riding or a name.</p>')
 put('<p>Looking…</p>')
 try{put(zip?await offUS(zip[1]):await offCA(q))}catch{put('<p>That could not load just now. Try again in a minute.</p>')}
}
const landOffice=()=>`<form id="offForm" class="loffice"><label for="offQ"><b>United States:</b> your ZIP code. <b>Canada:</b> your riding (your voting district) or your MP’s name.</label><div><input id="offQ" autocomplete="off" enterkeyhint="search" value="${esc(OFF.q)}" placeholder="43215 or Halifax"><button class="lgo">Find them<span aria-hidden="true">→</span></button></div><div id="offOut" role="status">${OFF.html}</div></form>`
document.addEventListener('submit',e=>{if(e.target.id==='offForm'){e.preventDefault();offFind($('offQ').value)}})
