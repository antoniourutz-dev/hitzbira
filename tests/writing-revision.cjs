const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');let count=0;
function check(name,fn){fn();count++;console.log('PASS '+name)}
const window={},store=new Map(),elements=new Map(),handlers={};let owner='qa-a',activity=0,focus=null,feedbackScrolls=0;
const field={focus(){focus='editor'},scrollIntoView(){}},nextButton={focus(){focus='continue'}};
function element(){return {hidden:false,dataset:{},innerHTML:'',setAttribute(){},focus(){focus='dialog'},querySelector(q){if(q==='#bd-in:not([disabled]), #bd-wr:not([disabled])')return this.innerHTML.includes('id="bd-wr"')?field:null;if(q==='[data-focus]:not([disabled])')return this.innerHTML.includes('id="bd-wr"')?field:nextButton;return null}}}
const document={readyState:'complete',activeElement:null,body:{dataset:{},appendChild:e=>elements.set(e.id,e)},documentElement:{dataset:{},classList:{add(){},remove(){}}},addEventListener:(k,f)=>handlers[k]=f,createElement:element,getElementById:id=>id==='bd-wr'?(elements.get('bd-player')?.innerHTML.includes('id="bd-wr"')?field:null):elements.get(id),querySelector:q=>q==='#bd-player .bd-write-review'?{scrollIntoView(){feedbackScrolls++}}:null,querySelectorAll:()=>[]};
const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
vm.runInNewContext(read('bidea/data.js'),{window});
window.HBData={keyFor:k=>k+'::'+owner,isRemote:()=>true,saveBidea(){},activity(){activity++}};
const load=()=>vm.runInNewContext(read('bidea/bidea.js'),{window,document,localStorage,location:{search:''},URLSearchParams});
load();let api=window.HBBidea;api.setLevel('b1b2',false);api.startEpisode();api.begin();api.begin();let player=api._player();player.pos=player.queue.length-1;
const original='Herrian ur gutxi dago. Izan ere, <img src=x onerror=alert(1)>.';api.typed(original);api.check();
check('unknown writing is neutral and offers an optional revision',()=>{assert.equal(player.state.writeAssessment.status,'unverified');assert.equal(player.state.checked,true);assert.equal(player.state.neutral,true);assert.ok(elements.get('bd-player').innerHTML.includes('Erantzuna berridatzi'))});
check('completed writing shows the learner text and proposal without a duplicate disabled editor',()=>{const html=elements.get('bd-player').innerHTML;assert.ok(html.includes('Zure erantzuna eta proposamena'));assert.ok(html.includes('Eredu bat:'));assert.ok(!html.includes('id="bd-wr"'))});
check('learner HTML is escaped in the comparison',()=>{const html=elements.get('bd-player').innerHTML;assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));assert.ok(!html.includes('<img src=x'))});
check('completed writing moves focus to the available continuation',()=>assert.equal(focus,'continue'));
check('submitting writing brings its feedback into view',()=>assert.equal(feedbackScrolls,1));
const xp=player.xp,first=player.first,position=player.pos,initialQueue=JSON.stringify(player.queue);
const progressValue=()=>elements.get('bd-player').innerHTML.match(/aria-label="Atalaren aurrerapena"[^>]*aria-valuenow="(\d+)"/)[1],beforeRewrite=progressValue();
check('revision keeps text, position and queue and is marked as assisted',()=>{assert.equal(api.reviseWriting(),true);assert.equal(player.state.typed,original);assert.equal(player.state.writeOriginal,original);assert.equal(player.state.hintUsed,true);assert.equal(player.state.checked,false);assert.equal(player.pos,position);assert.equal(JSON.stringify(player.queue),initialQueue);assert.equal(focus,'editor')});
check('optional rewriting does not move the already reached progress backwards',()=>assert.equal(progressValue(),beforeRewrite));
const revised='Herrira ez da urik iristen. Izan ere, iturburuko hodia hautsi da.';api.typed(revised);api.check();
check('revision does not grant points, a first-try success or a duplicate answered-activity event',()=>{assert.equal(player.xp,xp);assert.equal(player.first,first);assert.equal(activity,1);assert.equal(player.state.neutral,true)});
check('the first submitted version remains accessible after a later version',()=>{const html=elements.get('bd-player').innerHTML;assert.ok(html.includes('Lehen erantzuna ikusi'));assert.equal(player.state.writeOriginal,original);assert.equal(player.state.typed,revised)});
api.askQuit();load();api=window.HBBidea;api.startEpisode();player=api._player();
check('reloading retains first version, revised text, result and assistance',()=>{assert.equal(player.state.writeOriginal,original);assert.equal(player.state.typed,revised);assert.equal(player.state.checked,true);assert.equal(player.state.hintUsed,true)});
let prevented=false;handlers.keydown({key:'Enter',target:{tagName:'SUMMARY',closest:()=>null},preventDefault(){prevented=true}});
check('Enter on the original-version disclosure does not advance the activity',()=>{assert.equal(prevented,false);assert.equal(player.pos,position)});
api.reviseWriting();
check('revision cannot be called again while an answer is still being edited',()=>assert.equal(api.reviseWriting(),false));
api.typed('Ez dago urik herrian. Izan ere, hodia buxatu da.');api.check();owner='qa-b';
check('another identity cannot reopen the previous learner answer',()=>{assert.equal(api.reviseWriting(),false);assert.equal(api._player(),null)});
// Keep an existing bounded grammatical repair and its error-count contract intact.
owner='qa-c';api.setLevel('a1a2',false);const state=api._state();state.episodes={};for(let n=1;n<=5;n++)state.episodes['HB-EP-FOREST-0'+n]={treasure:'fixture'};api.chooseForestMission(2);api.startEpisode();api.begin();api.begin();player=api._player();player.pos=player.queue.length-1;
api.typed('Ni aterpera joan dut.');api.check();const errors=state.episodeErrorMemory.nor.errors;
check('known auxiliary contrast still requests one guided repair before exposing the proposal',()=>{assert.equal(player.state.writeRetry,true);assert.equal(player.state.checked,false);assert.ok(!elements.get('bd-player').innerHTML.includes('bd-writing-comparison'))});
api.typed('Ni aterpera joan naiz.');api.check();api.reviseWriting();api.typed('Ni aterpera joan naiz.');api.check();
check('optional rewriting cannot duplicate the same grammatical difficulty',()=>{assert.equal(state.episodeErrorMemory.nor.errors,errors);assert.equal(player.state.neutral,true)});
const modal=elements.get('bd-player'),prompt={},firstButton={focus(){focus='first'}},lastButton={focus(){focus='last'}};
modal.querySelectorAll=()=>[firstButton,lastButton];modal.contains=x=>[prompt,firstButton,lastButton].includes(x);
function tabFrom(active,shiftKey=false){document.activeElement=active;let prevented=false;handlers.keydown({key:'Tab',shiftKey,target:active,preventDefault(){prevented=true}});return prevented}
check('Tab from a focused question preserves natural navigation within the dialogue',()=>assert.equal(tabFrom(prompt),false));
check('Shift Tab at the first control stays inside the dialogue',()=>{assert.equal(tabFrom(firstButton,true),true);assert.equal(focus,'last')});
check('Tab at the final control wraps to the first',()=>{assert.equal(tabFrom(lastButton),true);assert.equal(focus,'first')});
check('outside focus is recovered by the open dialogue',()=>{assert.equal(tabFrom({}),true);assert.equal(focus,'first')});
console.log(count+' writing revision checks passed');
