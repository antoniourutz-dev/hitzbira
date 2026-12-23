'use strict';
// A single decision per reference entry. Never use free compositions for an automatic mark.
const HBArgituData=Object.freeze({...HBArgitu1,...HBArgitu2,...HBArgitu3});
// Use the most specific applicable note. A child topic keeps its own examples and feedback.
const HBArgituNotes=Object.freeze({
 "1.1": "Irakurri hitza bakarrik eta esaldian. Zer aldatu da entzutean? «Ez dut» esatean bi hitzek elkarri eragin diezaiokete. Idaztean, egiaztatu bakarka zer forma duen bakoitzak.",
 "1.2": "Esan «Ane etorri da» ohiko doinuaz eta gero ustekabea adieraziz. Bigarrenean zerbait nabarmendu duzu, baina hiztegiko hitzak ez dira aldatu. Bereizi hitzaren azentua eta perpausaren doinua.",
 "1.3": "Lehenik, irakurri jatorrizko mezua. Ondoren, begiratu forma bakarrik. Ahoz berdin antzean entzuten diren bi kate ez dira zertan berdin idatzi, batez ere hitz mugak aldatzen direnean.",
 "1.3.1": "«Mendira joango gara» esaldian lehen letra larria da. «Gaur mendira joango gara» esaldian desagertu da. Orain egin proba bera Bilbo hitzarekin. Izen bereziaren hasiera ez da aldatuko.",
 "1.3.2": "Aurkitu zein diren multzoak ikurra hautatu aurretik. Tartekiaren hasiera markatu baduzu, bilatu amaiera ere. Amaierako ikurra bada, bereizi galdera egiten ari zaren ala beste norbaitek egindakoa kontatzen.",
 "1.3.3": "Izen bakarra sortu dugu ala bi gauza parekatu ditugu? «Aita-amak» osagaietan banatuta bi senide aurkituko dituzu. «Liburu-denda» zatituta, berriz, denda mota bat. Idazkera egiaztatzeko erabili hitzaren sarrera ere.",
 "1.3.6": "Kendu zalantzazko zatia eta berreraiki azpiko egitura. «Badakit» hitzean dakit adizkia berreskuratzen da. «Egin gabe» esapidean, aldiz, gabe beste aditz multzo askoren ondoren jar daiteke bereizita.",
 "1.3.7": "Begiratu zer laburtu den. «Or.» irakurtzean orrialdea berreskuratzen duzu, baina kg unitate baten ikurra da. Sigla batekin aztertu deklinabide marka nola erantsi, punturik asmatu gabe.",
 "2.1": "Kendu osagai bat aldi bakoitzean. «Gure auzoko kale estua itxi dute» esaldian auzoko zehaztapena ken dezakezu kalea desagertu gabe. Ezabatu ezin duzun izenak multzoaren ardatza aurkitzen lagunduko dizu.",
 "2.2": "Hartu izen bera bi testuingurutan. «Kafea gustatzen zait» esatean gai batez ari naiz. «Bi kafe eskatu ditut» esatean kafetegiko bi kontsumizioz. Esaldiak ere erabakitzen du nola ulertu izena.",
 "2.3": "Aldatu izenordaina pertsona baten izenaz. Egilea, hartzailea edo objektua berdin mantentzen bada, kasua ongi aukeratzeko pista duzu. «Niri eman dit» eta «Aneri eman dio» alderatu.",
 "2.3.3": "Gezi bakarra zeuregana itzultzen da. «Neure burua ikusi dut» esaldian ikusten duena eta ikusitakoa pertsona bera dira. Ez konparatu «elkar ikusi dugu» esaldiarekin norabideak marraztu gabe.",
 "2.3.4": "Egin bi esaldi labur. «Anek Jon besarkatu du» eta «Jonek Ane besarkatu du». Orain batu biak, «elkar besarkatu dute». Aditzak nori eskatuz gero, elkarri erabili beharko duzu.",
 "2.4": "Bereizi identitatea eta kopurua. «Bi leiho» esanda badakizu zenbat diren. «Bi leiho horiek» esanda, entzuleari zein diren aurkitzen laguntzen diozu.",
 "2.4.2": "Marraztu multzoa. Hiru sagar daudela esateak ez du esan nahi hirurak jan ditugunik. «Hiru sagar», «hiru sagarrak» eta «sagar bana» ez dira galdera beraren erantzunak.",
 "2.5": "Begiratu izenaren bi aldeei. «Atzoko bilera luzea» esatean atzoko hitzak zein bilera den dio. Luze hitzak, berriz, nolakoa izan zen. Kasua multzo osoaren muturrean ikusiko duzu.",
 "2.5.3.2": "Bi urrats daude. «Etxera joan naiz» esaldian helmuga identifikatu. «Etxerako bidea» esapidean helmuga hori izenari lotu. -ko gehitzean ez da beti aurreko marka galtzen.",
 "2.6": "Aurkitu hitzak zer zehazten duen. «Poliki irakurri du» esatean aditza da. «Oso poliki» esatean, berriz, oso hitzak poliki zehazten du. «Agian» kenduta mezu osoaren ziurtasuna alda daiteke.",
 "2.6.5": "Galderaz, ukapenaz edo baieztapenaz ari zara? «Inor al dago?», «Ez dago inor» eta «Norbait dago» irakurri segidan. Pertsonaren izena ez jakiteak ez dakar beti ezezkoa.",
 "2.6.6": "Hasi eskuinetik. «Etxearen aurrean» esapidean aurrean hitzak kokalekua ematen du. Etxearen hitzak kokalekuaren erreferentzia ematen du. Ondorengo hitza aldatzeak aurreko kasua aldatzea ekar dezake.",
 "2.6.6.2": "Bereizi bi galdera. Zer dago erreferentzia gisa hartuta? Zer harreman dago harekin? «Zure ondoan» eta «zure ondotik» esatean zu ez zara aldatu. Bai, ordea, kokalekua eta ibilbidea.",
 "2.6.7": "Kendu iritzia edo ziurtasuna adierazten duen zatia. «Dirudienez, atea itxita dago» esaldiak ez du frogatzen hiztunak atea ikusi duenik. Bereizi mezua eta hiztunak mezuaz dakiena.",
 "2.7": "Erabaki zer neurtzen ari zaren. «Oso garestia» balorazioa da. «Garestiegia» esatean muga bat gainditu da. «Garestiagoa» esatean beste prezio bat dago jokoan.",
 "2.7.2": "Irakurri hitza behin eta gero birritan. «Zuri-zuria» esatean ezaugarriaren intentsitatea aldatzen dugu. «Banan-banan» esatean, ordea, multzoa nola banatzen dugun. Errepikapen guztiak ez dira maila hutsa.",
 "2.7.3": "Konparatzen den izena edo ezaugarria isilik egon daiteke. «Nik zuk baino gehiago» entzutean, galdetu zer gehiago. «Zuk bezain ondo» esatean modua dago jokoan, ez kopurua.",
 "3.1": "Egin hiru proba izen berarekin. «Etxe batean», «etxean» eta «etxeetan» non galderaren erantzunak dira. Lehenean ez dakigu zein den. Beste bietan mugatua dugu, eta azkena plurala da.",
 "3.2": "Begiratu lehenik aditzari eta galdetu zer harreman behar duen. «Lagunari deitu diot» esatean hartzailea da laguna. «Laguna etorri da» esatean bera da etorri dena. Leku bera ez da nahikoa kasua aukeratzeko.",
 "3.2.2": "«Ez ditut giltzak aurkitu» esanda badakigu zein giltzaz ari garen. «Ez dut giltzarik aurkitu» esanda ez dut bat bera ere topatu. Horregatik daude lotuta izenaren amaiera eta dut edo ditut aukeratzea. Ezezkoak bakarrik ez du erabakitzen.",
 "3.2.3": "«Auzokoak deitu du» eta «auzokoak heldu dira» entzunda, begiratu azken hitzari. Lehenengo -ak ergatibo singularra da. Bigarrena absolutibo plurala. Ez ondorioztatu pertsona kopurua izenetik bakarrik.",
 "3.2.4": "Konparatu «haurrari bi ipuin irakurri dizkiot» eta «haurrei bi ipuin irakurri dizkiet». Ipuinak bi dira bietan. Aldatu dena entzule kopurua da. Bilatu aldaketa bera izenean eta aditzean.",
 "3.3": "Aldatu aditza leku bera gordez. «Plazan egon, plazatik irten, plazara itzuli». Orain jaso forma bakoitza dagokion galderaren azpian. Gertaerak ordenatzeak kasuen arteko mugak ikusten laguntzen du.",
 "4.1": "Bereizi gertakariaren unea eta nola aurkezten duzun. «Egunero joaten nintzen» eta «atzo joan nintzen» iraganean daude. Lehenengoak ohitura ematen du eta bigarrenak joanaldi jakin bat.",
 "4.2": "Hasi nor, nori eta nork betetzen dituzten hitzetatik. «Zuk niri liburua ekarri didazu» esaldian ordeztu liburua liburuak hitzaz. «Dizkidazu» lortzean, bi pertsonak berak dira oraindik.",
 "4.2.3": "Bi aditz badira, bilatu bakoitzaren egilea. «Atea ireki dut, zu sar zaitezen». Nik ireki dut, baina sartuko dena zu zara. Mendeko formak bere parte-hartzaileei erantzuten die.",
 "4.2.4": "Ahalmena eta gertatutakoa bereizi. «Gaur joan naiteke» esateak ez du esan nahi joan naizenik. Zehaztu nor joan daitekeen eta norbaitek beste zerbait eraman dezakeen.",
 "4.3": "Saiatu adizkia bi hitzetan azaltzen. «Nator» eta «etortzen naiz» pertsona berekoak dira. Ez dira, ordea, testuinguru guztietan trukagarriak. Begiratu unea, ohitura eta norabidea.",
 "4.4": "Aldatu lehenik entzule kopurua, «ekar ezazu» eta «ekar ezazue». Orain, entzule bakarrari bi gauza eskatu, «ekar itzazu». Aginduak bi kopuruak bereiz ditzake.",
 "4.5": "Bereizi baldintza eta ondorioa. «Dirua banu, erosiko nuke» esatean erosketa hipotesia da. «Dirua badut, erosiko dut» esatean benetako aukera utzi dut irekita.",
 "4.6": "Ez aukeratu laguntzailea esaldiko izenari bakarrik begiratuta. «Hitz egin dut» eta «hizketan ari naiz» gertaera berari buruzkoak izan daitezke. Lokuzioa osorik aldatu da.",
 "4.7": "Gorde aditza ohiko galderarekin. «Nori deitu diot?» eta «nor gonbidatu dut?» adibideetan pertsona bera izan daiteke Ane. Aditzaren egiturak eskatzen du Aneri edo Ane aukeratzea.",
 "4.8": "Ordeztu mendeko ekintza izen batez. «Idazteari ekin diot» eta «lanari ekin diot». Aditz nagusiak batari eta besteari datibo bera eskatzen die. Ez aukeratu amaiera ekintzaren esanahi hutsetik.",
 "4.9": "Bi esaldi egin. «Haurrak barre egin du» eta «pailazoak barre eragin dio haurrari». Haurrak egin du barre bietan. Bigarren esaldian, beste norbaitek eragin du barre hori.",
 "4.10": "Irakurri partikularik gabe lehenik. «Joan da» baieztapena da. «Joan omen da» besteren informazioa izan daiteke. «Joan ote da?» esatean hiztunaren zalantza entzuten dugu.",
 "4.11": "Zuka berreraiki mezua. «Lana bukatu diat» eta «lana bukatu dinat» esaldietan nik bukatu dut lana. Aldatu den seinalea solaskideari dagokio. Ez bihurtu entzulea egile edo objektu.",
 "5.1": "Jarri esaldia bi egoeratan. «Etorriko zara?» informazio galdera izan daiteke edo gonbidapena. Erantzunak zer egin behar duen pentsatzeak asmoa bereizten laguntzen du.",
 "5.1.4": "Probatu harridura kentzen. «Zein ederra den!» esalditik «ederra da» lor daiteke. Gertaeraz gain, zer adierazi du hiztunak lehen bertsioan? Harridura, poza eta gaitzespena ez dira gauza bera.",
 "5.2": "Idatzi esaldiaren aurretik zein galderari erantzuten dion. «Anek erosi du» eta «ogia erosi du» datu berberekin osa daitezke. Aldatu dena entzuleak argitu nahi duena da.",
 "6.1": "Bilatu bi predikatuak. Batek besteari noiz, zergatik edo zer galdetuta erantzuten badio, mendekotasunaren arrastoa duzu. Maila berean ere elkartu daitezke bi baieztapen.",
 "6.2": "Banandu lotutako osagaiak. «Aneri eta Mireni idatzi diet» esaldian biak hartzaileak dira. Juntagailuak lotura mota erabakitzen du, baina ez du bakoitzaren kasua aukeratzen.",
 "6.2.3": "Egin proba erantzunarekin. «Tea ala kafea?» entzunda aukeretako bat hautatzea espero da. «Hiru edo lau» esanda, aldiz, hiztunak kopuru hurbila eman dezake erantzunik eskatu gabe.",
 "6.3.1": "Ordeztu mendeko zatia hori hitzaz. «Iritsi dela entzun dut» egituratik «hori entzun dut» lortzen da. Orain begiratu zer motatako edukia den, baieztapena, eskaria ala norbaiten ustea.",
 "6.3.2": "Berreskuratu jatorrizko galdera. «Nor dator?» bihurtzen da «ez dakit nor datorren». Bai edo ez bada erantzuna, ea ere erabil dezakezu. «Ez dakit ea etorriko den».",
 "6.3.3": "Hartu ekintza bat, atea irekitzea. «Airea sartzeko ireki dut» esatean helburua ematen dut. Aireak gero egingo duena ez dago bermatuta. Ez nahasi emaitza eta asmoa.",
 "6.3.4": "Galdetu zein den gertakaria eta zein azalpena. «Barruan sartu gara, euria ari baitzuen». Euriteak azaldu du sartzea. Ez da beharrezkoa esaldiaren lehen zatia arrazoia izatea.",
 "6.3.5": "Esan zer gertatuko litzatekeen baldintza beteta. «Deitzen badit, joango naiz» esatean deiak aukera irekitzen du. Ez dugu baieztatu dei hori jasoa dugunik.",
 "6.3.6": "Egin bi esaldi eta bilatu izen bera bietan. «Nik liburua ekarri dut. Liburua mahai gainean dago». Lotuta, «nik ekarri dudan liburua mahai gainean dago». Izenak bi zeregin ditu.",
 "6.3.7": "Ezarri bi gertakari denboran. Zein hasi zen lehenago? Une berean gertatu al ziren? «Iritsi nintzenean» esateak erreferentzia unea ematen du. «Iritsi nintzenerako» esatean aurretik betetako muga egon daiteke.",
 "6.3.8": "Berreraiki entzuleak espero zuena. Euria ari badu, ez irtetea espero dezakegu. «Euria egin arren, irten gara» esaldian euriari eutsi diogu eta espero genuen ondorioa bakarrik aldatu dugu.",
 "6.3.9": "Galdetu zein den eredua eta zein hari jarraitzen dion ekintza. «Zuk erakutsi bezala egin dut» esatean, zure azalpena da eredua. «Zuk erakutsi duzulako» esanda arrazoia emango nuke.",
 "6.3.10": "Osatu bi aldeak isildutakoa berreskuratuz. «Nik zuk baino gehiago irakurri dut» esaldian zuk ere irakurri duzu. Zenbakia, ezaugarria edo modua alderatzen ari garen aurkitu.",
 "6.3.11": "Bereizi maila handia eta haren emaitza. «Hain zegoen isilik, non erlojua entzuten baitzen». Erlojua entzuteak isiltasuna norainokoa zen erakusten du.",
 "7.1": "Estali bigarren esaldiko izenordaina. Zein pertsona edo gertaera jar dezakezu haren lekuan? Bi hautagai badituzu, izena berriz idaztea izenordaina baino argiagoa izan daiteke.",
 "7.2": "Irakurri bi esaldiak lotura hitzik gabe. Bigarrenak lehenengoa indartzen, zuzentzen edo azaltzen du? Erabaki hori hartu ondoren aukeratu lokailua, ez lehenago.",
 "7.2.3": "Idatzi bi baieztapenak bereiz. Biak egiazkoak badira, kontrastea izan daiteke. Bigarrenak lehena ezabatzen badu, zuzenketa da. «Aldiz» eta «aitzitik» ez dira automatikoki trukatzen.",
 "7.2.4": "Kontatu bi gertaerak alderantziz. «Nekatuta nago. Beraz, atseden hartuko dut». Erabakia aurretik jarriz gero, arrazoia emateko «izan ere» erabil dezakezu.",
 "7.3": "Jarri izen bat paragrafo bakoitzari. Zerrendak, salbuespenak eta ondorioak ez dute lan bera egiten. Antolatzailea irakurri bezain laster, irakurleak hurrengo zatian zer aurkituko duen jakin behar du.",
 "8.1": "Jarri gaurko eguna egutegian. «Duela bi egun», «bi egunez» eta «bi egun barru» esapideek kopuru bera daramate. Batek atzera egiten du, besteak iraupena neurtzen du eta azkenak aurrera egiten du.",
 "8.2": "Erantzun segidan bi galderari. «Zer ordu da?» eta «zer ordutan etorriko zara?». Ordua bera izanda ere, «laurak dira» eta «lauretan etorriko naiz» ez dira egitura bera.",
 "8.3": "Aukeratu lehenik testu mota. Goiburuan «Martxoak 7» idatz daiteke. Ekintza noiz gertatu den esateko, «martxoaren 7an». Ez kopiatu goiburuko forma kasu marka bat erantsita.",
 "8.4": "Konparatu leihotik ikusten dena eta iragarpena. «Euria ari du» eta «euria egingo du» ez dira une berekoak. «Zerua lainotuta dago» esatean, berriz, egoera deskribatu dugu.",
 "8.5": "Bilatu sentipena duen pertsona eta saiatu pluralean esaten. «Gose naiz» eta «gose gara». «Mina dut» eta «mina dugu». Aldaketa horrek laguntzailearen saila identifikatzen laguntzen du.",
 "8.6": "Ezaugarri iraunkorra edo uneko emaitza azaldu nahi duzun pentsatu. «Esnea zuria da» deskribapena da. «Esnea bero dago» esatean, orain nola dagoen ebaluatzen dugu.",
 "8.7": "Aldatu solaskidea eta irakurri mezua berriro. Bi lagunen arteko «utzi hori» eskaera arrotza izan daiteke harrera batean. Edukiari eutsita, adeitasuna eta tratamendua aldatu daitezke.",
 "8.8": "Egin bi galdera. Zer neurtzen da eta zein da unitatea? «Litro bateko botila» esatean ontziaren edukiera dakigu. «Litro bat ur» esatean, berriz, badakigu zenbat ur dugun.",
 "3.2.5": "Bereizi edukitzailea eta edukia. «Irakaslearen giltza galdu dut» esaldian giltza galdu dut, ez irakaslea. Jabea isildu nahi baduzu, «haren giltza» edo «irakaslearena» erabil dezakezu egoeraren arabera.",
 "3.2.6": "«Zuretzat ekarri dut» eta «zuri eman dizut» ez dira gauza bera. Lehenean nor den onuraduna esan dut. Bigarrenean entrega gertatu dela eta nork jaso duen ere bai.",
 "3.2.7": "Konparatu «Jonekin joan naiz» eta «Jon eta biok joan gara». Lagun bera dator bietan. Bigarrenean subjektua osatzeko elkartu gara, lehenengoan nire laguna da Jon.",
 "3.2.8": "«Trenez joan gara» esaldian garraiobidea aipatu dugu. «Trenaz hitz egin dugu» esaldian hizpidea. Amaierako -z ikustean, egiaztatu zer galdera onartzen duen aditzak.",
 "3.2.9": "Bereizi kokalekua eta mugimendua. Hartu baso izena eta konparatu basoan, basora eta basotik. Hiruretan oinarri bera ikusiko duzu.",
 "3.2.10": "«Ate nagusitik sartu naiz» esaldian ez dut esan nondik abiatu naizen. Zein ate zeharkatu dudan esan dut. Igarobidea adierazteko ere balio du -tik markak.",
 "3.2.11": "Jarri helmuga geziaren muturrean. «Etxera joan naiz» eta «etxean sartu naiz» esaldietan mugimendua dago bietan. Aditzaren ohiko erabilerak erakusten du kasua, ez mugimenduak bakarrik.",
 "3.2.12": "«Hondartzarantz joan da, baina bidean gelditu da». Bigarren zatia erraz gehitu daiteke, norabidea emateak ez baitu helmugara heltzea bermatzen.",
 "3.2.13": "«Ateraino lagundu dit» esaldian atea da laguntzaren azken puntua. Barrura sartu den ala ez ezin dugu ondorioztatu esaldi horretatik bakarrik.",
 "3.2.14": "«Gasteizko irakaslea Bilbon bizi da». Lehen hitza irakasleari lotzen zaio eta bigarren leku izena bizi aditzari. Ez dugu esan irakasleak Gasteizen bizi behar duenik.",
 "3.2.15": "Konparatu «Iruñeko autobusa» eta «Iruñerako autobusa». Lehenengoak hiriarekiko lotura bat ematen du. Bigarrenean, hiri hori da helmuga.",
 "3.2.16": "«Zuregan sinesten dut» esaldian konfiantza dago, ez kokapen fisikoa. Aldatu pertsona, «niregan» edo «harengan», eta ikusi zer zati geratzen den berdin.",
 "3.2.17": "Alderatu «lagunarengandik jaso dut» eta «lagunari eman diot». Norabidea alderantzizkoa da. Aditza irakurri ondoren erabaki pertsona bera iturria den ala hartzailea.",
 "3.2.18": "«Aholkulariarengana joan naiz» eta «bulegora joan naiz». Bi esaldiek bidaia bera deskriba dezakete. Aldatu dena helmuga nola izendatu dugun da.",
 "3.2.19": "«Nireganantz begiratu du» esatean norabidea azaltzen dugu. Begirada nire aldera bideratu da, baina pertsona horrek ez du zertan bere lekutik mugitu.",
 "3.2.20": "«Nireganaino heldu da zurrumurrua». Informazioaren hedadurari muga jarri diogu. Konparatu niregandik, ni iturri nintzenean, eta nireganaino, ni azken puntua naizenean.",
 "3.2.21": "«Zugatik etorri naiz» esaldian zu etortzeko arrazoia izan zaitezke. «Zurekin etorri naiz» esaldian lagunduta etorri naizela diot. Arrazoia eta konpainia ez dira harreman bera.",
 "3.2.22": "«Aditutzat daukat» esatean iritzi bat eman dut. Ez dut baieztatu pertsona horrek titulurik duenik. -tzat markak zer izendapen eman diodan erakusten du."
});
function HBArgitu(env,rows,concept,groups,anchor){
 const {esc,root,B,D}=env;
 const topics=Object.keys(HBArgituNotes).sort((a,b)=>b.length-a.length);
 const examples=new Map(),pages=[],byId=new Map();
 const reference=r=>{
  const [direct]=HBArgituData[r.unit],base=direct||HBArgituData[r.parent][0];
  const book=base.startsWith('a')?base.slice(1)+'. araua':'Euskararen Gramatika (2021) · § '+base;
  return (direct?'Gaiari buruz':'Atal nagusiari buruz')+' · Euskaltzaindia · '+book;
 };
 function split(frame){
  const [slot,a,b]=frame.match(/\[([^~\]]+)~([^\]]+)\]/);
  const [left,right]=frame.split(slot);
  return {a,b,left,right,prompt:left+'_____'+right,model:left+a+right};
 }
 const mark=(x,word=x.a)=>esc(x.left)+'<mark>'+esc(word)+'</mark>'+esc(x.right);
 const markRecall=frame=>esc(frame).replace(/\[([^\]]+)\]/g,'<mark>$1</mark>');
 for(const r of rows){
  const [,frame,reason]=HBArgituData[r.unit];
  const prior=r.kind===4?r.slot.replace(']','~'+r.other+']'):r.a;
  const key=topics.find(k=>r.unit===k||r.unit.startsWith(k+'.'));
  const x={...split(frame),prior:split(prior),reason,ref:reference(r),note:HBArgituNotes[key]};
  examples.set(r.id,x);
  r.index+=' '+[x.model,x.reason,x.ref].join(' ').toLowerCase().replace(/[^\p{L}\d]+/gu,' ');
 }
 // Keep references stable across sessions and leave the older notebooks and their drafts untouched.
 function question(r,i,n){
  const x=examples.get(r.id);
  const props={lesson:r.id,type:'grammar',literal:true,extension:true,name:r.title,context:anchor(r),guide:r.id};
  const id='argitu.'+r.unit,why=x.model+'\n'+x.reason;
  const help=r.desc+'\n'+x.note;
  if(i===n-1){
   return {...props,id,self:true,heading:'03 · Azaldu zeure hitzekin',label:r.title,
    prompt:x.prompt+'\n«'+x.a+'» ala «'+x.b+'»? Osatu eta azaldu erabakia esaldi batean.',
    help,answer:x.a,why:'Eredu bat · '+why+'\nZure azalpenak arrazoi bera ematen du? Ez duzu hitzez hitz kopiatu behar.'};
  }
  const short=i>=Math.ceil((n-1)/2);
  if(short){
   return {...props,id,heading:'02 · Osatu',prompt:x.prompt,context:anchor(r)+' · Idatzi bi aukera hauetako bat, ageri den bezala. '+choices(r,x).map(t=>'«'+t+'»').join(' / '),
    answer:x.a,why,help};
  }
  return B.choice(id,x.prompt,x.a,[x.b],why,{...props,help,heading:'01 · Aukeratu'});
 }
 function choices(r,x){
  return Array.from(r.id).reduce((a,c)=>(a*31+c.charCodeAt(0))%997,0)%2?[x.b,x.a]:[x.a,x.b];
 }
 for(const lv of D.levels){
  const pool=rows.filter(r=>r.level===lv),total=Math.ceil(pool.length/9);
  for(let n=0;n<total;n++){
   const items=pool.slice(Math.floor(pool.length*n/total),Math.floor(pool.length*(n+1)/total));
   const num=n+1,id='argitu-'+lv+'-'+num,chapters=[...new Set(items.map(r=>groups[r.subject-1][0]))];
   const p={id,lv,number:num,argitu:true,count:items.length,title:num+'. '+chapters.join(' · '),
    note:[...new Set(items.map(r=>concept(r)||r.title))].join(' · '),
    next:num<total?'argitu-'+lv+'-'+(num+1):'itzuli-'+lv,
    tags:['Euskal Gramatika Osoa','Euskaltzaindia',...items.flatMap(t=>[t.title,t.unit,t.page,examples.get(t.id).model])],
    make:()=>items.map((r,i)=>question(r,i,items.length))};
   pages.push(p);items.forEach((t,i)=>byId.set(t.id,{page:p,index:i}));
  }
 }
 const target=r=>{const loc=byId.get(r.id);return '#orria/'+loc.page.id+'@'+loc.index};
 function panel(r){
  const x=examples.get(r.id),prior=x.prior;
  const ask=choices(r,x);
  return '<section class="ar-learn" data-example="'+esc(r.id)+'"><div class="eyebrow">'+esc(concept(r)||groups[r.subject-1][0])+' · '+esc(anchor(r))+'</div>'+
   '<h2>«'+esc(prior.a)+'» ala «'+esc(prior.b)+'»?</h2>'+
   '<p class="eg-quote">'+mark(prior)+'</p><p>'+esc(r.desc)+'</p>'+
   '<div class="ar-contrast"><h3>Nola erabaki?</h3><p class="ar-plan">'+esc(x.note)+'</p><h3>Beste egoera batean</h3><p class="ar-example">'+markRecall(r.kind===4?r.second:r.b)+'</p>'+
   (r.kind===4?'<p>'+esc(r.tip)+'</p>':'')+'</div>'+
   '<div class="ar-try"><div class="eyebrow">ZEURE KABUZ · NOTARIK GABE</div><h3>'+esc(x.prompt)+'</h3>'+
   '<div class="rail">'+ask.map((v,i)=>'<button type="button" class="soft" aria-pressed="false" data-argitu="'+i+'">'+esc(v)+'</button>').join('')+'</div>'+
   '<div class="ar-feedback" aria-live="polite"></div>'+
   '<details class="ar-key"><summary>Irakurri arrazoia</summary><p>'+mark(x)+'</p><p>'+esc(x.reason)+'</p></details></div>'+
   '<small class="eg-cite">'+esc(x.ref)+'</small></section>';
 }
 root?.addEventListener?.('click',e=>{
  const b=e.target.closest?.('[data-argitu]');if(!b)return;
  const el=b.closest('[data-example]'),r=rows.find(t=>t.id===el.dataset.example);
  if(!r)return;
  const x=examples.get(r.id),ok=choices(r,x)[Number(b.dataset.argitu)]===x.a;
  el.querySelectorAll('[data-argitu]').forEach(a=>a.setAttribute('aria-pressed',String(a===b)));
  const out=el.querySelector('.ar-feedback');out.classList.toggle('ar-miss',!ok);
  out.innerHTML=ok?'<b>Ongi.</b> '+esc(x.reason):'<b>Begiratu berriro.</b> '+esc(x.reason);
  const details=el.querySelector('.ar-key');details.open=false;
  details.querySelector('summary').textContent='Ikusi eredu osoa';
  details.querySelector('p:last-child').hidden=true;
 });
 return {examples,pages,byId,target,panel,reference};
}
