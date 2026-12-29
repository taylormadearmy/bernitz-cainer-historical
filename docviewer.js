// Side-by-Side Document & Transcription Viewer — original archival scans paired with verified readings
window.documentViewer=(()=>{
 const DOCS=[
  {
   id:'eva-wolf',
   title:'Eva Wolf née Meyberg — Terezín Death Notice',
   short:'Eva Wolf · 1942',
   date:'13 September 1942',
   archive:'National Archives Prague, Židovské matriky, Ohledací listy — Ghetto Terezín, Svazek 37 (holocaust.cz doc 82586)',
   ref:'Sterbematrik 5823 · Transport XII/1, no. 993',
   people:['myEv3','myJac','myBel'],
   finding:'Resolves the conflicting death dates: the original form unambiguously records 13 September 1942 (13. IX. 1942) at 6 p.m., examined at 18:40 the same evening, rather than Nickel’s printed 23 September. It also preserves her last Frankfurt address, Wöhlerstraße 6.',
   sides:[
    {label:'Death notice (front)',img:'ev:Terezin-Eva-Wolf-82586.jpg',caption:'Original Terezín Todesfallanzeige for Eva Wolf geb. Meyberg, dated 13 September 1942.',
     callouts:[
      {label:'Name & Transport XII/1',box:[0.05,0.14,0.9,0.16]},
      {label:'Frankfurt address & Birth',box:[0.05,0.28,0.9,0.18]},
      {label:'Death date 13. IX. 1942',box:[0.05,0.48,0.9,0.22]}
     ]}
   ],
   original:[
    'Name: Wolf Eva geb. Meyberg · Vorname: Eva · Tr. Nr.: XII/1 993 (988 gestrichen)',
    'Geboren am: 10.12.1863 in Eschwege · Beruf: ohne · Relig.: mos · Geschl.: weiblich · Staatszugehörigkeit: D.R.',
    'Letzter Wohnort: Frankfurt a. M., Wöhlerstr. 6',
    'Wohnhaft in Theresienstadt: Gebäude No. L 223, Zimmer No. 113',
    'Sterbetag: 13. IX. 1942 · Sterbestunde: 18 h abends · Sterbeort: Theresienstadt',
    'Behandelnder Arzt: Dr. Oskar Weißbrot · Krankheit: ENTERITIS · Darmkatarrh',
    'Totenbeschau: Dr. Silbermann, 13. 9. 1942, 18h 40\' · Stempel: Dodatečný zápis nařízen, 24. IX. 1942'
   ],
   translation:[
    'Name: Eva Wolf née Meyberg · Transport XII/1, number 993 (from Frankfurt am Main, 19 August 1942)',
    'Born 10 December 1863 in Eschwege · Religion: Mosaic (Jewish) · Nationality: German Reich',
    'Last home address: Wöhlerstraße 6, Frankfurt am Main',
    'Theresienstadt quarters: Building L 223, Room 113',
    'Died 13 September 1942 at 6:00 p.m. in Theresienstadt; attending physician Dr. Oskar Weißbrot; recorded illness: enteritis (intestinal catarrh)',
    'Post-mortem examination at 6:40 p.m. on 13 September 1942; Czech registry stamp ordering a supplementary entry on 24 September 1942'
   ]
  },
  {
   id:'sara-lorsch',
   title:'Sara Lorsch née Moses — Terezín Death Notice',
   short:'Sara Lorsch · 1942',
   date:'23 November 1942',
   archive:'National Archives Prague, Židovské matriky, Ohledací listy — Ghetto Terezín (holocaust.cz doc 89183)',
   ref:'Sterbematrik 12902 · Transport XVII/1-1137',
   people:['fmSara','fmGerson'],
   finding:'Visually verifies Sara Moses Lorsch’s Frielendorf birthplace (29 May 1861), her last address in Darmstadt (Eschollbrückestraße 41), her Theresienstadt quarters (L 421, room 10), and her death on 23 November 1942 at 2 p.m.',
   sides:[
    {label:'Death notice (front)',img:'ev:Terezin-Sara-Lorsch-89183.jpg',caption:'Original Terezín Todesfallanzeige for Sara Lorsch geb. Moses, dated 23 November 1942.',
     callouts:[
      {label:'Name & Transport XVII/1',box:[0.05,0.14,0.9,0.16]},
      {label:'Frielendorf birth & Darmstadt',box:[0.05,0.28,0.9,0.20]},
      {label:'Death 23.11.1942',box:[0.05,0.50,0.9,0.22]}
     ]}
   ],
   original:[
    'Name: Lorsch geb. Moses · Vorname: Sara · Tr. Nr.: XVII/1-1137 · Sterbematrik: 12902',
    'Geboren am: 29.5.1861 in Frielendorf, Bezirk Kr. Ziegenhain · Stand: Witwe · Relig.: mos.',
    'Letzter Wohnort: Darmstadt, Eschollbrückestr. 41 · Kennkarte No. A 00295, Polizeidir. Giessen',
    'Wohnhaft in Theresienstadt: Gebäude No. L 421, Zimmer No. 10',
    'Sterbetag: 23.11.1942 · Sterbestunde: 14 h · Behandelnder Arzt: Dr. Vera Waldstein',
    'Krankheit / Todesursache: MARASMUS SENILIS Altersschwäche',
    'Totenbeschau: Dr. Franziska Frankl, 23.11.1942 17.35h · Beisetzung: 25.11.1942 15 h'
   ],
   translation:[
    'Name: Sara Lorsch née Moses, widow · Transport XVII/1, number 1137 · Death register 12902',
    'Born 29 May 1861 in Frielendorf, Ziegenhain district · Jewish',
    'Last address: Eschollbrückestraße 41, Darmstadt (ID card A 00295, Gießen police)',
    'Theresienstadt quarters: Building L 421, Room 10',
    'Died 23 November 1942 at 2:00 p.m.; attending physician Dr. Vera Waldstein; recorded cause: senile marasmus / debility',
    'Post-mortem examination by Dr. Franziska Frankl on 23 November 1942 at 5:35 p.m.; burial/cremation 25 November 1942 at 3:00 p.m.'
   ]
  },
  {
   id:'kathe-wurms',
   title:'Käthe Wurms-Nuszbaum — Amsterdam Jewish Council Cards',
   short:'Käthe Wurms · 1942–43',
   date:'1942 – 16 February 1943',
   archive:'Arolsen Archives, 1.2.4.2, Reference Code 01020402 311, DocID 130404141',
   ref:'Joodsche Raad cards K 219 & K 185 · Stempel 16/92642 · 12032',
   people:['tmKat','tmWur','tmAal','tmEls','tmNus'],
   finding:'Red crayon “tr 16-2-43” across both original cards confirms the 16 February 1943 Westerbork–Auschwitz transport, settling the conflicting Sobibor note in the Bad Hersfeld list. The cards also preserve Käthe’s seamstress work, trilingual commercial education, transfer to Westerbork on 28 November 1942, failed petitions, and Barrack 64 Red Cross letter on 27 January 1943.',
   sides:[
    {label:'Card 1 · Front',img:'ev:Arolsen-130404141-1.jpg',caption:'Joodsche Raad card K 219: address, husband Izaak, daughter Aaltje, JCB seamstress work, Westerbork date 28.11.42, red crayon tr 16-2-43.',
     callouts:[
      {label:'Name & Hersfeld birth',box:[0.04,0.06,0.92,0.22]},
      {label:'Red crayon tr 16-2-43',box:[0.35,0.18,0.55,0.34]},
      {label:'JCB seamstress & education',box:[0.04,0.50,0.92,0.42]}
     ]},
    {label:'Card 1 · Back',img:'ev:Arolsen-130404141-2.jpg',caption:'Reverse of Card 1 with filing annotations (11017, RR).'},
    {label:'Card 2 · Front',img:'ev:Arolsen-130404141-3.jpg',caption:'Joodsche Raad card K 185: dated petition entries from 28 Nov to 9 Dec 1942 and red crayon tr 16-2-43.'},
    {label:'Card 2 · Back',img:'ev:Arolsen-130404141-4.jpg',caption:'Reverse of Card 2: “Am 27.I.43. bar 64 (Roodekruisbrief)”.'}
   ],
   original:[
    'WURMS-Nuszbaum, Käthe · 22.5.13 Hersfeld · Nederl. · Chr. de Wetstr. 16 III Amsterdam',
    'Wurms, Izaak 5.5.12 · Aaltje 21.8.39 · 28.11.42 Wbk · [rood potlood:] tr 16-2-43',
    'naaister JCB Rynstr. 35 1.10.42 · JR B 1082 naaister JCB · Gesperrt wegens: functie',
    'diplomas: handelsschool, corresp. Fr. D. Eng. steno D. huishoud, onderlegd',
    '28/11 > Werkt op atelier J.C.B. JR. · 29/11 > kan request worden ingediend?',
    '30/11 < Verzoeke interventie bij Plüth voor mijn tewerkstelling als kleermaker in Wbk.',
    '1/12 < niets aan te doen · 9 DEC. 1942 < Gesuch eingereicht als Kriegswaise',
    'Achterzijde: Am 27.I.43. bar 64 (Roodekruisbrief)'
   ],
   translation:[
    'Käthe Wurms-Nuszbaum, born 22 May 1913 in Bad Hersfeld, Dutch nationality, living at Christiaan de Wetstraat 16 III, Amsterdam',
    'Husband: Izaak Wurms (5 May 1912); daughter: Aaltje (21 August 1939). Taken to Westerbork on 28 November 1942. Red crayon: Transport 16 February 1943 (Auschwitz-Birkenau)',
    'Seamstress at the Jewish Clothing Bureau (JCB), Rijnstraat 35 from 1 October 1942 (exempted by function)',
    'Education: commercial school; correspondence in French, German, and English; German shorthand; household training',
    '28–30 Nov 1942: Requesting intervention for employment as a tailor in Westerbork · 1 Dec: “nothing can be done” · 9 Dec 1942: “Petition submitted as war orphan”',
    'Reverse: “On 27 January 1943, Barrack 64 (Red Cross letter)”'
   ]
  },
  {
   id:'hermann-postcard',
   title:'Hermann Müller — Handwritten Postcard to Sweden',
   short:'Hermann Müller · 1942',
   date:'Written 18 May · Postmarked 19 May 1942',
   archive:'Themar Jewish Families Collection, Letter 70 (judeninthemar.org)',
   ref:'Obermarkt 20, Eschwege → Alingsås, Sweden',
   people:['myMull','myBel','tmMei'],
   finding:'Examining both original sides resolved a one-day discrepancy: Hermann dated the message 18 May 1942 at lower left, while the Eschwege postmark reads 19 May. Twelve days later he and Bella Meyberg were deported and murdered at Sobibor on 3 June 1942.',
   sides:[
    {label:'Message side (18 May 1942)',img:'ev:source-f0ee194d716329b15d53d025.jpg',caption:'Hermann Müller’s handwritten message to his nephew Meinhold in Sweden, dated 18 May 1942 at lower left.'},
    {label:'Address & postmark (19 May 1942)',img:'ev:source-06121528de9ff5ea4485687c.jpg',caption:'Return address Obermarkt 20, Eschwege; postmarked 19 May 1942, addressed to Alingsås, Sweden.'}
   ],
   original:[
    'Absender: Hermann Israel Müller, Eschwege, Obermarkt 20',
    'Empfänger: Meinhold Müller, Alingsås, Schweden · Poststempel: Eschwege, 19.5.42',
    'Handschriftliches Datum links unten: 18.5.42 · Unterschrift: Onkel Hermann'
   ],
   translation:[
    'Sender: Hermann Müller, Obermarkt 20, Eschwege · Recipient: his nephew Meinhold Müller in Alingsås, Sweden',
    'Written on 18 May 1942 (lower left) and postmarked in Eschwege on 19 May 1942',
    'Hermann asks Meinhold to send news via Aunt Bella’s brother, asks how he is getting on and what work he is doing, and signs “Uncle Hermann”.'
   ]
  },
  {
   id:'rosel-paul-vught',
   title:'Rosel & Paul Wronker — Vught & Jewish Council Cards',
   short:'Rosel & Paul · 1943',
   date:'25 May – 16 July 1943',
   archive:'Arolsen Archives, 1.2.4.2 (01020402 311) & Camp Vught Prisoner Files',
   ref:'DocIDs 130403985, 130403983, 426157 (Rosel #93999) & 426154 (Paul #93989)',
   people:['rosel','wronker','grete','jakob','jettchen'],
   finding:'Establishes their Amstellaan 74 address, working lives (Rosel as shoe saleswoman and seamstress; Paul in nursing at Rusthuis Euterpe and as an electrician), consecutive Vught prisoner numbers (93989 & 93999), arrival at Vught on 25 May 1943, and transfer to Westerbork on 2 July 1943.',
   sides:[
    {label:'Rosel · Vught Front',img:'ev:Arolsen-426157-1.jpg',caption:'Rosel Wronker-Goldschmidt, Vught prisoner 93999, seamstress.'},
    {label:'Rosel · Jewish Council',img:'ev:Arolsen-130403985-1.jpg',caption:'Rosel’s Amsterdam Jewish Council card (DocID 130403985), Amstellaan 74.'},
    {label:'Paul · Vught Front',img:'ev:Arolsen-426154-1.jpg',caption:'Paul Wronker, Vught prisoner 93989, electrician, naming Rosel Goldschmidt.'},
    {label:'Paul · Jewish Council',img:'ev:Arolsen-130403983-1.jpg',caption:'Paul’s Amsterdam Jewish Council card (DocID 130403983), Amstellaan 74.'}
   ],
   original:[
    'Rosel Wronker Goldschmidt · geb. 20.8.1900 · Häftlings-Nr. 93999 · Beruf: Näherin · Amstellaan 74',
    'Paul Wronker · geb. 16.12.1903 · Häftlings-Nr. 93989 · Beruf: Elektriker · Rusthuis Euterpe',
    'Eingeliefert Vught: 25.5.1943 · Überstellt nach Westerbork: 2.7.1943 · Sobibor: 16.7.1943'
   ],
   translation:[
    'Rosel Wronker-Goldschmidt (born 20 August 1900), Vught prisoner #93999, occupation recorded as seamstress (previously shoe saleswoman on her Jewish Council card)',
    'Paul Wronker (born 16 December 1903), Vught prisoner #93989, occupation recorded as electrician (previously nursing/household work at Rusthuis Euterpe)',
    'Both lived at Amstellaan 74, Amsterdam; taken to Camp Vught on 25 May 1943, transferred to Westerbork on 2 July 1943, and murdered at Sobibor on 16 July 1943.'
   ]
  },
  {
   id:'hasenpoth-1834',
   title:'Hasenpoth (Aizpute) — 1834 Household List, House 42',
   short:'Hasenpoth · 1834',
   date:'1834',
   archive:'Courland Revision / Residence List for Hasenpoth (Aizpute), pages 1323–1324 (JewishGen Courland)',
   ref:'House 42 · Entries 95–98 (Bernitz)',
   people:['shaul','behr','itz2','mos','ab'],
   finding:'Places Shaul (son of Behr, aged 34), sons Itzig (10) and Moses (7), and Abraham (son of Hirsch, aged 23) together at House 42 in Hasenpoth—connecting the Bernitz family to an exact numbered house in 1834 and matching Charles’s 1841 family 61 translation.',
   sides:[
    {label:'Page 1323 (Entries 95–96)',img:'ev:Hasenpoth95-96.png',caption:'Hasenpoth 1834, p. 1323: Entry 95 Schauel Behr (34) and Entry 96 Itzig Schauel (10), House 42.'},
    {label:'Page 1324 (Entries 97–98)',img:'ev:Hasenpoth97-98.png',caption:'Hasenpoth 1834, p. 1324: Entry 97 Moses Schauel (7) and Entry 98 Abraham Hirsch (23), House 42.'}
   ],
   original:[
    'No. 95 · Haus 42 · Bernitz, Schauel [Vater: Behr] · Alter: 34',
    'No. 96 · Haus 42 · Bernitz, Itzig [Vater: Schauel] · Alter: 10',
    'No. 97 · Haus 42 · Bernitz, Moses [Vater: Schauel] · Alter: 7',
    'No. 98 · Haus 42 · Bernitz, Abraham [Vater: Hirsch] · Alter: 23'
   ],
   translation:[
    'Entry 95, House 42: Shaul Bernitz, patronymic Behr, aged 34 (born c. 1800)',
    'Entry 96, House 42: Itzig Bernitz, son of Shaul, aged 10 (born c. 1824)',
    'Entry 97, House 42: Moses Bernitz, son of Shaul, aged 7 (born c. 1827)',
    'Entry 98, House 42: Abraham Bernitz, son of Hirsch, aged 23 (born c. 1811). Note: males only; women appear in the 1841 list.'
   ]
  },
  {
   id:'kanner-1912',
   title:'Solomon Kanner — 1912 Blackley Jewish Cemetery Headstone',
   short:'Solomon Kanner · 1912',
   date:'30 July 1912',
   archive:'Blackley Jewish Cemetery, Section 4, Manchester (Cainer family archive)',
   ref:'Section 4 · 30 July 1912 (16 Av 5672)',
   people:['solk','mosheik','leahk'],
   finding:'Preserves Solomon Kanner’s Hebrew patronymic—Shlomo son of Moshe Yisrael (שלומא ב״ר משה ישראל)—and age 48 at death, providing the key patronymic match to Moise Strul in the 1889 Botoșani marriage index.',
   sides:[
    {label:'Headstone photograph',img:'ev:Kanner-Solomon-1912.png',caption:'Solomon Kanner’s 1912 gravestone at Blackley Jewish Cemetery, Section 4, Manchester.',
     callouts:[
      {label:'Hebrew patronymic',box:[0.18,0.22,0.64,0.24]},
      {label:'English inscription (1912)',box:[0.15,0.48,0.70,0.34]}
     ]}
   ],
   original:[
    'Hebrew: שלומא ב״ר משה ישראל (Shlomo bar Moshe Yisrael)',
    'English: Solomon Kanner · died 30 July 1912 · aged 48'
   ],
   translation:[
    'Hebrew inscription names Shlomo, son of Moshe Yisrael (Moses Israel)',
    'Died 30 July 1912 aged 48 (implying birth c. 1863–1864). Buried in Section 4, Blackley Jewish Cemetery, Manchester.'
   ]
  },
  {
   id:'neiman-1871',
   title:'Levy Neiman — 1871 Will & Wakefield Probate Grant',
   short:'Levy Neiman · 1871',
   date:'January – 29 April 1871',
   archive:'Wakefield District Probate Registry (reproduced in Derek Guinness’s Niman family history)',
   ref:'Will dated January 1871 · Administration granted 29 April 1871',
   people:['ljd210x0','marni'],
   finding:'Documents Levy Neiman’s death on 7 January 1871 in Leeds, his tailoring workshop (seven sewing machines), a Torah scroll left for Rachel, and his brother Abraham Neiman as uncle and guardian of the eight children.',
   sides:[
    {label:'Will (January 1871)',img:'ev:Neiman-Probate-Will-1871.png',caption:'Levy Neiman’s January 1871 will naming his workshop sewing machines, Torah scroll, and children.'},
    {label:'Wakefield Grant (29 Apr 1871)',img:'ev:Neiman-Probate-Grant-1871.png',caption:'Wakefield probate administration with will annexed, 29 April 1871, naming Abraham Neiman as uncle and guardian.'}
   ],
   original:[
    'Will of Levy Neiman of Leeds, January 1871 — seven sewing machines, scroll for Rachel, provisions for the eight children',
    'Wakefield Grant, 29 April 1871 — Administration with the will annexed; death date 7 January 1871; Abraham Neiman named uncle and guardian'
   ],
   translation:[
    'Levy Neiman died in Leeds on 7 January 1871, leaving a tailoring business with seven sewing machines and a Torah scroll for Rachel',
    'Administration with the will annexed was granted at Wakefield on 29 April 1871, naming Abraham Neiman as uncle and guardian of the children.'
   ]
  }
 ]

 const availableDocs=()=>{
  if(!ARCHIVE.isPublic)return DOCS
  const pubEv=new Set(ARCHIVE.publicEvidence||[])
  return DOCS.map(d=>{
   const sides=d.sides.filter(s=>s.img.startsWith('ev:')?pubEv.has(s.img.slice(3)):Boolean(media[s.img]))
   return sides.length?{...d,sides}:null
  }).filter(Boolean)
 }
 window.docByPerson={}
 for(const d of availableDocs())for(const pid of d.people)(window.docByPerson[pid]??=[]).push(d)
 let activeOsd=null,osdSeq=0
 window.closeDocViewer=()=>{
  osdSeq++
  if(activeOsd){activeOsd.destroy();activeOsd=null}
 }
 function bind(doc){
  const pane=document.querySelector('.dv-scan-pane')
  if(!pane)return
  const img=pane.querySelector('.dv-scan-btn img')
  const btn=pane.querySelector('.dv-scan-btn')
  const cap=pane.querySelector('.dv-scan-cap')
  const osdHost=pane.querySelector('.dv-osd-host')
  const zoomToggle=pane.querySelector('.dv-zoom-toggle')
  const calloutBar=pane.querySelector('.dv-callouts')
  let activeSide=0,deepOn=false

  async function syncDeep(focusBox=null,focusLabel=''){
   const seq=++osdSeq
   const s=doc.sides[activeSide]
   const src=s.img.startsWith('ev:')?evidencePath(s.img):'private/images/'+s.img
   if(activeOsd){activeOsd.destroy();activeOsd=null}
   if(!deepOn){
    btn.hidden=false;osdHost.hidden=true
    if(zoomToggle){zoomToggle.textContent='Deep zoom ⊕';zoomToggle.setAttribute('aria-pressed','false')}
    return
   }
   btn.hidden=true;osdHost.hidden=false
   if(zoomToggle){zoomToggle.textContent='Standard view';zoomToggle.setAttribute('aria-pressed','true')}
   const handle=await window.mountDeepZoom?.(osdHost,src)
   if(seq!==osdSeq||!osdHost.isConnected){if(handle)handle.destroy();return}
   if(!handle){
    deepOn=false;btn.hidden=false;osdHost.hidden=true
    if(zoomToggle){zoomToggle.textContent='Deep zoom ⊕';zoomToggle.setAttribute('aria-pressed','false')}
    return
   }
   activeOsd=handle
   if(focusBox){
    activeOsd.osd.addOnceHandler('open',()=>{if(seq===osdSeq&&activeOsd===handle)handle.focusCrop(focusBox,focusLabel)})
   }
  }
  function renderCallouts(){
   const s=doc.sides[activeSide],cs=s.callouts||[]
   if(!calloutBar)return
   if(!cs.length){calloutBar.innerHTML='';return}
   calloutBar.innerHTML='<span style="font-size:11px;color:#cfd9d1;letter-spacing:.8px;text-transform:uppercase">Inspect:</span>'+
    cs.map((c,i)=>`<button type="button" class="dv-callout-btn" data-ci="${i}">${esc(c.label)}</button>`).join('')+
    '<button type="button" class="dv-callout-btn" data-ci="-1">Full scan</button>'
   calloutBar.querySelectorAll('.dv-callout-btn').forEach(cb=>{
    cb.onclick=async()=>{
     const ci=+cb.dataset.ci
     calloutBar.querySelectorAll('.dv-callout-btn').forEach(x=>x.classList.toggle('active',x===cb))
     if(ci<0){if(activeOsd)activeOsd.focusCrop(null);return}
     const c=cs[ci]
     if(!deepOn){deepOn=true;await syncDeep(c.box,c.label)}
     else if(activeOsd)activeOsd.focusCrop(c.box,c.label)
    }
   })
  }
  if(zoomToggle){
   zoomToggle.onclick=()=>{deepOn=!deepOn;syncDeep()}
  }
  pane.querySelectorAll('.dv-side-btn:not(.dv-zoom-toggle)').forEach((b,idx)=>{
   b.onclick=()=>{
    activeSide=idx
    const s=doc.sides[idx]
    pane.querySelectorAll('.dv-side-btn:not(.dv-zoom-toggle)').forEach(x=>x.classList.toggle('active',x===b))
    const src=s.img.startsWith('ev:')?evidencePath(s.img):'private/images/'+s.img
    img.src=src
    img.alt=s.caption
    btn.dataset.photo=s.img
    cap.textContent=s.caption
    renderCallouts()
    if(deepOn)syncDeep()
   }
  })
  renderCallouts()
 }

 return function renderDocViewer(docId){
  const listDocs=availableDocs()
  if(!listDocs.length)return heading('Primary Source Viewer','Documents & Transcriptions','Preserved document scans are included in the private family archive.')
  const doc=listDocs.find(d=>d.id===docId)||listDocs[0]
  const first=doc.sides[0]
  const firstSrc=first.img.startsWith('ev:')?evidencePath(first.img):'private/images/'+first.img
  setTimeout(()=>bind(doc),0)

  const peopleLinks=doc.people.filter(id=>P[id]&&inFamily(id)).map(id=>href('bio/'+id,esc(P[id].name),'chip')).join('')

  return `<div class="dv-root">
   <div class="dv-head">
    ${heading('Primary Source Viewer','Documents & Transcriptions','Inspect preserved original scans side by side with German/Dutch readings, English translations, and archival provenance. Select any scan to zoom.')}
   </div>
   <div class="dv-tabs" role="tablist" aria-label="Choose a preserved document">
    ${listDocs.map(d=>href('documents/'+d.id,esc(d.short)+'<small>'+esc(d.date)+'</small>','dv-tab'+(d.id===doc.id?' active':''))).join('')}
   </div>
   <div class="dv-split">
    <div class="dv-scan-pane">
     <div class="dv-side-bar" role="group" aria-label="Document sides and zoom">
      ${doc.sides.length>1?doc.sides.map((s,i)=>`<button type="button" class="dv-side-btn${i===0?' active':''}">${esc(s.label)}</button>`).join(''):''}
      <button type="button" class="dv-side-btn dv-zoom-toggle" aria-pressed="false">Deep zoom ⊕</button>
     </div>
     <button class="dv-scan-btn" data-photo="${esc(first.img)}" aria-label="Zoom ${esc(first.label)}">
      <img src="${esc(firstSrc)}" alt="${esc(first.caption)}">
     </button>
     <div class="dv-osd-host" hidden></div>
     <div class="dv-callouts"></div>
     <div class="dv-scan-cap">${esc(first.caption)}</div>
    </div>
    <div class="dv-text-pane">
     <div>
      <div class="label">Verified Original Artefact</div>
      <h2>${esc(doc.title)}</h2>
     </div>
     <dl class="dv-meta-grid">
      <div><dt>Date</dt><dd>${esc(doc.date)}</dd></div>
      <div><dt>Reference</dt><dd>${esc(doc.ref)}</dd></div>
      <div style="grid-column:1/-1"><dt>Repository</dt><dd>${esc(doc.archive)}</dd></div>
     </dl>
     <div class="dv-finding"><strong>What this artefact establishes:</strong> ${esc(doc.finding)}</div>
     <div class="dv-trans-grid">
      <div class="dv-box">
       <h3>Original Text / Fields</h3>
       <ul>${doc.original.map(line=>`<li>${esc(line)}</li>`).join('')}</ul>
      </div>
      <div class="dv-box">
       <h3>English Translation &amp; Reading</h3>
       <ul>${doc.translation.map(line=>`<li>${esc(line)}</li>`).join('')}</ul>
      </div>
     </div>
     <div class="dv-links">
      ${peopleLinks}
      ${href('memorial','← Holocaust Memorial','chip')}
     </div>
    </div>
   </div>
  </div>`
 }
})()
