"use strict";
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'..')),site=process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'),sourceRoot=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
test('reviewed original-part bodies and untouched repertoire raster oracles 2',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');const raw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/rgba-2.json'),'utf8');assert.equal(sha(raw.replace(/\r\n/g,'\n')),'226dd30679d8e24bfd8a13bf4ffb3f557a0dc4be6896315a745bb7d3c5db600b');const fixture=JSON.parse(raw);assert.equal(fixture.rows.length,322);const ownedOracle=require(path.join(__dirname,'helpers/eighteen-body197-reviewed-oracle.cjs')).load(2,fixture,raw);
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot});c.document={createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}};c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c);const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const rasterCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const R=c.ROM_SPRITE_ANIM,original=R.draw;let drawn=0,total=0,targetFrames=0,neighbourFrames=0;R.draw=function(...a){const result=original.apply(this,a);assert.equal(result,true);drawn++;return result;};const seen=new Set();let activeRasterCanvas064=null;try{
 for(const row of fixture.rows){const key=[row.species,row.id,row.side].join('/');assert(!seen.has(key));seen.add(key);assert(fixture.species.includes(row.species));const back=row.side==='p1';await R.prepare([{id:row.species,back}],{gate:false});const profile=c.SpeciesMoves.select(row.species,row.id);assert.deepEqual(JSON.parse(JSON.stringify(profile)),row.profile);const canvas=C.createCanvas(192,160),ctx=canvas.getContext('2d'),hashes=[];activeRasterCanvas064=canvas;
  for(const expected of ownedOracle.frames(row)){const f=expected.frame,pose=c.SpeciesMoves.sample(profile,f,row.side,false);ctx.clearRect(0,0,192,160);const count=drawn;c.monster(ctx,row.name,96,148,1,back,f,row.species,{speciesPose:pose});assert.equal(drawn,count+1);const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160));assert.deepEqual(bounds,expected.bounds);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160);const digest=sha(rgba);assert.equal(digest,expected.rgbaSHA256,'Reviewed current raster '+key+'/'+f);hashes.push(digest);total++;if(row.target)targetFrames++;else neighbourFrames++;if(total%32===0){await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');}}
  if(row.target){assert.equal(row.frames.length,127);assert.equal(hashes[0],hashes.at(-1));assert(new Set(hashes).size>1,'Original static body defect must remain fixed');}else assert.equal(row.frames.length,16);canvas.width=canvas.height=1;activeRasterCanvas064=null;await rasterCheckpoint064();
 }
 assert.equal(total,6484);assert.equal(drawn,total);assert.equal(targetFrames,1524);assert.equal(neighbourFrames,4960);ownedOracle.finish();
 }finally{R.draw=original;for(const key of Object.keys(R.cache))delete R.cache[key];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});if(activeRasterCanvas064)activeRasterCanvas064.width=activeRasterCanvas064.height=1;activeRasterCanvas064=null;}
});


test('Dewott502 original MAP1 local raster consumes33 real attacks and13 native receivers with drawn material joints, original endpoints and bounded scope',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const alphaScratchBounded064=[new Uint8Array(192*160),new Uint8Array(192*160)];assert.notEqual(alphaScratchBounded064[0].buffer,alphaScratchBounded064[1].buffer);
 function alphaSliceBounded064(slot,w,h,raw){const count=w*h;assert(Number.isInteger(slot)&&slot>=0&&slot<2);assert(Number.isInteger(count)&&count>0&&count<=192*160);assert.equal(raw.length,count*4);const target=alphaScratchBounded064[slot];target.fill(0);const alpha=target.subarray(0,count);for(let i=0;i<count;i++)alpha[i]=raw[i*4+3];return alpha;}
 // Same current native mask bytes; bounded distinct backing stores, exact ROI length and zeroed old tail.
 {const raw=new Uint8Array([0,0,0,255,0,0,0,128]),a=alphaSliceBounded064(0,2,1,raw),b=alphaSliceBounded064(1,2,1,raw);assert.equal(a.length,2);assert.notEqual(a.buffer,b.buffer);assert.deepEqual(Array.from(a),[255,128]);raw[3]=0;assert.deepEqual(Array.from(alphaSliceBounded064(0,2,1,raw)),[0,128]);assert.deepEqual(Array.from(alphaSliceBounded064(0,1,1,new Uint8Array(4))),[0]);assert.equal(alphaScratchBounded064[0][1],0);assert.throws(()=>alphaSliceBounded064(2,2,1,raw));assert.throws(()=>alphaSliceBounded064(0,1,1,raw));}

 const fixtureRaw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/dewott502-native-joints.json'),'utf8');
 assert.equal(sha(fixtureRaw.replace(/\r\n/g,'\n')),'bda7cb29b449e4aea8855b2cebeb071bd9787800d158b168cc2b34a4bdad69fc');const F=JSON.parse(fixtureRaw);
 assert.equal(F.profiles.length,33);assert.equal(F.reactions.length,13);assert.deepEqual(F.profiles.map(x=>x.catalogIndex),Array.from({length:33},(_,i)=>156+i));
 const fallback=F.profiles.filter(x=>x.fallbackOnly);assert.equal(fallback.length,1);assert.equal(fallback[0].catalogIndex,167);assert.equal(fallback[0].profile.id,165);
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=raw.toString('utf8');assert(Buffer.from(text,'utf8').equals(raw),'Exact Game/R6 UTF8 roundtrip');const canonical=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'),'utf8');assert.equal(canonical.length,q.bytes);assert.equal(sha(canonical),q.sha256,'Original Game/R6 canonicalLF source identity');}
 const dewottHostRoot502=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:dewottHostRoot502}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-502'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage,banks={},materialPins={},moving=new Set();let originalCalls=0,rasterDraws=0,paintCalls=[],attackViews=0,reactionViews=0,jointChecks=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');originalCalls++;return ok;};
 ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,a);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
 const close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const boundedCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const yieldProfile=async()=>{paintCalls=[];await boundedCheckpoint064();};
 function draw(a,side,f=0){
  const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['502-'+view],bank);const native=Array.from(R.batches(bank.data,0,1));assert.equal(native.length,v.rows.length);
  ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;c.monster(ctx,'Dewott',96,148,1,side==='p1',f,502,{speciesPose:a});assert.equal(originalCalls,count+1);rasterDraws++;
  assert.equal(paintCalls.length,native.length,'All original native tracks actually paint once');const records=new Map();
  for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.equal(pf[0],1);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
  const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole body source margins');return{rgba,hash:sha(rgba),records};
 }
 function verifyOriginalMaterial(result,side){
  const view=side==='p1'?'back':'front',v=F.views[view];materialPins[view]=new Map();
  for(const [track,r]of result.records)materialPins[view].set(track,{bitmap:r.bitmap,left:r.left,top:r.top});
  for(const link of v.links){assert.equal(link.originalOpaquePixels.length,link.nativeUnderlapPixels);for(const q of link.originalOpaquePixels)for(const track of link.tracks){const r=result.records.get(track),x=q.point[0]-r.row[1]-r.left,y=q.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const rgba=Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data);assert.deepEqual(rgba,q.rgba[String(track)],'Real original CELL/OAM pixel, not a copied adapter formula');assert(rgba[3]>=64);}}
  if(view==='back'){const thin=v.links.find(x=>x.name==='left-foot23-legmass');assert.equal(thin.nativeUnderlapPixels,4);assert.equal(new Set(thin.originalOpaquePixels.map(x=>x.point[1])).size,1);assert.equal(v.links.find(x=>x.name==='hand26-torso').nativeUnderlapPixels,17);}
 }
 function joints(result,neutral,side){
  const view=side==='p1'?'back':'front',v=F.views[view];
  for(const [track,r]of result.records){const held=materialPins[view].get(track);assert.equal(r.bitmap,held.bitmap);assert.equal(r.left,held.left);assert.equal(r.top,held.top);if(restMatrix(r).some((n,i)=>Math.abs(n-restMatrix(neutral.records.get(track))[i])>1e-4))moving.add(side+'/'+track);}
  // Repaint only the actual immutable bitmaps with the matrices observed on
  // R6.drawImage. The scratch surface measures native material underlap;
  // it does not calculate the proposal's rotations, amplitudes or pivots.
  for(const link of v.links){const pair=link.tracks.map(t=>result.records.get(t)),corners=pair.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));
   const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),t=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-t;assert(w>0&&h>0);
   const masks=[];for(const r of pair){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);mx.resetTransform();const raw=mx.getImageData(l,t,w,h).data,alpha=alphaSliceBounded064(masks.length,w,h,raw);masks.push(alpha);}
   let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=64&&masks[1][i]>=64){assert(result.rgba[((t+Math.floor(i/w))*192+l+i%w)*4+3]>=64,'Composed raster retains material at actual underlap');overlap++;}
   assert(overlap>0,'ACTUAL_DRAW_NATIVE_MATERIAL_JOINT '+side+'/'+link.name);jointChecks++;
  }
  for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Head group or waist/shell material stays rigidly connected');}
  for(const foot of v.fixedFootPivots)close(nativePoint(result.records.get(foot.track),foot.point),nativePoint(neutral.records.get(foot.track),foot.point),'Actual original foot pivot fixed');
 }
 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}},attackFields=['species','id','name','kind','chapter','training','nativeEffects','key','frames','impact','attachment','target','damage','color'];
 try{
  for(const [view,v]of Object.entries(F.views)){for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original502 asset identity');}await R.prepare([{id:502,back:view==='back'}],{gate:false});const bank=R.cache['502-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.deepEqual(plain(bank.data.maps[1]),v.rows);banks[view]=bank;const neutral=draw(c.ChapterMoves.sample(c.SpeciesMoves.select(502,14),0,view==='back'?'p1':'p2',false),view==='back'?'p1':'p2');verifyOriginalMaterial(neutral,view==='back'?'p1':'p2');}
  for(const entry of F.profiles){const expected=entry.profile,p=c.SpeciesMoves.select(502,expected.id);assert.deepEqual(plain(p),expected);assert.deepEqual(Object.keys(p).sort(),attackFields.slice().sort());assert.equal(entry.keys.length,8);assert.equal(entry.keys[0],0);assert.equal(entry.keys.at(-1),p.frames);assert.equal(p.frames,p.id===374?152:126);
   for(const side of ['p1','p2']){const beforeHashes=[],actualHashes=[];let neutral;
    for(let i=0;i<entry.keys.length;i++){const f=entry.keys[i],before=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),snapshot=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f),numeric=plain(a);delete numeric.nativeTick;delete numeric.nativeParentMap;delete numeric.dewottBody064;assert.deepEqual(numeric,plain(before),'Original numeric motion/world channels unchanged');assert.equal(base.hash,entry.beforeBySide[side][i],'Observed canonical BEFORE502 raster');if(i===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot,'Sampler state not modified by body draw');}
    assert.equal(new Set(beforeHashes).size,1);assert(new Set(actualHashes).size>1,'DEWOTT502_ACTUAL_LOCAL_BODY_MUST_VARY '+p.id+'/'+side);assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    const peak=c.SpeciesMoves.sample(p,entry.keys[4],side,false);for(const patch of [{dewottBody064:null},{dewottBody064:{id:999,key:'training-502-999',kind:p.kind,source:'502-map1-parts/v1'}},{dewottBody064:{...peak.dewottBody064,source:'foreign'}},{nativeTick:1},{nativeParentMap:0}])for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),null,'Outside exact502 attack admission');assert.equal(c.SpeciesMoves.part(9999,side==='p1',peak),null);
   }
   for(const field of attackFields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'};assert.equal(c.SpeciesMoves.sample(bad,57,'p1',false)?.dewottBody064,undefined,'Original profile fields are admission boundaries '+field);}await yieldProfile();
  }
  assert.equal(attackViews,66);
  for(const [species,id]of [[495,15],[501,55]]){const p=c.SpeciesMoves.select(species,id);assert(p);for(const side of ['p1','p2'])for(const f of [0,57,p.frames]){const a=c.SpeciesMoves.sample(p,f,side,false);assert(a);assert.equal(a.dewottBody064,undefined);const foreign={...a,dewottBody064:{id:14,key:'training-502-14',kind:'swordDance',source:'502-map1-parts/v1'}};for(let track=0;track<36;track++)assert.deepEqual(plain(c.SpeciesMoves.part(track,side==='p1',foreign)),plain(c.SpeciesMoves.part(track,side==='p1',a)),'A502 marker cannot alter another real species delegate');}}
  const kinds=new Set();
  for(const q of F.reactions){const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id);assert(p);assert.deepEqual({category:native.category,target:native.target},q.nativeMove);const nativeSnapshot=JSON.stringify(native),profileSnapshot=JSON.stringify(p),ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*q.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){if(q.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(q.kind,'release');}const reference=draw(c.ChapterMoves.sample(c.SpeciesMoves.select(502,14),0,side,false),side,0),hashes=[];let peak;
    for(const age of ages){const a=c.BattleReactions.sample(p,p.impact+age,side,502,false);assert(a&&a.reaction===true,'Real native BR.sample required '+q.kind);assert.equal(a.kind,q.kind);assert.equal(a.species,502);assert.equal(a.graphic,502);for(const key of ['dewottBody064','nativeTick','nativeParentMap','nativeCells'])assert.equal(a[key],undefined,'No forged attack marker or overrides');const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;}
    assert(new Set(hashes).size>1,'DEWOTT502_REAL_RECEIVER_MUST_ARTICULATE '+q.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(q.kind);assert.equal(c.BattleReactions.sample(p,p.impact-1,side,502,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,502,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,502,true),null);
    for(const patch of [...['t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'].map(key=>({[key]:NaN})),{dir:0},{t:2},{reaction:false},{kind:'foreign'},{graphic:501},{nativeTick:1},{nativeParentMap:0},{nativeCells:{}},{tail:Infinity},{arms:undefined},{dewottBody064:{id:14,key:'training-502-14',kind:'swordDance',source:'502-map1-parts/v1'}}])for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),null,'Receiver cannot masquerade as an attack');
   }await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const storage=c.SpeciesMoves.select(504,117,context);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(storage,storage.impact+12,side,502,false),null);}
  const self=c.SpeciesMoves.select(502,14);for(const side of ['p1','p2'])assert.equal(c.BattleReactions.sample(self,self.impact+12,side,502,false),null);
  for(const [view,v]of Object.entries(F.views))for(const row of v.rows)assert(moving.has((view==='back'?'p1':'p2')+'/'+row[0]),'Each real502 material group consumed existing channels somewhere in the full repertoire');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(rasterDraws,1292);assert.equal(originalCalls,rasterDraws);assert.equal(jointChecks,4784);
  // The byte-preserved first callback still raster-verifies all322 non502
  // fixture rows/6484frames: this patch does not replace those scope oracles.
 }finally{ctx.drawImage=drawImage;R.draw=originalDraw;for(const key of Object.keys(R.cache))delete R.cache[key];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];for(const q of alphaScratchBounded064)q.fill(0);global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});


