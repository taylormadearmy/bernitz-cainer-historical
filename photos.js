// Photo dates refer to the picture, never to a subject’s lifespan.
// Curated selection. Keep probable identifications in the prose only.
const familyAlbum = (() => {
 const photos=[
 ['G41','The Goldschmidts’ home on the market square','1912–13','Bad Hersfeld','rosel','Marktplatz 30'],
 ['G57','Rosel beside the carriage','1912–13','Bad Hersfeld','rosel','Marktplatz 30'],
 ['C18','Louisa with her daughters and their husbands','','','rg tyler herman shaks mabel louisa kate'],
 ['A48','Frida and Idel’s wedding','1916','Cape Town','idel frida'],
 ['B77','The Bernitz and Chasan families','c. 1930','','herman kate mo mickey ernie frida alf nev'],
 ['G19','Rosel Goldschmidt','1939','','rosel'],
 ['B49','By the bridge in Liepāja','1939','Liepāja','julb mike nancy'],
 ['G33','Grete, Jakob, Jettchen and Paul','1947–48','Johannesburg','grete jakob jettchen paul'],
 ['A26','Pearl and Mo on their wedding day','','','pearl mo'],
 ['C55','Kate Cohen-Roberts and Herman Bernitz marry','1919','Johannesburg','herman kate'],
 ['A45','Gaono Street in the old Jewish quarter','Late 1800s','Vilnius','','Gaono gatvė','A69'],
 ['A69','Gaono Street revisited','','Vilnius','','Gaono gatvė','A45'],
 ['G61','The market square','c. 1910','Bad Hersfeld','','Marktplatz','G41'],
 ['G15','The ruined synagogue after November 1938','','Bad Hersfeld'],
 ['G34','Witze 28, second house from the right','','Frielendorf','','Witze 28','G25'],
 ['G25','The inscription over the doorway','','Frielendorf','','Witze 28','G34'],
 ['G10','The Blum family home and stables','','Frielendorf','','Hauptstraße 42'],
 ['G50','Ruth at seventeen months with her parents','1947','','paul grete ruth'],
 ['G17','The family in Durban','Late 1950s','Durban','ruth paul grete'],
 ['G5','Ruth, Paul and Grete in Durban','Early 1950s','Durban','ruth paul grete'],
 ['G48','Ruth as a flower girl','','','ruth paul grete'],
 ['G60','Ruth as a child','','','ruth'],
 ['G6','Meta Blum and Alfred Frenkel’s wedding','1941','','meta grete paul'],
 ['G44','Outside the Caledonian Hotel','c. 1970','Germiston','meta charles paul grete ruth'],
 ['C45','Four generations','c. 1906','','rg louisa rose'],
 ['C43','Kate, Louisa and Mabel','','','kate louisa mabel'],
 ['C50','A gathering, possibly a wedding','c. 1905'],
 ['A60','Sir Lowry Road','1896','Cape Town','','Sir Lowry Road'],
 ['A72','Tamboerskloof','1903','Cape Town','','Tamboerskloof'],
 ['A38','Good Hope Seminary','2008','Cape Town','','Good Hope Seminary'],
 ['A27','The former Roeland Street Synagogue','2008','Cape Town','','Roeland Street'],
 ['A49','On the veranda for Herman’s bar mitzvah','1968','Witbank','pearl ba lena','42 Plumer Street'],
 ['A15','Pearl Abelsohn','','','pearl'],
 ['A28','Chaim Abelsohn','','','chaim'],
 ['A78','Pearl as a schoolgirl','','','pearl'],
 ['A64','Chaim and Sara Tsipe','','','chaim sara'],
 ['B50','Hetty in the Bernitz history','','','hettie'],
 ['C15','Maurice Cohen','','','maurice'],
 ['C46','Solomon Joel Cohen','','','solomon'],
 ['C8','Rachel Cohen','','','rachel'],
 ['C40','Sid James','','','sid'],
 ['C26','Portrait of Bob','','','bob'],
 ['C13','Goodman Cohen','','','good'],
 ['C41','Rose Cohen','','','rose'],
 ['G40','Willie Goldschmidt','','','willie'],
 ['B16','Portrait in the Bernitz history','','','','','',true],
 ['B69','The group outside a building','','','','','',true],
 ['A40','A couple in the Abelsohn and Chasan album','','','','','',true]
 ]
 let records,recordsPagesLen=-1,selected=[],filters={q:'',place:'',year:'',branch:'',who:''}
 window.invalidateAlbumCache=()=>{records=undefined;recordsPagesLen=-1}
 function data(){
  if(records&&recordsPagesLen===pages.length)return records
  recordsPagesLen=pages.length
  return records=photos.map(([id,title,date='',place='',names='',street='',pair='',unknown=false])=>{
   const img=id+'.jpg', people=list(names).filter(k=>P[k]),sourcePages=pages.filter(p=>p.images.includes(img))
   const year=date.match(/\d{4}/)?.[0]
   const decade=date==='Late 1800s'?'Late 1800s':year?year.slice(0,3)+'0s':'Undated'
   const text=norm([title,place,date,street,...people.map(k=>P[k].name),id].join(' '))
   return {id,title,date,place,street,pair,unknown,img,people,sourcePages,decade,text}
  }).filter(r=>media[r.img])
 }
 const get=id=>data().find(r=>r.id===id)
 const photoLink=(r,label)=>href('photos/'+r.id,label)
 function compareButton(r){
  const active=selected.includes(r.id)
  return '<button class="chip" data-pick-photo="'+r.id+'" aria-pressed="'+active+'" aria-label="Compare '+esc(r.title)+'">'+(active?'✓ Selected':'+ Compare')+'</button>'
 }
 function tray(){
  return '<div class="fp-tray">'+(selected.length?selected.map(id=>'<button data-pick-photo="'+id+'" aria-label="Remove '+esc(get(id).title)+'">'+thumb(get(id).img)+' ×</button>').join('')+(selected.length===2?href('photos/'+selected.join('+'),'Compare pair →','btn'):'Choose one more photograph'):'Select two photographs to compare.')+'</div>'
 }
 function results(){
  const words=list(norm(filters.q))
  const found=data().filter(r=>(!filters.year||r.decade===filters.year)&&(!filters.place||r.place===filters.place)&&(!filters.who||(filters.who==='?'?r.unknown:r.people.includes(filters.who)))&&(!filters.branch||r.id[0]===filters.branch)&&words.every(w=>r.text.includes(w)))
  return '<div class="fp-count" role="status">'+found.length+' of '+data().length+' photographs</div>'+
   (found.length?'<div class="fp-grid">'+found.map(r=>'<article>'+photoLink(r,'<div class="fp-print">'+thumb(r.img)+'</div>'+small(esc([r.date||'Undated',r.place].filter(Boolean).join(' · ')))+'<h3>'+esc(r.title)+'</h3>')+compareButton(r)+'</article>').join('')+'</div>':'<p>Try another name or reset the filters.</p>')
 }
 function select(name,title,items){
  return '<select data-fp="'+name+'" aria-label="'+title+'"><option value="">'+title+'</option>'+items.map(([k,l])=>'<option value="'+esc(k)+'" '+(filters[name]===k?'selected':'')+'>'+esc(l)+'</option>').join('')+'</select>'
 }
 function index(){
  const options=k=>[...new Set(data().map(r=>r[k]).filter(Boolean))].sort().map(v=>[v,v])
  const people=[...new Set(data().flatMap(r=>r.people))].map(k=>[k,P[k].name]).sort((a,b)=>a[1].localeCompare(b[1]))
  return '<div class="fp">'+small('Selected photographs')+'<h1>Family album</h1><div class="chips">'+
   href('gallery','All images & documents','chip')+href('contribute','Add a memory or photograph','chip')+
   '<button data-fp-unknown class="chip">Help identify people</button></div><div class="fp-search"><input type="search" placeholder="Search the album" aria-label="Search the album" data-fp="q" value="'+esc(filters.q)+'">'+
   select('branch','All family books',['A','B','C','G'].map(k=>[k,books[k]]))+select('year','All decades',options('decade'))+select('place','All places',options('place'))+
   select('who','All people',[['?','Help identify people'],...people])+'<button data-fp-reset>Reset</button></div>'+
   '<div id="fp-tray">'+tray()+'</div><div id="fp-results">'+results()+'</div></div>'
 }
 function details(r){
  const context=r.sourcePages.find(p=>p.text.trim())
  const map=r.place?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([r.street,r.place].filter(Boolean).join(', ')):''
  const related=stories.map((s,i)=>s[1]===r.id||r.people.some(k=>list(s[4]).includes(k))?href('story/'+i,esc(s[0]),'chip'):'').join('')
  return '<div>'+small(esc([r.date||'Undated',r.place].filter(Boolean).join(' · ')))+'<h2>'+esc(r.title)+'</h2>'+
   (r.unknown?'<p>No people have been linked to this image yet. Can you identify anyone?</p>':'')+
   (r.people.length?persons(r.people):'')+'<div class="chips">'+href('contribute/'+r.id,'Add a memory or correction','chip')+
   (r.pair?href('photos/'+(r.id==='A69'?'A45+A69':r.id+'+'+r.pair),r.id==='A69'||r.id==='A45'?'Then & now':'Compare related views','chip'):'')+
   (map?'<a class="chip" href="'+map+'" target="_blank" rel="noreferrer">Map today · '+esc(r.street||r.place)+' ↗</a>':'')+'</div>'+
   small(books[r.id[0]]+' · '+r.id)+'<div class="chips">'+r.sourcePages.map(p=>href('read/'+p.id,'Open '+esc(label(p)),'chip')).join('')+'</div>'+
   (reviews[r.img]?'<p>'+esc(reviews[r.img])+'</p>':'')+
   (context?'<details><summary>Book text from this page</summary><p>'+esc(context.text)+'</p></details>':'')+
   (ocr[r.img]?.trim()?'<details><summary>Machine transcription · may contain errors</summary><p>'+esc(ocr[r.img])+'</p></details>':'')+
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
  if(family==='cainer')return
  const b=e.target
  if(b.hasAttribute('data-fp')){filters[b.dataset.fp]=b.value;$('#fp-results').innerHTML=results()}
  if(b.hasAttribute('data-fp-zoom'))document.querySelectorAll('.fp-image button').forEach(btn=>btn.style.width=(100*b.value)+'%')
 })
 document.addEventListener('click',e=>{
  if(family==='cainer')return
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
function familyPhotos(key){
 if(family==='cainer')return cainerPhotos.open(key)
 return (family==='both'?'<p><a class="chip" href="?family=cainer#photos">Browse Cainer photographs and records</a></p>':'')+familyAlbum.open(key)
}

// Contributions are deliberately separate from the published tree and sources.
const privateMemories=(()=>{
 let db
 function connect(){
  return db??=new Promise((resolve,reject)=>{
   const req=indexedDB.open('bernitz-family-memories',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('entries',{keyPath:'id',autoIncrement:true})
   req.onsuccess=()=>resolve(req.result)
   req.onerror=()=>reject(req.error)
  })
 }
 async function store(action,value){
  const tx=(await connect()).transaction('entries',action==='getAll'?'readonly':'readwrite')
  return new Promise((resolve,reject)=>{
   const result=tx.objectStore('entries')[action](value)
   tx.oncomplete=()=>resolve(result.result)
   tx.onabort=()=>reject(tx.error)
  })
 }
 const context=k=>family==='cainer'&&cainerPhotos.get(k)?href('photos/'+k,esc(cainerPhotos.get(k).title),'chip'):familyAlbum.get(k)?href('photos/'+k,esc(familyAlbum.get(k).title),'chip'):Object.hasOwn(P,k)?person(k):'Family archive'
 async function checkInbox(root){
  if(location.protocol==='file:'||ARCHIVE.isPublic)return
  const form=root.querySelector('form[data-memory]')
  if(!form)return
  try{
   const r=await fetch('/api/contribute',{credentials:'same-origin'})
   if(!r.ok||!form.isConnected)return
   const j=await r.json()
   if(j.inboxReady){
    form.dataset.inboxReady='1'
    const sendBtn=form.querySelector('[data-send-inbox]')
    const intro=root.querySelector('.fp-inbox-note')
    if(sendBtn)sendBtn.hidden=false
    if(intro)intro.textContent='Choose “Save privately” to keep an entry only on this device, or “Send to Kevin’s inbox” to submit it for archive review (plus keep a local copy here). Notes never alter the published tree until reviewed.'
   }
  }catch{}
 }
 async function refresh(root){
  const entries=await store('getAll')
  root.querySelector('[data-export]').disabled=!entries.length
  root.querySelector('.fp-list').innerHTML=entries.reverse().map(item=>'<article>'+small(esc(item.kind+(item.author?' · '+item.author:'')+' · '+item.created.slice(0,10)+(item.issueNumber?' · Sent to inbox (#'+item.issueNumber+')':'')))+
   context(item.key)+(item.picture?'<img alt="Private attachment" src="'+esc(item.picture)+'">':'')+
   '<p>'+esc(item.text)+'</p><button class="chip" type="button" data-remove-memory="'+item.id+'">Delete entry</button></article>').join('')||'<p>No entries in this browser yet.</p>'
 }
 function message(root,text){root.querySelector('[role=status]').textContent=text}
 function show(key=''){
  setTimeout(()=>{
   const root=$('.fp-private')
   if(root){
    refresh(root).catch(()=>message(root,'Local storage is unavailable. Open the archive in a browser with storage enabled.'))
    checkInbox(root)
   }
  },0)
  return '<div class="fp fp-private">'+href('photos','← Family album','link')+'<h1>Family contributions</h1><div class="fp-edit">'+
   '<form data-memory="'+esc(key)+'" data-inbox-ready="0">'+small('About')+context(key)+
   '<p class="fp-inbox-note">Entries stay in this browser on this device. They do not change the family tree. Export a private copy before clearing browser data.</p>'+
   '<label>Your name (optional, for attribution)<input name="author" maxlength="120" placeholder="e.g. Cousin Sarah"></label>'+
   '<label>Type<select name="kind"><option>Memory</option><option>Correction</option><option>Identification</option><option>Photograph</option></select></label>'+
   '<label>Note or caption (up to 6,000 characters)<textarea name="note" maxlength="6000" placeholder="Who is pictured? Where did this happen? Include sources for corrections." required rows="6"></textarea></label>'+
   '<label>Optional photograph · JPEG, PNG or WebP, up to 10 MB<input type="file" accept="image/jpeg,image/png,image/webp" name="attachment"></label>'+
   '<div class="actions"><button type="submit" class="btn" value="local">Save privately</button><button type="submit" class="chip" data-send-inbox value="inbox" hidden>Send to Kevin’s inbox</button></div><p role="status"></p></form><div><h2>Saved here</h2><p>Exports include original images and any embedded metadata. Keep the file private.</p>'+
   '<button class="chip" data-export disabled>Export all entries · JSON ↓</button><div class="fp-list"></div></div></div></div>'
 }
 document.addEventListener('submit',async e=>{
  const f=e.target
  if(!f.matches('form[data-memory]'))return
  e.preventDefault()
  const root=f.closest('.fp-private'),file=f.elements.attachment.files[0],text=f.elements.note.value.trim()
  const mode=e.submitter?.value==='inbox'?'inbox':'local'
  if(!text)return message(root,'Please add a note or caption.')
  if(text.length>6000)return message(root,'Please keep notes under 6,000 characters (currently '+text.length+').')
  if(file&&(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10000000))return message(root,'Choose a JPEG, PNG or WebP file up to 10 MB.')
  const buttons=[...f.querySelectorAll('button[type="submit"]')]
  buttons.forEach(b=>b.disabled=true)
  try{
   const entry={text,key:f.dataset.memory,kind:f.elements.kind.value,author:(f.elements.author?.value||'').trim(),created:new Date().toISOString()}
   if(file){
    const reader=new FileReader()
    entry.picture=await new Promise((resolve,reject)=>{reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file)})
    const im=new Image();im.src=entry.picture;await im.decode()
    entry.filename=file.name
   }
   let remoteStatus=''
   if(mode==='inbox'&&f.dataset.inboxReady==='1'&&location.protocol!=='file:'&&!ARCHIVE.isPublic){
    try{
     const res=await fetch('/api/contribute',{
      method:'POST',
      credentials:'same-origin',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
       key:entry.key,
       personName:Object.hasOwn(P,entry.key)?P[entry.key].name:'',
       kind:entry.kind,
       author:entry.author,
       text:entry.text,
       hasAttachment:Boolean(file),
       filename:entry.filename||''
      })
     })
     const j=await res.json().catch(()=>({}))
     if(res.ok&&j.delivered==='github'){
      entry.issueNumber=j.issueNumber
      remoteStatus='Sent to Kevin’s review inbox (#'+j.issueNumber+').'+(file?' Attached photos remain on your device — please send Kevin the image separately.':'')
     }else{
      remoteStatus='Could not deliver to inbox ('+(j.error||'HTTP '+res.status)+').'
     }
    }catch{
     remoteStatus='Could not reach the archive inbox right now.'
    }
   }
   let localOk=false
   try{
    await store('add',entry)
    localOk=true
   }catch{}
   if(entry.issueNumber&&localOk){
    f.reset();message(root,remoteStatus+' Also saved a copy in this browser.');await refresh(root)
   }else if(entry.issueNumber&&!localOk){
    f.reset();message(root,remoteStatus+' Local browser backup was unavailable (do not re-submit).')
   }else if(localOk){
    f.reset();message(root,remoteStatus?remoteStatus+' Saved privately in this browser instead.':'Saved privately in this browser.');await refresh(root)
   }else{
    message(root,remoteStatus||'Could not save. Check your image and browser storage.')
   }
  }catch{message(root,'Could not process attachment. Check your image and try again.')}
  finally{buttons.forEach(b=>b.disabled=false)}
 })
 document.addEventListener('click',async e=>{
  const btn=e.target.closest('.fp-private button[type="button"],.fp-private [data-export]')
  if(!btn)return
  const root=btn.closest('.fp-private')
  try{
   if(btn.hasAttribute('data-export')){
    const json=JSON.stringify(await store('getAll'),null,2)
    const link=document.createElement('a')
    link.href=URL.createObjectURL(new Blob([json],{type:'application/json'}))
    link.download='Private-family-contributions.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000)
   }else if(confirm('Delete this local entry and any attached photograph?')){
    await store('delete',Number(btn.dataset.removeMemory));await refresh(root);message(root,'Entry deleted.')
   }
  }catch{message(root,'Could not access local entries.')}
 })
 return {show}
})()
function familyContribute(key){return privateMemories.show(key)}

