// Holocaust Memorial Wall — documented relatives and relatives by marriage lost in the Shoah (1940–1945)
// Every entry links to its profile in ARCHIVE.people and preserves exact documentary uncertainty.
window.holocaustMemorial=(()=>{
 const ROSTER=[
  // Sobibor
  {id:'rosel',group:'Sobibor',site:'Sobibor',origin:'Bad Hersfeld · Amsterdam',date:'16 Jul 1943',photo:'G19.jpg',story:8},
  {id:'wronker',group:'Sobibor',site:'Sobibor',origin:'Berlin · Amsterdam',date:'16 Jul 1943',photo:'ev:Arolsen-426154-1.jpg',story:8},
  {id:'myBel',group:'Sobibor',site:'Sobibor',origin:'Eschwege · Gera',date:'3 Jun 1942',photo:'ev:source-f0ee194d716329b15d53d025.jpg'},
  {id:'myMull',group:'Sobibor',site:'Sobibor',origin:'Marisfeld · Eschwege',date:'3 Jun 1942',photo:'ev:source-f0ee194d716329b15d53d025.jpg'},
  {id:'tmCar',group:'Sobibor',site:'Sobibor',origin:'Marisfeld · Eschwege',date:'3 Jun 1942'},
  {id:'tmLou',group:'Sobibor',site:'Sobibor',origin:'Uttrichshausen',date:'3 Jun 1942'},
  {id:'voLo',group:'Sobibor',site:'Sobibor',origin:'Korbach · Kassel',date:'Jun 1942',child:true},
  {id:'voG',group:'Sobibor',site:'Sobibor',origin:'Korbach · Kassel',date:'Jun 1942'},
  {id:'voAlb',group:'Sobibor',site:'Sobibor',origin:'Melsungen · Kassel',date:'Jun 1942'},
  {id:'br1883',group:'Sobibor',site:'Sobibor',origin:'Ghent · Breda',date:'9 Apr 1943'},
  {id:'brLevie',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'9 Apr 1943'},
  {id:'brMaurits',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'9 Apr 1943'},
  {id:'brElis',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'9 Apr 1943'},
  {id:'br1914',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'21 May 1943'},
  {id:'brHersch',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'21 May 1943'},
  {id:'brBob',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'21 May 1943',child:true},
  {id:'brLeo',group:'Sobibor',site:'Sobibor · Dorohucza',origin:'Breda',date:'30 Nov 1943'},
  {id:'brAntje',group:'Sobibor',site:'Sobibor',origin:'Breda',date:'7 May 1943'},
  {id:'deLu',group:'Sobibor',site:'Sobibor',origin:'Bochum · Deventer',date:'9 Apr 1943'},

  // Auschwitz
  {id:'tmKat',group:'Auschwitz',site:'Auschwitz',origin:'Bad Hersfeld · Amsterdam',date:'19 Feb 1943',photo:'ev:Arolsen-130404141-1.jpg'},
  {id:'tmWur',group:'Auschwitz',site:'Auschwitz',origin:'Amsterdam',date:'30 Apr 1943'},
  {id:'tmAal',group:'Auschwitz',site:'Auschwitz',origin:'Amsterdam',date:'19 Feb 1943',child:true},
  {id:'gkat',group:'Auschwitz',site:'Auschwitz',origin:'Bad Hersfeld · Berlin',date:'Deported 1 Mar 1943'},
  {id:'gartu',group:'Auschwitz',site:'Auschwitz',origin:'Spandau · Berlin',date:'Deported 1 Mar 1943'},
  {id:'gjud',group:'Auschwitz',site:'Auschwitz',origin:'Berlin',date:'Deported 1 Mar 1943',child:true},
  {id:'deHer',group:'Auschwitz',site:'Auschwitz',origin:'Bad Wildungen · Deventer',date:'22 Oct 1942'},
  {id:'deLo',group:'Auschwitz',site:'Auschwitz',origin:'Deventer',date:'22 Oct 1942',child:true},
  {id:'deMe',group:'Auschwitz',site:'Auschwitz',origin:'Deventer',date:'22 Oct 1942'},
  {id:'deRos',group:'Auschwitz',site:'Auschwitz',origin:'Abterode · Deventer',date:'22 Oct 1942'},
  {id:'deTh',group:'Auschwitz',site:'Auschwitz',origin:'Deventer',date:'22 Oct 1942',child:true},
  {id:'deDa',group:'Auschwitz',site:'Auschwitz',origin:'Deventer',date:'28 Feb 1943'},
  {id:'deHei',group:'Auschwitz',site:'Auschwitz',origin:'Lochem · Deventer',date:'28 Feb 1943'},
  {id:'wlHug',group:'Auschwitz',site:'Theresienstadt · Auschwitz',origin:'Neuwied',date:'Deported 12 Oct 1944'},
  {id:'brJudith83',group:'Auschwitz',site:'Auschwitz',origin:'Breda',date:'26 Feb 1943'},
  {id:'brPinas95',group:'Auschwitz',site:'Auschwitz · Central Europe',origin:'Breda',date:'31 Mar 1944'},

  // Treblinka
  {id:'myBer',group:'Treblinka',site:'Treblinka',origin:'Eschwege · Naumburg',date:'Transport 29 Sep 1942'},
  {id:'my1862',group:'Treblinka',site:'Treblinka',origin:'Eschwege · Kassel',date:'Transport 29 Sep 1942'},
  {id:'myAma',group:'Treblinka',site:'Treblinka',origin:'Eschwege · Schmalkalden',date:'1942'},
  {id:'fgIK',group:'Treblinka',site:'Treblinka',origin:'Momberg · Frankfurt',date:'1942'},
  {id:'fgJR',group:'Treblinka',site:'Treblinka',origin:'Neukirchen · Momberg',date:'1942'},
  {id:'jos',group:'Treblinka',site:'Theresienstadt · Treblinka',origin:'Bad Hersfeld · Fulda',date:'1942'},
  {id:'lina',group:'Treblinka',site:'Theresienstadt · Treblinka',origin:'Frielendorf · Berlin',date:'Transport 21 Sep 1942'},
  {id:'wgIrm',group:'Treblinka',site:'Theresienstadt · Treblinka',origin:'Neuwied',date:'Transport Sep 1942'},
  {id:'voEm',group:'Treblinka',site:'Theresienstadt · Treblinka',origin:'Affoldern · Korbach',date:'Oct 1942'},
  {id:'fgGol',group:'Treblinka',site:'Theresienstadt · Treblinka',origin:'Mühlbach · Korbach',date:'Oct 1942'},

  // Theresienstadt
  {id:'myEv3',group:'Theresienstadt',site:'Theresienstadt',origin:'Eschwege · Frankfurt',date:'13 Sep 1942',photo:'ev:Terezin-Eva-Wolf-82586.jpg'},
  {id:'fmSara',group:'Theresienstadt',site:'Theresienstadt',origin:'Frielendorf · Darmstadt',date:'23 Nov 1942',photo:'ev:Terezin-Sara-Lorsch-89183.jpg'},
  {id:'fmGerson',group:'Theresienstadt',site:'Theresienstadt',origin:'Frielendorf',date:'18 Oct 1942'},
  {id:'lea',group:'Theresienstadt',site:'Theresienstadt',origin:'Frielendorf',date:'15 May 1943'},
  {id:'wlFra',group:'Theresienstadt',site:'Theresienstadt',origin:'Sonnenberg · Neuwied',date:'Deported Jul 1942'},

  // Riga & Latvia
  {id:'hanna',group:'Riga & Latvia',site:'Riga',origin:'Eschwege · Hamburg',date:'Deported 6 Dec 1941'},
  {id:'else',group:'Riga & Latvia',site:'Riga · Stutthof',origin:'Frielendorf · Kassel',date:'Deported 9 Dec 1941',story:4},
  {id:'tmSeb',group:'Riga & Latvia',site:'Jungfernhof · Riga',origin:'Marisfeld',date:'26 Mar 1942'},
  {id:'tmLau',group:'Riga & Latvia',site:'Riga',origin:'Tann',date:'26 Mar 1942'},
  {id:'tmSus',group:'Riga & Latvia',site:'Riga',origin:'Tann',date:'26 Mar 1942',child:true},
  {id:'tmSte',group:'Riga & Latvia',site:'Riga',origin:'Bad Hersfeld',date:'1942'},
  {id:'tmKaro',group:'Riga & Latvia',site:'Riga · Stutthof',origin:'Bad Hersfeld',date:'6 Jan 1945'},
  {id:'myErna',group:'Riga & Latvia',site:'Riga',origin:'Naumburg · Kassel',date:'Deported 1941'},
  {id:'myHerbD',group:'Riga & Latvia',site:'Riga',origin:'Naumburg · Kassel',date:'Deported 1941'},
  {id:'myMargD',group:'Riga & Latvia',site:'Riga',origin:'Naumburg · Kassel',date:'Deported 1941',child:true},
  {id:'myWernD',group:'Riga & Latvia',site:'Riga',origin:'Naumburg · Kassel',date:'Deported 1941',child:true},
  {id:'myEdiD',group:'Riga & Latvia',site:'Riga',origin:'Naumburg · Kassel',date:'Deported 1941',child:true},
  {id:'voLou',group:'Riga & Latvia',site:'Riga',origin:'Marienhagen · Herford',date:'Deported Dec 1941'},
  {id:'voD',group:'Riga & Latvia',site:'Riga',origin:'Affoldern · Herford',date:'Deported Dec 1941'},
  {id:'voIl',group:'Riga & Latvia',site:'Riga',origin:'Marienhagen · Herford',date:'Deported Dec 1941',child:true},
  {id:'fgLL',group:'Riga & Latvia',site:'Riga',origin:'Nordeck · Marburg',date:'Deported Dec 1941'},
  {id:'max02',group:'Riga & Latvia',site:'Riga',origin:'Bad Hersfeld',date:'Deported to Riga'},
  {id:'julb',group:'Riga & Latvia',site:'Liepāja, Latvia',origin:'Aizpute · Liepāja',date:'1941',photo:'B49.jpg',story:10},
  {id:'hettie',group:'Riga & Latvia',site:'Liepāja, Latvia',origin:'Liepāja',date:'1941',photo:'B50.jpg',story:10},
  {id:'mike',group:'Riga & Latvia',site:'Liepāja, Latvia',origin:'Liepāja',date:'1941',photo:'B49.jpg',story:10},
  {id:'nancy',group:'Riga & Latvia',site:'Liepāja, Latvia',origin:'Liepāja',date:'1941',photo:'B49.jpg',child:true,story:10},
  {id:'alexsh',group:'Riga & Latvia',site:'Aizpute, Latvia',origin:'Aizpute',date:'1941'},
  {id:'luHer',group:'Riga & Latvia',site:'Jelgava, Latvia',origin:'Frauenburg · Jelgava',date:'1941'},
  {id:'luEll',group:'Riga & Latvia',site:'Tukums, Latvia',origin:'Frauenburg · Tukums',date:'1941'},

  // Minsk, Zamosc, Majdanek, Buchenwald, Sachsenhausen, Mauthausen, Brandenburg, Piaski, Lodz/Chelmno
  {id:'tnSel',group:'Other Camps & Ghettos',site:'Minsk',origin:'Hamburg',date:'Deported Nov 1941'},
  {id:'fgBT',group:'Other Camps & Ghettos',site:'Minsk',origin:'Düsseldorf',date:'Deported 10 Nov 1941'},
  {id:'fmErna',group:'Other Camps & Ghettos',site:'Minsk',origin:'Frankfurt',date:'Deported Nov 1941'},
  {id:'ngKurt',group:'Other Camps & Ghettos',site:'Minsk',origin:'Germany · Netherlands',date:'Deported to Minsk',child:true},
  {id:'mal00',group:'Other Camps & Ghettos',site:'Maly Trostinez',origin:'Bad Hersfeld',date:'1942'},
  {id:'tmMax',group:'Other Camps & Ghettos',site:'Bełżyce · Majdanek',origin:'Marisfeld · Themar',date:'20 Oct 1942'},
  {id:'tmCla',group:'Other Camps & Ghettos',site:'Bełżyce',origin:'Bad Hersfeld · Themar',date:'Deported May 1942'},
  {id:'myHeil',group:'Other Camps & Ghettos',site:'Zamość',origin:'Achim · Hamm',date:'Deported 30 Apr 1942'},
  {id:'myWaltB',group:'Other Camps & Ghettos',site:'Łódź · Chełmno',origin:'Naumburg · Cologne',date:'Deported Oct 1941'},
  {id:'tnKat',group:'Other Camps & Ghettos',site:'Deported from Frankfurt',origin:'Rhina · Frankfurt',date:'1943'},
  {id:'wgElf',group:'Other Camps & Ghettos',site:'Piaski',origin:'Neuwied · Mainz',date:'Deported 25 Mar 1942'},
  {id:'waLeo',group:'Other Camps & Ghettos',site:'Dachau · Buchenwald',origin:'Schwarzenborn · Hamburg',date:'17 Feb 1940'},
  {id:'ngBern',group:'Other Camps & Ghettos',site:'Buchenwald',origin:'Bad Hersfeld · Frankfurt',date:'8 Feb 1941'},
  {id:'gheinz',group:'Other Camps & Ghettos',site:'Sachsenhausen',origin:'Bad Hersfeld',date:'16 Apr 1940'},
  {id:'wlLud',group:'Other Camps & Ghettos',site:'Mauthausen',origin:'Sonnenberg',date:'7 Apr 1942'},
  {id:'voE',group:'Other Camps & Ghettos',site:'Brandenburg (T4)',origin:'Affoldern · Neu-Berich',date:'1 Oct 1940'}
 ]

 const GROUPS=['All','Sobibor','Auschwitz','Treblinka','Riga & Latvia','Theresienstadt','Other Camps & Ghettos','Children','Preserved scans']
 window.memorialById=Object.fromEntries(ROSTER.map(r=>[r.id,r]))

 const candleSVG=`<svg class="mem-candle" viewBox="0 0 76 108" fill="none" aria-hidden="true">
  <ellipse cx="38" cy="24" rx="18" ry="20" fill="#e4bf7f" opacity=".16"/>
  <path class="mem-flame" d="M38 10C38 10 46 21 46 28C46 33 42.4 36 38 36C33.6 36 30 33 30 28C30 21 38 10 38 10Z" fill="#f3c978"/>
  <path class="mem-flame" d="M38 18C38 18 42 24.5 42 28.5C42 31.2 40.2 33 38 33C35.8 33 34 31.2 34 28.5C34 24.5 38 18 38 18Z" fill="#fff7dd"/>
  <rect x="37" y="35" width="2" height="5" fill="#9a7a47"/>
  <rect x="24" y="40" width="28" height="54" rx="3" fill="#f2ead6" stroke="#c8b893" stroke-width="1.2"/>
  <rect x="20" y="94" width="36" height="6" rx="2" fill="#b49257"/>
 </svg>`

 function yearsText(p, item){
  const b=p.birth?p.birth.slice(0,4):'?'
  const d=item.date||(p.death?p.death:'date unknown')
  return `${b} – ${d}`
 }

 function cardHTML(item){
  const p=P[item.id]
  if(!p)return ''
  const scanBtn=item.photo?`<button data-photo="${esc(item.photo)}">View original scan</button>`:''
  const storyLink=item.story!=null?href('story/'+item.story,'Read exhibition ↗'):''
  const childBadge=item.child?'<span class="mem-badge mem-badge-child">Child</span>':''
  return `<article class="mem-card${item.child?' mem-child':''}" data-group="${esc(item.group)}" data-child="${item.child?'1':'0'}" data-scan="${item.photo?'1':'0'}" data-search="${esc(norm(p.name+' '+item.site+' '+item.origin+' '+item.date+' '+(p.note||'')))}">
   <div class="mem-card-top">
    <h3>${href('bio/'+item.id,esc(p.name))}</h3>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${childBadge}<span class="mem-badge">${esc(item.site)}</span></div>
   </div>
   <div class="mem-meta">
    <span><strong>${esc(yearsText(p,item))}</strong></span>
    <span>${esc(item.origin)}</span>
   </div>
   <p class="mem-note">${esc(p.note||'Documented in the family archive and memorial records.')}</p>
   <div class="mem-card-foot">
    ${href('bio/'+item.id,'Profile & sources')}
    ${href('tree/'+item.id,'Family tree')}
    ${scanBtn}${storyLink}
   </div>
  </article>`
 }

 function bind(){
  const root=document.querySelector('.mem-root')
  if(!root)return
  let active='All'
  const input=root.querySelector('.mem-search')
  const count=root.querySelector('.mem-count')
  const cards=[...root.querySelectorAll('.mem-card')]
  const empty=root.querySelector('.mem-empty')
  function apply(){
   const q=norm(input?input.value:'')
   let shown=0
   for(const c of cards){
    const gOk=active==='All'||(active==='Children'?c.dataset.child==='1':active==='Preserved scans'?c.dataset.scan==='1':c.dataset.group===active)
    const qOk=!q||c.dataset.search.includes(q)
    const vis=gOk&&qOk
    c.hidden=!vis
    if(vis)shown++
   }
   if(count)count.textContent=shown+' of '+cards.length+' remembered'
   if(empty)empty.hidden=shown>0
  }
  root.querySelectorAll('.mem-chip').forEach(btn=>{
   btn.onclick=()=>{
    active=btn.dataset.filter
    root.querySelectorAll('.mem-chip').forEach(b=>b.classList.toggle('active',b===btn))
    apply()
   }
  })
  if(input)input.oninput=apply
  apply()
 }

 return function renderMemorial(){
  const visible=ROSTER.filter(x=>P[x.id]&&inFamily(x.id))
  const total=visible.length
  const children=visible.filter(x=>x.child).length
  const scans=visible.filter(x=>x.photo).length
  const sites=new Set(visible.map(x=>x.group)).size
  setTimeout(bind,0)

  const scopeNotice=total===0?`<div class="mem-scope-note"><p>You are currently viewing the <strong>${esc(family)}</strong> branch filter. No Cainer-side relatives are currently documented as Holocaust victims (targeted Yad Vashem searches across Botoșani, Virbalis, Vištytis, and Vilkaviškis are logged in ${href('research/Cainer','Cainer research notes')}; unlinked namesakes are kept off this wall). WWII military casualties on the Cainer side are documented on ${href('bio/maurkam','L/Cpl Maurice Kaminsky, MM')} (Italy, 1944) and provisional relative ${href('bio/samgil','Gnr Samuel Gilbert')} (Germany, 1945). The ${ROSTER.length} documented relatives lost in the Holocaust currently appear in the Bernitz, Goldschmidt, Meyberg, and Dutch Cohen extended networks.</p><a class="btn" href="${esc(familyURL('both','#memorial'))}">View all ${ROSTER.length} in Both families</a></div>`:''

  return `<div class="mem-root">
   <section class="mem-hero" aria-label="Holocaust Memorial">
    <div class="mem-hero-grid">
     <div>
      <div class="mem-kicker"><span>Holocaust Memorial</span><span class="mem-hebrew" lang="he" dir="rtl">לזכרם · In Memory</span></div>
      <h1>Family Members Lost in the Shoah</h1>
      <p>This memorial brings together ${total||ROSTER.length} family members and relatives by marriage across Germany, the Netherlands, and Latvia who were murdered, deported to extermination camps, or lost under Nazi persecution between 1940 and 1945. Exact death dates are distinguished from transport dates and unresolved fates.</p>
     </div>
     ${candleSVG}
    </div>
    <div class="mem-stats">
     <div class="mem-stat"><strong>${total}</strong><span>Documented family members remembered</span></div>
     <div class="mem-stat"><strong>${children}</strong><span>Children under 18</span></div>
     <div class="mem-stat"><strong>${scans}</strong><span>With preserved scans or photographs</span></div>
     <div class="mem-stat"><strong>${sites}</strong><span>Camps, ghettos &amp; sites represented</span></div>
    </div>
   </section>

   ${scopeNotice}

   <div class="mem-section-head">
    <h2>Preserved Artefacts &amp; Exhibitions</h2>
    <p>Original documents, postcards, and photographs saved offline in the family archive.</p>
   </div>
   <div class="mem-artefacts">
    <div class="mem-art">
     <div class="label">Interactive Exhibition · 12 Scans</div>
     <h3>Rosel &amp; Paul Wronker</h3>
     <p>Seven chapters tracing Rosel Goldschmidt and Paul Wronker from Bad Hersfeld and Merwedeplein in Amsterdam to Vught, Westerbork, and Sobibor (16 July 1943).</p>
     <div class="mem-art-links">${href('story/8','Open exhibition ↗')}${href('documents/rosel-paul-vught','Compare Vught cards')}<button data-photo="G19.jpg">1939 bench portrait</button></div>
    </div>
    <div class="mem-art">
     <div class="label">Handwritten Postcard · 18 May 1942</div>
     <h3>Hermann &amp; Bella Müller</h3>
     <p>Both sides of Hermann’s postcard from Eschwege to his nephew Meinhold in Sweden, written days before their deportation to Sobibor on 1 June 1942.</p>
     <div class="mem-art-links">${href('documents/hermann-postcard','Side-by-side viewer ↗')}${href('research/Themar','Read Themar notes')}</div>
    </div>
    <div class="mem-art">
     <div class="label">Original Archival Scans</div>
     <h3>Terezín &amp; Amsterdam Records</h3>
     <p>Visually verified Terezín death notices for Eva Wolf (13 Sep 1942) and Sara Lorsch (23 Nov 1942), plus Käthe Wurms-Nuszbaum’s Jewish Council cards.</p>
     <div class="mem-art-links">${href('documents/eva-wolf','Eva Wolf ↗')}${href('documents/sara-lorsch','Sara Lorsch ↗')}${href('documents/kathe-wurms','Käthe Wurms ↗')}</div>
    </div>
   </div>

   <div class="mem-section-head">
    <h2>Wall of Names</h2>
    <p>Select any name to inspect their full profile, family relationships, and source citations.</p>
   </div>
   <div class="mem-controls">
    <div class="mem-search-row">
     <input class="mem-search" type="search" placeholder="Filter by name, town, camp, or year…" aria-label="Filter memorial wall">
     <span class="mem-count" aria-live="polite"></span>
    </div>
    <div class="mem-chips" role="group" aria-label="Filter by site or category">
     ${GROUPS.map(g=>`<button class="mem-chip${g==='All'?' active':''}" data-filter="${esc(g)}">${esc(g)}</button>`).join('')}
    </div>
   </div>

   <div class="mem-wall">
    ${visible.map(cardHTML).join('')}
   </div>
   <div class="mem-empty" hidden>No entries match that filter. Try clearing the search or choosing “All”.</div>

   <div class="mem-footer-note">
    <p><strong>Scope and evidence:</strong> This wall commemorates documented victims and deported relatives whose fate is recorded in civil registers, Arolsen Archives cards, Terezín death notices, Joods Monument, Stolpersteine biographies, and Charles Bernitz’s family books. Relatives who survived deportation—such as ${href('bio/fgRL','Ruth Spier Lion')}, who returned from Riga—are intentionally kept separate.</p>
    <p>Where an exact date of murder is unrecorded, the date of deportation or transport is stated explicitly. Research into additional relatives—including the Latvian communities of Aizpute and Liepāja and the remaining names on Charles’s Breda memorial list—remains ongoing.</p>
   </div>
  </div>`
 }
})()
