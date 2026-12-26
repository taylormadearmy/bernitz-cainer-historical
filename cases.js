function gordonComparison(){
 const person=(id,label)=>href('bio/'+id,label,'chip')
 return '<section class="gordon-lines" aria-label="Comparison of the two Gilbert sisters’ families">'+
  '<h3>Follow the two sisters</h3><p>Start with Minnie and Rose. Each row moves forward one generation.</p>'+
  '<div class="gordon-row">'+person('minnieg','Minnie Gilbert')+person('rosegil','Rose Gilbert')+'</div>'+
  '<details><summary>Show the proposed Gordon line</summary>'+
  '<p>Dashed boxes show where the evidence is incomplete. These links are excluded from the tree.</p>'+
  '<div class="gordon-row"><span>'+person('selwync','Selwyn')+' '+person('geoffc','Geoff')+'</span><span class="gordon-possible">Ruth D Gordon<br><small>Possible daughter of Rose</small></span></div>'+
  '<div class="gordon-row">'+person('lee','Lee · Geoff’s daughter')+'<span class="gordon-possible">Paul Seidman<br><small>Possible son of Ruth</small></span></div>'+
  '<div class="gordon-row">'+person('sydney','Sydney · Lee’s daughter')+'<small>One generation below Paul</small></div>'+
  '<p>If both links hold, Selwyn and Ruth were first cousins. Paul would be Selwyn’s first cousin once removed and Lee’s second cousin. That would make Sydney his second cousin once removed.</p>'+
  '</details>'+href('relations/rosegil/sydney','See Rose’s recorded relationship to Sydney','link')+'</section>'
}
function detective(selected){
 const files=[
 ['gordon','Was Ruth Gordon the daughter of Rose Gilbert?','Two links to check','rosegil hugogor minnieg','Cainer','Ruth D Gordon married Michael Seidman in Manchester in 1964. A 1942 birth for Ruth D Gordon gives Gilbert as the mother’s surname. A later birth for Paul Seidman gives Gordon.','The birth indexes supply surnames. Neither identifies both parents by name.','Check the fathers in Heaton Park 530/5/25 and look for a family record connecting Paul to the couple.'],
 ['schoontje','Was Schoontje Meijer also Schoontje Frank?','Strong evidence','sch jonas nlMG nlReG nlFrank nlBetje','Dutch-registers','Mozes’s second marriage gives both names and identifies his first wife. Rebekka’s records independently connect the names.','The birth town and father’s second name vary in the indexes.','Check the Lommel register for June 1800.'],
 ['anne','Where did Anne mention Rosel and Paul?','Three diary dates','rosel wronker grete','Anne-diaries','Anne mentions Paul twice in her birthday entry. The October reports concern both of them.','The October 1942 reports cannot describe the July 1943 deportation.','Compare the October manuscripts and the separate story from 1943.'],
 ['jonas','When was Jonas Goudsmit born?','Estimate revised','jonas sch eva nlSG nlEM','Dutch-registers','The death index gives age 77 on 18 February 1817 and names both parents.','That puts his birth around 1739 or 1740 if the age is accurate.','Look for an earlier record naming Jonas and his father Samuel.'],
 ['cohen','Where did Eliazar and Eva marry?','Marriage located','eliazer eva nlJC nlSN nlJN','Dutch-registers','The 1820 index names Oud-Beijerland. The 1840 remarriage identifies Eva as the previous wife.','Schiedam appears as a residence in the later record.','Check the marriage supplements for the original Klundert birth extract.'],
 ['mother','Who was Scholem Alexander’s mother?','Disputed','alexsh abr2 mar','Courland-review','The University of Latvia names Johanna. Charles records Marianne as Abram’s wife.','A widow and co-heir need not be mother and son.','Check the 1879 Hasenpoth birth entry and 1912 inheritance papers.'],
 ['cissie','Which Cissie married in Grimsby?','Bride unidentified','levCisG levCis levIsrael levLouis','Cohen-crossing','Two cousins had the same name. West Leeds registered Cissie Levinstein in 1905 and Cissie S Levinstein in 1911. The younger cousin’s family later used Lewin in Grimsby.','Cissie Lewin and Moses C Pinkowitz appear together in the 1952 Grimsby marriage index. The bride’s father and age are missing from the index.','Look for a marriage entry or wedding notice naming Israel Lewin, fish merchant, or giving the family address at 346 Cleethorpes Road.'],
 ['blackburn','Who married Leah Price in Blackburn?','Three spellings','leahprice josephgil','British-review','The synagogue authorisation gives Joe Eilbey and 23 August 1914. Civil indexes give Gilberg and Gibberg.','An authorisation gives an intended wedding. The groom?s identity remains open.','Check the original entry H1/1/26 for fathers, occupations and witnesses.'],
 ['wallach','Was Jacob the Boyertown horse dealer?','Conflicting records','we1','Wallach-America','The 1855 list names Schwarzenborn and Pennsylvania. The 1880 household includes nephew Max Rosenberg.','The 1880 birthplace differs from Schwarzenborn and the 1900 census records Pennsylvania.','Check certificate 66405 for Feist Wallach and Marianne Goldschmidt. Compare probate heirs and the Easton burial date.'],
 ['lena','Who was Lena Levy?','Strong lead','abLena abBar abSol abDob','Investigation-log','Charles names Barney’s sister Lena in A16. The 1963 case names Barnet Abelman and Lena Levy born Abelman.','The case title does not establish kinship. Two West Park burials lack maiden names.','Check both Pretoria estates for a married daughter, addresses and heirs.'],
 ['stage','Which son was older?','Conflicting records','sid laz reina','Cohen-performance-leads','Charles describes Sid as eldest. The theatre encyclopaedia dates Maurice to 1911 and Sid to 1913.','The stage reviews establish the performers’ names and whereabouts, not the birth order.','Find Maurice’s birth registration and the parents’ 1922 divorce file.'],
 ['rosel','When did Rosel reach Amsterdam?','Documented correction','rosel grete','German-followup','Charles placed her move after November 1938. The Amsterdam evidence puts her there in 1933.','Residence dates do not establish where she met Paul.','Keep the first meeting separate from the evidence of residence.'],
 ['goldman','Which Goldman household connects to Leeds?','Working hypothesis','harrisg doragold chasg','Cainer','The Leeds registers and census entries place Harris and Dora with their children.','A matching name alone cannot close the 1906 marriage link.','Compare the marriage certificate with the father’s occupation and witnesses.'],
 ['courland','Can we place Taube?','Open question','tevber taubit','Teve-Tauba','The family records contain multiple similar names.','Candidate parents remain separate from documented ancestors.','Compare fathers, household numbers, ages and places on the original records.'],
 ['frank','Were Caroline and Betty sisters?','Open question','ngCar','Five-lines','Both marriage entries name Moses Frank.','Caroline Katz and Zerline Katz may denote one person or different women.','Check the original birth records and the 1832 surname change.']]
 const questions=[]
 for(const p of pages){
  const text=(p.text||pageText(p)||'').replace(/\s+/g,' ')
  for(const m of text.matchAll(/[^.!?]+(?:[?]|[.!]|$)/g)){
   const s=m[0].trim()
   if(s.length>=16&&(/\?$/.test(s)||/\b(unknown|unsure|unclear|unconfirmed|unidentified|possibly|presumably|I wonder|do not know|not known|unable to|could not|may have|might have|no record|uncertain|not clear)\b/i.test(s)))questions.push({p,s})
  }
 }
 const chosen=files.find(x=>x[0]===selected)
 const card=([id,t,status,ids,book,yes,no,todo])=>'<article class="ds-card">'+small(status)+'<h3>'+href('cases/'+id,esc(t))+'</h3>'+persons(list(ids))+'<p>'+esc(yes)+'</p><p>'+esc(no)+'</p>'+small('Next check')+'<p>'+esc(todo)+'</p>'+href('research/'+book,'Read evidence ↗','link')+'<details><summary>My research notes</summary><textarea style="width:100%;font:inherit" rows="4" aria-label="Private notes" data-case-note="'+id+'"></textarea><small>Local to this browser</small></details></article>'
 queueMicrotask(()=>{
  for(const note of document.querySelectorAll('[data-case-note]')){
   const key='bernitz.case.'+note.dataset.caseNote
   try{note.value=localStorage.getItem(key)||''}catch{}
   note.oninput=()=>{
    try{localStorage.setItem(key,note.value);note.nextElementSibling.textContent='Saved on this device'}
    catch{note.nextElementSibling.textContent='Storage unavailable. Copy your note before leaving.'}
   }
  }
  const field=$('#issueFilter'),book=$('#issueBook'),more=$('#issueMore')
  let limit=20
  function draw(){
   const words=list(norm(field.value))
   const hits=questions.filter(({p,s})=>(!book.value||p.id[0]===book.value)&&words.every(w=>norm(s).includes(w)))
   $('#issueCount').textContent=hits.length+' possible passages'
   $('#issueList').innerHTML=hits.slice(0,limit).map(({p,s})=>href('read/'+p.id,small(books[p.id[0]]+' · '+esc(label(p)))+esc(s),'result')).join('')
   more.hidden=limit>=hits.length
  }
  field.oninput=book.onchange=()=>{limit=20;draw()}
  more.onclick=()=>{limit+=20;draw()}
  draw()
 })
 return heading('Research desk','Family investigations','Compare what the books say with later evidence. A candidate stays outside the family links until supported.')+
 '<div class="chips">'+href('cases','All cases','chip')+files.map(c=>href('cases/'+c[0],esc(P[list(c[3])[0]].name),'chip')).join('')+'</div><div class="ds-cases">'+(chosen?[chosen]:files).map(card).join('')+(chosen?.[0]==='gordon'?gordonComparison():'')+'</div>'+
 '<h2 class="ds-title">Questions in the books</h2><a class="link" href="research/Profile-checks.csv" download>Current profile checks (CSV)</a> · <a class="link" download href="research/Book-contexts.csv">83 names in context (CSV)</a> · <a class="link" href="research/Original-profile-review.csv" download>Original 570 profiles (CSV)</a> · <a class="link" href="research/Book-questions.csv" download>Book passages grouped by wording (CSV)</a><p>Automatic text matches across the editions. Some are rhetorical, duplicated or answered elsewhere. Image-only handwriting needs manual review.</p><div class="ds-bar"><input id="issueFilter" aria-label="Filter passages" placeholder="Surname or phrase"><select id="issueBook" aria-label="Book"><option value="">All books</option>'+Object.entries(books).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select><output id="issueCount"></output></div><div id="issueList"></div><button class="btn" id="issueMore">More passages</button>'
}
