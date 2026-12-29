// Local bookmarks are kept separately from the family evidence.
const shelf={saved:[],recent:[]}
try{
 for(const k of Object.keys(shelf)){
  const ids=JSON.parse(localStorage.getItem('bernitz.'+k)||'[]')
  if(Array.isArray(ids))shelf[k]=ids.filter(id=>typeof id==='string'&&Object.hasOwn(ARCHIVE.people,id))
 }
}catch{}
function keep(k,ids){
 shelf[k]=ids
 try{localStorage.setItem('bernitz.'+k,JSON.stringify(ids))}catch{}
}
function rememberPerson(id){
 if(Object.hasOwn(P,id))keep('recent',[id,...shelf.recent.filter(x=>x!==id)].slice(0,12))
}
function saveControl(id){
 const yes=shelf.saved.includes(id)
 return '<button class="chip" data-keep="'+esc(id)+'" aria-pressed="'+yes+'">'+(yes?'★ Saved':'☆ Save person')+'</button>'
}
function sharedDutchRecords(id){
 const keys=P[id].refs.filter(key=>Object.hasOwn(ARCHIVE.dutch,key))
 if(!keys.length)return ''
 const witnesses={
  BR36:['vwJacob','The witness was a 49-year-old shopkeeper. The groom in the 1830 record was 27 and had the same trade. This makes him a likely uncle by marriage of the bride.'],
  BR37:['vwSal','The witness was a merchant aged 42. Rosette’s husband was a merchant aged 36 six years earlier. He was likely witnessing his brother-in-law’s marriage.']
 }
 const cards=keys.map(key=>{
  const [title,url]=ARCHIVE.dutch[key]
  const others=Object.values(P).filter(q=>q.id!==id&&q.refs.includes(key))
  if(!others.length)return ''
  const witness=witnesses[key]
  const sheet={BR49:'amstel100',BR50:'amstelB',BR51:'groen323'}[key]
  return '<section><h3>'+esc(title)+'</h3>'+
   (sheet?'<a target="_blank" rel="noopener" href="private/evidence/'+sheet+'.jpg"><img loading="lazy" style="width:100%;max-width:32rem;display:block" alt="Open the full Amsterdam household register for '+esc(title)+'" src="private/evidence/'+sheet+'.jpg">Open full page to zoom ↗</a>':'')+
   (witness?'<p><strong>Likely witness · '+esc(P[witness[0]].name)+'</strong> '+esc(witness[1])+'</p>':'')+
   others.map(q=>'<div class="chips">'+href('bio/'+q.id,esc(q.name)+(q.birth?' · '+esc(q.birth.slice(0,4)):''),'chip')+href('relations/'+id+'/'+q.id,'Compare paths ↗','link')+'</div>').join('')+
   '<a class="link" rel="noreferrer" href="'+esc(url)+'">Open source ↗</a></section>'
 }).filter(Boolean)
 return cards.length?'<details class="registry-links"><summary>Who shares these sources? · '+cards.length+'</summary><p>These profiles cite the same evidence. A shared citation alone does not establish kinship.</p>'+cards.join('')+'</details>':''
}
function profileResearch(id){
 if(id==='michel')return href('research/Michel-notices','Two possible namesakes in Courland','chip')
 if(P[id].refs.some(r=>['RA23','AJW23','WP10','SH20'].includes(r)))return href('research/Kassel-Abelson','The notes that inspired Charles','chip')
 return ['rosel','wronker'].includes(id)?href('research/Anne-diaries','Anne’s diary and short story','chip'):P[id].refs.some(r=>Object.hasOwn(ARCHIVE.dutch,r))?href('research/Dutch-registers','Dutch civil registers','chip'):P[id].refs.some(r=>/^GTA1[2-8]$/.test(r))?href('research/Wallach-America','1855 passenger list & research','chip'):''
}
function personTools(id){
 const compare=id===target?(family==='cainer'?(id==='lee'?'geoffc':'lee'):id==='sydney'?'charles':'sydney'):target
 const dated=P[id].birth||P[id].death||events.some(e=>list(e[5]).includes(id))
 const researchLink=profileResearch(id)
 const more=[
  href('bio/'+id,'Reading view (prose only)'),
  '<button type="button" data-reader="'+id+'">Show how others relate to '+esc(P[id].name.split(' ')[0])+'</button>',
  dated?href('timeline/person:'+id,'Life timeline'):'',
  href('contribute/'+id,'Add a memory or correction'),
  href('book/'+id,'Printable family book'),
  href('desk/'+id,'Research notes'),
  researchLink?researchLink.replace('class="chip"',''):''
 ].filter(Boolean).join('')
 const v=getVisitor()
 const startBtn=v&&P[v]?'<button type="button" class="chip" data-pick-visitor>Starting from: '+esc(P[v].name.split(' ')[0])+' · Change</button>':''
 return '<div class="chips profileTools">'+visitorLine(id)+startBtn+href('relations/'+id+'/'+compare,'How we connect ↗','chip compareNow')+saveControl(id)+
  '<details class="more-tools"><summary>More options ▾</summary><div class="nav-drop">'+more+'</div></details></div>'
}
function updateRelationLink(){
 const a=$('.compareNow')
 if(a){a.hash='relations/'+(key||familyRoot)+'/'+target;a.textContent='Compare with '+P[target].name+' ↗'}
}
function exploreHome(){
 const choices=[
  ['people','Find a relative',all.length.toLocaleString('en-GB')+' people'],
  ['stories','Read a story',stories.filter(familyStory).length+' illustrated accounts'],
  ['memorial','Holocaust Memorial','90 documented relatives'],
  ['library','Books, photos & docs','Collection & archive']]
 return '<div class="wrap gateways">'+choices.map(([path,title,caption])=>href(path,'<span>'+small(caption)+'<strong>'+title+'</strong></span>'+icon('arrow'))).join('')+'</div>'+
 (shelf.recent.length||shelf.saved.length?'<div class="wrap resume">'+small('Continue exploring')+'<div class="chips">'+[...new Set([...shelf.saved,...shelf.recent])].filter(inFamily).slice(0,5).map(person).join('')+href('people/recent','History and saved →','chip')+'</div></div>':'')
}
function directoryView(mode='all'){
 const tabs=[['all','Everyone'],['saved','Saved'],['recent','Recent'],['stories','In stories']]
 if(!tabs.some(t=>t[0]===mode))mode='all'
 queueMicrotask(drawDirectory)
 return heading('Family tree','People directory')+'<div id="directory" data-mode="'+mode+'"><div class="chips">'+tabs.map(([k,t])=>href('people/'+k,t,'chip '+(k===mode?'active':''))).join('')+'</div>'+
 '<input type="search" id="familyQuery" autocomplete="off" placeholder="Name, birth year or word from a profile…" aria-label="Filter people">'+
 (['recent','saved'].includes(mode)?'<p>Kept in this browser when local storage is available. <button class="link" data-clear-shelf="'+mode+'">Clear '+mode+'</button></p>':'')+
 '<div id="personCount" role="status"></div><div class="peopleGrid"></div><button id="morePeople" class="btn">Show more people</button></div>'
}
function drawDirectory(){
 const root=$('#directory')
 if(!root)return
 const mode=root.dataset.mode
 const words=list(norm($('#familyQuery').value))
 const base=shelf[mode]?shelf[mode].map(k=>P[k]):mode==='stories'?[...new Set(stories.flatMap(s=>list(s[4])))].map(k=>P[k]):all
 const hits=base.filter(p=>p&&inFamily(p.id)&&words.every(w=>p.index.includes(w)))
 if(mode==='all'||mode==='stories')hits.sort((a,b)=>a.name.localeCompare(b.name))
 $('#personCount').textContent=hits.length?hits.length+' '+(hits.length===1?'person':'people'):words.length?'No matches. Try a shorter name.':mode==='saved'?'Select ☆ Save person on a profile to keep it here.':'Open a profile to start your history.'
 let start=0
 const grid=$('.peopleGrid'),more=$('#morePeople')
 grid.replaceChildren()
 function append(){
  grid.insertAdjacentHTML('beforeend',hits.slice(start,start+60).map(p=>'<div>'+node(p.id,[p.birth?.slice(0,4),p.death?.slice(0,4)].join(' – ').replace(/^ – /,'d. ').replace(/ – $/,'').replace(/^d\. $/,'View profile'))+'<small>'+esc(visitorRelation(p.id,getVisitor()))+'</small></div>').join(''))
  start+=60
  more.hidden=start>=hits.length
 }
 more.onclick=append
 append()
 $('#familyQuery').oninput=drawDirectory
}
function searchExtras(words){
 if(dir)return ''
 if(!words.length)return '<div class="chips">'+href('people','People directory','chip')+href('people/saved','★ Saved','chip')+href('relations','Compare two people','chip')+'</div>'
 const links=stories.map((s,i)=>familyStory(s)&&words.every(w=>norm(s.slice(0,4).join(' ')).includes(w))?href('story/'+i,esc(s[0]),'chip'):'').filter(Boolean)
 for(const town of new Set(events.map(e=>e[1])))if(words.every(w=>norm(town).includes(w)))links.push(href('atlas/'+encodeURIComponent(town),esc(town)+' · Map','chip'))
 for(const [k,s] of Object.entries(report))if(words.every(w=>norm(s).includes(w)))links.push(href('research/'+k,esc(k.replaceAll('-',' '))+' · Notes','chip'))
 return links.length?small('Stories, places and research')+'<div class="chips">'+links.slice(0,9).join('')+'</div>':''
}
function notebook(){
 const selected=Object.hasOwn(report,key)?key:''
 const names=Object.keys(report).reverse()
 return '<div class="notebook">'+small('Research notebooks')+'<select id="bookChoice" aria-label="Choose research notebook"><option value="">All notebooks</option>'+
 names.map(k=>'<option value="'+esc(k)+'" '+(k===selected?'selected':'')+'>'+esc(k.replaceAll('-',' '))+'</option>').join('')+
 '</select><input type="search" id="noteFilter" placeholder="Find a name or phrase in the notes" aria-label="Search notes"><output id="noteCount"></output></div>'
}
document.addEventListener('change',e=>{
 if(e.target.id==='bookChoice')location.hash='research/'+e.target.value
})
document.addEventListener('input',e=>{
 if(e.target.id!=='noteFilter')return
 const words=list(norm(e.target.value))
 let heading,count=0
 for(const el of document.querySelectorAll('article.notes > *')){
  if(el.tagName==='H2')heading=el
  const text=norm(el.textContent)
  el.hidden=!words.every(w=>text.includes(w))
  if(!el.hidden){count++;if(heading)heading.hidden=false}
 }
 $('#noteCount').textContent=words.length?count+' matching passages':''
})
function decorateView(){
 if($('.ped'))chartControls($('.ped'))
 const selected=$('nav .selected')
 if(selected){
  selected.setAttribute('aria-current','page')
  const bar=$('nav')
  bar.scrollLeft=selected.offsetLeft-bar.offsetLeft-bar.clientWidth/2+selected.offsetWidth/2
 }
 if(section==='tree')document.title=P[key||familyRoot]?.name+' · Bernitz Family Archive'
 if(section==='people')document.title='People · Bernitz Family Archive'
 if(main.querySelector('h1'))main.setAttribute('aria-label',main.querySelector('h1').textContent)
 main.focus({preventScroll:true})
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a')
 if(!el)return
 if(el.matches('.skip')){e.preventDefault();main.focus();main.scrollIntoView()}
 if(el.dataset.keep){
  const id=el.dataset.keep
  keep('saved',shelf.saved.includes(id)?shelf.saved.filter(k=>k!==id):[id,...shelf.saved])
  el.outerHTML=saveControl(id)
  $('[data-keep]').focus({preventScroll:true})
 }
 if(el.dataset.clearShelf){keep(el.dataset.clearShelf,[]);drawDirectory()}
})

