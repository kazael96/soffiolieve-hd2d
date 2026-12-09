'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),test=require('node:test'),assert=require('node:assert/strict');
const repo=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(repo,'src',f),'utf8'),drain=()=>new Promise(setImmediate);
function host({deferredPrepare=false}={}){
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup(),timers=new Map(),events=[],listeners={};let now=0,n=0,resolvePrepare,resolveTail,blocked=false;
 c.performance={now:()=>now};c.setTimeout=(fn,ms)=>({fn,ms});c.clearTimeout=()=>{};c.Image=class{constructor(){this.complete=true;this.naturalWidth=16;}};
 c.session={battle:{p1:{active:[{species:{num:500}}]},p2:{active:[{species:{num:500}}]}},double:false,multi:false}; // Native-session policy stub, not mechanics proof.
 c.visualState={p1:{},p2:{}};c.partner={name:'Emboar',id:500};c.enemy={name:'Emboar',id:500};for(const view of['front','back'])c.ROM_SPRITE_ANIM.cache['500-'+view].image={policyStub:true};
 c.document={hidden:false,addEventListener(type,fn){listeners[type]=fn;}};
 c.GameSpeed={rate:4,now:()=>now,schedule(fn,ms){timers.set(++n,{fn,ms});return n;},cancel(id){timers.delete(id);},flush(){events.push('flush');}};
 const transport={canPresent(){return !blocked;},acknowledge(f,next){events.push(['audioAck',f,next]);},pause(f){events.push(['pause',f]);},resume(f){events.push(['resume',f]);},cancel(){events.push('audioCancel');},finish(){events.push('finish');return new Promise(resolve=>resolveTail=resolve);},status(){return{policyStub:true};}};
 c.AudioEngine={cancelMove(){},async preloadMove(){},beginMove(){events.push('legacyBegin');},preparePresentation:deferredPrepare?()=>new Promise(resolve=>resolvePrepare=resolve):async()=>transport};
 const site=process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site');
 vm.runInContext(fs.readFileSync(path.join(site,'assets/move-fx-data.js'),'utf8'),c,{filename:'assets/move-fx-data.js'});
 vm.runInContext(read('native-visual.js'),c,{filename:'native-visual.js'});
 const game=read('game.js'),startMarker='function acquireTynamo33Render064(',endMarker='\nfunction drawArena(){',start=game.indexOf(startMarker),end=game.indexOf(endMarker,start);assert(start>=0&&end>start);assert.equal(game.indexOf(startMarker,start+startMarker.length),-1,'Unique actual acquisition start');assert.equal(game.indexOf(endMarker,end+endMarker.length),-1,'Unique actual owner/framing end');
 assert(start>=0&&end>start);vm.runInContext(game.slice(start,end),c,{filename:'game-acquisition-owner-framing.js'});
 vm.runInContext(read('battle-presentation.js'),c,{filename:'battle-presentation.js'});
 require('./helpers/bounded-effect-png-protocol064.cjs')(c);
 vm.runInContext(read('move-fx.js'),c,{filename:'move-fx.js'});
 return{c,timers,events,transport,listeners,setNow:v=>now=v,setBlocked:v=>blocked=v,prepareReady:()=>resolvePrepare?.(transport),tailReady:()=>resolveTail?.()};
}
test('production actual MoveFX code holds every500 authored key and completes only after acknowledged final and owned tail',async()=>{
 for(const id of[205,360]){
  const h=host(),M=h.c.MoveFX,pending=M.play(id,'p1',{cryIds:{p1:500,p2:500}});await drain();
  assert.equal(h.timers.size,0);assert(!h.events.includes('legacyBegin'));
  const expected=id===205?[0,11/41*60,25,38,48,60,63,84,60+30/71*66,98,107,116,126]:[0,24/84*60,25,36,48,60,63,88,102,110,119,126];
  const seen=[];for(let i=0;i<expected.length;i++){
   h.setNow((i+1)*10000);const token=M.beginArenaFrame(),frame=token.token.frame;
   M.speciesPose('p1',500);M.speciesPose('p1',500);assert.equal(M.presentationState().clock.value,frame);
   M.markArenaActor('p1',500);M.markArenaActor('p2',500);const ack=M.presentedArenaFrame(token,true);assert(ack);seen.push(ack.frame);
  }
  assert.deepEqual(seen,expected);await drain();assert(M.active);assert.equal(M.presentationState().completing,true);assert.equal(M.beginArenaFrame(),null);
  h.tailReady();await pending;assert.equal(M.active,null);assert.equal(h.events.filter(e=>e==='flush').length,2); // original play cancel + final finish
  assert.deepEqual(h.events.filter(e=>Array.isArray(e)&&e[0]==='audioAck').map(e=>e[1]),expected);
 }
});
test('a suspended action-audio owner holds the real controller and resumes only with a new native draw',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();
 const first=M.beginArenaFrame();M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert.ok(M.presentedArenaFrame(first,true));
 h.setNow(20);const stale=M.beginArenaFrame(),value=M.presentationState().clock.value;h.setBlocked(true);
 assert.equal(M.beginArenaFrame(),null);assert.equal(M.presentationState().paused,true);assert.equal(M.presentedArenaFrame(stale,true),false);
 h.setNow(100000);assert.equal(M.beginArenaFrame(),null);assert.equal(M.presentationState().clock.value,value);assert.equal(h.events.filter(e=>Array.isArray(e)&&e[0]==='pause').length,1);
 h.setBlocked(false);const fresh=M.beginArenaFrame();assert.notEqual(fresh,stale);assert.equal(fresh.token.frame,value);assert.equal(M.presentationState().paused,false);
 assert.equal(M.presentedArenaFrame(stale,true),false);M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert.ok(M.presentedArenaFrame(fresh,true));
 M.cancel();await playing;
});
test('an audio owner cancelled by its interruption watchdog can release the visual hold and finish silently',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();h.setBlocked(true);assert.equal(M.beginArenaFrame(),null);
 // The real bridge watchdog owns cancellation. This transport-level stub
 // models its subsequent canPresent=true; the watchdog itself has21 tests.
 h.setBlocked(false);for(let n=0;n<13;n++){h.setNow((n+1)*10000);const frame=M.beginArenaFrame();M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert.ok(M.presentedArenaFrame(frame,true));}
 await drain();h.tailReady();await playing;assert.equal(M.active,null);assert.equal(h.timers.size,0);
});
test('an audio presentation predicate error rejects the action and releases ownership',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();h.transport.canPresent=()=>{throw Error('Owner observation failed');};
 const rejected=assert.rejects(playing,/Owner observation failed/);assert.equal(M.beginArenaFrame(),null);await rejected;assert.equal(M.active,null);assert.ok(h.events.includes('audioCancel'));
});
test('double, multi and non-battle contexts retain the legacy path until physical-slot presentation is verified',async()=>{
 for(const session of[null,{battle:{},double:true},{battle:{},multi:true}]){
  const h=host();h.c.session=session;const playing=h.c.MoveFX.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();
  assert.equal(h.c.MoveFX.presentationState(),null);assert.equal(h.timers.size,1);assert.ok(h.events.includes('legacyBegin'));assert.equal(h.events.filter(e=>Array.isArray(e)&&e[0]==='audioAck').length,0);
  h.c.MoveFX.cancel();await playing;
 }
});
test('altered or hidden visual bodies cannot select a controller that would wait forever for raw-identity draw marks',async()=>{
 for(const flag of['substitute','minimized','hidden','faint']){
  const h=host(),M=h.c.MoveFX;h.c.visualState.p2[flag]=true;let preparations=0;h.c.AudioEngine.preparePresentation=async()=>{preparations++;return h.transport;};
  const playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();assert.equal(M.presentationState(),null,'Unsupported visual body entered protected raw-identity controller');assert.equal(h.timers.size,1);assert.equal(preparations,0);M.cancel();await playing;
 }
});
test('unready or mismatched graphics retain the legacy path before presentation audio preparation',async()=>{
 for(const kind of['unready','graphic','hiddenSide']){
  const h=host(),M=h.c.MoveFX;let preparations=0;h.c.AudioEngine.preparePresentation=async()=>{preparations++;return h.transport;};
  if(kind==='unready')h.c.ROM_SPRITE_ANIM.cache['500-front'].ready=false;if(kind==='graphic')h.c.enemy={name:'Snivy',id:495};
  const playing=M.play(205,'p1',{cryIds:{p1:500,p2:500},hiddenSides:kind==='hiddenSide'?['p2']:[]});await drain();assert.equal(M.presentationState(),null);assert.equal(h.timers.size,1);assert.equal(preparations,0);M.cancel();await playing;
 }
});
test('first500contact controller does not claim nonmirror or disguised-native contexts',async()=>{
 for(const id of[495,571]){
  const h=host(),M=h.c.MoveFX;h.c.session.battle.p2.active[0].species.num=id;
  const playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();assert.equal(M.presentationState(),null);assert.equal(h.timers.size,1);M.cancel();await playing;
 }
});
test('failed/hidden draws do not release audio, and visibility pause invalidates a stale actual MoveFX token',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p2',{cryIds:{p1:500,p2:500}});await drain();const first=M.beginArenaFrame();
 assert.equal(M.presentedArenaFrame(first,false),false);assert.equal(h.events.filter(e=>Array.isArray(e)&&e[0]==='audioAck').length,0);
 h.setNow(100);assert.equal(M.beginArenaFrame().token,first.token);h.c.document.hidden=true;h.listeners.visibilitychange();assert.equal(M.presentedArenaFrame(first,true),false);
 h.setNow(10000);h.c.document.hidden=false;const fresh=M.beginArenaFrame();assert.notEqual(fresh.token,first.token);assert.equal(fresh.token.frame,0);assert.equal(M.presentedArenaFrame(first,true),false);M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert(M.presentedArenaFrame(fresh,true));
 M.cancel();await playing;assert(h.events.includes('audioCancel'));assert.equal(M.active,null);
});
test('cancelled asynchronous audio preparation is discarded before any active move or frame exists',async()=>{
 const h=host({deferredPrepare:true}),M=h.c.MoveFX,pending=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();assert.equal(M.active,null);
 M.cancel();h.prepareReady();await pending;assert.equal(M.active,null);assert(h.events.includes('audioCancel'));assert.equal(h.timers.size,0);
});

test('visual ownership changed during cold audio preparation falls back before acquiring raw draw marks',async()=>{
 const h=host({deferredPrepare:true}),M=h.c.MoveFX,pending=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();
 h.c.visualState.p2.substitute=true;h.prepareReady();await drain();
 assert.equal(M.presentationState(),null);assert.equal(h.timers.size,1);assert(h.events.includes('audioCancel'));assert(h.events.includes('legacyBegin'));
 M.cancel();await pending;
});