test('Watchog505 native MAP0 raster consumes38 exact real variants and13 legitimate receivers with drawn opaque joints, fixed two-pixel trunk and rigid tail seam',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const alphaScratchBounded064=[new Uint8Array(192*160),new Uint8Array(192*160)];assert.notEqual(alphaScratchBounded064[0].buffer,alphaScratchBounded064[1].buffer);
 function alphaSliceBounded064(slot,w,h,raw){const count=w*h;assert(Number.isInteger(slot)&&slot>=0&&slot<2);assert(Number.isInteger(count)&&count>0&&count<=192*160);assert.equal(raw.length,count*4);const target=alphaScratchBounded064[slot];target.fill(0);const alpha=target.subarray(0,count);for(let i=0;i<count;i++)alpha[i]=raw[i*4+3];return alpha;}
 // Same current native mask bytes; bounded distinct backing stores, exact ROI length and zeroed old tail.
 {const raw=new Uint8Array([0,0,0,255,0,0,0,128]),a=alphaSliceBounded064(0,2,1,raw),b=alphaSliceBounded064(1,2,1,raw);assert.equal(a.length,2);assert.notEqual(a.buffer,b.buffer);assert.deepEqual(Array.from(a),[255,128]);raw[3]=0;assert.deepEqual(Array.from(alphaSliceBounded064(0,2,1,raw)),[0,128]);assert.deepEqual(Array.from(alphaSliceBounded064(0,1,1,new Uint8Array(4))),[0]);assert.equal(alphaScratchBounded064[0][1],0);assert.throws(()=>alphaSliceBounded064(2,2,1,raw));assert.throws(()=>alphaSliceBounded064(0,1,1,raw));}

 const fixtureBytes=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/watchog505-native-joints.json')),fixtureText=fixtureBytes.toString('utf8');assert(Buffer.from(fixtureText,'utf8').equals(fixtureBytes),'Strict fixture UTF8 roundtrip');
 assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'b20cd53541e6fdd11a3a4ef2e9a6b73bc99273c8a2cbc9d8a4fac57663c9f63e');const F=JSON.parse(fixtureText);assert.equal(F.profiles.length,38);assert.equal(F.reactions.length,13);assert.equal(F.englishSpeciesName,'Watchog');
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=raw.toString('utf8');assert(Buffer.from(text,'utf8').equals(raw),'Exact Game/R6 UTF8 roundtrip');const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'),'utf8');assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF Game/R6 source identity');}
 const watchogHostRoot505=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:watchogHostRoot505}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-505'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage,banks={},materialPins={},moving=new Set();let originalCalls=0,rasterDraws=0,paintCalls=[],attackViews=0,reactionViews=0,jointChecks=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');originalCalls++;return ok;};
 ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,a);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
 const close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const boundedCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const yieldProfile=async()=>{paintCalls=[];await boundedCheckpoint064();};
 function draw(a,side,f=0){
  const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['505-'+view],bank);const native=Array.from(R.batches(bank.data,0,0));assert.equal(native.length,v.rows.length);
  ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;c.monster(ctx,'Watchog',96,148,1,side==='p1',f,505,{speciesPose:a});assert.equal(originalCalls,count+1);rasterDraws++;
  assert.equal(paintCalls.length,native.length,'All original native tracks actually paint once');const records=new Map();
  for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.equal(pf[0],0);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
  const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole body source margins');return{rgba,hash:sha(rgba),records};
 }
 function verifyOriginalMaterial(result,side){
  const view=side==='p1'?'back':'front',v=F.views[view];materialPins[view]=new Map();
  for(const [track,r]of result.records)materialPins[view].set(track,{bitmap:r.bitmap,left:r.left,top:r.top});
  for(const link of v.links){assert.equal(link.originalOpaquePixels.length,link.nativeUnderlapPixels);for(const q of link.originalOpaquePixels)for(const track of link.tracks){const r=result.records.get(track),x=q.point[0]-r.row[1]-r.left,y=q.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const rgba=Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data);assert.deepEqual(rgba,q.rgba[String(track)],'Real original CELL/OAM pixel, not a copied adapter formula');assert(rgba[3]>=64);}}
  if(view==='front'){const torso=v.links.find(x=>x.name==='upper-banded-trunk'),tail=v.links.find(x=>x.name==='tail-tip-shaft');assert.equal(torso.nativeUnderlapPixels,32);assert.equal(new Set(torso.originalOpaquePixels.map(x=>x.point[1])).size,2);assert.equal(tail.nativeUnderlapPixels,4);assert.equal(new Set(tail.originalOpaquePixels.map(x=>x.point[1])).size,1);}
 }
 function joints(result,neutral,side){
  const view=side==='p1'?'back':'front',v=F.views[view];
  for(const [track,r]of result.records){const held=materialPins[view].get(track);assert.equal(r.bitmap,held.bitmap);assert.equal(r.left,held.left);assert.equal(r.top,held.top);if(restMatrix(r).some((n,i)=>Math.abs(n-restMatrix(neutral.records.get(track))[i])>1e-4))moving.add(side+'/'+track);}
  // Repaint only the actual immutable bitmaps with the matrices observed on
  // R6.drawImage. The scratch surface measures native material underlap;
  // it does not calculate the proposal's rotations, amplitudes or pivots.
  for(const link of v.links){const pair=link.tracks.map(t=>result.records.get(t)),corners=pair.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));
   const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),t=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-t;assert(w>0&&h>0);
   const masks=[];for(const r of pair){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);mx.resetTransform();const raw=mx.getImageData(l,t,w,h).data,alpha=alphaSliceBounded064(masks.length,w,h,raw);masks.push(alpha);}
   let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=64&&masks[1][i]>=64){assert(result.rgba[((t+Math.floor(i/w))*192+l+i%w)*4+3]>=64,'Composed raster retains material at actual underlap');overlap++;}
   assert(overlap>0,'ACTUAL_DRAW_NATIVE_MATERIAL_JOINT '+side+'/'+link.name);jointChecks++;
  }
  for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Original505 head/ear,trunk,whole-leg or split-tail material remains rigid');}
  for(const hinge of v.hinges)close(nativePoint(result.records.get(hinge.tracks[0]),hinge.point),nativePoint(result.records.get(hinge.tracks[1]),hinge.point),'ACTUAL505_OPAQUE_HINGE '+hinge.name);
  for(const foot of v.fixedFootPivots)close(nativePoint(result.records.get(foot.track),foot.point),nativePoint(neutral.records.get(foot.track),foot.point),'Actual original505 opaque foot pivot fixed');
 }

 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}},ordinaryFields=['species','id','name','kind','chapter','training','nativeEffects','key','frames','impact','attachment','target','damage','color'];
 const numericFields=['t','dir','wind','hit','head','arms','tail','feet','ears','breath','cheeks','hip','jaw','sniff','glare','coil','lean','crouch','reach','lift'];
 const strip=a=>{const q=plain(a);delete q.nativeTick;delete q.nativeParentMap;delete q.watchogBody064;return q;};
 const exact=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.entries(a).every(([k,v])=>Object.hasOwn(b,k)&&b[k]===v);
 const admitted=p=>F.profiles.some(e=>exact(e.profile,p));
 try{
  const primaryBytes=fs.readFileSync(path.join(site,'assets/battle-data.js'));assert.equal(primaryBytes.length,F.primaryMoveDataRAW.bytes);assert.equal(sha(primaryBytes),F.primaryMoveDataRAW.sha256,'Primary native move-name data RAW');
  assert.equal(c.GEN5.species.find(s=>s.id===505).en,'Watchog','Runtime species identity uses English; move labels below use Italian');assert.equal(c.GEN5.moves.find(m=>m.id===244).name,'Psicamis\u00f9');
  const baseProfile=c.SpeciesMoves.select(505,15);assert(baseProfile);
  for(const [view,v]of Object.entries(F.views)){
   for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original505 asset RAW identity');}
   await R.prepare([{id:505,back:view==='back'}],{gate:false});const bank=R.cache['505-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.deepEqual(plain(bank.data.maps[0]),v.rows);banks[view]=bank;
   const side=view==='back'?'p1':'p2',neutral=draw(c.ChapterMoves.sample(baseProfile,0,side,false),side,0);verifyOriginalMaterial(neutral,side);
  }
  for(const entry of F.profiles){
   const p=c.SpeciesMoves.select(505,entry.id,entry.context),expected=entry.profile;assert.deepEqual(plain(p),expected,'Full14/16field real profile selection');const fields=ordinaryFields.concat(p.id===117?['phase','storing']:[]);assert.deepEqual(Object.keys(p).sort(),fields.slice().sort());assert.equal(p.name,c.GEN5.moves.find(m=>m.id===p.id).name,'All38move names are primary Italian GEN5 labels');
   assert.equal(entry.keys.length,8);assert.equal(entry.keys[0],0);assert.equal(entry.keys.at(-1),p.frames);assert.equal(p.frames,p.id===374?152:entry.variant==='bide-release'?160:126);
   if(p.id===117){assert.equal(c.GEN5.moves.find(m=>m.id===117).target,7);assert.equal(p.phase,entry.variant==='bide-release'?1:0);assert.equal(p.storing,entry.variant==='bide-store');}
   for(const side of ['p1','p2']){
    const beforeHashes=[],actualHashes=[];let neutral;
    for(let i=0;i<entry.keys.length;i++){
     const f=entry.keys[i],ps=JSON.stringify(p),before=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),bs=JSON.stringify(before),as=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f);
     assert.deepEqual(strip(a),plain(before),'Exact original numeric/world channels retained; only3local adapter fields added');assert.equal(base.hash,entry.beforeBySide[side][i],'Real Chapter delegate equals closed BEFORE505 raster');
     if(i===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(before),bs);assert.equal(JSON.stringify(a),as);assert.equal(JSON.stringify(p),ps);
    }
    assert.equal(new Set(beforeHashes).size,1);assert(new Set(actualHashes).size>1,'WATCHOG505_REAL_LOCAL_BODY_MUST_VARY '+entry.id+'/'+entry.variant+'/'+side);assert.deepEqual(actualHashes,entry.reviewedAfterBySide[side],'Full6merged path must retain all reviewed505 AFTER key rasters');assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    const peak=c.SpeciesMoves.sample(p,entry.keys[4],side,false),oldMiss=c.ChapterMoves.sample(p,entry.keys[4],side,true),miss=c.SpeciesMoves.sample(p,entry.keys[4],side,true);assert.deepEqual(strip(miss),plain(oldMiss),'MISS numeric/world recipe unchanged');
    const badPoses=[...numericFields.map(k=>({[k]:NaN})),{watchogBody064:null},{watchogBody064:'foreign'},{watchogBody064:'training-505-999'},{graphic:504},{graphic:'505'},{species:'505'},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{reaction:true},{miss:'foreign'},{dir:0},{t:2},{foreign:true}];
    for(const patch of badPoses)for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),null,'Invalid505attack marker/identity/nativeoverride/channel/field rejected');assert.equal(c.SpeciesMoves.part(9999,side==='p1',peak),null);
   }
   for(const field of fields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},a=c.SpeciesMoves.sample(bad,57,'p1',false);
    // Toggling storing at phase0 is the OTHER genuine Bide context, not a
    // forbidden mutation. All other mismatched full profiles must be rejected.
    if(admitted(bad)){assert.equal(p.id,117);assert.equal(field,'storing');assert.equal(a.watchogBody064,p.key);}else assert.equal(a?.watchogBody064,undefined,'All14/16profile fields remain exact admission boundaries '+field);
   }
   assert.equal(c.SpeciesMoves.sample({...p,foreign:true},57,'p1',false)?.watchogBody064,undefined);if(p.id===244)assert.equal(c.SpeciesMoves.sample({...p,name:'Psych Up'},57,'p1',false)?.watchogBody064,undefined,'English name cannot replace primary Italian label');await yieldProfile();
  }
  assert.equal(attackViews,76);
  for(const [species,id]of [[495,15],[501,55]]){const p=c.SpeciesMoves.select(species,id);for(const side of ['p1','p2'])for(const f of [0,57,p.frames]){const a=c.SpeciesMoves.sample(p,f,side,false),foreign={...a,watchogBody064:'training-505-15'};assert.equal(a.watchogBody064,undefined);for(let track=0;track<18;track++)assert.deepEqual(plain(c.SpeciesMoves.part(track,side==='p1',foreign)),plain(c.SpeciesMoves.part(track,side==='p1',a)),'A505marker does not alter real foreign species delegates');}}
  const kinds=new Set();
  for(const q of F.reactions){
   const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id);assert(p);assert.deepEqual({category:native.category,target:native.target},q.nativeMove);const nativeSnapshot=JSON.stringify(native),profileSnapshot=JSON.stringify(p),ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*q.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){
    if(q.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(q.kind,'release');}
    const reference=draw(c.ChapterMoves.sample(baseProfile,0,side,false),side,0),hashes=[];let peak;
    for(const age of ages){
     assert.equal(c.BattleReactions.sample(p,p.impact+age,side,505,true),null,'Native MISS has no receiver at every sampled age');const a=c.BattleReactions.sample(p,p.impact+age,side,505,false);assert(a&&a.reaction===true,'Real native BR.sample required '+q.kind);assert.equal(a.species,505);assert.equal(a.graphic,505);assert.equal(a.kind,q.kind);for(const key of ['watchogBody064','nativeTick','nativeParentMap','nativeCells'])assert.equal(a[key],undefined,'No forged505attack marker or native override');
     const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;
    }
    assert(new Set(hashes).size>1,'WATCHOG505_REAL_RECEIVER_MUST_ARTICULATE '+q.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(q.kind);
    assert.equal(c.BattleReactions.sample(p,p.impact-1,side,505,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,505,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,505,true),null);
    const reactionNumbers=['dir','t','wind','hit','lean','crouch','reach','lift','head','tail','arms','feet','coil','glare','ears','sniff','breath','cheeks','hip','jaw','recoil','rotation'];
    for(const patch of [...reactionNumbers.map(k=>({[k]:NaN})),{dir:0},{t:2},{reaction:false},{kind:'foreign'},{graphic:504},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{tail:Infinity},{arms:undefined},{foreign:true},{watchogBody064:'training-505-15',nativeTick:0,nativeParentMap:0}])for(const row of F.views[side==='p1'?'back':'front'].rows)assert.equal(c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),null,'Invalid receiver cannot masquerade as an attack');
   }await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(505,117,context);assert.equal(p.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,505,false),null,'Native505Bide prepare/store have no recipient');}
  const self=c.SpeciesMoves.select(505,113);assert.equal(self.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,7,11,17,23,31,38])assert.equal(c.BattleReactions.sample(self,self.impact+age,side,505,false),null,'Real self move has no recipient');
  for(const [view,v]of Object.entries(F.views))for(const row of v.rows)assert(moving.has((view==='back'?'p1':'p2')+'/'+row[0]),'Each real505material group consumed original channels somewhere');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(rasterDraws,1452);assert.equal(originalCalls,rasterDraws);assert.equal(jointChecks,8568);
 }finally{ctx.drawImage=drawImage;R.draw=originalDraw;for(const bank of Object.keys(R.cache))delete R.cache[bank];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];for(const q of alphaScratchBounded064)q.fill(0);global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});


