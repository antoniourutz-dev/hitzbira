'use strict';
// A single situation drives five controlled decisions and a short, ungraded transfer.
const HBOrriTestuak=[
 ['A1','Galdutako poltsa','Autobusean poltsa gorri bat aurkitu dute. Maialen geltokian dago. Ikerrek poltsa hartu eta bulegora eraman du. Poltsa Maialenena da.',
  'Euskal Gramatika Osoa · § 3.2.1, 3.2.3 eta 3.2.9–11',[
  ['nor-nork','Zein da aurkitu duten gauza?','Poltsa gorria','Poltsa gorriak','Poltsa gorriari','Zer aurkitu dute? Gauzak NOR kasua du. Poltsa bakarra da eta ez da ekintzailea.'],
  ['nor-nork','Nork eraman du poltsa? ____ eraman du.','Ikerrek','Iker','Ikerri','Iker da egilea. Nork galdetzen duzunean, Iker izenaren azken r-a bikoizten da -ek eranstean.'],
  ['non','Non dago Maialen orain?','Geltokian','Geltokira','Geltokitik','Maialen geldi dagoen lekua eman dugu. Geltokira helmuga da eta geltokitik abiapuntua.'],
  ['nora','Iker poltsarekin abiatu da. Nora?','Bulegora','Bulegoan','Bulegotik','Bulegoa du helmuga. Han dagoenean, berriz, bulegoan dago.'],
  ['noren','Osatu Maialen izenarekin. Hau ____ poltsa da.','Maialenen','','','Noren poltsa da? Izenaren azken -n letraren ondoren -en gehitzen dugu. Maialenena erabiliko genuke poltsa hitza kenduta.'],
  ['nora','Idatzi bi esaldi Maialeni. Esan non dagoen poltsa eta nora joan behar duen.','Zure poltsa bulegoan dago. Joan bulegora.','','','Lehenengo esaldian lekua eman duzu? Bigarrenean norabidea eman duzu?']
 ]],
 ['A2','Erosketa-zerrenda','Asteazkenero azokara joaten gara. Gaur lau sagar erosi ditugu. Tomateak ere nahi genituen, baina postua hutsik zegoen. Etxean bi tomate geratzen zaizkigu, atzo erositakoak.',
  'Euskaltzaindia · 15. araua · EGLU II, § 14.2.3',[
  ['ohitura','Adierazi gaur egungo ohitura. Asteazkenero azokara ____ gara.','joaten','joan','joango','Asteazkenero hitzak ohitura seinalatzen du. Joan forma bakarrak egindako bisita adieraziko luke hemen.'],
  ['nor-nork','Gaur lau sagar erosi ____.','ditugu','dugu','gara','Lau sagar dira erositakoak. Guk erosi ditugu, nahiz eta guk ez idatzi.'],
  ['partitiboa','Ez dugu ____ erosi, postua hutsik zegoelako.','tomaterik','tomateak','tomatearik','Ez dugu bat bera ere erosi. Tomate + rik da forma, artikulurik gehitu gabe.'],
  ['partitiboa','Atzoko bi tomateak oraindik osorik daude. Ez ____ jan.','ditugu','dugu','gara','Tomate jakin horiez ari gara. Ezezkoak ez du berez partitiboa eskatzen. Objektu plurala mantendu dugu.'],
  ['partitiboa','Jarri ogi partitiboan. Gaur ez dugu ____ ekarri.','ogirik','','','Ogi bokalez amaitzen da. Gehitu -rik eta ez sartu artikulurik tartean.'],
  ['partitiboa','Utzi ohar bat etxean. Esan zer erosi duzun eta zer ez duzun aurkitu.','Lau sagar erosi ditut. Ez dut tomaterik aurkitu.','','','Begiratu bi aditzak. Lehenengoak objektu plurala du. Bigarrenean, partitiboa aukeratuz gero, erabili dut.']
 ]],
 ['B1','Argazki lehiaketa','Atzo bi argazki bidali nizkion antolatzaileari. Gaur epaimahaiko hiru kideek kopia bana eskatu didate. Emaitzak ostiralean jakinaraziko dituzte, erakusketa irekitzen dutenean.',
  'Euskal Gramatika Osoa · § 4.7.2 · EGLU V, 2. atala · EGLU VI, 2. atala',[
  ['nor-nori-nork','Nori bidali nizkion atzoko argazkiak?','Antolatzaileari','Antolatzaileak','Antolatzailearengandik','Bidalketaren hartzailea bilatu behar da. Nizkion formak ere hartzaile bakarra eta objektu bat baino gehiago biltzen ditu.'],
  ['nor-nori-nork','Gaur hiru kideei mezu bakarra bidali ____.','diet','diot','dizkiet','Mezua bakarra da eta hartzaileak hiru. Dizkiet aukeratuz gero, bidalitako gauzak ere ugariak lirateke.'],
  ['erlatiboa','Hautatu esaldi bakarra. Kopia bat egin dut. Kopia hori galdu dut.','Egin dudan kopia galdu dut.','Egin dut kopia galdu dut.','Egin dudala kopia galdu dut.','Zein kopia? Mendeko perpausak izena zehazten du. Dut formaren ordez dudan doa izenaren aurrean.'],
  ['denbora','Noiz emango dituzte emaitzak? Erakusketa ____.','irekitzen dutenean','ireki dutelako','irekitzeko','Une bat eskatu da. Beste aukerek arrazoia eta helburua ematen dituzte.'],
  ['nor-nori-nork','Osatu orainaldian. Nik antolatzaileari bi kopia eman ____.','dizkiot','','','Nik, hari, bi kopia. Bi kopiek -zki- behar dute, baina hartzailea ez da aldatu.'],
  ['erlatiboa','Idatzi bi esaldi. Identifikatu aukeratu duzun argazkia eta esan nori erakutsi diozun.','Atzo atera nuen argazkia aukeratu dut. Amari erakutsi diot.','','','Izena errepikatu gabe zehaztu duzu zein den? Hartzailea agertzen da bigarren adizkian?']
 ]],
 ['B2','Mendi irteera','Euri apur bat espero dute igandean. Antolatzaileek irteerari eutsi diote, baina zubia itxita egongo da. Autobusa beste geltoki batetik irtengo da. Oraindik ez dute ordua baieztatu.',
  'EGLU V · § 1.4 · EGLU VI, 5. atala · EGLU III, § 5.2',[
  ['kontzesioa','Euria espero dute. ____, irteerari eutsi diote.','Hala ere','Horregatik','Hau da','Euriak bertan behera uztea ekar zezakeen. Itxaropen hori ez da bete. Ez da arrazoi bat ematen edo aurrekoa beste era batera esaten.'],
  ['ondorioa','Zubia itxita egongo da. ____, beste geltoki bat aukeratu dute.','Beraz','Aitzitik','Adibidez','Geltoki aldaketa lehen datutik datorren erabakia da. Ez da zubiari buruz esandakoaren kontrakoa.'],
  ['zehar','«Zer ordutan irtengo da?» Ez dakigu zer ordutan irtengo ____.','den','dela','da','Galderak ez dakar baieztapenik. Sartu mendeko marka da adizkian eta mantendu galdetzailea.'],
  ['zehar','Zein mezuk gordetzen du antolatzaileen ziurgabetasuna?','Oraindik ez dute esan noiz irtengo diren.','Ez dira igandean irtengo.','Zortzietan irtengo direla esan dute.','Ordua argitzeke dago. Beste bi erantzunek baieztatu gabeko datuak gehitzen dituzte.'],
  ['kontzesioa','Osatu a-z hasten den kontzesiozko loturarekin. Euria egin ____, irtengo gara.','arren','','','Egin partizipioaren ondoren doa lotura. Mendeko zatian oztopoa aurkezten da.'],
  ['zehar','Bidali mezua taldeari. Aipatu aldaketa eta eskatu zehaztu gabe dagoen informazioa zehar-galdera batez.','Geltokia aldatu dute. Esango didazue zer ordutan irtengo garen?','','','Aldaketa baieztatu duzu ordua asmatu gabe? Egiaztatu irtengo garen zatiko amaiera.']
 ]],
 ['C1','Auzo bilerako akta','Bilera irekian hamabi bizilagunek hartu dute hitza. Musika eskolaren ordutegiaz gain, garraioaz aritu dira. Udalak proposamenak bildu ditu. Hurrengo bileran bakoitzaren kostua aztertuko du.',
  'Elkar 19 · Deklinabidea · EGLU III, § 2.1 · Euskal Gramatika Osoa § 4.7',[
  ['mugagabea','Hamabi parte-hartzaile aipatu nahi dituzu, aurrez identifikatu gabe.','Hamabi bizilagunek hitz egin dute.','Hamabi bizilagunak hitz egin dute.','Hamabi bizilagunen hitz egin dute.','Bizilagun kontsonantez amaitzen da. NORK mugagabean -ek hartzen du. Izen mugatu pluralaren forma bera ikus dezakezu beste testuinguru batean.'],
  ['aditz-erregimena','Akta laburtu. Udalak proposamenen kostua aztertzeari ____.','helduko dio','helduko du','helduko da','Zeri helduko dio? Aztertzeari. Helduren adiera hau ez da nonbaitera iristearena.'],
  ['ere','Garraioa gehitu nahi diozu lehengo gaiari.','Garraioaz ere aritu dira.','Garraioa ere aritu dira.','Garraioaz aritu ere dira.','Ere gehitutako gaiaren ondoan doa, -z marka gordeta. Aditzaren ondoren jarriz gero ekintza bera nabarmenduko zenuke.'],
  ['zenbat-eta','Gero eta proposamen gehiago aztertu behar badira, denbora gehiago beharko da.','Zenbat eta proposamen gehiago, orduan eta denbora gehiago.','Zenbat eta proposamen gehiago, orduan eta denbora gutxiago.','Zenbat eta denbora gutxiago, orduan eta proposamen gehiago.','Esaldiak bi aldagaiak norabide berean lotzen ditu. Ez aldatu erlazioa egitura berridaztean.'],
  ['aditz-erregimena','Jarri garraioa dagokion kasuan. Udal teknikaria ____ arduratuko da.','garraioaz','','','Zertaz arduratu? Garraioaz. Ez erabili garraioari, horixe eskatuko bailuke beste aditz batek, esaterako heldu aditzak.'],
  ['ere','Laburtu akta bi esalditan. Gehitu bigarren gaia ere erabiliz eta bereizi egindakoa eta egiteke dagoena.','Ordutegiaz ez ezik, garraioaz ere aritu dira. Udalak proposamenak bildu ditu, baina kostuak hurrengo bileran aztertuko ditu.','','','Ere bigarren gaiari lotuta dago? Egiaztatu nork hartu duen etorkizuneko zeregina.']
 ]],
 ['C2','Titular baten ardura','Tokiko aldizkariak «Auzo osoak onartu du egitasmoa» idatzi du. Txostenak, ordea, bileran bozkatu zuten 28 lagunetatik 20 alde agertu zirela besterik ez dio. Auzoan 1.400 lagun bizi dira.',
  'Elkar 20 · Antolatzaileak eta modalizatzaileak · EGLU III, § 4.5 · Testu-antolatzaileak, 39–41. or.',[
  ['estiloa','Zein da datuari leial zaion titularra?','Bileran botoa eman zutenen gehiengoa egitasmoaren alde','Auzoko gehienak egitasmoaren alde','Auzoko zortzi lagun soilik daude aurka','Lehenengoak multzoa mugatzen du. Ez dakigu bozkatu ez zutenek zer pentsatzen duten, ezta gainerako zortziek zer boto eman zuten ere.'],
  ['aitzitik','Ez dugu parte-hartzea handitu. ____, joan den bileran baino lagun gutxiago etorri dira.','Aitzitik','Era berean','Hortaz','Igoeraren ideia ukatu eta kontrako norabidea baieztatu dugu. Ez dugu antzeko datu bat gehitu edo ondorio logiko bat atera.'],
  ['estiloa','Identifikatu iturria iritzirik gehitu gabe.','Txostenaren arabera, hogei boto jaso ditu alde.','Hogei boto baino ez ditu lortu, tamalez.','Bistakoa da auzoak babesten duela.','Iturria izendatzeak datua egiaztatzeko bidea ematen du. Tamalez eta bistakoa da esapideek balorazioa eransten dute.'],
  ['bihurkaria','Bi ordezkariek batak besteari galdetu diote. Nola laburtu?','Bi ordezkariek elkarri galdetu diote.','Bi ordezkariek beren buruari galdetu diote.','Bi ordezkariek elkar galdetu dute.','Nori galdetu? Elkarri. Beren buruari erabiliz gero, bakoitzaren barruko gogoeta litzateke.'],
  ['estiloa','Ordenatu silabak iturria emateko. RA · A · BE · RA. Txostenaren ____, bozketan 28 lagunek parte hartu zuten.','arabera','','','Arabera postposizioak genitiboa du hemen aurretik. Txostenaren sintagmak datuaren jatorria ematen du.'],
  ['estiloa','Idatzi zuzenketa labur bat aldizkarirako. Eman datua, iturria eta ezin den ondorioa.','Txostenaren arabera, botoa eman zuten 28 lagunetatik 20 agertu ziren alde. Ezin dugu hortik ondorioztatu auzo osoak egitasmoa onartu duenik.','','','Lagina eta auzoa bereizi dituzu? Ez esleitu ezezko botorik edo abstentziorik datuek zehazten ez badute.']
 ]]
];
