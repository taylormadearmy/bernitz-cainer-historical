// PhotoSwipe lightbox, inline PDF.js v4.10.38 reader, and OpenSeadragon deep-zoom scan viewer (all lazy-loaded from vendor/)
;(()=>{
 const PHOTO_TAGS={
  C18:'rg tyler herman shaks mabel louisa kate',G57:'rosel',G19:'rosel',A48:'idel frida',
  B77:'herman kate mo mickey ernie frida alf nev',C55:'herman kate',A26:'pearl mo',
  G33:'paul grete jakob jettchen',A15:'pearl',A28:'chaim',C15:'maurice',C46:'solomon',C8:'rachel'
 }
 window.PHOTO_TAGS=PHOTO_TAGS
 function photoMeta(key,btn){
  const ev=key.startsWith('ev:')
  const src=ev?evidencePath(key):'private/images/'+key
  const imgEl=btn?.querySelector('img')
  const alt=imgEl?.alt||(ev?key.slice(3).replace(/\.[^.]+$/,'').replaceAll('-',' '):(media[key]?.[0]||key))
  // Only reuse natural dimensions if the rendered <img> is the full-res source (never thumbnail dimensions)
  const imgAttr=imgEl?.getAttribute('src')||''
  const isFull=imgEl&&imgAttr&&!imgAttr.includes('private/thumbs/')
  const w=isFull?(imgEl.naturalWidth||0):0,h=isFull?(imgEl.naturalHeight||0):0
  const tagIds=PHOTO_TAGS[key.split('.')[0]]
  return {key,src,alt,w,h,tagIds}
 }
 function measureImage(src){
  return new Promise(resolve=>{
   const im=new Image()
   im.onload=()=>resolve([im.naturalWidth||1200,im.naturalHeight||900])
   im.onerror=()=>resolve([1200,900])
   im.src=src
  })
 }

 // 1. PhotoSwipe v5 mobile/desktop pinch-zoom & swipe gallery lightbox
 let activePswp=null,pswpSeq=0
 window.closePhotoSwipe=()=>{
  pswpSeq++
  const p=activePswp;activePswp=null
  if(p){try{p.destroy()}catch{}}
  document.querySelectorAll('.pswp').forEach(el=>el.remove())
 }
 window.openPhotoFallback=function(photoKey){
  const ev=photoKey.startsWith('ev:'),src=ev?evidencePath(photoKey):'private/images/'+photoKey
  const alt=ev?photoKey.slice(3).replace(/\.[^.]+$/,'').replaceAll('-',' '):(media[photoKey]?.[0]||photoKey)
  viewer.innerHTML='<div class="row"><a download href="'+esc(src)+'">Download image ↓</a><button data-close aria-label="Close image">×</button></div><div class="zoom"><img alt="'+esc(alt)+'" src="'+esc(src)+'"></div>'
  const tag=PHOTO_TAGS[photoKey.split('.')[0]]
  if(tag)viewer.insertAdjacentHTML('beforeend',persons(list(tag).filter(id=>P[id]&&inFamily(id))))
  viewer.showModal()
 }
 window.openPhotoSwipe=async function(photoKey,clickedBtn){
  const seq=++pswpSeq
  try{
   await window.ensureStyle('vendor/photoswipe/photoswipe.css')
   if(!window.PhotoSwipe)await window.ensureScript('vendor/photoswipe/photoswipe.umd.min.js')
  }catch{return false}
  if(seq!==pswpSeq||!window.PhotoSwipe||(clickedBtn&&!clickedBtn.isConnected))return true

  const scope=clickedBtn?.closest('.bio-photos,.fp-grid,.gallery,.carlton-album,.plashet-album,.dv-scan-pane,main')||document
  const btns=[...scope.querySelectorAll('[data-photo]')]
  const seen=new Set(),items=[]
  for(const b of btns){
   const k=b.dataset.photo
   if(!k||seen.has(k))continue
   seen.add(k)
   items.push(photoMeta(k,b))
  }
  let idx=items.findIndex(x=>x.key===photoKey)
  if(idx<0){items.unshift(photoMeta(photoKey,clickedBtn));idx=0}

  if(!items[idx].w||!items[idx].h){
   const [w,h]=await measureImage(items[idx].src)
   if(seq!==pswpSeq||(clickedBtn&&!clickedBtn.isConnected))return true
   items[idx].w=w;items[idx].h=h
  }
  const dataSource=items.map(it=>({
   src:it.src,alt:it.alt,width:it.w||1200,height:it.h||900,
   _meta:it
  }))

  const pswp=new window.PhotoSwipe({
   dataSource,
   index:idx,
   bgOpacity:0.93,
   showHideAnimationType:'none',
   showAnimationDuration:0,
   hideAnimationDuration:0,
   pinchToClose:true,
   closeOnVerticalDrag:true,
   padding:{top:44,bottom:76,left:12,right:12}
  })
  pswp.on('contentLoad',({content})=>{
   const d=content.data
   if(d._meta&&(!d._meta.w||!d._meta.h)){
    measureImage(d.src).then(([w,h])=>{
     d._meta.w=w;d._meta.h=h;d.width=w;d.height=h
     if(content.slide&&pswp.isOpen){content.width=w;content.height=h;content.slide.updateContentSize(true)}
    })
   }
  })
  pswp.on('uiRegister',()=>{
   pswp.ui.registerElement({
    name:'custom-caption',
    order:9,
    isButton:false,
    appendTo:'root',
    html:'',
    onInit:(el,p)=>{
     const renderCap=()=>{
      const cur=p.currSlide?.data
      if(!cur)return
      const m=cur._meta
      const tags=m?.tagIds?list(m.tagIds).filter(id=>P[id]&&inFamily(id)).map(id=>'<a class="pswp-tag" href="#tree/'+esc(id)+'">'+esc(P[id].name)+'</a>').join(' '):''
      el.innerHTML='<div class="pswp-cap-inner"><div class="pswp-cap-text">'+esc(cur.alt)+'</div>'+(tags?'<div class="pswp-cap-tags">'+tags+'</div>':'')+'<a class="pswp-dl" download href="'+esc(cur.src)+'">Download ↓</a></div>'
     }
     el.addEventListener('click',e=>{if(e.target.closest('a.pswp-tag'))window.closePhotoSwipe()})
     p.on('change',renderCap)
     renderCap()
    }
   })
  })
  pswp.on('destroy',()=>{if(activePswp===pswp)activePswp=null})
  const prev=activePswp;activePswp=pswp
  if(prev){try{prev.destroy()}catch{}}
  pswp.init()
  return true
 }

 // 2. Inline PDF.js v4.10.38 reader (patched against CVE-2024-4367, isEvalSupported: false, local-path allowlist)
 const SAFE_PDF_RE=/^(?:private\/evidence|research|cainer\/evidence)\/[A-Za-z0-9._\-\/ %+]+\.pdf$/i
 let pdfModPromise=null,pdfSeq=0,activePdf={loadingTask:null,doc:null,renderTask:null}
 window.closePdfViewer=()=>{
  pdfSeq++
  const cur=activePdf
  activePdf={loadingTask:null,doc:null,renderTask:null}
  try{cur.renderTask?.cancel()}catch{}
  try{cur.loadingTask?.destroy()}catch{}
  try{cur.doc?.destroy()}catch{}
 }
 viewer.addEventListener('close',()=>window.closePdfViewer())

 async function loadPdfJs(){
  if(pdfModPromise)return pdfModPromise
  const modUrl=new URL('./vendor/pdfjs/pdf.min.mjs',location.href).href
  const workerUrl=new URL('./vendor/pdfjs/pdf.worker.min.mjs',location.href).href
  pdfModPromise=import(modUrl).then(mod=>{
   if(mod.GlobalWorkerOptions)mod.GlobalWorkerOptions.workerSrc=workerUrl
   return mod
  }).catch(err=>{pdfModPromise=null;throw err})
  return pdfModPromise
 }

 window.openPdfViewer=async function(rawHref,titleText='Document'){
  const [rawBase,hashPart]=String(rawHref||'').split('#')
  const baseUrl=rawBase.split('?')[0]
  if(!SAFE_PDF_RE.test(baseUrl)||baseUrl.includes('..')){
   window.open(rawHref,'_blank','noopener')
   return
  }
  window.closePdfViewer()
  const seq=++pdfSeq
  const pageMatch=(hashPart||'').match(/page=(\d+)/i)
  let pageNum=pageMatch?Math.max(1,parseInt(pageMatch[1],10)):1
  const cleanTitle=titleText||baseUrl.split('/').pop()
  viewer.innerHTML=`<div class="pdfv-shell">
   <div class="row pdfv-bar">
    <div class="pdfv-title"><strong>${esc(cleanTitle)}</strong><span class="pdfv-status" role="status">Loading PDF…</span></div>
    <div class="pdfv-controls">
     <button type="button" class="chip" data-pdf-prev aria-label="Previous page">← Prev</button>
     <span class="pdfv-page">p. ${pageNum}</span>
     <button type="button" class="chip" data-pdf-next aria-label="Next page">Next →</button>
     <button type="button" class="chip" data-pdf-out aria-label="Zoom out">−</button>
     <button type="button" class="chip" data-pdf-in aria-label="Zoom in">+</button>
     <a class="chip" data-pdf-raw href="${esc(rawHref)}" target="_blank" rel="noopener">New tab ↗</a>
     <a class="chip" download href="${esc(baseUrl)}">Download ↓</a>
     <button type="button" class="pdfv-close" data-close aria-label="Close PDF viewer">×</button>
    </div>
   </div>
   <div class="pdfv-stage"><canvas class="pdfv-canvas"></canvas></div>
  </div>`
  viewer.showModal()

  const stage=viewer.querySelector('.pdfv-stage')
  const status=viewer.querySelector('.pdfv-status')
  const pageBadge=viewer.querySelector('.pdfv-page')
  const prevBtn=viewer.querySelector('[data-pdf-prev]')
  const nextBtn=viewer.querySelector('[data-pdf-next]')
  const inBtn=viewer.querySelector('[data-pdf-in]')
  const outBtn=viewer.querySelector('[data-pdf-out]')

  const fallbackIframe=()=>{
   if(seq!==pdfSeq)return
   status.textContent='Browser PDF preview'
   prevBtn.hidden=nextBtn.hidden=inBtn.hidden=outBtn.hidden=true
   stage.innerHTML=`<iframe class="pdfv-iframe" title="${esc(cleanTitle)}" src="${esc(rawHref)}"></iframe>`
  }

  if(location.protocol==='file:'){fallbackIframe();return}
  try{
   const pdfjs=await loadPdfJs()
   if(seq!==pdfSeq)return
   const loadingTask=pdfjs.getDocument({url:baseUrl,isEvalSupported:false})
   activePdf.loadingTask=loadingTask
   const doc=await loadingTask.promise
   if(seq!==pdfSeq){try{doc.destroy()}catch{};return}
   activePdf.doc=doc
   const total=doc.numPages
   pageNum=Math.min(pageNum,total)
   let scale=1.25,rendering=false,pending=null
   const canvas=stage.querySelector('.pdfv-canvas')
   const ctx=canvas.getContext('2d')

   async function drawPage(num){
    if(seq!==pdfSeq)return
    if(rendering){pending=num;return}
    rendering=true
    status.textContent='Rendering page '+num+'…'
    try{
     const page=await doc.getPage(num)
     if(seq!==pdfSeq)return
     const baseVp=page.getViewport({scale:1})
     const fitW=Math.max(280,(stage.clientWidth||720)-28)
     const effScale=Math.min(3,Math.max(0.5,(fitW/baseVp.width)*scale))
     const dpr=Math.min(window.devicePixelRatio||1,2)
     const vp=page.getViewport({scale:effScale*dpr})
     canvas.width=vp.width;canvas.height=vp.height
     canvas.style.width=(vp.width/dpr)+'px'
     canvas.style.height=(vp.height/dpr)+'px'
     const task=page.render({canvasContext:ctx,viewport:vp})
     activePdf.renderTask=task
     await task.promise
     if(seq!==pdfSeq)return
     activePdf.renderTask=null
     pageBadge.textContent='Page '+num+' of '+total
     status.textContent=total+' page'+(total>1?'s':'')
     prevBtn.disabled=num<=1
     nextBtn.disabled=num>=total
    }catch(err){
     if(err?.name!=='RenderingCancelledException'&&seq===pdfSeq)throw err
    }finally{
     rendering=false
     if(pending!==null&&seq===pdfSeq){const n=pending;pending=null;drawPage(n).catch(()=>{})}
    }
   }
   prevBtn.onclick=()=>{if(pageNum>1){pageNum--;drawPage(pageNum).catch(fallbackIframe)}}
   nextBtn.onclick=()=>{if(pageNum<total){pageNum++;drawPage(pageNum).catch(fallbackIframe)}}
   inBtn.onclick=()=>{scale=Math.min(2.6,scale*1.25);drawPage(pageNum).catch(fallbackIframe)}
   outBtn.onclick=()=>{scale=Math.max(0.6,scale/1.25);drawPage(pageNum).catch(fallbackIframe)}
   await drawPage(pageNum)
  }catch{
   fallbackIframe()
  }
 }

 // 3. OpenSeadragon deep-zoom scan viewer with optional normalized [x,y,w,h] callouts
 window.mountDeepZoom=async function(hostEl,imgSrc){
  if(!hostEl)return null
  try{
   if(!window.OpenSeadragon)await window.ensureScript('vendor/openseadragon/openseadragon.min.js')
  }catch{return null}
  if(!window.OpenSeadragon||!hostEl.isConnected)return null

  hostEl.innerHTML=''
  const stage=document.createElement('div')
  stage.className='osd-stage'
  const bar=document.createElement('div')
  bar.className='osd-bar'
  bar.innerHTML='<button type="button" data-osd="in" aria-label="Zoom in">+</button><button type="button" data-osd="out" aria-label="Zoom out">−</button><button type="button" data-osd="home" aria-label="Reset zoom">Reset</button><button type="button" data-osd="full" aria-label="Toggle fullscreen">⛶</button>'
  hostEl.append(stage,bar)

  const osd=window.OpenSeadragon({
   element:stage,
   tileSources:{type:'image',url:imgSrc,buildPyramid:false},
   showNavigationControl:false,
   maxZoomPixelRatio:4,
   minZoomImageRatio:0.8,
   visibilityRatio:0.8,
   constrainDuringPan:true,
   gestureSettingsTouch:{pinchToZoom:true,flickEnabled:true}
  })

  bar.onclick=e=>{
   const act=e.target.closest('button')?.dataset.osd
   if(act==='in')osd.viewport.zoomBy(1.45)
   else if(act==='out')osd.viewport.zoomBy(1/1.45)
   else if(act==='home')osd.viewport.goHome()
   else if(act==='full')osd.setFullScreen(!osd.isFullPage())
  }

  let activeOverlay=null
  function focusCrop(box,label){
   if(!osd.world.getItemCount())return
   if(activeOverlay){osd.removeOverlay(activeOverlay);activeOverlay=null}
   if(!box){osd.viewport.goHome();return}
   const item=osd.world.getItemAt(0)
   const size=item.getContentSize()
   const [nx,ny,nw,nh]=box
   const rect=item.imageToViewportRectangle(nx*size.x,ny*size.y,nw*size.x,nh*size.y)
   const ov=document.createElement('div')
   ov.className='osd-callout-box'
   ov.title=label||''
   activeOverlay=ov
   osd.addOverlay({element:ov,location:rect})
   const pad=Math.max(rect.width,rect.height)*0.45
   osd.viewport.fitBounds(new window.OpenSeadragon.Rect(rect.x-pad,rect.y-pad,rect.width+pad*2,rect.height+pad*2))
  }
  return {osd,focusCrop,destroy:()=>{try{osd.destroy()}catch{}}}
 }
})()
