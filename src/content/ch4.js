// Rozdział 4: Noc Kupały (lato) — polana ognisk, pieczęć ognia, zdrada Radomira
OSTOJA.add({
 looks:{
  jagna:{skin:'#f2c29b',hair:'#e0b040',coat:'#e8e0d0',coat2:'#c8c0b0',pants:'#a03030',boots:'#2b2220',long:1,ribbon:'#3a8a3a'},
  bogumil:{skin:'#c8906a',hair:'#2a1a10',coat:'#3a3a3a',coat2:'#2a2a2a',pants:'#3a3028',boots:'#1d1816',beard:'#2a1a10',apron:'#6a4a2a'}
 },
 items:{
  kwiat:{n:'Kwiat paproci',key:1},
  pioro:{n:'Ogniste pióro',price:30,icon:{t:'pioro',c:'#f08a30'}}
 },
 moves:{
  szpony:{n:'Płonące szpony',el:'ogien',pow:10},zar_skrzydel:{n:'Żar skrzydeł',el:'ogien',pow:14,acc:.75},dym:{n:'Dym',el:'ogien',pow:4,daze:.5},
  blysk:{n:'Błysk',el:'ogien',pow:6},ciepelko:{n:'Ciepełko',heal:12}
 },
 species:{
  iskrzyk:{n:'Iskrzyk',el:'ogien',hp:24,moves:['blysk','ciepelko','dym'],likes:'rzodkiewka',yield:'pioro'},
  rarog:{n:'Raróg',el:'ogien',hp:80,moves:['szpony','zar_skrzydel','dym'],boss:1,glow:1}
 },
 exits:[{map:'farm',x:27,y:0,to:'polana',tx:12,ty:14,dir:1}],
 maps:{
  polana:{name:'Polana Kupały',rows:[
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "TTT...,....gg.....,..TTT",
   "TT..,.....gggg.......O.T",
   "T....f.............,...T",
   "T..........,...........T",
   "T.,...ggg.......f......T",
   "T....ggggg.............T",
   "T.....ggg....,.....ggg.T",
   "T..........f......ggggTT",
   "T.....,...........ggg..T",
   "TT.....~~~~...........TT",
   "T.....~~~~~~....,......T",
   "T......~~~~...........TT",
   "TT.....................T",
   "TTTTT.......=.......TTTT",
   "TTTTTTTTTTTT=TTTTTTTTTTT"],
   exits:[{x:12,y:15,to:'farm',tx:27,ty:1,dir:0}],
   enc:{tile:'g',rate:.1,day:[['iskrzyk',11,12,2],['rosiczka',10,11,1]],night:[['iskrzyk',12,13,2],['cieniak',12,13,2]]},
   signs:[{x:21,y:2,lines:[['','Pieczęć ognia jest ciepła w dotyku, jakby w środku biło serce.']]},{x:5,y:3,lines:[['','Ognisko świętojańskie. Strzelają iskry.']]},{x:16,y:5,lines:[['','Ognisko świętojańskie. Ktoś wrzucił do niego wianek z piołunu.']]},{x:11,y:8,lines:[['','Największe ognisko. Wokół niego tańczy pół wsi.']]}],
   ents:[{id:'rarog',sprite:'rarog',x:20,y:3,if:{q:['ch4',5],night:1},touch:[
    ['say',[['','Przy pieczęci ognia stoi wysoka postać w skórzanym płaszczu. Trzyma w dłoni żelazny klin wbity w kamień.'],
     ['Radomir','Wiedziałem, że przyjdziesz. Wiesława też zawsze przychodziła za wcześnie.'],
     ['Żarek','Ty! To ty kruszysz pieczęcie! Ona ci ufała!'],
     ['Radomir','Ufała. I nie chciała mi pomóc. Pod Ostoją śpi coś, co pamięta każdego, kto umarł w tym lesie. Także moją żonę. I moją córkę.'],
     ['Radomir','Siedem pieczęci, siedem kluczy. Jeszcze trzy. Nie stawaj mi na drodze, {name}. Nie chcę cię skrzywdzić.'],
     ['','Radomir uderza w klin. Z pękającej pieczęci wylatuje ognisty ptak i rzuca się na ciebie.']]],
    ['battle','rarog',14]]}]
  }
 },
 npcs:{
  jagna:{name:'Jagna',look:'jagna',map:'polana',x:9,y:4,dir:0,talk:[{lines:[['Jagna','Puszczę wianek na wodę. Jeśli popłynie daleko, wyjdę za mąż za kogoś z daleka. A jak utonie... to lepiej nie mówić.']]}]},
  bogumil:{name:'Kowal Bogumił',look:'bogumil',map:'polana',x:14,y:9,dir:2,talk:[{lines:[['Kowal Bogumił','W Noc Kupały nawet kowal odkłada młot. Prawie.']]}]},
  bozena_k:{name:'Bożena',look:'bozena',map:'polana',x:7,y:8,dir:3,talk:[{lines:[['Bożena','Dziś nie handluję! Dziś skaczę przez ogień!']]}]}
 },
 riddles:{
  wianek:{title:'Rymy Jagny',type:'choice',prompt:'Jagna śpiewa: „Puszczę wianek na wodę, niech popłynie w...”\nKtóre słowo zamknie rym?',choices:['rzekę','pogodę','zieleń','ciemność'],answers:['pogodę'],hints:['Rym to podobne brzmienie końcówek słów.','„Wodę” kończy się na -odę. Szukaj słowa z tym samym zakończeniem.','„Pogodę”.'],learn:'rym'},
  klamcy:{title:'Kto widział złodzieja?',type:'choice',prompt:'Ktoś ukradł kwiat paproci. Trzy osoby mówią:\nJagna: „Bogumił kłamie”.\nBogumił: „Bożena kłamie”.\nBożena: „Jagna i Bogumił obaj kłamią”.\nCo najmniej jedna osoba mówi prawdę. Kto mówi prawdę?',choices:['Jagna','Bogumił','Bożena','Jagna i Bożena'],answers:['Bogumił'],hints:['Załóż, że Bożena mówi prawdę. Wtedy Jagna kłamie, więc Bogumił mówi prawdę. Czy to się zgadza z Bożeną?','Bożena kłamie. Skoro tak, Bogumił mówi prawdę. Sprawdź Jagnę.','Tylko Bogumił mówi prawdę.']},
  wianek_ziol:{title:'Wianek z ziół',type:'order',prompt:'Mirosława uczyła: wianek plecie się od ziela, które kwitnie najwcześniej w roku, do tego, które kwitnie najpóźniej.\nUłóż zioła w kolejności kwitnienia.',choices:['Wrzos','Przebiśnieg','Mak','Fiołek'],answers:['Przebiśnieg|Fiołek|Mak|Wrzos'],hints:['Jeden z nich przebija się przez śnieg, stąd jego nazwa.','Fiołek kwitnie wiosną, mak latem w zbożu.','Przebiśnieg, fiołek, mak, wrzos.']}
 },
 gloss:{
  rym:'podobne brzmienie końcówek wyrazów, np. wodę i pogodę',
  paproć:'roślina leśna; według legendy w Noc Kupały zakwita na jedną chwilę',
  wianek:'okrągła ozdoba spleciona z kwiatów i ziół',
  'świętojański':'związany z nocą świętego Jana, najkrótszą nocą roku',
  'klin':'kawałek metalu lub drewna w kształcie trójkąta, wbijany, by coś rozłupać',
  'raróg':'w dawnych wierzeniach ognisty ptak, czasem pomocnik, czasem zguba'
 },
 quests:{
  ch4:{title:'Rozdział 4: Noc Kupały',after:'ch3',auto:1,
   onStart:[['tile','farm',27,0,'='],['say',[['Żarek','{name}, dziś najkrótsza noc w roku. Noc Kupały. Cała wieś idzie na polanę na północ od zagrody.'],['Żarek','Na polanie stoi pieczęć ognia. Jeśli ktoś chce ją złamać, dziś ma najlepszą okazję: wszyscy patrzą w ogień, nikt na kamienie.'],['','Na północnym skraju zagrody ktoś wydeptał nową ścieżkę.']]]],
   steps:[
   {text:'Idź na Polanę Kupały (ścieżka na północy zagrody)',on:{enter:'polana'},do:[['say',[['','Polana płonie [[świętojańskimi|świętojański]] ogniskami. Ktoś gra na skrzypcach, ktoś śpiewa, dziewczęta plotą [[wianki|wianek]].']]]]},
   {text:'Porozmawiaj z Jagną przy ognisku',on:{talk:'jagna'},do:[
    ['say',[['Jagna','O, {g:strażnik|strażniczka} Ostoi! Pomożesz mi z piosenką? Zawsze się gubię na końcu.']]],
    ['riddle','wianek'],
    ['say',[['Jagna','Pogodę! No tak. Dziękuję.'],['Jagna','Słuchaj... ktoś ukradł kwiat [[paproci|paproć]], który kowal znalazł w borze. Kowal Bogumił, Bożena i ja kłócimy się, kto co widział. Rozsądzisz?']]]]},
   {text:'Rozsądź kłótnię o kwiat paproci (porozmawiaj z kowalem)',on:{talk:'bogumil'},do:[
    ['riddle','klamcy'],
    ['say',[['Kowal Bogumił','No właśnie. Ja mówię prawdę. Kwiat zabrał wysoki chłop w skórzanym płaszczu. Poszedł w stronę kamienia na wschodzie polany.'],['Kowal Bogumił','Kwiat paproci otwiera każdy zamek. Także zamki, których nie widać.'],['Żarek','{name}. Radomir nosi skórzany płaszcz.']]]]},
   {text:'Uwij ochronny wianek dla pieczęci (porozmawiaj z Jagną)',on:{talk:'jagna'},do:[
    ['say',[['Jagna','Ochronny wianek? Mirosława mówiła, że pleciony we właściwej kolejności chroni kamień przed ogniem. Pomóż mi go ułożyć.']]],
    ['riddle','wianek_ziol'],
    ['say',[['Jagna','Gotowe! Połóż go na pieczęci ognia. Tylko szybko, zaraz północ.']]]]},
   {text:'Połóż wianek na pieczęci ognia (wschód polany)',on:{use:['polana',21,2]},do:[
    ['say',[['','Kładziesz wianek na kamieniu. Zioła syczą, ale trzymają. Pieczęć przestaje drżeć.'],['Żarek','Teraz czekamy. Po zmroku ktoś tu przyjdzie. Czuję to.']]]]},
   {text:'Czuwaj przy pieczęci ognia po 20:00',on:{defeat:'rarog'},do:[
    ['tile','polana',21,2,'o'],['flag','zdrada'],
    ['say',[['','Raróg rozsypuje się w iskry. Ale gdy się odwracasz, pieczęć ognia jest już pęknięta, a Radomira nie ma.'],
     ['','Na kamieniu zostawił kartkę: „Wiesława żyje. Jest po drugiej stronie pieczęci. Kiedy wszystkie pękną, wróci. Pomyśl o tym, zanim znowu stanesz mi na drodze”.'],
     ['Żarek','On kłamie. Musi kłamać. Prawda, {name}?'],
     ['','Żarek nie patrzy ci w oczy. Pierwszy raz, odkąd go znasz.']]],
    ['journal','Kartka Radomira znaleziona na pieczęci ognia: „Wiesława żyje. Jest po drugiej stronie pieczęci. Kiedy wszystkie pękną, wróci”.'],
    ['give','pioro',2],['money',200],['note','Rozdział 4 ukończony']]}
  ]}
 }
});
