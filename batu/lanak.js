'use strict';
// Each row supplies a new context for one stable curriculum id. Keep the
// answer separate from the learner's prompt and the reason for the choice.
const HBLanak = {
  testuak: {
    A1:['Plazan','Ni Irati naiz. Gasteizkoa naiz. Orain plazan nago, erlojuaren azpian. Motxila urdin bat daukat. Seietan etorriko da Jon. Handik liburutegira joango gara.','Idatzi hiru lerro lagun bati. Nor zara, non zaude eta nora joango zarete?','Kaixo, Mikel! Ni Alaia naiz. Geltokian nago. Zazpietan zinemara joango gara.','Nor naizen eta non nagoen bereizi ditut. Ordua eta helmuga argi daude.'],
    A2:['Bi sarrera','Asteartero antzerkira joaten naiz Anerekin. Gaur, ordea, Anek lan egin behar du. Bi sarrera ditut eta Unairi idatzi diot. Hark ere antzerkia maite du, baina gaur ez dauka astirik. Norekin joango naiz?','Gonbidatu lagun bat. Azaldu zer egiten duzun normalean, zer aldatu den eta nork ere joan nahi duen.','Larunbatetan igerilekura joaten naiz. Gaur hondartzara joango naiz. Amaiak ere etorri nahi du. Gurekin etorriko zara?','Ohitura eta gaurko plana bereizi ditut. «Ere» dagokion hitzaren ondoren jarri dut.'],
    B1:['Azken autobusa','Ostiraletan bizikletaz itzultzen nintzen etxera. Atzo, ordea, gurpila zulatu zitzaidan. Azken autobusa hartzera joan nintzen, baina geltokira heldu nintzenerako alde egina zen. Azkenean, auzokideak eraman ninduen autoz.','Kontatu ustekabe batek nola aldatu zuen zure plana. Bereizi ohitura, gertakaria, arrazoia eta ondorioa.','Igandeetan mendira joaten ginen. Behin, lainoa sartu zenez, bidea galdu genuen. Horregatik, aterpera itzuli ginen.','Lehen eta gero zer gertatu zen ulertzen da. Kausa eta ondorioa lotu ditut.'],
    B2:['Txandaka','Herriko bi elkartek areto bera erabili nahi dute. Bakoitzak giltza bana izango balu, ez lukete ordutegia adostu beharrik izango? Ez nago hain ziur. Elkarri egutegia bidaltzea proposatu dut, bi taldeek bestearen asmoak ezagut ditzaten.','Idatzi bi taldeei. Proposatu irtenbide bat, azaldu zertarako den eta aurreikusi zer gertatuko litzatekeen huts egingo balu.','Idatzi izenak zerrendan, arduradunak kopurua jakin dezan. Tokirik ez balego, bigarren saio bat antolatuko genuke.','Baldintza eta ondorioa lotu ditut. Helburuan nork egiten duen ekintza egiaztatu dut.'],
    C1:['Hitza neurtu','Zinegotziak esan du zerbitzua mantenduko dela. Ez du esan, ordea, ordutegia zabalduko denik. Auzo elkarteak zabaltzea eskatu omen du. Bi albisteak titular berean nahastuz gero, irakurleak promesatzat har lezake eskari hutsa.','Bereizi albiste batean baieztatu dena, ziurtatu gabe dagoena eta zeure ondorioa. Ondoren, idatzi titular zuhur bat.','Zuzendariak esan du eskaera jaso dutela. Ez du baieztatu onartu dutenik. Hortaz, goizegi da aldaketa iragartzeko. Titularra — Eskaera aztergai dago oraindik.','Iturria identifikatu dut. Baieztapenik eza eta kontrakoa baieztatzea bereizi ditut.'],
    C2:['Batezbestekoaren itzala','Zainaldia, batez beste, laburtu egin da. Horrek ez du esan nahi auzo guztietan laburtu denik. Aitzitik, aldiri batzuetan luzatu egin da. Neurria bertan behera uzteko arrazoia al da hori? Emaitza orokorra ontzat jota ere, auzoz auzoko azterketa falta zaigu.','Idatzi ondorio bera bi hartzailerentzat, lehenik txosten tekniko baterako eta gero auzo bilerarako. Eutsi datuen mugei.','Txostena — Igoera orokorrak ez du talde guztien hobekuntza bermatzen. Bilera — Oro har, hobeto gabiltza. Baina denok egin al dugu aurrera? Begira diezaiogun talde bakoitzari.','Bi bertsioetan ideia eta ziurtasun maila berak gorde ditut. Tonua eta esaldiaren luzera egokitu ditut.']
  },
  ariketak: `aurkeztu|Gu ikasleak [gara].|gaude|«Ikasleak» gara. Non gauden esateko, «gelan gaude».
artikulua|Lehen aldiz eskatu dut. Ekarri kafe [bat], mesedez.|hori|Kafe jakin bat seinalatu gabe egin dut eskaera.
erakusleak|Hemen, nire eskuan, dagoen giltza [hau] da nirea.|hura|Hiztunak eskuan du objektua. Hurbiltasuna adierazi du.
nor-nork|[Iratik] motxila urdina dauka.|Irati|Nork dauka motxila? Iratik. Nor dago plazan? Irati.
non|Erlojuaren [azpian] nago zain.|azpira|Zain nagoen lekua eman dut. Ez dut mugimendurik adierazi.
nora|Plazatik [liburutegira] joango gara.|liburutegian|«Joan» aditzarekin helmuga eskatu dugu.
nondik|Gasteiztik ala Bilbotik? [Gasteiztik] nator.|Gasteizera|Abiapuntua da, ez helmuga.
gustatu|Liburu hauek gustatzen [zaizkit] niri.|zait|Gauza bat gustatzen zait. Gauza bat baino gehiago gustatzen zaizkit.
ordua|Seiak dira. Orain etorri da Jon. Noiz etorri da? [Seietan].|Seiak|Gertaeraren ordua emateko, erantsi leku-denborazko marka.
ezezkoa|Ni [ez naiz] Jon. Irati naiz.|naiz ez|Ezezkoan «ez» aditz jokatuaren aurretik doa.
galdera|[Non] dago Irati? Plazan.|Nor|«Plazan» leku baten izena da. «Nor?» galderari «Irati» erantzun.
agurra|Gauean, ohera joatean, [gabon] esan diogu elkarri.|egun on|Lo egin aurretik elkar agurtzeko formula da.
nori|[Unairi] bidali diot sarrera.|Unaik|Nori dagokio sarrera? Unairi. Nik bidali diot.
noren|[Aneren] sarrera mahai gainean dago.|Aneri|Jabea identifikatzen du. Hartzailea balitz, «Aneri eman diot».
norekin|[Lagunekin] joaten naiz antzerkira.|Lagunei|Konpainia adierazi nahi dugu. «Lagunei» hartzailea litzateke.
bizidunak|Kontsulta egitera [medikuarengana] joan naiz.|medikuarengandik|Pertsona helburu denean, erabili -rengana. Lekua balitz, «kontsultara».
partitiboa|Ez dut sarrera bakar bat ere aurkitu. Ez dut [sarrerarik] aurkitu.|sarrerak|Kopurua zehaztu gabe ukatu da sarrerak aurkitu izana.
ohitura|Asteartero antzerkira [joaten] naiz.|joan|Behin eta berriro egiten den ekintza da. «Joan naiz» ekintza burutua da.
ari|Isilik, mesedez! Antzezlana ikusten [ari gara].|ari dugu|Ari izan egiturak «gara» eskatzen du hemen.
galdegaia|Anek joan nahi du. Nork gehiago? [Unaik ere] joan nahi du.|Unaik joan ere|Beste pertsona bat gehitu dugu. «Ere» pertsonaren ondoren doa.
konparatu|Hiru aretoetatik hau da [handiena].|handiago|Multzo osoan lehena dela esan dugu. Bi alderatzeko, «bestea baino handiagoa».
ordena-denbora|Emanaldia amaitu [ondoren], aktoreak agurtu genituen. Lehenik emanaldia bukatu zen.|aurretik|Ekintzak denboran kokatu. Agurra bigarren gertakaria da.
maiztasuna|Astelehenero eta ostegunero. Hau da, [astean bitan].|bi astean behin|Aste berean bi hitzordu dira. Beste aukerak hamalau eguneko tartea du.
helburua|Leihatilara joan naiz sarrerak [erostera].|erosten|Mugimenduaren xedea da. Zertara joan zara?
mugagabea|Zenbatek lagundu dizute? Ez dakit nortzuk ziren, baina [hiru lagunek] lagundu didate.|hiru lagunekin|Nork egin du ekintza? Hiru lagunek. Bigarrenak konpainia adieraziko luke.
nongo|[Geltokiko] ordutegia irakurri dut.|Geltokiari|Zein ordutegi den adierazteko, lekua lotu izenari.
nor-nori-nork|Auzokideari bi mezu bidali [dizkiot].|diet|Hartzaile bakarra eta bi gauza dira. «Diet» hartzaile askori gauza bat bidaltzea da.
osagarriak|Ea azken autobusa pasa [den] galdetu dut.|dela|Zeharkako galderak -en darama. Baieztapena balitz, «pasa dela esan du».
erlatiboa|Atzo galdu [nuen] autobusa gaur garaiz hartu dut.|nuela|Zein autobus? Perpausak izena zehazten du.
denbora|Gurpilak zulatu [zitzaizkidanean], oinez abiatu nintzen.|zitzaizkidala|«Noiz?» galderari erantzun diogu. Gurpilak pluralak dira.
kausa|Zergatik joan zinen oinez? Gurpila zulatu [zitzaidalako].|zedin|Gertatu zen zerbaitek eragin zuen erabakia. Ez zen nire helburua.
baldintza|Bihar euria egiten [badu], autobusa hartuko dut.|balu|Biharko aukera irekia da. «Balu» erabiliz gero, «hartuko nuke».
iritzia|Zer iruditzen zaizu zuri? [Nire ustez], beranduegi da.|Zure ustez|Erantzuleak bere iritzia adierazten du.
bezain|Trena autobusa [bezain] azkarra da.|adina|Ezaugarria parekatu dugu. Kopurua balitz, «autobusak adina eserleku».
bait|Ez ginen oinez abiatu, urrun [baitzegoen] etxea.|bait zegoen|Kausazko aurrizkia adizkiari lotuta idazten da.
data|Noiz izango da martxa? [Maiatzaren bostean].|Maiatzak bost|Gertakariaren eguna emateko erabili -ean.
uste-eza|Zalantza adierazi nahi dut. Ez dut uste bi taldeak ados [daudenik].|daudenez|Iritzi ezeztatuaren edukia da. -enez atzizkiak beste lotura bat egingo luke.
zehar|Biek galdetu dute ea aretoa libre [dagoen].|dagoela|Erantzunaren bila ari dira. «Libre dagoela» baieztapen bat da.
subjuntiboa|Egutegia bidali dut, bi taldeek data ikus [dezaten].|dezan|Ikusleak bi taldeak dira. «Dezan» talde bakarrari legokioke.
kontzesioa|Giltza izan [arren], ezin izan dugu atea ireki.|orduko|Espero zitekeen emaitza ez da bete. «Orduko» denborazkoa da.
hipotesia|Nik beste giltza bat [banu], zuri emango nizuke.|badut|Emango nizuke ondorio alegiazkoa da. Baldintzak ere bide bera hartu behar du.
ezik|Igandean [izan ezik], egunero irekitzen dute.|ezean|Igandea multzotik kanpo utzi dugu. «Ireki ezean» baldintza da.
ekin|Ordutegia [adosteari] ekin diogu.|adostea|Zeri ekin diogu? Ekintza izen bihurtu eta datiboa eman.
norengandik|Nork bidali dizu? [Lehendakariarengandik] jaso dut mezua.|Lehendakariarengana|Pertsona jatorria da. -rengana erabilita, helmuga litzateke.
galdegaia-b2|Bereziki hartzailea nabarmendu. Nori eman diozu? [Aneri eman diot giltza].|Giltza eman diot Aneri|Ahoz intonazioak ere laguntzen du. Hemen, jarri erantzunaren muina aditzaren aurrean.
beste|Lehen taldeak goiza nahi du. Bigarrenak, [aldiz], arratsaldea.|beraz|Bi lehentasun parez pare jarri ditugu. Bat ez da bestearen ondorio.
ordurako|Gu heldu [ginenerako], batzarra amaitua zen jada.|ginela eta|Gure etorrera baino lehen bukatu zen. -ela eta erabiliz gero, kausa iradokiko genuke.
ondorioa|Ez dago beste giltzarik. [Beraz], ordutegia adostu beharko dugu.|Aitzitik|Premisatik neurri bat atera dugu.
kontzesioa-c1|Ordutegia luzatuta [ere], ez litzateke arazo osoa konponduko.|geroztik|Baldintza onartu arren, ondorioa mugatu dugu. Denboraren joana ez da gakoa.
omen|Beste norbaiti entzun diot. Bilera atzeratu [omen] dute.|ote|Iturria besteren esana da. «Ote» hiztunaren galdera edo zalantza da.
aditz-erregimena|Eskaerari eutsi [diote] auzokideek.|dute|Zeri eutsi? Eskaerari. Laguntzaileak datiboa jaso behar du.
erlatibo-labur|Laburtu «udalak atzo argitaratu duen oharra». Udalak atzo [argitaratutako] oharra.|argitaratzeak|Partizipioak izena zehazten du. Beste aukerak ekintza bihurtuko luke subjektu.
baldintza-iragana|Bilera atzo izan zen. Jakin izan banu, joango [nintzatekeen].|nintzateke|Iraganeko aukera galdua da. Ondorioak ere iraganeko marka behar du.
zenbat-eta|Zenbat eta datu gutxiago izan, [orduan eta] zuhurrago jokatu behar da.|nahiz eta|Bi aldaketaren arteko lotura proportzionala adierazi dugu.
noiztik|[Duela bi urte] abiatu zen zerbitzua.|Bi urtez|Hasiera une jakin batean kokatu dugu. «Bi urtez» iraupena da.
ahal-neurri|Datuak jaso [ahala], banan-banan argitaratuko ditugu.|aurretik|Jasotzea eta argitaratzea elkarren segidan errepikatuko dira.
ere|Eskola aipatu dugu. Orain beste erakunde bat gehitu. [Udalak ere] eskatu du bilera.|Udalak bilera ere|Eragilea gehitu dugu. «Bilera ere» eskatutako gauzen zerrenda luzatzea litzateke.
kohesioa|Zerbitzua murriztu dute. [Erabaki horrek] haserrea eragin du.|Erabaki horri|Aurreko esaldi osoa bildu dugu izen batean, hurrengoaren egile gisa.
komak|Tartekia markatu. [Erabakia, nire ustez, goiztiarra da.]|Erabakia, nire ustez goiztiarra da.|Tartekia kentzean, oinarrizko perpausak osorik jarraitzen du.
iruzkina|Lagin txikia izanik, zein ondorio da zuhurrena? [Gure laginean joera hori ageri da.]|Denek horixe nahi dute.|Egiaztatutako eremura mugatu dugu baieztapena.
aitzitik|Ez da zainaldia laburtu. [Aitzitik], bikoiztu egin da.|Izan ere|Lehen baieztapenaren kontrakoa ezarri dugu, azalpen soila eman ordez.
erlatibo-azalpena|Batzordea, zeinak datuak aztertu [baititu], gaur bildu da.|baitira|Zeinak egilea da. Datuak objektu plurala dira. Oinarria «aztertu ditu» da.
kontzesio-askea|Emaitza [edozein dela ere], datuak argitaratuko ditugu.|zein den|Aukera guztietan erabaki berari eusten diogu.
bihurkaria|Bakoitzak bestearen lana zuzendu du. [Elkarri] zuzendu diote lana.|Nork bere buruari|Ekintza gurutzatu egiten da. Bigarren aukeran bakoitzak berea zuzenduko luke.
hika|Gizonezko lagun bati, hitanoz, hirugarren bati buruz. Ane etorri [duk].|haiz|Ane da etorri dena. Solaskidea adizkian ageri da, ez da etorri den pertsona.
ziurtasuna|Behin-behineko zantzuak baino ez ditugu. [Dirudienez], neurriak eragina izan du.|Zalantzarik gabe|Zantzuetatik inferitu dugu emaitza. Ziurtasuna mugatu behar da.
irismena|«Ez dira denak ados» esaldiarekin bateragarria da hau. [Batzuk ados daude eta beste batzuk ez.]|Denak ados daude.|Ezeztapenak osotasuna ukatzen du. Ez du banako guztien jarrera zehazten.
hain|Hain zen luzea ilara, [non] kalearen amaieraraino heltzen baitzen.|nahiz eta|Intentsitateak ondorio bat dakar. Bigarren perpauseko bait- markak lotura ixten du.
elkarketa|Ontzia hutsik dago. Ekarri [ur-baso bat], ura gero botako diot.|baso bat ur|Ontziaren erabilera izendatu dugu. Beste aukerak ur kantitatea neurtzen du.
aposizioa|Arreba bakarra dut. [Nire arreba, Maialen, etorri da.]|Nire arreba, Maialen etorri da.|Izenak informazio gehigarria ematen du. Bi komak dira beharrezkoak tartekia ixteko.
ahoskera|Bereizi z eta s. Zaldiaren gainean esertzeko [zela] behar dugu.|sela|«Zela» da zaldiaren bizkarrean jartzen den eserlekua. Esan ozen «z» eta «s».
estiloa|Eman lekua aurkako iritziari eta eutsi tesiari. [Egia da kostua jaitsi dela. Hala ere, kaltea ez da txikiagoa.]|Kostua jaitsi denez, ez dago zer eztabaidatu.|Lehenik lorpena aitortu dugu. Ondoren, eztabaidaren ardatza berreskuratu dugu.`.split('\n').map(s=>s.split('|'))
};
HBLanak.ulermena = {
 A1:[
 ['Non dago Irati orain?','Plazan','Liburutegian','«Orain» hitzak unea markatzen du. Liburutegia helmuga da.'],
 ['Nola ezagutuko du Jonek Irati?','Motxilaren koloreari begiratuta','Bizikletaren koloreari begiratuta','Irati motxila urdinarekin dago erlojuaren azpian.'],
 ['Nor etorriko da seietan?','Jon','Irati','Irati dagoeneko plazan dago. Jon falta da.']],
 A2:[
 ['Nor joaten da normalean narratzailearekin?','Ane','Unai','Asteartero errepikatzen den plana lehen esaldian dago.'],
 ['Zer partekatzen dute Unaik eta narratzaileak?','Antzerkirako zaletasuna','Gaurko hitzordua','«Hark ere» esatean, gustu bera dutela adierazi du.'],
 ['Zer falta zaio kontalariari?','Gaurko laguna','Bigarren sarrera','Badu sarrera. Une honetan laguna bilatzen ari da.']],
 B1:[
 ['Zergatik aldatu zuen garraiobidea hasieran?','Matxura bat izan zuelako','Autobusa galdu zuelako','Lehen ustekabea gurpilarena izan zen. Autobusa gero galdu zuen.'],
 ['Zer gertatu zen lehenago?','Autobusa irten zen','Kontalaria geltokira iritsi zen','«Iritsi nintzenerako» mugak aurreko ekintza burutua bereizten du.'],
 ['Nork konpondu zuen etxeratzeko arazoa?','Auzokideak','Gidariak autobusa geldituta','«Eraman ninduen» esatean narratzailea bidaiaria da.']],
 B2:[
 ['Zertan du zalantza egileak?','Giltzak nahikoa ote diren','Bi elkarte ote dauden','Bi elkarteen beharra abiapuntua da. Konponbidea da zalantzazkoa.'],
 ['Nork jakin behar du bestearen berri?','Bi taldeek','Proposamena egin duenak soilik','«Dezaten» adizkiak beste eragile batzuk adierazten ditu.'],
 ['Zer esan nahi du «elkarri» hitzak hemen?','Bakoitzak besteari bidaltzea','Bakoitzak bere buruari bidaltzea','Hartzailea beste taldea da bi noranzkoetan.']],
 C1:[
 ['Zer baieztatu du zinegotziak?','Zerbitzuak iraungo duela','Ordu gehiago izango direla','Mantentzea eta zabaltzea promesa desberdinak dira.'],
 ['«Ez du esan zabalduko denik». Zer dakigu?','Ez du zabalkuntza iragarri','Ez dela zabalduko iragarri du','Ezeztapena esan aditzari aplikatu zaio. Ez dugu kontrako iragarpenik.'],
 ['Zer galduko litzateke «omen» kenduta?','Hiztunak besteren esana dakarrela','Nork egin duen eskaria','Informazioaren jatorriarekiko distantzia adierazten du.']],
 C2:[
 ['Zein datu izan daiteke egiazkoa batezbestekoa jaitsi arren?','Aldiri batean zainaldia luzatu da','Auzo guztietan nahitaez laburtu da','Batezbestekoak ez ditu azpitalde guztien norabideak erakusten.'],
 ['Zer funtzio du galdera erretorikoak?','Ondorio azkar bat auzitan jartzea','Neurria kentzeko agindua ematea','Azken esaldiak azterketa eskatu du, ez erabaki itxi bat.'],
 ['Nola esan bileran, ñabardura galdu gabe?','Denok irabazi al dugu? Begira dezagun auzoz auzo.','Denok hobeto gaude, jakina.','Lehenak baieztapenaren irismena irekita uzten du.']]
};
