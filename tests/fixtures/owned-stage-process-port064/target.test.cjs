'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),cp=require('node:child_process');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
test('literal "quoted" / original target',async()=>{
 assert.equal(fs.readFileSync(0).length,0,'Original ignore stdin must be real EOF; never the guardian controlpipe');
 const mode=process.env.OWNED_PORT_TEST_MODE;
 if(mode==='native-rss'){
  const native=Buffer.alloc(440*1024*1024,1);globalThis.keepOriginalNativeAllocation064=native;
  console.log('NATIVE_ALLOCATION_BYTES '+native.byteLength);await delay(5000);assert.equal(native[0],1);return;
 }
 if(mode==='timeout-orphan'){
  process.on('SIGTERM',()=>{});
  const grandchild="console.error('OWNED_GRANDCHILD_ENTER '+JSON.stringify({pid:process.pid,ppid:process.ppid,orphanFile:process.env.OWNED_PORT_ORPHAN_FILE,execPath:process.execPath}));process.on('SIGTERM',()=>{});require('node:fs').writeFileSync(process.env.OWNED_PORT_ORPHAN_FILE,JSON.stringify({pid:process.pid,ppid:process.ppid}));console.error('OWNED_GRANDCHILD_FILE_WRITTEN '+process.pid);setInterval(()=>{},1000);";
  const middle="console.error('OWNED_MIDDLE_ENTER '+JSON.stringify({pid:process.pid,ppid:process.ppid,orphanFile:process.env.OWNED_PORT_ORPHAN_FILE,execPath:process.execPath}));process.on('exit',code=>console.error('OWNED_MIDDLE_EXIT '+JSON.stringify({pid:process.pid,code})));const c=require('node:child_process').spawn(process.execPath,['-e',"+JSON.stringify(grandchild)+"],{stdio:['ignore','ignore',2],windowsHide:true,detached:process.platform==='win32',env:process.env});console.error('OWNED_GRANDCHILD_SPAWN_RETURN '+JSON.stringify({pid:c.pid}));c.on('error',e=>console.error('OWNED_GRANDCHILD_SPAWN_ERROR '+JSON.stringify({name:e.name,code:e.code,errno:e.errno,syscall:e.syscall,path:e.path,message:e.message,stack:e.stack})));c.unref();";
  console.error('OWNED_TARGET_TIMEOUT_ENTER '+JSON.stringify({pid:process.pid,orphanFile:process.env.OWNED_PORT_ORPHAN_FILE,execPath:process.execPath,argv:process.argv}));
  const child=cp.spawn(process.execPath,['-e',middle],{stdio:['ignore','ignore',2],windowsHide:true,env:process.env});
  console.error('OWNED_MIDDLE_SPAWN_RETURN '+JSON.stringify({pid:child.pid}));
  child.on('error',e=>console.error('OWNED_MIDDLE_SPAWN_ERROR '+JSON.stringify({name:e.name,code:e.code,errno:e.errno,syscall:e.syscall,path:e.path,message:e.message,stack:e.stack})));
  child.on('exit',(code,signal)=>console.error('OWNED_MIDDLE_OBSERVED_EXIT '+JSON.stringify({pid:child.pid,code,signal})));
  child.unref();
  setInterval(()=>{},1000);
  await new Promise(()=>{});return;
 }
 if(mode==='tap-failure-exit-zero'){
  process.on('exit',()=>{process.exitCode=0;});await delay(2000);assert.fail('ACTUAL_ORIGINAL_TAP_FAILURE_WITH_EXIT_ZERO');
 }
 assert.equal(mode,'pass');await delay(2000);console.log('ORIGINAL_TARGET_COMPLETED');
});
