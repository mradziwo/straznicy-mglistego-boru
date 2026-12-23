// Rozdział 2: Wody Śpiące (wiosna) — Czarne Jezioro, pieczęć wody
OSTOJA.add({
 looks:{
  wiotka:{skin:'#cfe6e0',hair:'#3a8a7a',coat:'#5aa0a0',coat2:'#3a7a7a',pants:'#5aa0a0',boots:'#3a7a7a',long:1},
  bolko:{skin:'#d9a27a',hair:'#5a4030',coat:'#6a5a3a',coat2:'#4a3e28',pants:'#3a3028',boots:'#1d1816',beard:'#5a4030'}
 },
 items:{
  rosa:{n:'Rosa w buteleczce',price:20,icon:{t:'butelka',c:'#9ad8f0'}},
  worek:{n:'Worek z czarnym proszkiem',key:1}
 },
 moves:{
  plusk:{n:'Plusk',el:'woda',pow:7},fala:{n:'Fala',el:'woda',pow:10,acc:.8},mgla:{n:'Mgła',el:'woda',pow:3,daze:.45},
  mul:{n:'Muł',el:'woda',pow:9},wir:{n:'Wir',el:'woda',pow:13,acc:.75},chlod:{n:'Chłód głębin',el:'mrok',pow:6,daze:.4}
 },
 species:{
  rosiczka:{n:'Rosiczka',el:'woda',hp:22,moves:['plusk','mgla','fala'],likes:'rzodkiewka',yield:'rosa'},
  topielczyk:{n:'Topielczyk',el:'woda',hp:26,moves:['mul','chlod']},
  mulica:{n:'Mulica',paint:'gnilec',el:'woda',hp:60,moves:['mul','wir','chlod'],boss:1}
 },
 exits:[{map:'forest',x:31,y:11,to:'jezioro',tx:1,ty:8,dir:3}],
 maps:{
  jezioro:{name:'Czarne Jezioro',dark:.1,rows:[
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "TT...,zzzzzzzzzz.....TTT",
   "T....z~~~~~~~~~~z.....TT",
   "T...z~~~~~~~~~~~~z..O..T",
   "T..z~~~~~~~~~~~~~~z....T",
   "T..z~~~~~~~~~~~~~~z..,.T",
   "T..z~~~~~~~~~~~~~~zz...T",
   "T...z~~~~~~~~~~~~~~z...T",
   "=....z~~~~~~~~~~~~z....T",
   "T.....zzzzzzzzzzzz..r..T",
   "T..gg.......Y.Y......ggT",
   "T.gggg..bbbbbbbb....gggT",
   "T..gg..bbYbbbbYbb....g.T",
   "TT.....bbbbbbbbbb.....TT",
   "TTT..,............,..TTT",
   "TTTTTTTTTTTTTTTTTTTTTTTT"],
   exits:[{x:0,y:8,to:'forest',tx:30,ty:11,dir:2}],
   enc:{tile:'g',rate:.1,day:[['rosiczka',5,6,2],['mchowik',4,5,1]],night:[['topielczyk',6,7,3],['cieniak',5,6,1]]},
   signs:[{x:20,y:3,lines:[['','Kamień pieczęci stoi tuż nad wodą. Litery na nim są mokre, choć nie pada.']]}],
   ents:[{id:'mulica',sprite:'mulica',x:20,y:5,if:{q:['ch2',5],night:1},touch:[['say',[['','Woda przy pieczęci kipi. Z mułu wyłania się coś ogromnego, oblepionego wodorostami.'],['Wiotka','To Mulica! Ktoś ją obudził tą trucizną! Nie pozwól jej dotknąć kamienia!']]],['battle','mulica',8]]}]
  }
 },
 npcs:{
  wiotka:{name:'Wiotka',look:'wiotka',map:'jezioro',x:10,y:10,dir:0,talk:[
   {if:{qmin:['ch2',6]},lines:[['Wiotka','Woda znów jest czysta. Ale pieczęć pękła. Strzeż pozostałych, {name}.']]},
   {lines:[['Wiotka','Słucham wody. Ona mówi więcej niż ludzie.']]}]},
  bolko:{name:'Przewoźnik Bolko',look:'bolko',map:'jezioro',x:3,y:9,dir:3,talk:[
   {lines:[['Przewoźnik Bolko','Wilk, koza i kapusta. Całe życie to samo. A ludzie myślą, że przewoźnik ma łatwo.']]}]}
 },
 riddles:{
  wiotka:{title:'Zagadka rusałki',type:'text',prompt:'Nocą się rodzę, choć matki nie mam.\nRankiem na trawie srebrem się kładę.\nW południe znikam bez śladu.\nKim jestem?',answers:['rosa'],hints:['Szukaj mnie rano na łące. Moczę buty.','Cztery litery. Kropelki wody na trawie o świcie.','Odpowiedź: ROSA.'],learn:'rosa'},
  przeprawa:{title:'Przeprawa Bolka',type:'order',prompt:'Bolko musi przewieźć przez wodę wilka, kozę i kapustę. Łódka mieści przewoźnika i jedną rzecz.\nBez niego wilk zje kozę, a koza zje kapustę.\nUłóż kolejne kursy łodzi (7 kursów).',
   choices:['Koza na drugi brzeg','Wilk na drugi brzeg','Kapusta na drugi brzeg','Wracam pusty','Koza z powrotem'],
   answers:['Koza na drugi brzeg|Wracam pusty|Wilk na drugi brzeg|Koza z powrotem|Kapusta na drugi brzeg|Wracam pusty|Koza na drugi brzeg','Koza na drugi brzeg|Wracam pusty|Kapusta na drugi brzeg|Koza z powrotem|Wilk na drugi brzeg|Wracam pusty|Koza na drugi brzeg'],
   hints:['Koza jest kłopotem w obie strony: z wilkiem i z kapustą. Zacznij od niej.','Sztuczka: w środku przeprawy trzeba zabrać kozę z powrotem.','Koza, pusty, wilk, koza z powrotem, kapusta, pusty, koza.']},
  perly:{title:'Zatruta perła',type:'choice',prompt:'Wiotka ma 9 pereł. Jedna nasiąkła trucizną i jest odrobinę cięższa. Masz wagę szalkową (dwie szalki, bez odważników).\nIle NAJMNIEJ ważeń wystarczy, by na pewno znaleźć ciężką perłę?',choices:['1','2','3','4'],answers:['2'],hints:['Nie waż pereł po dwie. Podziel je na trzy kupki.','Połóż 3 na jednej szalce i 3 na drugiej. Wynik mówi, w której trójce jest ciężka perła.','Dwa ważenia: trójka na trójkę, potem jedna na jedną z wybranej trójki.']},
  przypadki:{title:'Napis na pieczęci wody',type:'choice',prompt:'Na kamieniu wyryto zdanie z dwiema lukami:\n„Strzeż ___ (woda) przed ___ (ogień)”.\nKtóre słowa pasują?',choices:['wodę, ogień','wody, ogniem','wodzie, ogniu','wodą, ognia'],answers:['wody, ogniem'],hints:['„Strzec” łączy się z pytaniem: kogo? czego?','Po „przed” pytamy: kim? czym? To narzędnik.','„Strzeż wody przed ogniem”.'],learn:'przypadek'}
 },
 gloss:{
  rosa:'krople wody, które nocą osiadają na trawie',
  'rusałka':'w dawnych wierzeniach duch wody, zwykle młoda kobieta o zielonych włosach',
  'przewoźnik':'człowiek, który przewozi ludzi łodzią przez rzekę lub jezioro',
  'śnięty':'o rybie: martwy, nieżywy',
  'muł':'błotnisty osad na dnie jeziora lub rzeki',
  'szalka':'płaska misa wagi; na wadze szalkowej porównuje się ciężar dwóch rzeczy',
  przypadek:'forma rzeczownika zależna od pytania, np. kogo? czego? (dopełniacz), kim? czym? (narzędnik)',
  'trucizna':'substancja, która szkodzi lub zabija'
 },
 quests:{
  ch2:{title:'Rozdział 2: Wody Śpiące',after:'main',auto:1,
   onStart:[['tile','forest',31,11,'='],['say',[['Żarek','{name}, czujesz? Od wschodu wiatr niesie zgniły zapach. Jakby całe jezioro... umierało.'],['Żarek','Za borem jest Czarne Jezioro. Tam mieszkają rusałki. Jeśli woda choruje, pieczęć wody jest w niebezpieczeństwie.'],['','Na wschodnim skraju boru, gdzie rosły splecione drzewa, otworzyła się wąska ścieżka.']]]],
   steps:[
   {text:'Idź nad Czarne Jezioro (ścieżka na wschodzie boru)',on:{enter:'jezioro'},do:[['say',[['','Woda jest czarna i nieruchoma. Przy brzegu unoszą się [[śnięte|śnięty]] ryby.'],['Żarek','Tam, przy trzcinach. Ktoś stoi po kolana w wodzie i ma zielone włosy. To [[rusałka]].']]]]},
   {text:'Porozmawiaj z rusałką Wiotką',on:{talk:'wiotka'},do:[
    ['say',[['Wiotka','Człowiek. Kolejny człowiek. To wy zatruliście moją wodę.'],['Żarek','Ej! To {g:strażnik|strażniczka} Ostoi. Krew Wiesławy.'],['Wiotka','Krew Wiesławy... Wiesława znała mowę wody. Jeśli ty też, odpowiesz na moje pytanie.']]],
    ['riddle','wiotka'],
    ['say',[['Wiotka','Znasz mowę wody. Dobrze. Słuchaj więc: trzy noce temu ktoś przypłynął łodzią na południowe trzciny i wrzucił coś do wody. Od tamtej pory ryby śpią i nie budzą się.'],['Wiotka','Stary [[przewoźnik]] Bolko widział tę łódź. Ale Bolko nic nie robi za darmo.']]]]},
   {text:'Przekonaj przewoźnika Bolka, by zawiózł cię na trzciny',on:{talk:'bolko'},do:[
    ['say',[['Przewoźnik Bolko','Na trzciny? Zawiozę. Ale najpierw pokaż, że masz głowę na karku. Mam dla ciebie zagadkę przewoźników.']]],
    ['riddle','przeprawa'],
    ['say',[['Przewoźnik Bolko','Ha! Głowa jak u wójta. Wskakuj.'],['','Łódź sunie przez czarną wodę. W trzcinach, przywiązany do pala, wisi skórzany worek. Sączy się z niego czarny proszek.'],['','Na worku wypalono znak: trzy równoległe pazury.'],['Przewoźnik Bolko','Łódź była mała, wiosłował ktoś wysoki. W płaszczu. Więcej nie widziałem, mgła była gęsta.']]],
    ['give','worek',1]]},
   {text:'Pokaż worek Wiotce',on:{talk:'wiotka'},do:[
    ['say',[['Wiotka','[[Trucizna]] z kamiennego węgla i wilczej jagody. Tylko łowcy potworów znają ten przepis.'],['Wiotka','Trucizna zebrała się w moich perłach. Muszę znaleźć tę jedną zatrutą, zanim zatruje resztę. Ale każde ważenie boli wodę.']]],
    ['riddle','perly'],
    ['say',[['Wiotka','Dwa ważenia. Mądrze. Zatruta perła już nie skrzywdzi wody.'],['Wiotka','Ale pieczęć wody wciąż drży. Napis na niej się zatarł. Odczytaj go, a wzmocnisz pieczęć przed nocą.']]],
    ['take','worek',1]]},
   {text:'Odczytaj napis na pieczęci wody (wschodni brzeg)',on:{use:['jezioro',20,3]},do:[
    ['riddle','przypadki'],
    ['say',[['','Litery rozjarzają się na niebiesko. Woda wokół kamienia zaczyna wirować.'],['Wiotka','Za późno! Trucizna obudziła coś na dnie. Wróci tu nocą, po pieczęć. Bądź tu po zmroku.'],['Żarek','Czosnek nie pomoże na wodne stwory. Potrzebujemy siły. Może Rosiczka z płycizny by pomogła?']]]]},
   {text:'Obroń pieczęć wody nocą, po 20:00',on:{defeat:'mulica'},do:[
    ['tile','jezioro',20,3,'o'],
    ['say',[['','Mulica rozpada się w czarny [[muł]]. Ale kamień pieczęci pęka z trzaskiem.'],['Wiotka','Druga pieczęć... Ktoś chciał, żeby pękła, i użył do tego jeziora.'],['Żarek','Trzy pazury na worku. Trzy blizny na twarzy Radomira. Mówię tylko, co widzę.'],['Wiotka','Weź ode mnie podarunek. Rosiczki będą ci ufać.']]],
    ['give','rosa',2],['money',120],['note','Rozdział 2 ukończony']]}
  ]}
 }
});
