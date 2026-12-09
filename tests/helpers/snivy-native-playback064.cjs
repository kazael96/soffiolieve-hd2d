'use strict';
// UNIT: real original ROM records + actual MFX compiler/NativeVisual and selected
// programs. Declared identity/layout/Image/Canvas-call fixtures, not GEN5 commands,
// decoded SPA artwork, R6 pixels, audio listening, Game or contact/art approval.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const repo=path.resolve(__dirname,'../..'),source=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'));
const site=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'));
const chosen=name=>path.join(source,name),ordinary=name=>{const p=path.join(repo,'src',name);return fs.existsSync(p)?p:path.join(site,name);};
const plain=v=>JSON.parse(JSON.stringify(v));
function originalFunction(text,name){const lines=text.split(/\r?\n/).filter(s=>s.startsWith('function '+name+'('));assert.equal(lines.length,1);return lines[0];}

test('native495/33 playback uses actual short script controls, retimed native effects, incoming idle ticks and truthful misses',async()=>{
 const timers=new Set();let timerId=0;
 const c={console,performance,GEN5:{species:[{en:'Snivy',id:495},{en:'Throh',id:538}]},battleImages:{},arena:{width:390,height:490},setTimeout(fn,ms){const id=++timerId;timers.add(id);return id;},clearTimeout(id){timers.delete(id);},Image:class{constructor(){this.complete=true;this.naturalWidth=this.naturalHeight=1;}set src(value){this.unitDeclaredURL=value;}}};
 c.window=c;vm.createContext(c);
 const load=(file,name)=>vm.runInContext(fs.readFileSync(file,'utf8'),c,{filename:name||file});
 load(ordinary('assets/move-fx-data.js'));load(ordinary('assets/visual-camera.js'));load(ordinary('native-visual.js'));
 // Species source is whole and unmodified by the fixture. The unrelated602
 // BattleGround adapter is not installed; no602 claim is made by this UNIT.
 load(chosen('species-moves.js'));load(ordinary('battle-reactions.js'));
 load(ordinary('battle-diorama.js'));load(ordinary('battle-ground.js'));
 c.BattleEnvironment={context:Object.freeze({id:'route1',label:'Percorso 1',terrain:'grass',variant:'grass'})};
 require('./bounded-effect-png-protocol064.cjs')(c);
 load(chosen('move-fx.js'));
 const M=c.MoveFX,S=c.SpeciesMoves,NV=c.NativeVisual,rom=c.ROM_MOVE_FX.moves[33],romBefore=JSON.stringify(rom),layout=c.BattleGround.layout(390,490);
 assert.equal(rom.variants[0].commands.length,18,'Actual original33 command count');
 const raw=M.timeline(rom,0,0,'p1',{});assert.equal(raw.nativeFrames,72);assert.deepEqual(plain(raw.audio.filter(e=>e.kind==='sfx').map(e=>[e.id,e.start])),[[1437,24],[1424,32],[1424,36]]);
 const custom=n=>n<=24?n/24*38:38+(n-24)/(72-24)*(84-38);
 const nativeTable=[[25.5,3],[27.5,6],[29.5,9],[31.5,12]];
 const shapes={save(){},restore(){},beginPath(){this.paths++;},moveTo(){},lineTo(){},stroke(){},paths:0};
 let drawn=null;c.ROM_SPRITE_ANIM={draw(...args){drawn=args;return true;}};
 const gameText=fs.readFileSync(chosen('game.js'),'utf8');vm.runInContext(originalFunction(gameText,'monster'),c,{filename:'actual-game-monster.unit.js'});
 try{
  for(const side of ['p1','p2'])for(const miss of [false,true]){
   const other=side==='p1'?'p2':'p1',cryIds={[side]:495,[other]:538},dir=side==='p1'?1:-1;
   await M.preview(33,side,0,{cryIds,miss});const x=M.active;
   assert.equal(x.sequence.nativeAnchor,24);assert.equal(x.sequence.customImpact,38);assert.equal(x.sequence.frames,84);assert.equal(x.sequence.nativeFrames,72);assert.equal(x.sequence.audio[0].start,38);
   for(const [nativeFrame,logicalX]of nativeTable){
    M.setPreviewFrame(custom(nativeFrame));const body=M.pose(side);
    // FIRST causal boundary for the original parent: actual body displacement,
    // not availability of a new API/flag or the literal lean/reach parameter.
    assert.equal(body.x,dir*logicalX,'Original native33 short actor X '+side+'/'+nativeFrame+'/'+miss);
    assert.equal(body.groundX,body.x,'Same original body/shadow ground displacement');assert.equal(body.groundY,0);assert.equal(body.pauseAnimation,false,'Attacker follows original native flags');
   }
   M.setPreviewFrame(custom(27.5));const defender=M.pose(other);
   assert.equal(defender.x,0);assert.equal(defender.y,0);assert.equal(defender.scale,1);assert.equal(defender.scaleX,miss?1:1.300048828125);assert.equal(defender.scaleY,miss?1:.699951171875);assert.equal(defender.pauseAnimation,!miss,'Miss receives no target26 flag');
   M.setPreviewFrame(38);assert.deepEqual(plain(M.visualState().camera),plain(NV.camera(x.sequence.visual,24,side,other)),'Camera uses the original native anchor24 at authored38');
   assert.equal(S.sample(x.profile,38,side,miss).species,495);assert.equal(x.profile.nativeEffects,undefined,'Anatomy never routes to DemoMoves.sample');
   const home=S.pose(x.profile,38,side,side,miss,layout);assert.equal(home.x,0);assert.equal(home.groundX,0);assert.equal(home.groundY,0);assert.equal(home.pauseAnimation,true);assert.equal(home.nativeSnivyAnatomyReference064,true);
   const sourcePose=M.speciesPose(side,495),bound=M.bindNativeSnivyTick064(sourcePose,side,495,137.25);assert.notEqual(bound,sourcePose);assert.equal(bound.nativeTick,137.25);assert.equal(sourcePose.nativeTick,undefined);
   assert.equal(M.bindNativeSnivyTick064(null,other,538,137.25),null);assert.equal(M.bindNativeSnivyTick064(undefined,other,538,137.25),undefined);
   assert.equal(M.bindNativeSnivyTick064(sourcePose,side,538,137.25),sourcePose,'Wrong graphic retains exact identity');
   c.monster({globalAlpha:1},'Snivy',0,0,1,side==='p1',137.25,495);assert.equal(drawn[6],137.25);assert.equal(drawn[8].nativeTick,137.25,'Original Game.monster forwards its ACTUAL supplied clock');
   const originalBodySourcePose=drawn[8];assert.equal(originalBodySourcePose.species,495);
   shapes.paths=0;S.draw(shapes,390,490,x,38,'front');assert.equal(shapes.paths,0,'No duplicate authored eight-ray33 target star');
   // Spy only on the resolver passed by REAL MFX.draw, before any SPA birth.
   // No ParticleSPL math is substituted or claimed: its empty presence object
   // must never be called. Original compiled native events remain untouched.
   assert(x.sequence.events.every(e=>e.pose||e.start>0));let resolved=null;
   c.ParticleSPL=Object.freeze({});c.NativeCapture={draw(ctx,clact,f,W,H,resolve){resolved=resolve(11);}};
   M.setPreviewFrame(0);M.draw(shapes,390,490);const effect=c.BattleGround.effect(other,390,490);
   assert(resolved,'Real native FX branch reaches its original target resolver');assert.equal(resolved.x,effect.x+(miss?dir*layout[other].height*.9:0),'Native miss effect aims aside instead of at the body');
   delete c.ParticleSPL;delete c.NativeCapture;
   M.setPreviewFrame(84);const endActor=M.pose(side),endTarget=M.pose(other);
   assert.equal(endActor.x,0);assert.equal(endActor.y,0);assert.equal(endActor.groundX,0);assert.equal(endActor.groundY,0);assert.equal(endActor.rotation,0);assert.equal(endActor.scaleX,1);assert.equal(endActor.scaleY,1);assert.equal(endActor.pauseAnimation,false);
   for(const key of ['x','y','rotation'])assert.equal(endTarget[key],0);for(const key of ['scale','scaleX','scaleY'])assert.equal(endTarget[key],1);assert.equal(endTarget.pauseAnimation,false);
  }
  // Genuine original per-Pokemon LOCAL reaction survives; generic global
  // squash/translation is not added a second time on top of native21/26.
  await M.preview(33,'p1',0,{cryIds:{p1:495,p2:495}});M.setPreviewFrame(44);const local=M.speciesPose('p2',495);assert.equal(local.reaction,true);assert(local.hit>0);
  const nativeTarget=NV.sprite(M.active.sequence.visual,24+(44-38)/(84-38)*(72-24),'p2','p1','p2');const body=M.pose('p2');
  for(const k of ['x','y','rotation','scale','scaleX','scaleY','pauseAnimation'])assert.equal(body[k],nativeTarget[k],'Only original native global target control '+k);
  const held=Object.freeze({species:536,unitOpaqueBrand:true}),brands=new WeakMap([[held,17]]);
  assert.equal(M.bindNativeSnivyTick064(held,'p2',536,99),held,'Mismatched graphic preserves even an opaque branded pose');assert.equal(brands.get(held),17);
  await M.preview(43,'p1',0,{cryIds:{p1:495,p2:538}});assert.equal(M.bindNativeSnivyTick064(held,'p1',495,99),held,'Outside33 returns the EXACT same object');
  c.monster({globalAlpha:1},'Snivy',0,0,1,true,99,495,{speciesPose:held});assert.equal(drawn[8],held,'Game outside-scope preserves descriptor/WeakMap identity');assert.equal(brands.get(drawn[8]),17);
  const visual=c.NativeVisual;c.NativeVisual=undefined;assert.equal(vm.runInContext('typeof window.NativeVisual',c),'undefined','Missing dependency actually injected');
  try{await assert.rejects(M.preview(33,'p1',0,{cryIds:{p1:495,p2:538}}),/Native Snivy33 visual source unavailable/);}finally{c.NativeVisual=visual;}
  assert.equal(JSON.stringify(rom),romBefore,'Original18 commands/SPA/audio data remain unmodified');
 }finally{M.cancel();delete c.NativeCapture;delete c.ParticleSPL;timers.clear();}
});


