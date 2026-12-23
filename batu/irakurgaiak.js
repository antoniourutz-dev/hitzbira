'use strict';
// Selected from public_editorial_reading_texts and its published question/option views.
const HBIrakurgaiak=[
 {
  "level": "C1",
  "id": "ir10",
  "title": "Adimen artifiziala eta hezkuntza: paragrafoen funtzioa",
  "kind": "reading",
  "source": "1. Adimen artifiziala hezkuntzaren erdigunean sartu da denbora gutxian. Ikasleek laburpenak egin, zalantzak argitu edo testuak berridazteko erabiltzen dute; irakasleek, berriz, materialak prestatzeko edo jarduerak egokitzeko aukera ikusten dute. Egoera horrek galdera nagusi bat ekarri du: nola txertatu tresna horiek ikaskuntza ahuldu gabe?\n\n2. Lehen erantzuna debekua izan da zenbait tokitan. Debekuak, ordea, arazoaren zati bat baino ez du konpontzen, eta askotan errealitatetik urrun geratzen da. Ikasleek tresna horiek erabiliko badituzte, hezkuntzak ezin du begiak itxi; erabilera arduratsurako markoa eraiki behar du.\n\n3. Ebaluazioaren arloan, adimen artifizialak lehendik zeuden ahuleziak agerian utzi ditu. Etxean egindako lan idatzi batek ez du beti erakusten ikasleak zer ulertu duen, zer prozesu egin duen edo zein neurritan pentsatu duen bere kabuz. Horregatik, ebaluazioa produktu hutsetik prozesura mugitu behar da.\n\n4. Hala ere, tresna horiek ez dira mehatxu huts gisa hartu behar. Ondo erabilita, azalpen pertsonalizatuak, hizkuntza-laguntza eta ideiak antolatzeko bideak eskain ditzakete. Gakoa ez dago tresna erabiltzean edo ez erabiltzean bakarrik, baizik eta zer helbururekin eta zer irizpiderekin erabiltzen den zehaztean.\n\n5. Arrakala digitala ere kontuan hartu beharreko elementua da. Tresna aurreratuak, konexio ona edo laguntza teknikoa dituzten ikasleek abantaila handiagoa izan dezakete. Beste batzuek, ordea, baliabide gutxiago dituzte. Horrek aukera-desberdintasunak areagotu ditzake, hezkuntzak berdintasuna bermatu nahi duen une berean.\n\n6. Azken batean, adimen artifizialak ez du berez hezkuntza hobetuko, ezta hondatuko ere. Erabakigarria izango da nola erabiltzen den eta zer gaitasun indartzeko baliatzen den. Horregatik, erreakzio azkar eta inprobisatuen ordez, eztabaida pausatu eta partekatua behar da.",
  "strategy": "Ez aukeratu erantzuna paragrafoan agertzen den hitz baten arabera bakarrik. Galdetu zeure buruari: paragrafo honek arazoa irekitzen du, aurreko erantzun bat kritikatzen du, kausa bat garatzen du, ñabardura sartzen du, beste dimentsio bat gehitzen du edo testua ixten du?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Gaia kokatzea eta galdera nagusia planteatzea",
     "Adibide pertsonal bat kontatzea",
     "Aurreko iritzia gezurtatzea"
    ],
    "why": "Lehen paragrafoak gaia kokatzen du eta galdera nagusia planteatzen du: adimen artifiziala nola txertatu ikaskuntza ahuldu gabe. Azken esaldiak testuaren galdera nagusia formulatzen du."
   },
   {
    "prompt": "Zein da 2. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Tresna teknologiko bat goraipatzea",
     "Debekuaren erantzuna aurkeztu eta haren muga kritikatzea",
     "Testua modu laburrean ixtea"
    ],
    "why": "Bigarren paragrafoak debekuaren erantzuna aurkezten du eta haren muga kritikatzen du; ondoren, erabilera arduratsurako markoa proposatzen du. “Debekuak, ordea...” egiturak aurreko jarrera mugatzen edo kritikatzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Sare sozialen arriskua azaltzea",
     "Irakasleen lana alde batera uztea",
     "Ebaluazioaren arazoa sakontzea"
    ],
    "why": "Hirugarren paragrafoak ebaluazioaren arazoa sakontzen du: ez du tresna bera bakarrik aipatzen, baizik eta ohiko ebaluazio-moduen ahulezia azaltzen du. “Lehendik zeuden ahuleziak agerian utzi ditu” esaldiak sakontze-funtzioa markatzen du."
   },
   {
    "prompt": "Zein da 4. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Arrakala digitalaren datuak ematea",
     "Ñabardura sartzea eta erabilera positibo posibleak azaltzea",
     "Ondorio ekonomikoak bakarrik azaltzea"
    ],
    "why": "Laugarren paragrafoak ñabardura sartzen du: arriskuak egon arren, adimen artifizialak erabilera pedagogiko baliagarriak ere izan ditzake. “Hala ere” markatzaileak aurreko ikuspegiari kontrapisu edo ñabardura ematen dio."
   },
   {
    "prompt": "Zein da 5. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Testuaren hasierako galdera berriro egitea",
     "Ebaluazioa produktu hutsera mugatzea",
     "Aukera-desberdintasunen dimentsioa gehitzea"
    ],
    "why": "Bosgarren paragrafoak beste dimentsio bat gehitzen du: teknologiaz gain, aukera-desberdintasunak eta sarbidearen auzia kontuan hartu behar direla azaltzen du. “Ere kontuan hartu beharreko elementua” formulak dimentsio gehigarri bat sartzen du."
   },
   {
    "prompt": "Zein da 6. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Ondorio orekatua formulatzea eta eztabaida pausatua eskatzea",
     "Beste gai bati hasiera ematea",
     "Datu tekniko berriak zerrendatzea"
    ],
    "why": "Azken paragrafoak ondorio orekatua ematen du: adimen artifiziala ez da berez ona edo txarra, eta erantzun inprobisatuen ordez eztabaida partekatua behar dela dio. “Azken batean” eta “Horregatik” markatzaileek itxiera eta ondorioa iragartzen dituzte."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir11",
  "title": "Etxebizitza eta gazteak: paragrafoen funtzioa",
  "kind": "reading",
  "source": "1. Gazteen emantzipazioa gero eta beranduago gertatzen da, eta fenomeno hori ezin da azaldu borondate faltaren bidez. Soldaten bilakaerak, alokairuen garestitzeak eta lan-baldintza prekarioek egoera zaildu dute. Horregatik, etxebizitzaren auzia ez da arazo pribatu hutsa, baizik eta gizartearen antolaketari buruzko galdera nagusietako bat.\n\n2. Sarritan, gazteei erabaki pertsonalen erantzukizuna egozten zaie: nahikoa aurrezten ez dutela, erosotasuna bilatzen dutela edo gurasoen etxetik ateratzeko gogorik ez dutela. Azalpen horiek, ordea, motz geratzen dira, ez baitute kontuan hartzen soldaten eta alokairuen arteko desoreka gero eta handiagoa.\n\n3. Etxebizitzaren prezioak soldatak baino azkarrago igo direnean, emantzipazioa ez da hautu aske baten ondorio hutsa. Gazte askok lanean aritu arren ezin dute alokairu bati bakarrik aurre egin. Horrek autonomia blokeatua sortzen du: helduarorako urratsa egin nahi izatea, baina baldintza materialik ez izatea.\n\n4. Arazoak ez du eragin ekonomikoa bakarrik. Emantzipazioa atzeratzeak familia-proiektuak, ikasketen jarraipena, lan-aukerak eta osasun emozionala ere baldintzatzen ditu. Etxebizitza, beraz, ez da ondasun hutsa; bizi-proiektuaren oinarria ere bada.\n\n5. Administrazio publikoen erantzuna askotan ez da nahikoa izan. Laguntza puntualek egoera arindu dezakete, baina ez dute beti prezioen gorakada geldiarazten. Horregatik, beharrezkoa da epe luzeko estrategia publikoak garatzea, eskaintza publikoa, alokairuaren kontrola eta gazteentzako neurri egonkorrak uztartuz.\n\n6. Azken batean, gazteen etxebizitza-arazoa ez da belaunaldi baten kapritxoa, gizarte-ereduaren sintoma baizik. Gazteei autonomia eskatzen zaie, baina askotan autonomia hori eraikitzeko baldintzak ukatzen zaizkie. Horregatik, etxebizitza-politika sendoa belaunaldi-justiziaren baldintza da.",
  "strategy": "Lehenik, irakurri testu osoa eta ez geratu paragrafo bakoitzeko hitz nagusiekin bakarrik. Ondoren galdetu: paragrafo honek aurkezten du, zuzentzen du, azaltzen du, zabaltzen du, proposatzen du ala ixten du?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Adibide zehatz bat ematea",
     "Azken ondorioa formulatzea",
     "Gaia kokatzea eta tesi nagusia iradokitzea"
    ],
    "why": "Lehen paragrafoak gaia kokatzen du eta testuaren tesi nagusia iradokitzen du: etxebizitza ez da arazo pribatu hutsa, gizarte-antolaketari lotutako auzia baizik. Paragrafoak ez du oraindik proposamenik egiten; auziaren markoa eta ikuspegia ezartzen ditu."
   },
   {
    "prompt": "Zein da 2. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Azalpen sinple bat aurkeztu eta kritikatzea",
     "Proposamen politiko bat garatzea",
     "Ondorio emozionalak azaltzea"
    ],
    "why": "Bigarren paragrafoak azalpen murriztaile bat aurkezten du eta berehala zuzentzen edo kritikatzen du. Gazteen borondateari buruzko azalpen sinplea ez dela nahikoa erakusten du. “Azalpen horiek, ordea, motz geratzen dira” esaldiak funtzio kritikoa markatzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Adibide historiko bat ematea",
     "Kausa ekonomikoa garatzea",
     "Irtenbide instituzionala proposatzea"
    ],
    "why": "Hirugarren paragrafoak arazoaren kausa ekonomikoa garatzen du: soldaten eta alokairuen arteko desorekak autonomia blokeatua sortzen duela azaltzen du. Paragrafoak “zergatik ezin duten” azaltzen du, ez soilik egoera deskribatu."
   },
   {
    "prompt": "Zein da 4. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Arazoaren ondorio sozial eta pertsonalak zabaltzea",
     "Hasierako gaia berriro aurkeztea",
     "Beste gai batera jauzi egitea loturarik gabe"
    ],
    "why": "Laugarren paragrafoak aurreko ikuspegia zabaltzen du: arazo ekonomikotik bizi-proiektuaren, osasun emozionalaren eta aukera pertsonalen eremura pasatzen da. “Ez du eragin ekonomikoa bakarrik” formulak zabaltze-funtzioa erakusten du."
   },
   {
    "prompt": "Zein da 5. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Gazteen jokabidea epaitzea",
     "Neurri publiko egonkorrak proposatzea",
     "Aurreko paragrafoa errepikatzea"
    ],
    "why": "Bosgarren paragrafoak proposamen edo norabide politikoa aurkezten du: laguntza puntualak ez direla nahikoak eta epe luzeko estrategia publikoak behar direla dio. “Beharrezkoa da...” egiturak proposamenaren funtzioa argi markatzen du."
   },
   {
    "prompt": "Zein da 6. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Bigarren mailako adibide bat ematea",
     "Aurreko proposamena bertan behera uztea",
     "Tesia berrartu eta azken ondorioa indartzea"
    ],
    "why": "Azken paragrafoak tesia berrartzen eta indartzen du. Ez du informazio berria soilik gehitzen; testuaren ondorio orokorra formulatzen du. “Azken batean” markatzaileak itxiera eta ondorio orokorra iragartzen ditu."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir12",
  "title": "Euskararen erabilera: paragrafoen funtzioa",
  "kind": "reading",
  "source": "1. Euskararen ezagutza handitu egin da azken hamarkadetan, baina erabileraren bilakaera ez da beti neurri berean sendotu. Horrek erakusten du hizkuntza bat ez dela eskolan edo arauetan bakarrik bizi; eguneroko harremanetan, zerbitzuetan eta espazio publikoan ere lekua behar du.\n\n2. Askotan, euskararen erabilera norbanakoen borondatearekin lotzen da. Egia da hiztun bakoitzaren hautuak baduela garrantzia, baina ikuspegi horrek ez du dena azaltzen. Hizkuntza-ohiturak inguruneak, aukerek eta gizartearen seinaleek baldintzatzen dituzte neurri handi batean.\n\n3. Espazio publikoan euskara entzuteak eta ikusteak eragin sinboliko eta praktikoa du. Kalean, kiroldegian, osasun-zentroan edo dendan euskara presente badago, hiztunak ez du erabilera salbuespen gisa bizi. Hizkuntza, orduan, normaltasun partekatuaren parte bihurtzen da.\n\n4. Hala ere, erabilera sustatzeko mezuek kontuz ibili behar dute. Euskara erabiltzeko gonbita presio moral huts bihurtzen bada, zenbait hiztunek urruntasuna senti dezakete, batez ere beren gaitasun-mailarekin seguru ez badaude. Beraz, erabilera sustatzeak erosotasuna, babesa eta aukerak ere behar ditu.\n\n5. Erakundeek badute zeregin garrantzitsua: zerbitzuak euskaraz eskaintzea, kultura-eskaintza indartzea eta espazio publikoan hizkuntzaren presentzia bermatzea. Baina komunitatearen eguneroko praktikak ere ezinbestekoak dira. Baldintza instituzionalak eta herritarren ohiturak elkarren osagarri dira.\n\n6. Azken batean, euskararen etorkizuna ez da ezagutza-datuetan bakarrik jokatzen. Benetako indarra erabileran, ohituretan eta eguneroko presentzian neurtzen da. Horregatik, espazio publikoa zaintzea hizkuntza biziberritzeko giltzetako bat da.",
  "strategy": "Paragrafo bakoitzean galdetu: gaia irekitzen du, azalpen sinple bat zuzentzen du, argudio bat garatzen du, arrisku bat ñabartzen du, eragileen arteko lotura azaltzen du ala ondorioa ematen du?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Proposamen politiko zehatza aurkeztea",
     "Gaia kokatzea eta ezagutza-erabilera tentsioa irekitzea",
     "Aurreko argudioa ezeztatzea"
    ],
    "why": "Lehen paragrafoak gaia kokatzen du eta testuaren abiapuntua ezartzen du: ezagutza handitu arren, erabilera ez dela automatikoki sendotzen. “Baina erabileraren bilakaera...” formulak testuaren tentsio nagusia irekitzen du."
   },
   {
    "prompt": "Zein da 2. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Testua ixteko laburpena egitea",
     "Datu estatistiko bat interpretatzea",
     "Azalpen indibidualaren muga erakustea"
    ],
    "why": "Bigarren paragrafoak azalpen indibidualaren muga erakusten du. Norbanakoaren borondatea onartu arren, hizkuntza-ohiturak inguruneak baldintzatzen dituela azaltzen du. “Baina ikuspegi horrek ez du dena azaltzen” esaldiak zuzenketa-funtzioa markatzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Argudio nagusia garatzea eta adibideekin zehaztea",
     "Presio moralaren arriskua azaltzea",
     "Aurreko paragrafoa baliogabetzea"
    ],
    "why": "Hirugarren paragrafoak argudio nagusia garatzen du: espazio publikoan euskarak duen presentziak erabilera normalizatzen laguntzen du. Paragrafoak adibideak ematen ditu —kalea, kiroldegia, osasun-zentroa, denda— argudioa zehazteko."
   },
   {
    "prompt": "Zein da 4. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Hasierako gaia berriro aurkeztea",
     "Adibide historiko bat ematea",
     "Ñabardura sartzea eta arrisku bat ohartaraztea"
    ],
    "why": "Laugarren paragrafoak ñabardura sartzen du: euskara sustatu behar da, baina presio moral hutsak kontrako ondorioa izan dezake. “Hala ere” eta “kontuz ibili behar dute” formulak aurreko argudioari muga edo ñabardura jartzen diote."
   },
   {
    "prompt": "Zein da 5. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Erakundeen eta komunitatearen ardura partekatua azaltzea",
     "Aurreko argudioa errepikatzea",
     "Testuaren ondorioa ixtea"
    ],
    "why": "Bosgarren paragrafoak ardura partekatua azaltzen du: erakundeek baldintzak sortu behar dituzte, baina komunitatearen praktikak ere beharrezkoak dira. “Baina komunitatearen eguneroko praktikak ere...” esaldiak bi eragile-maila lotzen ditu."
   },
   {
    "prompt": "Zein da 6. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Beste gai bati hasiera ematea",
     "Tesia berrartu eta ondorio orokorra indartzea",
     "Aurreko proposamena ukatzea"
    ],
    "why": "Azken paragrafoak tesia berrartu eta ondorio orokorra formulatzen du: erabilera eta espazio publikoa funtsezkoak direla euskararen biziberritzean. “Azken batean” markatzaileak itxiera eta ondorioa iragartzen ditu."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir13",
  "title": "Klima-aldaketa: paragrafoen funtzioa",
  "kind": "reading",
  "source": "1. Klima-aldaketa ez da etorkizun urruneko mehatxua, dagoeneko gure eguneroko bizimoduan eragina duen errealitatea baizik. Tenperaturen igoerak, uraren kudeaketaren inguruko tentsioek eta muturreko fenomeno meteorologikoek erakusten dute arazoa ez dela ingurumenaren esparru teknikora mugatzen.\n\n2. Arazoaren muinean berotegi-gasen pilaketa dago. Industriak, garraioak eta energia-eredu jakin batek atmosferara isurtzen dituzten gasek beroa atxikitzen dute, eta horrek klima-sistemaren oreka aldatzen du. Beraz, gaur egungo bizimoduak eta ekoizpen-ereduak zuzenean lotuta daude arazoaren jatorriarekin.\n\n3. Ondorioak, ordea, ez dira modu berean banatzen. Baliabide gutxiago dituzten herritarrek zailtasun handiagoak dituzte bero-boladei, energia-gastuari edo etxebizitza desegokiei aurre egiteko. Horregatik, klima-aldaketa ingurumen-arazoa izateaz gain, justizia sozialaren auzia ere bada.\n\n4. Hala ere, erantzukizun partekatua aipatzeak ez du esan nahi ardura guztiak maila berean kokatu behar direnik. Herritarrek ohiturak alda ditzakete, baina erakundeek eta enpresa handiek erabaki estrukturalak hartzeko gaitasun handiagoa dute. Horregatik, ezin da arazoa kontsumitzaileen hautu indibidualetara mugatu.\n\n5. Neurriak hartzeko orduan, beharrezkoa da ikuspegi bikoitza uztartzea: emisioak murriztea eta dagoeneko gertatzen ari diren ondorioetara egokitzea. Garraio publiko sendoagoa, energia-eraginkortasuna, hirigintza berdeagoa eta babes soziala ez dira neurri isolatuak; erantzun koherente baten parte izan behar dute.\n\n6. Azken batean, klima-aldaketari aurre egitea ez da naturaren aldeko keinua soilik. Gizartearen segurtasuna, osasuna eta kohesioa babesteko modua ere bada. Orain hartzen diren erabakiek baldintzatuko dute etorkizuneko herritarren bizi-kalitatea; horregatik, atzerapenak ere badu kostu soziala.",
  "strategy": "Paragrafo bakoitzak argudioaren urrats bat betetzen du. Ez galdetu soilik “zertaz ari da?”, baizik eta “zertarako dago hemen?”.",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Arazoa kokatzea eta haren gaurkotasuna azpimarratzea",
     "Neurri tekniko zehatzak proposatzea",
     "Kontrako iritzia gezurtatzea"
    ],
    "why": "Lehen paragrafoak arazoa kokatzen du eta haren garrantzia zabaltzen du: klima-aldaketa ez da etorkizuneko kontu teknikoa, gaur egungo errealitate soziala baizik. “Ez da etorkizun urruneko mehatxua” formulak arazoaren premia kokatzen du."
   },
   {
    "prompt": "Zein da 2. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Ondorio sozialak zerrendatzea",
     "Arazoaren kausa nagusia azaltzea",
     "Aurreko proposamena ukatzea"
    ],
    "why": "Bigarren paragrafoak kausa nagusia azaltzen du: berotegi-gasen pilaketa eta ekoizpen-ereduaren lotura klima-sistemaren aldaketarekin. “Arazoaren muinean...” formulak kausa edo oinarri nagusia iragartzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Adibide historiko bat ematea",
     "Kausa teknikoa berriro azaltzea",
     "Ondorio soziala zabaltzea eta justizia-ikuspegia sartzea"
    ],
    "why": "Hirugarren paragrafoak ondorio soziala zabaltzen du: klima-aldaketaren eragina ez dela berdin banatzen eta justizia sozialarekin lotuta dagoela azaltzen du. “Ez dira modu berean banatzen” eta “justizia sozialaren auzia” dira funtzioaren pistak."
   },
   {
    "prompt": "Zein da 4. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Datu klimatiko berriak ematea",
     "Erantzukizun partekatuaren ideia ñabartzea",
     "Azken ondorio emozionala egitea"
    ],
    "why": "Laugarren paragrafoak ñabardura garrantzitsua sartzen du: ardura partekatua badago, baina ez erantzukizun maila bera eragile guztientzat. “Hala ere” eta “ez du esan nahi...” egiturek ñabardura markatzen dute."
   },
   {
    "prompt": "Zein da 5. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Herritarren ohiturak epaitzea",
     "Arazoa ukatzea",
     "Neurri bateratuak eta norabide politikoa proposatzea"
    ],
    "why": "Bosgarren paragrafoak erantzun edo proposamen bateratua aurkezten du: emisioak murriztea eta egokitzapena uztartu behar direla dio. “Beharrezkoa da...” egiturak proposamen edo norabide politikoa markatzen du."
   },
   {
    "prompt": "Zein da 6. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Tesia berrartu eta ondorio orokorra indartzea",
     "Beste gai bati hasiera ematea",
     "Adibide tekniko berri bat irekitzea"
    ],
    "why": "Azken paragrafoak tesia berrartu eta ondorio orokorra indartzen du: klima-politikak gizartearen segurtasunarekin eta bizi-kalitatearekin lotzen ditu. “Azken batean” markatzaileak itxiera eta ondorio orokorra iragartzen ditu."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir14",
  "title": "Osasun mentala eta gazteak: paragrafoen funtzioa",
  "kind": "reading",
  "source": "1. Gazteen osasun mentalari buruzko kezka gero eta handiagoa da, eta ez dirudi moda iragankorra denik. Ikasketen presioak, etorkizunarekiko ziurgabetasunak, harreman digitalen intentsitateak eta bizi-erritmo azkarrak eragin zuzena dute gazte askoren ongizatean. Horregatik, auzia ezin da norbanakoaren ahuldade hutsera mugatu.\n\n2. Askotan, osasun mentalaren inguruko eztabaida gazteen izaerara edo erresilientzia faltara eramaten da. Ikuspegi horrek, ordea, arazoaren zati bat baino ez du ikusten. Gazte batek estresa edo antsietatea bizi duenean, ez da soilik bere barne-indarraren kontua; ingurune akademikoak, lan-aukerak eta babes-sareek ere baldintzatzen dute egoera.\n\n3. Sare sozialen eragina ere ezin da modu sinplean epaitu. Ez dira berez kaltegarriak, eta harremanak mantentzeko edo informazioa jasotzeko baliagarriak izan daitezke. Hala ere, konparazio etengabeak, irudi perfektuen presioak eta etenik gabeko esposizioak barne-presio handia sortzen dute zenbait gazterengan.\n\n4. Arazoaren ondorioak ez dira emozio pertsonaletan bakarrik geratzen. Lo-arazoak, kontzentrazio falta, ikasketetan errendimendu txikiagoa, harreman sozialen ahultzea edo etorkizunarekiko beldurra ager daitezke. Horrek erakusten du osasun mentala ez dela gai pribatu hutsa, baizik eta hezkuntzarekin, familiarekin eta komunitatearekin lotutako auzia.\n\n5. Egoerari aurre egiteko, ez da nahikoa hitzaldi puntualak edo kanpaina orokorrak antolatzea. Ikastetxeetan orientazio-zerbitzu sendoagoak behar dira, irakasleek lehen seinaleak antzemateko prestakuntza izan behar dute eta gazteek entzunak izango diren espazio seguruak behar dituzte. Prebentzioa ez da osagarri bat; lehen mailako tresna izan beharko luke.\n\n6. Azken batean, gazteen osasun mentala ez da belaunaldi baten ahuleziaren froga, gizarteak gazteei eskaintzen dizkien baldintzen ispilu baizik. Arazoari seriotasunez heldu nahi bazaio, ezinbestekoa da errua gazteengan jartzetik erantzukizun partekatura igarotzea. Hor dago benetako aldaketaren abiapuntua.",
  "strategy": "Irakurri paragrafo bakoitza eta galdetu: zer egiten du hemen testuak? Arazoa aurkezten du, azalpen bat zuzentzen du, faktore bat ñabartzen du, ondorioak zabaltzen ditu, neurriak proposatzen ditu edo tesia ixten du?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Adibide kliniko bat ematea",
     "Azken ondorioa ixtea",
     "Gaia kokatzea eta tesiaren norabidea iradokitzea"
    ],
    "why": "Lehen paragrafoak gaia kokatzen du eta tesiaren norabidea iradokitzen du: osasun mentala ezin dela norbanakoaren ahuldade hutsera mugatu. Azken esaldiak markatzen du ikuspegia: “ezin da norbanakoaren ahuldade hutsera mugatu”."
   },
   {
    "prompt": "Zein da 2. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Azalpen murriztaile bat aurkeztu eta kritikatzea",
     "Sare sozialen erabilera goraipatzea",
     "Datu estatistiko bat interpretatzea"
    ],
    "why": "Bigarren paragrafoak azalpen murriztaile bat aurkezten du eta haren mugak erakusten ditu. Gazteen izaerara edo erresilientziara mugatutako azalpena kritikatu egiten da. “Ikuspegi horrek, ordea...” formulak zuzenketa edo kritika iragartzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Testua amaitzeko ondorioa ematea",
     "Faktore baten inguruko ñabardura eta kontrastea sartzea",
     "Gazteen errua azpimarratzea"
    ],
    "why": "Hirugarren paragrafoak ñabardura sartzen du: sare sozialak ez dira berez kaltegarriak, baina erabilera jakin batzuek presioa areagotu dezakete. “Ez dira berez kaltegarriak... Hala ere...” egiturak ñabardura eta kontrastea sortzen ditu."
   },
   {
    "prompt": "Zein da 4. paragrafoaren funtzio nagusia?",
    "answer": 0,
    "options": [
     "Arazoaren ondorio sozial eta pertsonalak zabaltzea",
     "Hasierako gaia berriro errepikatzea",
     "Aurreko argudioa ezeztatzea"
    ],
    "why": "Laugarren paragrafoak arazoaren ondorioak zabaltzen ditu: emozio pertsonaletatik ikasketetara, harremanetara eta komunitatera eramaten du auzia. “Ez dira... bakarrik geratzen” formulak ikuspegia zabaltzen du."
   },
   {
    "prompt": "Zein da 5. paragrafoaren funtzio nagusia?",
    "answer": 1,
    "options": [
     "Arazoaren jatorria ukatzea",
     "Erantzun eta neurri zehatzak proposatzea",
     "Gazteen portaera epaitzea"
    ],
    "why": "Bosgarren paragrafoak proposamen zehatzak egiten ditu eta erantzun puntualak nahikoak ez direla azaltzen du. “Behar dira” eta “izan beharko luke” formek proposamen-funtzioa markatzen dute."
   },
   {
    "prompt": "Zein da 6. paragrafoaren funtzio nagusia?",
    "answer": 2,
    "options": [
     "Adibide berri bat irekitzea",
     "Aurreko proposamenak baliogabetzea",
     "Tesia berrartu eta azken ondorioa indartzea"
    ],
    "why": "Azken paragrafoak tesia berrartu eta indartu egiten du: errua gazteengan jartzetik erantzukizun partekatura igaro behar dela dio. “Azken batean” markatzaileak ondorio orokorra eta itxiera iragartzen ditu."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir15",
  "title": "Adimen artifiziala eta hezkuntza: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Adimen artifiziala hezkuntzaren erdigunean sartu da denbora gutxian. Ikasleek laburpenak egin, zalantzak argitu edo testuak berridazteko erabiltzen dute; irakasleek, berriz, materialak prestatzeko edo jarduerak egokitzeko aukera ikusten dute. Egoera horrek galdera nagusi bat ekarri du: nola txertatu tresna horiek ikaskuntza ahuldu gabe?\n\n2. Lehen erantzuna debekua izan da zenbait tokitan. Debekuak, ordea, arazoaren zati bat baino ez du konpontzen, eta askotan errealitatetik urrun geratzen da. Ikasleek tresna horiek erabiliko badituzte, hezkuntzak ezin du begiak itxi; erabilera arduratsurako markoa eraiki behar du.\n\n3. Ebaluazioaren arloan, adimen artifizialak lehendik zeuden ahuleziak agerian utzi ditu. Etxean egindako lan idatzi batek ez du beti erakusten ikasleak zer ulertu duen, zer prozesu egin duen edo zein neurritan pentsatu duen bere kabuz. Horregatik, ebaluazioa produktu hutsetik prozesura mugitu behar da.\n\n4. Hala ere, tresna horiek ez dira mehatxu huts gisa hartu behar. Ondo erabilita, azalpen pertsonalizatuak, hizkuntza-laguntza eta ideiak antolatzeko bideak eskain ditzakete. Gakoa ez dago tresna erabiltzean edo ez erabiltzean bakarrik, baizik eta zer helbururekin eta zer irizpiderekin erabiltzen den zehaztean.\n\n5. Arrakala digitala ere kontuan hartu beharreko elementua da. Tresna aurreratuak, konexio ona edo laguntza teknikoa dituzten ikasleek abantaila handiagoa izan dezakete. Beste batzuek, ordea, baliabide gutxiago dituzte. Horrek aukera-desberdintasunak areagotu ditzake, hezkuntzak berdintasuna bermatu nahi duen une berean.\n\n6. Azken batean, adimen artifizialak ez du berez hezkuntza hobetuko, ezta hondatuko ere. Erabakigarria izango da nola erabiltzen den eta zer gaitasun indartzeko baliatzen den. Horregatik, erreakzio azkar eta inprobisatuen ordez, eztabaida pausatu eta partekatua behar da.",
  "strategy": "Paragrafo bakoitzean galdetu: zein da ideia zabalena baina zehatzena? Zein aukera geratzen da adibide batean? Zein aukera da gehiegizko ondorioa?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Ikasleek laburpenak egiteko erabiltzen dute adimen artifiziala.",
     "Adimen artifizialaren presentziak hezkuntzan erabilera pedagogikoari buruzko galdera nagusia ireki du.",
     "Irakasleek ez dute adimen artifiziala erabiltzen."
    ],
    "why": "Paragrafoaren ideia nagusia da adimen artifiziala dagoeneko hezkuntzan txertatu dela eta horrek galdera pedagogiko nagusi bat sortu duela: nola erabili ikaskuntza ahuldu gabe. Azken esaldiak paragrafoaren muina formulatzen du: “nola txertatu tresna horiek ikaskuntza ahuldu gabe?”."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Ikasleek ez dituzte inoiz tresna digitalak erabiliko.",
     "Hezkuntzak ez du tresna digitalen erabileran parte hartu behar.",
     "Debeku hutsa mugatua da; erabilera arduratsua gidatzeko markoa behar da."
    ],
    "why": "Paragrafoaren ideia nagusia da debeku hutsa ez dela nahikoa eta hezkuntzak erabilera arduratsurako markoa eraiki behar duela. “Debekuak, ordea...” eta “erabilera arduratsurako markoa” dira giltzak."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Adimen artifizialak ebaluazioaren mugak agerian utzi eta prozesua baloratzeko beharra indartu du.",
     "Etxeko lan idatziak dira ebaluazio-modurik fidagarriena.",
     "Ebaluazioak produktuari bakarrik erreparatu behar dio."
    ],
    "why": "Paragrafoak dio adimen artifizialak ebaluazioaren ahuleziak agerian utzi dituela eta ebaluazioak produktu hutsetik ikaskuntza-prozesura mugitu behar duela. “Produktu hutsetik prozesura” formulak ideia nagusia laburbiltzen du."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Adimen artifiziala beti da mehatxu hutsa.",
     "Tresna horiek ezin dira inoiz ikaskuntzan erabili.",
     "Irizpide egokiekin erabilita, adimen artifizialak ikaskuntza lagun dezake."
    ],
    "why": "Paragrafoaren ideia nagusia da adimen artifiziala ez dela mehatxu hutsa; erabilera pedagogiko egokia izanez gero, ikaskuntza laguntzeko baliabidea izan daiteke. “Ez dira mehatxu huts gisa hartu behar” eta “zer helbururekin eta zer irizpiderekin” dira giltzak."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Tresna digitaletarako sarbide desberdinak aukera-desberdintasunak handitu ditzake.",
     "Arrakala digitalak ez du zerikusirik hezkuntzarekin.",
     "Konexio ona duten ikasleek ez dute abantailarik."
    ],
    "why": "Paragrafoak azpimarratzen du adimen artifizialaren erabilerak aukera-desberdintasunak areagotu ditzakeela, tresnetarako sarbidea ez baita ikasle guztientzat berdina. “Baliabide gutxiago” eta “aukera-desberdintasunak” dira paragrafoaren muina."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Adimen artifizialak berez hobetuko du hezkuntza.",
     "Adimen artifizialaren eragina erabilera-irizpideen eta eztabaida partekatuaren araberakoa izango da.",
     "Erreakzio azkar eta inprobisatua da irtenbiderik egokiena."
    ],
    "why": "Azken paragrafoak dio adimen artifizialaren eragina ez dela berez ona edo txarra izango; erabilera-irizpideek eta hezkuntza-komunitatearen eztabaida pausatuak baldintzatuko dute. “Ez du berez...” eta “eztabaida pausatu eta partekatua” dira azken tesiaren giltzak."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir16",
  "title": "Etxebizitza eta gazteak: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Gazteen emantzipazioa gero eta beranduago gertatzen da, eta fenomeno hori ezin da azaldu borondate faltaren bidez. Soldaten bilakaerak, alokairuen garestitzeak eta lan-baldintza prekarioek egoera zaildu dute. Horregatik, etxebizitzaren auzia ez da arazo pribatu hutsa, baizik eta gizartearen antolaketari buruzko galdera nagusietako bat.\n\n2. Sarritan, gazteei erabaki pertsonalen erantzukizuna egozten zaie: nahikoa aurrezten ez dutela, erosotasuna bilatzen dutela edo gurasoen etxetik ateratzeko gogorik ez dutela. Azalpen horiek, ordea, motz geratzen dira, ez baitute kontuan hartzen soldaten eta alokairuen arteko desoreka gero eta handiagoa.\n\n3. Etxebizitzaren prezioak soldatak baino azkarrago igo direnean, emantzipazioa ez da hautu aske baten ondorio hutsa. Gazte askok lanean aritu arren ezin dute alokairu bati bakarrik aurre egin. Horrek autonomia blokeatua sortzen du: helduarorako urratsa egin nahi izatea, baina baldintza materialik ez izatea.\n\n4. Arazoak ez du eragin ekonomikoa bakarrik. Emantzipazioa atzeratzeak familia-proiektuak, ikasketen jarraipena, lan-aukerak eta osasun emozionala ere baldintzatzen ditu. Etxebizitza, beraz, ez da ondasun hutsa; bizi-proiektuaren oinarria ere bada.\n\n5. Administrazio publikoen erantzuna askotan ez da nahikoa izan. Laguntza puntualek egoera arindu dezakete, baina ez dute beti prezioen gorakada geldiarazten. Horregatik, beharrezkoa da epe luzeko estrategia publikoak garatzea, eskaintza publikoa, alokairuaren kontrola eta gazteentzako neurri egonkorrak uztartuz.\n\n6. Azken batean, gazteen etxebizitza-arazoa ez da belaunaldi baten kapritxoa, gizarte-ereduaren sintoma baizik. Gazteei autonomia eskatzen zaie, baina askotan autonomia hori eraikitzeko baldintzak ukatzen zaizkie. Horregatik, etxebizitza-politika sendoa belaunaldi-justiziaren baldintza da.",
  "strategy": "Paragrafo bakoitzean galdetu: zer esaten du testuak batez ere? Zein aukera da zabalena baina zehatzena? Zein aukera geratzen da xehetasun batean?",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Gazteen emantzipazioa baldintza ekonomiko eta sozialen ondorioz atzeratzen ari da.",
     "Lan-baldintza prekarioak dira etxebizitzaren arazo bakarra.",
     "Gazteek ez dute emantzipatzeko interesik."
    ],
    "why": "Paragrafoaren muina da gazteen emantzipazioa ez dela borondate faltaren ondorio hutsa, baizik eta soldaten, alokairuen eta lan-baldintzen arteko arazo sozial zabalago baten emaitza. Azken esaldiak ideia nagusia formulatzen du: “ez da arazo pribatu hutsa”."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Gazteek aurrezteko ohitura gutxi dute.",
     "Gazteen egoera ezin da azaldu borondate pertsonalaren bidez bakarrik.",
     "Alokairuak garestitu dira, baina soldatek berdin egin dute gora."
    ],
    "why": "Paragrafoak dio gazteen emantzipazio-arazoa ezin dela azaldu jarrera pertsonalen bidez bakarrik, baldintza ekonomikoek eragin erabakigarria dutelako. “Azalpen horiek, ordea, motz geratzen dira” esaldia giltza da."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Gazte askok ez dute lanik egin nahi.",
     "Alokairua bakarrik ordaintzea beti izan da erraza.",
     "Prezioen eta soldaten arteko aldeak gazteen autonomia blokeatzen du."
    ],
    "why": "Paragrafoaren ideia nagusia da soldaten eta etxebizitzaren prezioen arteko desorekak gazteen autonomia materialki blokeatzen duela. “Autonomia blokeatua” sintagmak paragrafoaren muina laburbiltzen du."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Emantzipazioa atzeratzeak ikasketetan bakarrik eragiten du.",
     "Etxebizitzak gazteen bizi-proiektu osoa baldintzatzen du.",
     "Familia-proiektuak ez daude etxebizitzarekin lotuta."
    ],
    "why": "Paragrafoak azpimarratzen du etxebizitzaren arazoak ez duela ekonomian bakarrik eragiten; gazteen bizi-proiektu osoa baldintzatzen du. “Ez da ondasun hutsa; bizi-proiektuaren oinarria ere bada” da ideia nagusiaren formulazio argiena."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Laguntza puntualek arazoa behin betiko konpontzen dute.",
     "Prezioen gorakada ez da arazo politikoa.",
     "Etxebizitza-arazoak epe luzeko politika publiko sendoak behar ditu."
    ],
    "why": "Paragrafoaren ideia nagusia da laguntza puntualak ez direla nahikoak, eta etxebizitza-arazoari aurre egiteko politika publiko egonkor eta epe luzekoak behar direla. “Beharrezkoa da epe luzeko estrategia publikoak garatzea” esaldiak muina ematen du."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Gazteen etxebizitza-arazoa gizarte-ereduarekin eta belaunaldi-justiziarekin lotuta dago.",
     "Gazteen etxebizitza-arazoa kapritxo pertsonala da.",
     "Gazteei autonomia eskatzea nahikoa da."
    ],
    "why": "Azken paragrafoak dio gazteen etxebizitza-arazoa gizarte-ereduaren sintoma dela eta etxebizitza-politika sendoa belaunaldi-justiziaren baldintza dela. “Ez da belaunaldi baten kapritxoa” eta “belaunaldi-justiziaren baldintza” dira giltzak."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir17",
  "title": "Euskararen erabilera: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Euskararen ezagutza handitu egin da azken hamarkadetan, baina erabileraren bilakaera ez da beti neurri berean sendotu. Horrek erakusten du hizkuntza bat ez dela eskolan edo arauetan bakarrik bizi; eguneroko harremanetan, zerbitzuetan eta espazio publikoan ere lekua behar du.\n\n2. Askotan, euskararen erabilera norbanakoen borondatearekin lotzen da. Egia da hiztun bakoitzaren hautuak baduela garrantzia, baina ikuspegi horrek ez du dena azaltzen. Hizkuntza-ohiturak inguruneak, aukerek eta gizartearen seinaleek baldintzatzen dituzte neurri handi batean.\n\n3. Espazio publikoan euskara entzuteak eta ikusteak eragin sinboliko eta praktikoa du. Kalean, kiroldegian, osasun-zentroan edo dendan euskara presente badago, hiztunak ez du erabilera salbuespen gisa bizi. Hizkuntza, orduan, normaltasun partekatuaren parte bihurtzen da.\n\n4. Hala ere, erabilera sustatzeko mezuek kontuz ibili behar dute. Euskara erabiltzeko gonbita presio moral huts bihurtzen bada, zenbait hiztunek urruntasuna senti dezakete, batez ere beren gaitasun-mailarekin seguru ez badaude. Beraz, erabilera sustatzeak erosotasuna, babesa eta aukerak ere behar ditu.\n\n5. Erakundeek badute zeregin garrantzitsua: zerbitzuak euskaraz eskaintzea, kultura-eskaintza indartzea eta espazio publikoan hizkuntzaren presentzia bermatzea. Baina komunitatearen eguneroko praktikak ere ezinbestekoak dira. Baldintza instituzionalak eta herritarren ohiturak elkarren osagarri dira.\n\n6. Azken batean, euskararen etorkizuna ez da ezagutza-datuetan bakarrik jokatzen. Benetako indarra erabileran, ohituretan eta eguneroko presentzian neurtzen da. Horregatik, espazio publikoa zaintzea hizkuntza biziberritzeko giltzetako bat da.",
  "strategy": "Bilatu paragrafoaren tentsio nagusia: ezagutza eta erabilera, norbanakoa eta ingurunea, presentzia publikoa eta normaltasuna, sustapena eta presioaren arriskua.",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Euskararen ezagutza ez da azken hamarkadetan handitu.",
     "Espazio publikoak ez du hizkuntzaren erabileran eraginik.",
     "Euskarak, ezagutzaz gain, eguneroko erabilera-eremuak behar ditu sendotzeko."
    ],
    "why": "Paragrafoaren ideia nagusia da euskararen ezagutza handitzea ez dela nahikoa; hizkuntzak eguneroko erabilera-eremuak eta espazio publikoa behar ditu sendotzeko. “Ez da eskolan edo arauetan bakarrik bizi” esaldiak ideia nagusia zabaltzen du."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Euskararen erabilera inguruneak, aukerek eta gizarte-seinaleek ere baldintzatzen dute.",
     "Euskararen erabilera borondate pertsonalaren ondorio hutsa da.",
     "Hizkuntza-ohiturak hutsetik sortzen dira."
    ],
    "why": "Paragrafoak dio euskararen erabilera ez dela borondate pertsonalaren ondorio hutsa; inguruneak, aukerek eta gizarte-seinaleek ere baldintzatzen dute. “Ikuspegi horrek ez du dena azaltzen” da paragrafoaren giltza."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Kiroldegian euskara entzutea da paragrafoaren ideia bakarra.",
     "Espazio publikoan euskararen presentziak erabilera normaltasun partekatu gisa bizitzen laguntzen du.",
     "Euskara espazio publikoan ikustea salbuespen gisa bizi behar da."
    ],
    "why": "Paragrafoaren muina da espazio publikoan euskararen presentziak erabilera normalizatzen eta normaltasun partekatua eraikitzen laguntzen duela. “Salbuespen gisa” eta “normaltasun partekatuaren parte” dira kontraste nagusia."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Euskara sustatzeko mezuek babesa eta erosotasuna zaindu behar dituzte, presio moral hutsa saihestuz.",
     "Euskara erabiltzeko gonbitak beti sortzen du motibazioa.",
     "Euskararen erabilera sustatzeko ez da erosotasunik behar."
    ],
    "why": "Paragrafoak azpimarratzen du euskara sustatzea beharrezkoa dela, baina presio moral hutsak urruntze-efektua sor dezakeela; erabilerak erosotasuna eta babesa behar ditu. “Hala ere” eta “presio moral huts” dira ideia nagusia ulertzeko giltzak."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Erakundeek bakarrik bermatu dezakete euskararen erabilera.",
     "Euskararen erabilera sendotzeko baldintza instituzionalak eta komunitatearen ohiturak elkarren osagarri dira.",
     "Komunitatearen eguneroko praktikak ez dira garrantzitsuak."
    ],
    "why": "Paragrafoaren ideia nagusia da euskararen erabilera indartzeko erakundeen baldintzak eta komunitatearen eguneroko praktikak elkarren osagarri direla. Azken esaldiak laburbiltzen du muina: “elkarren osagarri dira”."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Eguneroko presentziak ez du hizkuntza biziberritzean eraginik.",
     "Espazio publikoa zaintzea bigarren mailako kontua da.",
     "Euskararen biziberritzean erabilera, ohiturak eta espazio publikoaren presentzia funtsezkoak dira."
    ],
    "why": "Azken paragrafoak dio euskararen etorkizuna ez dela ezagutzan bakarrik jokatzen, baizik eta erabileran, ohituretan eta espazio publikoaren presentzian. “Ezagutza-datuetan bakarrik” eta “erabileran, ohituretan eta eguneroko presentzian” dira giltzak."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir18",
  "title": "Klima-aldaketa eta erantzukizun partekatua: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Klima-aldaketa ez da etorkizun urruneko mehatxua, dagoeneko gure eguneroko bizimoduan eragina duen errealitatea baizik. Tenperaturen igoerak, uraren kudeaketaren inguruko tentsioek eta muturreko fenomeno meteorologikoek erakusten dute arazoa ez dela ingurumenaren esparru teknikora mugatzen.\n\n2. Arazoaren muinean berotegi-gasen pilaketa dago. Industriak, garraioak eta energia-eredu jakin batek atmosferara isurtzen dituzten gasek beroa atxikitzen dute, eta horrek klima-sistemaren oreka aldatzen du. Beraz, gaur egungo bizimoduak eta ekoizpen-ereduak zuzenean lotuta daude arazoaren jatorriarekin.\n\n3. Ondorioak, ordea, ez dira modu berean banatzen. Baliabide gutxiago dituzten herritarrek zailtasun handiagoak dituzte bero-boladei, energia-gastuari edo etxebizitza desegokiei aurre egiteko. Horregatik, klima-aldaketa ingurumen-arazoa izateaz gain, justizia sozialaren auzia ere bada.\n\n4. Hala ere, erantzukizun partekatua aipatzeak ez du esan nahi ardura guztiak maila berean kokatu behar direnik. Herritarrek ohiturak alda ditzakete, baina erakundeek eta enpresa handiek erabaki estrukturalak hartzeko gaitasun handiagoa dute. Horregatik, ezin da arazoa kontsumitzaileen hautu indibidualetara mugatu.\n\n5. Neurriak hartzeko orduan, beharrezkoa da ikuspegi bikoitza uztartzea: emisioak murriztea eta dagoeneko gertatzen ari diren ondorioetara egokitzea. Garraio publiko sendoagoa, energia-eraginkortasuna, hirigintza berdeagoa eta babes soziala ez dira neurri isolatuak; erantzun koherente baten parte izan behar dute.\n\n6. Azken batean, klima-aldaketari aurre egitea ez da naturaren aldeko keinua soilik. Gizartearen segurtasuna, osasuna eta kohesioa babesteko modua ere bada. Orain hartzen diren erabakiek baldintzatuko dute etorkizuneko herritarren bizi-kalitatea; horregatik, atzerapenak ere badu kostu soziala.",
  "strategy": "Bilatu paragrafo bakoitzean zer baieztapen den zabalena baina zehatzena. Datu bat, adibide bat edo esaldi erakargarri bat ez da beti ideia nagusia.",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Tenperaturen igoera da klima-aldaketaren ondorio bakarra.",
     "Klima-aldaketa gaur egungo gizartean eragin zabala duen arazoa da.",
     "Uraren kudeaketak ez du zerikusirik klima-aldaketarekin."
    ],
    "why": "Paragrafoaren ideia nagusia da klima-aldaketa ez dela etorkizuneko arazo tekniko hutsa, baizik eta gaur egungo bizimoduan eta gizarte-antolaketan eragina duen errealitatea. “Ez da etorkizun urruneko mehatxua” eta “ez dela ingurumenaren esparru teknikora mugatzen” dira giltzak."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Berotegi-gasek ez dute atmosferan eraginik.",
     "Klima-sistemaren oreka ez da aldatzen ari.",
     "Berotegi-gasen pilaketa eta egungo ekoizpen-eredua klima-aldaketaren jatorrian daude."
    ],
    "why": "Paragrafoak azaltzen du klima-aldaketaren jatorria berotegi-gasen pilaketan dagoela, eta pilaketa hori gaur egungo bizimodu eta ekoizpen-ereduekin lotuta dagoela. “Arazoaren muinean” eta “zuzenean lotuta daude arazoaren jatorriarekin” formulak ideia nagusia markatzen dute."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Klima-aldaketaren ondorioek desberdintasun sozialak areagotu ditzakete.",
     "Bero-boladek herritar guztiei modu berean eragiten diete.",
     "Etxebizitza desegokiak dira klima-aldaketaren kausa nagusia."
    ],
    "why": "Paragrafoaren muina da klima-aldaketaren ondorioak ez direla berdin banatzen eta, horregatik, arazoak justizia sozialaren dimentsioa duela. “Ez dira modu berean banatzen” eta “justizia sozialaren auzia” dira paragrafoaren giltzak."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Herritarrek dute klima-aldaketaren ardura osoa.",
     "Enpresa handiek ez dute erabakirik hartzeko gaitasunik.",
     "Erantzukizuna partekatua bada ere, ezin da ardura norbanakoen hautuetara mugatu."
    ],
    "why": "Paragrafoak dio klima-aldaketaren aurrean erantzukizuna partekatua izan arren, ez dela bidezkoa ardura guztia norbanakoen kontsumo-hautuetara mugatzea. “Ez du esan nahi ardura guztiak maila berean...” eta “ezin da arazoa kontsumitzaileen hautu indibidualetara mugatu” dira giltzak."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Klima-politikek murrizketa eta egokitzapena erantzun koherente batean uztartu behar dituzte.",
     "Egokitzapena ez da beharrezkoa dagoeneko ondorioak gertatzen ari direlako.",
     "Emisioak murriztea eta egokitzea elkarren aurkako helburuak dira."
    ],
    "why": "Paragrafoaren ideia nagusia da klima-politikak emisioak murriztea eta egokitzapena uztartu behar dituela, neurri isolatuen ordez erantzun koherentea osatuz. “Ikuspegi bikoitza uztartzea” eta “erantzun koherente baten parte” dira muinaren pistak."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Klima-aldaketari aurre egitea naturaren aldeko keinu sinbolikoa baino ez da.",
     "Klima-aldaketari aurre egitea gizartearen segurtasuna eta etorkizuneko bizi-kalitatea babestea da.",
     "Klima-politikak ez du gizartearen osasunarekin loturarik."
    ],
    "why": "Azken paragrafoak dio klima-aldaketari aurre egitea gizartearen segurtasuna, osasuna eta kohesioa babesteko modua dela, eta atzerapenak kostu soziala duela. “Ez da naturaren aldeko keinua soilik” eta “kostu soziala” dira azken tesiaren giltzak."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir19",
  "title": "Kontsumoa eta jasangarritasuna: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Kontsumoa ez da norbanakoaren erosketa-erabaki hutsa. Gaur egun, ekoizpen-kateek, publizitateak, prezioek eta gizarte-ohiturek eragin handia dute zer, zenbat eta nola erosten dugun erabakitzerakoan. Horregatik, jasangarritasunari buruz hitz egitean ezin da ardura guztia kontsumitzailearen bizkar utzi.\n\n2. Sarritan, kontsumo arduratsua produktu jakin batzuk aukeratzearekin lotzen da: poltsa berrerabilgarriak, tokiko elikagaiak edo energia gutxiago kontsumitzen duten gailuak. Hautu horiek baliagarriak izan daitezke, baina ez dute arazo osoa konpontzen. Kontsumo-eredua bera jarri behar da auzitan.\n\n3. Publizitateak eta sare sozialek desira berriak sortzeko gaitasun handia dute. Behar ez duguna beharrezko bihurtzen dute askotan, eta zaharkituta sentiarazten digute oraindik erabilgarria dena. Horrek kontsumoaren erritmoa bizkortu eta hondakinen sorrera handitzen du.\n\n4. Hala ere, jasangarritasuna ez da gutxiago erostea besterik. Batzuetan, kalitate handiagoko produktuak aukeratzea, konpontzeko aukera lehenestea, partekatzea edo berrerabiltzea ere bada. Helburua ez da bizitza pobretzea, baizik eta baliabideak modu arduratsuagoan erabiltzea.\n\n5. Erakundeek eta enpresek ere badute ardura handia. Araudiak, ekoizpen-baldintzak, etiketa gardenak eta konponketa errazteko neurriak gabe, kontsumitzailearen hautua oso mugatua izan daiteke. Aukera jasangarriak eskuragarri eta ulergarri egin behar dira.\n\n6. Azken batean, kontsumo jasangarria ez da keinu pertsonalen bilduma hutsa. Eguneroko ohiturak, merkatuaren arauak eta politika publikoak norabide berean jartzea eskatzen du. Bestela, kontzientzia indibiduala ezin da sistema oso baten inertziaren aurka bakarrik borrokatu.",
  "strategy": "Paragrafo bakoitzean bilatu ideia antolatzailea: ardura nori dagokion, zer ikuspegi kritikatzen den, zer faktorek eragiten duen, zer ñabardura sartzen den edo zer ondorio orokor ateratzen den.",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Kontsumoa faktore sozial eta ekonomikoek baldintzatzen dute, eta ardura ezin da norbanakoaren esku bakarrik utzi.",
     "Publizitateak ez du eraginik kontsumoan.",
     "Prezioek ez dute erosketa-erabakietan eragiten."
    ],
    "why": "Paragrafoaren ideia nagusia da kontsumoa faktore sozial, ekonomiko eta komertzialek baldintzatzen dutela, eta jasangarritasunaren ardura ezin dela kontsumitzailearen esku bakarrik utzi. “Ez da norbanakoaren erosketa-erabaki hutsa” eta “ezin da ardura guztia kontsumitzailearen bizkar utzi” dira giltzak."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Poltsa berrerabilgarriak erabiltzea da jasangarritasunaren irtenbide osoa.",
     "Produktu jakin batzuk aukeratzea baliagarria da, baina kontsumo-eredu osoa ere zalantzan jarri behar da.",
     "Kontsumo arduratsuak ez du erosketa-ohiturekin zerikusirik."
    ],
    "why": "Paragrafoak dio produktu jasangarri batzuk aukeratzea baliagarria izan daitekeela, baina benetako eztabaidak kontsumo-eredu osoa aztertu behar duela. “Baina ez dute arazo osoa konpontzen” eta “kontsumo-eredua bera” dira muinaren pistak."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Oraindik erabilgarria dena beti zaharkituta dago.",
     "Sare sozialek kontsumoa murrizten dute beti.",
     "Publizitateak eta sare sozialek kontsumo-premia berriak sortu eta erosketa-erritmoa bizkortzen dute."
    ],
    "why": "Paragrafoaren ideia nagusia da publizitateak eta sare sozialek kontsumo-beharrak artifizialki handitu eta kontsumoaren erritmoa bizkortzen dutela. “Behar ez duguna beharrezko bihurtzen dute” esaldiak ideia nagusia argitzen du."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Jasangarritasuna gutxiago erostea besterik ez da.",
     "Jasangarritasunak baliabideak arduraz erabiltzea eskatzen du, ez soilik gutxiago erostea.",
     "Kalitate handiagoko produktuak aukeratzea ez da inoiz jasangarria."
    ],
    "why": "Paragrafoak ñabardura egiten du: jasangarritasuna ez da soilik gutxiago kontsumitzea, baizik eta baliabideak modu arduratsuagoan erabiltzea. “Ez da... besterik” eta “baizik eta” egiturak ideia nagusia markatzen dute."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Kontsumitzailearen hautua beti guztiz askea da.",
     "Etiketa gardenak ez dira beharrezkoak.",
     "Erakundeek eta enpresek aukera jasangarriak eskuragarri eta ulergarri egin behar dituzte."
    ],
    "why": "Paragrafoaren ideia nagusia da kontsumo jasangarria errazteko erakundeek eta enpresek baldintza argiak, gardenak eta eskuragarriak sortu behar dituztela. “Aukera jasangarriak eskuragarri eta ulergarri egin behar dira” da paragrafoaren muina."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Kontsumo jasangarriak ohitura pertsonalak, merkatu-arauak eta politika publikoak norabide berean jartzea eskatzen du.",
     "Kontsumo jasangarria keinu pertsonal isolatuen bilduma hutsa da.",
     "Politika publikoek ez dute kontsumo-ohituretan eraginik."
    ],
    "why": "Azken paragrafoak dio kontsumo jasangarriak ohitura pertsonalak, merkatuaren arauak eta politika publikoak batera aldatzea eskatzen duela. “Ez da keinu pertsonalen bilduma hutsa” eta “norabide berean jartzea” dira azken tesiaren giltzak."
   }
  ]
 },
 {
  "level": "C1",
  "id": "ir20",
  "title": "Osasun mentala eta gazteak: ideia nagusia atera",
  "kind": "reading",
  "source": "1. Gazteen osasun mentalari buruzko kezka gero eta handiagoa da, eta ez dirudi moda iragankorra denik. Ikasketen presioak, etorkizunarekiko ziurgabetasunak, harreman digitalen intentsitateak eta bizi-erritmo azkarrak eragin zuzena dute gazte askoren ongizatean. Horregatik, auzia ezin da norbanakoaren ahuldade hutsera mugatu.\n\n2. Askotan, osasun mentalaren inguruko eztabaida gazteen izaerara edo erresilientzia faltara eramaten da. Ikuspegi horrek, ordea, arazoaren zati bat baino ez du ikusten. Gazte batek estresa edo antsietatea bizi duenean, ez da soilik bere barne-indarraren kontua; ingurune akademikoak, lan-aukerak eta babes-sareek ere baldintzatzen dute egoera.\n\n3. Sare sozialen eragina ere ezin da modu sinplean epaitu. Ez dira berez kaltegarriak, eta harremanak mantentzeko edo informazioa jasotzeko baliagarriak izan daitezke. Hala ere, konparazio etengabeak, irudi perfektuen presioak eta etenik gabeko esposizioak barne-presio handia sortzen dute zenbait gazterengan.\n\n4. Arazoaren ondorioak ez dira emozio pertsonaletan bakarrik geratzen. Lo-arazoak, kontzentrazio falta, ikasketetan errendimendu txikiagoa, harreman sozialen ahultzea edo etorkizunarekiko beldurra ager daitezke. Horrek erakusten du osasun mentala ez dela gai pribatu hutsa, baizik eta hezkuntzarekin, familiarekin eta komunitatearekin lotutako auzia.\n\n5. Egoerari aurre egiteko, ez da nahikoa hitzaldi puntualak edo kanpaina orokorrak antolatzea. Ikastetxeetan orientazio-zerbitzu sendoagoak behar dira, irakasleek lehen seinaleak antzemateko prestakuntza izan behar dute eta gazteek entzunak izango diren espazio seguruak behar dituzte. Prebentzioa ez da osagarri bat; lehen mailako tresna izan beharko luke.\n\n6. Azken batean, gazteen osasun mentala ez da belaunaldi baten ahuleziaren froga, gizarteak gazteei eskaintzen dizkien baldintzen ispilu baizik. Arazoari seriotasunez heldu nahi bazaio, ezinbestekoa da errua gazteengan jartzetik erantzukizun partekatura igarotzea. Hor dago benetako aldaketaren abiapuntua.",
  "strategy": "Bilatu paragrafoaren esaldi giltza. Askotan azken esaldiak edo kontraste-markatzaile batek ideia nagusia argitzen du: horregatik, ordea, hala ere, azken batean...",
  "questions": [
   {
    "prompt": "Zein da 1. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Gazteek gero eta gutxiago hitz egiten dute beren arazoez.",
     "Osasun mentalaren inguruko kezka moda iragankorra da.",
     "Gazteen osasun mentala faktore sozial eta pertsonalen arteko auzi konplexua da."
    ],
    "why": "Paragrafoaren ideia nagusia da gazteen osasun mentala faktore sozial, akademiko eta digitalek baldintzatzen dutela, eta ezin dela ahuldade pertsonal hutsera mugatu. Azken esaldiak laburbiltzen du ikuspegia: “ezin da norbanakoaren ahuldade hutsera mugatu”."
   },
   {
    "prompt": "Zein da 2. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Gazteen ezinegona baldintza akademiko, laboral eta sozialek ere eragiten dute.",
     "Gazteek ez dute nahikoa erresilientzia.",
     "Estresa beti barne-indarraren faltagatik sortzen da."
    ],
    "why": "Paragrafoak dio gazteen estresa edo antsietatea ezin dela izaera pertsonalaren bidez bakarrik azaldu, ingurune akademikoak, lan-aukerak eta babes-sareek ere eragiten dutelako. “Ikuspegi horrek, ordea...” esaldiak azalpen sinplearen muga markatzen du."
   },
   {
    "prompt": "Zein da 3. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Sare sozialek ez dute gazteen bizitzan eraginik.",
     "Sare sozialek aukera batzuk eman arren, erabilera jakin batzuek presio psikologikoa handitu dezakete.",
     "Sare sozialak informazioa jasotzeko baino ez dira erabiltzen."
    ],
    "why": "Paragrafoaren ideia nagusia da sare sozialak ez direla berez kaltegarriak, baina erabilera jakin batzuek presio psikologikoa areagotu dezaketela. “Ez dira berez kaltegarriak... Hala ere...” egiturak ideia nagusia eraikitzen du."
   },
   {
    "prompt": "Zein da 4. paragrafoaren ideia nagusia?",
    "answer": 0,
    "options": [
     "Osasun mentaleko arazoek gazteen bizitzako hainbat eremu baldintzatzen dituzte.",
     "Lo-arazoak dira osasun mentaleko ondorio bakarra.",
     "Etorkizunarekiko beldurrak ez du gazteengan eraginik."
    ],
    "why": "Paragrafoak azaltzen du osasun mentaleko arazoek gazteen bizitzako hainbat eremu baldintzatzen dituztela eta ez direla gai pribatu hutsak. “Ez dira... bakarrik geratzen” formulak ideia zabalagoa iragartzen du."
   },
   {
    "prompt": "Zein da 5. paragrafoaren ideia nagusia?",
    "answer": 1,
    "options": [
     "Hitzaldi puntualak nahikoak dira arazoa konpontzeko.",
     "Gazteen osasun mentala lantzeko prebentzioa eta babes-egitura sendoak behar dira.",
     "Irakasleek ez dute zereginik lehen seinaleak antzemateko."
    ],
    "why": "Paragrafoaren ideia nagusia da gazteen osasun mentalari aurre egiteko prebentzio sendoa, orientazio-zerbitzuak eta espazio seguruak behar direla. “Ez da nahikoa...” eta “behar dira...” egiturek ideia nagusia gidatzen dute."
   },
   {
    "prompt": "Zein da 6. paragrafoaren ideia nagusia?",
    "answer": 2,
    "options": [
     "Arazoari heltzeko errua gazteengan jarri behar da.",
     "Gizarteak ez du inolako erantzukizunik gazteen ongizatean.",
     "Gazteen osasun mentala gizartearen baldintzekin eta erantzukizun partekatuarekin lotuta dago."
    ],
    "why": "Azken paragrafoak dio gazteen osasun mentala gizarte-baldintzen isla dela eta erantzukizun partekatutik landu behar dela. “Ez da belaunaldi baten ahuleziaren froga” eta “erantzukizun partekatura” dira giltzak."
   }
  ]
 }
];
