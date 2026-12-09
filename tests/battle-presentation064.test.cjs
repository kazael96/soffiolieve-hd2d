'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const selectedSource064=process.env.SOFFIOLIEVE_TEST_SOURCE||path.resolve(__dirname,'../src');
const {create,plan}=require(path.join(selectedSource064,'battle-presentation.js'));
const site=process.env.SOFFIOLIEVE_TEST_SITE||path.resolve(__dirname,'../_site'),data={Image:class{set src(value){}},document:{addEventListener(){}}};data.window=data;vm.createContext(data);for(const name of ['assets/move-fx-data.js','native-audio.js','native-visual.js','species-moves.js','battle-presentation.js','move-fx.js']){const selected=path.join(selectedSource064,name),ordinary=path.resolve(__dirname,'../src',name),source=fs.existsSync(selected)?selected:ordinary;vm.runInContext(fs.readFileSync(fs.existsSync(source)?source:path.join(site,name),'utf8'),data,{filename:name});}
function sequence(id,species=id===16?521:500){const p={species,id,frames:126,impact:60,nativeEffects:true},q=data.SpeciesMoves.timeline(data.MoveFX.timeline(data.ROM_MOVE_FX.moves[id],0,0,'p1',{}),p);return{p,q};}
const keys=[25,38,48,60,63,84,98,107,116],make=()=>create({duration:126,keys});
test('important authored keys cannot be skipped by large frame gaps',()=>{
 const c=make(),seen=[];for(let i=0;i<11;i++){const p=c.begin(i*10000);seen.push(p.frame);assert(c.presented(p,i*10000+30));}assert.deepEqual(seen,[0,...keys,126]);assert.equal(c.snapshot().complete,true);
});
test('one immutable candidate serves all draw queries until successful acknowledgment',()=>{
 const c=make(),p=c.begin(0);assert.ok(Object.isFrozen(p));assert.equal(c.begin(1000),p);assert.equal(c.begin(2000),p);assert.equal(c.snapshot().value,0);assert.equal(c.presented(p,2000,{drawable:false}),false);assert.equal(c.begin(3000),p);assert.equal(c.presented(p,3000,{visible:false}),false);assert.equal(c.begin(4000),p);assert(c.presented(p,4000));assert.equal(c.begin(4010).frame,.6);
});
test('hidden pause invalidates old tokens and presents an unshown key even after delayed first resumed draw',()=>{
 const c=make(),p=c.begin(0);c.presented(p,0);const key=c.begin(1000);assert.equal(key.frame,25);c.pause(1010);assert.equal(c.begin(5000),null);assert.equal(c.presented(key,5000),false);c.resume(6000);const replacement=c.begin(6100);assert.notEqual(replacement,key);assert.equal(replacement.frame,25);assert.equal(c.presented(key,6100),false);assert(c.presented(replacement,6120));assert(Math.abs(c.begin(6130).frame-25.6)<1e-12);
});
test('monotonic checks cover repeated queries, rejected ACK and pause/resume',()=>{
 const c=make(),p=c.begin(100);c.begin(200);assert.throws(()=>c.begin(199),/monotonic/);assert.equal(c.presented(p,250,{visible:false}),false);assert.throws(()=>c.presented(p,249),/monotonic/);c.pause(300);assert.throws(()=>c.resume(299),/monotonic/);
});
test('final pose requires a successful actual draw and cancellation cannot complete it',()=>{
 const c=create({duration:2,keys:[]});c.presented(c.begin(0),0);const end=c.begin(1000);assert.equal(end.frame,2);assert.equal(c.snapshot().complete,false);c.cancel();assert.equal(c.presented(end,1000),false);assert.equal(c.snapshot().complete,false);const d=create({duration:2,keys:[]});d.presented(d.begin(0),0);const e=d.begin(1000);assert.equal(d.presented(e,1000).complete,true);assert.equal(d.begin(2000),null);
});
test('key render time and overrun are discarded after the key becomes visible',()=>{
 const c=make();c.presented(c.begin(0),1000);assert.equal(c.begin(1010).frame,.6);const ordinary=c.begin(1010);c.presented(ordinary,1020);const key=c.begin(4000);assert.equal(key.frame,25);c.presented(key,8000);assert(Math.abs(c.begin(8010).frame-25.6)<1e-12);
});
test('several ordinary frame rates and speeds retain every key once in order',()=>{
 for(const rate of [.5,1,2,4])for(const fps of [5,15,60,120]){const c=make();let at=0,count=0;const seen=[];while(!c.snapshot().complete&&count++<1000){const p=c.begin(at);const ack=c.presented(p,at);if(ack.key)seen.push(ack.frame);at+=1000/fps*rate;}assert(c.snapshot().complete,`${rate}/${fps}`);assert.deepEqual(seen,[0,...keys,126]);}
});
test('explicit500 plans preserve authored boundaries and exact original native audio starts',()=>{
 const a=sequence(205),b=sequence(360);assert.deepEqual(plan(a.p,a.q).keys,[...new Set([0,...keys,126,...a.q.audio.map(e=>e.start)])].sort((a,b)=>a-b));assert.deepEqual(plan(b.p,b.q).keys,[...new Set([0,25,36,48,60,63,88,102,110,119,126,...b.q.audio.map(e=>e.start)])].sort((a,b)=>a-b));assert.equal(plan({...a.p,species:501},a.q),null);assert.throws(()=>plan({...a.p,frames:120},a.q),/timing changed/);assert.throws(()=>plan(a.p,{...a.q,audio:[{kind:'sfx',start:NaN}]}),/cue changed|audio/);
});

test('invalid duration/key data rejects rather than running a partial plan',()=>{
 for(const args of [{duration:0,keys:[]},{duration:126,keys:[127]},{duration:126,keys:[NaN]},{duration:126,keys:null}])assert.throws(()=>create(args));
});
for(const rate of [1,4])test(`ordinary rendering cost counts at${rate}x with30ms draw and8ms inter-frame gap`,()=>{
 const c=create({duration:126,keys:[]});c.presented(c.begin(0),30*rate);const second=c.begin(38*rate);assert(Math.abs(second.frame-.48*rate)<1e-12);c.presented(second,68*rate);const third=c.begin(76*rate);assert(Math.abs(third.frame-2.76*rate)<1e-12,`rate${rate}: ordinary render time was discarded; frame=${third.frame}`);
});
for(const rate of [1,4])test(`ordinary rendering cost does not inflate a key-free action at${rate}x by a multiple of its nominal duration`,()=>{
 const c=create({duration:126,keys:[]});let wall=0,draws=0;while(!c.snapshot().complete&&draws++<2000){const token=c.begin(wall*rate);c.presented(token,(wall+30)*rate);wall+=38;}const finalDrawEnd=wall-8,nominal=126/(.06*rate);assert(c.snapshot().complete);assert(finalDrawEnd<=nominal+98,`rate${rate}: ${finalDrawEnd}ms for nominal${nominal}ms; successful ordinary drawing was charged as idle time`);assert(finalDrawEnd>=nominal);
});
test('nonzero-cost draws at1x and4x still present the complete real500 key order',()=>{
 for(const rate of [1,4]){const c=make(),seen=[];let wall=0,n=0;while(!c.snapshot().complete&&n++<1000){const token=c.begin(wall*rate),ack=c.presented(token,(wall+30)*rate);if(ack.key)seen.push(ack.frame);wall+=38;}assert(c.snapshot().complete);assert.deepEqual(seen,[0,...keys,126]);}
});
test('a failed ordinary ACK discards the failed wait rather than catching up through later keys',()=>{
 const c=make();c.presented(c.begin(0),0);const p=c.begin(10);assert.equal(p.frame,.6);assert.equal(c.presented(p,40,{drawable:false}),false);assert.equal(c.begin(10000),p);assert(c.presented(p,10000));assert(Math.abs(c.begin(10010).frame-1.2)<1e-12);
});
test('a failed key ACK holds that same key and discards a long wait only after its valid draw',()=>{
 const c=make();c.presented(c.begin(0),0);const p=c.begin(1000);assert.equal(p.frame,25);assert.equal(c.presented(p,1030,{drawable:false}),false);assert.equal(c.begin(20000),p);assert(c.presented(p,20000));assert(Math.abs(c.begin(20010).frame-25.6)<1e-12);
});
test('repeated ordinary draw queries do not resample the pose but their elapsed drawing time is counted afterward',()=>{
 const c=make();c.presented(c.begin(0),0);const p=c.begin(10);assert.equal(p.frame,.6);assert.equal(c.begin(20),p);assert.equal(c.begin(30),p);assert(c.presented(p,30));assert(Math.abs(c.begin(40).frame-2.4)<1e-12);
});
test('pause before an ordinary candidate was drawn preserves that candidate through delayed resume',()=>{
 const c=make();c.presented(c.begin(0),0);const old=c.begin(10);assert.equal(old.frame,.6);c.pause(11);c.resume(9000);const resumed=c.begin(9010);assert.notEqual(resumed,old);assert.equal(resumed.frame,.6);assert.equal(c.presented(old,9010),false);assert(c.presented(resumed,9040));assert(Math.abs(c.begin(9048).frame-2.88)<1e-12);
});
test('a forged or stale ACK cannot release the next key or change the current candidate',()=>{
 const c=make(),p=c.begin(0);assert.equal(c.presented({...p},1),false);assert.equal(c.snapshot().pending,p);assert(c.presented(p,1));const q=c.begin(1000);assert.equal(q.frame,25);assert.equal(c.presented(p,1000),false);assert.equal(c.snapshot().pending,q);assert.equal(c.snapshot().shown.includes(25),false);
});

test('the current value getter is immutable and does not depend on allocating a diagnostic snapshot',()=>{
 const c=make();assert.equal(c.value,0);const zero=c.begin(0);assert(c.presented(zero,0));const ordinary=c.begin(10);for(let i=0;i<100;i++)assert.equal(c.value,.6);assert.equal(c.begin(20),ordinary);assert.throws(()=>{c.value=90;},TypeError);assert(c.presented(ordinary,30));assert(Math.abs(c.begin(40).frame-2.4)<1e-12);assert.equal(c.value,c.snapshot().value);
});
test('Gust keeps every authored wing boundary and both simultaneous native impact cues',()=>{
 const {p,q}=sequence(16),keys=[0,8,9,21,33,43,54,64,78,91,95,101,106,111,112,126];assert.deepEqual(plan(p,q).keys,[...new Set([...keys,...q.audio.map(e=>e.start)])].sort((a,b)=>a-b));const c=create({...plan(p,q),now:0}),seen=[];for(let n=0;n<plan(p,q).keys.length;n++){const token=c.begin((n+1)*10000),ack=c.presented(token,(n+1)*10000+30);seen.push(ack.frame);}assert.deepEqual(seen,plan(p,q).keys);assert.equal(c.snapshot().complete,true);
});
test('supported plans reject native-anchor, duration, original cue or event drift before playback',()=>{
 for(const id of[205,360,16]){const {p,q}=sequence(id);for(const field of['nativeFrames','nativeAnchor','frames'])assert.throws(()=>plan(p,{...q,[field]:q[field]+1}),/timing changed/);assert.throws(()=>plan({...p,nativeEffects:false},q),/timing changed/);const shifted={...q,audio:q.audio.map(e=>e.target===16&&e.start===60?{...e,start:59}:e)};assert.throws(()=>plan(p,shifted),/cue changed/);const cueSafe={...q,audio:[...q.audio,{kind:'cry',start:70}]};assert.throws(()=>plan(p,cueSafe),/audio event/);}
});
test('clock ownership bounds and invalid numerical data cannot produce a partial presentation',()=>{
 assert.throws(()=>create({duration:126,keys:Array(257).fill(1)}),/Invalid/);for(const now of[NaN,Infinity])assert.throws(()=>create({duration:126,keys:[],now}),/Invalid/);const c=make();assert.throws(()=>c.begin(Infinity),/monotonic/);const q=sequence(16);assert.throws(()=>plan(q.p,{...q.q,audio:[...q.q.audio,{kind:'sfx',start:127}]}),/audio event/);
});


// Real ROM/compiler/NativeAudio data; clock/transport UNIT, not a Game command,
// an R6 image assertion or an audible/decoded-PCM qualification. Existing tests
// above retain their assertions; the top loader selects BP/MFX for them too.
async function snivyAuthoredFixture064({leagueStartup=false}={}){
 global.gc?.();await new Promise(r=>setImmediate(r));
 const repo=path.resolve(__dirname,'..'),selected=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src');
 const c={Image:class{constructor(){this.complete=true;}set src(v){}addEventListener(){}},document:{hidden:false,addEventListener(){}},setTimeout,clearTimeout,performance};c.window=c;vm.createContext(c);let partBeforeStartup;
 for(const name of [...(leagueStartup?['assets/battle-data.js','battle-sim.js']:[]),'assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','demo-moves.js','chapter-moves.js','species-moves.js',...(leagueStartup?['league-moves.js']:[]),'battle-presentation.js','move-fx.js','pokemon-anim.js','unfezant-moves.js']){
  if(name==='battle-presentation.js'&&leagueStartup)c.LeagueMotion.install();
  if(name==='unfezant-moves.js')partBeforeStartup=c.SpeciesMoves.part;
  const chosen=path.join(selected,name),ordinary=path.join(repo,'src',name),file=fs.existsSync(chosen)?chosen:fs.existsSync(ordinary)?ordinary:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});
 }
 function action(id,side='p1',miss=false,mirror=false){
  const cryIds=mirror?{p1:495,p2:495}:{p1:side==='p1'?495:538,p2:side==='p2'?495:538},context={},p=c.SpeciesMoves.select(495,id,context),raw=c.MoveFX.timeline(c.ROM_MOVE_FX.moves[id],0,0,side,context),sequence=c.SpeciesMoves.timeline(raw,p),source={compiler:c.MoveFX.timeline,side,context,cryIds,audioCryIds:{...cryIds},variant:0,miss:!!miss,targetSide:side==='p1'?'p2':'p1'};
  return{p,raw,sequence,source,miss,plan:c.BattlePresentation.authored(p,sequence,source)};
 }

 // Real native R6 API and original PNG/JSON, not a cache-only renderer stub.
 // This remains a manual ACK UNIT; no arena/R6 pixel draw or Game is claimed.
 const C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=new Set(),R6=c.ROM_SPRITE_ANIM;
 class NativeImage064 extends C.Image{constructor(){super();this.listeners={load:new Set(),error:new Set()};this.onload=()=>{for(const f of [...this.listeners.load])f();};this.onerror=value=>{for(const f of [...this.listeners.error])f(value);};}addEventListener(type,fn){assert(this.listeners[type]);this.listeners[type].add(fn);}}
 c.Image=NativeImage064;c.document.createElement=tag=>{assert.equal(tag,'canvas');const a=C.createCanvas(1,1);surfaces.add(a);return a;};
 c.RuntimeAssets={url:rel=>path.join(site,rel),json:async rel=>JSON.parse(fs.readFileSync(path.join(site,rel),'utf8')),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 const cleanup=async()=>{try{c.MoveFX.cancel();}finally{for(const key of Object.keys(R6.cache))delete R6.cache[key];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of surfaces)a.width=a.height=1;surfaces.clear();await new Promise(r=>setImmediate(r));global.gc?.();await new Promise(r=>setImmediate(r));}};
 try{await R6.prepare([495,538,498].flatMap(id=>[{id,back:true},{id,back:false}]),{gate:false});for(const id of [33,22,35,15])await c.MoveFX.preload(id);}catch(error){await cleanup();throw error;}
 for(const id of [495,538,498])for(const view of ['back','front']){const bank=R6.cache[id+'-'+view];assert(bank?.ready&&!bank.pending&&bank.data&&bank.image);assert(bank.image.width>0&&bank.image.height>0);}
 return{c,action,partBeforeStartup,cleanup};
}
const snivyPlain064=value=>JSON.parse(JSON.stringify(value));

test('native Snivy33/22/35 authored articulation survives sparse frames with original ordered cues and actual ACK rules',async()=>{
 const fixture=await snivyAuthoredFixture064(),{c,action,partBeforeStartup}=fixture,B=c.BattlePresentation;
 try{
 // Actual startup loads Unfezant after BP/MFX and legitimately wraps S.part.
 assert.notEqual(c.SpeciesMoves.part,partBeforeStartup);
 // Independent source landmarks: Tackle push/attack/recovery; Whip extension/
 // retraction; Wrap coil/line release. No capture-window thresholds are used.
 const landmarks={33:[.23,.25,.43,.76],22:[.19,.44,.65,.88],35:[.17,.28,.17+.25,.28+.24,.75,.79,.75+.2,.79+.17]};
 const cueTable={33:[[1437,1,16,24],[1424,2,16,32],[1424,1,16,36]],22:[[1421,1,14,10],[1443,1,16,20],[1442,2,16,27]],35:[[1441,1,16,24],[1441,2,16,34],[1441,1,16,44],[1441,2,16,59],[1441,1,16,69],[1441,2,16,84],[1441,1,16,94],[1441,2,16,104],[1441,1,16,119],[1441,2,16,129],[1441,1,16,144]]};
 for(const id of [33,22,35])for(const side of ['p1','p2'])for(const miss of [false,true]){
  const a=action(id,side,miss);assert(a.plan,'Actual selected '+id+'/'+side+' has no protected authored plan');
  assert.deepEqual(snivyPlain064(a.raw.audio.map(e=>[e.id,e.channel,e.target,e.start])),cueTable[id]);
  const original=snivyPlain064(a.sequence),clock=B.create({...a.plan,now:0});let at=0,steps=0;const seen=[];
  // The unprotected control really skips every interior articulation landmark.
  const sparse=B.create({duration:a.p.frames,keys:[],now:0});sparse.presented(sparse.begin(0),0);assert.equal(sparse.begin(10000).frame,a.p.frames);
  while(!clock.snapshot().complete&&steps++<256){
   const token=clock.begin(at);assert(token);assert.equal(clock.begin(at+1),token);assert.equal(clock.presented({...token},at+1),false);
   assert.equal(clock.presented(token,at+2,{drawable:false}),false);assert.equal(clock.presented(token,at+3,{visible:false}),false);assert.equal(clock.begin(at+1000),token);
   const ack=clock.presented(token,at+1001);assert(ack);seen.push(ack.frame);at+=10000;
  }
  assert(clock.snapshot().complete);assert.deepEqual(snivyPlain064(seen),snivyPlain064(a.plan.keys));
  for(const fraction of landmarks[id])assert(seen.includes(fraction*a.p.frames),'Skipped original articulation '+id+'/'+fraction);
  assert(seen.includes(a.p.impact));assert.equal(seen.at(-1),a.p.frames);
  for(const event of a.sequence.audio)assert(seen.includes(event.start),'Skipped original mapped audio onset');
  // No retiming/replacement of the original source or selected timeline.
  assert.deepEqual(snivyPlain064(a.sequence),original);
  const bank=c.NATIVE_AUDIO_BANK.moves[id][0],native=side==='p2'?bank.p2:bank;
  const audio=B.authoredAudio(a.plan,a.sequence.audio,{moveId:id,frames:a.p.frames,profileSpecies:495,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:side==='p1'?'p2':'p1',variant:0,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss},c.NATIVE_AUDIO_BANK);
  assert.deepEqual(snivyPlain064(audio.plan),snivyPlain064({frames:native.frames,voices:native.voices}));assert(Object.isFrozen(audio.plan));assert.equal(B.authoredAudioAlive(a.plan),true);
  const paused=B.create({...a.plan,now:0});paused.presented(paused.begin(0),0);const old=paused.begin(10000);paused.pause(10001);paused.resume(20000);const fresh=paused.begin(30000);assert.notEqual(fresh,old);assert.equal(fresh.frame,old.frame);assert.equal(paused.presented(old,30000),false);assert(paused.presented(fresh,30001));paused.cancel();assert.equal(paused.begin(40000),null);
 }
 }finally{await fixture.cleanup();}
});

