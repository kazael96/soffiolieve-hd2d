'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),{performance}=require('node:perf_hooks');
const LIMIT=419430400,MAX=8388608,wait=ms=>new Promise(r=>setTimeout(r,ms));
function exactBudget(b){
 if(!b||Object.keys(b).sort().join(',')!=='cpu,python,rssBytes,scope'||b.scope!=='OWNED_NODE_RSS'||b.rssBytes!==LIMIT||b.cpu!==2||typeof b.python!=='string'||!b.python||b.python.includes('\0'))throw Error('Explicit owned Node RSS400MiB/CPU2/Python budget required');
}
function counters(){const counts=Object.create(null);let line='';return{chunk(b){line+=b.toString('utf8');let at;while((at=line.indexOf('\n'))>=0){this.line(line.slice(0,at));line=line.slice(at+1);}},line(s){const m=/^# (tests|pass|fail|cancelled|skipped|todo) ([0-9]+)\r?$/.exec(s);if(m)(counts[m[1]]??=[]).push(Number(m[2]));},error(){if(line)this.line(line);for(const key of['tests','pass','fail','cancelled','skipped','todo'])if(counts[key]?.length!==1||!Number.isSafeInteger(counts[key][0]))return'Unit TAP requires one complete unambiguous '+key+' counter';const value=k=>counts[k][0];return value('tests')<1||value('pass')!==value('tests')||['fail','cancelled','skipped','todo'].some(k=>value(k)!==0)?'Unit TAP did not prove all callbacks passed without failures, cancellations, skips or todos':null;},counts};}
function readState(file){if(!fs.existsSync(file))return null;if(fs.statSync(file).size>1048576)throw Error('Owned receipt exceeds1MiB');return JSON.parse(fs.readFileSync(file,'utf8'));}
// PRIVATE QA observation only. The existing Python guardian owns the actual
// kernel Job HANDLE; these are its already existing immutable birth certificates.
// This function never discovers, kills, registers a PS receipt, or mints an owner.
function kernelOwnedWitness064(s,binding,prior,now,terminal=false){
 const bad=message=>{throw Error('OWNED_KERNEL_WITNESS_INVALID: '+message);};
 const pid=x=>Number.isInteger(x)&&x>0&&x<=2147483647,tick=x=>typeof x==='string'&&/^[1-9][0-9]{0,19}$/.test(x),count=x=>Number.isSafeInteger(x)&&x>0;
 if(!s||typeof s!=='object'||Array.isArray(s)||!binding||!Number.isFinite(now))bad('Missing actual state/binding');
 if(s.schema!==1||s.platform!=='win32'||s.scope!=='OWNED_NODE_RSS'||s.kernelMemoryCeiling!==false||s.summedChromeRSS!==false||s.staleBirthRejected!==true||s.ownedJobAssignedBeforeTarget!==true)bad('Original supervisor contract');
 if(!s.supervisor||s.supervisor.pid!==binding.supervisor.pid||s.supervisor.startTicks!==binding.supervisor.startTicks||!pid(s.supervisor.pid)||!tick(s.supervisor.startTicks))bad('Original supervisor birth');
 if(!s.target||s.target.pid!==binding.target.pid||s.target.startTicks!==binding.target.startTicks||!pid(s.target.pid)||!tick(s.target.startTicks))bad('Original PS-pinned target birth');
 if(typeof s.cpuMask!=='string'||!/^[1-9][0-9]{0,18}$/.test(s.cpuMask)||BigInt(s.cpuMask).toString(2).split('').filter(x=>x==='1').length!==2)bad('Original actual CPU2 mask');
 if(!count(s.jobObservationSamples)||!count(s.rootSamples)||!count(s.observedRootPeakRSSBytes)||!Array.isArray(s.jobProcessBirths)||!s.jobProcessBirths.length)bad('Actual kernel/RSS sample evidence');
 const seen=new Set(),rows=s.jobProcessBirths.map(row=>{
  if(!row||typeof row!=='object'||Array.isArray(row)||!pid(row.pid)||!tick(row.startTicks)||row.source!=='KERNEL_OWNED_JOB_HANDLE'||row.exactJobMembership!==true||typeof row.observedAlive!=='boolean')bad('Actual exact-job member certificate');
  const keys=Object.keys(row),allowed=['pid','startTicks','source','exactJobMembership','observedAlive','finalWait','gone'];
  if(keys.some(k=>!allowed.includes(k)))bad('Unknown job certificate field');
  const key=row.pid+':'+row.startTicks;if(seen.has(key))bad('Duplicate job birth');seen.add(key);
  if(terminal&&(row.finalWait!==0||row.gone!==true))bad('Retained kernel handle not Wait0/GONE');
  return{pid:row.pid,startTicks:row.startTicks,source:row.source,exactJobMembership:true,observedAlive:row.observedAlive,...(terminal?{finalWait:0,gone:true}:{})};
 });
 if(!seen.has(binding.target.pid+':'+binding.target.startTicks))bad('Target missing from original exact Job');
 // The original guardian ledger is cumulative. A live or terminal snapshot may
 // NEVER forget a previously certified birth, including an already-exited worker.
 for(const row of [...(prior?.rows||[]),...(binding.certifiedBirths||[])]){
  if(!pid(row.pid)||!tick(row.startTicks)||!seen.has(row.pid+':'+row.startTicks))bad('Previously certified job birth disappeared');
 }
 if(prior&&(s.jobObservationSamples<prior.jobSamples||s.rootSamples<prior.rootSamples||s.observedRootPeakRSSBytes<prior.peak))bad('Kernel/RSS counters moved backwards');
 const jobAdvancedAt=!prior||s.jobObservationSamples>prior.jobSamples?now:prior.jobAdvancedAt,rootAdvancedAt=!prior||s.rootSamples>prior.rootSamples?now:prior.rootAdvancedAt;
 if(terminal){if(!['PASS','FAIL'].includes(s.status)||s.cleanup!=='GONE'||s.jobMembersGONE!==true)bad('Original final kernel cleanup proof missing');}
 else{
  if(!['RUNNING','WORKER_DONE','PASS','FAIL'].includes(s.status))bad('Original live state');
  if(now-jobAdvancedAt>=10000||now-rootAdvancedAt>=10000)bad('Original kernel observer stale10s');
 }
 return{jobSamples:s.jobObservationSamples,rootSamples:s.rootSamples,peak:s.observedRootPeakRSSBytes,jobAdvancedAt,rootAdvancedAt,rows};
}

// Same actual decision used by run and its permanent regression. It has no
// fallback to session.request('Inspect') and never returns a terminal GONE claim.
function liveKernelOwnership064(session,state,binding,prior,now){
 if(!session||session.alive!==true)throw Error('OWNED_KERNEL_WITNESS_INVALID: original PS session is not alive');
 return kernelOwnedWitness064(state,binding,prior,now);
}

async function run(name,exe,args,{cwd,out,env=process.env,timeout=180000,maxBytes=MAX,ownedBudget}={}){
 exactBudget(ownedBudget);
 if(process.platform!=='win32'){const error=Error('OWNED_STAGE_NOT_ARMED: Linux supervisor-loss descendant cleanup is unproven; original target not launched');error.code='OWNED_STAGE_NOT_ARMED';throw error;}
 if(!/^[a-z0-9-]+$/.test(name)||!path.isAbsolute(exe)||!Array.isArray(args)||args.some(a=>typeof a!=='string'||a.includes('\0'))||!Number.isInteger(timeout)||timeout<1||timeout>180000||maxBytes!==MAX||!path.isAbsolute(out))throw Error('Original finite owned stage argv/budget/out required');
 const started=performance.now(),epoch=Date.now(),log=name+'.log',folder=path.join(out,name+'.owned'),stateFile=path.join(folder,'state.json'),configFile=path.join(folder,'config.json');
 fs.mkdirSync(folder,{recursive:false});const config={exe,args:args.slice(),cwd:cwd||process.cwd(),state:stateFile,workerState:path.join(folder,'worker-state.json'),deadlineEpochMs:epoch+timeout,timeoutMs:timeout,rssBytes:LIMIT,cpu:2};fs.writeFileSync(configFile,JSON.stringify(config)+'\n',{flag:'wx'});
 let reason=null,child,childExit=null,closed=false,session=null,sessionOwner=null,helperShutdown=null,rootBirth=null,supervisorBirth=null,helperError=null,logError=null,size=0,nextInspect=0,ended=false;const known=new Map(),kernelKnown=new Map(),tap=counters(),tapRequired=args.includes('--test');let kernelObservation=null,kernelCleanup=null,launchedAt=null;
 const sink=fs.createWriteStream(path.join(out,log),{flags:'wx'});const fail=e=>{reason??=String(e?.message||e).slice(0,2048);if(child&&!closed)try{child.stdin.write('ABORT\n');}catch{}};
 sink.on('error',e=>{logError=e;fail('Stage log failed: '+e.message);});
 const remember=rows=>{for(const r of rows||[]){if(!Number.isInteger(r.pid)||r.pid<1||!/^\d+$/.test(r.startTicks)||!Number.isInteger(r.depth))throw Error('Actual pinned process receipt required');known.set(r.pid+':'+r.startTicks,{pid:r.pid,startTicks:r.startTicks,depth:r.depth});}};
 const recordFile=path.join(folder,'process-port.json');
 try{
  if(process.platform==='win32'){
   const original=require('./run-bounded-qa.cjs');session=original.createOwnedSession({out:folder,onLedger:remember});sessionOwner=await session.ready;
   if(BigInt(sessionOwner.affinity).toString(2).split('').filter(x=>x==='1').length!==2)throw Error('Exactly two helper CPUs required');
  }else if(process.platform!=='linux')throw Error('Unsupported owned stage platform '+process.platform);
  if(performance.now()-started>=timeout)throw Error('Original stage deadline exceeded during preflight');
  child=cp.spawn(ownedBudget.python,[path.join(__dirname,'owned-stage-supervisor064.py'),configFile],{cwd:config.cwd,env,windowsHide:true,stdio:['pipe','pipe','pipe']});
  const consume=(stream,chunk,isStdout)=>{const keep=Math.max(0,Math.min(chunk.length,maxBytes-size));if(isStdout&&tapRequired&&size+chunk.length<=maxBytes)tap.chunk(chunk);size+=chunk.length;if(keep&&!sink.write(chunk.subarray(0,keep))){stream.pause();sink.once('drain',()=>stream.resume());}if(size>maxBytes)fail('Stage output exceeded '+maxBytes+' bytes');};
  child.stdout.on('data',b=>consume(child.stdout,b,true));child.stderr.on('data',b=>consume(child.stderr,b,false));child.stdin.on('error',e=>{if(!closed)fail('Owned control pipe failed: '+e.message);});
  child.once('error',e=>fail('Stage process failed: '+e.message));child.once('close',(code,signal)=>{childExit={code,signal};closed=true;});
  if(session){
   const birth=await session.request('Birth',child.pid);if(birth.result!=='PASS')throw Error('Original supervisor birth unavailable');supervisorBirth=birth.startTicks;remember(birth.processes);
   const limited=await session.request('Limit',child.pid,supervisorBirth);if(limited.result!=='PASS')throw Error('Original supervisor CPU2 could not apply');remember(limited.processes);
  }
  child.stdin.write('INIT\n');let launched=false,abortAt=null;
  while(!closed){
   const elapsed=performance.now()-started;let state;
   try{state=readState(stateFile);}catch(e){fail(e);}
   if(state?.status==='READY'&&!launched){
    if(state.scope!=='OWNED_NODE_RSS'||state.kernelMemoryCeiling!==false||state.summedChromeRSS!==false||!state.staleBirthRejected)throw Error('Actual supervisor preflight receipt required');
    const cpus=Array.isArray(state.cpuMask)?state.cpuMask.length:BigInt(state.cpuMask).toString(2).split('').filter(x=>x==='1').length;
    if(cpus!==2)throw Error('Actual original CPU2 preflight required');
    child.stdin.write('LAUNCH\n');launched=true;launchedAt=performance.now();
   }
   if(state?.error)fail(state.error);
   if(session&&state?.target&&!rootBirth&&!reason){
    const b=await session.request('Birth',state.target.pid);if(b.result!=='PASS'||b.startTicks!==state.target.startTicks)throw Error('Original target birth mismatch');rootBirth={pid:b.pid,startTicks:b.startTicks};remember(b.processes);
    const limited=await session.request('Limit',b.pid,b.startTicks);if(limited.result!=='PASS')throw Error('Original target CPU2 could not apply');remember(limited.processes);
   }
   if(session&&launched&&!rootBirth&&!reason&&performance.now()-launchedAt>=10000)fail('OWNED_KERNEL_TARGET_BIRTH_NOT_PUBLISHED_WITHIN_ORIGINAL10S');
   if(session&&rootBirth&&!reason){
    // Re-read after the original PS Birth/Limit awaits; never certify an older pre-await state.
    state=readState(stateFile);if(state?.error)fail(state.error);
    if(!reason){
     kernelObservation=liveKernelOwnership064(session,state,{supervisor:{pid:child.pid,startTicks:supervisorBirth},target:rootBirth,certifiedBirths:[...kernelKnown.values()]},kernelObservation,performance.now());
     for(const row of kernelObservation.rows)kernelKnown.set(row.pid+':'+row.startTicks,row);
     if(kernelObservation.peak>LIMIT)fail('RSS_ROOT_HIGH_WATER_EXCEEDED');
    }
   }
   if(elapsed>=timeout)fail('Stage exceeded '+timeout+'ms');
   if(reason){abortAt??=performance.now();if(performance.now()-abortAt>2500){try{child.kill('SIGKILL');}catch{}break;}}
   await wait(25);
  }
 }catch(e){fail(e);}
 finally{
  if(child&&!closed){
   try{child.stdin.write('ABORT\n');}catch{}
   const end=performance.now()+2500;while(!closed&&performance.now()<end)await wait(25);
   if(!closed)try{child.kill('SIGKILL');}catch(e){fail(e);}
  }
  if(kernelKnown.size){
   // Kernel certificates NEVER enter the PS session's private registered-receipt map.
   // That session Stop below continues to receive ONLY known (legacy PS) receipts.
   try{
    const finalKernel=readState(stateFile),binding={supervisor:{pid:child.pid,startTicks:supervisorBirth},target:rootBirth,certifiedBirths:[...kernelKnown.values()]};
    const verified=kernelOwnedWitness064(finalKernel,binding,kernelObservation,performance.now(),true);
    kernelCleanup={source:'ORIGINAL_PYTHON_RETAINED_JOB_HANDLES',jobMembersGONE:true,members:verified.rows,jobSamples:verified.jobSamples};
   }catch(error){
    fail('Original final kernel witness missing: '+error.message);
    // Loss of the guardian cannot manufacture a terminal Wait0 receipt. Use the
    // original one-shot birth-pinned Stop ONLY on previously certified kernel
    // births. depth0 is an explicit UNORDERED cleanup transport rank, NOT ancestry.
    try{
     const receipts=[...kernelKnown.values()].map(row=>({pid:row.pid,startTicks:row.startTicks,depth:0}));
     const stopped=await require('./run-bounded-qa.cjs').ownedProcess('Stop',child.pid,supervisorBirth,receipts);
     if(stopped.result!=='PASS')throw Error('Original certified-kernel pinned fallback rejected');
     kernelCleanup={source:'ORIGINAL_ONE_SHOT_BIRTH_PINNED_STOP_FROM_PREVIOUSLY_CERTIFIED_JOB',transportDepth:'UNORDERED_ZERO_NOT_GENEALOGY',result:'PASS',nativeTerminalWait0Claim:false,receipts,processes:stopped.processes};
    }catch(cleanupError){fail('Certified kernel fallback cleanup failed: '+cleanupError.message);kernelCleanup={source:'ORIGINAL_ONE_SHOT_BIRTH_PINNED_STOP_FROM_PREVIOUSLY_CERTIFIED_JOB',result:'FAIL',error:String(cleanupError.message).slice(0,2048),nativeTerminalWait0Claim:false};}
   }
  }
  if(session){
   try{
    await session.beginCleanup();
    if(session.failure){
     const dead=await session.settleForFallback();remember(dead.processes);
     const fallback=require('./run-bounded-qa.cjs');
     if(known.size){const q=await fallback.ownedProcess('Stop',child?.pid||sessionOwner.pid,supervisorBirth||sessionOwner.startTicks,[...known.values()]);if(q.result!=='PASS')throw Error('Original pinned fallback cleanup rejected');}
    }else if(supervisorBirth){
     const q=await session.request('Stop',child.pid,supervisorBirth,[...known.values()]);if(q.result!=='PASS')throw Error('Original pinned cleanup rejected');
    }
    helperShutdown=await session.close();if(helperShutdown.result!=='CLOSED')throw Error('Original helper not closed');
   }catch(e){helperError=String(e.message).slice(0,2048);fail('Owned helper cleanup failed: '+helperError);}
  }
  const end=performance.now()+2000;while(child&&!closed&&performance.now()<end)await wait(25);
  if(child&&!closed)fail('Original supervisor handle not closed');
  if(!ended){ended=true;await new Promise(resolve=>{if(logError||sink.destroyed)return resolve();sink.end(resolve);});}
 }
 let state=null;try{state=readState(stateFile);}catch(e){fail(e);}
 if(!state||state.status!=='PASS'||state.cleanup!=='GONE'||state.rootExitCode!==0||!Number.isSafeInteger(state.observedRootPeakRSSBytes)||state.observedRootPeakRSSBytes<=0||state.observedRootPeakRSSBytes>LIMIT||state.rootSamples<1)fail(state?.error||'Actual original RSS/cleanup receipt missing or failed');
 if(!closed||childExit?.code!==0)fail('Original supervisor exit '+String(childExit?.code));
 if(!reason&&tapRequired){const issue=tap.error();if(issue)fail(issue);}
 const report={schema:1,name,result:!reason?'PASS':'FAIL',error:reason,platform:process.platform,exe,argv:args.slice(),cwd:config.cwd,budgets:{timeoutMs:timeout,heapMiB:'original argv unchanged',rssBytes:LIMIT,cpu:2,logBytes:maxBytes,automaticRetry:false},observed:state,supervisorExit:childExit,originalSupervisorHandleClosed:closed,knownBirths:[...known.values()],kernelBirths:[...kernelKnown.values()],kernelCleanup,kernelObservation:kernelObservation?{jobSamples:kernelObservation.jobSamples,rootSamples:kernelObservation.rootSamples,peak:kernelObservation.peak}:null,helperOwner:sessionOwner,helperShutdown,helperError,originalStdoutTAPRequired:tapRequired,TAPCounters:tap.counts,combinedOutputBytes:size,kernelMemoryCeiling:false,summedChromeRSS:false,durationMs:performance.now()-started};
 fs.writeFileSync(recordFile,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
 return{name,result:report.result,exitCode:state?.rootExitCode??null,durationMs:report.durationMs,log,...(reason?{error:reason}:{}),ownedProcess:recordFile};
}
module.exports={run,exactBudget,kernelOwnedWitness064,liveKernelOwnership064};
