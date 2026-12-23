// Rozdział 6: Zamarznięty Szczyt (zima) — przełęcz, pieczęć wiatru, zbieranie sojuszników
OSTOJA.add({
 looks:{
  jakub:{skin:'#d8a07a',hair:'#6a4a2a',coat:'#8a7a6a',coat2:'#6a5a4a',pants:'#4a4038',boots:'#2b2220',beard:'#6a4a2a'}
 },
 items:{
  szron:{n:'Szron w słoiku',price:32,icon:{t:'butelka',c:'#e8f4ff'}},
  ciupaga:{n:'Pasterska ciupaga',key:1}
 },
 moves:{
  podmuch:{n:'Podmuch',el:'powietrze',pow:9},wir_sniezny:{n:'Śnieżny wir',el:'powietrze',pow:5,daze:.45},skok:{n:'Skok',el:'powietrze',pow:12,acc:.8},
  kly:{n:'Lodowe kły',el:'woda',pow:12},zamiec:{n:'Zamieć',el:'powietrze',pow:7,daze:.45},szron_m:{n:'Szron',el:'woda',pow:16,acc:.7}
 },
 species:{
  wichrak:{n:'Wichrak',el:'powietrze',hp:30,moves:['podmuch','wir_sniezny','skok'],likes:'rzodkiewka',yield:'szron'},
  zmarzlak:{n:'Zmarzlak',el:'woda',hp:100,moves:['kly','zamiec','szron_m'],boss:1}
 },
 exits:[{map:'kopalnia',x:23,y:7,to:'szczyt',tx:1,ty:12,dir:3}],
 maps:{
  szczyt:{name:'Zamarznięty Szczyt',dark:.05,rows:[
   "NNNNNNNNNNNNNNNNNNNNNNNN",
   "NNnnnnNNNNnnnnnnNNNNNNNN",
   "NnnnnnnnNnnnnnnnnnnnOnNN",
   "NnnNNnnnnnnnNNnnnnnnnnnN",
   "NnnNNnnnnnnnNNnnnggnnnnN",
   "NnnnnnnnnnnnnnnnggggnnNN",
   "NNnnnnggnnnnnnnnnggnnnNN",
   "NnnnngggnnnnNNnnnnnnnnnN",
   "NnnnnnggnnnnNNnnnnfnnnnN",
   "NnnnnnnnnnnnnnnnnnnnnnNN",
   "NNnnnnnnnNNnnnnnnnnnnnNN",
   "NnnnnnnnnNNnnnnggnnnnnnN",
   "vnnnnnnnnnnnnnggggnnnnNN",
   "NNnnnnnnnnnnnnnggnnnnNNN",
   "NNNNnnnnnnnnnnnnnnnNNNNN",
   "NNNNNNNNNNNNNNNNNNNNNNNN"],
   exits:[{x:0,y:12,to:'kopalnia',tx:22,ty:7,dir:2}],
   enc:{tile:'g',rate:.1,day:[['wichrak',18,19,2],['kamieniuch',17,18,1]],night:[['wichrak',19,20,1],['cieniak',19,20,2]]},
   signs:[{x:20,y:2,lines:[['','Pieczęć wiatru gwiżdże cicho, jak ktoś, kto boi się zasnąć.']]},{x:18,y:8,lines:[['','Ognisko pasterzy. Jedyne ciepło na całej przełęczy.']]}],
   ents:[{id:'zmarzlak',sprite:'zmarzlak',x:20,y:4,if:{q:['ch6',4],night:1},touch:[['say',[['','Śnieg zaczyna wirować. Z zamieci wyłania się wilk z lodu, wielki jak koń. Jego oczy świecą fioletem pieczęci.'],['Pasterz Jakub','Zmarzlak! Wszyscy do mnie! Ognie wyżej!'],['','Za twoimi plecami zapalają się pochodnie. Przyszli wszyscy, których przekonałeś. Wichraki krążą nad głowami.']]],['battle','zmarzlak',20]]}]
  }
 },
 npcs:{
  jakub:{name:'Pasterz Jakub',look:'jakub',map:'szczyt',x:17,y:8,dir:3,talk:[
   {if:{qmin:['ch6',6]},lines:[['Pasterz Jakub','Przełęcz stoi. Owce całe. A ty idź już, idź tam, gdzie musisz.']]},
   {lines:[['Pasterz Jakub','Na przełęczy zimą nie ma przyjaciół. Są tylko ci, co przeżyli.']]}]},
 },
 riddles:{
  pasterze:{title:'Trzech pasterzy',type:'choice',prompt:'Na przełęczy pasą trzej pasterze: Jakub, Maciej i Szymon. Każdy pasie co innego: owce, kozy albo krowy.\n• Jakub nie pasie ani owiec, ani kóz.\n• Szymon nie pasie kóz.\nKto pasie kozy?',choices:['Jakub','Maciej','Szymon'],answers:['Maciej'],hints:['Z pierwszej wskazówki wiesz, co pasie Jakub.','Jakub pasie krowy. Zostają owce i kozy dla Macieja i Szymona.','Szymon nie pasie kóz, więc kozy pasie Maciej.']},
  dziura:{title:'Zagadka przełęczy',type:'text',prompt:'Stary pasterz uśmiecha się bez zębów:\n„Im więcej ze mnie zabierasz, tym większa się robię.\nCzym jestem?”',answers:['dziura'],hints:['Nie myśl o rzeczy, tylko o braku rzeczy.','Kopiesz w ziemi, zabierasz ziemię, a ona rośnie.','Odpowiedź: DZIURA.']},
  kwadraty:{title:'Dzwonki wiatru',type:'code',len:2,prompt:'Na pieczęci wiszą lodowe dzwonki. Każdy dzwoni tyle razy:\n1, 4, 9, 16, 25, ?\nIle razy zadzwoni następny?',answers:['36'],hints:['Spójrz na pierwiastki tych liczb: 1, 2, 3, 4, 5...','To kwadraty kolejnych liczb: 1×1, 2×2, 3×3...','6 × 6 = 36.']},
  sojusz:{title:'Mowa pasterzy',type:'choice',prompt:'Jakub mówi: „Jak wilk przyjdzie, nie będzie co zbierać. Trzeba się zebrać, zanim się rozbierze”.\nPasterz gra słowami. Które słowo znaczy tu „zgromadzić się razem”?',choices:['zbierać','zebrać się','rozebrać','przyjść'],answers:['zebrać się'],hints:['Szukaj słowa z „się”: ludzie robią coś razem.','„Zbierać” to np. grzyby. Ludzie, którzy się spotykają, ...','„Zebrać się”.'],learn:'zebrać się'}
 },
 gloss:{
  'przełęcz':'obniżenie między szczytami, którędy prowadzi droga przez góry',
  'ciupaga':'laska pasterska z małym toporkiem na końcu',
  'zamieć':'silny wiatr ze śniegiem',
  'szron':'biały, lodowy nalot na trawie i gałęziach w mroźne dni',
  'zebrać się':'spotkać się w jednym miejscu, zgromadzić',
  'sojusznik':'ktoś, kto walczy po twojej stronie'
 },
 quests:{
  ch6:{title:'Rozdział 6: Zamarznięty Szczyt',after:'ch5',auto:1,
   onStart:[['season',3],['tile','kopalnia',23,7,'v'],['say',[['','Spadł pierwszy śnieg. Bór zamarł, a noce są tak długie, że dzień trwa ledwie chwilę.'],['Żarek','Zostały dwie pieczęcie przed tą ostatnią, pod naszą zagrodą. Jedna z nich jest na szczycie za kopalnią. Wawrzyn mówi, że ściana na wschodzie sztolni się osunęła.'],['Żarek','Radomir będzie tam pierwszy. Tym razem nie damy rady sami. Potrzebujemy [[sojuszników|sojusznik]].']]]],
   steps:[
   {text:'Przejdź przez kopalnię na Zamarznięty Szczyt (wschodni koniec sztolni)',on:{enter:'szczyt'},do:[['say',[['','Wiatr tnie twarz jak nóż. Na [[przełęczy|przełęcz]] pali się jedno ognisko. Przy nim siedzi pasterz z [[ciupagą|ciupaga]].']]]]},
   {text:'Porozmawiaj z pasterzem przy ognisku',on:{talk:'jakub'},do:[
    ['say',[['Pasterz Jakub','Strażnik z doliny? Pierwszy od lat. Wiesława przychodziła tu co zimę.'],['Pasterz Jakub','Pomogę ci, jeśli masz głowę. Na górze głupi nie przeżyje. Powiedz mi najpierw, kto u nas pasie kozy.']]],
    ['riddle','pasterze'],
    ['say',[['Pasterz Jakub','Maciej, zgadza się. Dobrze liczysz.'],['Pasterz Jakub','Ale to za mało. Stary dziadek z gór zadaje jedną zagadkę każdemu, kto chce, żeby górale za nim poszli.']]],
    ['riddle','dziura'],
    ['say',[['Pasterz Jakub','Dziura! Ha! Zapamiętam, jak dziadek się zdziwi.'],['Pasterz Jakub','Dobrze. Górale staną z tobą. Ale wichraki, duchy wiatru, słuchają tylko pieczęci. Idź do niej i posłuchaj, co dzwoni.']]],
    ['give','ciupaga',1]]},
   {text:'Odczytaj dzwonki pieczęci wiatru (północny wschód)',on:{use:['szczyt',20,2]},do:[
    ['riddle','kwadraty'],
    ['say',[['','Dzwonki milkną. Ze wszystkich stron zlatują się wichraki, białe jak śnieg, i siadają wokół pieczęci jak straż.'],['Żarek','Przyjęły cię. Duchy wiatru będą walczyć z nami.']]]]},
   {text:'Zbierz pasterzy przed nocą (porozmawiaj z Jakubem)',on:{talk:'jakub'},do:[
    ['riddle','sojusz'],
    ['say',[['Pasterz Jakub','O, rozumiesz góralską mowę. To się zbierzemy. Pochodnie, owczarki, wszystko.'],['Pasterz Jakub','Jak zapadnie zmrok, stań przy pieczęci. My będziemy za tobą.']]],['heal']]},
   {text:'Pilnuj pieczęci wiatru po zmroku (20:00), razem z sojusznikami',on:{defeat:'zmarzlak'},do:[
    ['tile','szczyt',20,2,'o'],
    ['say',[['','Zmarzlak pęka jak lód na rzece. Ale za zamiecią, przy pieczęci, stoi Radomir. Uderza klinem tylko raz.'],['Radomir','Przepraszam. Naprawdę. Zostało tylko serce. Jest pod twoją zagrodą, {name}. Tam, gdzie zawsze było.'],['','Radomir znika w zamieci. Pasterze rzucają się w pogoń, ale wiatr zasypuje ślady.'],['Pasterz Jakub','Wracaj do doliny, {g:chłopcze|dziewczyno}. Kiedy wiosna przyjdzie, będzie po wszystkim. Tak albo inaczej.']]],
    ['give','szron',2],['money',260],['note','Rozdział 6 ukończony']]}
  ]}
 }
});
