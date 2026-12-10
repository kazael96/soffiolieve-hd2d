'use strict';
// Lexical capability UNIT, complemented by the genuine whole-MFX UI tests.
// Actual source fragments only; never compile an inverse/historical projection.
const vm=require('node:vm'),assert=require('node:assert/strict'),L=require('./liepard-protocol064/strict-loader.cjs'),lineage=require('./native-rocktomb-four-lineage064.cjs');
module.exports.register=function registerSessionCapability064(test){
 test('eager actual MFX Session capability preserves genuine same-VM identity and never upgrades metadata-only or inherited namespaces',()=>{
  const raw=L.read('move-fx.js');lineage.whole('move-fx.js',raw.text);
  function line(prefix){const rows=raw.text.split(/\r?\n/).filter(value=>value.startsWith(prefix));assert.equal(rows.length,1);return rows[0];}
  const declaration=line(' const materialNativeSession5683='),guard=line(' function materialNativeSessionCurrent5683(');
  function install(c){vm.runInContext(declaration+'\n'+guard+'\nwindow.readSessionCapability064=materialNativeSessionCurrent5683;',c,{filename:raw.file+':actual-lexical-capability-only'});return c.readSessionCapability064;}
  const c={};c.window=c;vm.createContext(c);for(const file of ['assets/battle-data.js','battle-sim.js'])L.run(c,file);
  assert(Object.hasOwn(c.GEN5,'Session'),'Original exported own constructor');
  const owner=new c.GEN5.Session([{name:'Snivy',level:25,moves:[33]}],[{name:'Patrat',level:25,moves:[33]}],{seed:[1,2,3,4]}),native=c.GEN5,check=install(c);
  assert(check(owner));const act=owner.act;owner.act=act.bind(owner);assert.equal(check(owner),false);delete owner.act;assert(check(owner));
  const proto=native.Session.prototype,original=proto.act;
  try{proto.act=original.bind(null);assert.equal(check(owner),false);}finally{proto.act=original;}
  assert(check(owner));c.GEN5={moves:native.moves,species:native.species};assert.equal(check(owner),false);c.GEN5=native;assert(check(owner));
  const catalogue=structuredClone({moves:native.moves,species:native.species});let unsupportedReads=0;
  const metadata=new Proxy(catalogue,{get(target,key,receiver){if(!['moves','species'].includes(key)){unsupportedReads++;throw Error('Metadata does not offer '+String(key));}return Reflect.get(target,key,receiver);}});
  for(const namespace of [metadata,Object.create(native),undefined]){
   const local={GEN5:namespace};local.window=local;vm.createContext(local);const absent=install(local);assert.equal(absent(owner),false);assert.equal(unsupportedReads,0,'No unavailable API access');local.GEN5=native;assert.equal(absent(owner),false,'No delayed capture or capability upgrade');
  }
 });
};
