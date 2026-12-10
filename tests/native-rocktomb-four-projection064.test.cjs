'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'')),fixture=read(path.join(__dirname,'fixtures/rocktomb-four064/projection.json')),C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
const repo=path.resolve(__dirname,'..'),source=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),site=process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'),text=fs.readFileSync(path.join(site,'assets/move-fx-data.js'),'utf8'),data=JSON.parse(text.slice('window.ROM_MOVE_FX='.length).trim().replace(/;$/,''));
function program(file,layout){const source=fs.readFileSync(file,'utf8'),start=source.indexOf(' function nativeParticleUnit064('),end=source.indexOf('\n function nativeParticleTarget064(',start);assert(start>=0&&end>start);const c={data,BattleGround:{layout:()=>layout},calibratedSlap064:()=>false,failPresentation:(x,e)=>{throw e;}};vm.createContext(c);vm.runInContext(source.slice(start,end),c,{filename:file+':original-unit-function'});return c.nativeParticleUnit064;}

test('all four composed owners project original Rock Tomb particles from the actual prepared native banks and reject invalid extents',async()=>{
 const c={document:{createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}},RuntimeAssets:{json:async rel=>read(path.join(site,rel)),image:async rel=>{const im=await C.loadImage(fs.readFileSync(path.join(site,rel)));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}}};c.window=c;vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(source,'pokemon-anim.js'),'utf8'),c);let checked=0;
 for(const species of [506,511,513,515]){await c.ROM_SPRITE_ANIM.prepare([{id:species,back:false},{id:species,back:true}],{gate:false});const actualBounds=Object.fromEntries(['front','back'].map(view=>{const bank=c.ROM_SPRITE_ANIM.cache[species+'-'+view];assert(bank?.ready&&bank.data&&bank.image);return[view,Array.from(bank.groundBounds)];}));
  for(const row of fixture.layouts){const W=row.width,H=row.height,layout=row.layout,fallback=Math.min(W/1000,H/650),after=program(path.join(source,'move-fx.js'),layout);
   for(const targetSide of ['p1','p2'])for(const target of [0,11]){const bounds=actualBounds[targetSide==='p1'?'back':'front'],bank={ready:true,groundBounds:bounds.slice()},x={moveId:317,profile:fixture.profiles[species],targetSide,authoredOwner064:{banks:{[targetSide]:{bank}}}},ev={spa:data.spas[487],op:9,travel:false,target};const nativeScale=layout[targetSide].height/(bounds[3]-bounds[1]);assert.notEqual(nativeScale,fallback);assert(Math.abs(after(x,ev,W,H,fallback)-nativeScale)<=4*Number.EPSILON*Math.max(1,Math.abs(nativeScale)));checked++;
    for(const patch of [{moveId:52},{profile:{...x.profile,species:495}},{profile:{...x.profile,key:'foreign'}},{authoredOwner064:null}])assert.equal(after({...x,...patch},ev,W,H,fallback),fallback);
    for(const patch of [{spa:data.spas[700]},{op:8},{travel:true},{target:14}])assert.equal(after(x,{...ev,...patch},W,H,fallback),fallback);
    for(const bad of [{ready:false,groundBounds:bounds},{ready:true,groundBounds:[0,0,1,0]},{ready:true,groundBounds:[0,0,1,NaN]}])assert.throws(()=>after({...x,authoredOwner064:{banks:{[targetSide]:{bank:bad}}}},ev,W,H,fallback),/native pixel extent unavailable/);
   }
  }
 }assert.equal(checked,48);
 
});
