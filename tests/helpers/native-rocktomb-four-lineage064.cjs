'use strict';
// Current text executes; historical projections are comparison guards only.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const fixtures=path.resolve(__dirname,'../fixtures'),LF=s=>s.replace(/\r\n/g,'\n'),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
const raw=fs.readFileSync(path.join(fixtures,'native-rocktomb-four-lineage064.json'));assert.equal(sha(LF(raw.toString('utf8'))),'e1ccbb45f32d309ed912d11d6d2c1cca7a8757f019735987f587aa2b70c687fb','NATIVE536_FOUR_ROCKTOMB_FIXTURE_CHANGED');const F=JSON.parse(raw),has=n=>Object.hasOwn(F.programs,n);
function sizeHash(s,q){assert.equal(Buffer.byteLength(s),q.bytes,'NATIVE536_FOUR_ROCKTOMB_BYTES');assert.equal(sha(s),q.sha256,'NATIVE536_FOUR_ROCKTOMB_SHA');}
function historical(role){const q=F.history[role],s=LF(fs.readFileSync(path.join(fixtures,q.file),'utf8').replace(/^\uFEFF/,''));assert.equal(sha(s),q.canonicalLFSHA256,'NATIVE536_FOUR_ROCKTOMB_HISTORY_CHANGED');return JSON.parse(s);}
function whole(name,text){assert(has(name),'NATIVE536_FOUR_ROCKTOMB_UNLISTED');const q=F.programs[name];let s=LF(text);sizeHash(s,q.currentLF);for(const op of q.inverseLF.slice().reverse()){assert.equal(s.split(op.after).length,2,'NATIVE536_FOUR_ROCKTOMB_HUNK_CHANGED');s=s.replace(op.after,op.before);}sizeHash(s,q.beforeLF);return s;}
function outsideMoveFX(text){let s=LF(text);for(const op of F.programs['move-fx.js'].inverseLF.slice().reverse()){const begin=' function nativeTynamoFrame064(record){',end=' function nativeTynamoDrawDescriptor064(side){',a=s.indexOf(begin),b=s.indexOf(end,a),i=s.indexOf(op.after);assert(a>=0&&b>a&&i>=0&&s.indexOf(op.after,i+1)<0,'NATIVE536_FOUR_ROCKTOMB_NATIVEFRAME_BOUNDARY');assert(i+op.after.length<=a||i>=b,'NATIVE536_FOUR_ROCKTOMB_OUTSIDE_HUNK_RELOCATED');s=s.replace(op.after,op.before);}return s;}
// Source-admission comparisons only. None of these strings may be compiled.
// One exact fixture-approved compact coordinate chain per declared program.
// Retain current text and scalar witness positions; never retain full historical stages.
const comparisonStageCache064=new Map();
function uniqueComparisonAt064(text,chunk,label){const i=text.indexOf(chunk);assert(chunk.length&&i>=0&&text.indexOf(chunk,i+1)<0,label);return i;}
function comparisonStages064(name,now){
 assert(has(name),'NATIVE536_FOUR_ROCKTOMB_UNLISTED');const q=F.programs[name];sizeHash(now,q.currentLF);
 const cached=comparisonStageCache064.get(name);if(cached){assert.equal(cached.now,now,'Exact current source for bounded comparison cache');return cached;}
 let stage=whole(name,now);const positions=[],witnessStarts=[];
 for(const op of q.inverseLF){const at=uniqueComparisonAt064(stage,op.before,'Unique forward source admission');positions.push(at);stage=stage.slice(0,at)+op.after+stage.slice(at+op.before.length);const witness=uniqueComparisonAt064(stage,op.after,'Original admitted stage witness');assert.equal(witness,at,'Inserted witness retains its exact original-stage coordinate');witnessStarts.push(witness);}
 assert.equal(stage,now,'Forward source admission reconstructs actual current text');
 const result={now,positions,witnessStarts,ops:q.inverseLF};comparisonStageCache064.set(name,result);assert(comparisonStageCache064.size<=Object.keys(F.programs).length,'Nine declared comparison programs only');return result;
}
function liftComparisonSpan064(chain,startStage,span){
 span={start:span.start,end:span.end};
 for(let i=startStage;i<chain.ops.length;i++){
  const op=chain.ops[i],at=chain.positions[i],end=at+op.before.length,delta=op.after.length-op.before.length;
  assert(op.after.length,'No source admission may erase its complete witness');
  if(span.end<=at)continue;
  if(span.start>=end){span.start+=delta;span.end+=delta;}
  else{span.start=Math.min(span.start,at);span.end=Math.max(at+op.after.length,span.end+delta);}
 }
 assert(span.start>=0&&span.end>span.start&&span.end<=chain.now.length,'Valid mapped current comparison span');
 const text=chain.now.slice(span.start,span.end);assert.equal(uniqueComparisonAt064(chain.now,text,'Mapped current source witness must occur once'),span.start);return text;
}
function currentWitness064(name,now,index){
 const chain=comparisonStages064(name,now);assert(Number.isInteger(index)&&index>=0&&index<chain.ops.length);const op=chain.ops[index],direct=now.indexOf(op.after);
 if(direct>=0){uniqueComparisonAt064(now,op.after,'Direct current source witness must occur once');return op.after;}
 const start=chain.witnessStarts[index];return liftComparisonSpan064(chain,index+1,{start,end:start+op.after.length});
}
function currentChunk064(name,now,chunk){
 const chain=comparisonStages064(name,now),direct=now.indexOf(chunk);if(direct>=0){uniqueComparisonAt064(now,chunk,'Current supplied source witness');return chunk;}
 let stage=chain.now;for(let i=chain.ops.length-1;i>=0;i--){const op=chain.ops[i],where=uniqueComparisonAt064(stage,op.after,'Exact reverse comparison stage');stage=stage.slice(0,where)+op.before+stage.slice(where+op.after.length);const at=stage.indexOf(chunk);if(at>=0){uniqueComparisonAt064(stage,chunk,'Supplied historical-stage witness');return liftComparisonSpan064(chain,i,{start:at,end:at+chunk.length});}}
 assert.fail('Supplied comparison witness absent from every exact source stage');
}
function actualComparisonSource064(name){
 assert(has(name),'NATIVE536_FOUR_ROCKTOMB_UNLISTED');const repo=path.resolve(__dirname,'../..'),source=process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(repo,'src'),candidate=path.join(source,name),file=fs.existsSync(candidate)?candidate:path.join(repo,'src',name),raw=fs.readFileSync(file),text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(text,'utf8').equals(raw),'Strict actual source UTF8 roundtrip');const now=LF(text);sizeHash(now,F.programs[name].currentLF);return now;
}
function currentMoveFXWitnesses(chunks){const name='move-fx.js',now=actualComparisonSource064(name);return Object.freeze([...chunks.map(chunk=>currentChunk064(name,now,chunk)),...F.programs[name].inverseLF.map((_,i)=>currentWitness064(name,now,i))]);}

