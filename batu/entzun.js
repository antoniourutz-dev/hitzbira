'use strict';
// HitzBira listening practice. The index matches BatuData.media. The questions,
// distractors and feedback are original. Facts checked against the CAPV EOI
// sample booklets and keys at dic6_modelos_de_examen (Euskara, A2–C1).
const HBEntzun=[
 [
 ['Zein arrain da egun berezi bateko protagonista?','Antxoa','Berdela','Hegaluzea',1,'Arrainaren izena jaiaren izenean bertan dago.'],
 ['Zer lortu nahi dute egun horrekin?','Arrain hori ezagutaraztea','Arrantza debekatzea','Portua ixtea',0,'Produktuari bultzada emateko antolatzen dute ospakizuna.'],
 ['Noiz izaten dira herriko festa nagusiak?','Martxoan','Irailean','Uztailean',2,'Bereizi herriko jai nagusiak eta iraileko ospakizunak.'],
 ['Zer dator elizkizunaren atzetik Kalbaixu egunean?','Festa hasten da','Etxera joaten dira denak','Bertan behera uzten dute eguna',0,'Denborazko lotura da gakoa. Lehenik meza, gero ospakizuna.']
 ],[
 ['Zenbat denbora eman du Asierrek Asian?','Urte erdi','Bi urte oso','Urte eta erdi',2,'Hemezortzi hilabete urte bat eta beste sei hilabete dira.'],
 ['Zein zenbakik adierazten du zeharkatu dituen herrialdeen kopurua?','34k','18k','43k',0,'Ez nahasi hilabeteen kopurua eta herrialdeena.'],
 ['Zer bilatzen du bisitatzen dituen lekuetan?','Marka pertsonala haustea','Beste bizimodu batzuen berri izatea','Kirol lehiaketetan aritzea',1,'Kulturak ezagutzea interesatzen zaio, herrialdeak zenbatzea baino gehiago.'],
 ['Zer saihestu nahi zuen hasieran?','Itsasontziak','Hegazkinak','Trenak',1,'Hegan egin gabe ibiltzea zen hasierako asmoa.'],
 ['Nola atera zen Bilbotik?','Trenez','Bizikletaz','Autobusez',0,'Bidaia osoan hainbat garraiobide erabili zituen. Lehen zatia, ordea, trenarekin lotu du.']
 ],[
 ['Nora joan behar da taloak prestatzen ikasteko?','Tolosara','Donostiara','Ordiziara',2,'Ordizia ikastaroaren egoitza da. Beste herria liburuari dagokio.'],
 ['Zenbat iraungo du eskolak?','Bi ordu','Ordu erdi','Hiru ordu eta erdi',0,'09:30ean hasi eta 11:30ean amaituko da.'],
 ['Zein datari erreparatu behar diozu izena emateko?','Maiatzaren 8ari','Maiatzaren 4ari','Maiatzaren 18ari',1,'Hilaren 8an da ikastaroa. Izena lehenago eman behar da.'],
 ['Non eta noiz da bigarren hitzordua?','Ordizian, goizean','Donostian, 09:30ean','Donostian, 19:30ean',2,'San Telmo museoko liburu aurkezpena arratsaldean izango da.']
 ],[
 ['Adibidearen ondoren, zerk eragin zezakeen zailtasuna bidaian?','Haurrak oso gazteak izateak','Bizikletak alokatu ezinak','Bisatua galtzeak',0,'Lehen erantzunean umeen adinari eta distantziari erreparatu.'],
 ['Zeri buruzko galderari dagokio bigarren erantzuna?','Tokiko janariari','Aurretik egindako prestaketaren iraupenari','Bertako biztanleen harrerari',1,'Bigarren pasarteak abiatu aurreko denbora du ardatz.'],
 ['Zein jarduerak luzatzen du bidaia itzuleran, hirugarren erantzunaren arabera?','Lasterketa antolatzeak','Mapa saltzeak','Bizipenak sarean kontatzeak',2,'Blogaren bidez bidaiak bigarren atal bat du.'],
 ['Zer argitzen du azken erantzunean?','Zein den urtarorik onena','Diru asko behar ote den','Zer hizkuntza ikasi zuten',1,'Azken pasartea bidaiaren kostuari eta baliabideei dagokie.']
 ],[
 ['Zer jakiteko balio izan dute jardunaldiek?','Euskal etxeak nola dauden','Ikastola berria non egin','Nork irabazi duen beka bat',0,'Jardunaldien xedea egoera ezagutzea zen.'],
 ['Zerk bultzatu zuen Izaskun Idahora joatera?','Familiaren negozioak','Unibertsitatearen gonbidapenak','Ikastola bat zegoela jakiteak',2,'Boiseko ikastolaren berri izatea pizgarria izan zen.'],
 ['Zein lotura dute haren masterrak eta bizilekuak?','Atzerrian bizitzeko debekua ezarri zioten','Bertako titulua lortuta egoera legeztatu nahi zuen','Masterra Euskal Herrian bakarrik egin zezakeen',1,'Ikasketen atzean bazegoen administrazioari lotutako arrazoi bat.'],
 ['NABOz gain, zein erakundetan egiten du lan orain?','Museo batean','Unibertsitate batean','Ikastola batean',0,'Iraganeko lana eta elkarrizketaren unekoa bereizi.']
 ],[
 ['Zer da «Aire» kontakizunean?','Hondartza bat','Abesti bat','Taberna bat',1,'Los Cafres taldearen musikak oroitzapena ekarri dio.'],
 ['Zer baldintzatan hartu zuen etxean neskak?','Gau bakarra eman zuen han','Alokairua ordaindu zuen','Doan hartu zuen hamabost bat egunez',2,'Bi asteko egonaldia eta ordainik ez ematea lotu behar dira.'],
 ['Zertara joan zen Kaliforniara?','Lagun bat ikustera','Taldearekin jotzera','Lana bilatzera',0,'Mexikotik atera eta lagunarekin zuen hitzordua.'],
 ['Non entzun zuen lehen aldiz kontakizuneko musika?','Aireportuan','Hondartzan','Taxian',1,'Neskak kostaldera eraman zueneko oroitzapena da.']
 ],[
 ['Zein auzo aipatzen du museoko zuzendariak?','Zugaztieta','Alde Zaharra','San Inazio',0,'Trapagaran udalerria da. Galderak auzoa eskatzen du.'],
 ['Zein deskribapen dator bat garai hartako etxeekin?','Handiak eta argitsuak','Estuak eta kalitate eskasekoak','Berriak eta dotoreak',1,'Tamainaz gain, eraikitzeko materialen kalitateaz hitz egiten du.'],
 ['Zenbat familiak partekatzen zuten espazioa?','Bakar batek','Bik','Hiruk',2,'Familien kopurua da datua, ez pertsonena.'],
 ['Zein ikuspegi eman nahi izan diote zaharberritzeari?','Langileen bizi-baldintzak azaltzea','Eraikuntzako teknikak irakastea','Mineralen prezioa azaltzea',0,'Etxea erakustearen helburua bizimodua ulertzea da.']
 ],[
 ['Nolako harrera izan du Bideak lanak?','Ikusleak hotz utzi ditu','Oro har, estimatu egin dute','Oraindik ez da jendaurrean eman',1,'Harreraz ari denean, publikoaren balorazioa azpimarratzen du.'],
 ['Zerk eman zien lan handia muntaketan?','Material ugaritik zer gorde erabakitzeak','Grabatzeko aukera gutxi izateak','Elkarrizketak itzultzeak',0,'Arazoa soberakina kudeatzea zen, ez irudi falta.'],
 ['Zein da lanaren atzean dagoen asmoa?','Kirol probak iragartzea','Ibilbide turistikoak saltzea','Ingurune naturalaren balioa agerian uztea',2,'Mendiak agertzeak ez du esan nahi ibilbide-gida bat denik.'],
 ['Nola lotzen zaizkio Xabierri natura eta egunerokoa?','Lanpostua aldatu zioten','Bizilekuak ere eragina du haren atxikimenduan','Umetako eskola da lotura bakarra',1,'Bizi den lekuak badu pisua. Ez du arrazoi bakar bat ematen.'],
 ['Zer gertatzen da hasieran sakabanatuta diruditen ideiekin?','Hari berean biltzen dira','Elkar ezeztatzen dute','Ez dago haien arteko loturarik',0,'Kontzeptu askok mezu bateratu baterantz egiten dute.']
 ],[
 ['Adibidearen ondoko lehen zatian, zein da giroa?','Ospakizun baten ingurukoa','Larrialdi baten ingurukoa','Eztabaida judizial baten ingurukoa',0,'Lehen pasarteko gaia festa da. Ondoren dator ezbeharra.'],
 ['Bigarren zatian zer bi ideia lotzen dira?','Bidaia eta aurrekontua','Baimena eta hobekuntza','Istripua eta salaketa',2,'Ezbeharra da gaia eta salaketa ere aipatzen dute.'],
 ['Hirugarrenean, zer dago jokoan?','Sari bat jasotzea','Zerbait egin ahal izateko onespena lortzea','Preso bat lekuz aldatzea',1,'Baimenaren eta hoberako aldaketaren arteko lotura bilatu.'],
 ['Azken zatian, zer da aipagarria?','Uko egitea eta bat etortzea','Iragarpen meteorologikoa','Ezbeharraren ondorioak',0,'Azkeneko ezezkoarekin batera adostasuna ere aipatzen da.']
 ],[
 ['Zer joera aipatzen da errepideetako ordainketari buruz?','Bidesari berriak ezartzea','Ordaindu beharrik gabeko autobideak ugaritzea','Tarifa bakarra ezartzea',1,'Doako bide gehiago egotea eta denak merkeagoak izatea ez dira gauza bera.'],
 ['Zertan datza kontziliazio-neurrien arteko aldea?','Lurraldeak baldintzatzen du zer neurri dagoen','Denak egun berean hasten dira','Adina da baldintza bakarra',0,'Erkidego batetik bestera politika aldatu egiten da.'],
 ['Nola alderatzen dira enpleguaren datuak aurreikuspenarekin?','Espero baino okerragoak dira','Aurreikusitakoa bete da zehatz-mehatz','Espero baino hobeak dira',2,'Erreferentzia Jaurlaritzak espero zuena da, ez nahitaez aurreko hilabetea.'],
 ['Zertarako biltzen dira maratoiko ekarpenak?','Telebista saio berriak egiteko','Ikerketa proiektuei laguntzeko','Kirol ekitaldiak babesteko',1,'Bereizi ekimena antolatzen duen erakundea eta diruaren zertarakoa.']
 ],[
 ['Zer ondorio ateratzen da Osororen idazteko asmoaz?','Jarduera hutsetik haragoko xedea du','Salmenta kopuruak gidatzen du beti','Laudorioak biltzea du xede bakarra',0,'Idaztea ez da berez azken helburua. Irakurlearengan eragitea ere bada kontua.'],
 ['Zer aukera eskaintzen du kontakizunaren egiturak?','Bi amaiera aukeratzea','Bi hizkuntzatan irakurtzea','Segidan nahiz atal solteka irakurtzea',2,'Bi irakurbideak antolaketari dagozkio, ez hizkuntzari.'],
 ['Zein eginkizun izan zuen «Ama» testuak sorkuntzan?','Azken zuzenketa izan zen','Handik abiatu zen obra','Liburuaren laburpen moduan sortu zen',1,'Ipuina ernamuina izan zen. Haren inguruan eraiki zuen ondorengoa.'],
 ['Nola ulertu behar da ustezko kaosa?','Azpian badu ordena','Kapituluak ausaz jarri zituen','Idazleak ez zuen egitura bukatu',0,'Azaleko itxura eta barruko antolaketa kontrajartzen ditu.'],
 ['Zer da ezinbestekoa Berta ulertzeko?','Eleberriaren izenburua aldatzea','Amarekiko lotura aintzat hartzea','Pertsonaiaren adina jakitea',1,'Amak pertsonaia ulertzeko giltza ematen du.']
 ],[
 ['Lehen pasartean, zerk bultzatu du jokabide aldaketa?','Diru faltak','Beldurrak','Ordutegiak',1,'Lehen zatian, hartu diren neurrien eta kezkaren arteko lotura da gakoa.'],
 ['Bigarren hizlariak egoera salatzean, noren babesa aipatzen du?','Langileena','Turistena','Kirolariena',0,'Salagarria den egoeraren erdian langileak daude.'],
 ['Hirugarren pasarteko eginbeharra azaltzean zer zehazten da?','Sarrera baten prezioa','Hauteskunde programa','Ibilbidearen xehetasunak',2,'Zer egin beharko den eta bideak zer dakarren lotzen ditu.'],
 ['Azken hizlariak planak egitean, zer du hizpide?','Musika talde bat','Mugitzeko moduak','Lan baldintzak',1,'Antolaketa eta garraioa batera agertzen dira azken pasartean.']
 ],[
 ['Zerk egiten du berezi Ereagako hondartzaren inguruko berria?','Ezohiko antzezpen bat izan da','Urteko ohiko txapelketa bertan behera geratu da','Hondartza erabat itxi dute',0,'Albisteak emanaldiaren ezohikotasuna azpimarratzen du.'],
 ['Zein izan da oriotarren garaipenaren ezaugarria?','Azken unean erabaki da','Emakumezkoen taldeak alde erosoa izan du','Bi taldek denbora bera egin dute',1,'Kontxako emaitzaz hitz egitean, irabazteko moduari erreparatu.'],
 ['Zer arazo aipatzen da Arabako VTC ibilgailuen inguruan?','Ez da bat bera ere geratzen','Taxilariek erabakitzen dute kopurua','Kopurua ez dator bat taxien araberako proportzioarekin',2,'Bi ibilgailu moten arteko proportzioa da eztabaidagaia.'],
 ['Zer dakite Donostiako luiziaren jatorriaz?','Oraindik ezin dute kausa ziurtatu','Eguraldiari egotzi diote zalantzarik gabe','Obrek eragin dutela frogatu da',0,'Albisteak ziurgabetasuna adierazten du. Balizko azalpena ez da froga.']
 ]
].map(rows=>rows.map(([prompt,a,b,c,answer,why])=>({prompt,options:[a,b,c],answer,why})));
