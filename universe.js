;(()=>{
 const visitor=()=>{const v=window.getVisitor?.()||'kevin';return Object.hasOwn(P,v)?v:(Object.hasOwn(P,familyRoot)?familyRoot:Object.keys(P)[0]||'')}
 const known=id=>Object.hasOwn(P,id)
 const cache=new Map()
 function lineage(id){
  if(!cache.has(id)){
   const depths=new Map([[id,0]])
   for(const [k,d] of depths)for(const p of P[k].parents)if(!depths.has(p))depths.set(p,d+1)
   cache.set(id,depths)
  }
  return cache.get(id)
 }
 function shared(a,b){
  let best
  for(const [id,x] of lineage(a)){
   const y=lineage(b).get(id)
   if(y!=null&&(!best||x+y<best.x+best.y))best={x,y,id}
  }
  return best
 }
 function prefix(n){return n<1?'':n===1?'great-':n+'× great-'}
 const paths=new Map()
 function pathTo(a,b){
  if(!paths.has(a)){
   const prev=new Map([[a,null]])
   for(const [k] of prev)for(const r of ['parents','children','spouses'])for(const n of P[k][r])if(!prev.has(n))prev.set(n,k)
   if(paths.size>6)paths.clear()
   paths.set(a,prev)
  }
  const prev=paths.get(a),route=[]
  if(prev.has(b))for(let k=b;k;k=prev.get(k))route.unshift(k)
  return route
 }
 window.visitorRelation=(id,from=visitor())=>{
  if(!known(id)||!known(from))return ''
  if(id===from)return 'Starting person'
  if(P[from].spouses.includes(id))return 'Partner'
  const role=(m,f,u)=>P[id].sex==='M'?m:P[id].sex==='F'?f:u
  const link=shared(from,id)
  if(!link){
   const route=pathTo(from,id)
   if(!route.length)return 'No recorded path'
   if(route.length===3){
    const k=route[1]
    if(P[from].spouses.includes(k)&&P[k].parents.includes(id))return 'Partner’s parent'
    if(P[from].children.includes(k)&&P[k].spouses.includes(id))return 'Child’s partner'
    if(P[from].parents.includes(k)&&P[k].spouses.includes(id))return 'Parent’s partner'
   }
   return route.slice(1).some((n,i)=>P[route[i]].spouses.includes(n))?'Through a partner':'Family connection'
  }
  const {x,y}=link,degree=Math.min(x,y)-1,gap=Math.abs(x-y)
  let text
  if(!y)text=x===1?role('father','mother','parent'):prefix(x-2)+'grand'+role('father','mother','parent')
  else if(!x)text=y===1?role('son','daughter','child'):prefix(y-2)+'grand'+role('son','daughter','child')
  else if(x===1&&y===1){
   const half=P[id].parents.length===2&&P[from].parents.length===2&&P[id].parents.filter(k=>P[from].parents.includes(k)).length===1
   text=(half?'half-':'')+role('brother','sister','sibling')
  }else if(!degree)text=prefix(gap-1)+(x>y?role('uncle','aunt','aunt / uncle'):role('nephew','niece','niece / nephew'))
  else text=degree+(['th','st','nd','rd'][degree]||'th')+' cousin'+(gap?', '+(gap===1?'once':gap===2?'twice':gap+'×')+' removed':'')
  return text[0].toUpperCase()+text.slice(1)
 }
 const title=k=>esc(P[k].name)
 function avatar(k){
  if(portraits[k])return thumb(portraits[k]+'.jpg')
  return '<i>'+esc(P[k].name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''))+'</i>'
 }
 function dates(k){
  const years=[P[k].birth,P[k].death].map(v=>v?.match(/\d{4}/)?.[0])
  return years[0]?years[0]+(years[1]?'–'+years[1]:''):years[1]?'d. '+years[1]:''
 }
 const step=276, row=109, width=223, height=90
 // Give every leaf its own slot, preserving both paths when an ancestor recurs.
 function layout(root,depth,mode){
  const origin={id:root,x:0,y:0},nodes=[origin],edges=[]
  for(const sign of [-1,1]){
   if(mode*sign<0)continue
   const field=sign<0?'parents':'children'
   let next=0
   function place(node,level,seen){
    const kids=level<depth?P[node.id][field].filter(k=>!seen.includes(k)):[]
    const branch=kids.map(id=>{
     const child={id,x:sign*(level+1)*step,prev:node}
     place(child,level+1,[...seen,id])
     return child
    })
    node.y=branch.length?(branch[0].y+branch.at(-1).y)/2:next++*row
    for(const child of branch)edges.push({node,child,sign})
    if(node!==origin)nodes.push(node)
   }
   const start=nodes.length
   place(origin,0,[root])
   for(const n of nodes.slice(start))n.y-=origin.y
   origin.y=0
  }
  const totals=new Map()
  nodes.forEach((n,i)=>{n.i=i;totals.set(n.id,1+(totals.get(n.id)||0))})
  for(const n of nodes){
   n.repeat=totals.get(n.id)>1
   const [a,b]=P[n.id].parents
   if(a&&b){
    const intersection=shared(a,b)
    if(intersection)n.cross=intersection.id
   }
  }
  return {nodes,edges}
 }
 function setup(root){
  const scope=$('.uni')
  if(!scope)return
  const find=s=>scope.querySelector(s),stage=find('.uni-stage'),plane=find('.uni-plane'),info=find('.uni-info'),f3Host=find('.uni-f3-host'),branchWrap=find('.uni-branch-wrap'),hoverPill=find('.uni-hover-pill')
  let current=0,tree,z=1,x=0,y=0,bounds,hoverTimer=null,activeMode='branch',f3SelectedId=root,f3Count=0,mountSeq=0
  const pointers=new Map()
  function setHoverPath(index){
   if(index==null||!tree?.nodes[index]){
    plane.classList.remove('uni-has-hover')
    plane.querySelectorAll('.uni-hover-path').forEach(el=>el.classList.remove('uni-hover-path'))
    if(hoverPill){hoverPill.hidden=true;hoverPill.textContent=''}
    return
   }
   const n=tree.nodes[index],path=new Set()
   for(let a=n;a;a=a.prev)path.add(a.i)
   plane.classList.add('uni-has-hover')
   plane.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('uni-hover-path',path.has(i)))
   plane.querySelectorAll('path').forEach((line,i)=>line.classList.toggle('uni-hover-path',path.has(tree.edges[i].child.i)))
   if(hoverPill){
    const rel=visitorRelation(n.id)
    hoverPill.textContent=P[n.id].name+(rel?' · '+rel:'')+(dates(n.id)?' · '+dates(n.id):'')
    hoverPill.hidden=false
   }
  }
  function renderInfoForId(k,nodeObj=null){
   const me=visitor()
   const duplicates=nodeObj&&tree?tree.nodes.filter(t=>t.id===k):[]
   const other=P[k].spouses
   const branches=other.filter(t=>shared(k,t))
   info.innerHTML='<div class="uni-who">'+avatar(k)+'<div>'+small(esc(visitorRelation(k,me))+(dates(k)?' · '+dates(k):''))+'<strong>'+title(k)+'</strong></div></div>'+
    '<div class="chips">'+href('tree/'+k,'Profile ↗','chip')+(k!==root?href('universe/'+k,'Centre tree here','chip'):'')+
    href('fan/'+k,'Ancestor fan','chip')+
    (k!==me?href('relations/'+me+'/'+k,'How we connect','chip'):'')+
    (duplicates.length>1?'<button class="chip" data-duplicate>Next appearance ('+(duplicates.indexOf(nodeObj)+1)+' of '+duplicates.length+')</button>':'')+'</div>'+
    (nodeObj?.cross?'<p>Both parents descend from '+person(nodeObj.cross)+'. '+href('relations/'+P[k].parents.slice(0,2).join('/'),'Compare parents →','link')+'</p>':'')+
    (other.length?'<div class="uni-others">Partners '+other.map(t=>href('universe/'+t,title(t),'chip')+(branches.includes(t)?href('relations/'+k+'/'+t,'Shared ancestry ↗','chip'):'')).join(' ')+'</div>':'')
   const duplicate=find('[data-duplicate]')
   if(duplicate&&nodeObj)duplicate.onclick=()=>select(duplicates[(duplicates.indexOf(nodeObj)+1)%duplicates.length].i,true)
  }
  function transform(){
   plane.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
   find('output').textContent=Math.round(z*100)+'%'
   const view=find('.uni-map rect')
   for(const [k,v] of Object.entries({x:-x/z,y:-y/z,width:stage.clientWidth/z,height:stage.clientHeight/z}))view.setAttribute(k,v)
  }
  function centre(point,scale=z){
   z=scale;x=stage.clientWidth/2-point.x*z;y=stage.clientHeight/2-point.y*z;transform()
  }
  function zoom(f,px=stage.clientWidth/2,py=stage.clientHeight/2){
   const scale=Math.max(Math.min(.2,fitScale()),Math.min(2,z*f))
   x=px-(px-x)*scale/z;y=py-(py-y)*scale/z;z=scale;transform()
  }
  function fitScale(){return Math.min(1,stage.clientWidth/bounds.w,stage.clientHeight/bounds.h)}
  function fit(){centre({x:bounds.x+bounds.w/2,y:bounds.y+bounds.h/2},fitScale())}
  function select(index,focus=false){
   current=index
   const n=tree.nodes[index],k=n.id
   const path=new Set()
   for(let a=n;a;a=a.prev)path.add(a.i)
   plane.querySelectorAll('button').forEach((b,i)=>{
    b.classList.toggle('uni-lit',path.has(i))
    b.setAttribute('aria-pressed',i===index)
   })
   plane.querySelectorAll('path').forEach((line,i)=>line.classList.toggle('uni-lit',path.has(tree.edges[i].child.i)))
   renderInfoForId(k,n)
   if(focus)centre(n,Math.max(z,.86))
  }
  function draw(){
   tree=layout(root,+find('.uni-depth').value,+find('.uni-mode').value)
   const {nodes,edges}=tree
   const xs=nodes.map(n=>n.x),ys=nodes.map(n=>n.y)
   bounds={x:Math.min(...xs)-140,y:Math.min(...ys)-63,w:Math.max(...xs)-Math.min(...xs)+280,h:Math.max(...ys)-Math.min(...ys)+126}
   const lines=edges.map(({node:a,child:b,sign})=>{
    const mid=(a.x+b.x)/2
    return '<path d="M'+a.x+' '+a.y+' H'+(mid-sign*12)+' Q'+mid+' '+a.y+' '+mid+' '+(a.y+Math.sign(b.y-a.y)*12)+' V'+(b.y-Math.sign(b.y-a.y)*12)+' Q'+mid+' '+b.y+' '+(mid+sign*12)+' '+b.y+' H'+b.x+'"/>'
   }).join('')
   plane.innerHTML='<svg width="1" height="1" aria-hidden="true">'+lines+'</svg>'+nodes.map(n=>{
    const caption=visitorRelation(n.id)
    const sx=P[n.id].sex==='M'?'sex-M':P[n.id].sex==='F'?'sex-F':'sex-U'
    return '<button class="'+sx+(!n.i?' uni-origin':'')+'" title="'+title(n.id)+' · '+esc(caption)+'" style="left:'+(n.x-width/2)+'px;top:'+(n.y-height/2)+'px">'+avatar(n.id)+'<span><b>'+title(n.id)+'</b><small>'+esc(caption)+'</small></span>'+(n.cross||n.repeat?'<em>'+(n.cross?'◆':'')+(n.repeat?'↻':'')+'</em>':'')+'</button>'
   }).join('')
   plane.querySelectorAll('button').forEach((b,i)=>{
    b.onclick=e=>{if(!dragged||!e.detail)select(i,z<.64)}
    b.onpointerenter=e=>{if(e.pointerType==='mouse')setHoverPath(i)}
    b.onpointerleave=e=>{if(e.pointerType==='mouse')setHoverPath(null)}
    b.onpointerdown=e=>{
     if(e.pointerType!=='mouse'){
      clearTimeout(hoverTimer)
      hoverTimer=setTimeout(()=>setHoverPath(i),360)
     }
    }
    b.onpointerup=b.onpointercancel=()=>{clearTimeout(hoverTimer);setHoverPath(null)}
    b.onfocus=()=>{if(b.matches(':focus-visible')){setHoverPath(i);centre(nodes[i],Math.max(.8,z))}}
    b.onblur=()=>setHoverPath(null)
   })
   find('.uni-map').innerHTML='<svg aria-hidden="true" viewBox="'+[bounds.x,bounds.y,bounds.w,bounds.h].join(' ')+'">'+nodes.map(n=>'<circle cx="'+n.x+'" cy="'+n.y+'" r="32"/>').join('')+'<rect/></svg>'
   const count=new Set(nodes.map(n=>n.id)).size
   find('.uni-total').textContent=count===1?'1 person · No further links in this direction':count+' people · '+nodes.length+' positions'
   for(const [selector,key] of [['.uni-shared','cross'],['.uni-recur','repeat']]){
    const button=find(selector)
    const hits=nodes.filter(n=>n[key])
    button.hidden=!hits.length
    button.onclick=()=>select((hits.find(n=>n.i>current)||hits[0]).i,true)
   }
   select(0)
   centre(nodes[0],Math.min(1,Math.max(.72,fitScale())))
  }
  let dragged=false,distance=0,travel=0,pinchMid=null,wasPinch=false
  const dist=()=>{const [a,b]=pointers.values();return b?Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY):0}
  const midPt=()=>{const [a,b]=pointers.values();return b?{x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}:null}
  stage.onpointerdown=e=>{
   if(e.pointerType==='mouse'&&e.button!==0)return
   if(!pointers.size){dragged=false;travel=0;wasPinch=false}
   pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY})
   if(pointers.size===2){clearTimeout(hoverTimer);setHoverPath(null);distance=dist();pinchMid=midPt();wasPinch=true;dragged=true}
   try{stage.setPointerCapture(e.pointerId)}catch{}
  }
  stage.onpointermove=e=>{
   const prev=pointers.get(e.pointerId)
   if(!prev)return
   pointers.set(e.pointerId,{clientX:e.clientX,clientY:e.clientY})
   if(pointers.size===2){
    const rect=stage.getBoundingClientRect(),d=dist(),m=midPt()
    if(pinchMid&&m){x+=m.x-pinchMid.x;y+=m.y-pinchMid.y}
    if(distance>0&&d>0&&m)zoom(d/distance,m.x-rect.left,m.y-rect.top)
    else transform()
    distance=d;pinchMid=m
    return
   }
   if(wasPinch)return
   travel+=Math.abs(e.clientX-prev.clientX)+Math.abs(e.clientY-prev.clientY)
   dragged=travel>5
   if(!dragged)return
   clearTimeout(hoverTimer);setHoverPath(null)
   x+=e.clientX-prev.clientX;y+=e.clientY-prev.clientY;transform()
  }
  const endPtr=e=>{clearTimeout(hoverTimer);setHoverPath(null);pointers.delete(e.pointerId);if(pointers.size<2){distance=0;pinchMid=null}}
  stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=endPtr
  stage.addEventListener('touchmove',e=>{if(e.touches.length>=2)e.preventDefault()},{passive:false})
  stage.addEventListener('gesturestart',e=>e.preventDefault())
  stage.addEventListener('gesturechange',e=>e.preventDefault())
  stage.onwheel=e=>{
   if(!e.ctrlKey&&!stage.contains(document.activeElement))return
   e.preventDefault()
   const r=stage.getBoundingClientRect()
   zoom(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)
  }
  stage.onkeydown=e=>{
   if(e.key==='+'||e.key==='=')zoom(1.25)
   else if(e.key==='-')zoom(.8)
   else if(e.key==='Home')centre(tree.nodes[0],1)
   else if(['ArrowUp','ArrowRight','ArrowLeft','ArrowDown'].includes(e.key)){
    x+=(e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0)*85
    y+=(e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0)*85
    transform()
   }else return
   e.preventDefault()
  }
  find('.uni-map').onclick=e=>{
   if(!e.detail){fit();return}
   const svg=find('.uni-map svg')
   const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
   centre({x:Math.max(bounds.x,Math.min(bounds.x+bounds.w,p.x)),y:Math.max(bounds.y,Math.min(bounds.y+bounds.h,p.y))})
  }
  find('.uni-mode').onchange=find('.uni-depth').onchange=draw
  find('.uni-fit').onclick=fit
  find('.uni-in').onclick=()=>zoom(1.3)
  find('.uni-out').onclick=()=>zoom(1/1.3)
  find('.uni-reset').onclick=()=>centre(tree.nodes[current],1)
  find('.uni-home').onclick=()=>select(0,true)
  async function setTreeMode(mode){
   activeMode=mode
   const seq=++mountSeq
   scope.querySelectorAll('[data-tree-mode]').forEach(btn=>{
    const on=btn.dataset.treeMode===mode
    btn.classList.toggle('active',on)
    btn.setAttribute('aria-pressed',String(on))
   })
   if(mode==='f3'){
    branchWrap.hidden=true
    f3Host.hidden=false
    if(!f3Host.dataset.mounted&&window.mountF3Chart){
     f3Host.dataset.mounted='1'
     const res=await window.mountF3Chart(f3Host,info,root,pid=>{
      f3SelectedId=pid
      if(activeMode==='f3')renderInfoForId(pid)
     })
     if(seq!==mountSeq||activeMode!=='f3')return
     f3Count=res?.count||0
     if(f3Count)find('.uni-total').textContent=f3Count+' relatives loaded in interactive F3 chart · Click any card to re-centre'
    }else if(f3Host.dataset.mounted){
     renderInfoForId(f3SelectedId)
     if(f3Count)find('.uni-total').textContent=f3Count+' relatives loaded in interactive F3 chart · Click any card to re-centre'
    }
   }else{
    f3Host.hidden=true
    branchWrap.hidden=false
    if(!tree)draw()
    else{
     select(current)
     const count=new Set(tree.nodes.map(n=>n.id)).size
     find('.uni-total').textContent=count===1?'1 person · No further links in this direction':count+' people · '+tree.nodes.length+' positions'
    }
   }
  }
  scope.querySelectorAll('[data-tree-mode]').forEach(btn=>{
   btn.onclick=()=>setTreeMode(btn.dataset.treeMode)
  })
  if(window.routeQuery==='mode=f3'||location.hash.includes('?mode=f3'))setTreeMode('f3')
  else draw()
  let w=stage.clientWidth,h=stage.clientHeight
  const resize=new ResizeObserver(()=>{
   if(!scope.isConnected){resize.disconnect();return}
   x+=(stage.clientWidth-w)/2;y+=(stage.clientHeight-h)/2;w=stage.clientWidth;h=stage.clientHeight;transform()
  })
  resize.observe(stage)
 }
 window.familyUniverse=id=>{
  const cleanId=(id||'').split('?')[0]
  const k=known(cleanId)?cleanId:visitor()
  const v=visitor()
  queueMicrotask(()=>setup(k))
  return (window.treeNav?window.treeNav('universe',k):'')+'<div class="uni"><div class="row">'+heading('Family tree · Centred on '+title(k),'Family tree')+'<button type="button" class="btn" data-directory>'+icon('search')+'Switch person</button></div>'+
   '<div class="tree-mode-switch" role="group" aria-label="Tree layout"><button type="button" class="chip active" data-tree-mode="branch" aria-pressed="true">Branch tree</button><button type="button" class="chip" data-tree-mode="f3" aria-pressed="false">Interactive F3</button>'+href('fan/'+k,'Ancestor fan','chip')+'</div>'+
   '<div class="uni-branch-wrap"><div class="uni-tools"><select class="uni-mode" aria-label="Branches"><option value="0">Both branches</option><option value="-1">Ancestors</option><option value="1">Descendants</option></select><select class="uni-depth" aria-label="Generation limit">'+[1,2,3,4,5,6,7,8,9,10].map(n=>'<option value="'+n+'" '+(n===10?'selected':'')+'>'+n+' generation'+(n>1?'s':'')+'</option>').join('')+'</select>'+
   '<button class="uni-out" aria-label="Zoom out">−</button><output></output><button class="uni-in" aria-label="Zoom in">+</button><button class="uni-fit">Fit all</button><button class="uni-reset">To selection</button><button class="uni-home">Re-centre</button>'+(k===v?'':href('universe/'+v,'My tree','chip'))+'</div>'+
   '<div class="uni-window"><div class="uni-stage" tabindex="0" role="region" aria-label="Interactive family diagram. Hover or hold a card to trace connection. Pan with arrows and zoom with plus or minus."><div class="uni-plane"></div><div class="uni-hover-pill" hidden></div></div><button class="uni-map" aria-label="Diagram overview. Select to fit all"></button></div></div>'+
   '<div class="uni-f3-host" hidden></div><div class="uni-info" aria-live="polite"></div>'+
   '<div class="uni-help"><span class="uni-total"></span><span>Hover or hold any card to trace line · ← Ancestors · Descendants →</span><button class="uni-shared">◆ Find parents with shared ancestry</button><button class="uni-recur">↻ Find a repeated person</button></div><div class="whole-legend"><span><i class="leg-sw leg-m"></i> Male (□)</span><span><i class="leg-sw leg-f"></i> Female (○)</span><span><i class="leg-sw leg-u"></i> Unrecorded (◇)</span><span>'+(known(v)?'Labels are relative to '+person(v)+' · ':'')+'Some links are under review</span></div></div>'
 }
})()