test('late audio preparation failures cannot reject a cancelled action or start an obsolete body',async()=>{
 const h=host(),M=h.c.MoveFX;let rejectAudio;h.c.AudioEngine.preparePresentation=()=>new Promise((resolve,reject)=>rejectAudio=reject);
 const pending=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();M.cancel();rejectAudio(Error('Late resource failure'));await pending;
 assert.equal(M.active,null);assert.equal(h.timers.size,0);assert(!h.events.includes('legacyBegin'));
});

test('current audio preparation failures propagate with no active body or timer',async()=>{
 const h=host(),M=h.c.MoveFX;h.c.AudioEngine.preparePresentation=async()=>{throw Error('Resource unavailable');};
 await assert.rejects(M.play(205,'p1',{cryIds:{p1:500,p2:500}}),/Resource unavailable/);assert.equal(M.active,null);assert.equal(h.timers.size,0);
});

test('an eligible action reports a missing presentation module instead of silently dropping required poses',{timeout:5000},async()=>{
 const h=host();vm.runInContext('delete window.BattlePresentation',h.c);
 await assert.rejects(h.c.MoveFX.play(205,'p1',{cryIds:{p1:500,p2:500}}),/presentation clock is unavailable/);
 assert.equal(h.c.MoveFX.active,null);assert.equal(h.timers.size,0);assert(!h.events.includes('legacyBegin'));
});
test('drawArena returning without an actual native visible combatant cannot acknowledge or release audio',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();
 const first=M.beginArenaFrame();assert.equal(M.presentedArenaFrame(first,true),false);
 M.markArenaActor('p1',500);assert.equal(M.presentedArenaFrame(first,true),false);
 M.markArenaActor('p2',495);assert.equal(M.presentedArenaFrame(first,true),false);
 const fresh=M.beginArenaFrame();M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert.equal(M.presentedArenaFrame(first,true),false);assert(M.presentedArenaFrame(fresh,true));
 M.cancel();await playing;
});
test('other moves keep their original timer-based path and do not acquire study ownership',async()=>{
 const h=host(),M=h.c.MoveFX,pending=M.play(1,'p1',{cryIds:{p1:999,p2:999}});await drain();assert.equal(M.presentationState(),null);assert.equal(M.beginArenaFrame(),null);assert(h.events.includes('legacyBegin'));assert.equal(h.timers.size,1);
 [...h.timers.values()][0].fn();await pending;assert.equal(M.active,null);assert(!h.events.includes('finish'));
});
test('exact drawArena wrapper acknowledges success only after all draws, rejects exceptions and invalid presentation state',()=>{
 const text=read('game.js'),start=text.indexOf('function drawArena(){'),end=text.indexOf('\nfunction frame(now){',start),fn=text.slice(start,end);
 for(const failure of['none','throw','hidden','lost','glLost','canvasLost','notReady','battleRecovering','modelsRecovering']){
  const ack=[],events=[],record={},layout={p1:{x:1,y:2,height:3,world:{}},p2:{x:4,y:5,height:6,world:{}}},card={style:{}},c={console,JSON,Math};c.window=c;
  Object.assign(c,{document:{hidden:failure==='hidden'},arena:{width:390,height:490,dataset:{}},ac:{fillRect(){},save(){},translate(){},scale(){},restore(){},isContextLost:()=>failure==='canvasLost'},
   renderer:{ready:failure!=='notReady',contextLost:failure==='lost',battleRecovering:failure==='battleRecovering',modelsRecovering:failure==='modelsRecovering',gl:{isContextLost:()=>failure==='glLost'}},
   MoveFX:{beginArenaFrame(){events.push('begin');return record;},presentedArenaFrame(r,valid){assert.equal(r,record);ack.push(valid);},visualState:()=>({}),drawBackground(){},drawSpecies(){},draw(){}},
   BattleEnvironment:{draw(){events.push('draw');if(failure==='throw')throw Error('Injected draw failure');}},BattleGround:{layout:()=>layout},
   partner:{name:'Emboar'},enemy:{name:'Emboar'},visualState:{p1:{},p2:{}},syncBattleActorFraming(){events.push('framing');},combatant(){events.push('body');},$:()=>card});
  vm.runInNewContext(fn,c);if(failure==='throw')assert.throws(()=>c.drawArena(),/Injected/);else c.drawArena();
  assert.deepEqual(ack,[failure==='none']);if(failure==='none')assert.deepEqual(events,['framing','begin','draw','body','body']);
 }
});
test('real index installs the production clock before MoveFX and keeps the actual owner reader outside its IIFE',()=>{
 const index=read('index.html');assert(index.indexOf('src="battle-presentation.js"')<index.indexOf('src="move-fx.js"'));
 assert.equal((index.match(/src="battle-presentation.js"/g)||[]).length,1);
 assert(!read('move-fx.js').includes('NativePresentationOwnersStudy'));
 const h=host();assert.equal(h.c.BattlePresentationOwners.read().layoutSupported,true);
 h.c.visualState.p2.substitute=true;assert.equal(h.c.BattlePresentationOwners.read().roles.p2.altered,true);
});

test('actual transformed monster marks only successful visible native drawing, not missing or static fallback art',()=>{
 const s=read('game.js'),start=s.indexOf('function monster('),end=s.indexOf('\nfunction drawArena(){',start),fn=s.slice(start,end);
 for(const [native,alpha,back]of[[true,1,true],[true,1,false],[true,0,true],[false,1,true]]){
  const marks=[],c={Math,GEN5:{species:[{en:'Emboar',id:500}]},battleImages:Object.fromEntries(['front','back'].map(side=>['500-'+side,{complete:true,naturalWidth:80,naturalHeight:80}]))};c.window=c;
  c.ROM_SPRITE_ANIM={draw:()=>native,imageBounds:()=>[0,0,80,80]};c.MoveFX={speciesPose:()=>({}),markArenaActor:(...args)=>marks.push(args)};
  const ctx={globalAlpha:alpha,save(){},restore(){},drawImage(){}};vm.runInNewContext(fn,c);c.monster(ctx,'Emboar',0,0,1,back,0,500);
  assert.deepEqual(marks,native&&alpha>0?[[back?'p1':'p2',500]]:[]);
 }
});
for(const method of['acknowledge','pause','resume'])test('owned '+method+' audio bridge error rejects the action and releases the controller',async()=>{
 const h=host(),M=h.c.MoveFX,playing=M.play(205,'p1',{cryIds:{p1:500,p2:500}});await drain();
 const error=Error('Injected bridge '+method);h.transport[method]=()=>{throw error;};const record=M.beginArenaFrame();
 if(method==='acknowledge'){M.markArenaActor('p1',500);M.markArenaActor('p2',500);assert.equal(M.presentedArenaFrame(record,true),false);}
 else if(method==='pause')M.pauseArenaFrame();
 else{M.pauseArenaFrame();h.setNow(1000);assert.equal(M.beginArenaFrame(),null);}
 await assert.rejects(playing,e=>e===error);assert.equal(M.active,null);assert(h.events.includes('audioCancel'));assert.equal(h.timers.size,0);
});

// NEW scoped536 technical regressions. Independent reference is ORIGINAL90a;
// under-test R6/MFX/BP/Audio are always the selected CURRENT proposal.
function excadrillClockHost530(c,read530){
 const events=[],timers=new Map(),listeners={};let now=0,serial=0,deferred=false,prepareResolve,tailResolve,blocked=false;
 c.performance={now:()=>now};c.Image=class{constructor(){this.complete=true;this.naturalWidth=16;}}; // SPL preload only; native images remain real.
 c.setTimeout=(fn,ms)=>({fn,ms});c.clearTimeout=()=>{};c.document.hidden=false;c.document.addEventListener=(name,fn)=>listeners[name]=fn;
 c.GameSpeed={rate:1,now:()=>now,schedule(fn,ms){timers.set(++serial,{fn,ms});return serial;},cancel:id=>timers.delete(id),flush:()=>events.push('flush')};
 const transport={canPresent:()=>!blocked,acknowledge:(f,next)=>events.push(['ack',f,next]),pause:f=>events.push(['pause',f]),resume:f=>events.push(['resume',f]),cancel:()=>events.push('cancelAudio'),finish(){events.push('finish');return new Promise(resolve=>tailResolve=resolve);},status:()=>({declaredUNITTransport:true})};
 c.AudioEngine={cancelMove(){},preloadMove:async()=>{},beginMove:()=>events.push('legacyBegin'),preparePresentation:(audio,options)=>{events.push(['options',JSON.parse(JSON.stringify(options))]);return deferred?new Promise(resolve=>prepareResolve=resolve):Promise.resolve(transport);}};
 require('./helpers/bounded-effect-png-protocol064.cjs')(c);
 for(const name of ['assets/native-audio-bank.js','assets/move-fx-data.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js'])vm.runInContext(read530(name),c,{filename:name});
 const game=read530('game.js'),start=game.indexOf('function acquireTynamo33Render064('),end=game.indexOf('\nfunction drawArena(){',start);assert(start>=0&&end>start);assert.equal(game.indexOf('function acquireTynamo33Render064(',start+1),-1);vm.runInContext(game.slice(start,end),c,{filename:'actual-game-owner-reader530.js'});
 function configure(){c.session={battle:{gameType:'singles',p1:{active:[{species:{num:530}}]},p2:{active:[{species:{num:530}}]}},double:false,multi:false};c.visualState={p1:{},p2:{}};c.partner={id:530,name:'Excadrill'};c.enemy={id:530,name:'Excadrill'};}
 configure();return{events,timers,listeners,transport,configure,setNow:value=>now=value,advance:ms=>now+=ms,setDeferred:value=>deferred=value,ready:()=>prepareResolve?.(transport),finish:()=>tailResolve?.(),setBlocked:value=>blocked=value};
}

async function finishWoobatFixture527(primary,cancel,playing,report=values=>console.error('Woobat UNIT secondary cleanup',values)){
 let first=primary;const secondary=[];
 try{cancel();}catch(value){if(first)secondary.push(value);else first={value};}
 try{if(playing)await playing;}catch(value){if(first)secondary.push(value);else first={value};}
 if(secondary.length)try{report(secondary);}catch{}
 if(first)throw first.value;
}

