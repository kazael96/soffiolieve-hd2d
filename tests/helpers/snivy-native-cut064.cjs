// UNIT reference: actual MFX/compiler/NativeVisual/S and original Game.monster.
// Declared identity/layout/Image/Canvas-call fixtures, not a GEN5 command,
// decoded native sprites/SPA/PCM, Game replay or contact/art approval.
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'../..')),selected=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src')),site=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'));
const ordinary=name=>{const p=path.join(repo,'src',name);return fs.existsSync(p)?p:path.join(site,name);},chosen=(root,name)=>fs.existsSync(path.join(root,name))?path.join(root,name):ordinary(name),plain=x=>JSON.parse(JSON.stringify(x));
function fixture(root){
 let serial=0;const timers=new Set(),c={console,performance,GEN5:{species:[{en:'Snivy',id:495},{en:'Throh',id:538}]},battleImages:{},arena:{width:390,height:490},setTimeout(){const id=++serial;timers.add(id);return id;},clearTimeout(id){timers.delete(id);},Image:class{constructor(){this.complete=true;this.naturalWidth=this.naturalHeight=1;}set src(v){this.declaredURL=v;}}};c.window=c;vm.createContext(c);
 require('./bounded-effect-png-protocol064.cjs')(c);
 for(const name of ['assets/move-fx-data.js','assets/visual-camera.js','assets/native-audio-bank.js','native-audio.js','native-visual.js','demo-moves.js','chapter-moves.js','species-moves.js','battle-presentation.js','battle-reactions.js','battle-diorama.js','battle-ground.js','move-fx.js','pokemon-anim.js'])vm.runInContext(fs.readFileSync(chosen(root,name),'utf8'),c,{filename:chosen(root,name)});
 c.BattleEnvironment={context:Object.freeze({id:'route1',label:'Percorso 1',terrain:'grass',variant:'grass'})};
 const text=fs.readFileSync(ordinary('game.js'),'utf8'),monster=text.split(/\r?\n/).filter(s=>s.startsWith('function monster('));assert.equal(monster.length,1);vm.runInContext(monster[0],c,{filename:'original-Game.monster.unit.js'});
 return{c,dispose(){c.MoveFX.cancel();timers.clear();}};
}

