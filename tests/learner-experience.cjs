const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),source=p=>fs.readFileSync(path.join(root,p),'utf8');let n=0;
function check(name,fn){fn();n++;console.log('PASS '+name)}
const window={},store=new Map(),elements=new Map(),handlers={};
const document={readyState:'complete',activeElement:null,documentElement:{dataset:{},classList:{add(){},remove(){}}},body:{dataset:{},appendChild:e=>elements.set(e.id,e)},addEventListener:(k,f)=>handlers[k]=f,getElementById:id=>elements.get(id)||null,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({hidden:false,dataset:{},innerHTML:'',setAttribute(){},focus(){},querySelector(){return null}})};
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
vm.runInNewContext(source('bidea/data.js'),{window});window.HBData={keyFor:k=>k,isRemote:()=>false};
const load=()=>vm.runInNewContext(source('bidea/bidea.js'),{window,document,localStorage,location:{search:''},URLSearchParams});
load();let api=window.HBBidea;api.setLevel('a1a2',false);api.startEpisode();
check('first preparation previews the actual final task instead of an empty-review message',()=>{const html=elements.get('bd-player').innerHTML,goal=api._player().L.items.find(i=>i.t==='write').instr;assert.ok(html.includes(goal));assert.ok(!html.includes('Oraingoz ez dago'));assert.ok(html.includes('bd-session-plan'))});
check('reading options are available from the preparation before answering',()=>assert.ok(elements.get('bd-player').innerHTML.includes('Irakurtzeko aukerak')));
const before=JSON.stringify(api._state());
check('reading preference does not alter learning state or activity evidence',()=>{assert.equal(api.setReadingSize('larger'),true);assert.equal(document.documentElement.dataset.hbReading,'larger');assert.equal(JSON.stringify(api._state()),before)});
check('unknown display preference is rejected',()=>{assert.equal(api.setReadingSize('bad-value'),false);assert.equal(document.documentElement.dataset.hbReading,'larger')});
api.askQuit();load();api=window.HBBidea;api.startEpisode();
check('reading preference survives an application reload',()=>assert.equal(document.documentElement.dataset.hbReading,'larger'));
api.begin();api.begin();const player=api._player();player.pos=player.queue.length-1;player.state={typed:'',checked:false,sel:null,tiles:[],picked:[],wrongSel:[]};api.typed('Nire esaldia hemen dago.');const text=player.state.typed;
api.toggleHelp();api.toggleSound();api.setReadingSize('large');
check('changing help, sound or size retains the current written draft and queue position',()=>{assert.equal(api._player(),player);assert.equal(player.state.typed,text);assert.equal(player.pos,player.queue.length-1)});
let prevented=false,focused=false;const summary={focus(){focused=true}},options={open:true,querySelector:()=>summary};
handlers.keydown({key:'Enter',target:{tagName:'SELECT',closest:()=>options},preventDefault(){prevented=true}});
check('Enter in display controls is not intercepted as answering or continuing',()=>{assert.equal(prevented,false);assert.equal(player.state.checked,false)});
handlers.keydown({key:'Escape',target:{tagName:'SELECT',closest:()=>options},preventDefault(){}});
check('Escape first closes the reading options and returns focus',()=>{assert.equal(options.open,false);assert.equal(focused,true);assert.equal(api._player(),player)});
api.askQuit();api.startEpisode();
check('pausing after changing preferences restores the written text',()=>assert.equal(api._player().state.typed,text));
api.close(true);const state=api._state();state.episodes={};
for(const family of ['FOREST','SHELTER','MIRROR'])for(let i=1;i<=5;i++)state.episodes['HB-EP-'+family+'-0'+i]={treasure:'fixture'};
let previews=0;for(let mission=1;mission<=3;mission++){delete state.forestDraft;api.chooseForestMission(mission);for(let episode=1;episode<=5;episode++){delete state.forestDraft;api.startEpisode(episode);const p=api._player(),goal=p.L.items.find(i=>i.t==='write').instr;assert.ok(elements.get('bd-player').innerHTML.includes(goal));previews++;api.close(true)}}
check('all fifteen forest episodes preview their own existing writing task',()=>assert.equal(previews,15));
delete state.forestDraft;api.setLevel('b1b2',false);for(let i=1;i<=5;i++)state.episodes['HB-EP-CAUSE-0'+i]={treasure:'fixture'};
for(let episode=1;episode<=5;episode++){delete state.episodeDraft;api.startEpisode(episode);const p=api._player();assert.ok(elements.get('bd-player').innerHTML.includes(p.L.items.find(i=>i.t==='write').instr));api.close(true)}
check('all five water episodes preview their own existing writing task',()=>assert.ok(true));
const originalXp=state.xp;delete state.episodeDraft;state.episodeErrorMemory={nor:{errors:1,dueAt:0,at:Date.now()}};api.startEpisode(1);
check('real due recall remains available and preview does not grant XP',()=>{assert.ok(api._player().recall.length>0);assert.ok(elements.get('bd-player').innerHTML.includes('Zer gogoratzen duzu?'));assert.equal(state.xp,originalXp)});
console.log(n+' learner experience checks passed');