test('Purrloin509 native MAP1 consumes32 catalog profiles plus genuine Snatchphase1, preserves396 whole-composite base frames, and articulates13 real receivers with original joints',async()=>{
 assert(global.gc,'Dedicated bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const alphaScratchBounded064=[new Uint8Array(192*160),new Uint8Array(192*160)];assert.notEqual(alphaScratchBounded064[0].buffer,alphaScratchBounded064[1].buffer);
 function alphaSliceBounded064(slot,w,h,raw){const count=w*h;assert(Number.isInteger(slot)&&slot>=0&&slot<2);assert(Number.isInteger(count)&&count>0&&count<=192*160);assert.equal(raw.length,count*4);const target=alphaScratchBounded064[slot];target.fill(0);const alpha=target.subarray(0,count);for(let i=0;i<count;i++)alpha[i]=raw[i*4+3];return alpha;}
 // Same current native mask bytes; bounded distinct backing stores, exact ROI length and zeroed old tail.
 {const raw=new Uint8Array([0,0,0,255,0,0,0,128]),a=alphaSliceBounded064(0,2,1,raw),b=alphaSliceBounded064(1,2,1,raw);assert.equal(a.length,2);assert.notEqual(a.buffer,b.buffer);assert.deepEqual(Array.from(a),[255,128]);raw[3]=0;assert.deepEqual(Array.from(alphaSliceBounded064(0,2,1,raw)),[0,128]);assert.deepEqual(Array.from(alphaSliceBounded064(0,1,1,new Uint8Array(4))),[0]);assert.equal(alphaScratchBounded064[0][1],0);assert.throws(()=>alphaSliceBounded064(2,2,1,raw));assert.throws(()=>alphaSliceBounded064(0,1,1,raw));}

 const fixtureBytes=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/purrloin509-native-joints.json')),fixtureText=fixtureBytes.toString('utf8');assert(Buffer.from(fixtureText,'utf8').equals(fixtureBytes),'Strict fixture UTF8 roundtrip');
 assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'f00d991c2522c49e2f8c283a7acf15e8a8d0515979469fca7d836418a02f9b06');const F=JSON.parse(fixtureText);assert.equal(F.profiles.length,33);assert.equal(F.reactions.length,13);assert.equal(F.englishSpeciesName,'Purrloin');
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=raw.toString('utf8');assert(Buffer.from(text,'utf8').equals(raw),'Exact Game/R6 UTF8 roundtrip');const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'),'utf8');assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF Game/R6 source identity');}
 const purrloinHostRoot509=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:purrloinHostRoot509}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-509'});
 const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage,banks={},materialPins={},moving=new Set();let originalCalls=0,rasterDraws=0,paintCalls=[],attackViews=0,reactionViews=0,jointChecks=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');originalCalls++;return ok;};
 ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,a);};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
 const close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}};
 const restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
 const boundedCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const yieldProfile=async()=>{paintCalls=[];await boundedCheckpoint064();};
 function draw(a,side,f=0){
  const view=side==='p1'?'back':'front',v=F.views[view],bank=banks[view];assert.equal(R.cache['509-'+view],bank);const native=Array.from(R.batches(bank.data,0,1));assert.equal(native.length,v.rows.length);
  ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;c.monster(ctx,'Purrloin',96,148,1,side==='p1',f,509,{speciesPose:a});assert.equal(originalCalls,count+1);rasterDraws++;
  assert.equal(paintCalls.length,native.length,'All original native tracks actually paint once');const records=new Map();
  for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.equal(pf[0],1);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
  const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole body source margins');return{rgba,hash:sha(rgba),bounds,records};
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
   const masks=[];for(const r of pair){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);mx.resetTransform();const raw=mx.getImageData(l,t,w,h).data,alpha=alphaSliceBounded064(masks.length,w,h,raw);masks.push(alpha);}
   let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=64&&masks[1][i]>=64){assert(result.rgba[((t+Math.floor(i/w))*192+l+i%w)*4+3]>=64,'Composed raster retains material at actual underlap');overlap++;}
   assert(overlap>0,'ACTUAL_DRAW_NATIVE_MATERIAL_JOINT '+side+'/'+link.name);jointChecks++;
  }
  for(const group of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(group[0]));for(const track of group.slice(1))close(first,restMatrix(result.records.get(track)),'Original509 head+ears,foregroup+overlay and fused body/hindpaw stay rigid');}
  for(const hinge of v.hinges)for(const track of hinge.tracks.slice(1))close(nativePoint(result.records.get(hinge.tracks[0]),hinge.point),nativePoint(result.records.get(track),hinge.point),'ACTUAL509_OPAQUE_HINGE '+hinge.name);
  for(const track of v.fixedTorsoTracks)close(restMatrix(result.records.get(track)),restMatrix(neutral.records.get(track)),'All original fur torso pieces remain fixed');
  for(const toe of v.opaqueToeLandmarks){const current=result.records.get(toe.track),rest=neutral.records.get(toe.track),p=nativePoint(current,toe.point),p0=nativePoint(rest,toe.point);if(toe.joint){const j=nativePoint(current,toe.joint),j0=nativePoint(rest,toe.joint);close([Math.hypot(p[0]-j[0],p[1]-j[1])],[Math.hypot(p0[0]-j0[0],p0[1]-j0[1])],'Actual opaque foretoe rigidly follows whole source foregroup');}else close(p,p0,'Original fused hindpaw remains fixed with torso; no invented hind joint');}

 }

 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}};
 const strip=a=>{const q=plain(a);delete q.nativeTick;delete q.nativeParentMap;delete q.purrloin509Body064;return q;};
 const delegate=p=>p.chapter===true?c.ChapterMoves:p.nativeEffects===true?c.DemoMoves:c.PurrloinMoves;
 const admitted=p=>F.profiles.some(e=>Object.keys(e.profile).length===Object.keys(p).length&&Object.entries(e.profile).every(([k,v])=>Object.hasOwn(p,k)&&p[k]===v));
 let controls=0,controlFrames=0;
 try{
  const primaryBytes=fs.readFileSync(path.join(site,'assets/battle-data.js'));assert.equal(primaryBytes.length,F.primaryMoveDataRAW.bytes);assert.equal(sha(primaryBytes),F.primaryMoveDataRAW.sha256,'Primary native move-name data RAW');
  assert.equal(c.GEN5.species.find(s=>s.id===509).en,'Purrloin');assert.equal(c.GEN5.moves.find(m=>m.id===244).name,F.sentinel244.name);assert.equal(F.sentinel244.name,'Psicamis\u00f9');assert.equal(Buffer.from(F.sentinel244.name,'utf8').toString('hex'),F.sentinel244.UTF8Hex);
  const baseProfile=c.SpeciesMoves.select(509,28);assert(baseProfile&&baseProfile.phase===0);
  for(const [view,v]of Object.entries(F.views)){
   for(const [rel,q]of [[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256,'Original509 asset RAW identity');}
   await R.prepare([{id:509,back:view==='back'}],{gate:false});const bank=R.cache['509-'+view];assert(bank?.ready&&bank.data&&bank.image);assert.equal(bank.data.parent[0].frames[0][0],1);assert.deepEqual(plain(bank.data.maps[1]),v.rows);assert(v.rows.some(r=>r[0]===v.forePawOverlayTrack),'Original14front/16back overlay present');banks[view]=bank;
   const side=view==='back'?'p1':'p2',neutral=draw(c.DemoMoves.sample(baseProfile,0,side,false),side,0);verifyOriginalMaterial(neutral,side);
  }
  for(const entry of F.profiles){
   const p=c.SpeciesMoves.select(509,entry.id,entry.context);assert.deepEqual(plain(p),entry.profile,'Exact genuine provider profile fields, UTF8 names and native context');assert.deepEqual(Object.keys(p).sort(),entry.profileFields.slice().sort());assert.equal(p.name,c.GEN5.moves.find(m=>m.id===p.id).name);assert.equal(entry.keys.length,8);assert.equal(entry.keys[0],0);assert.equal(entry.keys.at(-1),p.frames);assert.equal(p.frames,p.id===374?152:entry.profile.frames);
   if(entry.role==='base-control'){
    assert([10,45].includes(p.id));assert.equal(delegate(p),c.PurrloinMoves);
    for(const side of ['p1','p2']){
     const expected=entry.baseAllFramesBySide[side];assert.equal(expected.length,p.frames+1);
     for(let f=0;f<=p.frames;f++){
      const a=c.SpeciesMoves.sample(p,f,side,false),original=c.PurrloinMoves.sample(p,f,side,false),snapshot=JSON.stringify(a);assert.deepEqual(plain(a),plain(original),'BASE10_45_INTENTIONAL_WHOLE_COMPOSITE_POSE');assert.equal(a.purrloin509Body064,undefined);
      const actual=draw(a,side,f);assert.deepEqual({frame:f,rgbaSHA256:actual.hash,bounds:actual.bounds},expected[f],'BASE10_45_ALL396_RGBA_AND_BOUNDS_UNCHANGED_FROM_REAL_BEFORE');assert.equal(JSON.stringify(a),snapshot);controlFrames++;if(f%32===0){await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');}
     }
     controls++;
    }
    await yieldProfile();continue;
   }
   assert.equal(entry.role,'target');assert(p.id!==10&&p.id!==45);assert.equal(delegate(p),entry.sourceType==='demo'?c.DemoMoves:c.ChapterMoves);
   for(const side of ['p1','p2']){
    const beforeHashes=[],actualHashes=[],poseAdmissions=[];let neutral;
    for(let i=0;i<entry.keys.length;i++){
     const f=entry.keys[i],ps=JSON.stringify(p),before=delegate(p).sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),bs=JSON.stringify(before),as=JSON.stringify(a),base=draw(before,side,f),actual=draw(a,side,f);
     poseAdmissions.push({marker:a.purrloin509Body064,nativeTick:a.nativeTick,nativeParentMap:a.nativeParentMap});assert.deepEqual(strip(a),plain(before),'Exact existing Demo/Chapter numeric/world channels retained');assert.equal(base.hash,entry.beforeBySide[side][i],'Real provider equals qualified BEFORE509 raster');
     if(i===0)neutral=base;joints(actual,neutral,side);beforeHashes.push(base.hash);actualHashes.push(actual.hash);assert.equal(JSON.stringify(before),bs);assert.equal(JSON.stringify(a),as);assert.equal(JSON.stringify(p),ps);
    }
    assert.equal(new Set(beforeHashes).size,1);assert(new Set(actualHashes).size>1,'PURRLOIN509_TARGET_LOCAL_VARIATION_REQUIRED '+entry.id+'/'+entry.variant+'/'+side);for(const q of poseAdmissions){assert.equal(q.marker,true);assert.equal(q.nativeTick,0);assert.equal(q.nativeParentMap,1);}assert.deepEqual(actualHashes,entry.reviewedAfterBySide[side],'Full6merged must retain qualified509 AFTER key rasters');assert.equal(actualHashes[0],beforeHashes[0]);assert.equal(actualHashes.at(-1),beforeHashes.at(-1));attackViews++;
    const peak=c.SpeciesMoves.sample(p,entry.keys[4],side,false),oldMiss=delegate(p).sample(p,entry.keys[4],side,true),miss=c.SpeciesMoves.sample(p,entry.keys[4],side,true);assert.deepEqual(strip(miss),plain(oldMiss),'MISS numeric/world recipe unchanged');
    for(const row of F.views[side==='p1'?'back':'front'].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...peak}),/Purrloin509 attack identity/,'Copied pose cannot acquire WeakSet attack identity');
    const badPoses=[...['head','tail','feet','arms','dir'].map(k=>({[k]:NaN})),{purrloin509Body064:null},{purrloin509Body064:false},{species:508},{graphic:508},{nativeTick:1},{nativeParentMap:0},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{dir:0}];
    for(const patch of badPoses){const owned=c.SpeciesMoves.sample(p,entry.keys[4],side,false);Object.assign(owned,patch);
     if(patch.species===508){
      // The already installed Training wrapper owns508 before previousPart.
      // Compare a real selected/sampled supplier pose with identical consumed
      // channels and lookup identity, without granting it the509 attack marker.
      const actualSupplierProfile=c.SpeciesMoves.select(508,33);assert(actualSupplierProfile&&actualSupplierProfile.species===508);const supplierPose=c.SpeciesMoves.sample(actualSupplierProfile,entry.keys[4],side,false);assert.equal(supplierPose.species,508);assert.equal(supplierPose.purrloin509Body064,undefined);
      const clean={...supplierPose,...owned};delete clean.purrloin509Body064;if(Object.hasOwn(owned,'graphic'))clean.graphic=owned.graphic;else delete clean.graphic;assert.equal(Object.hasOwn(clean,'graphic'),Object.hasOwn(owned,'graphic'),'Reference preserves graphic property presence');assert.equal(clean.graphic||clean.species,owned.graphic||owned.species,'Exact same effective foreign source-bank lookup');assert.equal(clean.species,508);assert.equal(clean.purrloin509Body064,undefined);for(const k of ['head','tail','feet','arms','lean','dir','graphic'])assert.equal(clean[k],owned[k],'Same exact foreign supplier channels/lookup identity');
      const foreignMap=c.TrainingMoves.partMaps[508][side==='p1'?'back':'front'];assert(foreignMap);let mappedForeign=0;
      for(const row of F.views[side==='p1'?'back':'front'].rows){const actual=c.SpeciesMoves.part(row[0],side==='p1',owned),reference=c.SpeciesMoves.part(row[0],side==='p1',clean),role=Object.keys(foreignMap).find(k=>foreignMap[k].includes(row[0]));assert.deepEqual(plain(actual),plain(reference),'Exact installed508 provider delegation '+JSON.stringify(patch)+'/'+side+'/track'+row[0]);if(role){assert(actual&&Number.isFinite(actual.rotation),'Mapped original508 part remains admitted');mappedForeign++;}else assert.equal(actual,null,'Training508 declines an unmapped native track before509');}
      assert(mappedForeign>0,'Include a genuinely mapped nonnull508 part; no universal null oracle');
     }else for(const row of F.views[side==='p1'?'back':'front'].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',owned),/Purrloin509/,'Owned509 attack rejects changed identity/native override/consumed channel '+JSON.stringify(patch)+'/'+side+'/track'+row[0]);
    }
    assert.throws(()=>c.SpeciesMoves.part(9999,side==='p1',peak),/Purrloin509 original NANR/);
   }
   for(const field of entry.profileFields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},a=c.SpeciesMoves.sample(bad,57,'p1',false);
    if(admitted(bad)){assert.equal(p.id,289);assert.equal(field,'phase');assert.equal(a.purrloin509Body064,true,'The other genuine Snatch phase is legitimate');}else assert.equal(a?.purrloin509Body064,undefined,'All actual provider fields remain strict admission boundaries '+field);
   }
   for(const patch of [{foreign:true},{graphic:508},{nativeTick:1},{name:p.name+'-foreign'}])assert.equal(c.SpeciesMoves.sample({...p,...patch},57,'p1',false)?.purrloin509Body064,undefined);await yieldProfile();
  }
  assert.equal(controls,4);assert.equal(controlFrames,396);assert.equal(attackViews,62);
  for(const side of ['p1','p2']){
   const p0=c.SpeciesMoves.select(509,289,{phase:0}),p1=c.SpeciesMoves.select(509,289,{phase:1});assert.equal(p0.phase,0);assert.equal(p1.phase,1);
   for(const f of F.snatchKeys){const a=c.SpeciesMoves.sample(p0,f,side,false),b=c.SpeciesMoves.sample(p1,f,side,false);assert.deepEqual(plain(a),plain(b),'Native Demo watch ignores phase; no fabricated second local gesture');}
  }
  for(const [species,id]of [[495,15],[501,55]]){const p=c.SpeciesMoves.select(species,id);for(const side of ['p1','p2'])for(const f of [0,57,p.frames]){const a=c.SpeciesMoves.sample(p,f,side,false);assert.equal(a.purrloin509Body064,undefined);const fake={...a,species:509,graphic:509,purrloin509Body064:true,nativeTick:0,nativeParentMap:1};assert.throws(()=>c.SpeciesMoves.part(0,side==='p1',fake),/Purrloin509 attack identity/);}}
  for(const [view,v]of Object.entries(F.views)){
   const side=view==='back'?'p1':'p2',bank=banks[view],track=v.rows[0][0],pose=c.SpeciesMoves.sample(baseProfile,57,side,false),cell=bank.data.animations[track].frames[0][0],image=bank.data.cells[cell][0][4];
   const mutations=[[bank,'pending',true],[bank,'image',{width:1,height:1}],[bank.data.parent[0].frames[0],0,0],[bank.data.maps[1][0],1,bank.data.maps[1][0][1]+1],[bank.data.animations[track].frames[0],0,cell+1],[bank.data.cells[cell][0],0,bank.data.cells[cell][0][0]+1],[bank.data.images[image],0,bank.data.images[image][0]+1]];
   for(const [object,key,value]of mutations){const held=object[key];object[key]=value;try{assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',pose),/Purrloin509 original/,'Changed actual prepared bank rejected');}finally{object[key]=held;}}
  }
  const kinds=new Set();
  for(const q of F.reactions){
   const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id);assert(p);assert.deepEqual({category:native.category,target:native.target},q.nativeMove);const nativeSnapshot=JSON.stringify(native),profileSnapshot=JSON.stringify(p),ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*q.duration)))];assert.equal(ages.length,8);
   for(const side of ['p1','p2']){
    if(q.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(q.kind,'release');}
    const reference=draw(c.DemoMoves.sample(baseProfile,0,side,false),side,0),hashes=[];let peak;
    for(const age of ages){
     assert.equal(c.BattleReactions.sample(p,p.impact+age,side,509,true),null);const a=c.BattleReactions.sample(p,p.impact+age,side,509,false);assert(a&&a.reaction===true,'Real BR.sample receiver '+q.kind);assert.equal(a.species,509);assert.equal(a.graphic,509);assert.equal(a.kind,q.kind);assert.deepEqual(Object.keys(a).sort(),F.reactionKeys.slice().sort(),'Public BR26 contract, no attack identity claim');for(const key of F.reactionNumbers)assert(Number.isFinite(a[key]),'All24 real BR numeric fields finite '+key);for(const key of ['purrloin509Body064','nativeTick','nativeParentMap','nativeCells'])assert.equal(a[key],undefined);
     const snapshot=JSON.stringify(a),world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=draw(a,side,p.impact+age);joints(actual,reference,side);hashes.push(actual.hash);assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;
    }
    assert(new Set(hashes).size>1,'PURRLOIN509_REAL_RECEIVER_MUST_ARTICULATE '+q.kind+'/'+side);assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);reactionViews++;kinds.add(q.kind);
    assert.equal(c.BattleReactions.sample(p,p.impact-1,side,509,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,509,false),null);
    const optional={...peak,nativeTick:0,nativeParentMap:1};for(const row of F.views[side==='p1'?'back':'front'].rows)assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',optional)),plain(c.SpeciesMoves.part(row[0],side==='p1',peak)),'Legitimate BR default tick0/map1 retains original material');
    for(const patch of [...F.reactionNumbers.filter(k=>k!=='species'&&k!=='graphic').map(k=>({[k]:NaN})),{dir:0},{t:2},{kind:'foreign'},{arms:undefined},{foreign:true}])for(const row of F.views[side==='p1'?'back':'front'].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...peak,...patch}),/Purrloin509 public BR26/,'Claimed509 receiver with invalid BR26 contract must throw');
    for(const patch of [{reaction:false},{graphic:508},{nativeTick:1},{nativeParentMap:0},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}}])for(const row of F.views[side==='p1'?'back':'front'].rows){const declined={...peak,...patch};assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',declined)),plain(c.PurrloinMoves.part(row[0],side==='p1',declined)),'Declined509 default context retains exact original Purrloin delegate');}
    for(const row of F.views[side==='p1'?'back':'front'].rows){const foreign={...peak,species:506};assert.deepEqual(plain(c.SpeciesMoves.part(row[0],side==='p1',foreign)),plain(c.LillipupMoves.part(row[0],side==='p1',foreign)),'Foreign506 retains actual Lillipup part delegate, including valid nonnull foot');assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...peak,purrloin509Body064:true,nativeTick:0,nativeParentMap:1}),/Purrloin509 attack identity/,'Reaction cannot forge attack WeakSet identity');}
   }await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(504,117,context);assert.equal(p.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,509,false),null,'Actual native Bide prepare/store have no receiver');}
  const self=c.SpeciesMoves.select(509,417);assert.equal(self.target,'self');for(const side of ['p1','p2'])for(const age of [0,2,7,11,17,23,31,38])assert.equal(c.BattleReactions.sample(self,self.impact+age,side,509,false),null,'Actual self move has no recipient');
  for(const [view,v]of Object.entries(F.views))for(const track of v.movingTracks)assert(moving.has((view==='back'?'p1':'p2')+'/'+track),'Each separable head/ear/forelimb/overlay/tail group consumes channels somewhere; fused body/hindpaw fixed');
  assert.equal(reactionViews,26);assert.equal(kinds.size,13);assert.equal(rasterDraws,F.expectedAddedDraws);assert.equal(originalCalls,rasterDraws);assert.equal(jointChecks,F.expectedNativeUnderlapChecks);
 }finally{ctx.drawImage=drawImage;R.draw=originalDraw;for(const bank of Object.keys(R.cache))delete R.cache[bank];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];for(const q of alphaScratchBounded064)q.fill(0);global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

