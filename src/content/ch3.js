// Rozdział 3: Głębina (lato) — stara kopalnia soli, pieczęć kamienia
OSTOJA.add({
 looks:{
  wawrzyn:{skin:'#c89a7a',hair:'#3a3a3a',coat:'#5a5048',coat2:'#3e3830',pants:'#3a3028',boots:'#1d1816',beard:'#6a6a6a',bald:1}
 },
 items:{
  sol:{n:'Bryłka soli',price:18,icon:{t:'krysztal',c:'#efe6df'},ward:20,vs:['mrok','duch']},
  lampa:{n:'Lampa górnicza',key:1}
 },
 moves:{
  glaz:{n:'Głaz',el:'ziemia',pow:10,acc:.85},tarcza:{n:'Kamienna tarcza',guard:1},pyl:{n:'Pył solny',el:'ziemia',pow:4,daze:.4},
  gnicie:{n:'Gnicie',el:'mrok',pow:10},smrod:{n:'Smród',el:'mrok',pow:4,daze:.5},zlakniony:{n:'Zachłanność',el:'mrok',pow:12,acc:.7}
 },
 species:{
  kamieniuch:{n:'Kamieniuch',el:'ziemia',hp:32,moves:['glaz','tarcza','pyl'],likes:'rzodkiewka',yield:'sol'},
  gnilec:{n:'Gnilec',el:'mrok',hp:72,moves:['gnicie','smrod','zlakniony'],boss:1}
 },
 exits:[{map:'village',x:31,y:10,to:'kopalnia',tx:1,ty:7,dir:3}],
 maps:{
  kopalnia:{name:'Stara kopalnia soli',dark:.55,rows:[
   "VVVVVVVVVVVVVVVVVVVVVVVV",
   "VVvvvvVVVVVvvvvvvVVVVVVV",
   "VvvvvvvVVVvvvvvvvvvVVVVV",
   "VvvVVvvvvvvvVVVvvvvvvVVV",
   "VvvVVvvvvvvvVVVvvvvvvvVV",
   "VvvvvvvVVvvvvvvvvVVvvvVV",
   "VVvvvvvVVvvvvvvvvVVvOvVV",
   "vvvvVVvvvvvvVVvvvvvvvvvV",
   "VvvvVVvvvvvvVVvvvvvvvvVV",
   "VvvvvvvvVVvvvvvvVVVvvvVV",
   "VVvvvvvvVVvvvvvvVVVvvVVV",
   "VVVvvvvvvvvvvvvvvvvvvVVV",
   "VVVVvvvVVVVvvvvvVVVVVVVV",
   "VVVVVvvVVVVVvvvVVVVVVVVV",
   "VVVVVVVVVVVVVVVVVVVVVVVV",
   "VVVVVVVVVVVVVVVVVVVVVVVV"],
   exits:[{x:0,y:7,to:'village',tx:30,ty:10,dir:2}],
   enc:{tile:'v',rate:.045,day:[['kamieniuch',8,9,2],['cieniak',8,9,1]],night:[['kamieniuch',9,10,1],['cieniak',9,10,2]]},
   signs:[{x:20,y:6,lines:[['','Pieczęć kamienia wyrasta prosto ze ściany kopalni, jakby skała sama ją urodziła.']]}],
   ents:[{id:'gnilec',sprite:'gnilec',x:20,y:8,if:{q:['ch3',5]},touch:[['say',[['','Z bocznego chodnika wypełza coś, co kiedyś mogło być górnikiem. Teraz to tylko głód i zgnilizna.'],['Stary Wawrzyn','Gnilec! Żre sól, żre kamień, żre ludzi! Pieczęć go trzymała, a teraz...']]],['battle','gnilec',11]]}]
  }
 },
 npcs:{
  wawrzyn:{name:'Stary Wawrzyn',look:'wawrzyn',map:'kopalnia',x:6,y:7,dir:3,talk:[
   {if:{qmin:['ch3',6]},lines:[['Stary Wawrzyn','Sól znowu śpiewa w ścianach. Dobry znak. Ale ja tu już nie zejdę, o nie.']]},
   {lines:[['Stary Wawrzyn','W kopalni nie gwiżdż. Ściany słuchają.']]}]}
 },
 riddles:{
  wagoniki:{title:'Pomylone wagoniki',type:'choice',prompt:'Trzy wagoniki mają napisy: SÓL, WĘGIEL, SÓL I WĘGIEL. Wawrzyn mówi: „Każdy napis jest fałszywy”.\nZ wagonika z napisem SÓL I WĘGIEL wyjmujesz jedną bryłkę. To sól.\nCo jest w wagoniku z napisem WĘGIEL?',choices:['Sól','Węgiel','Sól i węgiel'],answers:['Sól i węgiel'],hints:['Wagonik „SÓL I WĘGIEL” ma fałszywy napis, więc nie jest mieszany. Skoro wyjąłeś sól, to jest w nim...','...tylko sól. Wagonik „WĘGIEL” nie może mieć węgla (napis fałszywy) ani samej soli (ta już jest gdzie indziej).','W wagoniku WĘGIEL jest sól i węgiel.']},
  szyfr:{title:'Szyfr Wiesławy',type:'text',prompt:'Ostatnia strona dziennika jest zaszyfrowana. Na marginesie Wiesława zapisała alfabet:\nA Ą B C Ć D E Ę F G H I J K L Ł M N Ń O Ó P R S Ś T U W Y Z Ź Ż\ni dopisała: „Każda litera przesunięta o jedną w prawo”.\nSzyfr: Ź E S Ą E Ą\nJakie to słowo?',answers:['zdrada'],hints:['Cofnij każdą literę o jedno miejsce w lewo w alfabecie z marginesu.','Ź → Z, E → D, S → R. Polski alfabet ma ą, ć, ę, ł, ń, ó, ś, ź, ż.','Odpowiedź: ZDRADA.'],learn:'zdrada'},
  echo:{title:'Echo w sztolni',type:'order',prompt:'Krople spadają z sopli soli i dzwonią: NISKI, ŚREDNI, WYSOKI, WYSOKI, NISKI.\nWawrzyn mówi: „Zagraj to echo od końca, a ściana się otworzy”.',choices:['NISKI','ŚREDNI','WYSOKI'],answers:['NISKI|WYSOKI|WYSOKI|ŚREDNI|NISKI'],hints:['Echo od końca: zacznij od ostatniego dźwięku.','Ostatni był NISKI, przedostatni WYSOKI.','NISKI, WYSOKI, WYSOKI, ŚREDNI, NISKI.']},
  fibonacci:{title:'Zamek pieczęci kamienia',type:'code',len:2,prompt:'Na kamieniu wyryto rząd liczb: 1, 1, 2, 3, 5, 8, ?\nWpisz brakującą liczbę.',answers:['13'],hints:['Spójrz, jak powstaje każda liczba z dwóch poprzednich.','1+1=2, 1+2=3, 2+3=5...','5+8=13.']}
 },
 gloss:{
  'sztolnia':'poziomy korytarz w kopalni, wykuty w skale',
  'górnik':'człowiek, który pracuje w kopalni i wydobywa sól, węgiel lub rudę',
  zdrada:'złamanie zaufania; przejście na stronę wroga',
  'zawał':'zawalenie się stropu w kopalni',
  'strop':'sufit w kopalni albo budynku',
  'wagonik':'mały wózek na szynach, do wożenia urobku w kopalni'
 },
 quests:{
  ch3:{title:'Rozdział 3: Głębina',after:'ch2',auto:1,
   onStart:[['season',1],['tile','village',31,10,'='],['say',[['','Nadeszło lato. Dni są długie, a noce duszne.'],['Żarek','We wsi mówią, że w starej kopalni soli na wschodzie znowu słychać kucie. A nikt tam nie pracuje od trzydziestu lat.'],['Żarek','Ciotka pisała w dzienniku o pieczęci kamienia. Myślę, że jest właśnie tam. Wschodni kraniec wsi.']]]],
   steps:[
   {text:'Zejdź do kopalni soli (wschodni kraniec wsi)',on:{enter:'kopalnia'},do:[['say',[['','Powietrze jest słone i zimne. Gdzieś w głębi kapie woda. Przy wejściu siedzi stary człowiek z lampą.']]]]},
   {text:'Porozmawiaj ze starym górnikiem',on:{talk:'wawrzyn'},do:[
    ['say',[['Stary Wawrzyn','Krew Wiesławy, co? Poznaję po oczach. Byłem tu [[górnikiem|górnik]], zanim kopalnię zamknęli.'],['Stary Wawrzyn','Tydzień temu ktoś zszedł nocą do [[sztolni|sztolnia]]. Wysoki, z lampą łowcy. Od tamtej pory [[strop]] trzeszczy.'],['Stary Wawrzyn','Do pieczęci prowadzi stary tor. Ale ktoś pomieszał napisy na [[wagonikach|wagonik]]. W jednym jest moja lampa.']]],
    ['riddle','wagoniki'],
    ['say',[['Stary Wawrzyn','Mieszany! Tam ją schowałem. Bierz. W głębi bez niej zginiesz.'],['Stary Wawrzyn','I weź trzy bryłki soli. Wszystko, co żyje w ciemności, nie znosi soli. Rzucaj w ślepia.']]],['give','lampa',1],['give','sol',3]]},
   {text:'Zbadaj zawał w głębi kopalni (wschodnia ściana)',on:{use:['kopalnia',20,6]},do:[
    ['say',[['','Kiedy dotykasz pieczęci, ziemia drży. Za tobą z hukiem wali się chodnik. [[Zawał]]!'],['Żarek','Jesteśmy odcięci. Spokojnie. Ciotka zawsze miała plan. Zajrzyj do dziennika, do ostatniej strony.']]],
    ['riddle','szyfr'],
    ['journal','Dziennik Wiesławy, ostatnia strona (odszyfrowana): „ZDRADA. Ktoś, komu ufam najbardziej, szuka drogi do Bezimiennego. Jeśli zniknę, to przez niego”.'],
    ['say',[['Żarek','„Ktoś, komu ufam najbardziej”. {name}... ona ufała tylko jednej osobie we wsi.'],['','Z głębi skały dobiega cichy, dźwięczny kapot kropel. Jakby ktoś grał na solnych soplach.']]]]},
   {text:'Odpowiedz echu, by otworzyć zasypany chodnik',on:{use:['kopalnia',20,6]},do:[
    ['riddle','echo'],
    ['say',[['','Ściana z soli drży, a gruz osypuje się, odsłaniając szczelinę. Po drugiej stronie stoi Wawrzyn z kilofem.'],['Stary Wawrzyn','Żyjesz! Słyszałem, jak grasz na soplach. Tak się tu kiedyś wołało o pomoc.']]]]},
   {text:'Otwórz zamek pieczęci kamienia',on:{use:['kopalnia',20,6]},do:[
    ['riddle','fibonacci'],
    ['say',[['','Zamek szczęka, a z pieczęci sypie się sól. Kamień oddycha. Ale z bocznego chodnika dobiega mlaskanie.'],['Stary Wawrzyn','Coś tu jest. Coś głodnego. Stań przy pieczęci i nie pozwól mu jej dotknąć!']]]]},
   {text:'Pokonaj to, co czai się przy pieczęci kamienia',on:{defeat:'gnilec'},do:[
    ['tile','kopalnia',20,6,'o'],
    ['say',[['','Gnilec rozpada się w szary pył. Ale pieczęć kamienia pęka, zanim zdążysz ją podeprzeć.'],['Stary Wawrzyn','Trzecia, co? Słyszałem, jak pękają. Jak lód na wiosnę.'],['Żarek','Trzy pieczęcie w trzy pory. Ktoś się spieszy. Ktoś chce zdążyć przed czymś.'],['Stary Wawrzyn','Na Noc Kupały wieś pali ogniska na polanie na północ od twojej zagrody. Tam jest pieczęć ognia. Pilnuj jej.']]],
    ['give','sol',3],['money',160],['note','Rozdział 3 ukończony']]}
  ]}
 }
});
