/* Sequential independent Node processes keep the full suite within bounded
 * per-process budgets and release VM/asset memory between groups. */
const {isolationFlag}=require('./node-test-options.cjs');
function baseUnitStages(files,{exe=process.execPath,windows=process.platform==='win32',groups=8,nodeVersion=process.versions.node}={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const noIsolation=isolationFlag(nodeVersion);
 // These fixtures measure their entire owned process against400MiB. Sharing
 // it with unrelated VM inventories invalidates that resource measurement.
 const boundedNames=new Set(['battle-actor-framing064.test.cjs','emboar-contact064.test.cjs','ambient-readback064.test.cjs']),name=file=>file.split(/[\\/]/).at(-1);
 // Physical Route10 reunions replay whole native journeys in every season.
 // Isolate their CPU cost after the combined group exceeded180s; this is not
 // an assertion that this fixture measures the entire process RSS.
 const dedicatedNames=new Set([...boundedNames,'league-journeys.test.cjs','native602-density064.test.cjs']);
 const ordered=[...files].sort(),bounded=ordered.filter(file=>dedicatedNames.has(name(file))&&name(file)!=='ambient-readback064.test.cjs').concat(ordered.filter(file=>name(file)==='ambient-readback064.test.cjs')),ordinary=ordered.filter(file=>!dedicatedNames.has(name(file)));
 const buckets=Array.from({length:Math.min(groups,ordinary.length)},()=>[]);
 ordinary.forEach((file,index)=>buckets[index%buckets.length].push(file));
 const args=bucket=>bucket.length===1&&name(bucket[0])==='ambient-readback064.test.cjs'?['--expose-gc','--max-old-space-size=400','--test',noIsolation,...bucket]:['--test',...(windows?[noIsolation]:['--test-concurrency=2']),...bucket];
 return [...buckets.map((bucket,index)=>['unit-'+(index+1)+'-of-'+buckets.length,exe,args(bucket)]),...bounded.map((file,index)=>['unit-isolated-'+(index+1)+'-'+name(file).replace('.test.cjs',''),exe,args([file])])];
}
// Physical return journeys have measured CPU cost, not a whole-process RSS claim.
// Extract only AFTER the historical round-robin/dedicated assignments exist.
function isolatePhysicalReturns(stages,files){
 const name=file=>file.split(/[\\/]/).at(-1),selected=files.filter(file=>name(file)==='opelucid-returns.test.cjs');
 if(!selected.length)return stages;
 if(selected.length!==1)throw Error('Ambiguous physical-return test basename');
 const file=selected[0],owners=stages.filter(stage=>stage[2].includes(file));
 if(owners.length!==1||!/^unit-\d+-of-\d+$/.test(owners[0][0]))throw Error('Physical return file must have exactly one ordinary owner');
 const owner=owners[0],flags=owner[2].filter(arg=>!arg.endsWith('.test.cjs'));
 const previous=stages.flatMap(stage=>{
  if(stage!==owner)return[stage];
  const args=stage[2].filter(arg=>arg!==file);
  return args.some(arg=>arg.endsWith('.test.cjs'))?[[stage[0],stage[1],args]]:[];
 });
 return [...previous,['unit-isolated-opelucid-returns',owner[1],[...flags,file]]];
}
function unitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 // Keep the two native541 files in ONE directly owned, sequential GC host.
 // Remove them before the previous scheduler so all previous52 argv stay exact.
 const tail541Names=['native-tail541-protocol064.test.cjs','native-tail541-audio064.test.cjs'],basename=file=>file.split(/[\\/]/).at(-1),selected=new Map();
 for(const file of files)if(tail541Names.includes(basename(file))){if(selected.has(basename(file)))throw Error('Ambiguous native-tail541 paired basename');selected.set(basename(file),file);}
 if(selected.size){
  if(selected.size!==tail541Names.length)throw Error('Incomplete native-tail541 paired catalog');
  const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
  const previousFiles=files.filter(file=>!tail541Names.includes(basename(file))),previous=previousFiles.length?unitStages(previousFiles,options):[];
  return [...previous,['unit-native-tail541',exe,['--expose-gc','--max-old-space-size=400','--require',require('node:path').resolve(__dirname,'../tests/helpers/native-tail541-metrics064.cjs'),'--test',isolationFlag(nodeVersion),'--test-concurrency=1',...tail541Names.map(name=>selected.get(name))]]];
 }
 const lifecycle=require('./liepard-lifecycle-stages064.cjs');
 const previous=lifecycle.applies(files)?lifecycle.augment(baseUnitStages,files,{...options,dedicatedFromOtherWork:['native602-density064.test.cjs']}):baseUnitStages(files,options);
 return isolatePhysicalReturns(previous,files);
}
// The two new native roster/visible-body files share ONE separate process.
// Removing them BEFORE the existing scheduler retains every previous argv.
function nativeRosterUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['native-roster-assets064.test.cjs','battle-visible-body064.test.cjs'],name=f=>f.split(/[\\/]/).at(-1),selected=new Map();
 for(const f of files)if(names.includes(name(f))){if(selected.has(name(f)))throw Error('Ambiguous native roster test basename');selected.set(name(f),f);}
 if(!selected.size)return unitStages(files,options);
 if(selected.size!==2)throw Error('Incomplete native roster regression pair');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>!names.includes(name(f))),previous=rest.length?unitStages(rest,options):[];
 return [...previous,['unit-native-roster064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',...names.map(n=>selected.get(n))]]];
}
// Tepig native clock/audio and whole-source raster have distinct owners.
// Remove only their two new files before the complete historical55-owner map.
function tepigUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['tepig-native064.test.cjs','tepig-body064.test.cjs'],name=f=>f.split(/[\\/]/).at(-1),selected=new Map();
 for(const f of files)if(names.includes(name(f))){if(selected.has(name(f)))throw Error('Ambiguous Tepig regression basename');selected.set(name(f),f);}
 if(!selected.size)return nativeRosterUnitStages(files,options);
 if(selected.size!==2)throw Error('Incomplete Tepig regression pair');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>!names.includes(name(f))),previous=rest.length?nativeRosterUnitStages(rest,options):[];
 return [...previous,...names.map((n,i)=>[i?'unit-tepig-body064':'unit-tepig-native064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected.get(n)]])];
}

// Remove only these three new files before the historical57-owner scheduler.
// Every previous stage/argv remains exact; each new owner releases its VM data.
function rockTombFourUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['native-rocktomb-four064.test.cjs','native-rocktomb-four-projection064.test.cjs','native-rocktomb-four-lineage064.test.cjs'],name=f=>f.split(/[\\/]/).at(-1),selected=new Map();
 for(const f of files)if(names.includes(name(f))){if(selected.has(name(f)))throw Error('Ambiguous four Rock Tomb regression basename');selected.set(name(f),f);}
 if(!selected.size)return tepigUnitStages(files,options);
 if(selected.size!==3)throw Error('Incomplete four Rock Tomb regression catalog');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>!names.includes(name(f))),previous=rest.length?tepigUnitStages(rest,options):[],labels=['native','projection','lineage'];
 return [...previous,...names.map((n,i)=>['unit-rocktomb-four-'+labels[i]+'064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected.get(n)]])];
}

// Original60 owners retain their complete argv; new body regressions are
// separate bounded processes with the same original180s/log8MiB limits.
function eighteenBodyUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['native-eighteen-clock064.test.cjs','native-eighteen-projection064.test.cjs','native-eighteen-body-1064.test.cjs','native-eighteen-body-2064.test.cjs'],name=f=>f.split(/[\\/]/).at(-1),selected=new Map();
 for(const f of files)if(names.includes(name(f))){if(selected.has(name(f)))throw Error('Ambiguous eighteen body regression basename');selected.set(name(f),f);}
 if(!selected.size)return rockTombFourUnitStages(files,options);
 if(selected.size!==4)throw Error('Incomplete eighteen body regression catalog');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>!names.includes(name(f))),previous=rest.length?rockTombFourUnitStages(rest,options):[],labels=['clock','projection','body-first','body-second'];
 return [...previous,...names.map((n,i)=>['unit-eighteen-'+labels[i]+'064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected.get(n)]])];
}
function source9NativeLoopUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const name='source9-native-loop064.test.cjs',selected=files.filter(f=>f.split(/[\\/]/).at(-1)===name);
 if(!selected.length)return eighteenBodyUnitStages(files,options);if(selected.length!==1)throw Error('Ambiguous SOURCE9 native-loop test basename');
 const rest=files.filter(f=>f!==selected[0]),previous=rest.length?eighteenBodyUnitStages(rest,options):[],{exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;
 if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 return [...previous,['unit-source9-native-loop064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected[0]]]];
}
// The existing65 owners receive identical inventories/argv. PP persistence has
// one additional bounded native-mechanics owner; no animation/native raster.
function ppSlotPersistenceUnitStages(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const name='pp-slot-persistence064.test.cjs',selected=files.filter(f=>f.split(/[\\/]/).at(-1)===name);
 if(!selected.length)return source9NativeLoopUnitStages(files,options);if(selected.length!==1)throw Error('Ambiguous PP persistence test basename');
 const rest=files.filter(f=>f!==selected[0]),previous=rest.length?source9NativeLoopUnitStages(rest,options):[],{exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;
 if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 return [...previous,['unit-pp-slot-persistence064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected[0]]]];
}
// Twenty exact browser cases are removed before the previous66-owner scheduler.
// This function returns argv only and never creates a hidden Node child.
function substituteResourceUnitStages064(files,options={}){
 const catalog=require('../tests/fixtures/substitute-resource-recovery064/catalog.json'),basename=f=>f.split(/[\\/]/).at(-1);
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=catalog.cases.map(q=>basename(q.wrapper));if(names.length!==20||new Set(names).size!==20||new Set(catalog.cases.map(q=>q.key)).size!==20)throw Error('Invalid substitute resource catalog');
 const chosen=new Map();for(const f of files)if(names.includes(basename(f))){if(chosen.has(basename(f)))throw Error('Ambiguous substitute resource basename');chosen.set(basename(f),f);}
 if(!chosen.size)return ppSlotPersistenceUnitStages(files,options);
 if(chosen.size!==20)throw Error('Incomplete substitute resource catalog');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>!names.includes(basename(f))),previous=rest.length?ppSlotPersistenceUnitStages(rest,options):[];
 return [...previous,...catalog.cases.map(q=>[q.owner,exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',chosen.get(basename(q.wrapper))]])];
}
function scolipedeSubstituteFourUnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const catalog=require('../tests/fixtures/scolipede-substitute064/catalog.json'),name=f=>f.split(/[\\/]/).at(-1),names=catalog.cases.map(q=>name(q.wrapper));if(names.length!==4||new Set(names).size!==4||new Set(catalog.cases.map(q=>q.key)).size!==4)throw Error('Invalid Scolipede substitute catalog');
 const selected=new Map();for(const f of files)if(names.includes(name(f))){if(selected.has(name(f)))throw Error('Ambiguous Scolipede substitute basename');selected.set(name(f),f);}if(!selected.size)return substituteResourceUnitStages064(files,options);if(selected.size!==4)throw Error('Incomplete Scolipede substitute catalog');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');const rest=files.filter(f=>!names.includes(name(f))),previous=rest.length?substituteResourceUnitStages064(rest,options):[];return [...previous,...catalog.cases.map(q=>[q.owner,exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected.get(name(q.wrapper))]])];
}
// Form the entire historical map first. Remove only BP from its assigned
// ordinary argv; never rebalance any other file or protected owner.
function battlePresentationBoundedUnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const name='battle-presentation064.test.cjs',selected=files.filter(f=>f.split(/[\\/]/).at(-1)===name);if(selected.length>1)throw Error('Ambiguous BP presentation test basename');
 const previous=scolipedeSubstituteFourUnitStages064(files,options);if(!selected.length)return previous;
 const file=selected[0],owners=previous.filter(q=>q[2].includes(file));if(owners.length!==1||!/^unit-\d+-of-\d+$/.test(owners[0][0]))throw Error('BP presentation must have exactly one ordinary owner');
 const owner=owners[0],pruned=previous.flatMap(q=>{if(q!==owner)return[q];const args=q[2].filter(a=>a!==file);return args.some(a=>a.endsWith('.test.cjs'))?[[q[0],q[1],args]]:[];});
 return [...pruned,['unit-battle-presentation064',owner[1],['--expose-gc','--max-old-space-size=400','--test',isolationFlag(options.nodeVersion),'--test-concurrency=1',file]]];
}
module.exports=battlePresentationBoundedUnitStages064;

// CPU-heavy original rig file is kept whole in a separate ordinary owner.
// The original paired native541 owner and all its flags stay untouched.
function nativeRigIndependentOwner133064(files,options={}){
 const before=battlePresentationBoundedUnitStages064(files,options),selected=files.filter(f=>f.split(/[\\/]/).at(-1)==='minccino-slap-rig064.test.cjs');
 if(!selected.length)return before;
 if(selected.length!==1)throw Error('Ambiguous native rig133 basename');
 const file=selected[0],owners=before.filter(q=>q[2].includes(file));
 if(owners.length!==1||!/^unit-\d+-of-\d+$/.test(owners[0][0]))throw Error('Native rig133 needs exactly one ordinary owner');
 const owner=owners[0],flags=owner[2].filter(a=>!a.endsWith('.test.cjs'));
 const after=before.flatMap(q=>{if(q!==owner)return[q];const args=q[2].filter(a=>a!==file);return args.some(a=>a.endsWith('.test.cjs'))?[[q[0],q[1],args]]:[];});
 return [...after,['unit-minccino-slap-rig064',owner[1],[...flags,file]]];
}
Object.defineProperty(nativeRigIndependentOwner133064,'beforeNativeRig064',{value:battlePresentationBoundedUnitStages064});
module.exports=nativeRigIndependentOwner133064;

// Only the new seven-clock file receives another owner. Remove it BEFORE the
// historical92-owner scheduler so every prior stage/argv remains byte-exact.
function ordinaryClockSevenUnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const name='ordinary-clock-seven064.test.cjs',selected=files.filter(f=>f.split(/[\\/]/).at(-1)===name);
 if(!selected.length)return nativeRigIndependentOwner133064(files,options);
 if(selected.length!==1)throw Error('Ambiguous ordinary clock seven basename');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const previousFiles=files.filter(f=>f!==selected[0]),previous=previousFiles.length?nativeRigIndependentOwner133064(previousFiles,options):[];
 return [...previous,['unit-ordinary-clock-seven064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected[0]]]];
}
Object.defineProperty(ordinaryClockSevenUnitStages064,'beforeOrdinaryClockSeven064',{value:nativeRigIndependentOwner133064});
Object.defineProperty(ordinaryClockSevenUnitStages064,'beforeNativeRig064',{value:nativeRigIndependentOwner133064.beforeNativeRig064});
module.exports=ordinaryClockSevenUnitStages064;

// Test levels stay independent: geometry/resources owner94, actual Game fault owner95.
function native165DirectAlphaUnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['native165-direct-alpha064.test.cjs','native165-owned-fault064.test.cjs'],selected=names.map(name=>files.filter(f=>f.split(/[\\/]/).at(-1)===name));
 if(selected.some(rows=>rows.length>1))throw Error('Ambiguous native165 direct-alpha/owned-fault basename');
 if(!selected.some(rows=>rows.length))return ordinaryClockSevenUnitStages064(files,options);
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const chosen=selected.flat(),rest=files.filter(f=>!chosen.includes(f)),prior=rest.length?ordinaryClockSevenUnitStages064(rest,options):[];
 const rows=selected.flatMap((files,i)=>files.map(file=>[i?'unit-native165-owned-fault064':'unit-native165-direct-alpha064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',file]]));
 return [...prior,...rows];
}
Object.defineProperty(native165DirectAlphaUnitStages064,'beforeNative165DirectAlpha064',{value:ordinaryClockSevenUnitStages064});
module.exports=native165DirectAlphaUnitStages064;

// Only the new native-request UI regression is appended after the complete95-owner map.
// Remove it before historical assignment; no previous name/executable/argv/order changes.
function battleUINativeRequestUnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const name='battle-ui-native-request064.test.cjs',selected=files.filter(f=>f.split(/[\\/]/).at(-1)===name);
 if(!selected.length)return native165DirectAlphaUnitStages064(files,options);
 if(selected.length!==1)throw Error('Ambiguous native-request UI regression basename');
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const rest=files.filter(f=>f!==selected[0]),previous=rest.length?native165DirectAlphaUnitStages064(rest,options):[];
 return [...previous,['unit-battle-ui-native-request064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',selected[0]]]];
}
Object.defineProperty(battleUINativeRequestUnitStages064,'beforeBattleUINativeRequest064',{value:native165DirectAlphaUnitStages064});
module.exports=battleUINativeRequestUnitStages064;

// Two measured Petilil files remain independent after every original96 owner.
function petilil548UnitStages064(files,options={}){
 if(!Array.isArray(files)||!files.length||files.some(f=>typeof f!=='string'||!f.endsWith('.test.cjs'))||new Set(files).size!==files.length)throw Error('Invalid unit test inventory');
 const names=['petilil548-support-owner064.test.cjs','petilil548-adaptive-contact064.test.cjs'],selected=names.map(name=>files.filter(f=>f.split(/[\\/]/).at(-1)===name));
 if(selected.some(rows=>rows.length>1))throw Error('Ambiguous Petilil regression basename');
 if(!selected.some(rows=>rows.length))return battleUINativeRequestUnitStages064(files,options);
 const {exe=process.execPath,nodeVersion=process.versions.node,groups=8}=options;if(!Number.isInteger(groups)||groups<1||groups>8)throw Error('Invalid unit group count');
 const chosen=selected.flat(),rest=files.filter(f=>!chosen.includes(f)),previous=rest.length?battleUINativeRequestUnitStages064(rest,options):[];
 return [...previous,...selected.flatMap((rows,i)=>rows.map(file=>[i?'unit-petilil548-adaptive-contact064':'unit-petilil548-support-owner064',exe,['--expose-gc','--max-old-space-size=400','--test',isolationFlag(nodeVersion),'--test-concurrency=1',file]]))];
}
Object.defineProperty(petilil548UnitStages064,'beforePetilil548064',{value:battleUINativeRequestUnitStages064});
module.exports=petilil548UnitStages064;