async function withAuthoredNativeClock064(action){
 const pathA=require('node:path'),CanvasA=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),cryptoA=require('node:crypto'),sourceRootA=pathA.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||pathA.join(__dirname,'../src')),canonicalA=pathA.resolve(__dirname,'../src');
 const sourceFileA=name=>{const selected=pathA.join(sourceRootA,name),canonical=pathA.join(canonicalA,name);return fs.existsSync(selected)?selected:fs.existsSync(canonical)?canonical:pathA.join(process.env.SOFFIOLIEVE_TEST_SITE||pathA.resolve(__dirname,'../_site'),name);},readA=name=>fs.readFileSync(sourceFileA(name),'utf8'),hashA=b=>cryptoA.createHash('sha256').update(b).digest('hex');
 assert.equal(hashA(Buffer.from(require('./helpers/native-rocktomb-four-lineage064.cjs').whole('training-moves.js',readA('training-moves.js')))),'75a6f63a1fb7a20cdde48568a8ef3df2246385b094843b310484fc960c079cf9','Shipped Training unchanged by scoped536');
 assert.equal(hashA(Buffer.from(require('./helpers/native536-four-source-lineage064.cjs').whole('battle-ground.js',readA('battle-ground.js')))),'a4c669c000a34bd7c2d4584b5fc810d29191e6b39bfae48e83db478d4e2cefbb','Shipped Ground unchanged by scoped536');
 const c=require('./helpers/finale-moves-host.cjs').setup({withoutLiepard:true,withoutMinccino:true,withoutEmboar:true,sourceRoot:sourceRootA}),owned=new Set(),banks={},masters=new Map();let primary,result;
 const canvas=(w,h)=>{const q=CanvasA.createCanvas(w,h);owned.add(q);q.getContext('2d').imageSmoothingEnabled=false;return q;};
 const expected={706:{front:['70ded50600b1ce99f846546a5e317d1105c3cf979292f9250aa2963029cc8aa8','cc77a88bbb639578492afa7286ca91993a869017ea0bafbaab0a468f2ce85aba'],back:['f6d2d7b134ba3f39f3449939303570e1a14a7d5b4d24b4e3026d926df781e806','b4c607f59ddcedfa52dd1e867dad563613aeac062ec3770bce0832707db39185']},569:{front:['9997ac04c49619336eae8a8493c7c0481ee9b5ddfd16df6ebfc1146b3e13802f','a65602fde3e57140ee8347548acac1a78f199ca0d7011f9eaede69a17bddc6cb'],back:['d9120e8d189602ad30228e06d623c494320a85772f541e4a6d6a087a265f4551','b1dcc3f7a16bb5a74eba4d7a8c0f38c303e61fc076c2cd9a926546211d383254']}};
 try{
  c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.RuntimeAssets={json(){throw Error('Authored UNIT unexpected JSON fetch');},image(){throw Error('Authored UNIT unexpected image fetch');}};
  vm.runInContext(readA('pokemon-anim.js'),c,{filename:sourceFileA('pokemon-anim.js')});const R=c.ROM_SPRITE_ANIM;
  for(const graphic of [706,569])for(const view of ['front','back']){const raw=fs.readFileSync(sourceFileA('assets/animated/'+graphic+'-'+view+'.json')),png=fs.readFileSync(sourceFileA('assets/animated/'+graphic+'-'+view+'.png'));assert.equal(hashA(raw),expected[graphic][view][0]);assert.equal(hashA(png),expected[graphic][view][1]);const data=JSON.parse(raw),image=await CanvasA.loadImage(png),bounds=Array.from(R.bounds(data,0));R.cache[graphic+'-'+view]=banks[graphic+'-'+view]={ready:true,pending:false,data,image,bounds,groundBounds:bounds.slice(),bytes:raw.length*2+image.width*image.height*4,used:0};}
  function draw(graphic,view,pose){const key=graphic+'-'+view;let q=masters.get(key);if(!q){q=canvas(192,192);masters.set(key,q);}const ctx=q.getContext('2d');ctx.clearRect(0,0,192,192);assert.equal(R.draw(ctx,graphic,view==='back',96,150,(banks[key].bounds[3]-banks[key].bounds[1])/80,0,false,pose),true);const RGBA=Buffer.from(ctx.getImageData(0,0,192,192).data);for(let i=0;i<192;i++)for(const p of [i,191*192+i,i*192,i*192+191])assert.equal(RGBA[p*4+3],0,'Fixed inherited192 UNIT padding crop');return{RGBA};}
  const clock=excadrillClockHost530(c,readA);function configure(graphic=706){const species=graphic===706?586:graphic;c.session={battle:{gameType:'singles',p1:{active:[{species:{num:species}}]},p2:{active:[{species:{num:species}}]}},double:false,multi:false};c.visualState={p1:{},p2:{}};c.partner={id:graphic,name:graphic===706?'Sawsbuck':'Garbodor'};c.enemy={id:graphic,name:graphic===706?'Sawsbuck':'Garbodor'};}configure();
  result=await action({c,R,banks,draw,readA,hashA,...clock,configure});
 }catch(value){primary={value};}finally{
  try{const R=c.ROM_SPRITE_ANIM;if(R){for(const key of Object.keys(R.cache))delete R.cache[key];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});assert.equal(R.cacheStats().layers.entries,0);}}catch(value){if(!primary)primary={value};}
  for(const q of owned)try{q.width=1;q.height=1;assert.equal(q.width,1);assert.equal(q.height,1);}catch(value){if(!primary)primary={value};}owned.clear();masters.clear();for(const key of Object.keys(banks))delete banks[key];
 }if(primary)throw primary.value;return result;
}
function authoredKeys064(p,audio=[]){return [...new Set([0,.115,.23,.74,.87,1].map(t=>t*p.frames).concat(p.impact,...audio.map(e=>e.start)))].sort((a,b)=>a-b);}


async function withGameOrderNativeClock536(action){
 const pathA=require('node:path'),CanvasA=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),cryptoA=require('node:crypto'),sourceRootA=pathA.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||pathA.join(__dirname,'../src')),canonicalA=pathA.resolve(__dirname,'../src');
 const sourceFileA=name=>{const selected=pathA.join(sourceRootA,name),canonical=pathA.join(canonicalA,name);return fs.existsSync(selected)?selected:fs.existsSync(canonical)?canonical:pathA.join(process.env.SOFFIOLIEVE_TEST_SITE||pathA.resolve(__dirname,'../_site'),name);},readA=name=>fs.readFileSync(sourceFileA(name),'utf8'),hashA=b=>cryptoA.createHash('sha256').update(b).digest('hex');
 assert.equal(hashA(Buffer.from(require('./helpers/native-rocktomb-four-lineage064.cjs').whole('training-moves.js',readA('training-moves.js')))),'75a6f63a1fb7a20cdde48568a8ef3df2246385b094843b310484fc960c079cf9','Shipped Training unchanged by scoped536');
 assert.equal(hashA(Buffer.from(require('./helpers/native536-four-source-lineage064.cjs').whole('battle-ground.js',readA('battle-ground.js')))),'a4c669c000a34bd7c2d4584b5fc810d29191e6b39bfae48e83db478d4e2cefbb','Shipped Ground unchanged by scoped536');
 const c=require('./helpers/finale-moves-host.cjs').setup({withoutLiepard:true,withoutMinccino:true,withoutEmboar:true,sourceRoot:sourceRootA}),owned=new Set(),banks={},masters=new Map();let primary,result;
 const canvas=(w,h)=>{const q=CanvasA.createCanvas(w,h);owned.add(q);q.getContext('2d').imageSmoothingEnabled=false;return q;};
 const expected={706:{front:['70ded50600b1ce99f846546a5e317d1105c3cf979292f9250aa2963029cc8aa8','cc77a88bbb639578492afa7286ca91993a869017ea0bafbaab0a468f2ce85aba'],back:['f6d2d7b134ba3f39f3449939303570e1a14a7d5b4d24b4e3026d926df781e806','b4c607f59ddcedfa52dd1e867dad563613aeac062ec3770bce0832707db39185']},569:{front:['9997ac04c49619336eae8a8493c7c0481ee9b5ddfd16df6ebfc1146b3e13802f','a65602fde3e57140ee8347548acac1a78f199ca0d7011f9eaede69a17bddc6cb'],back:['d9120e8d189602ad30228e06d623c494320a85772f541e4a6d6a087a265f4551','b1dcc3f7a16bb5a74eba4d7a8c0f38c303e61fc076c2cd9a926546211d383254']}};
 try{
  c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.RuntimeAssets={json(){throw Error('Authored UNIT unexpected JSON fetch');},image(){throw Error('Authored UNIT unexpected image fetch');}};
  assert.equal(c.ROM_SPRITE_ANIM,undefined,'Original Game-order UNIT must begin before R6');const clock=excadrillClockHost530(c,readA),originalMFX=c.MoveFX;assert(originalMFX);assert.equal(c.ROM_SPRITE_ANIM,undefined,'MFX must actually initialize before R6');
  vm.runInContext(readA('pokemon-anim.js'),c,{filename:sourceFileA('pokemon-anim.js')});const R=c.ROM_SPRITE_ANIM;assert.strictEqual(c.MoveFX,originalMFX,'No MFX reload after original R6 initialization');
  for(const graphic of [706,569])for(const view of ['front','back']){const raw=fs.readFileSync(sourceFileA('assets/animated/'+graphic+'-'+view+'.json')),png=fs.readFileSync(sourceFileA('assets/animated/'+graphic+'-'+view+'.png'));assert.equal(hashA(raw),expected[graphic][view][0]);assert.equal(hashA(png),expected[graphic][view][1]);const data=JSON.parse(raw),image=await CanvasA.loadImage(png),bounds=Array.from(R.bounds(data,0));R.cache[graphic+'-'+view]=banks[graphic+'-'+view]={ready:true,pending:false,data,image,bounds,groundBounds:bounds.slice(),bytes:raw.length*2+image.width*image.height*4,used:0};}
  function draw(graphic,view,pose){const key=graphic+'-'+view;let q=masters.get(key);if(!q){q=canvas(192,192);masters.set(key,q);}const ctx=q.getContext('2d');ctx.clearRect(0,0,192,192);assert.equal(R.draw(ctx,graphic,view==='back',96,150,(banks[key].bounds[3]-banks[key].bounds[1])/80,0,false,pose),true);const RGBA=Buffer.from(ctx.getImageData(0,0,192,192).data);for(let i=0;i<192;i++)for(const p of [i,191*192+i,i*192,i*192+191])assert.equal(RGBA[p*4+3],0,'Fixed inherited192 UNIT padding crop');return{RGBA};}
  function configure(graphic=706){const species=graphic===706?586:graphic;c.session={battle:{gameType:'singles',p1:{active:[{species:{num:species}}]},p2:{active:[{species:{num:species}}]}},double:false,multi:false};c.visualState={p1:{},p2:{}};c.partner={id:graphic,name:graphic===706?'Sawsbuck':'Garbodor'};c.enemy={id:graphic,name:graphic===706?'Sawsbuck':'Garbodor'};}configure();
  result=await action({c,R,banks,draw,readA,hashA,...clock,configure});
 }catch(value){primary={value};}finally{
  try{const R=c.ROM_SPRITE_ANIM;if(R){for(const key of Object.keys(R.cache))delete R.cache[key];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});assert.equal(R.cacheStats().layers.entries,0);}}catch(value){if(!primary)primary={value};}
  for(const q of owned)try{q.width=1;q.height=1;assert.equal(q.width,1);assert.equal(q.height,1);}catch(value){if(!primary)primary={value};}owned.clear();masters.clear();for(const key of Object.keys(banks))delete banks[key];
 }if(primary)throw primary.value;return result;
}