test('Pansage511 Pansear513 Panpour515 original material consumes96 exact profiles and13 real BR kinds while preserving native317 and optional graphic identity',async()=>{
 assert(global.gc,'Original bounded owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const alphaScratchBounded064=[new Uint8Array(192*160),new Uint8Array(192*160)];assert.notEqual(alphaScratchBounded064[0].buffer,alphaScratchBounded064[1].buffer);
 function alphaSliceBounded064(slot,w,h,raw){const count=w*h;assert(Number.isInteger(slot)&&slot>=0&&slot<2);assert(Number.isInteger(count)&&count>0&&count<=192*160);assert.equal(raw.length,count*4);const target=alphaScratchBounded064[slot];target.fill(0);const alpha=target.subarray(0,count);for(let i=0;i<count;i++)alpha[i]=raw[i*4+3];return alpha;}
 // Same current native mask bytes; bounded distinct backing stores, exact ROI length and zeroed old tail.
 {const raw=new Uint8Array([0,0,0,255,0,0,0,128]),a=alphaSliceBounded064(0,2,1,raw),b=alphaSliceBounded064(1,2,1,raw);assert.equal(a.length,2);assert.notEqual(a.buffer,b.buffer);assert.deepEqual(Array.from(a),[255,128]);raw[3]=0;assert.deepEqual(Array.from(alphaSliceBounded064(0,2,1,raw)),[0,128]);assert.deepEqual(Array.from(alphaSliceBounded064(0,1,1,new Uint8Array(4))),[0]);assert.equal(alphaScratchBounded064[0][1],0);assert.throws(()=>alphaSliceBounded064(2,2,1,raw));assert.throws(()=>alphaSliceBounded064(0,1,1,raw));}

 const fixtureRaw=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/monkey511513515-native-joints.json')),fixtureText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(fixtureRaw);assert(Buffer.from(fixtureText,'utf8').equals(fixtureRaw));assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'fa42ab31f79873053f2a1e79fef3671609d289844055e3b83674a9276b19b8d8');const F=JSON.parse(fixtureText);
 assert.equal(F.profiles.length,96);assert.deepEqual(F.profiles.map(q=>q.catalogIndex),Array.from({length:96},(_,i)=>373+i));assert.equal(F.reactions.length,13);assert.equal(F.species.length,3);
 for(const [name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(text,'utf8').equals(raw));const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'));assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF Game/R6 identity');}
 const monkeyNativeHostRoot064=sourceRoot;
 const speciesRaw=fs.readFileSync(path.join(monkeyNativeHostRoot064,'species-moves.js')),speciesText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(speciesRaw);assert(Buffer.from(speciesText,'utf8').equals(speciesRaw));const speciesLF=speciesText.replace(/\r\n/g,'\n');for(const q of F.protected317){const witness=Buffer.from(q.RAWsource,'utf8'),lf=q.RAWsource.replace(/\r\n/g,'\n');assert.equal(witness.length,q.bytes);assert.equal(sha(witness),q.RAWsha256);assert.equal(Buffer.byteLength(lf),q.canonicalLF.bytes);assert.equal(sha(lf),q.canonicalLF.sha256);assert.equal(speciesLF.split(lf).length-1,1,'Original317 source branch remains unique under LF/CRLF metadata equivalence');}
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:monkeyNativeHostRoot064}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const metadata=file=>{const b=fs.readFileSync(file),s=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);assert(Buffer.from(s,'utf8').equals(b));return JSON.parse(s);},verify=(file,q)=>{const b=fs.readFileSync(file);assert.equal(b.length,q.bytes,file);assert.equal(sha(b),q.sha256,file);return b;};
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 const assetPins=new Map(F.species.flatMap(t=>Object.values(t.views).flatMap(v=>[['assets/animated/'+t.species+'-'+v.view+'.json',v.JSON],['assets/animated/'+t.species+'-'+v.view+'.png',v.PNG]])));
 c.RuntimeAssets={json:async rel=>{const q=assetPins.get(rel);assert(q);verify(path.join(site,rel),q);return metadata(path.join(site,rel));},image:async rel=>{const q=assetPins.get(rel);assert(q);const im=await C.loadImage(verify(path.join(site,rel),q));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'actual-canonical-R6-monkeys'});const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent source fallback');};vm.runInContext(monster,c);
 assert.equal(c.GEN5.moves.find(m=>m.id===244).name,'Psicamis\u00f9');assert.equal(F.sentinel244.UTF8Hex,'50736963616d6973c3b9');for(const q of F.profiles)assert.equal(c.GEN5.moves.find(m=>m.id===q.id).name,q.profile.name,'Exact primary UTF8 name '+q.catalogIndex);
 const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,originalPaint=ctx.drawImage,neutralByView=new Map(),moving=new Set();let drawn=0,paintCalls=[],total=0,jointChecks=0,attackDraws=0,reactionDraws=0,neutralReferences=0,profileViews=0,reactionViews=0,protected317Keys=0,optionalGraphicChecks=0,methodScopeRejections=0,profileDeclines=0;
 R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');drawn++;return ok;};ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return originalPaint.apply(this,a);};
 const layouts={p1:{height:180,w:1000,h:650},p2:{height:150,w:1000,h:650}},keysFor=n=>[...new Set(F.fractions.map(t=>Math.round(t*n)))];
 const boundedCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const checkpoint=async()=>{paintCalls=[];await boundedCheckpoint064();};
 const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];},nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]);
