const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const {setup}=require('./helpers/finale-moves-host.cjs');
test('status presentation keeps Tail Whip distracted and Odor Sleuth alert for evolved species',()=>{
 const c=setup();for(const [species,move,kind]of [[499,39,'distracted'],[507,316,'alert'],[504,43,'intimidated'],[505,86,'alert'],[495,148,'distracted']])for(const side of ['p1','p2']){
  const p=c.SpeciesMoves.select(species,move);assert.ok(p);const a=c.BattleReactions.sample(p,p.impact+12,side,506);assert.ok(a);assert.equal(a.kind,kind,`${species}/${move}`);assert.equal(a.recoil,0);assert.equal(a.rotation,0);assert.equal(Math.abs(c.BattleReactions.pose(a,{[side]:{height:180,w:1000,h:650}},side).x),0);
 }
});
test('every offered nondamaging move avoids physical defender displacement, field and self moves have no victim',()=>{
 const c=setup();let tested=0,field=0;for(const [name,ids]of Object.entries(c.TrainingMoves.pairs))for(const id of ids){const native=c.GEN5.moves.find(m=>m.id===id);if(native.category!==0)continue;const p=c.SpeciesMoves.select(c.TRAINING_DATA.progression[name].id,id);for(const side of ['p1','p2'])for(const defender of [495,623]){
  const a=c.BattleReactions.sample(p,p.impact+12,side,defender);if([7,10,11,12].includes(native.target)||p.target==='self'){assert.equal(a,null,`${name}/${id} target ${native.target}`);field++;}else if(a){assert.equal(a.recoil,0,`${name}/${id}`);assert.equal(a.rotation,0,`${name}/${id}`);tested++;}
  assert.equal(c.BattleReactions.sample(p,p.impact+12,side,defender,true),null);
 }}assert.ok(tested>1000);assert.ok(field>1000);
});
test('actual MoveFX dispatcher preserves status gestures without introducing hit recoil',async()=>{
 const c=setup(),repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'..')),site=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site')),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),images=[];
 // UNIT-only image transport: every readiness flag follows a real awaited PNG
 // decode. No paint/GPU/audio/real-turn acceptance follows from this fixture.
 const asset=rel=>{const p=path.join(repo,'src',rel);return fs.existsSync(p)?p:path.join(site,rel);};
 class NativeImageInput{
  constructor(){this.complete=false;this.naturalWidth=0;this.naturalHeight=0;this.listeners={};images.push(this);}
  addEventListener(type,fn){(this.listeners[type]??=[]).push(fn);}
  set src(rel){this.requested=rel;this.pending=C.loadImage(asset(rel)).then(bitmap=>{this.bitmap=bitmap;this.naturalWidth=bitmap.width;this.naturalHeight=bitmap.height;this.complete=true;for(const fn of this.listeners.load||[])fn();},error=>{this.failure=error;for(const fn of this.listeners.error||[])fn();});}
 }
 Object.assign(c,{console,performance,setTimeout,clearTimeout,Image:NativeImageInput,arena:{width:1000,height:650},BattleGround:{layout:()=>({p1:{x:250,y:500,height:180,w:1000,h:650},p2:{x:700,y:300,height:150,w:1000,h:650}})}});
 for(const rel of ['assets/move-fx-data.js','assets/visual-camera.js','native-audio.js','native-visual.js'])vm.runInContext(fs.readFileSync(asset(rel),'utf8'),c,{filename:rel});

 require('./helpers/bounded-effect-png-protocol064.cjs')(c);
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../src/move-fx.js'),'utf8'),c);
 for(const [id,attacker]of [[39,499],[86,505],[148,495],[446,524]])for(const side of ['p1','p2']){
  const target=side==='p1'?'p2':'p1',cryIds={[side]:attacker,[target]:506};await c.MoveFX.preview(id,side,0,{cryIds});await Promise.all(images.map(im=>im.pending));for(const im of images){assert.ifError(im.failure);assert(im.complete&&im.naturalWidth>0&&im.naturalHeight>0,'Actual native image ready after decode');}c.MoveFX.setPreviewFrame(c.MoveFX.active.profile.impact+12);const a=c.MoveFX.speciesPose(target,506),pose=c.MoveFX.pose(target);assert.equal(Math.abs(pose.x),0);if(id===446)assert.equal(a,null);else{assert.ok(a);assert.equal(a.recoil,0);assert.ok(['alert','distracted'].includes(a.kind));}await c.MoveFX.preview(id,side,0,{cryIds,miss:true});c.MoveFX.setPreviewFrame(c.MoveFX.active.profile.impact+12);assert.equal(c.MoveFX.speciesPose(target,506),null);
 }c.MoveFX.cancel();
});

