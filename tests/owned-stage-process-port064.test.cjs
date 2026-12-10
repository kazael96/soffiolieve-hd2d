'use strict';
const nodeTest=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const runStage=require('../scripts/stage-runner.cjs');
// The standard Windows CI setup-python command is the explicit backend default.
// Private callers may still supply their original OUT/PYTHON; neither is required.
assert.equal(process.platform,'win32','OWNED_STAGE_NOT_ARMED: Linux supervisor-loss cleanup remains unproven');
const os=require('node:os'),base=fs.realpathSync(os.tmpdir()),suppliedOut=process.env.OWNED_PORT_TEST_OUT,python=process.env.OWNED_STAGE_PYTHON||'python';
const out=suppliedOut||fs.mkdtempSync(path.join(base,'soffiolieve-owned-port-'));
assert(path.isAbsolute(out));assert(python);if(suppliedOut)fs.mkdirSync(out,{recursive:false});
const target=path.join(__dirname,'fixtures/owned-stage-process-port064/target.test.cjs');
const isolation=Number(process.versions.node.split('.')[0])>=24?'--test-isolation=none':'--experimental-test-isolation=none';
const argv=['--max-old-space-size=400','--test',isolation,'--test-concurrency=1','--test-name-pattern=^literal "quoted" / original target$',target];
const all=[];let passedCallbacks=0;
// Count completion only after the actual callback returns without an assertion error.
const test=(name,action)=>nodeTest(name,async context=>{await action(context);passedCallbacks++;});
test.after=action=>nodeTest.after(action);
async function one(name,mode='pass',timeout=30000){
 const result=await runStage(name,process.execPath,argv,{cwd:path.resolve(__dirname,'..'),out,timeout,maxBytes:8388608,ownedBudget:{scope:'OWNED_NODE_RSS',rssBytes:419430400,cpu:2,python},env:{...process.env,OWNED_PORT_TEST_MODE:mode,OWNED_PORT_ORPHAN_FILE:path.join(out,name+'.orphan.json')}});
 const receipt=JSON.parse(fs.readFileSync(result.ownedProcess,'utf8'));all.push(receipt);
 fs.writeFileSync(path.join(out,'finite-root-results.json'),JSON.stringify(all,null,2)+'\n');
 assert.deepEqual(receipt.argv,argv);assert.equal(receipt.kernelMemoryCeiling,false);assert.equal(receipt.summedChromeRSS,false);assert.equal(receipt.originalSupervisorHandleClosed,true);assert.equal(receipt.observed.cleanup,'GONE');
 return{result,receipt};
}
// Emit finite CPU/birth/RSS/TAP evidence before any managed-temp deletion.
// A GONE receipt proves process cleanup, not that its callback assertions passed.
test.after(()=>{
 const receipts=all.map(q=>({name:q.name,result:q.result,error:q.error===null?null:String(q.error||'').slice(0,512),budgets:q.budgets,originalSupervisorHandleClosed:q.originalSupervisorHandleClosed,knownBirths:q.knownBirths.map(r=>({pid:r.pid,startTicks:r.startTicks,depth:r.depth})),helperOwner:q.helperOwner?{pid:q.helperOwner.pid,startTicks:q.helperOwner.startTicks,affinity:q.helperOwner.affinity}:null,observed:q.observed===null?null:{cleanup:q.observed.cleanup,jobProcessBirths:q.observed.jobProcessBirths,jobMembersGONE:q.observed.jobMembersGONE,target:q.observed.target?{pid:q.observed.target.pid,startTicks:q.observed.target.startTicks}:null,cpuMask:q.observed.cpuMask,observedRootPeakRSSBytes:q.observed.observedRootPeakRSSBytes,rootSamples:q.observed.rootSamples,rootExitCode:q.observed.rootExitCode,staleBirthRejected:q.observed.staleBirthRejected},TAPCounters:q.TAPCounters,kernelMemoryCeiling:q.kernelMemoryCeiling,summedChromeRSS:q.summedChromeRSS}));
 const allGone=all.length===5&&all.every(q=>q.originalSupervisorHandleClosed===true&&q.observed?.cleanup==='GONE'),removeManaged=!suppliedOut&&passedCallbacks===6&&allGone;
 const summary={schema:1,expectedCallbacks:6,passedCallbacks,receiptCount:all.length,allFiveGONE:allGone,managedTemp:!suppliedOut,removeManagedTemp:removeManaged,evidenceDirectory:out,receipts};
 const raw=JSON.stringify(summary);assert(Buffer.byteLength(raw)<=65536,'Finite portable owner summary must stay within64KiB');
 fs.writeFileSync(path.join(out,'finite-portable-host-summary.json'),raw+'\n');
 for(let i=0;i<receipts.length;i++)console.log('OWNED_PORT_RECEIPT_'+(i+1)+' '+JSON.stringify(receipts[i]));
 console.log('OWNED_PORT_HOST_SUMMARY '+JSON.stringify({...summary,receipts:undefined}));
 if(!removeManaged){console.error('Owned process fixture evidence retained: '+out);return;}
 const resolved=fs.realpathSync(out);assert.ok(resolved.startsWith(base+path.sep+'soffiolieve-owned-port-'));fs.rmSync(resolved,{recursive:true,force:true});
});

