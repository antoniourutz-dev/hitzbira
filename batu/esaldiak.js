'use strict';
// Each row is a scene, not a translation exercise. Both opening messages are
// grammatical. The addressee's reaction depends on which one the learner sends.
// The four readings are authored in pairs (00, 01, 10, 11), never spliced.
const HBEsaldiak=(()=>{
 const places=['Donostia','Bilbo','Durangaldea','Hondarribia'];
 const rows=[];
 function scene(level,lesson,place,title,who,context,replies,axes,lines,why,recall,task,model){
  rows.push({lesson,level,place,where:places[place],title,who,context,replies,axes,lines,why,recall,task,model});
 }
 // A1
 scene('A1','aurkeztu',0,'Nor zara?','Maialen',
  'Hondartzan zaude. Maialenek ez zaitu ezagutzen. Esan zure izena, ez non zauden.',
  ['Kaixo, June! Ni Maialen naiz.','Bai, hemen ikusten zaitut. Baina nola duzu izena?'],
  [['Zer esan','Izena','Lekua'],['Nor','Ni','Zu']],
  ['Ni June naiz.','Ni hondartzan nago.','Zu June zara.','Zu hondartzan zaude.'],
  '«Naiz» izena esateko da hemen. «Nago» lekua esateko da. Solaskideaz ari bazara, «zara» eta «zaude» behar dituzu.',
  ['Aurkeztu zeure burua. Ni Peru [naiz].','Esan nor zaren. Ni Leire [naiz].'],
  'Esan zure izena eta non zauden. Galdetu Maialeni non dagoen.',
  'Ni June naiz. Hondartzan nago. Eta zu, non zaude?');
 scene('A1','nora',1,'Tranbiaren zain','Jon',
  'Tranbian zaude. Jon museoan dago. Esan hara bidean zaudela.',
  ['Primeran, hemen itxarongo dizut!','Barruan zaude dagoeneko? Ez zaitut ikusten.'],
  [['Zer adierazi','Helmuga','Kokapena'],['Lekua','Museoa','Antzokia']],
  ['Museora noa.','Museoan nago.','Antzokira noa.','Antzokian nago.'],
  'Nora noa? Museora. Non nago? Museoan. Leku bera da, baina lehenengoan bidean zaude.',
  ['Nora zoaz? (parkea) [Parkera] noa.','Nora zoazte? (parkea) Gu [parkera] goaz.'],
  'Esan Joni non zauden orain eta nora zoazen gero.',
  'Orain museoan nago. Gero parkera joango naiz.');
 scene('A1','gustatu',2,'Baserriko azoka','Nerea',
  'Nereak fruta eskaini dizu. Esan sagarrak gustuko dituzula, bat baino gehiago.',
  ['Hartu bi sagar, orduan!','Hau bakarrik? Besteak ere gozoak dira.'],
  [['Zenbat','Bat baino gehiago','Bat'],['Nori','Niri','Guri']],
  ['Sagarrak gustatzen zaizkit.','Sagar hau gustatzen zait.','Sagarrak gustatzen zaizkigu.','Sagar hau gustatzen zaigu.'],
  'Sagar bat gustatzen zait. Sagarrak gustatzen zaizkit. «Guri» esateko, aldatu amaiera ere.',
  ['Niri udareak gustatzen [zaizkit].','Niri gereziak gustatzen [zaizkit].'],
  'Esan zer fruta gustatzen zaizun. Galdetu Nereari ere.',
  'Niri gereziak gustatzen zaizkit. Eta zuri?');
 scene('A1','ordua',3,'Plazan, noiz?','Ane',
  'Ane lagunarekin geratu nahi duzu. Esan zer ordutan elkartuko zareten.',
  ['Ados, seietan plazan!','Badakit zer ordu den. Baina noiz ikusiko dugu elkar?'],
  [['Galdera','Zer ordutan?','Zer ordu da?'],['Ordua','18.00','20.00']],
  ['Seietan elkartuko gara.','Seiak dira.','Zortzietan elkartuko gara.','Zortziak dira.'],
  '«Seiak dira» erlojuari begira esaten dugu. «Seietan» hitzak hitzorduaren ordua ematen du.',
  ['Noiz? (07.00) Goizeko [zazpietan] hasiko gara.','Noiz? (19.00) Arratsaldeko [zazpietan] helduko naiz.'],
  'Proposatu Aneri ordu bat eta leku bat.',
  'Zazpietan elkartuko gara portuan?');
 // A2
 scene('A2','ohitura',0,'Goizeko bainua','Iraia',
  'Iraiak zure ohiturez galdetu dizu. Kontatu zer egiten duzun larunbatero.',
  ['Nik ere ohitura hori dut. Hurrengoan elkarrekin?','Eta gainerako larunbatetan zer egiten duzu?'],
  [['Noiz','Ohitura','Hurrengo aldia'],['Nor','Ni','Gu']],
  ['Larunbatero igeri egitera joaten naiz.','Larunbatean igeri egitera joango naiz.','Larunbatero igeri egitera joaten gara.','Larunbatean igeri egitera joango gara.'],
  '«Joaten» erabiltzen dugu ohituraz hitz egiteko. «Joango» etorkizuneko asmoa adierazteko.',
  ['Erabili JOAN. Egunero oinez [joaten] naiz lanera.','Erabili JOAN. Igandero mendira [joaten] gara.'],
  'Kontatu zer egiten duzun normalean eta zer egingo duzun asteburu honetan.',
  'Normalean hondartzara joaten naiz. Larunbat honetan mendira joango naiz.');
 scene('A2','nori',1,'Sarrerak nork ditu?','Unai',
  'Sarrera Leireri eman diozu. Unaik jakin nahi du orain nork duen.',
  ['Leireri eskatuko diot, orduan.','Beraz, zuk daukazu? Zatoz sarrerara!'],
  [['Nor da hartzailea?','Leire','Ni'],['Zer','Sarrera','Giltza']],
  ['Leireri eman diot sarrera.','Leirek eman dit sarrera.','Leireri eman diot giltza.','Leirek eman dit giltza.'],
  '«Leireri» hartzailea da, «Leirek» emailea. Norabidearekin batera, laguntzailea ere aldatzen da.',
  ['Nori? (Ane) Nik [Aneri] eman diot poltsa.','Nori? (Ane) Gu [Aneri] begira gaude.'],
  'Azaldu nork eman dizun sarrera eta zuk nori eman diozun.',
  'Ikerrek eman dit sarrera. Nik Leireri eman diot.');
 scene('A2','ari',2,'Mendiko bidea','Miren',
  'Miren tontorrean dago. Oraindik bidean zaudete. Esan zer egiten ari zareten une honetan.',
  ['Lasai, hemen itxarongo dizuet.','Bada, nik ez zaituztet tontorrean ikusten!'],
  [['Egoera','Martxan','Amaituta'],['Nor','Gu','Ni']],
  ['Mendira igotzen ari gara.','Mendira igo gara.','Mendira igotzen ari naiz.','Mendira igo naiz.'],
  '«Igotzen ari gara» prozesua da. «Igo gara» esanda, amaitutzat ematen dugu igoera.',
  ['Une honetan, gu bazkaltzen [ari] gara.','Une honetan, ni afaria prestatzen [ari] naiz.'],
  'Kontatu Mireni zer egin duzuen eta orain zer egiten ari zareten.',
  'Erreka zeharkatu dugu eta orain aldapa igotzen ari gara.');
 scene('A2','partitiboa',3,'Ogirik bai?','Koldo',
  'Koldok ogia eskatu dizu. Ez dago ogi puska bakar bat ere tabernan.',
  ['Ados, okindegira joango naiz.','Eta beste ogiren bat baduzue?'],
  [['Zein','Bat ere ez','Jakin bat'],['Zer','Ogia','Esnea']],
  ['Ez dago ogirik.','Atzoko ogia falta da.','Ez dago esnerik.','Atzoko esnea falta da.'],
  '«Ogirik» esanda, ez dagoela batere adierazten duzu. «Atzoko ogia» zehatza da. Beste ogi bat egon daiteke.',
  ['Ez dago batere. (kafe) Ez dago [kaferik].','Ez daukagu batere. (kafe) Ez daukagu [kaferik].'],
  'Esan bezeroari zer falta den eta eskaini beste zerbait.',
  'Ez dugu ogirik, baina badugu bizkotxoa. Nahi duzu?');
 // B1
 scene('B1','nor-nori-nork',0,'Argazkiak bidean','Iker',
  'Estropaden bi argazki bidali dizkiozu Lurri. Argitu Ikerri zenbat bidali dizkiozun eta nori.',
  ['Biak Lurri, beraz. Hari eskatuko dizkiot!','Bakarra? Eta bestea nori bidali diozu?'],
  [['Zer','Bi argazki','Argazki bat'],['Nori','Lurri','Lagun guztiei']],
  ['Lurri bi argazki bidali dizkiot.','Lurri argazki bat bidali diot.','Lagunei bi argazki bidali dizkiet.','Lagunei argazki bat bidali diet.'],
  '«Dizkiot» adizkian gauza bat baino gehiago dira, eta hartzailea bakarra. «Dizkiet» erabiliz, hartzaileak ere bat baino gehiago dira.',
  ['Nik Aneri bi bideo bidali [dizkiot].','Nik zuzendariari hiru galdera egin [dizkiot].'],
  'Azaldu zer bidali diozun Lurri eta zer bidali diezun taldekideei.',
  'Lurri bi argazki bidali dizkiot. Taldekideei, berriz, bideo bat bidali diet.');
 scene('B1','osagarriak',1,'Bisita gidatua','Oier',
  'Gidak ez du baieztatu museoa zabalik dagoenik. Galdera egin du. Kontatu Oierri zer gertatu den.',
  ['Harreran galdetuko dut, bada.','Primeran! Orduan, sar gaitezke.'],
  [['Asmoa','Galdera','Baieztapena'],['Gaia','Museoa','Kafetegia']],
  ['Gidak museoa zabalik dagoen galdetu du.','Gidak museoa zabalik dagoela esan du.','Gidak kafetegia zabalik dagoen galdetu du.','Gidak kafetegia zabalik dagoela esan du.'],
  'Zehar-galderan «dagoen» behar dugu. Baieztapenaren berri emateko, «dagoela».',
  ['«Badago lekurik?» Ea lekurik [dagoen] galdetu du.','«Badago arazorik?» Ea arazorik [dagoen] galdetu dit.'],
  'Kontatu gidak zer galdetu duen eta harreran zer erantzun dioten.',
  'Gidak museoa zabalik dagoen galdetu du. Baietz esan diote, baina kafetegia itxita dagoela.');
 scene('B1','baldintza',2,'Plan bat euritarako','Aitor',
  'Ibilaldia ez duzue oraindik bertan behera utzi. Euriaren arabera erabakiko duzue. Azaldu plana.',
  ['Eguraldiari begira egongo naiz, beraz.','Euria ziurtzat ematen duzu, orduan?'],
  [['Lotura','Baldintza','Arrazoia'],['Plana','Etxean geratu','Bidea laburtu']],
  ['Euria egiten badu, etxean geratuko gara.','Euria ari duenez, etxean geratuko gara.','Euria egiten badu, bidea laburtuko dugu.','Euria ari duenez, bidea laburtuko dugu.'],
  '«Badu» esatean baldintza bat jartzen duzu. «Duenez» esatean arrazoia egiazkotzat ematen duzu.',
  ['Baldintza jarri. Haizeak gogor jotzen [badu], ez gara irtengo.','Baldintza jarri. Elurra egiten [badu], trena hartuko dugu.'],
  'Eman eguraldiaren araberako bi aukera Aitorri.',
  'Ateri badago, tontorreraino joango gara. Euria egiten badu, aterpean bazkalduko dugu.');
 scene('B1','erlatiboa',3,'Bi txalupa portuan','June',
  'Bi txalupa daude kaian. Zuen txalupa gaur goizean iritsi da. Esan Juneri zeinetara igo.',
  ['Ados, iritsi berrira igoko naiz.','Atzo iritsitakora? Hori beste taldearena da!'],
  [['Zein','Gaurkoa','Atzokoa'],['Zer egin','Igo','Atera argazkia']],
  ['Igo gaur goizean iritsi den txalupara.','Igo atzo iritsi zen txalupara.','Atera argazkia gaur goizean iritsi den txalupari.','Atera argazkia atzo iritsi zen txalupari.'],
  '«Iritsi den» eta «iritsi zen» izenaren aurrean doaz. «Txalupara» edo «txalupari» perpaus nagusiko aditzaren arabera aukeratzen dugu.',
  ['Erabili IZAN. Atzo etorri [zen] mutila da patroia.','Erabili IZAN. Atzo joan [zen] ontzia itzuli da.'],
  'Deskribatu bi txalupak Junek bereiz ditzan. Erabili «den» eta «zen».',
  'Atzo iritsi zen txalupa urdina da. Gaur iritsi dena zuria da.');
 // B2
 scene('B2','hipotesia',0,'Badiako zeharkaldia','Maddi',
  'Maddik zeharkaldian parte hartzea proposatu dizu. Oraingoz ez duzu entrenatzeko astirik. Eman erantzuna hipotesi gisa.',
  ['Ulertzen dut. Beste urte batean izango da!','Aukera zabalik utziko dizut izena emateko, beraz.'],
  [['Aukera','Alegiazkoa','Irekia'],['Nor','Ni','Gu']],
  ['Astia banu, izena emango nuke.','Astia badut, izena emango dut.','Astia bagenu, izena emango genuke.','Astia badugu, izena emango dugu.'],
  '«Banu» eta «nuke» batera datoz hemen. «Badut» eta «dut» erabiliz, aukera erreal gisa planteatzen duzu baldintza.',
  ['Alegiazko baldintza osatu. Nik dirua [banu], bizikleta erosiko nuke.','Alegiazko baldintza osatu. Nik aukera [banu], gehiago entrenatuko nuke.'],
  'Azaldu Maddiri zer egingo zenukeen denbora gehiago izanez gero eta egin beste proposamen bat.',
  'Arratsaldeak libre banitu, zurekin entrenatuko nuke. Zer iruditzen zaizu igandean elkarrekin igeri egitea?');
 scene('B2','beste',1,'Bi auzo, bi iritzi','Maite',
  'Bilera batean bi auzoren jarrerak alderatu behar dituzu. Ez aurkeztu bigarrena ezusteko emaitza gisa.',
  ['Bakoitzak zer nahi duen argi geratu da.','Zergatik da harrigarria bigarren aukera hori?'],
  [['Lotura','Alderatu','Itxaropena hautsi'],['Gaia','Garraioa','Kultura']],
  ['Auzo batek tranbia nahi du. Besteak, aldiz, autobusa.','Auzotarrek tranbia nahi dute. Hala ere, autobusa aukeratu dute.','Auzo batek antzokia nahi du. Besteak, aldiz, liburutegia.','Auzotarrek antzokia nahi dute. Hala ere, liburutegia aukeratu dute.'],
  '«Aldiz» hitzak bi erreferente kontrastatzen ditu hemen. «Hala ere» erabiliz, espero ez zen emaitza bat aurkezten duzu.',
  ['Alderatu bi taldeak lokailu batez. Batzuk oinez doaz. Besteak, [aldiz / berriz / ordea], bizikletaz.','Alderatu bi taldeak. Guk metroa nahi dugu. Haiek, [aldiz / berriz / ordea], trena.'],
  'Alderatu bi auzoetako proposamenak. Azaldu gero ustekabeko erabaki bat.',
  'Alde zaharrean oinezkoentzako bideak eskatu dituzte. Zorrotzan, aldiz, aparkalekuak. Hala ere, bietan bizikletentzako bidea egingo dute lehenik.');
 scene('B2','subjuntiboa',2,'Mendi taldeko oharra','Ekhi',
  'Antolatzaileok mapa prestatu duzue. Helburua da parte-hartzaileak ondo orientatzea. Nork aurkitu behar du bidea?',
  ['Ederki, parte-hartzaileei emango diet.','Zuentzat bakarrik da mapa, beraz?'],
  [['Helburua norentzat','Haientzat','Guretzat'],['Baliabidea','Mapa','Seinaleak']],
  ['Mapa prestatu dugu, haiek bidea aurki dezaten.','Mapa prestatu dugu, guk bidea aurki dezagun.','Seinaleak jarri ditugu, haiek bidea aurki dezaten.','Seinaleak jarri ditugu, guk bidea aurki dezagun.'],
  'Helburua adierazten duen perpausean ekintza nork egingo duen ikusten da laguntzailean. Haiek aurki dezaten, guk aurki dezagun.',
  ['Azalduko dugu, haiek araua uler [dezaten].','Kartela jarri dut, bisitariek oharra ikus [dezaten].'],
  'Proposatu bi neurri, bata antolatzaileentzat eta bestea bisitarientzat.',
  'Ordutegia adostuko dugu, guk lana bana dezagun. Ondoren, mapa bidaliko dugu, bisitariek aterpea aurki dezaten.');
 scene('B2','ordurako',3,'Azken ontzia','Eider',
  'Kaira iristean ontzia ez zegoen han. Argi utzi ontzia lehenago atera zela.',
  ['Orduan, ez zenuen irteera ikusi.','Zure aurrean atera zen, beraz?'],
  [['Denbora','Lehenago','Une berean'],['Zer gertatu zen','Ontzia atera','Denda itxi']],
  ['Iritsi nintzenerako, ontzia aterata zegoen.','Iritsi nintzenean, ontzia atera zen.','Iritsi nintzenerako, denda itxita zegoen.','Iritsi nintzenean, denda itxi zuten.'],
  '«Nintzenerako» formak erreferentziazko unea ezartzen du. «Aterata zegoen» esatean, ordurako ekintza amaituta zegoela argitzen duzu.',
  ['Erabili -(e)rako. Ni sartu [nintzenerako], saioa hasita zegoen.','Erabili -(e)rako. Ni itzuli [nintzenerako], denak joanak ziren.'],
  'Kontatu Eiderri zer zegoen eginda zu iritsi baino lehen eta zer gertatu zen ondoren.',
  'Ni iritsi nintzenerako, ontzia aterata zegoen. Leihatilara joan nintzenean, hurrengo ontzirako txartela eman zidaten.');
 // C1
 scene('C1','omen',0,'Kontzertua bertan behera?','Irati',
  'Kontzertua bertan behera utzi dutela entzun duzu, baina ez duzu egiaztatu. Eman albistea besteri entzuna dela adieraziz.',
  ['Nork esan dizu? Antolatzaileei galdetuko diet.','Zuk ere zalantza bera duzu? Nik ere ez dakit zer gertatu den.'],
  [['Zer egin','Entzundakoa eman','Zalantza adierazi'],['Albistea','Bertan behera utzi','Lekuz aldatu']],
  ['Kontzertua bertan behera utzi omen dute.','Kontzertua bertan behera utzi ote dute?','Kontzertua lekuz aldatu omen dute.','Kontzertua lekuz aldatu ote dute?'],
  '«Omen» erabiliz, albistea beste norbaitengandik jaso duzula adierazten duzu. «Ote» galderei lotzen zaie hemen, zalantza agerian uzteko.',
  ['Besteri entzuna da. Sarrera guztiak saldu [omen / ei] dituzte.','Besteri entzuna da. Bihar zabalduko [omen / ei] dute leihatila.'],
  'Iratik galdetu dizu ea etxera itzuliko zareten. Bereizi entzundakoa eta oraindik argitu gabe dagoena. Proposatu hurrengo urratsa.',
  'Ekitaldia belodromora eraman omen dute. Lehengo sarrerak balioko ote digu? Etxera joan aurretik, galde dezagun leihatilan.');
 scene('C1','ere',1,'Nor gehitu da?','Garazi',
  'Lehendik bi elkartek babesten zuten egitasmoa. Orain museoak bat egin du haiekin. Nabarmendu babesle berria.',
  ['Oso ondo! Erakunde bat gehiago dugu alde.','Zer beste egitasmo babestu du, bada, museoak?'],
  [['Zer gehitu','Babeslea','Egitasmoa'],['Nork','Museoak','Udalak']],
  ['Museoak ere babestu du egitasmoa.','Museoak egitasmoa ere babestu du.','Udalak ere babestu du egitasmoa.','Udalak egitasmoa ere babestu du.'],
  '«Ere» aurreko osagaiari lotu zaio. Babeslea gehitu nahi baduzu, jarri «ere» babeslearen atzean.',
  ['Gehitu beste egile bat. Ikasleek sinatu dute. Irakasleek [ere] sinatu dute.','Gehitu beste egile bat. Anek hitz egin du. Jonek [ere] hitz egin du.'],
  'Eman bi berriak Garaziri. Beste erakunde batek bat egin du, eta erakunde horrek bigarren egitasmo bat babestu du.',
  'Unibertsitateak ere bat egin du sarearekin. Gainera, gure erakusketaz gain, zinema zikloa ere babestuko du.');
 scene('C1','kontzesioa-c1',2,'Zabalduko dugu bidea?','Ander',
  'Bileran malda handia aipatu dute. Onartu oztopoa, baina utzi bidea irekitzeko asmoa mezu nagusi gisa.',
  ['Ados, irekiera prestatzeari ekingo diot.','Maldak kezkatzen zaitu oraindik, ezta?'],
  [['Zer nabarmendu','Erabakia','Oztopoa'],['Gaia','Malda','Kostua']],
  ['Nahiz eta malda handia izan, bidea irekiko dugu.','Nahiz eta bidea ireki, malda handia da.','Nahiz eta kostua handia izan, bidea irekiko dugu.','Nahiz eta bidea ireki, kostua handia da.'],
  'Kontzesioan bigarren mailan geratzen da «nahiz eta» daraman zatia. Perpaus nagusian utzi azalpenaren muina.',
  ['Onartu oztopoa eta eutsi erabakiari. [Nahiz] eta zaila izan, egingo dugu.','Osatu kontzesioa. [Nahiz] eta urrun egon, joango gara.'],
  'Erantzun Anderri. Onartu haren eragozpen bat, defendatu erabakia eta proposatu neurri zehatz bat.',
  'Nahiz eta malda handia izan, bidea irekitzearen alde nago. Atseden hartzeko bi gune prestatuko nituzke tarte horretan.');
 scene('C1','baldintza-iragana',3,'Itsasaldia galdu dugu','Alaia',
  'Atzo itsasaldia galdu zenuten. Adierazi zer egingo zenuten ordutegi aldaketaren berri garaiz jaso izan bazenute.',
  ['Pena da atzo abisurik jaso ez izana.','Orain ere baduzue lehenago joateko aukerarik?'],
  [['Denbora','Iragan burutua','Oraingo hipotesia'],['Nor','Gu','Ni']],
  ['Jakin izan bagenu, lehenago joango ginatekeen.','Bageneki, lehenago joango ginateke.','Jakin izan banu, lehenago joango nintzatekeen.','Baneki, lehenago joango nintzateke.'],
  '«Jakin izan bagenu» bete ez zen baldintza da. «Ginatekeen» formak iraganeko ondorioa ematen du. «Ginateke» oraingo edo geroko hipotesiari lotzen zaio hemen.',
  ['Iraganeko ondorioa osatu. Garaiz atera izan bagina, iritsiko [ginatekeen].','Iraganeko ondorioa osatu. Gonbita jaso izan bagenu, joango [ginatekeen].'],
  'Kontatu Alaiari zer aldatuko zen atzo. Egin gaurko proposamen bat ere.',
  'Ordutegia begiratu izan bagenu, ez ginatekeen berandu iritsiko. Gaur, berriz, abiatu aurretik deituko nuke.');
 // C2
 scene('C2','ziurtasuna',0,'Titularra ixtear','Ainara',
  'Datu behin-behinekoak baino ez dituzu. Editoreak joeraren berri emateko eskatu dizu, egiaztatutzat jo gabe.',
  ['Ondo, gorde dezagun ñabardura hori azken datuak heldu arte.','Zein datu itxik ematen dizu hori ziurtatzeko bidea?'],
  [['Ziurtasun maila','Zantzua','Baieztapen sendoa'],['Adierazlea','Bisita kopurua','Egonaldiaren iraupena']],
  ['Dirudienez, bisita kopuruak gora egin du.','Zalantzarik gabe, bisita kopuruak gora egin du.','Dirudienez, egonaldiak luzatu egin dira.','Zalantzarik gabe, egonaldiak luzatu egin dira.'],
  '«Dirudienez» hitzak zantzuetatik ateratako ondorioa aurkezten du. «Zalantzarik gabe» esanda, baieztapenaren ardura osoa hartzen duzu.',
  ['Erabili «iruditu» aditzetik eratorritako markatzailea. [Dirudienez], joera aldatzen ari da.','Adierazi zantzua «iruditu» aditzetik eratorritako markatzailearekin. [Dirudienez], hiria suspertzen ari da.'],
  'Eman albistea irratian. Bereizi egiaztatutako datua eta datu horretatik tentuz atera daitekeen ondorioa.',
  'Uztailean iaz baino mila bisita gehiago zenbatu dituzte. Dirudienez, denboraldia luzatzen ari da, baina abuztuko daturik gabe goiz da joera sendotu dela esateko.');
 scene('C2','aitzitik',1,'Ustea irauli','Iñaki',
  'Aretoa ixteak publikoa uxatu duela idatzi dute. Kontrakoa gertatu dela erakusten dute datuek. Zuzendu baieztapena.',
  ['Hortaz, hasierako interpretazioa irauli behar dugu.','Beraz, publikoa galdu dugula onartzen duzu?'],
  [['Eragiketa','Aurrekoa gezurtatu','Oztopoa onartu'],['Adierazlea','Publikoa','Diru sarrerak']],
  ['Ez da publikorik galdu. Aitzitik, ikusle gehiago etorri dira.','Publikoa galdu da. Hala ere, aretoa betetzen da.','Diru sarrerak ez dira jaitsi. Aitzitik, gora egin dute.','Diru sarrerak jaitsi dira. Hala ere, proiektuak aurrera egin du.'],
  '«Aitzitik» aurreko ustea ukatu eta kontrakoa nabarmentzeko erabili dugu. «Hala ere» esatean lehen premisari eutsi diogu.',
  ['Ukatu eta irauli. Erabili a-z hasten den lokailua. Ez da garestitu. [Aitzitik], merkatu egin da.','Ukatu eta irauli. Erabili a-z hasten den lokailua. Ez da ahuldu. [Aitzitik], sendotu egin da.'],
  'Zuzendu Iñakiren baieztapena. Ondoren, emaitza on horren muga bat aitortu.',
  'Aretoa aldatzeak ez ditu ikusleak uxatu. Aitzitik, inoiz baino jende gehiago etorri da. Hala ere, ez dakigu zenbat itzuliko diren.');
 scene('C2','irismena',2,'Adostasunaren mugak','Olatz',
  'Hamar baserritarretatik zazpik sinatu dute hitzarmena. Ezabatu aho bateko adostasunaren ideia, sinadurak ukatu gabe.',
  ['Hiru falta direla jasoko dut aktan.','Orduan, zazpi sinadura horiek ez dira baliozkoak?'],
  [['Ezezkoaren irismena','Guztiak ez','Bat ere ez'],['Ekintza','Sinatu','Bozkatu']],
  ['Ez dute baserritar guztiek sinatu.','Baserritar batek ere ez du sinatu.','Ez dute baserritar guztiek bozkatu.','Baserritar batek ere ez du bozkatu.'],
  'Testuinguru honetan «guztiek ez» erabilita erabateko adostasuna ukatu dugu. «Batek ere ez» esanda, kopurua zero litzateke. Aktan, eman kopurua anbiguotasuna saihesteko.',
  ['Kopurua zero da. Batzordekide batek [ere] ez du aurka bozkatu.','Kopurua zero da. Auzotar batek [ere] ez du kexarik aurkeztu.'],
  'Eman aktan jasotzeko bi esaldi. Zehaztu zenbatek sinatu duten eta bereizi sinatu ez izana eta aurka egotea.',
  'Hamar lagunetik zazpik sinatu dute hitzarmena. Gainerako hirurek ez dute sinatu, baina bakar batek ere ez du kontrako iritzirik adierazi.');
 scene('C2','aposizioa',3,'Nor da hizlaria?','Nahia',
  'Eman hizlariaren izena eta lanbidea izen multzo bakarrean, lanbidea tarteki gisa eman gabe.',
  ['Primeran, izena eta lanbidea batera jarriko ditut kartelean.','Komen artean? Orduan, lanbidea azalpen osagarria da.'],
  [['Nola','Multzo bakarrean','Tarteki gisa'],['Lanbidea','Gidaria','Historialaria']],
  ['Ane Etxeberria gidariak emango du hitzaldia.','Ane Etxeberriak, gidariak, emango du hitzaldia.','Ane Etxeberria historialariak emango du hitzaldia.','Ane Etxeberriak, historialariak, emango du hitzaldia.'],
  'Lehen esaldian izenak eta lanbideak multzo bat osatzen dute. Bigarrenean izena nahikoa da pertsona identifikatzeko, eta tartekiak datu bat eransten dio. Kasu-marka bietan ageri da tartekia dagoenean.',
  ['Osatu aposizioa NORK kasuan. Anek, taldeko (gidari) [gidariak], eman du hitzaldia.','Osatu tartekia NORK kasuan. Jonek, gure (gidari) [gidariak], ez du deitu.'],
  'Idatzi bi esaldi egitaraurako. Lehenengoan eman izena eta lanbidea batera. Bigarrenean gehitu izenez aipatutako hizlariari buruzko datu bat.',
  'Goizean, Jone Arrieta biologoak hartuko du hitza. Arratsaldean, Anek, herriko historialariak, portuaren bilakaera azalduko du.');
 return rows;
})();

