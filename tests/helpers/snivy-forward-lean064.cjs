'use strict';
// CPU UNIT of ORIGINAL Game.combatant/monster + R6, NOT a Game command/GEN5,
// native timing, full-motion, overlap, landing or physical-contact approval.
// Root runs with original180s/heap400/log8 owner. No source/artwork is written.
const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const repo=path.resolve(__dirname,'../..');
const site=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'));
const selected=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'));
const canvasModule=process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas';
const C=require(canvasModule);
assert.equal(require(path.join(path.dirname(require.resolve(canvasModule)),'package.json')).version,'0.1.100');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const W=1000,H=650,LIMIT=64*1024*1024;
const layout={p1:{x:300,y:490,height:150,w:W,h:H},p2:{x:640,y:340,height:110,w:W,h:H}};
const native={front:{json:[12943,'713cb97bc2d7fe8671a17c668fa7dcb53fe09611afaaf14f7d563c756222b749'],png:[1474,'5cb55d05c96786116afd455fa9f1120d466382d0fc935c2504dd54c58af1e890']},back:{json:[11465,'6a3a011f12f4ed0bc80b1e15a3c721c88f0c322e0d39a066fe62c615c5f09e01'],png:[1489,'26f05bafce961011b3b9350c5146d9f1042e1c78e24b841df2e02cc3742d8fd3']}};
function exact(file,tuple){const b=fs.readFileSync(file);assert.equal(b.length,tuple[0],file);assert.equal(sha(b),tuple[1],file);return b;}
function exactCodeLF(file,tuple){const text=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');assert(!text.includes('\r'),'Bare CR program');const b=Buffer.from(text);assert.equal(b.length,tuple[0],file);assert.equal(sha(b),tuple[1],file);return text;}
function extract(raw,name){const lines=raw.split(/\r?\n/).filter(s=>s.startsWith('function '+name+'('));assert.equal(lines.length,1,'Unique actual Game '+name);return lines[0];}
function speciesRealm(source){const c={};c.window=c;vm.createContext(c);vm.runInContext(source,c,{filename:'species-moves.js'});return c.SpeciesMoves;}
function plain(v){return JSON.parse(JSON.stringify(v));}
function same(a,b,label){assert.deepEqual(plain(a),plain(b),label);}

test('Snivy33 native HEAD advances relative to its actual Game/R6 foot anchor at impact on both roles, hit and miss',async t=>{
 const owned=new Set(),arrays=new Set();let held=null,decodedBytes=0;
 function canvas(w=1,h=1){const c=C.createCanvas(w,h);owned.add(c);return c;}
 function budget(){const bytes=decodedBytes+[...owned].reduce((n,c)=>n+c.width*c.height*4,0)+[...arrays].reduce((n,b)=>n+b.byteLength,0);assert(bytes<=LIMIT,'Owned Canvas + decoded source + held RGBA64MiB bound');return bytes;}
 function rgba(c){const data=c.getContext('2d').getImageData(0,0,c.width,c.height).data,b=Buffer.from(data.buffer,data.byteOffset,data.byteLength);arrays.add(b);budget();return b;}
 function release(b){arrays.delete(b);}
 const main=canvas(W,H),head=canvas(W,H),ctx=main.getContext('2d'),hc=head.getContext('2d');
 const originalDraw=ctx.drawImage;
 const r6Source=require('./native-r6-source-comparator064.cjs').readActual(path.join(repo,'src/pokemon-anim.js'),{bytes:38207,sha256:'21659b383ccb922ce2ac87022a121788d09ce4a33551bd520763089b6709792f'});
 const gameSource=fs.readFileSync(path.join(repo,'src/game.js'),'utf8');
 const originalSession=fs.readFileSync(path.join(repo,'src/battle-ui.js'),'utf8').match(/^let session=(null),labBattle=/m);assert(originalSession,'Actual original battle UI inactive Session initializer must exist');
 const selectedSource=fs.readFileSync(path.join(selected,'species-moves.js'),'utf8');
 // Immutable C24 source snapshot: the original33 sign is NOT an oracle for
 // impact; only untouched profiles/endpoints are compared against this source.
 const baselineSource=exact(path.join(repo,'tests/fixtures/species-moves-before-forward-lean064.js'),[57341,'149445824000e0bbd6f4dc17fe9207a10474c4cc2d00c5568c6c517b6ad6fc37']).toString('utf8');
 const selectedS=speciesRealm(selectedSource),baselineS=speciesRealm(baselineSource);
 const c={session:JSON.parse(originalSession[1]),performance,console,Image:C.Image,GEN5:{species:[{en:'Snivy',id:495}]},battleImages:{},visualState:{p1:{},p2:{}},spriteEffectBuffers:{},arena:main};
 c.window=c;c.document={createElement(tag){assert.equal(tag,'canvas');return canvas();}};
 c.PokemonVisuals={graphic(mon){assert.equal(mon.species.num,495);return 495;}};
 c.SpeciesMoves=selectedS;
 c.MoveFX={pose(){assert(held);return held.pose;},speciesPose(){assert(held);return held.pose.speciesPose;},idleTick(){return undefined;},visualState(){return{background:{}};},markArenaActor(side,id){assert.equal(side,held.side);assert.equal(id,495);held.marked++;}};
 c.BattleGround={shadow(){assert(held);held.shadows++;}};
 vm.createContext(c);vm.runInContext(r6Source,c,{filename:'pokemon-anim.js'});
 const R=c.ROM_SPRITE_ANIM,realDraw=R.draw;
 // Exact original function text, in its declared UNIT globals. No rewritten
 // function body, synthesized renderer, source filtering or additional body draw.
 vm.runInContext(extract(gameSource,'monster')+'\n'+extract(gameSource,'combatant'),c,{filename:'game-original-monster-combatant.unit.js'});
 assert(extract(gameSource,'combatant').includes('c.translate(x,y);c.rotate(pose.rotation||0);c.scale(pose.scaleX??1,pose.scaleY??1);'));
 assert(extract(gameSource,'monster').includes('draw(c,id,back,x,y,size,tick,true,'));
 const banks={};
 function groups(data){const all=R.parts(data,0),out=[];for(const p of all){const last=out.at(-1),q=last?.[0];if(q&&q.r===p.r&&q.f===p.f&&q.pf===p.pf&&q.o[7]===p.o[7])last.push(p);else out.push([p]);}return out;}
 function nativeHeadReference(bank,group){
  assert.equal(group.length,3);assert(group.every(p=>p.r[0]===0&&p.f[0]===0&&p.pf[0]===0));
  assert.deepEqual(group.map(p=>p.o[4]).sort((a,b)=>a-b),[0,1,2]);
  const left=Math.min(...group.map(p=>p.o[0])),top=Math.min(...group.map(p=>p.o[1]));
  const right=Math.max(...group.map(p=>p.o[0]+p.o[2])),bottom=Math.max(...group.map(p=>p.o[1]+p.o[3]));
  const bitmap=canvas(right-left,bottom-top),bc=bitmap.getContext('2d');bc.imageSmoothingEnabled=false;
  // Independent ownership check uses the SAME original OAM painter order and
  // original decoded atlas. It chooses no landmark, opaque cap or contact point.
  for(const {o} of group){const im=bank.data.images[o[4]];bc.save();bc.translate(o[0]-left+(o[5]?o[2]:0),o[1]-top+(o[6]?o[3]:0));bc.scale(o[5]?-1:1,o[6]?-1:1);bc.drawImage(bank.image,im[0],im[1],im[2],im[3],0,0,o[2],o[3]);bc.restore();}
  return{bitmap,left,top};
 }
 function centroid(){const b=rgba(head);try{let mass=0,x=0,y=0;for(let i=3;i<b.length;i+=4){const a=b[i];if(a){const p=(i-3)/4;mass+=a;x+=(p%W+.5)*a;y+=(Math.floor(p/W)+.5)*a;}}assert(mass>0,'Actual native HEAD paint exists');for(let x=0;x<W;x++){assert.equal(b[x*4+3],0,'HEAD top crop');assert.equal(b[((H-1)*W+x)*4+3],0,'HEAD bottom crop');}for(let y=0;y<H;y++){assert.equal(b[(y*W)*4+3],0,'HEAD left crop');assert.equal(b[(y*W+W-1)*4+3],0,'HEAD right crop');}return{x:x/mass,y:y/mass,mass};}finally{release(b);}}
 R.draw=function(context,id,back,x,y,size,tick,grounded,pose){
  assert(held&&context===ctx);assert.equal(arguments.length,9);assert.equal(id,495);assert.equal(back,held.side==='p1');assert.equal(grounded,true);assert.equal(tick,0);assert.equal(pose,held.pose.speciesPose);
  assert.equal(x,0);assert.equal(y,0);assert.equal(held.entry,null);const m=context.getTransform();held.entry={e:m.e,f:m.f};
  const bank=banks[back?'back':'front'];held.groups=bank.groups;
  const result=realDraw.apply(this,arguments);assert.equal(result,true);assert.equal(held.draws,bank.groups.length);return result;
 };
 ctx.drawImage=function(image,...args){
  // Always execute EVERY original main draw first, including non-HEAD groups.
  const result=originalDraw.call(this,image,...args),g=held.groups[held.draws++];assert(g,'Unexpected extra main layer draw');
  if(g[0].r[0]===0){assert.equal(held.heads++,0);const bank=banks[held.side==='p1'?'back':'front'],ref=bank.head;
   assert(owned.has(image),'R6-owned layer surface');assert.equal(args.length,2);assert.equal(args[0],ref.left);assert.equal(args[1],ref.top);assert.equal(image.width,ref.bitmap.width);assert.equal(image.height,ref.bitmap.height);
   const actual=rgba(image),expected=rgba(ref.bitmap);try{assert.equal(Buffer.compare(actual,expected),0,'Actual R6 HEAD layer is EXACT original three-OAM paint');}finally{release(actual);release(expected);}
   const m=this.getTransform();hc.save();hc.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);hc.imageSmoothingEnabled=this.imageSmoothingEnabled;hc.globalAlpha=this.globalAlpha;hc.globalCompositeOperation=this.globalCompositeOperation;hc.drawImage(image,...args);hc.restore();
  }return result;
 };
 function render(S,id,frame,side,miss,zeroRoot=false){
  c.SpeciesMoves=S;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);hc.setTransform(1,0,0,1,0,0);hc.clearRect(0,0,W,H);
  const p=S.profiles[id],pose=S.pose(p,frame,side,side,miss,layout);if(zeroRoot)pose.rotation=0;
  held={side,pose,entry:null,draws:0,heads:0,marked:0,shadows:0,groups:null};
  const from=layout[side];c.combatant(ctx,'Snivy',from.x,from.y,from.height/80,side==='p1',side,{...from,size:from.height/80},{species:{num:495}});
  assert.equal(held.marked,1);assert.equal(held.shadows,1);assert.equal(held.heads,1);const headCentre=centroid();assert(headCentre.y<held.entry.f,'Native HEAD remains above original Game/R6 foot anchor');
  const out={relativeX:headCentre.x-held.entry.e,anchor:held.entry,head:headCentre,body:rgba(main)};held=null;budget();return out;
 }
 try{
  for(const view of ['front','back']){const raw=exact(path.join(site,'assets/animated/495-'+view+'.json'),native[view].json),image=await C.loadImage(exact(path.join(site,'assets/animated/495-'+view+'.png'),native[view].png));assert.deepEqual([image.width,image.height],[512,192]);decodedBytes+=image.width*image.height*4;const data=JSON.parse(raw),gs=groups(data);assert.equal(gs.filter(g=>g[0].r[0]===0).length,1);const bank={data,image,groups:gs};banks[view]=bank;
   // Original R6 determines its actual opaque ground bounds; do not substitute
   // invented geometry or manually chosen foot/head coordinates.
   c.RuntimeAssets={json:async()=>data,image:async()=>image};const state=R.load('495-'+view);await state.promise;assert.equal(state.ready,true);assert.equal(state.data,data);bank.head=nativeHeadReference(bank,gs.find(g=>g[0].r[0]===0));budget();
  }
  // All integer samples of the OTHER three profiles retain exact output data.
  for(const id of [43,22,35])for(const side of ['p1','p2'])for(const miss of [false,true])for(let f=0;f<=baselineS.profiles[id].frames;f++){
   same(selectedS.sample(selectedS.profiles[id],f,side,miss),baselineS.sample(baselineS.profiles[id],f,side,miss),'Untouched profile sample '+id+'/'+side+'/'+f+'/'+miss);
   same(selectedS.pose(selectedS.profiles[id],f,side,side,miss,layout),baselineS.pose(baselineS.profiles[id],f,side,side,miss,layout),'Untouched profile body '+id+'/'+side+'/'+f+'/'+miss);
  }
  for(const id of [33,43,22,35])for(const side of ['p1','p2'])for(const miss of [false,true])for(const f of [0,baselineS.profiles[id].frames]){const a=render(selectedS,id,f,side,miss),b=render(baselineS,id,f,side,miss);try{assert.equal(Buffer.compare(a.body,b.body),0,'Exact original native endpoint '+id+'/'+side+'/'+f+'/'+miss);}finally{release(a.body);release(b.body);}await new Promise(setImmediate);}
  const measurements=[];
  for(const side of ['p1','p2'])for(const miss of [false,true]){const f=selectedS.profiles[33].impact;assert.equal(f,38);const actual=render(selectedS,33,f,side,miss),zero=render(selectedS,33,f,side,miss,true);try{assert.deepEqual(actual.anchor,zero.anchor,'Only root rotation differs; actual entry anchor is unchanged');const toward=Math.sign(layout[side==='p1'?'p2':'p1'].x-layout[side].x);assert(toward!==0);measurements.push({side,miss,frame:f,actualHeadXFromFoot:actual.relativeX,zeroRootHeadXFromFoot:zero.relativeX,forwardDisplacement:toward*(actual.relativeX-zero.relativeX)});}finally{release(actual.body);release(zero.body);}await new Promise(setImmediate);}
  t.diagnostic(JSON.stringify({scope:'ORIGINAL_GAME_EXTRACTS_REAL_R6_NATIVE_HEAD_CENTROID_UNIT_NOT_CONTACT_OR_GAME_COMMAND',measurements}));
  // Physical direction of original HEAD pixels, NEVER a literal sign/parameter
  // assertion. Run all four original renders before reporting the causal RED.
  assert(measurements.every(m=>m.forwardDisplacement>0),'At impact original HEAD paint must tilt FORWARD from its own foot anchor for BOTH roles/hit+miss: '+JSON.stringify(measurements));
 }finally{held=null;ctx.drawImage=originalDraw;R.draw=realDraw;arrays.clear();for(const surface of owned){surface.width=surface.height=1;}owned.clear();for(const key of Object.keys(R.cache))delete R.cache[key];}
});
