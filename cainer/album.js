// Photo dates refer to the picture, never to a subject’s lifespan.
// Curated selection. Keep probable identifications in the prose only.
const cainerPhotos = (() => {
 const evidence=ARCHIVE.evidence
 const evSrc=id=>(window.combinedArchive?'cainer/':'')+'evidence/'+id
 const photo=id=>window.combinedArchive?window.combinedPhoto('ev:'+id):window.standalonePhoto(id)
 const photos=Object.entries(ARCHIVE.evidence).map(([id,r])=>[id,r.title,String(r.year),id.startsWith('Goldrayne')?'Manchester':id.includes('Neiman')?'Leeds':id.includes('Kanner-Solomon')?'Blackley':id.includes('Gazette-1940')?'Prestwich':'',r.people])
 const thumb=id=>'<img src="'+esc(evSrc(id))+'" alt="'+esc(evidence[id].title)+'">'
 let records,selected=[],filters={q:'',place:'',year:'',branch:'',who:''}
 function data(){
  return records??=photos.map(([id,title,date='',place='',names='',street='',pair='',unknown=false])=>{
   const img=id, people=list(names).filter(k=>P[k])
   const kind=id.includes('Gazette')?'Gazette':id.includes('Probate')?'Probate':'Headstone'
   const year=date.match(/\d{4}/)?.[0]
   const decade=date==='Late 1800s'?'Late 1800s':year?year.slice(0,3)+'0s':'Undated'
   const text=norm([title,place,date,street,...people.map(k=>P[k].name),id].join(' '))
   return {id,title,date,place,street,pair,unknown,img,people,kind,decade,text}
  })
 }
 const get=id=>data().find(r=>r.id===id)
 const photoLink=(r,label)=>href('photos/'+r.id,label)
 function compareButton(r){
  const active=selected.includes(r.id)
  return '<button class="chip" data-pick-photo="'+r.id+'" aria-pressed="'+active+'" aria-label="Compare '+esc(r.title)+'">'+(active?'✓ Selected':'+ Compare')+'</button>'
 }
 function tray(){
  return '<div class="fp-tray">'+(selected.length?selected.map(id=>'<button data-pick-photo="'+id+'" aria-label="Remove '+esc(get(id).title)+'">'+thumb(get(id).img)+' ×</button>').join('')+(selected.length===2?href('photos/'+selected.join('+'),'Compare pair →','btn'):'Choose one more image'):'Select two images to compare.')+'</div>'
 }
 function results(){
  const words=list(norm(filters.q))
  const found=data().filter(r=>(!filters.year||[...r.date.matchAll(/(\d{3})\d/g)].some(m=>m[1]+'0s'===filters.year))&&(!filters.place||r.place===filters.place)&&(!filters.who||(filters.who==='?'?r.unknown:r.people.includes(filters.who)))&&(!filters.branch||r.kind===filters.branch)&&words.every(w=>r.text.includes(w)))
  return '<div class="fp-count" role="status">'+found.length+' of '+data().length+' images</div>'+
   (found.length?'<div class="fp-grid">'+found.map(r=>'<article>'+photoLink(r,'<div class="fp-print">'+thumb(r.img)+'</div>'+small(esc([r.date||'Undated',r.place].filter(Boolean).join(' · ')))+'<h3>'+esc(r.title)+'</h3>')+compareButton(r)+'</article>').join('')+'</div>':'<p>Try another name or reset the filters.</p>')
 }
 function select(name,title,items){
  return '<select data-fp="'+name+'" aria-label="'+title+'"><option value="">'+title+'</option>'+items.map(([k,l])=>'<option value="'+esc(k)+'" '+(filters[name]===k?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select>'
 }
 function index(){
  const options=k=>[...new Set(data().map(r=>r[k]).filter(Boolean))].sort().map(v=>[v,v])
  const people=[...new Set(data().flatMap(r=>r.people))].map(k=>[k,P[k].name]).sort((a,b)=>a[1].localeCompare(b[1]))
  return '<div class="fp">'+small('Evidence and images')+'<h1>Family album</h1><div class="chips">'+
   (window.combinedArchive?'<a href="cainer/index.html#evidence" class="chip">All images & documents</a>':href('evidence','All images & documents','chip'))+href('contribute','Add a memory or photograph','chip')+
   '</div><div class="fp-search"><input type="search" placeholder="Search the album" aria-label="Search the album" data-fp="q" value="'+esc(filters.q)+'">'+
   select('branch','All sources',options('kind'))+select('year','All decades',[...new Set(data().flatMap(r=>[...r.date.matchAll(/(\d{3})\d/g)].map(m=>m[1]+'0s')))].sort().map(v=>[v,v]))+select('place','All places',options('place'))+
   select('who','All people',[...people])+'<button data-fp-reset>Reset</button></div>'+
   '<div id="fp-tray">'+tray()+'</div><div id="fp-results">'+results()+'</div></div>'
 }
 function details(r){

  const map=r.place?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([r.street,r.place].filter(Boolean).join(', ')):''
  const related=stories.map((s,i)=>s[1]==='ev:'+r.id||r.people.some(k=>list(s[4]).includes(k))?href('story/'+i,esc(s[0]),'chip'):'').join('')
  return '<div>'+small(esc([r.date||'Undated',r.place].filter(Boolean).join(' · ')))+'<h2>'+esc(r.title)+'</h2>'+
   (r.unknown?'<p>No people have been linked to this image yet. Can you identify anyone?</p>':'')+
   (r.people.length?persons(r.people):'')+'<div class="chips">'+href('contribute/'+r.id,'Add a memory or correction','chip')+
   (map?'<a class="chip" href="'+map+'" target="_blank" rel="noreferrer">Map today · '+esc(r.street||r.place)+' ↗</a>':'')+'</div>'+
   '<p>'+esc(evidence[r.id].caption)+'</p>'+(window.combinedArchive?'<a class="link" href="cainer/index.html#read/'+esc(r.id)+'">Open document</a>':href('read/'+r.id,'Open document','link'))+
   (related?small('Related stories')+'<div class="chips">'+related+'</div>':'')+'</div>'
 }
 function open(key=''){
  if(key==='unknown'){for(const k in filters)filters[k]='';filters.who='?'}
  const items=[...new Set(key.split('+').map(k=>get(k.replace(/\.jpg$/,''))).filter(Boolean))].slice(0,2)
  if(!items.length)return index()
  const pair=items.length===2
  return '<div class="fp"><div class="row">'+href('photos','← Family album','link')+(pair?href('photos/'+items[1].id+'+'+items[0].id,'Swap sides','chip'):compareButton(items[0]))+'</div>'+
   '<div id="fp-tray">'+(pair?'':tray())+'</div>'+(pair?'<h1>Side by side</h1><label class="fp-zoom">Zoom both <input type="range" min="1" max="4" step=".1" value="1" data-fp-zoom></label>':'')+
   '<div class="fp-view '+(pair?'fp-pair':'')+'">'+items.map(r=>'<div class="fp-image">'+photo(r.img)+'</div>').join('')+items.map(details).join('')+'</div></div>'
 }
 document.addEventListener('input',e=>{
  if(window.combinedArchive&&family!=='cainer')return
  const b=e.target
  if(b.hasAttribute('data-fp')){filters[b.dataset.fp]=b.value;$('#fp-results').innerHTML=results()}
  if(b.hasAttribute('data-fp-zoom'))document.querySelectorAll('.fp-image button').forEach(btn=>btn.style.width=(100*b.value)+'%')
 })
 document.addEventListener('click',e=>{
  if(window.combinedArchive&&family!=='cainer')return
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-fp-reset')||b.hasAttribute('data-fp-unknown')){
   for(const k in filters) filters[k]=''
   if(b.hasAttribute('data-fp-unknown'))filters.who='?'
   document.querySelectorAll('[data-fp]').forEach(el=>el.value=filters[el.dataset.fp])
   $('#fp-results').innerHTML=results()
  }
  const id=b.dataset.pickPhoto
  if(!id)return
  selected=selected.includes(id)?selected.filter(k=>k!==id):[...selected.slice(-1),id]
  $('#fp-tray').innerHTML=tray()
  document.querySelectorAll('[data-pick-photo].chip').forEach(btn=>{
   const chosen=selected.includes(btn.dataset.pickPhoto)
   btn.textContent=chosen?'✓ Selected':'+ Compare'
   btn.setAttribute('aria-pressed',chosen)
  })
 })
 return {open,get}
})()
function standalonePhotos(key){return cainerPhotos.open(key)}

// Contributions are deliberately separate from the published tree and sources.
