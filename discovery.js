// Navigation, evidence-based profiles and local reading tools.
let readerId='kevin'
try{readerId=localStorage.getItem('bernitz.reader')||readerId}catch{}
if(family==='cainer'&&readerId==='kevin')readerId='lee'
window.getVisitor=()=>{const d=family==='cainer'?'lee':'kevin';return Object.hasOwn(P,readerId)&&inFamily(readerId)?readerId:Object.hasOwn(P,d)?d:Object.hasOwn(P,'shaul')?'shaul':Object.keys(P)[0]||''}
window.setVisitor=id=>{
 if(!Object.hasOwn(P,id))return
 readerId=id
 try{localStorage.setItem('bernitz.reader',id)}catch{}
}
function visitorLine(id){
 const v=getVisitor()
 if(!v||!Object.hasOwn(P,v)||v===id)return ''
 return href('relations/'+id+'/'+v,esc(visitorRelation(id,v))+' · '+esc(P[v].name),'chip')
}
function discover(){
 const v=getVisitor()
 const groups=[
 ['Follow a branch',[
 ['whole/'+v,'Whole family tree','See every connected relative and generation band together.'],
 ['universe/'+v,'Branch explorer','Zoom out from one person and trace ancestors or descendants.'],
 ['relations/'+v+(family==='cainer'?'/solk':'/rosel'),'How are we related?','Compare two people and follow the connecting lines.'],
 ['people','People directory','Choose a starting person or revisit saved profiles.'],
 ['book/'+v,'Make a family book','Choose a branch and print an illustrated record.']]],
 ['Travel through time',[
 ['year/1900','A year in the family','See who was alive and how old they were.'],
 ['journeys','Journeys','Play the dated events across the map.'],
 ['stats','The family in numbers','Explore patterns and anniversaries.'],
 ['photos','Photo collection','Browse family pictures and compare them.']]],
 ['Join the research',[
 ['desk','Research desk','Filter every profile, inspect sources and record your own findings.'],
 ['questions','Charles’s questions','Follow the original questions back to the books.'],
 ['cases','Open investigations','Review working theories and questions in the books.'],
 ['ask','Ask the archive','Look up relatives, places and original passages.'],
 ['quiz','Family quiz','Follow the clues back to the original records.'],
 ['contribute','Add a memory','Keep a private correction, story or photograph.']]]]
 return heading((typeof familyNames!=='undefined'?familyNames[family]:'Cainer')+' family','Explore the archive')+'<div class="ds-bar">'+person(v)+'<span>Your starting person</span>'+href('people','Choose another profile','chip')+'<button class="btn" data-surprise>Surprise me ↗</button></div>'+
 groups.map(([title,entries])=>'<h2 class="ds-title">'+title+'</h2><div class="ds-grid">'+entries.map(([url,t,s],i)=>href(url,small('0'+(i+1)+'  ↗')+'<h3>'+t+'</h3><p>'+s+'</p>','ds-card')).join('')+'</div>').join('')
}
const profilePhotos={laz:[],rosel:['G19','G57'],frida:['A48','B77'],idel:['A48'],pearl:['A15','A26'],mo:['A26','B77'],herman:['C55','B77'],kate:['C55','B77'],paul:['G33'],grete:['G33'],jakob:['G33'],jettchen:['G33']}
let relativeDestination='bio'
document.addEventListener('change',e=>{
 if(!e.target.matches('select[data-relative-destination]'))return
 relativeDestination=e.target.value==='tree'?'tree':'bio'
 for(const a of e.target.closest('.ds-life').querySelectorAll('a[data-relative]')){
  a.setAttribute('href','#'+relativeDestination+'/'+a.dataset.relative)
 }
})
function profileSummary(p,paper=false){
 const id=p.id, pics=profilePhotos[id]||(portraits[id]?[portraits[id]]:[])
 const life=events.filter(e=>list(e[5]).includes(id))
 const sentence=(title,keys)=>keys.length?'<p><b>'+title+'</b> '+keys.map(k=>paper?esc(P[k].name):'<a class="chip" data-relative="'+esc(k)+'" href="#'+relativeDestination+'/'+esc(k)+'">'+esc(P[k].name)+'</a>').join(paper?', ':' ')+'</p>':''
 const choice=paper||!(p.parents.length+p.siblings.length+p.spouses.length+p.children.length)?'':'<label class="relative-destination">Open relatives in <select data-relative-destination><option value="bio">Biographies</option><option value="tree"'+(relativeDestination==='tree'?' selected':'')+'>Family tree</option></select></label>'
 return '<article class="ds-life">'+(paper?'<h2>'+esc(p.name)+'</h2>':'')+
 pics.filter(x=>media[x+'.jpg']).map(x=>href('photos/'+x,'<img src="private/images/'+x+'.jpg" alt="'+esc(media[x+'.jpg'][0])+'">','ds-image')).join('')+
 (p.birth||p.death?'<p class="ds-dates">'+[p.birth?(p.registrationYear?'Birth registered ':'Born ')+date(p.birth):'',p.death?'Died '+date(p.death):''].filter(Boolean).join(' · ')+'</p>':'')+
 (p.note?'<p>'+esc(p.note)+'</p>':'')+choice+sentence('Parents',p.parents)+sentence('Siblings',p.siblings)+sentence('Partners',p.spouses)+sentence('Children',p.children)+
 life.map(([when,place,,,title,,refs])=>'<p>'+small(date(when)+' · '+esc(place))+esc(title)+' '+list(refs).map(source).join(' ')+'</p>').join('')+
 (paper?'':candidateLinks(id)+stories.map(([t,,,,ids],i)=>list(ids).includes(id)?'<p>'+href('story/'+i,esc(t)+' ↗','link')+'</p>':'').join(''))+
 small('Profile sources')+chips(p.refs)+'</article>'
}
function dahmenEvidence(id){
 if(!['michel','herman','frida','ernestina','julb','isid'].includes(id))return ''
 const entries=[
  ['estate','70','The estate','Baron Schroeders lived here. The estate had a distillery and a small-goods shop. The list gives no operator for either.'],
  ['trade','264','The shop','Near the foot of the second column, look for two Bernitz entries. Only initials distinguish the traders.'],
  ['town','167','The town','M. Bernitz and E. Herzenberg appear under Kurzwaaren, or small goods. Sharing a trade does not establish kinship.']
 ]
 return '<section class="registry-links estate-clues"><h2>Finding Groß-Dahmen</h2><p>Charles wondered why Michel moved here. Explore three pages of the 1892–93 Courland directory and a later Latvian notice. Select a scan to enlarge it.</p>'+
 entries.map(([key,num,title,caption])=>'<details><summary>'+title+' · page '+num+'</summary><p>'+caption+'</p>'+photo('ev:'+(key==='town'?'Hasenpoth-trade':'Dahmen-'+key)+'-1892.png')+'</details>').join('')+
 '<details><summary>The parish · December 1930</summary><p>Look at item 1983. The land commission listed Diždamas under Aizviķu parish, just below the separate entry for Gramzda. Search for Diždama and Aiswicken as well as Groß-Dahmen.</p>'+photo('ev:Diždamas-1930.png')+'</details>'+
 href('research/Dahmen','Read the evidence alongside Charles’s account','chip')+'</section>'
}
function lodzEvidence(id){
 if(!['gb','gold','isa','mori','juli','sal','els'].includes(id))return ''
 const items=[['B107.jpg','Salomea · 1882','Both June dates appear on the same line.'],['B112.jpg','Moritz · 1878','Compare the names of the parents with Salomea’s certificate.'],['ev:Munich-Bernitz-1909.jpg','Munich · 1909','Al. Bernitz lived on Pfeuferstraße. This entry does not identify Julius.']]
 return '<section class="registry-links estate-clues lodz-clues"><h2>The Łódź household</h2><p>Charles found five children of Herman and Emilia. Their connection to the wider tree remains open.</p>'+
 items.map(([img,label,detail])=>'<details><summary>'+label+'</summary><p>'+detail+'</p>'+photo(img)+'</details>').join('')+
 href('research/Lodz','Compare the records from Łódź and Munich','chip')+'</section>'
}
function doubleCousins(id){
 if(['tmSit','tmMei','tmNus','tmEls','tmMax','tmCla','tmMan','tmAal','tmKat','tnMei','tnBer'].includes(id)){
  const paths=[['tmEls','tmMax','Through Else and Max','tmNat'],['tmNus','tmCla','Through Moritz and Clara','tnMei']]
  return '<section class="registry-links estate-clues two-families"><h2>Double first cousins</h2><p>Sitta and Meinhold shared all four grandparents. Sitta was the daughter of Else and Moritz. Meinhold was the son of Max and Clara.</p>'+paths.map(([a,b,title,g])=>'<details><summary>'+title+'</summary><p>Sitta &rarr; '+person(a)+' &middot; Meinhold &rarr; '+person(b)+'</p>'+href('tree/'+g,'See their parents and siblings','chip')+'</details>').join('')+href('relations/tmSit/tmMei','Compare the cousins','chip')+href('research/Themar','Fred remembers Aaltje','chip')+'</section>'
 }
 return ''
}
function meybergFamily(id){
 if(['myBel','myMull','tmWer','tmMei','tmNat','tmBer','tmMax','tmCla'].includes(id)){
  return '<section class="registry-links estate-clues themar-family"><h2>The postcard to Sweden</h2><p>On 19 May 1942 Hermann wrote to his nephew Meinhold. Explore the two households in the correspondence.</p>'+[['myMull','Hermann and Bella','tmWer','Werner, also Yaakov Miller'],['tmMax','Max and Clara','tmMei','Meinhold in Sweden']].map(([parent,label,son,name])=>'<details'+([parent,son].includes(id)?' open':'')+'><summary>'+label+'</summary>'+href('tree/'+parent,'Family tree','chip')+href('bio/'+son,name,'chip')+'</details>').join('')+href('relations/myMull/tmMei','Trace uncle and nephew','chip')+href('research/Themar','Read about the postcard','chip')+'</section>'
 }
 if(['myNoa','myHeil','myCha','myHah','myRut','myKorn','mySchu','myRub','myEdna','myMike'].includes(id)){
  return '<section class="registry-links estate-clues hamm-sisters"><h2>Three sisters from Hamm</h2><p>Noa and Bertha ran a shop at Wilhelmstrasse 47. Each daughter left for Palestine on a student certificate.</p>'+[['myHah','1934','Hanna, also Johanna'],['myCha','1936','Ilse, also Chavah'],['myRut','1937','Ruth']].map(([key,year,label])=>href('bio/'+key,year+' &middot; '+label,'chip')).join(' ')+href('relations/myHah/hanna','Compare the two cousins named Hanna','chip')+href('research/Meyberg','Read the evidence','chip')+'</section>'
 }
 const family=['julia','maxmy','hanna','solmy','frimy','mySam','myHan','my1776','myEva']
 if(!family.includes(id))return ''
 const stages=[
 ['1813','Meyer and Eva','Meyer married Eva Katzenstein. Their home was on Alter Steinweg.',['my1776','myEva']],
 ['1853','The bookbinder','Their son Samuel owned the house at Marktplatz 6 by this year.',['mySam','myHan']],
 ['1906','A shop on the square','Max married Julia. Their daughter Hanna grew up at Marktplatz 6.',['maxmy','julia']],
 ['1928 and 1930','The two sons','The brothers left for South Africa in separate years.',['solmy','frimy']],
 ['1939 to 1941','Hanna and her parents','Hanna took her parents in after their sailing fell through. They reached South Africa in 1940. Hanna was deported from Hamburg to Riga in December 1941.',['hanna']]]
 return '<section class="registry-links estate-clues meyberg-family"><h2>From Eschwege to Johannesburg</h2>'+stages.map(([year,title,story,ids])=>'<details'+(ids.includes(id)?' open':'')+'><summary>'+year+' &middot; '+title+'</summary><p>'+story+'</p>'+ids.map(k=>href('bio/'+k,esc(P[k].name),'chip')).join(' ')+'</details>').join('')+href('research/Meyberg','Read the evidence','chip')+href('relations/hanna/ruth','How Hanna and Ruth are related','chip')+'</section>'
}
function capeFamily(id){
 const records=[
 ['chaim','Chaim','5 January 1931','His father is named Yehuda Leib. The stated age of 52 conflicts with the family birth year.'],
 ['sara','Sarah, born Chasan','11 June 1947','Her memorial identifies her as the wife of Chaim Abelsohn.'],
 ['ja','Dr Jack and Ruby','1979 and 1991','Jack died on 2 November. Compare the month written on the stone with 11 February on page 41.'],
 ['aa','Arthur Isaac','14 August 1989','His full given names agree with the estate index.'],
 ['joe','Joe and Evelyn Ray','1991 and 1992','The memorial gives her birth surname as Bloch and spells her middle name Ray.'],
 ['irene','Irene','Possible match, 14 August 1944','The date comes from the Maitland register. The lettering has weathered.']
 ]
 const key=({ev:'joe',ruby:'ja',sy:'aa'})[id]||id
 if(!records.some(r=>r[0]===key))return ''
 return '<section class="registry-links estate-clues cape-family"><h2>Abelsohn family memorials</h2><p>Cape Town Jewish Cemeteries Maintenance Board. Open a name to compare the inscriptions.</p>'+
 records.sort((a,b)=>Number(b[0]===key)-Number(a[0]===key)).map(([k,name,date,note])=>'<details'+(k===key?' open':'')+'><summary>'+name+' &middot; '+date+'</summary><p>'+note+'</p>'+photo('ev:Cape-'+k+'.jpg')+href('bio/'+k,'Open '+P[k].name,'chip')+'</details>').join('')+href('research/Pinelands','Read the evidence','chip')+'</section>'
}
function copenhagenStreet(id){
 if(!['minhar','myete','ld0012856','ld0012860'].includes(id))return ''
 return '<section class="hope-st copenhagen"><h2>Two doors on Copenhagen Street</h2><p>The same Leeds street appears in two families’ records a decade apart. The dates matter.</p><div><section><h3>46 · 1891</h3><p>Elias Rosenhead worked as a tailor. By 1901 he was a butcher’s assistant at 24 Trafalgar Street.</p>'+source('JHB0012856')+'</section><section><h3>44 · 1901</h3><p>Minnie Harris and Myer Teeman lived here while Myer worked as a commission agent. By 1911 they had moved to 92 Elmwood Street.</p>'+source('JHB0034236')+' '+source('JHB0034235')+'</section></div><details><summary>Could they have come from the same town?</summary><p>The Leeds transcription of Minnie’s 1921 entry gives Pizer. JewishGen lists Pyzer and Peizer as names for Pyzdry, the town given for Elias at birth. His 1921 entry gives Westphalia instead. The original schedules could clarify both readings.</p>'+source('PYZER')+'<p>These entries establish neither a shared hometown nor a period as neighbours. Minnie’s father is recorded as Harris Harris. Elias’s father is recorded as Judah Leib Rozenkopf.</p>'+source('F00012782')+' '+source('F00001524')+'</details><p>'+href('bio/minhar','Minnie Harris','chip')+' '+href('bio/ld0012856','Elias Rosenhead','chip')+'</p></section>'
}
function royalTailors(id){
 if(!['ld0007457','ld0007459','ld0042549','ld0017817'].includes(id))return ''
 const years=[
 ['1911','One home, one firm','Look up Abraham Harris and Morris Silverman separately. Both entries give 15 West Avenue North and Royal Tailoring Co. The Leeds sheet names Maurice Silverman as husband of Abraham’s daughter Leah.',['HA11','SL11','F00012444']],
 ['1916','The proprietor','The business entry names M. Silverman as proprietor at 229–231 King Street East.',['RT16']],
 ['1921','Two men named Morris','Silverman lived at 32 Blake. Rosenhead lived at 211 Mary with May and Samuel. Both men appear under Royal Tailoring Co., where Rosenhead worked as a tailor. This links the households through work. Identifying the tailor as the son of Samuel from Leeds still requires a family record.',['SL21','HAM1921']],
 ['1933–34','The estate takes over','In 1933 Morris, listed with Leah at 32 Blake, was the proprietor. In 1934 the business entry names M. Silverman’s estate. The residential entry describes Leah as his widow. Start the probate search in Wentworth under both Morris and Maurice.',['SL33','RT34','SL34']]]
 return '<section class="hope-st royal-tailors"><h2>Royal Tailoring Company</h2><p>Follow the names in Hamilton’s directories from a shared home to a business held by an estate.</p>'+years.map(([year,title,body,keys],i)=>'<details'+(i===0?' open':'')+'><summary>'+year+' · '+title+'</summary><p>'+body+'</p>'+keys.map(k=>source(k)).join(' ')+'</details>').join('')+'<p>'+href('bio/ld0007457','Abraham Harris','chip')+' '+href('bio/ld0042549','Maurice Silverman','chip')+' '+href('bio/ld0017817','Rosenhead household','chip')+'</p></section>'
}
function westAvenue(id){
 if(!['ld0007457','ld0003736','ld0003739','ld0003741','ld0007459','ld0042549','ld0042550','ld0042551','ld0042552'].includes(id))return ''
 return '<section class="hope-st west-avenue"><h2>Two addresses in Hamilton</h2><p>In the Leeds account, Leah lived at 15 West Avenue in 1911. Her mother Freda died at 32 Blake Street in 1930. Who else was at each address?</p><div><section><h3>15 West Avenue North</h3><p>In 1911 Abraham Harris of Royal Tailoring Co. lived here. In 1912 the directory lists Mrs F. Harris. By 1916 it names Freida Harris and describes her as Abram’s widow.</p>'+source('HA11')+' '+source('HA12')+' '+source('HA16')+'</section><section><h3>32 Blake Street</h3><p>Both 1929 and 1930 list Morris Silverman, company president, with Leah. Marshall H. Silverman, a student, also lived here. This is the address given for Freda’s death.</p>'+source('SL29')+' '+source('SL30')+'</section></div><details><summary>Who lived next door?</summary><p>In 1912 Samuel Harris, a tailor, was at 15 and Morris Harris, also a tailor, at 15½. The 1916 street list puts Morris S. Harris beside Mrs F. Harris. Samuel’s occupation and address fit Leah’s brother in the Leeds census transcription. Morris remains a candidate.</p>'+source('HA12B')+' '+source('HA16W')+'<p>The Leeds family sheet calls Leah’s husband Maurice and their eldest son Marchel. Compare the spellings with Morris and Marshall before searching for birth records. The directory gives no parentage.</p>'+source('F00012444')+'</details><p>'+href('bio/ld0003736','Freda','chip')+' '+href('bio/ld0007459','Leah','chip')+' '+href('bio/ld0042550','Marchel','chip')+'</p></section>'
}
function aronAddress(id){
 if(!['ld0003512','ld4446'].includes(id))return ''
 return '<section class="hope-st aron-address"><h2>Where did the tailor live?</h2><p>Could Sarah Rosenhead and Abram Arronovitz, married in Leeds, be the couple listed as Sarah and Abram Aron in Hamilton? Two parts of the same 1934 directory disagree about the house number.</p><div><section><h3>By surname · page 58</h3><p>Abram Aron and Sarah. The tailoring business is at 233 James Street North. The home address reads <strong>231½</strong>.</p>'+source('AR34')+'</section><section><h3>By street · page 1255</h3><p>A. Aron is the merchant tailor at 233 and appears at <strong>233½</strong>. The street listing puts Daniel Mahony at 231½.</p>'+source('AR34ST')+'</section></div><details><summary>Why favour 233½?</summary><p>In 1911 a merchant tailor named Abraham Aaron was at 379 Barton East. In 1916 the directory links that home to the shop at 233 James North, giving us an earlier spelling to search.</p>'+source('AR11')+' '+source('AR16')+'<p>The 1930 listing pairs Abram with Sarah and gives 233½ as their home. In 1935 Abraham still works at 233, with no spouse named. Sarah’s reported death in 1934 fits that change, but an omitted name cannot establish a death.</p>'+source('AR30')+' '+source('AR35')+'<p>In 1936 and 1940 an Abraham Aron worked as a tailor at 83 East Avenue North. His connection to the James Street shop needs confirmation. A death registration naming Sarah’s parents could link this household to Leeds.</p>'+source('AR36')+' '+source('AR40')+'</details></section>'
}
function hamiltonTrail(id){
 if(!['ld0012864','ld0004516','ld0012867','ld0017817','ld0003513'].includes(id))return ''
 const stages=[
  ['211 Mary Street','Two tailors, Samuel and Morris, shared this Hamilton address with May. In 1927 the directory lists Maurice, a clerk, alongside May and Samuel. Reuben, a cleaner, had a different address in 1921.',[1921,1927]],
  ['Apartment 7A, Kingscourt','In 1928 Maurice and Sarah both appear at 7A. She worked in leather goods. Samuel still lived at 211 Mary. In 1929 the directory names Selina as his widow at that address. May appears just before her, at the foot of the first column.',[1928,1929,1930]],
  ['78 Bond Street North','In 1953 Morris I. worked for Metropolitan Life. Sarah sold antiques at 198 York. The 1962 directory lists them together at home. The 1963 edition calls Sarah the widow of Morris.',[1953,1962,1963]]
 ]
 return '<section class="hope-st hamilton-trail"><h2>Did the Leeds family move to Hamilton?</h2><p>The names and Samuel’s trade match. Open each address to follow the listings in Vernon’s directories. The years refer to editions, so they only narrow the search for deaths.</p>'+stages.map(([title,copy,years],i)=>'<details'+(i===0?' open':'')+'><summary>'+years[0]+'–'+years.at(-1)+' · '+title+'</summary><p>'+copy+'</p>'+years.map(y=>source('HAM'+y)).join(' ')+'</details>').join('')+'<p>McMaster credits a 1988 bequest from Sarah Rosenhead of Hamilton for a prize honouring Morris and Sarah. It gives no address. A marriage record naming Maurice’s parents and a probate file identifying Sarah would test both links.</p>'+source('MCPRIZE')+'</section>'
}
function rosenheadHouseholds(id){
 const link=k=>href('bio/ld'+k,esc(P['ld'+k].name),'chip')
 const pinkers=['0012857','0037822','683','691','690']
 if(pinkers.includes(id.slice(2))&&id.startsWith('ld'))return '<section class="hope-st pinker-birth"><h2>Leah’s birth in Belfast</h2><p>25 March 1912 · 52 Portallo Street</p><a href="private/evidence/leah-pinker-495.png" target="_blank" rel="noopener"><img style="display:block;width:100%;height:auto" alt="Enlarge Belfast birth register entry 495 for Leah Pinker" src="private/evidence/leah-pinker-495.png"></a><p>Entry 495 gives the mother’s earlier name, Tilly Rosenhead. Joseph Pinker was a commercial traveller. Agnes Pearce, who was present at the birth, registered it on 16 April.</p>'+source('BEL495')+'<h3>Parents</h3>'+pinkers.slice(0,2).map(link).join(' ')+'<h3>Children listed in Leeds</h3>'+pinkers.slice(2).map(link).join(' ')+'<p>The register confirms Leah’s parents. The two boys appear separately in the Sheffield district indexes transcribed by Leeds.</p>'+source('F00014258')+'</section>'
 const rows=[['24 Trafalgar Street','0012856','0012860','0012859','0012863','13','4','Sheffield · milliner in 1911'],['5 Claremont Place','0012864','0004516','0017817','0012867','5','3','Possible burial in Ontario in 1953']]
 if(!rows.some(row=>row.slice(1,5).includes(id.slice(2)))||!id.startsWith('ld'))return ''
 return '<section class="hope-st same-names"><h2>Two Morrises and two Mays</h2><p>Leeds, 1901 · The brothers Elias and Samuel each had children called Morris and May. The census transcriptions put them in different homes.</p><div>'+rows.map(([street,a,b,m,y,ma,ya,later])=>'<section><h3>'+street+'</h3>'+link(a)+' '+link(b)+'<p>'+link(m)+' · age '+ma+'</p><p>'+link(y)+' · age '+ya+'</p><details><summary>Follow May</summary><p>'+later+'</p>'+source('JHB'+y)+'</details></section>').join('')+'</div></section>'
}
function hopeStreet(id){
 const pairs=[['12 March 1884','ld0003507','ld0003508'],['24 February 1892','ld0012875','ld0012874']]
 const children=([,a,b])=>Object.values(P).filter(p=>p.parents.includes(a)&&p.parents.includes(b))
 if(!pairs.some(row=>row.slice(1).includes(id)||children(row).some(p=>p.id===id))&&!['ld0040465','ld0040466'].includes(id))return ''
 const person=k=>href('bio/'+k,esc(P[k].name),'chip')
 const row=([date,a,b])=>'<section><h3>'+date+'</h3><div>'+person(a)+' &amp; '+person(b)+'</div><details><summary>Children of this couple</summary>'+children([date,a,b]).map(p=>person(p.id)).join(' ')+'</details></section>'
 return '<section class="hope-st"><h2>Two weddings in Leeds</h2><p>Morris and Alice were brother and sister. The Leeds records also identify Polly and Hyman as siblings. Both couples married at Belgrave Street Synagogue.</p><div>'+pairs.map(row).join('')+'</div><p>If the two sibling links hold, the children were double first cousins. They shared all four grandparents.</p><details><summary>Why connect Polly Harris with Hyman Rosenhead?</summary><p>In 1891 Hyman was listed as a brother-in-law at 39 Hope Street, where Morris and Polly were living. The family sheet names Judah Leib Rozenkopf and Leah Cypre as parents of both Polly and Hyman. Their Polish marriage still needs verification.</p>'+source('JHB0012874')+' '+source('F00001524')+' '+href('research/Research-roadmap','Follow the Johannesburg records','chip')+'</details></section>'
}
function westParkComparison(){
 const records=[
  ['idel','E667','62456'],['bars','C849','87004'],['ld0037885','BB353','86104'],
  ['ld0003514','J117','92531'],['ld0003508','G483','58079'],['sars','S442','79973'],
  ['ld0003517','H924','67193'],['sams','E1074','58559'],['gavSam','E1068','57709']
 ]
 const rows=records.map(([id,plot,ref])=>{
  const p=P[id], root=id.startsWith('ld')?'lee':'kevin'
  const indexed={ld0003517:'Ellen Don',sars:'Sarah Wolpert',ld0037885:'Phillip Goldman'}
  const label=esc(p.name)+(indexed[id]?' · indexed as '+indexed[id]:'')
  return '<li class="wp-'+root+'"><strong>'+esc(p.death.slice(0,4))+'</strong><div>'+href('bio/'+id,label,'')+'<br>Plot '+plot+' · UCT '+ref+(id==='ld0037885'?' · date disputed':'')+'</div>'+href('relations/'+root+'/'+id,'Path from '+(root==='lee'?'Lee':'Kevin'),'chip')+'</li>'
 }).join('')
 return '<section class="wp-compare"><h2>West Park · Johannesburg</h2><p>Both families used the same cemetery. These selected entries show years of death. Follow each path to see where marriages connect the households. A shared cemetery alone cannot tell us whether they met.</p><details><summary>Compare nine entries, 1945–1965</summary><ol>'+rows+'</ol>'+source('UCTC')+'</details></section>'
}
function deventerHomes(id){
 if(['fgD2','deKla','deFer','deRu'].includes(id)){
  const passenger=(n,k,age,role)=>'<li><strong>'+n+'</strong> '+href('bio/'+k,esc(P[k].name),'chip')+' · '+age+' '+role+'</li>'
  return '<section class="fisch-chart bremen-crossing"><h2>Three names on the München</h2><p>Five years before the crossing, Clara Frank and Ferdinand F Danziger married in Manhattan. Both names appear under certificate 23315, dated 25 August 1918.</p>'+source('NY23315')+'<p>On 30 November 1923 the Danzigers sailed from Bremen for New York. The first-class passenger list records Berlin as the previous residence for all three.</p><ul>'+passenger(46,'deFer',35,'· merchant')+passenger(47,'deKla',27,'· homemaker')+passenger(48,'deRu',3,'· unit unclear')+'</ul><p>Greve gives 10 December for their arrival and says Ruth was born that year. The departure list gives a number alone. We still need the arrival page to check Ruth’s age.</p>'+source('BrMun')+' '+source('GF')+'</section>'
 }
 const stops=[
 ['Meta’s household','Meta and Heijman were already in Deventer when her brothers arrived. Their mother Rosalie later lived with them. In September 1942 a photographer gathered 22 children in the courtyard of the synagogue. Among them was their ten-year-old son Theo.',['deMe','deHei','deTh','deRos'],['DeTh','DeJon']],
 ['Two workshops in one house','David, known as Theo, designed displays at home. Herta made dresses there under the name Maison Hefra. After the family was taken away, a worker wrote to the police asking for her scissors, thimble and tape measure. The local history includes a photograph of their daughter Lotte.',['deDa','deHer','deLo'],['DeDa','DeLo']],
 ['Neighbours on Raamstraat','Louis and Hede lived at number 23. A girl who lived next door remembered Hede. After the war Hede moved to New York and kept in touch with the girl’s mother.',['deLu','deHed'],['DeLou']]]
 if(id!=='fgD4'&&!stops.some(r=>r[2].includes(id)))return ''
 const link=k=>href('bio/'+k,esc(P[k].name),'chip')
 return '<section class="fisch-chart deventer-homes"><h2>Three households in Deventer</h2><p>Jonas Frank was a son of David Frank and Merle Wallach. His children settled in Deventer before he and Rosalie followed from Bochum in 1933. The links below lead to local accounts and photographs.</p>'+link('fgD4')+' '+source('DeJon')+stops.map(([title,copy,ids,refs])=>'<details'+(ids.includes(id)||id==='fgD4'&&ids.includes('deTh')?' open':'')+'><summary>'+title+'</summary><p>'+copy+'</p>'+ids.map(link).join(' ')+'<p>'+refs.map(r=>source(r)).join(' ')+'</p></details>').join('')+'</section>'
}
function korbachFamily(id){
 const chapters=[
 ['Two babies, six years apart','The first baby lived for two days in July 1899. On the same date in 1905 a son was stillborn. The Vöhl memorial credits Ernst-Friedrich Gallenkamp for both entries. They bring the family to eight children. Julius and Max are the two older named sons.',['voA','voB','voC','voF'],['VGold','VEm']],
 ['Rosa, known as Alma','When lightning destroyed their home, Rosa, Louis and little Ilse stayed briefly in Korbach. They went back to Marienhagen and later moved to Herford. The memorial includes a photograph of their home.',['voD','voLou','voIl'],['VRosa','VIlse']],
 ['Klara in Neu-Berich','Klara lived in a care institution at Neu-Berich. On 1 October 1940 the Nazis murdered her and other patients at Brandenburg.',['voE'],['VKlara']],
 ['Two generations at the coal shop','Frieda and Albert moved with her parents to Elfringhäuser Weg 4. Their son Lothar was born in Korbach. A surviving list shows the three Goldbergs leaving for Kassel on 31 July 1937.',['voG','voAlb','voLo'],['VFrieda','VLoth']],
 ['A lead in Chicago','Greve places Aenne and Ludwig’s wedding in Kassel in February 1937 and their departure for America the following month. The passenger list could tell us who was waiting for them.',['voH','voLud'],['MG']]]
 if(!['fgGol','voEm'].includes(id)&&!chapters.some(c=>c[2].includes(id)))return ''
 const link=k=>href('bio/'+k,esc(P[k].name),'chip')
 return '<section class="fisch-chart korbach-family"><h2>Goldinchen became Goldine</h2><p>Jakob Goldschmidt’s sister appears as Goldinchen in the family list. The memorial for Goldine Löwenstern gives the same village and birthday, Mühlbach on 24 October 1873. That connects the child in entry 212 to a household in Affoldern and later Korbach.</p>'+link('fgGol')+' '+link('voEm')+' '+source('VGold')+chapters.map(([title,copy,ids,refs])=>'<details'+(ids.includes(id)||id==='fgGol'&&ids.includes('voA')?' open':'')+'><summary>'+title+'</summary><p>'+copy+'</p>'+ids.map(link).join(' ')+'<p>'+refs.map(r=>source(r)).join(' ')+'</p></details>').join('')+'</section>'
}
function frankRegisters(id){
 if(['fgPer','fgMic','fgIK','fgJR','fgRL','fgLL','fgST','fgKH','fgGT'].includes(id)){
  const family=ids=>ids.map(k=>href('bio/'+k,esc(P[k].name),'chip')).join(' ')
  return '<section class="fisch-chart momberg"><h2>The bakery in Momberg</h2><p>Caroline Frank’s sister Bertha married Michael Spier. Before Passover, Michael baked matzo for Jewish families in neighbouring villages. Two local bakeries carried the Spier name. A photograph in the village chronicle identifies this family’s house by the flood channel.</p>'+family(['fgPer','fgMic','ngCar'])+'<h3>From matzo to roof tiles</h3><p>The caption names their son Isaak and his wife Johanna alongside them. The family also made cement roofing tiles. Richard Bloomfield reproduces the photograph and the couple’s identity card portraits.</p>'+family(['fgIK','fgJR'])+'<h3>Ruth came home</h3><p>In 1941 Ruth and Ludwig Lion were deported to Riga. Ruth returned to Momberg in 1945. Years later she described how she and the widow living in her family home reached a settlement in court. She wanted both women to have somewhere to live.</p>'+family(['fgRL','fgLL'])+'<p>'+source('MOMBAKE')+' '+source('MG')+' '+source('GF')+'</p></section>'
 }
 const entries=[
 ['fgSet','1852 · Setchen’s birth','RP730-4','RP7304','Entry 11. Follow the row across the fold. The mother’s name is difficult to read, but the clerk gives Katz and her home village, Mandern.'],
 ['betty','1857 · Betty and Simon','RP731-5','RP7315','Last row. The mother’s name appears to begin with a Z. We have kept Betty’s record of Zerline Katz separate while we check this reading.'],
 ['ngCar','1859 · Caroline and Isaac','RP731-6','RP7316','Third row. The bride’s parents are Moses Frank and Caroline Katz. The groom came from Mühlbach.'],
 ['fgBeil','1864 · Beilchen and Zaduck','RP731-6','RP7316','Fourth row. Beilchen became Betti Lorsch. The two marriages distinguish her from the older Betty.'],
 ['fgSara','1867 · Sarchen and Joel','RP731-7','RP7317','First row. The bride was 21. Her parents appear again directly below, this time in the groom’s column.'],
 ['fgDav','1867 · David and the Wallach bride','RP731-7','RP7317','Second row. The bride’s parents were David Wallach and Beile Katz. Her own name looks like Bertha here. Greve calls her Merle Malchen.'],
 ['fgFeil','1860 · Feilchen','Raboldshausen-700-24','R155','Second birth. The entry between 154 and 156 gives 4 October and names Caroline née Frank.'],
 ['fgMos','1862 · Moses','Raboldshausen-700-26','R164','First birth, entry 164. Look for Mühlbach at the end of the parents column.'],
 ['fgSar','1863 · Sarchen','Raboldshausen-700-28','R171','First birth, 1 December. This Sarchen was Caroline’s daughter. The Sarchen who married Joel was Caroline’s sister.'],
 ['fgGol','1873 · Goldinchen','Raboldshausen-700-35','R212','Second row, entry 212. The clerk gives 24 October. The brief annotation below the name remains uncertain.']]
 const gold=['ngIsaac','jakob','ngSett','ngHir','sieg','jos','fgBaby',...entries.slice(6).map(r=>r[0])]
 if(!gold.includes(id)&&!entries.some(r=>r[0]===id)&&!['mf','zk','fgMal','fgBar','fgRos','fgPer'].includes(id))return ''
 const link=k=>href('bio/'+k,esc(P[k].name),'chip')
 const show=rows=>rows.map(([key,title,file,ref,copy])=>'<details'+(key===id?' open':'')+'><summary>'+title+'</summary><p>'+copy+'</p>'+link(key)+' '+source(ref)+'<a href="private/evidence/'+file+'.jpg" target="_blank" rel="noopener"><img loading="lazy" style="display:block;width:100%;max-width:30rem;margin:1rem auto" src="private/evidence/'+file+'.jpg" alt="Open full register page for '+title+'"></a></details>').join('')
 const frank='<h3>One village in the margin of a family history</h3><p>In 1827 Moses Moses had to pay a fee to bring his bride to Ropperhausen. Mandern, her village, belonged to Waldeck. Twenty-five years later, when the family used the surname Frank, the clerk still recorded Mandern beside their daughter’s birth.</p>'+show(entries.slice(0,6))
 const children='<h3>Where is Jakob?</h3><p>Barbara Greve lists nine children of Isaac Goldschmidt and Caroline Frank. Between Settchen in 1866 and Hirsch in 1870 there is room for another child. Jakob’s marriage record identifies these same parents. Including the unnamed baby reported by Greve gives ten children.</p>'+link('jakob')+' '+source('FR99')+' '+source('GF')+'<p>Open four of Jakob’s siblings’ entries in the Raboldshausen register. Select a page to read it full size.</p>'+show(entries.slice(6))
 return '<section class="fisch-chart frank-registers"><h2>Two generations in the registers</h2>'+(gold.includes(id)?children+frank:frank+children)+href('research/Five-lines','Read the evidence and open questions','chip')+'</section>'
}
function pricemanHouse(id){
 const household=[
 ['1881 · 41 Myrtle Street','The Leeds transcription calls the eldest boy Abraham here and Jacob in the next census. His sister Annie was four months old.',['jacpr','annpr'],[5250,5251]],
 ['1891 · 26 St Albans Street','Three generations shared an address. Rebecca’s father Simon Goldman lived with the family. Harris was ten months old.',['rebpg','isaacp','harrpr','charpr'],[5256,5255]],
 ['1901 · 4 Elmwood Place','Jacob hawked hardware on his own account. Annie made buttonholes and Wolf worked a sewing machine. Annie and Louis gave this address at their wedding in May.',['jacpr','annpr','loucoh','wolfpr','rachpr'],[5250,5251,22016,5253]],
 ['1911 · 35 Victoria Place','Harris and Morris worked at home in tailoring. Goldie made buttonholes. Fanny and Jane worked in the same trade, Joseph ran errands and Lily was still in school.',['harrpr','morpr','goldpr','fanpr','janepr','jospr','lilypr'],[5256,17834,17940,17835,13389,17837,17916]],
 ['1927 to 1971 · 181 Roundhay Road','Lily gave this address at her 1927 wedding and Joseph at his in 1929. Their older sister Rose Black appears here in the 1939 Register and again in her burial record in 1971. The records leave gaps between these dates.',['lilypr','jospr','rospr'],[17916,17837,1182]]]
 if(!household.some(row=>row[2].includes(id)))return ''
 return '<section class="fisch-chart priceman-home"><h2>Five addresses in Leeds</h2><p>Follow Isaac Priceman and Rebecca Goldman’s children through the census and marriage transcriptions. Each stop shows selected family members.</p>'+
 household.map(([title,copy,ids,refs])=>'<details'+(ids.includes(id)?' open':'')+'><summary>'+title+'</summary><p>'+copy+'</p>'+ids.map(k=>href('bio/'+k,esc(P[k].name),'chip')).join(' ')+'<p>'+refs.map(n=>source('LV'+n)).join(' ')+'</p></details>').join('')+
 '<h3>Wolf’s concert booklets</h3><p>When the audience came to a concert, Wolf had something to sell them. He collected Yiddish jokes and anecdotes into booklets and sold them for charity. His obituary also recalls the Passover parcels he helped organise for people in need and the wartime canteen at the Leeds Jewish Institute.</p><p>The Jewish Chronicle, 27 November 1964, as transcribed under Belf Priceman. No booklet title has yet been identified.</p>'+source('LV5253')+' '+href('bio/wolfpr','Meet Wolf','chip')+'</section>'
}
function surnameComparisons(id){
 if(['annpr','loucoh','chcoh'].includes(id))return '<section class="fisch-chart"><h2>At 4 Elmwood Place</h2><p>In 1901 Annie worked on buttonholes. At their wedding in May, both she and Louis gave this Leeds address.</p>'+source('LV5251')+' '+source('LV22016')+' '+href('research/Cohen-crossing','Compare two possible births and the broker named Louis','chip')+'</section>'
 const cohenRows=[
 ['nlNa','Zevenbergen · 1830','Born on 17 September to Eliazer Joseph Cohen and Eva Goudsmit. Charles traces the family through Nathan’s younger brother Samuel.','NL7','C35','eliazer','eva','samuel'],
 ['ld0003886','Leeds · 1886','Nathan and his father Solomon were both tailors. The Leeds transcription gives the same address for Nathan and his bride Rose Hyman, 30 Trafalgar Street. He was about 23.','LV3886','YKSYN','ld0003887','ld0003871'],
 ['ld0033939','Leeds · 1934','Nathan was an analytical chemist of about 26 when he married Sarah Hilda Garber, a gown saleswoman. His father Louis was a broker.','LV33939','YKSYN','ld0033940','ld0033935']]
 if(cohenRows.some(row=>row[0]===id||row.slice(5).includes(id)))return '<section class="fisch-chart nathan-check"><h2>Three men named Nathan Cohen</h2><p>One name appears on both sides of the family. Compare the fathers and the ages at marriage. The Dutch Nathan would have been 56 at the first Leeds wedding and 104 at the second.</p>'+
 cohenRows.map(([key,title,body,r,s,...family])=>'<details'+([key,...family].includes(id)?' open':'')+'><summary>'+title+'</summary><p>'+body+'</p><p>'+source(r)+' '+source(s)+'</p>'+[key,...family].map(k=>href('bio/'+k,esc(P[k].name),'chip')).join(' ')+'</details>').join('')+'</section>'

 if(['rosegil','hugogor','minnieg','josephgil','leahprice'].includes(id)){
  return '<section class="fisch-chart gordon-check"><h2>Who was Ruth Gordon?</h2><p>In 1964 [living relative] married Michael Seidman in Manchester. Could the bride have been Minnie Gilbert’s niece?</p>'+
   '<div class="fisch-compare"><article><small>Salford · 1939</small><h3>Two entries side by side</h3><p>91 · Rose Gilbert and Hugo Gordon</p><p>92 · Betty Seidman and Israel Gohen</p><details><summary>Compare the register</summary><p>The local entries are consecutive. The national index gives Cohen for Gohen. Witnesses might tell us whether the two couples knew one another.</p></details></article>'+
   '<article><small>Macclesfield · 1942</small><h3>Two possible births</h3><p>[living relative] · mother Gilbert</p><p>Michael Seidman · mother Barnell</p><details><summary>Why keep the families separate?</summary><p>Gilbert matches Rose. Michael’s entry reads Barnell, while the possible marriage of his parents gives Barnett. Neither index names both parents.</p></details></article></div>'+
   '<h3>Heaton Park · 1964</h3><p>The marriage is recorded under both names at 530/5/25. The fathers’ names in the original register could tell us whether these two births belong here.</p>'+
   href('cases/gordon','Compare the sisters’ families','btn')+' '+href('bio/rosegil','Rose Gilbert','chip')+' '+href('bio/hugogor','Hugo Gordon','chip')+' '+href('research/Cainer','Read the register comparisons','chip')+'</section>'
 }
 if(['ljr00003747F','ljr00003747M','ld0003872','ld0003877'].includes(id)){
  const leeds=id.startsWith('ljr')
  return '<section class="fisch-chart annie-hyman"><h2>Two women named Annie Hyman</h2><p>Both married a man named Hyman. Follow each couple after the wedding to see where their lives diverged.</p>'+
  [['ljr00003747F','Leeds · Annie Morris','Her memorial at Gildersome names her father as Moshe Yehuda. Her husband became Lord Mayor of Leeds. His great-granddaughter shared photographs of him with Churchill in 1942.','HM42'],
   ['ld0003872','Oakland · Annie Sumroy','The 1893 Leeds marriage index places Annie and Hyman Sumroy on the same page. The Oakland directory lists them together in 1928. Seven years later Annie appears at the same address as his widow.','OAK35']].map(([key,title,body,ref],i)=>'<details'+(leeds===(i===0)?' open':'')+'><summary>'+title+'</summary><p>'+body+'</p>'+source(ref)+' <a class="chip" href="#tree/'+key+'">View household</a></details>').join('')+'<a class="chip" href="#research/Cainer">Compare the records</a></section>'
 }
 if(['celfur','furLou','furReb','furHar','furJack'].includes(id))return '<section class="fisch-chart hull-births"><h2>Three Hull births</h2><p>Could these be siblings? Compare the mother’s surname in each birth registration with Rebecca Turban’s marriage entry.</p>'+
 [['celfur','1915 · Celia B · Terbin','Her memorial names Eliezer as her father and mentions brothers.'],['furHar','1920 · Harry R · Tobin','Harry’s stone gives the same two Hebrew names as Louis Furman’s stone, Eliezer Binyamin.'],['furJack','1926 · Philip J · Terban','Rebecca’s memorial names Jack. His own stone gives Jack Philip, reversing the order in the possible birth entry.']].map(([k,t,b])=>'<details'+(id===k?' open':'')+'><summary>'+t+'</summary><p>'+b+'</p><a class="chip" href="#tree/'+k+'">View household</a></details>').join('')+'<p>Celia’s link is still unconfirmed. Her birth certificate could settle it.</p><a class="chip" href="#research/Cainer">Check the evidence</a></section>'
 if(!['mnDavid','ljf629i2','kaShirley','rayrask','smRas','isrra'].includes(id))return ''
 return '<section class="fisch-chart raskin-names"><h2>Two men named David Raskin</h2><div class="fisch-compare">'+
 [['ljf629i2','1909 · Born in Aberdeen','Israel and Sarah’s son. His brother Raymond married Lily Goldman.','Cainer'],
  ['mnDavid','1921 · Minnesota family','Sam and Lena’s son. His sister Shirley married Rabbi Kassel Abelson.','Kassel-Abelson']].map(([key,title,body,ref])=>
 '<article><strong>'+title+'</strong><p>'+body+'</p><a class="chip" href="#tree/'+key+'">Family tree</a> <a class="chip" href="#research/'+ref+'">Evidence</a></article>').join('')+'</div><p>We have yet to find a shared ancestor.</p></section>'
}
function grimsbyGrant(id){
 const rows=[
  ['grJack','Jacob Isaacs','At his wedding to Etta Harris in 1900 he was a pawnbroker at 77 Newmarket Street. The family sheet calls him Jack. The grant names Jacob, still a pawnbroker.','grEtta'],
  ['levIsaacs','Leah Isaacs → Leah Lewin','Leah married Israel in 1906. His name appears as Levinstein in the family records. The probate summary identifies her as the wife of Israel Lewin.','levIsrael'],
  ['grRose','Rose Isaac → Rose Kay','Rose married Louis Kaminski in 1910. The family sheet records his change of name. In the probate summary she is the wife of Louis Kay.','grKay']
 ]
 if(id!=='grIsaacs'&&!rows.some(([child,,,spouse])=>id===child||id===spouse))return ''
 return '<section class="fisch-chart leeds-journey grimsby-grant"><h2>Three siblings in a probate record</h2><p>Lincoln · 21 March 1940</p><p>The summary of '+href('bio/grIsaacs','Meckalisky Isaacs’s estate')+' brings three of his five children together under different surnames. Open each name to follow it from marriage to probate.</p>'+
 rows.map(([child,label,story,spouse])=>'<details'+([child,spouse].includes(id)?' open':'')+'><summary>'+label+'</summary><p>'+story+'</p>'+[child,spouse].map(k=>href('bio/'+k,esc(P[k].name),'chip')).join('')+'</details>').join('')+
 '<p>The grant names people authorised to handle the estate. It does not say who inherited.</p>'+href('research/Cohen-crossing','Follow the address through four marriages','chip')+'</section>'
}
function leedsJeweller(id){
 const episodes=[
  ['leahLav','1874 · Neighbours on St Luke’s Street','Jacob lived at 37 and Leah at 39, according to their Leeds marriage entries. The civil index lists both as Lavinston on the same page.','Leeds 9b/724'],
  ['jacLevLeeds','1881 · A travelling jeweller','At 28 St Alban Street, the Leeds database lists Jacob as a travelling jeweller and calls his wife Anne. It places the household at 8 Belgrave Street ten years later.','Leeds census summaries'],
  ['annJacLev','1899–1903 · Which Annie?','Annie Levinstein’s stone names her husband Jacob. The Leeds database gives Leah a death date one day later. Whether Leah and Annie were the same woman remains open. Annie Jacobs married Jacob four years later.','Leeds 9b/388 and 9b/1145'],
  ['ljd1301x0','1901–1911 · From jewellery to printing','At 16 Lionel was a jeweller’s apprentice at 17 Fenton Street. By his marriage to Dora Hyman he had changed trades. In 1911 he was a printer employing others, living at 36 Hamilton Avenue.','Leeds 9b/1102 and census summaries'],
  ['eilelev','1946 · Eileen and Morris','Their daughter Eileen appears as Levenstein in the marriage index and Levinstein on her memorial. Her stone and Morris Belford’s both name their children Anthony and Dora.','Leeds 9b/1075']
 ]
 if(!episodes.some(e=>e[0]===id)&&!['ljd1301x1','lj8095i5','davLevLeeds','antBfd','dorBfd'].includes(id))return ''
 const focus={ljd1301x1:'ljd1301x0',lj8095i5:'eilelev',davLevLeeds:'jacLevLeeds',antBfd:'eilelev',dorBfd:'eilelev'}[id]||id
 return '<section class="fisch-chart leeds-journey"><h2>A Leeds family, street by street</h2>'+episodes.map(([key,title,body,source])=>
  '<details'+(key===focus?' open':'')+'><summary>'+title+'</summary><p>'+body+'</p><small>'+source+'</small><br><a class="chip" href="#tree/'+key+'">'+P[key].name+' · tree</a></details>').join('')+'<a class="chip" href="#research/Cohen-crossing">Compare the inscriptions and civil records</a></section>'
}
function fischChart(id){
 const rows=[
  ['sif','ffisch',44,'Sidney and Fanny','West Park, grave R471','Fanny died on 21 June 1961, aged 81. The cemetery gives her burial the next day. Sidney’s estate also names her as his late wife.'],
  ['gef','addi',390,'George and Addi','Durban Reform, entry 32668','The cemetery gives Addi’s maiden name as Lindenberg. The Hebrew transcription identifies her as a daughter of Yakov. She died on 8 August 1963.'],
  ['wif','matb',735,'William and Matilda','Natal estate 3593/1970','William’s estate names his wife as Tilly Matilda Belfort. His burial entry gives 13 August 1970. We still need her parents to compare with the Leeds Belforts.']
 ]
 if(!['adolf','emily','yakAddi'].includes(id)&&!rows.some(([a,b])=>id===a||id===b))return ''
 const link=k=>href('bio/'+k,esc(P[k].name),'chip')
 return '<section class="fisch-chart"><h2>Three brothers, three marriages</h2><p>Open a couple to compare Charles’s chart with the South African records.</p>'+
 rows.map(([a,b,y,title,source,body])=>'<details'+([a,b].includes(id)||id==='yakAddi'&&b==='addi'?' open':'')+'><summary>'+title+'</summary><div class="fisch-compare"><button type="button" data-photo="C24.jpg" aria-label="Enlarge the full chart for '+title+'"><svg viewBox="4 '+y+' 654 335" aria-hidden="true"><image href="private/images/C24.jpg" width="1387" height="1108"/></svg></button><div><strong>'+source+'</strong><p>'+body+'</p>'+link(a)+link(b)+(b==='addi'?link('yakAddi'):'')+'</div></div></details>').join('')+
 href('read/C48','Full family chart','chip')+href('research/Cohen-crossing','Check the sources','chip')+'</section>'
}
function cohenAlbum(id){
 const children=['maurice','har','jane','esther','deb','k2','annie','lewHorsley','good','bob','min','laz']
 if(![...children,'solomon','rachel','fac','abeFal','solp','samr','ad'].includes(id))return ''
 const links=keys=>keys.map(key=>href('bio/'+key,esc(P[key].name.replace(/ Cohen$/,'')),'chip'+(key===id?' active':''))).join('')
 const portraits=[['C14.jpg','Four sisters',['deb','min','jane','k2']],['C28.jpg','Esther with her mother',['esther','rachel']]]
 return '<section class="cohen-portraits"><h2>Solomon and Rachel’s children</h2><p>Charles names the people in these photographs in the order shown below. Select a name to visit a profile or a photograph to enlarge it.</p><div class="cohen-pair">'+
 portraits.map(([file,title,keys])=>'<figure>'+photo(file)+'<figcaption><strong>'+title+'</strong><div>'+links(keys)+'</div></figcaption></figure>').join('')+
 '</div><details><summary>All twelve named children</summary><div class="cohen-children">'+links(children)+'</div><p>Charles reports fifteen live births. Three children remain unidentified.</p></details>'+
 (['min','fac','abeFal'].includes(id)?'<p>Charles names Joe Factor as Minnie’s first husband and Abe Falcke as her second. Two records link Minnie and Abraham.</p><div>'+links(['fac','min','abeFal'])+'</div><ol><li><strong>1938 · Transvaal</strong> — The spouse index names Minnie Cohen alongside Abraham Falcke. His estate is filed as 2666/38.</li><li><strong>1968 · Natal</strong> — Minnie’s estate entry names Abraham and gives her birthplace as London. Charles’s account suggests she came to London as a child. Her birthplace remains open.</li></ol>':'')+
 (['har','annie','samr','solp'].includes(id)?'<p>Charles places Harriet and Annie in Chicago. A London register pairs a Harriet Cohen with Lazarus Richter in 1887. Was she the same Harriet? The groom’s name and the 1891 household account leave that open.</p>':'')+
 href('read/C16','Original captions','chip')+href('research/Cohen-crossing','Marriage and burial evidence','chip')+href('tree/solomon','Open the family tree','chip')+'</section>'
}
function memorialEvidence(id){
 if(['louisa','samuel','tg','rg','annGuites','archShaks','shaks','lheil'].includes(id)){
  const grave=['louisa','samuel'].includes(id)
  return '<section class="registry-links estate-clues louisa-family"><h2>Louisa’s family in two languages</h2>'+
   '<details'+(grave?' open':'')+'><summary>Read the stone at Witbank</summary>'+photo('C34.jpg')+
   '<p>The English face names Louisa Roberts. The Hebrew line <bdi lang="he" dir="rtl">לאה בת ר׳ שמואל הכהן</bdi> identifies Leah, daughter of Shmuel HaKohen. That fits Samuel Cohen, the father Charles names for Louisa.</p>'+
   '<p>Both dates agree. 14 Av 5707 fell on 31 July 1947. The age needs checking. The stone says 83, but a birth on 15 November 1864 would make her 82.</p>'+href('read/C52','See Charles’s account','chip')+href('relations/louisa/samuel','Trace father and daughter','chip')+'</details>'+
   '<details'+(!grave?' open':'')+'><summary>Follow the two children of Louisa and Joe Guites</summary>'+
   '<p>'+href('bio/tg','Theodore','link')+' married '+href('bio/annGuites','Annette','link')+'. Charles gives two versions of her name. His chart reads Anette Zausmer and his later account says Annette Amuser. The couple had two daughters according to Charles.</p>'+
   '<p>'+href('bio/rg','Rose','link')+' married Louis Heilbron in 1903. Their sons were Joseph Frank, Harold Theodore and Maurice Henry. Rose later married Joe Shaksnovis. His son '+href('bio/archShaks','Archie','link')+' was born to an earlier marriage.</p>'+
   href('tree/louisa','Explore the family','chip')+href('research/Cohen-crossing','The New Jersey lead','chip')+source('GUCHART')+'</details></section>'
 }
 if(['k2','ad'].includes(id)){
  return '<section class="registry-links estate-clues"><h2>Side by side in Durban</h2><p>Stellawood N-67 · Sydney Adler, 25 October 1955<br>Stellawood N-68 · Kate Adler, 24 March 1957</p><p>The estate catalogue spells his name Sidney. His file names Kate Cohen. Her file points back to his by number, 11/56.</p>'+href('research/Cohen-crossing','Check the two estates','chip')+href('relations/k2/maurice','Kate and Maurice','chip')+'</section>'
 }
 if(['yaPol','solomon','rachel','cgSenior','cgJane','cgLouis','cgEster','cgHannah','cgRebecca','cgLily','good','lewHorsley','maurice'].includes(id)){
  const chart=['lewHorsley','cgLouis','good'].includes(id)
  return '<section class="registry-links estate-clues plashet-album"><h2>Two brothers, two London households</h2><p>At 26 Leman Street, Goodman’s son Louis learnt watchmaking. At 11 Horsley Buildings, Solomon’s son Lewis worked as a tailor machinist. Solomon also named a son Goodman.</p>'+
   '<details'+(chart?'':' open')+'><summary>Plashet · Section I, row 23</summary>'+photo('C48.jpg')+'<p>From the left, plot 5 is Goodman, 6 is his brother Solomon and 7 is Solomon’s wife Rachel. The age on the first stone, 85, distinguishes the elder Goodman from his nephew.</p>'+href('read/C15','Charles’s transcription','chip')+'</details>'+
   '<details'+(chart?' open':'')+'><summary>Find Lewis on the family chart</summary>'+photo('C21.jpg')+'<p>Look between Annie and Minnie for Lewis Louis Cohen, 1877–1963. Compare the two household accounts.</p>'+href('read/C11','Horsley Buildings','chip')+href('read/C13','Leman Street','chip')+'</details>'+
   href('relations/good/cgSenior','Trace uncle and nephew','chip')+href('research/Cohen-crossing','Compare the records','chip')+'</section>'
 }
 if(['wfMax','wfIrm','wfVic','wfMar','wfMarc','wfFW','wfAug','wfMat','wfIsi','alfred','meta','paul','grete','wfLen','wlArt','wlUrs','wlLor'].includes(id)){
  const pictures=[
   ['G6.jpg','1941 · Meta and Alfred’s wedding','Charles identifies Grete and Paul as second and third from the left.','G40'],
   ['G44.jpg','Around 1970 · The Caledonian Hotel','Outside the hotel in Germiston. Charles names Meta and her brother Paul among the group.','G40'],
   ['G9.jpg','Paul David Blum · 26 December 1978','The Hebrew names David son of Benjamin. The English inscription names his wife Grete.','G38'],
   ['G0.jpg','Grete Blum · 18 April 1993','The stone names her father Jacob, daughter Ruth, son-in-law Charles and three grandchildren.','G38']
  ]
  const selected=id==='paul'?2:id==='grete'?3:['alfred','meta'].includes(id)?0:-1
  return '<section class="registry-links estate-clues carlton-album"><h2>From the family album</h2><p>Follow the two families from the wedding to Germiston. Select a photograph to enlarge it.</p>'+
   '<details'+(selected===-1?' open':'')+'><summary>1945 · Mathilde Frenkel’s family notice</summary><a href="private/evidence/aufbau-frenkel-1945.jpg" target="_blank" rel="noopener"><img loading="lazy" style="display:block;width:min(100%,349px);height:auto;margin:1rem auto" src="private/evidence/aufbau-frenkel-1945.jpg" alt="Notice for Mathilde Frenkel, born Anschel, listing the households of Isidor, Max, Lena and Alfred"></a><p>Max and Irma give the Carlton Hotel in Witbank as their address. The final entry names Alfred, Meta, Roselyn and Ronald.</p><a href="https://digipres.cjh.org/delivery/DeliveryManagerServlet?dps_pid=FL10106016" target="_blank" rel="noopener">Aufbau · 9 November 1945 · page 20 · Leo Baeck Institute</a></details>'+
   pictures.map(([file,title,caption,page],i)=>'<details'+(i===selected?' open':'')+'><summary>'+title+'</summary>'+photo(file)+'<p>'+caption+'</p>'+href('read/'+page,'See the page','chip')+(i<2?href('read/G39','Read the caption','chip'):'')+'</details>').join('')+
   href('research/Carlton','How the families met','chip')+href('relations/wfMax/paul','Max and Paul’s connection','chip')+'</section>'
 }
 if(['hb3','wb','sheine','chaim','pearl','rei'].includes(id))
  return '<section class="registry-links estate-clues cape-clues"><h2>Who was Chaim’s friend?</h2><p>Pearl thought he looked like Herman. Charles wondered whether his daughter was called Edna. Compare the two Pinelands families.</p>'+
  '<details><summary>Harold and Pauline · 1837 and 1838</summary><p>Pauline’s inscription mentions a daughter and son-in-law. The index gives Harold’s age as 62. Hirsh of Libau would have been 61.</p>'+photo('ev:Pinelands-Harold-Pauline.jpg')+'</details>'+
  '<details><summary>Abram and Freda · 9838 and 9839</summary><p>Abram and Harold both have fathers called Ze-ev in the cemetery register. Their relationship is unknown.</p>'+photo('ev:Pinelands-Abram-Freda.jpg')+'</details>'+
  '<p>Photographs from the Cape Town Jewish Cemeteries Maintenance Board.</p>'+href('relations/hb3/herman','Compare Hirsh and Herman','chip')+href('research/Pinelands','Follow the estate evidence','chip')+'</section>'
 const homes=[
  [['isih','bertro','bert'],['Isidor · 1875','Bertha Rothschild','Berthold'],'5909/63 and 2772/43','The index names Bertha as Isidor’s wife. Her own entry spells her birth name Rothchild.'],
  [['isoh','fanyf','arnoh','florih'],['Isidor · 1887','Fanny Frankenthal','Arno','Florrie'],'8920/62 and 2936/46','The entry for Isidore gives Fanny’s birth surname. Her entry spells his name Isidor. The 1936 arrivals list Isidor, Fanny, Arno and a girl indexed as Flonj.'],
  [['simon','rosas','heinh','werh','ralh'],['Simon · 1886','Rosa Shoeman','Heinz','Werner','Ralph (Rolf)'],'6889/59','Rosa appears as Schoemann in the estate index. A separate migration index lists Simon, Werner and Rolf in 1948. Their relationships there remain unverified.'],
  [['morh','claka','manh','irish'],['Moritz · 1881','Clara Kahn','Manfred','Iris'],'3122/71 and 3528/1965','The index pairs Moritz with Clara. It gives no maiden name for her.']
 ]
 if(homes.some(([ids])=>ids.includes(id))){
  return '<section class="registry-links estate-clues hh-compare"><h2>Which Hammerschlag household?</h2><p>Charles gives the children. The estate index gives the spouses. Open another household to compare the evidence.</p>'+
   homes.map(([ids,names,files,note])=>{
    const links=ids.map((key,i)=>key===id?'<strong>'+names[i]+'</strong>':href('bio/'+key,names[i],'link'))
    return '<details'+(ids.includes(id)?' open':'')+'><summary>'+names.slice(0,2).join(' &amp; ')+'</summary><p>'+links.slice(0,2).join(' · ')+'</p><p>Children on the chart · '+links.slice(2).join(' · ')+'</p><p>Possible estate files · '+files+'</p><p>'+note+'</p></details>'
   }).join('')+href('read/G31','See Charles’s chart','chip')+href('research/Parys','Check the index entries','chip')+'</section>'
 }
 if(['siegh','berth','albh','flomh','morCahn','sofCahn','herCahn','freCahn','sieCahn'].includes(id))
  return '<section class="registry-links estate-clues parys-clues"><h2>Which Florrie?</h2><p>Three women on this chart share her name. Look for the brother and sister named together on the stone.</p>'+
  '<details><summary>Parys · Bertha, Florrie and Albert</summary><p>May 2012 photograph provided by Rabbi Moshe Silberhaft via Community History On-Line.</p>'+photo('ev:Siegmund-Hammerschlag-Parys.jpg')+'</details>'+
  '<details><summary>Charles’s chart · follow the striped boxes</summary><p>Find the striped couple halfway down. Follow Florrie’s line to the right to see her four children.</p>'+photo('G20.jpg')+'</details>'+href('research/Parys','Compare the names and dates','chip')+'</section>'
 const south=['isid','noc','michel','lf','polly'].includes(id)
 if(!south&&!['mickey','js','herman','josal'].includes(id))return ''
 const cards=south?[
 ['B69.jpg','Smithfield Supply Store','Charles places Isidore in the doorway and Herman beside him with a hand in his pocket.'],
 ['ev:Isidore-Bernitz-Smithfield.jpg','Isidore · 8 April 1928','Age 54 suggests a birth in 1873 or 1874. Nochum would have been 57.']
 ]:[
 ['ev:Mickey-Bernitz-Middelburg.jpg','Mickey · 2 September 1996','The inscription names Jeannette as his wife. His age of 76 agrees with the family chart.'],
 ['ev:Jeannette-Bernitz-Middelburg.jpg','Jeannette · 29 May 2003','Her memorial gives 79. The family birth date would make her 80.']
 ]
 return '<section class="registry-links estate-clues stone-clues"><h2>'+(south?'The Smithfield store and memorial':'Two memorials in Middelburg')+'</h2>'+
 cards.map(([img,label,detail])=>'<details><summary>'+label+'</summary><p>'+detail+'</p>'+photo(img)+'</details>').join('')+
 '<p>Memorial photographs by Rabbi Moshe Silberhaft via Community History On-Line.</p>'+href('research/Smithfield','Read the inscriptions and compare dates','chip')+'</section>'
}
function treismanFamily(id){
 const children=['trJes','trDan','trSte','trDeb']
 if(!['gavIsr','gavNat','gavRa','trHill','trMich','trAnne','trDanK','trPerc','trSuz',...children].includes(id))return ''
 const link=k=>href('bio/'+k,esc(P[k].name),'chip')
 return '<section class="fisch-chart leeds-journey treisman-family"><h2>From Johannesburg to Oxford</h2>'+
 '<p>Oscar’s estate lists Rachel under her married name. Her granddaughters tell us who she was before she married. They remember their grandfather as Hillel, a photographer.</p>'+
 '<details'+(['gavIsr','gavNat','gavRa','trHill'].includes(id)?' open':'')+'><summary>Rachel and her brother Nathan</summary><p>The estate transcription puts both under Israel. We still need the original record to check their mother’s name.</p>'+['gavIsr','gavNat','gavRa','trHill'].map(link).join(' ')+source('GAVANN')+'</details>'+
 '<details'+(['trMich','trAnne',...children].includes(id)?' open':'')+'><summary>Michel and Anne’s four children</summary><p>Rachel’s son Michel and Anne Taylor met while studying psychology at Oxford. They married in 1960.</p>'+link('trMich')+' '+link('trAnne')+'<p>Their children</p>'+children.map(link).join(' ')+'<p>Anne later married Daniel Kahneman in 1978.</p>'+link('trDanK')+'</details>'+
 '<details><summary>Can you judge five seconds?</summary><p>Michel studied how we sense time. Try this informal exercise. Start, then press the same button when you think five seconds have passed.</p><button type="button" class="chip" data-time-estimate>Start</button><p role="status"></p><small>This exercise illustrates the question. It does not reproduce Michel’s experiments.</small></details>'+
 '<p>'+source('TRNC')+' '+source('TRPR')+'</p>'+href('research/Pretoria','Read the evidence for Rachel’s family','chip')+'</section>'
}
function gavronEstate(id){
 if(['gavFri','gavGed','helga','gavGer'].includes(id))return '<section class="fisch-chart gavron-estate"><h2>A name on Frieda’s stone</h2><p>In English the memorial gives Frieda’s age as 29. In Hebrew it takes the family back another generation.</p><blockquote><bdi lang="he" dir="rtl">בת ר׳ גדליהו</bdi> · Daughter of Gedalyahu</blockquote><p>The name fits the tentative reading “Gedalie” in the estate transcription. We still need a second source for her mother’s name.</p>'+['gavGed','gavFri','gavGer','helga'].map(k=>href('bio/'+k,P[k].name,'chip')).join(' ')+'<p>'+source('GAVR12')+' '+source('GAVFRE')+'</p></section>'
 const family=['gavOsc','gavSam','gavMor','gavJac','gavIsr']
 if(![...family,'gavSch','gavEst','gavEli','gavGit','gavNat'].includes(id))return ''
 return '<section class="fisch-chart gavron-estate"><h2>Who appears in Oscar’s estate?</h2>'+
  '<p>The Hebrew inscriptions on Jacob’s and Morris’s neighbouring graves each name Eliakim as their father. A transcription of the 1944 family list connects them to the brothers who ran the meat business.</p>'+source('GAVL18')+' '+source('GAVL19')+'<br>'+
  family.map(k=>href('bio/'+k,P[k].name.split(' ')[0],'chip')).join(' ')+
  '<details><summary>Why is the mother’s name missing?</summary><p>Jacob and Morris each have Elikom as their father in the cemetery index. Oscar’s probate transcription gives Gezel and Hanna. The family account names Eliakim and Gittel Sheineh as Israel’s parents. We have kept the two names for the mothers separate.</p>'+source('GAVAG')+' '+source('SUZUCT')+'</details>'+
  '<details><summary>How does this help with Nathan in Leeds?</summary><p>The transcription lists Nathan among Israel’s children. It also identifies Esther Cohen as Israel’s wife. We still need a record connecting Nathan’s Leeds birth to these parents.</p>'+href('bio/gavEst','Esther Cohen','chip')+' '+href('bio/gavNat','Natie Gavron','chip')+'</details>'+
  '<p>We used the transcription. The original image still needs checking.</p>'+source('GAVANN')+' '+source('GAV2060')+' '+href('research/Pretoria','Compare the records','chip')+'</section>'
}
function primroseShop(id){
 if(!['gavSam','gavOsc'].includes(id))return ''
 const other=id==='gavSam'?'gavOsc':'gavSam'
 return '<section class="fisch-chart primrose-shop"><h2>Two shop names on one notice</h2><p>In June 1939 the brothers announced plans to move their butcher’s shop within Primrose.</p><div class="fisch-compare">'+
  '<article><strong>Witwatersrand Meat Market</strong><p>Stand 284, Acacia Road</p><small>Open in June 1939</small></article>'+
  '<article><strong>Glen-Cairn Meat Supply</strong><p>Stand 1469, Rietfontein Road</p><small>Planned move</small></article></div>'+
  '<details><summary>Did they also supply other shops?</summary><p>In 1929 a Pretoria listing names O. and S. Gavronsky as wholesale butchers. The 1939 notice describes their retail trade. Whether both businesses were still running together remains open.</p>'+source('GAVTRADE')+'</details>'+
  '<details class="shipping-mark"><summary>What did the letters G.B. mean?</summary><p>The brothers registered a mark for exporting hides and skins. The Gazette of 27 September 1935 lists their business as East Rand Fresh Meat Supply Company (Gavronsky Bros.).</p>'+
  '<dl><dt>Shipping mark</dt><dd><strong>G.B.</strong></dd><dt>Head office</dt><dd>Germiston</dd><dt>Port of shipment</dt><dd>Durban</dd></dl><p>The register gives no ship or overseas destination.</p>'+source('GAVPORT')+'</details>'+
  source('GAVSHOP')+' '+href('bio/'+other,'Brother · '+P[other].name,'chip')+'</section>'
}
function germistonEvidence(id){
 if(['gavIsr','gavNat','gavEli','gavGit','gavOsc','gavHan'].includes(id))return '<section class="fisch-chart gavron-leeds"><h2>Two cousins, two birthplaces</h2><div class="fisch-compare">'+
 [['gavNat','Leeds · Natie','Israel’s son moved to South Africa as a child. A possible birth entry spells the surname Gawronsky.'],['helga','Germiston · Helen','Samuel’s daughter grew up with her sister Gertrude. Their uncle Oscar married their aunt Hansa.']].map(([k,t,b])=>'<article><strong>'+t+'</strong><p>'+b+'</p>'+href('tree/'+k,'See family','chip')+'</article>').join('')+'</div><p>[living relative] names Israel and Samuel as brothers. Leeds is a place to compare with the Goldman family. No kinship with them has been established.</p>'+source('GAVAG')+(id==='gavNat'?'<details><summary>Why do two marriage records give different names?</summary><p>Robert Gavron’s obituary names two wives. The first marriage points to a birth entry for Israel. Both Israel and Daniel A Gavron have Ettman listed as their mother’s surname.</p><ol><li><strong>1930</strong> · Hampstead registered Israel Gavron, mother’s surname Ettman.</li><li><strong>1955</strong> · Ann Fyvel married Israel Gavron.</li><li><strong>1967</strong> · Felicia N Coates married Robert Gavron.</li></ol><p>Both weddings fit Robert’s biography. The question for this family is whether his father was Natie. The 1926 marriage record could identify the groom’s father.</p></details>':'')+' '+href('research/Pretoria','Follow the evidence','chip')+'</section>'
 if(['gavFri','gavSam','gavGer','helga','posMax','posCar','sheMerv','sheKei','gavDeb'].includes(id)) {
  const posel=['posCar','posMax','sheMerv','sheKei','gavGer'].includes(id)
  return '<section class="fisch-chart germiston"><h2>How Helen and Caryll were related</h2><p>Helen Suzman was Caryll’s aunt. Their connection runs through Helen’s older sister Gertrude.</p>'+
   [['Germiston · two brothers married two sisters','Samuel and Oscar Gavronsky married Frieda and Hansa David respectively. After Frieda died, Samuel and his daughters stayed with Oscar and Hansa. The girls were living with both their father’s brother and their mother’s sister.',['gavSam','gavFri','helga','gavGer'],'GAV87'],
    ['Johannesburg · a mother and daughter at Wits','A gallery bears Gertrude Posel’s name. Her daughter Caryll qualified in medicine and later taught fine arts. Her obituary names Gertrude as her mother and Helen as her aunt.',['gavGer','posCar','sheMerv','sheKei'],'WITSC']].map(([t,b,ids,ref],i)=>'<details'+(posel===(i===1)?' open':'')+'><summary>'+t+'</summary><p>'+b+'</p>'+ids.map(k=>href('bio/'+k,P[k].name,'chip')).join(' ')+' '+source(ref)+'</details>').join('')+href('research/Pretoria','View the evidence','chip')+'</section>'
 }
 return ''
}
function pretoriaEvidence(id){
 const pairs=[
  ['bars','hanh','C849 · C850','Barnett and Hannah','Barnett’s estate is 6158/49. The burial records give 1949 and 1998.'],
  ['wilwo','sars','S441 · S442','William and Sarah','The estate index supplies the missing detail on Sarah’s burial entry, her birth surname Suzman.'],
  ['arts','marysh','I487 · I488','Arthur and Mary','The Gazette and two tributes agree on Arthur’s death. The sources differ by one day on his birth.'],
  ['moss','helga','I605 · I606','Moses and Helen','A biography confirms the marriage and names their daughters Frances and Patricia.']
 ]
 if(['lew','rieva','sams','ricz'].includes(id)||pairs.some(([a,b])=>id===a||id===b))
  return '<section class="fisch-chart suzman-pairs"><h2>Four couples at West Park</h2><p>Charles drew the families on A65. The plot numbers below come from the Johannesburg burial index. Open a pair to compare the records.</p>'+
   pairs.map(([a,b,plot,names,detail])=>'<details'+([a,b].includes(id)?' open':'')+'><summary>'+names+' · '+plot+'</summary><p>'+detail+'</p>'+[a,b].map(k=>href('bio/'+k,P[k].name,'chip')).join(' ')+'</details>').join('')+href('read/A65','See Charles’s chart','chip')+' '+href('research/Pretoria','Estate references','chip')+'</section>'
 if(['lena','sara','chaim','es'].includes(id))return '<section class="registry-links estate-clues"><h2>Where was Lena?</h2><p>Two Cape Town files could tell us how the family recorded her name in 1931 and 1947. The first is indexed under Chiam, the second under Sarah.</p>'+href('research/Pretoria','Find the two Abelsohn estates','chip')+'</section>'
 if(id==='isid')return '<section class="registry-links estate-clues"><h2>Isidore and Polly</h2><p>Free State file 20505 names Polly Suzman as Isidore’s wife.</p>'+href('research/Pretoria','Compare the family’s estate entries','chip')+'</section>'
 const file={polly:'244/40',isid:'244/40',mischa:'7028/76',aud:'7028/76',alfb:'1770/66',jr:'1770/66',herman:'315/48',kate:'315/48',frida:'9241/67',idel:'9241/67'}[id]
 if(file)return '<section class="registry-links estate-clues pretoria-clues"><h2>Names in the Pretoria index</h2><p>Possible household record · TAB MHG '+file+'</p>'+href('research/Pretoria','Compare names and spouses across five files','chip')+'</section>'
 if(!['rudhz','celodes','therhz','milthz'].includes(id))return ''
 return '<section class="registry-links estate-clues pretoria-clues"><h2>Who were Rudolf’s parents?</h2><p>Pretoria holds a 1937 estate file for Rudolf Herzenberg. A separate index pairs Rudolf with Cecelia Dorothea under the spelling Oder. The family names inside the file could help test a link to Piltene.</p>'+
 '<details><summary>How to check file 97786</summary><p>Search the TAB repository for Herzenberg. Look for ZA TAB MHG_0_97786_1. Check for Theresa and Milton before using the names of the parents.</p></details>'+
 href('research/Piltene-connections','Compare the Pretoria and Piltene records','chip')+'</section>'
}
function bioPhotos(p){
 const id=p.id, seen=new Set(), items=[]
 const add=(img,cap)=>{
  if(!img||seen.has(img))return
  if(!img.startsWith('ev:')&&!media[img])return
  seen.add(img); items.push([img,cap||reviews[img]||(img.startsWith('ev:')?img.slice(3).replace(/\.[^.]+$/,'').replaceAll('-',' '):media[img]?.[0]||'')])
 }
 const direct=profilePhotos[id]||(portraits[id]?[portraits[id]]:[])
 for(const x of direct)add(x+'.jpg')
 const extra={
  nancy:['B49.jpg','B48.jpg'],
  mike:['B49.jpg','B48.jpg'],
  julb:['B49.jpg','B48.jpg','B105.jpg'],
  hettie:['B50.jpg','B48.jpg'],
  ernie:[['ev:Witbank-HOD-1975-Jubilee.jpg','Witbank H.O.D. Golden Jubilee (March 1975) · E. Bernitz listed 4th from left in back row']],
  we1:[
   ['ev:Boyertown-Bank-Charter-2137.jpg','Specimen banknote · National Bank of Boyertown (Charter 2137) — Jacob W. Wallach was President 1897–1904 (proposed match)'],
   ['ev:Boyertown-1910-Census-Wallach.jpg','1910 U.S. Census · Boyertown ED 9, Sheet 22A (Union House Hotel) — Jacob Wallach (72), Hattie (70, 10 born / 2 living), Rachael & Edith Rosenberg'],
   ['ev:Boyertown-1920-Census-Wallach.jpg','1920 U.S. Census · Boyertown ED 12, Sheet 32B (North Reading Ave Hotel) — Jacob Wallach (81, widowed, born Germany, imm. 1850, nat. 1858)']
  ],
  gavNic:[['ev:Nicky-Gavron.jpg','Nicky Gavron (1941–2024), first Deputy Mayor of London · Public domain (Wikimedia Commons, Allen Simon)']],
  gavSar:[['ev:Sarah-Gavron.jpg','[living relative] (centre), BAFTA-winning film director · CC BY 2.0 (Wikimedia Commons, photographer695)']],
  gavRaf:[['ev:Rafi-Gavron.jpg','Rafi Gavron in 2016 · CC BY 3.0 (Wikimedia Commons, thepaparazzigamer)']],
  gavAss:[['ev:Assaf-Gavron.jpg','[living relative] in 2014 · CC BY-SA 3.0 (Wikimedia Commons, Howard Romero)']],
  helga:[['ev:Mark-Suzman.jpg','Great-nephew Mark Suzman (CEO, Gates Foundation) at Davos 2023 · CC BY 3.0 (World Economic Forum / Wikimedia Commons)']]
 }
 for(const x of (extra[id]||[]))Array.isArray(x)?add(x[0],x[1]):add(x)
 const m=window.memorialById?.[id]
 if(m?.photo)add(m.photo,m.site+' · '+m.date)
 for(const d of (window.docByPerson?.[id]||[]))if(d.sides?.[0]?.img)add(d.sides[0].img,d.title)
 if(!items.length)return ''
 return '<section class="bio-gallery"><h3>Photographs &amp; Original Scans</h3><div class="bio-thumbs">'+
  items.slice(0,4).map(([img,cap])=>'<figure>'+photo(img)+'<figcaption>'+esc(cap.slice(0,180))+'</figcaption></figure>').join('')+
  '</div></section>'
}
function bioBookExcerpts(p){
 const words=norm(p.name).split(' ').filter(w=>w.length>=3)
 if(!words.length)return ''
 const first=words[0], last=words.at(-1), out=[], seen=new Set()
 const stopA=new Set(['born','died','see','likely','possible','probable','married','son','daughter','father','mother','husband','wife','brother','sister','family','index','cemetery','witbank','cape','listed','named','called','also','unknown','merchant','pianist','rabbi','doctor','lived','moved','later','earlier','first','second','third','buried','grave','stone','register','record','london','leeds','breda','berlin','munich','vienna','paris','liepaja','libau','hasenpoth','aizpute','vilna','johannesburg','pretoria','kimberley','kuruman','durban','parys','naumburg','kassel','frankfurt','darmstadt','amsterdam','compare','check','same','both','two','three'])
 const als=[]
 for(const m of (p.name||'').matchAll(/\(([^)]+)\)/g)){const a=norm(m[1]);if(a.length>=3&&!stopA.has(a)&&a!==first)als.push(a)}
 const nm=(p.note||'').trim().match(/^([A-Z][a-z]{1,12})\.(?:\s|$)/)
 if(nm){const a=norm(nm[1]);if(a.length>=2&&!stopA.has(a)&&a!==first)als.push(a)}
 const cands=[]
 for(const ref of (p.refs||[])){
  const letter=ref[0], n=+ref.slice(1)
  if(!'BACGR'.includes(letter)||!n||n>=900)continue
  const code=letter+(letter==='G'&&n>=15?n+1:n)
  if(!seen.has(code)){seen.add(code);cands.push({code,letter,ref})}
 }
 for(const code of (ARCHIVE.bookPages?.[p.id]||[])){
  const letter=code[0], n=+code.slice(1)
  if(!'BACGR'.includes(letter)||!n||n>=900||seen.has(code))continue
  seen.add(code)
  const dispN=letter==='G'&&n>=16?n-1:n
  cands.push({code,letter,ref:letter+dispN})
 }
 const hasTok=(t,tok)=>(' '+t+' ').includes(' '+tok+' ')
 for(const {code,letter,ref} of cands){
  const page=pg[code]
  if(!page||!page.text)continue
  const paras=page.text.split(/\n+/).map(s=>s.trim()).filter(s=>s.length>40&&!/^(the\s+\w+.*family history|\d+)$/i.test(s))
  if(!paras.length)continue
  let best=-1, bestSc=0
  for(let i=0;i<paras.length;i++){
   const t=norm(paras[i])
   let sc=0
   if(words.length>=2&&t.includes(first+' '+last))sc=10
   else if(als.some(a=>hasTok(t,a)))sc=8
   else if(hasTok(t,first)&&(words.length<2||hasTok(t,last)))sc=7
   else if(hasTok(t,first))sc=4
   if(sc>bestSc){bestSc=sc;best=i}
  }
  if(best<0)continue
  let txt=paras[best]
  if(txt.length<220&&best+1<paras.length&&paras[best+1].length>40){
   const nxt=paras[best+1], nt=norm(nxt)
   if(hasTok(nt,first)||als.some(a=>hasTok(nt,a))||txt.length<120)txt+=' '+nxt
  }
  out.push({code,book:books[letter]||letter,ref,text:txt.length>540?txt.slice(0,537)+'…':txt})
 }
 if(!out.length)return ''
 const card=x=>'<blockquote><p>“'+esc(x.text)+'”</p><footer>'+href('read/'+x.code,esc(x.book+' · '+x.ref)+' — read full page ↗','link')+'</footer></blockquote>'
 const head=out.slice(0,3).map(card).join('')
 const rest=out.slice(3)
 return '<section class="bio-excerpts"><h3>From Charles’s Books <span class="bio-count">('+out.length+' '+(out.length===1?'page':'pages')+')</span></h3>'+head+
  (rest.length?'<details class="bio-more-excerpts"><summary>Read '+rest.length+' more '+(rest.length===1?'passage':'passages')+' from Charles’s books</summary>'+rest.map(card).join('')+'</details>':'')+
  '</section>'
}
function bioMediaAndArticles(id){
 const items={
  mo:[
   ['1950s 16mm Witbank Film — Combined Reel (5m 12s, MPG)','private/originals/Witbank-1950s-Maurice-Bernitz/Witbank16mm.mpg','Filmed by Maurice Bernitz (1957 induction of Rabbi Barron & H.O.D. dance).','https://www.mannbarry.net/Witbank/Bernitz/Bernitz.html'],
   ['1957 Induction of Rabbi Barron (slowed clip, WMV)','private/originals/Witbank-1950s-Maurice-Bernitz/Barron.wmv','Local archival copy of Maurice Bernitz’s 16mm Witbank footage.','https://www.mannbarry.net/Witbank/Bernitz/Barron.wmv'],
   ['1950s Witbank H.O.D. Dance (slowed clip, WMV)','private/originals/Witbank-1950s-Maurice-Bernitz/H.O.D.wmv','Local archival copy of Maurice Bernitz’s 16mm Witbank footage.','https://www.mannbarry.net/Witbank/Bernitz/H.O.D.wmv'],
   ['Witbank H.O.D. Lodge Members List (27 March 1949)','private/evidence/source-ab29d34c5fcb1b5db9af2df7.txt','Records Maurice Bernitz, Theatre Manager, age 26, born Pyramid, Tvl.','https://www.barrymann.net/HOD/MembersList.html']
  ],
  ernie:[
   ['Witbank H.O.D. Lodge Members List (20 October 1965)','private/evidence/source-ab29d34c5fcb1b5db9af2df7.txt','Records [living relative], Accountant & Hotelier, age 37, born Davel.','https://www.barrymann.net/HOD/MembersList.html'],
   ['1975 Witbank H.O.D. Golden Jubilee Page Caption','private/evidence/source-db10f121518c66f524af99fa.txt','Lists E. Bernitz fourth from left in the back row outside Witbank Synagogue.','https://barrymann.net/HOD1975/HOD1975.htm']
  ],
  ja:[
   ['SAJAA Historical Article (PDF) — Dr. Jack Abelsohn & SASA Archives','private/evidence/source-fe67648e1a6bfc044da4d790.pdf','Peer-reviewed Southern African Journal of Anaesthesia and Analgesia article.','https://sajaa.co.za/index.php/sajaa/article/download/915/909'],
   ['UCT Nagin Parbhoo History of Anaesthesia Museum','private/evidence/source-4eb4862a66a1b65a22d4a25d.txt','Credits Dr. Jack Abelsohn (1956) as SASA founder, first archivist & collection co-founder.','https://health.uct.ac.za/department-anaesthesia/clinical-subdivisions/nagin-parbhoo-history-anaesthesia-museum']
  ],
  isid:[
   ['Afrikaans Wikipedia — Alfred & Isador Bernitz (secondary biography)','private/evidence/source-0dbb81d6d03df1e1d92aabb2.txt','Records Isador Bernitz in Smithfield, Gen. de Wet’s commando, and farm Caledondraai.','https://af.wikipedia.org/wiki/Alfred_Bernitz']
  ],
  alfb:[
   ['Afrikaans Wikipedia — Alfred Bernitz (secondary biography)','private/evidence/source-0dbb81d6d03df1e1d92aabb2.txt','Records Grey College, Wits, WWII UDF service, L. Suzman Ltd., and Johannesburg Chamber of Commerce.','https://af.wikipedia.org/wiki/Alfred_Bernitz']
  ],
  we1:[
   ['SPMC U.S. National Bank Lookup — Charter 2137 (Boyertown, PA)','private/evidence/source-1534ed5523df42359747298b.txt','Records Jacob W. Wallach as President of The National Bank of Boyertown (1897–1904; proposed match).','https://banklookup.spmc.org/bank/2137'],
   ['Boyertown Democrat (5 August 1922) — Funeral & $100,000+ Estate','private/evidence/source-d16836a08d8b59bb36accdd1.txt','Names wife Hettie, Easton family vault, Berith Sholom bequest, and executors Rachel Rosenberg & Moses M. Deegan (proposed match).','https://pagenweb.org/~berks/oldberkssite/obits/ObitsWa-Wel.html'],
   ['1910 U.S. Census Scan — Boyertown ED 9, Sheet 22A (Union House Hotel)','private/evidence/Boyertown-1910-Census-Wallach.jpg','Jacob Wallach (72) & Hattie (70, 10 children born / 2 living) with widowed daughter Rachael Rosenberg (44) and Edith (22).','https://archive.org/details/13thcensus1910po1312unit/page/n979/mode/1up'],
   ['1920 U.S. Census Scan — Boyertown ED 12, Sheet 32B (North Reading Ave Hotel)','private/evidence/Boyertown-1920-Census-Wallach.jpg','Jacob Wallach (81, widowed, born Germany, reported imm. 1850, nat. 1858) — both 1910 & 1920 ages match 20 March 1838 exactly.','https://archive.org/details/14thcensusofpopu1535unit/page/n349/mode/1up']
  ],
  sonMax:[
   ['Max Sonnenberg — Biographical Extract (Woolworths SA, MP & Smuts Trust)','private/evidence/source-b8d0d02fa68557fb29494de4.txt','Covers Kaiserslautern origins, Vryburg mayoralty, Parliament, Woolworths South Africa (1931), 1930s German-Jewish refugee advocacy, and The Way I Saw It (1957).','https://en.wikipedia.org/wiki/Max_Sonnenberg']
  ],
  sonLil:[
   ['Max & Lillie Sonnenberg — Biographical Extract','private/evidence/source-b8d0d02fa68557fb29494de4.txt','Records 1906 marriage of Max Sonnenberg and Lillie Isaacs (1887–1963) and their five children.','https://en.wikipedia.org/wiki/Max_Sonnenberg']
  ],
  sonRic:[
   ['Max & Richard Sonnenberg — Woolworths South Africa Biographical Extract','private/evidence/source-b8d0d02fa68557fb29494de4.txt','Records Richard ("Dick") Sonnenberg succeeding his father Max as Woolworths chairman and forging the Marks & Spencer partnership.','https://en.wikipedia.org/wiki/Max_Sonnenberg']
  ],
  sonCec:[
   ['Cecilia Sonnenberg — ESAT (Encyclopaedia of South African Theatre)','private/evidence/source-b8d0d02fa68557fb29494de4.txt','Co-founder of Maynardville Open-Air Theatre (1956) in Cape Town and married to Richard Sonnenberg.','https://esat.sun.ac.za/index.php/Cecilia_Sonnenberg']
  ],
  betso:[
   ['Max Sonnenberg — Biographical Extract (Father of Betty Sonnenberg)','private/evidence/source-b8d0d02fa68557fb29494de4.txt','Background on Max Sonnenberg (founder of Woolworths South Africa) and Lillie Isaacs.','https://en.wikipedia.org/wiki/Max_Sonnenberg']
  ],
  gavNat:[
   ['The Guardian (8 Feb 2015) — Lord Gavron Obituary','private/evidence/source-43e2d1ed4caab84df294c55f.txt','Obituary of eldest son Robert Gavron, naming parents Nathan and Leah Gavron.','https://www.theguardian.com/media/2015/feb/08/lord-gavron']
  ],
  gavRob:[
   ['The Guardian (8 Feb 2015) — Lord Gavron Obituary (Tessa Blackstone & Alan Rusbridger)','private/evidence/source-43e2d1ed4caab84df294c55f.txt','Full obituary covering St Ives Group, Guardian Media Group chair, Labour peerage and family.','https://www.theguardian.com/media/2015/feb/08/lord-gavron'],
   ['Robert Gavron, Baron Gavron — Biographical Extract','private/evidence/source-5aacf52ea0262c0454aff47a.txt','Summary of career, marriages (Hannah Fyvel, Nicky Coates, Kate Macnair) and Highgate burial.','https://en.wikipedia.org/wiki/Robert_Gavron,_Baron_Gavron']
  ],
  gavHanF:[
   ['Hannah Gavron — Biographical Extract (The Captive Wife, 1966)','private/evidence/source-78f9b8d2a869a23bbf41b58b.txt','Biography of sociologist Hannah Gavron (née Ann Fyvel), daughter of T. R. Fyvel.','https://en.wikipedia.org/wiki/Hannah_Gavron']
  ],
  gavJer:[
   ['Hannah Gavron & A Woman on the Edge of Time — Biographical Extract','private/evidence/source-78f9b8d2a869a23bbf41b58b.txt','Documents Hannah Gavron and [living relative]’s 2015 biographical investigation of his mother.','https://en.wikipedia.org/wiki/Hannah_Gavron']
  ],
  gavNic:[
   ['Nicky Gavron — Biographical Extract (First Deputy Mayor of London)','private/evidence/source-3bdbf5c88b9c365517978ace.txt','Biography of Felicia Nicolette ("Nicky") Gavron (1941–2024), Deputy Mayor of London and London Assembly member.','https://en.wikipedia.org/wiki/Nicky_Gavron']
  ],
  gavSar:[
   ['[living relative] — Biographical Extract (BAFTA-Winning Film Director)','private/evidence/source-6cecc91564b7b50501af4f80.txt','Filmography and biography covering Brick Lane, Suffragette and Rocks.','https://en.wikipedia.org/wiki/Sarah_Gavron']
  ],
  gavSim:[
   ['The Guardian (8 Feb 2015) — Lord Gavron Obituary','private/evidence/source-43e2d1ed4caab84df294c55f.txt','Notes Simon Gavron (1958–2005), elder son of Robert and Hannah Gavron.','https://www.theguardian.com/media/2015/feb/08/lord-gavron']
  ],
  gavRaf:[
   ['Rafi Gavron — Biographical Extract (Actor)','private/evidence/source-87a03feb29b34569d573317d.txt','Biography and filmography (Breaking and Entering, Inkheart, Rome, A Star Is Born, Godfather of Harlem).','https://en.wikipedia.org/wiki/Rafi_Gavron']
  ],
  gavAss:[
   ['[living relative] — Biographical Extract (Israeli Novelist)','private/evidence/source-75b7fb3e3ae3bd706d93eb20.txt','Biography and bibliography (The Hilltop, Almost Dead, Croc Attack; Bernstein Prize 2013).','https://en.wikipedia.org/wiki/Assaf_Gavron']
  ],
  helga:[
   ['Gates Foundation — Mark Suzman CEO Biography (Helen’s Great-Nephew)','private/evidence/source-55de6a5c7ce04837b0f29771.txt','Official Gates Foundation leadership biography of Mark Suzman (CEO since Feb 2020; Harvard, Oxford Rhodes Scholar, Financial Times & UN).','https://www.gatesfoundation.org/about/leadership/mark-suzman']
  ]
 }[id]
 if(!items||!items.length)return ''
 const pub=Boolean(ARCHIVE.isPublic)||(!ARCHIVE.chunked&&typeof pages!=='undefined'&&!pages.length)
 return '<section class="bio-media-list"><h3>Films, Articles &amp; Preserved Documents</h3><ul>'+
  items.map(([title,localPath,desc,extUrl])=>'<li><strong>'+esc(title)+'</strong><p>'+esc(desc)+'</p><div class="chips">'+
   (!pub?'<a class="chip" href="'+esc(localPath)+'" target="_blank" rel="noopener">Open local copy ↗</a>':'')+
   (extUrl?'<a class="chip" href="'+esc(extUrl)+'" target="_blank" rel="noopener">Original online source ↗</a>':'')+
   '</div></li>').join('')+
  '</ul></section>'
}
function bioContextStrips(id){
 let html=''
 const m=window.memorialById?.[id]
 if(m){
  const docs=window.docByPerson?.[id]||[]
  html+='<div class="bio-memorial"><div><strong>Holocaust Memorial</strong> · '+esc(m.site)+' ('+esc(m.date)+') · '+esc(m.origin)+'</div><div class="chips">'+href('memorial','Open Holocaust Memorial ↗','chip')+(docs[0]?href('documents/'+docs[0].id,'Side-by-side document viewer ↗','chip'):'')+'</div></div>'
 } else {
  const docs=window.docByPerson?.[id]||[]
  if(docs.length)html+='<div class="bio-memorial bio-doc-strip"><div><strong>Preserved Primary Document</strong> · '+esc(docs[0].title)+'</div><div class="chips">'+href('documents/'+docs[0].id,'Open side-by-side viewer ↗','chip')+'</div></div>'
 }
 const reps=Object.entries(report||{}).filter(([,md])=>md.includes('#bio/'+id+')')||md.includes('#tree/'+id+')')).map(([k])=>k)
 if(reps.length){
  html+='<section class="bio-reports"><div class="label">Research notebooks mentioning this profile</div><div class="chips">'+reps.map(k=>href('research/'+k,esc(k.replaceAll('-',' '))+' ↗','chip')).join('')+'</div></section>'
 }
 return html
}
function biography(id){
 const p=P[id]

 const investigations=(['levCis','levCisG','levIsrael','levLouis'].includes(id)?href('cases/cissie','Compare the two Cissies and the Grimsby marriage ↗','chip'):'')+
 (id==='michel'?'<section class="registry-links"><h2>Is this the same Michel?</h2><p>Charles described a brewer. These court notices name a distiller and a property owner. Neither identifies his family.</p><div class="actions">'+photo('ev:Michel-Goldingen-1868.png')+photo('ev:Michel-Libau-1883.png')+'</div>'+href('research/Michel-notices','Compare the two notices and their sources','chip')+'</section>':'')+
  dahmenEvidence(id)+lodzEvidence(id)+doubleCousins(id)+meybergFamily(id)+capeFamily(id)+memorialEvidence(id)+cohenAlbum(id)+fischChart(id)+grimsbyGrant(id)+leedsJeweller(id)+surnameComparisons(id)+hopeStreet(id)+rosenheadHouseholds(id)+hamiltonTrail(id)+aronAddress(id)+westAvenue(id)+royalTailors(id)+copenhagenStreet(id)+deventerHomes(id)+korbachFamily(id)+frankRegisters(id)+pricemanHouse(id)+primroseShop(id)+germistonEvidence(id)+gavronEstate(id)+treismanFamily(id)+pretoriaEvidence(id)+sharedDutchRecords(id)
 return heading('Family biography',p.name)+'<div class="ds-bar">'+visitorLine(id)+profileResearch(id)+href('desk/'+id,'Research notes','chip')+href('tree/'+id,'Family tree','chip')+href('universe/'+id,'Explore branch','chip')+href('book/'+id,'Make a book','chip')+href('contribute/'+id,'Share a memory','chip')+'</div>'+
 '<div class="ds-prose">'+bioContextStrips(id)+profileSummary(p)+bioPhotos(p)+bioMediaAndArticles(id)+bioBookExcerpts(p)+investigations+'<p class="hint">This account uses recorded relationships and dates. The references belong to the profile as a whole. Missing facts are left open.</p>'+
 href('ask/'+encodeURIComponent(p.name),'Look for mentions in the books ↗','link')+'</div>'
}
function familyBook(id=getVisitor()){
 const p=P[id]
 queueMicrotask(()=>{
  const form=$('#branchOptions')
  function printPages(){
   const mode=form.elements.direction.value, limit=Number(form.elements.depth.value)
   const seen=new Set([id])
   let layer=[id],html=''
   for(let i=0;i<=limit&&layer.length;i++){
    html+='<section>'+small(i?'Generation '+i+' · '+(mode==='parents'?'ancestors':'descendants'):'Starting person')+layer.map(k=>profileSummary(P[k],true)).join('')+'</section>'
    layer=layer.flatMap(k=>P[k][mode]).filter(k=>!seen.has(k)&&seen.add(k))
   }
   $('#branchPages').innerHTML=html
   $('#branchCount').textContent=document.querySelectorAll('#branchPages article').length+' profiles'
  }
  form.onchange=printPages
  form.querySelector('button').onclick=()=>window.print()
  printPages()
 })
 return '<div class="ds-book">'+heading('Private family edition',p.name+' and family')+
 '<form class="ds-bar" id="branchOptions"><label>Branch <select name="direction"><option value="parents">Ancestors</option><option value="children">Descendants</option></select></label><label>Generations <select name="depth">'+[1,2,3,4,5,6,10].map(i=>'<option '+(i===3?'selected':'')+'>'+i+'</option>').join('')+'</select></label><output id="branchCount"></output><button type="button" class="btn">Print or save PDF</button></form><p>Based on Historical family books and subsequent research. Profiles are listed once, at their nearest recorded generation. Review tentative links in the sources. Keep living relatives’ information private.</p><div id="branchPages"></div></div>'
}
function askArchive(initial=''){
 queueMicrotask(()=>{
  const field=$('#askField')
  function answer(){
   const q=norm(field.value),words=list(q).filter(w=>!list('who what when where how was is were did do the a an and of in are to born died live lived parents mother father children siblings brothers sisters spouse wife husband related between').includes(w))
   if(!words.length){$('#answer').innerHTML='Enter a name or a phrase.';return}
   const includes=t=>words.every(w=>t.includes(w))
   const exact=all.filter(p=>includes(norm(p.name)))
   const hits=(exact.length?exact:all.filter(p=>includes(p.index))).slice(0,8)
   const matches=pages.filter(p=>includes(norm(pageText(p)))).slice(0,15)
   const focus=/\b(mother|father|parents)\b/.test(q)?'parents':/\b(children|sons|daughters)\b/.test(q)?'children':/\b(wife|husband|spouse)\b/.test(q)?'spouses':/\b(siblings|brothers|sisters)\b/.test(q)?'siblings':''
   $('#answer').innerHTML=hits.map(p=>'<div class="ds-card">'+href('bio/'+p.id,'<h3>'+esc(p.name)+' ↗</h3>')+'<p>'+esc([p.birth&&'Born '+date(p.birth),p.death&&'Died '+date(p.death)].filter(Boolean).join(' · '))+'</p>'+
   (focus?small(focus==='spouses'?'Recorded partners':'Recorded '+focus)+(p[focus].length?persons(p[focus]):'None recorded'):'<p>'+esc(p.note)+'</p>')+chips(p.refs)+'</div>').join('')+
   (matches.length?'<h2 class="ds-title">Book passages</h2>':'')+matches.map(p=>{
    const text=pageText(p),i=Math.max(0,text.toLowerCase().indexOf(words[0])-75)
    return href('read/'+p.id,'<b>'+books[p.id[0]]+' · '+esc(label(p))+'</b><p>'+esc(text.slice(i,i+260))+'…</p>','result')
   }).join('')+(!matches.length&&!hits.length?'No matching record found. Try another spelling.':'')
  }
  $('#askForm').onsubmit=e=>{e.preventDefault();answer()}
  if(initial)answer()
 })
 return heading('Offline lookup','Ask the archive','Ask about one name, a date or a place. This searches recorded names, notes and text. Check all matches when names repeat.')+
 '<form id="askForm" class="ds-bar"><input aria-label="Your question" id="askField" value="'+esc(initial)+'" placeholder="Who were the parents of Historical archive?"><button class="btn">Look up</button></form><div class="chips">'+['Who were the parents of Historical archive?','When was Jacob Wallach born?','Reina Selma'].map(t=>href('ask/'+encodeURIComponent(t),t,'chip')).join('')+'</div><div id="answer" aria-live="polite"></div>'
}
function familyQuiz(){
 const deck=events.filter(e=>e[1]&&!norm(e[4]).includes(norm(e[1])))
 let points=0,n=0
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 shuffle(deck)
 function turn(){
  const box=$('#questions')
  if(n===5){box.innerHTML='<h2>'+points+' of 5 correct</h2><button class="btn">Play again</button>';box.querySelector('button').onclick=()=>{points=n=0;shuffle(deck);turn()};return}
  const [when,town,,,title,ids,refs]=deck[n]
  const places=shuffle([...new Set(events.map(e=>e[1]).filter(x=>x!==town))]).slice(0,2)
  box.innerHTML=small('Question '+(n+1)+' of 5 · '+date(when))+'<h2>'+esc(title)+'</h2><p>Which place is attached to this entry?</p><div class="chips">'+shuffle([...places,town]).map(t=>'<button class="btn">'+esc(t)+'</button>').join('')+'</div><div role="status"></div>'
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const right=b.textContent===town
   points+=Number(right)
   box.querySelectorAll('button').forEach(x=>x.disabled=true)
   box.lastElementChild.innerHTML='<p>'+(right?'Correct. ':'The recorded location is ')+esc(town)+'.</p>'+persons(list(ids))+chips(list(refs))+'<button class="btn">Continue →</button>'
   box.lastElementChild.querySelector('button').onclick=()=>{n++;turn()}
  })
 }
 queueMicrotask(turn)
 return heading('Five places from the archive','Family quiz')+'<div class="ds-card" id="questions"></div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.hasAttribute('data-time-estimate')){
  const now=performance.now(),status=b.nextElementSibling
  if(b.dataset.started===undefined){
   b.dataset.started=String(now)
   b.textContent='Stop'
   status.textContent=''
  }else{
   const elapsed=(now-Number(b.dataset.started))/1000
   delete b.dataset.started
   b.textContent='Try again'
   status.textContent='You stopped at '+elapsed.toFixed(2)+' seconds. '+(Math.abs(elapsed-5)<0.005?'Right on time!':Math.abs(elapsed-5).toFixed(2)+' seconds '+(elapsed<5?'early.':'late.'))
  }
  return
 }
 if(b.hasAttribute('data-surprise'))location.hash='bio/'+all[Math.floor(Math.random()*all.length)].id
 if(b.dataset.reader){setVisitor(b.dataset.reader);target=getVisitor();render()}
})
