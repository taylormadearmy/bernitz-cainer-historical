/* Story index and reader. Loaded before archive.js so deep links work on first render. */
const familyReading = (() => {
 const paths = [
  ['All stories', []],
  ['From Europe to the Cape', [6,2,5,1,7]],
  ['Hersfeld and Amsterdam', [0,8]],
  ['The Blum family', [9,4,7]],
  ['Latvian households', [12,17,11,3,15,16,10]],
  ['The Cainers in Britain', stories.flatMap((s,i)=>s&&cainerTitles.has(s[0])?[i]:[])]
 ]
 const pictures = {
  G19:['ev:Rosel-front.jpg','ev:Rosel-addresses.jpg'],
  G57:['G41.jpg','G19.jpg'],
  C25:['C20.jpg'],
  'ev:Moses137.png':['ev:Adolph107.png'],
  'ev:Cainer-Gazette-1940-09.png':['ev:Kanner-Solomon-1912.png','ev:Cainer-Gazette-1940-08.png','ev:Cainer-Probate-1954-1965.png','ev:Stoller-Probate-1970.png','ev:Cainer-Probate-1983-1985.png']
 }
 const captions = {
  'Rosel-front':'Amsterdam household card 5422/461. Rosel, born in Hersfeld on 20 August 1900.',
  'Rosel-addresses':'Addresses in Amsterdam. Look at rows 7 and 8 in the left column.',
  G57:'The carriage at Marktplatz 30', G41:'The market square in Hersfeld', G19:'Rosel Goldschmidt',
  A48:'Frida and Idel’s wedding, 1916', C25:'The marriage of Levij and Sientje', C20:'Samuel and Rose’s marriage certificate',
  B77:'The Bernitz and Chasan families, around 1930', B49:'Julius, Michael and Nancy in Liepāja, 1939',
  G54:'Isaac Blum’s gravestone', A21:'Meyer Moshe Shas'
 }
 let path = 0, queryText = '', order = 'collection'
 const file = img => img.startsWith('ev:') ? img : img+'.jpg'
 const imageUrl = img => img.startsWith('ev:') ? evidencePath(img) : 'private/images/'+file(img)
 function imageTitle(id){
  const label = id.replace(/^ev:/,'').replace(/\.[^.]+$/,'')
  return captions[label] || (id.startsWith('ev:') ? label.replaceAll('-',' ') : books[label[0]]+' · Image '+label.slice(1))
 }
 function sequence(){
  const words = list(norm(queryText))
  const available = path ? paths[path][1] : stories.map((_,i)=>i)
  const result = available.filter(i=>{
   const s = stories[i]
   if(!s||!familyStory(s)) return false
   const text = norm([s[0],s[2],s[3],...s.slice(6),...list(s[4]).map(k=>P[k]?.name)].join(' '))
   return words.every(word=>text.includes(word))
  })
  if(order==='year') result.sort((a,b)=>parseInt(stories[a][2])-parseInt(stories[b][2]))
  if(order==='name') result.sort((a,b)=>stories[a][0].localeCompare(stories[b][0]))
  return result
 }
 function tile(i){
  const [title,img,year,family,,,intro] = stories[i]
  const cover=hasImg(file(img))?'<img loading="lazy" alt="" src="'+esc(imageUrl(img))+'">':''
  return href('story/'+i,
   '<div class="folio-cover">'+cover+'<span>'+esc(year)+'</span></div>'+
   small(esc(family))+'<h3>'+esc(title)+'</h3><p>'+esc(intro)+'</p><strong>Read story '+icon('right')+'</strong>','folio-tile')
 }
 function tiles(indices){
  return indices.length ? '<div class="folio-grid">'+indices.map(tile).join('')+'</div>' :
   '<div class="folio-empty"><h3>No stories match this selection</h3><button class="btn" data-folio-reset>Show all stories</button></div>'
 }
 function count(indices){
  return indices.length+' '+(indices.length===1?'story':'stories')
 }
 function gallery(){
  const indices=sequence()
  return '<div class="folio">'+small('From the collection')+'<h1>Family stories</h1>'+
   '<div class="folio-tools"><label>'+icon('search')+'<input type="search" aria-label="Search family stories" placeholder="Name, place or phrase" value="'+esc(queryText)+'"></label>'+
   '<select aria-label="Sort stories" id="folio-order">'+[['collection','Reading order'],['year','Earliest first'],['name','Title A–Z']].map(([k,v])=>'<option value="'+k+'" '+(order===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div>'+
   '<div role="group" aria-label="Reading paths" class="chips">'+paths.map(([name,ids],n)=>n&&!ids.some(i=>familyStory(stories[i]))?'':'<button class="chip" data-folio-path="'+n+'" aria-pressed="'+(path===n)+'">'+esc(name)+'</button>').join('')+'</div>'+
   '<div id="folio-count" role="status">'+count(indices)+'</div><div id="folio-results">'+tiles(indices)+'</div></div>'
 }
 function refresh(){
  const indices=sequence()
  $('#folio-count').textContent=count(indices)
  $('#folio-results').innerHTML=tiles(indices)
  document.querySelectorAll('[data-folio-path]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.folioPath===path))
 }
 function hasImg(id){
  if(!id)return false
  if(!ARCHIVE.isPublic)return true
  if(id.startsWith('ev:'))return (ARCHIVE.publicEvidence||[]).includes(id.slice(3))
  return Object.hasOwn(media,id)
 }
 function album(img){
  const photos=[file(img),...pictures[img]||[]].filter(hasImg)
  if(!photos.length)return ''
  return '<figure class="folio-album">'+photos.map((id,n)=>'<div data-folio-frame="'+n+'" '+(n?'hidden':'')+'>'+photo(id)+'<div class="folio-caption">'+esc(imageTitle(id))+'</div></div>').join('')+
   (photos.length>1?'<div class="folio-strip" role="group" aria-label="Story images">'+photos.map((id,n)=>'<button data-folio-image="'+n+'" aria-pressed="'+(n===0)+'" aria-label="'+esc(imageTitle(id))+'"><img alt="" src="'+esc(imageUrl(id.startsWith('ev:')?id:id.replace(/\.jpg$/,'')))+'"></button>').join('')+'</div>':'')+'</figure>'
 }
 function reader(i){
  if(!stories[i]) return gallery()
  const [title,img,year,family,ids,refs,...body]=stories[i]
  const people=list(ids).filter(k=>Object.hasOwn(P,k))
  let sequenceIds=sequence()
  const filtered=sequenceIds.includes(i)
  if(!filtered) sequenceIds=stories.map((_,j)=>j).filter(j=>stories[j]&&familyStory(stories[j]))
  const pos=sequenceIds.indexOf(i)
  const step=(j,label)=>j===undefined?'<span></span>':href('story/'+j,small(label)+'<h3>'+esc(stories[j][0])+'</h3>')
  const related=stories.map((s,j)=>({j,shared:s?list(s[4]).filter(k=>people.includes(k)&&Object.hasOwn(P,k)):[]}))
   .filter(r=>r.j!==i && r.shared.length).sort((a,b)=>b.shared.length-a.shared.length).slice(0,3)
  return '<article class="folio"><div class="row">'+href('stories',icon('left')+' Family stories','link')+
   '<span class="folio-count">'+esc(filtered?paths[path][0]:'All stories')+' &nbsp; '+(pos+1)+' / '+sequenceIds.length+'</span></div>'+
   (i===8?roselExhibit():'')+
   '<div class="folio-spread"><div class="folio-title">'+small(esc(family+' · '+year))+'<h1>'+esc(title)+'</h1></div>'+
   album(img)+'<div class="folio-copy">'+(i===8?href('research/Anne-diaries','Read the evidence · Anne’s diary, letters and story →','link'):'')+body.map(p=>'<p>'+p+'</p>').join('')+
   '<h2>In the family tree</h2><div class="nodes">'+people.map(k=>node(k)).join('')+'</div>'+
   '<h2>Explore the evidence</h2>'+chips(list(refs))+'</div></div>'+
   '<div class="folio-step">'+step(sequenceIds[pos-1],'← Previous story')+
   (pos===sequenceIds.length-1?href('stories',small('End of selection')+'<h3>Browse stories →</h3>'):step(sequenceIds[pos+1],'Next story →'))+'</div>'+
   (related.length?'<h2>More about these relatives</h2><div class="folio-grid">'+related.map(r=>'<div>'+tile(r.j)+'<div class="chips">'+r.shared.map(person).join('')+'</div></div>').join('')+'</div>':'')+'</article>'
 }
 document.addEventListener('input',e=>{
  if(e.target.matches('.folio-tools input')){queryText=e.target.value;refresh()}
 })
 document.addEventListener('change',e=>{
  if(e.target.id==='folio-order'){order=e.target.value;refresh()}
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b) return
  if(b.hasAttribute('data-folio-reset')){
   path=0;queryText='';order='collection'
   $('.folio-tools input').value='';$('#folio-order').value=order;refresh();$('.folio-tools input').focus()
  }
  if(b.hasAttribute('data-folio-path')){path=+b.dataset.folioPath;refresh()}
  if(b.hasAttribute('data-folio-image')){
   document.querySelectorAll('[data-folio-frame]').forEach(f=>f.hidden=f.dataset.folioFrame!==b.dataset.folioImage)
   document.querySelectorAll('[data-folio-image]').forEach(t=>t.setAttribute('aria-pressed',t===b))
  }
 })
 return {gallery,reader}
})()
function storyGallery(){return familyReading.gallery()}
function storyReader(i){return familyReading.reader(i)}
