'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const repo=path.resolve(__dirname,'..'),sourceRoot=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),site=process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'),read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
const text=fs.readFileSync(path.join(site,'assets/move-fx-data.js'),'utf8'),data=JSON.parse(text.slice('window.ROM_MOVE_FX='.length).trim().replace(/;$/,''));
const fixtureText=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/projection.json'),'utf8');assert.equal(require('node:crypto').createHash('sha256').update(fixtureText.replace(/\r\n/g,'\n')).digest('hex'),'548da30168fbfe61fe61e3210758947d2631f621a58739a81a9777e2787bd05b');const fixtures=JSON.parse(fixtureText);assert.equal(fixtures.length,10);
function program(file,layout){const source=fs.readFileSync(file,'utf8'),start=source.indexOf(' function nativeParticleUnit064('),end=source.indexOf('\n function nativeParticleTarget064(',start);assert(start>=0&&end>start);const c={data,BattleGround:{layout:()=>layout},calibratedSlap064:()=>false,failPresentation:(x,e)=>{throw e;}};vm.createContext(c);vm.runInContext(source.slice(start,end),c,{filename:file+':original-unit-function'});return c.nativeParticleUnit064;}

{const fixture=fixtures.find(q=>q.profile.species===517);
test('Munna Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:517,back:false},{id:517,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['517-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===518);
test('Musharna Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:518,back:false},{id:518,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['518-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===524);
test('Roggenrola Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:524,back:false},{id:524,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['524-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===532);
test('Timburr Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:532,back:false},{id:532,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['532-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===538);
test('Throh Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:538,back:false},{id:538,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['538-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===539);
test('Sawk Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:539,back:false},{id:539,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['539-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===551);
test('Sandile Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:551,back:false},{id:551,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['551-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===554);
test('Darumaka Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:554,back:false},{id:554,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['554-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===559);
test('Scraggy Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:559,back:false},{id:559,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['559-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}

{const fixture=fixtures.find(q=>q.profile.species===644);
test('Zekrom Rock Tomb uses the actual prepared native banks as fixed geometry and rejects missing extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([{id:644,back:false},{id:644,back:true}],{gate:false});
 const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache['644-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
 for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(sourceRoot,'move-fx.js'),layout);
  for(const targetSide of ['p1','p2']){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profile,targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target:11};
   const nativeScale=80*(layout[targetSide].height/80)/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));
   for(const patch of [{moveId:52},{profile:{...fixture.profile,species:495}},{profile:{...fixture.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
   for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
   for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
  }
 }
 global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
});

}


