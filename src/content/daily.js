// Codzienne życie: rzeczy do zebrania (odnawiają się co rano) i zlecenia na tablicy ogłoszeń we wsi.
// Co rano gra losuje 3 zlecenia z puli (tylko te, których warunek `if` jest spełniony).
OSTOJA.add({
 items:{
  grzyb:{n:'Borowik',food:8,price:18,icon:{t:'grzyb',c:'#8a5a30'}},
  jagody:{n:'Jagody',food:10,price:10,icon:{t:'jagody',c:'#3a4aa0'}},
  dziurawiec:{n:'Ziele dziurawca',price:22,icon:{t:'ziele',c:'#f2d040'}},
  tatarak:{n:'Korzeń tataraku',price:26,icon:{t:'ziele',c:'#8aa050'}},
  krysztal:{n:'Kryształ soli',price:35,icon:{t:'krysztal',c:'#dfe8f0'}},
  bylica:{n:'Bylica',price:30,icon:{t:'kwiat',c:'#b0a0c8'}}
 },
 forage:{
  forest:[{item:'grzyb',on:'.,',n:4},{item:'jagody',on:'g',n:3},{item:'dziurawiec',on:'.',n:2}],
  farm:[{item:'jagody',on:',',n:1}],
  village:[{item:'dziurawiec',on:',',n:1}],
  jezioro:[{item:'tatarak',on:'.,',n:3,if:{qmin:['ch2',1]}},{item:'jagody',on:'g',n:2}],
  kopalnia:[{item:'krysztal',on:'v',n:2,if:{qmin:['ch3',1]}}],
  polana:[{item:'bylica',on:'.,',n:2},{item:'dziurawiec',on:'g',n:2}]
 },
 jobs:{
  // przynieś
  j_grzyby:{t:'bring',item:'grzyb',n:3,pay:45,who:'Bożena',say:'Trzy borowiki na zupę. Tylko nie mi tu muchomorów!',text:'Bożena: 3 borowiki na zupę',where:'Borowiki rosną w borze na zachód od zagrody.'},
  j_jagody:{t:'bring',item:'jagody',n:3,pay:30,give:['napar',1],who:'Mirosława',say:'Jagody na sok dla chorego dziecka. Odwdzięczę się naparem.',text:'Mirosława: 3 garście jagód',where:'Jagody rosną w wysokiej trawie w borze.'},
  j_rzodkiew:{t:'bring',item:'rzodkiewka',n:2,pay:55,give:['s_rz',3],who:'Sołtys',say:'Na jarmark brakuje mi rzodkiewek. Dam nasiona na nowe.',text:'Sołtys: 2 rzodkiewki na jarmark',where:'Zasiej rzodkiewkę na grządkach, rośnie dwa dni.'},
  j_dziuraw:{t:'bring',item:'dziurawiec',n:2,pay:50,who:'Mirosława',say:'Ziele [[dziurawca]] leczy rany i podobno odpędza złe duchy.',text:'Mirosława: 2 pęczki dziurawca',where:'Żółte kwiatki rosną na polanach w borze.'},
  j_mech:{t:'bring',item:'mech',n:2,pay:40,who:'Cieśla',say:'Mchem uszczelniam zręby chałup. Twoje mchowiki pewnie go dają.',text:'Cieśla: 2 kępy mchu',where:'Mchowiki zostawiają mech, gdy nakarmisz je w korycie.',if:{qmin:['main',2]}},
  j_popiol:{t:'bring',item:'popiol',n:2,pay:35,who:'Bożena',say:'Popiół z dobrego paleniska wybiela płótno lepiej niż słońce.',text:'Bożena: 2 garście popiołu',where:'Żarek zostawia popiół, gdy stworzenia mają co jeść.'},
  j_czosnek:{t:'bring',item:'czosnek',n:2,pay:70,who:'Kowal',say:'Kowadło mam żelazne, ale drzwi drewniane. Czosnek nad progiem, to się liczy.',text:'Kowal: 2 główki czosnku na próg',where:'Czosnek rośnie trzy dni.'},
  j_tatarak:{t:'bring',item:'tatarak',n:2,pay:60,who:'Mirosława',say:'Korzeń tataraku na żołądek. Rośnie tylko przy Czarnym Jeziorze.',text:'Mirosława: 2 korzenie tataraku',if:{qmin:['ch2',1]}},
  j_krysztal:{t:'bring',item:'krysztal',n:2,pay:90,who:'Wawrzyn',say:'Czyste kryształy soli. Na nich się trzyma każda pieczęć.',text:'Wawrzyn: 2 kryształy soli',if:{qmin:['ch3',1]}},
  // przegoń
  j_przegon:{t:'hunt',sp:'*',n:3,pay:55,who:'Sołtys',say:'Coś dzikiego wyjada nam zboże. Przegoń trzy stworzenia z boru, tylko nie zabijaj.',text:'Sołtys: przegoń 3 dzikie stworzenia',where:'Dzikie stworzenia czają się w wysokiej trawie.'},
  j_cienie:{t:'hunt',sp:'cieniak',n:2,pay:80,who:'Radomir',say:'Cieniaki podchodzą pod płoty. Dwa wystarczą, żeby reszta zrozumiała.',text:'Radomir: przegoń 2 cieniaki (nocą)',where:'Cieniaki wychodzą w borze po zmroku.',if:{noflag:'zdrada'}},
  j_kamien:{t:'hunt',sp:'kamieniuch',n:2,pay:90,who:'Wawrzyn',text:'Wawrzyn: uspokój 2 kamieniuchy w kopalni',if:{qmin:['ch3',1]}},
  // zagadki
  j_r1:{t:'riddle',riddle:'d_grzebien',pay:30,text:'Zagadka wypisana kredą na tablicy'},
  j_r2:{t:'riddle',riddle:'d_koty',pay:40,text:'Zakład młynarza: łamigłówka z kotami'},
  j_r3:{t:'riddle',riddle:'d_zolw',pay:30,text:'Nauczycielka szuka kogoś, kto pisze bez błędów'},
  j_r4:{t:'riddle',riddle:'d_sopel',pay:30,text:'Zagadka dziada Ambrożego'},
  j_r5:{t:'riddle',riddle:'d_ojciec',pay:45,text:'Sołtys liczy lata syna'},
  j_r6:{t:'riddle',riddle:'d_dym',pay:30,text:'Brakuje słowa w przysłowiu'},
  j_r7:{t:'riddle',riddle:'d_wisnia',pay:35,text:'Zagadka Bożeny ze straganu'},
  j_r8:{t:'riddle',riddle:'d_slimak',pay:50,text:'Ślimak na słupie przy studni'},
  j_r9:{t:'riddle',riddle:'d_alfabet',pay:35,text:'Kartoteka w szkółce się pomieszała'},
  j_r10:{t:'riddle',riddle:'d_zegar',pay:50,text:'Zegar na wieży bije i bije'},
  j_r11:{t:'riddle',riddle:'d_przyslowie',pay:30,text:'Co znaczy stare przysłowie?'},
  j_r12:{t:'riddle',riddle:'d_mosty',pay:55,text:'Przewoźnik i trzy worki mąki'}
 },
 riddles:{
  d_grzebien:{title:'Zagadka z tablicy',type:'text',prompt:'Ma zęby, a nie gryzie.\nCo to jest?',answers:['grzebień','grzebien'],hints:['Używasz tego codziennie rano.','Zęby są rzędem, z drewna albo z kości.','Grzebień.']},
  d_koty:{title:'Koty młynarza',type:'code',len:1,prompt:'Trzy koty łapią trzy myszy w trzy minuty.\nIle kotów złapie sto myszy w sto minut?',answers:['3'],hints:['Ile myszy łapie jeden kot w trzy minuty?','Jeden kot łapie jedną mysz w trzy minuty. W sto minut złapie ich około 33.','Wystarczą te same 3 koty.']},
  d_zolw:{title:'Bez błędów',type:'choice',prompt:'Które słowo jest napisane poprawnie?',choices:['rzółw','żółw','żułw','rzułw'],answers:['żółw'],hints:['Na początku jest „ż”, nie „rz”.','W środku jest „ó” z kreską.','Żółw.'],learn:'pisownia'},
  d_sopel:{title:'Zagadka dziada',type:'text',prompt:'Rośnie zimą korzeniem do góry,\na wiosną płacze, aż go nie ma.\nCo to?',answers:['sopel','sopel lodu'],hints:['Wisi pod dachem.','Jest zrobiony z wody.','Sopel.']},
  d_ojciec:{title:'Lata sołtysa',type:'code',len:1,prompt:'Sołtys ma 36 lat, a jego syn 6.\nZa ile lat sołtys będzie dokładnie trzy razy starszy od syna?',answers:['9'],hints:['Za x lat: 36 + x = 3 × (6 + x).','36 + x = 18 + 3x, czyli 18 = 2x.','Za 9 lat: 45 i 15.']},
  d_dym:{title:'Przysłowie',type:'choice',prompt:'Uzupełnij przysłowie:\n„Nie ma ___ bez ognia”.',choices:['dym','dymu','dymem','dymie'],answers:['dymu'],hints:['Po „nie ma” stawiamy dopełniacz: kogo? czego?','Nie ma czego? Nie ma...','Dymu.'],learn:'dopełniacz'},
  d_wisnia:{title:'Zagadka Bożeny',type:'text',prompt:'Siedzi panna w czerwonej sukience,\nma kamienne serce, a słodka jak miód.\nKto to?',answers:['wiśnia','czereśnia'],hints:['Rośnie na drzewie w sadzie.','Kamienne serce to pestka.','Wiśnia (albo czereśnia).']},
  d_slimak:{title:'Ślimak na słupie',type:'code',len:1,prompt:'Ślimak wspina się na słup wysoki na 10 metrów. W dzień wchodzi 3 metry w górę, a w nocy zsuwa się 2 metry.\nKtórego dnia dotrze na szczyt?',answers:['8'],hints:['Każda pełna doba to tylko metr w górę. Ale ostatniego dnia nie zsuwa się.','Po 7 dobach jest na 7. metrze.','Ósmego dnia wchodzi z 7 na 10 metrów.']},
  d_alfabet:{title:'Kartoteka szkółki',type:'order',prompt:'Ułóż słowa w kolejności alfabetycznej. Pamiętaj, że w polskim alfabecie po „z” są jeszcze „ź” i „ż”.',choices:['żaba','źrebię','zając','ziarno'],answers:['zając|ziarno|źrebię|żaba'],hints:['Najpierw słowa na zwykłe „z”.','„Zając” przed „ziarno”, bo „a” jest przed „i”.','Zając, ziarno, źrebię, żaba.'],learn:'alfabet'},
  d_zegar:{title:'Zegar na wieży',type:'code',len:2,prompt:'Zegar na wieży o pierwszej bije raz, o drugiej dwa razy i tak dalej.\nIle razy uderzy łącznie od pierwszej do dwunastej (włącznie)?',answers:['78'],hints:['Dodaj 1 + 2 + 3 + ... + 12.','Pary od końców: 1+12, 2+11, 3+10... każda daje 13.','6 par po 13 = 78.']},
  d_przyslowie:{title:'Stare przysłowie',type:'choice',prompt:'Co znaczy przysłowie „Nie chwal dnia przed zachodem słońca”?',choices:['Nie ciesz się z sukcesu, zanim sprawa się nie skończy','Wieczorem jest najpiękniej','Nie wychodź z domu przed świtem','Słońce zawsze zachodzi o tej samej porze'],answers:['Nie ciesz się z sukcesu, zanim sprawa się nie skończy'],hints:['Dzień może się jeszcze zepsuć.','Chodzi o pośpieszną radość.','Nie ciesz się za wcześnie.']},
  d_mosty:{title:'Przewoźnik',type:'code',len:1,prompt:'Przewoźnik ma łódź, do której mieszczą się on i dwa worki mąki. Na drugi brzeg trzeba przewieźć 9 worków.\nIle razy łódź musi przepłynąć przez rzekę (tam i z powrotem liczone osobno)?',answers:['9'],hints:['Jeden kurs na drugi brzeg to dwa worki.','Potrzeba 5 kursów tam. Między nimi łódź wraca pusta.','5 kursów tam i 4 z powrotem = 9.']}
 },
 gloss:{
  'dziurawca':'dziurawiec: roślina lecznicza o żółtych kwiatach, z której robi się herbatki',
  pisownia:'sposób zapisywania słów zgodnie z zasadami',
  'dopełniacz':'przypadek, który odpowiada na pytanie kogo? czego? np. „nie ma dymu”',
  alfabet:'stała kolejność liter, w polskim: a, ą, b, c, ć, ... z, ź, ż'
 }
});
