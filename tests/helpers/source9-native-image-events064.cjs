'use strict';
// Fixture-only native602 pattern: real Image, ordinary callback assignment.
// Never redefine src, callbacks, complete, dimensions, decode or a prototype.
const assert=require('node:assert/strict');
function create(C,mark=()=>{}){
 const records=[];
 class FixtureImage{
  constructor(){
   mark('bridge.before.constructor');const image=new C.Image();mark('bridge.after.constructor');const listeners={load:[],error:[]};
   image.addEventListener=(type,fn,options={})=>{assert(type==='load'||type==='error');assert.equal(typeof fn,'function');if(!listeners[type].some(r=>r.fn===fn))listeners[type].push({fn,once:!!options?.once});};
   image.removeEventListener=(type,fn)=>{const a=listeners[type];if(a){const n=a.findIndex(r=>r.fn===fn);if(n>=0)a.splice(n,1);}};
   function emit(type,error){mark('bridge.native.'+type);records.push({type,error:error?String(error.message||error):null});for(const row of listeners[type].slice()){const i=listeners[type].indexOf(row);if(i<0)continue;if(row.once)listeners[type].splice(i,1);row.fn.call(image,{type,target:image,error});}}
   image.onload=()=>emit('load');image.onerror=error=>emit('error',error);return image;
  }
 }
 return{Image:FixtureImage,records};
}
module.exports={create};
