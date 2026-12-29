window.familyAtlas=(place='')=>'<family-atlas data-place="'+esc(place)+'"></family-atlas>'

customElements.define('family-atlas', class extends HTMLElement{
  disconnectedCallback(){this.resize?.disconnect();if(this._timer)clearInterval(this._timer)}
  connectedCallback(){
    const get=s=>this.querySelector(s)
    const byName=new Map()
    const region=(x,y)=>x>110?'Oceania':x<-30?'Americas':y<0?'Southern Africa':x>30?'Levant':x<0?'Britain':'Continental Europe'
    for(const e of events){
      const [,name,x,y]=e
      if(!byName.has(name))byName.set(name,{name,x,y:-y,area:region(x,y),rows:[]})
      byName.get(name).rows.push(e)
    }
    const places=[...byName.values()].sort((a,b)=>a.name.localeCompare(b.name))
    const rawPlace=this.dataset.place||''
    const rangeMatch=rawPlace.match(/^range:(\d{4})-(\d{4})$/)
    const selected=rangeMatch?undefined:byName.get(rawPlace)
    const url=p=>'atlas/'+encodeURIComponent(p.name)
    const linkPlace=p=>href(url(p),esc(p.name)+' <small>'+p.rows.length+'</small>','fa-city')
    const areas=['All places',...new Set(places.map(p=>p.area))]
    let active=selected?.area||areas[0], group=places, zoom=1, centre=null, eraYear=rangeMatch?+rangeMatch[2]:null, eraMin=rangeMatch?+rangeMatch[1]:null
    const allYears=events.map(e=>+e[0].slice(0,4)).filter(Boolean)
    const minY=Math.min(...allYears,1820), maxY=Math.max(...allYears,1960)
    this.innerHTML=`
      <div class="label">${places.length} places · ${events.length} events</div>
      <div class="fa-title"><h1>Family places</h1>
        <select aria-label="Jump to a place"><option value="">Choose a place</option>${places.map(p=>`<option value="${esc(p.name)}" ${p===selected?'selected':''}>${esc(p.name)} (${p.rows.length})</option>`).join('')}</select>
      </div>
      <div class="fa-regions" role="group" aria-label="Explore a region">
        ${areas.map((name,i)=>`<button data-region="${i}">${name}</button>`).join('')}
      </div>
      <div class="fa-era-bar" role="group" aria-label="Filter map by historical year">
        <button data-era-all aria-pressed="true">All years</button>
        <button data-era-play aria-label="Play through history">▶ Play</button>
        <input class="fa-era-slider" type="range" min="${minY}" max="${maxY}" value="${maxY}" aria-label="Choose year">
        <span class="fa-era-readout" aria-live="polite">All years</span>
        <a class="fa-era-link" href="#year/1900" hidden>Open year view →</a>
      </div>
      <div class="fa-grid">
        <div class="fa-left">
          <div class="fa-map" tabindex="0" role="group" aria-label="Family map. Arrow keys move the map. Plus and minus change zoom.">
            <svg aria-hidden="true" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="${world.join('')}"/></svg>
            <div class="fa-pins"></div>
            <div class="fa-controls"><button data-zoom="1" aria-label="Zoom in">+</button><button data-zoom="-1" aria-label="Zoom out">−</button><button data-zoom="0" aria-label="Fit map to places">⤢</button></div>
            <small>Natural Earth · approximate locations</small>
          </div>
          <div class="fa-guide">Numbers group nearby places. Select a number to explore them.</div>
          <div class="fa-choices" aria-live="polite"></div>
        </div>
        <div class="fa-content"></div>
      </div>`
    const map=get('.fa-map'), content=get('.fa-content'), choices=get('.fa-choices')
    const inEra=e=>{const y=+e[0].slice(0,4);return (!eraMin||y>=eraMin)&&(!eraYear||y<=eraYear)}
    const link=p=>{
      const cnt=(eraMin||eraYear)?p.rows.filter(inEra).length:p.rows.length
      return href(url(p),esc(p.name)+' <small>'+cnt+'</small>','fa-city')
    }
    const index=()=>{
      const evCount=group.reduce((s,p)=>s+p.rows.filter(inEra).length,0)
      const rangeText=eraMin&&eraYear?` · ${eraMin}–${eraYear}`:eraYear?' through '+eraYear:''
      content.innerHTML=`<div class="label">${group.length} ${group.length===1?'place':'places'} · ${evCount} ${evCount===1?'event':'events'}${rangeText}</div>
        <h2>${active}</h2>${group.length?'<div class="fa-list">'+group.map(link).join('')+'</div>':'<p class="hint">No mapped events recorded in this period.</p><button type="button" class="chip" data-era-reset>Show all years</button>'}`
      const rBtn=content.querySelector('[data-era-reset]')
      if(rBtn)rBtn.onclick=()=>get('[data-era-all]')?.click()
    }
    const detail=p=>{
      const visibleRows=(eraMin||eraYear)?p.rows.filter(inEra):p.rows
      const rowsToShow=visibleRows.length?visibleRows:p.rows
      const yrs=[...new Set(rowsToShow.map(e=>e[0].slice(0,4)))]
      const rangeNote=(eraMin||eraYear)?(visibleRows.length?` · ${visibleRows.length} of ${p.rows.length} in selected period`:' · no events in selected period (showing all)'):''
      content.innerHTML=`<div class="label">${yrs[0]||''}${yrs.length>1?' – '+yrs.at(-1):''} · ${rowsToShow.length} ${rowsToShow.length===1?'event':'events'}${rangeNote}</div>
        <h2>${esc(p.name)}</h2>
        ${href('timeline/'+encodeURIComponent(p.name),'Open in timeline '+icon('right'),'link')}
        ${rowsToShow.map(e=>`<article><time datetime="${esc(e[0])}">${date(e[0])}</time>
          <h3>${esc(e[4])}</h3>
          <div class="chips">${list(e[5]).filter(k=>Object.hasOwn(P,k)).map(person).join('')}</div>
          <div class="fa-sources">Sources ${list(e[6]).map(source).join(' ')}</div>
        </article>`).join('')}`
    }
    let bounds={x:10,y:-35,w:80,h:50},clusters=[],scaleX,scaleY,showDetail=!!selected
    centre={x:bounds.x,y:bounds.y}
    const fit=points=>{
      const xs=points.map(p=>p.x),ys=points.map(p=>p.y)
      const left=Math.min(...xs),top=Math.min(...ys),right=Math.max(...xs),bottom=Math.max(...ys)
      bounds={x:(left+right)/2,y:(top+bottom)/2,w:Math.max(4,right-left),h:Math.max(3,bottom-top)}
      zoom=1
      centre={x:bounds.x,y:bounds.y}
      draw()
    }
    const draw=()=>{
      const w=map.clientWidth,h=map.clientHeight
      if(!w||!h||!bounds||!centre)return
      const aspect=Math.cos(bounds.y*Math.PI/180)
      scaleY=Math.min((w-102)/bounds.w/aspect,(h-110)/bounds.h)*zoom
      scaleX=scaleY*aspect
      const width=w/scaleX,height=h/scaleY
      const x0=centre.x-width/2,y0=centre.y-height/2
      get('.fa-map svg').setAttribute('viewBox',[x0,y0,width,height].join(' '))
      const pins=group.map(p=>({x:(p.x-x0)*scaleX,y:(p.y-y0)*scaleY,items:[p]}))
        .filter(p=>p.x>8&&p.x<w-8&&p.y>12&&p.y<h-18)
      // Merge the nearest symbols first, rechecking centroids after each merge.
      for(;;){
        let pair=null,distance=44
        pins.forEach((a,i)=>pins.slice(i+1).forEach((b,j)=>{
          const d=Math.hypot(a.x-b.x,a.y-b.y)
          if(d<distance){pair=[i,i+j+1];distance=d}
        }))
        if(!pair)break
        const a=pins[pair[0]],b=pins.splice(pair[1],1)[0],weight=b.items.length/(a.items.length+b.items.length)
        a.x+=(b.x-a.x)*weight
        a.y+=(b.y-a.y)*weight
        a.items.push(...b.items)
      }
      clusters=pins
      const boxes=pins.map(p=>[p.x-22,p.y-21,p.x+22,p.y+21])
      boxes.push([w-60,0,w,149],[0,h-24,w,h])
      const labels=pins.map(({x,y,items})=>{
        const text=items.length===1?items[0].name:items.every(p=>p.area===items[0].area)?items[0].area:''
        if(!text||items.length>1&&active!==areas[0])return ''
        const size=text.length*7.5+12
        for(const [l,t] of [[x-size/2,y+23],[x-size/2,y-45],[x+23,y-11],[x-23-size,y-11]]){
          const r=l+size,b=t+22
          if(l<3||t<3||r>w-3||b>h-3||boxes.some(([a,c,d,e])=>l<d&&r>a&&t<e&&b>c))continue
          boxes.push([l,t,r,b])
          return `<span class="fa-name" style="left:${l}px;top:${t}px;width:${size}px">${esc(text)}</span>`
        }
        return ''
      })
      get('.fa-pins').innerHTML=pins.map(({x,y,items},i)=>{
        const label=esc(items.map(p=>p.name).join(', '))
        const recent=eraYear&&items.some(p=>p.rows.some(e=>{const y=+e[0].slice(0,4);return y<=eraYear&&y>=eraYear-5}))
        const attrs=`class="fa-pin ${showDetail&&items.includes(selected)?'fa-selected':''} ${recent?'fa-recent':''}" style="left:${x}px;top:${y}px" title="${label}" aria-label="${label}"`
        return items.length>1?`<button ${attrs} data-cluster="${i}">${items.length}</button>`:`<a ${attrs} href="#${url(items[0])}"><span></span></a>`
      }).join('')+labels.join('')
      get('[data-zoom="-1"]').disabled=zoom<=1
      get('[data-zoom="1"]').disabled=zoom>=8
    }
    const selectRegion=(refit=true)=>{
      group=places.filter(p=>(active===areas[0]||p.area===active)&&((!eraYear&&!eraMin)||p.rows.some(inEra)))
      for(const b of this.querySelectorAll('[data-region]'))b.setAttribute('aria-pressed',areas[b.dataset.region]===active)
      const allBtn=get('[data-era-all]'), readout=get('.fa-era-readout'), yLink=get('.fa-era-link')
      if(allBtn)allBtn.setAttribute('aria-pressed',!eraYear&&!eraMin)
      if(readout)readout.textContent=eraMin&&eraYear?`${eraMin} – ${eraYear}`:eraYear?`Through ${eraYear}`:'All years'
      if(yLink){yLink.hidden=!eraYear;if(eraYear)yLink.href='#year/'+eraYear}
      choices.innerHTML=''
      if(showDetail)detail(selected)
      else index()
      if(refit&&group.length)fit(group)
      else draw()
    }
    const slider=get('.fa-era-slider'), playBtn=get('[data-era-play]')
    if(eraYear)slider.value=eraYear
    const stopPlay=()=>{if(this._timer){clearInterval(this._timer);this._timer=null;playBtn.textContent='▶ Play'}}
    slider.oninput=()=>{stopPlay();eraMin=null;eraYear=+slider.value;showDetail=false;selectRegion(false)}
    get('[data-era-all]').onclick=()=>{stopPlay();eraMin=null;eraYear=null;slider.value=maxY;selectRegion(true)}
    playBtn.onclick=()=>{
      if(this._timer){stopPlay();return}
      if(!eraYear||eraYear>=maxY)eraYear=minY
      slider.value=eraYear
      playBtn.textContent='❚❚ Pause'
      selectRegion(false)
      this._timer=setInterval(()=>{
        eraYear+=2
        if(eraYear>=maxY){eraYear=maxY;slider.value=eraYear;selectRegion(false);stopPlay();return}
        slider.value=eraYear
        selectRegion(false)
      },140)
    }
    const move=(x,y)=>{
      centre.x=Math.max(-180,Math.min(180,x))
      centre.y=Math.max(-85,Math.min(85,y))
      draw()
    }
    const magnify=step=>{
      if(!step){fit(group);choices.innerHTML='';return}
      zoom=Math.max(1,Math.min(8,zoom*2**step))
      draw()
    }
    get('select').onchange=e=>location.hash=e.target.value?url(byName.get(e.target.value)):'atlas'
    this.onclick=e=>{
      const button=e.target.closest('button')
      if(!button)return
      const d=button.dataset
      if('region' in d){
        active=areas[d.region]
        showDetail=false
        get('select').value=''
        history.replaceState(null,'','#atlas')
        selectRegion()
      }
      if('zoom' in d)magnify(+d.zoom)
      if('cluster' in d){
        const items=clusters[d.cluster].items
        choices.innerHTML='<div class="label">Nearby places</div>'+items.sort((a,b)=>a.name.localeCompare(b.name)).map(link).join('')
        choices.scrollTop=0
        fit(items)
        choices.querySelector('a').focus({preventScroll:true})
      }
    }
    map.onkeydown=e=>{
      const offset={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
      if(offset){e.preventDefault();move(centre.x+offset[0]*55/scaleX,centre.y+offset[1]*55/scaleY)}
      if(['+','=','-'].includes(e.key))magnify(e.key==='-'?-1:1)
    }
    const ptrs=new Map()
    let pDist=0, pMid=null
    const pDistFn=()=>{const [a,b]=ptrs.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
    const pMidFn=()=>{const [a,b]=ptrs.values();return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:null}
    map.onpointerdown=e=>{
      if(e.target.closest('a,button')||(e.pointerType==='mouse'&&e.button!==0))return
      try{map.setPointerCapture(e.pointerId)}catch{}
      ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY})
      if(ptrs.size===2){pDist=pDistFn();pMid=pMidFn()}
    }
    map.onpointermove=e=>{
      const prev=ptrs.get(e.pointerId)
      if(!prev)return
      ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY})
      if(ptrs.size===2){
        const d=pDistFn(), m=pMidFn()
        if(pMid&&m){
          centre.x=Math.max(-180,Math.min(180,centre.x+(pMid.x-m.x)/scaleX))
          centre.y=Math.max(-85,Math.min(85,centre.y+(pMid.y-m.y)/scaleY))
        }
        if(pDist>0&&d>0){
          zoom=Math.max(1,Math.min(8,zoom*(d/pDist)))
        }
        pDist=d;pMid=m;draw()
        return
      }
      move(centre.x+(prev.x-e.clientX)/scaleX,centre.y+(prev.y-e.clientY)/scaleY)
    }
    const endMapPtr=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2){pDist=0;pMid=null}}
    map.onpointerup=map.onpointercancel=map.onlostpointercapture=endMapPtr
    map.addEventListener('touchmove',e=>{if(e.touches.length>=2)e.preventDefault()},{passive:false})
    map.addEventListener('gesturestart',e=>e.preventDefault())
    map.addEventListener('gesturechange',e=>e.preventDefault())
    map.addEventListener('wheel',e=>{
      if(!e.ctrlKey)return
      e.preventDefault()
      zoom=Math.max(1,Math.min(8,zoom*Math.exp(-e.deltaY*0.0025)))
      draw()
    },{passive:false})
    selectRegion()
    this.resize=new ResizeObserver(draw)
    this.resize.observe(map)
  }
})