async function withNativeCycle536(action,{moduleOrder='game'}={}){
 assert(['game','r6-first'].includes(moduleOrder));return (moduleOrder==='game'?withGameOrderNativeClock536:withAuthoredNativeClock064)(async h=>{
  const c=h.c,R=h.R,path536=require('node:path'),Canvas536=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),sourceRoot536=path536.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path536.join(__dirname,'../src')),site536=process.env.SOFFIOLIEVE_TEST_SITE||path536.resolve(__dirname,'../_site'),owned=new Set(),masters=new Map(),native={},referenceState={p1:{},p2:{}};let first,result,playing=null;
  const canvas=(w,h)=>{const a=Canvas536.createCanvas(w,h);owned.add(a);a.getContext('2d').imageSmoothingEnabled=false;return a;};
  const file=name=>fs.existsSync(path536.join(sourceRoot536,name))?path536.join(sourceRoot536,name):path536.join(site536,name),referenceSource=fs.readFileSync(path536.join(__dirname,'fixtures/native536-original-r6064.js'));
  assert.equal(h.hashA(referenceSource),'90a46066f3b5beb5d67fcb9c219e1589287f28df0a2c4174bff3f3ad0c0018af');
  const n={document:{createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}},RuntimeAssets:{json(){throw Error('536 reference implicit JSON');},image(){throw Error('536 reference implicit PNG');}}};n.window=n;vm.createContext(n);vm.runInContext(referenceSource.toString('utf8'),n,{filename:path536.join(__dirname,'fixtures/native536-original-r6064.js')});const N=n.ROM_SPRITE_ANIM;
  const expected={front:['dc6461331f3e8c068300b310d66f516ad062e8560c685cd252cae4d76fd8b4ed','c6fbcd67b9c5eed52b836e995947ee90613235708eebce0f432267e494e76bd0'],back:['a36c01b4c2877570bae3805bda96aa0a019ff0eef07d54dad30f772bfd282c7e','b1d5fd33203bf1c2c6ac0c16207e478d4049ecf169b1b418805cd7c9193a3c17']};
  try{
   for(const view of ['front','back']){const raw=fs.readFileSync(file('assets/animated/536-'+view+'.json')),png=fs.readFileSync(file('assets/animated/536-'+view+'.png'));assert.equal(h.hashA(raw),expected[view][0]);assert.equal(h.hashA(png),expected[view][1]);const data=JSON.parse(raw),image=await Canvas536.loadImage(png),bounds=Array.from(R.bounds(data,0));native[view]={raw,data,image,bounds};R.cache['536-'+view]={ready:true,pending:false,data,image,bounds,groundBounds:bounds.slice(),bytes:raw.length*2+image.width*image.height*4,used:0};N.cache['536-'+view]={ready:true,pending:false,data:JSON.parse(raw),image,bounds:bounds.slice(),groundBounds:bounds.slice(),bytes:raw.length*2+image.width*image.height*4,used:0};}
   vm.runInContext(h.readA('battle-ground.js'),c,{filename:'actual-shipped-ground536.js'});
   const game=h.readA('game.js'),lines=game.split(/\r?\n/),monster=lines.filter(s=>s.startsWith('function monster(')),combatant=lines.filter(s=>s.startsWith('function combatant('));assert.equal(monster.length,1);assert.equal(combatant.length,1);
   vm.runInContext(monster[0],c,{filename:'original-game-monster536.js'});vm.runInContext(combatant[0],c,{filename:'original-game-combatant536.js'});
   let monsterReference=monster[0];const referenceOps=[];function refEdit(before,after){assert.equal(monsterReference.split(before).length-1,1);monsterReference=monsterReference.replace(before,after);referenceOps.push({before,after});}
   refEdit('function monster(','function nativeReferenceMonster536(');refEdit("window.ROM_SPRITE_ANIM?.draw(c,id,back,x,y,size,tick,true,drawPose)",'nativeReference536.draw(c,id,back,x,y,size,tick,true)');refEdit("if(c.globalAlpha>0)window.MoveFX?.markArenaActor(back?'p1':'p2',id);return;",'return;');let restoredMonster=monsterReference;for(const op of referenceOps.slice().reverse()){assert.equal(restoredMonster.split(op.after).length-1,1);restoredMonster=restoredMonster.replace(op.after,op.before);}assert.equal(restoredMonster,monster[0]);c.nativeReference536=N;vm.runInContext(monsterReference,c,{filename:'native-reference-original-monster536.js'});
   const before="pose=nativeDescriptor?.body||window.MoveFX?.pose(side)||{x:0,y:0,alpha:1,scale:1};if(state.idleClock",after="pose={...(nativeDescriptor?.body||window.MoveFX?.pose(side)||{x:0,y:0,alpha:1,scale:1}),pauseAnimation:false};if(state.idleClock";
   assert.equal(combatant[0].split(before).length-1,1);const referenceCombatant=combatant[0].replace('function combatant(','function referenceCombatant536(').replace(before,after).replaceAll('monster(','nativeReferenceMonster536(');let inverse=referenceCombatant.replace('function referenceCombatant536(','function combatant(').replace(after,before).replaceAll('nativeReferenceMonster536(','monster(');assert.equal(inverse,combatant[0]);vm.runInContext(referenceCombatant,c,{filename:'native-reference-original-combatant536.js'});
   c.arena={width:390,height:490};c.battleImages={};c.spriteEffectBuffers={};
   function configure(actor=536,target=536){c.session={battle:{gameType:'singles',p1:{active:[{species:{num:actor===706?586:actor}}]},p2:{active:[{species:{num:target===706?586:target}}]}},double:false,multi:false};c.visualState={p1:{},p2:{}};referenceState.p1={};referenceState.p2={};const names={536:'Palpitoad',706:'Sawsbuck',569:'Garbodor'};c.partner={id:actor,name:names[actor]};c.enemy={id:target,name:names[target]};}
   function show(side,reference=false){const back=side==='p1',mon=back?c.partner:c.enemy,id=mon.id,bank=R.cache[id+'-'+(back?'back':'front')],key=side+'/'+reference;let master=masters.get(key);if(!master){master=canvas(128,128);masters.set(key,master);}const ctx=master.getContext('2d');ctx.clearRect(0,0,128,128);const actual=c.visualState;if(reference)c.visualState=referenceState;try{(reference?c.referenceCombatant536:c.combatant)(ctx,mon.name,64,100,(bank.bounds[3]-bank.bounds[1])/80,back,side,null,mon);}finally{c.visualState=actual;}const RGBA=Buffer.from(ctx.getImageData(0,0,128,128).data),state=(reference?referenceState:actual)[side];if(id===536)for(let i=0;i<128;i++)for(const px of [i,127*128+i,i*128,i*128+127])assert.equal(RGBA[px*4+3],0,'Fixed original128 registration cropped native536 paint');return{RGBA,tick:state.idleClock,receipt:reference?null:R.nativeCycleReceipt536?.(ctx),ctx};}
   function play(id=56,side='p1',extra={}){const state={};playing=c.MoveFX.play(id,side,{cryIds:{p1:c.partner.id,p2:c.enemy.id},...extra});playing.then(value=>state.done={value},value=>state.failed={value});return{promise:playing,state};}
   async function ready(p){for(let i=0;i<32&&!c.MoveFX.active&&!p.state.failed;i++)await drain();if(p.state.failed)throw p.state.failed.value;assert(c.MoveFX.active,'Genuine native536 action failed to acquire');return c.MoveFX.active;}
   async function cancel(p){c.MoveFX.cancel();await p?.promise;playing=null;}
   async function step(){const token=c.MoveFX.beginArenaFrame();for(const role of ['p1','p2'])show(role);if(token)assert(c.MoveFX.presentedArenaFrame(token,true));if(c.MoveFX.presentationState()?.completing){await drain();h.finish();await playing;playing=null;}}
   configure();result=await action({h,c,R,N,native,canvas,show,configure,play,ready,cancel,step,referenceState,get playing(){return playing;},clearPlaying(){playing=null;}});
  }catch(value){first={value};}finally{
   try{await finishWoobatFixture527(first,()=>{c.MoveFX.cancel();h.ready();h.setDeferred(false);},playing);}catch(value){first={value};}
   try{for(const key of Object.keys(N.cache))delete N.cache[key];N.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});assert.equal(N.cacheStats().layers.entries,0);}catch(value){if(!first)first={value};}
   for(const a of owned)try{a.width=1;a.height=1;assert.equal(a.width,1);assert.equal(a.height,1);}catch(value){if(!first)first={value};}owned.clear();masters.clear();for(const key of Object.keys(native))delete native[key];c.nativeReference536=null;c.spriteEffectBuffers={};
  }if(first)throw first.value;return result;
 });
}