test('Snivy authored brands refuse changed profile, visual/compiler, native voice and sequence ownership while preserving43',async()=>{
 const fixture=await snivyAuthoredFixture064(),{c,action}=fixture,B=c.BattlePresentation;
 try{
 for(const id of [33,22,35]){
  const a=action(id);assert(a.plan);const receiverBrand=B.bodySixScope064(a.p,a.source),factoryError=receiverBrand?/Six-body original factory changed/:/Snivy/,supplierError=receiverBrand?/Six-body native supplier or timeline changed/:/Snivy/,sequenceError=receiverBrand?supplierError:/sequence/,voiceOwnerError=receiverBrand?supplierError:/owner changed/,voiceSourceError=receiverBrand?supplierError:/source changed/;
  assert.throws(()=>B.authoredCurrent({...a.plan}),/Foreign/);assert.throws(()=>B.authoredCurrent(a.plan,{...a.p}),/Foreign/);
  for(const p of [{...a.p,frames:a.p.frames+1},{...a.p,impact:a.p.impact+1},{...a.p,nativeEffects:true},{...a.p,unexpected:true},...(id===33?[{...a.p,nativeSnivy33064:false}]:[])])assert.equal(B.authored(p,a.sequence,a.source),null);
  for(const patch of [{variant:1},{effect:{}},{context:{phase:1}},{context:{storing:true}},{hiddenSides:['p2']}])assert.equal(B.authored(a.p,a.sequence,{...a.source,...patch}),null);
  const part=c.SpeciesMoves.part;try{c.SpeciesMoves.part=function(...args){return part.apply(this,args);};assert.throws(()=>B.authoredCurrent(a.plan),factoryError);assert.throws(()=>B.authoredAudioAlive(a.plan),factoryError);}finally{c.SpeciesMoves.part=part;}
  const sprite=c.NativeVisual.sprite;try{c.NativeVisual.sprite=function(){};assert.throws(()=>B.authoredCurrent(a.plan),supplierError);assert.throws(()=>B.authoredAudioAlive(a.plan),supplierError);}finally{c.NativeVisual.sprite=sprite;}
  const originalVisual=c.NativeVisual;try{c.NativeVisual={...originalVisual};assert.throws(()=>B.authoredCurrent(a.plan),supplierError);}finally{c.NativeVisual=originalVisual;}
  const supported=c.NativeVisual.supported,ops=[...supported];try{supported.delete(18);assert.throws(()=>B.authoredCurrent(a.plan),supplierError);}finally{supported.clear();for(const op of ops)supported.add(op);}
  const visual=a.sequence.visual[0],start=visual.start;try{visual.start=start+1;assert.throws(()=>B.authoredCurrent(a.plan),sequenceError);}finally{visual.start=start;}
  const root=c.NATIVE_AUDIO_BANK.moves[id][0],voice=root.voices[0],end=voice.end;try{voice.end=end-1;assert.throws(()=>B.authoredAudioAlive(a.plan),voiceOwnerError);assert.throws(()=>B.authoredCurrent(a.plan),voiceSourceError);}finally{voice.end=end;}
  const commands=c.ROM_MOVE_FX.moves[id].variants[0].commands,last=commands.pop();try{assert.throws(()=>B.authoredCurrent(a.plan),voiceSourceError);}finally{commands.push(last);}
  assert.equal(B.authoredCurrent(a.plan),true);
 }
 const p43=c.SpeciesMoves.select(495,43,{}),q43=c.SpeciesMoves.timeline(c.MoveFX.timeline(c.ROM_MOVE_FX.moves[43],0,0,'p1',{}),p43);const incoming43Source=action(33).source,incoming43=B.authored(p43,q43,incoming43Source);assert.equal(B.bodySixScope064(p43,incoming43Source),true,'Real538receiver now admits original49543 intimidated profile');assert(incoming43);assert.equal(B.authoredCurrent(incoming43,p43),true);const outside43Source={...incoming43Source,cryIds:{p1:495,p2:498},audioCryIds:{p1:495,p2:498},targetSide:'p2'};assert.equal(B.bodySixScope064(p43,outside43Source),false);assert.equal(B.authored(p43,q43,outside43Source),null,'Original real498 outside-receiver null control remains');assert.deepEqual(snivyPlain064(B.plan(p43,q43)),snivyPlain064(plan(p43,q43)));

 }finally{await fixture.cleanup();}
});

test('real MFX admits each exact Snivy plan and holds sparse body ACKs through the existing authored audio bridge',async()=>{
 const fixture=await snivyAuthoredFixture064(),{c}=fixture,B=c.BattlePresentation,M=c.MoveFX;let at=0,prepared=0;
 try{
 // Declared manual UNIT owners and transport; no GEN5 battle or R6 draw is
 // simulated. All audio descriptions below are validated by the real brand.
 c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Unexpected unprotected legacy schedule');}};
 assert.equal(typeof c.ROM_SPRITE_ANIM.draw,'function');
 c.AudioEngine={beginMove(){},cancelMove(){},preloadMove:async()=>{},preparePresentation:async(events,options)=>{
  const validated=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;assert.equal(validated.duration,options.frames);
  return{canPresent(){B.authoredAudioAlive(options.authoredPresentation);return true;},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(frame){assert(validated.keys.includes(frame));},pause(){},resume(){},cancel(){},finish:async()=>{}};
 }};
 for(const id of [33,22,35])for(const side of ['p1','p2'])for(const miss of [false,true])for(const rate of [1,2,4]){
  c.GameSpeed.rate=rate;const cryIds={p1:side==='p1'?495:538,p2:side==='p2'?495:538};
  c.session={battle:{p1:{active:[{species:{num:cryIds.p1}}]},p2:{active:[{species:{num:cryIds.p2}}]}}};
  const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:cryIds.p1,altered:false,bankReady:true},p2:{graphic:cryIds.p2,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};
  for(const role of ['p1','p2']){const bank=c.ROM_SPRITE_ANIM.cache[cryIds[role]+'-'+(role==='p1'?'back':'front')];assert(bank?.ready&&bank.data.parent&&bank.image.width>0,'Actual decoded original native bank required');}
  let settled=false,failed=false,error;const primary={present:false};const playing=M.play(id,side,{cryIds,miss,context:{},targetSide:side==='p1'?'p2':'p1'}).then(()=>{settled=true;},value=>{failed=true;error=value;});
  try{
   for(let n=0;n<64&&!M.active&&!settled&&!failed;n++)await Promise.resolve();if(failed)throw error;assert(M.active?.presentationClock,'Actual MFX did not acquire the authored Snivy clock');
   assert.equal(M.active.miss,miss);assert.equal(M.active.side,side);const seen=[];
   for(let n=0;n<256&&M.active&&!settled&&!failed;n++){
    at+=10000;const first=M.beginArenaFrame();assert(first);const record=M.beginArenaFrame();assert.notEqual(record,first);assert.equal(record.token,first.token);const frame=record.token.frame;
    M.markArenaActor('p1',cryIds.p1);assert.equal(M.presentedArenaFrame(record),false);
    M.markArenaActor('p2',cryIds.p2);c.document.hidden=true;assert.equal(M.presentedArenaFrame(M.active.presentationRecord),false);c.document.hidden=false;
    const ack=M.presentedArenaFrame(M.active.presentationRecord);assert(ack);seen.push(frame);
    for(let k=0;k<8;k++)await Promise.resolve();
   }
   if(failed)throw error;assert(settled,'Real MFX promise did not complete');assert.equal(seen.at(-1),c.SpeciesMoves.select(495,id,{}).frames);assert(seen.includes(c.SpeciesMoves.select(495,id,{}).impact));await playing;
  }catch(value){primary.present=true;primary.value=value;}finally{
   for(const close of [()=>M.cancel(),()=>playing])try{await close();}catch(value){if(!primary.present){primary.present=true;primary.value=value;}}
  }
  if(primary.present)throw primary.value;
 }
 assert.equal(prepared,36);
 }finally{await fixture.cleanup();}
});


test('exact native Cut protects leaf articulation and original silent cue through real MFX ownership and sparse ACKs',async()=>{
 const fixture=await snivyAuthoredFixture064(),{c,action,partBeforeStartup}=fixture,B=c.BattlePresentation,M=c.MoveFX;
 try{assert.notEqual(c.SpeciesMoves.part,partBeforeStartup);
 let at=0,prepared=0,cancels=0;const wind=110*.23,arcStart=52-22,arcEnd=52+22;
 c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Cut unexpectedly used the unprotected legacy clock');}};assert.equal(typeof c.ROM_SPRITE_ANIM.draw,'function');
 c.AudioEngine={beginMove(){},cancelMove(){},preloadMove:async()=>{},preparePresentation:async(events,options)=>{
  const checked=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;assert.equal(options.moveId,15);assert.equal(options.profileKind,'leafBlade');assert.equal(checked.plan.frames,80);assert.equal(checked.plan.voices.length,3);assert(checked.plan.voices.some(v=>v.id===1436&&v.start===30),'Original silent native voice is retained');
  return{canPresent(){B.authoredAudioAlive(options.authoredPresentation);return true;},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(frame){assert(checked.keys.includes(frame));},pause(){},resume(){},cancel(){cancels++;},finish:async()=>{}};
 }};
 for(const side of ['p1','p2'])for(const miss of [false,true])for(const rate of [1,2,4]){
  const a=action(15,side,miss);assert(a.plan,'Actual Chapter49515 has no protected plan');
  assert.equal(a.p.key,'chapter-495-15');assert.equal(a.p.frames,110);assert.equal(a.p.impact,52);assert.equal(a.sequence.nativeFrames,80);assert.equal(a.sequence.nativeAnchor,24);
  assert.deepEqual(snivyPlain064(a.raw.audio.map(e=>[e.id,e.start,e.raw[5]])),[[1437,24,110],[1436,30,0],[1420,30,115]]);
  const native=c.NativeAudio.plan(a.raw.audio,a.raw.frames,side);assert.equal(native.find(e=>e.id===1436).automation[0].playerVolume127,0,'No invented gain/default for silent1436');
  const original=JSON.stringify(a.sequence),p=a.p;
  for(const frame of [wind,110*(.23+.25),110*(.23+.5),110*.74,110*(52/110+.08),110*.94,110*(.23+.75),arcStart,52,arcEnd,110])assert(a.plan.keys.includes(frame),'Missing source-derived Cut landmark '+frame);
  for(const e of a.sequence.audio)assert(a.plan.keys.includes(e.start));assert.equal(a.sequence.audio[0].start,52);assert.equal(a.sequence.audio[1].start,52+(30-24)/(80-24)*(110-52));assert.equal(a.sequence.audio[2].start,a.sequence.audio[1].start);
  const unprotected=B.create({duration:110,keys:[],now:0});unprotected.presented(unprotected.begin(0),0);assert.equal(c.SpeciesMoves.sample(p,unprotected.begin(10000).frame,side,miss).wind,0,'Sparse old clock skips the completed wind gesture');assert(c.SpeciesMoves.sample(p,wind,side,miss).wind>0);
  for(const bad of [{...p,key:'training-495-15'},{...p,nativeEffects:false},{...p,training:true},{...p,attachment:'hand'},{...p,color:'#000000'},{...p,unexpected:true}])assert.equal(B.authored(bad,a.sequence,a.source),null);
  c.GameSpeed.rate=rate;const cryIds=a.source.cryIds;
  c.session={battle:{p1:{active:[{species:{num:cryIds.p1}}]},p2:{active:[{species:{num:cryIds.p2}}]}}};
  const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:cryIds.p1,altered:false,bankReady:true},p2:{graphic:cryIds.p2,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};
  for(const role of ['p1','p2']){const bank=c.ROM_SPRITE_ANIM.cache[cryIds[role]+'-'+(role==='p1'?'back':'front')];assert(bank?.ready&&bank.data.parent&&bank.image.width>0,'Actual decoded original native bank required');}
  for(const cancelAtWind of [false,true]){
   let settled=false,failed=false,error,last;const primary={present:false},playing=M.play(15,side,{cryIds,miss,context:{},targetSide:side==='p1'?'p2':'p1'}).then(()=>{settled=true;},value=>{failed=true;error=value;});
   try{
    for(let n=0;n<64&&!M.active&&!settled&&!failed;n++)await Promise.resolve();if(failed)throw error;assert(M.active?.presentationClock,'Actual MFX did not acquire Cut protected clock');assert.equal(M.active.miss,miss);const seen=[];
    for(let n=0;n<256&&M.active&&!settled&&!failed;n++){
     at+=10000;const old=M.beginArenaFrame(),record=M.beginArenaFrame();assert(old&&record);assert.notEqual(record,old);assert.equal(record.token,old.token);last=record;
     M.markArenaActor('p1',cryIds.p1);assert.equal(M.presentedArenaFrame(record),false);M.markArenaActor('p2',cryIds.p2);c.document.hidden=true;assert.equal(M.presentedArenaFrame(record),false);c.document.hidden=false;
     const ack=M.presentedArenaFrame(record);assert(ack);seen.push(ack.frame);
     if(cancelAtWind&&ack.frame===wind){M.cancel();break;}
     for(let i=0;i<8;i++)await Promise.resolve();
    }
    for(let i=0;i<16&&!settled&&!failed;i++)await Promise.resolve();if(failed)throw error;assert(settled,'Real Cut promise did not settle');assert(seen.includes(wind),'Sparse MFX skipped the authored wind gesture');
    if(cancelAtWind){assert.equal(seen.at(-1),wind);assert.equal(M.presentedArenaFrame(last),false);assert.equal(M.active,null);}
    else{assert.equal(seen.at(-1),110);assert(seen.includes(52));assert(seen.includes(arcStart));assert(seen.includes(arcEnd));}
    assert.equal(JSON.stringify(a.sequence),original,'Original timeline/audio must remain unchanged');await playing;
   }catch(value){primary.present=true;primary.value=value;}finally{
    for(const close of [()=>M.cancel(),()=>playing])try{await close();}catch(value){if(!primary.present){primary.present=true;primary.value=value;}}
   }
   if(primary.present)throw primary.value;
  }
 }
 assert.equal(prepared,24);assert(cancels>=24);
 }finally{await fixture.cleanup();}
});

// UNIT source ownership and genuine startup factory, not Game/PCM approval.
test('genuine League startup Cut copies remain owned while source factories and entries stay exact',async()=>{
 const fixture=await snivyAuthoredFixture064({leagueStartup:true}),{c,action}=fixture,B=c.BattlePresentation;
 try{
 const first=c.SpeciesMoves.select(495,15,{}),second=c.SpeciesMoves.select(495,15,{});
 assert.notEqual(first,second,'The actual League factory returns a fresh descriptor');
 assert.deepEqual(snivyPlain064(first),snivyPlain064(second));assert.notEqual(first,c.ChapterMoves.profiles['495-15']);
 for(const id of [15,33,22,35])for(const side of ['p1','p2']){
  const a=action(id,side,false,true);assert(a.plan,'Genuine startup must acquire the exact selected native plan '+id+'/'+side);
  assert.equal(B.authoredCurrent(a.plan,a.p),true);assert.equal(B.authoredAudioAlive(a.plan),true);
  const checked=B.authoredAudio(a.plan,a.sequence.audio,{moveId:id,frames:a.p.frames,profileSpecies:495,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:side==='p1'?'p2':'p1',variant:0,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,playbackSpeed:1,speed:4},c.NATIVE_AUDIO_BANK);assert.equal(checked.plan.frames,a.sequence.nativeFrames);
  for(const key of ['SpeciesMoves','ChapterMoves','DemoMoves']){
   const owner=c[key],select=owner.select,profiles=owner.profiles;
   try{owner.select=function(...args){return select.apply(this,args);};assert.throws(()=>B.authoredCurrent(a.plan),/source changed|factory changed/,'Equivalent replacement factory is still foreign');}finally{owner.select=select;}
   try{owner.profiles={...profiles};assert.throws(()=>B.authoredAudioAlive(a.plan),/factory changed/,'Equivalent replacement source map is still foreign');}finally{owner.profiles=profiles;}
   try{c[key]={...owner};assert.throws(()=>B.authoredCurrent(a.plan),/source changed|factory changed/,'Equivalent root owner is still foreign');}finally{c[key]=owner;}
  }
  if(id===15){
   const map=c.ChapterMoves.profiles,entry=map['495-15'],color=entry.color;
   try{entry.color='#000000';assert.throws(()=>B.authoredCurrent(a.plan),/source changed|factory changed/);}finally{entry.color=color;}
   try{map['495-15']={...entry};assert.throws(()=>B.authoredCurrent(a.plan),/factory changed/,'Exact-value replacement must not replace the acquired source entry');}finally{map['495-15']=entry;}
  }
  assert.equal(B.authoredCurrent(a.plan,a.p),true,'Restoring a UNIT mutation exposes the same original owned factory, not a new plan');
 }
 }finally{await fixture.cleanup();}
});


