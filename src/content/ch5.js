// Rozdział 5: Dziady (jesień) — stary cmentarz, pieczęć duchów
OSTOJA.add({
 looks:{
  ignacy:{skin:'#d8b090',hair:'#d0d0d0',coat:'#2a2a3a',coat2:'#1a1a2a',pants:'#2a2a2a',boots:'#151515',beard:'#d0d0d0',long:1},
  duch:{skin:'#c8d8e8',hair:'#a8b8c8',coat:'#b8c8d8',coat2:'#98a8b8',pants:'#a8b8c8',boots:'#8898a8'}
 },
 items:{
  swieca:{n:'Gromniczna świeca',key:1},
  pylek:{n:'Pyłek ćmy',price:26,icon:{t:'kepa',c:'#d8c8f0'}}
 },
 moves:{
  szept:{n:'Szept',el:'duch',pow:7,daze:.3},trzepot:{n:'Trzepot',el:'powietrze',pow:8},
  pisk:{n:'Upiorny pisk',el:'duch',pow:9,daze:.4},uscisk:{n:'Lodowaty uścisk',el:'duch',pow:13},wycie:{n:'Wycie',el:'mrok',pow:11,acc:.85}
 },
 species:{
  cmawka:{n:'Ćmawka',paint:'szeptucha',el:'duch',hp:26,moves:['szept','trzepot'],likes:'rzodkiewka',yield:'pylek'},
  strzyga:{n:'Strzyga',el:'duch',hp:90,moves:['pisk','uscisk','wycie'],boss:1,glow:1}
 },
 exits:[{map:'village',x:12,y:0,to:'cmentarz',tx:11,ty:14,dir:1}],
 maps:{
  cmentarz:{name:'Stary cmentarz',dark:.25,rows:[
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "T..G..G..G...G..G..TTTTT",
   "T.................g..O.T",
   "T..G..G..G...G..G.gg...T",
   "T................ggg...T",
   "T..G..G..G...G..G......T",
   "T======================T",
   "T..G..G..G...G..G..gg..T",
   "T.........=........ggg.T",
   "T..G..G..G=..G..G......T",
   "Tgg.......=............T",
   "Tggg.G..G.=..G..G......T",
   "T.g.......=............T",
   "TT........=...........TT",
   "TTTTTTTTTT==TTTTTTTTTTTT",
   "TTTTTTTTTTT=TTTTTTTTTTTT"],
   exits:[{x:11,y:15,to:'village',tx:12,ty:1,dir:0}],
   enc:{tile:'g',rate:.12,day:[['cmawka',14,15,1]],night:[['cmawka',15,16,2],['cieniak',15,16,2]]},
   signs:[{x:21,y:2,lines:[['','Pieczęć duchów jest zimna jak lód. Wokół niej trawa nie rośnie.']]},{x:3,y:1,lines:[['','„Tu leży Zbigniew, kowal. Wykuł bramę, której nikt nie otworzył”.']]},{x:6,y:1,lines:[['','„Tu leży Marianna. Śpiewała tak, że ptaki milkły”.']]},{x:9,y:1,lines:[['','„Jan, sołtys. Żył 52 lata, zmarł w 1871 roku”.']]},{x:13,y:1,lines:[['','„Józef, syn Jana. Urodził się, gdy ojciec miał 27 lat”.']]},{x:16,y:1,lines:[['','Nagrobek jest tak stary, że nie da się odczytać imienia.']]}],
   ents:[{id:'strzyga',sprite:'strzyga',x:21,y:4,if:{q:['ch5',5],night:1},touch:[['say',[['','Z mgły wyłania się biała postać z dwiema twarzami: jedna śpi, druga patrzy prosto na ciebie.'],['Guślarz Ignacy','[[Strzyga]]! Ona nie przyszła z zaświatów. Ktoś ją przywołał, żeby rozbiła pieczęć!']]],['battle','strzyga',17]]}]
  }
 },
 npcs:{
  ignacy:{name:'Guślarz Ignacy',look:'ignacy',map:'cmentarz',x:11,y:7,dir:0,talk:[
   {if:{qmin:['ch5',6]},lines:[['Guślarz Ignacy','Duchy odeszły spokojne. Ale ta, której szukasz, nie jest duchem. Pamiętaj o tym.']]},
   {lines:[['Guślarz Ignacy','Świece zapalone, okna zasłonięte. Tak się zaczyna każda dobra noc Dziadów.']]}]},
  duch_marianny:{name:'Duch Marianny',look:'duch',map:'cmentarz',x:6,y:2,dir:0,if:{q:['ch5',2]},talk:[{lines:[['Duch Marianny','...']]}]}
 },
 riddles:{
  staropolskie:{title:'Mowa duchów',type:'choice',prompt:'Duch Marianny mówi starą polszczyzną:\n„Azali wiesz, {g:młodzianie|dziewko}, że niewiasta, co rychło przyszła, rychło i odejdzie?”\nCo znaczy słowo „rychło”?',choices:['szybko, wcześnie','cicho, po kryjomu','późno, nocą','smutno, w żałobie'],answers:['szybko, wcześnie'],hints:['„Rychło” to słowo z bardzo dawnej polszczyzny. Myśl o czasie.','Przeciwieństwem „rychło” jest „późno”.','„Rychło” znaczy szybko, wcześnie.'],learn:'rychło'},
  nagrobki:{title:'Rok na zatartym nagrobku',type:'code',len:4,prompt:'Duch szepcze: „Podaj rok, w którym urodził się Józef, a powiem ci, kto chodzi po moim cmentarzu”.\nPrzeczytaj nagrobki Jana i Józefa w pierwszym rzędzie.',answers:['1846'],hints:['Najpierw policz, w którym roku urodził się Jan.','Jan urodził się w 1871 − 52 = 1819. Józef urodził się 27 lat później.','1819 + 27 = 1846.']},
  lustro:{title:'Lustrzane pismo',type:'text',prompt:'Na pieczęci duchów pojawia się napis, jakby ktoś pisał go palcem po szronie, od tyłu:\nEJYŻ AWAŁSEIW\nPrzeczytaj go normalnie.',answers:['wiesława żyje'],hints:['Czytaj od prawej do lewej.','Pierwsze słowo zaczyna się od W.','WIESŁAWA ŻYJE.']}
 },
 gloss:{
  dziady:'dawny obrzęd, w którym wspomina się zmarłych i karmi ich dusze',
  'guślarz':'człowiek, który prowadzi obrzęd Dziadów i rozmawia z duchami',
  'rychło':'staropolskie: szybko, wcześnie',
  azali:'staropolskie: czy (słowo pytające)',
  niewiasta:'staropolskie: kobieta',
  strzyga:'w dawnych wierzeniach upiór z dwiema duszami, który wychodzi nocą',
  'gromnica':'gruba świeca, którą dawniej zapalano w czasie burzy i przy umierających',
  'zaświaty':'świat, do którego według wierzeń trafiają dusze zmarłych'
 },
 quests:{
  ch5:{title:'Rozdział 5: Dziady',after:'ch4',auto:1,
   onStart:[['season',2],['tile','village',12,0,'='],['tile','village',12,1,'.'],['say',[['','Przyszła jesień. Liście opadły, a nad borem wisi mgła, która nie znika nawet w południe.'],['Żarek','Dziś [[Dziady|dziady]]. Noc, kiedy umarli wracają, żeby zjeść i posłuchać. Guślarz z cmentarza za wsią zaprasza wszystkie duchy.'],['Żarek','Jeśli Radomir mówił prawdę i Wiesława jest po drugiej stronie, duchy mogą coś wiedzieć. Cmentarz jest na północ od wsi.']]]],
   steps:[
   {text:'Idź na stary cmentarz (północ wsi)',on:{enter:'cmentarz'},do:[['say',[['','Na cmentarzu palą się świece. Pośrodku stoi stary człowiek w czarnym płaszczu i mamrocze modlitwy.']]]]},
   {text:'Porozmawiaj z guślarzem Ignacym',on:{talk:'ignacy'},do:[
    ['say',[['Guślarz Ignacy','Krew Wiesławy. Spodziewałem się ciebie. Duchy dziś są niespokojne, bo ktoś ruszył pieczęć za cmentarzem.'],['Guślarz Ignacy','Weź tę [[gromnicę|gromnica]]. Z nią zobaczysz tych, co odeszli. Zacznij od Marianny, śpiewaczki. Ona zawsze wiedziała najwięcej.']]],
    ['give','swieca',1]]},
   {text:'Wysłuchaj ducha Marianny (pierwszy rząd grobów)',on:{talk:'duch_marianny'},do:[
    ['say',[['','Przy grobie Marianny unosi się blada postać. Mówi bardzo starymi słowami.']]],
    ['riddle','staropolskie'],
    ['say',[['Duch Marianny','Rozumiesz mowę umarłych. Dobrze. Rzeknę ci tedy: niewiasta, której szukasz, nie przyszła do nas. Nie ma jej w [[zaświatach|zaświaty]].'],['Duch Marianny','Spytaj starego sołtysa i jego syna. Ich kamienie pamiętają więcej niż oni.']]]]},
   {text:'Odczytaj nagrobki sołtysa i jego syna, potem wróć do guślarza',on:{talk:'ignacy'},do:[
    ['riddle','nagrobki'],
    ['say',[['Guślarz Ignacy','Tysiąc osiemset czterdzieści sześć. Duchy cię usłyszały.'],['Guślarz Ignacy','Mówią, że co noc przy pieczęci duchów stoi wysoki mężczyzna i woła żonę po imieniu. A ona nie odpowiada, bo jej tam nie ma. Jest tylko on i to, co obiecuje mu Bezimienny.']]]]},
   {text:'Zbadaj pieczęć duchów (wschodni kraniec cmentarza)',on:{use:['cmentarz',21,2]},do:[
    ['riddle','lustro'],
    ['journal','Napis na pieczęci duchów: „WIESŁAWA ŻYJE”. Duchy jej nie widziały. Jest uwięziona gdzieś między światami.'],
    ['say',[['Żarek','Ona żyje! {name}, ona naprawdę żyje!'],['Żarek','Ale skoro nie ma jej wśród umarłych, to gdzie... Pod Ostoją. Tam, gdzie śpi Bezimienny.'],['Guślarz Ignacy','Uważaj. O północy coś przyjdzie po tę pieczęć. Czuję zapach starej ziemi.']]]]},
   {text:'Obroń pieczęć duchów po 20:00',on:{defeat:'strzyga'},do:[
    ['tile','cmentarz',21,2,'o'],
    ['say',[['','Strzyga rozwiewa się jak dym. Ale pieczęć duchów pęka z dźwiękiem tłuczonego szkła.'],['','W szczelinie przez moment widzisz twarz. Zmęczoną, starą, znajomą z portretu w zagrodzie. Wiesława patrzy na ciebie i porusza ustami: „Nie otwieraj”.'],['Żarek','Widziałeś? Widziałaś? To ona! Ale mówiła... nie otwieraj?']]],
    ['give','pylek',2],['money',220],['note','Rozdział 5 ukończony']]}
  ]}
 }
});