// Every newly protected draw in the real-Audio bridge uses genuine Game
// combatant536 + R6. Its preload/WebAudio fixture remains explicitly UNIT.
async function withScoped536Clock064(action){return withNativeCycle536(async b=>{
 const h={...b.h,configure:()=>b.configure(),draw:(graphic,view)=>{assert.equal(graphic,536);return b.show(view==='back'?'p1':'p2');}};
 return action(h);
});}
let liveAudioHost064=null;
function releaseLiveAudioHost064(){if(liveAudioHost064){liveAudioHost064.exports.release();liveAudioHost064.exports={};liveAudioHost064=null;}}
function liveAudioFixture064(options){
 if(!liveAudioHost064){const ModuleL=require('node:module'),filename=path.join(__dirname,'audio-presentation064.test.cjs'),host=new ModuleL(filename,module);host.filename=filename;host.paths=ModuleL._nodeModulePaths(__dirname);const helper="let authoredAudioModule064=null;function releaseAuthoredAudio064(){if(authoredAudioModule064){authoredAudioModule064.exports={};authoredAudioModule064.loadAuthored064=null;authoredAudioModule064.dataAuthored064=null;authoredAudioModule064=null;}}\nasync function withAuthoredAudioCleanup064(f,callback,report=value=>console.error('Authored audio UNIT secondary cleanup',value)){\n let primary,result;try{result=await callback(f);}catch(value){primary={value};}try{f.dispose();}catch(value){if(primary){try{report(value);}catch{}}else primary={value};}if(primary)throw primary.value;return result;\n}\nfunction authoredAudioFixture064(options={}){\n if(authoredAudioModule064)return authoredAudioModule064.exports.fixture(options);\n const ModuleA=require('node:module'),cryptoA=require('node:crypto'),sourceA=fs.readFileSync(__filename,'utf8'),boundaryA=/\\r?\\ntest\\('production prepare uses original native buffers/.exec(sourceA);assert(boundaryA);\n const prefixA=sourceA.slice(0,boundaryA.index),metadataA=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/native-tail541-audio064.json'),'utf8'));\n assert.equal(cryptoA.createHash('sha256').update(prefixA.replace(/\\r\\n/g,'\\n')).digest('hex'),metadataA.originalFixturePrefixCanonicalLFSHA256,'Original WebAudio fixture prefix unchanged');\n let adaptedA=prefixA;const operationsA=[];function changeA(before,after){assert.equal(adaptedA.split(before).length-1,1);adaptedA=adaptedA.replace(before,after);operationsA.push({before,after});}\n changeA(\"sourceRoot=path.resolve(__dirname,'../src')\",'sourceRoot=clockRootA');\n changeA(\"data={Image:class{set src(value){}},document:{addEventListener(){}}}\",'data=makeDataAuthored064()');\n changeA('data.window=data;vm.createContext(data);','assert(vm.isContext(data));');\n changeA(\"vm.runInContext(fs.readFileSync(fs.existsSync(source)?source:path.join(site,name),'utf8'),data,{filename:name});\",'loadAuthored064(data,name);');\n changeA(\"vm.runInContext(fs.readFileSync(path.join(sourceRoot,'audio-playback.js'),'utf8'),c);\",\"loadAuthored064(c,'audio-playback.js');\");\n changeA(\"vm.runInContext(fs.readFileSync(path.join(sourceRoot,'audio-engine.js'),'utf8'),c);\",\"c.BattlePresentation=data.BattlePresentation;loadAuthored064(c,'audio-engine.js');\");\n changeA('function fixture({moveId=205,side=', 'function fixture({moveId=224,graphic=706,side=');\n changeA('profile={species:moveId===16?521:500,id:moveId,frames:126,impact:60,nativeEffects:true}','profile=data.SpeciesMoves.select(graphic,moveId)');\n changeA('keys=Array.from(data.BattlePresentation.plan(profile,sequence).keys)',\"authoredPlan=data.BattlePresentation.authored(profile,sequence,{compiler:data.MoveFX.timeline,side,variant:0,context:{},cryIds:{p1:graphic,p2:graphic},audioCryIds:{p1:profile.species,p2:profile.species}}),keys=Array.from(authoredPlan.keys)\");\n changeA('requiredKeys:keys},nextKey=',\"requiredKeys:keys,authoredPresentation:authoredPlan,profileSpecies:profile.species,profileKey:profile.key,profileKind:profile.kind,nativeWaitGroups:false},nextKey=\");\n let restoredA=adaptedA;for(const op of operationsA.slice().reverse()){assert.equal(restoredA.split(op.after).length-1,1);restoredA=restoredA.replace(op.after,op.before);}assert.equal(restoredA,prefixA);\n const rootA=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(__dirname,'../src')),canonicalA=path.resolve(__dirname,'../src'),siteA=process.env.SOFFIOLIEVE_TEST_SITE||path.resolve(__dirname,'../_site');\n const m=new ModuleA(__filename,module);m.filename=__filename;m.paths=module.paths;m.authoredRoot064=rootA;m.loadAuthored064=(context,name)=>{const a=path.join(rootA,name),b=path.join(canonicalA,name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(siteA,name);vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:file});};\n m.dataAuthored064=()=>{const c=require('./helpers/finale-moves-host.cjs').setup({withoutLiepard:true,withoutMinccino:true,withoutEmboar:true,sourceRoot:rootA});c.Image=class{set src(value){this.complete=true;}};c.document={addEventListener(){}};return c;};\n m._compile(\"const clockRootA=module.authoredRoot064,loadAuthored064=module.loadAuthored064,makeDataAuthored064=module.dataAuthored064;\\n\"+adaptedA+'\\nmodule.exports={fixture};',__filename);authoredAudioModule064=m;return m.exports.fixture(options);\n}\n";host._compile("const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');const drain=()=>new Promise(setImmediate);\n"+helper+'\nmodule.exports={fixture:authoredAudioFixture064,release:releaseAuthoredAudio064};',filename);liveAudioHost064=host;}
 return liveAudioHost064.exports.fixture(options);
}
async function drainLive064(predicate,message){for(let i=0;i<32;i++){await drain();if(predicate())return;}assert.fail(message);}
// Fixture cleanup is independent of the runtime source contract. Always
// retire owned IO BEFORE a bounded settlement observation; never hide a
// primary assertion behind an await on an unreleased test resource.
async function finishLiveBridgeFixture064(primary,cancel,holds,dispose,playing,report=()=>{},observe=()=>{}){
 let first=primary,settled=!playing;
 const capture=value=>{if(!first)first={value};else try{report(value);}catch{}};
 const stage=name=>{try{observe(name);}catch(value){capture(value);}};
 if(playing)Promise.resolve(playing).then(()=>{settled=true;},value=>{settled=true;capture(value);});
 stage('cancel');try{cancel();}catch(value){capture(value);}
 stage('release-held');for(const ticket of holds)try{ticket.resolve();}catch(value){capture(value);}
 stage('dispose');try{dispose();}catch(value){capture(value);}
 stage('settlement');for(let i=0;!settled&&i<32;i++)await drain();
 if(!settled)capture(Error('Live bridge fixture play promise remained unsettled after cancel, all held IO released, disposal and32 event-loop drains'));
 stage(settled?'settled':'unsettled');if(first)throw first.value;
}
// Optional owned diagnostic output only. Default path absent => no IO/output.
// Root must set/restore ENV and own the fresh ledger; no old log is appended.
let scoped52ProgressFile064=null,scoped52ProgressSerial064=0;
function scoped52Progress064(mode,stage){
 const requested=process.env.SOFFIOLIEVE_SCOPED52_PROGRESS;if(!requested)return;
 const file=path.resolve(requested);if(scoped52ProgressFile064===null){const fd=fs.openSync(file,'wx');fs.closeSync(fd);scoped52ProgressFile064=file;}
 assert.equal(file,scoped52ProgressFile064,'Owned progress path changed');assert(scoped52ProgressSerial064<96,'Finite scoped52 progress ledger');
 fs.appendFileSync(file,JSON.stringify({schema:1,sequence:++scoped52ProgressSerial064,wallMs:Date.now(),mode,stage})+'\n');
}
async function withLiveBridge064(h,action){
 const c=h.c,M=c.MoveFX,original=c.AudioEngine,originalRate=c.GameSpeed.rate,originalHidden=c.document.hidden,f=liveAudioFixture064({graphic:536,moveId:56,speed:1}),box={playing:null,attempts:[],faults:[],onFault:null,holds:[]};let primary,result;
 try{
  // Actual MFX and actual AudioEngine share the SAME original private plan
  // factory and native-bank objects. WebAudio/PCM are the original UNIT mock;
  // original MFX-host preload stubs remain, so this is not a preload/cry test.
  f.c.BattlePresentation=c.BattlePresentation;f.c.NATIVE_AUDIO_BANK=c.NATIVE_AUDIO_BANK;await f.api.enable();
  c.AudioEngine={...original,cancelMove:(...args)=>f.api.cancelMove(...args),preparePresentation:async(events,options)=>{
   const attempt={options,transport:null};box.attempts.push(attempt);
   const transport=await f.api.preparePresentation(events,{...options,onAuthoredSourceFailure:value=>{box.faults.push({value});try{box.onFault?.(value,attempt);}catch(error){box.hookFailure={value:error};}options.onAuthoredSourceFailure?.(value);}});attempt.transport=transport;return transport;
  }};
  const play=(id=56,side='p1',graphic=536,extra={})=>{const state={};const promise=M.play(id,side,{cryIds:{p1:graphic,p2:graphic},...extra});box.playing=promise;promise.then(value=>{state.settled={resolved:value};},value=>{state.settled={rejected:{value}};});return{promise,state};};
  const ready=async t=>{await drainLive064(()=>!!M.active?.presentationClock||!!t.state.settled,'Real MFX action never reached the prepared owner');if(t.state.settled?.rejected)throw t.state.settled.rejected.value;};
  const settled=async t=>{await drainLive064(()=>!!t.state.settled,'Real MFX promise did not settle after owned source failure');return t.state.settled;};
  const hold=src=>{const ticket=f.hold(src);box.holds.push(ticket);return ticket;};
  const complete=async(graphic,t)=>{let n=0;while(M.active&&!M.presentationState()?.completing&&n++<1000){const record=M.beginArenaFrame();assert(record,'Valid muted/cancelled/silent transport froze a genuine MFX pose');for(const role of ['p1','p2']){h.draw(...(graphic===527?[role==='p1'?'back':'front',M.speciesPose(role,graphic)]:[graphic,role==='p1'?'back':'front',M.speciesPose(role,graphic)]));M.markArenaActor(role,graphic);}assert(M.presentedArenaFrame(record,true));h.advance(1000);}assert(n<1000);await drain();await f.advance(10);await settled(t);assert(!t.state.settled.rejected);box.playing=null;};
  result=await action({c,M,f,box,play,ready,settled,hold,complete});if(box.hookFailure)throw box.hookFailure.value;
 }catch(value){primary={value};}finally{
  try{await finishLiveBridgeFixture064(primary,()=>M.cancel(),box.holds,()=>f.dispose(),box.playing,value=>console.error('Live bridge secondary cleanup',value),stage=>scoped52Progress064('fixture-cleanup',stage));}catch(value){primary={value};}
  c.AudioEngine=original;c.GameSpeed.rate=originalRate;c.document.hidden=originalHidden;
 }if(primary)throw primary.value;return result;
}


test('Palpitoad actual combatant incoming28.98 renders original NANR caudal paint before new cycle API assertions',async t=>withNativeCycle536(async b=>{
 const {h,c,show,play,ready,cancel}=b,M=c.MoveFX;
 for(const side of ['p1','p2']){
  b.configure();h.setNow(0);for(const role of ['p1','p2']){show(role);show(role,true);}const p=play(56,side);await ready(p);let token=M.beginArenaFrame();for(const role of ['p1','p2']){show(role);show(role,true);}if(token)M.presentedArenaFrame(token,true);
  h.setNow(483);token=M.beginArenaFrame();const actual=show(side),reference=show(side,true);
  // Expected clock policy is independent: unchanged original Game combatant
  // with only pauseAnimation:false, then original90a native-only R6. No f→tick.
  assert.equal(Buffer.compare(actual.RGBA,reference.RGBA),0,'Actual536 body froze its original native NANR at incoming483ms *.06 (28.98), '+side);
  assert.equal(actual.tick,483*.06);assert(M.active.authoredOwner064);assert(M.active.presentationClock);assert(actual.receipt);assert.equal(actual.receipt.incomingTick,actual.tick);assert.equal(actual.receipt.resolvedTick,actual.tick);assert.equal(actual.receipt.generation,M.generation);assert.equal(actual.receipt.authoredFrame,M.presentationState().clock.value);assert.equal(actual.receipt.policy,'owned536-original-combatant-idle-NANR');
  const nativeParts=Array.from(b.N.batches(b.N.cache['536-'+(side==='p1'?'back':'front')].data,actual.tick),g=>({track:g[0].r[0],row:Array.from(g[0].r),child:Array.from(g[0].f),parent:Array.from(g[0].pf),OAM:Array.from(g,p=>Array.from(p.o))}));assert.deepEqual(JSON.parse(JSON.stringify(actual.receipt.parts)),nativeParts);
  for(const role of ['p1','p2'])if(role!==side)show(role);if(token)M.presentedArenaFrame(token,true);await cancel(p);
  const before=c.visualState[side].idleClock;h.advance(1000/60);const exit=show(side),exitReference=show(side,true);assert.equal(Buffer.compare(exit.RGBA,exitReference.RGBA),0);assert(exit.tick>before);assert.equal(exit.receipt,null,'Completed/cancelled action leaked the owned cycle marker');
  t.diagnostic(JSON.stringify({species:536,side,clockStart:0,prescribedWallMs:483,incomingTick:actual.tick,authoredFrame:token?.token.frame??null,method:'original incoming combatant clock, not manual*.15 native0 receiver',oldUnrelated45FAIL40PreservedAsHistory:true}));
 }
}));

