function chronology(key='',mode='events'){
  return '<family-timeline data-key="'+esc(key)+'" data-mode="'+esc(mode)+'"></family-timeline>'
}

customElements.define('family-timeline', class extends HTMLElement {
  connectedCallback(){
    const key=this.dataset.key
    const id=key.startsWith('person:') && Object.hasOwn(P,key.slice(7)) ? key.slice(7) : ''
    const locations=[...new Set(events.map(e=>e[1]))].sort((a,b)=>a.localeCompare(b))
    const modes={events:'Key events',birth:'Births',death:'Deaths',both:'Births & deaths',all:'All entries'}
    const records=events.map(([when,place,x,y,title,who,refs])=>({
      when,place,title,ids:list(who).filter(k=>Object.hasOwn(P,k)),refs:list(refs),kind:'events'
    }))
    for(const p of all){
      for(const kind of ['birth','death']){
        if(p[kind])records.push({when:p[kind],kind,place:'',title:p.name,ids:[p.id]})
      }
    }
    for(const row of records){
      row.year=Number(row.when.slice(0,4))
      row.decade=Math.floor(row.year/10)*10
      row.search=norm([row.when,row.title,row.place,...row.ids.map(k=>P[k]?.name||'')].join(' '))
    }
    records.sort((a,b)=>a.when.localeCompare(b.when))
    const yearsAll=records.map(r=>r.year).filter(y=>y>=1650&&y<=2030)
    const minYear=yearsAll.length?Math.min(...yearsAll):1800, maxYear=yearsAll.length?Math.max(...yearsAll):2020
    const initial={
      mode:id?'all':Object.hasOwn(modes,this.dataset.mode)?this.dataset.mode:'events',
      place:locations.includes(key)?key:'', id, q:'', decade:0, fromYear:minYear, toYear:maxYear, reverse:false, limit:32
    }
    const saved=history.state?.chronology
    const route=JSON.stringify([key,initial.mode])
    const state={...initial,...(saved?.route===route?saved:{}),route}
    const get=selector=>this.querySelector(selector)
    this.innerHTML=`
      <div class="label">From the family archive</div>
      <h1>Family timeline</h1>
      <div class="ct-tabs" role="group" aria-label="Entries to show">
        ${Object.entries(modes).map(([value,name])=>`<button data-mode="${value}">${name}</button>`).join('')}
      </div>
      <div class="ct-tools">
        <label>Search entries<input type="search" placeholder="Name, year or keyword" value="${esc(state.q)}"></label>
        <label>Event location<select class="ct-place"><option value="">All places</option>${locations.map(place=>`<option>${esc(place)}</option>`).join('')}</select></label>
        <label>Order<select class="ct-sort"><option>Oldest first</option><option>Newest first</option></select></label>
      </div>
      <div class="ct-profile"></div>
      <p class="ct-help"></p>
      <div class="ct-chart">
        <div class="ct-caption"><span>Choose a decade or drag the year range</span><button data-decade="0">All years</button></div>
        <div class="ct-bars" role="group" aria-label="Entry counts by decade"></div>
        <div class="ct-brush" role="group" aria-label="Filter by year range">
          <div class="ct-brush-track"><div class="ct-brush-fill"></div><input type="range" class="ct-from" min="${minYear}" max="${maxYear}" value="${state.fromYear}" aria-label="Start year"><input type="range" class="ct-to" min="${minYear}" max="${maxYear}" value="${state.toYear}" aria-label="End year"></div>
          <div class="ct-brush-meta"><span class="ct-brush-label" aria-live="polite">All years (${minYear}–${maxYear})</span><a class="ct-brush-map" href="#atlas" hidden>Map this period →</a></div>
        </div>
      </div>
      <div class="ct-summary"><strong role="status"></strong><button data-clear>Reset filters</button></div>
      <div class="ct-results"></div>
      <button class="btn ct-more" data-more>Show more</button>
    `
    const input=get('input'),place=get('.ct-place'),order=get('.ct-sort'),fromEl=get('.ct-from'),toEl=get('.ct-to'),fillEl=get('.ct-brush-fill'),brushLbl=get('.ct-brush-label'),brushMap=get('.ct-brush-map')
    const card=r=>{
      const portrait=r.ids.find(k=>Object.hasOwn(portraits,k)&&Object.hasOwn(media,portraits[k]+'.jpg'))
      const related=stories.map((s,i)=>s&&list(s[4]).some(k=>r.ids.includes(k))?href('story/'+i,esc(s[0])+' ↗'):'').filter(Boolean)
      const event=r.kind==='events'
      return `<article class="ct-item">
        <time datetime="${esc(r.when)}">${date(r.when)}</time>
        <div class="ct-entry">
          ${portrait?`<button class="ct-photo" data-photo="${portraits[portrait]}.jpg" aria-label="Enlarge portrait of ${esc(P[portrait].name)}">${thumb(portraits[portrait]+'.jpg')}</button>`:''}
          <div class="label">${event?href('atlas/'+encodeURIComponent(r.place),esc(r.place)+' ↗'):r.kind}</div>
          <h3>${event?esc(r.title):href('tree/'+r.ids[0],esc(r.title)+' ↗')}</h3>
          ${event?`<div class="chips">${r.ids.map(person).join('')}</div>
            <div class="ct-cites">Sources ${r.refs.map(source).join(' ')}</div>`:''}
          ${related.length?`<details><summary>Related stories (${related.length})</summary>${related.join('')}</details>`:''}
        </div>
      </article>`
    }
    const update=(refreshChart=true)=>{
      place.value=state.place
      place.disabled=!['events','all'].includes(state.mode)
      get('.ct-help').textContent=state.mode==='events'?'Select a location on an entry to open its map. Select a name to visit the family tree.':
        state.mode==='all'?'An event and its birth or death record can appear separately. Place filters apply only to key events.':
        'Some records give only a year or month. Select a name for the family record and its sources.'
      order.selectedIndex=Number(state.reverse)
      for(const btn of this.querySelectorAll('button[data-mode]'))btn.setAttribute('aria-pressed',btn.dataset.mode===state.mode)
      get('.ct-profile').innerHTML=state.id?`Showing entries for ${person(state.id)} <button data-remove>Remove person ×</button>`:''
      const words=list(norm(state.q))
      const matches=records.filter(r=>
        (state.mode==='all'||state.mode===r.kind||state.mode==='both'&&r.kind!=='events')&&
        (!state.place||r.place===state.place)&&(!state.id||r.ids.includes(state.id))&&
        words.every(w=>r.search.includes(w)))
      const counts=new Map()
      for(const r of matches)counts.set(r.decade,(counts.get(r.decade)||0)+1)
      get('.ct-chart').hidden=!matches.length&&!state.decade
      if(refreshChart){
        const bars=[],max=Math.max(1,...counts.values())
        const start=Math.min(...counts.keys(),state.decade||Infinity)
        const end=Math.max(...counts.keys(),state.decade)
        for(let d=start;d<=end;d+=10){
          const count=counts.get(d)||0
          const text=d+'s · '+count+(count===1?' entry':' entries')
          bars.push(`<button data-decade="${d}" aria-label="${text}" title="${text}" ${count?'':'disabled'}>
            <span style="--height:${count/max*62}px">${count||''}</span><b>${d}</b></button>`)
        }
        get('.ct-bars').innerHTML=bars.join('')
        get('.ct-bars').classList.toggle('ct-dense',bars.length>8)
      }
      const hasRange=state.fromYear>minYear||state.toYear<maxYear
      const span=Math.max(1,maxYear-minYear)
      fromEl.value=state.fromYear;toEl.value=state.toYear
      fromEl.style.zIndex=state.fromYear>=maxYear-5?'3':'2'
      toEl.style.zIndex=state.fromYear>=maxYear-5?'2':'3'
      fillEl.style.left=((state.fromYear-minYear)/span*100)+'%'
      fillEl.style.width=((state.toYear-state.fromYear)/span*100)+'%'
      brushLbl.textContent=hasRange?`Showing ${state.fromYear} – ${state.toYear}`:`All years (${minYear}–${maxYear})`
      brushMap.hidden=!hasRange
      if(hasRange)brushMap.href='#atlas/range:'+state.fromYear+'-'+state.toYear
      for(const btn of this.querySelectorAll('button[data-decade]')){
        const dec=Number(btn.dataset.decade)
        const inBrush=hasRange&&dec>=Math.floor(state.fromYear/10)*10&&dec<=Math.floor(state.toYear/10)*10
        btn.setAttribute('aria-pressed',dec===0?(!state.decade&&!hasRange):(dec===state.decade&&!hasRange))
        btn.classList.toggle('ct-in-range',dec>0&&inBrush)
      }
      const rows=matches.filter(r=>(!state.decade||state.decade===r.decade)&&(!hasRange||(r.year>=state.fromYear&&r.year<=state.toYear)))
      if(state.reverse)rows.reverse()
      const shown=rows.slice(0,state.limit)
      const rangeTag=state.decade?' · '+state.decade+'s':hasRange?' · '+state.fromYear+'–'+state.toYear:''
      get('.ct-summary strong').textContent=(rows.length>shown.length?shown.length+' of ':'')+rows.length+(rows.length===1?' entry':' entries')+rangeTag
      get('.ct-results').innerHTML=shown.map(card).join('')||'<p>No entries match these filters. Try another decade or reset the filters.</p>'
      get('.ct-more').hidden=rows.length<=shown.length
      get('.ct-more').textContent='Show '+Math.min(rows.length-shown.length,32)+' more'
      history.replaceState({...history.state,chronology:{...state}},'')
    }
    const change=values=>{
      Object.assign(state,{limit:32},values)
      const brushOnly=Object.keys(values).every(k=>['decade','fromYear','toYear'].includes(k))
      update(!brushOnly)
    }
    input.oninput=()=>change({q:input.value})
    place.onchange=()=>change({place:place.value})
    order.onchange=()=>change({reverse:!!order.selectedIndex})
    fromEl.oninput=()=>{
      const v=Math.min(+fromEl.value,state.toYear)
      change({decade:0,fromYear:v})
    }
    toEl.oninput=()=>{
      const v=Math.max(+toEl.value,state.fromYear)
      change({decade:0,toYear:v})
    }
    this.onclick=e=>{
      const btn=e.target.closest('button')
      if(!btn)return
      const d=btn.dataset
      if('mode' in d)change({mode:d.mode,place:['events','all'].includes(d.mode)?state.place:'',decade:0,fromYear:minYear,toYear:maxYear})
      if('decade' in d){
        const dec=+d.decade
        if(!dec||state.decade===dec)change({decade:0,fromYear:minYear,toYear:maxYear})
        else change({decade:dec,fromYear:Math.max(minYear,dec),toYear:Math.min(maxYear,dec+9)})
      }
      if('remove' in d)change({id:'',decade:0,fromYear:minYear,toYear:maxYear})
      if('clear' in d){
        input.value=''
        change({...initial,id:'',mode:'events',place:'',decade:0,fromYear:minYear,toYear:maxYear})
      }
      if('more' in d){
        const i=state.limit
        change({limit:i+32})
        get('.ct-results').children[i]?.querySelector('a')?.focus({preventScroll:true})
      }
    }
    update()
  }
})