test('owned process: actual original TAP/argv/CPU2/root RSS receipt',async()=>{
 const{result,receipt}=await one('port-pass');assert.equal(result.result,'PASS',result.error);assert.deepEqual(receipt.TAPCounters.tests,[1]);assert(receipt.observed.observedRootPeakRSSBytes>0);assert(receipt.observed.rootSamples>0);assert.equal(receipt.observed.staleBirthRejected,true);
 const mask=receipt.observed.cpuMask;assert.equal(Array.isArray(mask)?mask.length:BigInt(mask).toString(2).split('').filter(x=>x==='1').length,2);
});
test('owned process: native Buffer allocation exceeds unchanged RSS400',async()=>{
 const{result,receipt}=await one('port-native-rss','native-rss');assert.equal(result.result,'FAIL');assert.match(JSON.stringify(receipt),/RSS_ROOT_HIGH_WATER_EXCEEDED/);assert(receipt.observed.observedRootPeakRSSBytes>419430400);
});
test('owned process: deadline, ignored SIGTERM and real adopted orphan cleanup',async()=>{
 const{result,receipt}=await one('port-timeout-orphan','timeout-orphan',10000);assert.equal(result.result,'FAIL');assert.match(JSON.stringify(receipt),/DEADLINE|exceeded 10000ms|PARENT_ABORT/);
 const file=path.join(out,'port-timeout-orphan.orphan.json');assert(fs.existsSync(file),'Original grandchild must really have launched before deadline');const orphan=JSON.parse(fs.readFileSync(file,'utf8'));
 if(process.platform==='linux')assert(receipt.observed.processes.some(x=>x.pid===orphan.pid),'Actual adopted descendant must be birth-pinned');
 else{assert.equal(receipt.observed.ownedJobAssignedBeforeTarget,true);const members=receipt.observed.jobProcessBirths;assert(Array.isArray(members),'Actual kernel job membership ledger required');const matches=members.filter(x=>x.pid===orphan.pid);assert.equal(matches.length,1,'Exact owned kernel job must have observed the real orphan');const member=matches[0];assert.match(member.startTicks,/^[0-9]+$/,'Actual GetProcessTimes birth required');assert.equal(member.source,'KERNEL_OWNED_JOB_HANDLE');assert.equal(member.exactJobMembership,true);assert.equal(member.observedAlive,true);assert.equal(member.finalWait,0);assert.equal(member.gone,true);assert.equal(receipt.observed.jobMembersGONE,true);}
});
test('owned process: wrong birth rejected, original live owner untouched',async()=>{
 if(process.platform==='win32'){
  const original=require('../scripts/run-bounded-qa.cjs'),birth=await original.ownedProcess('Birth',process.pid);
  assert.equal(birth.result,'PASS');await assert.rejects(original.ownedProcess('Limit',process.pid,String(BigInt(birth.startTicks)+1n)),/start time changed|birth|ancestry/i);
  const after=await original.ownedProcess('Birth',process.pid);assert.equal(after.startTicks,birth.startTicks);
 }
 const{result,receipt}=await one('port-stale-birth');assert.equal(result.result,'PASS',result.error);assert.equal(receipt.observed.staleBirthRejected,true);
});
test('owned process: original failing TAP cannot be admitted by exit0',async()=>{
 const{result,receipt}=await one('port-tap-failure','tap-failure-exit-zero');assert.equal(receipt.observed.rootExitCode,0);assert.deepEqual(receipt.TAPCounters.fail,[1]);assert.equal(result.result,'FAIL');assert.match(result.error,/Unit TAP did not prove/);
});

