'use strict';
// Declared UNIT WebAudio nodes/decoded buffers from the ORIGINAL existing fixture.
// The actual selected AudioEngine/BP/MFX programs, native bank and event mapper run.
// This proves contract/scheduling custody, not PCM listening or browser WebAudio.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),Module=require('node:module'),assert=require('node:assert/strict'),H=require('./unit-host.cjs');
const Lifetime=require('./scalar-lifetime-diagnostic.cjs');
const source=fs.readFileSync(path.join(H.cfg.repo,'tests/audio-presentation064.test.cjs'),'utf8'),boundary=/\r?\ntest\('production prepare uses original native buffers/.exec(source);
assert(boundary,'Existing WebAudio prefix boundary');const prefix=source.slice(0,boundary.index),meta=JSON.parse(fs.readFileSync(path.join(H.cfg.repo,'tests/fixtures/native-tail541-audio064.json'),'utf8'));
assert.equal(H.sha(Buffer.from(prefix.replace(/\r\n/g,'\n'))),meta.originalFixturePrefixCanonicalLFSHA256,'Original qualified WebAudio fixture prefix changed');
let adapted=prefix;const inverse=[];
function replace(before,after){assert.equal(adapted.split(before).length-1,1,'Exact original fixture adaptation');adapted=adapted.replace(before,after);inverse.push({before,after});}
replace("const site=process.env.SOFFIOLIEVE_TEST_SITE||path.resolve(__dirname,'../_site'),sourceRoot=path.resolve(__dirname,'../src'),data=",'const site=H.cfg.site,sourceRoot=path.join(H.cfg.repo,\'src\'),data=');
replace("vm.runInContext(fs.readFileSync(fs.existsSync(source)?source:path.join(site,name),'utf8'),data,{filename:name});",'loadActualProgram(data,name);');
replace("vm.runInContext(fs.readFileSync(path.join(sourceRoot,'audio-playback.js'),'utf8'),c);","loadActualProgram(c,'audio-playback.js');");
replace("vm.runInContext(fs.readFileSync(path.join(sourceRoot,'audio-engine.js'),'utf8'),c);","loadActualProgram(c,'audio-engine.js');");
replace('moveId=205,', 'moveId=1,');
replace('profile={species:moveId===16?521:500,id:moveId,frames:126,impact:60,nativeEffects:true}',"profile={species:572,id:1,key:'minccino-1',kind:'tailPound',frames:108,impact:53,nativeEffects:true,attachment:'leaf',target:'foe',damage:true,nativeBotta1064:'native572-1-local-column/v1'}");
replace('options={moveId,frames:126,','options={moveId,frames:108,');
replace('requiredKeys:keys},nextKey=',"requiredKeys:keys,profileSpecies:572,profileKey:profile.key,profileKind:profile.kind,profileMarker:profile.nativeBotta1064,nativeWaitGroups:false},nextKey=");
let restored=adapted;for(const op of [...inverse].reverse()){assert.equal(restored.split(op.after).length-1,1);restored=restored.replace(op.after,op.before);}assert.equal(restored,prefix,'No simulator/math/cleanup modification');
function loadActualProgram(c,name){const selected=H.cfg.runtime[name];if(selected)return vm.runInContext(H.pin(selected).toString('utf8'),c,{filename:selected.path});if(name==='audio-playback.js'){const pin=H.cfg.audioPlayback;return vm.runInContext(H.pin(pin).toString('utf8'),c,{filename:pin.path});}if(Object.hasOwn(meta.originalRawAudioPrograms,name)){const tuple=H.cfg.originalRawAudioPrograms?.[name];assert(tuple,'Qualified original audio program tuple missing');assert.equal(path.resolve(tuple.path),path.join(path.resolve(H.source.site),name),'Only the normal declared SITE program may load');assert.equal(tuple.sha256,meta.originalRawAudioPrograms[name],'Existing qualified audio metadata binding changed');return vm.runInContext(H.pin(tuple).toString('utf8'),c,{filename:tuple.path});}return H.source.run(c,name);}
let owned=null;
function fixture(options){Lifetime.capture('audio.fixtureCall');if(!owned){Lifetime.capture('audio.beforeCompile');const file=__filename+':original-WebAudio-prefix',m=new Module(file,module);m.filename=file;m.paths=Module._nodeModulePaths(path.dirname(file));m.bottaHost=H;m.bottaLoad=loadActualProgram;owned=m;try{m._compile("'use strict';const H=module.bottaHost,loadActualProgram=module.bottaLoad;\n"+adapted+'\nmodule.exports={fixture};\n',file);Lifetime.capture('audio.afterCompile');}catch(value){release();throw value;}}const result=owned.exports.fixture(options);Lifetime.capture('audio.fixtureReady');return result;}
function release(){if(!owned)return;Lifetime.capture('audio.beforeRelease');const m=owned;owned=null;const at=module.children.indexOf(m);if(at>=0)module.children.splice(at,1);m.exports=null;m.bottaHost=null;m.bottaLoad=null;Lifetime.capture('audio.afterRelease');}
module.exports={fixture,release,operations:inverse,originalPrefixSHA256:H.sha(Buffer.from(prefix.replace(/\r\n/g,'\n')))};