// One lexical contrast per pair of situations. Each row has its own intent,
// listener response, transfer and model. [] varies the meaning, {} the detail.
// A shared pattern only expands alternatives explicitly supplied by the author.
(()=>{
 const expand=(str,i,j)=>str.replace(/\{([^}]+?)~([^}]+?)\}/g,(_,a,b)=>j?b:a).replace(/\[([^\]]+?)~([^\]]+?)\]/g,(_,a,b)=>i?b:a);
 let level,unit,meaning,why,n=0;
 const names=['Ane','Iker','Miren','Ander','Leire','Jon','Nora','Unai'];
 const places=['Donostia','Bilbo','Durangaldea','Hondarribia'];
 const data=`
@A1|artikulua|Edozein~Ezaguna|«Bat» esanda ale bat eskatzen duzu. «-a» erabiliz, biek ezagutzen duzuen alea izendatzen duzu.
gosaria|Gosaria terrazan|Ez duzu ezer eskatu oraindik. Eskatu edari bat.|{Kafe~Zuku}[ bat~a] nahi dut.|Kafea~Zukua|Bai, berehala!/Zein? Mahai gainekoa?|Ale bakarra. {Te~Ogi} [bat], mesedez.|Eskatu edari bat eta esan nola nahi duzun.|Kafe bat, mesedez. Esnerik gabe nahi dut.
arkatza|Marrazteko prest|Ez duzu idazteko ezer. Eskatu edozein tresna.|[{Arkatz~Boligrafo} bat~{Arkatza~Boligrafoa}] behar dut.|Arkatza~Boligrafoa|Hartu hau./Zein nahi duzu?|Edozein ale. {Liburu~Koaderno} [bat] behar dut.|Eskatu bi gauza eta eman eskerrak.|Arkatz bat eta orri bat, mesedez. Mila esker!
@A1|erakusleak|Nire ondoan~Zure ondoan|Hiztunarengandik hurbilen dagoena «hau» da. Solaskidearen ondokoa «hori» da.
txanoa|Txanoa aukeratzen|Zure eskuan duzuna erosi nahi duzu.|{Txano~Zapi} [hau~hori] nahi dut.|Txanoa~Zapia|Eskuan daukazuna, bai./Nik daukadana?|Nire eskuan. {Eraztun~Poltsa} [hau] nirea da.|Aukeratu jantzi bat. Esan kolorea.|Txano hau nahi dut. Urdina da.
oparia|Opari bat zuretzat|Oparia zure eskuan dago oraindik. Esan norentzat den.|{Lore~Argazki} [hau~hori] zuretzat da.|Lorea~Argazkia|Eskerrik asko, emadazu!/Hemen dudana?|Hemen nirekin. {Opari~Kutxa} [hau] txikia da.|Eman oparia eta esan zer den.|Hau zuretzat da. Gure argazkia da.
@A1|nor-nork|Egilea~Beste pertsona|«-k» markak egilea erakusten du hemen. Ikusi dugun pertsona NOR da. Deiaren hartzailea, berriz, NORI.
ikusi|Jendetza plazan|Ane ikuslea da. Nor ikusi du?|[Anek {Jon~Peru}~{Jonek~Peruk} Ane] ikusi du.|Jon~Peru|Anek begi onak ditu!/Ane ikusi dute?|Nork? (Ane) [Anek] {Mikel~Maite} ikusi du.|Esan nork nor ikusi duen eta non.|Anek Jon ikusi du plazan.
deitu|Telefonoa joka|Mirenek hartu du telefonoa. Jon da deiaren egilea.|[Jonek {Mireni~Leireri}~{Mirenek~Leirek} Joni] deitu dio.|Miren~Leire|Jonek badu haren zenbakia./Jonek jaso du deia?|Nork? (Jon) [Jonek] {Aneri~Iratiri} deitu dio.|Esan nork nori deitu dion eta noiz.|Jonek Mireni deitu dio gaur goizean.
@A1|non|Barruan~Kanpoan|«Barruan» eta «kanpoan» lekuan egotea adierazteko erabil ditzakezu. «Non?» galderari erantzuten diote.
euria|Euritik babestuta|Lagunak kalean bilatzen zaitu. Teilatupean zaude.|{Tabernaren~Dendaren} [barruan~kanpoan] nago.|Taberna~Denda|Sartuko naiz./Ez zaitut kalean ikusten.|Ez kalean. {Etxearen~Aretoaren} [barruan] nago.|Esan non zauden eta norekin.|Tabernaren barruan nago, Unairekin.
katua|Non dago katua?|Katua ez dago lorategian. Etxean dago.|{Etxearen~Garajearen} [barruan~kanpoan] dago.|Etxea~Garajea|Atea irekiko dut./Lorategian ote dago?|Ez dago kanpoan. {Kaiolaren~Autoaren} [barruan] dago.|Esan katuaren kolorea eta lekua.|Katu zuria etxearen barruan dago.
@A1|nondik|Abiapuntua~Helmuga|«-tik» erabiliz abiapuntua ematen duzu. «-ra» erabiliz helmuga ematen duzu.
trena|Treneko mezua|Esan nondik datorren trena.|[{Bilbotik~Irundik} dator~{Bilbora~Irunera} doa] trena.|Bilbo~Irun|Hango bidaiariak datoz./Hara doa?|Nondik? {Bilbo~Donostia}[tik] dator.|Eman ibilbide osoa.|Trena Bilbotik dator eta Irunera doa.
buelta|Etxera bueltan|Kirola amaitu duzu. Handik zatoz.|{Igerileku~Kiroldegi}[tik nator~ra noa].|Igerilekua~Kiroldegia|Zer moduz igerian?/Orain hasiko zara?|Nondik? {Eskola~Bulego}[tik] nator.|Esan nondik zatozen eta nora zoazen.|Igerilekutik nator. Etxera noa.
@A1|ezezkoa|Ezetz~Baietz|Baiezkoan laguntzailea aditz nagusiaren atzean dago. Ezezkoan, «ez» eta laguntzailea aurretik doaz.
bazkaria|Bazkarirako plana|Gaur etxean bazkalduko duzu. Uko egin gonbitari.|Gaur [ez naiz {bazkaltzera~afaltzera} joango~{bazkaltzera~afaltzera} joango naiz].|Bazkaria~Afaria|Beste egun batean, orduan./Zenbat aulki behar ditugu?|Esan ezetz. Bihar [ez] naiz {etorriko~joango}.|Esan ezetz eta eman beste egun bat.|Gaur ez naiz joango. Bihar bai!
autoa|Oinez etorri naiz|Lagunak autoa eskatu dizu. Ez duzu autorik.|[Ez dut {autorik~bizikletarik}~{Autoa~Bizikleta} dut].|Autoa~Bizikleta|Autobusa hartuko dut./Utziko didazu?|Esan ezetz. [Ez] dut {dirurik~astirik}.|Azaldu zer ez duzun eta nola etorri zaren.|Ez dut autorik. Oinez etorri naiz.
@A1|galdera|Pertsona~Lekua|«Nor» pertsona identifikatzeko erabiltzen da. «Non» lekua jakiteko da.
atea|Atea jo dute|Badakizu norbait atean dagoela. Galdetu izena jakiteko.|[Nor da~Non dago] {bisitaria~gonbidatua}?|Bisitaria~Gonbidatua|June da./Sarreran dago.|Pertsona bat. [Nor] dago {hor~hemen}?|Galdetu nor den eta agurtu.|Nor dago hor? Kaixo, June!
irakaslea|Lehen eskola|Irakaslearen izena jakin nahi duzu.|[Nor da~Non dago] {irakaslea~zuzendaria}?|Irakaslea~Zuzendaria|Nerea da./Bigarren solairuan.|Izena jakin nahi dut. [Nor] da {hura~hori}?|Galdetu izena eta gero lekua.|Nor da irakaslea? Non dago orain?
@A1|agurra|Hasiera~Amaiera|«Kaixo» esaten dugu elkartzean. «Agur» edo «gero arte» erabil daiteke alde egitean.
auzoa|Auzoko berria|Auzokoarekin hitz egiten hasi nahi duzu.|[Kaixo~Agur], {Ane~Iker}!|Ane~Iker|Egun on!/Bihar arte!|Elkarrizketa hasteko, K-z. [Kaixo], {Maite~Eneko}!|Agurtu eta galdetu zer moduz dagoen.|Kaixo, Ane! Zer moduz zaude?
denda|Goizean dendan|Dendara sartu zara. Agurtu saltzailea.|[Egun on~Gero arte], {Miren~Unai}!|Miren~Unai|Egun on, zer nahi duzu?/Eskerrik asko etortzeagatik!|Goizean. Egun [on], {lagunok~Jon}!|Agurtu eta eskatu fruta.|Egun on, Miren! Bi sagar nahi ditut.
@A1|gustatu|Atsegin dut~Ez dut atsegin|Gustukoa dena singularrean dago hemen. «Zait» dagokio. Ezezkoan «ez zait» aurreratzen da.
musika|Abestia irratian|Abestia berriz entzun nahi duzu. Eman iritzi ona.|{Abesti~Doinu} hau [gustatzen zait~ez zait gustatzen].|Abestia~Doinua|Berriz jarriko dut./Beste bat jarriko dut.|Niri {filma~antzerkia} gustatzen [zait].|Esan zer musika gustatzen zaizun eta galdetu lagunari.|Niri jazza gustatzen zait. Eta zuri?
janaria|Menua aukeratzen|Gustura jaten duzu arraina. Esan hori.|{Arraina~Haragia} [gustatzen zait~ez zait gustatzen].|Arraina~Haragia|Orduan, legatza jango dugu./Entsalada nahi duzu?|Niri {gazta~esnea} gustatzen [zait].|Aipatu gustuko duzun janari bat eta gustuko ez duzun beste bat.|Arraina gustatzen zait. Ez zait gazta gustatzen.
@A1|ordua|Hitzordua~Uneko ordua|«-etan» gertaera baten ordua emateko da. Erlojuko ordua esateko «dira» erabili dugu.
zinema|Zinemako hitzordua|Galdetu dizute noiz hasiko den filma.|{Sei~Zazpi}[etan hasiko da~ak dira].|6~7|Lehenago elkartuko gara./Baina noiz hasiko da?|Noiz? {Bost~Sei}[etan] hasiko da.|Eman ordua eta lekua.|Seietan hasiko da. Bostetan plazan elkartuko gara.
ordutegia|Itxiera ordua|Gaurko itxiera ordua eman behar duzu.|{Zortzi~Bederatzi}[etan itxiko dugu~ak dira].|8~9|Lehenago joango naiz./Eta noiz itxiko duzue?|Noiz? {Sei~Zazpi}[etan] itxiko dute.|Esan noiz ireki eta itxiko duzuen.|Goizeko hamarretan irekiko dugu eta zortzietan itxiko dugu.
@A2|noren|Jabea~Hartzailea|«-ren» edo «-en» jabetza adierazteko dira. «-rentzat» edo «-entzat» erabiliz hartzailea adierazten dugu.
giltza|Giltza gorria|Esan norena den giltza, ez norentzat den.|Giltza {Ane~Leire}[rena~rentzat] da.|Ane~Leire|Jabeari itzuliko diot./Oparia da?|Norena? {Jon~Miren}[ena] da.|Aipatu jabea eta eskatu giltza itzultzeko.|Giltza Anerena da. Itzuliko diozu?
maleta|Maleta geltokian|Perurena da maleta. Argitu jabetza.|Maleta {Peru~June}[rena~rentzat] da.|Peru~June|Jabea aurkitu dugu!/Nork erosi dio?|Norena? {Nora~Irati}[rena] da.|Azaldu norena den maleta eta zer duen barruan.|Maleta Perurena da. Barruan arropa du.
@A2|norekin|Elkarrekin~Bestearentzat|«-rekin» laguna da. «-rentzat» esanda beste pertsonaren onurarako egin dugu zerbait.
opila|Sukaldean bi lagun|Biok egin duzue postrea. Esan norekin.|[{Anerekin~Mikelekin}~{Anerentzat~Mikelentzat}] egin dut pastela.|Ane~Mikel|Bi sukaldari, beraz!/Gustatuko zaio.|Norekin? {Jon~Miren}[ekin] egin dut.|Esan norekin egin duzun eta norentzat den.|Anerekin egin dut pastela. Aitarentzat da.
dantza|Dantza emanaldia|Zure laguna eta zu oholtzan aritu zarete.|{Nora~Leire}[rekin~rentzat] egin dut dantza.|Nora~Leire|Bikote ederra zarete./Lehen ilaran zegoen?|Norekin? {June~Maite}[rekin] aritu naiz.|Kontatu norekin eta non egin duzun dantza.|Norarekin egin dut dantza plazan.
@A2|bizidunak|Pertsonarengana~Pertsonarengandik|Pertsona helmuga denean «-gana» behar dugu. Jatorria denean, «-gandik».
dentista|Hagineko mina|Kontsultara bidean zaude. Aipatu profesionala.|{Dentista~Medikua}ren[gana noa~gandik nator].|Dentista~Medikua|Zorte on!/Zer esan dizu?|Norengana? {Amona~Aita}ren[gana] noa.|Eman helmuga eta arrazoia.|Dentistarengana noa. Hagineko mina dut.
laguntza|Zalantza argitzeko|Galdera bat duzu. Jo adituarengana.|{Irakaslea~Zuzendaria}ren[gana joango naiz~gandik etorri naiz].|Irakaslea~Zuzendaria|Ondo galdetu!/Baduzu erantzuna?|Norengana? {Ama~Leire}ren[gana] jo dut.|Azaldu norengana joko duzun eta zer galdetuko duzun.|Irakaslearengana joango naiz. Azterketa noiz den galdetuko diot.
@A2|galdegaia|Objektua~Lekua|Aditzaren aurreko lekuak informazio berria nabarmentzen du hemen. Erreparatu galderari.
azoka|Azokako poltsa|«Zer erosi duzu azokan?» Nabarmendu erosketa.|[Azokan {ogia~gazta}~{Ogia~Gazta} azokan] erosi dut.|Ogia~Gazta|Gozoa izango da!/Bai, baina zer erosi duzu?|«Zer?» Nabarmendu ogia. {Dendan~Okindegian} [ogia] erosi dut.|Esan zer erosi duzun eta gero non erosi duzun beste gauza bat.|Azokan ogia erosi dut. Esnea dendan erosi dut.
aurkitu|Besaulkiaren azpian|Zer aurkitu duzu egongelan? Eman lehen planoan objektua.|[Egongelan {mugikorra~erlojua}~{Mugikorra~Erlojua} egongelan] aurkitu dut.|Mugikorra~Erlojua|Nirea ote da?/Beste gelan bilatu dut nik.|Zer aurkitu duzu? (giltza) {Lurrean~Kalean} [giltza] aurkitu dut.|Esan zer aurkitu duzun eta galdetu norena den.|Egongelan mugikorra aurkitu dut. Norena da?
@A2|konparatu|Bien artean~Guztien artean|«-ago» erabiliz bi aukera alderatzen ditugu. «-en» erabiliz talde osoko muturra seinalatzen dugu.
bizikleta|Bigarren eskuko azoka|Bi bizikleta alderatu, ez azoka osoa.|Hau [bestea baino {merkeagoa~arinagoa}~azokako {merkeena~arinena}] da.|Prezioa~Pisua|Biak probatuko ditut./Denak ikusi dituzu?|Egin konparazioa. Hau bestea baino {garesti~txiki}[agoa] da.|Alderatu bi bizikleta eta hautatu bat.|Gorria urdina baino merkeagoa da. Gorria nahi dut.
mendiak|Bi ibilbide|Bi bideak soilik alderatu.|Hau [bestea baino {luzeagoa~laburragoa}~eskualdeko {luzeena~laburrena}] da.|Luzea~Laburra|Goiz aterako gara./Eskualde osoan?|Hura hau baino {erraz~zail}[agoa] da.|Alderatu bi bide eta eman aholku bat.|Hau bestea baino luzeagoa da. Har dezagun bestea!
@A2|ordena-denbora|Lehenago~Geroago|«Baino lehen» esanda ekintza nagusia aurretik gertatzen da. «Ondoren» esanda, atzetik.
dutxa|Igerilekuko araua|Sartu aurretik egin behar da.|{Uretan~Igerilekuan} sartu [baino lehen~ondoren] dutxatu naiz.|Ura~Igerilekua|Arauari jarraitu diozu./Eta sartu aurretik?|Aurretik. {Jan~Irten} baino [lehen] egin dut.|Kontatu bi urrats ordenan.|Uretan sartu baino lehen dutxatu naiz. Gero igeri egin dut.
txartela|Sarrera mugikorrean|Trenera igo aurretik erosi duzu txartela.|{Trenera~Autobusera} igo [baino lehen~ondoren] erosi dut txartela.|Trena~Autobusa|Prest zeneunden./Barruan erosi duzu?|Aurretik. {Abiatu~Hasi} baino [lehen] ordaindu dut.|Azaldu noiz erosi duzun txartela eta nola.|Trenera igo baino lehen erosi dut txartela mugikorrean.
@A2|maiztasuna|Astean bi aldiz~Hamalau egunean behin|«Astean bitan» aste bakoitzeko bi saio dira. «Bi astean behin» saio bakarra da hamalau egunean.
pianoa|Musika eskolan|Astelehen eta ostegun guztietan joaten zara.|[Astean bitan~Bi astean behin] joaten naiz {pianoa~gitarra} jotzera.|Pianoa~Gitarra|Bi egun astean!/Hilabetean bi aldiz, beraz.|Bi aldiz astero. Astean [bitan] dut {eskola~entsegua}.|Eman egunak eta maiztasuna.|Astean bitan jotzen dut pianoa, astelehenetan eta ostegunetan.
bisita|Senideei bisita|Larunbat eta igande guztietan egiten duzu bisita.|[Astean bitan~Bi astean behin] ikusten dut {amona~aitona}.|Amona~Aitona|Asteburuko bi egunetan?/Hurrengo astean ez zoaz?|Astero bi aldiz. Astean [bitan] joaten naiz {hara~herrira}.|Kontatu nor eta zenbat aldiz ikusten duzun.|Amona astean bitan ikusten dut. Larunbatetan eta igandeetan joaten naiz.
@A2|helburua|Asmoa~Egindakoa|«-tzera joan» asmoa da. Aditz burutuarekin emaitza baieztatu dugu. Asmoa izateak ez du emaitza bermatzen.
aztertu|Liburutegiko plana|Esan zertara joan zaren. Oraindik ez duzu amaitu.|{Liburua~Aldizkaria} [irakurtzera joan naiz~irakurri dut].|Liburua~Aldizkaria|Utzi denbora irakurtzeko./Zer iruditu zaizu?|Zertara? {Ipuina~Gutuna} irakur[tzera] joan naiz.|Aipatu asmoa eta oztopo bat.|Liburua irakurtzera joan naiz, baina liburutegia itxita dago.
pilota|Frontoian|Partida hasi gabe dago. Azaldu zure asmoa.|{Partida~Finala} [ikustera etorri naiz~ikusi dut].|Partida~Finala|Hemen duzu aulkia./Nork irabazi du?|Zertara? {Filma~Lagunak} ikus[tera] etorri naiz.|Esan zertara etorri zaren eta norekin.|Finala ikustera etorri naiz ahizparekin.
@A2|ohitura|Ohitura~Behin gertatua|«-t(z)en» ohiturazko ekintza da hemen. «Atzo» eta aditz burutua egun zehatz bati lotuta daude.
baratzea|Baratzeko lana|Kontatu igande guztietako lana.|[Igandero {loreak~tomateak} ureztatzen ditut~Atzo {loreak~tomateak} ureztatu nituen].|Loreak~Tomateak|Igande honetan ere bai?/Eta normalean?|Astero. {Astelehenero~Ostiralero} lan egi[ten] dut.|Azaldu ohitura eta atzoko aldaketa.|Igandero loreak ureztatzen ditut. Atzo euria egin zuen eta ez nituen ureztatu.
museoa|Doako eguna|Hilabete guztietan egiten duzunaz ari zara.|[Hilero {museora~antzokira} joaten naiz~Atzo {museora~antzokira} joan nintzen].|Museoa~Antzokia|Hurrengoan elkarrekin joan gaitezke./Eta normalean?|Ohitura. {Egunero~Astero} joa[ten] naiz.|Esan nora joaten zaren eta zergatik.|Hilero museora joaten naiz. Doakoa da lehen igandean.
@A2|ari|Une honetan~Bukatuta|«Ari» erabiliz ekintza martxan dago. Amaitu denean aditz burutua erabili dugu.
afaria|Eltzea sutan|Oraindik ez dago prest janaria.|{Zopa~Afaria} [prestatzen ari naiz~prestatu dut].|Zopa~Afaria|Itxarongo dut./Orduan, jan dezakegu!|Une honetan. {Bazkaria~Kafea} prestatzen [ari] naiz.|Azaldu zertan ari zaren eta zenbat denbora behar duzun.|Zopa prestatzen ari naiz. Hamar minutu behar ditut.
horma|Pintura freskoa|Etxeko lan bat erdizka duzu.|{Horma~Atea} [margotzen ari naiz~margotu dut].|Horma~Atea|Ez zaitut etengo./Ikus dezaket emaitza?|Oraindik. {Gela~Leihoa} garbitzen [ari] naiz.|Esan zer egiten ari zaren eta eskatu laguntza.|Horma margotzen ari naiz. Lagunduko didazu?
@B1|mugagabea|Edozein hiru~Hirurak|«Hiru ikaslek» kopurua ematen du. «Hiru ikasleek» esanda, lehendik ezagutzen dugun hirukote osoa da egilea.
zozketa|Zozketako irabazleak|Berrogei lagunen artetik hiru saritu dituzte. Lehen aldiz aipatu.|Hiru {ikasle~irakasle}[k~ek] irabazi dute saria.|Ikasleak~Irakasleak|Nor dira?/Hirurak ezagutzen ditut?|Ezezagunak. Bi {ikasle~irakurle}[k] erantzun dute.|Eman parte hartzaileen kopurua eta emaitza.|Berrogei lagunek parte hartu dute. Hiru ikaslek irabazi dute saria.
proiektua|Ekimen berria|Herrian elkarte asko daude. Hiruk egin dute proposamena. Ez dituzu oraindik izendatu.|Hiru {elkarte~talde}[k~ek] aurkeztu dute plana.|Elkarteak~Taldeak|Zein dira?/Lehengo hirurek?|Edozein bi. Bi {talde~elkarte}[k] sinatu dute.|Aurkeztu hiru talde eta egin bigarren aipamena.|Hiru taldek aurkeztu dute plana. Hiru taldeek egoitza bera dute.
@B1|nongo|Jatorria~Jabetza|«Nongo» lekuarekiko lotura da. «Norena» jabetza edo kidetasuna adierazteko erabili dugu.
saskia|Sagar saskia|Esan sagarrak nondik ekarri dituzten, jabea aipatu gabe.|Sagarrak [{Hernanikoak~Getariakoak}~{Anerenak~Jonenak}] dira.|Hernani · Ane~Getaria · Jon|Hangoak gozoak dira./Eta nongoak dira?|Jatorria galdetu. [Nongoa] da {fruta~sagardoa}?|Esan nongoak eta norenak diren sagarrak.|Sagarrak Hernanikoak dira. Saskikoak Anerenak dira.
maillota|Taldearen maillota|Herria aipatu nahi duzu, ez arropa nori dagokion.|Maillota [{Tolosakoa~Zarauzkoa}~{Maialenena~Iratirena}] da.|Tolosa · Maialen~Zarautz · Irati|Hango taldea ezagutzen dut./Baina nongoa da?|Jatorria galdetu. [Nongoa] da {taldea~jokalaria}?|Bereizi maillotaren jabea eta taldearen herria.|Maillota Iratirena da. Taldea Tolosakoa da.
@B1|denbora|Etorkizuna~Iragana|«-enean» duen perpausak noiz adierazten du. Aditz nagusiak eta laguntzaileek kokatzen dute gertakaria denboran.
hegazkina|Lurreratu bezain laster|Oraindik ez zara iritsi. Egin promesa bat.|[Iristen naizenean {deituko dizut~idatziko dizut}~Iritsi nintzenean {deitu nizun~idatzi nizun}].|Deia~Mezua|Zain egongo naiz./Ez nuen ezer jaso.|Bihar. {Hara~Etxera} iristen [naizenean] abisatuko dizut.|Adostu nola eta noiz abisatuko duzun.|Bilbora iristen naizenean deituko dizut. Berandu bada, mezua bidaliko dizut.
ikasturtea|Oporretako asmoa|Oraindik baduzu hilabeteko lana. Hitz egin etorkizunaz.|[Ikasturtea amaitzen denean {bidaiatuko dut~atseden hartuko dut}~Ikasturtea amaitu zenean {bidaiatu nuen~atseden hartu nuen}].|Bidaia~Atsedena|Nora joango zara?/Zer moduz joan zen?|Datorren astean. {Lana~Ikastaroa} amaitzen [denean] joango naiz.|Lotu bi plan ikasturtearen amaierarekin.|Ikasturtea amaitzen denean bidaiatuko dut. Itzultzen naizenean lanean hasiko naiz.
@B1|kausa|Arrazoia~Helburua|«-lako» erabiliz aurretiko arrazoia azaldu dugu. «-tzeko» bidez lortu nahi dena azaldu dugu.
ikastaroa|Euskaltegira berriz|Zergatik eman duzu izena? Aipatu dagoeneko duzun gogoa, ez helburua.|[Euskara gustatzen zaidalako~Euskara hobeto hitz egiteko] joan naiz {ikastarora~mintzataldera}.|Ikastaroa~Mintzataldea|Niri ere asko gustatzen zait./Hori da zure helburua?|Eman arrazoia. {Musika~Dantza} gustatzen [zaidalako] etorri naiz.|Azaldu arrazoia eta helburua.|Euskara gustatzen zaidalako eman dut izena. Jendea ezagutzeko ere etorri naiz.
taxia|Presaka geltokira|Esan atzerapenak eragin duela erabakia.|[Berandu nabilelako~Garaiz iristeko] hartu dut {taxia~bizikleta}.|Taxia~Bizikleta|Ea heltzen zaren!/Ondo pentsatua, baina zer gertatu da?|Erabili «ibili», ni, orain. Berandu [nabilelako] {noa korrika~deitu dut}.|Eman arrazoia eta esan zer lortu nahi duzun.|Berandu nabilelako hartu dut taxia, trena ez galtzeko.
@B1|iritzia|Nire iritzia~Zure iritzia|«Nire ustez» iritzia norberarena dela adierazteko da. «Zure ustez» solaskideari dagokio.
kluba|Irakurle taldean|Eman zure iritzia, lagunari egotzi gabe.|[Nire~Zure] ustez, {amaiera~hasiera} da onena.|Amaiera~Hasiera|Zergatik uste duzu hori?/Nik ez dut hori esan.|Nire iritzia. [Nire] ustez, {luzea~zaila} da.|Eman iritzia eta justifikatu adibide batekin.|Nire ustez, amaiera da onena, azken orrian sekretua argitzen delako.
parkea|Parkeko lanak|Gainerakoen izenean hitz egin gabe, eman zure iritzia.|[Nire~Zure] iritziz, {zuhaitzak~aulkiak} falta dira.|Zuhaitzak~Aulkiak|Non jarriko zenituzke?/Nik iturriak aipatu ditut.|Neure ikuspuntua. [Nire / Neure] iritziz, {ondo~gaizki} dago.|Azaldu zer falta den eta galdetu bestearen iritzia.|Nire iritziz, zuhaitzak falta dira. Zure ustez, non jar ditzakegu?
@B1|bezain|Berdintasuna~Aldea|«Bezain» eta adjektiboa erabiliz ezaugarri bera neurri berean eman dugu. «Baino …-ago» egiturak aldea dakar.
etxea|Alokairuko bi etxe|Bi gelek azalera bera dute. Ez ezarri alderik.|Gela hau bestea [bezain {handia~argitsua}~baino {handiagoa~argitsuagoa}] da.|Azalera~Argia|Orduan berdin zait zein hartu./Hau nahiago dut.|Berdinak. Hau hura [bezain] {zabala~polita} da.|Adierazi zertan diren berdinak eta zertan desberdinak.|Hau bestea bezain handia da, baina merkeagoa.
lasterketa|Entrenamenduan parean|Bi kideek denbora bera egin dute. Alderatu abiadura.|Ane Jon [bezain {azkarra~trebea}~baino {azkarragoa~trebeagoa}] da.|Abiadura~Trebetasuna|Oso parekatuta daude./Anek badu abantaila.|Maila bera. Zu ni [bezain] {azkarra~trebea} zara.|Alderatu bi kide eta eman datu bat.|Ane Jon bezain azkarra da. Biek hamabi minutu behar izan dituzte.
@B1|bait|Azalpena~Kontrastea|«Bait-» aditzarekin batera doa eta azalpena ematen du hemen. «Baina» erabilita kontrastea sortzen da.
atera|Goiz irtenda|Azaldu zergatik irten zareten lehenago.|Goiz atera gara, [bidea {luzea~zaila} baita~baina bidea {laburra~erraza} da].|Luzera~Zailtasuna|Arrazoi ona!/Beraz, ez zegoen presarik?|Erabili bait- eta da. {Urrun~Garestia} [baita].|Azaldu zergatik aldatu duzuen ordua, bait- erabiliz.|Zazpietan elkartuko gara, bidea luzea baita.
itxi|Itxitako leihoa|Azaldu zergatik itxi duzun leihoa. Kanpoan hotza da.|Leihoa itxi dut, [{hotz~bero} egiten baitu~baina {hotz~bero} egiten du oraindik].|Hotza~Beroa|Hobeto egongo gara./Ez du askorik lagundu, beraz.|Erabili bait- eta du. {Euria~Elurra} egiten [baitu].|Esan zer egin duzun eta zergatik.|Leihoa itxi dut, hotz egiten baitu. Jertsea jantziko dut.
@B1|data|Gertaeraren eguna~Goiburua|«Maiatzaren 5ean» esaldi barruan erabiltzen dugu. «Maiatzak 5» egutegi edo goiburu baterako egokia da.
jaia|Jaiaren eguna|Sartu data aditza duen esaldi oso batean.|[Jaia {maiatzaren~ekainaren} 5ean izango da.~{Maiatzak~Ekainak} 5 · Jaia]|Maiatza~Ekaina|Agendan sartuko dut./Titularra prest dago.|Osatu esaldia. {Urtarrilaren~Otsailaren} 5[ean] izango da.|Eman data eta ordua esaldi oso batean.|Jaia maiatzaren 5ean izango da, arratsaldeko seietan.
entrega|Lanak aurkezteko epea|Idatzi epea esaldi oso batean, ez kartel moduan.|[Epea {irailaren~urriaren} 10ean amaituko da.~{Irailak~Urriak} 10 · Azken eguna]|Iraila~Urria|Garaiz bidaliko dut./Goiburua baino ez da.|{Azaroaren~Abenduaren} 10[ean] amaituko da.|Idatzi gogorarazpen bat eta azaldu nora bidali behar den lana.|Epea irailaren 10ean amaituko da. Bidali lana idazkaritzara.
@B1|nor-nori-nork|Hartzaile bat~Bat baino gehiago|«Diot» pertsona bakar bati dagokio. «Diet» hainbat hartzaileri. Bietan gauza bakarra eman dugu.
diploma|Ikastaro amaiera|Pertsona bakarrari eman diozu agiria.|[Ikasleari~Ikasleei] {diploma~agiria} eman [diot~diet].|Diploma~Agiria|Pozik egongo da./Zenbat ziren?|Nik hari {saria~gakoa} eman [diot].|Esan nori eman diozun agiria eta nori bidali diozun kopia.|Ikasleari diploma eman diot. Gurasoei kopia bidali diet.
argazkia|Taldearen erretratua|Bakar bati bidali diozu argazkia.|[Lagunari~Lagunei] {argazkia~bideoa} bidali [diot~diet].|Argazkia~Bideoa|Erantzun dizu?/Denei batera?|Nik hari {fitxategia~mezua} bidali [diot].|Azaldu nor izan den lehen hartzailea eta zein diren hurrengoak.|Lagunari argazkia bidali diot. Gero besteei ere bidaliko diet.
@B1|baldintza|Baldintza~Ziurtasuna|«Ba-» bidez baldintza zabalik uzten dugu. «-enean» erabiliz noiz gertatuko den hartzen dugu ardatz.
elurra|Eski irteera|Ez dakigu elurrik egingo duen. Ez eman ziurtzat.|Elurra egiten [badu~duenean], {eskiatzera~mendira} joango gara.|Eskia~Mendia|Bestela, etxean?/Ziur zaude egingo duela?|Baldintza. {Euria~Hotz} egiten [badu], ez naiz joango.|Jarri baldintza bat eta eman beste aukera bat.|Elurra egiten badu, eskiatzera joango gara. Bestela, bizikleta hartuko dugu.
gonbita|Lagunaren erantzuna|Baliteke laguna ez etortzea. Utzi aukera zabalik.|Ane [etortzen bada~etortzen denean], {afaria~bilera} hasiko dugu.|Afaria~Bilera|Eta etortzen ez bada?/Badator, orduan?|Baldintza. {Peru~June} etortzen [bada], deitu.|Esan zer egingo duzuen bi aukeretan.|Ane etortzen bada, afaria hasiko dugu. Bestela, zortzietara arte itxarongo dugu.
@B2|uste-eza|Zalantza~Baiezkoa|«Ez dut uste» egituraren osagarrian «-nik» erabili dugu. Baiezko ustea «-la» bidez eman dugu.
lekua|Aretoaren edukiera|Aretoko toki nahikorik izango den zalantzan jarri.|[Ez dut uste {denak~gonbidatuak} sartuko direnik~Uste dut {denak~gonbidatuak} sartuko direla].|Denak~Gonbidatuak|Bilatu beste areto bat./Orduan, lasai.|Erabili -nik. Ez dut uste {garaiz~bihar} helduko [direnik] haiek.|Zalantza adierazi eta neurri bat proposatu.|Ez dut uste denak sartuko direnik. Eskatu dezagun patioa ere.
aurrekontua|Kostuaren zalantza|Ez duzu konfiantzarik aurreikusitako dirua aski izango denik.|[Ez dut uste {dirua~laguntza} nahikoa izango denik~Uste dut {dirua~laguntza} nahikoa izango dela].|Dirua~Laguntza|Zenbat falta da?/Bada, eros dezagun.|Erabili -nik. Ez dut uste {hori~soldata} aski [denik].|Eman zalantza eta haren arrazoia.|Ez dut uste laguntza nahikoa izango denik, materiala garestitu egin da eta.
@B2|zehar|Galdera~Baieztapena|«Ea … -en» zehar-galdera da. «-ela» bidez adierazpena jaso dugu. Begiratu nork hitz egin duen.
boluntarioa|Boluntario bila|Antolatzaileak galdetu egin dizu. Ez du ezer baieztatu.|[Ea {larunbatean~goizean} joango naizen galdetu dit~{Larunbatean~Goizean} joango naizela esan dit].|Larunbata~Goiza|Zer erantzun diozu?/Zure ordez erabaki du?|Ea {etorriko~itzuliko} naiz[en] galdetu dit.|Kontatu galdera eta erantzuna.|Ea larunbatean joango naizen galdetu dit. Goizez libre nagoela esan diot.
ordainketa|Ordainketa egiaztatzen|Ez dakizu ordaindu duen. Zeharka jaso zure galdera.|[Ea {kuota~faktura} ordaindu duen galdetu diot~{Kuota~Faktura} ordaindu duela esan diot].|Kuota~Faktura|Begiratuko dut./Ordainduta dago, beraz.|Ea {mezua~agiria} jaso du[en] galdetu diot.|Aipatu galdera eta oraindik falta den agiria.|Ea kuota ordaindu duen galdetu diot. Ez dit oraindik ordainagiria ekarri.
@B2|kontzesioa|Oztopoa gainditu~Arrazoia|«Arren» erabiliz espero ez zen emaitza nabarmendu dugu. «-enez» bidez emaitza azaltzen duen arrazoia eman dugu.
sarrera|Ilara luzea|Ilara oztopo zen, baina ez zinen joan.|Ilara luzea [izan arren, {zain geratu~sartu} naiz~zenez, {alde egin dut~beste egun batean itzuli naiz}].|Itxaron~Itzuli|Iraunkorra zara!/Ez duzu itxaron?|Erabili arren. {Berandu~Zaila} izan [arren], saiatu gara.|Kontatu zer oztopo gainditu duzun eta nola.|Ilara luzea izan arren, zain geratu naiz. Liburu bat irakurri dut bitartean.
euripean|Euripeko jaialdia|Euriak ez du ekitaldia eragotzi.|Euria egin [arren, {kontzertua~jaia} egin dute~duenez, {kontzertua~jaia} eten dute].|Kontzertua~Jaia|A ze giroa!/Noiz egingo dute?|Oztopoa, a-z. {Hotz~Haizea} egin [arren], atera dira.|Azaldu zer gertatu den eta nola moldatu diren.|Euria egin arren, kontzertua egin dute. Karpa bat jarri dute plazan.
@B2|ezik|Salbuespena~Inor kanpoan ez|«Izan ezik» egiturak aipatutako elementua multzotik kanpo uzten du. «Barne» esanda barruan dago.
ordezkaria|Bozketa batzarrean|Pertsona bakarrak ez du bozkatu. Aipatu nor den.|[Denek bozkatu dute, {idazkariak~presidenteak} izan ezik.~Denek bozkatu dute, {idazkaria~presidentea} barne.]|Idazkaria~Presidentea|Boto bat falta da./Orduan denak daude.|Salbuespena. {Ane~Jon} izan [ezik], denak etorri dira.|Aipatu salbuespena eta arrazoia.|Denek bozkatu dute, idazkariak izan ezik. Idazkaria kanpoan zen.
salmenta|Eskaintzaren mugak|Argitu zer ez den sartu beherapenean.|{Liburuak~Mapak} [izan ezik~barne], dena merkatu dute.|Liburuak~Mapak|Horiek lehengo prezioan?/Horiek ere merkeago?|Salbuespena. {Koadernoak~Orriak} izan [ezik], dena saldu da.|Azaldu salbuespena eta eman prezio baten adibidea.|Liburuak izan ezik, dena merkatu dute. Mapak bost euroan daude.
@B2|ekin|Hasi~Jarraitu|«Ekin» hasteko da eta «eutsi» jarraipena adierazteko. Bi aditzekin ZERI erabili dugu.
obrak|Obren lehen eguna|Gaur hasi dituzte lanak. Nabarmendu hasiera.|Gaur {lanei~obrei} [ekin~eutsi] diete.|Lanak~Obrak|Noiz bukatuko dute?/Atzo ere aritu ziren?|Hasiera. {Probei~Lanei} [ekin] diete.|Azaldu noiz hasi diren eta zenbat iraungo duten.|Gaur obrei ekin diete. Bi hilabete iraungo dute.
ikerketa|Ikerketa abian|Lehen saioa izan da. Zehaztu zer hasi duzuen.|{Ikerketari~Eztabaidari} [ekin~eutsi] diogu.|Ikerketa~Eztabaida|Berri ona!/Ez duzue eten, beraz.|Hasiera. {Lanari~Bilerari} [ekin] diogu.|Aipatu lehen urratsa eta nola jarraituko duzuen.|Ikerketari ekin diogu. Bihar datuak biltzen hasiko gara.
@B2|norengandik|Pertsona~Erakundea|«-gandik» pertsonari dagokio. «-tik» erabiliz sail edo erakunde bat eman dugu jatorritzat.
albistea|Albistearen iturria|Aipatu mezua eman duen pertsona, ez saila.|[{Zuzendariarengandik~Idazkariarengandik}~{Zuzendaritzatik~Idazkaritzatik}] jaso dut albistea.|Zuzendaria~Idazkaria|Berak esan dizu?/Nork bidali dizu zehazki?|Pertsona. {Ane~Peru}ren[gandik] jakin dut.|Bereizi pertsonaren mezua eta agiri ofiziala.|Zuzendariarengandik jaso dut albistea. Agiria bihar iritsiko da idazkaritzatik.
baimena|Baimena nondik?|Baimena nork eman duen jakin nahi dute. Zehaztu pertsona.|[{Alkatearengandik~Teknikariarengandik}~{Udaletik~Bulegotik}] etorri da baimena.|Alkatea~Teknikaria|Hari emango diot eskerrak./Noren sinadura dauka?|Pertsona. {Alkatea~Teknikaria}ren[gandik] jaso dugu.|Eman baimenaren jatorria eta norainokoa.|Alkatearengandik etorri da baimena. Igandean soilik erabil dezakegu plaza.
@B2|galdegaia-b2|Egilea~Ekintza non|Aditzaren aurreko osagaia jarri dugu fokuan. Ordena aldatu arren, «-k» markak egilea seinalatzen du.
sukaldaria|Nork prestatu du?|Sukaldea ezaguna da. Nabarmendu egilea.|[Sukaldean {Anek~Jonek}~{Anek~Jonek} sukaldean] prestatu du afaria.|Ane~Jon|Berari zor diogu, beraz./Non egin duen badakit.|Nork? (Ane) {Etxean~Txokoan} [Anek] egin du.|Zuzendu egileari buruzko uste okerra.|Ez du Jonek egin. Sukaldean Anek prestatu du afaria.
margolana|Horma-irudiaren egilea|Plazako irudiari buruz ari zarete. Azpimarratu nork margotu duen.|[Plazan {ikasleek~artistek}~{Ikasleek~Artistek} plazan] margotu dute horma-irudia.|Ikasleak~Artistak|Zorionak egileei!/Bai, plazan dago, baina nork egin du?|Nork? (ikasleak, guztiak) {Parkean~Eskolan} [ikasleek] margotu dute.|Alderatu bi lekutako egileak.|Plazan ikasleek margotu dute horma-irudia. Parkean, berriz, artistek egin dute.
@B2|ondorioa|Ondorioa~Ustekabea|«Beraz» aurrekotik atera daitekeen ondorioa da. «Hala ere» aurreikuspenari aurre egiteko erabili dugu.
salduta|Sarrerarik gabe|Sarrera guztiak saldu dira. Atera ohiko ondorioa.|Dena saldu da. [Beraz, ez dago {tokirik~sarrerarik}.~Hala ere, {tokia~sarrera bat} aurkitu dugu.]|Tokia~Sarrera|Beste baterako./Nola lortu duzue?|Ondorioa, b-z. Itxita dago. [Beraz], {ezin gara sartu~bihar itzuliko gara}.|Azaldu ondorioa eta proposatu alternatiba.|Sarrera guztiak saldu dira. Beraz, ezingo gara sartu. Goazen zinemara.
geldialdia|Greba eguna|Tren guztiak gelditu dira. Eman erabaki logikoa.|Ez dago trenik. [Beraz, {oinez joango naiz~autobusa hartuko dut}.~Hala ere, {garaiz heldu naiz~bidaiariak nasan daude}.]|Oinez~Autobusez|Bide on!/Ez nuen espero.|Ondorioa, b-z. Greba dago. [Beraz], {goiz atera~kontuz ibili}.|Lotu arrazoia eta erabakia, eta zehaztu ordua.|Ez dago trenik. Beraz, zortzietako autobusa hartuko dut.
@B2|subjuntiboa|Besteek egin~Nik egin|«Dezaten» erabiliz beste batzuek egin behar duten ekintza eman dugu. «-tzeko» egituran hemen egile bera mantendu da.
oharra|Ateko abisua|Zuk jarri duzu oharra beste batzuek irakur dezaten.|{Oharra~Abisua} jarri dut [haiek irakur dezaten~nik irakurtzeko].|Oharra~Abisua|Ikusiko dute./Zuretzat da, beraz.|Haiek. {Mezua~Liburua} irakur [dezaten] utzi dut.|Esan zer jarri duzun eta norentzat.|Oharra atean jarri dut, bizilagunek irakur dezaten.
argia|Argazki hobea|Zuk piztu duzu argia besteek ondo ikus dezaten.|{Argia~Lanpara} piztu dut [haiek hobeto ikus dezaten~nik hobeto ikusteko].|Argia~Lanpara|Eskertuko dute./Zuk ere gaizki ikusten zenuen?|Haiek. {Argazkia~Mapa} ikus [dezaten] ekarri dut.|Azaldu bi helburu, egilea aldatuz.|Lanpara piztu dut, haiek hobeto ikus dezaten. Ni atzera joan naiz argazkia ateratzeko.
@B2|hipotesia|Irudikatu~Aukera irekia|«Banu … nuke» alegiazko egoera da. «Badut … dut» benetako aukera gisa aurkeztu dugu.
loteria|Sariaren ametsa|Ez duzu txartelik. Amets egin sari batekin.|Saria [irabaziko banu, {bidaiatuko nuke~etxea erosiko nuke}~irabazten badut, {bidaiatuko dut~etxea erosiko dut}].|Bidaia~Etxea|Amets ederra!/Zer zenbaki duzu?|Alegiazkoa. {Dirua~Astia} izango [banu], joango nintzateke.|Aipatu ametsa eta lehen erosiko zenukeena.|Saria irabaziko banu, munduan zehar bidaiatuko nuke. Motxila erosiko nuke lehenik.
lorategia|Etxe egokia|Ez duzu lorategirik. Irudikatu zer egingo zenukeen.|Lorategia [izango banu, {zuhaitzak~loreak} landatuko nituzke~lortzen badut, {zuhaitzak~loreak} landatuko ditut].|Zuhaitzak~Loreak|Nik ere nahiko nuke./Etxez aldatuko zara?|Alegiazkoa. {Lurra~Lekua} izango [banu], landatuko nuke.|Deskribatu lorategi posible bat eta haren erabilera.|Lorategia izango banu, sagarrondoak landatuko nituzke eta sagarrekin zukua egingo nuke.
@C1|aditz-erregimena|Ekintzan lagundu~Lekuz lagundu|Zeregin batean babesa emateko NORI hautatu dugu. Norbait toki batera eramateko NOR ere erabil daiteke. Esanahiak eta hizkerak eragiten dute aukeran.
artxiboa|Fitxak ordenatzen|Ez duzu lankidea inora eraman. Eskua eman diozu fitxak antolatzeko.|[Lankideari {fitxak~agiriak} ordenatzen lagundu diot~Lankidea {artxibora~bulegora} lagundu dut].|Fitxak · artxiboa~Agiriak · bulegoa|Lan gutxiago du horrela./Bidea ezagutzen ez zuelako?|NORI erabili. {Aneri~Joni} sailkatzen lagundu [diot].|Bereizi laguntzaren edukia eta mugak.|Lankideari fitxak ordenatzen lagundu diot. Sailkapen irizpideak, ordea, berak ezarri ditu.
auzolana|Harrera taldean|Azaldu nola erraztu diozun auzokoari izapidea.|[Auzokoari {orria~inprimakia} betetzen lagundu diot~Auzokoa {udaletxera~leihatilara} lagundu dut].|Orria · udaletxea~Inprimakia · leihatila|Zein laukitan zuen zalantza?/Bakarrik itzuli da?|NORI erabili. {Hari~Lagunari} eskaera egiten lagundu [diot].|Azaldu zer laguntza eman diozun eta proposatu hobekuntza bat.|Auzokoari inprimakia betetzen lagundu diot. Adibide bat erantsiz gero, errazago ulertuko litzateke.
@C1|erlatibo-labur|Egilea isilean~Egilea agerian|Partizipioa eta «-tako» erabili ditugu egilea zehaztu gabe. Erlatibo jokatuan, berriz, aditzak ere ematen du egilearen berri.
zerrenda|Egilea baieztatu gabe|Aipatu atzoko agiria, argitaratu duena nor den baieztatu gabe.|[Atzo argitaratutako~Atzo guk argitaratu genuen] {zerrenda~oharra} zuzendu behar da.|Zerrenda~Oharra|Iturria egiaztatuko dut./Zuek atera zenuten?|Laburtu «argitaratu zuten». {Iaz~Atzo} [argitaratutako] testua.|Azaldu akatsa eta zer falta den egiaztatzeko.|Atzo argitaratutako zerrendan bi izen falta dira. Ez dakigu oraindik nork osatu zuen.
neurketa|Emaitzen jatorria|Txostenak neurketa noiz egin zen jasotzen du, baina ez egilea. Errespetatu muga hori.|[Ekainean jasotako~Ekainean guk jaso genituen] {datuek~lekukotasunek} kezka piztu dute.|Datuak~Lekukotasunak|Nork bildu zituen?/Zuen bilketari buruz galdetuko dizuet.|Laburtu «jaso zituzten». {Martxoan~Goizean} [jasotako] datuak.|Eman emaitza eta esan zer egiaztatuko zenukeen.|Ekainean jasotako datuek beherakada erakusten dute. Laginaren osaera egiaztatuko nuke lehenik.
@C1|zenbat-eta|Norabide berean~Alderantziz|«Zenbat eta …, orduan eta …» egiturak bi aldagai lotzen ditu. Bigarren konparatiboak adierazten du zein norabidetan doan joera.
iraupena|Ibilbidearen kostua|Ibilbidea luzatu ahala gastua ere hazten dela adierazi.|Zenbat eta {luzeagoa~zailagoa} izan ibilbidea, orduan eta [handiagoa~txikiagoa] da kostua.|Luzera~Zailtasuna|Aurrekontua handitu beharko dugu./Beraz, aurreztuko dugu?|Zenbat eta {urrunago~gorago} joan, [orduan] eta nekezago.|Adierazi joera eta aipatu salbuespen bat.|Zenbat eta luzeagoa izan bidea, orduan eta handiagoa da kostua, treneko tarifa finkoa denean izan ezik.
isiltasuna|Isiluneen indarra|Isilunea luzatzearekin batera tentsioa areagotzen da.|Zenbat eta {luzeagoa~sakonagoa} izan isilunea, orduan eta [handiagoa~txikiagoa] da tentsioa.|Luzera~Sakontasuna|Ez luzatu gehiegi, orduan./Lasaigarria da, beraz.|Zenbat eta {gehiago~gutxiago} hitz egin, [orduan] eta hobeto.|Deskribatu bi aldagaien arteko lotura eta eman aholku bat.|Zenbat eta luzeagoa izan isilunea, orduan eta tentsio handiagoa sumatzen da. Gorde etenik luzeena amaierarako.
@C1|noiztik|Iraupena~Hasierako unea|«Urtez» iraupena da. «Duela … urte» erabiliz iraganeko puntu bat kokatzen dugu. Ez du berez adierazten zenbat iraun duen.
bekak|Bekaren iraupena|Adierazi zenbat denboraz jaso zenuen laguntza, ez noiz hasi zinen.|[{Bi~Hiru} urtez jaso nuen beka~Duela {bi~hiru} urte hasi nintzen beka jasotzen].|Bi~Hiru|Eta gero, zer?/Zenbat denboraz?|Iraupena. {Lau~Bost} urte[z] aritu nintzen han.|Eman iraupena eta hasierako urtea.|Bi urtez jaso nuen beka. Lehen ordainketa 2022an egin zidaten.
ardura|Karguaren kronologia|CV laburrean eman agintaldiaren luzera.|[{Lau~Sei} urtez izan nintzen lehendakari~Duela {lau~sei} urte izendatu ninduten lehendakari].|Lau~Sei|Agintaldi luzea!/Noiz utzi zenuen kargua?|Iraupena. {Sei~Zortzi} hilabete[z] izan nintzen ordezkari.|Azaldu zenbat iraun zuen ardurak eta zer egin zenuen.|Lau urtez izan nintzen lehendakari. Tarte horretan bi egoitza ireki genituen.
@C1|ahal-neurri|Pausoz pauso~Aukeren arabera|«Ahala» aldiberekotasun progresiboa da hemen. «Ahal dugun neurrian» erabiliz, gaitasunaren muga jarri dugu.
eskaerak|Hautagaitzen erregistroa|Banan-banan, sartu bezain laster aztertuko dituzue mezuak.|{Eskaerak~Kexak} [iritsi ahala~ahal dugun neurrian] aztertuko ditugu.|Eskaerak~Kexak|Ez duzue epea itxiko, beraz./Zenbat aztertzeko gai zarete?|Pixkanaka. {Gutunak~Mezuak} jaso [ahala] ireki ditugu.|Azaldu lanaren erritmoa eta erantzuteko muga.|Eskaerak iritsi ahala aztertuko ditugu. Ezin dugu bermatu egun berean erantzutea.
azpitituluak|Artxibo bizia|Atal bakoitza prest dagoenean argitaratuko da, ez sorta osoa batera.|{Atalak~Bideoak} [amaitu ahala~ahal dugun neurrian] argitaratuko ditugu.|Atalak~Bideoak|Lehena laster ikusiko dugu./Ez dago egutegirik?|Pixkanaka. {Orriak~Kapituluak} bukatu [ahala] bidali dizkiot.|Adierazi prozesua eta baliabideen muga.|Atalak amaitu ahala sareratuko ditugu. Ahal dugun neurrian, azpitituluak ere erantsiko dizkiegu.
@C1|kohesioa|Erreferente zehatza~Erreferente irekia|Bi erreferente posible daudenean izena errepikatzeak anbiguotasuna saihesten du. Erakusle soilak ez du beti zalantza argitzen.
batzordea|Bi erakunde mahai berean|Udalak eta elkarteak hitz egin dute. Udalak ordainduko duela argitu.|[Udalak~Hark] ordainduko du {alokairua~garraioa}.|Alokairua~Garraioa|Udalari igorriko diot faktura./Bietako nork?|Idatzi «udala» NORK kasuan. [Udalak] {onartu~ordaindu} du.|Aipatu bi erakunde eta egokitu bakoitzari ardura bana.|Udalak eta elkarteak akordioa lortu dute. Udalak alokairua ordainduko du, eta elkarteak materiala ekarriko du.
elkarrizketa|Nork eskatu du zuzenketa?|Kazetariak eta idazleak hitz egin dute. Identifikatu idazlea eskaera egin duen pertsona gisa.|[Idazleak~Hark] eskatu du {zuzenketa~aldaketa}.|Zuzenketa~Aldaketa|Egileari deituko diot./Kazetariak ala idazleak?|Idatzi «idazlea» NORK kasuan. [Idazleak] {sinatu~eskatu} du.|Banatu egintzak bi esalditan nahasketarik sortu gabe.|Idazleak zuzenketa eskatu dio kazetariari. Kazetariak bihar argitaratuko du oharra.
@C1|komak|Tartekian~Hasieran|«Nire ustez» bezalako tarteki bat esaldiaren barruan mugatzeko bi koma erabili ditugu. Hasierako esapidearen ondoren bakarra ageri da.
araua|Arau baten egokitasuna|Jarri iritziaren marka subjektuaren eta predikatuaren artean.|[{Araua~Neurria}, nire ustez, egokia da.~Nire ustez, {araua~neurria} egokia da.]|Araua~Neurria|Iritziaren marka erdian dago./Iritziarekin hasi zara.|Tartekia osatu. {Hori~Hau}, nire [ustez], bidezkoa da.|Idatzi balorazio bat tartekiarekin eta arrazoitu.|Neurria, nire ustez, egokia da. Denoi ematen digu hitza.
eztabaida|Erredakzioko oharra|Hasi erabakiaren izenarekin eta txertatu erredakzioaren balorazioa erdian.|[{Erabakia~Plana}, gure ustez, presazkoa da.~Gure ustez, {erabakia~plana} presazkoa da.]|Erabakia~Plana|Gaia jarri duzu lehenik./Iritziarekin hasi zara.|Osatu tartekia. {Proiektua~Txostena}, gure [ustez], sendoa da.|Txertatu iritzia eta onartu muga bat.|Erabakia, gure ustez, presazkoa da. Horrek ez du eztabaida baztertzea justifikatzen.
@C1|iruzkina|Laginera mugatu~Orokortu|Erantzun dutenen eta biztanle guztien multzoak ez dira zertan bat etorri. Izendatu datuek benetan hartzen duten taldea.
inkesta|Inkestaren titularra|Ez dakigu lagina adierazgarria den. Mugatu baieztapena erantzuleetara.|[Erantzun dutenen~Herritarren] {erdia~herena} alde dago.|Erdia~Herena|Zenbat erantzun jaso dira?/Herri osoa aztertu duzue?|Erantzun (dute). Erantzun [dutenen] {erdia~gehiengoa} ados dago.|Eman bi kopuru eta ohartarazi laginaren mugaz.|Ehun lagunek erantzun dute. Berrogeita hamar alde daude. Ezin da ondorioa herri osora zabaldu.
mailegua|Liburutegiko estatistika|Bazkide aktiboen datuak baino ez dituzu. Ez hedatu ondorioa besteetara.|[Bazkide aktiboen~Biztanleen] artean, {eleberria~saiakera} da nagusi.|Eleberria~Saiakera|Eta bazkide ez direnak?/Denen datuak dituzue?|Osatu «aktibo» pluralean, NOREN. {Bazkide~Erabiltzaile} [aktiboen] artean.|Eman aurkikuntza eta aipatu falta den informazioa.|Bazkide aktiboen artean eleberria da nagusi. Ez dakigu gainerako herritarrek zer irakurtzen duten.
@C1|omen|Zantzuetatik~Bestek esanda|«Bide» zantzuetatik egindako inferentzia da hemen. «Omen» besteren ahotik datorren informazioa.
argiak|Bulegoko argiak|Argiak itzalita daude eta ez duzu inor entzun. Inork ez dizu ezer esan.|{Bulegoa~Denda} itxi [bide~omen] dute.|Bulegoa~Denda|Zerk pentsarazi dizu hori?/Nork esan dizu?|Zantzuetatik, b-z. {Amaitu~Bukatu} [bide] da bilera.|Eman bi zantzu eta ondorio zuhur bat.|Argiak itzalita daude eta atea blokeatuta dago. Bulegoa itxi bide dute.
aztarnak|Lokatz arrastoak|Lurreko aztarnek iradokitzen dizute zer gertatu den. Ez dago lekukorik.|Hemendik igaro [bide~omen] dira {txirrindulariak~mendizaleak}.|Txirrindulariak~Mendizaleak|Arrastorik badago?/Nor izan da lekukoa?|Inferentzia, b-z. {Korrikalariak~Bidaiariak} iritsi [bide] dira.|Bereizi entzundakoa eta arrastoetatik ondorioztatutakoa.|Taldea goizean abiatu omen da. Gurpilen arrastoei erreparatuta, hemendik igaro bide dira.
@C1|baldintza-iragana|Iragan aldaezina~Etorkizun irekia|«Izan banu … nukeen» bete ez zen baldintzaz ari da. «Badut … dut» aukerak zabalik uzten du etorkizuna.
abisua|Galdu nuen epea|Epea amaituta dago. Azaldu zer egingo zenuen mezua garaiz jasota.|[{Mezua~Oharra} jaso izan banu, izena emango nukeen.~{Mezua~Oharra} jasotzen badut, izena emango dut.]|Mezua~Oharra|Hurrengoan abisatuko dizut./Epea zabalik dago oraindik?|Nik, iraganean. {Jakin~Ikusi} izan banu, esango [nukeen].|Adierazi damua eta egin etorkizunerako eskaera.|Mezua jaso izan banu, izena emango nukeen. Hurrengoan, bidaliko didazu kopia?
mapa|Bidegurutze okerra|Bidaia amaitu da. Atzera begira baloratu hartu zenuen bidea.|[{Mapa~Seinalea} ikusi izan banu, beste bidea hartuko nukeen.~{Mapa~Seinalea} ikusten badut, beste bidea hartuko dut.]|Mapa~Seinalea|Orain badakizu./Bidean zaude oraindik?|Nik, iraganean. {Ahal~Nahi} izan banu, egingo [nukeen].|Lotu iraganeko aukera galdua gaurko erabakiarekin.|Mapa ikusi izan banu, beste bidea hartuko nukeen. Aurrerantzean kopia bat eramango dut.
@C2|erlatibo-azalpena|Azalpen osagarria~Hautaketa|Koma bidezko azalpenak dagoeneko identifikatutako multzoari informazioa eransten dio. Aurretik doan erlatiboak zein azpimultzo den muga dezake.
lagina|Laginaren deskribapena|Lagin osoa kostaldekoa da. Ez sortu azpimultzo baten irudipena.|[{Partaideak~Hiztunak}, denak kostaldekoak, bildu ziren.~Kostaldeko {partaideak~hiztunak} bildu ziren.]|Partaideak~Hiztunak|Lagin osoa, beraz./Eta barrualdekoak?|Erantsi «guztiak» tarteki gisa. {Hiztunak~Partaideak}, [guztiak] gazteak, bildu ziren.|Aurkeztu lagina eta atera haren mugei buruzko ondorio bat.|Partaideak, denak kostaldekoak, portuan bildu ziren. Laginak ez du barrualdeko hizkeren berri ematen.
agiritegia|Sutean salbatutakoak|Argitu lehen aipatutako gutun guztiak berreskuratu direla, denak kutxa berean zeudelako.|[{Gutunak~Mapak}, kutxa berean zeudenak, berreskuratu dira.~Kutxa berean zeuden {gutunak~mapak} berreskuratu dira.]|Gutunak~Mapak|Sorta osoa salbu!/Eta gainerakoak?|Erantsi azalpena. {Agiriak~Liburuak}, han (zeuden) [zeudenak], salbu daude.|Eman berria eta zehaztu zein bilduma geratu den kanpo.|Gutunak, denak kutxa berean zeudenak, berreskuratu dira. Argazki bildumaren egoera argitzeke dago.
@C2|kontzesio-askea|Edozein kasutan~Baldintzapean|Aditza errepikatuz eta «-ela» erantsiz, aukerak gorabehera emaitza bera izango dela adierazi dugu. «Baldin» erabiliz baldintza ezarri dugu.
epaimahaia|Epaimahaiaren erabakia|Edozein dela emaitza, erabakia argitaratzeko konpromisoa hartu.|[Erabakitzen dutena erabakitzen dutela~Aldeko erabakia hartzen baldin badute], {ebazpena~akta} argitaratuko dugu.|Ebazpena~Akta|Aurkakoa ere bai, beraz./Eta aurkakoa bada?|Osatu errepikapena. {Hautatzen~Esaten} dutena {hautatzen~esaten} [dutela], onartuko dugu.|Idatzi konpromiso irmo bat eta bereizi hari ez dagokion auzi bat.|Erabakitzen dutena erabakitzen dutela, ebazpena argitaratuko dugu. Boto partikularren berri ematea beste kontu bat da.
egoitza|Egoitza berria non?|Kokagunea ez da oztopo izango zerbitzuari eusteko.|[Nonahi dagoela ere~Erdigunean baldin badago], {egoitzak~bulegoak} arreta eskainiko du.|Egoitza~Bulegoa|Auzo guztietan, beraz./Eta auzoan badago?|Erabili «ere». Nonahi {dagoela~dabilela} [ere], aurkituko dugu.|Adierazi zer bermatuko den eta zer egokituko den lekuaren arabera.|Nonahi dagoela ere, egoitzak arreta eskainiko du. Ordutegia, aldiz, auzoaren beharretara egokituko da.
@C2|bihurkaria|Elkarri~Norberari|Elkarrekikotasunean ekintza batetik bestera doa. Bihurkarian, egileak bere buruari eragiten dio.
kritika|Bikotekako zuzenketa|Bakoitzak bestearen lana aztertu du. Nori eman dizkiote aholkuak?|[Elkarri~Nork bere buruari] {aholkuak~azalpenak} eman [dizkiote~dizkio].|Aholkuak~Azalpenak|Bi noranzkoetan, beraz./Ez diote besteari ezer esan?|Bata besteari. [Elkarri] {lagundu diote~idatzi diote}.|Bereizi banakako hausnarketa eta bikotekako lana.|Hasieran nork bere burua ebaluatu du. Bigarren saioan elkarri aholkuak eman dizkiote.
errua|Taldearen porrota|Taldekide bakoitzak besteari leporatu dio gertatutakoa.|[Elkarri~Nork bere buruari] egotzi [diote~dio] {errua~hutsegitea}.|Errua~Hutsegitea|Salaketak gurutzatu dira./Autokritika egin dute, beraz.|Bata besteari. [Elkarri] {egotzi diote errua~leporatu diote hutsa}.|Deskribatu gatazka eta eskatu banakako gogoeta.|Elkarri egotzi diote errua. Komeni da orain nork bere buruari galdetzea zer egin zezakeen bestela.
@C2|hika|Toka~Zuka|Toka ariko gatzaizkio ohitura hori duen gizonezko lagun minari. Adizki alokutiboak solaskidea markatzen du, gertakarian parte hartu gabe.
aitona|Aspaldiko lagunari|Toka ari zara lagunarekin. Kontatu hirugarren baten etorrera, solaskidea gertakariko partaide egin gabe.|{Aitona~Auzokoa} iritsi [duk~da].|Aitona~Auzokoa|Aspaldiko partez, motel!/Zuka hasi gara?|Toka, «da» moldatu. {Peru~Miren} etorri [duk].|Eman berria toka eta, ondoren, zuka.|Aitona iritsi duk. Beste solaskide bati, berriz, «Aitona iritsi da» esango nioke.
partida|Partidaren kronika|Hika, toka zehazki, kontatu emaitza lagunari. Zuek ez duzue jokatu.|Gure taldeak {partida~finala} irabazi [dik~du].|Partida~Finala|Banekian nik!/Hori tonu neutroa!|Toka, «du» moldatu. {Anek~Jonek} irabazi [dik].|Bereizi lagunarteko mezua eta egunkariko albistea.|Gure taldeak finala irabazi dik! Kronikan, aldiz, «Herriko taldeak finala irabazi du» idatziko nuke.
@C2|hain|Ondorioa~Intentsitatea soilik|«Hain … non … bait-» egiturak maila eta horrek ekarritako ondorioa lotzen ditu. «Oso» erabilita ez da emaitza adierazten berez.
zarata|Entzunaldi zaila|Aipatu zarataren ondorioz hitzak ezin izan zirela entzun.|[Hain zen handia {zarata~zalaparta}, non ez baitzen hitzik entzuten.~Oso handia zen {zarata~zalaparta}.]|Zarata~Zalaparta|Transkripzioa beharko dugu./Baina ulertu zen zerbait?|Lotu non erabiliz. Hain zen {luzea~zaila}, [non] amore eman baikenuen.|Lotu bi gertaerak eta proposatu konponbidea.|Hain zen handia zarata, non ez baitzen hitzik entzuten. Hurrengo saioan mikrofonoak jarriko nituzke.
arrakasta|Edukiera gaindituta|Eman eskariaren ondorio praktikoa egitura bakarrean.|[Hainbeste {eskari~eskaera} jaso ditugu, non beste saio bat antolatu baitugu.~{Eskari~Eskaera} asko jaso ditugu.]|Eskari~Eskaera|Noiz da bigarrena?/Eta nola moldatu zarete?|Lotu non erabiliz. Hainbeste {dei~mezu} jaso ditugu, [non] ezin izan baitugu atsedenik hartu.|Arrazoitu zergatik behar izan duzuen bigarren saioa.|Hainbeste eskaera jaso ditugu, non bigarren saioa antolatu baitugu. Lehenengoak berrogei lagunentzako tokia baino ez zuen.
@C2|elkarketa|Edukia~Ontzia|Neurria lehenik jarrita edukia eskatu dugu. Hitz elkartuak, aldiz, ontzi mota izendatzen du.
biltegia|Edalontziak zenbatzen|Egarria duzu. Eskatu edaria, ez ontzi hutsa.|[{Baso bat ur~Kopa bat ardo}~{Ur-baso bat~Ardo-kopa bat}] ekarriko didazu?|Ura~Ardoa|Hotza nahi duzu?/Hutsa ala betea?|Edukia. Baso bat {ur~ardo} nahi dut. Zenbat baso? [Bat].|Bereizi mahairako ontzia eta edatekoa.|Jarri ur-baso bana mahaian. Niri, mesedez, ekarri baso bat ur.
erosketa|Erosketa zerrenda|Dendan barruko produktua erosi nahi duzu. Zehaztu kantitatea.|[{Botila bat esne~Poltsa bat kafe}~{Esne-botila bat~Kafe-poltsa bat}] erosi behar dut.|Esnea~Kafea|Zein markatakoa?/Ontzi berria behar duzu?|Edukia, erabili bat. {Botila~Kaxa} [bat] {olio~sagar} erosi dut.|Argitu edukia eta ontziari gero emango diozun erabilera.|Botila bat esne erosi dut. Esne-botila hutsa loreontzi gisa erabiliko dut.
@C2|ahoskera|Z~S|Hots bakarra aldatzeak hitzaren esanahia alda dezake. Testuinguruak eta ortografiak laguntzen dute bereizten. Entzun ahal baduzu, alderatu bi irakurketak.
hazkuntza|Hasi ala hazi?|Landarearen tamaina aldatu dela esan, ez loraldia abiatu dela.|{Arbola~Landarea} [hazi~loratzen hasi] da.|Arbola~Landarea|Zenbat zentimetro?/Zein koloretako loreak ditu?|Handitu. {Umea~Txakurra} asko [hazi] da.|Lotu hasiera eta hazkundea testuinguru berean.|Udaberria hasi orduko arbola nabarmen hazi zen.
zu|Zu eta sua|Zehaztu nor den kontakizunaren protagonista, bigarren pertsonan.|{Gaur~Oraingoan} [zu zara~sua da] protagonista.|Gaur~Oraingoan|Nik hitz egingo dut./Sutea da gaia?|Bigarren pertsona. {Gaur~Bihar} [zu] izango zara lehena.|Egin bi esaldi, batean pertsona eta bestean elementua nabarmenduz.|Oraingoan zu zara protagonista. Aurreko ipuinean, berriz, sua zen kontakizunaren ardatza.
@C2|estiloa|Beste ahotsa~Geure ahotsa|«Haren ustez» bezalako iturri markek argudioaren jabetza mugatzen dute. «Gure ustez» erabiliz geure gain hartzen dugu balorazioa.
zutabea|Zutabegilearen ahotsa|Laburbildu adituaren iritzia. Ez egin zeure oraindik.|[Adituaren~Gure] ustez, {hazkundea~gorakada} iragankorra da.|Hazkundea~Gorakada|Eta zuek zer diozue?/Bat zatozte, beraz.|Haren iritzia. {Egilearen~Adituaren} [ustez], litekeena da.|Jaso adituaren iritzia eta hartu distantzia arrazoitua.|Adituaren ustez, hazkundea iragankorra da. Joera aldaketarik ez dugu baztertuko, ordea, beste hiruhileko bat aztertu arte.
sindikatuak|Prentsa ohar kontrajarriak|Sindikatuaren balorazioa jaso behar duzu, erredakzioaren iritzirik gehitu gabe.|[Sindikatuaren~Gure] iritziz, {eskaintza~proposamena} eskasa da.|Eskaintza~Proposamena|Eta zuzendaritzak zer dio?/Zuek ere aurka zaudete?|Osatu «iritzi» -z erabiliz. {Enpresaren~Taldearen} [iritziz], aski da.|Eman bi aldeetako jarrerak eta argitu desadostasunaren muina.|Sindikatuaren iritziz, eskaintza eskasa da. Enpresak, ordea, nahikotzat jo du. Epeak bereizten ditu bi aldeak.
@C2|ziurtasuna|Behin-behinekoa~Erabatekoa|«Antza» bidez froga osatugabeekin egindako interpretazioa adierazten dugu. «Zalantzarik gabe» esateak segurtasun handiagoa dakar.
artelana|Sinadurarik gabeko lana|Zirriborroen antza besterik ez duzu froga. Modalizatu egiletza.|[Antza~Zalantzarik gabe], {margolana~marrazkia} tailer berekoa da.|Margolana~Marrazkia|Zer froga falta da?/Ziurtatuta al dago?|A-z hasita, ziurtasuna apaldu. [Antza], {berria~zaharra} da.|Aipatu zantzua eta ondorioa, eta zehaztu egiaztatzeko bidea.|Pintzelkadak antzekoak dira. Antza, lana tailer berekoa da. Pigmentuak alderatu beharko genituzke.
errolda|Ezohiko gorakada|Behin-behineko erroldak aldaketa iradokitzen du. Ez baieztatu erabat.|[Antza~Zalantzarik gabe], {biztanleria~populazioa} hazi egin da.|Biztanleria~Populazioa|Itxaron azken datuei./Behin betiko zenbakia badugu?|A-z hasita, interpretazioa. [Antza], {igo~jaitsi} egin da.|Eman hipotesia eta beste azalpen posible bat.|Antza, biztanleria hazi da. Erregistroko atzerapenak ere azal lezake, ordea, igoeraren zati bat.
@C2|irismena|Ez derrigor~Ezinezkoa|«Ez du zertan …» egiturak beharra ukatzen du, aukera zabalik utziz. «Ezin du …» egiturak aukera bera baztertzen du hemen.
isiltzea|Erantzunik ezaren esanahia|Isiltasunak adostasuna adieraz dezake, baina ez beti. Utzi bi irakurketak zabalik.|Isiltasunak [ez du zertan {adostasuna~onarpena} adierazi~ezin du {adostasuna~onarpena} adierazi].|Adostasuna~Onarpena|Beraz, galdetu egin behar dugu./Inoiz ere ez?|Beharra ukatu. Ez du [zertan] {etorri~sinatu}.|Eman bi interpretazio eta azaldu nola bereiziko zenituzkeen.|Isiltasunak ez du zertan adostasuna adierazi. Zalantza ere izan daiteke. Eskatu boto esplizitua.
berrikuntza|Berria beti hobea?|Berrikuntza onuragarria izan daiteke, baina ez da nahitaez hala.|Aldaketak [ez du zertan {hobekuntza~onura} ekarri~ezin du {hobekuntza~onura} ekarri].|Hobekuntza~Onura|Neurtu dezagun./Zergatik baztertu aukera?|Ez da nahitaezkoa. Ez du [zertan] {garestitu~okerrera egin}.|Mugatu baieztapena eta proposatu ebaluatzeko irizpide bat.|Aldaketak ez du zertan onura ekarri. Izapidea egiteko behar den denbora alderatuko nuke lehen eta orain.
`;
 for(const line of data.trim().split('\n')){
  if(line.startsWith('@')){
   [level,unit,meaning,why]=line.slice(1).split('|');
   continue;
  }
  const [key,title,context,form,detail,response,gap,task,model]=line.split('|');
  const place=n%4,lesson='ego-'+key;
  HBEsaldiak.push({level,unit,lesson,title,context,task,model,why,place,where:places[place],who:names[n++%names.length],
    replies:response.split('/'),axes:[['Esanahia',...meaning.split('~')],['Xehetasuna',...detail.split('~')]],
    lines:[0,1,2,3].map(k=>expand(form,k&1,k>>1)),recall:[0,1].map(j=>expand(gap,0,j))});
 }
})();

// The final task replaces the opening instruction, while the scene stays available.
function HBSceneContext(r){
 return r.lesson==='aurkeztu'?'Hondartzan zaude. Maialenek ez zaitu ezagutzen.':r.context;
}
function HBSceneBrief(r){
 return 'Hasierako egoera · '+HBSceneContext(r)+'\n\nOrain · '+r.task;
}
