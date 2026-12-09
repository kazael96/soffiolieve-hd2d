const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),actualOrdinaryClockSevenStages064=require(process.env.SOFFIOLIEVE_SOURCE9_SCHEDULER||'../scripts/unit-test-groups.cjs'),actualNativeRigStages133064=actualOrdinaryClockSevenStages064.beforeOrdinaryClockSeven064;

// New file is excluded only from each historical inventory comparison below.
// The existing final callback also verifies the real complete467/93 map.
const ordinaryClockSchedulerRaw064=fs.readFileSync(path.join(__dirname,'fixtures/ordinary-clock-seven-scheduler064.json'),'utf8').replace(/\r\n/g,'\n');
assert.equal(require('node:crypto').createHash('sha256').update(ordinaryClockSchedulerRaw064).digest('hex'),'7ed1f1506a3b2200c1a68c8f7276a447569771ef7bcd1b09cc5a0ceb780f7028');
const ordinaryClockScheduler064=JSON.parse(ordinaryClockSchedulerRaw064);
function ordinaryClockTextForHistoricalComparison064(text){return text.replace(/\r\n/g,'\n').replace(ordinaryClockScheduler064.operation.after,ordinaryClockScheduler064.operation.before);}
function verifyActualOrdinaryClockScheduler064(text){const c=text.replace(/\r\n/g,'\n'),q=ordinaryClockScheduler064;assert.equal(Buffer.byteLength(c),q.currentLF.bytes,'Ordinary clock scheduler bytes');assert.equal(require('node:crypto').createHash('sha256').update(c).digest('hex'),q.currentLF.sha256,'Ordinary clock scheduler SHA');assert.equal(c.split(q.operation.after).length-1,1,'One exact new owner suffix');const b=ordinaryClockTextForHistoricalComparison064(c);assert.equal(Buffer.byteLength(b),q.beforeLF.bytes);assert.equal(require('node:crypto').createHash('sha256').update(b).digest('hex'),q.beforeLF.sha256);return b;}

// All previous callbacks below retain their exact prior91-owner comparison
// domain. The final new callback checks the actual92 map and full-file union.
const liveStages064=(files,options)=>actualNativeRigStages133064.beforeNativeRig064(files,options);
const rig133Raw=fs.readFileSync(path.join(__dirname,'fixtures/minccino-rig-scheduler133064.json'),'utf8').replace(/\r\n/g,'\n');
assert.equal(require('node:crypto').createHash('sha256').update(rig133Raw).digest('hex'),'ea54b68809428efb6a86c8fd9bdf46b85fcd43a3c40ce7941a105a5953e3a7c6');
const rig133=JSON.parse(rig133Raw),rigSHA133=s=>require('node:crypto').createHash('sha256').update(s).digest('hex');
function rigTextForHistoricalComparison133064(text){return ordinaryClockTextForHistoricalComparison064(text).replace(rig133.operation.after,rig133.operation.before);}
function verifyActualRigScheduler133064(text){const c=ordinaryClockTextForHistoricalComparison064(text);assert.equal(Buffer.byteLength(c),rig133.currentLF.bytes,'Native rig133 scheduler bytes');assert.equal(rigSHA133(c),rig133.currentLF.sha256,'Native rig133 scheduler SHA');assert.equal(c.split(rig133.operation.after).length-1,1);const b=rigTextForHistoricalComparison133064(c);assert.equal(Buffer.byteLength(b),rig133.beforeLF.bytes);assert.equal(rigSHA133(b),rig133.beforeLF.sha256);return b;}
verifyActualRigScheduler133064(fs.readFileSync(path.resolve(process.env.SOFFIOLIEVE_SOURCE9_SCHEDULER||path.join(__dirname,'../scripts/unit-test-groups.cjs')),'utf8'));

const tepigSchedulerCrypto064=require('node:crypto'),tepigSchedulerSHA064=s=>tepigSchedulerCrypto064.createHash('sha256').update(s).digest('hex');

// New suffix is an exact comparison-only migration. Historical tests below
// inspect the historical argv view; only the final direct check admits91.
const bpSchedulerRaw064=fs.readFileSync(path.join(__dirname,'fixtures/battle-presentation-scheduler064.json'),'utf8');
assert.equal(tepigSchedulerSHA064(bpSchedulerRaw064.replace(/\r\n/g,'\n')),'761482759fcf8e26925a60aab4d78024c7f80375e672789cb41469a1d55b604c','Exact BP scheduler comparison metadata');
const bpScheduler064=JSON.parse(bpSchedulerRaw064);
function preBattlePresentationScheduler064(text,inheritedForeign=false){const s=rigTextForHistoricalComparison133064(text),q=bpScheduler064;if(inheritedForeign){const prior=inheritedSchedulerForeign064(s,q,q.currentLF,q.beforeLF);if(prior!==null)return prior;}if(Buffer.byteLength(s)===q.beforeLF.bytes&&tepigSchedulerSHA064(s)===q.beforeLF.sha256)return s;assert.equal(Buffer.byteLength(s),q.currentLF.bytes,'BP scheduler current bytes');assert.equal(tepigSchedulerSHA064(s),q.currentLF.sha256,'BP scheduler current SHA');assert.equal(s.split(q.operation.after).length-1,1);const prior=s.replace(q.operation.after,q.operation.before);assert.equal(Buffer.byteLength(prior),q.beforeLF.bytes);assert.equal(tepigSchedulerSHA064(prior),q.beforeLF.sha256);return prior;}
// Reverse only the one scheduling operation as data; no historical source is
// compiled. The new direct contract below checks the current actual91 map.
function stages(files,options={}){const actual=liveStages064(files,options),selected=files.filter(f=>path.basename(f)==='battle-presentation064.test.cjs');if(!selected.length)return actual;assert.equal(selected.length,1);const bounded=actual.at(-1),file=selected[0];assert.equal(bounded[0],'unit-battle-presentation064');assert.equal(bounded[2].at(-1),file);const prior=actual.slice(0,-1).map(q=>[q[0],q[1],q[2].slice()]),ordinary=prior.filter(q=>/^unit-[0-9]+-of-[0-9]+$/.test(q[0])),latePhysical=prior.filter(q=>q[0]==='unit-isolated-opelucid-returns').flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs'))),ordered=[...ordinary.flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs'))),...latePhysical,file].sort(),n=Math.min(options.groups??8,ordered.length),index=ordered.indexOf(file),label='unit-'+(index%n+1)+'-of-'+n;let owner=prior.find(q=>q[0]===label);if(!owner){const windows=options.windows??process.platform==='win32',flags=['--test',...(windows?[require('../scripts/node-test-options.cjs').isolationFlag(options.nodeVersion)]:['--test-concurrency=2'])];owner=[label,bounded[1],flags];let insert=prior.findIndex(q=>!/^unit-[0-9]+-of-[0-9]+$/.test(q[0])||+q[0].split('-')[1]>index%n+1);if(insert<0)insert=prior.length;prior.splice(insert,0,owner);}const first=owner[2].findIndex(a=>a.endsWith('.test.cjs')),at=(first<0?owner[2].length:first)+Math.floor(index/n);owner[2].splice(at,0,file);return prior;}

// Current SOURCE9 text is compared to an explicitly archived actual64-owner
// reference. The inverse string is never compiled; old historical tests retain
// their original reference and all original callbacks/counts/assertions.
const source9SchedulerFixturePath064=path.resolve(process.env.SOFFIOLIEVE_SOURCE9_SCHEDULER_FIXTURE||path.join(__dirname,'fixtures/source9-scheduler064.json')),
 source9SchedulerRaw064=fs.readFileSync(source9SchedulerFixturePath064);
assert.equal(tepigSchedulerSHA064(source9SchedulerRaw064.toString('utf8').replace(/\r\n/g,'\n')),'63e86a3ea3ae66e85d3d4c2057d2889f89d88826f33899f0f6be1283f1655314');
const source9Scheduler064=JSON.parse(source9SchedulerRaw064);
function source9SelectedSchedulerPath064(){return path.resolve(process.env.SOFFIOLIEVE_SOURCE9_SCHEDULER||path.join(__dirname,'../scripts/unit-test-groups.cjs'));}
// Explicit new PP suffix comparison; the Source9 fixture and its historical
// actual64-owner archive remain byte-for-byte unchanged and are never compiled.
const ppSchedulerPath064=path.resolve(process.env.SOFFIOLIEVE_PP_SCHEDULER_FIXTURE||path.join(__dirname,'fixtures/pp-slot-scheduler064.json')),ppSchedulerRaw064=fs.readFileSync(ppSchedulerPath064);
assert.equal(tepigSchedulerSHA064(ppSchedulerRaw064.toString('utf8').replace(/\r\n/g,'\n')),'70b03859ede16172753d8de0802eb97a2017120cd1649f4a0064825cb806cbef');
const ppScheduler064=JSON.parse(ppSchedulerRaw064);