function chartControls(chart){
 const root=chart.firstElementChild
 const nodes=[...chart.querySelectorAll('.node')]
 const panel=document.createElement('div')
 panel.className='chartTools'
 panel.innerHTML='<input type="search" aria-label="Find in this chart" placeholder="Find in this chart…"><output aria-live="polite"></output><button class="chip" data-next>Next match</button><button class="chip" data-minus aria-label="Zoom out">−</button><button class="chip" data-plus aria-label="Zoom in">+</button><button class="chip" data-reset>Reset view</button>'
 chart.before(panel)
 const input=panel.querySelector('input'),status=panel.querySelector('output')
 const next=panel.querySelector('[data-next]')
 let zoom=1,hits=[],index=0
 function center(el){
  const rect=chart.getBoundingClientRect(),box=el.getBoundingClientRect()
  chart.scrollLeft+=box.left+box.width/2-rect.left-rect.width/2
  chart.scrollTop+=box.top+box.height/2-rect.top-rect.height/2
 }
 function toggle(btn,show){
  btn.setAttribute('aria-expanded',show)
  btn.nextElementSibling.hidden=!show
  btn.textContent=show?'−':'+'
 }
 for(const a of nodes){
  if(!a.nextElementSibling)continue
  const b=document.createElement('button')
  b.className='twig'
  b.setAttribute('aria-label','Toggle branch for '+P[a.hash.slice(6)].name)
  a.after(b)
  toggle(b,true)
  b.onclick=()=>{toggle(b,b.nextElementSibling.hidden);center(a)}
 }
 function select(){
  for(const a of nodes)a.classList.toggle('foundPerson',a===hits[index])
  next.disabled=hits.length<2
  status.textContent=!norm(input.value)?nodes.length+' positions':hits.length?(index+1)+' of '+hits.length:'No matches'
  const a=hits[index]
  if(!a)return
  for(let ul=a.closest('ul');ul&&ul!==root;ul=ul.parentElement.closest('ul'))toggle(ul.previousElementSibling,true)
  center(a)
 }
 input.oninput=()=>{
  const words=list(norm(input.value))
  hits=words.length?nodes.filter(a=>words.every(w=>norm(a.innerText+' '+a.textContent).includes(w))):[]
  index=0
  select()
 }
 next.onclick=()=>{if(hits.length){index=(index+1)%hits.length;select()}}
 input.onkeydown=e=>{if(e.key==='Enter')next.click()}
 function scale(x,focusX,focusY){
  const prev=zoom
  zoom=Math.max(.35,Math.min(2,x))
  root.style.zoom=zoom
  if(focusX!=null&&focusY!=null&&prev>0){
   const k=zoom/prev
   chart.scrollLeft=(chart.scrollLeft+focusX)*k-focusX
   chart.scrollTop=(chart.scrollTop+focusY)*k-focusY
  }else center(hits[index]||nodes[0])
 }
 // Two-finger pinch-to-zoom on ancestor/descendant charts (touch + pointer)
 chart.style.touchAction='pan-x pan-y'
 let pDist=0
 const tDist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)
 chart.addEventListener('touchstart',e=>{
  if(e.touches.length===2)pDist=tDist(e.touches)
 },{passive:true})
 chart.addEventListener('touchmove',e=>{
  if(e.touches.length===2){
   e.preventDefault()
   const d=tDist(e.touches),r=chart.getBoundingClientRect()
   const mx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left
   const my=(e.touches[0].clientY+e.touches[1].clientY)/2-r.top
   if(pDist>0&&d>0)scale(zoom*(d/pDist),mx,my)
   pDist=d
  }
 },{passive:false})
 chart.addEventListener('touchend',e=>{if(e.touches.length<2)pDist=0})
 chart.addEventListener('touchcancel',()=>{pDist=0})
 chart.addEventListener('gesturestart',e=>e.preventDefault())
 chart.addEventListener('gesturechange',e=>e.preventDefault())
 chart.addEventListener('wheel',e=>{
  if(!e.ctrlKey)return
  e.preventDefault()
  const r=chart.getBoundingClientRect()
  scale(zoom*Math.exp(-e.deltaY*.0025),e.clientX-r.left,e.clientY-r.top)
 },{passive:false})
 panel.querySelector('[data-minus]').onclick=()=>scale(zoom-.2)
 panel.querySelector('[data-plus]').onclick=()=>scale(zoom+.2)
 panel.querySelector('[data-reset]').onclick=()=>{
  for(const b of chart.querySelectorAll('.twig'))toggle(b,true)
  input.value=''
  input.oninput()
  scale(1)
 }
 select()
 center(nodes[0])
}