// CPU projection only: real prepared R6 banks and real Canvas drawImage calls.
// This does not supply or certify a GEN5 command outcome or continuous playback.
{
 const rockFixtureText=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-body064/rock-particle-projection.json'),'utf8');
 assert.equal(require('node:crypto').createHash('sha256').update(rockFixtureText.replace(/\r\n/g,'\n')).digest('hex'),'15ea42b69592c721057f536b27e80834358cba8116ff4138c7dd6f6a8a2480ca');
 const rockRows=JSON.parse(rockFixtureText).rows;assert.equal(rockRows.length,24);
 const currentSource=fs.readFileSync(path.join(sourceRoot,'move-fx.js'),'utf8').replace(/\r\n/g,'\n');
 function rockPart(source,start,end){const a=source.indexOf(start),b=source.indexOf(end,a);assert(a>=0&&b>a);return source.slice(a,b);}
 function rockLegacy(source){const a=source.indexOf(' function nativeParticleUnit064('),next=source.indexOf('\n function observedRockParticleUnit064(',a),end=source.indexOf('\n function nativeParticleTarget064(',a);assert(a>=0&&end>a);return source.slice(a,next>a?next:end).trim();}
 async function rockHarness(){
  const c=require('./helpers/finale-moves-host.cjs').setup({withoutEmboar:true,sourceRoot});
  c.document={createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}};
  c.RuntimeAssets={json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
  vm.runInContext(fs.readFileSync(path.join(sourceRoot,'pokemon-anim.js'),'utf8'),c);await c.ROM_SPRITE_ANIM.prepare([524,532].flatMap(id=>[{id,back:false},{id,back:true}]),{gate:false});
  const profiles=new Map([524,532].flatMap(id=>[157,317,444].map(move=>[id+':'+move,c.SpeciesMoves.select(id,move)])));for(const p of profiles.values())assert(p?.nativeEffects&&p.frames===126);
  const images=new Map();for(const spa of [data.spas[321],data.spas[619],data.spas[487]])for(const tex of spa.textures)if(!images.has(tex.name)){const im=await c.RuntimeAssets.image('assets/move-fx/'+tex.name);assert(im.complete&&im.naturalWidth);images.set(tex.name,im);}
  for(const name of ['native-visual.js','native-audio.js','particle-spl.js'])vm.runInContext(fs.readFileSync(path.join(sourceRoot,name),'utf8'),c);
  let row=null,calls=[],scales=[],bodyDraws=0;
  c.data=data;c.generation=0;c.active=null;c.clamp=(n,a,b)=>Math.max(a,Math.min(b,n));c.rgb=v=>[(v&31)*255/31,(v>>5&31)*255/31,(v>>10&31)*255/31];c.image=tex=>images.get(tex.name);c.tiled=new Map();
  c.guardTail541=()=>true;c.guardColdSlap064=()=>{};c.calibratedSlap064=()=>false;c.nativeSnivyProfile064=()=>false;c.failPresentation=(x,e)=>{throw e;};c.backgroundImage=()=>null;
  c.SpeciesMoves={...c.SpeciesMoves,draw:()=>{}};c.frame=()=>row.clockKey;c.nativeFrame=()=>row.nativeFrame;c.layout=()=>row.layout;c.BattleGround={layout:c.layout};
  const ground=fs.readFileSync(path.join(sourceRoot,'battle-ground.js'),'utf8').replace(/\r\n/g,'\n');vm.runInContext(rockPart(ground,' function effect(','\n function shadow('),c);c.point=(...args)=>c.effect(...args);
  vm.runInContext(rockPart(currentSource,' function life(e){','\n function timeline('),c);
  vm.runInContext(rockPart(currentSource,' function timeline(','\n // PRIVATE572/3'),c);
  vm.runInContext(rockPart(currentSource,' function emitterPoint(','\n function renderParticle('),c);
  vm.runInContext(rockPart(currentSource,' function renderParticle(','\n\n // Authored HD-2D readability layer.'),c);
  vm.runInContext(rockPart(currentSource,' const tints=new Map();function tint(','\n // Authored HD-2D calibration'),c);
  vm.runInContext(rockPart(currentSource,' function nativeParticleUnit064(','\n function draw(c,W,H)'),c);
  vm.runInContext(rockPart(currentSource,' function draw(c,W,H)','\n const anatomicalId='),c);
  const canvas=C.createCanvas(1,1),ctx=canvas.getContext('2d'),originalImage=ctx.drawImage,originalScale=ctx.scale,render=c.renderParticle;
  ctx.scale=function(x,y){scales.push([x,y]);return originalScale.call(this,x,y);};
  ctx.drawImage=function(...args){bodyDraws++;if(args.length===5){const m=this.getTransform();calls.push({width:Math.abs(args[3])*Math.hypot(m.a,m.b),height:Math.abs(args[4])*Math.hypot(m.c,m.d)});}return originalImage.apply(this,args);};
  c.renderParticle=function(...args){const from=calls.length,result=render(...args);for(let n=from;n<calls.length;n++)calls[n].particle=args.slice(1);return result;};
  function ink(){const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;for(let i=3;i<pixels.length;i+=4)if(pixels[i])return true;return false;}
  function reset(){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);calls=[];scales=[];bodyDraws=0;}
  function prepare(input){
   row=input;canvas.width=row.width;canvas.height=row.height;reset();const role=row.targetSide,back=role==='p1',bank=c.ROM_SPRITE_ANIM.cache[row.species+'-'+(back?'back':'front')];assert(bank?.ready&&bank.data&&bank.image&&bank.groundBounds[3]>bank.groundBounds[1]);
   assert.equal(c.ROM_SPRITE_ANIM.draw(ctx,row.species,back,row.layout[role].x,row.layout[role].y,row.layout[role].height/80,0,true),true);assert(bodyDraws>0&&ink(),'REAL_PREPARED_R6_BODY_WAS_PAINTED');assert(scales.length&&scales[0][0]>0&&scales[0][0]===scales[0][1]);const nativePixelUnit=scales[0][0];
   const profile=profiles.get(row.species+':'+row.move),raw=c.timeline(data.moves[row.move],0,0,row.side,{nativeWaitGroups:false,layout:0}),selected=raw.events.find(e=>e.spa?.id===(row.move===157?321:619)&&e.emitterIndex===(row.move===157?1:3)&&e.op===7&&e.target===11&&!e.travel);assert(selected&&selected.e.texture===(row.move===157?1:3));
   // Preserve the original event index/seed; isolate the stone emitter in this
   // CPU unit only. No script emitter or production source is modified.
   const events=raw.events.map(e=>e===selected?e:{pose:true}),banks=Object.fromEntries(['p1','p2'].map(side=>{const bank=c.ROM_SPRITE_ANIM.cache[row.species+'-'+(side==='p1'?'back':'front')];return[side,{bank,data:bank.data,image:bank.image}];}));
   c.active={profile,moveId:row.move,side:row.side,targetSide:role,cryIds:{p1:row.species,p2:row.species},miss:false,sequence:{events,clact:[]},authoredOwner064:{profile,side:row.side,generation:c.generation,banks}};reset();return{nativePixelUnit,selected,x:c.active};
  }
  function draw(){reset();c.draw(ctx,row.width,row.height);const result={calls:calls.slice(),painted:ink()};global.gc?.();return result;}
  const referenceStats={visible:0,zeroAlpha:0};
  const referenceCanvas=C.createCanvas(256,256),referenceContext=referenceCanvas.getContext('2d'),referenceDrawImage=referenceContext.drawImage;
  referenceContext.drawImage=function(...args){const m=this.getTransform();assert.equal(args.length,5);calls.push({width:Math.abs(args[3])*Math.hypot(m.a,m.b),height:Math.abs(args[4])*Math.hypot(m.c,m.d),centerX:m.e,centerY:m.f});return referenceDrawImage.apply(this,args);};
  function reference(call){const [e,spa,appearance,motion,,unit,event]=call.particle;calls=[];referenceContext.setTransform(1,0,0,1,0,0);referenceContext.clearRect(0,0,256,256);render(referenceContext,e,spa,appearance,motion,{x:0,y:0},1,event);assert.equal(calls.length,1,'ACTUAL_NATIVE_UNIT_REFERENCE_DRAWIMAGE_REQUIRED');const measured=calls[0];calls=[];referenceContext.clearRect(0,0,256,256);referenceContext.translate(128-measured.centerX,128-measured.centerY);render(referenceContext,e,spa,appearance,motion,{x:0,y:0},1,event);assert.equal(calls.length,1);const result=calls[0];assert.equal(result.width,measured.width);assert.equal(result.height,measured.height);assert(result.width<256&&result.height<256,'REFERENCE_PARTICLE_MUST_FIT_OWN_SURFACE');const pixels=referenceContext.getImageData(0,0,256,256).data;let painted=false;for(let i=3;i<pixels.length;i+=4)if(pixels[i]){painted=true;break;}if(appearance.alpha*event.opacity===0){assert.equal(painted,false,'ORIGINAL_ZERO_ALPHA_PARTICLE_MUST_REMAIN_TRANSPARENT');referenceStats.zeroAlpha++;}else{assert(painted,'REAL_VISIBLE_NATIVE_UNIT_PARTICLE_WAS_PAINTED '+JSON.stringify({species:row.species,move:row.move,side:row.side,format:row.format,appearance,measured,result}));referenceStats.visible++;}return result;}
  return{c,prepare,draw,reference,profiles,referenceStats};
 }

 test('observed524/532 Rock Slide and Stone Edge draw stone quads at the pixel density actually used by prepared R6 in both roles and all formats',async()=>{
  const h=await rockHarness();
  for(const row of rockRows){const {nativePixelUnit}=h.prepare(row),actual=h.draw();assert(actual.painted&&actual.calls.length>0,'ORIGINAL_STONE_PARTICLES_ACTUALLY_PAINTED');
   for(const call of actual.calls){assert(call.particle);const expected=h.reference(call);assert(Math.abs(call.width-expected.width*nativePixelUnit)<=1e-8*Math.max(1,call.width),'STONE_DRAW_WIDTH_MUST_MATCH_ACTUAL_R6_PIXEL_DENSITY '+JSON.stringify({species:row.species,move:row.move,side:row.side,format:row.format,actual:call.width,expected:expected.width*nativePixelUnit}));assert(Math.abs(call.height-expected.height*nativePixelUnit)<=1e-8*Math.max(1,call.height),'STONE_DRAW_HEIGHT_MUST_MATCH_ACTUAL_R6_PIXEL_DENSITY');}
   global.gc?.();await new Promise(setImmediate);
  }
  assert(h.referenceStats.visible>0&&h.referenceStats.zeroAlpha>0,'ORIGINAL_VISIBLE_AND_ZERO_ALPHA_PARTICLES_BOTH_EXERCISED');
  global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
 });

 test('observed rock projection retains legacy317 and delegation while real draw rejects stale generation and invalid prepared banks without inventing MISS particles',async()=>{
  const baseline=fs.readFileSync(path.join(site,'move-fx.js'),'utf8').replace(/\r\n/g,'\n');assert.equal(rockLegacy(currentSource),rockLegacy(baseline),'EXISTING317_FUNCTION_EXACTLY_UNCHANGED');const h=await rockHarness();
  for(const row of rockRows){let state=h.prepare(row);const {c}=h,legacy=program(path.join(sourceRoot,'move-fx.js'),row.layout),baselineLegacy=program(path.join(site,'move-fx.js'),row.layout),fallback=Math.min(row.width/1000,row.height/650),oldX={moveId:317,profile:h.profiles.get(row.species+':317'),targetSide:row.targetSide,authoredOwner064:state.x.authoredOwner064},oldEv={spa:data.spas[487],op:9,travel:false,target:11};assert.equal(legacy(oldX,oldEv,row.width,row.height,fallback),baselineLegacy(oldX,oldEv,row.width,row.height,fallback),'LEGACY317_EXACT_SAME_RESULT');
   for(const patch of [{moveId:52},{profile:{...state.x.profile,species:538}},{profile:{...state.x.profile,key:'foreign'}},{profile:{...state.x.profile,kind:'foreign'}}]){state=h.prepare(row);c.active={...state.x,...patch};const actual=h.draw();assert(actual.calls.length>0);for(const call of actual.calls){const ref=h.reference(call);assert(Math.abs(call.width-ref.width*fallback)<=1e-8*Math.max(1,call.width),'OUT_OF_SCOPE_DELEGATES_TO_EXISTING_FALLBACK');}}
   for(const patch of [{op:9},{foreignSPA:true},{travel:true,trajectoryFrames:1},{target:14}]){state=h.prepare(row);if(patch.foreignSPA)state.selected.spa={...state.selected.spa};else Object.assign(state.selected,patch);const actual=h.draw();assert(actual.calls.length>0);for(const call of actual.calls){const ref=h.reference(call);assert(Math.abs(call.width-ref.width*fallback)<=1e-8*Math.max(1,call.width),'OTHER_SPA_OPCODE_OR_TARGET_DELEGATES');}}
   state=h.prepare(row);c.active.miss=true;const miss=h.draw();assert.equal(miss.calls.length,0);assert.equal(miss.painted,false,'NATIVE_MISS_CANNOT_INVENT_STONE_IMPACT');
   for(const mutate of [s=>s.x.authoredOwner064.generation++,s=>s.x.authoredOwner064=null,s=>s.x.authoredOwner064.profile={...s.x.profile},s=>s.x.authoredOwner064.banks[row.targetSide].data={},s=>s.x.authoredOwner064.banks[row.targetSide].image={}]){state=h.prepare(row);mutate(state);assert.throws(()=>h.draw(),/native pixel extent unavailable/,'INVALID_GENERATION_OR_HELD_BANK_MUST_FAIL_CLOSED');}
   for(const key of ['ready','groundBounds']){state=h.prepare(row);const bank=state.x.authoredOwner064.banks[row.targetSide].bank,held=bank[key];try{bank[key]=key==='ready'?false:[0,0,1,0];assert.throws(()=>h.draw(),/native pixel extent unavailable/);}finally{bank[key]=held;}}
   state=h.prepare(row);const cacheKey=row.species+'-'+(row.targetSide==='p1'?'back':'front'),held=c.ROM_SPRITE_ANIM.cache[cacheKey];try{c.ROM_SPRITE_ANIM.cache[cacheKey]={...held};assert.throws(()=>h.draw(),/native pixel extent unavailable/,'STALE_CACHE_BANK_MUST_FAIL_CLOSED');}finally{c.ROM_SPRITE_ANIM.cache[cacheKey]=held;}
   global.gc?.();await new Promise(setImmediate);
  }
  global.gc?.();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400,'Original RSS400MiB');
 });
}
