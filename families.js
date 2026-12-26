const familyMode = new URLSearchParams(location.search).get('family')
const family = ['cainer','bernitz'].includes(familyMode) ? familyMode : 'both'
const familyRoot = family==='cainer' ? 'lee' : 'charles'
const familyNames = {both:'Bernitz & Cainer',bernitz:'Bernitz',cainer:'Cainer'}
const familySide = id => {
 const group = ARCHIVE.queue[id]?.[0] || ''
 if (id==='lee'||id==='kevin'||group==='Joint descent') return 'both'
 if (group.startsWith('Lee ')) return 'cainer'
 if (group.startsWith('Kevin ')) return 'bernitz'
 return 'unassigned'
}
const inFamily = id => Object.hasOwn(ARCHIVE.people,id) &&
 (family==='both'||[family,'both'].includes(familySide(id)))
const cainerTitles=new Set(cainerCollection.stories.map(s=>s[0]))
const familyStory = story => family==='both'||(family==='cainer')===cainerTitles.has(story[0])
for(const item of cainerCollection.stories){
 if(item[1]==='virbalis-map.svg')item[1]='ev:virbalis-map.svg'
 if(!stories.some(s=>s[0]===item[0]))stories.push(item)
}
for(const item of cainerCollection.events){
 const pos=events.findIndex(e=>e[0]===item[0]&&e[1]===item[1]&&e[5].split(' ')[0]===item[5].split(' ')[0])
 if(pos<0)events.push(item)
 else events[pos]=item
}
events.sort((a,b)=>a[0].localeCompare(b[0]))
const familyURL = (mode,path) => {
 const url=new URL(location.href)
 if(mode==='both')url.searchParams.delete('family')
 else url.searchParams.set('family',mode)
 url.hash=path
 return url.href
}
if(family!=='both'){
 const selected=events.filter(e=>e[5]?.split(' ').some(id=>inFamily(id)&&(!['lee','kevin'].includes(id)||id===(family==='cainer'?'lee':'kevin'))))
 events.splice(0,events.length,...selected)
}
function familyNavigation(){
 const title=familyNames[family]
 document.title=document.title.replace('Bernitz Family Archive',title+' Family Archive')
 document.querySelector('.brand span').textContent=title
 const links=document.querySelector('#families')
 const personViews=['tree','whole','ancestors','descendants','bio','universe','book']
 links.replaceChildren()
 for(const [mode,label] of Object.entries(familyNames)){
  const link=document.createElement('a')
  link.textContent=mode==='both'?'Both families':label
  let path=location.hash
  const root=mode==='cainer'?'lee':mode==='bernitz'?'kevin':key||'lee'
  if(personViews.includes(section)){
   const keep=key&&P[key]&&(mode==='both'||[mode,'both'].includes(familySide(key)))
   path=section+'/'+(keep?key:root)
  }else if(['relations','timeline','atlas','desk','story','research','progress','photos','read','year','ask'].includes(section)){
   path=({story:'stories',progress:'tree',read:'library'})[section]||section
  }
  link.href=familyURL(mode,path)
  if(mode===family)link.setAttribute('aria-current','true')
  links.append(link)
 }
 document.querySelector('#familyTotal').textContent=all.length.toLocaleString('en-GB')+' people'
 const tools=document.querySelector('#familyTools')
 tools.innerHTML=href('whole','Whole tree')+href('people','Directory')+href('desk','Research desk')+(family==='bernitz'?'':'<a href="cainer/index.html#evidence">Cainer records</a>')
}

function evidencePath(id){
 return id==='ev:virbalis-map.svg'?'cainer/virbalis-map.svg':'private/evidence/'+id.slice(3)
}