const substituteCatalog064=require('./fixtures/substitute-resource-recovery064/catalog.json'),substituteNames064=new Set(substituteCatalog064.cases.map(q=>path.basename(q.wrapper)));
const substituteScheduler064=require('./fixtures/substitute-resource-scheduler064.json');
assert.equal(tepigSchedulerSHA064(fs.readFileSync(path.join(__dirname,'fixtures/substitute-resource-scheduler064.json'),'utf8').replace(/\r\n/g,'\n')),'1e6e8e838831596b28c3b0022101f9fdafe816c6a59a8f8ec0854e2bb7529f60','Exact comparative-only scheduler operation');
const scolipedeSubCatalog064=require('./fixtures/scolipede-substitute064/catalog.json'),scolipedeSubNames064=new Set(scolipedeSubCatalog064.cases.map(q=>path.basename(q.wrapper))),scolipedeSubScheduler064=require('./fixtures/scolipede-substitute-scheduler064.json');
assert.equal(tepigSchedulerSHA064(fs.readFileSync(path.join(__dirname,'fixtures/scolipede-substitute-scheduler064.json'),'utf8').replace(/\r\n/g,'\n')),'e4f3f8138beffdf78a967b7894de1e71115d3bde9ab4bda9ad0a93b71ac9b337');
// Preserve the two original typed foreign-source negatives across comparison-only
// suffix inverses. Direct calls still reject; no reconstructed source is executed.
function inheritedSchedulerForeign064(source,q,current,before){
 const marker='//foreign';for(const edge of ['prefix','suffix']){if(!(edge==='prefix'?source.startsWith(marker):source.endsWith(marker)))continue;const clean=edge==='prefix'?source.slice(marker.length):source.slice(0,-marker.length);if(Buffer.byteLength(clean)!==current.bytes||tepigSchedulerSHA064(clean)!==current.sha256)continue;assert.equal(clean.split(q.operation.after).length-1,1,'Unique actual suffix before inherited negative');const prior=clean.replace(q.operation.after,q.operation.before);assert.equal(Buffer.byteLength(prior),before.bytes);assert.equal(tepigSchedulerSHA064(prior),before.sha256);return edge==='prefix'?marker+prior:prior+marker;}return null;
}
function preScolipedeSubScheduler064(text,inheritedForeign=false){const s=preBattlePresentationScheduler064(text,true),q=scolipedeSubScheduler064;if(inheritedForeign){const prior=inheritedSchedulerForeign064(s,q,q.currentLF,q.beforeLF);if(prior!==null)return prior;}if(Buffer.byteLength(s)===q.beforeLF.bytes&&tepigSchedulerSHA064(s)===q.beforeLF.sha256)return s;assert.equal(Buffer.byteLength(s),q.currentLF.bytes,'Scolipede scheduler bytes');assert.equal(tepigSchedulerSHA064(s),q.currentLF.sha256,'Scolipede scheduler SHA');assert.equal(s.split(q.operation.after).length-1,1);const previous=s.replace(q.operation.after,q.operation.before);assert.equal(Buffer.byteLength(previous),q.beforeLF.bytes);assert.equal(tepigSchedulerSHA064(previous),q.beforeLF.sha256);return previous;}

function preSubstituteScheduler064(text,inheritedForeign=false){
 const source=preScolipedeSubScheduler064(text,true),q=substituteScheduler064;if(inheritedForeign){const prior=inheritedSchedulerForeign064(source,q,{bytes:q.currentLF.canonicalLFBytes,sha256:q.currentLF.canonicalLFSHA256},{bytes:q.previousLF.canonicalLFBytes,sha256:q.previousLF.canonicalLFSHA256});if(prior!==null)return prior;}if(Buffer.byteLength(source)===q.previousLF.canonicalLFBytes&&tepigSchedulerSHA064(source)===q.previousLF.canonicalLFSHA256)return source;
 assert.equal(Buffer.byteLength(source),q.currentLF.canonicalLFBytes,'Substitute scheduler current bytes');assert.equal(tepigSchedulerSHA064(source),q.currentLF.canonicalLFSHA256,'Substitute scheduler current hash');assert.equal(source.split(q.operation.after).length-1,1,'Unique exact new suffix');const comparison=source.replace(q.operation.after,q.operation.before);assert.equal(Buffer.byteLength(comparison),q.previousLF.canonicalLFBytes);assert.equal(tepigSchedulerSHA064(comparison),q.previousLF.canonicalLFSHA256);return comparison;
}

function prePPScheduler064(text){
 const q=ppScheduler064,source=preSubstituteScheduler064(text,true),archive=fs.readFileSync(path.join(path.dirname(ppSchedulerPath064),q.beforeArchive));
 assert.equal(archive.length,q.originalActualBeforeRAW.bytes);assert.equal(tepigSchedulerSHA064(archive),q.originalActualBeforeRAW.sha256,'Actual original65-owner RAW archive');
 const actual=archive.toString('utf8').replace(/\r\n/g,'\n');assert.equal(Buffer.byteLength(actual),q.originalActualBeforeLF.bytes);assert.equal(tepigSchedulerSHA064(actual),q.originalActualBeforeLF.sha256);
 if(source===actual)return actual;
 assert.equal(Buffer.byteLength(source),q.currentLF.bytes,'PP SOURCE9 scheduler bytes');assert.equal(tepigSchedulerSHA064(source),q.currentLF.sha256,'PP SOURCE9 scheduler hash');
 assert.equal(source.split(q.operation.after).length-1,1,'Exact PP scheduler suffix');assert.equal(source.replace(q.operation.after,q.operation.before),actual,'PP scheduler inverse returns actual archived65-owner source');return actual;
}
function source9PreviousScheduler064(text){
 const source=prePPScheduler064(text),q=source9Scheduler064;
 assert.equal(Buffer.byteLength(source),q.currentLF.bytes,'SOURCE9 scheduler current bytes');assert.equal(tepigSchedulerSHA064(source),q.currentLF.sha256,'SOURCE9 scheduler current hash');
 const archived=fs.readFileSync(path.join(path.dirname(source9SchedulerFixturePath064),q.beforeArchive));
 assert.equal(archived.length,q.originalActualBeforeRAW.bytes);assert.equal(tepigSchedulerSHA064(archived),q.originalActualBeforeRAW.sha256);
 const actualBefore=archived.toString('utf8').replace(/\r\n/g,'\n');assert.equal(Buffer.byteLength(actualBefore),q.originalActualBeforeLF.bytes);assert.equal(tepigSchedulerSHA064(actualBefore),q.originalActualBeforeLF.sha256);
 assert.equal(source.split(q.operation.after).length-1,1);const comparison=source.replace(q.operation.after,q.operation.before);assert.equal(comparison,actualBefore,'SOURCE9 changes only the single isolated suffix');
 return actualBefore; // Explicit actual frozen reference, not the comparison string.
}
const tepigSchedulerRaw064=fs.readFileSync(path.join(__dirname,'fixtures/tepig-scheduler064.json'));assert.equal(tepigSchedulerSHA064(tepigSchedulerRaw064.toString('utf8').replace(/\r\n/g,'\n')),'9d3d408193a173122a76d2ed685bf7a865418cd688dc1dbb826af17d1ee66122');
const tepigScheduler064=JSON.parse(tepigSchedulerRaw064),tepigNames064=tepigScheduler064.pair;

