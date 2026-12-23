// Rozdział 7: Serce Ostoi (wiosna, rok 2) — pieczęć serca pod zagrodą, finał i trzy zakończenia
OSTOJA.add({
 looks:{
  wieslawa:{skin:'#e8c0a0',hair:'#d8d8d8',coat:'#4a5a3a',coat2:'#3a4a2e',pants:'#3a3028',boots:'#2b2220',long:1}
 },
 moves:{
  zapomnienie:{n:'Zapomnienie',el:'mrok',pow:12,daze:.25},glod:{n:'Głód wieków',el:'mrok',pow:15,acc:.75},szept_imion:{n:'Szept imion',el:'duch',pow:10},cien:{n:'Cień pieczęci',guard:1}
 },
 species:{
  bezimienny:{n:'Bezimienny',el:'mrok',hp:70,moves:['zapomnienie','glod','szept_imion','cien'],boss:1,glow:1}
 },
 ents:[{map:'farm',id:'serce_wejscie',sprite:'ognik',x:15,y:15,if:{q:['ch7',4]},touch:[['say',[['Żarek','Serce wciąż bije pod kamieniem. Wracamy, {name}. Tym razem się przygotujmy.']]],['warp','serce',10,11,1]]}],
 maps:{
  serce:{name:'Serce Ostoi',dark:.5,rows:[
   "VVVVVVVVVVVVVVVVVVVV",
   "VVVVVVVvvvvvvVVVVVVV",
   "VVVVVvvvvvvvvvvVVVVV",
   "VVVVvvvvvAvvvvvvVVVV",
   "VVVvvvvvvvvvvvvvvVVV",
   "VVvvvvvvvvvvvvvvvvVV",
   "VVvvvvvvvvvvvvvvvvVV",
   "VVVvvvvvvvvvvvvvvVVV",
   "VVVVvvvvvvvvvvvvVVVV",
   "VVVVVVvvvvvvvvVVVVVV",
   "VVVVVVVVvvvvVVVVVVVV",
   "VVVVVVVVVvvVVVVVVVVV",
   "VVVVVVVVVvvVVVVVVVVV",
   "VVVVVVVVVVVVVVVVVVVV"],
   signs:[{x:9,y:3,lines:[['','Serce Ostoi. Ostatnia pieczęć bije powoli jak stare serce.']]}],
   ents:[{id:'bezimienny',sprite:'bezimienny',x:9,y:5,if:{q:['ch7',4]},touch:[['say',[['','Ciemność nad sercem gęstnieje i otwiera oczy. Nie ma twarzy. Ma tylko głód i tysiące szeptów.'],['Bezimienny','JESTEM WSZYSTKIM, CO ZAPOMNIANO. ODDAJ MI SWOJE IMIĘ, {name}.'],['Radomir','Nie! To nie tak miało być! Gdzie one są? Obiecałeś!'],['Żarek','Teraz albo nigdy, {name}! Wszystko, czego się nauczyliśmy!']]],['heal'],['battle','bezimienny',24]]}]
  }
 },
 npcs:{
  radomir_s:{name:'Radomir',look:'radomir',map:'serce',x:13,y:5,dir:2,if:{qmin:['ch7',1]},talk:[{lines:[['Radomir','...']]}]}
 },
 riddles:{
  kolejnosc:{title:'Pamięć pieczęci',type:'order',prompt:'Serce Ostoi pyta głosem wszystkich kamieni naraz:\n„W jakiej kolejności pękały moje pieczęcie?”\nUłóż sześć pieczęci od pierwszej do ostatniej.',choices:['Ogień','Sad','Wiatr','Woda','Duch','Kamień'],answers:['Sad|Woda|Kamień|Ogień|Duch|Wiatr'],hints:['Pierwsza pękła wiosną w twoim sadzie, ostatnia zimą w górach.','Wiosna: sad i jezioro. Lato: kopalnia i Noc Kupały. Jesień: Dziady. Zima: szczyt.','Sad, Woda, Kamień, Ogień, Duch, Wiatr.']},
  imie:{title:'Imię tego, który nie ma imienia',type:'text',prompt:'Radomir krzyczy: „On nie ma imienia! Jak można walczyć z czymś, czego nie da się nazwać?”\nŻarek szepcze: „Nazwij go tak, jak nazywa się kogoś bez domu: bezdomny. Bez radości: bezradny...”\nJakim jednym słowem nazwiesz kogoś bez imienia?',answers:['bezimienny'],hints:['Przedrostek „bez-” znaczy „nie mający czegoś”.','Bez + imię = bez...imienny.','Odpowiedź: BEZIMIENNY.'],learn:'przedrostek'},
  straznicy:{title:'Dwoje drzwi w sercu',type:'choice',prompt:'Przed tobą dwoje drzwi z korzeni. Za jednymi jest Wiesława, za drugimi wieczna ciemność. Przy drzwiach stoją dwa cienie. Jeden zawsze mówi prawdę, drugi zawsze kłamie. Nie wiesz, który jest który.\nMożesz zadać jedno pytanie jednemu cieniowi. Co zrobisz?',choices:['Zapytam: „Które drzwi prowadzą do Wiesławy?” i wejdę w te','Zapytam: „Które drzwi wskazałby drugi cień?” i wejdę w przeciwne','Zapytam: „Czy kłamiesz?” i wejdę w lewe','Nie zapytam o nic i wejdę w prawe'],answers:['Zapytam: „Które drzwi wskazałby drugi cień?” i wejdę w przeciwne'],hints:['Pytanie musi dać tę samą odpowiedź bez względu na to, którego cienia zapytasz.','Jeśli zapytasz jednego cienia o zdanie drugiego, kłamstwo zawsze pojawi się w odpowiedzi dokładnie raz.','Zapytaj o to, co wskazałby drugi cień, i wybierz przeciwne drzwi.']}
 },
 gloss:{
  przedrostek:'cząstka na początku wyrazu, która zmienia jego znaczenie, np. bez- w słowie „bezdomny”',
  'bezimienny':'nie mający imienia',
  'poświęcenie':'oddanie czegoś cennego dla dobra innych',
  'układ':'umowa między dwiema stronami',
  'wieczność':'czas, który nigdy się nie kończy'
 },
 endings:{
  reseal:{title:'Zakończenie: Strażnik',text:'Kładziesz dłonie na sercu Ostoi, a Żarek wlewa w nie swój ogień. Siedem pieczęci zrasta się jedna po drugiej: wiatr, duch, ogień, kamień, woda, sad. Serce.\n\nBezimienny zasypia. Nie umiera. Czeka.\n\nZ korzeni wychodzi Wiesława, chuda i siwa, ale żywa. Patrzy na ciebie długo i mówi tylko: „Wiedziałam, że dasz radę, {name}”.\n\nRadomir zostaje w Ostoi. Co noc pilnuje kamieni, które kiedyś kruszył. Nikt mu tego nie kazał.\n\nOstoja ma teraz dwoje strażników. A pod ziemią coś śpi i słucha.'},
  destroy:{title:'Zakończenie: Płomień',text:'Żarek patrzy na ciebie po raz ostatni. „Ktoś musi spłonąć, żeby on zniknął. Lepiej ja niż ty, {name}”.\n\nDuch ogniska rzuca się w ciemność i wybucha światłem jaśniejszym niż Noc Kupały. Bezimienny krzyczy tysiącem głosów i znika. Na zawsze.\n\nZ korzeni wychodzi Wiesława. Radomir klęczy w popiele i płacze, bo w ostatniej chwili usłyszał głos córki: „Tato, idź do domu”.\n\nW zagrodzie palenisko już się nie zapala samo. Musisz rozpalać je co rano. Czasem w żarze widzisz małe, rozżarzone oczy. Może to tylko iskry.'},
  bargain:{title:'Zakończenie: Układ',text:'„Jedna noc w roku”, mówisz. „Dostaniesz jedną noc w roku. Noc Dziadów. Wtedy umarli mogą wrócić. W zamian oddasz Wiesławę i zaśniesz”.\n\nBezimienny się śmieje. Jego śmiech brzmi jak ziemia, która osuwa się do grobu. Przyjmuje układ.\n\nWiesława wraca, ale nie wszystko w niej wróciło. Czasem zapomina twojego imienia. Radomir co roku w Noc Dziadów rozmawia z żoną i córką przy pieczęci duchów. Jest szczęśliwy. Przez jedną noc.\n\nA Bezimienny co roku jest odrobinę silniejszy. Ostoja ma czas. Ale nie wieczność.'}
 },
 quests:{
  ch7:{title:'Rozdział 7: Serce Ostoi',after:'ch6',auto:1,
   onStart:[['season',4],['say',[['','Wiosna, rok później. Śnieg topnieje, a ziemia pod zagrodą drży co noc.'],['Żarek','{name}. Kamień w sadzie. Ten pierwszy, pęknięty. Słyszę spod niego bicie serca.'],['Żarek','Radomir zszedł pod ziemię. Jeśli otworzy serce, wszystko się skończy. Idziemy?']]]],
   steps:[
   {text:'Zejdź pod pęknięty kamień w sadzie',on:{use:['farm',15,14]},do:[
    ['say',[['','Kładziesz rękę na pękniętym kamieniu. Ziemia się rozstępuje, a ty spadasz w ciemność pachnącą korzeniami.']]],
    ['warp','serce',10,11,1]]},
   {text:'Zbadaj serce Ostoi na środku jaskini',on:{use:['serce',9,3]},do:[
    ['riddle','kolejnosc'],
    ['say',[['','Serce Ostoi rozbłyska. Na ścianach widzisz cienie wszystkich miejsc, które odwiedziłeś: sad, jezioro, kopalnię, polanę, cmentarz, szczyt.'],['','Przy sercu stoi Radomir z ostatnim klinem w dłoni. Jego ręce drżą.']]]]},
   {text:'Porozmawiaj z Radomirem',on:{talk:'radomir_s'},do:[
    ['say',[['Radomir','Przyszedłeś. Przyszłaś. Wiesława też by przyszła.'],['Radomir','Obiecał mi, że je odda. Żonę. Córkę. Wystarczy otworzyć serce. Ale on nie ma imienia, a ja nie wiem, jak się pyta o prawdę kogoś bez imienia.']]],
    ['riddle','imie'],
    ['say',[['Radomir','Bezimienny. Tak. Ktoś bez imienia nie może niczego obiecać, bo nie ma czym przysiąc.'],['Radomir','Oszukał mnie. Przez siedem pór roku łamałem kamienie dla kłamstwa.'],['Żarek','Za sercem są dwoje drzwi z korzeni. Wiesława jest za jednymi. Czuję ją.']]]]},
   {text:'Znajdź właściwe drzwi do Wiesławy (przy sercu)',on:{use:['serce',9,3]},do:[
    ['riddle','straznicy'],
    ['say',[['','Kłamliwy cień rozpada się w pył. Drzwi z korzeni otwierają się i widzisz ją: Wiesława śpi zawieszona w sieci czarnych korzeni.'],['','Ale serce Ostoi pęka. Klin Radomira jest już w środku. Ciemność się budzi.']]]]},
   {text:'Stań przed Bezimiennym',on:{defeat:'bezimienny'},do:[
    ['say',[['','Bezimienny cofa się w głąb serca, osłabiony, ale żywy. Korzenie wokół Wiesławy pękają.'],['Wiesława','{name}... Teraz ty decydujesz. Ja miałam swoją szansę.']]],
    ['choice','Wiesława','Co zrobisz z Bezimiennym?',[
     ['Zapieczętuję go na nowo',[['end','reseal']]],
     ['Zniszczę go, nawet za wysoką cenę',[['lose','zarek'],['join','iskrzyk',22],['end','destroy']]],
     ['Zawrę z nim układ',[['end','bargain']]]]],
    ['warp','farm',15,15,1]]}
  ]}
 }
});
