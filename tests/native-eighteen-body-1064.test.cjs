"use strict";
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'..')),site=process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'),sourceRoot=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
test('reviewed original-part bodies and untouched repertoire raster oracles 1',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');const raw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/rgba-1.json'),'utf8');assert.equal(sha(raw.replace(/\r\n/g,'\n')),'6a6cda88a886a1883a15fa8b32193e34049bc52bc06b2ed23351de3ef853a0ea');const fixture=JSON.parse(raw);assert.equal(fixture.rows.length,304);const ownedOracle=require(path.join(__dirname,'helpers/eighteen-body197-reviewed-oracle.cjs')).load(1,fixture,raw);
 const portableOracle197=require(path.join(__dirname,'helpers/eighteen-body197-reviewed-oracle.cjs')),portableRaw197=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/reviewed-dream-land-quarry197.json'),'utf8'),portableValue197=portableOracle197.validateReference(portableRaw197),sample197=portableValue197.rows[0].frames[0].rgbaSHA256,sampleTag197='"rgbaSHA256": "'+sample197+'"',sampleAt197=portableRaw197.indexOf(sampleTag197,portableRaw197.indexOf('"rows": ['));assert(sampleAt197>=0);const changedAt197=sampleAt197+'"rgbaSHA256": "'.length,changedRaw197=portableRaw197.slice(0,changedAt197)+(portableRaw197[changedAt197]==='a'?'b':'a')+portableRaw197.slice(changedAt197+1),changedValue197=JSON.parse(changedRaw197),expectedChanged197=JSON.parse(JSON.stringify(portableValue197));expectedChanged197.rows[0].frames[0].rgbaSHA256=changedValue197.rows[0].frames[0].rgbaSHA256;assert.deepEqual(changedValue197,expectedChanged197,'Negative changes exactly one actual sample SHA, no metadata or other frame');assert.notEqual(changedValue197.rows[0].frames[0].rgbaSHA256,sample197);assert.throws(()=>portableOracle197.validateReference(changedRaw197),/Portable reviewed197 wrapper integrity/,'One changed actual sample is rejected');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot});c.document={createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}};c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c);const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const R=c.ROM_SPRITE_ANIM,original=R.draw;let drawn=0,total=0,targetFrames=0,neighbourFrames=0;R.draw=function(...a){const result=original.apply(this,a);assert.equal(result,true);drawn++;return result;};const seen=new Set();let activeOracleCanvas=null;
 try{
 for(const row of fixture.rows){const key=[row.species,row.id,row.side].join('/');assert(!seen.has(key));seen.add(key);assert(fixture.species.includes(row.species));const back=row.side==='p1';await R.prepare([{id:row.species,back}],{gate:false});const profile=c.SpeciesMoves.select(row.species,row.id);assert.deepEqual(JSON.parse(JSON.stringify(profile)),row.profile);const canvas=C.createCanvas(192,160),ctx=canvas.getContext('2d'),hashes=[];activeOracleCanvas=canvas;
  for(const expected of ownedOracle.frames(row)){const f=expected.frame,pose=c.SpeciesMoves.sample(profile,f,row.side,false);ctx.clearRect(0,0,192,160);const count=drawn;c.monster(ctx,row.name,96,148,1,back,f,row.species,{speciesPose:pose});assert.equal(drawn,count+1);const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160));assert.deepEqual(bounds,expected.bounds);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160);const digest=sha(rgba);assert.equal(digest,expected.rgbaSHA256,'Reviewed current raster '+key+'/'+f);hashes.push(digest);total++;if(row.target)targetFrames++;else neighbourFrames++;if(total%32===0){await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');}}
  if(row.target){assert.equal(row.frames.length,127);assert.equal(hashes[0],hashes.at(-1));assert(new Set(hashes).size>1,'Original static body defect must remain fixed');}else assert.equal(row.frames.length,16);canvas.width=canvas.height=1;activeOracleCanvas=null;global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
 }
 assert.equal(total,7528);assert.equal(drawn,total);assert.equal(targetFrames,3048);assert.equal(neighbourFrames,4480);ownedOracle.finish();
 }finally{R.draw=original;for(const k of Object.keys(R.cache))delete R.cache[k];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});if(activeOracleCanvas)activeOracleCanvas.width=activeOracleCanvas.height=1;activeOracleCanvas=null;}
});