const rockSchedulerRaw064=fs.readFileSync(path.join(__dirname,'fixtures/rocktomb-scheduler064.json'));assert.equal(tepigSchedulerSHA064(rockSchedulerRaw064.toString('utf8').replace(/\r\n/g,'\n')),'bdccb7079075f93d4feab5efae32600fbce68165215b3d6fc63c3cbdcc1ebcd5');
const rockScheduler064=JSON.parse(rockSchedulerRaw064),rockNames064=rockScheduler064.names;
const eighteenSchedulerRaw064=fs.readFileSync(path.join(__dirname,'fixtures/eighteen-scheduler064.json'));assert.equal(tepigSchedulerSHA064(eighteenSchedulerRaw064.toString('utf8').replace(/\r\n/g,'\n')),'fec9ddef91aa12f7825043c6ab5c64fab0665d9772312728f4f8f9f4a7841cff');
const eighteenScheduler064=JSON.parse(eighteenSchedulerRaw064),eighteenNames064=eighteenScheduler064.names;
function preEighteenSchedulerSource064(source){
 if(source.endsWith(eighteenScheduler064.currentSuffix)){assert.equal(Buffer.byteLength(source),eighteenScheduler064.currentLFBytes,'Exact pre-roster or Tepig scheduler: eighteen body admission');assert.equal(tepigSchedulerSHA064(source),eighteenScheduler064.currentLFSHA256,'Exact pre-roster or Tepig scheduler: eighteen body admission');source=source.slice(0,-eighteenScheduler064.currentSuffix.length)+eighteenScheduler064.previousExport;}
 return source;
}
function preRockSchedulerSource064(source){
 source=preEighteenSchedulerSource064(source);
 if(Buffer.byteLength(source)===tepigScheduler064.previousLFBytes&&tepigSchedulerSHA064(source)===tepigScheduler064.previousLFSHA256)return source;
 if(source.endsWith(rockScheduler064.currentSuffix)){assert.equal(Buffer.byteLength(source),rockScheduler064.currentLFBytes,'Exact pre-roster or Tepig scheduler: four317 admission');assert.equal(tepigSchedulerSHA064(source),rockScheduler064.currentLFSHA256,'Exact pre-roster or Tepig scheduler: four317 admission');source=source.slice(0,-rockScheduler064.currentSuffix.length)+rockScheduler064.previousExport;}
 assert.equal(Buffer.byteLength(source),rockScheduler064.previousLFBytes,'Exact pre-roster or Tepig scheduler: four317 parent');assert.equal(tepigSchedulerSHA064(source),rockScheduler064.previousLFSHA256,'Exact pre-roster or Tepig scheduler: four317 parent');return source;
}
function preTepigSchedulerSource064(source){
 source=preRockSchedulerSource064(source);
 if(source.endsWith(tepigScheduler064.currentSuffix)){assert.equal(Buffer.byteLength(source),tepigScheduler064.currentLFBytes,'Exact pre-roster or Tepig scheduler');assert.equal(tepigSchedulerSHA064(source),tepigScheduler064.currentLFSHA256,'Exact pre-roster or Tepig scheduler');source=source.slice(0,-tepigScheduler064.currentSuffix.length)+tepigScheduler064.previousExport;}
 assert.equal(Buffer.byteLength(source),tepigScheduler064.previousLFBytes,'Exact pre-roster or Tepig scheduler');assert.equal(tepigSchedulerSHA064(source),tepigScheduler064.previousLFSHA256,'Exact pre-roster or Tepig scheduler');return source;
}
const rosterSchedulerCrypto064=require('node:crypto'),rosterSchedulerSHA064=s=>rosterSchedulerCrypto064.createHash('sha256').update(s).digest('hex');
const rosterSchedulerFixtureRaw064=fs.readFileSync(path.join(__dirname,'fixtures/native-roster-scheduler064.json'));assert.equal(rosterSchedulerSHA064(rosterSchedulerFixtureRaw064.toString('utf8').replace(/\r\n/g,'\n')),'7cae9c0f20a0b380ecfa24db58599734eb5b5b03d0a89276669b6db036e767d4');
const rosterSchedulerFixture064=JSON.parse(rosterSchedulerFixtureRaw064),rosterPairNames064=rosterSchedulerFixture064.pair;
function originalRosterSchedulerSource064(source){
 source=preTepigSchedulerSource064(source);
 if(source.endsWith(rosterSchedulerFixture064.currentSuffix))source=source.slice(0,-rosterSchedulerFixture064.currentSuffix.length)+rosterSchedulerFixture064.previousExport;
 assert.equal(Buffer.byteLength(source),rosterSchedulerFixture064.previousLFBytes);assert.equal(rosterSchedulerSHA064(source),rosterSchedulerFixture064.previousLFSHA256,'Exact pre-roster scheduler oracle');return source;
}
const currentNoIsolationFlag=require('../scripts/node-test-options.cjs').isolationFlag();
const isAmbient=file=>file.split(/[\\/]/).at(-1)==='ambient-readback064.test.cjs';
const tail541Names=['native-tail541-protocol064.test.cjs','native-tail541-audio064.test.cjs'],basename541=file=>file.split(/[\\/]/).at(-1);
function assertTail541(stage,files,flag){assert.equal(stage[0],'unit-native-tail541');assert.deepEqual(stage[2],['--expose-gc','--max-old-space-size=400','--require',path.join(__dirname,'helpers/native-tail541-metrics064.cjs'),'--test',flag,'--test-concurrency=1',...tail541Names.map(name=>files.find(file=>basename541(file)===name))]);assert.equal(stage[2].filter(arg=>arg!=='source9-native-loop064.test.cjs'&&arg.endsWith('.test.cjs')).length,2);assert(!stage[2].includes('--test-concurrency=2'));}
test('sequential unit groups include every real regression exactly once, with independent bounded processes',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')&&!eighteenNames064.includes(f)&&!rockNames064.includes(f)&&!tepigNames064.includes(f)&&!rosterPairNames064.includes(f)).map(f=>path.join(__dirname,f)),groups=stages(files,{exe:'node',windows:true});
 const returnsFile=files.find(file=>path.basename(file)==='opelucid-returns.test.cjs');assert.equal(groups.find(stage=>stage[2].includes(returnsFile))[0],'unit-isolated-opelucid-returns','Physical returns must execute in their CPU owner, not the previously overloaded ordinary group');
 assert.equal(files.length,428);assert.equal(groups.length,54);assertTail541(groups.at(-1),files,currentNoIsolationFlag);const previousFiles=files.filter(file=>!tail541Names.includes(basename541(file)));assert.deepEqual(groups.slice(0,-1),stages(previousFiles,{exe:'node',windows:true}),'Previous53 Windows stages excluding the paired native host remain exact');assert.deepEqual(groups.flatMap(g=>g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),files.slice().sort());
 const heavy=require('../scripts/liepard-lifecycle-stages064.cjs'),expectedDedicated=['ambient-readback064.test.cjs','battle-actor-framing064.test.cjs','emboar-contact064.test.cjs','league-journeys.test.cjs','native602-density064.test.cjs',...heavy.lifeNames,...heavy.recoveryNames].sort();
 expectedDedicated.push('opelucid-returns.test.cjs');expectedDedicated.sort();assert.equal(expectedDedicated.length,45);assert.deepEqual(groups.slice(8,-1).map(g=>path.basename(g[2].at(-1))).sort(),expectedDedicated);
 for(const [index,g]of groups.entries()){
  assert.equal(g[1],'node');
  if(index<8){assert.equal(g[0],'unit-'+(index+1)+'-of-8');assert.deepEqual(g[2].slice(0,2),['--test',currentNoIsolationFlag]);}
  else if(g[0]==='unit-native-tail541')assertTail541(g,files,currentNoIsolationFlag);
  else{assert.equal(g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs')).length,1);assert(g[2].includes('--test'));assert(g[2].includes(currentNoIsolationFlag));if(!g[0].startsWith('unit-isolated-'))assert(g[2].includes('--max-old-space-size=400'));}
  if(isAmbient(g[2].at(-1)))assert.deepEqual(g[2],['--expose-gc','--max-old-space-size=400','--test',currentNoIsolationFlag,g[2].at(-1)]);
  assert(g[2].some(a=>a.endsWith('.test.cjs')));
 }
 const ordinary=groups.slice(0,8);assert.ok(Math.max(...ordinary.map(g=>g[2].length))-Math.min(...ordinary.map(g=>g[2].length))<=1);
 assert(ordinary.every(g=>g[2].every(a=>!expectedDedicated.includes(path.basename(a)))));
 assert.deepEqual(stages([...files].reverse(),{exe:'node',windows:true}),groups);
 const linux=stages(files,{exe:'node',windows:false});assert.equal(linux.length,54);assertTail541(linux.at(-1),files,currentNoIsolationFlag);assert.deepEqual(linux.slice(0,-1),stages(previousFiles,{exe:'node',windows:false}),'Previous53 Linux stages excluding the paired native host remain exact');assert.deepEqual(linux.flatMap(g=>g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),files.slice().sort());
 for(const g of linux){if(g[0]==='unit-native-tail541')assertTail541(g,files,currentNoIsolationFlag);else if(g[0].startsWith('unit-liepard-')||g[0].startsWith('unit-other-dedicated-')){assert(g[2].includes(currentNoIsolationFlag));assert(!g[2].includes('--test-concurrency=2'));assert(g[2].includes('--max-old-space-size=400'));}else if(isAmbient(g[2].at(-1)))assert.deepEqual(g[2],['--expose-gc','--max-old-space-size=400','--test',currentNoIsolationFlag,g[2].at(-1)]);else assert(g[2].includes('--test-concurrency=2'));}
 assert.deepEqual(stages([...files].reverse(),{exe:'node',windows:false}),linux);
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){const selected=stages(files,{exe:'node',windows,nodeVersion}),ambient=selected.filter(g=>g[2].at(-1).endsWith('ambient-readback064.test.cjs'));assert.equal(ambient.length,1);const file=ambient[0][2].at(-1),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.deepEqual(ambient[0][2],['--expose-gc','--max-old-space-size=400','--test',flag,file]);assert.equal(selected.length,54);assertTail541(selected.at(-1),files,flag);assert.deepEqual(selected.slice(0,-1),stages(previousFiles,{exe:'node',windows,nodeVersion}),'Previous53 stages excluding the paired native host remain exact for the selected Node/platform');assert.equal(selected.flatMap(g=>g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).filter(f=>f===file).length,1);}
});
test('three memory fixtures and physical journeys each retain one process in tiny Windows inventories',()=>{
 const files=['x\\ambient-readback064.test.cjs','x\\league-journeys.test.cjs','x\\emboar-contact064.test.cjs','x\\battle-actor-framing064.test.cjs'];const groups=stages(files,{windows:true});assert.equal(groups.length,4);for(const group of groups){assert.match(group[0],/^unit-isolated-/);assert.equal(group[2].filter(x=>x!=='source9-native-loop064.test.cjs'&&x.endsWith('.test.cjs')).length,1);if(isAmbient(group[2].at(-1)))assert.deepEqual(group[2],['--expose-gc','--max-old-space-size=400','--test',currentNoIsolationFlag,group[2].at(-1)]);else assert.deepEqual(group[2].slice(0,2),['--test',currentNoIsolationFlag]);}assert.deepEqual(groups.flatMap(g=>g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),files.sort());assert.deepEqual(stages([...files].reverse(),{windows:true}),groups);
});
test('Linux retains Node concurrency and tiny inventories produce no empty group',()=>{
 const groups=stages(['z.test.cjs','a.test.cjs'],{windows:false});assert.equal(groups.length,2);for(const g of groups)assert.ok(g[2].includes('--test-concurrency=2'));assert.deepEqual(groups.map(g=>g[2].at(-1)),['a.test.cjs','z.test.cjs']);
 const isolated=stages(['x/ambient-readback064.test.cjs','x/league-journeys.test.cjs','x/emboar-contact064.test.cjs','x/battle-actor-framing064.test.cjs'],{windows:false});assert.equal(isolated.length,4);for(const g of isolated){if(isAmbient(g[2].at(-1)))assert.deepEqual(g[2],['--expose-gc','--max-old-space-size=400','--test',currentNoIsolationFlag,g[2].at(-1)]);else assert.deepEqual(g[2].slice(0,2),['--test','--test-concurrency=2']);assert.equal(g[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs')).length,1);}
});
test('missing, duplicate or malformed regression inventories fail instead of silently omitting tests',()=>{
 for(const files of [[],['a.test.cjs','a.test.cjs'],['a.js'],[null]])assert.throws(()=>stages(files),/inventory/);
 for(const groups of [0,1.5,9])assert.throws(()=>stages(['a.test.cjs'],{groups}),/group count/);
});

test('lifecycle scheduling rejects partial catalogs and basename collisions instead of hiding heavy tests in ordinary groups',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')&&!eighteenNames064.includes(f)&&!rockNames064.includes(f)&&!tepigNames064.includes(f)&&!rosterPairNames064.includes(f)).map(f=>path.join(__dirname,f)),heavy=require('../scripts/liepard-lifecycle-stages064.cjs');
 for(const missing of [heavy.lifeNames[0],heavy.recoveryNames.at(-1),heavy.legacyName,'native602-density064.test.cjs'])assert.throws(()=>stages(files.filter(f=>path.basename(f)!==missing)),/Incomplete|Missing explicit/);
 assert.throws(()=>stages([...files,path.join(__dirname,'other',heavy.lifeNames[0])]),/Ambiguous test basename/);
 const standalone=stages(['a.test.cjs','native602-density064.test.cjs'],{windows:true});assert.equal(standalone.length,2);assert.equal(standalone[1][2].at(-1),'native602-density064.test.cjs');assert.equal(standalone[1][2].filter(f=>f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')&&!rockNames064.includes(f)&&!tepigNames064.includes(f)).length,1);
});

test('native541 pair has one directly owned GC stage in minimal Node22/24 Windows/Linux inventories',()=>{
 const pair=['tiny\\native-tail541-protocol064.test.cjs','tiny\\native-tail541-audio064.test.cjs'];
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){
  const options={exe:'node',windows,nodeVersion},flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion),only=stages(pair,options);assert.equal(only.length,1);assertTail541(only[0],pair,flag);assert.deepEqual(stages(pair.slice().reverse(),options),only);
  const previous=['tiny/a.test.cjs','tiny/ambient-readback064.test.cjs','tiny/battle-actor-framing064.test.cjs','tiny/emboar-contact064.test.cjs','tiny/league-journeys.test.cjs','tiny/native602-density064.test.cjs'],all=[...previous,...pair],baseline=stages(previous,options),extended=stages(all,options);assert.equal(extended.length,baseline.length+1);assert.deepEqual(extended.slice(0,-1),baseline);assertTail541(extended.at(-1),all,flag);assert.deepEqual(extended.flatMap(stage=>stage[2].filter(arg=>arg!=='source9-native-loop064.test.cjs'&&arg.endsWith('.test.cjs'))).sort(),all.slice().sort());assert.deepEqual(stages(all.slice().reverse(),options),extended);
 }
});
test('native541 incomplete or ambiguous pair is rejected before ordinary grouping',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(file=>file!=='pp-slot-persistence064.test.cjs'&&file!=='source9-native-loop064.test.cjs'&&file.endsWith('.test.cjs')&&!eighteenNames064.includes(file)&&!rockNames064.includes(file)&&!tepigNames064.includes(file)&&!rosterPairNames064.includes(file)).map(file=>path.join(__dirname,file));
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){
  const options={windows,nodeVersion};for(const missing of tail541Names)assert.throws(()=>stages(files.filter(file=>basename541(file)!==missing),options),/Incomplete native-tail541/);
  for(const one of tail541Names)assert.throws(()=>stages([one],options),/Incomplete native-tail541/);
  assert.throws(()=>stages([...tail541Names,'other/native-tail541-protocol064.test.cjs'],options),/Ambiguous native-tail541/);
 }
});
test('real428-file scheduler and unchanged deep registry produce54 unit and95 CLI stages',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(file=>file!=='pp-slot-persistence064.test.cjs'&&file!=='source9-native-loop064.test.cjs'&&file.endsWith('.test.cjs')&&!eighteenNames064.includes(file)&&!rockNames064.includes(file)&&!tepigNames064.includes(file)&&!rosterPairNames064.includes(file)).map(file=>path.join(__dirname,file)),deep=fs.readFileSync(path.join(__dirname,'../scripts/test-deep.cjs'),'utf8'),match=deep.match(/\.\.\.(\['built-site',[^\]]+\])\.map/);assert(match,'Exact runtime stage registry must remain explicit');const runtime=JSON.parse(match[1].replace(/'/g,'"'));assert.equal(runtime.length,40);assert.equal(new Set(runtime).size,40);for(const name of runtime)assert(fs.existsSync(path.join(__dirname,'check-'+name+'.cjs')),'Existing runtime file '+name);assert(deep.includes("['builder',python,['-m','unittest','discover','-s','tests','-p','test_*.py']]"));
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){const selected=stages(files,{windows,nodeVersion});assert.equal(files.length,428);assert.equal(selected.length,54);assert.equal(selected.length+1+runtime.length,95);}
});

