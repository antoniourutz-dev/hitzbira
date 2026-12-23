'use strict';
// HitzBira's level path and the subject index share lesson IDs. Page numbers
// are reference points in Zubiri & Zubiri, Euskal Gramatika Osoa (2012).
function HBIndex(env,g){
 const {db,show,link,back,btn,esc,go,I,save,D,root}=env;
 const groups=[
  ['Hotsak eta idazkera','Idazkera eta ahoskera','Azentua','Ortografia eta puntuazioa'],
  ['Perpausaren osagaiak','Sintagmak','Izena','Izenordaina','Determinatzaileak','Adjektiboa','Adberbioa','Maila eta konparazioa'],
  ['Deklinabidea','Mugatasuna eta erabilera','Kasuak banan-banan','Kasuak alderatu'],
  ['Aditza','Aspektua eta denbora','Laguntzaileak','Aditz trinkoak','Agintera','Baldintza','Lokuzioak','Aditzaren erregimena','Forma jokatugabeak','Arazleak','Partikulak','Hitanoa'],
  ['Perpausa','Esaldi motak','Hitzen ordena'],
  ['Perpaus elkartua','Lotura motak','Juntadura','Menderakuntza'],
  ['Testua','Kohesioa','Lokailuak','Testu-antolatzaileak'],
  ['Nozioak eta esapideak','Denbora','Ordua','Data','Eguraldia','Sentipenak','Koloreak eta zaporeak','Kortesia','Kopuruak']
 ];
 const framing={
  "1.1": "Bereizi entzundakoa eta idatziko duzuna. «Ez da» bi hitz dira, nahiz eta elkarrizketan maiz elkartuta entzun. Idatzi lehenik zati bakoitza bere aldetik eta irakurri gero dena ozen. Ahoskera naturala eta idazkera zaindua ez dira beti letraz letra bat etorriko.",
  "1.2": "Esan «Miren etorri da» bi aldiz. Lehenik, erantzun «Nor etorri da?» galderari. Ondoren, adierazi azkenean etorri dela. Entzun non jarri duzun indarra. Bereizi hitzaren ohiko azentua eta esaldi osoaren doinua, hizkera guztiek ez baitute eredu bera.",
  "1.3": "Alderatu «Goazen jatera, lagunak» eta «Goazen lagunak jatera». Lehenengoan, lagunak solaskideak dira eta komak deia bereizten du. Bigarrenean, lagunak hitza jan aditzaren osagarri gisa uler liteke. Idazkera berrikustean, aztertu zein diren multzoak eta nork egiten duen zer.",
  "2.1": "Bilatu lehenik aditza eta galdetu zer osagai behar dituen. «Etxe zaharreko ate berdea ireki dute» esaldian, zer ireki dute? Ez etxea, atea baizik. Ordeztu izen multzo osoa hau hitzaz. Horrela antzemango diozu multzoaren mugari.",
  "2.2": "Izenak zer adierazten duen jakiteko, begiratu nola zenbatzen den. Ura esatean gaia aipatzen dugu. Bi botila ur esatean, berriz, neurria. Kafetegi batean «bi ur» ere eska daitezke, egoerak zehazten duelako zer unitate ulertzen den.",
  "2.3": "Izenordain batek zer izen ordezkatzen duen argitu behar da. «Jonek Iker ikusi du eta hark agurtu du» esaldiak zalantza eragin badezake, idatzi bi izenak berriro eta marraztu nork nor agurtu duen. Ondoren aukeratu zer ezaba daitekeen.",
  "2.4": "Izen baten inguruan bi datu bereiz daitezke. Zenbat dira? Zein dira? «Hiru giltza» esanda kopurua dakigu. «Hiru giltza horiek» esanda multzo zehatza ere badakigu. Azken osagaiari begiratu kasua jartzerakoan.",
  "2.5": "Alderatu «etxe zaharra» eta «harrizko etxea». Batak nolakoa den dio eta besteak zerez egina dagoen. Lotu biak izen berari. «Harrizko etxe zaharra» esatean, deskribapen osoak artikulu bakarra darama amaieran.",
  "2.6": "Kendu adberbioa eta aztertu zer galdu duzun. «Gaur erraz aurkitu dugu» esaldian gaur kenduta unea falta da. Erraz kenduta, modua. «Agian aurkituko dugu» esaldian, aldiz, hiztunaren ziurtasun maila aldatu da.",
  "2.7": "Bereizi ezaugarria eta helburu baterako behar den neurria. «Soka luzea» deskribapena da. «Soka luzeegia» esatean eginkizun baterako behar baino gehiago dela adierazi duzu. «Nahikoa luzea» esatean helburua lor dezakezula diozu.",
  "3.1": "Erantsi lehenik «bat». «Neska bat» eta «etxe bat» esanda ikusiko duzu zer geratzen den artikulurik gabe. Ondoren aukeratu multzo mugatua ala mugagabea den. Ezabatu behar ez zen bokala kenduz gero, kasu marka ondo aukeratuta ere forma okerra sor dezakezu.",
  "3.2": "Bereizi harremana eta kopurua. «Auzoko lagunari idatzi diot» esaldian hartzailea bakarra da. «Auzoko lagunei idatzi diet» esaldian bat baino gehiago dira. Kasua ez da aldatu. Amaiera eta adizkia batera aldatu dira.",
  "3.3": "Hartu kokaleku bera eta aldatu esaldiko zeregina. «Bilbotik atera, Bilbon ibili, Bilbora itzuli». Hiru aldietan Bilbo da izena. Ibilbideko une bakoitzak hautatzen du kasua. Egin proba beste toki batekin, aditzak aldatu gabe.",
  "4.1": "Jarri ekintza bi ardatzetan. Atzo ala gaur gertatzen da? Bukatuta, abian ala ohitura gisa aurkezten da? «Egunero egiten nuen» eta «atzo egin nuen» iraganean daude biak, baina ez dute ekintzaren ikuspegi bera ematen.",
  "4.2": "Gorde pertsona guztiak eta aldatu gauza kopurua bakarrik. «Nik zuri giltza eman dizut» eta «Nik zuri giltzak eman dizkizut». Ondoren aldatu hartzailea. «Nik hari giltzak eman dizkiot». Aldaketa bakoitzak zer arrasto uzten duen ikusiko duzu.",
  "4.3": "«Zatoz» adizkian pertsona eta mugimendua batera ematen dira. «Etortzen zara» esatean, aldiz, ekintza eta laguntzailea bereiz daitezke. Begiratu zer esan nahi duzun orain gertatzen ari denaz eta zer esan ohi den ohitura batez.",
  "4.4": "Aginduaren hartzailea eta eskatutako gauza bereizi. «Ekarri liburua» eta «Ekarri liburuak» bereizten ditu izenak. Adizkia esplizitua eginda, «Ekar ezazu» eta «Ekar itzazu» bereizten dira. Ondoren pentsatu nolako harremana duzun entzulearekin.",
  "4.5": "Idatzi bi zatiak bereiz. «Deituko nizuke» ondorioa da. «Zenbakia banu» baldintza da. Hurrenkera aldatzeak ez ditu trukatzen haien eginkizunak. Egiaztatu noiz gertatu behar zuen bakoitzak, adizkiak aukeratu aurretik.",
  "4.6": "Lokuzio bat ikastean, eraman adibide osoa beste pertsona batera. «Nik lo egin dut» eta «zu lo egon zara» esaldietan lo ageri da, baina egin eta egon aditzek ez dituzte laguntzaile eta kasu berak eskatzen.",
  "4.7": "Gorde aditza haren ohiko galderarekin. «Deiari erantzun diot» esaldian zeri da galdera. «Deia jaso dut» esaldian zer. Gertakari beraren bi urrats dira, baina ez kopiatu urrats bateko kasua bestera.",
  "4.8": "Ordeztu ekintza izen batez. «Musika gustatzen zait» eta «Abestea gustatzen zait». Orain aldatu aditz nagusia. «Abesteari ekin diot». Ekintza bera da, baina egitura nagusiak aukeratzen du amaiera.",
  "4.9": "Galdetu zeinek egin duen ekintza eta zeinek eragin duen. «Haurrak barre egin du» eta «Pailazoak haurra barrez jarri du» esaldietan haurra da barre egin duena. Bigarrenean eragilea ere ageri da. Bilatu bi rol horiek arazi daramaten aditzetan.",
  "4.10": "Irakurri lehenik berria partikularik gabe. «Saria irabazi du». Sartu omen, eta mezuaren jatorria aldatu duzu. Sartu ote galdera batean, eta zalantza agertu da. Ekintza bera mantendu da, hiztunaren jarrera aldatu arren.",
  "4.11": "Azpimarratu ekintzako parte-hartzaileak. Ondoren asmatu nori ari zatzaizkion kontatzen. «Euria ari du» lagun bati hika esatean, solaskidea aditzean ager daiteke euria egiten duen pertsona izan gabe. Horixe da alokutiboaren berezitasuna.",
  "5.1": "Esaldiak zer egiten duen aztertu. «Leihoa irekiko duzu?» etorkizunari buruzko galdera izan daiteke, baina gela bero batean eskaera ere bai. Idatzi egoera eta irakurri esaldia bi doinurekin. Erantzunak berak argitu ohi du asmoa.",
  "5.2": "Bi lagunek informazio bera partekatzen ez dutenean, hitz ordenak lagundu egiten du. «Ni etorriko naiz» erabil daiteke nor etorriko den argitzeko. «Bihar etorriko naiz» esanda, noiz galderari erantzun diozu. Galdera berreraiki eta alderatu.",
  "6.1": "Lehenik banatu aditzak. «Atea ireki du eta barrura sartu da» esaldian bi ekintza lotu ditugu. «Atea ireki duenean sartu da» esaldian batak bestearen unea ematen du. Erreparatu ea zati batek bestearen galderaren bati erantzuten dion.",
  "6.2": "Bi osagai lotu aurretik egiaztatu zein eginkizun duten. «Aneri eta Joni eman diet» esaldian bi hartzaile daude. «Anek eta Jonek eman dute» esaldian bi egile. Eta hitzak lotura egiten du, baina ez du kasua bera aukeratzen.",
  "6.3": "Bilatu aditz nagusia eta ordeztu mendeko perpausa hitz bakar batez. «Iritsi denean deitu du» esaldian orduan jar dezakezu. «Iritsi dela esan du» esaldian hori jar daiteke. Ordezko hitzak erakusten du denbora ala edukia den.",
  "7.1": "Izen bera errepikatu gabe jarraitzeko, egiaztatu zein den erreferentea. «Arau berria argitaratu dute. Neurri horrek ordutegia aldatuko du». Bigarren esaldiko neurri horrek lehenengoa berreskuratzen du eta testuari jarraipena ematen dio.",
  "7.2": "Estali lokailua eta irakurri bi esaldiak. Zein da bien arteko lotura? Bigarrena ondorioa, zuzenketa edo gehikuntza den erabaki. Gero aukeratu hitza. «Bidea itxita dago» esaldiaren ondoren bai beraz bai hala ere ager daitezke, jarraipenaren arabera.",
  "7.3": "Paragrafoari izen laburra jarri. Adibidea, eragozpena eta ondorioa ez dira zeregin bera. «Esate baterako» irakurtzean kasu zehatz bat espero dugu. «Laburbilduz» irakurtzean, aurreko ideia nagusiak. Egiaztatu agindutakoa betetzen duen testuak.",
  "8.1": "Bereizi denboraren puntua, iraupena eta muga. «Astelehenean» gertakaria kokatzen da. «Astelehenetik» hasiera da. «Astelehenerako» azken muga izan daiteke. Idatzi zerbait noiz hasi eta noiz bukatu behar den.",
  "8.2": "Aldatu galdera. «Zer ordu da?» galdetuta, «Laurak dira». «Noiz zatoz?» galdetuta, «Lauretan». Erloju bera duzu aurrean, baina orduak bigarren esaldian beste aditz bati ematen dio denbora.",
  "8.3": "Egin gonbidapenaren bi bertsio. Izenburuan «Ekainak 8» jar dezakezu. Paragrafoan, berriz, «Ekainaren 8an elkartuko gara». Egunaren zenbakia ez da aldatu. Aldatu dena datak esaldian betetzen duen zeregina da.",
  "8.4": "Alde handia dago une honetan ikusten duzunaren eta aurreikuspen baten artean. «Elurra ari du» esanda orain gertatzen ari dena ematen duzu. «Elurra egingo du» iragarpena da. Begiratu, beraz, eguraldi hitzari eta aditz multzoari batera.",
  "8.5": "Ez jarri automatikoki egitura bera sentipen guztiekin. «Egarri naiz» eta «Buruko mina dut» biak nire egoeraz ari dira. Lehenengoan ni naiz subjektua eta bigarrenean nik dut mina. Eraman esaldia beste pertsona batera eta egiaztatu aditza.",
  "8.6": "Deskribatu gauza bera bi unetan. «Sagar hau garratza da» esanda nolakoa den adieraz dezakezu. «Salda gazi dago» esanda gaur nola atera den baloratzen duzu. Ez erabaki aditza kolorearen edo zaporearen arabera bakarrik.",
  "8.7": "Gorde eskaeraren edukia eta aldatu hartzailea. «Utzi boligrafoa, mesedez» eta «Utziko al zenidake boligrafoa?» ez dira hitz kopuruan bakarrik bereizten. Bigarrenak erantzuteko aukera esplizitua uzten du. Pentsatu harremana, premia eta egoera.",
  "8.8": "Zenbatzen ari zarena izendatu. «Hiru kutxa sagar» esanda sagar kantitatea eman duzu. «Hiru sagar-kaxa» esanda ontzi mota bat izenda dezakezu. Edukia aldatuta ontzi bera erabiltzen jarrai dezakezun pentsatzeak laguntzen du."
};
 const concepts={
  "1.1.1": "Alfabetoa",
  "1.1.2": "G letra",
  "1.1.3": "J letra",
  "1.1.4": "S, Z, X",
  "1.1.5": "Bustidura",
  "1.1.6": "Diptongoa eta hiatua",
  "1.1.7": "Hitz-elkarketa",
  "1.1.8": "Laburdurak",
  "1.1.9": "Aldaketa fonetikoak",
  "1.1.10": "Ahoskera zaindua",
  "1.2.1": "Azentu nagusia",
  "1.2.2": "Pluralaren azentua",
  "1.2.3": "Aditzaren azentua",
  "1.2.4": "Izenordainen azentua",
  "1.2.5": "Hitz markatuak",
  "1.3.1": "Letra larriak",
  "1.3.2": "Puntuazioa",
  "1.3.3": "Hitz elkartuak",
  "1.3.4": "Kontsonante txandakatuak",
  "1.3.5": "Maileguak",
  "1.3.6": "Lotura grafikoa",
  "1.3.7": "Siglak eta ikurrak",
  "1.3.8": "H letra",
  "2.1.1": "Izen-sintagma eta aditz-sintagma",
  "2.2.1.1": "Arrunta eta berezia",
  "2.2.1.2": "Zenbakarria eta zenbakaitza",
  "2.2.1.3": "Biziduna eta bizigabea",
  "2.2.2": "Generoa",
  "2.3.1.1": "Pertsona-izenordainak",
  "2.3.1.2": "Izenordain indartuak",
  "2.3.2.1": "Galdetzaileak",
  "2.3.2.2": "Izenordain eratorriak",
  "2.3.3": "Bihurkaria · bere burua",
  "2.3.4": "Elkarkaria · elkar",
  "2.4.1.1": "Artikulua",
  "2.4.1.2": "Erakusleak",
  "2.4.2.1": "Zenbatzaile zehatzak",
  "2.4.2.2": "Zenbatzaile zehaztugabeak",
  "2.4.2.3": "Denak eta guztiak",
  "2.4.3": "Determinatzaile zehaztugabeak",
  "2.5.1": "Adjektiboa",
  "2.5.2": "Izenondoa",
  "2.5.3.1": "Izenlaguna · -(r)en",
  "2.5.3.2": "Izenlaguna · -ko",
  "2.5.4": "Aposizioa",
  "2.5.5.1": "Ber eta bera",
  "2.5.5.2": "Huts",
  "2.5.5.3": "Beste",
  "2.6.1": "Adberbioa",
  "2.6.2": "Adizlaguna",
  "2.6.3.1": "Aditzondoaren forma",
  "2.6.3.2": "Aditzondoaren esanahia",
  "2.6.3.3": "Kategoria aldaketa",
  "2.6.3.4": "Bakarrik eta soilik",
  "2.6.4": "Toki adberbioak",
  "2.6.5.1": "Inor",
  "2.6.5.2": "Norbait",
  "2.6.5.3": "Edonor, nornahi",
  "2.6.5.4": "Ezer gutxi",
  "2.6.5.5": "Norbera eta nor bere",
  "2.6.6.1": "Gabe, barik",
  "2.6.6.2": "Gainean, azpian",
  "2.6.6.3": "Buruz, esker",
  "2.6.6.4": "Zehar, barrena",
  "2.6.6.5": "Kanpo, at",
  "2.6.6.6": "Gain, bestalde",
  "2.6.7.1": "Iritzia",
  "2.6.7.2": "Ziurtasuna",
  "2.6.7.3": "Zalantza",
  "2.6.7.4": "Agiantza",
  "2.6.7.5": "Itxura",
  "2.6.7.6": "Probabilitatea",
  "2.6.7.7": "Beharra",
  "2.6.7.8": "Balorazioa",
  "2.7.1.1": "Batere",
  "2.7.1.2": "Nahiko, aski",
  "2.7.1.3": "Oso, biziki",
  "2.7.1.4": "Erabat, guztiz",
  "2.7.1.5": "Gehiegi",
  "2.7.1.6": "Maila adberbioak",
  "2.7.2.1": "Errepikapena",
  "2.7.2.2": "Hots aldaketa",
  "2.7.2.3": "Errepikapen indargarria",
  "2.7.3.1": "Gehiago, gutxiago",
  "2.7.3.2": "Bezain, adina",
  "2.7.4.1": "-xe",
  "2.7.4.2": "-txo",
  "2.7.4.3": "-tsu",
  "2.7.4.4": "-xka",
  "2.7.4.5": "-xko",
  "2.7.5": "Bustidura",
  "3.1.1": "Kasu markak",
  "3.1.2": "Osagaien ordena",
  "3.1.3": "Singularra eta plurala",
  "3.1.4": "Mugagabea",
  "3.1.5": "Plural hurbila",
  "3.1.6": "Biziduntasuna",
  "3.1.7": "Aldaketa fonetikoak",
  "3.1.8": "Diptongoak",
  "3.1.9": "Amaierako r",
  "3.1.10": "A itsatsia",
  "3.2.1": "Nor · absolutiboa",
  "3.2.2": "Partitiboa",
  "3.2.3": "Nork · ergatiboa",
  "3.2.4": "Nori · datiboa",
  "3.2.5": "Noren · genitiboa",
  "3.2.6": "Norentzat · destinatiboa",
  "3.2.7": "Norekin · soziatiboa",
  "3.2.8": "Zertaz · instrumentala",
  "3.2.9": "Non · inesiboa",
  "3.2.10": "Nondik · ablatiboa",
  "3.2.11": "Nora · adlatiboa",
  "3.2.12": "Norantz",
  "3.2.13": "Noraino",
  "3.2.14": "Nongo · leku-genitiboa",
  "3.2.15": "Norako",
  "3.2.16": "Norengan",
  "3.2.17": "Norengandik",
  "3.2.18": "Norengana",
  "3.2.19": "Norenganantz",
  "3.2.20": "Norenganaino",
  "3.2.21": "Norengatik · motibatiboa",
  "3.2.22": "Nortzat · prolatiboa",
  "3.3": "Kasuen laburpena",
  "4.1.1": "Aditz motak",
  "4.1.2": "Aspektua",
  "4.1.3": "Aldia",
  "4.1.4": "Modua",
  "4.1.5": "Pertsona",
  "4.1.6": "Numeroa",
  "4.2.1": "Laguntzaileak",
  "4.2.2.1": "Indikatiboa",
  "4.2.2.2": "Indikatiboa · -ke",
  "4.2.3.1": "Subjuntiboa",
  "4.2.3.2": "Dadin",
  "4.2.3.3": "Dakion",
  "4.2.3.4": "Dezan",
  "4.2.3.5": "Diezaion",
  "4.2.4.1": "Ahalera",
  "4.2.4.2": "Daiteke",
  "4.2.4.3": "Dakioke",
  "4.2.4.4": "Dezake",
  "4.2.4.5": "Diezaioke",
  "4.3.1": "Trinkoak · nor",
  "4.3.2": "Trinkoak · nork",
  "4.4.1": "Aditzoina eta partizipioa",
  "4.4.2": "Agintera perifrastikoa",
  "4.4.3": "Agintera trinkoa",
  "4.4.4": "Zeharkako agindua",
  "4.5.1": "Baldintza · indikatiboa",
  "4.5.2": "Baldintza · subjuntiboa",
  "4.5.3": "Baldintza · ahalera",
  "4.6.1": "Ari izan",
  "4.6.2": "Hitz egin",
  "4.7.1": "Nor eta nor-nork",
  "4.7.2": "Nor-nori-nork",
  "4.7.3": "Datiboa eta erregimena",
  "4.7.4": "Nora",
  "4.7.5": "Zertaz",
  "4.7.6": "Aspektu aldaketa",
  "4.7.7": "Izan, egon, ari izan",
  "4.7.8": "Egon eta ibili",
  "4.8.1": "Aditzoina",
  "4.8.2.1": "Partizipioa · adjektiboa",
  "4.8.2.2": "Partizipioa · adberbioa",
  "4.8.2.3": "Partizipioa · izena",
  "4.8.2.4": "Partizipioa",
  "4.8.3.1": "-t(z)ea",
  "4.8.3.2": "-t(z)en",
  "4.8.3.3": "-t(z)era",
  "4.8.3.4": "-t(z)eko",
  "4.8.3.5": "-t(z)etik",
  "4.8.3.6": "-t(z)eak",
  "4.8.3.7": "-t(z)eari",
  "4.8.3.8": "-t(z)earen",
  "4.8.3.9": "-t(z)earekin",
  "4.8.3.10": "-t(z)eaz",
  "4.8.3.11": "-t(z)eagatik",
  "4.8.3.12": "-t(z)eraino",
  "4.8.3.13": "-t(z)eke",
  "4.8.3.14": "Aditz-izena",
  "4.8.4.1": "-t(z)en",
  "4.8.4.2": "-(e)z",
  "4.8.4.3": "-ta eta -(r)ik",
  "4.8.4.4": "-(e)an",
  "4.8.4.5": "-ki",
  "4.8.4.6": "Ezean",
  "4.8.4.7": "-la eta -larik",
  "4.8.4.8": "Izenetik adberbiora",
  "4.9.1": "Arazi",
  "4.9.2": "Eragin",
  "4.9.3": "Behartu",
  "4.10.1": "Ba- eta ez",
  "4.10.2": "Ote, omen, bide",
  "4.10.3": "Galderazko -a",
  "4.11.1": "Alokutiboa",
  "4.11.2": "Alokutiboa · nor",
  "4.11.3": "Alokutiboa · nor-nori",
  "4.11.4": "Alokutiboa · nor-nork",
  "4.11.5": "Alokutiboa · nor-nori-nork",
  "4.11.6": "Trinko alokutiboak",
  "5.1.1": "Galderak",
  "5.1.2": "Adierazpenak",
  "5.1.3": "Aginduak",
  "5.1.4.1": "Harridura · erakusleak",
  "5.1.4.2": "Harridura · galdetzaileak",
  "5.1.4.3": "Baiezkoa",
  "5.1.4.4": "Ezezkoa",
  "5.1.4.5": "Baietz eta ezetz",
  "5.1.4.6": "Ea",
  "5.1.4.7": "Eskerrak",
  "5.1.4.8": "Errepikapena",
  "5.1.4.9": "Erlatiboa",
  "5.1.4.10": "Eta",
  "5.1.4.11": "Ere",
  "5.1.4.12": "Atzizkiak",
  "5.1.4.13": "Indargarriak",
  "5.1.4.14": "Hitz ordena",
  "5.1.4.15": "Aditz isila",
  "5.1.4.16": "Interjekzioak",
  "5.2.1": "Mintzagaia eta iruzkina",
  "5.2.2": "Galderaren ordena",
  "5.2.3": "Galdegaia",
  "5.2.4": "Ezeztapena",
  "5.2.5": "Aginduaren ordena",
  "5.2.6": "Harriduraren ordena",
  "5.2.7": "Mendekoen ordena",
  "5.2.8": "Ordena bereziak",
  "6.1": "Perpausen arteko loturak",
  "6.2.1": "Alborakuntza",
  "6.2.2": "Emendioa · eta",
  "6.2.3.1": "Edo",
  "6.2.3.2": "Edota",
  "6.2.3.3": "Ala",
  "6.2.3.4": "Nahiz eta zein",
  "6.2.4.1": "Baina",
  "6.2.4.2": "Baizik eta baino",
  "6.3.1": "Osagarriak",
  "6.3.2": "Zehar-galderak",
  "6.3.3": "Helburuzkoak",
  "6.3.4": "Kausazkoak",
  "6.3.5": "Baldintzazkoak",
  "6.3.6.1": "Erlatiboa · -n",
  "6.3.6.2": "Erlatiboa · -neko",
  "6.3.6.3": "Erlatibo jokatugabea",
  "6.3.6.4": "Zein eta bait-",
  "6.3.6.5": "Erlatibozko esapideak",
  "6.3.7.1": "Aurrekotasuna",
  "6.3.7.2": "Ondokotasuna",
  "6.3.7.3": "Berehalakotasuna",
  "6.3.7.4": "Aldiberekotasuna",
  "6.3.7.5": "Maiztasuna",
  "6.3.7.6": "Noizkoa",
  "6.3.7.7": "Noizko",
  "6.3.7.8": "Noiztik",
  "6.3.7.9": "Noiz arte",
  "6.3.8": "Kontzesioa",
  "6.3.9": "Modua",
  "6.3.10": "Konparazioa",
  "6.3.11.1": "Ondorioa · menderakuntza",
  "6.3.11.2": "Ondorioa · alborakuntza",
  "7.1.1": "Testugintza",
  "7.1.2": "Testuaren ezaugarriak",
  "7.1.3": "Kohesioa",
  "7.2.1": "Emendioa",
  "7.2.2": "Hautua",
  "7.2.3": "Aurkaritza",
  "7.2.4": "Ondorioa",
  "7.2.5": "Kausa",
  "7.3.1": "Egitura",
  "7.3.2": "Hierarkia",
  "7.3.3": "Erreferentzia",
  "7.3.4": "Modalizazioa",
  "7.3.5": "Iruzkina",
  "7.3.6": "Argudioa",
  "8.1.1": "Noiz",
  "8.1.2": "Noiztik",
  "8.1.3": "Noizko",
  "8.1.4": "Noiz arte",
  "8.1.5": "Iraupena",
  "8.1.6": "Maiztasuna",
  "8.1.7": "Denbora esapideak",
  "8.2": "Orduak",
  "8.3": "Datak",
  "8.4": "Eguraldia",
  "8.5.1": "Gosea eta egarria",
  "8.5.2": "Hotza eta beroa",
  "8.5.3": "-gura",
  "8.5.4": "Mina",
  "8.6.1": "Kolorea",
  "8.6.2": "Zaporea",
  "8.7.1": "Agurra",
  "8.7.2": "Eskerrak",
  "8.7.3": "Barkamena",
  "8.8.1": "Prezioa",
  "8.8.2": "Pisua",
  "8.8.3": "Edukiera",
  "8.8.4": "Kantitatea",
  "8.8.5": "Neurriak",
  "8.8.6": "Kalkulua",
  "8.8.7": "Abiadura",
  "8.8.8": "Emaitzak",
  "8.8.9": "Distantzia"
};
 const titles=new Map(groups.flatMap(([h,...list],i)=>list.map((title,j)=>[(i+1)+'.'+(j+1),title])));
 const family=r=>r.unit.split('.').slice(0,2).join('.');
 const codeSort=(a,b)=>a.page-b.page||a.unit.localeCompare(b.unit,'eu',{numeric:true});
 const rows=[...g.lab.rows,...g.sakon.rows].sort(codeSort),all=rows.concat(g.books).sort(codeSort);
 const concept=r=>concepts[r.unit]||concepts[r.parent]||'';
 for(const r of all)r.index+=' '+concept(r).toLowerCase().replace(/[^\p{L}\d]+/gu,' ');
 const format=n=>String(n).padStart(2,'0'),vis=r=>'#fitxa/'+r.id;
 const anchor=r=>'§ '+r.unit+' · '+r.page+'. or.';
 const pointer=new Map(),sets=[];
 // Each sheet stays inside a single chapter and level. Distribute the remainder evenly.
 for(const lv of D.levels)for(let ch=1;ch<=groups.length;ch++){
  const group=rows.filter(r=>r.subject===ch&&r.level===lv);
  const count=Math.ceil(group.length/6);
  for(let n=0;n<count;n++){
   const items=group.slice(Math.floor(group.length*n/count),Math.floor(group.length*(n+1)/count));
   const id='ego-'+lv+'-'+ch+'-'+(n+1),title=groups[ch-1][0]+' · '+(n+1);
   const p={id,title,lv,number:n+1,ego:ch,count:items.length*2,note:items.map(r=>r.title).join(' · '),
    tags:['Euskal Gramatika Osoa',...items.flatMap(t=>[t.unit,t.page,concept(t),t.sample,t.pair,t.desc])],
    next:n+1<count?'ego-'+lv+'-'+ch+'-'+(n+2):'',
    make:()=>items.flatMap(r=>{
     const [a,b]=r.kind===4?[g.lab.question(r),g.lab.transfer(r)]:g.sakon.questions(r);
     const heading=r.title+' · '+anchor(r);
     return [{...a,heading,context:'Aukeratu forma testuinguruaren arabera.'},{...b,heading,context:r.kind===4?'Erabili beste egoera batean.':'Idatzi ereduko forma. Pistan duzu luzera.'}];
    })};
   sets.push(p);for(const r of items)pointer.set(r.id,p);
  }
 }
 const progress=db.gram;
 function current(lv){
  const pos=progress.bookmark;
  return pos&&pos.lv===lv&&all.find(r=>r.id===pos.id)||g.queue(lv);
 }
 function remember(r){
  if(![0,4,5].includes(r.kind))return;
  progress.bookmark={id:r.id,lv:r.level};
  if(env.canSave)save();
 }
 function jump(){
  return '<form class="eg-jump"><label>Euskal Gramatika Osoa · 2012<input type="text" name="page" autocomplete="off" maxlength="65" placeholder="357, § 3.2.2 edo partitiboa" required></label><button class="soft" type="submit">Ireki</button></form>';
 }
 root?.addEventListener?.('submit',e=>{
  if(!e.target.matches('.eg-jump'))return;
  e.preventDefault();const q=e.target.elements.page.value.trim().replace(/^§\s*/,'').replace(/\.$/,'');
  if(/^\d{1,4}$/.test(q))go('orrialdea/'+(+q));
  else if(/^[1-8](?:\.\d+){1,6}$/.test(q))go('aurkibidea/'+q);
  else if(q&&!/^[\d.]+$/.test(q))go('bilatu/q='+encodeURIComponent(q));
  else env.say('Idatzi orrialdea, gaia edo atalaren zenbakia.');
 });
 const line=(r,selected=false)=>link(vis(r),'<span><small>'+esc(r.level+' · § '+r.unit+(r.kind===4&&concept(r)?' · '+concept(r):''))+(progress.done[r.id]?' · ✓':'')+'</small><strong>'+esc(r.title)+'</strong></span><i></i><b>'+r.page+'</b>','eg-line'+(selected?' eg-selected':''));
 function leaf(r){
  const sheet=pointer.get(r.id);
  return '<div class="eg-leaf">'+line(r)+(sheet?link('#orria/'+sheet.id,'Ariketak','back'):'')+'</div>';
 }
 function chapters(ch){
  return '<nav class="eg-chapters" aria-label="Liburuko zortzi kapituluak">'+groups.map(([t],i)=>link('#aurkibidea/'+(i+1),'<b>'+format(i+1)+'</b><strong>'+esc(t)+'</strong>'+I('arrow',16),'eg-ch'+(i+1===ch?' eg-selected':''))).join('')+'</nav>';
 }
 function home(){
  const lv=db.lv,r=current(lv),recent=progress.bookmark?.id===r.id;
  const count=g.track(lv).filter(t=>progress.done[t.id]).length;
  return '<section class="eg-home"><div class="eg-start"><div class="eyebrow">'+lv+' · '+(recent?'AZKEN IRAKURKETA':'NIRE LIBURUA')+'</div><h1>'+esc(r.title)+'</h1><p>'+esc(r.desc)+'</p><div class="rail">'+link(vis(r),(recent?'Jarraitu irakurtzen':'Ireki ikasgaia')+I('arrow',17),'primary')+link('#lib/'+lv,lv+' · 12 ikasgai','soft')+'</div><div class="eg-progress"><progress value="'+count+'" max="12"></progress>'+count+' / 12 landuta</div></div>'+
   '<div class="eg-home-index"><div class="eyebrow">GRAMATIKA</div><h2>'+link('#aurkibidea','Euskal Gramatika Osoa','eg-title')+'</h2>'+chapters(0)+jump()+'</div></section>'+
   '<nav class="eg-links" aria-label="Ikasteko tresnak">'+link('#orriak/'+lv,I('practice',18)+'Ariketa-orriak','back')+link('#bilatu',I('search',17)+'Bilatu materiala','back')+link('#bidea','Nire ibilbidea','back')+btn('levels','Maila aukeratu','plain tiny')+'</nav>';
 }
 function index(arg='',byPage=false){
  const u=/^[1-8](?:\.\d+){0,6}$/.test(arg)?arg:'',ch=byPage?0:Number(u.split('.')[0]);
  const page=Number(arg),sections=[...titles].filter(([k])=>Number(k.split('.')[0])===ch);
  let title='Euskal Gramatika Osoa',body='',crumb=back('lib/'+db.lv,'Gramatika · '+db.lv);
  if(byPage||u.includes('.')){
   const hits=all.filter(t=>byPage?t.page===page:t.unit===u||t.unit.startsWith(u+'.'));
   const near=byPage&&page>=1&&page<=1012?rows.filter(t=>t.page<page).at(-1):null;
   const after=byPage?rows.find(t=>t.page>page):null;
   title=byPage&&Number.isInteger(page)?page+'. orrialdea':'§ '+u+' · '+(titles.get(u)||concepts[u]||hits[0]?.title||'Atala');
   crumb=back(ch?'aurkibidea/'+ch:'aurkibidea',ch?groups[ch-1][0]:'Aurkibidea');
   body=hits.length?'<div class="eg-list">'+hits.map(leaf).join('')+'</div>':'<p>Ez dago fitxarik kokapen horretan. Hona hurbileneko erreferentziak.</p>'+
    (byPage?[near,after].filter(Boolean):rows.filter(r=>family(r)===u.split('.').slice(0,2).join('.')).slice(0,5)).map(leaf).join('');
   const guide=hits.find(x=>!x.kind&&x.level===db.lv)||hits.find(x=>!x.kind)||hits[0];
   if(guide&&(byPage||!titles.has(u))){
    const text=HBAzaldu[guide.id];
    body='<section class="eg-level"><div class="eyebrow">'+esc(guide.level+' · '+anchor(guide))+'</div><h2>'+esc(concept(guide)||guide.title)+'</h2><p>'+esc(text?text[1]:guide.desc)+'</p><p class="eg-quote">'+esc(text?text[2]:guide.sample)+'</p><div class="rail">'+link(vis(guide),'Irakurri azalpen osoa →','primary')+'</div></section>'+body;
   }else if(framing[u]&&hits.length)body='<p>'+esc(framing[u])+'</p>'+body;
   if(byPage)body+='<div class="rail">'+(near?link('#orrialdea/'+near.page,'← '+near.page+'. or.','soft'):'')+(after?link('#orrialdea/'+after.page,after.page+'. or. →','soft'):'')+'</div>';
  }else if(ch){
   title=format(ch)+' · '+groups[ch-1][0];crumb=back('aurkibidea','Aurkibidea');
   body='<div class="eg-sections">'+sections.map(([key,label])=>{
    const pool=all.filter(t=>family(t)===key);
    return '<section><h2>'+link('#aurkibidea/'+key,'§ '+key+' · '+esc(label),'eg-title')+'</h2>'+
     pool.filter(r=>r.kind===0).map(r=>line(r)).join('')+pool.filter(t=>t.kind===4).map(t=>{
      const sub=g.sakon.rows.filter(v=>v.parent===t.unit).sort(codeSort);
      return line(t)+(sub.length?'<details><summary>'+sub.length+' azpiatal · § '+t.unit+'</summary>'+sub.map(r=>line(r)).join('')+'</details>':'');
     }).join('')+'</section>';
   }).join('')+'</div>';
  }else body=chapters(0)+'<h2>Nire mailako ibilbidea</h2><div class="rail">'+D.levels.map(l=>link('#lib/'+l,l,l===db.lv?'primary':'soft')).join('')+'</div>';
  show('<section class="g-wrap eg-index">'+crumb+'<div class="eyebrow">ILARI ZUBIRI · ENTZI ZUBIRI　/　2012</div><h1>'+esc(title)+'</h1><p>Zenbakiek liburuko atala eta orrialdea adierazten dituzte. HitzBiraren azalpenak eta ariketak aurkituko dituzu hemen.</p>'+jump()+body+'</section>');
 }
 const volumes={'2.1':'2','2.2':'12','2.3':'13','2.4':'15–17','2.5':'14','2.6':'22','2.7':'32','3.1':'15–18','3.2':'18–21','3.3':'18–21','4.5':'34','5.1':'10','5.2':'41','6.1':'28–29','6.2':'28','6.3':'29–40','7.1':'42–43','7.2':'42–43','7.3':'42–43'};
 const specific=['','30','30','37','38','34','31','35–36','39','40','32','33'];
 function source(r){
  const key=family(r),chap=(key==='6.3'&&specific[+r.unit.split('.')[2]])||volumes[key]||(r.subject===4?'23–27':'');
  return '<small class="eg-cite">'+link('#orrialdea/'+r.page,'Euskal Gramatika Osoa · '+anchor(r),'back')+(chap?'<span>Euskaltzaindia · Euskararen Gramatika (2021) · '+chap+'. kap.</span>':'')+'</small>';
 }
 function lessonFor(r){
  const pool=g.books.filter(t=>r.unit===t.unit||r.unit.startsWith(t.unit+'.'));
  return pool.sort((a,b)=>b.unit.length-a.unit.length||Number(b.level===r.level)-Number(a.level===r.level))[0];
 }
 function deepen(r){
  const f=family(r),lesson=lessonFor(r),base=r.kind===5?g.lab.rows.find(t=>t.unit===r.parent):r;
  const pair=r.kind===5?r.a.match(/\[([^~\]]+)~([^\]]+)\]/):null;
  const ask=base?g.lab.question(base):null,correct=pair?.[1]||ask?.answer,other=pair?.[2]||base?.other;
  const reading=lesson&&Object.hasOwn(HBAzaldu,lesson.id)?HBAzaldu[lesson.id]:null;
  return '<div class="eg-depth"><div class="eyebrow">'+esc(concept(r)||titles.get(f))+'</div>'+
   (reading?'<h2>'+esc(reading[0])+'</h2><p>'+esc(reading[1])+'</p><p>'+esc(reading[4])+'</p>'+link(vis(lesson),'Ikasgaia irakurri · '+esc(lesson.title),'back'):
    '<h2>'+esc(HBAtalak.families.find(t=>t[0]===f)[1])+'</h2><p>'+esc(framing[f])+'</p>'+(r.kind===5?'<p>'+esc(base.note)+'</p>':''))+
   '<h3>'+esc(correct)+' ala '+esc(other)+'?</h3>'+
   (r.kind===5?'<p>'+esc(r.desc)+'</p><p class="eg-quote">'+esc(base.sample)+'</p><p>'+esc(base.why)+'</p>':
    '<p class="eg-quote">'+esc(r.sample)+'</p><p>'+esc(r.desc)+'</p><p class="eg-quote">'+esc(r.pair)+'</p><p>'+esc(r.tip)+'</p>')+
   '<div class="rail">'+link('#orria/'+pointer.get(r.id).id,'Landu koadernoan →','primary')+'</div></div>';
 }
 function reason(r){
  const c=HBKontrasteak.get(r.id),a=r.exercise.match(/\[([^\]]+)\]/)[1];
  return '<section class="eg-reason"><h2>Akatsa ulertu</h2><p class="eg-quote">'+esc(r.exercise.replace('['+a+']',a))+'</p>'+
   r.wrong.map((w,i)=>'<div><strong>«'+esc(w)+'» aukeratuz gero</strong><p>'+esc(c[i?'b':'a'])+'</p></div>').join('')+
   '<h2>Testuan ikusi</h2><p>'+esc(c.story)+'</p><details><summary>'+esc(c.question)+'</summary><p><strong>'+esc(c.answer)+'</strong> '+esc(c.why)+'</p><p>'+esc(c.oral)+'</p></details></section>';
 }
 function elkar(r){
  const links=[];
  for(const book of g.sakon.hari.books){
   const t=book.list.find(t=>t.guide===r.id||t.guide==='argi-'+r.unit||t.guide==='sakon-'+r.unit)
    ||(r.kind!==5&&book.list.find(t=>t.guide.startsWith('sakon-'+r.unit+'.')));
   if(t)links.push(link('#orria/'+hbPageId(book,t),'<small>'+esc(book.lv+' · Elkar '+t.ref)+'</small> <b>'+esc(t.topic)+'</b>','g-related'));
  }
  return links.length?'<details class="eg-more eg-elkar"><summary>Elkar · Lan-koadernoak ('+links.length+')</summary><p>Zenbakia erreferentzia da. Orriko ariketak HitzBirak sortu ditu.</p>'+links.join('')+'</details>':'';
 }
 function footer(r){
  if(![0,4,5].includes(r.kind))return '';
  const pool=r.kind?rows:g.track(r.level),j=pool.indexOf(r),next=pool[j+1],prev=pool[j-1],p=pointer.get(r.id);
  return '<section class="eg-end">'+elkar(r)+source(r)+'<div class="rail">'+link('#orria/'+(p?p.id:'u-'+r.id),'Ariketak batera','primary')+link('#aurkibidea/'+family(r),'§ '+family(r)+' · Aurkibidea','soft')+'</div><nav>'+
   (prev?link(vis(prev),'← '+esc(prev.title),'back'):'')+
   (next?link(vis(next),esc(next.title)+' →','back'):link('#orriak/'+r.level,'Mailako koadernoa →','back'))+'</nav></section>';
 }
 function contents(r){
  if(![0,4,5].includes(r.kind))return '';
  const list=r.kind?rows.filter(t=>r.parent?t.unit===r.parent||t.parent===r.parent:family(t)===family(r)&&t.kind===4):g.track(r.level);
  return '<details class="eg-side" open><summary>'+(r.kind?'§ '+family(r):r.level)+' · Aurkibidea</summary>'+list.map(t=>line(t,t.id===r.id)).join('')+'</details>';
 }
 return {index,home,sets,pointer,remember,footer,contents,reason,deepen,source,current,groups,rows,chapters,jump,line};
}