// A rendered target flash belongs to the authored hit, never the approach.
test('Snivy Vine Whip target flash begins at its authored impact on both sides',()=>{
 const c={};c.window=c;vm.createContext(c);
 for(const name of ['battle-diorama.js','battle-ground.js'])vm.runInContext(fs.readFileSync(ordinary(name),'utf8'),c,{filename:name});
 c.BattleEnvironment={context:{id:'route1',label:'Percorso 1',terrain:'grass',variant:'grass'}};
 vm.runInContext(fs.readFileSync(chosen('species-moves.js'),'utf8'),c,{filename:'species-moves.js'});
 const S=c.SpeciesMoves,p=S.profiles[22];assert.equal(p.frames,108);assert.equal(p.impact,51);
 for(const side of ['p1','p2']){
  const ctx={paths:0,save(){},restore(){},beginPath(){this.paths++;},moveTo(){},lineTo(){},stroke(){}};
  const x={profile:p,side,targetSide:side==='p1'?'p2':'p1',miss:false};
  for(let f=0;f<p.impact;f++){ctx.paths=0;S.draw(ctx,390,490,x,f,'front');assert.equal(ctx.paths,0,'Target flash must not precede impact '+side+'/'+f);}
  for(const f of [p.impact,p.impact+4,p.impact+8]){ctx.paths=0;S.draw(ctx,390,490,x,f,'front');assert.equal(ctx.paths,8,'Eight hit rays retained '+side+'/'+f);}
  ctx.paths=0;S.draw(ctx,390,490,x,p.impact+9,'front');assert.equal(ctx.paths,0,'Flash finishes after original nine-frame tail');
  ctx.paths=0;S.draw(ctx,390,490,{...x,miss:true},p.impact,'front');assert.equal(ctx.paths,0,'Miss never flashes the target');
 }
});