function originalPhysicalReturnScheduler(){
 const Module=require('node:module'),crypto=require('node:crypto'),file=path.join(__dirname,'../scripts/unit-test-groups.cjs');
 let source=source9PreviousScheduler064(fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n'));
 source=originalRosterSchedulerSource064(source);
 const operations=[{"historical":"function unitStages(files,options={}){","current":"// Physical return journeys have measured CPU cost, not a whole-process RSS claim.\n// Extract only AFTER the historical round-robin/dedicated assignments exist.\nfunction isolatePhysicalReturns(stages,files){\n const name=file=>file.split(/[\\\\/]/).at(-1),selected=files.filter(file=>name(file)==='opelucid-returns.test.cjs');\n if(!selected.length)return stages;\n if(selected.length!==1)throw Error('Ambiguous physical-return test basename');\n const file=selected[0],owners=stages.filter(stage=>stage[2].includes(file));\n if(owners.length!==1||!/^unit-\\d+-of-\\d+$/.test(owners[0][0]))throw Error('Physical return file must have exactly one ordinary owner');\n const owner=owners[0],flags=owner[2].filter(arg=>!arg.endsWith('.test.cjs'));\n const previous=stages.flatMap(stage=>{\n  if(stage!==owner)return[stage];\n  const args=stage[2].filter(arg=>arg!==file);\n  return args.some(arg=>arg.endsWith('.test.cjs'))?[[stage[0],stage[1],args]]:[];\n });\n return [...previous,['unit-isolated-opelucid-returns',owner[1],[...flags,file]]];\n}\nfunction unitStages(files,options={}){"},{"historical":" return lifecycle.applies(files)?lifecycle.augment(baseUnitStages,files,{...options,dedicatedFromOtherWork:['native602-density064.test.cjs']}):baseUnitStages(files,options);","current":" const previous=lifecycle.applies(files)?lifecycle.augment(baseUnitStages,files,{...options,dedicatedFromOtherWork:['native602-density064.test.cjs']}):baseUnitStages(files,options);\n return isolatePhysicalReturns(previous,files);"}];
 for(const op of operations.slice().reverse()){assert.equal(source.split(op.current).length-1,1,'Unique reviewed scheduler inverse');source=source.replace(op.current,op.historical);}
 assert.equal(Buffer.byteLength(source),3930);assert.equal(crypto.createHash('sha256').update(source).digest('hex'),'8d5c16da4c43d15ee0bc7a35f0b39d0d04f34f2293bcb6bd6ea240ae3f8e5266','Original scheduling oracle RAW/LF identity');
 const m=new Module(file+':historical-CPU-placement',module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m.require=Module.createRequire(file);
 try{m._compile(source,file);return m.exports;}finally{const index=module.children.indexOf(m);if(index>=0)module.children.splice(index,1);m.parent=null;m.exports=null;}
}

test('physical returns isolate late with exact historical placements, flags and small-inventory behavior',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(file=>file!=='pp-slot-persistence064.test.cjs'&&file!=='source9-native-loop064.test.cjs'&&file.endsWith('.test.cjs')&&!eighteenNames064.includes(file)&&!rockNames064.includes(file)&&!tepigNames064.includes(file)&&!rosterPairNames064.includes(file)).map(file=>path.join(__dirname,file)),physical=files.find(file=>path.basename(file)==='opelucid-returns.test.cjs');
 const first=stages(files,{windows:true});assert.equal(first.find(stage=>stage[2].includes(physical))[0],'unit-isolated-opelucid-returns','Old overloaded placement is the causal negative');
 const old=originalPhysicalReturnScheduler();
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){
  const options={exe:'same-node',nodeVersion,windows},before=old(files,options),after=stages(files,options),owner=before.find(stage=>stage[2].includes(physical)),cpu=after.filter(stage=>stage[0]==='unit-isolated-opelucid-returns');
  assert.equal(before.length,53);assert.equal(after.length,54);assert.equal(cpu.length,1);assert.deepEqual(cpu[0],[cpu[0][0],owner[1],[...owner[2].filter(arg=>!arg.endsWith('.test.cjs')),physical]]);
  assert.deepEqual(after.filter(stage=>stage[0]!==cpu[0][0]&&stage[0]!==owner[0]),before.filter(stage=>stage[0]!==owner[0]),'All other52 complete argv must remain exact');
  const restored=after.filter(stage=>stage!==cpu[0]).map(stage=>stage[0]===owner[0]?[stage[0],stage[1],[...stage[2].filter(arg=>!arg.endsWith('.test.cjs')),...stage[2].filter(arg=>arg!=='source9-native-loop064.test.cjs'&&arg.endsWith('.test.cjs')).concat(physical).sort()]]:stage);
  assert.deepEqual(restored,before,'Removing the single CPU owner and reinserting its file restores all original53 argv');
  assert.equal(after.at(-2),cpu[0]);assert.equal(after.at(-1)[0],'unit-native-tail541');
  assert.deepEqual(after.flatMap(stage=>stage[2].filter(arg=>arg!=='source9-native-loop064.test.cjs'&&arg.endsWith('.test.cjs'))).sort(),files.slice().sort());
  assert.deepEqual(stages(files.slice().reverse(),options),after);
  for(const groups of [1,2,3,7,8]){
   const settings={...options,groups},only=stages([physical],settings),ordinaryFlags=windows?['--test',require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion)]:['--test','--test-concurrency=2'];
   assert.deepEqual(only,[['unit-isolated-opelucid-returns','same-node',[...ordinaryFlags,physical]]],'Only-CPU inventory must not leave an empty ordinary owner');
   const small=['a.test.cjs',physical,'z.test.cjs'],previous=old(small,settings),selected=stages(small,settings),newCPU=selected.find(stage=>stage[0]==='unit-isolated-opelucid-returns');
   assert.equal(newCPU[2].at(-1),physical);
   for(const stage of previous){const retained=stage[2].filter(arg=>arg!==physical),expected=retained.some(arg=>arg.endsWith('.test.cjs'))?[stage[0],stage[1],retained]:null;assert.deepEqual(selected.find(row=>row[0]===stage[0])||null,expected);}
   assert(selected.every(stage=>stage[2].some(arg=>arg.endsWith('.test.cjs'))));assert.deepEqual(selected.flatMap(stage=>stage[2].filter(arg=>arg!=='source9-native-loop064.test.cjs'&&arg.endsWith('.test.cjs'))).sort(),small.slice().sort());assert.deepEqual(stages(small.slice().reverse(),settings),selected);
   assert.deepEqual(stages(['a.test.cjs','z.test.cjs'],settings),old(['a.test.cjs','z.test.cjs'],settings),'Unrelated tiny/custom scheduling remains exact');
  }
  assert.throws(()=>stages(['x/opelucid-returns.test.cjs','y/opelucid-returns.test.cjs'],options),/Ambiguous/);
 }
});

