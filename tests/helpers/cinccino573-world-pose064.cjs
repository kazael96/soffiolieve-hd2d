'use strict';
// Numerical pose fixtures must supply the actual material now
// required by573/21. Full original R6.prepare, original JSON and decoded PNGs;
// no fabricated ready bank, class, turn outcome, browser or Game-frame claim.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
module.exports=async function prepareCinccinoWorldMaterial064(c,{site,read}){
 assert(vm.isContext(c));site=path.resolve(site);
 const C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas');
 c.setTimeout=setTimeout;c.clearTimeout=clearTimeout;c.performance=performance;c.scheduler={yield:()=>new Promise(setImmediate)};
 if(!c.document)c.document={hidden:false,createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}};
 function asset(relative){assert(/^assets\/animated\/573-(?:front|back)\.(?:png|json)$/.test(relative),'Explicit original Cinccino material only');return fs.readFileSync(path.join(site,relative));}
 assert.equal(c.RuntimeAssets,undefined,'Fixture must declare any additional existing IO explicitly');
 c.RuntimeAssets={async json(relative){const raw=asset(relative),text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(text).equals(raw));return JSON.parse(text);},async image(relative){const image=await C.loadImage(asset(relative));for(const[name,key]of [['naturalWidth','width'],['naturalHeight','height']])if(image[name]===undefined)Object.defineProperty(image,name,{get(){return image[key];}});assert(image.complete&&image.naturalWidth>0&&image.naturalHeight>0);return image;}};
 if(!c.ROM_SPRITE_ANIM)vm.runInContext(read('pokemon-anim.js'),c,{filename:'pokemon-anim.js:actual-prepared-Cinccino-material'});
 await c.ROM_SPRITE_ANIM.prepare(['573-front','573-back']);
 for(const view of ['front','back']){const bank=c.ROM_SPRITE_ANIM.cache['573-'+view];assert(bank?.ready&&bank.image.complete&&bank.image.naturalWidth>0);assert(Array.isArray(bank.groundBounds)&&bank.groundBounds.length===4&&bank.groundBounds.every(Number.isFinite));}
 return c.ROM_SPRITE_ANIM;
};