test('Servine496 original native body raster articulates all30 exact attack profiles and legitimate native receivers while retaining opaque joints, original endpoints and scope rejection',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const fixtureRaw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/servine496-native-joints.json'),'utf8');
 assert.equal(sha(fixtureRaw.replace(/\r\n/g,'\n')),'e5b74ddf729d906610bea19638763a7d9f95ce067769f6708539fdc3ec050462');
 const F=JSON.parse(fixtureRaw);assert.equal(F.profiles.length,30);assert.equal(F.reactions.length,13);assert.equal(F.reachableReactionKinds,13);assert.deepEqual(F.keys,[0,6,23,38,57,76,103,126]);
 // Canonical source in the installed unit. Private adapters change this one
 // host root only; canonical Game/R6 and the old callback remain untouched.
 const servineHostRoot496=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:servineHostRoot496}),owned=new Set();
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};
 c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-496'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);
 c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c,{filename:'canonical-Game.monster-exact-parent-line-496'});
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage;let originalCalls=0,paintCalls=[];
 const plain=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
 R.draw=function(...args){const result=originalDraw.apply(this,args);assert.equal(result,true,'Actual original native R6 draw must succeed');originalCalls++;return result;};
 ctx.drawImage=function(...args){const m=this.getTransform();paintCalls.push({bitmap:args[0],left:args[1],top:args[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,args);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const nativePoint=(record,p)=>point(record.matrix,[p[0]-record.row[1],p[1]-record.row[2]]);
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const opaqueNear=(rgba,p)=>{for(let y=Math.max(0,Math.floor(p[1])-1);y<=Math.min(159,Math.floor(p[1])+1);y++)for(let x=Math.max(0,Math.floor(p[0])-1);x<=Math.min(191,Math.floor(p[0])+1);x++)if(rgba[(y*192+x)*4+3]>=64)return true;return false;};
 const yieldProfile=async()=>{paintCalls=[];global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');};
 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}};
 const banks={};let rasterDraws=0,attackViews=0,reactionViews=0;
 try{
  for(const [view,v]of Object.entries(F.views)){
   for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original496 RAW asset identity');}
   const back=view==='back';await R.prepare([{id:496,back}],{gate:false});const bank=R.cache['496-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.deepEqual(plain(bank.data.maps[0]),v.rows);banks[view]=bank;
  }
  function draw(pose,side,f=0){
   const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['496-'+view],bank);
   const native=Array.from(R.batches(bank.data,0));assert.equal(native.length,v.rows.length);ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;
   c.monster(ctx,'Servine',96,148,1,side==='p1',f,496,{speciesPose:pose});assert.equal(originalCalls,count+1);rasterDraws++;
   assert.equal(paintCalls.length,native.length,'Every original native track must actually paint exactly once');const records=new Map();
   for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert.equal(pf[0],0);records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
   const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole original source margins');
   return{hash:sha(rgba),rgba,records};
  }
  function joints(result,neutral,side){
   const v=F.views[side==='p1'?'back':'front'];
   for(const link of v.links){const projected=[];
    for(const track of link.tracks){const r=result.records.get(track);assert(r);const x=link.point[0]-r.row[1]-r.left,y=link.point[1]-r.row[2]-r.top;
     assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const originalPixel=Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data);
     assert.deepEqual(originalPixel,link.originalRGBA[String(track)],'Real R6 native CELL/OAM bitmap pixel at the original opaque joint');assert(originalPixel[3]>0);projected.push(nativePoint(r,link.point));
    }
    close(projected[0],projected[1],'ACTUAL_DRAW_JOINT_CONTINUITY');assert(opaqueNear(result.rgba,projected[0]),'Actual composed raster remains opaque near the original material joint');
   }
   for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Actual collar or calf/toe group must share one transform');}
   for(const toe of v.fixedToes){const a=nativePoint(result.records.get(toe.track),toe.point),b=nativePoint(neutral.records.get(toe.track),toe.point);close(a,b,'Original opaque source toe remains fixed');assert(opaqueNear(result.rgba,a));}
  }
  const attackFields=['species','id','name','kind','chapter','training','nativeEffects','key','frames','impact','attachment','target','damage','color'];
  for(const expected of F.profiles){
   const p=c.SpeciesMoves.select(496,expected.id);assert.deepEqual(plain(p),expected);assert.deepEqual(Object.keys(p).sort(),attackFields.slice().sort());
   for(const side of ['p1','p2']){
    const beforeHashes=[],actualHashes=[];let neutral;
    for(const f of F.keys){
     // This is the exact pre-fix SpeciesMoves chapter delegation, not an inverse
     // source compiled or a hand-invented pose. The current Chapter sampler runs.
     const before=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),beforeSnapshot=JSON.stringify(before),actualSnapshot=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f);
     const numeric=plain(a);delete numeric.nativeTick;delete numeric.nativeParentMap;delete numeric.servineBody064;assert.deepEqual(numeric,plain(before),'Original numeric motion/world channels unchanged');
     if(f===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(a),actualSnapshot);assert.equal(JSON.stringify(before),beforeSnapshot);
    }
    assert.equal(new Set(beforeHashes).size,1,'Exact old local-body delegate is STATIC');assert(new Set(actualHashes).size>1,'SERVINE496_ACTUAL_LOCAL_BODY_MUST_VARY '+expected.id+'/'+side);assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    const peak=c.SpeciesMoves.sample(p,57,side,false);
    for(const patch of [{servineBody064:'foreign'},{servineBody064:'training-496-999'},{nativeTick:1},{nativeParentMap:1},{graphic:495}]){const bad={...peak,...patch};for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',bad),null,'Foreign attack marker/field must delegate outside the private496 adapter');}
   }
   for(const field of attackFields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},a=c.SpeciesMoves.sample(bad,Math.min(57,bad.frames), 'p1',false);assert.equal(a?.servineBody064,undefined,'All14 exact profile fields are admission boundaries: '+field);}
   assert.equal(c.SpeciesMoves.sample({...p,foreign:true},57,'p1',false)?.servineBody064,undefined,'Foreign profile field is not admitted');await yieldProfile();
  }
  assert.equal(attackViews,60);
  const kinds=new Set();
  for(const fixture of F.reactions){
   const p=c.SpeciesMoves.select(fixture.species,fixture.id,fixture.context);assert(p);assert.equal(p.id,fixture.id);const native=c.GEN5.moves.find(m=>m.id===fixture.id);assert.deepEqual({category:native.category,target:native.target},fixture.nativeMove);
   const ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*fixture.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){
    if(fixture.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(fixture.kind,'release');}

    const reference=draw(null,side,0),hashes=[];let peak;
    for(const age of ages){const a=c.BattleReactions.sample(p,p.impact+age,side,496,false);assert(a&&a.reaction===true,'LEGITIMATE_NATIVE_REACTION_REQUIRED_WITHOUT_FORGING_GEN5 '+fixture.kind+'/'+fixture.id);assert.equal(a.kind,fixture.kind);assert.equal(a.species,496);assert.equal(a.graphic,496);assert.equal(a.servineBody064,undefined);assert.equal(a.nativeTick,undefined);assert.equal(a.nativeParentMap,undefined);assert.equal(a.nativeCells,undefined);
     const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot,'Receiver object and native data must remain unchanged');assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world,'Original BR world/recoil unchanged');if(age>0&&age<fixture.duration)peak=a;
    }
    assert(new Set(hashes).size>1,'SERVINE496_ORIGINAL_REACTION_MUST_ARTICULATE '+fixture.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(fixture.kind);
    assert.equal(c.BattleReactions.sample(p,p.impact-1,side,496,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+fixture.duration+1,side,496,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,496,true),null);
    for(const patch of [...['dir','t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'].map(key=>({[key]:NaN})),{t:2},{dir:0},{reaction:false},{kind:'foreign'},{graphic:495},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{head:NaN},{tail:Infinity},{arms:undefined},{foreign:true},{servineBody064:'training-496-15',nativeTick:0,nativeParentMap:0}]){
     const bad={...peak,...patch};for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',bad),null,'Foreign receiver marker/field cannot masquerade as an attack');
    }
   }
   await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const storage=c.SpeciesMoves.select(504,117,context);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(storage,storage.impact+12,side,496,false),null,'Original Bide prepare/store cannot acquire a target reaction');}
  const self=c.SpeciesMoves.select(496,74);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(self,self.impact+12,side,496,false),null,'Original self move has no recipient');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(originalCalls,rasterDraws);assert.equal(rasterDraws,1194);
 }finally{
  ctx.drawImage=drawImage;R.draw=originalDraw;for(const bank of Object.keys(R.cache))delete R.cache[bank];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const canvas of owned){canvas.width=1;canvas.height=1;}owned.clear();paintCalls=[];global.gc();await new Promise(setImmediate);
 }
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});


