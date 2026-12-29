// Interactive D3 Family Chart (donatso/family-chart / F3, MIT) — lazy-loaded offline adapter
;(()=>{
 function buildF3Subgraph(rootId,maxDist=4){
  if(!P[rootId])return []
  const dist=new Map([[rootId,0]])
  const q=[rootId]
  while(q.length){
   const id=q.shift(),d=dist.get(id)
   if(d>=maxDist||dist.size>=180)continue
   const p=P[id]
   for(const nb of [...(p.parents||[]),...(p.spouses||[]),...(p.children||[])]){
    if(P[nb]&&!dist.has(nb)&&dist.size<180){dist.set(nb,d+1);q.push(nb)}
   }
  }
  const keep=new Set(dist.keys())
  const map=new Map()
  for(const id of keep){
   const p=P[id]
   const parts=(p.name||'').trim().split(/\s+/)
   const last=parts.length>1?parts.pop():''
   const first=parts.join(' ')||p.name
   const b=p.birth?.match(/\d{4}/)?.[0]||'',d=p.death?.match(/\d{4}/)?.[0]||''
   const yr=b?(d?b+'–'+d:'b. '+b):(d?'d. '+d:'')
   // Preserve unknown sex as '' (genderless) rather than defaulting to Male
   const gender=p.sex==='M'?'M':p.sex==='F'?'F':''
   map.set(id,{
    id,
    data:{
     'first name':first,
     'last name':last,
     birthday:yr,
     avatar:portraits[id]&&media[portraits[id]+'.jpg']?(ARCHIVE.isPublic?'private/images/'+portraits[id]+'.jpg':'private/thumbs/'+portraits[id]+'.jpg.jpg'):'',
     gender
    },
    rels:{parents:[],spouses:[],children:[]}
   })
  }
  // Keep recorded relationships strictly faithful to ARCHIVE.people (no invented spouses)
  for(const id of keep){
   const p=P[id],rec=map.get(id)
   for(const par of (p.parents||[])){
    if(keep.has(par)&&!rec.rels.parents.includes(par)){
     rec.rels.parents.push(par)
     const pr=map.get(par)
     if(!pr.rels.children.includes(id))pr.rels.children.push(id)
    }
   }
   for(const sp of (p.spouses||[])){
    if(keep.has(sp)&&!rec.rels.spouses.includes(sp)){
     rec.rels.spouses.push(sp)
     const sr=map.get(sp)
     if(!sr.rels.spouses.includes(id))sr.rels.spouses.push(id)
    }
   }
   for(const ch of (p.children||[])){
    if(keep.has(ch)&&!rec.rels.children.includes(ch)){
     rec.rels.children.push(ch)
     const cr=map.get(ch)
     if(!cr.rels.parents.includes(id))cr.rels.parents.push(id)
    }
   }
  }
  return [...map.values()]
 }
 window.mountF3Chart=async function(container,infoEl,rootId,onSelect){
  container.innerHTML='<p class="hint" style="padding:24px" role="status">Loading interactive F3 chart…</p>'
  try{
   await window.ensureStyle('vendor/family-chart/family-chart.css')
   if(!window.d3)await window.ensureScript('vendor/d3/d3.min.js')
   if(!window.f3)await window.ensureScript('vendor/family-chart/family-chart.min.js')
  }catch{
   container.innerHTML='<p class="hint" style="padding:24px">Could not load interactive chart library.</p>'
   return null
  }
  if(!container.isConnected||!window.f3)return null
  const data=buildF3Subgraph(rootId,4)
  container.innerHTML='<div class="f3 f3-canvas" id="f3-root"></div>'
  const el=container.querySelector('#f3-root')
  const chart=window.f3.createChart(el,data)
   .setTransitionTime(500)
   .setCardXSpacing(250)
   .setCardYSpacing(145)
   .setSingleParentEmptyCard(false)
  const card=chart.setCardHtml()
   .setCardDisplay([['first name','last name'],['birthday']])
   .setMiniTree(true)
   .setStyle('imageCircle')
   .setOnCardClick((e,d)=>{
    const pid=d?.data?.id
    if(!pid||!P[pid])return
    chart.updateMainId(pid)
    chart.updateTree({initial:false})
    if(onSelect)onSelect(pid)
   })
  chart.updateMainId(rootId)
  chart.updateTree({initial:true,tree_position:'main_to_middle'})
  if(onSelect)onSelect(rootId)
  return {chart,card,count:data.length}
 }
})()
