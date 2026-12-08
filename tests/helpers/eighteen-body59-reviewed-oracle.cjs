"use strict";
// Metadata-only overlay for59 reviewed new source-owned pairs. Historical
// rgba-1/2 stay immutable; every original draw/assert/counter still executes.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{TextDecoder}=require('node:util');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex'),canonical=x=>x.replace(/\r\n/g,'\n'),key=r=>[r.species,r.id,r.side].join('/');
function load(partition,fixture,originalRaw){
 assert(partition===1||partition===2,'Exact historical oracle partition');
 const raw=new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(path.join(__dirname,'../fixtures/eighteen-body064/reviewed-throh-sawk59.json')));
 assert.equal(sha(canonical(raw)),'62dcc9698205ba4c71a4d9e02fce590c68c6ae9b1e33972038da42c6ad561bc6');const F=JSON.parse(raw);
 assert.equal(F.schema,1);assert.equal(F.profiles,59);assert.equal(F.samples,1888);assert.equal(F.rows.length,118);assert.equal(F.neutralEndpointsExact,true);assert.equal(F.protected317NeverOverlaid,true);
 assert.deepEqual(Object.keys(F.pairs),['538','539']);assert.equal(F.pairs['538'].length,31);assert.equal(F.pairs['539'].length,28);
 const C=F.partitions[partition-1];assert.equal(C.partition,partition);assert.equal(fixture.rows.length,C.rows);assert.equal(sha(canonical(originalRaw)),F.originals[partition-1].canonicalLF_SHA256);
 const all=new Map(),owned=new Map(),original=new Map(fixture.rows.map(r=>[key(r),r]));assert.equal(original.size,C.rows);
 for(const r of F.rows){
  assert(!all.has(r.key),'Duplicate reviewed row');all.set(r.key,r);const q=r.originalRow;
  assert.equal(r.key,key(q));assert(q.species===538||q.species===539);assert(q.side==='p1'||q.side==='p2');assert.notEqual(q.id,317);assert.equal(q.target,false);assert(F.pairs[q.species].includes(q.id));assert.equal(r.partition,q.species===538?1:2);
  assert.equal(r.frames.length,16);assert.equal(q.frames.length,16);assert.equal(new Set(r.frames.map(x=>x.frame)).size,16);
  for(let i=0;i<16;i++){const f=r.frames[i];assert.equal(f.frame,q.frames[i].frame);assert.match(f.rgbaSHA256,/^[a-f0-9]{64}$/);assert.equal(f.bounds.length,4);assert(f.bounds.every(Number.isInteger));assert(f.bounds[0]>0&&f.bounds[1]>0&&f.bounds[2]<192&&f.bounds[3]<160);assert(f.bounds[2]>f.bounds[0]&&f.bounds[3]>f.bounds[1]);}
  assert.deepEqual(r.frames[0],q.frames[0]);assert.deepEqual(r.frames.at(-1),q.frames.at(-1));assert(new Set(r.frames.map(x=>x.rgbaSHA256)).size>1,'Reviewed local gesture is not the obsolete static oracle');
  if(r.partition===partition){assert.deepEqual(original.get(r.key),q,'Historical row/profile/keys must remain exact');owned.set(r.key,r);}
 }
 assert.equal(owned.size,C.affectedRows);assert.equal(all.size,118);
 for(const id of F.pairs[C.species])for(const side of ['p1','p2'])assert(owned.has([C.species,id,side].join('/')),'Missing exact profile/view');
 const used=new Set();let affected=0,untouched=0,samples=0;
 return {frames(row){const k=key(row);assert(!used.has(k),'Original oracle row must execute once');used.add(k);assert.strictEqual(original.get(k),row);const replacement=owned.get(k);if(replacement){affected++;samples+=replacement.frames.length;return replacement.frames;}untouched++;return row.frames;},
  finish(){assert.equal(used.size,C.rows);assert.equal(affected,C.affectedRows);assert.equal(untouched,C.untouchedRows);assert.equal(samples,C.affectedSamples);assert.equal(affected+untouched,C.rows);}};
}
module.exports={load};
