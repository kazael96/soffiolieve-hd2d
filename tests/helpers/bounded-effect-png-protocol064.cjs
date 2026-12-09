'use strict';
// Actual original PNG decode into CPU surfaces + original RuntimeAssets.
// Declared synchronous effect transport; existing native-bank and audio IO
// retain their original hooks. No browser/GPU/network/audio approval claim.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const pinsText=fs.readFileSync(path.join(__dirname,'../fixtures/bounded-effect-png064.json'),'utf8').replace(/\r\n/g,'\n');
assert.equal(sha(pinsText),'50f0567a2c51ea4ce02e8cdc5509bb9f9769423b9dbb7e2527a3bac10668d754','Original effect/background PNG metadata changed');
const pins=JSON.parse(pinsText);assert.equal(pins.originalArchiveSHA256,'2451b9f6531a90bcec395037624de300fa16a2e49f88becbe2701969a77176d6');assert.equal(Object.keys(pins.files).length,2771);
module.exports=function installBoundedPNGProtocol064(c,{site,source,loadProgram}={}){
 assert(vm.isContext(c));const root=c.window||c;
 site=path.resolve(site||process.env.SOFFIOLIEVE_TEST_SITE||path.join(__dirname,'../../_site'));
 source=path.resolve(source||process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(__dirname,'../../src'));
 const decode=require('./native-png.cjs'),Canvas=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),reads=[];
 function makeVerifiedEffectImage(){
  const image=Canvas.createCanvas(1,1);image.complete=false;image.naturalWidth=0;image.naturalHeight=0;
  let url;
  Object.defineProperty(image,'src',{configurable:true,get(){return url;},set(request){
   assert.equal(typeof request,'string');assert(/^assets\/(?:move-fx\/[0-9]+-[0-9]+|battle-backgrounds\/[0-9]+)\.png(?:\?asset_retry=[12])?$/.test(request),'Explicit original effect/background PNG domain');
   const relative=request.split('?')[0],file=path.resolve(site,relative);
   assert(file.startsWith(site+path.sep));const expected=pins.files[relative];assert(expected&&/^[a-f0-9]{64}$/.test(expected.sha256),'Pinned original PNG required: '+relative);
   const raw=fs.readFileSync(file);assert.equal(raw.length,expected.bytes);assert.equal(sha(raw),expected.sha256,'Original PNG RAW changed: '+relative);
   const pixels=decode(raw);this.width=this.naturalWidth=pixels.width;this.height=this.naturalHeight=pixels.pixels.length/pixels.width/4;
   assert(Number.isInteger(this.height)&&this.height>0&&this.width>0);
   const rgba=new Uint8ClampedArray(pixels.pixels.buffer,pixels.pixels.byteOffset,pixels.pixels.byteLength);
   this.getContext('2d').putImageData(new Canvas.ImageData(rgba,this.width,this.height),0,0);
   this.data=pixels.pixels;this.__texture=relative;this.complete=true;url=request;
   reads.push(Object.freeze({relative,sha256:expected.sha256,width:this.width,height:this.height}));this.onload?.({type:'load',target:this});
  }});
  return image;
 }
 for(const name of ['setTimeout','clearTimeout']){if(typeof root[name]!=='function')root[name]=c[name];assert.equal(typeof root[name],'function','Declared original timer transport '+name);}
 const previous=root.RuntimeAssets;
 if(loadProgram!==undefined){assert.equal(typeof loadProgram,'function');loadProgram('runtime-assets.js');}
 else vm.runInContext(fs.readFileSync(path.join(source,'runtime-assets.js'),'utf8'),c,{filename:'runtime-assets.js:actual-bounded-PNG-protocol'});
 const api=root.RuntimeAssets,loader=api.create({makeImage:makeVerifiedEffectImage});
 // Existing declared byte/audio/recovery transports must retain their exact
 // identities. Replace only the newly required image entry point in that case.
 const service=previous||api,originalImage=service.image;
 service.image=function(src){return /^assets\/(?:move-fx|battle-backgrounds)\//.test(src)?loader.image(src):Reflect.apply(originalImage,service,arguments);};
 root.RuntimeAssets=service;
 if(root!==c)c.RuntimeAssets=root.RuntimeAssets;
 return Object.freeze({reads,service:root.RuntimeAssets,scope:'Original PNG decode and bounded RuntimeAssets protocol only'});
};
