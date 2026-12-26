;(()=>{
const year=d=>Number(d?.slice(0,4))
const start=()=>Math.min(...all.map(p=>year(p.birth)).filter(Boolean))
const finish=()=>Math.max(new Date().getFullYear(),...all.flatMap(p=>[year(p.birth),year(p.death)]).filter(Boolean))
const marriage=e=>/\b(marry|marries|wedding)\b/i.test(e[4])
const couple=e=>list(e[5]).map(k=>P[k].name).join(' & ')
const eventCard=e=>`<article class="er-fact">
 <div class="label">${date(e[0])} · ${href('atlas/'+encodeURIComponent(e[1]),esc(e[1])+' ↗')}</div>
 <h3>${esc(e[4])}</h3><div class="chips">${list(e[5]).map(person).join('')}</div>
 <div class="er-src">Sources ${list(e[6]).map(source).join(' ')}</div></article>`
const byYear=y=>events.filter(e=>year(e[0])===y)
const context=y=>{
  const museum='https://encyclopedia.ushmm.org/content/en/article/'
  let text,url,title='US Holocaust Memorial Museum'
  if(y>=1933&&y<=1939){
    text='After the Nazis came to power in 1933, persecution drove increasing numbers of Jewish families to seek refuge outside Germany. Immigration restrictions often limited where they could go.'
    url=museum+'german-jewish-refugees-1933-1939'
  }else if(y>=1942&&y<=1945){
    text='In July 1942, German authorities began deportations from Westerbork in the occupied Netherlands to killing centres in German-occupied Poland.'
    url=museum+'westerbork'
  }else if(y>=1841&&y<=1921&&(y-1841)%10===0){
    text='This was a census year in England and Wales. A return records the household on census night, so a visitor can appear alongside the family.'
    title='The National Archives'
    url='https://www.nationalarchives.gov.uk/help-with-your-research/research-guides/census-records/'
  }else return ''
  return `<div class="er-context"><div class="label">Historical context</div><p>${text}</p><a class="link" href="${url}" target="_blank" rel="noreferrer">${title} ↗</a></div>`
}
window.familyYear=(value=1900)=>`<family-year data-year="${esc(value)}"></family-year>`
customElements.define('family-year',class extends HTMLElement{
 connectedCallback(){
   const first=start(),last=finish()
   let y=Math.max(first,Math.min(last,parseInt(this.dataset.year,10)||1900)),mode='life',limit=24
   const q=s=>this.querySelector(s)
   this.innerHTML=`<div class="label">Family through time</div><h1>Who was here in <output>${y}</output>?</h1>
    <div class="er-time"><button data-stepyear="-1" aria-label="Previous year">←</button>
    <input type="range" min="${first}" max="${last}" value="${y}" aria-label="Year">
    <input type="number" min="${first}" max="${last}" value="${y}" aria-label="Enter year">
    <button data-stepyear="1" aria-label="Next year">→</button></div>
    <div class="er-jumps">${[first,1811,1855,1900,1918,1939,1943,1975,last].map(v=>`<button data-yearpick="${v}">${v}</button>`).join('')}</div>
    <div class="er-split"><section>
    <div class="er-tabs" role="group" aria-label="Family members"></div>
    <p class="er-note"></p><input type="search" placeholder="Find a name in this year" aria-label="Find a name in this year">
    <div class="er-list"></div><button class="btn er-more">Show more</button>
    </section><section class="er-evidence"></section></div>`
   const search=q('input[type=search]'),slider=q('input[type=range]'),number=q('input[type=number]')
   let groups={}
   const people=()=>{
     const words=list(norm(search.value))
     const filtered=groups[mode].filter(p=>words.every(w=>norm(p.name).includes(w)))
     q('.er-list').innerHTML=filtered.slice(0,limit).map(p=>{
       const detail=mode==='life'?(y-year(p.birth)===0?'Born this year':'Age '+(y-year(p.birth))):date(p[mode])
       return href('tree/'+p.id,`<span>${esc(p.name)}<small>${esc(p.birth?.slice(0,4)||'?')} – ${esc(p.death?.slice(0,4)||'')}</small></span><b>${detail}</b>`,'er-row')
     }).join('')||'<p>No matching names in this group.</p>'
     q('.er-more').hidden=filtered.length<=limit
   }
   const update=()=>{
     slider.value=number.value=y
     q('output').value=y
     q('[data-stepyear="-1"]').disabled=y===first
     q('[data-stepyear="1"]').disabled=y===last
     for(const b of this.querySelectorAll('[data-yearpick]'))b.setAttribute('aria-pressed',+b.dataset.yearpick===y)
     groups={
       life:all.filter(p=>p.birth&&p.death&&year(p.birth)<=y&&year(p.death)>=y),
       birth:all.filter(p=>year(p.birth)===y),
       death:all.filter(p=>year(p.death)===y)
     }
     for(const [k,rows] of Object.entries(groups))rows.sort((a,b)=>a[k==='death'?'death':'birth'].localeCompare(b[k==='death'?'death':'birth'])||a.name.localeCompare(b.name))
     q('.er-tabs').innerHTML=Object.entries({life:'Lifespans',birth:'Births',death:'Deaths'}).map(([k,title])=>`<button data-period="${k}" aria-pressed="${k===mode}">${title} <strong>${groups[k].length}</strong></button>`).join('')
     q('.er-note').textContent=mode==='life'?'People with both dates whose lives overlap this year. Age is the year minus the birth year and may be one year high.':'Select a name to see the family record and sources.'
     const rows=byYear(y),weddings=rows.filter(marriage),others=rows.filter(e=>!marriage(e))
     const near=[...new Set(events.map(e=>year(e[0])))].sort((a,b)=>Math.abs(a-y)-Math.abs(b-y)).slice(0,3)
     q('.er-evidence').innerHTML=(weddings.length?'<h2>Weddings</h2>'+weddings.map(eventCard).join(''):'')+
      (others.length?'<h2>In the records</h2>'+others.map(eventCard).join(''):'')+
      (!rows.length?`<h2>Nearby years</h2><p>No selected events for ${y}. Explore these years with surviving accounts.</p><div class="er-jumps">${near.map(n=>`<button data-yearpick="${n}">${n}</button>`).join('')}</div>`:'')+
      context(y)+href('journeys','Follow family journeys '+icon('right'),'link')
     people()
   }
   const go=n=>{
     y=Math.min(last,Math.max(first,Math.round(n)))
     limit=24
     history.replaceState(null,'','#year/'+y)
     update()
   }
   slider.oninput=()=>go(+slider.value)
   number.onchange=()=>go(+number.value||y)
   number.onkeydown=e=>{if(e.key==='Enter')number.blur()}
   search.oninput=()=>{limit=24;people()}
   q('.er-more').onclick=()=>{const i=limit;limit+=24;people();q('.er-list').children[i]?.focus({preventScroll:true})}
   this.onclick=e=>{
     const d=e.target.closest('button')?.dataset
     if(!d)return
     if(d.stepyear)go(y+Number(d.stepyear))
     if(d.yearpick)go(+d.yearpick)
     if(d.period){mode=d.period;limit=24;update();q('[data-period="'+mode+'"]').focus({preventScroll:true})}
   }
   update()
 }
})

window.familyJourneys=()=>'<family-journeys></family-journeys>'
customElements.define('family-journeys',class extends HTMLElement{
 disconnectedCallback(){clearInterval(this.timer);this.observer?.disconnect()}
 connectedCallback(){
   const routes=[
     ['Solomon Kanner','Romania to Greater Manchester','solk',['1864','1889-12-16','1901-08-31','1906-04-28','1912-07-30']],
     ['Simon Goldman','Virbalis to Leeds','simong',['1856','1881-04-03','1891-04-05']],
     ['Mark Goldman','Leeds and Manchester','marksg',['1912-03-24','1932','1947-07-06']],
     ['Marilyn Raskin','Leeds to Louisiana','marrask',['1941-06-13','1961-06-14','2018-02-22']],
     ['Jakob & Jettchen','Hamburg to Cape Town','jakob',['1939-04-21','1939-05-08']],
     ['Paul Blum','From Frielendorf to Johannesburg','paul',['1904-11-24','1936-05-28','1937-12-03','1937-12-05']],
     ['Grete Goldschmidt','From Hersfeld to Johannesburg','grete',['1912-10-03','1914','1933-07-12','1937-12-03']],
     ['Theresa Herzenberg','Arrival in New York and the Bronx censuses','therhz',['1914-05-11','1920-01-15','1930-04-24']],
     ['Kate Cohen','From London to Johannesburg','kate',['1897-09-08','1919-09-15']],
     ['Rosel Goldschmidt','From Hersfeld to Amsterdam, then deportation and murder','rosel',['1900-08-20','1914','1936-04-15','1937-11-16','1942-07-22','1943-05-25','1943-07-02','1943-07-13','1943-07-16']]
   ].map(([name,subtitle,id,dates])=>({name,subtitle,rows:dates.map(d=>events.find(e=>e[0]===d&&list(e[5]).includes(id))).filter(Boolean)})).filter(r=>r.rows.length>1)
   const q=s=>this.querySelector(s)
   let current=0,i=0
   this.innerHTML=`<div class="label">Places in the records</div><h1>Family journeys</h1>
    <div class="er-jumps">${routes.map((r,n)=>`<button data-journey="${n}">${esc(r.name)}</button>`).join('')}</div>
    <div class="er-journey"><div>
     <div class="er-map"><svg aria-hidden="true" preserveAspectRatio="none"><path class="er-world" vector-effect="non-scaling-stroke" d="${world.join('')}"/><g></g></svg><div class="er-marks"></div>
     <small>Natural Earth · approximate locations</small></div>
     <p class="er-note">Lines connect places mentioned in records. They do not trace the actual route or show every stop.</p>
    </div><section><h2></h2>
     <div class="er-jumps"><button data-back aria-label="Previous event">←</button><button data-play>Play</button><button data-next aria-label="Next event">→</button><span></span></div>
     <div class="er-current" aria-live="polite"></div><div class="er-stops"></div></section></div>`
   const stop=()=>{clearInterval(this.timer);this.timer=null;q('[data-play]').textContent='Play'}
   const update=()=>{
     const {rows,subtitle}=routes[current]
     q('h2').textContent=subtitle
     for(const b of this.querySelectorAll('[data-journey]'))b.setAttribute('aria-pressed',+b.dataset.journey===current)
     q('[data-back]').disabled=i===0
     q('[data-next]').disabled=i===rows.length-1
     q('.er-journey .er-jumps span').textContent=(i+1)+' / '+rows.length
     q('.er-current').innerHTML=eventCard(rows[i])
     q('.er-stops').innerHTML=rows.map((e,n)=>`<button data-stop="${n}" aria-pressed="${i===n}">${date(e[0])} · ${esc(e[1])}</button>`).join('')
     const xs=rows.map(e=>e[2]),ys=rows.map(e=>-e[3])
     const cx=(Math.max(...xs)+Math.min(...xs))/2,cy=(Math.max(...ys)+Math.min(...ys))/2
     const ratio=q('.er-map').clientWidth/q('.er-map').clientHeight/Math.cos(cy*Math.PI/180)
     const h=Math.max(2,(Math.max(...ys)-Math.min(...ys))*1.3,(Math.max(...xs)-Math.min(...xs))*1.3/ratio),w=ratio*h
     q('svg').setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].join(' '))
     const coord=n=>[xs[n],ys[n]].join(',')
     q('g').innerHTML=rows.map((e,n)=>n&&n<=i&&coord(n)!==coord(n-1)?`<path class="${n===i?'er-line':''}" d="M${coord(n-1)} L${coord(n)}" pathLength="1" vector-effect="non-scaling-stroke"/>`:'').join('')
     q('.er-marks').innerHTML=rows.map((e,n)=>n<=i?`<i class="${i===n?'er-now':''}" style="left:${50+(xs[n]-cx)/w*100}%;top:${50+(ys[n]-cy)/h*100}%">${i===n?`<b style="right:${xs[n]>cx?'0':'auto'}">${esc(e[1])}</b>`:''}</i>`:'').join('')
     if(i===rows.length-1)stop()
   }
   this.onclick=e=>{
     const d=e.target.closest('button')?.dataset
     if(!d)return
     const playing=this.timer
     stop()
     if('play' in d){
       if(playing)return
       if(i===routes[current].rows.length-1)i=0
       else i++
       q('[data-play]').textContent='Pause'
       this.timer=setInterval(()=>{i++;update()},5500)
     }
     if(d.journey){current=+d.journey;i=0}
     if('back' in d)i--
     if('next' in d)i++
     if(d.stop)i=+d.stop
     update()
     if(d.stop)q('[data-stop="'+i+'"]').focus({preventScroll:true})
   }
   update()
   this.observer=new ResizeObserver(update)
   this.observer.observe(q('.er-map'))
 }
})
window.familyStats=()=>'<family-stats></family-stats>'
customElements.define('family-stats',class extends HTMLElement{
 connectedCallback(){
   const q=s=>this.querySelector(s)
   const today=new Date()
   const marriages=events.filter(marriage)
   const entries=all.flatMap(p=>['birth','death'].filter(k=>p[k]?.length===10).map(k=>({d:p[k],label:k==='birth'?'Birth':'In memory',name:p.name,link:'tree/'+p.id})))
   for(const e of marriages.filter(e=>e[0].length===10))entries.push({d:e[0],label:'Wedding',name:couple(e),link:'year/'+year(e[0])})
   entries.sort((a,b)=>a.d.slice(5).localeCompare(b.d.slice(5))||a.d.localeCompare(b.d))
   const totals=[['People',all.length,'tree/'+familyRoot],['Birth dates',all.filter(p=>p.birth).length,'records/birth'],['Death dates',all.filter(p=>p.death).length,'records/death'],['Wedding entries',marriages.length,'timeline'],['Places',new Set(events.map(e=>e[1])).size,'atlas'],['Stories',stories.length,'stories']]
   const decades=new Map()
   for(const p of all){
     if(!p.birth)continue
     const n=Math.floor(year(p.birth)/10)*10
     decades.set(n,(decades.get(n)||0)+1)
   }
   const high=Math.max(...decades.values())
   this.innerHTML=`<div class="label">Inside the collection</div><h1>Family in numbers</h1>
    <div class="er-counts">${totals.map(([label,n,path])=>href(path,'<b>'+n.toLocaleString('en-GB')+'</b>'+label+' ↗')).join('')}</div>
    <div class="er-split"><section><h2>Anniversaries</h2>
     <p class="er-note">Only records with a known day and month appear here. Weddings count ceremonies separately.</p>
     <div class="er-month"><select aria-label="Month">${Array.from({length:12},(_,m)=>`<option value="${String(m+1).padStart(2,'0')}" ${today.getMonth()===m?'selected':''}>${new Date(2000,m,1).toLocaleString('en-GB',{month:'long'})}</option>`).join('')}</select>
      <select aria-label="Anniversary type"><option value="">All entries</option><option>Birth</option><option>Wedding</option><option>In memory</option></select></div>
     <div class="er-calendar"></div></section>
    <section><h2>Births by decade</h2><p class="er-note">Counts reflect coverage in this archive. Select a decade to explore individual years.</p>
     ${Array.from(decades).sort(([a],[b])=>a-b).map(([n,count])=>`<details class="er-decade"><summary>${n}s <i style="width:${count/high*60}%"></i><b>${count}</b></summary><div class="er-jumps">${Array.from({length:10},(_,i)=>n+i>finish()?'':href('year/'+(n+i),n+i)).join('')}</div></details>`).join('')}
    </section></div>`
   const update=()=>{
     const [m,k]=this.querySelectorAll('select')
     const matches=entries.filter(r=>r.d.slice(5,7)===m.value&&(!k.value||k.value===r.label))
     q('.er-calendar').innerHTML=matches.map(r=>href(r.link,`<span><small>${esc(r.label)}</small>${esc(r.name)}</span><b>${date(r.d)}</b>`,'er-row')).join('')||'<p>No dated entries in this selection.</p>'
   }
   this.onchange=update
   update()
 }
})
})()

