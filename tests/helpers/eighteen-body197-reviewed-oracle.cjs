"use strict";
// Additive current-source reference. Original rgba-1/2 and reviewed59 remain intact.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),{TextDecoder}=require('node:util');
const sha=x=>crypto.createHash('sha256').update(x).digest('hex'),canonical=x=>x.replace(/\r\n/g,'\n'),key=r=>[r.species,r.id,r.side].join('/');
function validateReference(raw){
 assert.equal(typeof raw,'string');const portabilityRaw=fs.readFileSync(path.join(__dirname,'../fixtures/eighteen-body064/reviewed197-portability064.json'),'utf8');
 assert.equal(sha(canonical(portabilityRaw)),'ca5ced6a2bd82f0a5b812f9a0276b300c19d8d97516200bcfb7ebc53f3c797d8','Exact reviewed197 portability declaration');const portability=JSON.parse(portabilityRaw);
 assert.equal(portability.originalQualifiedFixture.canonicalLFSHA256,'134ef594780b14ef6e490d21dbc3cd118235918cd4bb4f81663d6ce9e79a4670','Original reviewed197 qualification remains immutable');
 const text=canonical(raw);assert.equal(sha(text),portability.portableFixture.canonicalLFSHA256,'Portable reviewed197 wrapper integrity');assert.equal(Buffer.byteLength(text),portability.portableFixture.bytes);
 const marker='"rows": [',at=text.indexOf(marker);assert(at>=0&&text.indexOf(marker,at+1)<0);const start=at+'"rows": '.length,end=text.lastIndexOf(']')+1;assert.equal(text.slice(end).trim(),'}');const payload=text.slice(start,end);
 assert.equal(Buffer.byteLength(payload),portability.payload.rawUTF8Bytes);assert.equal(sha(payload),portability.payload.rawUTF8SHA256,'Reviewed197 original rows payload retained verbatim');return JSON.parse(text);
}
function load(partition,fixture,originalRaw){
 assert(partition===1||partition===2,'Exact historical oracle partition');
 const prior=require('./eighteen-body59-reviewed-oracle.cjs').load(partition,fixture,originalRaw);
 const raw=new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(path.join(__dirname,'../fixtures/eighteen-body064/reviewed-dream-land-quarry197.json')));
 const F=validateReference(raw);
 assert.equal(F.schema,1);assert.equal(F.type,'REVIEWED_CURRENT_DREAM_LAND_QUARRY_LOCAL_SOURCE_ONLY');assert.equal(F.profiles,197);assert.equal(F.samples,6304);assert.equal(F.rows.length,394);assert.equal(F.neutralEndpointsExact,true);assert.equal(F.protectedTargetsNeverOverlaid,true);
 assert.deepEqual(Object.keys(F.pairs),['517','518','524','532','551','554','559']);assert.deepEqual(Object.values(F.pairs).map(x=>x.length),[32,32,17,28,29,32,27]);
 const C=F.partitions[partition-1];assert.equal(C.partition,partition);assert.equal(C.rows,partition===1?304:322);assert.equal(C.affectedRows,partition===1?218:176);assert.equal(C.affectedSamples,C.affectedRows*16);assert.equal(C.untouchedRows,C.rows-C.affectedRows);assert.equal(C.prior59Rows,partition===1?62:56);
 assert.equal(fixture.rows.length,C.rows);assert.equal(sha(canonical(originalRaw)),F.originals[partition-1].canonicalLF_SHA256);
 const original=new Map(fixture.rows.map(r=>[key(r),r])),all=new Map(),owned=new Map();assert.equal(original.size,C.rows);
 for(const r of F.rows){
  assert(!all.has(r.key),'Duplicate current-source row');all.set(r.key,r);const [species,id,side]=r.key.split('/');assert(F.pairs[species]?.includes(+id));assert(side==='p1'||side==='p2');assert.equal(r.profile.species,+species);assert.equal(r.profile.id,+id);assert.equal(r.partition,[517,518,524,532].includes(+species)?1:2);
  assert.equal(r.frames.length,16);assert.equal(new Set(r.frames.map(x=>x.frame)).size,16);
  for(const f of r.frames){assert(Number.isInteger(f.frame)&&f.frame>=0&&f.frame<=r.profile.frames);assert.match(f.rgbaSHA256,/^[a-f0-9]{64}$/);assert.equal(f.bounds.length,4);assert(f.bounds.every(Number.isInteger));assert(f.bounds[0]>0&&f.bounds[1]>0&&f.bounds[2]<192&&f.bounds[3]<160);assert(f.bounds[2]>f.bounds[0]&&f.bounds[3]>f.bounds[1]);}
  if(r.partition===partition){const q=original.get(r.key);assert(q,'Exact existing historical row required');assert.equal(q.target,false,'No protected target replacement');assert.deepEqual(q.profile,r.profile,'Exact genuine provider profile');assert.equal(q.frames.length,16);assert.deepEqual(r.frames.map(x=>x.frame),q.frames.map(x=>x.frame),'Every old frame retains its original position');assert.deepEqual(r.frames[0],q.frames[0]);assert.deepEqual(r.frames.at(-1),q.frames.at(-1));owned.set(r.key,r);}
 }
 assert.equal(all.size,394);assert.equal(owned.size,C.affectedRows);for(const [species,ids]of Object.entries(F.pairs))if(([517,518,524,532].includes(+species)?1:2)===partition)for(const id of ids)for(const side of ['p1','p2'])assert(owned.has([species,id,side].join('/')),'Missing exact profile/view');
 const used=new Set();let affected=0,untouched=0,samples=0;
 return {frames(row){const k=key(row);assert(!used.has(k),'Original oracle row must execute once');used.add(k);assert.strictEqual(original.get(k),row);const previous=prior.frames(row),replacement=owned.get(k);if(replacement){assert.strictEqual(previous,row.frames,'Current scope must not overwrite reviewed59');affected++;samples+=replacement.frames.length;return replacement.frames;}untouched++;return previous;},finish(){prior.finish();assert.equal(used.size,C.rows);assert.equal(affected,C.affectedRows);assert.equal(untouched,C.untouchedRows);assert.equal(samples,C.affectedSamples);assert.equal(affected+untouched,C.rows);}};
}
module.exports={load,validateReference};
