const test=require('node:test'),assert=require('node:assert/strict'),{create}=require('./qa-artifact-queue.js');
test('artifact flush waits for acknowledged ordered writes and freezes each report before later cases mutate',async()=>{
 const writes=[],gates=[],queue=create((kind,body)=>new Promise(resolve=>{writes.push({kind,body:JSON.parse(body)});gates.push(resolve);})),cases=[],first=queue.enqueue('report',{running:true,cases});cases.push({result:'PASS'});const second=queue.enqueue('snapshot',{image:'png'}),third=queue.enqueue('report',{running:false,cases});let flushed=false;const pending=queue.flush().then(()=>flushed=true);await Promise.resolve();assert.equal(writes.length,1);assert.deepEqual(writes[0].body.cases,[]);assert.equal(flushed,false);gates.shift()();await first;await Promise.resolve();assert.equal(writes.length,2);assert.equal(flushed,false);gates.shift()();await second;await Promise.resolve();assert.equal(writes.length,3);assert.equal(writes[2].body.running,false);assert.equal(writes[2].body.cases.length,1);assert.equal(flushed,false);gates.shift()();await third;await pending;assert.equal(flushed,true);
});
test('a failed artifact remains a failed audit even if subsequent writes succeed',async()=>{
 const seen=[],queue=create(async kind=>{seen.push(kind);if(kind==='snapshot')throw Error('disk full');});await assert.rejects(queue.enqueue('snapshot',{}),/disk full/);await queue.enqueue('report',{result:'PASS'});await assert.rejects(queue.flush(),/disk full/);assert.deepEqual(seen,['snapshot','report']);
});


test('owned offline pause drains earlier writes and defers immutable ordered artifacts until explicit online resume',async()=>{
 let finishFirst;const writes=[],payload={stage:'offline',values:[1]},queue=create((kind,body)=>{writes.push({kind,body:JSON.parse(body)});return writes.length===1?new Promise(resolve=>{finishFirst=resolve;}):Promise.resolve();});
 const first=queue.enqueue('report',{stage:'before'});await Promise.resolve();assert.equal(writes.length,1);
 let paused=false,flushed=false;const pausing=queue.pauseAndDrain().then(value=>{assert.equal(value.paused,true);paused=true;}),second=queue.enqueue('report',payload);payload.values.push(2);const third=queue.enqueue('snapshot',{source:'owned'}),flushing=queue.flush().then(()=>{flushed=true;});
 await Promise.resolve();assert.equal(paused,false);assert.equal(flushed,false);assert.equal(writes.length,1);
 finishFirst();await first;await pausing;await Promise.resolve();assert.equal(writes.length,1,'Queued offline reports must not dispatch after the old barrier drains');assert.equal(flushed,false);
 await assert.rejects(queue.pauseAndDrain(),/already paused/);const resumed=await queue.resumeAndFlush();assert.equal(resumed.paused,false);await second;await third;await flushing;
 assert.equal(flushed,true);assert.deepEqual(writes.map(r=>r.kind),['report','report','snapshot']);assert.deepEqual(writes[1].body,{stage:'offline',values:[1]});await assert.rejects(queue.resumeAndFlush(),/not paused/);
});

test('offline queue drain or resumed write failures remain failed evidence without automatic retry',async()=>{
 const sentinel=Object.freeze({source:'initial write'});let attempts=0;const before=create(async()=>{attempts++;throw sentinel;}),first=before.enqueue('report',{});await assert.rejects(first,value=>value===sentinel);
 await assert.rejects(before.pauseAndDrain(),error=>error.cause===sentinel&&/QA artifact write failed/.test(error.message));await assert.rejects(before.flush(),error=>error.cause===sentinel);assert.equal(attempts,1);
 const later=Object.freeze({source:'resumed write'});let resumedAttempts=0;const after=create(async()=>{resumedAttempts++;throw later;});await after.pauseAndDrain();const queued=after.enqueue('report',{}),rejected=assert.rejects(queued,value=>value===later);
 await assert.rejects(after.resumeAndFlush(),error=>error.cause===later);await rejected;await assert.rejects(after.flush(),error=>error.cause===later);assert.equal(resumedAttempts,1);
});