test('real430-file inventory adds one native roster owner to all54 unchanged owners and96 CLI stages',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')&&!eighteenNames064.includes(f)&&!rockNames064.includes(f)&&!tepigNames064.includes(f)).map(f=>path.join(__dirname,f)),previousFiles=files.filter(f=>!rosterPairNames064.includes(path.basename(f)));
 assert.equal(files.length,430);assert.equal(previousFiles.length,428);
 for(const nodeVersion of ['22.23.5','24.22.3'])for(const windows of [true,false]){
  const options={exe:'same-node',nodeVersion,windows},current=stages(files,options),previous=stages(previousFiles,options);assert.equal(current.length,55);assert.equal(previous.length,54);assert.deepEqual(current.slice(0,-1),previous,'Every previous complete argv remains byte-identical');assert.equal(current.length+1+40,96);
  const owner=current.at(-1),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.deepEqual(owner,['unit-native-roster064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',...rosterPairNames064.map(n=>files.find(f=>path.basename(f)===n))]]);
  assert.deepEqual(current.flatMap(x=>x[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),files.slice().sort());assert.deepEqual(stages([...files].reverse(),options),current);
 }
});
test('native roster pair retains small inventories and rejects incomplete or ambiguous pair catalogs',()=>{
 const pair=['x/native-roster-assets064.test.cjs','x/battle-visible-body064.test.cjs'];
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const options={exe:'node',windows,nodeVersion};assert.equal(stages(pair,options).length,1);const mixed=stages(['tiny/a.test.cjs',...pair],options);assert.equal(mixed.length,2);assert(mixed.every(s=>s[2].some(a=>a.endsWith('.test.cjs'))));
  for(const partial of pair)assert.throws(()=>stages([partial],options),/Incomplete native roster/);assert.throws(()=>stages([...pair,'y/native-roster-assets064.test.cjs'],options),/Ambiguous native roster/);
  for(const groups of [0,9,1.5])assert.throws(()=>stages(pair,{...options,groups}),/Invalid unit group count/);
 }
});
test('native roster scheduler inverse has an exact frozen parent and rejects foreign source text',()=>{
 const source=preTepigSchedulerSource064(source9PreviousScheduler064(fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n')));assert.equal(rosterSchedulerSHA064(source),rosterSchedulerFixture064.currentLFSHA256);assert.equal(Buffer.byteLength(source),rosterSchedulerFixture064.currentLFBytes);const old=originalRosterSchedulerSource064(source);assert.notEqual(old,source);
 assert.throws(()=>originalRosterSchedulerSource064(source+'//FOREIGN_SUFFIX'),/Exact pre-roster|Expected values/);assert.throws(()=>originalRosterSchedulerSource064('//FOREIGN_PREFIX'+source),/Exact pre-roster|Expected values/);
});

test('real432-file inventory adds two Tepig owners after all55 exact prior owners and98 CLI stages',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')&&!eighteenNames064.includes(f)&&!rockNames064.includes(f)).map(f=>path.join(__dirname,f)),previousFiles=files.filter(f=>!tepigNames064.includes(path.basename(f)));assert.equal(files.length,432);assert.equal(previousFiles.length,430);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const options={exe:'same-node',windows,nodeVersion},current=stages(files,options),previous=stages(previousFiles,options);assert.equal(previous.length,55);assert.equal(current.length,57);assert.deepEqual(current.slice(0,-2),previous,'All55 complete historical argv remain unchanged');assert.equal(current.length+1+40,98);
  const flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.deepEqual(current.slice(-2),tepigNames064.map((n,i)=>[i?'unit-tepig-body064':'unit-tepig-native064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',files.find(f=>path.basename(f)===n)]]));assert.deepEqual(current.flatMap(x=>x[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),files.slice().sort());assert.deepEqual(stages([...files].reverse(),options),current);
 }
});
test('Tepig owner selection preserves small/custom inventories and rejects incomplete or ambiguous input',()=>{
 const pair=['x/tepig-native064.test.cjs','x/tepig-body064.test.cjs'];
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3'])for(const groups of [1,3,8]){const settings={exe:'node',windows,nodeVersion,groups};assert.equal(stages(pair,settings).length,2);const mixed=stages(['a.test.cjs',...pair],settings);assert.equal(mixed.length,3);assert(mixed.every(x=>x[2].some(a=>a.endsWith('.test.cjs'))));for(const one of pair)assert.throws(()=>stages([one],settings),/Incomplete Tepig/);assert.throws(()=>stages([...pair,'y/tepig-body064.test.cjs'],settings),/Ambiguous Tepig/);}
 for(const groups of [0,9,1.5])assert.throws(()=>stages(pair,{groups}),/Invalid unit group count/);
});
test('Tepig scheduler has the exact frozen roster parent and rejects foreign source text',()=>{
 const source=preRockSchedulerSource064(source9PreviousScheduler064(fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n')));assert.equal(tepigSchedulerSHA064(source),tepigScheduler064.currentLFSHA256);assert.equal(Buffer.byteLength(source),tepigScheduler064.currentLFBytes);const old=preTepigSchedulerSource064(source);assert.notEqual(old,source);assert.equal(tepigSchedulerSHA064(old),rosterSchedulerFixture064.currentLFSHA256);for(const edited of [source+'//foreign','//foreign'+source])assert.throws(()=>preTepigSchedulerSource064(edited),/Exact pre-roster or Tepig scheduler/);
});


test('four Rock Tomb source regressions retain the entire previous owner map and get three separate bounded owners',()=>{
 const fs=require('node:fs'),path=require('node:path'),schedule=stages,names=['native-rocktomb-four064.test.cjs','native-rocktomb-four-projection064.test.cjs','native-rocktomb-four-lineage064.test.cjs'],all=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(n=>n!=='pp-slot-persistence064.test.cjs'&&n!=='source9-native-loop064.test.cjs'&&n.endsWith('.test.cjs')&&!eighteenNames064.includes(n)).map(n=>path.join(__dirname,n)),old=all.filter(f=>!names.includes(path.basename(f))),options={windows:true,nodeVersion:'22.23.5'},prior=schedule(old,options),next=schedule(all,options);
 assert.equal(all.length,435);assert.equal(old.length,432);assert.equal(prior.length,57);assert.equal(next.length,60);assert.equal(next.length+1+40,101);const raw=source9PreviousScheduler064(fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n'));assert.equal(tepigSchedulerSHA064(preRockSchedulerSource064(raw)),tepigScheduler064.currentLFSHA256);for(const edited of [raw+'//foreign','//foreign'+raw])assert.throws(()=>preRockSchedulerSource064(edited),/Exact pre-roster or Tepig scheduler/); assert.deepEqual(next.slice(0,-3),prior);assert.deepEqual(next.slice(-3).map(s=>s[0]),['unit-rocktomb-four-native064','unit-rocktomb-four-projection064','unit-rocktomb-four-lineage064']);for(const stage of next.slice(-3)){assert(stage[2].includes('--max-old-space-size=400'));assert(stage[2].includes('--expose-gc'));assert(stage[2].includes('--test-concurrency=1'));assert.equal(stage[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs')).length,1);}
 assert.throws(()=>schedule([...old,path.join(__dirname,names[0])],options),/Incomplete four Rock Tomb/);assert.throws(()=>schedule([...all,path.join(__dirname,'foreign',names[0])],options),/Ambiguous four Rock Tomb/);
});


test('eighteen-body owners retain all60 previous complete argv across Windows/Linux and Node22/24',()=>{
 const all=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f!=='source9-native-loop064.test.cjs'&&f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),previousFiles=all.filter(f=>!eighteenNames064.includes(path.basename(f)));assert.equal(all.length,439);assert.equal(previousFiles.length,435);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const options={exe:'same-node',windows,nodeVersion},current=stages(all,options),previous=stages(previousFiles,options);assert.equal(previous.length,60);assert.equal(current.length,64);assert.equal(current.length+1+40,105);assert.deepEqual(current.slice(0,-4),previous,'All60 previous complete argv remain unchanged');
  const flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.deepEqual(current.slice(-4),eighteenNames064.map((n,i)=>[['unit-eighteen-clock064','unit-eighteen-projection064','unit-eighteen-body-first064','unit-eighteen-body-second064'][i],'same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',all.find(f=>path.basename(f)===n)]]));assert.deepEqual(current.flatMap(x=>x[2].filter(a=>a!=='source9-native-loop064.test.cjs'&&a.endsWith('.test.cjs'))).sort(),all.slice().sort());assert.deepEqual(stages([...all].reverse(),options),current);
 }
});
test('eighteen-body selection rejects every partial/ambiguous catalog and preserves small/custom inventories',()=>{
 const files=eighteenNames064.map(n=>'x/'+n);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3'])for(const groups of [1,3,8]){const options={exe:'node',windows,nodeVersion,groups};assert.equal(stages(files,options).length,4);const mixed=stages(['a.test.cjs',...files],options);assert.equal(mixed.length,5);assert(mixed.every(x=>x[2].some(a=>a.endsWith('.test.cjs'))));for(let i=0;i<files.length;i++){assert.throws(()=>stages(files.filter((_,k)=>k!==i),options),/Incomplete eighteen body/);assert.throws(()=>stages([files[i]],options),/Incomplete eighteen body/);assert.throws(()=>stages([...files,'y/'+eighteenNames064[i]],options),/Ambiguous eighteen body/);}}
 for(const groups of [0,9,1.5])assert.throws(()=>stages(files,{groups}),/Invalid unit group count/);
});
test('eighteen-body scheduler has the exact frozen60-owner parent and rejects foreign source text',()=>{
 const source=source9PreviousScheduler064(fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n'));assert.equal(Buffer.byteLength(source),eighteenScheduler064.currentLFBytes);assert.equal(tepigSchedulerSHA064(source),eighteenScheduler064.currentLFSHA256);const previous=preEighteenSchedulerSource064(source);assert.notEqual(previous,source);assert.equal(Buffer.byteLength(previous),eighteenScheduler064.previousLFBytes);assert.equal(tepigSchedulerSHA064(previous),eighteenScheduler064.previousLFSHA256);assert.equal(tepigSchedulerSHA064(preRockSchedulerSource064(source)),tepigScheduler064.currentLFSHA256);for(const edited of [source+'//foreign','//foreign'+source])assert.throws(()=>preRockSchedulerSource064(edited),/Exact pre-roster or Tepig scheduler/);
 // New current inventory is separate from all frozen historical projections.
 const currentText=fs.readFileSync(source9SelectedSchedulerPath064(),'utf8').replace(/\r\n/g,'\n');assert.equal(source9PreviousScheduler064(currentText),source);
 for(const foreign of [currentText+'//foreign','//foreign'+currentText])assert.throws(()=>source9PreviousScheduler064(foreign),/SOURCE9 scheduler/);
 const full=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>!substituteNames064.has(f)).filter(f=>f!=='pp-slot-persistence064.test.cjs'&&f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),newName='source9-native-loop064.test.cjs';
 if(!full.some(f=>path.basename(f)===newName)){const actualNew=path.resolve(process.env.SOFFIOLIEVE_SOURCE9_UNIT_FILE||path.join(__dirname,newName));assert(fs.existsSync(actualNew),'Actual new test file required; no synthetic inventory entry');assert.equal(path.basename(actualNew),newName);full.push(actualNew);}
 assert.equal(full.length,440);assert.equal(new Set(full).size,440);const old=full.filter(f=>path.basename(f)!==newName);assert.equal(old.length,439);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const options={exe:'same-node',windows,nodeVersion},previousMap=stages(old,options),next=stages(full,options),owner=next.at(-1),selected=full.find(f=>path.basename(f)===newName),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);
  assert.equal(previousMap.length,64);assert.equal(next.length,65);assert.equal(next.length+1+40,106);assert.deepEqual(next.slice(0,-1),previousMap,'All64 old complete argv unchanged');
  assert.deepEqual(owner,['unit-source9-native-loop064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',selected]]);
  assert.deepEqual(next.flatMap(x=>x[2].filter(a=>a.endsWith('.test.cjs'))).sort(),full.slice().sort());assert.deepEqual(stages([...full].reverse(),options),next);
  assert.throws(()=>stages([...full,path.join('foreign',newName)],options),/Ambiguous SOURCE9/);
  for(const groups of [0,9,1.5])assert.throws(()=>stages([selected],{...options,groups}),/Invalid unit group count/);
  assert.deepEqual(stages([selected],options),[owner]);
 }
 assert.equal(source9Scheduler064.Node,2573);assert.equal(source9Scheduler064.Python,96);
 // Current PP inventory is checked separately; all original historical tests,
 // source9 contracts and the old65 complete argv above remain in force.
 const ppName='pp-slot-persistence064.test.cjs',ppFile=path.resolve(process.env.SOFFIOLIEVE_PP_UNIT_FILE||path.join(__dirname,ppName));assert(fs.existsSync(ppFile),'Actual permanent PP regression required');assert.equal(path.basename(ppFile),ppName);
 const extended=[...full,ppFile];assert.equal(new Set(extended).size,441);assert.equal(ppScheduler064.newFiles,441);assert.equal(ppScheduler064.Node,2576);assert.equal(ppScheduler064.Python,96);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const options={exe:'same-node',windows,nodeVersion},previous=stages(full,options),next=stages(extended,options),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion),owner=next.at(-1);
  assert.equal(previous.length,65);assert.equal(next.length,66);assert.equal(next.length+1+40,107);assert.deepEqual(next.slice(0,-1),previous,'All65 old complete argv unchanged');
  assert.deepEqual(owner,['unit-pp-slot-persistence064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',ppFile]]);assert.deepEqual(next.flatMap(x=>x[2].filter(a=>a.endsWith('.test.cjs'))).sort(),extended.slice().sort());assert.deepEqual(stages(extended.slice().reverse(),options),next);assert.deepEqual(stages([ppFile],options),[owner]);
  assert.throws(()=>stages([...extended,path.join('foreign',ppName)],options),/Ambiguous PP/);for(const groups of [0,9,1.5])assert.throws(()=>stages([ppFile],{...options,groups}),/Invalid unit group count/);
 }
 for(const foreign of [currentText+'//foreign','//foreign'+currentText])assert.throws(()=>prePPScheduler064(foreign),/PP SOURCE9 scheduler/);


});

