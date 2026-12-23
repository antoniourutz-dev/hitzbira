'use strict';
// Reference the broadcaster's streams directly. Each exercise has an evidence window on the source timeline.
const HBIrratia=(()=>{
 const sources=[
 [
  "https://www.eitb.eus/eu/irratia/euskadi-irratia/programak/faktoria/audioak/osoa/7676321/audioa-adolfo-arejita-euskaltzaina-txertoa-faktoria-euskadi-irratia--/",
  "https://media.eitb.eus/multimedia/audios/2020/12/02/2693637/20201202_10234723_0013260673_002_001______AREJITA.mp3"
 ],
 [
  "https://www.eitb.eus/eu/irratia/euskadi-irratia/programak/amarauna/audioak/osoa/8322862/audioa-aiora-renteria-zea-mayseko-kantaria-izugarrizko-ahalegina-egin-du-rozalenek-kanta-ikasten/",
  "https://media.eitb.eus/multimedia/audios/2021/09/18/2825479/20210918_12490213_0014110034_002_002_WEB_AIORA_RE.mp3"
 ],
 [
  "https://www.eitb.eus/eu/irratia/euskadi-irratia/programak/hirigorrian/audioak/osoa/5107579/gari-berasategi-hiri-gorrian-euskadi-irratia-ornitolan-txorien-migrazioa--/",
  "https://media.eitb.eus/multimedia/audios/2017/09/27/2190765/20170927_17042307_0010468645_002_001____ORNITOLAN.mp3"
 ],
 [
  "https://www.eitb.eus/eu/irratia/euskadi-irratia/programak/faktoria/audioak/osoa/7399722/audioa-pultsera-telematikoarekin-bizitzea-ez-da-askatasunean-bizitzea/",
  "https://media.eitb.eus/multimedia/audios/2020/07/30/2636539/20200730_09330906_0012951152_002_001_EGOITZ_URRUT.mp3"
 ],
 [
  "https://www.eitb.eus/eu/irratia/euskadi-irratia/programak/amarauna/audioak/osoa/9679853/audioa-argi-ibiliko-metereologo-boluntarioak-euskadi-irratian-20250126/",
  "https://media.eitb.eus/multimedia/audios/2025/01/26/3305838/20250126_12552708_0016907343_002_003_WEB_ARGI_IBI.mp3"
 ]
];
 const data=[
 ['A1',4,15.1,'Goizeko mezua',[
 ['Zer esaten du lehenengo pertsonak agurtzeko?','Gabon','Egun on','Arratsalde on',1,'00:00 · Goizeko agurra da.'],
 ['Nondik hitz egiten du?','Bilbotik','Gasteiztik','Bergaratik',2,'00:01 · Bergara herriaren izenari -tik gehitu dio.'],
 ['Zenbat gradu daude?','Bost','Zortzi','Hamar',0,'00:03 · Farmaziako termometroan bost gradu daude.']]],
 ['A1',0,16.3,'Irratira deitu dute',[
 ['Zein da gonbidatuaren izena?','Adolfo','Mikel','Koldo',0,'00:00 · Hasieran gonbidatuaren izen-abizenak entzuten dira, Adolfo Arejita.'],
 ['Eguneko zein unetan ari dira?','Gauean','Arratsaldean','Goizean',2,'00:03 · Biek «egun on» esaten dute.'],
 ['Zer galdetu diote agurraren ondoren?','Non bizi den','Zer moduz dagoen','Zenbat urte dituen',1,'00:04 · «Zer moduz?» entzutean, nola dagoen pentsatu.']]],
 ['A2',2,72.8,'Gonbidatua kanpoan',[
 ['Zer urtaro aipatzen du esatariak?','Udaberria','Udazkena','Negua',1,'00:00–00:14 · Naturaren udazkeneko aurpegia aipatu du.'],
 ['Non dago gonbidatua?','Mendi gainean','Irratiko estudioan','Hondartzan',0,'00:38–00:52 · Tontorrean dago eta eguzkia egiten du.'],
 ['Zer ikusten eta zenbatzen du?','Autoak','Ardiak','Txoriak',2,'00:59–01:12 · Begiratu eta zenbatu egiten dituzte hegaztiak.']]],
 ['A2',1,62,'Gala amaitu ondoren',[
 ['Nola sentitzen da Aiora?','Haserre','Aspertuta','Gustura',2,'00:11–00:31 · «Oso gustura» errepikatzen du.'],
 ['Zer gertatu zen gala bukatutakoan?','Mezu ugari jaso zituzten','Telefonoa galdu zuen','Ez zuen berririk izan',0,'00:31–00:48 · Lagunak eta sare sozialak aipatzen ditu.'],
 ['Zer hizkuntzatan abestu zuen beste abeslariak?','Frantsesez','Euskaraz','Italieraz',1,'00:48–01:02 · Euskaraz kantatzeko egindako ahalegina nabarmendu du.']]],
 ['B1',2,159,'Lindusko behatzaileak',[
 ['Nolako eguraldia du elkarrizketatuak?','Euritsua','Eguzkitsua','Elurtsua',1,'00:38–00:52 · Bertako egoera eta gero aipatutako neguko hotza bereizi.'],
 ['Zer egin behar dute behatzaileek?','Pasatzen diren aleak zenbatu','Habia bakoitza neurtu','Animaliei jaten eman',0,'00:59–01:13 · Begiratzeaz gain, banan-banan zenbatzen dituzte.'],
 ['Nork osatzen du taldea?','Turistek bakarrik','Nafarroakoek bakarrik','Iparraldekoek eta Nafarroakoek',2,'01:13–01:26 · Bi taldeek elkarrekin egiten dute lana.'],
 ['Zergatik aipatzen du hotza?','Sugeak errazago ikusten direlako','Harrapakin batzuk ezkutatu egiten direlako','Behatokira ezin delako igo',1,'01:39–02:33 · Sugeak falta direnean hegaztiak beste harrapakin batzuk ere jan ditzake.']]],
 ['B1',4,268,'Herritik irratira',[
 ['Nolako albisteak ematen dituzte hasierako mezuek?','Eguraldiari buruzkoak','Trafikoari buruzkoak','Kirolari buruzkoak',0,'00:00–00:56 · Tenperatura eta haizea dira errepikatzen diren datuak.'],
 ['Zer ekarpen egiten dute mezuek?','Hiriburuen iragarpen bakarra','Asteburuko plana','Herri askotako informazioa',2,'01:03–02:04 · Herri batetik bestera dauden aldeak entzun daitezke.'],
 ['Zein tresna erabiltzen du hiztunak paseoan?','Etxeko barometroa','Autoko termometroa','Irratiko mapa',1,'03:24–04:28 · Neurketa ez da laborategikoa. Autoko datua erabiltzen du.']]],
 ['B2',1,220,'Agertokiaren bi aldeak',[
 ['Zerk azaltzen du mezuen harrera beroa?','Hizkuntza batean kantatzeko egindako lanak','Kontzertua doan izateak','Abesti berria estreinatzeak',0,'00:31–01:02 · Rozalénen ahalegina entzuleek ere sumatu zuten.'],
 ['Nola banatu zuten prestaketa?','Galan bertan inprobisatu zuten','Bakarkako lana eta entsegu bateratuak uztartu zituzten','Ez ziren elkarrekin aritu',1,'01:15–02:03 · Etxean prestatutakoa elkarrekin entseatu zuten gero.'],
 ['Zergatik eskertu du antolatzaileen lana?','Aretoa aldatu zutelako','Grabazioa berriz erabili zutelako','Talde osoak zuzenean jotzea ahalbidetu zutelako',2,'02:03–02:58 · Gala baten baldintzak eta rock kontzertuarenak ez dira berdinak.'],
 ['Zein jarrera du etorkizunari begira?','Zalantza du murrizketen eraginez','Edukiera beteta dagoela ziurtatu du','Zuzenekoak behin betiko utzi ditu',0,'02:58–03:40 · Muga zehatzak aipatzen ditu. Ez du erabaki irmorik iragartzen.']]],
 ['B2',2,273,'Zenbaketaren atzean',[
 ['Zer erakusten du harrapakinei buruzko adibideak?','Ohiturak ezin direla aldatu','Elikadura egoerara egokitu daitekeela','Espezie guztiek berdin ehizatzen dutela',1,'01:39–02:33 · Hotzarekin sugeak ezkutatzeak aukerak aldatzen ditu.'],
 ['Nola tratatzen dituzte kontrako noranzkoko hegaldiak?','Bereiz erregistratzen dituzte','Ohiko zenbaketari gehitzen dizkiote besterik gabe','Ez dituzte aintzat hartzen',0,'02:33–03:15 · Erretromigrazioaren aipamenak sailkapena azaltzen du.'],
 ['Zertarako dira argazkiak?','Erakusketa muntatzeko','Mendiko behaketa ordezteko','Talde handien tamaina kalkulatzen trebatzeko',2,'03:37–04:33 · Ariketa gidatuak eta zelaiko lana osagarriak dira.']]],
 ['C1',0,217,'Hitz baten sustraiak',[
 ['Zein ñabardura egin dio entzulearen kexari?','Hiztunaren berezkotasuna eta entzulearen kezka bateragarriak direla','Ahoskera bakarra dela onargarria','Entzuleak ez duela hizkeraz iritzirik eman behar',0,'00:16–01:00 · Eskertzea eta ulertzea bi jarrera osagarri dira hemen.'],
 ['Zergatik da esanguratsua txerto hitzaren hautua?','Atzo sorturiko hitza delako','Nekazaritzako erabilera bat osasunera zabaldu delako','Beste hizkuntzetan ere erro bera nagusitu delako',1,'01:00–02:28 · Herri erabilerako beste hitza eta eredu landuan zabaldu dena bereizi.'],
 ['Zer ezaugarri lotzen du fruituaren adibideak?','Zuhaitza errotik moztea','Bi fruitu nahastea','Adar berria lehengo enborrera lotzea',2,'02:28–03:11 · Sustraiek ematen dioten indarra baliatzen du adar berriak.'],
 ['Nola ulertu behar da haren azentu-hobespena?','Aholku gisa, beste moldea baztertu gabe','Bigarren moldea debekatzeko arau gisa','Bertsolarien aurkako kritika gisa',0,'03:11–03:37 · Molde bat nahiago izateak ez du esan nahi bestea gaitzesten duenik.']]],
 ['C1',4,0,'Entzuleak berriemaile',[
 ['Zein hutsune betetzen du sareak?','Hirietako behatokiak ixteak eragindakoa','Tokian tokiko aldakortasunaren berri falta','Nazioarteko iragarpenen gabezia',1,'01:03–02:04 · Hiriburuetatik haratago doa mapa.'],
 ['Zer ondoriozta daiteke neurketen fidagarritasunaz?','Aurrez kalibratzen dituzte tresna guztiak','Ez dituzte datuak ematen','Balio orientagarria onartzen dute',2,'03:24–04:28 · Autoko termometroa aipatzean argitu dute neurketaren xedea.'],
 ['Zer balio erantsi azpimarratzen du hiztunak?','Tokian tokiko hiztegiaren aberastasuna','Parte hartzeagatik emandako ordaina','Datu guztiak euskara molde bakarrean ematea',0,'06:58–07:43 · Eguraldi bera izendatzeko aldaerak entzun daitezke.'],
 ['Zer bilatzen du amaierako deiak?','Iragarpenak laburtzea','Eremu gehiagoren ordezkaritza','Gipuzkoara mugatzea',1,'17:23–18:10 · Orain leku batzuek pisu handiagoa dutela adierazi dute.']]],
 ['C2',3,280,'Ebazpen baten irismena',[
 ['Zer aurresuposizio auzitan jartzen du gonbidatuak?','Espetxetik irtete hutsa eta erabateko askatasuna parekatzea','Neurriak administrazioak ezartzea','Prozedurak iraupen jakina izatea',0,'01:32–02:00 · Kanpoan egotearen eta askatasunez bizitzearen arteko tartea da argudioa.'],
 ['Zer funtzio du bi estatutako izapideak aipatzeak?','Familia erabakiaren egile bihurtzea','Ziurgabetasunaren zergatia eta erabakimena norena den argitzea','Epea amaitu dela frogatzea',1,'02:24–03:03 · Prozeduren arteko loturak mugatzen du gertatuko dena aurreratzeko gaitasuna.'],
 ['Nola aurkezten du ebazpenaren balizko eragina?','Aurreko izapideak baliogabetuta daudela dio','Ez diola bestelako prozedurarik ukitzen ezartzen du','Lehenagoko jardunbideak berrikusteko aukera ikusten du',2,'03:03–03:48 · Aukera bat irekitzea eta aurrekari loteslea ezartzea bereizi.'],
 ['Zein da laburpenik leialena?','Hiztunak beste urrats batzuetarako tartea antzematen du','Kazetariak gainerako auzien emaitzak baieztatzen ditu','Familia ziur dago auzi guztiak itxi dituztela',0,'03:48–04:40 · Ondorioa gonbidatuaren interpretazioari dagokio. Ez da ebazpenaren hitzez hitzeko agindua.']]],
 ['C2',0,0,'Deskribatu ala arautu?',[
 ['Zerk saihesten du hizkuntza-ereduen arteko dikotomia hasieran?','Ahoskera ortografiara mugatzeak','Hiztunaren eta entzulearen arrazoiak aitortzeak','Euskalki bat beste bati gailentzeak',1,'00:16–01:00 · Onarpen bikoitzak eragozten du eztabaida zuzen eta oker hutsera mugatzea.'],
 ['Zein baieztapenek desitxuratuko luke azalpena?','Erabilera landuak bide propioa hartu du','Nekazaritzako irudi batek adiera berria hartu du','Bakuna hitzak ez du inolako lekukotasunik euskaraz',2,'01:00–02:28 · Herri-hizkeran erabilitako aldaera eta terminologia landua batera aipatzen dira.'],
 ['Zer funtzio du nekazaritzako eragiketa azaltzeak?','Aldaketa semantikoari oinarri ulergarria ematea','Medikuntzako prozedura teknikoa zehaztea','Mailegu oro arbuiatu beharra frogatzea',0,'02:28–03:11 · Erreferente zehatzak esanahien arteko zubia erakusten du.'],
 ['Zertan datza azalpenaren koherentzia?','Hobespena beti arau bihurtzean','Erabilera egiaztatua eta hautu pertsonala bereiztean','Hiztegia eta azentua irizpide berberaz kodetzean',1,'03:11–03:37 · Azentu bati lehentasuna emanda ere bi aukerak zilegitzat jotzen ditu.']]]
 ];
 return data.map(([level,s,end,title,qs],i)=>({id:'irr'+i,kind:'audio',level,end,title,credit:sources[s][0],source:sources[s][1],questions:qs.map(([prompt,a,b,c,answer,why])=>({prompt,options:[a,b,c],answer,why}))}));
})();