test('Palpitoad both original360 and450 tick cycles keep every ROM alias and nonzero entry exit at rates1 2 4',async t=>withNativeCycle536(async b=>{
 const {h,c,R,N,show,play,ready,cancel}=b,M=c.MoveFX;
 for(const [side,cycle]of [['p1',450],['p2',360]]){
  b.configure();h.setNow(0);for(const role of ['p1','p2']){show(role);show(role,true);}let playing=play(56,side);await ready(playing);const seenMaps=new Set(),seenTracks=new Set();let completed=0;
  for(let tick=0;tick<=cycle;tick++){
   h.setNow(tick*1000/60);if(!M.active){playing=play(56,side);await ready(playing);}const token=M.beginArenaFrame();
   for(const role of ['p1','p2']){const actual=show(role),reference=show(role,true);assert.equal(Buffer.compare(actual.RGBA,reference.RGBA),0,'Whole original native cycle paint differs '+side+'/'+tick+'/'+role);if(role===side){assert(actual.receipt);assert.equal(actual.receipt.resolvedTick,actual.tick);for(const row of actual.receipt.parts){seenMaps.add(row.parent[0]);seenTracks.add(row.track);}const nativeOrder=Array.from(N.batches(N.cache['536-'+(side==='p1'?'back':'front')].data,actual.tick),g=>[g[0].r[0],g[0].f[0],g[0].pf[0]]);assert.deepEqual(Array.from(actual.receipt.parts,r=>[r.track,r.child[0],r.parent[0]]),nativeOrder);}}
   if(token)assert(M.presentedArenaFrame(token,true));if(M.presentationState()?.completing){await drain();h.finish();await playing.promise;b.clearPlaying();completed++;}
  }
  assert.deepEqual([...seenMaps].sort(),[0,1]);assert.equal(seenTracks.size,side==='p1'?20:16,'Both original main and aliased child tracks must actually paint');assert(completed>0);await cancel(playing);t.diagnostic(JSON.stringify({species:536,side,wholeNativeCycleTicks:cycle,integerIncomingSamples:cycle+1,maps:[...seenMaps],actualTracks:seenTracks.size,originalControllerCompletions:completed,master:128,anchor:[64,100],registration:'unchanged original native0 bounds; no recenter'}));
 }
 // Real source GameSpeed virtual clock is bridged as the host's incoming now;
 // its hidden/rate policy, not an action-relative or authored-frame counter.
 for(const rate of [1,2,4]){
  let wall=700;const listeners={},g={performance:{now:()=>wall},document:{hidden:false,addEventListener:(name,fn)=>listeners[name]=fn},localStorage:{getItem:()=>null,setItem(){}},setTimeout:()=>({}),clearTimeout(){}};g.window=g;vm.createContext(g);vm.runInContext(h.readA('game-speed.js'),g,{filename:'original-game-speed536.js'});g.GameSpeed.set(rate);c.GameSpeed.rate=rate;
  b.configure();h.setNow(g.GameSpeed.now());for(const role of ['p1','p2']){show(role);show(role,true);}wall+=310;h.setNow(g.GameSpeed.now());for(const role of ['p1','p2']){show(role);show(role,true);}const entry=c.visualState.p1.idleClock;assert(entry>0);const playing=play();await ready(playing);await b.step();wall+=100;h.setNow(g.GameSpeed.now());for(const role of ['p1','p2']){const a=show(role),r=show(role,true);assert.equal(Buffer.compare(a.RGBA,r.RGBA),0);}const before=c.visualState.p1.idleClock;
  g.document.hidden=true;listeners.visibilitychange();c.document.hidden=true;h.listeners.visibilitychange();const frozen=g.GameSpeed.now();wall+=5000;assert.equal(g.GameSpeed.now(),frozen);h.setNow(frozen);assert.equal(c.visualState.p1.idleClock,before);g.document.hidden=false;listeners.visibilitychange();c.document.hidden=false;h.listeners.visibilitychange();h.setNow(g.GameSpeed.now());for(const role of ['p1','p2']){const a=show(role),r=show(role,true);assert.equal(Buffer.compare(a.RGBA,r.RGBA),0);}assert.equal(c.visualState.p1.idleClock,before);await cancel(playing);wall+=100;h.setNow(g.GameSpeed.now());const exit=show('p1'),reference=show('p1',true);assert.equal(Buffer.compare(exit.RGBA,reference.RGBA),0);assert(exit.tick>before);assert.equal(exit.receipt,null);
 }
}));