test('Pignite499 original native body raster articulates all34 exact attack profiles and legitimate native receivers while retaining opaque joints, original endpoints and scope rejection',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const fixtureRaw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/pignite499-native-joints.json'),'utf8');
 assert.equal(sha(fixtureRaw.replace(/\r\n/g,'\n')),'361cbbaaf95a098e404ce1a19e214ff8975d03abecd75ec5ca18c3b20a5bae4d');
 const F=JSON.parse(fixtureRaw);assert.equal(F.profiles.length,34);assert.equal(F.reactions.length,13);assert.equal(F.reachableReactionKinds,13);
 // Canonical source in the installed unit. Private adapters change this one
 // host root only; canonical Game/R6 and the old callback remain untouched.
 const pigniteHostRoot499=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:pigniteHostRoot499}),owned=new Set();
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};
 c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-499'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);
 c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c,{filename:'canonical-Game.monster-exact-parent-line-499'});
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage;let originalCalls=0,paintCalls=[];
 const plain=v=>v===undefined?null:JSON.parse(JSON.stringify(v));
 R.draw=function(...args){const result=originalDraw.apply(this,args);assert.equal(result,true,'Actual original native R6 draw must succeed');originalCalls++;return result;};
 ctx.drawImage=function(...args){const m=this.getTransform();paintCalls.push({bitmap:args[0],left:args[1],top:args[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,args);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const nativePoint=(record,p)=>point(record.matrix,[p[0]-record.row[1],p[1]-record.row[2]]);
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const opaqueNear=(rgba,p)=>{for(let y=Math.max(0,Math.floor(p[1])-1);y<=Math.min(159,Math.floor(p[1])+1);y++)for(let x=Math.max(0,Math.floor(p[0])-1);x<=Math.min(191,Math.floor(p[0])+1);x++)if(rgba[(y*192+x)*4+3]>=64)return true;return false;};
 const yieldProfile=async()=>{paintCalls=[];global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');};
 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}};
 const banks={};let rasterDraws=0,attackViews=0,reactionViews=0;
 try{
  for(const [view,v]of Object.entries(F.views)){
   for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original499 RAW asset identity');}
   const back=view==='back';await R.prepare([{id:499,back}],{gate:false});const bank=R.cache['499-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.deepEqual(plain(bank.data.maps[0]),v.rows);banks[view]=bank;
  }
  function draw(pose,side,f=0){
   const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['499-'+view],bank);
   const native=Array.from(R.batches(bank.data,0));assert.equal(native.length,v.rows.length);ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;
   c.monster(ctx,'Pignite',96,148,1,side==='p1',f,499,{speciesPose:pose});assert.equal(originalCalls,count+1);rasterDraws++;
   assert.equal(paintCalls.length,native.length,'Every original native track must actually paint exactly once');const records=new Map();
   for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert.equal(pf[0],0);records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
   const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole original source margins');
   return{hash:sha(rgba),rgba,records};
  }
  function joints(result,neutral,side){
   const v=F.views[side==='p1'?'back':'front'];
   for(const link of v.links){const projected=[];
    for(const track of link.tracks){const r=result.records.get(track);assert(r);const x=link.point[0]-r.row[1]-r.left,y=link.point[1]-r.row[2]-r.top;
     assert(Number.isInteger(x-.5)&&Number.isInteger(y-.5)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const originalPixel=Array.from(r.bitmap.getContext('2d').getImageData(Math.floor(x),Math.floor(y),1,1).data);
     assert.deepEqual(originalPixel,link.originalRGBA[String(track)],'Real R6 native CELL/OAM bitmap pixel at the original opaque joint');assert(originalPixel[3]>0);projected.push(nativePoint(r,link.point));
    }
    close(projected[0],projected[1],'ACTUAL_DRAW_JOINT_CONTINUITY');assert(opaqueNear(result.rgba,projected[0]),'Actual composed raster remains opaque near the original material joint');
   }
   for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Actual collar or calf/toe group must share one transform');}
   for(const toe of v.fixedToes){const a=nativePoint(result.records.get(toe.track),toe.point),b=nativePoint(neutral.records.get(toe.track),toe.point);close(a,b,'Original opaque source toe remains fixed');assert(opaqueNear(result.rgba,a));}
  }
  const attackFields=['species','id','name','kind','chapter','training','nativeEffects','key','frames','impact','attachment','target','damage','color'];
  for(const entry of F.profiles){
   const expected=entry.profile;assert.equal(entry.keys.length,8);assert.equal(entry.keys.at(-1),expected.frames);assert.equal(expected.frames,expected.id===374?152:126);
   const p=c.SpeciesMoves.select(499,expected.id);assert.deepEqual(plain(p),expected);assert.deepEqual(Object.keys(p).sort(),attackFields.slice().sort());
   for(const side of ['p1','p2']){
    const beforeHashes=[],actualHashes=[];let neutral;
    for(const f of entry.keys){
     // This is the exact pre-fix SpeciesMoves chapter delegation, not an inverse
     // source compiled or a hand-invented pose. The current Chapter sampler runs.
     const before=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),beforeSnapshot=JSON.stringify(before),actualSnapshot=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f);
     const numeric=plain(a);delete numeric.nativeTick;delete numeric.nativeParentMap;delete numeric.pignite499SourceParts064;assert.deepEqual(numeric,plain(before),'Original numeric motion/world channels unchanged');
     if(f===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(a),actualSnapshot);assert.equal(JSON.stringify(before),beforeSnapshot);
    }
    assert.equal(new Set(beforeHashes).size,1,'Exact old local-body delegate is STATIC');assert(new Set(actualHashes).size>1,'PIGNITE499_ACTUAL_LOCAL_BODY_MUST_VARY '+expected.id+'/'+side);assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    assert.deepEqual(beforeHashes,entry.beforeBySide[side],'Observed BEFORE499 key raster');assert.deepEqual(actualHashes,entry.reviewedP1BySide[side],'Reviewed P1 raster including original face/arm clearance remains exact');
    const peak=c.SpeciesMoves.sample(p,57,side,false);
    for(const bad of [{...peak},{...peak,pignite499SourceParts064:'foreign'},{...peak,nativeTick:1},{...peak,nativeParentMap:1},{...peak,nativeCells:{}}])assert.throws(()=>c.SpeciesMoves.part(0,side==='p1',bad),/ownership unavailable/,'WeakSet identity and native overrides remain strict');
   }
   for(const patch of [{species:498},{training:false},{chapter:false},{nativeEffects:false},{key:'foreign'},{graphic:498},{frames:0},{impact:NaN}])assert.equal(c.SpeciesMoves.sample({...p,...patch},57,'p1',false)?.pignite499SourceParts064,undefined,'Unowned profiles cannot acquire499 brand');await yieldProfile();
  }
  assert.equal(attackViews,68);
  const kinds=new Set();
  for(const fixture of F.reactions){
   const p=c.SpeciesMoves.select(fixture.species,fixture.id,fixture.context);assert(p);assert.equal(p.id,fixture.id);const native=c.GEN5.moves.find(m=>m.id===fixture.id);assert.deepEqual({category:native.category,target:native.target},fixture.nativeMove);
   const ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*fixture.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){
    if(fixture.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(fixture.kind,'release');}

    const reference=draw(null,side,0),hashes=[];let peak;
    for(const age of ages){const a=c.BattleReactions.sample(p,p.impact+age,side,499,false);assert(a&&a.reaction===true,'LEGITIMATE_NATIVE_REACTION_REQUIRED_WITHOUT_FORGING_GEN5 '+fixture.kind+'/'+fixture.id);assert.equal(a.kind,fixture.kind);assert.equal(a.species,499);assert.equal(a.graphic,499);assert.equal(a.pignite499SourceParts064,undefined);assert.equal(a.nativeTick,undefined);assert.equal(a.nativeParentMap,undefined);assert.equal(a.nativeCells,undefined);
     const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot,'Receiver object and native data must remain unchanged');assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world,'Original BR world/recoil unchanged');if(age>0&&age<fixture.duration)peak=a;
    }
    assert(new Set(hashes).size>1,'PIGNITE499_ORIGINAL_REACTION_MUST_ARTICULATE '+fixture.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(fixture.kind);
    assert.equal(c.BattleReactions.sample(p,p.impact-1,side,499,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+fixture.duration+1,side,499,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,499,true),null);
    for(const patch of [...['dir','t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'].map(key=>({[key]:NaN})),{t:2},{dir:0},{kind:'foreign'},{tail:Infinity},{arms:undefined},{foreign:true}])assert.throws(()=>c.SpeciesMoves.part(0,side==='p1',{...peak,...patch}),/pose contract unavailable/,'Invalid real receiver contract rejected');
    for(const patch of [{reaction:false},{graphic:498},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}}])for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),null,'Native override delegates outside499 receiver');
    assert.throws(()=>c.SpeciesMoves.part(0,side==='p1',{...peak,pignite499SourceParts064:true}),/ownership unavailable/,'Reaction cannot forge attack WeakSet identity');
   }
   await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const storage=c.SpeciesMoves.select(504,117,context);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(storage,storage.impact+12,side,499,false),null,'Original Bide prepare/store cannot acquire a target reaction');}
  const self=c.SpeciesMoves.select(499,111);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(self,self.impact+12,side,499,false),null,'Original self move has no recipient');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(originalCalls,rasterDraws);assert.equal(rasterDraws,1322);
 }finally{
  ctx.drawImage=drawImage;R.draw=originalDraw;for(const bank of Object.keys(R.cache))delete R.cache[bank];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const canvas of owned){canvas.width=1;canvas.height=1;}owned.clear();paintCalls=[];global.gc();await new Promise(setImmediate);
 }
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});