test('Twenty original portable UI recovery cases retain the previous66 argv and finite physical corpus',()=>{
 const names=[...substituteNames064];assert.equal(names.length,20);const actual=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>!scolipedeSubNames064.has(f)).filter(f=>f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),old=actual.filter(f=>!substituteNames064.has(path.basename(f)));assert.equal(old.length,441);assert.equal(actual.length,461);
 const registration=require('./helpers/substitute-resource064.cjs');for(const q of substituteCatalog064.cases){assert.equal(fs.readFileSync(path.join(__dirname,path.basename(q.wrapper)),'utf8'),registration.wrapperText(q.key));assert(fs.existsSync(path.resolve(__dirname,'..',q.driver)));}
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const o={exe:'same-node',windows,nodeVersion},before=stages(old,o),after=stages(actual,o),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.equal(before.length,66);assert.equal(after.length,86);assert.deepEqual(after.slice(0,66),before,'Every old argv remains exact');assert.equal(after.length+1+40,127);
  assert.deepEqual(after.slice(66),substituteCatalog064.cases.map(q=>[q.owner,'same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',path.join(__dirname,path.basename(q.wrapper))]]));assert.deepEqual(after.flatMap(q=>q[2].filter(x=>x.endsWith('.test.cjs'))).sort(),actual.slice().sort());assert.deepEqual(stages([...actual].reverse(),o),after);
  assert.throws(()=>stages(actual.filter(f=>path.basename(f)!==names[0]),o),/Incomplete substitute/);assert.throws(()=>stages([...actual,path.join('foreign',names[0])],o),/Ambiguous substitute/);assert.deepEqual(stages(actual.filter(f=>substituteNames064.has(path.basename(f))),o),after.slice(66));
 }
 const current=fs.readFileSync(source9SelectedSchedulerPath064(),'utf8');for(const foreign of [current+'//foreign','//foreign'+current])assert.throws(()=>preSubstituteScheduler064(foreign),/Substitute scheduler/);
 assert.equal(substituteCatalog064.counts.newNodeCallbacks,2597);assert.equal(substituteCatalog064.counts.Python,96);
 // Four genuine545 cases are a finite append; every previous86 argv remains.
 const all545=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f!=='owned-stage-process-port064.test.cjs').filter(f=>f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),prior545=all545.filter(f=>!scolipedeSubNames064.has(path.basename(f)));assert.equal(all545.length,465);assert.equal(prior545.length,461);assert.equal(scolipedeSubNames064.size,4);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){const o={exe:'same-node',windows,nodeVersion},before=stages(prior545,o),after=stages(all545,o),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.equal(before.length,86);assert.equal(after.length,90);assert.equal(after.length+1+40,131);assert.deepEqual(after.slice(0,86),before);assert.deepEqual(after.slice(86),scolipedeSubCatalog064.cases.map(q=>[q.owner,'same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',path.join(__dirname,path.basename(q.wrapper))]]));assert.deepEqual(after.flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs'))).sort(),all545.slice().sort());assert.deepEqual(stages([...all545].reverse(),o),after);assert.throws(()=>stages(all545.filter(f=>path.basename(f)!==path.basename(scolipedeSubCatalog064.cases[0].wrapper)),o),/Incomplete Scolipede/);assert.throws(()=>stages([...all545,path.join('foreign',path.basename(scolipedeSubCatalog064.cases[0].wrapper))],o),/Ambiguous Scolipede/);}
 for(const foreign of [current+'//foreign','//foreign'+current])assert.throws(()=>preScolipedeSubScheduler064(foreign),/Scolipede scheduler/);

 // One new real five-callback owner test enters the existing ordinary buckets.
 // The entire465-file historical domain above remains literal and checked.
 const complete=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),portName='owned-stage-process-port064.test.cjs',previousComplete=complete.filter(f=>path.basename(f)!==portName);assert.equal(complete.length,466);assert.equal(previousComplete.length,465);assert.equal(new Set(complete).size,466);
 const originalPort=fs.readFileSync(path.join(__dirname,portName),'utf8'),portCases=[...originalPort.matchAll(/test\('owned process: ([^']+)'/g)].map(q=>q[1]),handoffCase='kernel handoff is birth-bound, fresh, complete and never calls legacy Inspect';assert.equal(portCases.filter(name=>name!==handoffCase).length,5,'Original five process callbacks remain');assert.equal(portCases.filter(name=>name===handoffCase).length,1,'One exact kernel handoff regression');assert.equal(portCases.length,6);
 const budget=require('../scripts/owned-stage-options064.cjs'),ownedNames=[...substituteCatalog064.cases.map(q=>q.owner),'unit-source9-native-loop064',...scolipedeSubCatalog064.cases.map(q=>q.owner)];assert.equal(new Set(ownedNames).size,25);for(const name of ownedNames)assert.deepEqual(budget(name,'python'),{ownedBudget:{scope:'OWNED_NODE_RSS',rssBytes:419430400,cpu:2,python:'python'}});for(const name of ['unit-1-of-8','unit-scolipede-substitute064-fatal-p1-extra','unknown'])assert.deepEqual(budget(name,'python'),{});
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){const options={exe:'same-node',windows,nodeVersion},before=stages(previousComplete,options),after=stages(complete,options),ordinary=q=>/^unit-[0-9]+-of-[0-9]+$/.test(q[0]);assert.equal(before.length,90);assert.equal(after.length,90);assert.equal(after.length+1+40,131);assert.equal(before.filter(ordinary).length,8);assert.equal(after.filter(ordinary).length,8);assert.deepEqual(after.filter(q=>!ordinary(q)),before.filter(q=>!ordinary(q)),'All82 protected owners keep their exact argv');assert.deepEqual(after.map(q=>q[0]),before.map(q=>q[0]));assert.deepEqual(after.flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs'))).sort(),complete.slice().sort());assert.equal(after.filter(q=>q[2].some(a=>path.basename(a)===portName)).length,1);assert.deepEqual(stages(complete.slice().reverse(),options),after);}

 // Current map is queried directly, without the historical comparison view.
 const bpFile=complete.find(f=>path.basename(f)==='battle-presentation064.test.cjs');assert(bpFile);const owned27=[...ownedNames,'unit-battle-presentation064','unit-native-tail541'];assert.equal(new Set(owned27).size,27);for(const name of owned27)assert.deepEqual(budget(name,'python'),{ownedBudget:{scope:'OWNED_NODE_RSS',rssBytes:419430400,cpu:2,python:'python'}});for(const name of ['unit-battle-presentation064-extra','unit-battle-presentation','unknown'])assert.deepEqual(budget(name,'python'),{});
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){const o={exe:'same-node',windows,nodeVersion},historical=stages(complete,o),actual=liveStages064(complete,o),fileOwner=historical.filter(q=>q[2].includes(bpFile)),ordinary=q=>/^unit-[0-9]+-of-[0-9]+$/.test(q[0]),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion);assert.equal(historical.length,90);assert.equal(actual.length,91);assert.equal(actual.length+1+40,132);assert.equal(fileOwner.length,1);assert(ordinary(fileOwner[0]));const expected=historical.map(q=>q===fileOwner[0]?[q[0],q[1],q[2].filter(a=>a!==bpFile)]:q);assert.deepEqual(actual.slice(0,-1),expected,'Only BP removed from its historical assigned ordinary argv; every other argument/owner exact');assert.equal(actual.filter(ordinary).length,8);assert.equal(actual.slice(0,-1).filter(q=>!ordinary(q)).length,82);assert.deepEqual(actual.at(-1),['unit-battle-presentation064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',bpFile]]);assert.deepEqual(actual.flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs'))).sort(),complete.slice().sort());assert.deepEqual(liveStages064([...complete].reverse(),o),actual);assert.deepEqual(liveStages064([bpFile],o),[actual.at(-1)]);assert.throws(()=>liveStages064([...complete,path.join('foreign','battle-presentation064.test.cjs')],o),/Ambiguous BP/);for(const groups of [0,9,1.5])assert.throws(()=>liveStages064([bpFile],{...o,groups}),/Invalid unit group count/);}
 const tinyBP=[bpFile,path.join(__dirname,'opelucid-returns.test.cjs')],tinyOld=stages(tinyBP,{exe:'same-node',windows:true,nodeVersion:'22.23.5'});assert.equal(tinyOld[0][0],'unit-1-of-2');assert.equal(tinyOld[0][2].at(-1),bpFile);assert.equal(tinyOld[1][0],'unit-isolated-opelucid-returns');
 const currentBP=fs.readFileSync(source9SelectedSchedulerPath064(),'utf8');assert.equal(preBattlePresentationScheduler064(currentBP).replace(/\r\n/g,'\n'),preBattlePresentationScheduler064(currentBP));for(const foreign of [currentBP+'//foreign','//foreign'+currentBP])assert.throws(()=>preBattlePresentationScheduler064(foreign),/BP scheduler/);const changedBP=currentBP.replace('unit-battle-presentation064','unit-battle-presentation065');assert.notEqual(changedBP,currentBP);assert.throws(()=>preBattlePresentationScheduler064(changedBP),/BP scheduler/);assert.equal(bpScheduler064.files,466);assert.equal(bpScheduler064.unitOwners,91);assert.equal(bpScheduler064.CLI,132);assert.equal(bpScheduler064.Node,2607);assert.equal(bpScheduler064.Python,96);

});