// Exercise the actual QA decision called by run, never copied/inverse code.
test('owned process: kernel handoff is birth-bound, fresh, complete and never calls legacy Inspect',()=>{
 const {liveKernelOwnership064:live,kernelOwnedWitness064:terminal}=require('../scripts/owned-stage-process-port064.cjs');
 let inspectCalls=0;const session={alive:true,request(){inspectCalls++;throw Error('LEGACY_INSPECT_MUST_NOT_BE_CALLED');}};
 const row=(pid,startTicks)=>({pid,startTicks,source:'KERNEL_OWNED_JOB_HANDLE',exactJobMembership:true,observedAlive:true});
 const binding={supervisor:{pid:101,startTicks:'10101'},target:{pid:202,startTicks:'20202'}};
 const actual={schema:1,platform:'win32',status:'RUNNING',scope:'OWNED_NODE_RSS',kernelMemoryCeiling:false,summedChromeRSS:false,staleBirthRejected:true,ownedJobAssignedBeforeTarget:true,supervisor:{...binding.supervisor},target:{...binding.target},cpuMask:'3',jobObservationSamples:4,rootSamples:3,observedRootPeakRSSBytes:1048576,jobProcessBirths:[row(303,'30303'),row(202,'20202')]};
 const clone=x=>JSON.parse(JSON.stringify(x)),first=live(session,actual,binding,null,1000);
 assert.equal(first.rows.length,2);assert.equal(inspectCalls,0);assert.equal(Object.hasOwn(first,'cleanup'),false);assert.equal(Object.hasOwn(first,'jobMembersGONE'),false);
 const cases=[s=>{s.supervisor.startTicks='99999';},s=>{s.target.startTicks='99999';},s=>{s.jobProcessBirths=s.jobProcessBirths.filter(r=>r.pid!==202);},s=>{delete s.jobObservationSamples;},s=>{s.rootSamples=0;},s=>{s.cpuMask='7';},s=>{s.jobProcessBirths[0].exactJobMembership=false;}];
 for(const mutate of cases){const bad=clone(actual);mutate(bad);assert.throws(()=>live(session,bad,binding,first,2000),/OWNED_KERNEL_WITNESS_INVALID/);}
 assert.throws(()=>live(session,actual,binding,first,11000),/stale10s/);
 assert.throws(()=>live({alive:false,request:session.request},actual,binding,first,2000),/not alive/);
 const lostWorker=clone(actual);lostWorker.jobProcessBirths=lostWorker.jobProcessBirths.filter(r=>r.pid!==303);assert.throws(()=>live(session,lostWorker,binding,first,2000),/certified job birth disappeared/);
 const end=clone(actual);end.status='PASS';end.cleanup='GONE';end.jobMembersGONE=true;end.jobProcessBirths.forEach(r=>{r.finalWait=0;r.gone=true;});
 const final=terminal(end,{...binding,certifiedBirths:first.rows},first,2000,true);assert(final.rows.every(r=>r.finalWait===0&&r.gone===true));
 const noTerminal=clone(actual);assert.throws(()=>terminal(noTerminal,binding,first,2000,true),/Wait0|cleanup proof/);
 const missingWorker=clone(end);missingWorker.jobProcessBirths=missingWorker.jobProcessBirths.filter(r=>r.pid!==303);assert.throws(()=>terminal(missingWorker,{...binding,certifiedBirths:first.rows},first,2000,true),/certified job birth disappeared/);
 const notGone=clone(end);notGone.jobProcessBirths[0].finalWait=258;notGone.jobProcessBirths[0].gone=false;assert.throws(()=>terminal(notGone,binding,first,2000,true),/Wait0/);
 assert.equal(inspectCalls,0,'Invalid proof fails closed, never legacy fallback or fabricated GONE');
});