// Private preparation: real original timeline/NativeVisual and MFX closure;
// no new native event/PCM and no synthetic battle outcome. Not a command run.
test('native117 store mapping stays finite in genuine505 and504 three-stage timelines without release or audio injection',async()=>{
 const fixturePath=process.env.SOFFIOLIEVE_SIX_BODY_CLOCK_FIXTURE||path.join(__dirname,'fixtures/six-body-clock064.json'),F=JSON.parse(fs.readFileSync(fixturePath,'utf8'));
 const repo=process.env.SOFFIOLIEVE_TEST_REPO||F.repo||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_SIX_BODY_SOURCE_ROOT||F.sourceRoot||path.join(repo,'src');
 const host=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot});
 let at=0;host.Image=class{constructor(){this.complete=true;}set src(v){}addEventListener(){}};host.document={hidden:false,addEventListener(){}};host.performance={now:()=>at};host.setTimeout=setTimeout;host.clearTimeout=clearTimeout;
 const source=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src');
 for(const name of ['assets/move-fx-data.js','assets/native-audio-bank.js','assets/visual-camera.js','native-audio.js','native-visual.js','battle-context.js','battle-presentation.js','move-fx.js']){
  const local=path.join(source,name),ordinary=path.join(repo,'src',name),file=fs.existsSync(local)?local:fs.existsSync(ordinary)?ordinary:path.join(site,name);let code=fs.readFileSync(file,'utf8');
  if(name==='move-fx.js'){assert.equal(code.split('window.MoveFX={').length,2);code=code.replace('window.MoveFX={','window.__sixBodyPrivateNativeFrame064=nativeFrame;window.MoveFX={');}
  vm.runInContext(code,host,{filename:file});
 }
 host.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){return 1;}};host.AudioEngine={cancelMove(){},beginMove(){},preloadMove:async()=>{}};
 const M=host.MoveFX,V=host.NativeVisual,plain=x=>JSON.parse(JSON.stringify(x));let contexts=0;
 const actualImageCanvas=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),loadedEffectImages=new Set();host.RuntimeAssets={image:async rel=>{assert(rel.startsWith('assets/move-fx/')||rel.startsWith('assets/battle-backgrounds/'));const im=await actualImageCanvas.loadImage(fs.readFileSync(path.join(site,rel)));assert(im.width>0&&im.height>0);loadedEffectImages.add(rel);return im;}};
 function finite(x){if(typeof x==='number')assert(Number.isFinite(x));else if(x&&typeof x==='object')for(const v of Object.values(x))finite(v);}

 const nativeEvents=require(path.join(repo,'src/battle-events.js')).events,nativeMove=host.GEN5.moves.find(m=>m.id===117),nativeOriginal=JSON.stringify(nativeMove),actualContexts=[];assert.equal(nativeMove.target,7);
 const observe=s=>({p1:s.snapshot('p1'),p2:s.snapshot('p2'),log:[...s.battle.log],bide:['p1','p2'].map(side=>{const b=s.active(side).volatiles.bide;return b?{duration:b.duration,totalDamage:b.totalDamage}:null;})});let successful=0,failed=0,nativeTurns=0;
 for(const [name,species]of [['Watchog',505],['Patrat',504]])for(const side of ['p1','p2'])for(const hit of [true,false]){
  const other=side==='p1'?'p2':'p1',team=(name,level,id)=>[{name,level,gender:'M',moves:[id]}],actor=team(name,50,117),foe=team('Pignite',25,hit?33:45),session=new host.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:[1,2,3,4]}),initialPP=session.snapshot(side).moves[0].left,seen=new Map();let cursor=session.battle.log.length,released=false;
  for(let turn=0;turn<6&&!released&&!session.battle.ended;turn++){
   const before=observe(session),damage=session.active(side).volatiles.bide?.totalDamage||0;session.act('move 1',{opponentChoice:'move 1'});nativeTurns++;
   const lines=session.battle.log.slice(cursor);cursor=session.battle.log.length;const parsed=nativeEvents(lines),after=observe(session);assert.equal(session.snapshot(side).moves[0].left,initialPP-1);
   for(let i=0;i<parsed.length;i++){const e=parsed[i];if(e.side!==side)continue;
    if(e.kind==='move'&&e.args[0]==='Bide')seen.set('prepare',{name:'prepare',context:{},variant:0,nativeEvidence:{turn:session.battle.turn,lines}});
    const context=host.PatratMoves.bideEvent(parsed,i);if(!context)continue;
    if(context.storing){seen.set('store',{name:'store',context,variant:0,nativeEvidence:{turn:session.battle.turn,lines}});continue;}
    assert.equal(context.phase,1);assert.equal(context.miss,!hit);
    if(hit){assert(damage>0);assert.equal(before[other].hp-after[other].hp,Math.min(before[other].hp,2*damage));successful++;}else{assert.equal(damage,0);assert.equal(before[other].hp,after[other].hp);assert(parsed.slice(i+1).some(v=>v.kind==='-fail'));failed++;}
    seen.set('release',{name:'release',context,variant:1,nativeEvidence:{turn:session.battle.turn,lines}});released=true;
   }
  }
  assert.deepEqual([...seen.keys()],['prepare','store','release']);assert(released);const nativeFrozen=JSON.stringify(observe(session));for(const stage of seen.values())actualContexts.push({species,side,stage,session,nativeFrozen});
 }
 assert.equal(actualContexts.length,24);assert.equal(successful,4);assert.equal(failed,4);assert.equal(nativeTurns,24);assert.equal(JSON.stringify(nativeMove),nativeOriginal);

 try{
  for(const {species,side,stage,session,nativeFrozen} of actualContexts){
   M.cancel();at=0;const context=stage.context,cryIds={p1:species,p2:species},p=host.SpeciesMoves.select(species,117,context),program=host.ROM_MOVE_FX.moves[117],choice=host.BattleContext.choose(program,context),raw=M.timeline(program,choice.variant,0,side,context),sequence=host.SpeciesMoves.timeline(raw,p);
   assert.deepEqual(plain(program.phaseMap),[0,1]);assert.equal(program.sha256,F.native117SHA256);assert.equal(choice.variant,stage.variant);assert.equal(sequence.frames,p.frames);assert.equal(sequence.nativeFrames,raw.frames);
   if(stage.name==='store'){
    assert.equal(choice.variant,0);assert(!program.variants[0].commands.some(([op])=>op===74),'Store never dispatches native release/Tackle redirect');assert.deepEqual(plain(program.variants[1].commands),[[74,[33]]]);
    assert.deepEqual(plain(sequence.audio),[]);assert.deepEqual(plain(sequence.events),plain(raw.events));assert.deepEqual(plain(sequence.visual),plain(raw.visual));
    const spas=new Set(sequence.events.map(e=>e.spa?.id).filter(x=>x!==undefined));assert.deepEqual([...spas],[283],'Actual store SPA283 only, no release replacement');
   }
   await M.preload(117);const frozen=JSON.stringify(sequence),playing=M.play(117,side,{cryIds,context,miss:!!context.miss,targetSide:stage.name==='release'?(side==='p1'?'p2':'p1'):side});
   try{
    for(let spin=0;!M.active&&spin<64;spin++)await new Promise(r=>setImmediate(r));assert(M.active,'Real MFX action not activated');assert.deepEqual(plain(M.active.profile),plain(p));assert.deepEqual(plain(M.active.sequence),plain(sequence));
    for(const fraction of F.fractions){const f=p.frames*fraction;at=f/.06;const nativeFrame=host.__sixBodyPrivateNativeFrame064();assert(Number.isFinite(nativeFrame),'NaN in actual MFX nativeFrame '+species+'/'+stage.name+'/'+side+'/'+f);
     if(stage.name==='store'&&species===505){assert.equal(nativeFrame,f/p.frames*raw.frames);assert(nativeFrame>=0&&nativeFrame<=raw.frames);}
     if(species===504)assert.equal(nativeFrame,f,'Preserve original non-nativeEffects504 frame policy');
     for(const role of ['p1','p2'])finite(V.sprite(sequence.visual,nativeFrame,role,side,side==='p1'?'p2':'p1'));
     finite(V.camera(sequence.visual,nativeFrame,side,side==='p1'?'p2':'p1'));finite(V.background(sequence.visual,nativeFrame,side));finite(V.hud(sequence.visual,nativeFrame,side));
     assert.equal(JSON.stringify(sequence),frozen);assert.deepEqual(plain(M.active.sequence.events),plain(raw.events));
    }
    if(stage.name==='store'){assert.equal(sequence.nativeAnchor,0);assert.equal(sequence.customImpact,0);}
    assert.equal(host.BattleReactions.sample(p,p.impact+12,side==='p1'?'p2':'p1',species,!!context.miss)===null,stage.name!=='release'||!!context.miss,'Prepare/store never acquire release receiver');
   }finally{M.cancel();await playing;}
   assert.equal(M.active,null);assert.equal(JSON.stringify(observe(session)),nativeFrozen);assert.equal(JSON.stringify(nativeMove),nativeOriginal);contexts++;
  }
  assert.equal(contexts,24);assert(loadedEffectImages.has('assets/move-fx/283-0.png'),'Actual original store texture must be decoded');
 }finally{M.cancel();host.__sixBodyPrivateNativeFrame064=null;host.__fixtureHostCleanup?.();if(global.gc)global.gc();await new Promise(r=>setImmediate(r));}
});


