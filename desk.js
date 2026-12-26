function researchDesk(id){
 const data=Object.fromEntries(Object.entries(ARCHIVE.queue).filter(([id])=>inFamily(id))), key='bernitz:research:v1:'
 function history(k){
  try{return JSON.parse(localStorage.getItem(key+k)||'[]')}catch{return []}
 }
 const links='<div class="ds-bar">'+href('relations/kevin/lee','Test the two families','btn')+href('questions','Charles’s questions','chip')+href('research/Research-roadmap','Research plan','chip')+'<a class="chip" href="research/Research-queue.csv" download>Download queue</a><button class="chip" id="logExport">Save my notes</button></div>'
 queueMicrotask(()=>{
  $('#logExport').onclick=()=>{
   const logs=Object.entries(data).flatMap(([k])=>history(k).map(r=>({id:k,name:P[k].name,...r})))
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([JSON.stringify(logs,null,2)],{type:'application/json'}))
   a.download='Family-research-notes.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  }
 })
 if(id && Object.hasOwn(data,id)){
  const p=P[id], [side,task]=data[id],sample=ARCHIVE.samples[id]
  queueMicrotask(()=>{
   const form=$('#researchNote')
   const show=()=>$('#entries').innerHTML=history(id).reverse().map(r=>'<article class="ds-card"><b>'+esc(r.status)+' · '+esc(r.time.slice(0,10))+'</b><p>'+esc(r.text)+'</p><small>'+esc(r.ref)+'</small></article>').join('')
   show()
   form.onsubmit=e=>{
    e.preventDefault()
    const log=history(id)
    log.push({...Object.fromEntries(new FormData(form)),time:new Date().toISOString()})
    try{localStorage.setItem(key+id,JSON.stringify(log))}catch{$('#savedLog').textContent='Storage unavailable. Copy your note before leaving.';return}
    form.reset();show();$('#savedLog').textContent='Saved on this browser.'
   }
  })
  return heading(side,p.name)+ '<div class="ds-bar">'+href('desk','← All profiles','link')+href('bio/'+id,'Biography','chip')+href('tree/'+id,'Household','chip')+'</div>'+
   '<div class="desk ds-cases"><article class="ds-card">'+small('Suggested first check')+'<h2>'+esc(task)+'</h2><p>'+esc(p.note||'Check the records below for details of this person’s life.')+'</p><div class="ds-bar">'+p.refs.map(source).join('')+'</div>'+
   (sample?'<h3>Book review · '+esc(sample[2])+'</h3><p>'+esc(sample[4])+'</p><div class="ds-bar">'+sample[3].split(' ').map(k=>href('read/'+k,k,'chip')).join(' ')+'</div>'+href('research/Context-review','Review method and findings','link')+'<details><summary>Original search example</summary><blockquote>…'+esc(sample[1])+'…</blockquote>'+sample[0].split(' ').map(k=>href('read/'+k,k,'chip')).join(' ')+'</details>':'')+'</article>'+
   '<form id="researchNote" class="ds-card"><h2>Record a search</h2><label>Result<select name="status"><option>Lead</option><option>Confirmed</option><option>Conflicting evidence</option><option>No match</option><option>Access needed</option></select></label><label>Record, page or search terms<input required name="ref"></label><label>Finding and next step<textarea rows="5" required name="text"></textarea></label><button class="btn">Add note</button> <span role="status" id="savedLog"></span><p>Private to this browser. Save a copy before moving the archive. Notes never change the tree.</p></form></div><div class="desk ds-cases" id="entries"></div>'+links
 }
 const options=i=>[...new Set(Object.values(data).map(v=>v[i]))].sort().map(v=>'<option>'+esc(v)+'</option>').join('')
 queueMicrotask(()=>{
  const form=$('#deskFilters')
  let limit=24
  const noted=new Set(Object.keys(data).filter(k=>history(k).length))
  function redraw(){
   const {q,side,task,scope}=Object.fromEntries(new FormData(form))
   const rows=Object.entries(data).filter(([k,[s,t]])=>(!side||side===s)&&(!task||task===t)&&(!scope||(scope==='notes'?noted.has(k):ARCHIVE.samples[k]))&&norm(P[k].name+' '+P[k].note).includes(norm(q))).sort(([a],[b])=>P[a].name.localeCompare(P[b].name))
   $('#deskCount').textContent=rows.length+' profiles · '+noted.size+' with your notes across the archive'
   $('#deskRows').innerHTML=rows.slice(0,limit).map(([k,[s,t]])=>'<article class="ds-card">'+small(s)+'<h3>'+href('desk/'+k,esc(P[k].name))+'</h3><p>'+esc(t)+'</p>'+href('desk/'+k,noted.has(k)?'Read your notes →':'Inspect evidence →','link')+'</article>').join('')
   $('#deskMore').hidden=limit>=rows.length
  }
  form.oninput=()=>{limit=24;redraw()}
  $('#deskMore').onclick=()=>{limit+=24;redraw()};redraw()
 })
 return heading('Research notebook','Every family, one record at a time')+links+
 '<form class="desk ds-grid" id="deskFilters"><label>Name or note<input type="search" name="q"></label><label>Family network<select name="side"><option value="">Everyone</option>'+options(0)+'</select></label><label>Suggested check<select name="task"><option value="">Any task</option>'+options(1)+'</select></label><label>Show<select name="scope"><option value="">All profiles</option><option value="books">Possible book mentions</option><option value="notes">My notes</option></select></label></form><p class="hint">Networks include relatives by marriage. Suggestions come from gaps and keywords in the records. They do not establish that information is missing from the books.</p><p id="deskCount" role="status"></p><div class="ds-grid" id="deskRows"></div><button id="deskMore" class="chip">Load more</button>'
}
