'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),H=require('./helpers/native-tail541-host064.cjs'),{host,drain}=H;

// Fixture lifetime only; run no production action after the original assertions.
const closedHosts=new WeakSet(),hostModule=module.children.find(child=>child.exports===H);
assert(hostModule,'Real CommonJS host module relationship required');
const finaleFile=path.join(hostModule.require('./liepard-protocol064/strict-loader.cjs').repo,'tests/helpers/liepard-protocol064/finale-host.cjs'),ownedFinaleChildren=()=>hostModule.children.filter(child=>child.filename===finaleFile).length;
function disposeOwnedHost(h,beforeClose){
 let failure;
 try{beforeClose?.();}catch(error){failure=error;}
 try{
  const c=h.c,R=h.R,prepare=R.prepare,draw=R.draw;
  h.restore();
  assert.equal(c.MoveFX.active,null,'Closed policy host retains an active move');
  assert.equal(c.MoveFX.presentationState(),null,'Closed policy host retains a presentation');
  assert.equal(h.legacyTimers.size,0,'Closed policy host retains owned legacy timers');
  assert.notEqual(R.prepare,prepare,'Owned resource hook was not restored');assert.notEqual(R.draw,draw,'Owned draw hook was not restored');
 }catch(error){failure??=error;}
 finally{
  // Per-VM/per-host only; never clear strict source records or shared compilation state.
  const c=h.c,R=h.R;
  if(R?.cache)for(const key of Object.keys(R.cache))delete R.cache[key];
  if(c?.original541Samples)c.original541Samples.length=0;
  for(const key of ['events','transports'])if(Array.isArray(h[key]))h[key].length=0;
  h.legacyTimers?.clear();
  for(const key of Reflect.ownKeys(h))Object.defineProperty(h,key,{value:null,writable:true,enumerable:true,configurable:true});
  closedHosts.add(h);
 }
 if(failure)throw failure;
}
async function closeHost(h,primary=null,beforeClose=null){
 if(closedHosts.has(h))return;
 let secondary;
 try{disposeOwnedHost(h,beforeClose);}catch(error){secondary=error;}
 beforeClose=null;
 // No c/R/hook locals in this async frame. Existing host() GC stays unchanged.
 await drain();
 if(secondary){if(primary)process.stderr.write('native541 teardown secondary '+JSON.stringify({name:String(secondary.name||'Error').slice(0,80),message:String(secondary.message||secondary).slice(0,512)})+'\n');else throw secondary;}
}
const marker='native572-tail541-oam-partition/v1';
test('real M.play obtains distinct541 lease and all48 ordered native/source keys, both roles',async()=>{
 for(const side of ['p1','p2']){await (async()=>{const childrenBefore=ownedFinaleChildren();const h=host({side}),owners=h.c.BattlePresentationOwners;let acquisitionCalls=0,observedOwners=null,primary;try{const acquire=owners.acquireTynamo33;assert.equal(typeof acquire,'function','Actual Game acquisition declaration is included');assert.equal(h.c.SpeciesMoves.tynamo33NativeFoe064,undefined,'This late-host541 fixture remains the base Species API');observedOwners=Object.freeze({...owners,acquireTynamo33(...args){acquisitionCalls++;return Reflect.apply(acquire,this,args);}});h.c.BattlePresentationOwners=observedOwners;const action=h.start({hitIndex:0,hitCount:1});await drain();const M=h.c.MoveFX,x=M.active;assert.equal(x.profile.nativeTail541064,marker);assert.notEqual(x.nativeSlapController064,true);assert.notEqual(x.nativeSlapController064,'reference-preview');assert.equal(x.sequence.nativeFrames,39);assert.equal(x.sequence.nativeAnchor,0);assert.equal(x.sequence.customImpact,60);assert.equal(h.legacyTimers.size,0);assert(!h.events.includes('legacyBegin'));const keys=Array.from(M.presentationState().clock.required);assert.equal(keys.length,48);assert.deepEqual(await h.drawAll(),keys);await action.promise;assert.equal(M.active,null);assert.equal(acquisitionCalls,0,'Native602 acquisition is not invoked for the original572/541 action');}catch(error){primary=error;throw error;}finally{await closeHost(h,primary,()=>{if(h.c.BattlePresentationOwners===observedOwners)h.c.BattlePresentationOwners=owners;});}assert.equal(ownedFinaleChildren(),childrenBefore,'Manual finale host modules remain rooted after close');assert(Reflect.ownKeys(h).every(key=>{const d=Object.getOwnPropertyDescriptor(h,key);return Object.hasOwn(d,'value')&&d.value===null;}),'Closed host still exposes an owned context, function, object or getter');await closeHost(h);assert.equal(ownedFinaleChildren(),childrenBefore,'Repeated close changed another module');})();}
});
test('genuine0/0miss, already resolved KO1, and native2..5 actual indices remain exact',async()=>{
 for(const side of ['p1','p2'])for(const count of [0,1,2,3,4,5])for(const index of count?[...Array(count).keys()]:[0]){await (async()=>{const h=host({side});let primary;try{if(count===1)h.c.session.active(side==='p1'?'p2':'p1').hp=0;const action=h.start({hitIndex:index,hitCount:count},count===0?{miss:true}:{});await drain();const x=h.c.MoveFX.active;assert.equal(x.profile.nativeTailContext541.hitIndex,index);assert.equal(x.profile.nativeTailContext541.hitCount,count);assert.equal(x.miss,count===0);assert.equal(Object.hasOwn(action.options,'miss'),count===0);assert.equal(x.profile.nativeTail541064,marker);h.c.MoveFX.cancel();assert((await action.settled).error);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('initial unsupported layouts/bodies/default original source delegate legacy without a marker',async()=>{
 for(const kind of ['double','multi','self','hidden','altered','enter','hit','original','invalidZero','positiveMiss']){await (async()=>{const h=host({original:kind==='original'});let primary;try{let context={hitIndex:0,hitCount:2},options={};if(kind==='double'||kind==='multi')h.c.session[kind]=true;if(kind==='self')options.targetSide='p1';if(kind==='hidden')options.hiddenSides=['p2'];if(kind==='altered')h.c.visualState.p2.substitute=true;if(kind==='enter'||kind==='hit')h.c.visualState.p1[kind]=h.now;if(kind==='invalidZero')context={hitIndex:0,hitCount:0};if(kind==='positiveMiss')options.miss=true;const action=h.start(context,options);await drain();assert.equal(h.c.MoveFX.active.profile.nativeTail541064,undefined,kind);assert.equal(h.c.MoveFX.presentationState(),null);assert(h.events.includes('legacyBegin'));h.c.MoveFX.cancel();assert.equal((await action.settled).error,undefined);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('both awaited boundaries reject lost same-species Session/battle/actor/target without relying on cancel',async()=>{
 for(const side of ['p1','p2'])for(const boundary of ['resources','audio'])for(const mutation of ['session','battle','actor','target','reader','enter']){await (async()=>{const h=host({side});let primary;try{const gate=boundary==='audio'?h.holdAudio():h.holdResources(),old=h.start();await drain();const s=h.c.session,target=side==='p1'?'p2':'p1',generation=h.c.MoveFX.generation;if(mutation==='session')h.c.session={...s};if(mutation==='battle')s.battle={...s.battle};if(mutation==='actor'||mutation==='target'){const role=mutation==='actor'?side:target;s.battle[role].active[0]={...s.active(role)};}if(mutation==='reader')h.c.BattlePresentationOwners={read:()=>({layoutSupported:false})};if(mutation==='enter')h.c.visualState[side].enter=h.now;gate.resolve();await drain();assert.equal(h.c.MoveFX.active,null,'A changed native owner was committed');assert((await old.settled).error,mutation);assert.equal(h.c.MoveFX.generation,generation,'The failed old preparation cancelled a generation');}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('late owned audio cannot cancel new541 and cancelling a pending acquisition rejects immediately',async()=>{
 const h=host();let primary;try{const gate=h.holdAudio(),old=h.start();await drain();const first=h.transports[0],next=h.start({hitIndex:1,hitCount:2});await drain();const x=h.c.MoveFX.active,g=h.c.MoveFX.generation;assert(x);assert((await old.settled).error);gate.resolve();await drain();assert.equal(h.c.MoveFX.active,x);assert.equal(h.c.MoveFX.generation,g);assert.equal(first.cancelled,true);assert.equal(h.transports[1].cancelled,false);h.c.MoveFX.cancel();assert((await next.settled).error);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}
 const q=host();let primaryQ;try{const gate=q.holdResources(),old=q.start();await drain();q.c.MoveFX.cancel();assert((await old.settled).error);gate.resolve();await drain();assert.equal(q.c.MoveFX.active,null);}catch(error){primaryQ=error;throw error;}finally{await closeHost(q,primaryQ);}
});
test('resource failure reaches the caller and a fresh call can prepare without replay',async()=>{
 const h=host();let primary;try{h.failResources();const bad=h.start();assert.match(String((await bad.settled).error),/prepare503/);assert.equal(h.c.MoveFX.active,null);const next=h.start();await drain();assert.equal(h.c.MoveFX.active.profile.nativeTail541064,marker);h.c.MoveFX.cancel();assert((await next.settled).error);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}
});
test('actual S.pose/sample/part preserve time, planted root and authoritative NULL through0/126 holds',async()=>{
 for(const side of ['p1','p2']){await (async()=>{const h=host({side});let primary;try{const action=h.start();await drain();const {MoveFX:M,SpeciesMoves:S,BattleGround:B,MinccinoMoves:N}=h.c,p=M.active.profile,layout=B.layout(1280,720),view=side==='p1'?'back':'front';for(const f of [0,12,38,60,72,96,118,126]){const a=S.sample(p,f,side,false),root=S.pose(p,f,side,side,false,layout);assert.equal(a.t,f/126);assert.equal(a.nativeParentMap,2);assert.equal(a.nativeTick,0);for(const k of ['x','y','groundY','rotation'])assert(root[k]===0,k+' exact signed zero accepted by rendered source contract');assert.equal(root.scale,1);assert.equal(root.scaleX,1);assert.equal(root.scaleY,1);const expected=N.tailRig541.sampleFromProof(f,N.verifyNativeBank064(h.R.cache['572-'+view],view),{hitIndex:0,hitCount:2,miss:false});assert.equal(a.tailRig541Source064.t,expected.t);for(let track=0;track<26;track++){const part=S.part(track,side==='p1',a);if(![24,side==='p1'?9:11].includes(track))assert.equal(part,null,'static track '+track);else assert.deepEqual(JSON.parse(JSON.stringify(part)),JSON.parse(JSON.stringify(expected.parts[track])));}const at=h.c.DemoMoves.attachment(p,a,layout[side],root,side);assert(Number.isFinite(at.x)&&Number.isFinite(at.y));assert.deepEqual(h.c.DemoMoves.attachment(p,a,layout[side],{...root,groundX:999},side),at,'Shadow groundX must not move the surface');if(f===0){const from=layout[side],v=side==='p1'?[-29.5,-25.5]:[30.5,-25.5],b=h.R.cache['572-'+view].groundBounds,k=from.height/49;assert.equal(at.x,from.x+(v[0]-(b[0]+b[2])/2)*k);assert.equal(at.y,from.y+v[1]*k);}}assert(h.c.original541Samples.length>0);for(const record of h.c.original541Samples){assert.deepEqual(Reflect.ownKeys(record.value),record.snapshot.map(([k])=>k));for(const[k,v]of record.snapshot)assert(Object.is(record.value[k],v),'Original legacy sampler object was mutated');}M.cancel();assert((await action.settled).error);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('bad or missing actual marks never ACK; post-acquire source mutation rejects before clear',async()=>{
 const h=host();let primary;try{const action=h.start();await drain();const M=h.c.MoveFX,first=M.beginArenaFrame();M.markArenaActor('p1',572);assert.equal(M.presentedArenaFrame(first,true),false);assert.equal(h.events.filter(e=>Array.isArray(e)&&e[0]==='ack').length,0);M.markArenaActor('p2',999);assert.equal(M.presentedArenaFrame(first,true),false);M.markArenaActor('p2',572);assert(M.presentedArenaFrame(first,true));h.R.cache['572-back'].data.animations[24].frames[0][3]++;assert.equal(M.beforeArenaFrame(1280,720),false);assert((await action.settled).error);assert.equal(M.active,null);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}
});
test('126 retained body is separate from3 and next miss property remains absent',async()=>{
 for(const side of ['p1','p2']){await (async()=>{const h=host({side});let primary;try{const first=h.start({hitIndex:0,hitCount:2},{hold:true});await drain();await h.drawAll();await first.promise;const old=h.c.MoveFX.active;assert(old.preview);assert.equal(old.previewFrame,126);assert.equal(old.nativeTailCompletedHold541,true);const gate=h.holdResources(),next=h.start({hitIndex:1,hitCount:2});await drain();const retained=h.c.MoveFX.active;assert.equal(retained.previewFrame,126);assert.equal(retained.nativeTailRetainedFrom541,old);assert.equal(retained.preparationHold064,undefined);assert.equal(retained.sequence.audio.length,0);assert.equal(retained.sequence.events.length,0);assert.equal(Object.hasOwn(next.options,'miss'),false);assert(h.c.MoveFX.speciesPose(side,572));gate.resolve();await drain();assert.notEqual(h.c.MoveFX.active,retained);await h.drawAll();await next.promise;assert.equal(h.c.MoveFX.active,null);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('foreign same-species owner during native finish rejects old caller without new global mutation',async()=>{
 const h=host();let primary;try{const finish=h.holdFinish(),action=h.start({hitIndex:0,hitCount:1});await drain();await h.drawAll();const s=h.c.session;h.c.session={...s};finish.resolve();assert((await action.settled).error);assert.equal(h.c.MoveFX.active,null);}catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}
});

test('retained126 loses native owner before clear, rejects pending next and cannot overwrite a newer hold',async()=>{
 for(const side of ['p1','p2'])for(const mutation of ['session','actor']){await (async()=>{const h=host({side});let primary;try{
  const first=h.start({hitIndex:0,hitCount:2},{hold:true});await drain();await h.drawAll();await first.promise;
  const gate=h.holdResources(),next=h.start({hitIndex:1,hitCount:2});await drain();const M=h.c.MoveFX,retained=M.active,generation=M.generation;assert.equal(retained.previewFrame,126);assert(retained.preparationHold541);
  if(mutation==='session')h.c.session={...h.c.session};else h.c.session.battle[side].active[0]={...h.c.session.active(side)};
  assert.equal(M.beforeArenaFrame(1280,720),false);await drain();assert.equal(M.active,null);assert((await next.settled).error);assert.equal(M.generation,generation,'The before-clear owner failure called global cancel');
  const fresh=h.start({hitIndex:0,hitCount:2},{hold:true});await drain();const current=M.active,currentGeneration=M.generation;assert(current&&current!==retained);await h.drawAll();await fresh.promise;assert.equal(M.active,current);assert(current.preview&&current.previewFrame===126);
  gate.resolve();await drain();assert.equal(M.active,current);assert.equal(M.generation,currentGeneration);assert.equal(current.profile.nativeTailContext541.hitIndex,0);assert(current.preview&&current.previewFrame===126);
 }catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});
test('direct real nativeTail541.prepare checks its OWN awaited R.prepare without any Species.prepare or cancel',async()=>{
 for(const side of ['p1','p2'])for(const mutation of ['session','actor','target']){await (async()=>{const h=host({side});let primary;try{
  const {MoveFX:M,MinccinoMoves:N,SpeciesMoves:S}=h.c,target=side==='p1'?'p2':'p1',generation=M.generation;assert.equal(generation,0);
  const p=N.nativeTail541.acquire(S.select(572,541,{hitIndex:0,hitCount:2}),{side,targetSide:target,cryIds:{p1:572,p2:572},context:{hitIndex:0,hitCount:2},generation});assert.equal(p.nativeTail541064,marker);
  const gate=h.holdResources(),pending=N.nativeTail541.prepare(p),settled=pending.then(value=>({value}),error=>({error}));await drain();assert.equal(h.events.filter(e=>Array.isArray(e)&&e[0]==='prepare').length,1,'API-owned R.prepare must be the held call');
  if(mutation==='session')h.c.session={...h.c.session};else{const role=mutation==='actor'?side:target;h.c.session.battle[role].active[0]={...h.c.session.active(role)};}
  gate.resolve();await drain();assert((await settled).error,'The own preparation adopted a replacement native owner');assert.equal(M.active,null);assert.equal(M.generation,generation,'No cancellation is needed to detect this race');
 }catch(error){primary=error;throw error;}finally{await closeHost(h,primary);}})();}
});

// Real source/R6 material default and explicit-disabled legacy coverage; original callbacks above remain RAW intact.
require('./helpers/native572-local064/tail541.cases.cjs');
require('./helpers/native572-local064/botta1.cases.cjs');
require('./helpers/native572-local064/botta-audio.cases.cjs');

// Metadata optimization is local UNIT scope, not a simulator or memory PASS.
test('local manual UNIT metadata retains complete authentic records and isolated host catalogs',()=>{
 const Catalog=require('./helpers/native572-local064/catalog-metadata.cjs'),a=Catalog.fresh(),b=Catalog.fresh();
 Catalog.assertExact(a);Catalog.assertExact(b);
 const seen=new WeakSet();function separate(left,right){if(left===null||typeof left!=='object'||seen.has(left))return;seen.add(left);assert.notEqual(left,right,'Host metadata nodes must never be shared');for(const key of Reflect.ownKeys(left))separate(Object.getOwnPropertyDescriptor(left,key).value,Object.getOwnPropertyDescriptor(right,key).value);}
 separate(a,b);
 const originalName=b.moves[0].name,originalHP=b.species[0].baseStats.hp;
 a.moves[0].name='UNIT mutation';a.species[0].baseStats.hp=originalHP+1;
 assert.equal(b.moves[0].name,originalName);assert.equal(b.species[0].baseStats.hp,originalHP);Catalog.assertExact(b);Catalog.assertExact(Catalog.fresh());
 assert.throws(()=>Catalog.assertExact(a),/primitive changed/);
 const missing=Catalog.fresh();delete missing.moves[0].pp;assert.throws(()=>Catalog.assertExact(missing),/own fields/);
 const wrongType=Catalog.fresh();wrongType.moves[0].pp=String(wrongType.moves[0].pp);assert.throws(()=>Catalog.assertExact(wrongType),/type/);
 for(const key of ['Session','dex','set','abilities','items','unknown'])assert.throws(()=>b[key],/does not provide GEN5/);
 assert.throws(()=>{b.fakeSession=true;},/Unexpected GEN5/);
 assert.throws(()=>Object.defineProperty(b,'fakeDex',{value:{}}),/Unexpected GEN5/);
 Catalog.assertExact(b);
});

// Scalar-only diagnostics for the exact18 local callbacks; original34 bodies remain RAW.
const localScalarLifetime064=require('./helpers/native572-local064/scalar-lifetime-diagnostic.cjs');
test.beforeEach(t=>localScalarLifetime064.beginCallback(t.name));
test.afterEach(t=>localScalarLifetime064.endCallback(t.name));
