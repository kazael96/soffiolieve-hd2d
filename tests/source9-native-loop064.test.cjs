'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const payloadSource9=[{"relative":"fixtures/source9-native-loop064/native-loop.json","kind":"RAW_DATA_ASSET","bytes":229500,"sha256":"45959707699b8cad530642f6e1eb39c75f16fadc108ffc6b9cfcc1cc8012fd3d"},{"relative":"fixtures/source9-native-loop064/audio-frame-contract.json","kind":"RAW_DATA_ASSET","bytes":1201,"sha256":"c540ff9c5e9473214b5b5d40dff3f759029100d394f966cbbb47f8a7f3447c25"},{"relative":"fixtures/source9-native-loop064/geometry553.json","kind":"RAW_DATA_ASSET","bytes":130444,"sha256":"b25bde8918d2b3615b43010620957adb31ee9bf459db07f6f7317687406496d7"},{"relative":"fixtures/source9-native-loop064/geometry553-read-map.json","kind":"RAW_DATA_ASSET","bytes":13002,"sha256":"f3480686cf4ff42a33697025404dfbeb94f7e51243886e7282b505b3cfa5e156"},{"relative":"fixtures/source9-native-loop064/geometry553-packet.json","kind":"RAW_DATA_ASSET","bytes":13127,"sha256":"c4f9b08fe717d49c9d2a3697ca148a6f41a13f2d1efc4ed3f32933ba11e280a2"},{"relative":"fixtures/source9-native-loop064/original-r6-before.js","kind":"ACTUAL_ARCHIVE_RAW","bytes":38250,"sha256":"a9c8341aa76453e353522c22afd666a7d32b3ecc3c2e7f440029f4c149291b99"},{"relative":"helpers/source9-native-image-events064.cjs","kind":"PROGRAM_CANONICAL_LF","programKey":"payload:helpers/source9-native-image-events064.cjs","canonicalLF":{"bytes":1244,"sha256":"d1290a1cf7a4101e0e9e021fe6d069ac8d023c0534d8b2cb01fa4301c438885e"},"rawProvenance":{"bytes":1244,"sha256":"d1290a1cf7a4101e0e9e021fe6d069ac8d023c0534d8b2cb01fa4301c438885e"}},{"relative":"helpers/source9-native-loop-controller064.cjs","kind":"PROGRAM_CANONICAL_LF","programKey":"payload:helpers/source9-native-loop-controller064.cjs","canonicalLF":{"bytes":32651,"sha256":"57eaacaa9055a56e20c74c15bdf5c22c5f2a1cce19eaa7a88dc83327465bca4f"},"rawProvenance":{"bytes":32778,"sha256":"554874efcbb570d06c1fbf80b844b5aaa8442f21829380848cf9b9240750646a"}},{"relative":"helpers/source9-krookodile553064.cjs","kind":"PROGRAM_CANONICAL_LF","programKey":"payload:helpers/source9-krookodile553064.cjs","canonicalLF":{"bytes":13479,"sha256":"19383ca424e244867f8233a4b573c5fe5746cd2f4ed680ea84c05cf4c26c2968"},"rawProvenance":{"bytes":13479,"sha256":"19383ca424e244867f8233a4b573c5fe5746cd2f4ed680ea84c05cf4c26c2968"}}];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function verifySource9Transport064(q,b,programs){
 assert(q&&['PROGRAM_CANONICAL_LF','RAW_DATA_ASSET','ACTUAL_ARCHIVE_RAW'].includes(q.kind),'Known SOURCE9 transport kind required');
 const name=q.path||q.relative,isProgram=/\.(?:js|cjs)$/.test(name);
 if(q.kind==='PROGRAM_CANONICAL_LF'){
  assert(isProgram&&q.programKey,'Explicit execution program required');const allowed=programs.find(p=>p.programKey===q.programKey);assert(allowed,'Unknown SOURCE9 execution program');assert.deepEqual(q,allowed,'Frozen program tuple, including separate RAW provenance');
  const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);assert(Buffer.from(text,'utf8').equals(b),'Exact program UTF8 roundtrip');const canonical=Buffer.from(text.replace(/\r\n/g,'\n'),'utf8');
  assert.equal(canonical.length,q.canonicalLF.bytes,'SOURCE9 canonicalLF program bytes '+name);assert.equal(sha(canonical),q.canonicalLF.sha256,'SOURCE9 canonicalLF program hash '+name);
 }else{
  if(q.kind==='ACTUAL_ARCHIVE_RAW')assert((q.root==='fixture'&&q.path==='original-r6-before.js')||q.relative==='fixtures/source9-native-loop064/original-r6-before.js','Only actual A9 archive is RAW executable reference');
  else assert(!isProgram,'Execution programs cannot use RAW asset admission');
  assert.equal(b.length,q.bytes,'SOURCE9 strict RAW bytes '+name);assert.equal(sha(b),q.sha256,'SOURCE9 strict RAW hash '+name);
 }
 return b; // Always actual file bytes; canonical/comparison strings never execute.
}
test('SOURCE9 original NativeLoop544334/54675 realGame lifecycle and553 original foot-parent geometry remain bounded',async()=>{
 assert.equal(+process.versions.node.split('.')[0],22);assert.equal(typeof global.gc,'function');
 for(const q of payloadSource9){const b=fs.readFileSync(path.join(__dirname,q.relative));verifySource9Transport064(q,b,payloadSource9.filter(p=>p.kind==='PROGRAM_CANONICAL_LF'));}
 // KNOWN NAPI LIMITATION: malformed12bytePNG crashes raw native decoder before onerror. Never invoked here; valid real load/decode/paint only, no error-path PASS.
 const loop=await require('./helpers/source9-native-loop-controller064.cjs').run();
 assert.equal(loop.totalDraws,3647);assert.equal(loop.lifecycle.length,12);assert.equal(loop.sessions.length,5);
 assert.equal(loop.audio.prepared,19);assert.equal(loop.audio.finished,12);assert.equal(loop.scopeGuards.filter(q=>q.kind==='activation-catch-coexistence').length,2);
 global.gc();await new Promise(setImmediate);assert(process.memoryUsage().rss<=419430400);
 const geometry=await require('./helpers/source9-krookodile553064.cjs').run();
 assert.equal(geometry.draws,68);assert.equal(geometry.records.length,64);assert.equal(geometry.mutationControls,2);
 assert(process.memoryUsage().rss<=419430400);console.log(JSON.stringify({source9UnitDraws:3715,nativeLoopActualPositives:12,invalidations:7,realGEN5Sessions:5,geometry553FaultControls:2,scope:'UNIT_ONLY_NO_WHOLE_SPECIES_PLAYBACK_AUDIO_CLAIM'}));
});