test('Herdier507 native MAP0 raster consumes28 exact real profiles and13 legitimate receivers with original opaque joints, fixed five-part fur torso and whole asymmetric limbs',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const fixtureBytes=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/herdier507-native-joints.json')),fixtureText=fixtureBytes.toString('utf8');assert(Buffer.from(fixtureText,'utf8').equals(fixtureBytes),'Strict fixture UTF8 roundtrip');
 assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'3b5ae6546a7e5d698114feaa72f08af28b774970d7c68b7f65c69053068429c2');const F=JSON.parse(fixtureText);assert.equal(F.profiles.length,28);assert.equal(F.reactions.length,13);assert.equal(F.englishSpeciesName,'Herdier');
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=raw.toString('utf8');assert(Buffer.from(text,'utf8').equals(raw),'Exact Game/R6 UTF8 roundtrip');const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'),'utf8');assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF Game/R6 source identity');}
 const herdierHostRoot507=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:herdierHostRoot507}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-507'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage,banks={},materialPins={},moving=new Set();let originalCalls=0,rasterDraws=0,paintCalls=[],attackViews=0,reactionViews=0,jointChecks=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');originalCalls++;return ok;};
 ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,a);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
 const close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const yieldProfile=async()=>{paintCalls=[];global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');};
 function draw(a,side,f=0){
  const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['507-'+view],bank);const native=Array.from(R.batches(bank.data,0,0));assert.equal(native.length,v.rows.length);
  ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;c.monster(ctx,'Herdier',96,148,1,side==='p1',f,507,{speciesPose:a});assert.equal(originalCalls,count+1);rasterDraws++;
  assert.equal(paintCalls.length,native.length,'All original native tracks actually paint once');const records=new Map();
  for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.equal(pf[0],0);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
  const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole body source margins');return{rgba,hash:sha(rgba),records};
 }
 function verifyOriginalMaterial(result,side){
  const view=side==='p1'?'back':'front',v=F.views[view];materialPins[view]=new Map();
  for(const [track,r]of result.records)materialPins[view].set(track,{bitmap:r.bitmap,left:r.left,top:r.top});
  for(const link of v.links){assert.equal(link.originalOpaquePixels.length,link.nativeUnderlapPixels);for(const q of link.originalOpaquePixels)for(const track of link.tracks){const r=result.records.get(track),x=q.point[0]-r.row[1]-r.left,y=q.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const rgba=Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data);assert.deepEqual(rgba,q.rgba[String(track)],'Real original CELL/OAM pixel, not a copied adapter formula');assert(rgba[3]>=64);}}
  for(const toe of v.opaqueToeLandmarks){const r=result.records.get(toe.track),x=toe.sourcePixel[0]-r.row[1]-r.left,y=toe.sourcePixel[1]-r.row[2]-r.top;assert.deepEqual(Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data),toe.RGBA,'Actual original opaque toe material');}

 }
 function joints(result,neutral,side){
  const view=side==='p1'?'back':'front',v=F.views[view];
  for(const [track,r]of result.records){const held=materialPins[view].get(track);assert.equal(r.bitmap,held.bitmap);assert.equal(r.left,held.left);assert.equal(r.top,held.top);if(restMatrix(r).some((n,i)=>Math.abs(n-restMatrix(neutral.records.get(track))[i])>1e-4))moving.add(side+'/'+track);}
  // Repaint only the actual immutable bitmaps with the matrices observed on
  // R6.drawImage. The scratch surface measures native material underlap;
  // it does not calculate the proposal's rotations, amplitudes or pivots.
  for(const link of v.links){const pair=link.tracks.map(t=>result.records.get(t)),corners=pair.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));
   const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),t=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-t;assert(w>0&&h>0);
   const masks=[];for(const r of pair){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);mx.resetTransform();const raw=mx.getImageData(l,t,w,h).data,alpha=new Uint8Array(w*h);for(let i=0;i<alpha.length;i++)alpha[i]=raw[i*4+3];masks.push(alpha);}
   let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=64&&masks[1][i]>=64){assert(result.rgba[((t+Math.floor(i/w))*192+l+i%w)*4+3]>=64,'Composed raster retains material at actual underlap');overlap++;}
   assert(overlap>0,'ACTUAL_DRAW_NATIVE_MATERIAL_JOINT '+side+'/'+link.name);jointChecks++;
  }
  for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Original507 head+ears,fur torso and whole foreleg chains retain one observed CTM');}
  for(const hinge of v.hinges)close(nativePoint(result.records.get(hinge.tracks[0]),hinge.point),nativePoint(result.records.get(hinge.tracks[1]),hinge.point),'ACTUAL507_OPAQUE_HINGE '+hinge.name);
  for(const track of v.fixedTorsoTracks)close(restMatrix(result.records.get(track)),restMatrix(neutral.records.get(track)),'All original fur torso pieces remain fixed');
  for(const toe of v.opaqueToeLandmarks){const current=result.records.get(toe.track),rest=neutral.records.get(toe.track),p=nativePoint(current,toe.point),j=nativePoint(current,toe.joint),p0=nativePoint(rest,toe.point),j0=nativePoint(rest,toe.joint);close([Math.hypot(p[0]-j[0],p[1]-j[1])],[Math.hypot(p0[0]-j0[0],p0[1]-j0[1])],'Actual opaque toe remains on its rigid native limb, not a proposal formula');}

 }

 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}},ordinaryFields=['species','id','name','kind','chapter','training','nativeEffects','key','frames','impact','attachment','target','damage','color'];
 const strip=a=>{const q=plain(a);delete q.nativeTick;delete q.nativeParentMap;delete q.herdier507Body064;return q;};
 let foreignDelegateChecks=0,foreignPositiveChecks=0,exactDeclineChecks=0,exactBRRejectionChecks=0,exactAttackRejectionChecks=0;
 const rejected=(track,back,a,message,patch)=>{
  const described=Object.fromEntries(Object.entries(patch).map(([k,v])=>[k,v===undefined?'undefined':typeof v==='number'&&!Number.isFinite(v)?String(v):v])),detail=message+' '+JSON.stringify({patch:described,track,back});
  if(patch.species===506){
   // This mutation intentionally LEAVES507identity. The original dispatcher
   // delegates506to its real Lillipup provider; a valid foreign part is not
   // admission of malformed507material. Compare the genuine API exactly.
   const expected=c.LillipupMoves.part(track,back,a),actual=c.SpeciesMoves.part(track,back,a);assert.deepEqual(plain(actual),plain(expected),detail+' EXACT_REAL506_DELEGATE');foreignDelegateChecks++;if(expected!==null)foreignPositiveChecks++;
  }else if(Object.hasOwn(patch,'herdier507Body064')){
   assert.throws(()=>c.SpeciesMoves.part(track,back,a),/Herdier507 attack identity or native override unavailable/,detail+' FORGED507_ATTACK_REJECTS');exactAttackRejectionChecks++;
  }else if(patch.reaction===false||Object.hasOwn(patch,'graphic')||['nativeTick','nativeParentMap','nativeCells','nativeLocal541064','nativeLocalBotta1064'].some(k=>Object.hasOwn(patch,k))){
   assert.equal(c.SpeciesMoves.part(track,back,a),null,detail+' DEFAULT507_DECLINES_EXACTLY');exactDeclineChecks++;
  }else{
   assert.throws(()=>c.SpeciesMoves.part(track,back,a),/Herdier507 original BR26 public contract unavailable/,detail+' INVALID507_BR26_REJECTS');exactBRRejectionChecks++;
  }
 };
 try{
  const primaryBytes=fs.readFileSync(path.join(site,'assets/battle-data.js'));assert.equal(primaryBytes.length,F.primaryMoveDataRAW.bytes);assert.equal(sha(primaryBytes),F.primaryMoveDataRAW.sha256,'Primary native move-name data RAW');
  assert.equal(c.GEN5.species.find(s=>s.id===507).en,'Herdier','Runtime species identity uses English; move labels below use Italian');assert.equal(c.GEN5.moves.find(m=>m.id===244).name,F.sentinel244.name);assert.equal(F.sentinel244.name,'Psicamis\u00f9');assert.equal(Buffer.from(F.sentinel244.name,'utf8').toString('hex'),F.sentinel244.UTF8Hex);
  const baseProfile=c.SpeciesMoves.select(507,33);assert(baseProfile);
  for(const [view,v]of Object.entries(F.views)){
   for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original507 asset RAW identity');}
   await R.prepare([{id:507,back:view==='back'}],{gate:false});const bank=R.cache['507-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.deepEqual(plain(bank.data.maps[0]),v.rows);banks[view]=bank;
   const side=view==='back'?'p1':'p2',neutral=draw(c.ChapterMoves.sample(baseProfile,0,side,false),side,0);verifyOriginalMaterial(neutral,side);
  }
  for(const entry of F.profiles){
   const p=c.SpeciesMoves.select(507,entry.id,entry.context),expected=entry.profile;assert.deepEqual(plain(p),expected,'Full14field real profile selection');const fields=ordinaryFields;assert.deepEqual(Object.keys(p).sort(),fields.slice().sort());assert.equal(p.name,c.GEN5.moves.find(m=>m.id===p.id).name,'All28move names are primary Italian GEN5 labels');
   assert.equal(entry.keys.length,8);assert.equal(entry.keys[0],0);assert.equal(entry.keys.at(-1),p.frames);assert.equal(p.frames,126);
   for(const side of ['p1','p2']){
    const beforeHashes=[],actualHashes=[];let neutral;
    for(let i=0;i<entry.keys.length;i++){
     const f=entry.keys[i],ps=JSON.stringify(p),before=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),bs=JSON.stringify(before),as=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f);
     assert.deepEqual(strip(a),plain(before),'Exact original numeric/world channels retained; only3local adapter fields added');assert.equal(base.hash,entry.beforeBySide[side][i],'Real Chapter delegate equals closed BEFORE507 raster');
     if(i===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(before),bs);assert.equal(JSON.stringify(a),as);assert.equal(JSON.stringify(p),ps);
    }
    assert.equal(new Set(beforeHashes).size,1);assert(new Set(actualHashes).size>1,'HERDIER507_REAL_LOCAL_BODY_MUST_VARY '+entry.id+'/'+side);assert.deepEqual(actualHashes,entry.reviewedAfterBySide[side],'Full6merged path must retain all reviewed507 AFTER key rasters');assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    const peak=c.SpeciesMoves.sample(p,entry.keys[4],side,false),oldMiss=c.ChapterMoves.sample(p,entry.keys[4],side,true),miss=c.SpeciesMoves.sample(p,entry.keys[4],side,true);assert.deepEqual(strip(miss),plain(oldMiss),'MISS numeric/world recipe unchanged');
    for(const row of F.views[side==='p1'?'back':'front'].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...peak}),/Herdier507 attack identity/,'Copied pose cannot acquire the WeakSet attack identity');
    const badPoses=[...['head','tail','feet','arms','sniff','dir'].map(k=>({[k]:NaN})),{herdier507Body064:null},{herdier507Body064:false},{species:506},{graphic:506},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{dir:0}];
    for(const patch of badPoses){const owned=c.SpeciesMoves.sample(p,entry.keys[4],side,false);Object.assign(owned,patch);for(const row of F.views[side==='p1'?'back':'front'].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',owned),/Herdier507/,'Actual branded pose rejects changed identity/native override/consumed channel');}
    assert.throws(()=>c.SpeciesMoves.part(9999,side==='p1',peak),/Herdier507 original CEL/);
    const bank=banks[side==='p1'?'back':'front'],checkTrack=F.views[side==='p1'?'back':'front'].rows[0][0],ready=bank.ready;bank.ready=false;try{assert.throws(()=>c.SpeciesMoves.part(checkTrack,side==='p1',peak),/original map0 source unavailable/);}finally{bank.ready=ready;}

   }
   for(const field of fields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},a=c.SpeciesMoves.sample(bad,57,'p1',false);assert.equal(a?.herdier507Body064,undefined,'All14 exact real supplier fields remain admission boundaries '+field);}
   for(const patch of [{foreign:true},{graphic:506},{nativeTick:1},{name:p.name+'-foreign'}])assert.equal(c.SpeciesMoves.sample({...p,...patch},57,'p1',false)?.herdier507Body064,undefined,'Extra/mismatched profile field rejected');await yieldProfile();
  }
  assert.equal(attackViews,56);
  for(const [species,id]of [[495,15],[501,55]]){const p=c.SpeciesMoves.select(species,id);for(const side of ['p1','p2'])for(const f of [0,57,p.frames]){const a=c.SpeciesMoves.sample(p,f,side,false);assert.equal(a.herdier507Body064,undefined);const fake={...a,species:507,graphic:507,herdier507Body064:true,nativeTick:0,nativeParentMap:0};assert.throws(()=>c.SpeciesMoves.part(0,side==='p1',fake),/Herdier507 attack identity/,'Foreign real pose cannot gain507 ownership by relabeling');}}

  for(const [view,v]of Object.entries(F.views)){
   const side=view==='back'?'p1':'p2',bank=banks[view],track=v.rows[0][0],pose=c.SpeciesMoves.sample(baseProfile,57,side,false),cell=bank.data.animations[track].frames[0][0],image=bank.data.cells[cell][0][4];
   const mutations=[[bank,'pending',true],[bank,'image',{width:1,height:1}],[bank.data.parent[0].frames[0],0,1],[bank.data.maps[0][0],1,bank.data.maps[0][0][1]+1],[bank.data.animations[track].frames[0],0,cell+1],[bank.data.cells[cell][0],0,bank.data.cells[cell][0][0]+1],[bank.data.images[image],0,bank.data.images[image][0]+1]];
   for(const [object,key,value]of mutations){const held=object[key];object[key]=value;try{assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',pose),/Herdier507 original/,'Changed actual prepared source bank cannot be admitted');}finally{object[key]=held;}}
  }
  const kinds=new Set();
  for(const q of F.reactions){
   const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id);assert(p);assert.deepEqual({category:native.category,target:native.target},q.nativeMove);const nativeSnapshot=JSON.stringify(native),profileSnapshot=JSON.stringify(p),ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*q.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){
    if(q.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(q.kind,'release');}
    const reference=draw(c.ChapterMoves.sample(baseProfile,0,side,false),side,0),hashes=[];let peak;
    for(const age of ages){
     assert.equal(c.BattleReactions.sample(p,p.impact+age,side,507,true),null,'Native MISS has no receiver at every sampled age');const a=c.BattleReactions.sample(p,p.impact+age,side,507,false);assert(a&&a.reaction===true,'Real native BR.sample required '+q.kind);assert.equal(a.species,507);assert.equal(a.graphic,507);assert.equal(a.kind,q.kind);for(const key of ['herdier507Body064','nativeTick','nativeParentMap','nativeCells'])assert.equal(a[key],undefined,'No forged507attack marker or native override');
     const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;
    }
    assert(new Set(hashes).size>1,'HERDIER507_REAL_RECEIVER_MUST_ARTICULATE '+q.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(q.kind);
    assert.equal(c.BattleReactions.sample(p,p.impact-1,side,507,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,507,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,507,true),null);
    const optional={...peak,nativeTick:0,nativeParentMap:0};for(const row of F.views[side==='p1'?'back':'front'].rows)assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',optional)),plain(c.SpeciesMoves.part(row[0],side==='p1',peak)),'Legitimate BR default tick0/map0 preserves original part result');
    const reactionNumbers=['dir','t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'];
    for(const patch of [...reactionNumbers.map(k=>({[k]:NaN})),{dir:0},{t:2},{reaction:false},{kind:'foreign'},{species:506},{graphic:506},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{tail:Infinity},{arms:undefined},{foreign:true},{herdier507Body064:true,nativeTick:0,nativeParentMap:0}])for(const row of F.views[side==='p1'?'back':'front'].rows)rejected(row[0],side==='p1',{...peak,...patch},'Invalid BR receiver dispatch '+q.kind+'/'+side,patch);

   }await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(504,117,context);assert.equal(p.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,507,false),null,'Real native Bide prepare/store have no recipient');}
  const self=c.SpeciesMoves.select(507,526);assert.equal(self.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,7,11,17,23,31,38])assert.equal(c.BattleReactions.sample(self,self.impact+age,side,507,false),null,'Real self move has no recipient');
  for(const [view,v]of Object.entries(F.views))for(const track of v.movingTracks)assert(moving.has((view==='back'?'p1':'p2')+'/'+track),'Each real507head/ear/limb/tail group consumes original channels somewhere; fur torso intentionally fixed');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(rasterDraws,1132);assert.equal(originalCalls,rasterDraws);assert.equal(jointChecks,8200);assert.equal(foreignDelegateChecks,351);assert.equal(foreignPositiveChecks,260);assert.equal(exactDeclineChecks,2457);assert.equal(exactBRRejectionChecks,9828);assert.equal(exactAttackRejectionChecks,351);
 }finally{ctx.drawImage=drawImage;R.draw=originalDraw;for(const bank of Object.keys(R.cache))delete R.cache[bank];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

test('Simisage512 Simisear514 Simipour516 original material consumes99 exact profiles and13 real BR kinds with762 real317 integer frames and strict source ownership',async()=>{
 assert(global.gc,'Original bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const fixtureRaw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/evolved-monkey512514516-native-joints.json')),fixtureText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(fixtureRaw);assert(Buffer.from(fixtureText,'utf8').equals(fixtureRaw));assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'73a5c2bbf5d6082a676f45d84a6377d94e70ab6f94fae1ff0ab13ef2cd4fc3d9');const F=JSON.parse(fixtureText);
 assert.equal(F.profiles.length,99);assert.deepEqual(F.profiles.map(q=>q.catalogIndex),Array.from({length:99},(_,i)=>1302+i));assert.equal(F.reactions.length,13);assert.equal(F.species.length,3);
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(text,'utf8').equals(raw));const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'));assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF Game/R6 identity');}
 const evolvedNativeHostRoot064=sourceRoot;
 const speciesRaw=fs.readFileSync(path.join(evolvedNativeHostRoot064,'species-moves.js')),speciesText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(speciesRaw);assert(Buffer.from(speciesText,'utf8').equals(speciesRaw));const speciesLF=speciesText.replace(/\r\n/g,'\n');for(const q of F.protected317){const witness=Buffer.from(q.RAWsource,'utf8'),lf=q.RAWsource.replace(/\r\n/g,'\n');assert.equal(witness.length,q.bytes);assert.equal(sha(witness),q.RAWsha256);assert.equal(Buffer.byteLength(lf),q.canonicalLF.bytes);assert.equal(sha(lf),q.canonicalLF.sha256);assert.equal(speciesLF.split(lf).length-1,1,'Original317 source branch remains unique under LF/CRLF metadata equivalence');}
 const w=F.protectedWorldFunction,wb=Buffer.from(w.RAWsource,'utf8'),wl=w.RAWsource.replace(/\r\n/g,'\n');assert.equal(wb.length,w.bytes);assert.equal(sha(wb),w.RAWsha256);assert.equal(Buffer.byteLength(wl),w.canonicalLF.bytes);assert.equal(sha(wl),w.canonicalLF.sha256);assert.equal(require('./helpers/native-rocktomb-four-lineage064.cjs').whole('species-moves.js',speciesText).split(wl).length-1,1,'Original world function retained at admitted historical endpoint; actual current Species executes');
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:evolvedNativeHostRoot064}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const metadata=file=>{const b=fs.readFileSync(file),s=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);assert(Buffer.from(s,'utf8').equals(b));return JSON.parse(s);},verify=(file,q)=>{const b=fs.readFileSync(file);assert.equal(b.length,q.bytes,file);assert.equal(sha(b),q.sha256,file);return b;};
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 const assetPins=new Map(F.species.flatMap(t=>Object.values(t.views).flatMap(v=>[['assets/animated/'+t.species+'-'+v.view+'.json',v.JSON],['assets/animated/'+t.species+'-'+v.view+'.png',v.PNG]])));
 c.RuntimeAssets={json:async rel=>{const q=assetPins.get(rel);assert(q);verify(path.join(site,rel),q);return metadata(path.join(site,rel));},image:async rel=>{const q=assetPins.get(rel);assert(q);const im=await C.loadImage(verify(path.join(site,rel),q));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'actual-canonical-R6-monkeys'});const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent source fallback');};vm.runInContext(monster,c);
 assert.equal(c.GEN5.moves.find(m=>m.id===244).name,'Psicamis\u00f9');assert.equal(F.sentinel244.UTF8Hex,'50736963616d6973c3b9');for(const q of F.profiles)assert.equal(c.GEN5.moves.find(m=>m.id===q.id).name,q.profile.name,'Exact primary UTF8 name '+q.catalogIndex);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,originalPaint=ctx.drawImage,neutralByView=new Map(),moving=new Set();let drawn=0,paintCalls=[],total=0,jointChecks=0,attackDraws=0,reactionDraws=0,neutralReferences=0,profileViews=0,reactionViews=0,integer317Draws=0,extra317Draws=0,goldenChecks=0,worldChecks=0,optionalGraphicChecks=0,methodScopeRejections=0,profileDeclines=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');drawn++;return ok;};ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return originalPaint.apply(this,a);};
 const layouts={p1:{x:260,y:550,height:180,w:1000,h:650},p2:{x:730,y:290,height:150,w:1000,h:650}},keysFor=n=>[...new Set(F.fractions.map(t=>Math.round(t*n)))];
 const checkpoint=async()=>{paintCalls=[];global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];},nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
 const alphaScratchBody99=[new Uint8Array(192*160),new Uint8Array(192*160)];
 function alphaIntoBody99(out,raw,n){assert(Number.isInteger(n)&&n>=0&&n<=out.length);assert.equal(raw.length,n*4);out.fill(0);for(let i=0;i<n;i++)out[i]=raw[i*4+3];}
 assert.notEqual(alphaScratchBody99[0].buffer,alphaScratchBody99[1].buffer);{const q=new Uint8Array(3),a=new Uint8Array([0,0,0,255,0,0,0,128]);alphaIntoBody99(q,a,2);assert.deepEqual(Array.from(q),[255,128,0]);a[3]=0;alphaIntoBody99(q,a,2);assert.deepEqual(Array.from(q),[0,128,0]);alphaIntoBody99(q,new Uint8Array([0,0,0,0]),1);assert.deepEqual(Array.from(q),[0,0,0]);assert.throws(()=>alphaIntoBody99(q,a,4));assert.throws(()=>alphaIntoBody99(q,a,1));}