test('Palpitoad owned cycle rejects native graph image cue program and scene drift while explicit and unmarked policies remain native',async t=>{await withNativeCycle536(async b=>{
 const {h,c,R,N,show,play,ready,cancel}=b,M=c.MoveFX;

 // Independent genuine-null defender at a nonzero original incoming clock.
 // This separate action does NOT alter failed37's later loop/NEWbegin.
 b.configure();h.setNow(0);show('p2');show('p2',true);let neutralPlay=play(145);await ready(neutralPlay);h.advance(500);
 const neutral=M.speciesPose('p2',536);assert(neutral&&Object.isFrozen(neutral));assert.deepEqual(Object.keys(neutral).sort(),['graphic','species']);assert.strictEqual(M.speciesPose('p2',536),neutral,'Null defender descriptor not privately cached');
 const nativeNeutral=show('p2'),nativeNeutralReference=show('p2',true);assert.equal(Buffer.compare(nativeNeutral.RGBA,nativeNeutralReference.RGBA),0,'Private neutral descriptor changed original incoming native NANR paint');assert.equal(nativeNeutral.receipt.sourcePoseKind,'neutral-null-defender');assert.equal(nativeNeutral.receipt.resolvedTick,nativeNeutral.tick);assert.equal(nativeNeutral.receipt.authoredFrame,M.presentationState().clock.value);await cancel(neutralPlay);
 const unmarkedCanvas=b.canvas(128,128),referenceCanvas=b.canvas(128,128),neutralBank=R.cache['536-front'];assert(R.draw(unmarkedCanvas.getContext('2d'),536,false,64,100,(neutralBank.bounds[3]-neutralBank.bounds[1])/80,30,false,null));assert(N.draw(referenceCanvas.getContext('2d'),536,false,64,100,(neutralBank.bounds[3]-neutralBank.bounds[1])/80,30,false,null));assert.equal(Buffer.compare(Buffer.from(unmarkedCanvas.getContext('2d').getImageData(0,0,128,128).data),Buffer.from(referenceCanvas.getContext('2d').getImageData(0,0,128,128).data)),0);assert.equal(R.nativeCycleReceipt536(unmarkedCanvas.getContext('2d')),null,'Unowned original null path acquired a receipt');assert.throws(()=>R.draw(unmarkedCanvas.getContext('2d'),536,false,64,100,(neutralBank.bounds[3]-neutralBank.bounds[1])/80,30,false,neutral),/stale|released/);
 const originalSample=c.SpeciesMoves.sample;c.SpeciesMoves.sample=function(...args){const p=originalSample.apply(this,args);return p?.species===536?null:p;};let actorNull;
 try{b.configure();h.setNow(0);actorNull=play();await ready(actorNull);let observed;try{M.speciesPose('p1',536);}catch(value){observed={value};}assert(observed);assert.match(String(observed.value?.message),/sampled actor pose unavailable/);for(let i=0;i<32&&!actorNull.state.failed;i++)await drain();assert(actorNull.state.failed);assert.strictEqual(actorNull.state.failed.value,observed.value);assert.equal(M.active,null);b.clearPlaying();}finally{M.cancel();c.SpeciesMoves.sample=originalSample;}

 for(const mode of ['graph','program','cue','dimensions','scene','nativeSpecies']){
  b.configure();h.setNow(0);let image,originalImage;
  if(mode==='dimensions'){originalImage=R.cache['536-back'].image;image=b.canvas(512,256);image.getContext('2d').drawImage(originalImage,0,0);R.cache['536-back'].image=image;}
  const p=play();await ready(p);const pose=M.speciesPose('p1',536),bank=R.cache['536-back'];let restore=()=>{},caught;
  try{
   if(mode==='graph'){const f=bank.data.animations[9].frames[3],was=f[2];f[2]++;restore=()=>f[2]=was;}
   if(mode==='program'){const args=c.ROM_MOVE_FX.moves[56].variants[0].commands[0][1],was=args[0];args[0]++;restore=()=>args[0]=was;}
   if(mode==='cue'){const voice=c.NATIVE_AUDIO_BANK.moves[56][0].voices[0],was=voice.end;voice.end++;restore=()=>voice.end=was;}
   if(mode==='dimensions'){image.width=511;restore=()=>{image.width=512;R.cache['536-back'].image=originalImage;};}
   if(mode==='scene'){const was=c.session;c.session={...was};restore=()=>c.session=was;}
   if(mode==='nativeSpecies'){const actor=c.session.battle.p1.active[0],was=actor.species.num;actor.species.num=535;restore=()=>actor.species.num=was;}
   const q=b.canvas(128,128);try{R.draw(q.getContext('2d'),536,true,64,100,(bank.bounds[3]-bank.bounds[1])/80,28.98,false,pose);}catch(value){caught={value};}assert(caught,'Owned native source mutation painted instead of rejecting '+mode);
   for(let i=0;i<32&&!p.state.failed;i++)await drain();assert(p.state.failed);assert.strictEqual(p.state.failed.value,caught.value);assert.equal(M.active,null);b.clearPlaying();restore();restore=()=>{};assert.throws(()=>R.draw(q.getContext('2d'),536,true,64,100,(bank.bounds[3]-bank.bounds[1])/80,28.98,false,pose),/released|stale/,'Restored source resurrected a stale cycle pose');
  }finally{restore();if(image)R.cache['536-back'].image=originalImage;}
 }

 // No draw/ACK follows this mutation: the already-completing real MFX must
 // revalidate AFTER its original Audio.finish promise, before resolving.
 b.configure();h.setNow(0);for(const role of ['p1','p2'])show(role);const finishCount=h.events.filter(e=>e==='finish').length,tail=play();await ready(tail);const staleTailPose=M.speciesPose('p1',536);let tailSteps=0;
 while(!M.presentationState()?.completing&&tailSteps++<200){const record=M.beginArenaFrame();for(const role of ['p1','p2'])show(role);if(record)assert(M.presentedArenaFrame(record,true));h.advance(1000);}assert(tailSteps<200);await drain();assert.equal(M.presentationState().completing,true);assert(h.events.filter(e=>e==='finish').length>finishCount);assert.equal(tail.state.done,undefined);assert.equal(tail.state.failed,undefined);
 const completingFrame=R.cache['536-back'].data.animations[9].frames[3],completingAngle=completingFrame[2],cancelCount=h.events.filter(e=>e==='cancelAudio').length;
 try{completingFrame[2]++;c.document.hidden=true;h.listeners.visibilitychange();h.finish();for(let i=0;i<32&&!tail.state.failed&&!tail.state.done;i++)await drain();assert(tail.state.failed,'Completing native536 source drift resolved after final Audio tail');assert.equal(tail.state.done,undefined);assert.match(String(tail.state.failed.value?.message),/Native536 native graph changed/);assert.equal(M.active,null);assert(h.events.filter(e=>e==='cancelAudio').length>cancelCount);b.clearPlaying();}finally{completingFrame[2]=completingAngle;c.document.hidden=false;}
 const staleCanvas=b.canvas(128,128),staleBank=R.cache['536-back'];assert.throws(()=>R.draw(staleCanvas.getContext('2d'),536,true,64,100,(staleBank.bounds[3]-staleBank.bounds[1])/80,28.98,false,staleTailPose),/stale|released/);

 b.configure();h.setNow(0);h.setDeferred(true);let cold;const frame=b.R.cache['536-back'].data.animations[9].frames[3],nativeAngle=frame[2],optionsBefore=h.events.filter(e=>Array.isArray(e)&&e[0]==='options').length;
 try{cold=play();for(let i=0;i<32&&h.events.filter(e=>Array.isArray(e)&&e[0]==='options').length===optionsBefore;i++)await drain();assert(h.events.filter(e=>Array.isArray(e)&&e[0]==='options').length>optionsBefore,'Actual cold Audio preparation was not reached');assert.equal(M.active,null);frame[2]++;h.ready();for(let i=0;i<32&&!cold.state.failed;i++)await drain();assert(cold.state.failed,'Cold536 source graph drift activated or hung');assert.equal(M.active,null);b.clearPlaying();}finally{frame[2]=nativeAngle;h.ready();h.setDeferred(false);}
 // Explicit operands retain the ORIGINAL body pause/idleClock policy too,
 // not merely the direct R6 draw priority. Capture the genuine sampler once.
 for(const patch of [{nativeTick:23},{nativeTick:undefined},{nativeParentMap:1},{nativeCells:{}}]){
  b.configure();h.setNow(0);show('p1');const sampler=c.SpeciesMoves.sample,bodySource=c.SpeciesMoves.pose;c.SpeciesMoves.sample=function(...args){const p=sampler.apply(this,args);return p?.species===536?{...p,...patch}:p;};c.SpeciesMoves.pose=function(...args){const body=bodySource.apply(this,args);return body?.speciesPose?.species===536?{...body,speciesPose:{...body.speciesPose,...patch}}:body;};let explicit;
  try{explicit=play();await ready(explicit);assert.equal(M.pose('p1').pauseAnimation,true);h.setNow(483);const actual=show('p1');assert.equal(actual.tick,0,'Explicit native operand silently inherited the owned unpaused clock');assert.equal(actual.receipt,null);await cancel(explicit);}finally{M.cancel();c.SpeciesMoves.sample=sampler;c.SpeciesMoves.pose=bodySource;}
 }
 b.configure();h.setNow(0);let playing=play();await ready(playing);const current=M.speciesPose('p1',536),data=R.cache['536-back'].data,bank=R.cache['536-back'],track=data.maps[0][0][0];
 for(const patch of [{},{nativeTick:0},{nativeTick:undefined},{nativeTick:NaN},{nativeTick:23},{nativeParentMap:1},{nativeCells:{[track]:0}},{ownedNativeCycle536:true}]){
  const unmarked={...current,...patch},a=b.canvas(128,128),n=b.canvas(128,128),args=[536,true,64,100,(bank.bounds[3]-bank.bounds[1])/80,29,false,unmarked];assert(R.draw(a.getContext('2d'),...args));assert(N.draw(n.getContext('2d'),...args));assert.equal(Buffer.compare(Buffer.from(a.getContext('2d').getImageData(0,0,128,128).data),Buffer.from(n.getContext('2d').getImageData(0,0,128,128).data)),0,'Clone/public marker or explicit override changed original native policy');assert.equal(R.nativeCycleReceipt536(a.getContext('2d')),null);
 }
 await cancel(playing);
 // The other newly scoped536 move145 also owns its genuine536 defender.
 // Unrelated species remain legacy and are checked separately below.
 b.configure();h.setNow(0);for(const role of ['p1','p2'])show(role);show('p2',true);playing=play(145);await ready(playing);let count=0;
 while(M.active&&M.presentationState().clock.value<60&&count++<200){await b.step();h.advance(1000);}assert(count<200);const token=M.beginArenaFrame();show('p1');const actual=show('p2'),reference=show('p2',true);assert.equal(Buffer.compare(actual.RGBA,reference.RGBA),0);assert(actual.receipt);assert.equal(actual.receipt.side,'p2');assert.equal(M.active.profile.species,536);if(token)M.presentedArenaFrame(token,true);await cancel(playing);
 const reactionSource=c.BattleReactions.sample;c.BattleReactions.sample=function(...args){const a=reactionSource.apply(this,args);return a?.species===536?{...a,nativeTick:23}:a;};
 try{b.configure();h.setNow(0);for(const role of ['p1','p2'])show(role);playing=play(145);await ready(playing);let n=0;while(M.active&&M.presentationState().clock.value<60&&n++<200){await b.step();h.advance(1000);}assert(n<200);const held=c.visualState.p2.idleClock;assert.equal(M.pose('p2').pauseAnimation,true,'Explicit reaction operand changed original defender body pause');h.advance(1000);const now=show('p2');assert.equal(now.tick,held);assert.equal(now.receipt,null);await cancel(playing);}finally{M.cancel();c.BattleReactions.sample=reactionSource;}
 t.diagnostic('NativeFieldHM/SurfField/evolution/Pokedex and Minccino local-draw branches remain source-identical; this UNIT adds no FieldHM or full Game result');
 });
 // The original old UNIT order is still supported. Its initial genuine API
 // is held immediately; neither a function nor API replacement may rebind.
 await withNativeCycle536(async b=>{const {h,c,R,play,ready,cancel}=b,M=c.MoveFX,originalFactory=R.acquireNativeCycle536;let calls=0;
  const wrongFactory=(...args)=>{calls++;return originalFactory(...args);};R.acquireNativeCycle536=wrongFactory;let p;
  try{b.configure();h.setNow(0);p=play();for(let i=0;i<32&&!p.state.failed;i++)await drain();assert(p.state.failed);assert.match(String(p.state.failed.value?.message),/factory identity changed/);assert.equal(calls,0);assert.equal(M.active,null);b.clearPlaying();}finally{R.acquireNativeCycle536=originalFactory;}
  b.configure();h.setNow(0);p=play();await ready(p);const held=M.speciesPose('p1',536);R.acquireNativeCycle536=wrongFactory;try{let observed;try{M.speciesPose('p1',536);}catch(value){observed={value};}assert(observed);for(let i=0;i<32&&!p.state.failed;i++)await drain();assert(p.state.failed);assert.strictEqual(p.state.failed.value,observed.value);assert.equal(M.active,null);b.clearPlaying();}finally{R.acquireNativeCycle536=originalFactory;}
  const clone={...R};c.ROM_SPRITE_ANIM=clone;try{p=play();for(let i=0;i<32&&!p.state.failed;i++)await drain();assert(p.state.failed);assert.match(String(p.state.failed.value?.message),/factory identity changed/);assert.equal(M.active,null);b.clearPlaying();}finally{c.ROM_SPRITE_ANIM=R;}
  p=play();await ready(p);h.advance(483);const reverseActual=b.show('p1'),reverseReference=b.show('p1',true);assert.equal(Buffer.compare(reverseActual.RGBA,reverseReference.RGBA),0);assert(reverseActual.receipt);assert.equal(reverseActual.receipt.resolvedTick,reverseActual.tick);await cancel(p);const q=b.canvas(128,128),bank=R.cache['536-back'];assert.throws(()=>R.draw(q.getContext('2d'),536,true,64,100,(bank.bounds[3]-bank.bounds[1])/80,30,false,held),/stale|released/);
 },{moduleOrder:'r6-first'});
});

test('Authored real MFX rejects observed Audio source failure permanently after restoration including thrown0 and undefined',async t=>{
 t.after(releaseLiveAudioHost064);
 // SAME helper, finite fixture-only counterproofs; no runtime/GEN5 claim.
 for(const sentinel of [new Error('Original fixture assertion'),0,undefined]){
  const events=[];let release;const gate=new Promise(resolve=>release=resolve),playing=gate.then(()=>events.push('play-settled'));let caught;
  try{await finishLiveBridgeFixture064({value:sentinel},()=>{events.push('cancel');throw Error('cancel secondary');},[{resolve(){events.push('release');release();}},{resolve(){events.push('release-second');}}],()=>events.push('dispose'),playing,()=>{throw Error('hostile secondary logger');});}catch(value){caught={value};}
  assert(caught);assert.strictEqual(caught.value,sentinel);assert.deepEqual(events.slice(0,4),['cancel','release','release-second','dispose']);assert(events.includes('play-settled'));
 }
 {
  const events=[],never=new Promise(()=>{});let caught;
  try{await finishLiveBridgeFixture064(null,()=>events.push('cancel'),[{resolve(){events.push('release');}}],()=>events.push('dispose'),never);}catch(value){caught={value};}
  assert(caught);assert.match(caught.value.message,/remained unsettled.*all held IO released.*32 event-loop drains/);assert.deepEqual(events,['cancel','release','dispose']);
 }

 await withScoped536Clock064(async h=>{for(const kind of ['voice',0,undefined])await withLiveBridge064(h,async b=>{
  h.configure(536);h.setNow(0);const playing=b.play();await b.ready(playing);assert(b.M.active?.presentationClock);const transport=b.box.attempts.at(-1).transport,voice=b.c.NATIVE_AUDIO_BANK.moves[56][0].voices[0],descriptor=Object.getOwnPropertyDescriptor(voice,'end');let observed;
  try{if(kind==='voice')voice.end++;else Object.defineProperty(voice,'end',{enumerable:descriptor.enumerable,configurable:true,get(){throw kind;}});assert.equal(transport.canPresent(),false);try{transport.assertSourceCurrent();}catch(value){observed={value};}assert(observed);if(kind!=='voice')assert.strictEqual(observed.value,kind);}finally{Object.defineProperty(voice,'end',descriptor);}
  assert.equal(transport.canPresent(),false,'Restored source resurrected a poisoned Audio owner');let repeated;try{transport.assertSourceCurrent();}catch(value){repeated={value};}assert(repeated);assert.strictEqual(repeated.value,observed.value);const out=await b.settled(playing);assert(out.rejected);assert.strictEqual(out.rejected.value,observed.value);b.box.playing=null;assert.equal(b.M.active,null);assert.equal(h.timers.size,0);assert.equal(b.f.api.presentationStatus().active,0);assert.equal(b.f.api.presentationStatus().pending,0);assert.equal(b.f.api.presentationStatus().retiring,0);
 });});
});

