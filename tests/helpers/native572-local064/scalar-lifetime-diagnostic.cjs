'use strict';
// Diagnostic scalars only: no VM, module, image, Buffer, context or result references.
const v8=require('node:v8');
const names=Object.freeze(["explicit disabled legacy keeps ordinary541 actual sampler and original R6 endpoint path", "explicit opt-in with TBD asset tuple fails closed before pin, audio, clock or active action", "original unpartitioned572 and other move/species profiles are not admitted by the local541 opt-in", "real selected R6.draw samples the packaged actual P1 rect and preserves all original endpoints, both roles", "forged local sample cannot draw; stale acquired source fails the owned action before any ACK", "cancel while bytes never resolve releases pins immediately and a new owner shares exactly one pending view flight", "real digest mismatch is preserved and the failed entry is discarded before a fresh call", "one original Recovery owns transport retries, pauses hidden and resumes the same pending action without replay", "original protected controller/audio finish and retained multihit release once, keep neutral hold, then reacquire", "clock activation throw preserves exact error and closes the bound local owner without timer fallback", "dispose during transport and changed owner during awaited load cannot install stale surfaces", "ready entries are bounded to both views and cancelled or completed samples cannot be reused as render capabilities", "actual C15 Botta60.72 stationary target no longer intersects the unsupported Demo reach.69 attacker", "Botta real R6 pixels use actual109 floor-frame and preserve original body0 endpoints in both roles", "Botta and541 share one bounded two-atlas recovery pool and completion releases after original audio finish", "Botta cloned samples and lost acquired native source fail before ACK, other move dispatch stays unowned", "actual Botta AudioEngine validator preserves both1420 native72/anchor24 windows and rejects changed or unmarked contracts", "local manual UNIT metadata retains complete authentic records and isolated host catalogs"]),allowed=new Set(names),phases=new Set(["callback.begin", "callback.end", "host.begin", "host.afterCatalog", "host.afterExistingGC", "host.beforeOriginalEngineRun", "host.afterOriginalEngineRun", "host.afterCatalogVerification", "atlas.nativeFront", "atlas.nativeBack", "atlas.target", "atlas.expectedDecoded", "host.ready", "host.beforeClose", "host.afterClose", "catalog.beforeFresh", "catalog.afterFresh", "audio.beforeCompile", "audio.afterCompile", "audio.fixtureCall", "audio.fixtureReady", "audio.beforeRelease", "audio.afterRelease"]);
const bounds=Object.freeze({callbacks:18,phases:23,maximumLineBytes:98304});
const records=new Map();let current=null,currentHost=0,hostSerial=0,sampleSerial=0,errors=0,lastError=null;
function failed(error){errors++;lastError=String(error?.message||error).slice(0,256);}
function capture(phase,host=currentHost,stats){
 if(!current)return;
 try{
  if(!phases.has(phase))throw Error('Unlisted scalar phase '+phase);
  const m=process.memoryUsage(),v=v8.getHeapStatistics();
  const row={sample:++sampleSerial,host,elapsedMs:performance.now(),rss:m.rss,heapTotal:m.heapTotal,heapUsed:m.heapUsed,external:m.external,arrayBuffers:m.arrayBuffers,maxRSSKiB:process.resourceUsage().maxRSS,nativeContexts:v.number_of_native_contexts,detachedContexts:v.number_of_detached_contexts};
  if(stats)for(const[k,value]of Object.entries({bankEntries:stats.entries,pending:stats.pending,pinned:stats.pinned,layerEntries:stats.layers?.entries,layerBytes:stats.layers?.bytes})){if(!Number.isFinite(value))throw Error('Non-scalar cache statistic');row[k]=value;}
  if(!Object.values(row).every(Number.isFinite))throw Error('Non-finite scalar observation');
  let slot=current.phases[phase];if(!slot){if(Object.keys(current.phases).length>=bounds.phases)throw Error('Scalar phase bound');slot=current.phases[phase]={count:0,first:row,last:row,max:{}};}
  slot.count++;slot.last=row;for(const[k,value]of Object.entries(row))slot.max[k]=Math.max(slot.max[k]??-Infinity,value);
 }catch(error){failed(error);}
}
function beginCallback(name){
 current=null;currentHost=0;
 if(!allowed.has(name))return;
 try{if(records.has(name)||records.size>=bounds.callbacks)throw Error('Duplicate/out-of-bound callback observation');current={callback:name,ordinal:records.size+1,phases:Object.create(null)};records.set(name,current);capture('callback.begin',0);}catch(error){failed(error);current=null;}
}
function endCallback(name){
 if(!allowed.has(name))return;
 try{
  if(!current||current.callback!==name)throw Error('Scalar callback association mismatch');
  capture('callback.end',0);const line=JSON.stringify({schema:1,mode:'ORIGINAL_LOCAL18_SCALARS_ONLY_NO_NEW_GC_CACHE_OR_PROVIDER',...current,callbacksObserved:records.size,sampleErrors:errors,lastSampleError:lastError,bounds});
  if(Buffer.byteLength(line)>bounds.maximumLineBytes)throw Error('Scalar report line bound');
  process.stderr.write('NATIVE572_LIFETIME_DIAGNOSTIC '+line+'\n');
 }catch(error){failed(error);}finally{current=null;currentHost=0;}
}
function beginHost(){if(!current)return 0;currentHost=++hostSerial;capture('host.begin',currentHost);return currentHost;}
module.exports=Object.freeze({capture,beginCallback,endCallback,beginHost});
