const cainerCollection=(()=>{
const slides=[
 ['ev:Kanner-Solomon-1912.png','Solomon Kanner’s 1912 Blackley headstone (Shlomo bar Moshe Yisrael)','story/2'],
 ['ev:Cainer-Gazette-1940-09.png','Leon and Sonny Kanner’s Prestwich deeds poll, 17 September 1940','story/0'],
 ['ev:Kaminsky-Gazette-1944-1945.png','L/Cpl Maurice Kaminsky MM — London Gazette notices, 1944–1945','story/1'],
 ['ev:Cainer-Probate-1954-1965.png','National Probate Calendar entries for Lillian (1954) and Rosa Cainer (1965)','story/0']
]

const stories=[
 ['Two deeds poll in Prestwich','ev:Cainer-Gazette-1940-09.png','1901 – 1940','Cainer · Kanner','lee geoffc louisc jackc mauricec fayec maryk bessiek estherk solk leahk mosheik minnieg','LG40A LG40B BMD LBMD PR54 PR65 PR70 PR83 PR85 JOWK GMPM GENIC',
 'Starting from Lee Cainer’s birth in Salford on 27 November 1975, civil indexes step cleanly back through her parents Geoffrey Cainer and Carole Simone Goldman to her grandfather, Louis Cainer. His 1969 death entry supplies an exact date of birth, 28 April 1906 — yet no Cainer was born in England that year.',
 'The answer lies in two consecutive notices printed in The London Gazette on 16 August 1940. Through the same Manchester solicitors, Linder, Myers & Pariser, two mantle manufacturers living in Prestwich gave twenty-one days’ notice of their intent to change their names. Leon Kanner of 33 Windsor Road became Louis Cainer; Sonny Kanner of 7 Woodhill Grove became Jack Cainer.',
 'A month later, on 17 September 1940, notices 003 and 004 appeared side by side recording both deeds poll, executed on 10 September and enrolled together at the Supreme Court on 12 September. Automated indexes misread the first August notice as Gainer, but the printed scans clearly show Cainer in both months.',
 'Reopening the local Cheetham and Broughton birth registers under Kanner brings the whole household into view: Moses Israel (Maurice), Fanny (Faye), Leon (Louis) and Sonny (Jack), alongside older sisters Mary (m. Kaminsky 1912), Bessie and Esther (m. Isaac Tenenbaum/Tennant at Southport Synagogue 1924). Probate records for Lillian (1954), Rosa (1965), Faye Stoller (1970), Jack (1982) and Maurice (1985) confirm the brothers’ shared Prestwich outerwear trade. Three generations married at Manchester’s New Synagogue and Beth Hamedrash, confirming Lee’s family is entirely distinct from the Leeds Cainers who settled in Yorkshire from 1881.'],

 ['Two cousins in uniform','ev:Kaminsky-Gazette-1944-1945.png','1944 – 1973','Cainer · Kaminsky','maurkam maryk abekam solkam jeankam selwync louisc minnieg geoffc','LG44 LG45 JC73 BMD WIG',
 'Mary Kanner married Abraham Kaminsky at Manchester’s New Synagogue and Beth Hamedrash in early 1912. Their firstborn son, Solomon, named months after Solomon Kanner’s death in July 1912, died aged five in 1918. Their youngest son, Maurice Kaminsky, was born in Salford in the first quarter of 1924.',
 'Serving as a fluent German-speaking scout in ‘X’ Company of the 8th Battalion, The Argyll and Sutherland Highlanders in the Gothic Line and Santerno Valley sector of Italy, Maurice won the Military Medal. Battalion accounts record him going forward with Corporal George to reconnoitre a farm at the foot of a ridge, questioning a wounded German soldier on the track moments before a concealed enemy patrol opened fire at five yards’ range.',
 'The London Gazette published his Military Medal on 26 October 1944 — listing his home as Salford 7 and misspelling his name as Kaminskay. Two days later, on 28 October 1944, he was killed in action aged twenty and buried at Santerno Valley War Cemetery, Italy. Five months later, on 5 April 1945, a Gazette supplement corrected his rank and surname to Lance-Corporal Maurice Kaminsky.',
 'Nearly thirty years later, in October 1973, his cousin Selwyn Cainer — Louis and Minnie’s youngest son, born in Radcliffe/Heywood in 1952 — was serving as a lone soldier in Haifa when the Yom Kippur War broke out. In a Jewish Chronicle 50th-anniversary account, Selwyn recalled taping handwritten firing steps onto cardboard inside his tank before deploying to the Sinai, and how future Prime Minister Ehud Barak helped connect a phone call to his mother back in Manchester.'],

 ['From Romania to Blackley Cemetery','ev:Kanner-Solomon-1912.png','1864 – 1938','Kanner · Gross · Gilbert','mosheik solk leahk maryk bessiek estherk mauricec fayec louisc jackc minnieg','JOWK GMPM LBMD BMD GENIC JGROM US49356 US75234',
 'For decades the generation above Solomon Kanner was unknown. A headstone photograph from Blackley Jewish Cemetery (Section 4) in Manchester now supplies both his exact date of death and his father’s name: Solomon Kanner died on 30 July 1912 (15 Av 5672) aged 48, deeply mourned by his wife, children and sister. The Hebrew line above the English inscription reads שלומא ב״ר משה ישראל — Shlomo bar Moshe Yisrael, Solomon son of Moses Israel.',
 'That single patronymic extends the paternal Cainer line back to Moses Israel Kanner (born about the 1830s–40s) and immediately explains why Solomon and Leah named their first English-born son Moses Israel Kanner in Cheetham on 31 August 1901. The local LancashireBMD birth registers for Moses Israel (1901) and Fanny (1903) preserve their mother’s maiden surname: Leah Gross.',
 'Greater Manchester Police Museum WWI Alien Registration cards list the three foreign-born women of the household under consecutive numbers — Leah (Box 3 No 4/957), Bessie (4/958) and Esther (4/959), alongside son-in-law Abraham Kaminsky (Box 2 No 1/1388). An independent Geni Cainer family tree records Solomon (c. 1865) and his eldest daughters Mary (1889), Bessie and Esther as born in Romania, with daughter Sonia (Simmy) born in Germany around 1899 during the Romanian Jewish migration to Manchester.',
 'When Esther married Isaac in Southport in 1924, the civil index called her Kanner. A closely matching synagogue authorisation calls her Caner. Both spellings appear a generation earlier in Botoșani, where the birth index lists Amalia Kanner in 1889, Pese Caner in 1890 and Estera Kanner in 1892. They may be the girls the family knew as Mary, Bessie and Esther.',
 'That Romanian community thread runs through the next generation as well: Louis Cainer’s wife Minnie Gilbert (1918–2011, mother Price) belonged to a Salford family whose sister Rose married Hugo Gordon in 1939 at Kersal’s North Salford and Beth Hamedrash — formerly the Romanian — Synagogue.'],

 ['From Virbalis to Leeds and Salford','virbalis-map.svg','1820 – 1994','Goldman · Taylor','caroleg marksg rebc chasg ettyt josephg rebg1910 dang dorag harrisg doragold yeshg simong sarahg rebpg isaacp abramt rebtay rachtay','FC71G FC91G FC91S LJDB LJSP JCRD JCRP JCRN JCRR JCRM JGLC YBMD BMD JGLIT',
 'Lee Cainer’s mother, Carole Simone Goldman (born 6 July 1947), leads through her father Mark Sydney Goldman (born Leeds, 24 March 1912; died Tameside, 1994) to Charles Goldman and Etty Taylor, who married in Leeds in the last quarter of 1906 and later moved to Salford and Cheetham. Our 1911 Leeds census notes place Charlie (25, tailor’s machinist) and Hetty (21) at 78 Queens Place with young children Joseph Abraham (3) and Rebecca (1, identity under review), alongside Hetty’s widowed mother Rebecca Taylor (43, born Russia) and siblings Simon and Rose.',
 'In 1891 tailor Abram Taylor lived at 22 Cannon Street with his wife Rebecca, his mother Rachel and children Simon G and Betsy. The ages fit the later family, but we still need to establish whether Betsy grew up to be known as Etty. Another Etty Taylor, from 13 Gower Street, married Harry Liberman Lees in 1923.',
 'On the Goldman side, Charles may be the Charlie listed in 1891 at 77 Byron Street. His proposed parents are slipper maker Harris Goldman (c. 1850–1889) and Dora (c. 1851–1922) of Myrtle Street, Gower Street and Byron Street. Four Leeds cemetery headstones recover both Hebrew patronymics: Harris was Yerachmiel (ירחמיאל), and Dora was Dvorah bat Yeshayah (דבורה בת ישעיה), naming her father Yeshayah (c. 1820s, Russian Poland).',
 'If that identification holds, the family goes back another generation. In 1881 Harris’s parents Simon Goldman (c. 1820–1894) and Sarah (c. 1824–1899) shared 17 Gower Street with the family; by 1891 they lived at 26 St Alban Street with daughter Rebecca Priceman, whose 1911 Census gives her birthplace as Perbolof — Virbalis (Wierzbołów), Suwałki Governorate, Russian Poland (now Lithuania), just eighteen kilometres from her husband Isaac Priceman’s birthplace of Vištytis.'],
 ['Seven sewing machines','ev:Neiman-Probate-Will-1871.png','1871','Niman · Leeds','ljd210x0 ljd210xH marni ljd210x5 ljd210x10','NIM F00000210',
 'In the first days of January 1871, a Leeds tailor made provision for eight children. His name appears as Levy Neiman in the papers. His son Marks would later marry Fanny Zeavioski. Fanny’s sister Sarah married Bernard Ginsberg, bringing this story into the wider family.',
 'The workshop was in Old Infirmary Yard, off Kirkgate. Levy wanted it let with the fixtures and all seven sewing machines. He asked the trustees to sell household goods at auction and invest the proceeds for the children. Each child was to receive an equal share at twenty-one.',
 'One object had its own instructions. A scroll was to stay in the Leeds synagogue until his only surviving daughter Rachel married. It was to form part of her dowry.',
 'The grant calls Levy a widower. On 29 April 1871 the Wakefield registry entrusted the estate to the children’s uncle Abraham Neiman. The papers give a date of death of 7 January, after the will was made. The dates in December found in later accounts would put his death before the will.'],
 ['The raincoat makers of Knowsley Street','ev:Goldrayne-Gazette-1965-11503.png','1965 – 1994','Goldman · Manchester','rebc cyrilgold haroldgold melvyngold','LG68G',
 'Geoff remembered a father and son making leather garments in Ancoats, with Harold running another business in the building. The printed notices tell a related story about raincoats. The connection between the two workshops remains an open question.',
 'At 18–22 Knowsley Street the family traded as C. Goldman & Co. and Goldrayne Garments. An address helps identify the family behind the names. The notices place Rebecca, Cyril and Melvyn at 114 Albert Avenue, Prestwich, the street Geoff remembered. Harold was listed at Cuckoo Lane in Whitefield.',
 'The notices changed as the case developed. The court dismissed the petition against Melvyn on 13 December 1965 because he had been under twenty-one when the debt arose. The subsequent order named Rebecca, Cyril and Harold.',
 'The final pages date from 1994. They describe payments in the old case. They tell us nothing about how long sewing machines kept running in Knowsley Street. A garment label, invoice or photograph of the entrance could help identify the Ancoats factory.']

]

const events=[
 ['1871-01-07','Leeds',-1.55,53.8,'Levy Neiman dies in Leeds, according to the later grant. His will provides for eight children.','ljd210x0 marni ljd210x5','NIM','niman'],
 ['1871-04-29','Wakefield',-1.50,53.68,'The registry grants administration of Levy’s estate to the children’s uncle Abraham.','ljd210x0 marni ljd210x5','NIM','niman'],
 ['1941-06-13','Leeds',-1.55,53.80,'Birth of Marilyn Raskin, daughter of Raymond Raskin and Lily Goldman.','marrask rayrask lilydg','LJ5056','gaethe'],
 ['1961-06-14','Leeds',-1.55,53.80,'Marilyn and Mervin marry at the New Synagogue. The marriage book identifies his father Julius as a tailor.','marrask mervgae julgae','LJ5056','gaethe'],
 ['2008-03-02','Metairie',-90.16,29.98,'Mervin dies in Louisiana. His burial is recorded at Gates of Prayer in New Orleans.','mervgae','F1750','gaethe'],
 ['2018-02-22','Metairie',-90.16,29.98,'Marilyn dies in Metairie. Her memorial names sons Stuart and Philip.','marrask stugae philgae','CCJN','gaethe'],
 ['1850','Daugavpils',26.53,55.87,'Barnard Ginsburg was born around this time in Dvinsk, now Daugavpils. His daughter Sarah later married Solomon Galovitch.','cx6116x0 cx6115x1','F00006116','hill'],
 ['1867-04-03','Minsk',27.56,53.90,'Birth of Wolfe Sielk, later father of Hilda Sielk.','cx13604x0 hilsie','F00013604','sielk'],
 ['1871','Disna',28.22,55.57,'Approximate birthplace and year recorded for Solomon Galovitch, later Hilovitch.','cx6115x0','F00006115','hill'],
 ['1893-03-03','Leeds',-1.55,53.80,'Hilda Sielk is born in Leeds. She later marries Abraham Goldberg.','hilsie lj7000i4','F00013604','sielk'],
 ['1898-12-20','Leeds',-1.55,53.80,'Solomon Galovitch and Sarah Ginsburg marry at Belgrave Street Synagogue.','cx6115x0 cx6115x1','F00006115','hill'],
 ['1902-06-26','London',-0.06,51.52,'Joseph Harris Abrahams marries Flora Tower at the East London Synagogue in Mile End.','cx15332x0 cx15332x1','F00015332','abrahams'],
 ['1904','Johannesburg',28.05,-26.20,'The family sheet places the births of Hyman and Conrad Abrahams here around 1904 and 1905.','cx15332x3 cx15332x4','F00015332','abrahams'],
 ['1907','London',-0.06,51.52,'Phillip Lionel Abrahams is recorded as born in London around 1907.','cx15332x5','F00015332','abrahams'],
 ['1909-03-06','Leeds',-1.55,53.80,'Alexander Abrahams is born in Leeds. In 1951 he marries Doris Simon, born Goldman.','alexabr dorgould','F00015332','abrahams'],
 ['1914','Blackburn',-2.48,53.75,'Joseph Gilberg and Leah Price marry at Blackburn Hebrew Congregation. Their identification as Minnie’s parents is provisional.','josephgil leahprice','LBMD','gilbert'],
 ['1918','Salford',-2.29,53.49,'Minnie Gilbert’s birth is registered with mother’s maiden name Price.','minnieg leahprice','BMD','gilbert'],
 ['1938-12-29','Manchester',-2.24,53.48,'The family sheet records Barnard Ginsburg’s death at the Jewish old people’s home and burial at Blackley.','cx6116x0','F00006116','hill'],
 ['1945-12-26','Coatbridge',-4.03,55.86,'Solomon dies in Coatbridge. He is buried at Glenduffhill in Glasgow.','cx6115x0','F00006115','hill'],
 ['1950-09-16','Leeds',-1.55,53.80,'Wolfe Sielk dies in Leeds.','cx13604x0','F00013604','sielk'],
 ['1951-08-23','Glasgow',-4.25,55.86,'Sarah Ginsburg dies in Glasgow and is buried at Glenduffhill.','cx6115x1','F00006115','hill'],
 ['1968-12-24','Manchester',-2.24,53.48,'A Gazette notice connects Becky, Cyril and Harold to Goldrayne Garments in Knowsley Street.','rebc cyrilgold haroldgold','LG68G','cohen'],
 ['1856','Virbalis',22.82,54.63,'Birth of Rebecca Goldman in Perbolof (Virbalis / Wierzbołów), Suwałki Governorate, Russian Poland (now Lithuania), daughter of Simon and Sarah Goldman','rebpg simong sarahg','LJSP'],
 ['1864','Romania',27.58,47.16,'Approximate birth of Solomon Kanner (Shlomo bar Moshe Yisrael), born in Romania according to the Geni Cainer tree and aged 48 on his 1912 Blackley headstone','solk mosheik','JOWK'],
 ['1871-04-02','Leeds',-1.55,53.80,'Harris (Yerachmiel) Goldman (slipper maker, born Russian Poland) and Dora (Dvorah bat Yeshayah) live at 17 Myrtle Street with baby Morris','harrisg doragold morisg','FC71G'],
 ['1881-04-03','Leeds',-1.55,53.80,'Three generations of Goldmans share 17 Gower Street: Simon (60) and Sarah (56), Harris (30) and Dora, and six Leeds-born children','simong sarahg harrisg doragold morisg rachg ettieg maryg','LJDB'],
 ['1886','Leeds',-1.55,53.80,'One of two Charlie Goldman births is registered in Leeds West. The identification with Etty’s husband remains provisional.','chasg harrisg doragold','YBMD'],
 ['1889','Leeds',-1.55,53.80,'Death of Harris (Yerachmiel) Goldman, aged 39, in Leeds West','harrisg','YBMD'],
 ['1889-12-16','Romania',27.58,47.16,'Birth of Mary Kanner (exact date from 1972 Salford death index; born in Romania before the family reached Manchester)','maryk solk leahk','BMD'],
 ['1891-04-05','Leeds',-1.55,53.80,'Widowed grocer Dora Goldman and seven children live at 77 Byron Street; Simon and Sarah Goldman live at 26 St Alban Street with Rebecca Priceman; Abram and Rebecca Taylor live at 22 Cannon Street with mother Rachel (50)','doragold chasg dan1888 simong sarahg rebpg harrisp abramt rebtay rachtay ettyt','FC91G'],
 ['1901-08-31','Prestwich',-2.28,53.53,'Moses Israel Kanner (later Maurice Cainer) is born in Cheetham, sharing a name with his proposed grandfather Moses Israel Kanner (mother Gross)','mauricec solk leahk mosheik','LBMD'],
 ['1903-09-11','Prestwich',-2.28,53.53,'Fanny Kanner (later Faye Cainer / Stoller) is born in Cheetham (mother Gross)','fayec solk leahk','LBMD'],
 ['1906','Leeds',-1.55,53.80,'Charles Goldman marries Etty Taylor at a Leeds Registered Building','chasg ettyt','YBMD'],
 ['1906-04-28','Salford',-2.29,53.49,'Leon Kanner (later Louis Cainer) is born in Broughton, Salford','louisc solk leahk','LBMD'],
 ['1907-06-17','Salford',-2.29,53.49,'Sonny Kanner (later Jack Cainer) is born in Broughton, Salford','jackc solk leahk','LBMD'],
 ['1911-04-02','Leeds',-1.55,53.80,'Charlie Goldman (25) and Hetty (21) are reported at 78 Queens Place with Joseph Abraham (3), Rebecca (1, identity under review), widowed mother-in-law Rebecca Taylor and siblings Simon and Rose','chasg ettyt josephg rebg1910 rebtay simontay rosetay','JGLC'],
 ['1912-03-24','Leeds',-1.55,53.80,'Mark Sydney Goldman is born in Leeds to Charles Goldman and Etty Taylor','marksg chasg ettyt','BMD'],
 ['1912-07-30','Manchester',-2.24,53.48,'Death of Solomon Kanner (Shlomo bar Moshe Yisrael), aged 48; buried Blackley Jewish Cemetery, Section 4','solk mosheik','JOWK'],
 ['1918-10-30','Leeds',-1.55,53.80,'Death of Daniel Goldman (Daniel bar Yerachmiel), aged 30, buried at New Farnley Cemetery; Charles and Etty name their next son Daniel two years later','dan1888 chasg dang','JCRN'],
 ['1922-01-07','Leeds',-1.55,53.80,'Death of Dora Goldman (Dvorah bat Yeshayah), aged 70, buried at Hill Top Cemetery, Leeds','doragold yeshg','JCRD'],
 ['1924','Southport',-3.01,53.65,'Esther Kanner marries Isaac Tenenbaum (later Tennant) at Southport Synagogue','estherk isaacten','LBMD'],
 ['1932','Manchester',-2.24,53.48,'Mark Sydney Goldman marries Rebecca Cohen at Prestwich Registrar Attended','marksg rebc','LBMD'],
 ['1938','Manchester',-2.24,53.48,'Death of Leah (Gross) Kanner, aged 72, in Manchester North West','leahk','LBMD'],
 ['1940-09-10','Prestwich',-2.28,53.53,'Leon and Sonny Kanner execute deeds poll to become Louis and Jack Cainer','louisc jackc','LG40B'],
 ['1943','Salford',-2.29,53.49,'Louis (Leon) Cainer marries Minnie Gilbert in Salford','louisc minnieg','LBMD'],
 ['1944-10-26','Santerno Valley',11.55,44.22,'Military Medal gazetted for Maurice Kaminsky (Salford 7), two days before he is killed in action aged twenty','maurkam maryk abekam','LG44'],
 ['1945-11','Prestwich',-2.28,53.53,'Geoffrey Cainer is born in Radcliffe/Bury (Heywood registration district)','geoffc louisc minnieg','CHRC'],
 ['1947-07-06','Manchester',-2.24,53.48,'Birth of Carole Simone Goldman (mother Cohen), registered in Manchester','caroleg marksg rebc','LBMD'],
 ['1970-01-16','Prestwich',-2.28,53.53,'Death of Faye (Kanner) Stoller at 71 Sheepfoot Lane, Prestwich','fayec markst','PR70'],
 ['1973-10','Haifa',34.99,32.79,'Selwyn Cainer deploys from Haifa to the Sinai as a lone soldier in the Yom Kippur War','selwync','JC73'],
 ['1975-11-27','Salford',-2.29,53.49,'Birth of Lee Cainer, registered in Salford (mother Goldman)','lee geoffc caroleg','BMD']
]
events.sort((a,b)=>a[0].localeCompare(b[0]))

return {stories,events}
})()