function close(a,b,label){assert.equal(a.length,b.length);for(let i=0;i<a.length;i++){const valid=Math.abs(a[i]-b[i])<1e-4;if(!valid)assert(valid,label+' '+JSON.stringify({a,b}));}}
 function capture(t,v,side,pose,f){const bank=R.cache[t.species+'-'+(side==='p1'?'back':'front')];assert(bank?.ready);const batches=Array.from(R.batches(bank.data,0,0));ctx.clearRect(0,0,192,160);paintCalls=[];const count=drawn;c.monster(ctx,t.name,96,148,1,side==='p1',f,t.species,{speciesPose:pose});assert.equal(drawn,count+1);assert.equal(paintCalls.length,batches.length);assert.equal(batches.length,v.rows.length);const records=new Map();for(let i=0;i<batches.length;i++){const {r,pf,f:child}=batches[i][0];assert.equal(pf[0],0);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[i],row:Array.from(r)});}const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Whole local body margins '+JSON.stringify({id:t.species,side,frame:f}));total++;return{rgba,hash:sha(rgba),bounds,records};}
 function originalMaterial(result,v){for(const link of v.links)for(const p of link.opaquePixelWitnesses)for(const [track,expected]of [[p.movingTrack,p.movingRGBA],[p.parentTrack,p.parentRGBA]]){const r=result.records.get(track),x=p.point[0]-r.row[1]-r.left,y=p.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);assert.deepEqual(Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data),expected,'Original CEL/OAM RGBA at material interface');}}
 function joints(result,neutral,v,label){
  for(const [track,r]of result.records){const n=neutral.records.get(track);assert.equal(r.bitmap,n.bitmap);assert.equal(r.left,n.left);assert.equal(r.top,n.top);}
  const first=restMatrix(result.records.get(v.headRigidGroup[0]));for(const track of v.headRigidGroup.slice(1))close(first,restMatrix(result.records.get(track)),label+' whole head/ears/face/crown CTM');for(const track of v.fixed)close(restMatrix(result.records.get(track)),restMatrix(neutral.records.get(track)),label+' original torso/pelvis/tiny distal pieces fixed');
  const evidence=[];for(const link of v.links){const moving=Array.from(result.records).filter(([track])=>link.movingTracks.includes(track)).map(([,r])=>r),parent=[result.records.get(link.parentTrack)];for(const r of moving)close(nativePoint(r,link.pivot),nativePoint(parent[0],link.pivot),label+' source material pivot '+link.name);const all=moving.concat(parent),corners=all.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),top=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-top;assert(w>0&&h>0);const masks=[];for(const group of [moving,parent]){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;for(const r of group){mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);}mx.resetTransform();const raw=mx.getImageData(l,top,w,h).data,alpha=alphaSliceBounded064(masks.length,w,h,raw);masks.push(alpha);}let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=128&&masks[1][i]>=128){assert(result.rgba[((top+Math.floor(i/w))*192+l+i%w)*4+3]>=128,label+' composed material retained');overlap++;}assert(overlap>0,label+' MATERIAL_UNDERLAP '+link.name);jointChecks++;evidence.push({name:link.name,overlap,pivot:link.pivot});}return evidence;
 }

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
  for(const patch of [{species:506},{graphic:null},{graphic:999},{graphic:String(t.species)},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{reaction:true}]){const branded=c.SpeciesMoves.sample(p,57,side,false);Object.assign(branded,patch);for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',branded),/owned attack identity\/native scope invalid/,'Exact still-branded scope rejection '+label+'/'+row[0]+'/'+JSON.stringify(patch));}
  const foreign={...a,species:508,graphic:508},clean={...foreign};delete clean[t.marker];const foreignMap=c.TrainingMoves.partMaps[508][side==='p1'?'back':'front'];assert(foreignMap);for(const row of v.rows){const actual=c.SpeciesMoves.part(row[0],side==='p1',foreign),reference=c.SpeciesMoves.part(row[0],side==='p1',clean),role=Object.keys(foreignMap).find(k=>foreignMap[k].includes(row[0]));assert.deepEqual(plain(actual),plain(reference),'Exact installed foreign508 provider precedes new local marker '+label+'/'+row[0]);if(role)assert(actual&&Number.isFinite(actual.rotation));else assert.equal(actual,null);}
  for(const field of Object.keys(p)){
   const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},expected=outcome(()=>bad.chapter?c.ChapterMoves.sample(bad,57,side,false):c.DemoMoves.sample(bad,57,side,false)),actual=outcome(()=>c.SpeciesMoves.sample(bad,57,side,false));
   assert.deepEqual(actual,expected,'Exact existing supplier delegation '+label+'/'+field);if(actual.value)assert.equal(actual.value[t.marker],undefined);profileDeclines++;
  }
 }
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
   const profiles=F.profiles.filter(q=>q.species===t.species);assert.equal(profiles.length,t.species===511?30:33);assert.equal(profiles.filter(q=>q.id===317).length,1);assert.equal(profiles.filter(q=>q.fallbackOnly).length,1);
   for(const side of ['p1','p2']){
    const v=t.views[side==='p1'?'back':'front'];await R.prepare([{id:t.species,back:side==='p1'}],{gate:false});const p=c.SpeciesMoves.select(t.species,profiles[0].id),neutral=capture(t,v,side,c.ChapterMoves.sample(p,0,side,false),0);neutralReferences++;originalMaterial(neutral,v);neutralByView.set(t.species+'/'+side,neutral);
    for(const q of profiles){
     const p=c.SpeciesMoves.select(q.species,q.id),profileSnapshot=JSON.stringify(p),keys=keysFor(p.frames),hashes=[],ownedMarkers=[];assert.deepEqual(plain(p),q.profile);assert.equal(keys.length,8);let peak;
     for(const frame of keys){
      const a=c.SpeciesMoves.sample(p,frame,side,false),poseSnapshot=JSON.stringify(a),actual=capture(t,v,side,a,frame),label=JSON.stringify({species:t.species,id:p.id,kind:p.kind,side,frame});attackDraws++;hashes.push(actual.hash);
      if(q.protected317){const old=F.prior317.find(x=>x.species===t.species&&x.side===side);assert.deepEqual(plain(p),old.profile);assert.equal(actual.hash,old.rgbaSHA256[frame],'Original317 raster unchanged '+label);assert.equal(a[t.marker],undefined);protected317Keys++;}
      else{const original=plain(c.ChapterMoves.sample(p,frame,side,false)),stripped=plain(a);ownedMarkers.push(a[t.marker]===true);delete stripped[t.marker];delete stripped.nativeTick;delete stripped.nativeParentMap;assert.deepEqual(stripped,original,'All original numeric/world recipe values unchanged '+label);geometry(actual,neutral,t,v,side,label);}
      assert.equal(JSON.stringify(a),poseSnapshot,'Draw cannot mutate supplied pose '+label);assert.equal(JSON.stringify(p),profileSnapshot,'Profile immutable '+label);if(frame>0&&frame<p.frames)peak=a;
     }
     assert.equal(hashes[0],neutral.hash);assert.equal(hashes.at(-1),neutral.hash);assert(new Set(hashes).size>1,'MONKEY_LOCAL_BODY_MUST_ARTICULATE '+JSON.stringify({species:t.species,id:p.id,side}));if(!q.protected317){assert.deepEqual(ownedMarkers,Array(8).fill(true),'All8 exact new attack poses are owned');ownAttackScope(t,p,side,v,peak);}if(q===profiles[0]){samplerScope(t,p,side,v);badBanks(t,p,side,v);}profileViews++;await checkpoint();
    }
    const kinds=new Set();
    for(const q of F.reactions){
     const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id),profileSnapshot=JSON.stringify(p),nativeSnapshot=JSON.stringify(native),ages=keysFor(q.duration),hashes=[];assert.deepEqual({category:native.category,target:native.target},q.nativeMove);assert.equal(ages.length,8);if(q.id===117){assert.equal(native.target,7);assert.equal(p.phase,1);assert.equal(p.target,'foe');}
     const zero=c.BattleReactions.sample(p,p.impact,side,t.species,false);assert(zero);const reference=capture(t,v,side,zero,p.impact);reactionDraws++;geometry(reference,neutral,t,v,side,JSON.stringify({species:t.species,side,kind:q.kind,age:'reference0'}));assert.equal(reference.hash,neutral.hash);let peak;
     for(const age of ages){
      const a=c.BattleReactions.sample(p,p.impact+age,side,t.species,false),poseSnapshot=JSON.stringify(a);assert(a);assert.equal(a.reaction,true);assert.equal(a.kind,q.kind);assert.equal(a.species,t.species);assert.equal(a.graphic,t.species);assert.equal(a[t.marker],undefined);const world=JSON.stringify(c.BattleReactions.pose(a,layouts,side)),actual=capture(t,v,side,a,p.impact+age);reactionDraws++;geometry(actual,neutral,t,v,side,JSON.stringify({species:t.species,side,kind:q.kind,age}));hashes.push(actual.hash);assert.equal(JSON.stringify(a),poseSnapshot);assert.equal(JSON.stringify(c.BattleReactions.pose(a,layouts,side)),world);assert.equal(JSON.stringify(p),profileSnapshot);assert.equal(JSON.stringify(native),nativeSnapshot);if(age>0&&age<q.duration)peak=a;
     }
     assert(new Set(hashes).size>1,'MONKEY_REAL_RECEIVER_MUST_ARTICULATE '+JSON.stringify({species:t.species,side,kind:q.kind}));assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);assert.equal(c.BattleReactions.sample(p,p.impact-1,side,t.species,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,t.species,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+12,side,t.species,true),null);receiverScope(t,side,v,peak,q.kind);kinds.add(q.kind);reactionViews++;await checkpoint();
    }
    assert.equal(kinds.size,13);
    for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(504,117,context);assert.equal(p.target,'self');for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,t.species,false),null,'Native Bide prepare/store have no receiver');}
    const self=c.SpeciesMoves.select(t.species,526);assert.equal(self.target,'self');for(const age of [0,2,7,11,17,23,31,38])assert.equal(c.BattleReactions.sample(self,self.impact+age,side,t.species,false),null,'Native self move has no receiver');await checkpoint();
   }
  }
  for(const t of F.species)for(const [view,v]of Object.entries(t.views))for(const group of Object.values(v.roles))for(const track of group)assert(moving.has(t.species+'/'+(view==='back'?'p1':'p2')+'/'+track),'Each supplied original material group actually moves somewhere '+t.species+'/'+view+'/'+track);
  assert.equal(profileViews,192);assert.equal(reactionViews,78);assert.equal(neutralReferences,6);assert.equal(attackDraws,1536);assert.equal(reactionDraws,702);assert.equal(protected317Keys,48);assert.equal(jointChecks,8760);assert.equal(optionalGraphicChecks,30);assert.equal(methodScopeRejections,12);assert(profileDeclines>2000);assert.equal(total,2244);assert.equal(drawn,total);
 }finally{ctx.drawImage=originalPaint;R.draw=originalDraw;for(const k of Object.keys(R.cache))delete R.cache[k];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];for(const q of alphaScratchBounded064)q.fill(0);neutralByView.clear();global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