test('Authored real Audio watchdog hidden tail cold and stale attempt callbacks settle only their exact MFX owner',async t=>{
 t.after(releaseLiveAudioHost064);
 await withScoped536Clock064(async h=>{for(const mode of ['hidden','tail','cold','coldRerate','oldGeneration','oldAttempt'])await withLiveBridge064(h,async b=>{
  scoped52Progress064(mode,'entered');h.configure(536);h.setNow(0);const voice=b.c.NATIVE_AUDIO_BANK.moves[56][0].voices[0],end=voice.end;let restored=false;const restore=()=>{voice.end=end;restored=true;};
  if(mode==='cold'||mode==='coldRerate'||mode==='oldAttempt'){try{
   const src=b.c.NATIVE_AUDIO_BANK.clips[voice.keys.normal].src,ticket=b.hold(src);b.box.onFault=()=>restore();scoped52Progress064(mode,'before-cold-play');const playing=b.play();await drainLive064(()=>b.f.api.presentationStatus().pending===1,'Real cold Audio preparation missing');scoped52Progress064(mode,'cold-pending');assert.equal(b.M.active,null);
   if(mode==='cold'||mode==='coldRerate'){if(mode==='coldRerate')b.c.GameSpeed.rate=2;voice.end++;ticket.resolve();scoped52Progress064(mode,'cold-ticket-released');const out=await b.settled(playing);scoped52Progress064(mode,'cold-settled');assert(out.rejected);assert.equal(restored,true);assert.strictEqual(out.rejected.value,b.box.faults[0].value);b.box.playing=null;assert.equal(b.M.active,null);assert.equal(b.f.api.presentationStatus().pending,0);return;}
   b.c.GameSpeed.rate=2;ticket.resolve();scoped52Progress064(mode,'rerate-ticket-released');await b.ready(playing);scoped52Progress064(mode,'rerate-ready');assert(b.M.active?.presentationClock);assert.equal(b.box.attempts.length,2);const active=b.M.active,generation=b.M.generation,old=b.box.attempts[0],current=b.box.attempts[1];assert.notEqual(old.transport,current.transport);old.options.onAuthoredSourceFailure(Error('Late old same-generation attempt'));await drain();assert.equal(b.M.active,active);assert.equal(b.M.generation,generation);assert.equal(playing.state.settled,undefined);b.M.cancel();await b.settled(playing);b.box.playing=null;return;
  }finally{restore();}}
  scoped52Progress064(mode,'before-play');const playing=b.play();await b.ready(playing);scoped52Progress064(mode,'ready');assert(b.M.active?.presentationClock);
  if(mode==='oldGeneration'){const old=b.box.attempts[0];b.M.cancel();await b.settled(playing);b.box.playing=null;const next=b.play();await b.ready(next);const active=b.M.active;old.options.onAuthoredSourceFailure(Error('Late cancelled generation'));await drain();assert.equal(b.M.active,active);assert.equal(next.state.settled,undefined);b.M.cancel();await b.settled(next);b.box.playing=null;return;}
  if(mode==='hidden'){b.c.document.hidden=true;h.listeners.visibilitychange();b.f.hidden(true);}else{
   let n=0;while(!b.M.presentationState().completing&&n++<1000){const record=b.M.beginArenaFrame();assert(record);for(const role of ['p1','p2']){h.draw(536,role==='p1'?'back':'front',b.M.speciesPose(role,536));b.M.markArenaActor(role,536);}assert(b.M.presentedArenaFrame(record,true));h.advance(1000);}assert(n<1000);await drain();assert.equal(b.M.presentationState().completing,true);assert.equal(playing.state.settled,undefined);assert(b.f.api.presentationStatus().active>0);
  }
  // One16ms UNIT watchdog observation while context time is still inside
  // the source's30ms tail grace: no native end can win before this probe.
  b.box.onFault=()=>restore();try{voice.end++;scoped52Progress064(mode,'before-watchdog');await b.f.advance(.01,{wallMs:16});scoped52Progress064(mode,'after-watchdog');const out=await b.settled(playing);scoped52Progress064(mode,'source-fault-settled');assert(out.rejected);assert.equal(restored,true);assert.strictEqual(out.rejected.value,b.box.faults[0].value);b.box.playing=null;assert.equal(b.M.active,null);assert.equal(b.f.api.presentationStatus().active,0);assert.equal(b.f.api.presentationStatus().pending,0);assert.equal(b.f.api.presentationStatus().retiring,0);}finally{restore();b.c.document.hidden=false;b.f.hidden(false);}
 });});
});

test('Real MFX continues genuine body keys with muted cancelled silent Audio and resumes a valid suspended owner',async t=>{
 t.after(releaseLiveAudioHost064);
 await withScoped536Clock064(async h=>{for(const mode of ['disabledBefore','disabledDuring','ordinaryCancelled','suspended'])await withLiveBridge064(h,async b=>{
  h.configure(536);h.setNow(0);if(mode==='disabledBefore')b.f.api.disable();const playing=b.play();await b.ready(playing);assert(b.M.active?.presentationClock);const transport=b.box.attempts.at(-1).transport;
  if(mode==='disabledDuring')b.f.api.disable();if(mode==='ordinaryCancelled')b.f.api.cancelMove();if(mode==='suspended'){await b.f.api.context.suspend();assert.equal(transport.canPresent(),false);assert.equal(b.M.beginArenaFrame(),null);assert(b.M.active);assert.equal(playing.state.settled,undefined);await b.f.api.context.resume();}else assert.equal(transport.canPresent(),true);
  await b.complete(536,playing);assert.equal(b.M.active,null);assert.equal(h.timers.size,0);
 });});
});


test('Current BodySix/Pond positives are separate from Scoped536 rejected-art exclusions',async()=>withGameOrderNativeClock536(async h=>{
 const c=h.c,M=c.MoveFX;let playing=null,primary;
 // These three exact provider tuples are now admitted by the current BodySix/Pond
 // source. This older host prepares only706/569 banks: assert the BP API contract,
 // without claiming a render acquisition, real Session or command for these rows.
 const currentPositives=[{"species":511,"id":10,"name":"Graffio","kind":"furySlash","chapter":true,"nativeEffects":true,"key":"chapter-511-10","frames":116,"impact":57,"attachment":"hand","target":"foe","damage":true,"color":"#a4e96c"},{"species":527,"id":16,"name":"Raffica","kind":"gust","chapter":true,"nativeEffects":true,"key":"route3-527-16","frames":126,"impact":59,"attachment":"mouth","target":"foe","damage":true,"color":"#e0b1fa"},{"species":536,"id":45,"name":"Ruggito","kind":"roar","chapter":true,"training":true,"nativeEffects":true,"key":"training-536-45","frames":126,"impact":60,"attachment":"mouth","target":"foe","damage":false,"color":"#e5edf4"}];
 try{for(const expected of currentPositives){
  const graphic=expected.species,id=expected.id;h.configure(graphic);h.setNow(0);
  const profile=c.SpeciesMoves.select(graphic,id);assert.deepEqual(JSON.parse(JSON.stringify(profile)),expected,'Exact current admitted provider tuple '+graphic+'/'+id);
  const raw=M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),sequence=c.SpeciesMoves.timeline(raw,profile),source={compiler:M.timeline,side:'p1',context:{},cryIds:{p1:graphic,p2:graphic},audioCryIds:{p1:profile.species,p2:profile.species},variant:0};
  assert.equal(c.BattlePresentation.bodySixScope064(profile,source),true,'Current explicit BodySix/Pond source scope');
  const plan=c.BattlePresentation.authored(profile,sequence,source);assert(plan,'Current exact tuple must retain its protected BP plan');assert.equal(plan.duration,profile.frames);assert(plan.keys.includes(0)&&plan.keys.includes(profile.impact)&&plan.keys.includes(profile.frames));assert(plan.keys.every((key,index)=>Number.isFinite(key)&&key>=0&&key<=plan.duration&&(index===0||key>plan.keys[index-1])));assert.equal(c.BattlePresentation.authoredCurrent(plan,profile),true,'Original private plan brand/current-source verification');
  assert.notEqual(M.presentationEligibility(profile,{side:'p1',cryIds:source.cryIds}),'ELIGIBLE','A positive BP plan is not a new unprepared MFX acquisition');assert.equal(M.active,null);assert.equal(h.timers.size,0);
 }
 for(const [graphic,id]of [[530,10],[530,15],[530,529],[706,224],[569,34]]){
  h.configure(graphic);h.setNow(0);const profile=c.SpeciesMoves.select(graphic,id);assert(profile,'Actual legal profile absent '+graphic+'/'+id);
  const raw=M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),sequence=c.SpeciesMoves.timeline(raw,profile),source={compiler:M.timeline,side:'p1',context:{},cryIds:{p1:graphic,p2:graphic},audioCryIds:{p1:profile.species,p2:profile.species},variant:0};
  assert.equal(c.BattlePresentation.authored(profile,sequence,source),null,'Excluded source minted a new protected plan');
  assert.notEqual(M.presentationEligibility(profile,{side:'p1',cryIds:source.cryIds}),'ELIGIBLE');
  playing=M.play(id,'p1',{cryIds:source.cryIds});let failed;playing.catch(value=>{failed={value};});await drain();if(failed)throw failed.value;
  assert(M.active);assert.equal(M.presentationState(),null,'Unrelated legal move acquired new controller');assert.equal(Object.hasOwn(M.active,'authoredOwner064'),false);assert.equal(M.active.nativeCycle536,undefined);assert.equal(h.timers.size,1,'Original legacy scheduling lost');
  M.cancel();await playing;playing=null;assert.equal(h.timers.size,0);
 }}catch(value){primary={value};}finally{await finishWoobatFixture527(primary,()=>M.cancel(),playing);}
}));
