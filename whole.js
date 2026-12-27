;(()=>{
 const CARD_W=186, CARD_H=62, SPOUSE_GAP=16, UNIT_GAP=36, ROW_H=146, PAD_X=120, PAD_Y=90
 const yearOf=s=>{const m=String(s||'').match(/\d{4}/);return m?+m[0]:null}
 const lifeDates=p=>{
  const b=yearOf(p.birth),d=yearOf(p.death)
  if(b&&d)return b+'–'+d
  if(b)return 'b. '+b
  if(d)return 'd. '+d
  return ''
 }
 const isProvisional=p=>{
  if(typeof flagged!=='undefined'&&Array.isArray(flagged)&&flagged.includes(p.id))return true
  return /\?|\bprovisional\b|\bpossible\b|\bcandidate\b/i.test(p.note||'')
 }
 const sexOf=p=>p.sex==='M'?'M':p.sex==='F'?'F':'U'

 function buildWholeLayout(peopleList){
  const byId=new Map(peopleList.map(p=>[p.id,p]))
  const ids=peopleList.map(p=>p.id)
  if(!ids.length)return {nodes:[],nodeMap:new Map(),couples:[],edges:[],genBands:[],bounds:{x:0,y:0,w:800,h:500},mainCount:0,compCount:0}

  // 1. Find connected components (largest first)
  const compOf=new Map(), comps=[]
  for(const id of ids){
   if(compOf.has(id))continue
   const q=[id], comp=[]
   compOf.set(id,comps.length)
   for(let i=0;i<q.length;i++){
    const k=q[i], p=byId.get(k)
    comp.push(k)
    for(const n of [...p.parents,...p.children,...p.spouses]){
     if(byId.has(n)&&!compOf.has(n)){compOf.set(n,comps.length);q.push(n)}
    }
   }
   comps.push(comp)
  }
  comps.sort((a,b)=>b.length-a.length)

  // 2. Assign consistent generations per component (parents above children, spouses on same row)
  const gen=new Map()
  for(const comp of comps){
   const seed=comp.includes('lee')?'lee':comp.includes('charles')?'charles':comp[0]
   gen.set(seed,0)
   const q=[seed]
   for(let i=0;i<q.length;i++){
    const k=q[i], g=gen.get(k), p=byId.get(k)
    for(const n of p.parents)if(byId.has(n)&&!gen.has(n)){gen.set(n,g-1);q.push(n)}
    for(const n of p.children)if(byId.has(n)&&!gen.has(n)){gen.set(n,g+1);q.push(n)}
    for(const n of p.spouses)if(byId.has(n)&&!gen.has(n)){gen.set(n,g);q.push(n)}
   }
   // Topological push-down so every child sits strictly below both parents
   for(let pass=0;pass<6;pass++){
    let changed=false
    for(const k of comp){
     const p=byId.get(k)
     let g=gen.get(k)
     for(const par of p.parents){
      if(byId.has(par)&&gen.get(par)>=g){g=gen.get(par)+1;changed=true}
     }
     if(g!==gen.get(k))gen.set(k,g)
    }
    if(!changed)break
   }
   // Align spouses without parents to their partner's generation
   for(const k of comp){
    const p=byId.get(k)
    if(!p.parents.some(par=>byId.has(par))&&p.spouses.length){
     const sp=p.spouses.find(s=>byId.has(s)&&byId.get(s).parents.some(par=>byId.has(par)))
     if(sp)gen.set(k,gen.get(sp))
    }
   }
   const minG=Math.min(...comp.map(k=>gen.get(k)))
   for(const k of comp)gen.set(k,gen.get(k)-minG)
  }

  // 3. Lay out each component horizontally by generation bands, pairing spouses into units
  const nodeMap=new Map(), couples=[], edges=[], genBands=[]
  let compOffsetX=0, globalMaxGen=0

  for(let ci=0;ci<comps.length;ci++){
   const comp=comps[ci]
   const maxG=Math.max(...comp.map(k=>gen.get(k)))
   if(maxG>globalMaxGen)globalMaxGen=maxG
   const rows=Array.from({length:maxG+1},()=>[])
   for(const k of comp)rows[gen.get(k)].push(k)

   // Build family units per row (pair spouses on same generation row)
   const rowUnits=rows.map(row=>{
    const inRow=new Set(row), used=new Set(), units=[]
    const sorted=[...row].sort((a,b)=>(yearOf(byId.get(a).birth)||9999)-(yearOf(byId.get(b).birth)||9999)||byId.get(a).name.localeCompare(byId.get(b).name))
    for(const k of sorted){
     if(used.has(k))continue
     used.add(k)
     const members=[k]
     for(const sp of byId.get(k).spouses){
      if(inRow.has(sp)&&!used.has(sp)){used.add(sp);members.push(sp)}
     }
     // Order couple M left / F right when two partners, matching classic pedigree convention
     if(members.length===2&&byId.get(members[0]).sex==='F'&&byId.get(members[1]).sex==='M')members.reverse()
     units.push({members,x:0,w:members.length*CARD_W+(members.length-1)*SPOUSE_GAP})
    }
    return units
   })

   // Initial x placement centered per row
   const pos=new Map()
   const placeRow=(units,y)=>{
    let cur=0
    for(const u of units){u.x=cur+u.w/2;cur+=u.w+UNIT_GAP}
    const shift=cur>0?(cur-UNIT_GAP)/2:0
    for(const u of units){
     u.x-=shift
     let mx=u.x-u.w/2+CARD_W/2
     for(const m of u.members){pos.set(m,{x:mx,y});mx+=CARD_W+SPOUSE_GAP}
    }
   }
   for(let r=0;r<=maxG;r++)placeRow(rowUnits[r],r*ROW_H)

   // 4 barycenter passes (top-down & bottom-up) to minimize edge crossings
   for(let pass=0;pass<4;pass++){
    for(let r=1;r<=maxG;r++){
     for(const u of rowUnits[r]){
      const xs=[]
      for(const m of u.members)for(const par of byId.get(m).parents)if(pos.has(par))xs.push(pos.get(par).x)
      u.score=xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:u.x
     }
     rowUnits[r].sort((a,b)=>a.score-b.score)
     placeRow(rowUnits[r],r*ROW_H)
    }
    for(let r=maxG-1;r>=0;r--){
     for(const u of rowUnits[r]){
      const xs=[]
      for(const m of u.members)for(const ch of byId.get(m).children)if(pos.has(ch))xs.push(pos.get(ch).x)
      u.score=xs.length?xs.reduce((a,b)=>a+b,0)/xs.length:u.x
     }
     rowUnits[r].sort((a,b)=>a.score-b.score)
     placeRow(rowUnits[r],r*ROW_H)
    }
   }

   // Shift component cleanly right of previous component
   const xs=[...pos.values()].map(v=>v.x)
   const minX=Math.min(...xs)-CARD_W/2, maxX=Math.max(...xs)+CARD_W/2
   const shiftX=compOffsetX-minX
   compOffsetX+=maxX-minX+180

   for(const [k,v] of pos){
    const p=byId.get(k)
    nodeMap.set(k,{id:k,p,x:v.x+shiftX,y:v.y,gen:gen.get(k),sex:sexOf(p),dates:lifeDates(p),prov:isProvisional(p),comp:ci})
   }
   // Record partnership bars
   const seenPair=new Set()
   for(const k of comp){
    for(const sp of byId.get(k).spouses){
     if(!nodeMap.has(sp))continue
     const key=k<sp?k+'|'+sp:sp+'|'+k
     if(seenPair.has(key))continue
     seenPair.add(key)
     const a=nodeMap.get(k),b=nodeMap.get(sp)
     couples.push({a,b,sameRow:a.gen===b.gen,prov:a.prov||b.prov})
    }
   }
   // Record parent -> child descent connectors
   for(const k of comp){
    const child=nodeMap.get(k)
    const pars=byId.get(k).parents.filter(par=>nodeMap.has(par)).map(par=>nodeMap.get(par))
    if(!pars.length)continue
    if(pars.length===2&&pars[0].gen===pars[1].gen){
     edges.push({fromX:(pars[0].x+pars[1].x)/2,fromY:pars[0].y,to:child,parents:[pars[0].id,pars[1].id],prov:child.prov||pars[0].prov||pars[1].prov})
    }else{
     for(const par of pars){
      edges.push({fromX:par.x,fromY:par.y+CARD_H/2,to:child,parents:[par.id],prov:child.prov||par.prov})
     }
    }
   }
  }

  const nodes=[...nodeMap.values()]
  const allX=nodes.map(n=>n.x), allY=nodes.map(n=>n.y)
  const bounds={
   x:Math.min(...allX)-CARD_W/2-PAD_X,
   y:Math.min(...allY)-CARD_H/2-PAD_Y,
   w:Math.max(...allX)-Math.min(...allX)+CARD_W+PAD_X*2,
   h:Math.max(...allY)-Math.min(...allY)+CARD_H+PAD_Y*2
  }
  for(let g=0;g<=globalMaxGen;g++){
   const rowNodes=nodes.filter(n=>n.gen===g)
   const yrs=rowNodes.map(n=>yearOf(n.p.birth)).filter(Boolean).sort((a,b)=>a-b)
   const med=yrs.length?yrs[Math.floor(yrs.length/2)]:null
   genBands.push({gen:g,y:g*ROW_H,count:rowNodes.length,label:'Gen '+(g+1)+(med?' · c. '+med:'')})
  }
  return {nodes,nodeMap,couples,edges,genBands,bounds,mainCount:comps[0]?.length||0,compCount:comps.length}
 }

 function lineageSet(id,nodeMap){
  const anc=new Set([id]), desc=new Set([id]), sp=new Set()
  const q1=[id]
  for(let i=0;i<q1.length;i++){
   const n=nodeMap.get(q1[i]);if(!n)continue
   for(const par of n.p.parents)if(nodeMap.has(par)&&!anc.has(par)){anc.add(par);q1.push(par)}
  }
  const q2=[id]
  for(let i=0;i<q2.length;i++){
   const n=nodeMap.get(q2[i]);if(!n)continue
   for(const ch of n.p.children)if(nodeMap.has(ch)&&!desc.has(ch)){desc.add(ch);q2.push(ch)}
  }
  const sel=nodeMap.get(id)
  if(sel)for(const s of sel.p.spouses)if(nodeMap.has(s))sp.add(s)
  return new Set([...anc,...desc,...sp])
 }

 function rrect(ctx,x,y,w,h,r){
  r=Math.min(r,w/2,h/2)
  ctx.beginPath()
  ctx.moveTo(x+r,y)
  ctx.arcTo(x+w,y,x+w,y+h,r)
  ctx.arcTo(x+w,y+h,x,y+h,r)
  ctx.arcTo(x,y+h,x,y,r)
  ctx.arcTo(x,y,x+w,y,r)
  ctx.closePath()
 }

 function setupWhole(initialId){
  const rootEl=$('.whole')
  if(!rootEl)return
  const find=s=>rootEl.querySelector(s)
  const stage=find('.whole-stage'), canvas=find('.whole-stage canvas'), mini=find('.whole-mini canvas'), info=find('.whole-info')
  const ctx=canvas.getContext('2d'), mctx=mini.getContext('2d')
  const layout=buildWholeLayout(all)
  const {nodes,nodeMap,couples,edges,genBands,bounds}=layout
  let selectedId=nodeMap.has(initialId)?initialId:(nodeMap.has(familyRoot)?familyRoot:nodes[0]?.id)
  let lit=selectedId?lineageSet(selectedId,nodeMap):new Set()
  let onlyLit=false
  let z=0.25, tx=0, ty=0
  let hovered=null
  const pointers=new Map()
  let dragged=false, travel=0, pinchDist=0

  function fitScale(){
   return Math.min(1,Math.max(0.03,Math.min(stage.clientWidth/bounds.w,stage.clientHeight/bounds.h)))
  }
  function centreOn(wx,wy,scale=z){
   z=Math.max(Math.min(0.03,fitScale()*0.8),Math.min(1.6,scale))
   tx=stage.clientWidth/2-wx*z
   ty=stage.clientHeight/2-wy*z
   draw()
  }
  function fitAll(){
   centreOn(bounds.x+bounds.w/2,bounds.y+bounds.h/2,fitScale()*0.96)
  }
  function zoomAt(factor,px=stage.clientWidth/2,py=stage.clientHeight/2){
   const nz=Math.max(Math.min(0.03,fitScale()*0.8),Math.min(1.6,z*factor))
   tx=px-(px-tx)*nz/z;ty=py-(py-ty)*nz/z;z=nz
   draw()
  }

  function updateInfo(){
   const n=nodeMap.get(selectedId)
   if(!n){info.innerHTML='';return}
   const me=window.getVisitor?.()||familyRoot
   const rel=window.visitorRelation?window.visitorRelation(n.id,me):''
   const sexLabel=n.sex==='M'?'Male (□)':n.sex==='F'?'Female (○)':'Unrecorded (◇)'
   info.innerHTML='<div class="whole-who"><span class="whole-badge sex-'+n.sex+'">'+(n.sex==='M'?'□':n.sex==='F'?'○':'◇')+'</span><div><strong>'+esc(n.p.name)+(n.prov?' <sup title="Provisional or under review">?</sup>':'')+'</strong><small>'+[rel,n.dates,sexLabel,'Gen '+(n.gen+1)].filter(Boolean).join(' · ')+'</small></div></div>'+
    '<div class="chips">'+href('tree/'+n.id,'Open profile ↗','chip')+'<button type="button" class="chip" data-pick-visitor-id="'+esc(n.id)+'">Start from '+esc(n.p.name.split(' ')[0])+'</button>'+href('universe/'+n.id,'Branch explorer','chip')+(n.id!==me?href('relations/'+me+'/'+n.id,'How we connect','chip'):'')+'</div>'
  }

  function selectPerson(id,fly=false){
   if(!nodeMap.has(id))return
   selectedId=id
   lit=lineageSet(id,nodeMap)
   updateInfo()
   try{history.replaceState(null,'','#whole/'+id)}catch{}
   if(fly){
    const n=nodeMap.get(id)
    centreOn(n.x,n.y,Math.max(z,0.78))
   }else draw()
  }

  function resize(){
   const dpr=Math.min(window.devicePixelRatio||1,2)
   canvas.width=Math.max(1,Math.floor(stage.clientWidth*dpr))
   canvas.height=Math.max(1,Math.floor(stage.clientHeight*dpr))
   ctx.setTransform(dpr,0,0,dpr,0,0)
   const mw=mini.parentElement.clientWidth, mh=mini.parentElement.clientHeight
   mini.width=Math.max(1,Math.floor(mw*dpr))
   mini.height=Math.max(1,Math.floor(mh*dpr))
   mctx.setTransform(dpr,0,0,dpr,0,0)
   draw()
  }

  function drawMini(){
   const mw=mini.parentElement.clientWidth, mh=mini.parentElement.clientHeight
   mctx.clearRect(0,0,mw,mh)
   const ms=Math.min(mw/bounds.w,mh/bounds.h)
   const ox=(mw-bounds.w*ms)/2-bounds.x*ms, oy=(mh-bounds.h*ms)/2-bounds.y*ms
   for(const n of nodes){
    const isL=lit.has(n.id)
    mctx.fillStyle=n.id===selectedId?'#c87b1e':isL?'#b37722':n.sex==='F'?'#9c4e3288':'#1f4a4088'
    mctx.fillRect(n.x*ms+ox-1.2,n.y*ms+oy-1.2,isL?3.2:2.2,isL?3.2:2.2)
   }
   // Viewport rectangle
   const vx=(-tx/z)*ms+ox, vy=(-ty/z)*ms+oy
   const vw=(stage.clientWidth/z)*ms, vh=(stage.clientHeight/z)*ms
   mctx.fillStyle='rgba(200,139,51,0.18)'
   mctx.strokeStyle='#915519'
   mctx.lineWidth=1.4
   mctx.fillRect(vx,vy,vw,vh)
   mctx.strokeRect(vx,vy,vw,vh)
  }

  function draw(){
   const cw=stage.clientWidth, ch=stage.clientHeight
   ctx.clearRect(0,0,cw,ch)
   ctx.fillStyle='#ebeede'
   ctx.fillRect(0,0,cw,ch)

   const minWX=-tx/z-CARD_W, maxWX=(cw-tx)/z+CARD_W
   const minWY=-ty/z-ROW_H, maxWY=(ch-ty)/z+ROW_H

   ctx.save()
   ctx.translate(tx,ty)
   ctx.scale(z,z)

   // Generation horizontal guides
   for(const b of genBands){
    if(b.y<minWY||b.y>maxWY)continue
    ctx.strokeStyle='rgba(31,74,64,0.09)'
    ctx.lineWidth=Math.max(1,1/z)
    ctx.beginPath()
    ctx.moveTo(bounds.x,b.y)
    ctx.lineTo(bounds.x+bounds.w,b.y)
    ctx.stroke()
   }

   // Descent connectors
   for(const e of edges){
    const isL=lit.has(e.to.id)&&e.parents.some(p=>lit.has(p))
    if(onlyLit&&!isL)continue
    const y1=e.fromY, y2=e.to.y-CARD_H/2
    if(Math.max(e.fromX,e.to.x)<minWX||Math.min(e.fromX,e.to.x)>maxWX||Math.max(y1,y2)<minWY||Math.min(y1,y2)>maxWY)continue
    const midY=y1+(y2-y1)*0.55
    ctx.save()
    ctx.strokeStyle=isL?'#b87c24':'rgba(95,120,104,0.42)'
    ctx.lineWidth=isL?Math.max(2.6,2.2/z):Math.max(1.2,0.9/z)
    if(e.prov)ctx.setLineDash([7,5])
    ctx.beginPath()
    ctx.moveTo(e.fromX,y1)
    ctx.lineTo(e.fromX,midY)
    ctx.lineTo(e.to.x,midY)
    ctx.lineTo(e.to.x,y2)
    ctx.stroke()
    ctx.restore()
   }

   // Partnership double horizontal bars
   for(const c of couples){
    const isL=lit.has(c.a.id)&&lit.has(c.b.id)
    if(onlyLit&&!isL)continue
    const x1=Math.min(c.a.x,c.b.x), x2=Math.max(c.a.x,c.b.x)
    if(x2<minWX||x1>maxWX||Math.max(c.a.y,c.b.y)<minWY||Math.min(c.a.y,c.b.y)>maxWY)continue
    ctx.save()
    ctx.strokeStyle=isL?'#c28122':'rgba(184,130,44,0.65)'
    ctx.lineWidth=isL?2.6:1.6
    if(c.sameRow){
     ctx.beginPath()
     ctx.moveTo(x1+CARD_W/2,c.a.y-2.5);ctx.lineTo(x2-CARD_W/2,c.b.y-2.5)
     ctx.moveTo(x1+CARD_W/2,c.a.y+2.5);ctx.lineTo(x2-CARD_W/2,c.b.y+2.5)
     ctx.stroke()
    }else{
     ctx.setLineDash([4,4])
     ctx.beginPath();ctx.moveTo(c.a.x,c.a.y);ctx.lineTo(c.b.x,c.b.y);ctx.stroke()
    }
    ctx.restore()
   }

   // Person cards (standard genealogical shape & colour cues)
   const showText=z>=0.34
   const showMeta=z>=0.52
   for(const n of nodes){
    if(n.x<minWX||n.x>maxWX||n.y<minWY||n.y>maxWY)continue
    const isSel=n.id===selectedId, isHov=n.id===hovered, isL=lit.has(n.id)
    if(onlyLit&&!isL)continue
    const x=n.x-CARD_W/2, y=n.y-CARD_H/2
    const rad=n.sex==='F'?22:n.sex==='M'?4:10
    ctx.save()
    if(!isL&&!onlyLit&&lit.size>1)ctx.globalAlpha=0.45
    rrect(ctx,x,y,CARD_W,CARD_H,rad)
    ctx.fillStyle=isSel?'#15392e':n.sex==='F'?'#fffaf5':n.sex==='M'?'#fbfdf9':'#f8f7f2'
    ctx.fill()
    ctx.lineWidth=isSel||isHov?3.5:isL?2.4:1.6
    ctx.strokeStyle=isSel||isHov?'#d49231':n.sex==='F'?'#9c4e32':n.sex==='M'?'#1f4a40':'#7e7a70'
    if(n.sex==='U'||n.prov)ctx.setLineDash([6,4])
    ctx.stroke()
    ctx.setLineDash([])
    // Left sex bar when zoomed in
    if(!isSel&&z>=0.18){
     ctx.fillStyle=n.sex==='F'?'#9c4e32':n.sex==='M'?'#1f4a40':'#7e7a70'
     ctx.fillRect(x+4,y+10,4,CARD_H-20)
    }
    if(showText){
     ctx.fillStyle=isSel?'#fffef9':'#152f28'
     ctx.font='700 13.5px Georgia,serif'
     ctx.textBaseline='middle'
     let label=n.p.name+(n.prov?' ?':'')
     if(label.length>22)label=label.slice(0,21)+'…'
     ctx.fillText(label,x+14,showMeta&&n.dates?y+22:y+CARD_H/2)
     if(showMeta&&n.dates){
      ctx.fillStyle=isSel?'#e5d9b8':'#5c6760'
      ctx.font='11.5px system-ui,sans-serif'
      ctx.fillText(n.dates,x+14,y+43)
     }
    }
    ctx.restore()
   }
   ctx.restore()

   // Generation labels pinned cleanly on left edge (only when row spacing avoids pill overlap)
   if(ROW_H*z>=26){
    ctx.save()
    ctx.font='600 11px system-ui,sans-serif'
    for(const b of genBands){
     const sy=b.y*z+ty
     if(sy<18||sy>ch-18)continue
     const txt=b.label
     const tw=ctx.measureText(txt).width+14
     rrect(ctx,10,sy-11,tw,22,11)
     ctx.fillStyle='rgba(255,254,249,0.88)'
     ctx.fill()
     ctx.strokeStyle='rgba(31,74,64,0.22)'
     ctx.lineWidth=1
     ctx.stroke()
     ctx.fillStyle='#2b473d'
     ctx.textBaseline='middle'
     ctx.fillText(txt,17,sy)
    }
    ctx.restore()
   }

   find('output').textContent=Math.round(z*100)+'%'
   drawMini()
  }

  function hitTest(clientX,clientY){
   const r=canvas.getBoundingClientRect()
   const wx=(clientX-r.left-tx)/z, wy=(clientY-r.top-ty)/z
   for(let i=nodes.length-1;i>=0;i--){
    const n=nodes[i]
    if(onlyLit&&!lit.has(n.id))continue
    if(Math.abs(wx-n.x)<=CARD_W/2+4&&Math.abs(wy-n.y)<=CARD_H/2+4)return n.id
   }
   return null
  }

  const dist=()=>{const [a,b]=pointers.values();return b?Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY):0}
  const midPt=()=>{const [a,b]=pointers.values();return b?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}:null}
  let pinchMid=null, wasPinch=false
  stage.onpointerdown=e=>{
   if(e.pointerType==='mouse'&&e.button!==0)return
   if(!pointers.size){dragged=false;travel=0;wasPinch=false}
   pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY})
   if(pointers.size===2){pinchDist=dist();pinchMid=midPt();wasPinch=true;dragged=true}
   try{stage.setPointerCapture(e.pointerId)}catch{}
  }
  stage.onpointermove=e=>{
   const prev=pointers.get(e.pointerId)
   if(!prev){
    if(e.pointerType==='mouse'){
     const h=hitTest(e.clientX,e.clientY)
     if(h!==hovered){hovered=h;stage.style.cursor=h?'pointer':'grab';draw()}
    }
    return
   }
   pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY})
   if(pointers.size===2){
    const r=canvas.getBoundingClientRect(), d=dist(), m=midPt()
    if(pinchMid&&m){tx+=m.x-pinchMid.x;ty+=m.y-pinchMid.y}
    if(pinchDist>0&&d>0&&m)zoomAt(d/pinchDist,m.x-r.left,m.y-r.top)
    else draw()
    pinchDist=d;pinchMid=m
    return
   }
   if(wasPinch)return
   travel+=Math.abs(e.clientX-prev.clientX)+Math.abs(e.clientY-prev.clientY)
   dragged=travel>5
   if(!dragged)return
   tx+=e.clientX-prev.clientX;ty+=e.clientY-prev.clientY;draw()
  }
  stage.onpointerup=e=>{
   pointers.delete(e.pointerId)
   if(pointers.size<2){pinchDist=0;pinchMid=null}
   if(!pointers.size&&!dragged&&!wasPinch){
    const h=hitTest(e.clientX,e.clientY)
    if(h)selectPerson(h,z<0.45)
   }
  }
  stage.onpointercancel=e=>{pointers.delete(e.pointerId);if(pointers.size<2){pinchDist=0;pinchMid=null}}
  stage.addEventListener('touchmove',e=>{if(e.touches.length>=2)e.preventDefault()},{passive:false})
  stage.addEventListener('gesturestart',e=>e.preventDefault())
  stage.addEventListener('gesturechange',e=>e.preventDefault())
  stage.onwheel=e=>{
   e.preventDefault()
   const r=canvas.getBoundingClientRect()
   zoomAt(Math.exp(-e.deltaY*0.0018),e.clientX-r.left,e.clientY-r.top)
  }
  stage.onkeydown=e=>{
   if(e.key==='+'||e.key==='=')zoomAt(1.25)
   else if(e.key==='-')zoomAt(0.8)
   else if(e.key==='0')fitAll()
   else if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
    tx+=(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0)*90
    ty+=(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)*90
    draw()
   }else return
   e.preventDefault()
  }
  mini.parentElement.onclick=e=>{
   const r=mini.getBoundingClientRect()
   const mw=r.width, mh=r.height
   const ms=Math.min(mw/bounds.w,mh/bounds.h)
   const ox=(mw-bounds.w*ms)/2-bounds.x*ms, oy=(mh-bounds.h*ms)/2-bounds.y*ms
   const wx=(e.clientX-r.left-ox)/ms, wy=(e.clientY-r.top-oy)/ms
   centreOn(wx,wy,z)
  }

  // Toolbar controls
  find('.whole-in').onclick=()=>zoomAt(1.32)
  find('.whole-out').onclick=()=>zoomAt(1/1.32)
  find('.whole-fit').onclick=fitAll
  find('.whole-sel').onclick=()=>{const n=nodeMap.get(selectedId);if(n)centreOn(n.x,n.y,Math.max(z,0.82))}
  find('.whole-iso').onclick=e=>{
   onlyLit=!onlyLit
   e.currentTarget.setAttribute('aria-pressed',onlyLit)
   e.currentTarget.textContent=onlyLit?'Show everyone':'Focus lineage'
   draw()
  }
  const searchInput=find('.whole-search')
  searchInput.onkeydown=e=>{
   if(e.key!=='Enter')return
   const q=norm(searchInput.value)
   if(!q)return
   const hit=all.find(p=>p.index.includes(q)&&nodeMap.has(p.id))
   if(hit)selectPerson(hit.id,true)
  }
  searchInput.onchange=()=>{
   const q=norm(searchInput.value)
   if(!q)return
   const hit=all.find(p=>norm(p.name)===q&&nodeMap.has(p.id))||all.find(p=>p.index.includes(q)&&nodeMap.has(p.id))
   if(hit)selectPerson(hit.id,true)
  }
  rootEl.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>selectPerson(b.dataset.jump,true))

  const ro=new ResizeObserver(()=>{if(rootEl.isConnected)resize();else ro.disconnect()})
  ro.observe(stage)
  updateInfo()
  resize()
  const initNode=nodeMap.get(selectedId)
  if(initNode)centreOn(initNode.x,initNode.y,0.78)
  else fitAll()
 }

 const rootId=()=>typeof familyRoot!=='undefined'?familyRoot:(P.lee?'lee':all[0]?.id)
 const okId=k=>Boolean(k&&P[k]&&(typeof inFamily==='undefined'||inFamily(k)))

 window.wholeTree=id=>{
  const focusId=okId(id)?id:rootId()
  queueMicrotask(()=>setupWhole(focusId))
  const mode=typeof family!=='undefined'?family:(P.charles?'both':'cainer')
  const jumps=(mode==='cainer'
   ?[['lee','Lee Cainer'],['solk','Solomon Kanner'],['harrisg','Harris Goldman'],['abramt','Abram Taylor']]
   :mode==='bernitz'
   ?[['charles','Charles Bernitz'],['kevin','Kevin Bernitz'],['rosel','Rosel'],['laz','Lazarus']]
   :[['lee','Lee Cainer'],['kevin','Kevin Bernitz'],['charles','Charles Bernitz'],['solk','Solomon Kanner'],['harrisg','Harris Goldman']]
  ).filter(([k])=>okId(k))
  const datalist='<datalist id="wholeNames">'+all.slice(0,3000).map(p=>'<option value="'+esc(p.name)+'">').join('')+'</datalist>'
  return (window.treeNav?window.treeNav('whole',focusId):'')+
   '<div class="whole">'+small('Whole family tree · '+all.length.toLocaleString('en-GB')+' people')+'<h1>Whole family tree</h1>'+
   '<div class="whole-tools"><input class="whole-search" type="search" list="wholeNames" placeholder="Fly to a person…" aria-label="Find a person in the whole tree">'+datalist+
   '<button class="whole-out" aria-label="Zoom out">−</button><output>100%</output><button class="whole-in" aria-label="Zoom in">+</button>'+
   '<button class="whole-fit">Fit whole tree</button><button class="whole-sel">Zoom to selected</button><button class="whole-iso" aria-pressed="false">Focus lineage</button></div>'+
   (jumps.length?'<div class="whole-jump"><span>Jump to:</span>'+jumps.map(([k,l])=>'<button class="chip" data-jump="'+k+'">'+esc(l)+'</button>').join('')+'</div>':'')+
   '<div class="whole-wrap"><div class="whole-stage" tabindex="0" role="region" aria-label="Whole family tree canvas. Drag to pan, scroll to zoom, click a person to highlight their lineage."><canvas></canvas></div><div class="whole-mini" title="Click to pan"><canvas></canvas></div></div>'+
   '<div class="whole-info" aria-live="polite"></div>'+
   '<div class="whole-legend"><span><i class="leg-sw leg-m"></i> Male (□)</span><span><i class="leg-sw leg-f"></i> Female (○)</span><span><i class="leg-sw leg-u"></i> Unrecorded (◇)</span><span><i class="leg-p"></i> Partnership</span><span><i class="leg-d"></i> Provisional (?)</span><span>Click any person to light up their full lineage · Scroll or pinch to zoom</span></div></div>'
 }
})()