test('495 Cut keeps the original HOME root, leaf gesture, native target/camera controls and incoming NANR operand on both sides',async()=>{
 const h=fixture(selected),baseline=fixture(path.join(repo,'src')),c=h.c,M=c.MoveFX,S=c.SpeciesMoves,NV=c.NativeVisual,rom=c.ROM_MOVE_FX.moves[15],romBefore=JSON.stringify(rom),layout=c.BattleGround.layout(390,490),R=c.ROM_SPRITE_ANIM;
 const custom=n=>n<=24?n/24*52:52+(n-24)/(80-24)*(110-52);
 const shapes={globalAlpha:1,save(){},restore(){},beginPath(){},arc(){},moveTo(){},lineTo(){},stroke(){}};
 const primary={present:false};
 const raw=M.timeline(rom,0,0,'p1',{});assert.equal(rom.variants.length,1);assert.equal(rom.variants[0].commands.length,18);assert.equal(raw.frames,80);
 assert.deepEqual(plain(raw.audio.map(e=>[e.id,e.start])),[[1437,24],[1436,30],[1420,30]]);
 assert.equal(raw.visual.some(e=>[18,19,22].includes(e.op)),false,'Original Cut has no actor position/orbit/rotation task');
 assert.deepEqual(plain(raw.visual.filter(e=>e.op===26).map(e=>[e.start,...e.args])),[[24,16,1],[56,16,0]]);
 const table=[[25.5,1.1500244140625,.8499755859375],[27.5,1.300048828125,.699951171875],[29.5,1.1500244140625,.8499755859375],[31.5,1,1]];
 try{
  for(const side of ['p1','p2'])for(const miss of [false,true]){
   const other=side==='p1'?'p2':'p1',cryIds={[side]:495,[other]:538};await M.preview(15,side,0,{cryIds,miss});const x=M.active;
   assert.equal(x.profile.key,'chapter-495-15');assert.equal(x.sequence.nativeFrames,80);assert.equal(x.sequence.nativeAnchor,24);assert.equal(x.sequence.frames,110);assert.equal(x.sequence.customImpact,52);assert.equal(x.sequence.audio[0].start,52);
   M.setPreviewFrame(52);const actual=M.pose(side),native=NV.sprite(x.sequence.visual,24,side,side,other);
   // FIRST causal boundary: actual body/root projection, not reach metadata.
   assert.equal(actual.x,native.x,'Original native Cut actor does not traverse the arena '+side+'/'+miss);assert.equal(actual.groundX,native.x);assert.equal(actual.groundY,native.y);assert.equal(native.x,0);assert.equal(native.y,0);
   const local=S.sample(x.profile,52,side,miss),oldProfile=baseline.c.SpeciesMoves.select(495,15,{}),oldLocal=baseline.c.SpeciesMoves.sample(oldProfile,52,side,miss);
   assert.deepEqual(plain(local),plain(oldLocal),'Original Cut local anatomy/swing stays unchanged');assert.equal(actual.speciesPose.species,495);assert.equal(actual.speciesPose.arms,oldLocal.arms);assert.equal(actual.speciesPose.tail,oldLocal.tail);assert.equal(actual.speciesPose.head,oldLocal.head);
   assert.equal(actual.rotation,native.rotation+local.lean*local.dir);assert.equal(actual.y,native.y-layout[side].height*local.lift/Math.min(390/1000,490/650));assert.equal(actual.pauseAnimation,false);
   const home=S.pose(x.profile,52,side,side,miss,layout);assert.equal(home.x,0);assert.equal(home.pauseAnimation,true);assert.equal(home.nativeSnivyCutAnatomyReference064,true);
   for(const [nf,sx,sy]of table){M.setPreviewFrame(custom(nf));const target=M.pose(other);assert.equal(target.x,0);assert.equal(target.y,0);assert.equal(target.scaleX,miss?1:sx);assert.equal(target.scaleY,miss?1:sy);assert.equal(target.pauseAnimation,!miss);}
   M.setPreviewFrame(52);const localReaction=M.speciesPose(other,538);assert.deepEqual(plain(localReaction),plain(c.BattleReactions.sample(x.profile,52,other,538,miss)),'Original local reaction dispatch stays unchanged');
   assert.deepEqual(plain(M.visualState().camera),plain(NV.camera(x.sequence.visual,24,side,other)));
   const spritePose=M.speciesPose(side,495),otherPose={species:538,reaction:true};
   for(const tick of [12.25,18.25,24.25]){
    const bound=M.bindNativeSnivyTick064(spritePose,side,495,tick);assert.notEqual(bound,spritePose);assert.equal(bound.nativeTick,tick);assert.equal(spritePose.nativeTick,undefined);
    let drawn;const draw=R.draw;try{R.draw=(...args)=>{drawn=args;return true;};c.monster(shapes,'Snivy',0,0,1,side==='p1',tick,495);}finally{R.draw=draw;}
    assert.equal(drawn[6],tick);assert.equal(drawn[8].nativeTick,tick,'Actual original Game.monster supplies its incoming tick');
    const data=JSON.parse(fs.readFileSync(path.join(site,'assets/animated/495-'+(side==='p1'?'back':'front')+'.json'),'utf8'));
    assert.equal(R.frame(data.animations[0],drawn[8].nativeTick)[6],tick===12.25?1:tick===18.25?2:3,'Original R6/NANR frame, not native0');
   }
   assert.equal(M.bindNativeSnivyTick064(spritePose,side,538,12.25),spritePose);assert.equal(M.bindNativeSnivyTick064(null,other,538,12.25),null);assert.equal(M.bindNativeSnivyTick064(undefined,other,538,12.25),undefined);assert.equal(M.bindNativeSnivyTick064(otherPose,other,538,12.25).nativeTick,12.25);
   // Real MFX.point must pass the native sprite to S.pose at the leaf anchor.
   // At native0 no SPA particle is born; no ParticleSPL algorithm is replaced.
   M.setPreviewFrame(0);assert(x.sequence.events.every(e=>e.pose||e.start>0));const rows=[],attachment=c.DemoMoves.attachment;let resolved;
   c.DemoMoves.attachment=function(p,a,from,body,role){rows.push(body);return attachment(p,a,from,body,role);};c.ParticleSPL={};c.NativeCapture={draw(ctx,clact,f,W,H,resolve){resolved=resolve(14);}};
   try{M.draw(shapes,390,490);}finally{c.DemoMoves.attachment=attachment;delete c.ParticleSPL;delete c.NativeCapture;}
   assert(resolved);assert.equal(rows.length,1,'Original MFX.draw resolves one attacker attachment and reuses it for NativeCapture');assert.equal(rows.at(-1).pauseAnimation,false);assert.equal(rows.at(-1).nativeSnivyCutAnatomyReference064,undefined,'Actual particle attachment cannot silently use HOME reference');const anchor=attachment(x.profile,S.sample(x.profile,0,side,miss),layout[side],M.pose(side),side);assert.deepEqual(plain(resolved),plain({x:anchor.x,y:anchor.y+layout[side].height*.55}),'Original resolver uses the actual native body attachment');
   M.setPreviewFrame(110);const end=M.pose(other);assert.equal(end.scaleX,1);assert.equal(end.scaleY,1);assert.equal(end.pauseAnimation,false);assert.equal(M.pose(side).x,0);
   assert.equal(JSON.stringify(rom),romBefore,'Original program/effects/audio unchanged');M.cancel();
  }
  await M.preview(15,'p1',0,{cryIds:{p1:495,p2:495}});M.setPreviewFrame(56);const localHit=M.speciesPose('p2',495);assert.equal(localHit.reaction,true);assert(localHit.hit>0);assert.equal(M.pose('p2').x,0,'Native global target does not double-add generic reaction recoil');
  // Existing33 and all other495 profiles retain their original selected paths.
  for(const id of [33,22,35,43])for(const side of ['p1','p2']){
   const opts={cryIds:{[side]:495,[side==='p1'?'p2':'p1']:538}};await M.preview(id,side,0,opts);await baseline.c.MoveFX.preview(id,side,0,opts);
   const p=S.select(495,id,{});for(const frame of [0,p.impact,p.frames]){M.setPreviewFrame(frame);baseline.c.MoveFX.setPreviewFrame(frame);assert.deepEqual(plain(M.pose(side)),plain(baseline.c.MoveFX.pose(side)));}
  }
  await M.preview(43,'p1',0,{cryIds:{p1:495,p2:538}});const pose={nativeTick:9};assert.equal(M.bindNativeSnivyTick064(pose,'p1',495,12.25),pose,'Unrelated clock brands keep exact identity');
  c.NativeVisual=undefined;assert.equal(vm.runInContext('typeof NativeVisual',c),'undefined');await assert.rejects(M.preview(15,'p1',0,{cryIds:{p1:495,p2:538}}),/Native Snivy15 visual source unavailable/);
 }catch(value){primary.present=true;primary.value=value;}finally{
  for(const close of [()=>h.dispose(),()=>baseline.dispose()])try{close();}catch(value){if(!primary.present){primary.present=true;primary.value=value;}}
 }
 if(primary.present)throw primary.value;
});