// Same qualified authored transport method: declared UNIT owner and successful
// real R6 draws; this is not an original Game/Arena or audible PCM assertion.
test('six original body suppliers protect real articulation and BR landmarks with original native variants and sparse actual MFX ACKs',async()=>{
 const fixturePath=process.env.SOFFIOLIEVE_SIX_BODY_CLOCK_FIXTURE||path.join(__dirname,'fixtures/six-body-clock064.json'),F=JSON.parse(fs.readFileSync(fixturePath,'utf8')),D=F.inlineDefinitions||JSON.parse(fs.readFileSync(F.definitions,'utf8')),repo=process.env.SOFFIOLIEVE_TEST_REPO||F.repo||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_SIX_BODY_SOURCE_ROOT||F.sourceRoot||path.join(repo,'src');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),selected=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=new Set();let at=0,prepared=0,finished=0,cancelled=0,wrongMap502=0,bankDecodes=0,effectImageDecodes=0;
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);surfaces.add(a);return a;};c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.Image=class{constructor(){this.complete=true;}set src(v){}addEventListener(){}};c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;c.performance={now:()=>at};
 c.RuntimeAssets={json:async rel=>JSON.parse(fs.readFileSync(path.join(site,rel),'utf8')),image:async rel=>{if(rel.startsWith('assets/animated/'))bankDecodes++;else{assert(rel.startsWith('assets/move-fx/')||rel.startsWith('assets/battle-backgrounds/'),'Unexpected image dependency '+rel);effectImageDecodes++;}const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 for(const name of ['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','emboar-moves.js','unfezant-moves.js','battle-context.js']){const a=path.join(selected,name),b=path.join(repo,'src',name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});}
 const B=c.BattlePresentation,M=c.MoveFX,R6=c.ROM_SPRITE_ANIM,plain=x=>JSON.parse(JSON.stringify(x));let checked=0;
 function action(row,side,miss=false,receiver=496){const context={...(row.context||row.sourceContext||{})},p=c.SpeciesMoves.select(row.profile.species,row.profile.id,context),cryIds={p1:side==='p1'?p.species:receiver,p2:side==='p2'?p.species:receiver},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],context),source={compiler:M.timeline,side,context:{...context,phase:choice.phase},cryIds,audioCryIds:{...cryIds},variant:choice.variant,miss,targetSide:p.target==='self'?side:side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[p.id],choice.variant,0,side,source.context),seq=c.SpeciesMoves.timeline(raw,p);assert.deepEqual(plain(p),row.profile);return{p,raw,seq,source,plan:B.authored(p,seq,source)};}
 try{
  assert.equal(D.definitions.length,207);assert.equal(D.bodyProfileVariants,194);assert.equal(D.incomingRealNativeProfiles,13);
  const variants=[...D.definitions,...D.definitions.filter(d=>[91,168,280].includes(d.profile.id)).map(d=>({...d,context:{...(d.context||{}),phase:1}}))];
  for(const row of variants)for(const side of ['p1','p2'])for(const miss of [false,true]){
   const a=action(row,side,miss);assert(a.plan,'Actual six-body definition or incoming BR source lacks protected clock '+a.p.species+'/'+a.p.id+'/'+side+'/'+miss);assert.equal(a.plan.duration,a.p.frames);
   const before=JSON.stringify(a.seq);assert(a.plan.keys.includes(a.p.impact));assert(a.plan.keys.includes(a.p.frames));for(const e of a.seq.audio)assert(a.plan.keys.includes(e.start));
   // A real unprotected sparse clock loses the body wind, not merely a count.
   if(!row.incomingOnly){const sparse=B.create({duration:a.p.frames,keys:[],now:0});sparse.presented(sparse.begin(0),0);assert.equal(sparse.begin(10000).frame,a.p.frames);assert.equal(c.SpeciesMoves.sample(a.p,a.p.frames,side,miss).wind,0);assert(c.SpeciesMoves.sample(a.p,a.p.frames*.3,side,miss).wind>0);}
   for(const rate of [1,2,4]){const clock=B.create({...a.plan,now:0}),seen=[];let t=0;for(let i=0;!clock.snapshot().complete&&i<257;i++){const token=clock.begin(t);assert.equal(clock.begin(t+1),token);assert.equal(clock.presented({...token},t+1),false);assert.equal(clock.presented(token,t+2,{drawable:false}),false);assert.equal(clock.begin(t+1000),token);const ack=clock.presented(token,t+1001);assert(ack);seen.push(ack.frame);t+=10000*rate;}assert(clock.snapshot().complete);assert.deepEqual(plain(seen),plain(a.plan.keys));}
   const audio=B.authoredAudio(a.plan,a.seq.audio,{moveId:a.p.id,frames:a.p.frames,profileSpecies:a.p.species,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:a.source.targetSide,variant:a.source.variant,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss},c.NATIVE_AUDIO_BANK);assert.equal(audio.duration,a.p.frames);if(a.p.id===117&&a.p.storing)assert.deepEqual(plain(audio.plan.voices),[]);else{const bank=c.NATIVE_AUDIO_BANK.moves[a.p.id][a.source.variant],native=side==='p2'?bank.p2:bank;assert.deepEqual(plain(audio.plan),plain({frames:native.frames,voices:native.voices}));}assert.equal(B.authoredAudioAlive(a.plan),true);
   for(const bad of [{...a.p,name:a.p.name+'x'},{...a.p,frames:a.p.frames+1},{...a.p,foreign:true},{...a.p,nativeParentMap:0}])assert.equal(B.authored(bad,a.seq,a.source),null);
   assert.equal(B.authored(a.p,a.seq,{...a.source,compiler:()=>a.raw}),null);assert.equal(JSON.stringify(a.seq),before);checked++;
  }
  assert.equal(checked,variants.length*4);
  for(const row of D.definitions.filter(d=>d.incomingOnly))for(const receiver of D.bodySpecies)for(const side of ['p1','p2']){const a=action(row,side,false,receiver);assert(a.plan);const target=a.source.targetSide,pose=c.BattleReactions.sample(a.p,a.p.impact+12,target,receiver,false);assert(pose&&pose.kind===row.caseKind);const duration=['intimidated','distracted','alert'].includes(pose.kind)?38:a.p.id===35?54:32;for(const f of [.18,.45,.82])assert(a.plan.keys.includes(a.p.impact+Math.round(f*duration)));}
  for(const [id,frames]of [[10,90],[45,106]]){const p=c.SpeciesMoves.select(509,id,{}),source={compiler:M.timeline,side:'p1',context:{phase:0},cryIds:{p1:509,p2:509},audioCryIds:{p1:509,p2:509},targetSide:'p2',variant:0,miss:false},seq=c.SpeciesMoves.timeline(M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),p);assert.equal(p.frames,frames);assert.equal(B.bodySixScope064?.(p,source)||false,false);assert.equal(B.authored(p,seq,source),null);assert.equal(B.plan(p,seq),null);}
  const probeRow=D.definitions.find(r=>r.profile.species===496&&r.profile.id===15),guard=action(probeRow,'p1');assert(guard.plan);
  const sample=c.SpeciesMoves.sample;try{c.SpeciesMoves.sample=function(...a){return sample.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,guard.source),null);}finally{c.SpeciesMoves.sample=sample;}
  const compiler=M.timeline;try{M.timeline=function(...a){return compiler.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,{...guard.source,compiler:M.timeline}),null);}finally{M.timeline=compiler;}
  const native=c.NATIVE_AUDIO_BANK.moves[15][0],voice=native.voices[0],end=voice.end;try{voice.end=end-1;assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);}finally{voice.end=end;}
  const audioOptions={moveId:guard.p.id,frames:guard.p.frames,profileSpecies:guard.p.species,profileKey:guard.p.key,profileKind:guard.p.kind,side:'p1',targetSide:'p2',variant:0,nativeWaitGroups:false,cryIds:guard.source.audioCryIds,requiredKeys:guard.plan.keys,speed:1,playbackSpeed:1,miss:false};assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,cryIds:{p1:495,p2:496}},c.NATIVE_AUDIO_BANK),/Six-body/);assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,speed:8},c.NATIVE_AUDIO_BANK),/Six-body/);
  const pause=B.create({...guard.plan,now:0});pause.presented(pause.begin(0),0);const stale=pause.begin(10000);pause.pause(10001);pause.resume(20000);const fresh=pause.begin(30000);assert.equal(fresh.frame,stale.frame);assert.equal(pause.presented(stale,30000),false);assert(pause.presented(fresh,30001));pause.cancel();assert.equal(pause.begin(40000),null);
  c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Six-body silently used legacy unprotected timer');}};
  c.AudioEngine={cancelMove(){},beginMove(){throw Error('Six-body used legacy audio');},preloadMove:async()=>{},preparePresentation:async(events,options)=>{const a=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;return{canPresent(){return B.authoredAudioAlive(options.authoredPresentation);},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(f){assert(a.keys.includes(f));},pause(){},resume(){},cancel(){cancelled++;},finish:async()=>{finished++;}};}};
  const probes=[[496,15,{}],[499,52,{}],[502,534,{}],[505,117,{phase:1}],[507,33,{}],[509,154,{}],[509,289,{phase:1}]];
  const work=canvas(192,160),ctx=work.getContext('2d');
  for(const [species,id,context]of probes)for(const side of ['p1','p2'])for(const rate of [1,2,4]){
   const cryIds={p1:species,p2:species},other=side==='p1'?'p2':'p1';await R6.prepare([{id:species,back:true},{id:species,back:false}],{gate:false});
   if(species===502){const row=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===502&&r.profile.id===id),bad=action(row,side,false,502);assert(bad.plan);const bank=R6.cache['502-'+(side==='p1'?'back':'front')],parent=bank.data.parent[0].frames[0],original=parent[0];assert.equal(original,1);try{parent[0]=0;assert.throws(()=>B.authoredCurrent(bad.plan,undefined,true),/Six-body original parent\/map unavailable graphic=502 side=p[12] actual=0 expected=1/);}finally{parent[0]=original;}assert.equal(B.authoredCurrent(bad.plan,undefined,true),true);wrongMap502++;}
   c.session={battle:{p1:{active:[{species:{num:species}}]},p2:{active:[{species:{num:species}}]}}};const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:species,altered:false,bankReady:true},p2:{graphic:species,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};c.GameSpeed.rate=rate;at=0;
   await M.preload(id);let settled=false,error;const playing=M.play(id,side,{cryIds,context,targetSide:other}).then(()=>{settled=true;},e=>{error=e;});try{
    for(let n=0;!M.active&&!settled&&!error&&n<64;n++)await new Promise(r=>setImmediate(r));if(error)throw error;assert(M.active?.presentationClock,'Actual MFX lacks six-body clock');const keys=plain(M.active.presentationClock.snapshot().required),seen=[];
    const acquired=M.active.authoredOwner064.plan,bank=R6.cache[species+'-'+(side==='p1'?'back':'front')],image=bank.image;try{bank.image={};assert.throws(()=>B.authoredCurrent(acquired),/Six-body/);}finally{bank.image=image;}assert.equal(B.authoredCurrent(acquired),true);
    for(let n=0;M.active&&!settled&&!error&&n<257;n++){at+=10000*rate;const record=M.beginArenaFrame();assert(record);const f=record.token.frame;
     for(const role of ['p1','p2']){const pose=M.speciesPose(role,species);ctx.clearRect(0,0,192,160);assert.equal(R6.draw(ctx,species,role==='p1',96,148,1,0,true,pose),true);M.markArenaActor(role,species);}
     const ack=M.presentedArenaFrame(M.active.presentationRecord);assert(ack);seen.push(f);for(let k=0;k<8;k++)await Promise.resolve();
    }
    if(error)throw error;assert(settled);assert.deepEqual(seen,keys);await playing;
   }finally{M.cancel();await playing;}
   // Same native LRU bank/layer lifetime as the source-body producer and game.
   // Cached canvases stay intact until the original final cleanup.
   // Observe the actual native backing once per completed action, as source raster tests do.
   const observedRGBA=ctx.getImageData(0,0,1,1).data;assert.equal(observedRGBA.length,4);R6.prune();const stats=R6.cacheStats(),surfaceBytes=[...surfaces].reduce((n,a)=>n+a.width*a.height*4,0);assert(stats.entries<=12&&!stats.overBudget&&!stats.layers.overBudget,'Original R6 cache bounds');assert(surfaces.size<=1024&&surfaceBytes<=16*1024*1024,'Explicit small fixture surface bound');global.gc?.();await new Promise(r=>setImmediate(r));assert(process.memoryUsage().rss<=419430400);
  }
  assert.equal(prepared,42);assert.equal(finished,42);assert(cancelled>=prepared);assert.equal(wrongMap502,6);assert.equal(bankDecodes,12,'Two native atlases per six suppliers, reused across roles and rates');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');
 }finally{M.cancel();for(const k of Object.keys(R6.cache))delete R6.cache[k];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of surfaces)a.width=a.height=1;surfaces.clear();c.__fixtureHostCleanup?.();global.gc?.();await new Promise(r=>setImmediate(r));}
});
test('clock12 preserves original variants audio and old194 while new eligible suppliers and incoming BR use sparse actual MFX ACKs',async()=>{
 global.gc?.();await new Promise(r=>setImmediate(r)); // Previous large VM lifetimes end BEFORE creating this host.
 const fixturePath=process.env.SOFFIOLIEVE_TWELVE_BODY_CLOCK_FIXTURE||path.join(__dirname,'fixtures/twelve-body-clock064.json'),F=JSON.parse(fs.readFileSync(fixturePath,'utf8')),D=F.inlineDefinitions||JSON.parse(fs.readFileSync(F.definitions,'utf8')),table=F.inlineTable||JSON.parse(fs.readFileSync(F.table,'utf8')),repo=process.env.SOFFIOLIEVE_TEST_REPO||F.repo||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_SIX_BODY_SOURCE_ROOT||F.sourceRoot||path.join(repo,'src');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),selected=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=new Set();let at=0,prepared=0,finished=0,cancelled=0,wrongMap502=0,bankDecodes=0,effectImageDecodes=0;
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);surfaces.add(a);return a;};c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.Image=class{constructor(){this.complete=true;}set src(v){}addEventListener(){}};c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;c.performance={now:()=>at};
 c.RuntimeAssets={json:async rel=>JSON.parse(fs.readFileSync(path.join(site,rel),'utf8')),image:async rel=>{if(rel.startsWith('assets/animated/'))bankDecodes++;else{assert(rel.startsWith('assets/move-fx/')||rel.startsWith('assets/battle-backgrounds/'),'Unexpected image dependency '+rel);effectImageDecodes++;}const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 for(const name of ['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','emboar-moves.js','unfezant-moves.js','battle-context.js']){const a=path.join(selected,name),b=path.join(repo,'src',name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});}
 const B=c.BattlePresentation,M=c.MoveFX,R6=c.ROM_SPRITE_ANIM,plain=x=>JSON.parse(JSON.stringify(x));let checked=0,declined=0,oldChecked=0,incomingChecked=0;
 function action(row,side,miss=false,receiver=496){const context={...(row.context||row.sourceContext||{})},p=c.SpeciesMoves.select(row.profile.species,row.profile.id,context),cryIds={p1:side==='p1'?p.species:receiver,p2:side==='p2'?p.species:receiver},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],context),source={compiler:M.timeline,side,context:{...context,phase:choice.phase},cryIds,audioCryIds:{...cryIds},variant:choice.variant,miss,targetSide:p.target==='self'?side:side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[p.id],choice.variant,0,side,source.context),seq=c.SpeciesMoves.timeline(raw,p);assert.deepEqual(plain(p),row.profile);if(row.autoContext){const automatic=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],row.autoContext);assert.equal(choice.phase,row.phase);assert.equal(choice.variant,row.variant);assert.equal(automatic.phase,choice.phase);assert.equal(automatic.variant,choice.variant);const autoRaw=M.timeline(c.ROM_MOVE_FX.moves[p.id],automatic.variant,0,side,row.autoContext);assert.equal(raw.frames,row.audio.originalRawRootFrames);assert.equal(autoRaw.frames,raw.frames);assert.deepEqual(plain(autoRaw.audio),plain(raw.audio));}for(const k of ['frames','nativeFrames','nativeAnchor','customImpact'])assert(Number.isFinite(seq[k]));return{p,raw,seq,source,plan:B.authored(p,seq,source)};}
 try{
  assert.equal(D.definitions.length,386);assert.equal(D.bodyProfileVariants,373);assert.equal(D.incomingRealNativeProfiles,13);assert.equal(table.runtimeContextRows,187);assert.equal(table.controlRows,1);
  const variants=table.rows.filter(r=>!r.classification),control=table.rows.find(r=>r.classification);assert.equal(variants.length,187);assert.equal(variants.filter(r=>r.fallbackOnly165).length,6);
  for(const row of D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species))){const a=action(row,'p1');assert(a.plan,'Preserved old194 owner missing');assert.equal(a.plan.duration,a.p.frames);assert(a.plan.keys.includes(a.p.frames));oldChecked++;}assert.equal(oldChecked,194);
  for(const side of ['p1','p2']){const a=action(control,side);assert.equal(a.plan,null,'false0 Volo raster control must not acquire owner');}
  for(const row of variants)for(const side of ['p1','p2'])for(const miss of [false,true]){
   const a=action(row,side,miss);if(row.autoContext.preparing&&row.id===19){assert.equal(a.plan,null,'True Volo preparation remains explicit preparing-only91 fallback');declined++;continue;}assert(a.plan,'Clock12 required owner absent '+a.p.species+'/'+a.p.id+'/'+side+'/phase'+a.source.context.phase);assert.equal(a.plan.duration,a.p.frames);
   const before=JSON.stringify(a.seq);if(side==='p1'&&!miss){const extraContext={item:'',types:F.primaryEnglishTypes[a.p.species],screens:false,hitIndex:0,weather:'',events:[],chargeMove:[19,91].includes(a.p.id),preparing:false,combo:false,...a.source.context};const extraProfile=c.SpeciesMoves.select(a.p.species,a.p.id,extraContext);assert.deepEqual(plain(extraProfile),plain(a.p));const extraPlan=B.authored(a.p,a.seq,{...a.source,context:extraContext});assert(extraPlan,'Legitimate Game/UI extra fields must remain eligible');}assert(a.plan.keys.includes(a.p.impact));assert(a.plan.keys.includes(a.p.frames));for(const e of a.seq.audio)assert(a.plan.keys.includes(e.start));
   // A real unprotected sparse clock loses the body wind, not merely a count.
   if(!row.incomingOnly){const sparse=B.create({duration:a.p.frames,keys:[],now:0});sparse.presented(sparse.begin(0),0);assert.equal(sparse.begin(10000).frame,a.p.frames);assert.equal(c.SpeciesMoves.sample(a.p,a.p.frames,side,miss).wind,0);assert(c.SpeciesMoves.sample(a.p,a.p.frames*.3,side,miss).wind>0);}
   for(const rate of [1,2,4]){const clock=B.create({...a.plan,now:0}),seen=[];let t=0;for(let i=0;!clock.snapshot().complete&&i<257;i++){const token=clock.begin(t);assert.equal(clock.begin(t+1),token);assert.equal(clock.presented({...token},t+1),false);assert.equal(clock.presented(token,t+2,{drawable:false}),false);assert.equal(clock.begin(t+1000),token);const ack=clock.presented(token,t+1001);assert(ack);seen.push(ack.frame);t+=10000*rate;}assert(clock.snapshot().complete);assert.deepEqual(plain(seen),plain(a.plan.keys));}
   const audio=B.authoredAudio(a.plan,a.seq.audio,{moveId:a.p.id,frames:a.p.frames,profileSpecies:a.p.species,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:a.source.targetSide,variant:a.source.variant,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss},c.NATIVE_AUDIO_BANK);assert.equal(audio.duration,a.p.frames);if(a.p.id===117&&a.p.storing)assert.deepEqual(plain(audio.plan.voices),[]);else{const bank=c.NATIVE_AUDIO_BANK.moves[a.p.id][a.source.variant],native=side==='p2'?bank.p2:bank;assert.deepEqual(plain(audio.plan),plain({frames:native.frames,voices:native.voices}));}assert.equal(B.authoredAudioAlive(a.plan),true);
   for(const bad of [{...a.p,name:a.p.name+'x'},{...a.p,frames:a.p.frames+1},{...a.p,foreign:true},{...a.p,nativeParentMap:0}])assert.equal(B.authored(bad,a.seq,a.source),null);
   assert.equal(B.authored(a.p,a.seq,{...a.source,compiler:()=>a.raw}),null);assert.equal(JSON.stringify(a.seq),before);checked++;
  }
  assert.equal(declined,4);assert.equal(checked,(variants.length-1)*4);assert.equal(checked,744);
  for(const row of D.definitions.filter(d=>d.incomingOnly))for(const receiver of F.newSpecies)for(const side of ['p1','p2']){const a=action(row,side,false,receiver);assert(a.plan);incomingChecked++;const target=a.source.targetSide,pose=c.BattleReactions.sample(a.p,a.p.impact+12,target,receiver,false);assert(pose&&pose.kind===row.caseKind);const duration=['intimidated','distracted','alert'].includes(pose.kind)?38:a.p.id===35?54:32;for(const f of [.18,.45,.82])assert(a.plan.keys.includes(a.p.impact+Math.round(f*duration)));}
  assert.equal(incomingChecked,13*6*2);
  for(const row of variants.filter(r=>r.id===91||r.id===19))for(const side of ['p1','p2']){const a=action(row,side);assert.equal(B.authored(a.p,a.seq,{...a.source,hiddenSides:[side]}),null,'Hidden original owner must decline');}
  for(const [id,frames]of [[10,90],[45,106]]){const p=c.SpeciesMoves.select(509,id,{}),source={compiler:M.timeline,side:'p1',context:{phase:0},cryIds:{p1:509,p2:509},audioCryIds:{p1:509,p2:509},targetSide:'p2',variant:0,miss:false},seq=c.SpeciesMoves.timeline(M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),p);assert.equal(p.frames,frames);assert.equal(B.bodySixScope064?.(p,source)||false,false);assert.equal(B.authored(p,seq,source),null);assert.equal(B.plan(p,seq),null);}
  const probeRow=D.definitions.find(r=>r.profile.species===511&&r.profile.id===10),guard=action(probeRow,'p1');assert(guard.plan);
  const sample=c.SpeciesMoves.sample;try{c.SpeciesMoves.sample=function(...a){return sample.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,guard.source),null);}finally{c.SpeciesMoves.sample=sample;}
  const compiler=M.timeline;try{M.timeline=function(...a){return compiler.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,{...guard.source,compiler:M.timeline}),null);}finally{M.timeline=compiler;}
  const native=c.NATIVE_AUDIO_BANK.moves[guard.p.id][0],voice=native.voices[0],end=voice.end;try{voice.end=end-1;assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);}finally{voice.end=end;}
  const audioOptions={moveId:guard.p.id,frames:guard.p.frames,profileSpecies:guard.p.species,profileKey:guard.p.key,profileKind:guard.p.kind,side:'p1',targetSide:'p2',variant:0,nativeWaitGroups:false,cryIds:guard.source.audioCryIds,requiredKeys:guard.plan.keys,speed:1,playbackSpeed:1,miss:false};assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,cryIds:{p1:495,p2:496}},c.NATIVE_AUDIO_BANK),/Six-body/);assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,speed:8},c.NATIVE_AUDIO_BANK),/Six-body/);
  for(const badSource of [{...guard.source,effect:{}},{...guard.source,hiddenSides:['p2']},{...guard.source,context:{...guard.source.context,nativeWaitGroups:true}},{...guard.source,variant:1}])assert.equal(B.authored(guard.p,guard.seq,badSource),null);
  for(const extra of [{variant:1},{miss:true},{nativeWaitGroups:true},{requiredKeys:[...guard.plan.keys,999]}])assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,...extra},c.NATIVE_AUDIO_BANK),/Six-body/);
  const cryRow=D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species)).find(r=>{const ctx={...(r.context||r.sourceContext||{})},move=c.ROM_MOVE_FX.moves[r.profile.id],choice=c.BattleContext.choose(move,ctx);return move.variants[choice.variant].commands.some(([op])=>op===67);});assert(cryRow,'Original ControlCry specimen required');const cry=action(cryRow,'p1');assert(cry.plan);const cryEvent=cry.seq.audio.find(e=>e.kind==='cry');assert(cryEvent);const cryStart=cryEvent.start;try{cryEvent.start+=.25;assert.throws(()=>B.authoredCurrent(cry.plan),/Six-body/);}finally{cryEvent.start=cryStart;}assert.equal(B.authoredCurrent(cry.plan),true);
  // Original525 body/ground defaults must already be settled before capture.
  const bodyRow=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===525&&r.profile.id===153),bodyGuard=action(bodyRow,'p1');assert(bodyGuard.plan,'Actual525153 owner after legitimate original selector settlement');
  const bodyRig=c.ChapterMoves.rigs[525];assert.equal(c.Route3Moves.rigs[525],bodyRig);assert.deepEqual(plain(bodyRig.body),[0,-.5]);const rigJSON=JSON.stringify(bodyRig),bodyX=bodyRig.body[0];
  try{bodyRig.body[0]=bodyX+.125;assert.throws(()=>B.authoredCurrent(bodyGuard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(bodyGuard.plan),/Six-body/);assert.equal(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),null,'No silently refreshed factory snapshot after acquired body mutation');}
  finally{bodyRig.body[0]=bodyX;}
  assert.equal(JSON.stringify(bodyRig),rigJSON);assert.equal(B.authoredCurrent(bodyGuard.plan),true);assert(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),'Restored original exact factory is eligible again');
  const pause=B.create({...guard.plan,now:0});pause.presented(pause.begin(0),0);const stale=pause.begin(10000);pause.pause(10001);pause.resume(20000);const fresh=pause.begin(30000);assert.equal(fresh.frame,stale.frame);assert.equal(pause.presented(stale,30000),false);assert(pause.presented(fresh,30001));pause.cancel();assert.equal(pause.begin(40000),null);
  c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Six-body silently used legacy unprotected timer');}};
  c.AudioEngine={cancelMove(){},beginMove(){throw Error('Six-body used legacy audio');},preloadMove:async()=>{},preparePresentation:async(events,options)=>{const a=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;return{canPresent(){return B.authoredAudioAlive(options.authoredPresentation);},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(f){assert(a.keys.includes(f));},pause(){},resume(){},cancel(){cancelled++;},finish:async()=>{finished++;}};}};
  const probes=[[511,10,{}],[513,122,{}],[515,55,{}],[522,209,{}],[525,33,{}],[527,16,{}]];
  const work=canvas(192,160),ctx=work.getContext('2d');
  for(const [species,id,context]of probes)for(const side of ['p1','p2'])for(const rate of [1,2,4]){
   const cryIds={p1:species,p2:species},other=side==='p1'?'p2':'p1';await R6.prepare([{id:species,back:true},{id:species,back:false}],{gate:false});
   const row=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===species&&r.profile.id===id),bad=action(row,side,false,species);assert(bad.plan);const originalBank=R6.cache[species+'-'+(side==='p1'?'back':'front')],parent=originalBank.data.parent[0].frames[0],original=parent[0];assert.equal(original,0,'New six original banks start at exact MAP0');try{parent[0]=1;assert.throws(()=>B.authoredCurrent(bad.plan,undefined,true),/Six-body original parent\/map unavailable/);}finally{parent[0]=original;}assert.equal(B.authoredCurrent(bad.plan,undefined,true),true);wrongMap502++;
   c.session={battle:{p1:{active:[{species:{num:species}}]},p2:{active:[{species:{num:species}}]}}};const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:species,altered:false,bankReady:true},p2:{graphic:species,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};view.roles[side].altered=true;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan}),'UNVERIFIED_ALTERED_VISUAL_BODY');view.roles[side].altered=false;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan,hiddenSides:[other]}),'UNVERIFIED_HIDDEN_SIDES');c.GameSpeed.rate=rate;at=0;
   await M.preload(id);let settled=false,error;const playing=M.play(id,side,{cryIds,context,targetSide:other}).then(()=>{settled=true;},e=>{error=e;});try{
    for(let n=0;!M.active&&!settled&&!error&&n<64;n++)await new Promise(r=>setImmediate(r));if(error)throw error;assert(M.active?.presentationClock,'Actual MFX lacks six-body clock');const keys=plain(M.active.presentationClock.snapshot().required),seen=[];
    const acquired=M.active.authoredOwner064.plan,bank=R6.cache[species+'-'+(side==='p1'?'back':'front')],image=bank.image;try{bank.image={};assert.throws(()=>B.authoredCurrent(acquired),/Six-body/);}finally{bank.image=image;}assert.equal(B.authoredCurrent(acquired),true);
    for(let n=0;M.active&&!settled&&!error&&n<257;n++){at+=10000*rate;const record=M.beginArenaFrame();assert(record);const f=record.token.frame;
     for(const role of ['p1','p2']){const pose=M.speciesPose(role,species);ctx.clearRect(0,0,192,160);assert.equal(R6.draw(ctx,species,role==='p1',96,148,1,0,true,pose),true);M.markArenaActor(role,species);}
     const ack=M.presentedArenaFrame(M.active.presentationRecord);assert(ack);seen.push(f);for(let k=0;k<8;k++)await Promise.resolve();
    }
    if(error)throw error;assert(settled);assert.deepEqual(seen,keys);await playing;
   }finally{M.cancel();await playing;}
   // Same native LRU bank/layer lifetime as the source-body producer and game.
   // Cached canvases stay intact until the original final cleanup.
   // Observe the actual native backing once per completed action, as source raster tests do.
   const observedRGBA=ctx.getImageData(0,0,1,1).data;assert.equal(observedRGBA.length,4);R6.prune();const stats=R6.cacheStats(),surfaceBytes=[...surfaces].reduce((n,a)=>n+a.width*a.height*4,0);assert(stats.entries<=12&&!stats.overBudget&&!stats.layers.overBudget,'Original R6 cache bounds');assert(surfaces.size<=1024&&surfaceBytes<=16*1024*1024,'Explicit small fixture surface bound');global.gc?.();await new Promise(r=>setImmediate(r));assert(process.memoryUsage().rss<=419430400);
  }
  assert.equal(prepared,36);assert.equal(finished,36);assert(cancelled>=prepared);assert.equal(wrongMap502,36);assert.equal(bankDecodes,12,'Two native atlases per NEW six suppliers, reused across roles and rates');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');
  console.log('CLOCK12_SCOPE '+JSON.stringify({actualSession:false,unitOwnerFragment:true,catalogue178:true,nativeContextRows:187,false0ControlRows:1,diagnostic165Rows:6,eligibleVisibleContexts:186,declinedPreparingVoloContexts:1,eligibleRoleMissCases:checked,old194:oldChecked,incoming13x6x2:incomingChecked,actualMFXActions:prepared,usualHiddenChargeFlow:'FALLBACK_NOT_CLOCK_PASS',unverifiedSpecies:true}));
 }finally{M.cancel();for(const k of Object.keys(R6.cache))delete R6.cache[k];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of surfaces)a.width=a.height=1;surfaces.clear();c.__fixtureHostCleanup?.();global.gc?.();await new Promise(r=>setImmediate(r));}
});