test('real native Bide storage and release react only to a successful damaging foe release',t=>{
 const c=setup({sourceRoot:process.env.SOFFIOLIEVE_BIDE_RELEASE_SOURCE||path.resolve(__dirname,'../src')}),events=require('../src/battle-events.js').events,native=c.GEN5.moves.find(m=>m.id===117),nativeBefore=JSON.stringify(native);
 assert.equal(native.target,7,'Keep the genuine ROM self target; only the release presentation is exceptional');
 const observe=s=>({p1:s.snapshot('p1'),p2:s.snapshot('p2'),log:[...s.battle.log],bide:['p1','p2'].map(side=>{const b=s.active(side).volatiles.bide;return b?{duration:b.duration,totalDamage:b.totalDamage}:null;})});
 const samplePure=(s,p,side,miss)=>{const before=JSON.stringify(observe(s)),a=c.BattleReactions.sample(p,p.impact+12,side,499,miss);assert.equal(JSON.stringify(observe(s)),before,'BR.sample must not alter native HP, PP, boosts, status, storage or protocol');assert.equal(JSON.stringify(native),nativeBefore);return a;};
 let successful=0,failed=0,stores=0,preparations=0;
 for(const [name,id]of [['Patrat',504],['Timburr',532]])for(const attacker of ['p1','p2'])for(const hit of [true,false]){
  const defender=attacker==='p1'?'p2':'p1',team=(species,level,move)=>[{name:species,level,gender:'M',moves:[move]}],actor=team(name,50,117),foe=team('Pignite',25,hit?33:45),s=new c.GEN5.Session(attacker==='p1'?actor:foe,attacker==='p2'?actor:foe,{seed:[1,2,3,4]}),rows=[],initialPP=s.snapshot(attacker).moves[0].left;let cursor=s.battle.log.length,released=false,prepared=false,stored=false;
  for(let turn=0;turn<6&&!released&&!s.battle.ended;turn++){
   const before=observe(s),storedBefore=s.active(attacker).volatiles.bide?.totalDamage||0;
   s.act('move 1',{opponentChoice:'move 1'});
   const raw=s.battle.log.slice(cursor);cursor=s.battle.log.length;const parsed=events(raw),after=observe(s);
   rows.push({turn:s.battle.turn,before,after,raw});
   t.diagnostic(JSON.stringify({name,id,attacker,hit,turn:s.battle.turn,before,after,raw}));
   assert.equal(after[attacker].moves[0].left,initialPP-1,'Native Bide spends one PP for its complete storage/release sequence');
   for(let i=0;i<parsed.length;i++){
    const e=parsed[i];if(e.side!==attacker)continue;
    if(e.kind==='move'&&e.args[0]==='Bide'){
     const p=c.SpeciesMoves.select(id,117);assert.ok(p);assert.equal(p.target,'self');assert.equal(samplePure(s,p,defender,false),null);prepared=true;preparations++;
    }
    const context=c.PatratMoves.bideEvent(parsed,i);if(!context)continue;
    const p=c.SpeciesMoves.select(id,117,context);assert.ok(p);assert.equal(p.phase,context.phase);
    if(context.storing){assert.equal(p.target,'self');assert.equal(samplePure(s,p,defender,false),null);stored=true;stores++;continue;}
    assert.equal(context.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(context.miss,!hit);assert.equal(native.target,7);
    // Both are real selectors: Patrat has its own release, Timburr retains the
    // native-effects recipe. Neither profile is manufactured by this test.
    if(id===532)assert.equal(p.nativeEffects,true);
    const tail=parsed.slice(i+1,parsed.findIndex((v,j)=>j>i&&['move','turn','cant'].includes(v.kind))<0?undefined:parsed.findIndex((v,j)=>j>i&&['move','turn','cant'].includes(v.kind)));
    if(hit){
     assert.ok(storedBefore>0,'The native volatile must contain actual incoming damage');
     assert.ok(tail.some(v=>v.kind==='-damage'&&v.side===defender),'Release protocol must damage the actual foe');
     assert.equal(before[defender].hp-after[defender].hp,Math.min(before[defender].hp,2*storedBefore),'Native Bide still returns twice stored damage, capped by remaining HP');
     const a=samplePure(s,p,defender,context.miss);assert.ok(a,'The actual successful release must reach its defender');assert.equal(a.kind,'release');assert.equal(a.reaction,true);assert.equal(a.graphic,499);assert.ok(a.recoil>0);assert.ok(a.head!==0&&a.arms!==0);
     assert.equal(samplePure(s,p,defender,true),null,'A missed presentation must have no victim');
     assert.equal(c.BattleReactions.sample(p,p.impact-1,defender,499),null);assert.equal(c.BattleReactions.sample(p,p.impact+33,defender,499),null);successful++;
    }else{
     assert.equal(storedBefore,0);assert.ok(tail.some(v=>v.kind==='-fail'),'The native engine must genuinely fail with no damage stored');assert.equal(before[defender].hp,after[defender].hp);assert.equal(samplePure(s,p,defender,context.miss),null);failed++;
    }
    released=true;
   }
  }
  t.diagnostic(JSON.stringify({name,id,attacker,hit,prepared,stored,released,turns:rows.length}));
  assert.ok(prepared&&stored&&released,'Real native start, store and terminal release must all be observed');
 }
 assert.equal(successful,4);assert.equal(failed,4);assert.ok(stores>=8&&preparations>=8);
 // Preserve native self/field gates using offered genuine profiles, not copies
 // with rewritten target or damage fields. Existing status tests remain intact.
 const controls=new Set();let statusSelf=0;
 for(const [name,ids]of Object.entries(c.TrainingMoves.pairs))for(const id of ids){
  const m=c.GEN5.moves.find(m=>m.id===id);if(![7,10,11,12].includes(m.target))continue;
  const p=c.SpeciesMoves.select(c.TRAINING_DATA.progression[name].id,id);if(!p)continue;
  if(controls.has(m.target)&&!(p.target==='self'&&m.category===0&&!statusSelf))continue;
  for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(p,p.impact+12,side,499),null,`${name}/${id}: preserve native target ${m.target}`);
  controls.add(m.target);if(p.target==='self'&&m.category===0)statusSelf++;
 }
 assert.deepEqual([...controls].sort((a,b)=>a-b),[7,10,11,12]);assert.ok(statusSelf>0);assert.equal(JSON.stringify(native),nativeBefore);
});
