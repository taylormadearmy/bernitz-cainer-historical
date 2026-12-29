// Interactive Ancestor Fan Chart with certainty hatching (inspired by ourfamily.md, MIT)
;(()=>{
 const REVIEW_IDS=new Set(['solk','leahk','harrisg','doragold','abramt','marksg','josephgil','leahprice','harrypc','rebeccahpc'])
 const isUncertain=p=>{
  if(!p)return false
  if((p.name||'').includes('?')||p.uncertain||REVIEW_IDS.has(p.id)||(typeof flagged!=='undefined'&&Array.isArray(flagged)&&flagged.includes(p.id)))return true
  const task=(typeof ARCHIVE!=='undefined'&&ARCHIVE.queue?.[p.id]?.[1]||'').toLowerCase()
  if(/\b(confirm|verify|provisional|possible|candidate|compare)\b/.test(task))return true
  const n=(p.note||'').toLowerCase()
  return /\b(proposed|unverified|uncertain|tentative|candidate|possible match|under review|provisional)\b/.test(n)
 }
 const years=p=>{
  const b=p?.birth?.match(/\d{4}/)?.[0]||'',d=p?.death?.match(/\d{4}/)?.[0]||''
  return b?(d?b+'–'+d:'b. '+b):(d?'d. '+d:'')
 }
 const shortName=name=>{
  const clean=String(name||'').replace(/\s*\([^)]*\)/g,'').trim()
  return clean.length>22?clean.slice(0,21)+'…':clean
 }
 const polar=(cx,cy,r,deg)=>{
  const rad=(deg-90)*Math.PI/180
  return [cx+r*Math.cos(rad),cy+r*Math.sin(rad)]
 }
 const wedgePath=(cx,cy,r0,r1,a0,a1)=>{
  const [x0,y0]=polar(cx,cy,r1,a0),[x1,y1]=polar(cx,cy,r1,a1)
  const [x2,y2]=polar(cx,cy,r0,a1),[x3,y3]=polar(cx,cy,r0,a0)
  const large=a1-a0>180?1:0
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r1} ${r1} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)} A${r0} ${r0} 0 ${large} 0 ${x3.toFixed(1)} ${y3.toFixed(1)} Z`
 }
 const textArc=(cx,cy,r,a0,a1,flip)=>{
  const [x0,y0]=polar(cx,cy,r,flip?a1:a0),[x1,y1]=polar(cx,cy,r,flip?a0:a1)
  const large=a1-a0>180?1:0,sweep=flip?0:1
  return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)}`
 }
 function buildSlots(rootId,maxGen){
  // Binary Ahnentafel slots: 1 = root, 2n = paternal slot, 2n+1 = maternal slot
  const slots=new Map([[1,{ahn:1,id:rootId,gen:0}]])
  for(let g=0;g<maxGen;g++){
   const start=1<<g,end=1<<(g+1)
   for(let a=start;a<end;a++){
    const cur=slots.get(a)
    if(!cur||!P[cur.id])continue
    const pars=(P[cur.id].parents||[]).filter(id=>P[id])
    if(pars.length===1){
     const only=pars[0]
     // Place a sole recorded mother in the maternal slot (2a+1) and father/unknown in 2a
     slots.set(P[only].sex==='F'?a*2+1:a*2,{ahn:P[only].sex==='F'?a*2+1:a*2,id:only,gen:g+1})
    }else if(pars.length>=2){
     const ordered=pars.slice(0,2)
     if(P[ordered[0]]?.sex==='F'&&P[ordered[1]]?.sex==='M')ordered.reverse()
     slots.set(a*2,{ahn:a*2,id:ordered[0],gen:g+1})
     slots.set(a*2+1,{ahn:a*2+1,id:ordered[1],gen:g+1})
    }
   }
  }
  return slots
 }
 function setup(rootId){
  const host=$('.fan-wrap')
  if(!host)return
  const svgBox=host.querySelector('.fan-svg-box')
  const info=host.querySelector('.fan-info')
  const genSel=host.querySelector('.fan-gens')
  const zoomOut=host.querySelector('.fan-z-out'),zoomIn=host.querySelector('.fan-z-in'),zoomFit=host.querySelector('.fan-z-fit'),zoomVal=host.querySelector('.fan-z-val')
  let maxGen=window.innerWidth<680?3:4,scale=1
  if(genSel)genSel.value=String(maxGen)
  let selectedAhn=1,slots=new Map()

  const applyScale=()=>{
   const svg=svgBox.querySelector('.fan-svg')
   if(svg){svg.style.width=(scale*100)+'%';svg.style.maxHeight=scale>1?'none':''}
   if(zoomVal)zoomVal.textContent=Math.round(scale*100)+'%'
  }
  if(zoomIn)zoomIn.onclick=()=>{scale=Math.min(2.4,+(scale+0.3).toFixed(2));applyScale()}
  if(zoomOut)zoomOut.onclick=()=>{scale=Math.max(1,+(scale-0.3).toFixed(2));applyScale()}
  if(zoomFit)zoomFit.onclick=()=>{scale=1;applyScale();svgBox.scrollLeft=0}

  const chainOf=ahn=>{
   const s=new Set()
   for(let a=ahn;a>=1;a=Math.floor(a/2))s.add(a)
   return s
  }
  const applyHighlight=(ahn,cls)=>{
   const chain=ahn?chainOf(ahn):new Set()
   svgBox.querySelectorAll('[data-ahn]').forEach(el=>{
    const a=+el.dataset.ahn
    el.classList.toggle(cls,chain.has(a))
   })
   svgBox.classList.toggle('fan-has-hover',cls==='fan-hover'&&!!ahn)
  }
  function showInfo(ahn){
   selectedAhn=ahn
   const slot=slots.get(ahn)
   if(!slot||!P[slot.id])return
   const p=P[slot.id],unc=isUncertain(p),rawV=window.getVisitor?.()||'kevin',me=P[rawV]?rawV:rootId
   const rel=window.visitorRelation?window.visitorRelation(p.id,me):''
   const deeper=(p.parents||[]).filter(x=>P[x]).length
   applyHighlight(ahn,'fan-lit')
   const hasFace=typeof portraits!=='undefined'&&typeof media!=='undefined'&&portraits[p.id]&&media[portraits[p.id]+'.jpg']
   info.innerHTML=`<div class="fan-card">
    <div class="fan-card-head">
     ${hasFace?thumb(portraits[p.id]+'.jpg'):'<i>'+esc(p.name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''))+'</i>'}
     <div>
      <div class="label">${esc(rel||'Ancestor')}${years(p)?' · '+esc(years(p)):''}${unc?' · Under review':''}</div>
      <strong>${esc(p.name)}</strong>
     </div>
    </div>
    <div class="chips">
     ${href('tree/'+p.id,'Open profile ↗','chip')}
     ${p.id!==rootId?href('fan/'+p.id,'Re-centre fan here'+(deeper?' ('+deeper+' parents)':''),'chip'):''}
     ${href('universe/'+p.id,'Branch tree','chip')}
     ${p.id!==me?href('relations/'+me+'/'+p.id,'How we connect','chip'):''}
    </div>
    ${p.note?'<p class="fan-note">'+esc(p.note.slice(0,220))+(p.note.length>220?'…':'')+'</p>':''}
   </div>`
  }
  function activateWedge(ahn,pid){
   if(selectedAhn===ahn&&pid&&pid!==rootId){location.hash='fan/'+pid;return}
   showInfo(ahn)
  }
  function draw(){
   slots=buildSlots(rootId,maxGen)
   const cx=420,cy=415,innerR=84,ringW=maxGen<=3?88:maxGen===4?72:maxGen===5?60:51
   const totalR=innerR+maxGen*ringW+18
   const span=240,startA=-120
   let defs=`<defs>
    <pattern id="fan-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
     <line x1="0" y1="0" x2="0" y2="8" stroke="#8a5a18" stroke-width="2.2" stroke-opacity="0.38"/>
    </pattern>`
   let wedges=''
   const rp=P[rootId],rUnc=isUncertain(rp)
   wedges+=`<g class="fan-wedge fan-root${rUnc?' fan-uncertain':''}" data-ahn="1" data-id="${esc(rootId)}" tabindex="0" role="button" aria-label="${esc(rp.name)} (centre)">
    <circle cx="${cx}" cy="${cy}" r="${innerR-3}"/>
    ${rUnc?`<circle cx="${cx}" cy="${cy}" r="${innerR-3}" fill="url(#fan-hatch)" class="fan-hatch-overlay"/>`:''}
    <text x="${cx}" y="${cy-6}" text-anchor="middle" class="fan-root-name">${esc(shortName(rp.name))}</text>
    <text x="${cx}" y="${cy+15}" text-anchor="middle" class="fan-root-yr">${esc(years(rp)||'Centre')}</text>
   </g>`
   let count=1,uncertainCount=rUnc?1:0
   for(let g=1;g<=maxGen;g++){
    const total=1<<g,step=span/total
    const r0=innerR+(g-1)*ringW+3,r1=innerR+g*ringW-2,rm=(r0+r1)/2
    for(let idx=0;idx<total;idx++){
     const ahn=total+idx
     const a0=startA+idx*step+0.35,a1=startA+(idx+1)*step-0.35
     const slot=slots.get(ahn)
     if(!slot){
      wedges+=`<path class="fan-empty" d="${wedgePath(cx,cy,r0,r1,a0,a1)}"/>`
      continue
     }
     count++
     const p=P[slot.id],unc=isUncertain(p)
     if(unc)uncertainCount++
     const sx=p.sex==='M'?'fan-m':p.sex==='F'?'fan-f':'fan-u'
     const midA=(a0+a1)/2
     const dPath=wedgePath(cx,cy,r0,r1,a0,a1)
     const arcLen=(a1-a0)*Math.PI/180*rm
     const hasParents=(p.parents||[]).some(x=>P[x])
     const radial=g>=4&&arcLen<68
     let textMarkup=''
     if(radial){
      const [tx,ty]=polar(cx,cy,rm,midA)
      const rot=midA>=0?midA-90:midA+90
      const nm=shortName(p.name)
      const cap=nm.length>14?nm.slice(0,13)+'…':nm
      textMarkup=`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" transform="rotate(${rot.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)})" text-anchor="middle" dominant-baseline="central" class="fan-lbl fan-lbl-sm">${esc(cap)}</text>`
     }else{
      const aid='farc-'+ahn
      defs+=`<path id="${aid}" d="${textArc(cx,cy,rm-4,a0,a1,false)}"/>`
      const maxChars=Math.max(8,Math.floor(arcLen/7.4))
      const raw=shortName(p.name)
      const cap=raw.length>maxChars?raw.slice(0,maxChars-1)+'…':raw
      const yr=years(p)
      const yid='fyr-'+ahn
      if(yr&&g<=3)defs+=`<path id="${yid}" d="${textArc(cx,cy,rm+14,a0,a1,false)}"/>`
      textMarkup=`<text class="fan-lbl"><textPath href="#${aid}" startOffset="50%" text-anchor="middle">${esc(cap)}</textPath></text>`+
       (yr&&g<=3?`<text class="fan-yr"><textPath href="#${yid}" startOffset="50%" text-anchor="middle">${esc(yr)}</textPath></text>`:'')
     }
     wedges+=`<g class="fan-wedge ${sx}${unc?' fan-uncertain':''}${g===maxGen&&hasParents?' fan-has-more':''}" data-ahn="${ahn}" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}${years(p)?' ('+years(p)+')':''}${unc?' — proposed or under review':''}">
      <path class="fan-cell" d="${dPath}"/>
      ${unc?`<path class="fan-hatch-overlay" d="${dPath}" fill="url(#fan-hatch)"/>`:''}
      ${textMarkup}
     </g>`
    }
   }
   defs+='</defs>'
   const vbTop=cy-totalR-10,vbH=totalR+innerR+86
   svgBox.innerHTML=`<svg class="fan-svg" viewBox="0 ${vbTop.toFixed(0)} 840 ${vbH.toFixed(0)}" role="img" aria-label="Ancestor fan chart for ${esc(rp.name)}">${defs}${wedges}</svg>`
   applyScale()
   host.querySelector('.fan-stat').textContent=count+' people across '+maxGen+' ancestor generation'+(maxGen>1?'s':'')+(uncertainCount?' · '+uncertainCount+' hatched (under review)':'')
   svgBox.querySelectorAll('.fan-wedge').forEach(g=>{
    const a=+g.dataset.ahn,pid=g.dataset.id
    g.onclick=()=>activateWedge(a,pid)
    g.onpointerenter=e=>{if(e.pointerType==='mouse')applyHighlight(a,'fan-hover')}
    g.onpointerleave=()=>applyHighlight(0,'fan-hover')
    g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activateWedge(a,pid)}}
   })
   showInfo(1)
  }
  if(genSel)genSel.onchange=()=>{maxGen=+genSel.value;draw()}
  draw()
 }
 window.ancestorFan=id=>{
  const defRoot=typeof familyRoot!=='undefined'?familyRoot:'lee'
  const rawV=window.getVisitor?.()||defRoot
  const k=id&&P[id]?id:(P[rawV]?rawV:(P[defRoot]?defRoot:Object.keys(P)[0]))
  const hasF3=typeof window.mountF3Chart==='function'
  queueMicrotask(()=>setup(k))
  return (window.treeNav?window.treeNav('fan',k):'')+
   `<div class="fan-wrap">
    <div class="row">${heading('Ancestor fan · Centred on '+esc(P[k].name),'Ancestor fan')}<button type="button" class="btn" data-directory>${icon('search')}Switch person</button></div>
    <div class="tree-mode-switch" role="group" aria-label="Tree layout">
     ${href('universe/'+k,'Branch tree','chip')}
     ${hasF3?href('universe/'+k+'?mode=f3','Interactive F3','chip'):''}
     <span class="chip active" aria-current="page">Ancestor fan</span>
    </div>
    <div class="fan-tools">
     <label>Generations <select class="fan-gens" aria-label="Ancestor generations"><option value="3">3 generations (mobile)</option><option value="4" selected>4 generations</option><option value="5">5 generations</option><option value="6">6 generations</option></select></label>
     <span class="fan-zoom" role="group" aria-label="Zoom fan chart"><button type="button" class="fan-z-out" aria-label="Zoom out">−</button><output class="fan-z-val">100%</output><button type="button" class="fan-z-in" aria-label="Zoom in">+</button><button type="button" class="fan-z-fit">Fit</button></span>
     <span class="fan-stat" role="status"></span>
    </div>
    <div class="fan-svg-box"></div>
    <div class="fan-info" aria-live="polite"></div>
    <div class="whole-legend">
     <span><i class="leg-sw leg-m"></i> Male</span>
     <span><i class="leg-sw leg-f"></i> Female</span>
     <span><i class="leg-sw fan-leg-hatch"></i> Proposed / under review (hatched)</span>
     <span>Tap a wedge to inspect · tap again to re-centre deeper</span>
    </div>
   </div>`
 }
})()
