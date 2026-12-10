'use strict';
// Metadata-only UNIT provider. No Session/Dex replacement and no shared host VM.
const assert=require('node:assert/strict'),vm=require('node:vm'),L=require('../liepard-protocol064/strict-loader.cjs');
const Lifetime=require('./scalar-lifetime-diagnostic.cjs');
let pristine=null;
function container(value,where){
 if(value===null)return 'null';
 const type=typeof value;
 assert(!['function','symbol'].includes(type),where+': non-data value');
 if(type!=='object')return type;
 const proto=Object.getPrototypeOf(value);
 if(proto===null)return 'null-object';
 const descriptor=Object.getOwnPropertyDescriptor(proto,'constructor');
 const name=descriptor&&Object.hasOwn(descriptor,'value')&&typeof descriptor.value==='function'?descriptor.value.name:null;
 if(Array.isArray(value)){assert.equal(name,'Array',where+': array prototype');return 'array';}
 assert.equal(name,'Object',where+': non-plain prototype');
 assert.equal(Object.getPrototypeOf(proto),null,where+': custom prototype');
 return 'object';
}
function exact(source,copy,where='catalog',forward=new WeakMap(),reverse=new WeakMap()){
 const kind=container(source,where);assert.equal(container(copy,where),kind,where+': type');
 if(source===null||typeof source!=='object'){assert(Object.is(source,copy),where+': primitive changed');return;}
 if(forward.has(source)){assert.equal(forward.get(source),copy,where+': alias changed');return;}
 assert(!reverse.has(copy),where+': distinct source nodes were merged');forward.set(source,copy);reverse.set(copy,source);
 const keys=Reflect.ownKeys(source);assert(keys.every(key=>typeof key==='string'),where+': symbol field');
 assert.deepEqual(Reflect.ownKeys(copy),keys,where+': own fields/order/array holes');
 for(const key of keys){
  const a=Object.getOwnPropertyDescriptor(source,key),b=Object.getOwnPropertyDescriptor(copy,key);
  assert(Object.hasOwn(a,'value')&&Object.hasOwn(b,'value'),where+'.'+key+': accessor');
  exact(a.value,b.value,where+'.'+key,forward,reverse);
 }
}
function freeze(value,seen=new WeakSet()){
 if(value===null||typeof value!=='object'||seen.has(value))return value;seen.add(value);
 for(const key of Reflect.ownKeys(value))freeze(Object.getOwnPropertyDescriptor(value,key).value,seen);
 return Object.freeze(value);
}
function derive(){
 // All producer references are local to this synchronous function. Only native
 // structured-cloned data escapes; no VM function, Module or context is retained.
 const c={};c.window=c;vm.createContext(c);
 L.run(c,'assets/battle-data.js');L.run(c,'battle-sim.js');
 const source={moves:c.GEN5.moves,species:c.GEN5.species};
 assert(Array.isArray(source.moves)&&source.moves.length>0&&Array.isArray(source.species)&&source.species.length>0);
 const copy=structuredClone(source);exact(source,copy);
 return freeze(copy);
}
function catalog(){if(pristine===null)pristine=derive();return pristine;}
const allowed=key=>key==='moves'||key==='species';
function fresh(){
 Lifetime.capture('catalog.beforeFresh');try{
 const source=catalog(),copy=structuredClone(source);exact(source,copy);
 return new Proxy(copy,{
  get(target,key,receiver){assert(allowed(key),'Metadata UNIT does not provide GEN5.'+String(key));return Reflect.get(target,key,receiver);},
  set(target,key,value,receiver){assert(allowed(key),'Unexpected GEN5 metadata key');return Reflect.set(target,key,value,receiver);},
  defineProperty(target,key,descriptor){assert(allowed(key),'Unexpected GEN5 metadata key');return Reflect.defineProperty(target,key,descriptor);}
 });
 }finally{Lifetime.capture('catalog.afterFresh');}
}
module.exports=Object.freeze({fresh,assertExact(value){exact(catalog(),value);}});