test('Blitzle522 Boldore525 Woobat527 source MAP0:82 catalogue profiles, six full-frame rock gestures and13 real BR classes; native527 clock remains open; real alert/distracted material and intimidated world crouch',async()=>{
 assert(global.gc,'Original bounded body owner requires expose-gc');global.gc();await new Promise(setImmediate);
 const alphaScratchBounded064=[new Uint8Array(192*160),new Uint8Array(192*160)];assert.notEqual(alphaScratchBounded064[0].buffer,alphaScratchBounded064[1].buffer);
 function alphaSliceBounded064(slot,w,h,raw){const count=w*h;assert(Number.isInteger(slot)&&slot>=0&&slot<2);assert(Number.isInteger(count)&&count>0&&count<=192*160);assert.equal(raw.length,count*4);const target=alphaScratchBounded064[slot];target.fill(0);const alpha=target.subarray(0,count);for(let i=0;i<count;i++)alpha[i]=raw[i*4+3];return alpha;}
 // Same current native mask bytes; bounded distinct backing stores, exact ROI length and zeroed old tail.
 {const raw=new Uint8Array([0,0,0,255,0,0,0,128]),a=alphaSliceBounded064(0,2,1,raw),b=alphaSliceBounded064(1,2,1,raw);assert.equal(a.length,2);assert.notEqual(a.buffer,b.buffer);assert.deepEqual(Array.from(a),[255,128]);raw[3]=0;assert.deepEqual(Array.from(alphaSliceBounded064(0,2,1,raw)),[0,128]);assert.deepEqual(Array.from(alphaSliceBounded064(0,1,1,new Uint8Array(4))),[0]);assert.equal(alphaScratchBounded064[0][1],0);assert.throws(()=>alphaSliceBounded064(2,2,1,raw));assert.throws(()=>alphaSliceBounded064(0,1,1,raw));}

 const fixtureBytes=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/trio522525527-native-joints.json')),fixtureText=fixtureBytes.toString('utf8');assert(Buffer.from(fixtureText,'utf8').equals(fixtureBytes));assert.equal(sha(fixtureText.replace(/\r\n/g,'\n')),'f1af9dac8c2c3163ca3893a6c3d067a7532de03e69c8c2e18c15486916bf9108');const F=JSON.parse(fixtureText);
 assert.equal(F.profiles.length,82);assert.equal(F.profiles.filter(q=>q.fallbackOnly).length,3);assert.equal(F.reactions.length,13);assert.equal(F.protectedFlightContexts.length,2);
 for(const[name,q]of Object.entries(F.sourceCanonicalLF)){const raw=fs.readFileSync(path.join(sourceRoot,name)),text=raw.toString('utf8');assert(Buffer.from(text).equals(raw));const lf=Buffer.from(name==='pokemon-anim.js'?require('./helpers/native-r6-source-comparator064.cjs').comparison(text,q):name==='game.js'?require(process.env.SOFFIOLIEVE_GAME_SOURCE_COMPARATOR||'./helpers/native-game-source-comparator064.cjs').comparison(text,q):text.replace(/\r\n/g,'\n'));assert.equal(lf.length,q.bytes);assert.equal(sha(lf),q.sha256,'CanonicalLF real Game/R6');}
 const trioHostRoot522525527=sourceRoot;
 const c=require(path.join(repo,'tests/helpers/finale-moves-host.cjs')).setup({withoutEmboar:true,sourceRoot:trioHostRoot522525527}),owned=new Set(),plain=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);owned.add(a);return a;};c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 vm.runInContext(require('./helpers/native-r6-source-comparator064.cjs').readActual(path.join(sourceRoot,'pokemon-anim.js')),c,{filename:'canonical-original-R6-trio-unit'});const monster=fs.readFileSync(path.join(sourceRoot,'game.js'),'utf8').split(/\r?\n/).find(s=>s.startsWith('function monster('));assert(monster);c.battleImages={};c.performance={now:()=>0};c.Image=function(){throw Error('No silent static fallback');};vm.runInContext(monster,c);