// Actual native Session/UI per-hit contracts; not a Game/Arena/audio-output assertion.
test('native multihit EN lookup preserves genuine hit limits and immutable GEN5 ownership for real per-hit contexts',async()=>{
 global.gc?.();await new Promise(r=>setImmediate(r));
 const repo=process.env.SOFFIOLIEVE_TEST_REPO||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_MULTIHIT_SOURCE_ROOT||process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),scope=Number(process.env.SOFFIOLIEVE_MULTIHIT_SCOPE||25),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=[],priorCwd=process.cwd();assert([12,18,25].includes(scope));
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),plain=x=>JSON.parse(JSON.stringify(x));
 c.Image=C.Image;c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');const a=C.createCanvas(1,1);surfaces.push(a);return a;}};c.performance={now:()=>0};c.GameSpeed={rate:1,now:()=>0};c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;
 const runtime=['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','emboar-moves.js','unfezant-moves.js','battle-context.js','battle-events.js'];
 for(const name of runtime){const a=path.join(sourceRoot,name),b=path.join(repo,'src',name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});}
 const ui=fs.readFileSync(path.join(repo,'src/battle-ui.js'),'utf8').split(/\r?\n/);for(const name of ['moveVisualMultihit','moveVisualHitEvents']){const fn=ui.find(s=>s.startsWith('function '+name+'('));assert(fn);vm.runInContext(fn,c,{filename:'actual-canonical-BattleUI-'+name});}
 const nativeCases=function nativeMultihitCases(c,events,assert,plain){
 const seed=[1,2,3,4],cases=[],sessions=[];
 const observe=s=>({p1:s.snapshot('p1'),p2:s.snapshot('p2'),log:[...s.battle.log]});
 const specs=[{species:525,name:'Boldore',id:350},{species:531,name:'Audino',id:3},{species:539,name:'Sawk',id:24}];
 function slices(parsed,actor,id){const out=[];for(let i=0;i<parsed.length;i++){const e=parsed[i];if(e.kind!=='move'||e.side!==actor||c.GEN5.dex.moves.get(e.args[0]).num!==id)continue;let following=parsed.slice(i+1),stop=following.findIndex(x=>['move','cant','turn'].includes(x.kind));if(stop>=0)following=following.slice(0,stop);out.push({e,following});}return out;}
 for(const spec of specs)for(const side of ['p1','p2'])for(const want of ['HIT','MISS']){
  const team=(name,level,id)=>[{name,level,gender:'M',moves:[id]}],actor=team(spec.name,30,spec.id),foe=team(want==='HIT'?'Gurdurr':'Audino',100,want==='HIT'?43:148),s=new c.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:seed.slice()}),turns=[];let cursor=s.battle.log.length,found=false;
  for(let turn=0;turn<(want==='HIT'?6:10)&&!found;turn++){
   const before=observe(s);s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after=observe(s);turns.push({before,after,raw});assert.equal(after[side].moves[0].left,before[side].moves[0].left-1,'One genuine PP per native command, not per hit');
   for(const {e,following}of slices(parsed,side,spec.id)){
    const native=c.GEN5.dex.moves.get(e.args[0]);assert.equal(native.num,spec.id);assert(c.moveVisualMultihit(e,following));const hits=c.moveVisualHitEvents(e,following),miss=following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind)),limits=Array.isArray(native.multihit)?Array.from(native.multihit):[native.multihit,native.multihit];assert.deepEqual(limits,spec.id===24?[2,2]:[2,5]);
    if(miss){assert.equal(hits.length,0);if(want!=='MISS')continue;}else{const count=following.find(x=>x.kind==='-hitcount');assert(count);assert.equal(Number(count.args[0]),hits.length);assert(hits.length>=limits[0]&&hits.length<=limits[1]);if(want!=='HIT')continue;}
    for(let hitIndex=0;hitIndex<(miss?1:hits.length);hitIndex++){
     const context={events:following,chargeMove:!!native.flags.charge,preparing:e.args.includes('[still]'),hitCount:hits.length,hitIndex},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[spec.id],context),factoryContext={...context,phase:choice.phase},profile=c.SpeciesMoves.select(spec.species,spec.id,factoryContext);assert(profile&&profile.id===spec.id&&profile.species===spec.species);assert.equal(profile.hitCount,undefined);assert.equal(profile.hitIndex,undefined);if(spec.species===531)assert.equal(profile.frames,126,'One palm UNIT per actual invocation, no four authored strokes');
     cases.push({species:spec.species,id:spec.id,side,want,miss,cryIds:{p1:s.active('p1').species.num,p2:s.active('p2').species.num},context:plain(factoryContext),choice:plain(choice),profile:plain(profile),limits,source:'Real GEN5 Session protocol -> original UI hit-event filter -> actual original choice/select; not executed MoveFX.play'});
    }found=true;
   }
  }
  assert(found,'Bounded genuine '+spec.species+'/'+spec.id+'/'+side+' '+want+' not observed; no forced RNG/result, no owner retry');sessions.push({species:spec.species,id:spec.id,side,want,seed,turns,firstObservedOnlyExported:true,missesOrHitsBeforeWantedResultPreserved:true});
 }

 // Genuine first-hit KO: Root proved nominal [2,5] can realize one hit, both roles.
 for(const side of ['p1','p2']){
  const other=side==='p1'?'p2':'p1',actor=[{name:'Audino',level:54,moves:[3]}],foe=[{name:'Patrat',level:2,moves:[33]}],s=new c.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:seed.slice()}),turns=[];let cursor=s.battle.log.length,found=false;
  for(let turn=0;turn<6&&!found;turn++){
   const a=s.active(side),target=s.active(other),before={actor:s.snapshot(side),foe:s.snapshot(other),hp:target.hp,maxhp:target.maxhp,level:target.level,pp:a.moveSlots[0].pp};assert.equal(before.level,2);assert.equal(before.hp,before.maxhp);
   s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after={actor:s.snapshot(side),foe:s.snapshot(other),hp:target.hp,pp:a.moveSlots[0].pp};turns.push({before,after,raw});assert.equal(after.pp,before.pp-1);
   for(const {e,following}of slices(parsed,side,3)){
    const native=c.GEN5.dex.moves.get(e.args[0]),hits=c.moveVisualHitEvents(e,following),miss=following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind));assert(c.moveVisualMultihit(e,following));assert.deepEqual(Array.from(native.multihit),[2,5]);if(miss){assert.equal(hits.length,0);continue;}
    assert.equal(after.hp,0);assert.equal(hits.length,1,'Real original first-hit KO produces UI realized count1');const marker=following.find(x=>x.kind==='-hitcount');assert(marker);assert.equal(Number(marker.args[0]),1);
    const context={events:following,chargeMove:!!native.flags.charge,preparing:e.args.includes('[still]'),hitCount:hits.length,hitIndex:0},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[3],context),factoryContext={...context,phase:choice.phase},profile=c.SpeciesMoves.select(531,3,factoryContext);assert(profile&&profile.species===531&&profile.id===3);
    cases.push({species:531,id:3,side,want:'KO_ONE',miss:false,cryIds:{p1:s.active('p1').species.num,p2:s.active('p2').species.num},context:plain(factoryContext),choice:plain(choice),profile:plain(profile),limits:[2,5],source:'Original GEN5 Audino54 -> full HP Patrat2 native first-hit KO -> original UI count1/index0; no supplied outcome'});found=true;
   }
  }
  assert(found,'Bounded genuine first-hit KO not observed');sessions.push({species:531,id:3,side,want:'KO_ONE',seed,turns,noHPOrCountMutation:true});
 }
 assert.equal(sessions.length,14);assert.equal(cases.filter(q=>q.miss).length,6);return{cases,sessions,realGEN5Turns:true,suppliedBattleOutcomes:false,actualMoveFXPlayExecuted:false,observedPositiveCounts:[...new Set(cases.filter(q=>!q.miss).map(q=>q.context.hitCount))].sort(),noSyntheticPositiveCounts:true};
};
 const B=c.BattlePresentation,M=c.MoveFX;let checked=0,outside=0,misses=0,main=null,extraNativeSessions=0,genuine56194Owned=0,heldSkyContextCount=0;
 function action(row){const context=plain(row.context),choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[row.id],context),p=c.SpeciesMoves.select(row.species,row.id,{...context,phase:choice.phase}),cryIds=row.cryIds||{p1:row.side==='p1'?row.species:533,p2:row.side==='p2'?row.species:533};assert.deepEqual(plain(p),row.profile);const source={compiler:M.timeline,side:row.side,context:{...context,phase:choice.phase},cryIds,audioCryIds:{...cryIds},variant:choice.variant,miss:row.miss,targetSide:row.side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[row.id],choice.variant,0,row.side,source.context),seq=c.SpeciesMoves.timeline(raw,p);return{p,source,seq,plan:B.authored(p,seq,source)};}
 function originalFunction(text,name){const at=text.indexOf('function '+name+'(');assert(at>=0);const open=text.indexOf('{',at);let depth=0,quote=null,escaped=false;for(let i=open;i<text.length;i++){const ch=text[i];if(quote){if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch===quote)quote=null;continue;}if(ch==='"'||ch==="'"||ch==='`'){quote=ch;continue;}if(ch==='{')depth++;else if(ch==='}'&&--depth===0)return text.slice(at,i+1);}throw Error('Missing production helper '+name);}
 try{
  process.chdir(site);
  const produced=nativeCases(c,c.BATTLE_EVENTS.events,assert,plain);assert(produced.realGEN5Turns&&produced.noSyntheticPositiveCounts);assert(produced.observedPositiveCounts.includes(1));assert.equal(produced.cases.filter(q=>q.want==='KO_ONE').length,2);assert.equal(c.GEN5.dex.moves.get(350),350,'Original numeric Dex getter passthrough must be documented, not treated as a Move');
  for(const row of produced.cases){const a=action(row),owned=row.species===525||[18,25].includes(scope)&&row.species===531||scope===25&&row.species===539;if(!owned){assert.equal(a.plan,null,'539/24 remains outside declared authored owner scope');outside++;continue;}assert(a.plan,'Native multihit owner missing '+row.species+'/'+row.id+'/'+row.side+'/'+row.want+'/hit'+row.context.hitIndex);assert.equal(B.authoredCurrent(a.plan,a.p),true);assert(a.plan.keys.includes(a.p.frames));checked++;if(row.miss)misses++;if(!main&&!row.miss)main=a;
   const n=c.GEN5.moves.find(x=>x.id===row.id);assert.equal(typeof n.en,'string');const move=c.GEN5.dex.moves.get(n.en);assert.equal(move.num,row.id);assert.deepEqual(plain(Array.isArray(move.multihit)?move.multihit:[move.multihit,move.multihit]),row.limits);
   for(const patch of [{hitCount:-1},{hitCount:row.limits[1]+1},{hitCount:String(row.context.hitCount)},{hitCount:2.5},{hitIndex:-1},{hitIndex:row.miss?1:row.context.hitCount},{hitIndex:'0'}]){assert.equal(B.authored(a.p,a.seq,{...a.source,context:{...a.source.context,...patch}}),null,'No nonnumber/outofrange count/index '+JSON.stringify(patch));}
   if(row.miss){assert.equal(row.context.hitCount,0);assert.equal(row.context.hitIndex,0);assert.equal(B.authored(a.p,a.seq,{...a.source,miss:false}),null);assert.equal(B.authored(a.p,a.seq,{...a.source,miss:1}),null);}
  }

  if(scope===25)for(const side of ['p1','p2']){
   const other=side==='p1'?'p2':'p1',actor=[{name:'Sigilyph',level:30,moves:[94]}],foe=[{name:'Audino',level:100,moves:[45]}],s=new c.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:[1,2,3,4]}),before=s.snapshot(side),cursor=s.battle.log.length;
   s.act('move 1',{opponentChoice:'move 1'});const parsed=c.BATTLE_EVENTS.events(s.battle.log.slice(cursor));assert.equal(s.snapshot(side).moves[0].left,before.moves[0].left-1);let found=false;
   for(let i=0;i<parsed.length;i++){const e=parsed[i];if(e.kind!=='move'||e.side!==side||c.GEN5.dex.moves.get(e.args[0]).num!==94)continue;let following=parsed.slice(i+1),stop=following.findIndex(x=>['move','cant','turn'].includes(x.kind));if(stop>=0)following=following.slice(0,stop);assert.equal(c.moveVisualMultihit(e,following),false);const native=c.GEN5.dex.moves.get(e.args[0]),context={events:following,chargeMove:!!native.flags.charge,preparing:e.args.includes('[still]')},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[94],context),factoryContext={...context,phase:choice.phase},profile=c.SpeciesMoves.select(561,94,factoryContext);assert(profile&&profile.species===561&&profile.id===94);const row={species:561,id:94,side,miss:following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind)),context:plain(factoryContext),profile:plain(profile),cryIds:{p1:s.active('p1').species.num,p2:s.active('p2').species.num}},a=action(row);assert.equal(B.bodySixScope064(a.p,a.source),true,'Current qualified FinGlyph561/94 owns its genuine ordinary command');assert(a.plan,'Genuine qualified561/94 current authored plan required');assert.equal(B.authoredCurrent(a.plan,a.p),true);genuine56194Owned++;found=true;}
   assert(found,'Original genuine561/94 move event required, no supplied outcome or fabricated MISS');extraNativeSessions++;
  }
  // Actual native level-up charge command remains outside authored Fin/Glyph.
  // Original UI capture/context functions consume real Session events. This is
  // a pure native/API boundary, not a Fly/SkyAttack renderer or Game assertion.
  if(scope===25){
   const uiPrivateStart064=ui.findIndex(line=>line.startsWith('const substituteNativeRounds064=')),uiPrivateEnd064=ui.findIndex(line=>line.startsWith('function moveVisualContext('));assert(uiPrivateStart064>=0&&uiPrivateEnd064>uiPrivateStart064,'Exact actual UI lexical context boundaries');const uiPrivateSource064=ui.slice(uiPrivateStart064,uiPrivateEnd064+1).join('\n');for(const declaration of ['const substituteNativeRounds064=','const substituteVisualProgress064=','let substituteVisualRecovery064=null;','const cancelSubstituteVisualRecovery064=','const captureSubstituteNativeRound064=','let visualBattleContext={};','function captureVisualContext(','function moveVisualMultihit(','function moveVisualHitEvents(','function moveVisualContext('])assert(uiPrivateSource064.includes(declaration),'Actual UI lexical declaration '+declaration);const uiNative=vm.runInContext('(()=>{'+uiPrivateSource064+';return Object.freeze({captureVisualContext,moveVisualContext,readVisualContext064:()=>visualBattleContext,recoveryPending064:()=>substituteVisualRecovery064!==null});})()',c,{filename:'actual-canonical-BattleUI-native-context-lexical-cluster'});assert.equal(uiNative.recoveryPending064(),false,'Native-only UI context probe starts without a recovery owner');
   const saved=new Map(['$','session','visualBattleContext'].map(k=>[k,{present:Object.hasOwn(c,k),value:c[k]}]));
   const skyNativeRecords=[];
   try{
    const rom=c.GEN5.species.find(p=>p.id===561),learn=rom.learnset.find(q=>q.id===143&&q.level<=54);assert(learn&&learn.level===51,'Actual ROM Sigilyph learns Aeroattacco at51; test actor54 is legal');
    const arenaElement={dataset:{animationHistory:'[]'}};c.$=id=>{assert.equal(id,'battle');return arenaElement;};
    for(const side of ['p1','p2']){
     const other=side==='p1'?'p2':'p1',actor=[{name:'Sigilyph',level:54,moves:[143]}],foe=[{name:'Audino',level:100,moves:[45]}],s=new c.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:[1,2,3,4]}),observe=()=>({p1:s.snapshot('p1'),p2:s.snapshot('p2'),PRNG:s.battle.prng.getSeed(),log:[...s.battle.log]}),record={side,move:143,learnability:{species:561,level:54,originalROMRow:{...learn}},initial:observe(),turns:[],contexts:[]};
     let initialPP=s.snapshot(side).moves[0].left;
     for(let turn=0;turn<2;turn++){
      c.session=s;assert.equal(uiNative.recoveryPending064(),false);uiNative.captureVisualContext();assert.equal(uiNative.recoveryPending064(),false,'Native SkyAttack capture creates no resource recovery');const captured=plain(uiNative.readVisualContext064()),before=observe(),cursor=s.battle.log.length;
      s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor),parsed=c.BATTLE_EVENTS.events(raw),after=observe();assert.equal(after[side].moves[0].left,turn===0?initialPP-1:before[side].moves[0].left,'Native charge consumes PP once, continuation does not refund or consume a second PP');
      const actual=parsed.filter(e=>e.kind==='move'&&e.side===side&&c.GEN5.dex.moves.get(e.args[0]).num===143);assert.equal(actual.length,1,'One genuine native SkyAttack event per actual turn');
      const e=actual[0],at=parsed.indexOf(e);let following=parsed.slice(at+1),stop=following.findIndex(x=>['move','cant','turn'].includes(x.kind));if(stop>=0)following=following.slice(0,stop);
      const preparing=e.args.includes('[still]');assert.equal(preparing,turn===0,'Actual first prepare and following release, not a supplied phase');
      if(preparing)assert.equal(after[other].hp,before[other].hp,'Native preparation is not fabricated damage');
      const beforeUI=JSON.stringify(observe());let context=null;
      for(let uiIndex=0;uiIndex<parsed.length;uiIndex++){const event=parsed[uiIndex];if(event.kind!=='move')continue;const nativeId=c.GEN5.dex.moves.get(event.args[0]).num;let actualFollowing=parsed.slice(uiIndex+1),end=actualFollowing.findIndex(x=>['move','cant','turn'].includes(x.kind));if(end>=0)actualFollowing=actualFollowing.slice(0,end);const actualContext=uiNative.moveVisualContext(event,{id:nativeId},actualFollowing,event.args.includes('[still]'));if(event===e)context=actualContext;}
      assert(context,'Actual actor context from original ordered UI move processing');assert.equal(JSON.stringify(observe()),beforeUI,'Original UI context extraction does not mutate native Session or PRNG');
      const choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[143],context),factoryContext={...context,phase:choice.phase},profile=c.SpeciesMoves.select(561,143,factoryContext);assert(profile&&profile.species===561&&profile.id===143);
      assert.equal(context.preparing,preparing);assert.equal(context.chargeMove,true);assert.equal(context.hitIndex,0);assert.equal(context.hitCount,undefined);
      const row={species:561,id:143,side,miss:following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind)),context:plain(factoryContext),profile:plain(profile),cryIds:{p1:s.active('p1').species.num,p2:s.active('p2').species.num}},a=action(row);
      for(const field of ['frames','nativeFrames','nativeAnchor','customImpact'])assert(Number.isFinite(a.seq[field]),'Original unowned charge sequence stays finite: '+field);
      assert.equal(B.bodySixScope064(a.p,a.source),false,'Genuine unarmed561/143 prepare/release stays outside current authored ownership');assert.equal(a.plan,null,'Original HOLD command cannot acquire a body owner');outside++;heldSkyContextCount++;
      record.turns.push({before,after,raw,events:plain(parsed),capturedVisualContext:captured});record.contexts.push({event:plain(e),following:plain(following),context:plain(context),choice:plain(choice),profile:plain(profile),authoredScope:false,authoredPlan:false});
     }
     assert.equal(record.contexts.length,2);assert.equal(record.contexts[0].context.preparing,true);assert.equal(record.contexts[1].context.preparing,false);skyNativeRecords.push(record);extraNativeSessions++;
    }
    assert.equal(skyNativeRecords.length,2);console.log('NATIVE_UNOWNED_SKY143_CONTEXTS '+JSON.stringify({realGEN5Sessions:2,actualPrepareReleaseQueries:4,records:skyNativeRecords,noSuppliedHP_PP_Status_Outcome_Count_RNG:true,noMoveFXPlayOrGameClaim:true,artAndNativeClockRemainHOLD:true}));
   }finally{for(const[k,v]of saved){if(v.present)c[k]=v.value;else delete c[k];}}
  }

  assert(main&&checked>0&&outside>0&&misses===(scope===25?6:scope===18?4:2));if(scope===25){assert.equal(genuine56194Owned,2);assert.equal(heldSkyContextCount,4);assert.equal(outside,4);assert.equal(extraNativeSessions,4);}
  // Read-only production helper boundary still validates authentic fixed2; scope25 also tests its actual539 owner above.
  const code=fs.readFileSync(path.join(sourceRoot,'battle-presentation.js'),'utf8'),helpers=['bodySixMultihitSource064','bodySixMultihitCurrent064'].map(n=>originalFunction(code,n)).join('\n');
  const helper=vm.runInContext('(()=>{const root=window;let bodySixMultihitAPI064=null;'+helpers+';return {read:bodySixMultihitSource064,current:bodySixMultihitCurrent064};})()',c,{filename:'actual-BP-private-multihit-validator-readonly-UNIT-boundary'});
  for(const row of produced.cases.filter(q=>q.species===539)){const q=helper.read(row.id,row.context,row.miss);assert(q,'Genuine native fixed2 helper context must validate under the declared current scope');assert.deepEqual(plain(q.limits),[2,2]);assert.equal(helper.current(q),true);assert.equal(helper.read(row.id,{...row.context,hitCount:3},row.miss),null);}
  const native=c.GEN5,table=native.moves,entry=table.find(x=>x.id===main.p.id),originalName=entry.en,owner=native.dex.moves,get=owner.get,ownGet=Object.hasOwn(owner,'get');
  try{entry.en=native.moves.find(x=>x.id===1).en;assert.notEqual(get.call(owner,entry.en).num,main.p.id);assert.equal(B.authored(main.p,main.seq,main.source),null,'Returned native num must exactly match selected profile');assert.throws(()=>B.authoredCurrent(main.plan),/multihit/);}finally{entry.en=originalName;}
  assert.equal(B.authoredCurrent(main.plan),true);
  try{entry.en=main.p.id;assert.equal(B.authored(main.p,main.seq,main.source),null,'Only genuine EN string goes to Dex.get');assert.throws(()=>B.authoredCurrent(main.plan),/multihit/);}finally{entry.en=originalName;}
  try{owner.get=function(name){return get.call(this,name);};assert.throws(()=>B.authoredCurrent(main.plan),/multihit/);assert.throws(()=>B.authoredAudioAlive(main.plan),/multihit/);assert.equal(B.authored(main.p,main.seq,main.source),null,'Equivalent getter replacement cannot refresh API binding');}finally{if(ownGet)owner.get=get;else delete owner.get;}
  try{native.moves=table.slice();assert.throws(()=>B.authoredCurrent(main.plan),/multihit/);assert.equal(B.authored(main.p,main.seq,main.source),null);}finally{native.moves=table;}
  const nativeMove=get.call(owner,originalName),oldLimits=nativeMove.multihit,poison=Array.isArray(oldLimits)?[oldLimits[0],oldLimits[1]+1]:oldLimits+1;const changed=Reflect.set(nativeMove,'multihit',poison);try{if(changed){assert.equal(nativeMove.multihit,poison);assert.throws(()=>B.authoredCurrent(main.plan),/multihit/);assert.equal(B.authored(main.p,main.seq,main.source),null,'No refreshed native entry limits after mutation');}else assert.equal(nativeMove.multihit,oldLimits,'Original frozen native limits cannot be mutated');}finally{if(changed)assert(Reflect.set(nativeMove,'multihit',oldLimits));}
  assert.equal(B.authoredCurrent(main.plan),true);assert(B.authored(main.p,main.seq,main.source));
  console.log('NATIVE_MULTIHIT_SCOPE '+JSON.stringify({scope,actualGEN5Sessions:produced.sessions.length+extraNativeSessions,observedPositiveCounts:produced.observedPositiveCounts,noSyntheticPositiveCounts:true,admittedCases:checked,qualifiedGenuine56194Owned:genuine56194Owned,actualHeldSkyPrepareReleaseControls:heldSkyContextCount,ordinaryScopeControls:outside,actualMISSZeroContexts:misses,fixedTwo539Owner:scope===25,actualGame:false,fullSpecies:false}));
 }finally{process.chdir(priorCwd);for(const a of surfaces)a.width=a.height=1;c.__fixtureHostCleanup?.();global.gc?.();await new Promise(r=>setImmediate(r));}
});
test('clock18 preserves all new native variants audio MAP528 and real per-hit contexts with sparse MFX R6 ACKs',async()=>{
 global.gc?.();await new Promise(r=>setImmediate(r)); // Previous large VM lifetimes end BEFORE creating this host.
 const fixturePath=process.env.SOFFIOLIEVE_EIGHTEEN_BODY_CLOCK_FIXTURE||path.join(__dirname,'fixtures/eighteen-body-clock064.json'),F=JSON.parse(fs.readFileSync(fixturePath,'utf8')),D=F.inlineDefinitions,table=F.inlineTable,repo=process.env.SOFFIOLIEVE_TEST_REPO||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_SIX_BODY_SOURCE_ROOT||path.join(repo,'src');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),selected=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=new Set();let at=0,prepared=0,finished=0,cancelled=0,wrongMapNew=0,bankDecodes=0,effectImageDecodes=0;
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);surfaces.add(a);return a;};c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.Image=class{constructor(){this.complete=true;}set src(v){}addEventListener(){}};c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;c.performance={now:()=>at};
 c.RuntimeAssets={json:async rel=>JSON.parse(fs.readFileSync(path.join(site,rel),'utf8')),image:async rel=>{if(rel.startsWith('assets/animated/'))bankDecodes++;else{assert(rel.startsWith('assets/move-fx/')||rel.startsWith('assets/battle-backgrounds/'),'Unexpected image dependency '+rel);effectImageDecodes++;}const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 for(const name of ['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','emboar-moves.js','unfezant-moves.js','battle-context.js','battle-events.js']){const a=path.join(selected,name),b=path.join(repo,'src',name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});}

 const ui=fs.readFileSync(path.join(repo,'src/battle-ui.js'),'utf8').split(/\r?\n/);for(const name of ['moveVisualMultihit','moveVisualHitEvents']){const fn=ui.find(s=>s.startsWith('function '+name+'('));assert(fn);vm.runInContext(fn,c,{filename:'actual-canonical-BattleUI-'+name});}
 const nativeCases=function nativeCases(c,events,assert,plain,onlySpecies){
 assert(onlySpecies===undefined||[528,531,533].includes(onlySpecies));
 const seed=[1,2,3,4],cases=[],sessions=[];
 const observe=s=>({p1:s.snapshot('p1'),p2:s.snapshot('p2'),log:[...s.battle.log]});
 function slices(parsed,actor,id){const out=[];for(let i=0;i<parsed.length;i++){const e=parsed[i];if(e.kind!=='move'||e.side!==actor||c.GEN5.dex.moves.get(e.args[0]).num!==id)continue;let following=parsed.slice(i+1),stop=following.findIndex(x=>['move','cant','turn'].includes(x.kind));if(stop>=0)following=following.slice(0,stop);out.push({e,following});}return out;}
 function create(sid,move,actor){const name={528:'Swoobat',531:'Audino',533:'Gurdurr'}[sid],team=(name,level,id)=>[{name,level,gender:'M',moves:[id]}],a=team(name,50,move),foe=team(sid===531?'Gurdurr':'Audino',100,sid===531?43:45);return new c.GEN5.Session(actor==='p1'?a:foe,actor==='p2'?a:foe,{seed:seed.slice()});}
 function profileCase(sid,id,side,variant,following,e,extra={}){
  const native=c.GEN5.dex.moves.get(e.args[0]),context={events:following,chargeMove:!!native.flags.charge,preparing:e.args.includes('[still]'),...extra},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[id],context),factoryContext={...context,phase:choice.phase},profile=c.SpeciesMoves.select(sid,id,factoryContext),miss=following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind));
  assert(profile&&profile.species===sid&&profile.id===id);return{species:sid,id,side,variant,context:plain(factoryContext),choice:plain(choice),miss,profile:plain(profile),scope:'Real native protocol->original BattleUI helper->original BattleContext.choose->real selector; not an executed MoveFX.play'};
 }
 if(onlySpecies===undefined||onlySpecies===528)for(const side of ['p1','p2']){
  const s=create(528,19,side),turns=[],initialPP=s.snapshot(side).moves[0].left;let cursor=s.battle.log.length,preparing=false,released=false;
  for(let turn=0;turn<3&&!released;turn++){
   const before=observe(s);s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after=observe(s);turns.push({before,after,raw});
   for(const {e,following}of slices(parsed,side,19)){const charge=e.args.includes('[still]'),q=profileCase(528,19,side,charge?'fly-prepare':'fly-release',following,e);assert.equal(q.profile.frames,152);assert.equal(q.profile.preparing,charge);assert.equal(q.choice.phase,charge?0:1);assert.equal(q.profile.phase,q.choice.phase);assert.equal(q.profile.target,charge?'self':'foe');assert.equal(q.profile.damage,!charge);assert.equal(after[side].moves[0].left,initialPP-1,'Native Fly complete charge/release spends only one PP');cases.push(q);if(charge){assert(!preparing);preparing=true;}else{assert(preparing);released=true;}}
  }
  assert(preparing&&released,'Real Fly prepare/release must both occur without manufactured context');sessions.push({species:528,id:19,side,seed,turns});
 }
 if(onlySpecies===undefined||onlySpecies===531)for(const side of ['p1','p2']){
  const s=create(531,3,side),turns=[];let cursor=s.battle.log.length,found=false;
  for(let turn=0;turn<6&&!found;turn++){
   const before=observe(s);s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after=observe(s);turns.push({before,after,raw});assert.equal(after[side].moves[0].left,before[side].moves[0].left-1,'Real multihit move spends one PP, never one PP per palm');
   for(const {e,following}of slices(parsed,side,3)){
    assert(c.moveVisualMultihit(e,following));const hits=c.moveVisualHitEvents(e,following),miss=following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind));if(miss){assert.equal(hits.length,0);continue;}
    const limits=c.GEN5.dex.moves.get(e.args[0]).multihit;assert.deepEqual(Array.from(limits),[2,5]);assert(hits.length>=limits[0]&&hits.length<=limits[1]);const count=following.find(x=>x.kind==='-hitcount');assert(count);assert.equal(Number(count.args[0]),hits.length,'Count comes from genuine native protocol and original UI hit-event filter');
    for(let hitIndex=0;hitIndex<hits.length;hitIndex++){const q=profileCase(531,3,side,'palm-hit'+hitIndex,following,e,{hitCount:hits.length,hitIndex});assert.equal(q.profile.frames,126,'One126frame palm UNIT per actual invocation, not126*hitCount');assert.equal(q.profile.kind,'palmFlurry');assert.equal(q.profile.hitCount,undefined);assert.equal(q.profile.hitIndex,undefined);assert.deepEqual(q.profile,plain(c.SpeciesMoves.select(531,3,{})),'Real531factory has no private/native multihit carrier');assert.equal(q.miss,false);cases.push(q);}found=true;
   }
  }
  assert(found,'Bounded native session must provide a genuine multihit HIT; no forced draw/outcome or owner retry');sessions.push({species:531,id:3,side,seed,turns,firstObservedHITOnlyExported:true,missedTurnsPreservedInLog:true});
 }
 if(onlySpecies===undefined||onlySpecies===533)for(const side of ['p1','p2']){
  const s=create(533,223,side),turns=[];let cursor=s.battle.log.length,found=false;
  for(let turn=0;turn<6&&!found;turn++){
   const before=observe(s);s.act('move 1',{opponentChoice:'move 1'});const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after=observe(s);turns.push({before,after,raw});assert.equal(after[side].moves[0].left,before[side].moves[0].left-1);
   for(const {e,following}of slices(parsed,side,223)){const q=profileCase(533,223,side,'dynamic-punch-hit',following,e);if(q.miss)continue;assert(following.some(x=>x.kind==='-damage'&&x.side!==side));assert.equal(q.profile.frames,126);cases.push(q);found=true;}
  }
  assert(found,'Bounded native session must provide genuine Dynamic Punch HIT without altered accuracy');sessions.push({species:533,id:223,side,seed,turns,missedTurnsPreservedInLog:true});
 }
 assert.equal(cases.filter(q=>q.species===528).length,onlySpecies===undefined||onlySpecies===528?4:0);assert.equal(cases.filter(q=>q.species===533).length,onlySpecies===undefined||onlySpecies===533?2:0);const palms=cases.filter(q=>q.species===531);if(onlySpecies===undefined||onlySpecies===531)assert(palms.length>=4&&palms.length<=10);else assert.equal(palms.length,0);return{cases,sessions,sourceMFXInvocationPlanOnly:true,actualMoveFXPlayExecuted:false,HP_PP_nativeLogsUnmodified:true};
};
 const B=c.BattlePresentation,M=c.MoveFX,R6=c.ROM_SPRITE_ANIM,plain=x=>JSON.parse(JSON.stringify(x));let checked=0,declined=0,oldChecked=0,oldDeclined=0,incomingChecked=0;
 function action(row,side,miss=false,receiver=496){const context={...(row.context||row.sourceContext||{})},p=c.SpeciesMoves.select(row.profile.species,row.profile.id,context),cryIds={p1:side==='p1'?p.species:receiver,p2:side==='p2'?p.species:receiver},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],context),source={compiler:M.timeline,side,context:{...context,phase:choice.phase},cryIds,audioCryIds:{...cryIds},variant:choice.variant,miss,targetSide:p.target==='self'?side:side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[p.id],choice.variant,0,side,source.context),seq=c.SpeciesMoves.timeline(raw,p);assert.deepEqual(plain(p),row.profile);if(row.autoContext){const automatic=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],row.autoContext);assert.equal(choice.phase,row.phase);assert.equal(choice.variant,row.variant);assert.equal(automatic.phase,choice.phase);assert.equal(automatic.variant,choice.variant);const autoRaw=M.timeline(c.ROM_MOVE_FX.moves[p.id],automatic.variant,0,side,row.autoContext);assert.equal(raw.frames,row.audio.originalRawRootFrames);assert.equal(autoRaw.frames,raw.frames);assert.deepEqual(plain(autoRaw.audio),plain(raw.audio));}for(const k of ['frames','nativeFrames','nativeAnchor','customImpact'])assert(Number.isFinite(seq[k]));return{p,raw,seq,source,plan:B.authored(p,seq,source)};}
 try{
  assert.equal(D.definitions.length,592);assert.equal(D.bodyProfileVariants,579);assert.equal(D.incomingRealNativeProfiles,13);assert.equal(table.runtimeContextRows,227);assert.equal(table.controlRows,1);
  const variants=table.rows.filter(r=>!r.classification),control=table.rows.find(r=>r.classification);assert.equal(variants.length,227);assert.equal(variants.filter(r=>r.fallbackOnly165).length,6);
  for(const row of D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species))){const a=action(row,'p1');
   // Preserve the original prior527Fly preparation fallback as an explicit negative assertion.
   const originalPriorFlyPrepare=a.p.species===527&&a.p.id===19&&a.p.phase===0&&a.p.preparing===true&&a.p.target==='self'&&a.p.damage===false&&a.source.context.chargeMove===true&&a.source.context.preparing===true&&a.source.context.phase===0&&a.source.variant===0;
   if(originalPriorFlyPrepare){assert.equal(a.plan,null,'Original prior527/19 true preparation must still decline preparing-only91 guard');oldDeclined++;continue;}
   assert(a.plan,'Preserved prior owner missing '+a.p.species+'/'+a.p.id+'/'+JSON.stringify(a.source.context));assert.equal(a.plan.duration,a.p.frames);assert(a.plan.keys.includes(a.p.frames));oldChecked++;
  }assert.equal(oldChecked,372);assert.equal(oldDeclined,1);assert.equal(oldChecked+oldDeclined,373);
  for(const side of ['p1','p2']){const a=action(control,side);assert.equal(a.plan,null,'false0 Volo raster control must not acquire owner');}
  for(const row of variants)for(const side of ['p1','p2'])for(const miss of [false,true]){
   const a=action(row,side,miss);if(row.autoContext.preparing&&row.id===19){assert.equal(a.plan,null,'True Volo preparation remains explicit preparing-only91 fallback');declined++;continue;}assert(a.plan,'Clock18 required owner absent '+a.p.species+'/'+a.p.id+'/'+side+'/phase'+a.source.context.phase);assert.equal(a.plan.duration,a.p.frames);
   const before=JSON.stringify(a.seq);if(side==='p1'&&!miss){const extraContext={item:'',types:F.primaryEnglishTypes[a.p.species],screens:false,hitIndex:0,weather:'',events:[],chargeMove:[19,91].includes(a.p.id),preparing:false,combo:false,...a.source.context};const extraProfile=c.SpeciesMoves.select(a.p.species,a.p.id,extraContext);assert.deepEqual(plain(extraProfile),plain(a.p));const extraPlan=B.authored(a.p,a.seq,{...a.source,context:extraContext});assert(extraPlan,'Legitimate Game/UI extra fields must remain eligible');}assert(a.plan.keys.includes(a.p.impact));assert(a.plan.keys.includes(a.p.frames));for(const e of a.seq.audio)assert(a.plan.keys.includes(e.start));
   // A real unprotected sparse clock loses the body wind, not merely a count.
   if(!row.incomingOnly){const sparse=B.create({duration:a.p.frames,keys:[],now:0});sparse.presented(sparse.begin(0),0);assert.equal(sparse.begin(10000).frame,a.p.frames);assert.equal(c.SpeciesMoves.sample(a.p,a.p.frames,side,miss).wind,0);assert(c.SpeciesMoves.sample(a.p,a.p.frames*.3,side,miss).wind>0);}
   for(const rate of [1,2,4]){const clock=B.create({...a.plan,now:0}),seen=[];let t=0;for(let i=0;!clock.snapshot().complete&&i<257;i++){const token=clock.begin(t);assert.equal(clock.begin(t+1),token);assert.equal(clock.presented({...token},t+1),false);assert.equal(clock.presented(token,t+2,{drawable:false}),false);assert.equal(clock.begin(t+1000),token);const ack=clock.presented(token,t+1001);assert(ack);seen.push(ack.frame);t+=10000*rate;}assert(clock.snapshot().complete);assert.deepEqual(plain(seen),plain(a.plan.keys));}
   const audio=B.authoredAudio(a.plan,a.seq.audio,{moveId:a.p.id,frames:a.p.frames,profileSpecies:a.p.species,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:a.source.targetSide,variant:a.source.variant,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss},c.NATIVE_AUDIO_BANK);assert.equal(audio.duration,a.p.frames);if(a.p.id===117&&a.p.storing)assert.deepEqual(plain(audio.plan.voices),[]);else{const bank=c.NATIVE_AUDIO_BANK.moves[a.p.id][a.source.variant],native=side==='p2'?bank.p2:bank;assert.deepEqual(plain(audio.plan),plain({frames:native.frames,voices:native.voices}));}assert.equal(B.authoredAudioAlive(a.plan),true);
   for(const bad of [{...a.p,name:a.p.name+'x'},{...a.p,frames:a.p.frames+1},{...a.p,foreign:true},{...a.p,nativeParentMap:0}])assert.equal(B.authored(bad,a.seq,a.source),null);
   assert.equal(B.authored(a.p,a.seq,{...a.source,compiler:()=>a.raw}),null);assert.equal(JSON.stringify(a.seq),before);checked++;
  }
  assert.equal(declined,4);assert.equal(checked,(variants.length-1)*4);assert.equal(checked,904);
  for(const row of D.definitions.filter(d=>d.incomingOnly))for(const receiver of F.newSpecies)for(const side of ['p1','p2']){const a=action(row,side,false,receiver);assert(a.plan);incomingChecked++;const target=a.source.targetSide,pose=c.BattleReactions.sample(a.p,a.p.impact+12,target,receiver,false);assert(pose&&pose.kind===row.caseKind);const duration=['intimidated','distracted','alert'].includes(pose.kind)?38:a.p.id===35?54:32;for(const f of [.18,.45,.82])assert(a.plan.keys.includes(a.p.impact+Math.round(f*duration)));}
  assert.equal(incomingChecked,13*6*2);
  for(const row of variants.filter(r=>r.id===91||r.id===19))for(const side of ['p1','p2']){const a=action(row,side);assert.equal(B.authored(a.p,a.seq,{...a.source,hiddenSides:[side]}),null,'Hidden original owner must decline');}
  for(const [id,frames]of [[10,90],[45,106]]){const p=c.SpeciesMoves.select(509,id,{}),source={compiler:M.timeline,side:'p1',context:{phase:0},cryIds:{p1:509,p2:509},audioCryIds:{p1:509,p2:509},targetSide:'p2',variant:0,miss:false},seq=c.SpeciesMoves.timeline(M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),p);assert.equal(p.frames,frames);assert.equal(B.bodySixScope064?.(p,source)||false,false);assert.equal(B.authored(p,seq,source),null);assert.equal(B.plan(p,seq),null);}
  const probeRow=D.definitions.find(r=>r.profile.species===512&&r.profile.id===10),guard=action(probeRow,'p1');assert(guard.plan);
  const sample=c.SpeciesMoves.sample;try{c.SpeciesMoves.sample=function(...a){return sample.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,guard.source),null);}finally{c.SpeciesMoves.sample=sample;}
  const compiler=M.timeline;try{M.timeline=function(...a){return compiler.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,{...guard.source,compiler:M.timeline}),null);}finally{M.timeline=compiler;}
  const native=c.NATIVE_AUDIO_BANK.moves[guard.p.id][0],voice=native.voices[0],end=voice.end;try{voice.end=end-1;assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);}finally{voice.end=end;}
  const audioOptions={moveId:guard.p.id,frames:guard.p.frames,profileSpecies:guard.p.species,profileKey:guard.p.key,profileKind:guard.p.kind,side:'p1',targetSide:'p2',variant:0,nativeWaitGroups:false,cryIds:guard.source.audioCryIds,requiredKeys:guard.plan.keys,speed:1,playbackSpeed:1,miss:false};assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,cryIds:{p1:495,p2:496}},c.NATIVE_AUDIO_BANK),/Six-body/);assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,speed:8},c.NATIVE_AUDIO_BANK),/Six-body/);
  for(const badSource of [{...guard.source,effect:{}},{...guard.source,hiddenSides:['p2']},{...guard.source,context:{...guard.source.context,nativeWaitGroups:true}},{...guard.source,variant:1}])assert.equal(B.authored(guard.p,guard.seq,badSource),null);
  for(const extra of [{variant:1},{miss:true},{nativeWaitGroups:true},{requiredKeys:[...guard.plan.keys,999]}])assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,...extra},c.NATIVE_AUDIO_BANK),/Six-body/);
  const cryRow=D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species)).find(r=>{const ctx={...(r.context||r.sourceContext||{})},move=c.ROM_MOVE_FX.moves[r.profile.id],choice=c.BattleContext.choose(move,ctx);return move.variants[choice.variant].commands.some(([op])=>op===67);});assert(cryRow,'Original ControlCry specimen required');const cry=action(cryRow,'p1');assert(cry.plan);const cryEvent=cry.seq.audio.find(e=>e.kind==='cry');assert(cryEvent);const cryStart=cryEvent.start;try{cryEvent.start+=.25;assert.throws(()=>B.authoredCurrent(cry.plan),/Six-body/);}finally{cryEvent.start=cryStart;}assert.equal(B.authoredCurrent(cry.plan),true);
  // Original525 body/ground defaults must already be settled before capture.
  const bodyRow=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===525&&r.profile.id===153),bodyGuard=action(bodyRow,'p1');assert(bodyGuard.plan,'Actual525153 owner after legitimate original selector settlement');
  const bodyRig=c.ChapterMoves.rigs[525];assert.equal(c.Route3Moves.rigs[525],bodyRig);assert.deepEqual(plain(bodyRig.body),[0,-.5]);const rigJSON=JSON.stringify(bodyRig),bodyX=bodyRig.body[0];
  try{bodyRig.body[0]=bodyX+.125;assert.throws(()=>B.authoredCurrent(bodyGuard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(bodyGuard.plan),/Six-body/);assert.equal(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),null,'No silently refreshed factory snapshot after acquired body mutation');}
  finally{bodyRig.body[0]=bodyX;}
  assert.equal(JSON.stringify(bodyRig),rigJSON);assert.equal(B.authoredCurrent(bodyGuard.plan),true);assert(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),'Restored original exact factory is eligible again');
  const pause=B.create({...guard.plan,now:0});pause.presented(pause.begin(0),0);const stale=pause.begin(10000);pause.pause(10001);pause.resume(20000);const fresh=pause.begin(30000);assert.equal(fresh.frame,stale.frame);assert.equal(pause.presented(stale,30000),false);assert(pause.presented(fresh,30001));pause.cancel();assert.equal(pause.begin(40000),null);
  c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Six-body silently used legacy unprotected timer');}};
  c.AudioEngine={cancelMove(){},beginMove(){throw Error('Six-body used legacy audio');},preloadMove:async()=>{},preparePresentation:async(events,options)=>{const a=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;return{canPresent(){return B.authoredAudioAlive(options.authoredPresentation);},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(f){assert(a.keys.includes(f));},pause(){},resume(){},cancel(){cancelled++;},finish:async()=>{finished++;}};}};
  // Reuse the qualified original native Session/UI producer; do not manufacture hit counts.
  const nativeMulti=nativeCases(c,c.BATTLE_EVENTS.events,assert,plain,531),firstPalm={};assert.equal(nativeMulti.sessions.length,2);for(const q of nativeMulti.cases){assert.equal(q.species,531);assert.equal(q.context.hitCount,Number(q.context.hitCount));assert(q.context.hitCount>=1&&q.context.hitCount<=5);assert.equal(q.profile.hitCount,undefined);assert.equal(q.profile.hitIndex,undefined);if(!firstPalm[q.side])firstPalm[q.side]=q;}assert(firstPalm.p1&&firstPalm.p2);
  const probes=[[512,10,{}],[514,122,{}],[516,55,{}],[528,16,{}],[531,3,null],[533,117,{phase:1,storing:false}]];
  const work=canvas(192,160),ctx=work.getContext('2d');
  for(const [species,id,baseContext]of probes)for(const side of ['p1','p2'])for(const rate of [1,2,4]){
   const context=species===531?plain(firstPalm[side].context):{...baseContext},other=side==='p1'?'p2':'p1',receiver=species===531?533:species,cryIds={p1:side==='p1'?species:receiver,p2:side==='p2'?species:receiver};await R6.prepare([{id:species,back:true},{id:species,back:false},{id:cryIds.p1,back:true},{id:cryIds.p2,back:false}],{gate:false});
   const row=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===species&&r.profile.id===id),bad=action(row,side,false,receiver);assert(bad.plan);const originalBank=R6.cache[species+'-'+(side==='p1'?'back':'front')],parent=originalBank.data.parent[0].frames[0],original=parent[0];assert.equal(original,F.nativeActorMaps[String(species)][side],'Exact immutable original MAP, including528back1/front0');try{parent[0]=original===0?1:0;assert.throws(()=>B.authoredCurrent(bad.plan,undefined,true),/Six-body original parent\/map unavailable/);}finally{parent[0]=original;}assert.equal(B.authoredCurrent(bad.plan,undefined,true),true);wrongMapNew++;
   c.session={battle:{p1:{active:[{species:{num:cryIds.p1}}]},p2:{active:[{species:{num:cryIds.p2}}]}}};const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:cryIds.p1,altered:false,bankReady:true},p2:{graphic:cryIds.p2,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};view.roles[side].altered=true;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan}),'UNVERIFIED_ALTERED_VISUAL_BODY');view.roles[side].altered=false;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan,hiddenSides:[other]}),'UNVERIFIED_HIDDEN_SIDES');c.GameSpeed.rate=rate;at=0;
   await M.preload(id);let settled=false,error;const playing=M.play(id,side,{cryIds,context,targetSide:other}).then(()=>{settled=true;},e=>{error=e;});try{
    for(let n=0;!M.active&&!settled&&!error&&n<64;n++)await new Promise(r=>setImmediate(r));if(error)throw error;assert(M.active?.presentationClock,'Actual MFX lacks six-body clock');const keys=plain(M.active.presentationClock.snapshot().required),seen=[];
    const acquired=M.active.authoredOwner064.plan,bank=R6.cache[species+'-'+(side==='p1'?'back':'front')],image=bank.image;try{bank.image={};assert.throws(()=>B.authoredCurrent(acquired),/Six-body/);}finally{bank.image=image;}assert.equal(B.authoredCurrent(acquired),true);
    for(let n=0;M.active&&!settled&&!error&&n<257;n++){at+=10000*rate;const record=M.beginArenaFrame();assert(record);const f=record.token.frame;
     for(const role of ['p1','p2']){const actor=cryIds[role],pose=M.speciesPose(role,actor);ctx.clearRect(0,0,192,160);assert.equal(R6.draw(ctx,actor,role==='p1',96,148,1,0,true,pose),true);M.markArenaActor(role,actor);}
     const ack=M.presentedArenaFrame(M.active.presentationRecord);assert(ack);seen.push(f);for(let k=0;k<8;k++)await Promise.resolve();
    }
    if(error)throw error;assert(settled);assert.deepEqual(seen,keys);await playing;
   }finally{M.cancel();await playing;}
   // Same native LRU bank/layer lifetime as the source-body producer and game.
   // Cached canvases stay intact until the original final cleanup.
   // Observe the actual native backing once per completed action, as source raster tests do.
   const observedRGBA=ctx.getImageData(0,0,1,1).data;assert.equal(observedRGBA.length,4);R6.prune();const stats=R6.cacheStats(),surfaceBytes=[...surfaces].reduce((n,a)=>n+a.width*a.height*4,0);assert(stats.entries<=12&&!stats.overBudget&&!stats.layers.overBudget,'Original R6 cache bounds');assert(surfaces.size<=1024&&surfaceBytes<=16*1024*1024,'Explicit small fixture surface bound');global.gc?.();await new Promise(r=>setImmediate(r));assert(process.memoryUsage().rss<=419430400);
  }
  assert.equal(prepared,36);assert.equal(finished,36);assert(cancelled>=prepared);assert.equal(wrongMapNew,36);assert.equal(bankDecodes,12,'Two native atlases per NEW six suppliers, reused across roles and rates');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');
  console.log('CLOCK18_SCOPE '+JSON.stringify({actualSession531Only:true,nativeSessions:2,unitOwnerFragment:true,catalogue203:true,nativeContextRows:227,roleMissRows:908,false0ControlRows:1,diagnostic165Rows:6,eligibleVisibleContexts:226,declinedPreparingVoloContexts:1,eligibleRoleMissCases:checked,old373Visited:oldChecked+oldDeclined,old372Eligible:oldChecked,old527PrepareDeclined:oldDeclined,incoming13x6x2:incomingChecked,actualMFXActions:prepared,actual531PerHitMFXActions:6,native531HitCounts:Object.fromEntries(['p1','p2'].map(s=>[s,firstPalm[s].context.hitCount])),sourceTerrain0To7FunctionProbesNot8GameScenes:true,usualHiddenChargeFlow:'FALLBACK_NOT_CLOCK_PASS',native528ClockQualified:false,unverifiedSpecies:true}));
 }finally{M.cancel();for(const k of Object.keys(R6.cache))delete R6.cache[k];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of surfaces)a.width=a.height=1;surfaces.clear();c.__fixtureHostCleanup?.();global.gc?.();await new Promise(r=>setImmediate(r));}
});
test('clock25 extends seven original suppliers while historical317 ownership and genuine fixed2 contexts stay exact',async()=>{
 global.gc?.();await new Promise(r=>setImmediate(r)); // Previous large VM lifetimes end BEFORE creating this host.
 const fixturePath=process.env.SOFFIOLIEVE_TWENTYFIVE_BODY_CLOCK_FIXTURE||path.join(__dirname,'fixtures/twentyfive-body-clock064.json'),F=JSON.parse(fs.readFileSync(fixturePath,'utf8')),D=F.inlineDefinitions,table=F.inlineTable,repo=process.env.SOFFIOLIEVE_TEST_REPO||path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_SIX_BODY_SOURCE_ROOT||path.join(repo,'src');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),selected=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),surfaces=new Set();let at=0,prepared=0,finished=0,cancelled=0,wrongMapNew=0,bankDecodes=0,effectImageDecodes=0;
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);surfaces.add(a);return a;};c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.Image=class{constructor(){this.complete=true;}set src(v){}addEventListener(){}};c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;c.performance={now:()=>at};
 c.RuntimeAssets={json:async rel=>JSON.parse(fs.readFileSync(path.join(site,rel),'utf8')),image:async rel=>{if(rel.startsWith('assets/animated/'))bankDecodes++;else{assert(rel.startsWith('assets/move-fx/')||rel.startsWith('assets/battle-backgrounds/'),'Unexpected image dependency '+rel);effectImageDecodes++;}const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 for(const name of ['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','emboar-moves.js','unfezant-moves.js','battle-context.js','battle-events.js']){const a=path.join(selected,name),b=path.join(repo,'src',name),file=fs.existsSync(a)?a:fs.existsSync(b)?b:path.join(site,name);vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:file});}

 const ui=fs.readFileSync(path.join(repo,'src/battle-ui.js'),'utf8').split(/\r?\n/);for(const name of ['moveVisualMultihit','moveVisualHitEvents']){const fn=ui.find(s=>s.startsWith('function '+name+'('));assert(fn);vm.runInContext(fn,c,{filename:'actual-canonical-BattleUI-'+name});}

 function genuineSawkContexts(){const cases=[],sessions=[];for(const side of ['p1','p2']){
  const actor=[{name:'Sawk',level:30,moves:[24]}],foe=[{name:'Sawk',level:100,moves:[43]}],s=new c.GEN5.Session(side==='p1'?actor:foe,side==='p2'?actor:foe,{seed:[1,2,3,4]}),cursor=s.battle.log.length,before=s.snapshot(side);s.act('move 1',{opponentChoice:'move 1'});assert.equal(s.snapshot(side).moves[0].left,before.moves[0].left-1);const events=c.BATTLE_EVENTS.events(s.battle.log.slice(cursor));let found=false;
  for(let i=0;i<events.length;i++){const e=events[i];if(e.kind!=='move'||e.side!==side||c.GEN5.dex.moves.get(e.args[0]).num!==24)continue;let following=events.slice(i+1),stop=following.findIndex(x=>['move','cant','turn'].includes(x.kind));if(stop>=0)following=following.slice(0,stop);assert(c.moveVisualMultihit(e,following));const hits=c.moveVisualHitEvents(e,following),miss=following.some(x=>['-miss','-immune','-fail','-notarget'].includes(x.kind));assert.equal(miss,false,'Genuine native100accuracy fixed2 HIT required, not forced');assert.equal(hits.length,2,'Healthy native level100target realizes original fixed2');assert.equal(Number(following.find(x=>x.kind==='-hitcount').args[0]),hits.length);const native=c.GEN5.dex.moves.get(e.args[0]);assert.equal(native.multihit,2);for(let hitIndex=0;hitIndex<hits.length;hitIndex++){const context={events:following,chargeMove:!!native.flags.charge,preparing:e.args.includes('[still]'),hitCount:hits.length,hitIndex},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[24],context);cases.push({side,context:{...plain(context),phase:choice.phase}});}found=true;}assert(found);sessions.push({side,originalNativeEvents:plain(events),PPUnchanged:true});
 }return{cases,sessions};}
 const B=c.BattlePresentation,M=c.MoveFX,R6=c.ROM_SPRITE_ANIM,plain=x=>JSON.parse(JSON.stringify(x));let checked=0,declined=0,oldChecked=0,oldDeclined=0,incomingChecked=0;
 // Fixture-only configured LRU12; production defaults remain32/24MiB.
 const configuredR6=R6.setCacheLimits({bankEntries:12});assert.equal(configuredR6.limitEntries,12);assert.equal(configuredR6.limitBytes,24*1024*1024);assert.equal(configuredR6.layers.limitEntries,512);assert.equal(configuredR6.layers.limitBytes,8*1024*1024);
 function action(row,side,miss=false,receiver=496){const context={...(row.context||row.sourceContext||{})},p=c.SpeciesMoves.select(row.profile.species,row.profile.id,context),cryIds={p1:side==='p1'?p.species:receiver,p2:side==='p2'?p.species:receiver},choice=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],context),source={compiler:M.timeline,side,context:{...context,phase:choice.phase},cryIds,audioCryIds:{...cryIds},variant:choice.variant,miss,targetSide:p.target==='self'?side:side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[p.id],choice.variant,0,side,source.context),seq=c.SpeciesMoves.timeline(raw,p);assert.deepEqual(plain(p),row.profile);if(row.autoContext){const automatic=c.BattleContext.choose(c.ROM_MOVE_FX.moves[p.id],row.autoContext);assert.equal(choice.phase,row.phase);assert.equal(choice.variant,row.variant);assert.equal(automatic.phase,choice.phase);assert.equal(automatic.variant,choice.variant);const autoRaw=M.timeline(c.ROM_MOVE_FX.moves[p.id],automatic.variant,0,side,row.autoContext);assert.equal(raw.frames,row.audio.originalRawRootFrames);assert.equal(autoRaw.frames,raw.frames);assert.deepEqual(plain(autoRaw.audio),plain(raw.audio));}for(const k of ['frames','nativeFrames','nativeAnchor','customImpact'])assert(Number.isFinite(seq[k]));return{p,raw,seq,source,plan:B.authored(p,seq,source)};}
 try{
  assert.equal(D.definitions.length,785);assert.equal(D.bodyProfileVariants,772);assert.equal(D.incomingRealNativeProfiles,13);assert.equal(table.runtimeContextRows,199);assert.equal(table.controlRows,0);
  const variants=table.rows.filter(r=>!r.classification);let legacy317Cases=0;assert.equal(variants.length,199);assert.equal(variants.filter(r=>r.fallbackOnly165).length,7);
  for(const row of D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species))){const a=action(row,'p1');
   // Preserve the original prior527Fly preparation fallback as an explicit negative assertion.
   const originalPriorFlyPrepare=[527,528].includes(a.p.species)&&a.p.id===19&&a.p.phase===0&&a.p.preparing===true&&a.p.target==='self'&&a.p.damage===false&&a.source.context.chargeMove===true&&a.source.context.preparing===true&&a.source.context.phase===0&&a.source.variant===0;
   if(originalPriorFlyPrepare){assert.equal(a.plan,null,'Original prior527/19 true preparation must still decline preparing-only91 guard');oldDeclined++;continue;}
   assert(a.plan,'Preserved prior owner missing '+a.p.species+'/'+a.p.id+'/'+JSON.stringify(a.source.context));assert.equal(a.plan.duration,a.p.frames);assert(a.plan.keys.includes(a.p.frames));oldChecked++;
  }assert.equal(oldChecked,577);assert.equal(oldDeclined,2);assert.equal(oldChecked+oldDeclined,579);
  for(const row of variants)for(const side of ['p1','p2'])for(const miss of [false,true]){
   const a=action(row,side,miss);if(row.legacy317OwnerPriority){assert.equal(B.bodySixScope064(a.p,a.source),false,'Historical538/539317 must not be shadowed by body25');assert(a.plan,'Historical authored317 owner must persist');assert.equal(B.authoredCurrent(a.plan,a.p),true);assert.equal(a.plan.duration,a.p.frames);assert(a.plan.keys.includes(a.p.frames));legacy317Cases++;continue;}if(row.autoContext.preparing&&row.id===19){assert.equal(a.plan,null,'True Volo preparation remains explicit preparing-only91 fallback');declined++;continue;}assert(a.plan,'Clock25 required owner absent '+a.p.species+'/'+a.p.id+'/'+side+'/phase'+a.source.context.phase);assert.equal(a.plan.duration,a.p.frames);
   const before=JSON.stringify(a.seq);if(side==='p1'&&!miss){const extraContext={item:'',types:F.primaryEnglishTypes[a.p.species],screens:false,hitIndex:0,weather:'',events:[],chargeMove:[19,91].includes(a.p.id),preparing:false,combo:false,...a.source.context};const extraProfile=c.SpeciesMoves.select(a.p.species,a.p.id,extraContext);assert.deepEqual(plain(extraProfile),plain(a.p));const extraPlan=B.authored(a.p,a.seq,{...a.source,context:extraContext});assert(extraPlan,'Legitimate Game/UI extra fields must remain eligible');}assert(a.plan.keys.includes(a.p.impact));assert(a.plan.keys.includes(a.p.frames));for(const e of a.seq.audio)assert(a.plan.keys.includes(e.start));
   // A real unprotected sparse clock loses the body wind, not merely a count.
   if(!row.incomingOnly){const sparse=B.create({duration:a.p.frames,keys:[],now:0});sparse.presented(sparse.begin(0),0);assert.equal(sparse.begin(10000).frame,a.p.frames);assert.equal(c.SpeciesMoves.sample(a.p,a.p.frames,side,miss).wind,0);assert(c.SpeciesMoves.sample(a.p,a.p.frames*.3,side,miss).wind>0);}
   for(const rate of [1,2,4]){const clock=B.create({...a.plan,now:0}),seen=[];let t=0;for(let i=0;!clock.snapshot().complete&&i<257;i++){const token=clock.begin(t);assert.equal(clock.begin(t+1),token);assert.equal(clock.presented({...token},t+1),false);assert.equal(clock.presented(token,t+2,{drawable:false}),false);assert.equal(clock.begin(t+1000),token);const ack=clock.presented(token,t+1001);assert(ack);seen.push(ack.frame);t+=10000*rate;}assert(clock.snapshot().complete);assert.deepEqual(plain(seen),plain(a.plan.keys));}
   const audio=B.authoredAudio(a.plan,a.seq.audio,{moveId:a.p.id,frames:a.p.frames,profileSpecies:a.p.species,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:a.source.targetSide,variant:a.source.variant,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss},c.NATIVE_AUDIO_BANK);assert.equal(audio.duration,a.p.frames);if(a.p.id===117&&a.p.storing)assert.deepEqual(plain(audio.plan.voices),[]);else{const bank=c.NATIVE_AUDIO_BANK.moves[a.p.id][a.source.variant],native=side==='p2'?bank.p2:bank;assert.deepEqual(plain(audio.plan),plain({frames:native.frames,voices:native.voices}));}assert.equal(B.authoredAudioAlive(a.plan),true);
   for(const bad of [{...a.p,name:a.p.name+'x'},{...a.p,frames:a.p.frames+1},{...a.p,foreign:true},{...a.p,nativeParentMap:0}])assert.equal(B.authored(bad,a.seq,a.source),null);
   assert.equal(B.authored(a.p,a.seq,{...a.source,compiler:()=>a.raw}),null);assert.equal(JSON.stringify(a.seq),before);checked++;
  }
  assert.equal(declined,0);assert.equal(legacy317Cases,8);assert.equal(checked,(variants.length-2)*4);assert.equal(checked,788);
  for(const row of D.definitions.filter(d=>d.incomingOnly))for(const receiver of F.newSpecies)for(const side of ['p1','p2']){const a=action(row,side,false,receiver);assert(a.plan);incomingChecked++;const target=a.source.targetSide,pose=c.BattleReactions.sample(a.p,a.p.impact+12,target,receiver,false);assert(pose&&pose.kind===row.caseKind);const duration=['intimidated','distracted','alert'].includes(pose.kind)?38:a.p.id===35?54:32;for(const f of [.18,.45,.82])assert(a.plan.keys.includes(a.p.impact+Math.round(f*duration)));}
  assert.equal(incomingChecked,13*7*2);
  for(const row of variants.filter(r=>r.id===91||r.id===19))for(const side of ['p1','p2']){const a=action(row,side);assert.equal(B.authored(a.p,a.seq,{...a.source,hiddenSides:[side]}),null,'Hidden original owner must decline');}
  for(const [id,frames]of [[10,90],[45,106]]){const p=c.SpeciesMoves.select(509,id,{}),source={compiler:M.timeline,side:'p1',context:{phase:0},cryIds:{p1:509,p2:509},audioCryIds:{p1:509,p2:509},targetSide:'p2',variant:0,miss:false},seq=c.SpeciesMoves.timeline(M.timeline(c.ROM_MOVE_FX.moves[id],0,0,'p1',{}),p);assert.equal(p.frames,frames);assert.equal(B.bodySixScope064?.(p,source)||false,false);assert.equal(B.authored(p,seq,source),null);assert.equal(B.plan(p,seq),null);}
  const probeRow=D.definitions.find(r=>r.profile.species===512&&r.profile.id===10),guard=action(probeRow,'p1');assert(guard.plan);
  const sample=c.SpeciesMoves.sample;try{c.SpeciesMoves.sample=function(...a){return sample.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,guard.source),null);}finally{c.SpeciesMoves.sample=sample;}
  const compiler=M.timeline;try{M.timeline=function(...a){return compiler.apply(this,a);};assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.equal(B.authored(guard.p,guard.seq,{...guard.source,compiler:M.timeline}),null);}finally{M.timeline=compiler;}
  const native=c.NATIVE_AUDIO_BANK.moves[guard.p.id][0],voice=native.voices[0],end=voice.end;try{voice.end=end-1;assert.throws(()=>B.authoredCurrent(guard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(guard.plan),/Six-body/);}finally{voice.end=end;}
  const audioOptions={moveId:guard.p.id,frames:guard.p.frames,profileSpecies:guard.p.species,profileKey:guard.p.key,profileKind:guard.p.kind,side:'p1',targetSide:'p2',variant:0,nativeWaitGroups:false,cryIds:guard.source.audioCryIds,requiredKeys:guard.plan.keys,speed:1,playbackSpeed:1,miss:false};assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,cryIds:{p1:495,p2:496}},c.NATIVE_AUDIO_BANK),/Six-body/);assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,speed:8},c.NATIVE_AUDIO_BANK),/Six-body/);
  for(const badSource of [{...guard.source,effect:{}},{...guard.source,hiddenSides:['p2']},{...guard.source,context:{...guard.source.context,nativeWaitGroups:true}},{...guard.source,variant:1}])assert.equal(B.authored(guard.p,guard.seq,badSource),null);
  for(const extra of [{variant:1},{miss:true},{nativeWaitGroups:true},{requiredKeys:[...guard.plan.keys,999]}])assert.throws(()=>B.authoredAudio(guard.plan,guard.seq.audio,{...audioOptions,...extra},c.NATIVE_AUDIO_BANK),/Six-body/);
  const cryRow=D.definitions.filter(r=>!r.incomingOnly&&F.oldSpecies.includes(r.profile.species)).find(r=>{const ctx={...(r.context||r.sourceContext||{})},move=c.ROM_MOVE_FX.moves[r.profile.id],choice=c.BattleContext.choose(move,ctx);return move.variants[choice.variant].commands.some(([op])=>op===67);});assert(cryRow,'Original ControlCry specimen required');const cry=action(cryRow,'p1');assert(cry.plan);const cryEvent=cry.seq.audio.find(e=>e.kind==='cry');assert(cryEvent);const cryStart=cryEvent.start;try{cryEvent.start+=.25;assert.throws(()=>B.authoredCurrent(cry.plan),/Six-body/);}finally{cryEvent.start=cryStart;}assert.equal(B.authoredCurrent(cry.plan),true);
  // Original525 body/ground defaults must already be settled before capture.
  const bodyRow=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===525&&r.profile.id===153),bodyGuard=action(bodyRow,'p1');assert(bodyGuard.plan,'Actual525153 owner after legitimate original selector settlement');
  const bodyRig=c.ChapterMoves.rigs[525];assert.equal(c.Route3Moves.rigs[525],bodyRig);assert.deepEqual(plain(bodyRig.body),[0,-.5]);const rigJSON=JSON.stringify(bodyRig),bodyX=bodyRig.body[0];
  try{bodyRig.body[0]=bodyX+.125;assert.throws(()=>B.authoredCurrent(bodyGuard.plan),/Six-body/);assert.throws(()=>B.authoredAudioAlive(bodyGuard.plan),/Six-body/);assert.equal(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),null,'No silently refreshed factory snapshot after acquired body mutation');}
  finally{bodyRig.body[0]=bodyX;}
  assert.equal(JSON.stringify(bodyRig),rigJSON);assert.equal(B.authoredCurrent(bodyGuard.plan),true);assert(B.authored(bodyGuard.p,bodyGuard.seq,bodyGuard.source),'Restored original exact factory is eligible again');
  const pause=B.create({...guard.plan,now:0});pause.presented(pause.begin(0),0);const stale=pause.begin(10000);pause.pause(10001);pause.resume(20000);const fresh=pause.begin(30000);assert.equal(fresh.frame,stale.frame);assert.equal(pause.presented(stale,30000),false);assert(pause.presented(fresh,30001));pause.cancel();assert.equal(pause.begin(40000),null);
  c.GameSpeed={rate:1,now:()=>at,flush(){},cancel(){},schedule(){throw Error('Six-body silently used legacy unprotected timer');}};
  c.AudioEngine={cancelMove(){},beginMove(){throw Error('Six-body used legacy audio');},preloadMove:async()=>{},preparePresentation:async(events,options)=>{const a=B.authoredAudio(options.authoredPresentation,events,options,c.NATIVE_AUDIO_BANK);prepared++;return{canPresent(){return B.authoredAudioAlive(options.authoredPresentation);},assertSourceCurrent(){B.authoredCurrent(options.authoredPresentation);},acknowledge(f){assert(a.keys.includes(f));},pause(){},resume(){},cancel(){cancelled++;},finish:async()=>{finished++;}};}};
  const nativeMulti=genuineSawkContexts(),firstSawk={};assert.equal(nativeMulti.sessions.length,2);for(const q of nativeMulti.cases)if(!firstSawk[q.side])firstSawk[q.side]=q;assert(firstSawk.p1&&firstSawk.p2);
  const probes=[[535,392,{}],[537,45,{}],[538,480,{}],[539,24,null],[540,450,{}],[541,81,{}],[542,404,{}]];
  const work=canvas(192,160),ctx=work.getContext('2d');
  for(const [species,id,baseContext]of probes)for(const side of ['p1','p2'])for(const rate of [1,2,4]){
   const context=species===539?plain(firstSawk[side].context):{...baseContext},other=side==='p1'?'p2':'p1',receiver=species,cryIds={p1:side==='p1'?species:receiver,p2:side==='p2'?species:receiver};await R6.prepare([{id:species,back:true},{id:species,back:false},{id:cryIds.p1,back:true},{id:cryIds.p2,back:false}],{gate:false});
   const row=D.definitions.find(r=>!r.incomingOnly&&r.profile.species===species&&r.profile.id===id),bad=action(row,side,false,receiver);assert(bad.plan);const originalBank=R6.cache[species+'-'+(side==='p1'?'back':'front')],parent=originalBank.data.parent[0].frames[0],original=parent[0];assert.equal(original,F.nativeActorMaps[String(species)][side],'Exact immutable original MAP, including528back1/front0');try{parent[0]=original===0?1:0;assert.throws(()=>B.authoredCurrent(bad.plan,undefined,true),/Six-body original parent\/map unavailable/);}finally{parent[0]=original;}assert.equal(B.authoredCurrent(bad.plan,undefined,true),true);wrongMapNew++;
   c.session={battle:{p1:{active:[{species:{num:cryIds.p1}}]},p2:{active:[{species:{num:cryIds.p2}}]}}};const view={layoutSupported:true,available:true,nativeSpecies:{...cryIds},roles:{p1:{graphic:cryIds.p1,altered:false,bankReady:true},p2:{graphic:cryIds.p2,altered:false,bankReady:true}}};c.BattlePresentationOwners={read:()=>view};view.roles[side].altered=true;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan}),'UNVERIFIED_ALTERED_VISUAL_BODY');view.roles[side].altered=false;assert.equal(M.presentationEligibility(bad.p,{side,cryIds,authoredPlan:bad.plan,hiddenSides:[other]}),'UNVERIFIED_HIDDEN_SIDES');c.GameSpeed.rate=rate;at=0;
   await M.preload(id);let settled=false,error;const playing=M.play(id,side,{cryIds,context,targetSide:other}).then(()=>{settled=true;},e=>{error=e;});try{
    for(let n=0;!M.active&&!settled&&!error&&n<64;n++)await new Promise(r=>setImmediate(r));if(error)throw error;assert(M.active?.presentationClock,'Actual MFX lacks six-body clock');const keys=plain(M.active.presentationClock.snapshot().required),seen=[];
    const acquired=M.active.authoredOwner064.plan,bank=R6.cache[species+'-'+(side==='p1'?'back':'front')],image=bank.image;try{bank.image={};assert.throws(()=>B.authoredCurrent(acquired),/Six-body/);}finally{bank.image=image;}assert.equal(B.authoredCurrent(acquired),true);
    for(let n=0;M.active&&!settled&&!error&&n<257;n++){at+=10000*rate;const record=M.beginArenaFrame();assert(record);const f=record.token.frame;
     for(const role of ['p1','p2']){const actor=cryIds[role],pose=M.speciesPose(role,actor);ctx.clearRect(0,0,192,160);assert.equal(R6.draw(ctx,actor,role==='p1',96,148,1,0,true,pose),true);M.markArenaActor(role,actor);}
     const ack=M.presentedArenaFrame(M.active.presentationRecord);assert(ack);seen.push(f);for(let k=0;k<8;k++)await Promise.resolve();
    }
    if(error)throw error;assert(settled);assert.deepEqual(seen,keys);await playing;
   }finally{M.cancel();await playing;}
   // Same native LRU bank/layer lifetime as the source-body producer and game.
   // Cached canvases stay intact until the original final cleanup.
   // Observe the actual native backing once per completed action, as source raster tests do.
   const observedRGBA=ctx.getImageData(0,0,1,1).data;assert.equal(observedRGBA.length,4);R6.prune();const stats=R6.cacheStats(),surfaceBytes=[...surfaces].reduce((n,a)=>n+a.width*a.height*4,0);assert(stats.entries<=12&&!stats.overBudget&&!stats.layers.overBudget,'Original R6 cache bounds');assert(surfaces.size<=1024&&surfaceBytes<=16*1024*1024,'Explicit small fixture surface bound');global.gc?.();await new Promise(r=>setImmediate(r));assert(process.memoryUsage().rss<=419430400);
  }
  assert.equal(prepared,42);assert.equal(finished,42);assert(cancelled>=prepared);assert.equal(wrongMapNew,42);assert.equal(bankDecodes,14,'Two native atlases per NEW seven suppliers, boundedLRU12 and reused within each actor across roles/rates');assert(effectImageDecodes>0,'Actual move effect textures decoded separately from native sprite atlases');assert.equal(R6.cacheStats().limitEntries,12);assert(R6.cacheStats().evictions>=2,'Fourteen decoded native atlases must cause at least two real original-policy LRU evictions under configured12');
  console.log('CLOCK25_SCOPE '+JSON.stringify({actualSession539Only:true,nativeSessions:2,unitOwnerFragment:true,catalogue189:true,ordinary182:true,diagnostic165Rows:7,nativeContextRows:199,body25ContextRows:197,legacy317NativeContextRows:2,legacy317RoleMISSControls:legacy317Cases,roleMissRows:796,eligibleRoleMissCases:checked,old579Visited:oldChecked+oldDeclined,old577Eligible:oldChecked,oldTwoPreparing19Declines:oldDeclined,incoming13x7x2:incomingChecked,actualMFXActions:prepared,actual539PerHitMFXActions:6,nativeFixedTwoContexts:Object.fromEntries(['p1','p2'].map(s=>[s,firstSawk[s].context.hitCount])),sourceDerivedContextsNotGameScenes:true,usualHiddenChargeFlow:'FALLBACK_NOT_CLOCK_PASS',native528ClockQualified:false,unverifiedSpecies:true}));
 }finally{M.cancel();for(const k of Object.keys(R6.cache))delete R6.cache[k];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of surfaces)a.width=a.height=1;surfaces.clear();c.__fixtureHostCleanup?.();global.gc?.();await new Promise(r=>setImmediate(r));}
});


