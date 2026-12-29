/* Draw the two descents separately. A shorter path through a spouse can
   coexist with shared ancestors, so offer both when the route differs. */
;(() => {
 const name = id => esc(P[id].name)
 const years = id => {
  const [birth,death]=[P[id].birth,P[id].death].map(d=>d?.match(/\d{4}/)?.[0])
  return birth&&death?birth+'–'+death:birth?'b. '+birth:death?'d. '+death:''
 }
 const url = (a,b) => 'relations/'+a+'/'+b
 const face = id => portraits[id] ? thumb(portraits[id]+'.jpg') :
  '<i aria-hidden="true">'+esc(P[id].name.split(/\s+/).slice(0,2).map(w=>w[0]).join(''))+'</i>'
 function badge(id, label=''){
  return face(id)+'<span>'+(label ? '<small>'+label+'</small>' : '')+'<b>'+name(id)+'</b>'+ (years(id)?'<time>'+years(id)+'</time>':'')+'</span>'
 }
 function card(id, label=''){
  return href('tree/'+id, badge(id,label), 'rf-card')
 }
 function shortest(a,b,cut=[],omit=new Set()){
  const seen=new Set([a]), queue=[[a]]
  for(const path of queue){
   const k=path.at(-1)
   if(k===b)return path
   for(const field of ['spouses','parents','children']){
    for(const next of P[k][field]){
     if(omit.has(next)||k===cut[0]&&next===cut[1]||k===cut[1]&&next===cut[0])continue
     if(!seen.has(next)){seen.add(next);queue.push([...path,next])}
    }
   }
  }
  return []
 }
 function descendants(root){
  const ids=new Set()
  for(const child of P[root].children)ids.add(child)
  for(const id of ids)for(const child of P[id].children)ids.add(child)
  return ids
 }
 function pathDiagram(path){
  if(path.length<2)return '<div class="rf-chain">'+path.map(id=>card(id)).join('')+'</div>'
  const edge=(u,v)=>P[u].parents.includes(v)?'up':P[u].children.includes(v)?'down':'partner'
  const roles=path.slice(1).map((v,i)=>edge(path[i],v))
  // Case 1: Direct partners — show side by side
  if(path.length===2&&roles[0]==='partner'){
   return '<div class="rf-partners">'+card(path[0],'First person')+'<span class="rf-link-badge" aria-hidden="true">↔ Partners</span>'+card(path[1],'Second person')+'</div>'
  }
  // Case 2: Single shared-ancestor peak (with optional partner at start and/or end)
  let s=0, e=path.length-1
  const leadPartner=roles[0]==='partner'?(s=1,path[0]):null
  const tailPartner=e>s&&roles[e-1]==='partner'?(e--,path[path.length-1]):null
  const mid=path.slice(s,e+1), midRoles=roles.slice(s,e)
  const firstDown=midRoles.indexOf('down')
  const isSinglePeak=midRoles.length>=2&&firstDown>0&&
   midRoles.slice(0,firstDown).every(r=>r==='up')&&
   midRoles.slice(firstDown).every(r=>r==='down')
  if(isSinglePeak){
   const peak=mid[firstDown]
   const leftChain=mid.slice(0,firstDown).reverse()
   const rightChain=mid.slice(firstDown+1)
   const renderEnd=(id,partner,isFirst)=>{
    const baseLabel=partner?'':(isFirst?'First person':'Second person')
    if(!partner)return card(id,baseLabel)
    return '<div class="rf-mate">'+card(id,'')+'<div class="rf-mate-link">↔ Partner</div>'+card(partner,isFirst?'First person':'Second person')+'</div>'
   }
   const renderCol=(chain,partner,isFirst)=>'<div class="rf-branch">'+chain.map((id,i)=>
    i===chain.length-1?renderEnd(id,partner,isFirst):card(id,'')
   ).join('')+'</div>'
   return '<div class="rf-root">'+small('Shared ancestor')+card(peak)+'</div>'+
    '<div class="rf-lines">'+renderCol(leftChain,leadPartner,true)+renderCol(rightChain,tailPartner,false)+'</div>'
  }
  // Case 3: Multi-marriage or general zigzag path — directional connectors + peak highlights
  return '<div class="rf-chain rf-zigzag">'+path.map((id,i)=>{
   const prevRole=i?roles[i-1]:null, nextRole=i<roles.length?roles[i]:null
   const isPeak=prevRole==='up'&&nextRole==='down'
   const lbl=!i?'First person':i===path.length-1?'Second person':isPeak?'Shared ancestor':''
   const conn=!i?'':'<div class="rf-step rf-step-'+prevRole+'" aria-hidden="true">'+
    (prevRole==='up'?'↑ parent':prevRole==='down'?'↓ child':'↔ partner')+'</div>'
   return conn+'<div class="'+(isPeak?'rf-peak':'rf-node')+'">'+card(id,lbl)+'</div>'
  }).join('')+'</div>'
 }
 function researchBranch(root,tree,other){
  const gaps=[...tree].filter(([id])=>P[id].parents.length<2&&!other.has(id))
   .sort((a,b)=>a[1].length-b[1].length||P[a[0]].name.localeCompare(P[b[0]].name))
  const groups=new Map()
  for(const [id,path] of gaps){
   const n=path.length-1
   if(!groups.has(n))groups.set(n,[])
   const known=P[id].parents[0]
   const research=['solomon','rachel','avRK','yaPol','harrypc','rebeccahpc'].includes(id)?'Cohen-crossing':
    ['leahk','solk','mosheik','josephgil','leahprice','abramt','rebtay','rachtay','yeshg','simong','sarahg'].includes(id)?'Cainer':
    ['hij','rr','jm','an','nlSN','nlBC','nlJL','nlSG','nlEM','nlFrank','nlBetje'].includes(id)?'Dutch-registers':''
   groups.get(n).push('<li data-gap="'+esc(id)+'">'+href('bio/'+id,name(id)+(years(id)?' · '+years(id):''),'rf-person')+
    '<small>'+(known?'One recorded parent · '+name(known):'Both parents unrecorded')+'</small>'+
    (n?'<small>'+path.map(name).join(' → ')+'</small>'+href(url(root,id),'Trace this path','rf-trace'):'')+
    (research?href('research/'+research,'Research notes','rf-trace'):'')+'</li>')
  }
  return '<div><h4>'+name(root)+'</h4><p>'+ (tree.size-1)+' recorded ancestors · '+gaps.length+' people with missing parents</p>'+
   [...groups].map(([n,items],i)=>'<details'+(!i?' open':'')+'><summary>'+(['Starting person','Parents','Grandparents','Great-grandparents'][n]||generations(n)+' back')+' · '+items.length+'</summary><ul>'+items.join('')+'</ul></details>').join('')+'</div>'
 }
 function compareNames(a,b,joint,left,right){
  function collect(root,partner,anc){
   const seen=new Set([root]),groups=new Map()
   for(const id of seen){
    const p=P[id]
    for(const k of [...p.parents,...p.children,...p.spouses]){
     if(k!==partner&&!joint.has(k))seen.add(k)
    }
    const parts=p.name.replace(/[(][^)]*[)]/g,'').trim().split(/\s+/)
    if(parts.length<2)continue
    const key=parts.at(-1).toLowerCase()
    if(!/^\p{L}[\p{L}’'-]+$/u.test(key))continue
    if(!groups.has(key))groups.set(key,[])
    groups.get(key).push(id)
   }
   return {root,seen,anc,groups}
  }
  const L=collect(a,b,left),R=collect(b,a,right)
  const keys=[...L.groups.keys()].filter(k=>R.groups.has(k)).sort()
  if(!keys.length)return ''
  const line=(s,k)=>k!==s.root&&s.anc.has(k)
  const lineage=(s,key)=>s.groups.get(key).filter(k=>line(s,k))
  const rows=(side,opposite,key)=>{
   const ids=side.groups.get(key),names=new Set(opposite.groups.get(key).map(k=>P[k].name.toLowerCase()))
   return '<div><h4>Through '+name(side.root)+'</h4><ul>'+ids.map(k=>{
    const p=P[k],same=names.has(p.name.toLowerCase()),direct=line(side,k)
    const exact=direct&&lineage(opposite,key).some(id=>P[id].name.toLowerCase()===p.name.toLowerCase())
    const evidence=direct?'<details class="rf-line"><summary>Line and sources</summary><div>'+side.anc.get(k).slice().reverse().map(name).join(' → ')+'</div>'+
     (p.note?'<p>'+esc(p.note)+'</p>':'')+(p.refs.length?chips(p.refs):'No source listed')+'</details>':''
    return '<li class="'+(direct?'rf-direct':'rf-wide')+'" data-side-person="'+esc(k)+'">'+href('bio/'+k,name(k),'rf-person')+
     '<small>'+[years(k),side.anc.has(k)?k===side.root?'Starting person':'Direct ancestor':'Wider family',same?'<span class="'+(exact?'':'rf-wide')+'">Same full name across sides</span>':''].filter(Boolean).join(' · ')+'</small>'+
     (p.parents.length?'<div>Parents · '+p.parents.map(name).join(' and ')+'</div>':'<div>Parents unknown</div>')+
     (k===side.root?'':href(url(side.root,k),'Trace from '+name(side.root).split(' ')[0],'rf-trace'))+evidence+'</li>'
   }).join('')+'</ul></div>'
  }
  const direct=keys.filter(key=>[L,R].every(s=>s.groups.get(key).some(k=>k!==s.root&&s.anc.has(k))))
  return '<details class="rf-names"><summary>Compare names across the two families</summary><p>'+L.seen.size+' people through '+name(a)+' and '+R.seen.size+' through '+name(b)+'. We compare the last word of each name after removing notes in parentheses. This can miss aliases and compound surnames. Even identical names can belong to different people.</p>'+
   '<p>'+(direct.length?'On both direct lines · '+direct.map(esc).join(', '):'No matching last word among direct ancestors.')+'</p>'+
   (direct.length?'<label class="rf-limit"><input type="checkbox"> Only direct ancestors on both sides ('+direct.length+' of '+keys.length+' names)</label><p>A married name can also appear here. Open a line to see the evidence.</p>':'')+
   [...direct,...keys.filter(key=>!direct.includes(key))].map(key=>{
    const counts=side=>lineage(side,key).length
    return '<details class="'+(direct.includes(key)?'rf-shared':'rf-wide')+'" data-family-name="'+esc(key)+'"><summary>'+esc(key.slice(0,1).toUpperCase()+key.slice(1))+
     ' · <span class="rf-wide">'+L.groups.get(key).length+' and '+R.groups.get(key).length+'</span><span class="rf-only">'+counts(L)+' and '+counts(R)+'</span></summary><div class="rf-pair">'+rows(L,R,key)+rows(R,L,key)+'</div></details>'
   }).join('')+'</details>'
 }
 function lookBeyond(a,b,path){
  const partners=P[a].spouses.includes(b)
  let result
  if(partners){
   const rightFamily=descendants(b), joint=new Set([...descendants(a)].filter(k=>rightFamily.has(k)))
   result=shortest(a,b,[a,b],joint)
   const left=ancestors(a),right=ancestors(b)
   const shared=[...left.keys()].filter(k=>right.has(k)&&k!==a&&k!==b)
   const common=shared.length?'Shared ancestors include '+shared.sort((i,j)=>left.get(i).length+right.get(i).length-left.get(j).length-right.get(j).length).slice(0,4).map(id=>href('bio/'+id,name(id),'link')).join(', ')+'.':'No shared ancestor is recorded.'
   return '<p>We set aside this partnership and '+joint.size+' joint descendant'+(joint.size===1?'':'s')+' for this search. '+common+'</p>'+
    (result.length?'<h3>Another connection</h3><p>This route is independent of their partnership. Check the dates on each profile to see whether it came earlier.</p>'+pathDiagram(result):
     '<h3>No other route recorded</h3><p>Choose a generation to see where the records stop. Each person appears once, along their shortest recorded line. A missing parent or a relative recorded under another name could change the result.</p>'+
     compareNames(a,b,joint,left,right)+'<div class="rf-gaps">'+researchBranch(a,left,right)+researchBranch(b,right,left)+'</div>')+
    ([a,b].includes('kevin')&&[a,b].includes('lee')?'<p>One lead is the Cohen surname. Compare '+href('bio/kate','Kate Cohen','link')+' with '+href('bio/harrypc','Harry Paul Cohen','link')+'. A shared surname alone cannot establish a connection.</p>':'')
  }
  // Every distinct simple route omits at least one edge of the shortest route.
  const alternatives=new Map()
  for(let i=1;i<path.length;i++){
   const other=shortest(a,b,path.slice(i-1,i+1))
   if(other.length)alternatives.set(JSON.stringify(other),other)
  }
  const paths=[...alternatives.values()].sort((p,q)=>p.length-q.length)
  return paths.length?'<p>Each route below skips at least one link in the shortest path. The same families can appear on several routes. A path through a child or a partner need not indicate shared ancestry.</p>'+
   paths.slice(0,3).map((p,i)=>'<details><summary>Via '+name(p.find(k=>!path.includes(k))||p[1])+' · '+(p.length-1)+' links</summary>'+pathDiagram(p)+'</details>').join(''):
   '<p>Only one route connects these people in the current tree. Another connection may emerge as more relatives are identified.</p>'
 }
 function generations(n){
  return n+' generation'+(n===1?'':'s')
 }
 function describe(a,b,l,r,roots){
  const x=l.length,y=r.length
  const count=Math.min(x,y), diff=Math.abs(x-y)
  const up=x>y?a:b, down=x>y?b:a
  const gender=(m,f,other)=>({M:m,F:f}[P[down].sex]||other)
  if(!count){
   const role=diff===1?'parent':(diff>3?(diff-2)+'× great-':diff===3?'great-':'')+'grandparent'
   return [role[0].toUpperCase()+role.slice(1)+' and '+(diff===1?'child':role.replace('parent','child')),
    name(down)+' is '+generations(diff)+' above '+name(up)+' in this tree.']
  }
  const part=roots.length===1?'Only one common parent is shown at the fork.':''
  if(count===1){
   if(!diff){
    const half=roots.length===1&&[a,b].every(k=>P[k].parents.length===2)
    return [half?'Half siblings':'Siblings', 'They share '+(roots.length===1?'one recorded parent.':'both recorded parents.')]
   }
   const role=(diff>2?(diff-1)+'× great-':diff===2?'great-':'')+gender('uncle','aunt','aunt or uncle')
   const relative=(x>y?l:r).at(-1)
   const level=diff===1?'parent':(diff>3?(diff-2)+'× great-':diff===3?'great-':'')+'grandparent'
   return [role[0].toUpperCase()+role.slice(1),name(down)+' is a sibling of '+name(relative)+', '+name(up)+'’s '+level+'. '+part]
  }
  const degree=count-1
  const ord=['','First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth'][degree]||degree+'th'
  const gap=diff?', '+(diff===1?'once':diff===2?'twice':diff+' times')+' removed':''
  return [ord+' cousins'+gap, name(a)+' is '+generations(x)+' from the shared '+(roots.length===1?'ancestor':'ancestors')+' and '+name(b)+' is '+generations(y)+' away.'+(diff?' The gap of '+generations(diff)+' is what “removed” means.':'')+' '+part]
 }
 function routes(a,b){
  if(a===b)return [{title:'Same person',detail:'Choose another person to compare.',html:card(a)}]
  const path=shortest(a,b)
  if(!path.length)return [{title:'No path recorded',detail:'The current tree does not connect these two people. Their profiles may contain further clues.',html:card(a)+card(b)}]
  const left=ancestors(a),right=ancestors(b)
  const shared=[...left.keys()].filter(id=>right.has(id))
  const nearest=shared.filter(k=>!shared.some(h=>k!==h&&ancestors(h).has(k)))
  // Combine ancestors only if both paths fork at the same pair of children.
  const groups=new Map()
  for(const id of nearest){
   const l=left.get(id).slice(0,-1), r=right.get(id).slice(0,-1)
   const key=JSON.stringify([l,r])
   if(!groups.has(key))groups.set(key,{l,r,roots:[]})
   groups.get(key).roots.push(id)
  }
  const options=Array.from(groups.values()).sort((s,t)=>s.l.length+s.r.length-t.l.length-t.r.length).map(({l,r,roots})=>{
   const [title,detail]=describe(a,b,l,r,roots)
   const label=(!l.length||!r.length)?'Direct ancestor':'Shared ancestor'+(roots.length>1?'s':'')
   const branches=[l,r].filter(p=>p.length).map(p=>'<div class="rf-branch">'+p.slice().reverse().map((id,i)=>card(id,i===p.length-1?(id===a?'First person':'Second person'):'')).join('')+'</div>').join('')
   return {title,detail,via:roots.map(name).join(' &amp; '),ids:[...l,...roots,...r],html:'<div class="rf-root">'+small(label)+roots.map(k=>card(k)).join('')+'</div><div class="rf-lines">'+branches+'</div>'}
  })
  if(!options.length||path.slice(1).some((k,i)=>P[path[i]].spouses.includes(k))){
   const roles=path.slice(1).map((k,i)=>P[path[i]].parents.includes(k)?'parent':P[path[i]].children.includes(k)?'child':'partner')
   const partners=roles.filter(v=>v==='partner').length
   const title=path.length===2?'Partners':partners?'Connected through '+(partners===1?'a partnership':'partnerships'):'Connected through family'
   const detail=path.length===2?name(a)+' and '+name(b)+' are recorded as partners.':'Follow the shortest recorded connection between '+name(a)+' and '+name(b)+'.'
   options.unshift({title,detail,ids:path,html:pathDiagram(path)})
  }
  return options
 }
 function picker(dialog,a,b){
  const field=dialog.querySelector('input'),results=dialog.querySelector('.rf-list')
  let side
  const people=all.slice().sort((p,q)=>p.name.localeCompare(q.name))
  function filter(){
   const query=norm(field.value),words=list(query)
   const hits=people.filter(p=>words.every(w=>norm(p.name+' '+years(p.id)).includes(w)))
   const best=hits.findIndex(p=>norm(p.name)===query)
   if(best>0)hits.unshift(hits.splice(best,1)[0])
   results.innerHTML=hits.map(p=>href(side===0?url(p.id,b):url(a,p.id),badge(p.id)+(p.parents.length?'<small>Child of '+p.parents.map(name).join(' &amp; ')+'</small>':'<small>Record · '+esc(p.id)+'</small>'),'rf-card')).join('')||'<p>No matches. Try a surname or a birth year.</p>'
   results.scrollTop=0
   dialog.querySelector('output').textContent=hits.length+' found'
  }
  field.oninput=filter
  field.onkeydown=e=>{
   if(e.key==='Enter')results.querySelector('a')?.click()
   if(e.key==='ArrowDown'){e.preventDefault(); results.querySelector('a')?.focus()}
  }
  results.onclick=e=>{if(e.target.closest('a'))dialog.close()}
  dialog.querySelector('button').onclick=()=>dialog.close()
  return i=>{
   side=i
   field.value=''
   dialog.querySelector('label').textContent='Choose the '+(i?'second':'first')+' person'
   filter()
   dialog.showModal()
   field.focus()
  }
 }
 function pathEvidence(ids=[]){
  if(!ids.length)return ''
  const rows=[...new Set(ids)].map(id=>{
   const p=P[id]
   return '<details><summary>'+name(id)+' <small>'+years(id)+'</small></summary>'+
    (p.note?'<p>'+esc(p.note)+'</p>':'')+href('tree/'+id,'Open profile','chip')+chips(p.refs)+'</details>'
  }).join('')
  return '<details class="rf-evidence"><summary>Check the evidence for this path</summary><p>Open each person to read the notes and inspect the sources. Some records cover only part of a life.</p>'+rows+'</details>'
 }
 function storyLinks(ids){
  const matches=stories.map((s,i)=>s?({title:s[0],i,count:list(s[4]).filter(k=>ids.includes(k)).length}):null).filter(s=>s&&s.count).sort((a,b)=>b.count-a.count)
  return matches.length?'<aside>'+small('Stories featuring people on this path')+matches.slice(0,3).map(s=>href('story/'+s.i,esc(s.title)+' '+icon('arrow'),'link')).join('')+'</aside>':''
 }
 window.showRelations=(first,second)=>{
  const v=getVisitor()
  const fallbackA=[v,family==='cainer'?'lee':'sydney',typeof familyRoot!=='undefined'?familyRoot:'','michel','solk','rosel',all[0]?.id].find(id=>id&&inFamily(id))
  const a=inFamily(first)?first:fallbackA
  const prefB=family==='cainer'?(a==='solk'?'lee':'solk'):(a==='charles'?'sydney':'charles')
  const fallbackB=[prefB,'rosel','we1','harrisg','solk','michel',all.find(p=>p.id!==a)?.id].find(id=>id&&id!==a&&inFamily(id))
  const b=(inFamily(second)&&second!==a)?second:fallbackB
  if(!a||!b)return heading('Relationship finder','How are they related?','Not enough profiles in this family scope to compare.')
  const options=routes(a,b)
  const route=shortest(a,b)
  const choose=(id,i)=>'<button type="button" class="rf-card" data-rf="'+i+'">'+badge(id,i?'Second person':'First person')+icon('search')+'</button>'
  queueMicrotask(()=>{
   const section=document.querySelector('.rf')
   if(!section)return
   const open=picker(section.querySelector('dialog'),a,b)
   const panel=section.querySelector('.rf-beyond')
   if(panel)panel.addEventListener('toggle',()=>{
    if(panel.open&&!panel.querySelector('article').childElementCount)
     panel.querySelector('article').innerHTML=lookBeyond(a,b,route)
   })
   section.querySelectorAll('[data-rf]').forEach(btn=>btn.onclick=()=>open(+btn.dataset.rf))
   section.querySelectorAll('[data-option]').forEach(btn=>btn.onclick=()=>{
    section.querySelectorAll('[data-option]').forEach(el=>el.setAttribute('aria-pressed',String(btn===el)))
    section.querySelectorAll('.rf-view').forEach((el,i)=>el.hidden=i!==+btn.dataset.option)
   })
  })
  return '<div class="rf">'+heading('Relationship finder','How are they related?')+
   '<div class="rf-pick">'+choose(a,0)+href(url(b,a),'<span aria-hidden="true">⇄</span><span>Swap</span>','rf-swap')+choose(b,1)+'</div>'+
   (options.length>1?'<div class="rf-tabs" role="group" aria-label="Connections">'+options.map((o,i)=>'<button data-option="'+i+'" aria-pressed="'+(i===0)+'">Path '+(i+1)+' · '+(o.via||o.title)+'</button>').join('')+'</div>':'')+
   options.map(({title,detail,html,ids},i)=>'<div class="rf-view" '+(i?'hidden':'')+'><div class="rf-heading">'+small('According to this tree')+'<h2>'+title+'</h2><p>'+detail+'</p></div><div class="rf-diagram">'+html+'</div><p class="rf-caption">Open a name to see their profile and sources. The diagram follows recorded family links and excludes separate candidate suggestions.</p>'+pathEvidence(ids)+storyLinks(ids||[])+'</div>').join('')+
   (route.length>1?'<details class="rf-beyond"><summary>'+(P[a].spouses.includes(b)?'Are the families connected without this partnership?':'Look for other routes between them')+'</summary><article></article></details>':'')+
   '<div class="rf-examples">Try '+[['sydney','rosel'],['samch','charles'],['ruth','charles'],['kevin','lee'],['lee','solk'],['geoffc','mosheik'],['michel','rosel'],['rosel','we1'],['solk','harrisg']].filter(([x,y])=>inFamily(x)&&inFamily(y)).slice(0,6).map(([x,y])=>href(url(x,y),name(x).split(' ')[0]+' &amp; '+name(y).split(' ')[0])).join('')+'</div>'+
   '<dialog aria-labelledby="rf-label"><div class="row"><label id="rf-label" for="rf-field"></label><button type="button" aria-label="Close">×</button></div><input type="search" id="rf-field" placeholder="Name or year…" autocomplete="off"><output></output><div class="rf-list"></div></dialog></div>'
 }
})()