const R=c.ROM_SPRITE_ANIM,work=canvas(192,160),ctx=work.getContext('2d'),material=canvas(192,160),mx=material.getContext('2d'),originalDraw=R.draw,drawImage=ctx.drawImage,banks={},materialPins={};let originalCalls=0,rasterDraws=0,paintCalls=[],jointChecks=0;
R.draw=function(...a){const ok=originalDraw.apply(this,a);assert.equal(ok,true,'Actual original R6 draw');originalCalls++;return ok;};ctx.drawImage=function(...a){const m=this.getTransform();paintCalls.push({bitmap:a[0],left:a[1],top:a[2],matrix:[m.a,m.b,m.c,m.d,m.e,m.f]});return drawImage.apply(this,a);};
const point=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],nativePoint=(r,p)=>point(r.matrix,[p[0]-r.row[1],p[1]-r.row[2]]),close=(a,b,message)=>{assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){const valid=Math.abs(a[n]-b[n])<1e-4;if(!valid)assert(valid,message+' '+JSON.stringify({a,b}));}},restMatrix=r=>{const m=r.matrix,x=r.row[1],y=r.row[2];return[m[0],m[1],m[2],m[3],m[4]-m[0]*x-m[2]*y,m[5]-m[1]*x-m[3]*y];};
const strip=a=>{const q=plain(a);for(const k of ['nativeTick','nativeParentMap','blitzle522Body064','boldore525Body064','woobat527Body064'])delete q[k];return q;};
function draw(a,sid,side,f=0){
 const view=side==='p1'?'back':'front',key=sid+'-'+view,v=F.views[key],bank=banks[key];assert.equal(R.cache[key],bank);const native=Array.from(R.batches(bank.data,0,0));assert.equal(native.length,v.rows.length);ctx.clearRect(0,0,192,160);paintCalls=[];const count=originalCalls;c.monster(ctx,F.names[sid],96,148,1,side==='p1',f,sid,{speciesPose:a});assert.equal(originalCalls,count+1);rasterDraws++;assert.equal(paintCalls.length,native.length);const records=new Map();
 for(let n=0;n<native.length;n++){const {r,pf,f:child}=native[n][0];assert.equal(pf[0],0);assert.deepEqual(Array.from(pf.slice(2)),[0,4096,4096,0,0]);assert.deepEqual(Array.from(child.slice(2)),[0,4096,4096,0,0]);assert(!records.has(r[0]));records.set(r[0],{...paintCalls[n],row:Array.from(r)});}
 const rgba=ctx.getImageData(0,0,192,160).data,bounds=Array.from(R.alphaBounds(rgba,192,160)||[]);assert.equal(bounds.length,4);assert(bounds[0]>0&&bounds[1]>0&&bounds[2]<192&&bounds[3]<160,'Original192x160 full-body margins '+sid+'/'+side+'/'+f);return{rgba,hash:sha(rgba),bounds,records};
}
function verifyMaterial(result,sid,side){
 const key=sid+'-'+(side==='p1'?'back':'front'),v=F.views[key];materialPins[key]=new Map();for(const[track,r]of result.records)materialPins[key].set(track,{bitmap:r.bitmap,left:r.left,top:r.top});
 for(const link of v.links)for(const q of link.originalOpaquePixels)for(const track of link.tracks){const r=result.records.get(track),x=q.point[0]-r.row[1]-r.left,y=q.point[1]-r.row[2]-r.top;assert(Number.isInteger(x)&&Number.isInteger(y));assert(x>=0&&y>=0&&x<r.bitmap.width&&y<r.bitmap.height);const rgba=Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data);assert.deepEqual(rgba,q.rgba[String(track)],'Actual immutable source material');assert(rgba[3]>=64);}
 for(const toe of v.opaqueToeLandmarks||[]){const r=result.records.get(toe.track),x=toe.sourcePixel[0]-r.row[1]-r.left,y=toe.sourcePixel[1]-r.row[2]-r.top;assert.deepEqual(Array.from(r.bitmap.getContext('2d').getImageData(x,y,1,1).data),toe.RGBA,'Actual original whole-limb toe material');}
}
function joints(result,neutral,sid,side){
 const key=sid+'-'+(side==='p1'?'back':'front'),v=F.views[key];for(const[track,r]of result.records){const held=materialPins[key].get(track);assert.equal(r.bitmap,held.bitmap);assert.equal(r.left,held.left);assert.equal(r.top,held.top);}
 for(const link of v.links){const pair=link.tracks.map(t=>result.records.get(t)),corners=pair.flatMap(r=>[[r.left,r.top],[r.left+r.bitmap.width,r.top],[r.left,r.top+r.bitmap.height],[r.left+r.bitmap.width,r.top+r.bitmap.height]].map(p=>point(r.matrix,p)));const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[0])))),t=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1])))),rr=Math.min(192,Math.ceil(Math.max(...corners.map(p=>p[0])))),bb=Math.min(160,Math.ceil(Math.max(...corners.map(p=>p[1])))),w=rr-l,h=bb-t;assert(w>0&&h>0);const masks=[];
  for(const r of pair){mx.resetTransform();mx.clearRect(0,0,192,160);mx.imageSmoothingEnabled=false;mx.setTransform(...r.matrix);mx.drawImage(r.bitmap,r.left,r.top);mx.resetTransform();const raw=mx.getImageData(l,t,w,h).data,alpha=alphaSliceBounded064(masks.length,w,h,raw);masks.push(alpha);}
  let overlap=0;for(let i=0;i<w*h;i++)if(masks[0][i]>=64&&masks[1][i]>=64){assert(result.rgba[((t+Math.floor(i/w))*192+l+i%w)*4+3]>=64);overlap++;}assert(overlap>0,'ACTUAL_DRAW_OPAQUE_SOURCE_JOINT '+key+'/'+link.name);jointChecks++;
 }
 for(const g of v.sameRestMatrixGroups){const first=restMatrix(result.records.get(g[0]));for(const track of g.slice(1))close(first,restMatrix(result.records.get(track)),'Whole source group remains rigid '+key);}
 for(const track of v.fixedTracks)close(restMatrix(result.records.get(track)),restMatrix(neutral.records.get(track)),'Retained original core/support material fixed '+key);
 for(const hinge of v.hinges)close(nativePoint(result.records.get(hinge.tracks[0]),hinge.point),nativePoint(result.records.get(hinge.tracks[1]),hinge.point),'Actual opaque material pivot '+key+'/'+hinge.name);
 let materialSupport=null;
 if(v.supportingLimbTracks){const restTracks=v.supportingLimbTracks.filter(t=>{const a=restMatrix(result.records.get(t)),b=restMatrix(neutral.records.get(t));return a.every((n,i)=>Math.abs(n-b[i])<1e-4);});assert(restTracks.length>=1,'At least one original525 whole-limb material stays at source rest everyframe; not world-ground lock');const feet=[];
  for(const toe of v.opaqueToeLandmarks){const r=result.records.get(toe.track),r0=neutral.records.get(toe.track),p=nativePoint(r,toe.point),j=nativePoint(r,toe.joint),p0=nativePoint(r0,toe.point),j0=nativePoint(r0,toe.joint);close([Math.hypot(p[0]-j[0],p[1]-j[1])],[Math.hypot(p0[0]-j0[0],p0[1]-j0[1])],'Whole rock limb retains its actual toe-to-source-joint distance');feet.push({track:toe.track,sourceRasterToe:p,sourceRasterJoint:j,atSourceMaterialRest:restTracks.includes(toe.track)});}
  materialSupport={restTracks,feet,scope:'MATERIAL_SOURCE_JOINT_ONLY_NOT_WORLD_GROUND_LOCK'};
 }
 return materialSupport;
}

 const layouts={p1:{x:200,y:550,height:180,w:1000,h:650},p2:{x:750,y:420,height:150,w:1000,h:650}},neutrals={},markers={522:'blitzle522Body064',525:'boldore525Body064',527:'woobat527Body064'},moving=new Set(),openStatus=[],fixedStatus=[],kinds=new Set();let attackViews=0,reactionViews=0,flightViews=0,fullRockFrames=0;
 const boundedCheckpoint064=require('./helpers/bounded-raster-checkpoint064.cjs')();
 const yieldProfile=async()=>{paintCalls=[];await boundedCheckpoint064();};
 const worldRecord=(p,f,side)=>{const w=plain(c.SpeciesMoves.pose(p,f,side,side,false,layouts));assert(w&&w.speciesPose);w.speciesPose=strip(w.speciesPose);for(const[k,v]of Object.entries(w))if(typeof v==='number')assert(Number.isFinite(v),'Finite unchanged numeric world '+k);return w;};
 const checkProfile=p=>F.profiles.concat(F.protectedFlightContexts).some(e=>Object.keys(p).length===e.profileFields.length&&e.profileFields.every(k=>Object.hasOwn(p,k)&&p[k]===e.profile[k]));
 function checkAttackGuards(p,entry,side){
  const f=entry.keys[4],a=c.SpeciesMoves.sample(p,f,side,false),v=F.views[p.species+'-'+(side==='p1'?'back':'front')];
  for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',{...a}),/Native522\/525\/527 attack identity/,'Copied pose cannot borrow source ownership');
  const channels=p.species===522?['head','tail','feet','dir']:p.species===525?['arms','feet','dir']:['arms','dir'];
  for(const patch of [...channels.map(k=>({[k]:NaN})),{[markers[p.species]]:false},{[markers[p.species]]:null},{species:999},{graphic:999},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}},{dir:0}]){
   const owned=c.SpeciesMoves.sample(p,f,side,false);Object.assign(owned,patch);
   for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',owned),/Native522\/525\/527|Boldore525/,'Owned native source rejects invalid consumed channel/context '+JSON.stringify(patch));
  }
  for(const sid of [522,525,527])if(sid!==p.species){const owned=c.SpeciesMoves.sample(p,f,side,false);owned[markers[sid]]=true;for(const row of v.rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',owned),/Native522\/525\/527 attack identity/,'No cross-species attack marker');}
  assert.throws(()=>c.SpeciesMoves.part(9999,side==='p1',a),/Native522\/525\/527 original NANR/);
  const old=c.ChapterMoves.sample(p,f,side,true),miss=c.SpeciesMoves.sample(p,f,side,true);assert.deepEqual(strip(miss),plain(old),'MISS numeric/world source retained');
 }
 async function attack(entry,protectedContext=false){
  const p=c.SpeciesMoves.select(entry.species,entry.id,entry.context);assert.deepEqual(plain(p),entry.profile,'Strict real profile including all UTF8 name/context fields');assert.deepEqual(Object.keys(p).sort(),entry.profileFields.slice().sort());assert.equal(p.name,c.GEN5.moves.find(m=>m.id===p.id).name);assert.equal(entry.keys.length,8);assert.equal(entry.keys[0],0);assert.equal(entry.keys.at(-1),p.frames);
  for(const side of ['p1','p2']){
   const key=p.species+'-'+(side==='p1'?'back':'front'),neutral=neutrals[key],hashes=[],keyHashes=[],frames=entry.fullInteger?Array.from({length:p.frames+1},(_,i)=>i):entry.keys;
   for(const f of frames){
    const ps=JSON.stringify(p),base=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),snapshot=JSON.stringify(a);assert.deepEqual(strip(a),plain(base),'Original Chapter/Demo/Training numeric channels unchanged');assert.equal(a[markers[p.species]],true,'TRIO_SOURCE_LOCAL_BODY_ADMISSION_REQUIRED '+p.species+'/'+p.id);assert.equal(a.nativeTick,0);assert.equal(a.nativeParentMap,0);
    const actual=draw(a,p.species,side,f);joints(actual,neutral,p.species,side);const world=worldRecord(p,f,side);assert.deepEqual(world.speciesPose,plain(base));hashes.push(actual.hash);if(entry.keys.includes(f))keyHashes.push(actual.hash);
    for(const[track,r]of actual.records){const n=neutral.records.get(track);if(restMatrix(r).some((q,i)=>Math.abs(q-restMatrix(n)[i])>1e-4))moving.add(key+'/'+track);}
    if(entry.fullInteger){const expected=entry.goldenBySide[side][f];assert.equal(expected.frame,f);assert.equal(actual.hash,expected.rgbaSHA256,'Previously measured525 full-frame raster preserved');assert.deepEqual(actual.bounds,expected.bounds);assert.deepEqual(world,expected.world,'Previously measured525 world tuple preserved');fullRockFrames++;}
    if(entry.reviewedKeysBySide&&entry.keys.includes(f))assert.equal(actual.hash,entry.reviewedKeysBySide[side][entry.keys.indexOf(f)],'Previously reviewed local pilot key preserved');
    assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(p),ps);
    if(entry.fullInteger&&f%32===0){await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');}
   }
   assert(new Set(hashes).size>1,'Every admitted attack must consume local material '+p.species+'/'+p.id+'/'+side);assert(new Set(keyHashes).size>1);assert.equal(hashes[0],neutral.hash,'Native neutral start');assert.equal(hashes.at(-1),neutral.hash,'True profile endpoint recovery');if(protectedContext)flightViews++;else attackViews++;checkAttackGuards(p,entry,side);
  }
  for(const field of entry.profileFields){const value=p[field],bad={...p,[field]:typeof value==='boolean'?!value:typeof value==='number'?value+1:value+'-foreign'},a=c.SpeciesMoves.sample(bad,57,'p1',false);const diagnostic=JSON.stringify({species:p.species,id:p.id,context:entry.context,field,before:value,after:bad[field],profile:plain(bad)});if(checkProfile(bad)){assert.equal(a?.[markers[p.species]],true,'Exact legitimate alternate profile owns source '+diagnostic);const reference=F.profiles.concat(F.protectedFlightContexts).find(e=>Object.keys(bad).length===e.profileFields.length&&e.profileFields.every(k=>Object.hasOwn(bad,k)&&bad[k]===e.profile[k]));assert(reference);const real=c.ChapterMoves.select(bad.species,bad.id,reference.context);assert.deepEqual(plain(bad),plain(real),'Exact real alternate provider values '+diagnostic);assert.deepEqual(strip(a),plain(c.ChapterMoves.sample(real,57,'p1',false)),'All original numeric values survive legitimate alternate '+diagnostic);}else assert.equal(a?.[markers[p.species]],undefined,'All provider fields remain strict '+diagnostic);}
  for(const patch of [{foreign:true},{nativeTick:1},{graphic:999}])assert.equal(c.SpeciesMoves.sample({...p,...patch},57,'p1',false)?.[markers[p.species]],undefined);
  await yieldProfile();
 }
 try{
  const primary=fs.readFileSync(path.join(site,'assets/battle-data.js'));assert.equal(primary.length,F.primaryRAW.bytes);assert.equal(sha(primary),F.primaryRAW.sha256);assert.equal(c.GEN5.moves.find(m=>m.id===244).name,'Psicamis\u00f9');assert.equal(Buffer.from(c.GEN5.moves.find(m=>m.id===244).name,'utf8').toString('hex'),F.sentinel244.UTF8Hex);
  for(const[key,v]of Object.entries(F.views)){
   for(const[rel,q]of[[v.jsonRelative,v.jsonRAW],[v.pngRelative,v.pngRAW]]){const raw=fs.readFileSync(path.join(site,rel));assert.equal(raw.length,q.bytes);assert.equal(sha(raw),q.sha256);}
   const sid=v.species,side=v.side;await R.prepare([{id:sid,back:side==='p1'}],{gate:false});const bank=R.cache[key];assert(bank?.ready);assert.deepEqual(plain(bank.data.maps[0]),v.rows);assert.equal(bank.data.parent[0].frames[0][0],0);banks[key]=bank;
   const e=F.profiles.find(q=>q.species===sid),p=c.SpeciesMoves.select(sid,e.id,e.context),a=c.ChapterMoves.sample(p,0,side,false);neutrals[key]=draw(a,sid,side,0);verifyMaterial(neutrals[key],sid,side);
   if(sid===527){
    // Enumerate the genuine original child NANR data, not a fabricated live owner.
    for(const[track,expected]of Object.entries(F.native527CELs[side])){const cells=new Set();for(let tick=0;tick<96;tick++){const item=Array.from(R.batches(bank.data,tick,0)).find(q=>q[0].r[0]===+track);assert(item);cells.add(item[0].f[0]);}assert.deepEqual([...cells].sort((a,b)=>a-b),expected);assert.equal(cells.size,3);}
    assert.equal(F.native527ClockQualified,false,'Native0 adapter still does not acquire real wing-loop owner');
   }
  }
  for(const e of F.profiles)await attack(e);
  for(const e of F.protectedFlightContexts)await attack(e,true);
  // The permissive Training provider remains unchanged; only new local ownership is bounded.
  for(const reference of F.real52719ReferenceProfiles){const p=c.SpeciesMoves.select(527,19,reference.context);assert.deepEqual(plain(p),reference.profile,'Three exact catalogue/prepare/release reference profiles');for(const side of ['p1','p2']){const a=c.SpeciesMoves.sample(p,57,side,false);assert.equal(a.woobat527Body064,true);assert.deepEqual(strip(a),plain(c.ChapterMoves.sample(p,57,side,false)));}}
  for(const context of F.unsupported52719Contexts){
   const p=c.ChapterMoves.select(527,19,context),pSnapshot=JSON.stringify(p);assert(p&&p.species===527&&p.id===19);assert.equal(p.preparing,context.preparing);assert.equal(p.phase,context.phase);assert.equal(checkProfile(p),false,'Unsupported context not in exact three real references '+JSON.stringify(context));
   const legitimateContext={preparing:context.preparing,phase:context.preparing?0:1},legitimate=c.SpeciesMoves.select(527,19,legitimateContext),keys=[0,8,27,46,68,91,125,152];
   for(const side of ['p1','p2'])for(const f of keys){
    const raw=c.ChapterMoves.sample(p,f,side,false),a=c.SpeciesMoves.sample(p,f,side,false),diagnostic=JSON.stringify({species:527,id:19,context,side,frame:f});assert.equal(a.woobat527Body064,undefined,'Unsupported context must not acquire local ownership '+diagnostic);assert.equal(a.nativeTick,undefined);assert.equal(a.nativeParentMap,undefined);assert.deepEqual(plain(a),plain(raw),'Unsupported context retains exact original provider numeric pose '+diagnostic);assert.deepEqual(worldRecord(p,f,side),worldRecord(legitimate,f,side),'Original world recipe ignores unsupported phase; preparation role remains exact '+diagnostic);assert.equal(JSON.stringify(p),pSnapshot);
    const forged={...a,woobat527Body064:true,nativeTick:0,nativeParentMap:0};for(const row of F.views['527-'+(side==='p1'?'back':'front')].rows)assert.throws(()=>c.SpeciesMoves.part(row[0],side==='p1',forged),/Native522\/525\/527 attack identity/,'Unsupported context cannot fake WeakMap source ownership '+diagnostic);
   }
  }
  for(const q of F.reactions){
   const p=c.SpeciesMoves.select(q.species,q.id,q.context),native=c.GEN5.moves.find(m=>m.id===q.id);assert.deepEqual({category:native.category,target:native.target},q.nativeMove);const ps=JSON.stringify(p),ns=JSON.stringify(native),ages=[...new Set(F.reactionFractions.map(t=>Math.round(t*q.duration)))];assert.equal(ages.length,8);
   if(q.id===117){assert.equal(p.phase,1);assert.equal(p.target,'foe');assert.equal(p.damage,true);assert.equal(native.target,7);assert.equal(q.kind,'release');}
   for(const sid of [522,525,527])for(const side of ['p1','p2']){
    const key=sid+'-'+(side==='p1'?'back':'front'),reference=neutrals[key],hashes=[],worlds=[];let peak;
    for(const age of ages){
     const a=c.BattleReactions.sample(p,p.impact+age,side,sid,false);assert(a?.reaction===true&&a.kind===q.kind&&a.species===sid&&a.graphic===sid);assert.equal(c.BattleReactions.sample(p,p.impact+age,side,sid,true),null);assert.deepEqual(Object.keys(a).sort(),F.reactionKeys.slice().sort(),'Public BR26 not fabricated attack');for(const k of F.reactionNumbers)assert(Number.isFinite(a[k]));for(const marker of Object.values(markers))assert.equal(a[marker],undefined);for(const k of ['nativeTick','nativeParentMap','nativeCells'])assert.equal(a[k],undefined);
     const snapshot=JSON.stringify(a),w=plain(c.BattleReactions.pose(a,layouts,side));for(const[k,v]of Object.entries(w))if(typeof v==='number')assert(Number.isFinite(v));const actual=draw(a,sid,side,p.impact+age);joints(actual,reference,sid,side);if([525,527].includes(sid)&&['alert','distracted'].includes(q.kind)){const expected=F.reviewedRealStatusGolden[sid+'/'+q.kind+'/'+side][age];assert.equal(expected.frame,age);assert.equal(actual.hash,expected.rgbaSHA256,'Reviewed real status source raster survives full source merge');assert.deepEqual(actual.bounds,expected.bounds);assert.deepEqual(w,expected.world,'Reviewed real status world stays exact');}hashes.push(actual.hash);worlds.push(w);assert.equal(JSON.stringify(a),snapshot);assert.equal(JSON.stringify(p),ps);assert.equal(JSON.stringify(native),ns);if(age>0&&age<q.duration)peak=a;
    }
    const unresolved=[525,527].includes(sid)&&q.kind==='intimidated';
    if(unresolved){assert.equal(new Set(hashes).size,1,'Known fused-head/zero-arms status is local hold, not an invented wiggle');if(q.kind==='intimidated')assert(worlds.some(w=>w.scaleY<1),'Actual BR world crouch consumed');else for(const w of worlds)assert.deepEqual(w,{x:0,y:0,groundY:0,rotation:0,scale:1,alpha:1,scaleX:1,scaleY:1,pauseAnimation:true,reaction:q.kind},'Known worldidentity+localhold remains unresolved visual reaction');openStatus.push(sid+'/'+q.kind+'/'+side);}
    else{assert(new Set(hashes).size>1,'Actual separable material must consume real receiver channels '+sid+'/'+q.kind+'/'+side);if([525,527].includes(sid)&&['alert','distracted'].includes(q.kind)){for(const w of worlds)assert.deepEqual(w,{x:0,y:0,groundY:0,rotation:0,scale:1,alpha:1,scaleX:1,scaleY:1,pauseAnimation:true,reaction:q.kind},'Original worldidentity unchanged while real original material reacts');fixedStatus.push(sid+'/'+q.kind+'/'+side);}}
    assert.equal(hashes[0],reference.hash);assert.equal(hashes.at(-1),reference.hash);assert.equal(c.BattleReactions.sample(p,p.impact-1,side,sid,false),null);assert.equal(c.BattleReactions.sample(p,p.impact+q.duration+1,side,sid,false),null);reactionViews++;kinds.add(q.kind);
    const tracks=F.views[key].rows.map(r=>r[0]),optional={...peak,nativeTick:0,nativeParentMap:0};for(const track of tracks)assert.deepEqual(plain(c.SpeciesMoves.part(track,side==='p1',optional)),plain(c.SpeciesMoves.part(track,side==='p1',peak)));
    for(const patch of [...F.reactionNumbers.filter(k=>k!=='species'&&k!=='graphic').map(k=>({[k]:NaN})),{dir:0},{t:2},{kind:'foreign'},{arms:undefined},{foreign:true}])for(const track of tracks)assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',{...peak,...patch}),/Native522\/525\/527 real BR26/,'Invalid public26 receiver rejected');
    for(const patch of [{reaction:false},{graphic:999},{nativeTick:1},{nativeParentMap:1},{nativeCells:{}},{nativeLocal541064:{}},{nativeLocalBotta1064:{}}])for(const track of tracks)assert.equal(c.SpeciesMoves.part(track,side==='p1',{...peak,...patch}),null,'These exact target species have no older default part consumer');
    for(const track of tracks){const foreign={...peak,species:506};assert.deepEqual(plain(c.SpeciesMoves.part(track,side==='p1',foreign)),plain(c.LillipupMoves.part(track,side==='p1',foreign)),'Foreign506 retains actual legitimate supplier, not universal null');assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',{...peak,[markers[sid]]:true,nativeTick:0,nativeParentMap:0}),/Native522\/525\/527 attack identity/,'Real reaction cannot forge attack WeakMap ownership');}
   }await yieldProfile();
  }
  for(const context of [{},{storing:true}]){const p=c.SpeciesMoves.select(504,117,context);assert.equal(p.target,'self');for(const sid of [522,525,527])for(const side of ['p1','p2'])for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(p,p.impact+age,side,sid,false),null);}
  const hazard=c.SpeciesMoves.select(525,446);assert.equal(hazard.damage,false);for(const sid of [522,525,527])for(const side of ['p1','p2'])for(const age of [0,2,6,10,14,19,26,32])assert.equal(c.BattleReactions.sample(hazard,hazard.impact+age,side,sid,false),null,'No invented Stealth Rock hit receiver');assert.deepEqual(plain(c.GEN5.dex.moves.get('rockblast').multihit),[2,5],'Native multihit remains engine-owned');
  for(const[key,v]of Object.entries(F.views)){
   const bank=banks[key],side=v.side,e=F.profiles.find(q=>q.species===v.species),p=c.SpeciesMoves.select(e.species,e.id,e.context),pose=c.SpeciesMoves.sample(p,e.keys[4],side,false),track=v.rows[0][0],cell=bank.data.animations[track].frames[0][0],image=bank.data.cells[cell][0][4];
   for(const[object,k,value]of[[bank,'pending',true],[bank,'image',{width:1,height:1}],[bank.data.parent[0].frames[0],0,1],[bank.data.maps[0][0],1,bank.data.maps[0][0][1]+1],[bank.data.animations[track].frames[0],0,cell+1],[bank.data.cells[cell][0],0,bank.data.cells[cell][0][0]+1],[bank.data.images[image],0,bank.data.images[image][0]+1]]){const held=object[k];object[k]=value;try{assert.throws(()=>c.SpeciesMoves.part(track,side==='p1',pose),/Native522\/525\/527 original/,'Actual original material guard');}finally{object[k]=held;}}
   for(const track of v.expectedMovingTracks)assert(moving.has(key+'/'+track),'Every separable source group must move somewhere; no invented fused-head joint');
  }
  assert.equal(attackViews,164);assert.equal(flightViews,4);assert.equal(reactionViews,78);assert.equal(kinds.size,13);assert.equal(openStatus.length,4);assert.equal(fixedStatus.length,8);assert.equal(fullRockFrames,1524);assert.equal(rasterDraws,F.expectedAddedDraws);assert.equal(originalCalls,rasterDraws);assert.equal(jointChecks,F.expectedJointChecks);console.log(JSON.stringify({scope:F.scope,draws:rasterDraws,attackViews,reactionViews,fullRockFrames,openStatus,fixedStatus,native527ClockQualified:false,commandsQualified:false,fullyAcceptedSpecies:0}));
 }finally{ctx.drawImage=drawImage;R.draw=originalDraw;for(const key of Object.keys(R.cache))delete R.cache[key];R.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of owned)a.width=a.height=1;owned.clear();paintCalls=[];for(const q of alphaScratchBounded064)q.fill(0);global.gc();await new Promise(setImmediate);}
 assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});
