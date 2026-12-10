'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),A=require('./botta-audio-host.cjs');
test('actual Botta AudioEngine validator preserves both1420 native72/anchor24 windows and rejects changed or unmarked contracts',async()=>{
 try{for(const side of ['p1','p2'])for(const speed of [1,4])for(const miss of [false,true]){const f=A.fixture({side,speed,playbackSpeed:1,miss});try{const t=await f.ready();assert.equal(f.sequence.nativeFrames,72);assert.equal(f.sequence.nativeAnchor,24);assert.equal(f.sequence.customImpact,53);assert.equal(f.sequence.frames,108);assert.equal(f.sources.length,0,'Native voice must wait for actual caller ACK');
   const voices=t.status().voices;assert.equal(voices.length,miss?0:2);for(let i=0;i<voices.length;i++){const v=voices[i];assert.equal(v.id,1420);assert.equal(v.onsetFrame,[53,53+8/48*55][i]);assert.equal(v.nativeStart,[24,32][i]);assert.equal(v.nativeEnd,72);assert.equal(v.windowSeconds,(72-v.nativeStart)/(60*speed));assert.equal(v.src,'assets/audio/native/'+['084781c021645683e712','fea616c3af77df5bf84a'][i]+'.flac');}
   for(const key of f.keys)t.acknowledge(key,f.nextKey(key));assert.equal(f.sources.length,miss?0:2);assert.equal(t.status().ledger.filter(e=>e.event==='voice-onset').length,miss?0:2);const done=t.finish();await f.advance(2);await done;
   const before=f.reads.length;for(const changed of [{profileMarker:undefined},{profileMarker:'native572-tail541-oam-partition/v1'},{frames:126},{variant:1},{nativeWaitGroups:true},{requiredKeys:f.keys.filter(k=>k!==53)}]){await assert.rejects(f.prepare(changed));assert.equal(f.reads.length,before,'Rejected source contract performed transport');}
   const bad=f.sequence.audio.map(e=>({...e,raw:Array.from(e.raw)}));bad[1].raw[4]++;await assert.rejects(f.api.preparePresentation(bad,f.options));assert.equal(f.reads.length,before);
   const original=f.c.NATIVE_AUDIO_BANK;f.c.NATIVE_AUDIO_BANK=JSON.parse(JSON.stringify(original));try{const variant=f.c.NATIVE_AUDIO_BANK.moves[1][0],selected=side==='p2'?variant.p2:variant;selected.voices[0].end--;await assert.rejects(f.prepare());assert.equal(f.reads.length,before);}finally{f.c.NATIVE_AUDIO_BANK=original;}
  }finally{f.dispose();}}
 }finally{A.release();}
});