function projectContract(value){const old=historical('contract'),expected={...old,...F.contractFields,sourceLFHashes:{...old.sourceLFHashes,...F.contractFields.rockTombFourLineage.sourceLFHashes}};assert.deepEqual(value,expected,'NATIVE536_FOUR_ROCKTOMB_CONTRACT_MIGRATION_ONLY');return old;}
function projectActualFixture(value){const old=historical('actual');assert.deepEqual(value,{...old,sourceContract:F.actualSourceContract},'NATIVE536_FOUR_ROCKTOMB_ACTUAL_MIGRATION_ONLY');return old;}
function projectAmbient(value){const old=historical('ambient'),expected=JSON.parse(JSON.stringify(old));expected.programs.species.canonicalLFSHA256=F.programs['species-moves.js'].currentLF.sha256;expected.programs.renderer.canonicalLFSHA256=F.programs['pokemon-anim.js'].currentLF.sha256;expected.rockTombFourSpeciesMigration=F.ambientMigration;assert.deepEqual(value,expected,'Ambient migration permits only explicit twenty-two body source admission; NATIVE536_FOUR_ROCKTOMB_AMBIENT_MIGRATION_ONLY');return old;}
module.exports=Object.freeze({has,whole,outsideMoveFX,currentMoveFXWitnesses,currentWitness064,currentChunk064,projectContract,projectActualFixture,projectAmbient,currentLFHashes:Object.freeze(Object.fromEntries(Object.entries(F.programs).map(([n,q])=>[n,q.currentLF.sha256]))),get moveFXReviewedChunks(){return currentMoveFXWitnesses([]);}});
