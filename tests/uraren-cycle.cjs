const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
let checks=0;function check(name,value){assert.ok(value,name);checks++;console.log('PASS '+name)}
const root=path.join(__dirname,'..'),window={},store=new Map(),elements=new Map();
let clock=Date.UTC(2026,10,29,10);class Clock extends Date{static now(){return clock}}
vm.runInNewContext(fs.readFileSync(path.join(root,'bidea/data.js'),'utf8'),{window});
window.HBData={keyFor:k=>k,isRemote:()=>false};window.HBLearningSelection=require('../learning-selection.js');
const document={readyState:'complete',body:{dataset:{},appendChild(e){elements.set(e.id,e)}},documentElement:{classList:{add(){},remove(){}}},addEventListener(){},getElementById:id=>elements.get(id),createElement:()=>({hidden:false,dataset:{},innerHTML:'',setAttribute(){},focus(){},querySelector(){return null}}),querySelector:()=>null,querySelectorAll:()=>[]};
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
function load(){vm.runInNewContext(fs.readFileSync(path.join(root,'bidea/bidea.js'),'utf8'),{window,globalThis:window,document,localStorage,location:{search:''},URLSearchParams,Date:Clock})}
const html=()=>elements.get('bd-player')?.innerHTML||'';
load();let api=window.HBBidea;api.setLevel('b1b2',false);api._state().episodes={'HB-EP-CAUSE-01':{visitedAt:clock,treasure:'auzolana'}};
api.startEpisode(2);api.chooseCausePlan('key');check('choice rejected outside its scene',!api._player().choice);
api.begin();api.chooseCausePlan('unknown');check('unlisted choice rejected',!api._player().choice);
api.chooseCausePlan('key');check('choice has an immediate story consequence',html().includes('Giltzan errotaren ikurra aurkitu duzu')&&api._state().episodeDraft.choice==='key');
api.askQuit();load();api=window.HBBidea;api.startEpisode(2);check('narrative choice survives pause and fresh runtime',api._player().choice==='key'&&html().includes('aria-pressed="true"'));
function completeEpisode(){let guard=0;while(api._player()?.phase!=='altxorra'&&guard++<80){const p=api._player();if(p.phase==='gogoratu'||p.phase==='intro'){api.begin();continue}const it=p.queue[p.pos].item;if(it.t==='write')api.typed(it.model);else if(it.t==='mc'||it.t==='chips')api.sel(it.a[0]);else if(it.t==='gap')api.typed(it.a[0]);else throw Error('Unexpected fixture type '+it.t);api.check();if(api._player().state.checked)api.next()}assert.equal(api._player().phase,'altxorra');api.finishEpisode();api.close(true)}
completeEpisode();check('choice stored with existing episode completion',api._state().episodes['HB-EP-CAUSE-02'].choice==='key');
api.startEpisode(3);api.begin();check('next scene recalls the chosen action',html().includes('Aukeratu duzun ikurrari esker'));
api.close(true);delete api._state().episodeDraft;
api.startEpisode(2);api.begin();api.chooseCausePlan('ask');completeEpisode();
api.startEpisode(3);api.begin();check('alternative choice produces its own consequence',html().includes('Lurri galdetu diozunez'));
api.begin();const p=api._player(),first=p.queue[0].item;api.sel(first.ch.find(x=>!first.a.includes(x)));api.check();
check('causal error gives relation-specific feedback',html().includes('arrazoia')&&p.state.tries===1&&!p.state.checked);
api.close(true);delete api._state().episodeDraft;
for(let i=1;i<5;i++)api._state().episodes['HB-EP-CAUSE-0'+i]={visitedAt:clock,treasure:'fixture'};
api.startEpisode(5);api.begin();api.begin();const final=api._player(),idx=final.queue.findIndex(e=>e.item.id==='HB-URAREN-TRANSFER-01');
check('new recipient and source context are part of the actual final episode',idx>=0&&final.queue.length===9);
final.pos=idx;final.state={sel:null,typed:'',tiles:[],picked:[],wrongSel:[],tries:0,checked:false,hintOn:false,hintUsed:false};
api.typed('Berogailua hondatu da.');api.check();check('incomplete transfer invites one rewrite',final.state.writeRetry&&!final.state.checked);
api.typed('Irakurgela itxita dago gaur. Bihar etor zaitezke.');api.check();
check('written transfer remains unverified and provides self-review',final.state.checked&&final.state.neutral&&html().includes('Konparatu eta berrikusi')&&html().includes('Eredu bat ikusi'));
const row=api._state().recognitionEvidence['HB-URAREN-TRANSFER-01'];
check('transfer evidence retains provenance without text or mastery',row.result==='unverified'&&row.autonomousProduction===null&&row.contentVersion==='HB-URAREN-CYCLE/1'&&!JSON.stringify(row).includes('Irakurgela'));
api.next();api.typed(final.queue[final.pos].item.model);api.check();api.next();api.finishEpisode();api.close(true);
check('nothing is due before an actual delayed interval',!api.dueRecallHtml().includes('HBBidea.startDueRecall'));
const anchor=api._state().episodes['HB-EP-CAUSE-05'].cycleStartedAt;
clock+=86400000;check('delayed task appears in Gaur after a day',api.dueRecallHtml().includes('beste egoera batzuetan'));
api.startDueRecall();check('delayed practice uses another situation and includes writing',api._player().queue.length===3&&api._player().queue.every(e=>e.item.cycle)&&api._player().queue.some(e=>e.item.context?.includes('Kirol-zelaia')));
const stateBefore=api._state().xp;
api.sel(api._player().queue[0].item.a[0]);api.check();api.next();api.showHint();api.sel(api._player().queue[1].item.a[0]);api.check();api.next();api.typed('Partida atzeratu dute, zelaia urpean dagoelako. Data berria ez dakigu.');api.check();api.next();
let review=api._state().episodes['HB-EP-CAUSE-05'].cycleReview;
check('assisted recall repeats after a day instead of inflating autonomy',review.nextAt===clock+86400000&&review.round===1&&api._state().xp===stateBefore);
check('delayed written result never becomes mastery',api._state().recognitionEvidence['HB-URAREN-DELAY-A-WRITE'].result==='unverified');
api.close(true);load();api=window.HBBidea;check('schedule survives a fresh runtime and early replay cannot advance it',!api.dueRecallHtml().includes('beste egoera batzuetan')&&api._state().episodes['HB-EP-CAUSE-05'].cycleStartedAt===anchor);
clock+=86400000;api.startDueRecall();check('next recovery uses the other context',api._player().queue[0].item.id==='HB-URAREN-DELAY-B-CAUSE');
for(let i=0;i<3;i++){const it=api._player().queue[i].item;if(it.t==='write')api.typed('Gaur ez dago bisitarik, argindarra eten delako. Sarrera beste egun batean erabil dezakezu.');else api.sel(it.a[0]);api.check();api.next()}
review=api._state().episodes['HB-EP-CAUSE-05'].cycleReview;
check('unassisted recognition extends only the practice schedule',review.nextAt===clock+7*86400000&&api._state().recognitionEvidence['HB-URAREN-DELAY-B-WRITE'].autonomousProduction===null);
api.close(true);api.setLevel('a1a2',false);clock+=30*86400000;
check('advanced recovery does not enter the initial route',!api.dueRecallHtml().includes('beste egoera batzuetan'));
console.log(checks+' checks passed (Uraren cycle)');