function close(a,b,label){assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){const valid=Math.abs(a[i]-b[i])<1e-4;if(!valid)assert(valid,label+' '+JSON.stringify({a,b}));}}
 function capture(t,v,side,pose,f){const bank=R.cache[t.species+'-'+(side==='p1'?'back':'front')];assert(bank?.ready);const batches=Array.from(R.batches(bank.data,0,0));ctx.clearRect(0,0,192,160);paintCalls=[];const count=drawn;c.monster(ctx,t.name,96,148,1,side==='p1',f,t.species,{speciesPose:pose});assert.equal(drawn,count+1);assert.equal(paintCalls.length,batches.length);assert.equal(batches.length,v.rows.length);const records=new Map();for(let i=0;i<batches.length;i++){const {r,pf,f:child}=batches[i][0];assert.equal(pf[0],0);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[i],row:Array.from(r)});}const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole local body margins '+JSON.stringify({id:t.species,side,frame:f}));total++;return{rgba,hash:sha(rgba),bounds,records};}
 function originalMaterial(result,v){for(const link of v.links)for(const p of link.opaquePixelWitnesses)for(const [track,expected]of [[p.movingTrack,p.movingRGBA],[p.parentTrack,p.parentRGBA]]){const r=result.records.get(track),x=p.point[0]-r.row[1]-r.left,y=p.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);assert.deepEqual(Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data),expected,'Original CEL/OAM RGBA at material interface');}}
 function joints(result,neutral,v,label){
  for(const [track,r]of result.records){const n=neutral.records.get(track);assert.equal(r.bitmap,n.bitmap);assert.equal(r.left,n.left);assert.equal(r.top,n.top);}
  const first=restMatrix(result.records.get(v.headRigidGroup[0]));for(const track of v.headRigidGroup.slice(1))close(first,restMatrix(result.records.get(track)),label+' whole head/ears/face/crown CTM');for(const track of v.fixed)close(restMatrix(result.records.get(track)),restMatrix(neutral.records.get(track)),label+' original torso/pelvis/tiny distal pieces fixed');
  const evidence=[];for(const link of v.links){const moving=Array.from(result.records).filter(([track])=>link.movingTracks.includes(track)).map(([,r])=>r),parent=[result.records.get(link.parentTrack)];for(const r of moving)close(nativePoint(r,link.pivot),nativePoint(parent[0],link.pivot),label+' source material pivot '+link.name);const all=moving.concat(parent),corners=all.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),top=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-top;assert(w>0&&h>0);const masks=alphaScratchBody99;let alphaIndexBody99=0;for(const group of [moving,parent]){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;for(const r of group){mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);}mx.resetTransform();const raw=mx.getImageData(l,top,w,h).data;alphaIntoBody99(masks[alphaIndexBody99++],raw,w*h);}assert.equal(alphaIndexBody99,2);let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=128&&masks[1][i]>=128){assert(result.rgba[((top+Math.floor(i/w))*192+l+i%w)*4+3]>=128,label+' composed material retained');overlap++;}assert(overlap>0,label+' MATERIAL_UNDERLAP '+link.name);jointChecks++;evidence.push({name:link.name,overlap,pivot:link.pivot});}return evidence;
 }

 function worldSourceAndNumeric(t,p,side,frame,a){const w=plain(c.SpeciesMoves.pose(p,frame,side,side,false,layouts)),original=plain(c.ChapterMoves.sample(p,frame,side,false)),stripped=plain(w.speciesPose);assert(stripped);delete stripped[t.marker];delete stripped.nativeTick;delete stripped.nativeParentMap;assert.deepEqual(stripped,original,'Actual unchanged world function consumes exact original numeric pose '+JSON.stringify({species:t.species,id:p.id,side,frame}));for(const [field,value]of Object.entries(w))if(typeof value==='number')assert(Number.isFinite(value),'Actual world number finite '+JSON.stringify({species:t.species,id:p.id,side,frame,field}));worldChecks++;}
 function golden(t,p,side,kind,frame,actual){const row=F.pilotGolden.find(q=>q.species===t.species&&q.id===p.id&&q.side===side&&q.kind===kind),g=row?.frames.find(q=>q.frame===frame);if(!g)return;assert.deepEqual(plain(p),row.profile,'Exact actual reviewed pilot profile');assert.equal(actual.hash,g.rgbaSHA256,'Reviewed actual pilot source RGBA '+JSON.stringify({species:t.species,id:p.id,side,kind,frame}));assert.deepEqual(actual.bounds,g.bounds);goldenChecks++;}
 function geometry(actual,neutral,t,v,side,label){joints(actual,neutral,v,label);for(const [track,r]of actual.records)if(restMatrix(r).some((n,i)=>Math.abs(n-restMatrix(neutral.records.get(track))[i])>1e-5))moving.add(t.species+'/'+side+'/'+track);}
 function outcome(fn){try{return{value:plain(fn())};}catch(e){return{error:{name:e.name,message:e.message}};}}
 function samplerScope(t,p,side,v){
  const provider=c.ChapterMoves,saved=provider.sample,label=JSON.stringify({species:t.species,id:p.id,side});
  try{
   for(const [name,value]of [['absent',undefined],['own',t.species],['null',null],['foreign',999],['string',String(t.species)]]){
    provider.sample=function(...args){const a=saved.apply(this,args);if(name==='absent')delete a.graphic;else a.graphic=value;return a;};
    if(name==='absent'||name==='own'){const a=c.SpeciesMoves.sample(p,57,side,false);assert.equal(a[t.marker],true,label+'/'+name);assert.equal(a.graphic,value,label+'/'+name);assert.equal(Object.hasOwn(a,'graphic'),name==='own','No graphic field normalization '+label);for(const row of v.rows)c.SpeciesMoves.part(row[0],side==='p1',a);}
    else assert.throws(()=>c.SpeciesMoves.sample(p,57,side,false),/real sampler\/method scope invalid/,'Exact rejected graphic '+label+'/'+name);optionalGraphicChecks++;
   }
   for(const change of ['method','provider']){
    provider.sample=function(...args){const a=saved.apply(this,args);if(change==='method')provider.sample=saved;else c.ChapterMoves={...provider};return a;};
    assert.throws(()=>c.SpeciesMoves.sample(p,57,side,false),/real sampler\/method scope invalid/,'Unstable supplier '+label+'/'+change);methodScopeRejections++;c.ChapterMoves=provider;
   }
  }finally{provider.sample=saved;c.ChapterMoves=provider;}
  assert.equal(c.ChapterMoves,provider);assert.equal(provider.sample,saved);
 }
 function ownAttackScope(t,p,side,v,a){
  const label=JSON.stringify({species:t.species,id:p.id,side});for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...a}),/owned attack identity\/native scope invalid/,'Exact copied owned attack WeakSet rejection '+label+'/'+row[0]);
  for(const patch of [{species:506},{graphic:null},{graphic:999},{graphic:String(t.species)},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{reaction:true},{fieldHM:true},...['head','arms','tail','feet','dir','t','wind'].flatMap(k=>[{[k]:NaN},{[k]:(a[k]||0)+.001}])]){const branded=c.SpeciesMoves.sample(p,57,side,false);Object.assign(branded,patch);for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',branded),/owned attack identity\/native scope invalid/,'Exact still-branded scope rejection '+label+'/'+row[0]+'/'+JSON.stringify(patch));}
  const foreign={...a,species:508,graphic:508},clean={...foreign};delete clean[t.marker];const foreignMap=c.TrainingMoves.partMaps[508][side==='p1'?'back':'front'];assert(foreignMap);for(const row of v.rows){const actual=c.SpeciesMoves.part(row[0],side==='p1',foreign),reference=c.SpeciesMoves.part(row[0],side==='p1',clean),role=Object.keys(foreignMap).find(k=>foreignMap[k].includes(row[0]));assert.deepEqual(plain(actual),plain(reference),'Exact installed foreign508 provider precedes new local marker '+label+'/'+row[0]);if(role)assert(actual&&Number.isFinite(actual.rotation));else assert.equal(actual,null);}
  for(const field of Object.keys(p)){
   const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},expected=outcome(()=>bad.chapter?c.ChapterMoves.sample(bad,57,side,false):c.DemoMoves.sample(bad,57,side,false)),actual=outcome(()=>c.SpeciesMoves.sample(bad,57,side,false));
   const diagnostic=label+'/'+field+'/'+JSON.stringify({before:value,after:bad[field],profile:bad}),legitimate=F.profiles.find(q=>Object.keys(q.profile).length===Object.keys(bad).length&&Object.keys(q.profile).every(k=>Object.hasOwn(bad,k)&&q.profile[k]===bad[k]));if(legitimate){assert.deepEqual(plain(bad),plain(c.SpeciesMoves.select(legitimate.species,legitimate.id)));assert.equal(actual.value?.[t.marker],true,'Genuine alternate source profile stays owned '+diagnostic);const stripped={...actual.value};delete stripped[t.marker];delete stripped.nativeTick;delete stripped.nativeParentMap;assert.deepEqual(stripped,expected.value);}else{assert.deepEqual(actual,expected,'Exact existing supplier delegation '+diagnostic);if(actual.value)assert.equal(actual.value[t.marker],undefined);}profileDeclines++;
  }
 }
 function unsupportedContextCopies(t,p,side){for(const patch of [{phase:0},{phase:1},{phase:999},{preparing:false},{preparing:true},{preparing:true,phase:1}]){const bad={...p,...patch},a=outcome(()=>c.SpeciesMoves.sample(bad,57,side,false)),expected=outcome(()=>c.ChapterMoves.sample(bad,57,side,false));assert.deepEqual(a,expected,'Extra context is not silently acquired by exact unphased profile '+JSON.stringify({species:t.species,id:p.id,side,patch}));if(a.value)assert.equal(a.value[t.marker],undefined);}}
 function badBanks(t,p,side,v){
  const cacheKey=t.species+'-'+(side==='p1'?'back':'front'),bank=R.cache[cacheKey],data=bank.data,a=c.SpeciesMoves.sample(p,57,side,false),track=v.roles.head[0];
  for(const mode of ['unready','pending','image','MAP0','CEL']){
   const ready=bank.ready,pending=bank.pending,image=bank.image,map=data.maps[0],cellIndex=data.animations[track].frames[0][0],cell=data.cells[cellIndex];
   try{if(mode==='unready')bank.ready=false;if(mode==='pending')bank.pending=true;if(mode==='image')bank.image={width:1,height:1};if(mode==='MAP0')data.maps[0]=[];if(mode==='CEL')data.cells[cellIndex]=[];assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',a),/original MAP0 material unavailable|original CEL\/OAM\/UV changed/,'Invalid acquired bank '+JSON.stringify({species:t.species,side,track,mode}));}
   finally{bank.ready=ready;bank.pending=pending;bank.image=image;data.maps[0]=map;data.cells[cellIndex]=cell;}
  }
 }
 function receiverScope(t,side,v,a,kind){
  const label=JSON.stringify({species:t.species,side,kind}),numbers=['dir','t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'];
  const optional={...a,nativeTick:0,nativeParentMap:0};for(const row of v.rows)assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',optional)),plain(c.SpeciesMoves.part(row[0],side==='p1',a)),'Legitimate BR default zero native metadata '+label+'/'+row[0]);
  for(const patch of [...numbers.map(k=>({[k]:NaN})),{dir:0},{t:2},{kind:'foreign'},{foreign:true}])for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...a,...patch}),/legitimate BR26 contract invalid/,'Exact own BR structural rejection '+label+'/'+row[0]+'/'+JSON.stringify(patch));
  for(const patch of [{reaction:false},{graphic:999},{graphic:null},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}}])for(const row of v.rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...a,...patch}),null,'Own species default scope declines without original material '+label+'/'+row[0]+'/'+JSON.stringify(patch));
  for(const row of v.rows){const foreign={...a,species:506,graphic:506};assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',foreign)),plain(c.LillipupMoves.part(row[0],side==='p1',foreign)),'Exact legitimate foreign506 supplier '+label+'/'+row[0]);}
 }
 try{
  for(const t of F.species){
   const profiles=F.profiles.filter(q=>q.species===t.species);assert.equal(profiles.length,t.species===512?31:34);assert.equal(profiles.filter(q=>q.id===317).length,1);assert.equal(profiles.filter(q=>q.fallbackOnly).length,1);
   for(const side of ['p1','p2']){
    const v=t.views[side==='p1'?'back':'front'];await R.prepare([{id:t.species,back:side==='p1'}],{gate:false});const p=c.SpeciesMoves.select(t.species,profiles[0].id),neutral=capture(t,v,side,c.ChapterMoves.sample(p,0,side,false),0);neutralReferences++;originalMaterial(neutral,v);neutralByView.set(t.species+'/'+side,neutral);
    for(const q of profiles){
     const p=c.SpeciesMoves.select(q.species,q.id),profileSnapshot=JSON.stringify(p),keys=keysFor(p.frames),hashes=[],ownedMarkers=[];assert.deepEqual(plain(p),q.profile);assert.equal(keys.length,8);let peak;
     for(const frame of keys){
      const a=c.SpeciesMoves.sample(p,frame,side,false),poseSnapshot=JSON.stringify(a),actual=capture(t,v,side,a,frame),label=JSON.stringify({species:t.species,id:p.id,kind:p.kind,side,frame});attackDraws++;hashes.push(actual.hash);
      const original=plain(c.ChapterMoves.sample(p,frame,side,false)),stripped=plain(a);ownedMarkers.push(a[t.marker]===true);delete stripped[t.marker];delete stripped.nativeTick;delete stripped.nativeParentMap;assert.deepEqual(stripped,original,'All original numeric/world recipe values unchanged '+label);geometry(actual,neutral,t,v,side,label);worldSourceAndNumeric(t,p,side,frame,a);golden(t,p,side,'attack',frame,actual);if(p.id===317)integer317Draws++;
      assert.equal(JSON.stringify(a),poseSnapshot,'Draw cannot mutate supplied pose '+label);assert.equal(JSON.stringify(p),profileSnapshot,'Profile immutable '+label);if(frame>0&&frame<p.frames)peak=a;
     }
     if(p.id===317){for(let frame=0;frame<=p.frames;frame++){if(keys.includes(frame))continue;const a=c.SpeciesMoves.sample(p,frame,side,false),snap=JSON.stringify(a),actual=capture(t,v,side,a,frame),label=JSON.stringify({species:t.species,id:p.id,side,frame,scope:'all317integer'});assert.equal(a[t.marker],true);const raw=plain(c.ChapterMoves.sample(p,frame,side,false)),stripped=plain(a);delete stripped[t.marker];delete stripped.nativeTick;delete stripped.nativeParentMap;assert.deepEqual(stripped,raw);geometry(actual,neutral,t,v,side,label);worldSourceAndNumeric(t,p,side,frame,a);golden(t,p,side,'attack',frame,actual);assert.equal(JSON.stringify(a),snap);assert.equal(JSON.stringify(p),profileSnapshot);integer317Draws++;extra317Draws++;if(frame%32===0)await checkpoint();}}
     assert.equal(hashes[0],neutral.hash);assert.equal(hashes.at(-1),neutral.hash);assert(new Set(hashes).size>1,'MONKEY_LOCAL_BODY_MUST_ARTICULATE '+JSON.stringify({species:t.species,id:p.id,side}));assert.deepEqual(ownedMarkers,Array(8).fill(true),'All8 exact new attack poses are owned including all new317');ownAttackScope(t,p,side,v,peak);if(q===profiles[0]){samplerScope(t,p,side,v);badBanks(t,p,side,v);unsupportedContextCopies(t,p,side);}profileViews++;await checkpoint();
    }
    const kinds=new Set();
    for(const q of F.reactions){
     const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id),profileSnapshot=JSON.stringify(p),nativeSnapshot=JSON.stringify(native),ages=keysFor(q.duration),hashes=[];assert.deepEqual({category:native.category,target:native.target},q.nativeMove);assert.equal(ages.length,8);if(q.id===117){assert.equal(native.target,7);assert.equal(p.phase,1);assert.equal(p.target,'foe');}
     const zero=c.BattleReactions.sample(p,p.impact,side,t.species,false);assert(zero);const reference=capture(t,v,side,zero,p.impact);reactionDraws++;geometry(reference,neutral,t,v,side,JSON.stringify({species:t.species,side,kind:q.kind,age:'reference0'}));assert.equal(reference.hash,neutral.hash);let peak;
     for(const age of ages){
      const a=c.BattleReactions.sample(p,p.impact+age,side,t.species,false),poseSnapshot=JSON.stringify(a);assert(a);assert.equal(a.reaction,true);assert.equal(a.kind,q.kind);assert.equal(a.species,t.species);assert.equal(a.graphic,t.species);assert.equal(a[t.marker],undefined);const world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=capture(t,v,side,a,p.impact+age);reactionDraws++;geometry(actual,neutral,t,v,side,JSON.stringify({species:t.species,side,kind:q.kind,age}));golden(t,p,side,'reaction',age,actual);hashes.push(actual.hash);assert.equal(JSON.stringify(a),poseSnapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;
     }
     assert(new Set(hashes).size>1,'MONKEY_REAL_RECEIVER_MUST_ARTICULATE '+JSON.stringify({species:t.species,side,kind:q.kind}));assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);assert.equal(c.BattleReactions.sample(p,p.impact-1,side,t.species,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,t.species,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,t.species,true),null);receiverScope(t,side,v,peak,q.kind);kinds.add(q.kind);reactionViews++;await checkpoint();
    }
    assert.equal(kinds.size,13);
    for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(504,117,context);assert.equal(p.target,'self');for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,t.species,false),null,'Native Bide prepare/store have no receiver');}
    const self=c.SpeciesMoves.select(t.species,526);assert.equal(self.target,'self');for(const age of [0,2,7,11,17,23,31,38])assert.equal(c.BattleReactions.sample(self,self.impact+age,side,t.species,false),null,'Native self move has no receiver');await checkpoint();
   }
  }
  for(const t of F.species)for(const [view,v]of Object.entries(t.views))for(const group of Object.values(v.roles))for(const track of group)assert(moving.has(t.species+'/'+(view==='back'?'p1':'p2')+'/'+track),'Each supplied original material group actually moves somewhere '+t.species+'/'+view+'/'+track);
  assert.equal(profileViews,198);assert.equal(reactionViews,78);assert.equal(neutralReferences,6);assert.equal(attackDraws,1584);assert.equal(reactionDraws,702);assert.equal(integer317Draws,762);assert.equal(extra317Draws,714);assert.equal(goldenChecks,858);assert.equal(worldChecks,2298);assert.equal(jointChecks,18000);assert.equal(optionalGraphicChecks,30);assert.equal(methodScopeRejections,12);assert(profileDeclines>2000);assert.equal(total,3006);assert.equal(drawn,total);
 }finally{ctx.drawImage=originalPaint;R.draw=originalDraw;for(const k of Object.keys(R.cache))delete R.cache[k];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];neutralByView.clear();global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});
