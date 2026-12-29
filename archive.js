const {people:P,pages,media,files,ocr,world,report,reviews}=ARCHIVE
window.savedTexts=window.savedTexts||{}
const loadedChunks=new Set(ARCHIVE.chunked?[]:['books','research','ocr','world'])
const chunkPromises={}
window.__ARCHIVE_CHUNK=(name,payload)=>{
 if(payload.pages){pages.push(...payload.pages);for(const x of payload.pages)pg[x.id]=x;rebuildBookIndex();if(window.invalidateAlbumCache)window.invalidateAlbumCache()}
 if(payload.samples)Object.assign(ARCHIVE.samples,payload.samples)
 if(payload.reviews)Object.assign(reviews,payload.reviews)
 if(payload.report)Object.assign(report,payload.report)
 if(payload.ocr){Object.assign(ocr,payload.ocr);for(const x of pages)delete x.index}
 if(payload.world)world.push(...payload.world)
 loadedChunks.add(name)
}
const CHUNK_SRC={books:'private/chunks/books.js',research:'private/chunks/research.js',ocr:'private/chunks/ocr.js',world:'private/chunks/world.js',texts:'private/evidence/texts.js'}
function loadChunk(name){
 if(loadedChunks.has(name))return Promise.resolve()
 if(name==='texts'&&Object.keys(window.savedTexts).length){loadedChunks.add('texts');return Promise.resolve()}
 if(chunkPromises[name])return chunkPromises[name]
 const src=CHUNK_SRC[name]
 if(!src)return Promise.resolve()
 return chunkPromises[name]=new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src=src
  s.onload=()=>{
   if(name==='texts'){
    if(window.savedTexts&&typeof window.savedTexts==='object'){loadedChunks.add('texts');resolve()}
    else{delete chunkPromises[name];reject(new Error('Invalid texts chunk'))}
    return
   }
   if(loadedChunks.has(name))resolve()
   else{delete chunkPromises[name];reject(new Error('Chunk did not register: '+name))}
  }
  s.onerror=()=>{delete chunkPromises[name];s.remove();reject(new Error('Failed to load archive chunk: '+name))}
  document.head.appendChild(s)
 })
}
const loadedScripts=new Map(),loadedStyles=new Set()
window.ensureScript=src=>{
 if(loadedScripts.has(src))return loadedScripts.get(src)
 const p=new Promise((resolve,reject)=>{
  const s=document.createElement('script')
  s.src=src;s.onload=resolve;s.onerror=reject
  document.head.appendChild(s)
 })
 loadedScripts.set(src,p);return p
}
window.ensureStyle=href=>{
 if(loadedStyles.has(href))return Promise.resolve()
 loadedStyles.add(href)
 return new Promise(resolve=>{
  const l=document.createElement('link')
  l.rel='stylesheet';l.href=href;l.onload=resolve;l.onerror=resolve
  document.head.appendChild(l)
 })
}
window.ensureChunks=names=>Promise.all(names.map(loadChunk))
window.ensureAllChunks=()=>window.ensureChunks(['books','research','ocr','world','texts'])
function routeChunks(sec,k){
 if(sec==='source')return ['texts']
 if(sec==='atlas'||sec==='journeys')return ['world']
 if(sec==='research')return ['research']
 if(sec==='questions')return ['books','research']
 if(sec==='desk'||sec==='library'||sec==='cases'||sec==='documents'||sec==='book')return ['books']
 if(sec==='read'||sec==='gallery'||sec==='photos')return ['books','ocr']
 if(sec==='ask')return ['books','research','ocr']
 if(sec==='bio')return ARCHIVE.isPublic?['research']:['books','research']
 if(sec==='tree')return (!ARCHIVE.isPublic&&ARCHIVE.bookPages?.[k||familyRoot]?.length)?['books']:[]
 return []
}
const $=s=>document.querySelector(s), main=$('main'),search=$('#search'),viewer=$('#viewer'),query=$('#query')
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('ß','ss').replace(/[^a-z0-9]+/g,' ').trim()
const list=s=>s.split(' ').filter(Boolean), all=Object.values(P).filter(p=>inFamily(p.id)),pg=Object.fromEntries(pages.map(x=>[x.id,x]))
const books={B:'The Bernitz Family',A:'Abelsohn & Chasan',C:'Two Cohen Families',G:'Blum & Goldschmidt',R:'Rosel & Paul Wronker',M:'Bernitz · MOBI',X:'Blum · 62-page PDF',Y:'Abelsohn · 104-page PDF',Z:'Blum · 60-page PDF'}
const icons={search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',tree:'M9 2h6v5H9z M12 7v5 M4 17v-5h16v5 M1 17h6v5H1z M17 17h6v5h-6z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',arrow:'M6 18 18 6H6m12 0v12',zoom:'M17 17l5 5M19 10a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 10h8m-4-4v8'}
const icon=k=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
let oak='<path d="M16 52Q31 50 28 35L17 24 29 32 30 13 32 32 45 22 33 36Q31 49 45 52L34 51 30 55 26 51Z"/>'
for(let j=0;j<3;j++)for(let i=0;i<9+j*4;i++){
 let a=-2.04+4.08*i/(8+j*4),r=11+7*j
 oak+='<ellipse transform="translate('+(30+r*Math.sin(a))+' '+(30-r*Math.cos(a))+') rotate('+(a*57+((i+j)%2?30:-30))+')" rx="1.7" ry="3.7"/>'
}
$('#oak').innerHTML=oak
$('#find').innerHTML=icon('search')+'<span>Search</span><kbd>/</kbd>'
const tabs={home:'Home',tree:'Tree',relations:'Relations',stories:'Stories',library:'Archive'}
const moreTabs=[['memorial','Holocaust Memorial'],['atlas','Map & places'],['timeline','Timeline'],['photos','Photographs'],['documents','Original documents'],['research','Research & notes'],['discover','All tools']]
const href=(url,content,c='')=>'<a class="'+c+'" href="#'+esc(url)+'">'+content+'</a>'
const small=s=>'<div class="label">'+s+'</div>'
const heading=(label,title,desc='')=>small(label)+'<h1>'+esc(title)+'</h1>'+(desc?'<p class="intro">'+esc(desc)+'</p>':'')
const photo=(id,c='')=>{const ev=id.startsWith('ev:'),src=ev?evidencePath(id):'private/images/'+id,alt=ev?id.slice(3).replace(/\.[^.]+$/,'').replaceAll('-',' '):(media[id]?.[0]||id);return '<button class="photo '+c+'" data-photo="'+id+'" aria-label="Enlarge '+esc(alt)+'"><img loading="lazy" src="'+src+'" alt="'+esc(alt)+'">'+icon('zoom')+'</button>'}
const thumb=id=>'<img loading="lazy" src="private/thumbs/'+id+'.jpg" alt="'+esc(media[id]?.[0]||'')+'">'
const ext={SPI02:'https://www.seattlepi.com/news/article/forget-golf-s-stodgy-image-these-days-it-s-hip-1094196.php',CAN09:'https://www.legacy.com/us/obituaries/seattletimes/name/robert-canfield-obituary?id=28539452',PLAS:'https://myfamilysearch.net/getperson.php?personID=I3946&tree=2005217a',PISA:'https://myfamilysearch.net/getperson.php?personID=I3950&tree=2005217a',RUDH:'https://myfamilysearch.net/getperson.php?personID=I4714&tree=2005217a',THK:'https://myfamilysearch.net/getperson.php?personID=I4745&tree=2005217a',MILFS:'https://ancestors.familysearch.org/en/KG7K-CDB/milton-herzenberg-1917-1971',UM83:'http://usdine.free.fr/marriagesaizputeeightyoneetc.html',AZB60:'https://raduraksti.arhivi.lv/objects/1:4:13:2022:2023:7697',AZM83:'https://raduraksti.arhivi.lv/objects/1:4:13:2022:2023:7785',AZM86:'https://raduraksti.arhivi.lv/objects/1:4:13:2022:2023:7794',USD:'http://usdine.free.fr/birthsaizputefiftysevenetc.html',THER:'https://myfamilysearch.net/getperson.php?personID=I4743&tree=2005217a',KG63:'https://dom.lndb.lv/data/obj/file/21786061.pdf#page=7',KG82:'https://dom.lndb.lv/data/obj/file/22518639.pdf#page=7',DOM7:'https://www.aizputesmuzejs.lv/en/atmodas-street/atmodas-street-no-7',LG40A:'https://www.thegazette.co.uk/London/issue/34923/page/5047',LG40B:'https://www.thegazette.co.uk/London/issue/34947/page/5555',LG44:'https://www.thegazette.co.uk/London/issue/36764/supplement/4903',LG45:'https://www.thegazette.co.uk/London/issue/37015/supplement/1831',PR54:'https://probatesearch.service.gov.uk/',PR65:'https://probatesearch.service.gov.uk/',PR70:'https://probatesearch.service.gov.uk/',PR83:'https://probatesearch.service.gov.uk/',PR85:'https://probatesearch.service.gov.uk/',PR18:'https://probatesearch.service.gov.uk/',BMD:'https://www.freebmd.org.uk/',LBMD:'https://www.lancashirebmd.org.uk/',YBMD:'https://www.yorkshirebmd.org.uk/',FC71G:'https://www.freecen.org.uk/search_records/5906f871e9379091b18320dc/harris-goldman-1871-yorkshire-west-riding-north-leeds-1851-',FC91G:'https://www.freecen.org.uk/search_records/68912d7ab18f7c953d60c790/charlie-goldman-1891-yorkshire-west-riding-leeds-1886-',FC91S:'https://www.freecen.org.uk/search_records/68c0a7deb18f7c05b9c5297b/simon-goldman-1891-yorkshire-west-riding-leeds-1822-',LJDB:'https://www.british-jewry.org.uk/leedsjewry/familygroup.php?familyID=F00000516&tree=1',LJSP:'https://www.british-jewry.org.uk/leedsjewry/familygroup.php?familyID=F00000517&tree=1',JCRD:'https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/Hill%20Top%20Cemeteries/Burial_1326.htm',JCRP:'https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/Hill%20Top%20Cemeteries/Burial_1230.htm',JCRN:'https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_O_551.htm',JCRR:'https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_POD_53.htm',JCRM:'https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_H_377.htm',CHRC:'https://find-and-update.company-information.service.gov.uk/company/00880814',JC73:'https://www.thejc.com/news/yom-kippur-war-50-years-on-veteran-says-israeli-soldiers-were-unprepared-for-conflict-vm6cc4bk',WIG:'https://www.jscn.org.uk/',GENIC:'https://www.geni.com/search?search_type=people&names=Cainer',JGLIT:'https://www.litvaksig.org/search-ald/',JGROM:'https://www.jewishgen.org/databases/Romania/',JOWK:'https://www.jewishgen.org/databases/cemetery/jowbr.php?rec=J_ENGLAND_0074735',GMPM:'https://www.jewishgen.org/databases/UK/',JGLC:'https://www.jewishgen.org/databases/UK/',PIL47:'https://myfamilysearch.net/getperson.php?personID=I3955&tree=2005217a',PIL19:'https://myfamilysearch.net/getperson.php?personID=I3962&tree=2005217a',PILN:'https://myfamilysearch.net/getperson.php?personID=I3994&tree=2005217a',"AZ42":"https://www.aizputesmuzejs.lv/en/tebras-street/tebras-baznicas-curch-street","AZ48":"https://www.aizputesmuzejs.lv/lv/pilsetas-gramata/aizputes-pilsetas-gramata/322-336-lapas/326-327-lapaspuse","AZ12":"https://www.aizputesmuzejs.lv/en/atmodas-street/atmodas-street-no-12-10","AZ5":"https://www.aizputesmuzejs.lv/en/home-page/149-liepajas-street/536-liepajas-street-house-no-5","AZ1":"https://www.aizputesmuzejs.lv/lv/pasta-iela/1-pasta-ielas-nami-nr-1-3-5-2-un-6","HZ34":"https://www.jewishgen.org/courland/hasenp_a-b.htm","DD24":"https://dom.lndb.lv/data/obj/file/16524525.pdf#page=12","HH24":"https://dom.lndb.lv/data/obj/file/16524525.pdf#page=30","DN34":"https://dom.lndb.lv/data/obj/file/1156476.pdf#page=3",LD575:'https://dom.lndb.lv/data/obj/file/17482798.pdf#page=43',LD116:'https://dom.lndb.lv/data/obj/file/17482798.pdf#page=11',LV35:'https://dom.lndb.lv/data/obj/file/1175152.pdf#page=3',LVX:'https://dom.lndb.lv/data/obj/file/1228366.pdf#page=4',LV36:'https://dom.lndb.lv/data/obj/file/1300087.pdf?attach=true#page=3',BH:'https://stolpersteine.hersfeld.hassia-judaica.de/files/HEF_Stolperstein_2011.pdf#page=24',CZ:'https://www.holocaust.cz/en/database-of-victims/victim/12384-lina-goldschmidt/',HS:'https://www.hassia-judaica.de/Orte/Hersfeld/Holocaustopfer/hersfeld_holocaustopfer.pdf',AH:'https://research.annefrank.org/en/onderwerpen/89469df2-3208-41fd-9879-91b89fde3a21/',JM:'https://www.joodsmonument.nl/nl/page/189963/rosel-wronker-goldschmidt',LJ:'https://esat.sun.ac.za/index.php/Lew_James',F:'https://www.alemannia-judaica.de/images/Images%20403/Frielendorf%20Synagoge%20GebReg%20Zweites%20Register.pdf',E:'https://www.alemannia-judaica.de/images/Images%20403/Frielendorf%20Synagoge%20GebReg%20Erstes%20Register.pdf',M:'https://www.alemannia-judaica.de/images/Images%20403/Frielendorf%20Synagoge%20TrauReg.pdf',D:'https://alemannia-judaica.de/images/Images%20403/Frielendorf%20Synagoge%20SterbReg.pdf',AF:'https://research.annefrank.org/en/personen/e20d1efd-96fa-496b-b03b-64328397e1d3/',AP:'https://research.annefrank.org/en/personen/5f3181dc-d176-4149-869f-287107256e93/',K:'https://www.synagoge-voehl.de/images/pdf/lk/kor/Goldschmidt_Grete.pdf',KS:'https://kobra.uni-kassel.de/server/api/core/bitstreams/b99b8d90-933a-448c-9be1-ebeb80d4a47d/content#page=182',H:'https://arcinsys.hessen.de/arcinsys/list.action?nodeid=g256197&page=1'}
const additionalSources={
 TRNC:['New College Record · pp. 147–148','https://www.new.ox.ac.uk/sites/default/files/2024-04/NC_Record_WEB%20v2.pdf#page=148'],
 TRGU:['Jessica remembers Michel','https://www.theguardian.com/education/2023/apr/21/michel-treisman-obituary'],
 TRRS:['Royal Society · NA5308','https://catalogues.royalsociety.org/calmview/Record.aspx?id=NA5308&src=CalmView.Persons'],
 TRPR:['Princeton · Anne Treisman','https://www.princeton.edu/news/2018/02/14/anne-treisman-visionary-cognitive-psychologist-dies-82'],
 TRDK:['Princeton · Daniel Kahneman','https://behavioralpolicy.princeton.edu/news/DanielKahneman'],
 GRMAR:['Grimsby marriage transcripts','https://www.jewishgen.org/jcr-uk/community/gr/marriage.htm'],
 ...Object.fromEntries([3628,3629].map(i=>['GR'+i,['Grimsby household · '+i,'https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I'+i+'&tree=1']])),
 USAUTH:['Marriage authorisations','https://theus.org.uk/what-we-do/heritage/marriage-certificate-search/'],
 ...Object.fromEntries([4291,4292,4293,2929,2162,2927,2925,4067,27173,27491,27492,27493,27494,27495,27497,3871,3886,3887,33935,33939,33940,22016,22017,5251,5250,5253,1182,5254,5255,5256,17940,17835,13389,17834,17837,17916].map(i=>['LV'+i,['Leeds household · '+i,'https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I'+String(i).padStart(7,'0')+'&tree=1']])),
 GAVJG:['Ann Rabinowitz · JewishGen','https://jewishgenblog.wordpress.com/2009/01/08/helen-suzman-the-passing-of-a-south-african-jewish-freedom-fighter/'],
 GAVAG:['[living relative] · family recollections in Albanian','https://tvklan.al/assaf-gavron-mund-te-mos-shoh-paqe-ne-lindjen-e-mesme-por-nuk-do-te-hesht-pa-luftuar'],
 GAVGR:['Lord Gavron obituary · The Guardian (8 Feb 2015)','https://www.theguardian.com/media/2015/feb/08/lord-gavron'],
 GAVWK:['Robert Gavron, Baron Gavron · Wikipedia biography','https://en.wikipedia.org/wiki/Robert_Gavron,_Baron_Gavron'],
 GAVHF:['Hannah Gavron (The Captive Wife) · Wikipedia biography','https://en.wikipedia.org/wiki/Hannah_Gavron'],
 GAVNG:['Nicky Gavron · Wikipedia biography','https://en.wikipedia.org/wiki/Nicky_Gavron'],
 GAVSG:['[living relative] · Wikipedia biography','https://en.wikipedia.org/wiki/Sarah_Gavron'],
 GAVRF:['Rafi Gavron · Wikipedia biography','https://en.wikipedia.org/wiki/Rafi_Gavron'],
 GAVDA:['[living relative] · biographical profile','https://www.israel.com/israelis/assaf-gavron'],
 GAVAS:['[living relative] · Wikipedia biography','https://en.wikipedia.org/wiki/Assaf_Gavron'],
 SONWK:['Max Sonnenberg · Wikipedia biography','https://en.wikipedia.org/wiki/Max_Sonnenberg'],
 SONHS:['House Suzman (1937) · Johannesburg Heritage Foundation','https://www.theheritageportal.co.za/'],
 SONCEC:['Cecilia Sonnenberg · ESAT (Stellenbosch University)','https://esat.sun.ac.za/index.php/Cecilia_Sonnenberg'],
 SUZMK:['Mark Suzman · Gates Foundation CEO biography','https://www.gatesfoundation.org/about/leadership/mark-suzman'],
 GAV87:['Germiston household · 1987 profile','https://www.newyorker.com/magazine/1987/04/20/the-hon-member-for-houghton'],
 GAV13:['13 Eton Road · plaque history','https://www.theheritageportal.co.za/article/blue-plaque-honours-helen-suzman'],
 GAVAJ:['American Jewish Archives · page 35','https://collections.americanjewisharchives.org/ms/ms0603/ms0603.071.012.pdf#page=35'],
 MAXP:['Deborah Posel · family account','https://www.everand.com/book/942781513/Darker-Shade-of-Pale-Shtetl-to-Colony'],
 WITSC:['Wits Review · Caryll Shear','https://www.wits.ac.za/media/wits-university/alumni/documents/wits-review/October%202013.pdf#page=60'],
 WITSH:['Wits Health Sciences · family notice','https://www.wits.ac.za/media/migration/files/cs-38933-fix/migrated-pdf/pdfs-4/Health%20Sciences%20Review%20August%202013.pdf#page=9'],
 MERV17:['South African Dental Journal · 2017','https://www.scielo.org.za/scielo.php?pid=S0011-85162017000100003&script=sci_arttext'],
 POLHG:['Free State court catalogue · search Suzman','https://www.nationalarchives.gov.za/search/'],
 HM42:['Family photographs · Churchill in Leeds','https://winstonchurchill.hillsdale.edu/leeds-1942/'],
 OAK28:['Oakland directory · 1928','https://ldsgenealogy.com/CA/books/Polks-Oakland-California-city-directory-1928-part-332.htm'],
 OAK35:['Oakland directory · 1935','https://ldsgenealogy.com/CA/books/Polks-Oakland-California-city-directory-1935-part-306.htm'],
 OTT34:['FamilySearch · Maurice and source list','https://ancestors.familysearch.org/en/G58G-5QT/maurice-harold-ottovich-1934-2003'],
 SAMMN:['Saint Paul · burial lead','https://peoplelegacy.com/burial-records/samuel/raskin/'],
 UH174:['Hyman · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_D_174.htm'],
 UH175:['Annie · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_D_175.htm'],
 UH206:['Lily · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_D_206.htm'],
 HM41:['The vote in Leeds · JTA','https://www.jta.org/archive/jewish-lord-mayor-elected-by-leeds-city-council'],
 SUZUCT:['Johannesburg · UCT','https://jewishroots.uct.ac.za/Cemeteries.aspx'],
 GAVWED:['Germiston · UCT marriage 1584','https://jewishroots.uct.ac.za/Marriages.aspx'],
 GAVANN:['Oscar’s annexure · transcription','https://www.wikitree.com/wiki/Gavronsky-8'],
 GAV2060:['FamilySearch · annexure image 2060','https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9R-5QSG-B'],
 GAVR12:['Frieda · Primrose R12 · eGGSA','https://gravesgauteng.eggsa.org/GERMISTON_Urban/Primrose/Primrose_main/G%20-%20Surnames%20__%20Vanne%20-%20G/Ga/DSC_0071.JPG'],
 GAVL18:['Morris · Primrose L18 · eGGSA','https://gravesgauteng.eggsa.org/GERMISTON_Urban/Primrose/Primrose_main/G%20-%20Surnames%20__%20Vanne%20-%20G/Ga/DSC_0061.JPG'],
 GAVL19:['Jacob · Primrose L19 · eGGSA','https://gravesgauteng.eggsa.org/GERMISTON_Urban/Primrose/Primrose_main/G%20-%20Surnames%20__%20Vanne%20-%20G/Ga/DSC_0060.JPG'],
 GAVFRE:['Frieda · probate transcription','https://www.wikitree.com/wiki/Davids-375'],
 GAVSM:['Samuel · records transcribed','https://www.wikitree.com/wiki/Gavronsky-7'],
 GAVJAC:['Germiston · UCT marriage 1668','https://jewishroots.uct.ac.za/Marriages.aspx'],
 GAVEXEC:['Jacob · estate 3508/41','https://www.lac.org.na/laws/GGsa/sagg2960.pdf#page=109'],
 GAVSHOP:['Primrose · Gazette notice 6027','https://www.lac.org.na/laws/GGsa/sagg2655.pdf#page=110'],
 GAVTRADE:['Pretoria · Gazette 1929','https://www.lac.org.na/laws/GGsa/sagg1811.pdf#page=39'],
 GAVPORT:['Durban · notice 1405, row 22','https://www.lac.org.na/laws/GGsa/sagg2299.pdf#page=23'],
 ASWIT:['Wits · Arthur’s honorary degree','https://www.wits.ac.za/media/wits-university/alumni/documents/honorary-degree-citations/Arthur%20Suzman%20citation.pdf'],
 ASGAZ:['Estate 2200/85 · p. 123','https://www.lac.org.na/laws/GGsa/rsagg9620.pdf#page=123'],
 ASLAW:['South African Law Journal','https://collections.concourt.org.za/items/f5778710-98da-4afd-a19b-be23eb7894f7'],
 SAHEL:['South African History Online','https://sahistory.org.za/people/helen-suzman'],
 RINIA:['National Institute on Aging','https://www.nia.nih.gov/news/memoriam-richard-m-suzman-ph-d'],
 MN55072:['Minnesota · 1921-55072','https://www.mnhs.org/search/people/record?uuid=d285e072-7e89-4dc8-b5c7-986a084c03df&record_type=birth-records&recordType=birth-records'],
 MN40946:['Minnesota · 1926-40946','https://www.mnhs.org/search/people/record?uuid=c6371a76-4bba-47b6-8c86-1b54617a7444&record_type=birth-records&recordType=birth-records'],
 MN52953:['Minnesota · 1918-52953','https://www.mnhs.org/search/people/record?uuid=559e83aa-e3f6-4d3c-9438-a22ee1e8575a&record_type=birth-records&recordType=birth-records'],
 MN47953:['Minnesota · 1913-47953','https://www.mnhs.org/search/people/record?uuid=947023e9-fe8e-49d1-a276-a01de37689fe&record_type=birth-records&recordType=birth-records'],
 MN53821:['Minnesota · 1915-53821','https://www.mnhs.org/search/people/record?uuid=40a94d68-3e9e-4f59-b034-227355fa78d7&record_type=birth-records&recordType=birth-records'],
 MN42862:['Minnesota · 1924-42862','https://www.mnhs.org/search/people/record?uuid=ff80370d-9d5c-4170-959a-7825e60c4942&record_type=birth-records&recordType=birth-records'],
 MN29991:['Minnesota · 1999-MN-029991','https://www.mnhs.org/search/people/record?uuid=8bab6fd3-5499-4778-a328-e1cc186ed4c5&record_type=death-records&recordType=death-records'],
 MN25344:['Minnesota · 1988-MN-025344','https://www.mnhs.org/search/people/record?uuid=0e695cf8-e95f-44be-9887-668a4c223f6a&record_type=death-records&recordType=death-records'],
 MN20075:['Minnesota · 1984-MN-020075','https://www.mnhs.org/search/people/record?uuid=41b30f91-7cd1-4430-85e9-32dce1c7c5c2&record_type=death-records&recordType=death-records'],
 RAM47:['Switkin · Camp Ramah','https://reshetramah.org/alumni-reflections/shelly-switkin/'],
 RAM70:['Camp Ramah · note 70','https://campramah.squarespace.com/s/rubin-schwartz-camp-ramah-the-early-years.pdf#page=15'],
 SH84:['Beth El · row 12','https://www.garon.us/images2/obits/Abelson%2C%20Shirley%20Raskin%20%281924-1984%29%20-%20Find%20a%20Grave%20Memorial.pdf'],
 UH160:['Rebecca · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_I_160.htm'],
 UH161:['Harry and Ena · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_I_161.htm'],
 UH1133:['Louis · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_G_1133.htm'],
 NF1729:['Celia and Max · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_A_1729.htm'],
 NF1676:['David · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_A_1676.htm'],
 NF1678:['Jack and Faye · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_A_1678.htm'],
 HT16:['Israel · Hill Top','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/Hill%20Top%20Cemeteries/Burial_16.htm'],
 HT613:['Sarah · Hill Top','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/Hill%20Top%20Cemeteries/Burial_613.htm'],
 MNR11:['David · Minnesota Star Tribune','https://obituaries.startribune.com/obituary/david-raskin-1090486218'],
 LEAHBIO:['Leah · Leeds records','https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I0002924&tree=1'],
 JACBIO:['Jacob · Leeds records','https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I0004288&tree=1'],
 CARLCH:['[living relative] · appointments','https://find-and-update.company-information.service.gov.uk/officers/xY6lFD3eHnBg0oUHEUje7C-Ztgc/appointments'],
 LEEDSMI:['Leeds cemetery master index','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/Cemetery_Master_Index.htm'],
 YKSYN:['Leeds · synagogue marriages','https://www.yorkshirebmd.org.uk/marriagesearch.php'],
 YKBR:['Yorkshire · birth registers','https://www.yorkshirebmd.org.uk/birthsearch.php'],
 YKAUTH:['Leeds Great · marriage authorisations','https://theus.org.uk/what-we-do/heritage/marriage-certificate-search/'],
 LIONBIO:['Lionel · Leeds records','https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I0022579&tree=1'],
 LS905:['Abraham · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_LS_905.htm'],
 LS975:['Hetty · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_LS_975.htm'],
 LS1059:['Morris · New Farnley','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/New%20Farnley%20Cemetery/Burial_NF_LS_1059.htm'],
 UH91:['Eileen · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_E_91.htm'],
 UH77:['Dora · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_E_77.htm'],
 UH78:['Lionel · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_E_78.htm'],
 UH163:['Jacob · Gildersome','https://www.jewishgen.org/jcr-uk/Community/Leeds/cemeteries/UHC%20Cemetery/Burial_UHC_A_163.htm'],
 ...Object.fromEntries(['0034235','0034236','0003507','0003508','0012874','0012875','0003517','1613','0003514','0037885','0003512','0007457','0012856','0012864','0012857','0012859','0017817','0012863','0012867','683','691','690','0007459','0005019'].map(id=>['JHB'+id,['Leeds · I'+id,'https://www.british-jewry.org.uk/leedsjewry/getperson.php?personID=I'+id+'&tree=1']])),
 LIONJHB:['Johannesburg · firm history','https://www.gbll.in/firm/judin-combrinck-inc'],
 ...Object.fromEntries([[1921,791],[1927,976],[1928,1039],[1929,1087],[1930,814],[1953,655],[1962,703],[1963,734]].map(([year,leaf])=>['HAM'+year,['Hamilton · '+year,'https://archive.org/details/'+year+'VernonsHamiltonCityDirectory/page/n'+leaf+'/mode/1up']])),
 ...Object.fromEntries([['SL11',1911,589,'Silverman'],['RT16',1916,785,'Royal Tailoring'],['SL21',1921,819,'Silverman'],['SL33',1933,845,'Silverman'],['SL34',1934,849,'Silverman'],['RT34',1934,809,'Estate'],['HA11',1911,369,'Harris'],['HA12',1912,495,'Mrs Harris'],['HA12B',1912,496,'Harris'],['HA16',1916,503,'Harris'],['HA16W',1916,215,'West Avenue'],['SL29',1929,1128,'Silverman'],['SL30',1930,860,'Silverman'],['AR11',1911,729,'Tailors'],['AR16',1916,225,'Aaron'],['AR30',1930,60,'Aron'],['AR34',1934,45,'Aron'],['AR34ST',1934,1211,'James North'],['AR35',1935,44,'Aron'],['AR36',1936,43,'Aron'],['AR40',1940,180,'Aron']].map(([key,year,leaf,label])=>[key,['Hamilton · '+year+' · '+label,'https://archive.org/details/'+year+'VernonsHamiltonCityDirectory/page/n'+leaf+'/mode/1up']])),
 PYZER:['JewishGen · Pyzdry','https://cdp.jewishgen.org/eastern-europe/poland/pyzdry'],
 GUCHART:['Charles · Louisa’s family chart · p. 75','https://kehilalinks.jewishgen.org/aizpute/Bernitz_files/76_pdfsplit_Book%20Part%201%20Bernitz%20February%202010.pdf#page=1'],
 FSGUIT:['FamilySearch · Guites family and NUMIDENT citation','https://ancestors.familysearch.org/en/G7M9-9LX/abraham-joseph-guites-1862'],
 NJG36:['Oranges directory · 1936 · p. 223','https://www.digifind-it.com/maplewood/data/city-directories/1936/1936_p4.pdf#page=47'],
 NJH36:['Oranges directory · 1936 · Halsted Street','https://www.digifind-it.com/maplewood/data/city-directories/1936/1936_p9.pdf#page=53'],
 MCPRIZE:['McMaster · memorial prize','https://registrar.mcmaster.ca/wp-content/uploads/2021/06/2021-22_UG_Calendar_Final.pdf#page=760'],
 HARRIS95:['Harris & Yeretski · memorial photograph','https://www.british-jewry.org.uk/leedsjewry/showmedia.php?mediaID=95&medialinkID=137'],
 BEL495:['Belfast · birth 495 (PDF)','https://www.irishgenealogy.ie/files/civil/birth_returns/births_1912/01494/1607700.pdf'],
 BEL1911:['Ireland · 1911 census index, Pinker entries','https://www.ancestry.co.uk/search/collections/70564?name=_Penkert'],
 UCTC:['UCT cemetery index · search by surname','https://jewishroots.uct.ac.za/Cemeteries.aspx'],
 SAEST:['South African estate catalogue · search RSA','https://www.nationalarchives.gov.za/search/'],
 RA23:['Rabbinical Assembly · pp. 4–6','https://www.rabbinicalassembly.org/sites/default/files/memorial-book-2023.pdf#page=4'],
 AJW23:['American Jewish World · Kassel','https://www.ajwnews.com/kassel-abelson-dies/'],
 SH20:['Book of Remembrance · p. 26','https://images.shulcloud.com/3508/uploads/hhd/2020/bor2020.pdf#page=26'],
 WP10:['Washington Post · Joan','https://www.legacy.com/us/obituaries/washingtonpost/name/joan-abelson-obituary?id=5953926'],
 ...ARCHIVE.dutch,
 AFL:['Anne’s letter to Basel · 22 March 1941','https://puntacanfali.co/2022/09/03/las-cartas-ineditas-de-ana-frank-la-clase-judia-de-momento-la-han-cancelado/'],
 AFD:['Anne Frank House · diary dates and story','https://research.annefrank.org/en/onderwerpen/89469df2-3208-41fd-9879-91b89fde3a21/'],
 AFCR:['Critical edition · birthday entry','https://yale.imodules.com/s/1667/images/gid6/editor_documents/yacol_f25_course_readings/anne_frank_--_examples_of_a_and_b_--_first_entry__july_8__yom_kippur_1942__bolkestein_on_29_march_1944.pdf?cc=1&sessionid=20524686-eb2f-43a1-95f6-78341d1b1904#page=3'],
 AM461:['Amsterdam household card 5422/461','https://archief.amsterdam/indexen/deeds/98533444-d392-56a3-e053-b784100ade19'],
 US54457:['United Synagogue 54457','https://theus.org.uk/what-we-do/heritage/marriage-certificate-search/'],
 LU50980:["University of Latvia 50980","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=50980&cHash=958c8356e89491871d1f13f79fe01ea8"],
 LU46300:["University of Latvia 46300","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=46300&cHash=67e6b3c93fa6bfd5b283161a7441872d"],
 LU62399:["University of Latvia 62399","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=62399&cHash=99c30265f3c4ad3eaf1218cbb4c7afde"],
 LU67109:["University of Latvia 67109","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=67109&cHash=82ea3886f6effd4ba99441ab37ca7ee1"],
 LU50979:["University of Latvia 50979","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=50979&cHash=c508c713f84fce8120807d551e55b036"],
 LU50981:["University of Latvia 50981","https://www.names.lu.lv/search/person-card?tx_lunames_front%5Baction%5D=detail&tx_lunames_front%5Bcontroller%5D=Front&tx_lunames_front%5Buid%5D=50981&cHash=9dde6ba1fbb198161a884dced01e5446"],

 ABSO:['Solly · civil death form','https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9BY-F9J3-3'],
 ABDO:['Dobe · death entry 1479','https://www.familysearch.org/ark:/61903/3:1:3Q9M-C9BY-G9ZM-L'],
 ABBA:['Barnet · estate index','https://www.familysearch.org/ark:/61903/1:1:66HP-MTQV'],
 ABBU:['Barnet · burial index','https://www.familysearch.org/ark:/61903/1:1:6JXP-HSB9'],
 ABES:['Estelle · estate index','https://www.familysearch.org/ark:/61903/1:1:6RH6-SM8M'],
 ABCT:['South African archives · TPD 1420/1963 · 30328067','https://www.nationalarchives.gov.za/search/'],
 NZ18:['Lyttelton Times · 24 September 1918','https://paperspast.natlib.govt.nz/newspapers/LT19180924.2.55'],
 NZ19:['Otago Witness · 18 June 1919','https://paperspast.natlib.govt.nz/newspapers/OW19190618.2.203.1'],
 NZ20:['Evening Star · 26 June 1920','https://paperspast.natlib.govt.nz/newspapers/ESD19200626.2.87'],
 FUL:['Fulda memorial list','https://bommelblog.wordpress.com/juden-in-fulda/'],
 CCJN:['Crescent City Jewish News, p. 52','https://www.crescentcityjewishnews.com/blog/wp-content/uploads/2019/06/CCJN_2018Yearbook.pdf#page=52'],
 JTG:['Jewish Telegraph enquiry','https://www.jewishtelegraph.com/roots_100.html'],
 WWG:['Samuel Gilbert memorial','https://www.rememberingthejewsofww2.com/army/gilbert-samuel/'],
 RFD:['Raboldshausen death 53, 1888', 'https://digitalisate-he.arcinsys.de/hstam/907/4752/00052.jpg'],
 RMD:['Raboldshausen death 48, 1878', 'https://digitalisate-he.arcinsys.de/hstam/907/4742/00049.jpg'],
 RRD:['Raboldshausen death 49, 1877', 'https://digitalisate-he.arcinsys.de/hstam/907/4741/00050.jpg'],
 SW34:['Schwarzenborn marriage, 7 May 1834', 'https://digitalisate-he.arcinsys.de/hhstaw/365/779/00004.jpg'],
 SW41:['Schwarzenborn marriage, 24 June 1841', 'https://digitalisate-he.arcinsys.de/hhstaw/365/779/00005.jpg'],
 VS33:['Volkmarsen birth 33, 1858', 'https://digitalisate-he.arcinsys.de/hhstaw/365/838/00013.jpg'],
 VM6:['Volkmarsen marriage 6, 1855', 'https://digitalisate-he.arcinsys.de/hhstaw/365/839/00012.jpg'],
 RABG:['Raboldshausen pedigree, pp. 2–5', 'https://www.hfv-ev.de/wp-content/uploads/2026/01/Raboldshausen-Juden-Liste.pdf#page=2'],
 RPROP:['Greve on the Mühlbach property', 'https://www.vhghessen.de/inhalt/zhg/ZHG_97/Greve_Ackerbau.pdf#page=14'],
 RGR:['Oberaula grave 213 and family', 'https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10755_goldschmidt-feist-1888-oberaula'],
 WGR:['Oberaula, Feist Wallach', 'https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10678?kontext=xsearch&person=geisel+wallach&zeiger=4'],
 OB10:["Mirjam, Ehefrau des Izik Jakob – Oberaula · 10", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10550_mirjam-ehefrau-des-izik-jakob-oberaula"],
 OB12:["Bela, Ehefrau des Me'ir (1799) – Oberaula · 12", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10552_bela-ehefrau-des-me-ir-1799-oberaula"],
 OB21:["Jacob, Feist (1799) – Oberaula · 21", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10561_jacob-feist-1799-oberaula"],
 OB23:["Levi, Isaak (1807) – Oberaula · 23", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10563_levi-isaak-1807-oberaula"],
 OB61:["Jacob, Moses (1812) – Oberaula · 61", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10601_jacob-moses-1812-oberaula"],
 OB85:["Wallach, Leiser (1877) – Oberaula · 85", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10625_wallach-leiser-1877-oberaula"],
 OB88:["Wallach, Marcus (1878) – Oberaula · 88", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10628_wallach-marcus-1878-oberaula"],
 OB94:["Wallach, Sara, geborene Handel (1878) – Oberaula · 94", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10634_wallach-sara-geborene-handel-1878-oberaula"],
 OB95:["Goldschmidt, Röschen (1877) – Oberaula · 95", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10635_goldschmidt-roeschen-1877-oberaula"],
 OB102:["Wallach, Breinchen (1881) – Oberaula · 102", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10643_wallach-breinchen-1881-oberaula"],
 OB115:["Goldschmidt, Jacob ha-Levi (1835) – Oberaula · 115", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10656_goldschmidt-jacob-ha-levi-1835-oberaula"],
 OB117:["Levi, Hirsch Gerson (1839) – Oberaula · 117", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10658_levi-hirsch-gerson-1839-oberaula"],
 OB121:["Wallach, Joseph Geisel (1841) – Oberaula · 121", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10662_wallach-joseph-geisel-1841-oberaula"],
 OB123:["Goldschmidt, Israel Jacob (1844) – Oberaula · 123", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10664_goldschmidt-israel-jacob-1844-oberaula"],
 OB125:["Handel, Beschen, geborene Katz (1845) – Oberaula · 125", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10666_handel-beschen-geborene-katz-1845-oberaula"],
 OB131:["Goldschmidt, Lebe, geborene Wallach (1848) – Oberaula · 131", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10672_goldschmidt-lebe-geborene-wallach-1848-oberaula"],
 OB137:["Wallach, Feist (1853) – Oberaula · 137", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10678_wallach-feist-1853-oberaula"],
 OB142:["Goldschmidt, Feilchen, geborene Katz (1856) – Oberaula · 142", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10683_goldschmidt-feilchen-geborene-katz-1856-oberaula"],
 OB147:["Jacob, Susmann (1862) – Oberaula · 147", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10688_jacob-susmann-1862-oberaula"],
 OB186:["Wallach, Meier (1872) – Oberaula · 186", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10727_wallach-meier-1872-oberaula"],
 OB49:["Wallach, Süßman (1857) – Oberaula · 49", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10589_wallach-suessman-1857-oberaula"],
 OB128:["Wallach, Meyer (1850) – Oberaula · 128", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10669_wallach-meyer-1850-oberaula"],
 OB151:["Wallach, Jacob (1857) – Oberaula · 151", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10692_wallach-jacob-1857-oberaula"],
 LG68G:["London Gazette · 24 December 1968, p. 13864", "https://www.thegazette.co.uk/London/issue/44752/page/13864/data.pdf"],
 NIM:["Niman family account", "https://derekguinness.wixsite.com/blog/post/17-niman-family"],
 NY628:["New York · manifest 628, Wallachs on page 5", "research/Wallach-1855-manifest.pdf#page=5"],
 GTA12:["Germans to America · Betty, 12", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Betty-Wallach-Hessen/a5a1140f-8955-4bf1-8222-d31920353124/"],
 GTA13:["Germans to America · Fromine, 20", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Fromine-Wallach-Hessen/95c72a33-7959-453b-a527-bfb5a4de2557/"],
 GTA14:["Germans to America · Jacob, 17", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Jacob-Wallach-Hessen/76d10b82-f9c5-40cc-96b3-5db8aca77fe8/"],
 GTA15:["Germans to America · Johanne, 18", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Johanne-Wallach-Hessen/d5abe2a8-b53f-4a48-ba86-ea0e3f3f557b/"],
 GTA16:["Germans to America · Marianne, 44", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Marianne-Wallach-Hessen/1a725db5-7bff-42d5-98fc-261637b0fa89/"],
 GTA17:["Germans to America · Regina, 7", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Regina-Wallach-Hessen/b858e055-accd-4bdf-ba8b-80ecc7d8cfc7/"],
 GTA18:["Germans to America · Roeschen, 15", "https://rpcore.capturedata.com/record/Germans-To-America-1850-1897/Roeschen-Wallach-Hessen/da33fcf4-9f48-4e05-865e-87db41ac41e0/"],
 MZWS:["Mount Zion Cemetery · interment search", "https://www.mountzioncemetery.com/search/"],
 RP7315:["Ropperhausen · marriages, 365/731 scan 5", "https://digitalisate-he.arcinsys.de/hhstaw/365/731/00005.jpg"],
 RP7304:['Ropperhausen · birth 11','https://digitalisate-he.arcinsys.de/hhstaw/365/730/00004.jpg'],
 RP7317:['Ropperhausen · marriages in 1867','https://digitalisate-he.arcinsys.de/hhstaw/365/731/00007.jpg'],
 RP7316:["Ropperhausen · marriages, 365/731 scan 6", "https://digitalisate-he.arcinsys.de/hhstaw/365/731/00006.jpg"],
 RD14:["Raboldshausen · Jacob, death 14", "https://digitalisate-he.arcinsys.de/hhstaw/365/701/00005.jpg"],
 RD58:["Raboldshausen · Moses, death 58", "https://digitalisate-he.arcinsys.de/hhstaw/365/701/00017.jpg"],
 RD63:["Raboldshausen · Feilchen, death 63", "https://digitalisate-he.arcinsys.de/hhstaw/365/701/00018.jpg"],
 SW49:["Schwarzenborn · Marcus and Sara, 1849", "https://digitalisate-he.arcinsys.de/hhstaw/365/779/00006.jpg"],
 SW56:["Schwarzenborn · Frommet and Feist, 1856", "https://digitalisate-he.arcinsys.de/hhstaw/365/779/00007.jpg"],
 SW58:["Schwarzenborn · Meier and Breinchen, 1858", "https://digitalisate-he.arcinsys.de/hhstaw/365/779/00008.jpg"],
 SD41:["Schwarzenborn · Geisel, 1841", "https://digitalisate-he.arcinsys.de/hhstaw/365/780/00005.jpg"],
 SD72:["Schwarzenborn · Meier, 1872", "https://digitalisate-he.arcinsys.de/hhstaw/365/780/00018.jpg"],
 SD77:["Schwarzenborn · Leiser, death 9, 1877", "https://digitalisate-he.arcinsys.de/hstam/920/7680/00010.jpg"],
 SD81:["Schwarzenborn · Breinchen, death 19, 1881", "https://digitalisate-he.arcinsys.de/hstam/920/7684/00020.jpg"],
 SB34:["Schwarzenborn · Frommet, birth 9, 1834", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00007.jpg"],
 VS12:["Volkmarsen, 1812, entries 47–48", "https://www.a-h-b.de/de/projekte/familienforschung/name-adoption-lists/volkmarsen"],
 VS2782:["Vöhl · Mathias Schwarz", "https://www.synagoge-voehl.de/stammbaeume-der-juden-im-landkreis/2782-stammbaum-familie-schwarz-mathias"],
 VS2783:["Vöhl · Moses Schwarz", "https://www.synagoge-voehl.de/stammbaeume-der-juden-im-landkreis/2783-stammbaum-familie-schwarz-moses"],
 ZG40:["Ziegenhain emigrants, 4071–76 and 4114", "https://sf7e6b924d4e4c19d.jimcontent.com/download/version/1332495104/module/2351364217/name/Emigrants%20-%20Ziegenhain%20County-Germany.pdf#page=40"],
 ZG41:["Ziegenhain emigrants, 4115–20 and 4132", "https://sf7e6b924d4e4c19d.jimcontent.com/download/version/1332495104/module/2351364217/name/Emigrants%20-%20Ziegenhain%20County-Germany.pdf#page=41"],
 OB222:["Wallach, Helene, geborene Marx (1892) – Oberaula", "https://lagis.hessen.de/de/personen/juedische-grabstaetten/alle-eintraege/10764_wallach-helene-geborene-marx-1892-oberaula"],
 JPL109:["Joseph Plaut pedigree, page 109", "https://jinh.lima-city.de/gene/chris/plaut/09222106_Descendants_of_Joseph_Plaut.pdf#page=109"],
 HHLP:["Hamburg memorial · Leopold Wallach", "https://www.stolpersteine-hamburg.de/?BIO_ID=5037&MAIN_ID=7"],
 SBP8:["Schwarzenborn · 365/778 scan 8", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00008.jpg"],
 SBP9:["Schwarzenborn · 365/778 scan 9", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00009.jpg"],
 SBP11:["Schwarzenborn · 365/778 scan 11", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00011.jpg"],
 SBP16:["Schwarzenborn · 365/778 scan 16", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00016.jpg"],
 SBP17:["Schwarzenborn · 365/778 scan 17", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00017.jpg"],
 SBP20:["Schwarzenborn · 365/778 scan 20", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00020.jpg"],
 SBP21:["Schwarzenborn · 365/778 scan 21", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00021.jpg"],
 SBP28:["Schwarzenborn · 365/778 scan 28", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00028.jpg"],
 SBP29:["Schwarzenborn · 365/778 scan 29", "https://digitalisate-he.arcinsys.de/hhstaw/365/778/00029.jpg"],
 SW74:["Schwarzenborn · 365/779 scan 11", "https://digitalisate-he.arcinsys.de/hhstaw/365/779/00011.jpg"],
 HL27:['Hersfeld death 99, 1927','https://digitalisate-he.arcinsys.de/hstam/907/1848/00098.jpg'],
 HS26:['Hersfeld death 10, 1926','https://digitalisate-he.arcinsys.de/hstam/907/1847/00011.jpg'],
 HEF27:['Hersfeld memorial, p. 27','https://stolpersteine.hersfeld.hassia-judaica.de/files/HEF_Stolpersteine_16-17.pdf#page=27'],
 VOLS:['Volkmarsen biography of Sara Schwarz','https://www.synagoge-voehl.de/images/pdf/lk/vol/Goldschmidt-Sara.pdf'],
 VEFR:['Spuren im Vest · Fritz Goldschmidt','https://spurenimvest.de/2023/10/16/goldschmidt-fritz-2/'],
 HJ86:['Hersfeld birth 82, 1886','https://digitalisate-he.arcinsys.de/hstam/907/1724/00087.jpg'],
 HF88:['Hersfeld birth 110, 1888','https://digitalisate-he.arcinsys.de/hstam/907/1726/00111.jpg'],
 HX93:['Hersfeld birth 133, 1893','https://digitalisate-he.arcinsys.de/hstam/907/1731/00136.jpg'],
 HM95:['Hersfeld birth 157, 1895','https://digitalisate-he.arcinsys.de/hstam/907/1733/00158.jpg'],
 HF97:['Hersfeld birth 207, 1897','https://digitalisate-he.arcinsys.de/hstam/907/1735/00210.jpg'],
 HM00:['Hersfeld birth 166, 1900','https://digitalisate-he.arcinsys.de/hstam/907/7150/00173.jpg'],
 HR96:['Hersfeld birth 90, 1896','https://digitalisate-he.arcinsys.de/hstam/907/1734/00093.jpg'],
 HR00:['Hersfeld birth 172, 1900','https://digitalisate-he.arcinsys.de/hstam/907/7150/00179.jpg'],
 FR99:['Frielendorf marriage 15, 1899','https://digitalisate-he.arcinsys.de/hstam/920/1579/00030.jpg'],
 BE93:['Bebra marriage 26, 1893','https://digitalisate-he.arcinsys.de/hstam/907/122/00056.jpg'],
 HD39:['Hersfeld death 33, 1939','https://digitalisate-he.arcinsys.de/hstam/907/1861/00034.jpg'],
 HK99:['Hersfeld birth 100, 1899','https://digitalisate-he.arcinsys.de/hstam/907/1737/00106.jpg'],
 HEF:['Hersfeld memorial, p. 26','https://stolpersteine.hersfeld.hassia-judaica.de/files/HEF_Stolpersteine_16-17.pdf#page=26'],
 GF:['Frank pedigree','https://jinh.lima-city.de/gene/forschung_greve/Nachkomme_der_Familie_FRANK_aus_Gross_Ropperhausen.pdf'],
 HM:['Hirsch Moses pedigree','https://jinh.lima-city.de/gene/forschung_greve/Descendants_of_HIRSCH_MOSES_from_%28Gross%29Ropperhausen_and_Frielendorf.pdf'],
 OP:['Kirchhain pedigree','https://jinh.lima-city.de/gene/chris/Oppenheimer_Kirchhain.PDF'],
 NY23315:['Manhattan · marriage certificate index 23315','https://data.cityofnewyork.us/resource/j62e-7maa.json?year=1918&number=23315&county=MANHATTAN'],
BrMun:['Bremen · München, first class 46–48','https://www.public-juling.de/passagierlisten/listen.php?ArchivIdent=AIII15-30.11.1923_N&ID=57594&ankunftshafen=New+York&lang=de&pass=Meyer'],
 VAn:['Aenne’s Kassel marriage','https://www.synagoge-voehl.de/images/pdf/lk/aff/Dannenberg_Aenne_Selma.pdf'],
 VJu:['Julius of Affoldern','https://www.synagoge-voehl.de/images/pdf/lk/kor/Lwenstern_Julius_1900.pdf'],
 DeJon:['Deventer · Jonas Frank and Rosalie Lautmann','https://www.dutchjewry.org/genealogy/deventer/163.shtml'],
 DeLou:['Raamstraat · Louis and Hede','https://struikelstenen-deventer.nl/oorlogsslachtoffers/joodse-slachtoffers/106-louis-frank'],
 DeDa:['Two workshops on Brinkgreverweg','https://struikelstenen-deventer.nl/oorlogsslachtoffers/joodse-slachtoffers/191-familie-frank-brinkgreverweg'],
 DeLo:['Lotte Frank · family and photographs','https://www.joodsmonument.nl/nl/page/139326/lotte-frank'],
 DeTh:['Theo Berg · synagogue courtyard photograph','https://www.joodsmonument.nl/nl/page/139027/theo-berg'],
 VGold:['Vöhl · Goldine Löwenstern','https://www.synagoge-voehl.de/images/pdf/lk/ede/Lwenstern_Goldine.pdf'],
 VEm:['Vöhl · Elias Emil Löwenstern','https://www.synagoge-voehl.de/images/pdf/lk/aff/Lwenstern_Elias_Emil_1871.pdf'],
 VRosa:['Vöhl · Rosa Schönthal','https://www.synagoge-voehl.de/images/pdf/lk/aff/Schnthal_Rosa_19023.pdf'],
 VIlse:['Vöhl · Ilse Schönthal','https://www.synagoge-voehl.de/images/pdf/lk/aff/Schnthal_Ilse1.pdf'],
 VKlara:['Vöhl · Klara Löwenstern','https://www.synagoge-voehl.de/images/pdf/lk/ede/Lwenstern_Klara.pdf'],
 VFrieda:['Vöhl · Frieda Goldberg','https://www.synagoge-voehl.de/images/pdf/lk/ede/Goldberg_Frieda.pdf'],
 VLoth:['Vöhl · Lothar Goldberg','https://www.synagoge-voehl.de/images/pdf/lk/kor/Goldberg_Lothar.pdf'],
 MOMBAKE:['Richard Bloomfield · the two Momberg bakeries','https://blumenfeldblog.com/2026/07/17/momberg-zwei-matzenfabriken/'],
 MG:['Moses genealogy','https://jinh.lima-city.de/gene/moses2/Moses_Genealogy.pdf'],
 GREV:['Gerson Moses pedigree','https://jinh.lima-city.de/gene/forschung_greve/Descendants_of_GERSON_MOSES_from_Frielendorf.pdf'],
 CZJ:['Josef · Terezín Initiative','https://www.holocaust.cz/en/database-of-victims/victim/12361-josef-goldschmidt/'],
 T604:['Gerson · Terezín Initiative','https://www.holocaust.cz/de/opferdatenbank/opfer/25619-gerson-moses/'],
 T89183:['Sara · Terezín death notice','https://www.holocaust.cz/en/database-of-digitised-documents/document/89183-lorsch-sara-death-certificate-ghetto-terezin/'],
 FF9798:['Erna · Frankfurt memorial','https://www.shoah-memorial-frankfurt.de/biography/erna-stiefel-9798'],
 FF:['Gustav · Frankfurt memorial','https://www.shoah-memorial-frankfurt.de/biography/gustav-stiefel-9803'],
 WE:['Selma · Weinheim memorial','https://www.juden-in-weinheim.de/de/personen/l/lorsch-selma.html'],
 GI:['Gießen study','https://jlupub.ub.uni-giessen.de/server/api/core/bitstreams/e47bf52f-f4de-4b60-9f9a-1632af5ccfa9/content#page=7'],
 NL123:['Dutch file 123','https://www.dokin.nl/deceased_children/kurt-stiefel-born-20-jun-1928/'],
 DB:['De Bilt','https://www.struikelstenendebilt.nl/westbroek-dr-welfferweg-4'],
 FRWW:['Frielendorf memorial','https://www.alemannia-judaica.de/frielendorf_synagoge.htm']
}
for(const [entry,scan] of [[19,4],[99,14],[137,20],[155,24],[164,26],[171,28],[212,35],[175,29],[183,31],[199,32],[206,34]])
 additionalSources['R'+entry]=['Raboldshausen birth '+entry,'https://digitalisate-he.arcinsys.de/hhstaw/365/700/'+String(scan).padStart(5,'0')+'.jpg']
// Unpadded Leeds IDs and Frielendorf births overlap numerically. Never normalise an ID.
const leedsShort=new Set('F105 F230 F629 F630 F631 F632 F634 F651 F652 F653 F903 F1382 F1499 F1505 F1532 F1650 F1655 F1656 F1750 F2288 F2355'.split(' '))
const source=k=>{
 if(k==='SUZNOTE')return href('research/Pretoria','The Suzman estates','chip')
 if(/^F\d{8}$/.test(k)||leedsShort.has(k))
  return '<a class="chip" target="_blank" rel="noreferrer" href="https://www.british-jewry.org.uk/leedsjewry/familygroup.php?familyID='+k+'&amp;tree=1">Leeds family · '+k+' ↗</a>'
 if(k==='FURZA')return href('research/Cainer','Transvaal · M733/1970','chip')
 if(k==='UCTCH')return href('research/Pretoria','Chasan graves at West Park','chip')
 if(k==='FRENW')return href('research/Carlton','The Carlton · Frenkel and Levita families','chip')
 if(k==='WITHOD')return href('research/Witbank','Witbank · Two brothers at the lodge','chip')
 if(k==='THEMAR')return href('research/Themar','The Themar family archive','chip')
 if(k==='HAMMY')return href('research/Meyberg','The three sisters in Hamm','chip')
 if(k==='ESCH'||k==='HH599')return href('research/Meyberg',k==='ESCH'?'Eschwege households':'Hanna in Hamburg','chip')
 if(k==='UCTAB')return href('research/Pinelands','Cape Town records','chip')
 if(k==='PINCT'||k==='UCTWP')return href('research/Pinelands',k==='PINCT'?'Cape Town · Pearl’s question':'West Park · burial index','chip')
 if(k==='PARYS')return href('research/Parys','Parys memorial · 1947','chip')
 if(k==='VAB39708'||k==='TABHH')return href('research/Parys',k==='VAB39708'?'Estate 39708 · 1947':'Hammerschlag estates','chip')
 if(k==='SMITH28'||k==='MIDDEL')return href('research/Smithfield',k==='SMITH28'?'Smithfield memorial · 1928':'Middelburg memorials','chip')
 if((/^Y\d+$/.test(k)||k==='M65')&&pg[k])return href('read/'+k,books[k[0]]+' · '+k,'chip')
 if(k==='LJ5056')return '<span class="chip">Leeds New Synagogue · marriage transcription LJ5056</span>'
 if(k==='GEOFF')return '<span class="chip">Geoff Cainer · family recollection</span>'
 if(additionalSources[k]){
  const [label,url]=additionalSources[k]
  return '<a class="chip" target="_blank" rel="noreferrer" href="'+url+'">'+label+' ↗</a>'
 }
 const letter=k[0],n=+k.slice(1),code=letter+(letter=='G'&&n>=15?n+1:n)
 if(!ext[k]&&'BACG'.includes(letter)&&pg[code])return href('read/'+code,books[letter]+' · '+(letter=='B'?'§ ':'p. ')+n,'chip')
 if(!ext[k]&&(!ext[k[0]]||!/^([A-Z])\d+$/.test(k))){
  if(/^D\d+[a-z]$/.test(k))return '<a class="chip" target="_blank" rel="noreferrer" href="'+ext.D+'">Death · '+esc(k.slice(1))+' ↗</a>'
  if(/^(?:US49356|US75234|HMCTS|GROB|DIR94|KEL88|JCRIP|LJ\w+|AV\w+|GROD|YWEST|WYG32328|PUR15|PUR30|SGT44|AT04|AT05|RAMC118764|RT83|WO428G|MCC42118969|WO423G|WWGPHOTO|AIR85G|AIR84G|LG49G|DG|AT1911|Enfield03)$/.test(k))
   return href('research/Cainer','Cainer research · '+esc(k),'chip')
  return '<span class="chip">Reference '+esc(k)+'</span>'
 }
 const name={SPI02:'Seattle Post-Intelligencer, 2002',CAN09:'Robert Canfield obituary, 2009',PLAS:'Laser and family 9',PISA:'Itzig of Piltene',RUDH:'Rudolf and family',THK:'Theresa and the Bronx censuses',MILFS:'Milton on FamilySearch',UM83:'Aizpute marriages 1881-87',AZB60:'Birth register 1860',AZM83:'Marriage register 1883',AZM86:'Marriage register 1886',USD:'Aizpute birth index',THER:'Theresa research notes',KG63:'Courland 1863 / 25',KG82:'Courland 1882 / 91',DOM7:'Atmodas Street 7',LG40A:'Gazette 16 Aug 1940',LG40B:'Gazette 17 Sep 1940',LG44:'Gazette 26 Oct 1944',LG45:'Gazette 5 Apr 1945',PR54:'Probate 1954 · p. 7',PR65:'Probate 1965 · p. 8',PR70:'Probate 1970 · p. 553',PR83:'Probate 1983 · p. 1504',PR85:'Probate 1985 · p. 1325',PR18:'UK Probate Registry',BMD:'England & Wales BMD',LBMD:'LancashireBMD',YBMD:'YorkshireBMD',FC71G:'1871 Census · 17 Myrtle St, Leeds',FC91G:'1891 Census · 77 Byron St, Leeds',FC91S:'1891 Census · 26 St Alban St, Leeds',LJDB:'Leeds Jewry · Harris Goldman',LJSP:'Leeds Jewry · Simon Goldman',JCRD:'Hill Top · Dora Goldman 1922',JCRP:'Hill Top · Rebecca Priceman 1926',JCRN:'New Farnley · Daniel Goldman 1918',JCRR:'New Farnley · Rachel Purvin 1943',JCRM:'New Farnley · Mary Moses 1941',CHRC:'Companies House',JC73:'Jewish Chronicle · Selwyn',WIG:'Wigan Jewish History',GENIC:'Geni · Cainer tree',JGLIT:'LitvakSIG · Virbalis',JGROM:'JewishGen · Romania',JOWK:'Blackley · Solomon Kanner 1912',GMPM:'Manchester Police · WWI Aliens',JGLC:'JewishGen UK · Leeds Censuses',PIL47:'Piltene 1811 transcription',PIL19:'Elias and family 43',PILN:'Naphtali and family memoir',"AZ42":"Baznīcas 1","AZ48":"Town book 326–327","AZ12":"Atmodas Street","AZ5":"Liepājas Street 5","AZ1":"Pasta Street 1","HZ34":"Hasenpoth 95–98","DD24":"Directory 1924 / 142","HH24":"Directory 1924 / 450","DN34":"Gazette 22 Oct 1934",LD575:'Directory 1930 / 575',LD116:'Directory 1930 / 116',LV35:'Gazette 12 Jan 1935',LVX:'Gazette 10 Jan 1936',LV36:'Gazette 20 Jan 1936',BH:'Bad Hersfeld memorial, pp. 24-25',CZ:'Lina Goldschmidt transport records',HS:'Bad Hersfeld memorial',AH:'Merwedeplein residents',JM:'Joods Monument · Rosel',LJ:'South African theatre',M:'Marriage',F:'Birth',D:'Death',E:'Household',AF:'Anne Frank House · Rosel',AP:'Anne Frank House · Paul',K:'Korbach',KS:'Kassel memorial',H:'Hessian archives'}
 return '<a class="chip" target="_blank" rel="noreferrer" href="'+(ext[k]||ext[letter])+'">'+(name[k]||name[letter]+' '+n)+' ↗</a>'
}
const chips=refs=>'<div class="chips">'+refs.map(source).join('')+'</div>'
const person=k=>href('tree/'+k,esc(P[k].name),'chip')
const candidates={
 alexsh:[['Disputed maternity. University card names Johanna',['mar']]],
 minr:[['Possible siblings in Frauenburg',['luHer','luEll']]],
 sha:[['Possible same person. Compare dates',['luSch']]],
 luSch:[['Possible same person. Compare dates',['sha']]],
 abLena:[['Possible brother · see A16 and court index',['abBar']]],
 abBar:[['Possible sister · probate evidence needed',['abLena']]],
 tevber:[['Possible parents',['mb','han']],['Possible brother',['joss']]],
 taubit:[['Possible fathers',['itz','itz2']],['Likely husband',['itzher']],['Possible son',['rudhz']]],
 itzher:[['Possible birth match for his wife',['taubit']],['Reported son',['rudhz']]],
 lazher:[['Possible father',['lemh']],['Possible brother',['elih']]],
 lemh:[['Possible match for son Leiser',['lazher']]],
 rudhz:[['Possible matches for his parents',['itzher','taubit']]]
}
const candidateLinks=k=>(candidates[k]||[]).map(([title,ids])=>small(title)+persons(ids)).join('')
const persons=keys=>'<div class="chips">'+keys.map(person).join('')+'</div>'
const date=s=>!s?'':s.length==4?s:new Date(s+'T12:00:00'.replace(/^T/,s.length==7?'-01T':'T')).toLocaleDateString('en-GB',{day:s.length==7?undefined:'numeric',month:'short',year:'numeric'})
let slide=0
function showSlide(){
 let [id,title,ref]=slides[slide]
 $('#album').innerHTML='<button class="heroimg" data-photo="'+id+'.jpg" aria-label="Enlarge photograph"><img src="private/images/'+id+'.jpg" alt="'+title+'"></button><div class="albumfoot"><div><b>0'+(slide+1)+' <span>/ 04</span></b>'+href('read/'+ref,title)+'</div><div class="arrows"><button data-step="-1" aria-label="Previous photograph">'+icon('left')+'</button><button data-step="1" aria-label="Next photograph">'+icon('right')+'</button></div></div>'
}
function cards(count=stories.length){return '<div class="cards">'+stories.map((s,i)=>[s,i]).filter(([s])=>familyStory(s)).slice(0,count).map(([[title,img,year,family],i])=>href('story/'+i,'<div class="cover"><img src="'+(img.startsWith('ev:')?evidencePath(img):'private/images/'+img+'.jpg')+'" alt=""><span>'+year+'</span></div>'+small(family)+'<h3>'+title+' '+icon('arrow')+'</h3>','card')).join('')+'</div>'}
function home(){
 if(family==='cainer'){
  main.innerHTML='<section class="hero"><div class="wrap heroInner"><div class="welcome">'+small('Botoșani · Leeds · Manchester')+'<h1>The Cainer<br><em>Family Archive</em></h1><p>Follow the Kanner, Gross, Gilbert, Goldman and Taylor families through generations.</p><div class="actions"><button class="btn gold" data-directory>'+icon('search')+'Find someone in the family</button>'+href('tree/lee',icon('tree')+'Browse the tree','btn ghost')+href('relations','How are we related?','btn ghost')+'</div></div><div id="album">'+photo('ev:Kanner-Solomon-1912.png','heroimg')+'<p>Solomon Kanner · Blackley, 1912</p></div></div></section>'+exploreHome()+'<section class="wrap block"><h2>Family stories</h2>'+cards()+'<p style="margin-top:28px">'+href('discover','Explore all archive tools ↗','link')+'</p></section>'
  return
 }
 main.innerHTML='<section class="hero"><div class="wrap heroInner"><div class="welcome">'+small('The research of Historical archive')+'<h1>'+esc(familyNames[family])+'<br><em>Family Archive</em></h1><p>Follow family connections from Europe to Britain, South Africa and beyond.</p><div class="actions"><button class="btn gold" data-directory>'+icon('search')+'Find someone in the family</button>'+href('tree/charles',icon('tree')+'Browse the tree','btn ghost')+href('relations','How are we related?','btn ghost')+'</div></div><div id="album"></div></div></section><section class="wrap block"><div class="row"><h2>Family stories</h2>'+href('stories','All stories '+icon('right'),'link')+'</div>'+cards(4)+'<p style="margin-top:28px">'+href('discover','Explore all archive tools ↗','link')+'</p></section>'
 showSlide()
 main.querySelector(".hero").insertAdjacentHTML("afterend",exploreHome())
}
function story(i){
 let [title,img,year,family,ids,refs,...body]=stories[i]
 return '<article class="spread"><div>'+photo(img.startsWith('ev:')?img:img+'.jpg')+(i==0?photo('G41.jpg')+photo('G19.jpg'):i==6?photo('C20.jpg'):img=='ev:Moses137.png'?photo('ev:Adolph107.png'):i==13?photo('ev:Kanner-Solomon-1912.png')+photo('ev:Cainer-Gazette-1940-08.png')+photo('ev:Cainer-Probate-1954-1965.png')+photo('ev:Stoller-Probate-1970.png')+photo('ev:Cainer-Probate-1983-1985.png'):'')+'</div><div>'+href('stories','← All stories','link')+heading(family+' · '+year,title)+body.map(s=>'<p>'+s+'</p>').join('')+small('In the family tree')+persons(list(ids))+small('Explore the evidence')+chips(list(refs))+href('story/'+((i+1)%stories.length),'Next story '+icon('right'),'link')+'</div></article>'
}
for(const p of Object.values(P)){
 if(family!=='both'){
  p.parents=p.parents.filter(inFamily)
  p.partners=p.partners.filter(inFamily)
 }
 p.children=all.filter(x=>x.parents.includes(p.id)).map(x=>x.id)
 p.spouses=all.filter(x=>x.partners.includes(p.id)||p.partners.includes(x.id)).map(x=>x.id)
 p.siblings=all.filter(x=>x!==p&&x.parents.some(a=>p.parents.includes(a))).map(x=>x.id)
 p.index=norm(p.name+' '+p.name.split(' ')[0]+' '+p.name.split(' ').at(-1)+' '+p.note+' '+p.birth)
}
const rels=['parents','spouses','children']
function route(a,b){
 if(a==b)return 'Same person'
 let todo=[[a]],seen=new Set([a])
 for(let path of todo){
  let id=path.at(-1)
  if(id==b)return path.map((k,i)=> (i?'<small> → '+['parent','spouse','child'][rels.findIndex(r=>P[path[i-1]][r].includes(k))]+' → </small>':'')+person(k)).join('')
  for(let r of rels)for(let k of P[id][r])if(!seen.has(k)){seen.add(k);todo.push([...path,k])}
 }
 return 'No documented connection in the current tree.'
}
const portraits={rosel:'G19',pearl:'A15',chaim:'A28',willie:'G40',maurice:'C15',solomon:'C46',rachel:'C8',rose:'C41',sid:'C40',good:'C13',bob:'C26'}
const node=(k,s='')=>href('tree/'+k,(portraits[k]?thumb(portraits[k]+'.jpg'):'<i>'+P[k].name.split(' ').map(x=>x[0]).slice(0,2).join('')+'</i>')+'<span>'+esc(P[k].name)+(['leib','ios','yehuda','dmv','gir','jente','mco','malchen','riv','isid','noc','haya','mosheik','solk','leahk','bessiek','estherk','minnieg','marksg','rebc','chasg','ettyt','abramt','rachtay','harrisg','doragold','simong','sarahg','yeshg'].includes(k)?' <sup title="Review evidence">?</sup>':'')+'<small>'+esc(s||P[k].birth.slice(0,4)||'View profile')+'</small></span>','node')
let target=getVisitor()
window.treeNav=(mode,id)=>{
 const k=(id&&P[id]&&inFamily(id))?id:familyRoot
 const primary=[
  ['tree','tree/'+k,'Profile'],
  ['universe','universe/'+k,'Tree'],
  ['fan','fan/'+k,'Fan'],
  ['people','people','Directory']
 ]
 const extra=[
  ['whole','whole/'+k,'All '+all.length.toLocaleString('en-GB')+' overview'],
  ['ancestors','ancestors/'+k,'Ancestors chart'],
  ['descendants','descendants/'+k,'Descendants chart']
 ]
 if(family!=='bernitz')extra.push(['progress','progress','Historical Kanner & Goldman ancestry'])
 const inExtra=extra.some(([m])=>m===mode)
 return '<nav class="tree-nav" aria-label="Family tree views">'+
  primary.map(([m,u,l])=>'<a href="#'+esc(u)+'"'+(m===mode?' aria-current="page"':'')+'>'+esc(l)+'</a>').join('')+
  '<details class="sub-more'+(inExtra?' active':'')+'"><summary>More ▾</summary><div class="nav-drop">'+
  extra.map(([m,u,l])=>'<a href="#'+esc(u)+'"'+(m===mode?' class="active"':'')+'>'+esc(l)+'</a>').join('')+
  '</div></details></nav>'
}
function subNav(group,active){
 const menus={
  atlas:[['atlas','atlas','Map'],['journeys','journeys','Journeys']],
  timeline:[['timeline','timeline','Timeline'],['year','year/1900','A year in the family'],['stats','stats','In numbers']],
  research:[['research','research','Notebooks'],['documents','documents','Documents'],['desk','desk','Research desk'],['cases','cases','Investigations'],['questions','questions','Charles’s questions']]
 }
 const items=menus[group]
 if(!items)return ''
 const cur=active==='records'?'timeline':active==='source'?'research':active
 return '<nav class="sub-nav" aria-label="Section views">'+items.map(([m,u,l])=>'<a href="#'+esc(u)+'"'+(m===cur?' aria-current="page"':'')+'>'+esc(l)+'</a>').join('')+'</nav>'
}
function tree(k=familyRoot){
 k=(k&&P[k]&&inFamily(k))?k:(P[familyRoot]&&inFamily(familyRoot)?familyRoot:all[0]?.id)
 if(!k||!P[k])return heading('Family profile','Profile unavailable')
 rememberPerson(k)
 const p=P[k],row=(keys,title)=>keys.length?'<div class="generation">'+small(title)+'<div class="nodes">'+keys.map(x=>node(x)).join('')+'</div></div>':''
 const rich=(typeof bioContextStrips==='function'?bioContextStrips(k):'')+(typeof bioPhotos==='function'?bioPhotos(p):'')+(typeof bioMediaAndArticles==='function'?bioMediaAndArticles(k):'')+(typeof bioBookExcerpts==='function'?bioBookExcerpts(p):'')
 const t=P[target]?target:getVisitor()
 const vitals=[p.birth?'Born '+date(p.birth):'',p.death?'Died '+date(p.death):''].filter(Boolean).join(' · ')
 const facePic=portraits[k]&&media[portraits[k]+'.jpg']?'<div class="profile-head-pic">'+photo(portraits[k]+'.jpg')+'</div>':''
 const relBlock=(t&&t!==k&&P[t])?small('Connection to '+esc(P[t].name))+'<div id="path">'+route(k,t)+common(k,t)+'</div><p>'+href('relations/'+k+'/'+t,'Compare with someone else ↗','chip')+'</p>':''
 return treeNav('tree',k)+'<div class="row">'+heading('Family profile',p.name)+'<button class="btn" data-directory>'+icon('search')+'Switch person</button></div>'+personTools(k)+'<div class="tree"><div class="graph">'+row(p.parents,'Parents')+'<div class="nodes focus">'+node(k,'Selected person')+'</div>'+row(p.children,'Children')+row(p.spouses,'Spouses')+(p.siblings.length?'<div class="generation">'+small('Siblings')+'<div class="nodes">'+p.siblings.map(x=>node(x,p.parents.length==2&&P[x].parents.length==2&&P[x].parents.filter(a=>p.parents.includes(a)).length==1?'Half-sibling':'')).join('')+'</div></div>':'')+'</div><aside>'+facePic+(vitals?'<p class="vitals-line"><strong>'+esc(vitals)+'</strong>'+(p.sex?' · '+(p.sex==='F'?'Female':'Male'):'')+'</p>':'')+(p.note?'<p>'+esc(p.note)+'</p>':'')+candidateLinks(k)+relBlock+stories.map((story,i)=>story&&list(story[4]).includes(k)?'<p>'+href('story/'+i,esc(story[0])+' '+icon('arrow'),'link')+'</p>':'').join('')+'<details class="profile-sources"><summary>Sources &amp; timeline ('+p.refs.length+')</summary>'+chips(p.refs)+'<button class="link" data-look="'+esc(p.name.split(' ')[0]+' '+p.name.split(' ').at(-1))+'">Search the books '+icon('search')+'</button>'+events.filter(e=>list(e[5]).includes(k)).map(e=>'<p>'+date(e[0])+' · '+e[4]+' '+source(e[6])+'</p>').join('')+'</details></aside></div>'+(rich?'<section class="tree-rich ds-prose" aria-label="Photographs, book passages and research">'+rich+'</section>':'')
}
let byBook={}
function rebuildBookIndex(){
 byBook=Object.fromEntries(Object.keys(books).map(c=>[c,pages.filter(p=>p.id[0]==c)]))
}
rebuildBookIndex()
const pageText=p=>p.text||p.images.map(x=>ocr[x]).join(' ')
const label=p=>p.src=='Additional media'?'Additional media':p.src.startsWith('Paragraph')?p.src:+p.id.slice(1)>=1000?p.src.split('/').at(-1):({B:'Section ',M:'Section ',G:'Leaf '}[p.id[0]]||'Page ')+Number(p.id.slice(1))
const preview=p=>pageText(p).replace(/^The (Abelsohn and Chasan Family History|Blum and Goldschmidt Family History|History of Two Cohen Families)\s*\d*/,'').trim().slice(0,90)||'Illustration or divider'
function library(){
 const covers={B:'B77',A:'A48',C:'C18',G:'G33',R:'G19',M:'B69',X:'G57',Y:'A29',Z:'G61'}
 const bookCard=c=>byBook[c]?.length?href('read/'+byBook[c][0].id,'<div class="cover">'+(media[covers[c]+'.jpg']?thumb(covers[c]+'.jpg'):'')+'</div>'+small((files[c]?.file?.split('.').at(-1)||'book')+' · '+byBook[c].length+' pages')+'<h3>'+books[c]+'</h3>','card'):''
 const mainBooks=['B','A','C','G','R'].filter(c=>byBook[c]?.length)
 const altBooks=['M','X','Y','Z'].filter(c=>byBook[c]?.length)
 return heading('Collection','Archive','Books, photographs, original documents, and research notebooks in one place.')+
  '<div class="gateways" style="margin-bottom:28px">'+
  [['photos','Photographs','Curated family album'],['gallery','Book scans','All images from the books'],['documents','Original documents','Side-by-side scans & transcripts'],['research','Research & notes','Notebooks & investigations']].map(([u,t,c])=>href(u,'<span>'+small(c)+'<strong>'+t+'</strong></span>'+icon('arrow'))).join('')+
  '</div><div class="row"><h2>Historical family Books</h2><button class="btn" data-look="">'+icon('search')+'Search all books</button></div>'+
  (mainBooks.length?'<div class="cards">'+mainBooks.map(bookCard).join('')+'</div>':'<p class="intro">Book manuscripts are included in the private family edition. Explore the public photographs, documents, and historical research notebooks above.</p>')+
  (altBooks.length?'<details style="margin-top:26px"><summary>Earlier &amp; alternate editions ('+altBooks.length+' files)</summary><div class="cards">'+altBooks.map(bookCard).join('')+'</div></details>':'')
}
function readingUpdate(id){
 if(['G30','G32','X35','Z33'].includes(id))return '<aside class="ds-card"><p>Julia and Max notified Eschwege of their move to Johannesburg in February 1940.</p>'+href('research/Meyberg','How Hanna helped her parents leave','link')+'</aside>'
 if(['B46','B52'].includes(id))return '<aside class="ds-card">'+href('research/Pinelands','Compare Bernitz passenger entries','link')+'</aside>'
 if(id==='A41')return '<aside class="ds-card"><p>The stone for Dr Jack spells out 2 November 1979. The text below gives 11 February.</p>'+href('bio/ja','See the inscription','link')+'</aside>'
 if(['A45','A46'].includes(id))return '<aside class="ds-card"><p>The congregation register lists Moses Joseph Abelsohn, aged 26, and Evelyn Ray Bloch on 17 November 1940.</p>'+href('research/Pinelands','Compare the records','link')+'</aside>'
 if(['B13','B58','B62','B56'].includes(id))return '<aside class="ds-card">'+small('Cape Town research')+'<p>'+(id==='B56'?'Two marriage entries name Mordechai Bernitz and Pearl Abelsohn on 7 February 1943.':'A Pinelands memorial mentions a daughter. Can the estate reveal her name?')+'</p>'+href('research/Pinelands','Compare the records','link')+'</aside>'
 if(id==='G31')return '<aside class="ds-card">'+small('Research update')+'<p>Which Florrie? The Parys inscription names her mother Bertha and brother Albert.</p>'+href('research/Parys','Follow the Cahn family','link')+'</aside>'
 if(['B22','B26','B32','B48'].includes(id))return '<aside class="ds-card">'+small('Research update')+'<p>'+(id==='B32'?'Mickey’s stone names Jeannette. Her own memorial gives an age one year below the family calculation.':'Isidore’s Smithfield memorial gives his age as 54. Nochum would have been 57.')+'</p>'+href('research/Smithfield','Compare the inscriptions','link')+'</aside>'
 const notes={
 R25:'Anne mentions Mr Wronker twice in the entry for 14 June 1942, remembering the birthday two days earlier.',
 R26:'Margot was writing for Alice’s 75th birthday in December 1940. Anne reported Paul’s departure on 22 March 1941.',
 R27:'The memorial attributes this description to Anne. Its precise location remains unverified.',
 R30:'The description has no verified entry date yet.',
 G50:'Joods Monument also attributes this description to Anne. We have yet to locate the passage.',
 R31:'Correction · Anne reported the news on 20 October 1942 and updated it on 22 October 1942. Both entries predate the deportation of July 1943.',
 R38:'The October report was followed by news of a return and a visit from Miep Gies two days later.',
 R32:'We have tracked the three dates cited for version A. Coverage in other editions remains open.',
 G49:'Anne’s birthday entry, the October news and her later story are documented separately.',
 G44:'The order of Feist’s marriages here conflicts with the records. Veilchen died in 1841 and Mina survived until 1878. See the later German research.',
 C35:'The marriage registers give Klundert as Eliazar’s birthplace and Oud-Beijerland as the wedding town. All ten births are indexed.',
 C36:'The Capelle register gives 12 May 1791 for Eliazar. Follow the two earlier generations and ten children.',
 C37:'Jonas died aged 77 in 1817, pointing to 1739 or 1740. The index names both parents.',
 C48:'An April 1856 Rotterdam entry for Eva has Emily’s parents. The month and given name differ.'}
 return notes[id]?'<aside class="ds-card">'+small('Research update')+'<p>'+notes[id]+'</p>'+href('research/'+(id==='G44'?'German-followup':id[0]==='C'?'Dutch-registers':'Anne-diaries'),'Check the sources →','link')+'</aside>':''
}
function reader(id){
 let p=pg[id],c=id[0],book=byBook[c],idx=book.indexOf(p)
 const step=d=>book[idx+d]?href('read/'+book[idx+d].id,icon(d>0?'right':'left')+(d>0?' Next':' Previous'),'link'):'<span></span>'
 const nav='<div class="row readerNav">'+step(-1)+'<span>'+(idx+1)+' / '+book.length+'</span>'+step(1)+'</div>'
 return '<div class="row">'+href('library','← Library','link')+'<a class="link" href="'+files[c].file+'" download>Original '+files[c].file.split('.').at(-1).toUpperCase()+' ↓</a></div><h2>'+books[c]+'</h2><select id="jump" aria-label="Choose page">'+book.map(x=>'<option value="'+x.id+'" '+(x==p?'selected':'')+'>'+esc(label(x)+' · '+preview(x))+'</option>').join('')+'</select>'+nav+'<div class="reading '+(!p.images.length?'solo':'')+'"><div>'+p.images.map(a=>photo(a)+(reviews[a]?small('Manual review · '+esc(a))+'<p>'+esc(reviews[a])+'</p>':'')+(ocr[a]?.trim()?'<details><summary>Machine reading · may contain errors</summary><pre>'+esc(ocr[a])+'</pre></details>':'')).join('')+'</div><div>'+small(esc(p.src))+'<div class="text">'+esc(p.text||(!p.images.length?'Blank or divider page.':'Consult the image for this page.'))+'</div></div></div>'+nav
}
function gallery(c='B'){
 return heading('Library','Photographs & documents')+'<div class="chips">'+list('B A C G').map(k=>href('gallery/'+k,books[k],'chip '+(k==c?'active':''))).join('')+'</div><div class="gallery">'+byBook[c].map(p=>p.images.map(id=>'<div><button data-photo="'+id+'">'+thumb(id)+'</button>'+href('read/'+p.id,label(p)+' ↗','link')+'</div>').join('')).join('')+'</div>'
}
function timeline(map=false,place=''){
 const places=[...new Map(events.map(e=>[e[1],e])).values()]
 const filtered=events.filter(e=>!place||place==e[1])
 const marker=e=>'<a href="#atlas/'+encodeURIComponent(e[1])+'"><title>'+e[1]+'</title><circle cx="'+e[2]+'" cy="'+(-e[3])+'" r=".85" fill="'+(place==e[1]?'#152f28':'#ae5428')+'" stroke="#fff" stroke-width=".2"/></a>'
 const [x,y,w,h]=place?(()=>{const e=filtered[0];return [e[2]-7,-e[3]-5,14,10]})():[-67,-65,112,108]
 const chart='<div class="map"><svg role="group" aria-label="Historical locations" viewBox="'+[x,y,w,h].join(' ')+'"><path fill="#f5efde" stroke="#b8b69f" stroke-width=".08" d="'+world.join('')+'"/>'+places.map(marker).join('')+'</svg><small>Natural Earth · approximate town locations</small></div>'
 return heading('Selected events',map?'Family places':'Family timeline',map?'Choose a town to see the events recorded there.':'Explore key moments from the books and archival research.')+(map?'':timeFilters(''))+'<div class="chips">'+href(map?'atlas':'timeline','All places','chip '+(!place?'active':''))+places.sort((a,b)=>a[1].localeCompare(b[1])).map(e=>href((map?'atlas/':'timeline/')+encodeURIComponent(e[1]),e[1],'chip '+(place==e[1]?'active':''))).join('')+'</div><div class="'+(map?'mapped':'')+'">'+(map?chart:'')+'<div class="events">'+filtered.map(e=>'<div>'+small(date(e[0])+' · '+e[1])+'<h3>'+e[4]+'</h3><div class="chips">'+list(e[5]).map(person).join('')+source(e[6])+'</div></div>').join('')+'</div></div>'
}
let reportPassages
function searchReports(input,md){
 const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('ß','ss').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
 const words=list(fold(input.value))
 const count=$('#report-count'), output=$('#report-hits')
 output.replaceChildren()
 count.textContent=''
 if(!words.length)return
 if(!reportPassages)reportPassages=Object.entries(report).flatMap(([id,body])=>{
  let heading=''
  return body.split(/\r?\n/).flatMap(line=>{
   if(!line.trim()||/^[| :\-]+$/.test(line))return []
   const raw=line.replace(/^#+ /,'')
   if(line.startsWith('#'))heading=raw
   return [{id,heading,raw,plain:fold(raw.replace(/\[([^\]]+)\]\((?:[^()]|\([^()]*\))*\)/g,'$1'))}]
  })
 })
 const matches=reportPassages.filter(row=>words.every(word=>
  word.length===1||/^\d+$/.test(word)?(' '+row.plain+' ').includes(' '+word+' '):row.plain.includes(word)))
 if(words.length>1){
  const phrase=' '+words.join(' ')+' '
  const exact=row=>Number((' '+row.plain+' ').includes(phrase))
  matches.sort((a,b)=>exact(b)-exact(a))
 }
 let shown=0
 function more(){
  for(const {id,heading,raw} of matches.slice(shown,shown+10)){
   const row=document.createElement('div')
   row.innerHTML=href('research/'+id,esc(id.replaceAll('-',' ')),'chip')+(heading&&heading!==raw?' <strong>'+md(heading)+'</strong>':'')+'<p>'+md(raw)+'</p>'
   output.append(row)
   shown++
  }
  count.textContent=matches.length?shown+' of '+matches.length+' matching passages in '+new Set(matches.map(m=>m.id)).size+' of '+Object.keys(report).length+' reports.':'No matching passages. Try fewer words or another spelling.'
  if(shown<matches.length){
   const button=document.createElement('button')
   button.className='btn'
   button.textContent='Show more passages'
   button.onclick=()=>{const previous=button.previousElementSibling;button.remove();more();previous.nextElementSibling.querySelector('a').focus()}
   output.append(button)
  }
 }
 more()
}
// Offer the archived version beside citations on profiles and stories as well as reports.
function localPage(file,hash){
 if(!file.endsWith('.pdf'))return ''
 const pages=extractPages[file]
 if(!pages)return hash
 const index=pages.indexOf(Number(hash.replace(/^#page=/,'')))
 return index<0?'':'#page='+(index+1)
}
function addSavedCopies(container){
 for(const a of container.querySelectorAll('a[href^="http"]')){
  const url=a.getAttribute('href').split('#')[0]
  const file=localSources[url]
  if(!file||a.closest('.notes')||section==='source')continue
  const target=file.endsWith('.txt')?'#source/'+file:'private/evidence/'+file+localPage(file,a.hash)
  if(a.nextElementSibling?.getAttribute('href')===target)continue
  const link=document.createElement('a')
  link.href=target
  link.className='chip'
  link.textContent=file.startsWith('note-')?'Source note':file.endsWith('.txt')?'Offline text':'Local copy'
  link.target='_blank'
  link.rel='noreferrer'
  link.setAttribute('aria-label',link.textContent+' · '+a.textContent.trim())
  a.after(link)
 }
}
function savedSource(file){
 const text=window.savedTexts[file]
 if(typeof text!=='string')return href('research','Browse research notes','btn')
 const url=Object.keys(localSources).find(u=>localSources[u]===file)
 const parts=text.split(/\r?\n\r?\n/)
 const header=parts.shift().split(/\r?\n/).filter(l=>!l.startsWith('http'))
 const saved=header.pop()
 return heading(file.startsWith('note-')?'Source note':'Offline text extract',esc(header.join(' ')))+'<p>'+esc(saved)+'</p>'+
  '<div class="actions">'+href('research','Research notes','chip')+
  (url?'<a class="chip" target="_blank" rel="noreferrer" href="'+esc(url)+'">Original website ↗</a>':'')+
  '</div><article class="notes" style="white-space:pre-wrap;overflow-wrap:anywhere">'+esc(parts.join('\n\n')||text)+'</article>'
}
function research(){
 const md=s=>esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(((?:[^()]|\([^()]*\))*)\)/g,(_,t,url)=>{
  const dest=url.replace(/^\.\.\//,'').replace(/^([\w-]+\.md)(?=#|$)/,'research/$1').replace('family.csv','research/family.csv')
  if(dest.startsWith('#'))return '<a href="'+dest+'">'+t+'</a>'
  const file=localSources[dest.split('#')[0].replaceAll('&amp;','&')]
  const copy=file?' <a class="chip" target="_blank" rel="noreferrer" href="'+(file.endsWith('.txt')?'#source/':'private/evidence/')+file+localPage(file,dest.match(/#page=\d+/)?.[0]||'')+'">'+(file.startsWith('note-')?'Source note':file.endsWith('.txt')?'Offline text':'Local copy')+'</a>':''
  return '<a target="_blank" rel="noreferrer" href="'+dest+'">'+t+'</a>'+copy
 })
 const byTitle=Object.entries(report).map(([id,body])=>[id,body.match(/^#\s+(.+)$/m)?.[1]||id]).sort((a,b)=>a[1].localeCompare(b[1]))
 const links=byTitle.map(([id,title])=>href('research/'+id,esc(title),'chip')).join(' ')
 const contents='<details class="research-contents"><summary>Browse '+byTitle.length+' research reports</summary><label>Search all reports <input type="search" id="report-query" style="width:100%;padding:.75em;font:inherit" placeholder="Name, place or reference"></label><p id="report-count" role="status"></p><div id="report-hits" style="overflow-wrap:anywhere"></div><div class="chips">'+links+'</div></details>'
 queueMicrotask(()=>{
  const input=$('#report-query')
  if(input)input.oninput=()=>searchReports(input,md)
 })
 const connected=new Set([...String(report[key]||'').matchAll(/\(#(?:bio|tree)\/([\w-]+)\)/g)].map(m=>m[1]).filter(k=>Object.hasOwn(P,k)))
 const sourceKeys={Carlton:['FRENW'],Themar:['THEMAR'],Meyberg:['ESCH','HH599','HAMMY']}
 if(Object.hasOwn(sourceKeys,key))for(const p of Object.values(P))if(p.refs.some(r=>sourceKeys[key].includes(r)))connected.add(p.id)
 const profiles=Array.from(connected).sort((a,b)=>P[a].name.localeCompare(P[b].name)).map(k=>href('bio/'+k,esc(P[k].name)+(P[k].birth?' ('+esc(P[k].birth.slice(0,4))+')':''),'chip'))
 const index=profiles.length?'<details class="research-people"><summary>Explore '+profiles.length+' linked profiles</summary><div class="chips">'+profiles.join(' ')+'</div></details>':''
 return heading('Research notebook','Findings & sources') +'<div class="chips"><a class="chip" href="research/Source-library.html">Offline source library ↗</a>'+href('ask','Ask the archive','chip')+href('research/Investigation-log','Research log','chip')+'</div>'+contents+index+(key==='Research-roadmap'?westParkComparison():'')+notebook()+'<details><summary>Featured stories and downloads</summary><div class="actions">'+href('story/13',stories[13][0],'btn')+href('story/14',stories[14][0],'btn')+href('story/10',stories[10][0],'btn')+href('story/8','Rosel at Merwedeplein','btn')+'<a class="btn" download href="research/Image-review.csv" >Image reviews ↓</a><a class="btn" download href="research/Tree.json">Tree data (JSON)</a><a class="btn" download href="private/archive.json">Book text (JSON)</a><a class="btn" download href="private/transcripts.json">OCR text (JSON)</a><a class="btn" download href="research/Tree.csv">Download tree · CSV ↓</a><a class="btn" download href="private/dates.csv">Year mentions ↓</a><a class="btn" download href="private/phrases.csv">Name candidates ↓</a></div></details><article class="notes"><p>'+all.length+' profiles · Local family copy. Candidate phrases and year mentions are unverified extracts including duplicates and OCR errors.</p>'+(Object.hasOwn(report,key)?[report[key]]:Object.values(report).reverse()).map(s=>s.split(/\r?\n/).map(l=>l.startsWith('[Scan of ') && l.includes('../private/evidence/source-')?'<figure style="margin:1rem 0"><a href="'+esc(l.split('](../')[1].slice(0,-1))+'" target="_blank" rel="noreferrer"><img style="width:100%;height:auto" src="'+esc(l.split('](../')[1].slice(0,-1))+'" alt="'+esc(l.slice(1,l.indexOf(']')))+'"></a><figcaption>'+md(l)+'</figcaption></figure>':l.startsWith('#')?'<h2>'+md(l.replace(/^#+ /,''))+'</h2>':l.startsWith('|---')?'':l?'<p>'+md(l)+'</p>':'').join('')).join('')+'</article>'
}
let section,key,routeQuery='',dir=false,renderSeq=0
window.combinedArchive=true
window.combinedPhoto=photo
function render(){
 search.close();viewer.close();window.closePhotoSwipe?.();window.closePdfViewer?.();window.closeDocViewer?.()
 const rawHash=location.hash.slice(1),qPos=rawHash.indexOf('?'),hashPath=qPos>=0?rawHash.slice(0,qPos):rawHash
 routeQuery=qPos>=0?rawHash.slice(qPos+1):'';window.routeQuery=routeQuery
 ;[section,key]=hashPath.split('/')
 section=section||'home'
 try{key=key?decodeURIComponent(key):undefined}catch{key=undefined}
 if(family!=='both'&&key&&P[key]&&!inFamily(key)&&['bio','book','tree','whole','universe','fan','relations','ancestors','descendants','desk'].includes(section)){
  location.replace(familyURL('both',location.hash));return
 }
 const needed=routeChunks(section,key).filter(c=>!loadedChunks.has(c))
 if(needed.length){
  const seq=++renderSeq
  main.innerHTML='<section class="wrap block"><p class="hint" role="status">Loading archive records…</p></section>'
  window.ensureChunks(needed).then(()=>{if(seq===renderSeq)render()}).catch(()=>{
   if(seq!==renderSeq)return
   main.innerHTML='<section class="wrap block"><p class="hint" role="alert">Could not load the archive records for this view. Check your connection or sign in again, then retry.</p><div class="actions"><button type="button" class="btn" id="retryChunk">Retry</button>'+href('home','Return home','chip')+'</div></section>'
   const r=$('#retryChunk');if(r)r.onclick=()=>render()
  })
  return
 }
 renderSeq++
 const tab=({home:'home',whole:'tree',universe:'tree',fan:'tree',progress:'tree',bio:'tree',people:'tree',ancestors:'tree',descendants:'tree',journeys:'atlas',year:'timeline',stats:'timeline',records:'timeline',photos:'library',contribute:'discover',book:'discover',ask:'discover',quiz:'discover',cases:'research',desk:'research',questions:'research',source:'research',documents:'library',story:'stories',read:'library',gallery:'library'})[section]||section
 const inMore=moreTabs.some(([k])=>k===tab)
 $('nav').innerHTML=Object.entries(tabs).map(([k,v])=>href(k,v,k==tab?'selected':'')).join('')+
  '<details class="nav-more'+(inMore?' selected':'')+'"><summary>More ▾</summary><div class="nav-drop">'+
  moreTabs.map(([k,v])=>href(k,v,k===tab?'active':'')).join('')+'</div></details>'
 document.title=(tabs[tab]||moreTabs.find(([k])=>k===tab)?.[1]||'Home')+' · Bernitz Family Archive'
 if(section=='home')home()
 else {
  const views={progress:()=>treeNav('progress','lee')+progress().replaceAll('href="evidence/','href="cainer/evidence/').replaceAll('href="#research"','href="#research/Cainer'),source:()=>subNav('research','source')+savedSource(key),desk:()=>subNav('research','desk')+researchDesk(key),questions:()=>subNav('research','questions')+window.questionIndex(),discover,whole:()=>wholeTree(key),universe:()=>familyUniverse(key),fan:()=>window.ancestorFan(key),year:()=>subNav('timeline','year')+familyYear(key),journeys:()=>subNav('atlas','journeys')+familyJourneys(),stats:()=>subNav('timeline','stats')+familyStats(),photos:()=>familyPhotos(key),contribute:()=>familyContribute(key),bio:()=>treeNav('tree',key||getVisitor())+biography(key||getVisitor()),book:()=>familyBook(key||getVisitor()),ask:()=>askArchive(key),quiz:familyQuiz,cases:()=>subNav('research','cases')+detective(key),relations:()=>showRelations(key,location.hash.split('/')[2]),people:()=>treeNav('people',familyRoot)+directoryView(key),records:()=>subNav('timeline','records')+chronology('',key),ancestors:()=>pedigree(key,section),descendants:()=>pedigree(key,section),stories:()=>storyGallery(),story:()=>storyReader(+key),memorial:()=>window.holocaustMemorial(),documents:()=>subNav('research','documents')+window.documentViewer(key),library,read:()=>readingUpdate(key)+reader(key),gallery:()=>gallery(key),research:()=>subNav('research','research')+research(),tree:()=>tree(key),timeline:()=>subNav('timeline','timeline')+chronology(key),atlas:()=>subNav('atlas','atlas')+familyAtlas(key)}
  try{main.innerHTML='<section class="wrap block">'+views[section]()+'</section>'}catch(err){console.error(err); main.innerHTML=href('home','Return to the archive','btn')}
 }
 decorateView();familyNavigation()
 addSavedCopies(main)
 window.scrollTo(0,0)
}
function results(){
 const q=norm(query.value),words=list(q)
 const match=s=>words.every(w=>s.includes(w))
 const hits=all.filter(p=>match(p.index)).sort((a,b)=>Number(b.index.startsWith(q))-Number(a.index.startsWith(q))||a.name.localeCompare(b.name))
 const matches=(!dir&&q)?pages.filter(p=>match(p.index??=norm(pageText(p)+' '+p.images.map(i=>media[i][0]+' '+(reviews[i]||'')+' '+(ocr[i]||'')).join(' ')))):[]
 if(dir==='visitor'){
  const cur=key&&P[key]&&key!==getVisitor()?'<p style="margin:8px 0 14px"><button class="btn" data-pick-visitor-id="'+esc(key)+'">Start from '+esc(P[key].name)+'</button></p>':''
  const pickBtn=p=>'<button class="node" data-pick-visitor-id="'+esc(p.id)+'">'+(portraits[p.id]?thumb(portraits[p.id]+'.jpg'):'<i>'+esc(p.name.split(' ').map(x=>x[0]).slice(0,2).join(''))+'</i>')+'<span>'+esc(p.name)+'<small>'+esc(p.birth.slice(0,4)||'Select as starting person')+'</small></span></button>'
  $('#results').innerHTML='<p class="hint" style="margin:6px 0 10px">Choose who to start from. Relationships across the archive will be shown relative to this person.</p>'+cur+small(hits.length+' people')+'<div class="hits">'+hits.slice(0,q?hits.length:12).map(pickBtn).join('')+'</div>'
  return
 }
 $('#results').innerHTML=searchExtras(words)+small(hits.length+' relatives')+'<div class="hits">'+hits.slice(0,q||dir?hits.length:8).map(p=>node(p.id)).join('')+'</div>'+(!dir&&q?small(matches.length+' book & document matches'+(!loadedChunks.has('books')?' · loading books…':''))+matches.map(p=>{
 let t=p.text+' '+p.images.map(i=>(reviews[i]||'')+' '+(ocr[i]||'')).join(' '),idx=t.toLowerCase().indexOf(words[0])
 return href('read/'+p.id,'<b>'+books[p.id[0]]+' · '+label(p)+'</b><br>'+esc(idx<0?preview(p):t.slice(Math.max(0,idx-40),idx+100)),'result')
 }).join(''):'')
}
function find(s='',directory=false){dir=directory;query.value=s;query.placeholder=dir==='visitor'?'Choose a starting person…':dir?'Switch to another person…':'Search names, places or passages…';results();search.showModal();query.focus();if(!dir){const missing=['books','ocr','research'].filter(c=>!loadedChunks.has(c));if(missing.length)window.ensureChunks(missing).then(()=>{if(search.open)results()}).catch(()=>{})}}
$('#find').onclick=()=>find()
query.oninput=results
document.addEventListener('click',e=>{
 if(!e.target.closest('details.nav-more,details.sub-more,details.more-tools'))document.querySelectorAll('details.nav-more[open],details.sub-more[open],details.more-tools[open]').forEach(el=>el.open=false)
 let b=e.target.closest('button,a')
 if(e.target==search||e.target==viewer)e.target.close()
 if(!b)return
 let d=b.dataset
 if(b.tagName=='A'){const rawHref=b.getAttribute('href')||'';if(!b.hasAttribute('download')&&!b.hasAttribute('data-pdf-raw')&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.button===0&&/\.pdf(?:$|[?#])/i.test(rawHref)&&!/^https?:/i.test(rawHref)&&window.openPdfViewer){e.preventDefault();window.openPdfViewer(rawHref,b.textContent.trim()||b.getAttribute('aria-label')||'Document');return}search.close();viewer.close();document.querySelectorAll('details.nav-more[open],details.sub-more[open],details.more-tools[open]').forEach(el=>el.open=false)}
 if('close' in d)b.closest('dialog').close()
 if(d.photo){
  if(window.openPhotoSwipe){window.openPhotoSwipe(d.photo,b).then(ok=>{if(!ok&&window.openPhotoFallback)window.openPhotoFallback(d.photo)})}
  else if(window.openPhotoFallback){window.openPhotoFallback(d.photo)}
 }
 if(d.step){slide=(slide+Number(d.step)+slides.length)%slides.length;showSlide()}
 if('directory'in d)find('',true)
 if('pickVisitor'in d)find('','visitor')
 if(d.pickVisitorId){setVisitor(d.pickVisitorId);target=d.pickVisitorId;search.close();render()}
 if('look'in d)find(d.look)
})
viewer.addEventListener('click',e=>{if(e.target.tagName=='IMG')e.target.classList.toggle('larger')})
document.addEventListener('change',e=>{
 if(e.target.id=='jump')location.hash='read/'+e.target.value
 if(e.target.id=='target'){target=e.target.value;updateRelationLink();$('#path').innerHTML=route(key||familyRoot,target)+common(key||familyRoot,target)}
})
document.addEventListener('keydown',e=>{if(e.key=='/'&&!e.target.closest('input,textarea,select,[contenteditable]')&&!search.open&&!viewer.open){e.preventDefault();find()}})
window.onhashchange=render
render()

// Each branch retains its own path, even if a person occurs elsewhere in the pedigree.
function ancestors(k,path=[],found=new Map()){
 if(path.includes(k))return found
 const here=[...path,k]
 if(!found.has(k)||found.get(k).length>here.length)found.set(k,here)
 for(const p of P[k].parents)ancestors(p,here,found)
 return found
}
function common(a,b){
 if(a==b)return ''
 const x=ancestors(a),y=ancestors(b)
 const shared=[...x.keys()].filter(k=>y.has(k))
 const roots=shared.filter(k=>!shared.some(h=>h!=k&&ancestors(h).has(k)))
 if(!roots.length)return ''
 return '<div class="common">'+small('Shared ancestry')+roots.map(k=>'<details '+(roots[0]==k?'open':'')+'><summary>'+esc(P[k].name)+'</summary><div class="lineages">'+[x,y].map(m=>'<div>'+m.get(k).map(person).join('<br>↑<br>')+'</div>').join('')+'</div></details>').join('')+'</div>'
}
function lineage(k,down=false){
 const next=P[k][down?'children':'parents']
 return '<li>'+node(k)+(next.length?'<ul>'+next.map(a=>lineage(a,down)).join('')+'</ul>':'')+'</li>'
}
function pedigree(k,mode){
 const down=mode=='descendants'
 return treeNav(mode,k)+heading('Family tree · '+mode,P[k].name)+'<div class="actions">'+href('tree/'+k,'← Profile & family','btn')+href((down?'ancestors/':'descendants/')+k,down?'Show ancestors':'Show descendants','btn')+href('whole/'+k,'Whole tree','btn')+'</div><p class="hint">Scroll through the branches. Select any person to open their record. Dates below names are birth years. A question mark flags an identification or family link to review.</p><div class="ped" tabindex="0"><ul>'+lineage(k,down)+'</ul></div>'
}


function vital(mode){
 const groups=all.flatMap(p=>['birth','death'].filter(f=>p[f]&&(mode=='both'||mode==f)).map(f=>[p[f],f,p]))
 groups.sort((a,b)=>a[0].localeCompare(b[0]))
 return heading('Family timeline',groups.length+' dated records','Select a name for the family record and its sources. Partial dates retain their original precision.')+timeFilters(mode)+'<div class="vitals">'+groups.map(([d,f,p])=>href('tree/'+p.id,'<time>'+date(d)+'</time><span>'+f+'</span><strong>'+esc(p.name)+'</strong>')).join('')+'</div>'
}
function timeFilters(mode){
 return '<div class="chips">'+[['','Selected events'],['birth','Births'],['death','Deaths'],['both','Births & deaths']].map(([k,v])=>href(k?'records/'+k:'timeline',v,'chip '+(mode==k?'active':''))).join('')+'</div>'
}