test('native rig133 keeps every original file and protected owner while isolating the complete slow ordinary rig file',()=>{
 const files=fs.readdirSync(__dirname).filter(f=>f!=='ordinary-clock-seven064.test.cjs').filter(f=>f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),selected=files.find(f=>path.basename(f)==='minccino-slap-rig064.test.cjs');assert.equal(files.length,466);assert(selected);
 for(const windows of [true,false])for(const nodeVersion of ['22.23.5','24.22.3']){
  const o={exe:'same-node',windows,nodeVersion},before=actualNativeRigStages133064.beforeNativeRig064(files,o),after=actualNativeRigStages133064(files,o),owner=before.filter(q=>q[2].includes(selected));assert.equal(before.length,91);assert.equal(after.length,92);assert.equal(after.length+1+40,133);assert.equal(owner.length,1);assert.match(owner[0][0],/^unit-\d+-of-\d+$/);
  const expected=before.flatMap(q=>q===owner[0]?[[q[0],q[1],q[2].filter(a=>a!==selected)]]:[q]).concat([['unit-minccino-slap-rig064','same-node',[...owner[0][2].filter(a=>!a.endsWith('.test.cjs')),selected]]]);assert.deepEqual(after,expected,'All other complete argv remain exact; only one whole file moves');
  const observed=after.flatMap(q=>q[2].filter(a=>a.endsWith('.test.cjs')));assert.equal(observed.length,files.length);assert.equal(new Set(observed).size,files.length);assert.deepEqual(observed.slice().sort(),files.slice().sort());
  assert.deepEqual(after.find(q=>q[0]==='unit-native-tail541'),before.find(q=>q[0]==='unit-native-tail541'),'Original34-callback pair remains in its one original process');assert.deepEqual(require('../scripts/owned-stage-options064.cjs')('unit-minccino-slap-rig064','python'),{},'No invented RSS cap on this formerly ordinary owner');
  const without=files.filter(f=>f!==selected);assert.deepEqual(actualNativeRigStages133064(without,o),actualNativeRigStages133064.beforeNativeRig064(without,o));assert.throws(()=>actualNativeRigStages133064([...files,path.join('foreign','minccino-slap-rig064.test.cjs')],o),/^AssertionError.*Ambiguous test basename/);assert.throws(()=>actualNativeRigStages133064([selected,path.join('foreign','minccino-slap-rig064.test.cjs')],o),/Ambiguous native rig133/);
 }
 const text=fs.readFileSync(path.resolve(process.env.SOFFIOLIEVE_SOURCE9_SCHEDULER||path.join(__dirname,'../scripts/unit-test-groups.cjs')),'utf8');for(const changed of [text+'//foreign','//foreign'+text,text.replace('unit-minccino-slap-rig064','unit-minccino-slap-rig065')])assert.throws(()=>verifyActualRigScheduler133064(changed),/Native rig133/);

 // Meaningful current-map regression inside the existing callback: no new TAP case.
 const full= require('node:fs').readdirSync(__dirname).filter(f=>f.endsWith('.test.cjs')).map(f=>path.join(__dirname,f)),newFile=full.find(f=>path.basename(f)==='ordinary-clock-seven064.test.cjs'),priorFiles=full.filter(f=>f!==newFile),q=ordinaryClockScheduler064;
 assert.equal(full.length,467);assert.equal(priorFiles.length,466);assert(newFile);assert.equal(new Set(full).size,467);
 const newText=fs.readFileSync(newFile,'utf8').replace(/\r\n/g,'\n'),bpText=fs.readFileSync(path.join(__dirname,q.oldBP.file),'utf8').replace(/\r\n/g,'\n');assert.equal(Buffer.byteLength(bpText),q.oldBP.canonicalLFBytes);assert.equal(rigSHA133(bpText),q.oldBP.canonicalLFSHA256,'All original35 BP callbacks byte-exact after LF normalization');assert.equal(Buffer.byteLength(newText),q.newTest.canonicalLFBytes);assert.equal(rigSHA133(newText),q.newTest.canonicalLFSHA256);assert.equal((newText.match(/^test\('/gm)||[]).length,1,'Entire new regression registered once');
 for(const windows of[true,false])for(const nodeVersion of['22.23.5','24.22.3']){
  const o={exe:'same-node',windows,nodeVersion},prior=actualNativeRigStages133064(priorFiles,o),current=actualOrdinaryClockSevenStages064(full,o),flag=require('../scripts/node-test-options.cjs').isolationFlag(nodeVersion),last=['unit-ordinary-clock-seven064','same-node',['--expose-gc','--max-old-space-size=400','--test',flag,'--test-concurrency=1',newFile]];
  function verifyCompleteMap(rows){assert.equal(rows.length,93);assert.deepEqual(rows.slice(0,92),prior,'All original92 owner names/exe/argv/order retained');assert.deepEqual(rows.at(-1),last);const files=rows.flatMap(r=>r[2].filter(a=>a.endsWith('.test.cjs')));assert.equal(files.length,467);assert.equal(new Set(files).size,467);assert.deepEqual(files.slice().sort(),full.slice().sort());assert.equal(files.filter(f=>f===newFile).length,1);}
  assert.equal(prior.length,92);verifyCompleteMap(current);assert.deepEqual(actualOrdinaryClockSevenStages064([...full].reverse(),o),current);assert.deepEqual(actualOrdinaryClockSevenStages064(priorFiles,o),prior);assert.deepEqual(actualOrdinaryClockSevenStages064([newFile],o),[last]);assert.equal(current.length+1+40,134);
  assert.deepEqual(current.find(r=>r[0]==='unit-native-tail541'),prior.find(r=>r[0]==='unit-native-tail541'),'Original34-callback pair unchanged');assert.deepEqual(current.find(r=>r[0]==='unit-battle-presentation064'),prior.find(r=>r[0]==='unit-battle-presentation064'),'Original full35 BP owner unchanged');
  assert.throws(()=>verifyCompleteMap(current.slice(0,-1)));assert.throws(()=>verifyCompleteMap([...current,last]));const changed=current.map(r=>[r[0],r[1],r[2].slice()]);changed[0][2].push('--test-name-pattern=foreign');assert.throws(()=>verifyCompleteMap(changed));
  assert.throws(()=>actualOrdinaryClockSevenStages064([...full,path.join('foreign','ordinary-clock-seven064.test.cjs')],o),/Ambiguous ordinary clock seven/);for(const groups of[0,9,1.5])assert.throws(()=>actualOrdinaryClockSevenStages064([newFile],{...o,groups}),/Invalid unit group count/);
 }
 assert.deepEqual(require('../scripts/owned-stage-options064.cjs')(q.owner,'python'),{ownedBudget:{scope:'OWNED_NODE_RSS',rssBytes:419430400,cpu:2,python:'python'}});const actualText=fs.readFileSync(source9SelectedSchedulerPath064(),'utf8');verifyActualOrdinaryClockScheduler064(actualText);for(const bad of[actualText+'//foreign','//foreign'+actualText,actualText.replace('unit-ordinary-clock-seven064','unit-ordinary-clock-seven065')])assert.throws(()=>verifyActualOrdinaryClockScheduler064(bad),/Ordinary clock scheduler/);const deep=fs.readFileSync(path.join(__dirname,'../scripts/test-deep.cjs'),'utf8');assert(deep.includes("...require('./unit-test-groups.cjs')(unitFiles),['builder'"),'New last unit owner precedes unchanged builder');
});
