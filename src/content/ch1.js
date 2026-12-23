// Rozdział 1: Spadek (wiosna)
OSTOJA.add({looks:{
 boy:{skin:'#f2c29b',hair:'#6a3a1e',coat:'#3e6b3a',coat2:'#2f5530',pants:'#4a3a2a',boots:'#2b2220'},
 girl:{skin:'#f2c29b',hair:'#c8782a',coat:'#3e5a8a',coat2:'#2f4570',pants:'#4a3a2a',boots:'#2b2220',long:1,ribbon:'#d23a3a'},
 radomir:{skin:'#d9a27a',hair:'#8e8e8e',coat:'#4b3b33',coat2:'#382b25',pants:'#2e2a26',boots:'#1d1816',beard:'#a0a0a0',scar:1},
 bozena:{skin:'#f0b890',hair:'#b03a2a',coat:'#8a3a5a',coat2:'#6a2a44',pants:'#5a3a2a',boots:'#2b2220',scarf:1,apron:'#efe6cf'},
 ambrozy:{skin:'#e0b090',hair:'#e8e8e8',coat:'#6a6a4a',coat2:'#505036',pants:'#4a4030',boots:'#2b2220',beard:'#f0f0f0',bald:1}
}});
OSTOJA.add({
 items:{
  motyka:{n:'Motyka',tool:'hoe'},konewka:{n:'Konewka',tool:'water'},
  s_rz:{n:'Nasiona rzodkiewki',seed:'rzodkiewka'},s_cz:{n:'Nasiona czosnku',seed:'czosnek'},
  rzodkiewka:{n:'Rzodkiewka',food:15,bait:1,price:25},czosnek:{n:'Czosnek',food:5,ward:18,price:40},mech:{n:'Mech leśny',price:15,icon:{t:'kepa',c:'#5f9a44'}},popiol:{n:'Popiół z paleniska',price:12,icon:{t:'kepa',c:'#9a948c'}},
  napar:{n:'Napar z rumianku',heal:16},odlamek:{n:'Odłamek pieczęci',key:1},cwiek:{n:'Żelazny ćwiek',key:1}
 },
 moves:{
  iskra:{n:'Iskra',el:'ogien',pow:7},zar:{n:'Żar',el:'ogien',pow:11,acc:.7},ogrzanie:{n:'Ogrzanie',heal:9},
  pnacze:{n:'Pnącze',el:'ziemia',pow:7},kora:{n:'Kora',guard:1},zarodniki:{n:'Zarodniki',el:'ziemia',pow:4,daze:.5},
  szpon:{n:'Cienisty szpon',el:'mrok',pow:7},zaslona:{n:'Zasłona mroku',el:'mrok',pow:4,daze:.35},
  zimny:{n:'Zimny płomień',el:'duch',pow:8},blask:{n:'Zwodniczy blask',el:'duch',pow:3,daze:.5},topiel:{n:'Wołanie topieli',el:'duch',pow:12}
 },
 species:{
  zarek:{n:'Żarek',el:'ogien',hp:26,moves:['iskra','ogrzanie','zar'],yield:'popiol'},
  mchowik:{n:'Mchowik',el:'ziemia',hp:24,moves:['pnacze','kora','zarodniki'],likes:'rzodkiewka',yield:'mech'},
  cieniak:{n:'Cieniak',el:'mrok',hp:22,moves:['szpon','zaslona']},
  ognik:{n:'Bagienny Ognik',el:'duch',hp:58,moves:['zimny','blask','topiel'],boss:1,glow:1}
 },
 looks:OSTOJA.looks,
 maps:{
  farm:{name:'Zagroda',rows:[
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "T,.....T.......,.......T...,...T",
   "T..RRRRRR..........,..........,T",
   "T..RRRRRR...........TT.........T",
   "T..HwHDwHX.h...................T",
   "T.....=........................T",
   "T.....=......pppppppppp....,...T",
   "T..,..=......pppppppppp........T",
   "T.K...=......pppppppppp........T",
   "T.....=......pppppppppp..T.....T",
   "T.....==========================",
   "T.....=.......,................T",
   "T.....=....FFFFFFFFF.......,...T",
   "T.W...=....Faa...aaF...........T",
   "T.....=....F...O...F......T....T",
   "T.....=....Faa...aaF...........T",
   "T.....=....FFFF=FFFF...........T",
   "T.....=........=.......,.......T",
   "T.....==========...............T",
   "T...,..........=...........T...T",
   "TTTTTTTTTTTTTTT=TTTTTTTTTTTTTTTT"],
   exits:[{x:31,y:10,to:'village',tx:1,ty:10,dir:3},{x:15,y:20,to:'forest',tx:15,ty:1,dir:0}],
   signs:[{x:2,y:13,lines:[['','Studnia. Woda jest lodowata i pachnie żelazem.']]},{x:11,y:4,lines:[['','Popiół w palenisku jest wciąż ciepły.']]},{x:15,y:14,lines:[['','Omszały kamień z wyrytymi znakami. Bije od niego chłód, choć słońce grzeje.']]},{x:6,y:4,sleep:1},{x:2,y:8,lines:[['','Koryto dla stworzeń z Ostoi.']]}]
  },
  village:{name:'Wólka Ciernista',rows:[
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT",
   "T....,......T.........,......T.T",
   "T..RRRRRR.......RRRRRRR........T",
   "T..RRRRRR.......RRRRRRR...,....T",
   "T..HwHDwH.......HwHDHwH........T",
   "T.....=............=...........T",
   "T.....=............=.....RRRRR.T",
   "T.....==============.....RRRRR.T",
   "T,...........=...........HwDwH.T",
   "T.......B....=....C........=...T",
   "============================...T",
   "T............=...............,.T",
   "T...,........=...W...,..,......T",
   "T......TT....=.................T",
   "T......TT....=......,.....T....T",
   "T............=.................T",
   "T...RRRRR....=.....RRRRRR......T",
   "T...RRRRR....=.....RRRRRR...,..T",
   "T...HwDwH.....=====HwHDwH......T",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"],
   exits:[{x:0,y:10,to:'farm',tx:30,ty:10,dir:2}],
   signs:[{x:8,y:9,board:1},{x:17,y:12,lines:[['','Studnia. Ktoś wyrył na [[cembrowinie|cembrowina]]: „Nie idź za światłem”.']]},{door:1,lines:[['','Drzwi są zamknięte na [[skobel]]. Ze środka czuć dym i kapustę.']]}]
  },
  forest:{name:'Skraj Mglistego Boru',dark:.12,rows:[
   "TTTTTTTTTTTTTTT=TTTTTTTTTTTTTTTT",
   "TTTggg.T.......=....TTggggTTTTTT",
   "TTgggg.........=......gggggTTTTT",
   "TTggg...TT.....=...T...gggg..TTT",
   "TT.....TTTT....=.......,.....TTT",
   "TT..,..TTT.....=====.......r.TTT",
   "TTT............TT..=.....T....TT",
   "TTTgggg...r....TT..=...ggg.....T",
   "TTggggggg..........=..ggggg....T",
   "TTgggggg....TT.....=..gggggg...T",
   "TTT.ggg.....TT.....=...gggg..TTT",
   "TTT.........T......=...........T",
   "TT....r.........====...TT......T",
   "TT..........=====..........,...T",
   "TTTT........=......TTT.........T",
   "TTTTT.......=.....TTTTT....r...T",
   "TTTT....gg..=......TTT.........T",
   "TTT....gggg.=====...........bbbT",
   "TTT....ggg......=...r...bbbYbbbT",
   "TTTT............====.bbbb~~~bbbT",
   "TTTTTT.......r.....=bbYb~~~~~bbT",
   "TTTTTTTT...........bbbbb~~~bYbTT",
   "TTTTTTTTTTT.....TTTbbbbbbbbbTTTT",
   "TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT"],
   exits:[{x:15,y:0,to:'farm',tx:15,ty:19,dir:1}],
   enc:{tile:'g',rate:.1,day:[['mchowik',2,3,1]],night:[['cieniak',3,4,3],['mchowik',2,3,1]]},
   ents:[{id:'ognik',sprite:'ognik',x:21,y:19,if:{q:['main',5],night:1,flag:'glaz'},touch:[['say',[['','Nad bagnem unosi się blade, zielonkawe światło. Słyszysz głos. Brzmi zupełnie jak ciotka Wiesława.'],['Głos','Chodź tu, {name}... Tu jest ciepło... Tu nikt cię nie zostawi...'],['Żarek','To nie ona! Nie słuchaj! Rzuć w to czosnkiem!']]],['battle','ognik',5]]}]
  }
 },
 npcs:{
  radomir:{name:'Radomir',look:'radomir',map:'village',x:10,y:9,dir:0,if:{noflag:'zdrada'},talk:[
   {if:{qmax:['main',1]},lines:[['Radomir','Nie gadam z kimś, kto nie zna nawet własnego paleniska. Wracaj do zagrody, {g:chłopcze|dziewczyno}.']]},
   {if:{q:['main',2]},lines:[['Radomir','Wiesława zawsze najpierw obsiewała pole. Głodny strażnik to martwy strażnik. Wróć, jak coś zasiejesz.']]},
   {if:{q:['main',5]},lines:[['Radomir','Nocą, po dwudziestej. Głaz nad moczarami. I czosnek. Nie zapomnij o czosnku.']]},
   {if:{qmin:['main',6]},lines:[['Radomir','Ognik zgasł? Dobra robota. Lepsza niż moja w twoim wieku.'],['Radomir','Pęknięty kamień w sadzie? Stare kamienie pękają same, od mrozu. Nie zawracaj sobie tym głowy.'],['','Radomir odwraca wzrok. Na jego lewym bucie brakuje jednego żelaznego ćwieka.']]},
   {lines:[['Radomir','Czego?']]}]},
  bozena:{name:'Bożena',look:'bozena',map:'village',x:18,y:8,dir:0,shop:{buy:[['s_rz',10],['s_cz',20],['rzodkiewka',35],['czosnek',45],['napar',30]],sell:[['rzodkiewka',25],['czosnek',40]]},talk:[
   {if:{noflag:'przyslowie'},lines:[['Bożena','Witaj, {g:przybyszu|przybyszko}! Znasz się na przysłowiach? Babcia zawsze mówiła, że kto zna przysłowia, ten nie zginie.']],do:[['riddle','przyslowie'],['give','czosnek',1],['flag','przyslowie']]},
   {lines:[['Bożena','Nasiona, czosnek, napary! Wiesława brała u mnie czosnek całymi koszami. Ostatnio coraz więcej. Mówiła, że noce robią się dłuższe.']]}]},
  ambrozy:{name:'Dziad Ambroży',look:'ambrozy',map:'village',x:16,y:12,dir:3,talk:[{random:1,lines:[
   ['Dziad Ambroży','Mówią, że w Mglistym Borze ziemia oddycha. Ja tam słyszałem, jak chrapie.'],
   ['Dziad Ambroży','Kiedy byłem mały, Wiesława wyciągnęła mnie z bagna. Miała tylko lampę i garść soli.'],
   ['Dziad Ambroży','Radomir? Dobry człowiek. Kiedyś. Zanim coś z lasu zabrało mu żonę i córeczkę. Od tamtej pory szuka sposobu, żeby je odzyskać.'],
   ['Dziad Ambroży','Nocą nie chodź na bagna. Światełka wołają głosami tych, których kochasz.'],
   ['Dziad Ambroży','Mchowiki? Dobre stworki. Przepadają za rzodkiewką. Dasz rzodkiewkę, zyskasz przyjaciela na całe życie.']]}]}
 },
 quests:{
  main:{title:'Rozdział 1: Spadek',auto:1,steps:[
   {text:'Zbadaj palenisko przy domu',on:{use:['farm',11,4]},do:[
    ['say',[['','Na kamieniu paleniska ktoś wyrył zagadkę. Pod spodem, mniejszymi literami: „Odpowiedz, a obudzisz strażnika ognia”.']]],
    ['riddle','zar'],
    ['say',[['','[[żar]] w palenisku nagle bucha płomieniem. Spomiędzy węgli wyłazi coś małego i bardzo rozżarzonego.'],
     ['Żarek','Nareszcie! Siedzę w tym popiele od trzech tygodni. Wiesława mówiła, że {g:przyjedziesz|przyjedziesz}, ale nie mówiła, że tak długo ci to zajmie.'],
     ['Żarek','Jestem Żarek, duch tego ogniska. Pilnuję domu, grzeję, czasem coś przypalę.'],
     ['Żarek','Ta [[zagroda]] to brama [[Ostoi|ostoja]], ukrytego schronienia dla stworzeń, które ludzie woleliby wytępić.'],
     ['Żarek','Pod sadem śpi coś starszego niż las. Siedem [[pieczęci|pieczęć]] trzyma to w miejscu. Wiesława ich pilnowała. Teraz chyba ty.'],
     ['Żarek','Wiesława zostawiła ci skrzynię obok drzwi. Zamknęła ją na szyfr. Kod jest w jej liście, tylko trzeba umieć go przeczytać.']]],
    ['join','zarek',3]]},
   {text:'Otwórz skrzynię Wiesławy (kod ukryty w liście, Menu → Dziennik)',on:{use:['farm',9,4]},do:[
    ['riddle','skrzynia'],
    ['say',[['','Zamek szczęka. W skrzyni leżą nasiona, sakiewka i oprawiony w skórę dziennik.'],
     ['','Na pierwszej stronie dziennika: „Strażnik, który głoduje, nie upilnuje niczego. Najpierw pole, potem las”.']]],
    ['give','s_rz',6],['money',40],['journal','Dziennik Wiesławy, strona 1: „Siedem pieczęci, siedem kluczy. Klucz do pierwszej nosi ten, kto nią gardzi. Nie ufaj ludziom bez cienia”.'],
    ['say',[['Żarek','Wybierz motykę i spulchnij ziemię na grządkach na wschód od domu. Potem nasiona, potem konewka.']]]]},
   {text:'Zasiej i podlej 4 grządki ({w}/4)',on:{watered:4},do:[
    ['say',[['Żarek','Dobra robota. Za dwa poranki będą rzodkiewki.'],['Żarek','Teraz idź do wsi, na wschód od zagrody. Poszukaj Radomira, starego łowcy. Wiesława mu ufała.'],['Żarek','Prawie zawsze.'],['Żarek','A jak rzodkiewki będą rosły, nie siedź bezczynnie. We wsi na tablicy ogłoszeń co rano wiszą nowe [[zlecenia|zlecenie]], a w borze rosną grzyby i jagody. Wszystko można sprzedać Bożenie.']]]]},
   {text:'Znajdź Radomira we wsi na wschód od zagrody',on:{talk:'radomir'},do:[
    ['say',[['','Wysoki mężczyzna w znoszonym skórzanym płaszczu. Przez policzek biegną mu trzy blizny.'],
     ['Radomir','Więc to ty jesteś krew Wiesławy. Masz jej oczy. I tę samą głupią odwagę, skoro tu {g:przyjechałeś|przyjechałaś}.'],
     ['Radomir','Kiedyś polowałem na to, co wyłazi z lasu nocą. Teraz głównie piję i patrzę.'],
     ['Radomir','Na [[moczarach|moczary]] za twoją zagrodą pojawił się Bagienny Ognik. Kto pójdzie za jego światłem, ten nie wraca.'],
     ['Radomir','Trzech [[furmanów|furman]] widziało go w zeszłym tygodniu. Wrócił tylko jeden. Ten, który mówił prawdę.'],
     ['Radomir','Masz, dwa napary z rumianku. I posłuchaj, co mówili, zanim poszli na bagna. Musisz wiedzieć, gdzie na niego czekać.']]],
    ['give','napar',2]]},
   {text:'Rozwiąż zagadkę furmanów: gdzie czeka ognik?',on:{talk:'radomir'},do:[
    ['riddle','furmani'],
    ['say',[['Radomir','Przy głazie. Tak samo pomyślałem. Głaz stoi na skraju moczarów, na południowym wschodzie boru.'],
     ['Radomir','Pokazuje się tylko nocą, po dwudziestej. Rada starego łowcy: ognik nie znosi czosnku. Rzuć mu główkę prosto w ślepia.'],
     ['Radomir','Bożena ma czosnek przy straganie. Albo wyhoduj swój. [[Zlecenie]] wisi na tablicy: 150 srebrników.']]],
    ['flag','glaz'],['note','Nowe zlecenie: Bagienny Ognik']]},
   {text:'Zlecenie: Bagienny Ognik. Głaz nad moczarami, po 20:00',on:{defeat:'ognik'},do:[
    ['say',[['','Ognik gaśnie z sykiem. W błocie zostaje coś twardego: odłamek kamienia z wyrytym znakiem.'],
     ['Żarek','To kawałek pieczęci! Ognik nie przylazł tu sam. Coś go wypuściło. Szybko, do sadu!']]],
    ['give','odlamek',1],['money',150],['note','Nagroda za zlecenie: 150 srebrników']]},
   {text:'Obejrzyj kamień pieczęci w sadzie',on:{use:['farm',15,14]},do:[
    ['tile','farm',15,14,'o'],
    ['say',[['','Kamień pieczęci jest pęknięty na pół. Ze szczeliny sączy się zimne, fioletowe światło.'],
     ['','Wyryte litery drżą i układają się na nowo, jakby kamień próbował coś powiedzieć.']]],
    ['riddle','strzez'],
    ['say',[['Żarek','„[[Strzeż|strzec]]”. Pieczęć prosi o pomoc. Pierwsza pękła. Gdy pęknie siedem, to, co śpi pod Ostoją, się obudzi.'],
     ['','W błocie przy kamieniu widać ślady ciężkich butów. Podnosisz żelazny [[ćwiek]] od podeszwy.'],
     ['Żarek','Ktoś tu był. Ktoś, kto wiedział, gdzie szukać. Kamienie nie pękają same, {name}.']]],
    ['give','cwiek',1],['note','Rozdział 1 ukończony']]}
  ]}
 },
 riddles:{
  zar:{title:'Napis na palenisku',type:'text',prompt:'Bez ust szepczę, bez zębów gryzę.\nZostaję, gdy ogień odejdzie.\nDmuchnij, a znów się obudzę.\nKim jestem?',answers:['żar'],hints:['Spójrz w samo palenisko. Co zostaje po ognisku, gdy płomień zgaśnie?','Trzy litery. Zaczyna się na Ż. Gryzie, bo parzy.','Odpowiedź: ŻAR.'],learn:'żar'},
  skrzynia:{title:'Zamek szyfrowy',type:'code',len:4,prompt:'Na wieku skrzyni cztery pokrętła z cyframi. Obok wyryto: „Kod z mojego listu”.',answers:['8284'],hints:['Wszystkie liczby są w zagrodzie. Przeczytaj list jeszcze raz w Menu → Dziennik i rozejrzyj się.','Policz jabłonie za płotem sadu (oba rzędy), okna w ścianie domu, kamienie wokół paleniska i grządki w jednym rzędzie od północy do południa.','Kod: 8284.']},
  furmani:{title:'Słowa trzech furmanów',type:'choice',prompt:'Pierwszy furman: „Ognik nie czeka przy głazie”.\nDrugi furman: „Ognik czeka przy trzcinach”.\nTrzeci furman: „Ognik nie czeka przy trzcinach”.\nTylko jeden z nich mówił prawdę. Gdzie czeka ognik?',choices:['Przy głazie','Przy trzcinach','Przy starej wierzbie'],answers:['Przy głazie'],hints:['Spójrz na drugiego i trzeciego furmana. Czy mogą obaj kłamać? Czy mogą obaj mówić prawdę?','Drugi i trzeci przeczą sobie nawzajem, więc dokładnie jeden z nich mówi prawdę. Co to znaczy dla pierwszego?','Pierwszy kłamie, więc ognik czeka przy głazie.']},
  strzez:{title:'Litery na pieczęci',type:'text',prompt:'Wyryte litery układają się w krąg:\nŻ · E · Z · R · T · S\nUłóż z nich jedno słowo: rozkaz, który wydaje pieczęć.',answers:['strzeż'],hints:['To czasownik w trybie rozkazującym, jak „idź” albo „patrz”.','Znaczy: pilnuj, chroń. Zaczyna się na S.','Odpowiedź: STRZEŻ.'],learn:'strzec'},
  przyslowie:{title:'Przysłowie Bożeny',type:'choice',prompt:'Bożena mruga: „Dokończ przysłowie, a czosnek dostaniesz za darmo. Gdzie kucharek sześć, tam...”',choices:['...obiad gotowy w mig','...nie ma co jeść','...zupa zawsze słona'],answers:['...nie ma co jeść'],hints:['Przysłowie mówi o tym, co dzieje się, gdy za dużo osób robi jedną rzecz.','Kiedy sześć kucharek kłóci się przy garnku, obiad się nie udaje.','„Gdzie kucharek sześć, tam nie ma co jeść”.'],learn:'przysłowie'}
 },
 gloss:{
  'żar':'rozżarzone węgle, które zostają po ogniu i wciąż parzą',
  zagroda:'wiejskie gospodarstwo: dom, obora i podwórze otoczone płotem',
  ostoja:'bezpieczne schronienie, zwłaszcza dla dzikich zwierząt',
  'pieczęć':'znak odciśnięty w wosku lub kamieniu; tu: magiczne zamknięcie',
  moczary:'podmokły, grząski teren porośnięty trzciną; bagna',
  furman:'woźnica, człowiek powożący wozem konnym',
  zlecenie:'zadanie do wykonania za zapłatą',
  strzec:'pilnować, chronić przed niebezpieczeństwem; „strzeż” to rozkaz',
  'ćwiek':'krótki gwóźdź z dużym łebkiem, nabijany np. w podeszwy butów',
  cembrowina:'obudowa studni z kamienia lub drewna',
  skobel:'metalowy uchwyt, na który zakłada się kłódkę lub zasuwę',
  'piołun':'gorzkie zioło o srebrzystych liściach, chroni przed złymi mocami',
  'przysłowie':'krótkie, stare powiedzenie z mądrą radą',
  spadek:'majątek, który dostaje się po zmarłym lub zaginionym krewnym',
  'zmierzch':'pora tuż po zachodzie słońca, kiedy robi się ciemno'
 },
 intro:[['','Na stole w pustej izbie leży list zapieczętowany woskiem.'],
  ['Wiesława','{g:Drogi|Droga} {name}. Jeśli czytasz ten list, to znaczy, że nie ma mnie już w Ostoi.'],
  ['Wiesława','Zostawiam ci [[zagrodę|zagroda]] na skraju Mglistego Boru. To twój [[spadek]]. Ziemia jest dobra, choć zaniedbana.'],
  ['Wiesława','Ten las skrywa stworzenia, o których ludzie woleli zapomnieć. Ktoś musi ich [[strzec]].'],
  ['Wiesława','Moją skrzynię otworzysz, gdy policzysz: jabłonie w moim sadzie, okna w ścianie mego domu, kamienie wokół ogniska i grządki w jednym rzędzie od północy do południa.'],
  ['Wiesława','W sadzie stoi stary kamień. Nie pozwól, by ktokolwiek go ruszył. I nie ufaj nikomu tylko dlatego, że jest miły.'],
  ['Wiesława','Zacznij od paleniska przy domu. Ono pamięta więcej niż ja. W.']]
});

// Rozdział 1: zadania poboczne (zielarka, dziad Ambroży) i Ostoja
OSTOJA.add({
 looks:{miroslawa:{skin:'#e8b890',hair:'#2a2a2a',coat:'#5a4a7a',coat2:'#44385e',pants:'#3a3040',boots:'#2b2220',long:1}},
 npcs:{
  miroslawa:{name:'Zielarka Mirosława',look:'miroslawa',map:'village',x:5,y:13,dir:0,talk:[
   {if:{qdone:'zielarka'},lines:[['Zielarka Mirosława','Rumianek na sen, piołun na złe moce, mech na rany. Reszta to cierpliwość.']]},
   {lines:[['Zielarka Mirosława','Las szepcze, że pieczęć drży. Las rzadko się myli.']]}]}
 },
 riddles:{
  ciag:{title:'Liczby dziada Ambrożego',type:'code',len:2,prompt:'Ambroży kreśli patykiem w piachu:\n2, 3, 5, 9, 17, ?\n„Jaka liczba przyjdzie następna? Dziad nigdy się nie myli w rachunkach”.',answers:['33'],hints:['Sprawdź, o ile rośnie każda kolejna liczba.','Różnice to 1, 2, 4, 8... Każda jest dwa razy większa.','17 + 16 = 33.']},
  ziola:{title:'Pytanie zielarki',type:'choice',prompt:'Mirosława pokazuje trzy pęczki ziół:\n„Które z nich zaparzysz komuś, kto nie może zasnąć ze strachu?”',choices:['Piołun','Rumianek','Pokrzywa'],answers:['Rumianek'],hints:['Szukasz zioła łagodnego, nie gorzkiego i nie parzącego.','Jego białe kwiatki z żółtym środkiem przypominają małe stokrotki.','Rumianek.'],learn:'rumianek'}
 },
 gloss:{
  zielarka:'kobieta, która zna zioła i leczy nimi ludzi',
  napar:'napój z ziół zalanych wrzątkiem',
  rumianek:'zioło o białych kwiatach z żółtym środkiem, uspokaja i pomaga zasnąć',
  'ciąg':'liczby ułożone po kolei według jakiejś reguły',
  dziad:'stary człowiek; dawniej także wędrowny żebrak, który zna wiele opowieści'
 },
 quests:{
  dziad:{title:'Rachunki [[dziada|dziad]]',auto:1,steps:[
   {text:'Porozmawiaj z dziadem Ambrożym przy studni we wsi',on:{talk:'ambrozy'},do:[
    ['say',[['Dziad Ambroży','A, {g:młodzian|panienka} od Wiesławy! Wiesława zawsze rozwiązywała moje zagadki. Zobaczymy, czy masz jej głowę.']]],
    ['riddle','ciag'],
    ['say',[['Dziad Ambroży','Trzydzieści trzy! Ha! Wiesława też tak odpowiedziała, tylko szybciej.'],['Dziad Ambroży','Masz, dwa napary. I coś ci powiem w sekrecie: Radomir pytał mnie wiosną, gdzie stoją stare kamienie w borze. Wszystkie siedem. Po co łowcy kamienie?']]],
    ['give','napar',2]]}]},
  zielarka:{title:'Zioła dla zielarki',auto:1,steps:[
   {text:'Odwiedź zielarkę Mirosławę w południowej części wsi',on:{talk:'miroslawa'},do:[
    ['say',[['Zielarka Mirosława','Ty jesteś nową {g:strażnikiem|strażniczką}? Wiesława przynosiła mi mech od swoich stworzeń i rzodkiewki na odwar.'],['Zielarka Mirosława','Ale zanim cokolwiek ci zdradzę, sprawdzę, czy znasz się na ziołach.']]],
    ['riddle','ziola'],
    ['say',[['Zielarka Mirosława','Dobrze. Przynieś mi dwie rzodkiewki i jeden mech leśny.'],['Zielarka Mirosława','Mech dostaniesz od mchowika, jeśli zamieszka w twojej Ostoi. Wsyp jedzenie do koryta przy domu, a rano stworzenia zostawią dary.']]]]},
   {text:'Przynieś Mirosławie 2 rzodkiewki i 1 mech leśny (mech daje nakarmiony mchowik)',on:{talk:'miroslawa'},req:{items:[['rzodkiewka',2],['mech',1]]},fail:[['Zielarka Mirosława','Dwie rzodkiewki i mech. Mchowiki żyją w wysokiej trawie w borze. Poczęstuj jednego rzodkiewką w walce, a zamieszka u ciebie.']],do:[
    ['take','rzodkiewka',2],['take','mech',1],['give','napar',3],
    ['say',[['Zielarka Mirosława','Dziękuję. Weź trzy [[napary|napar]] z rumianku.'],['Zielarka Mirosława','I posłuchaj, bo powiem to tylko raz. W noc przed zniknięciem Wiesława była u mnie. Bała się. Mówiła, że ktoś wysoki, w skórzanym płaszczu, chodzi nocami do jej sadu.']]]]}]}
 }
});