test('native Struggle source plans protect580 and both550 graphics with exact scope and real native banks',async()=>{
 // Source-plan regression only. Native assets really decode; this callback is
 // not an actual Session command, Game arena, PCM listening or new-art claim.
 const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'..')),sourceRoot=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src')),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot}),surfaces=new Set(),reads=[];
 const sourceFile=name=>{const selected=path.join(sourceRoot,name),ordinary=path.join(repo,'src',name);return fs.existsSync(selected)?selected:fs.existsSync(ordinary)?ordinary:path.join(site,name);};
 c.document={hidden:false,addEventListener(){},createElement(tag){assert.equal(tag,'canvas');const canvas=C.createCanvas(1,1);surfaces.add(canvas);return canvas;}};
 c.Image=require(path.join(repo,'tests/helpers/source9-native-image-events064.cjs')).create(C).Image;
 c.RuntimeAssets={json:async rel=>{assert(/^assets\/animated\/(?:550|580|699)-(?:back|front)\.json$/.test(rel));return JSON.parse(fs.readFileSync(path.join(site,rel),'utf8'));},image:async rel=>{
  assert(/^assets\/animated\/(?:550|580|699)-(?:back|front)\.png$/.test(rel));const bytes=fs.readFileSync(path.join(site,rel)),image=await C.loadImage(bytes);
  // Native canvas lacks DOM aliases on some versions; aliases expose the
  // decoded native dimensions and never override load/complete/src.
  for(const [alias,native]of[['naturalWidth','width'],['naturalHeight','height']])if(!(alias in image))Object.defineProperty(image,alias,{get:()=>image[native]});
  assert(image.width>0&&image.height>0);reads.push(rel);return image;
 }};
 for(const name of['assets/move-fx-data.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','battle-presentation.js','move-fx.js','pokemon-anim.js','battle-context.js'])vm.runInContext(fs.readFileSync(sourceFile(name),'utf8'),c,{filename:sourceFile(name)});
 const B=c.BattlePresentation,M=c.MoveFX,R6=c.ROM_SPRITE_ANIM,plain=x=>JSON.parse(JSON.stringify(x));let checked=0;
 function action(graphic,side){
  const context={phase:0},p=c.SpeciesMoves.select(graphic,165,context),cryIds={p1:graphic,p2:graphic},base=graphic===699?550:graphic,source={compiler:M.timeline,side,context,cryIds,audioCryIds:{p1:base,p2:base},variant:0,miss:false,targetSide:side==='p1'?'p2':'p1'},raw=M.timeline(c.ROM_MOVE_FX.moves[165],0,0,side,context),sequence=c.SpeciesMoves.timeline(raw,p);
  assert.equal(p.species,base);assert.equal(p.id,165);assert.equal(p.frames,126);assert.equal(p.impact,60);assert.equal(raw.frames,132);assert.equal(p.graphic,graphic===699?699:undefined);
  return{p,source,sequence,plan:B.authored(p,sequence,source)};
 }
 try{
  for(const graphic of[550,699,580]){
   await R6.prepare([{id:graphic,back:true},{id:graphic,back:false}],{gate:false});
   for(const side of['p1','p2']){
    const a=action(graphic,side);assert(a.plan,'Actual native165 lacks protected source plan graphic='+graphic+' side='+side);assert.equal(B.authoredCurrent(a.plan,a.p,true),true);assert.equal(a.plan.duration,126);assert.equal(a.plan.keys[0],0);assert(a.plan.keys.includes(60));assert.equal(a.plan.keys.at(-1),126);
    for(const cue of a.sequence.audio)assert(a.plan.keys.includes(cue.start),'Original mapped audio cue is protected');
    const clock=B.create({...a.plan,now:0}),seen=[];let at=0;
    for(let n=0;!clock.snapshot().complete&&n<257;n++){
     const token=clock.begin(at);assert.equal(clock.begin(at+1),token);assert.equal(clock.presented({...token},at+1),false);assert.equal(clock.presented(token,at+2,{drawable:false}),false);assert.equal(clock.begin(at+1000),token);const ack=clock.presented(token,at+1001,{drawable:true,visible:true});assert(ack);seen.push(ack.frame);at+=10000;
    }
    assert(clock.snapshot().complete);assert.deepEqual(plain(seen),plain(a.plan.keys));
    const audio=B.authoredAudio(a.plan,a.sequence.audio,{moveId:165,frames:126,profileSpecies:a.p.species,profileKey:a.p.key,profileKind:a.p.kind,side,targetSide:a.source.targetSide,variant:0,nativeWaitGroups:false,cryIds:a.source.audioCryIds,requiredKeys:a.plan.keys,speed:1,playbackSpeed:1,miss:false},c.NATIVE_AUDIO_BANK),native=c.NATIVE_AUDIO_BANK.moves[165][0],original=side==='p2'?native.p2:native;
    assert.deepEqual(plain(audio.plan),plain({frames:original.frames,voices:original.voices}));assert.equal(original.voices.length,4);
    for(const p of[{...a.p,frames:127},{...a.p,foreign:true},{...a.p,graphic:graphic===699?550:699}])assert.equal(B.authored(p,a.sequence,a.source),null);
    for(const extra of[{variant:1},{context:{phase:1}},{context:{nativeWaitGroups:true}},{hiddenSides:[side]},{effect:{}},{compiler:()=>({})},{cryIds:{p1:531,p2:531}}])assert.equal(B.authored(a.p,a.sequence,{...a.source,...extra}),null);
    const bank=R6.cache[graphic+'-'+(side==='p1'?'back':'front')],image=bank.image;try{bank.image=null;assert.throws(()=>B.authoredCurrent(a.plan,a.p,true),/Six-body/);}finally{bank.image=image;}assert.equal(B.authoredCurrent(a.plan,a.p,true),true);
    const bankKey=graphic+'-'+(side==='p1'?'back':'front');try{delete R6.cache[bankKey];assert.throws(()=>B.authoredCurrent(a.plan,a.p,true),/Six-body/);}finally{R6.cache[bankKey]=bank;}try{bank.pending=true;assert.throws(()=>B.authoredCurrent(a.plan,a.p,true),/Six-body/);}finally{bank.pending=false;}assert.equal(B.authoredCurrent(a.plan,a.p,true),true);
    const fresh=action(graphic,side),parent=bank.data.parent[0].frames[0],map=parent[0];assert.equal(map,0);try{parent[0]=1;assert.throws(()=>B.authoredCurrent(fresh.plan,fresh.p,true),/Six-body original parent\/map unavailable/);}finally{parent[0]=map;}assert.equal(B.authoredCurrent(fresh.plan,fresh.p,true),true);
    checked++;
   }
  }
  assert.equal(checked,6);assert.equal(reads.length,6,'Actual original front/back PNG decoded once for each graphic');
 }finally{M.cancel();for(const key of Object.keys(R6.cache))delete R6.cache[key];R6.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const canvas of surfaces)canvas.width=canvas.height=1;c.__fixtureHostCleanup?.();}
});
