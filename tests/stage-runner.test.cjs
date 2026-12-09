const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),run=require('../scripts/stage-runner.cjs');
async function fixture(action){const base=fs.realpathSync(os.tmpdir()),dir=fs.mkdtempSync(path.join(base,'soffiolieve-stage-'));let completed=false;try{const result=await action(dir);completed=true;return result;}finally{const resolved=fs.realpathSync(dir);assert.ok(resolved.startsWith(base+path.sep+'soffiolieve-stage-'));if(completed)fs.rmSync(resolved,{recursive:true,force:true});else console.error('STAGE_RUNNER_FAILED_FIXTURE_RETAINED '+resolved);}}
test('live stage evidence appears before completion and a nonzero exit retains both output streams',async()=>fixture(async out=>{
 const pending=run('live',process.execPath,['-e','process.stdout.write("started\\n");setTimeout(()=>{process.stderr.write("finished\\n");process.exitCode=7},1000)'],{out,timeout:5000});
 let early='';for(let i=0;i<50;i++){await new Promise(done=>setTimeout(done,20));try{early=fs.readFileSync(path.join(out,'live.log'),'utf8');}catch{}if(early.includes('started'))break;}
 assert.match(early,/started/);assert.doesNotMatch(early,/finished/);const result=await pending;assert.equal(result.result,'FAIL');assert.equal(result.exitCode,7);assert.match(fs.readFileSync(path.join(out,result.log),'utf8'),/started[\s\S]*finished/);
}));
test('a stalled native process fails at the original explicit budget including startup',async()=>fixture(async out=>{
 const r=await run('timeout',process.execPath,['-e','console.log("before stall");setInterval(()=>{},1000)'],{out,timeout:500});assert.equal(r.result,'FAIL');assert.match(r.error,/exceeded 500ms/);assert.match(fs.readFileSync(path.join(out,r.log),'utf8'),/exceeded 500ms/);
}));
test('output already emitted by a stalled child is retained before timeout and flushed after close',async()=>fixture(async out=>{
 // Inject only the OS process port: startup latency cannot determine whether this
 // test has emitted evidence. The real-child test above still budgets startup.
 const {EventEmitter}=require('node:events'),{PassThrough}=require('node:stream'),vm=require('node:vm'),child=new EventEmitter();child.stdout=new PassThrough();child.stderr=new PassThrough();let killed=0,closed=false,spawned=0;
 child.kill=()=>{killed++;queueMicrotask(()=>{child.stdout.end();child.stderr.end();closed=true;child.emit('close',null);});return true;};
 const module={exports:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/stage-runner.cjs'),'utf8'),{module,process,Date,setTimeout,clearTimeout,require:id=>id==='node:child_process'?{spawn(){spawned++;queueMicrotask(()=>child.stdout.write('before stall\n'));return child;}}:require(id)});
 const r=await module.exports('emitted-timeout','fixture-child',[],{out,timeout:500});assert.equal(spawned,1);assert.equal(killed,1);assert.equal(closed,true);assert.equal(r.result,'FAIL');assert.match(r.error,/exceeded 500ms/);assert.match(fs.readFileSync(path.join(out,r.log),'utf8'),/before stall[\s\S]*exceeded 500ms/);
}));
test('spawn failure and excess output cannot become a passing stage; successful stages flush all evidence',async()=>fixture(async out=>{
 const missing=await run('missing',path.join(out,'absent.exe'),[],{out,timeout:1000});assert.equal(missing.result,'FAIL');assert.match(missing.error,/process failed/);
 const unwritable=await run('log-error',process.execPath,['-e','setInterval(()=>{},1000)'],{out:path.join(out,'absent-directory'),timeout:1000});assert.equal(unwritable.result,'FAIL');assert.match(unwritable.error,/log failed/);
 const loud=await run('large',process.execPath,['-e','process.stdout.write("x".repeat(4096))'],{out,maxBytes:128,timeout:5000});assert.equal(loud.result,'FAIL');assert.match(loud.error,/exceeded 128 bytes/);assert.ok(fs.statSync(path.join(out,loud.log)).size<256);
 const ok=await run('success',process.execPath,['-e','console.log("complete")'],{out,timeout:5000});assert.equal(ok.result,'PASS');assert.equal(ok.exitCode,0);assert.match(fs.readFileSync(path.join(out,ok.log),'utf8'),/complete/);
}));

test('targeted native541 command selects the exact original paired stage and rejects incomplete or ambiguous inventories',()=>{
 const focused=require('../scripts/test-native-tail541-unit064.cjs'),registry=require('../scripts/unit-test-groups.cjs'),files=fs.readdirSync(__dirname).filter(name=>name.endsWith('.test.cjs')).map(name=>path.join(__dirname,name));
 const original=registry(files).filter(stage=>stage[0]==='unit-native-tail541');assert.equal(original.length,1);assert.deepEqual(focused.selectStage(files),original[0]);
 for(const missing of ['native-tail541-protocol064.test.cjs','native-tail541-audio064.test.cjs'])assert.throws(()=>focused.selectStage(files.filter(file=>path.basename(file)!==missing)),/Incomplete native-tail541/);
 assert.throws(()=>focused.selectStage([...files,path.join(__dirname,'other/native-tail541-protocol064.test.cjs')]),/Ambiguous native-tail541/);
});
test('targeted native541 result preserves a real nonzero child and rejects missing metrics, RSS overflow or incomplete paired TAP',async()=>fixture(async out=>{
 const focused=require('../scripts/test-native-tail541-unit064.cjs'),metrics={pid:1,exitCode:0,maxRSSKiB:333176,observedRSSLimitKiB:409600,observedRSSWithinLimit:true,heapLimitMiB:400},log='# tests 34\n# pass 34\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n',pass={result:'PASS',exitCode:0};
 assert.equal(focused.verifyResult(pass,metrics,log).tests,34);
 const failed=await run('paired-nonzero',process.execPath,['-e','console.error("original nonzero evidence");process.exitCode=7'],{out,timeout:5000,maxBytes:8*1024*1024});assert.equal(failed.exitCode,7);assert.match(fs.readFileSync(path.join(out,failed.log),'utf8'),/original nonzero evidence/);assert.throws(()=>focused.verifyResult(failed,metrics,log),/stage failed/);
 assert.throws(()=>focused.verifyResult(pass,null,log),/metrics missing/);assert.throws(()=>focused.verifyResult(pass,{...metrics,maxRSSKiB:417668,observedRSSWithinLimit:false},log));
 for(const changed of [{...metrics,observedRSSLimitKiB:500000},{...metrics,heapLimitMiB:512},{...metrics,observedRSSWithinLimit:false}])assert.throws(()=>focused.verifyResult(pass,changed,log));
 for(const changed of [log.replace('# pass 34','# pass 33'),log.replace('# skipped 0','# skipped 1'),log.replace('# tests 34\n',''),log+'# tests 34\n'])assert.throws(()=>focused.verifyResult(pass,metrics,changed));
 for(const incomplete of [16,33])assert.throws(()=>focused.verifyResult(pass,metrics,log.replace('# tests 34','# tests '+incomplete).replace('# pass 34','# pass '+incomplete)),/callback outcome/,'Historical partial TAP counts must not approve the current34case pair');
}));
test('Linux native541 feedback is an additional independent fresh-build job while full95 and Windows stay required',()=>{
 const text=require('./helpers/windows-deep-workflow064.cjs').read('qa.yml').replace(/\r\n/g,'\n'),marker='\n  native541-linux:\n',at=text.indexOf(marker);assert(at>0,'Additional Linux paired job required');assert.equal(text.indexOf(marker,at+1),-1);
 const earlier=text.slice(0,at),job=text.slice(at);assert.match(earlier,/node scripts\/test-deep\.cjs _site test-results\/deep --python=python3/);assert.match(earlier,/\n  native541-windows:\n/);assert.match(earlier,/--mode=nominal --viewport=desktop --rate=1/);assert.match(earlier,/--mode=recovery --viewport=desktop --rate=1/);
 assert.match(job,/runs-on: ubuntu-latest/);assert.match(job,/node-version: '22'/);assert.match(job,/@napi-rs\/canvas@0\.1\.100/);assert.doesNotMatch(job,/needs:|continue-on-error:|--test-name-pattern|--test-skip-pattern/);
 const build=job.indexOf('python3 scripts/build-site.py site.zip _site --native572-tail-partition064'),check=job.indexOf('node scripts/test-native-tail541-unit064.cjs _site test-results/native541-linux');assert(build>=0&&check>build,'Run the original stage only after a fresh standard build');assert.match(job,/if: always\(\)[\s\S]*name: native541-linux-pair-report[\s\S]*path: test-results\/native541-linux/);
});

test('Windows owned-helper gate runs all35 direct callbacks and rejects skips, partial TAP or a failed child',()=>{
 const focused=require('../scripts/test-owned-helper-windows064.cjs'),args=['--max-old-space-size=400','--test','--experimental-test-isolation=none','--test-concurrency=1',path.join(__dirname,'bounded-qa064.test.cjs')];
 assert.deepEqual(focused.stageArgs('22.23.5'),args);assert.throws(()=>focused.stageArgs('22.7.0'),{code:'UNSUPPORTED_NODE_TEST_ISOLATION'});
 const log='# tests 35\n# pass 35\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n',pass={result:'PASS',exitCode:0};assert.equal(focused.verifyResult(pass,log).tests,35);
 assert.throws(()=>focused.verifyResult({result:'FAIL',exitCode:7},log),/stage failed/);
 assert.throws(()=>focused.verifyResult({result:'PASS',exitCode:7},log),/child exit/);
 for(const incomplete of [29,34])assert.throws(()=>focused.verifyResult(pass,log.replace('# tests 35','# tests '+incomplete).replace('# pass 35','# pass '+incomplete)),/callback outcome/,'Historical prefixes cannot qualify all35 current callbacks');
 for(const counter of ['fail','cancelled','skipped','todo'])assert.throws(()=>focused.verifyResult(pass,log.replace('# '+counter+' 0','# '+counter+' 1')),/callback outcome/);
 for(const altered of [log.replace('# pass 35','# pass 34'),log.replace('# skipped 0','# skipped 1'),log.replace('# tests 35\n',''),log+'# tests 35\n'])assert.throws(()=>focused.verifyResult(pass,altered));
 assert.match(fs.readFileSync(path.join(__dirname,'../.github/workflows/qa.yml'),'utf8'),/Check all35 owned-process and PowerShell regressions on Windows/);
 const workflow=require('./helpers/windows-deep-workflow064.cjs').read('qa.yml').replace(/\r\n/g,'\n'),windows=workflow.split('\n  native541-windows:\n')[1].split('\n  native541-linux:\n')[0];
 assert.equal((windows.match(/run: node --max-old-space-size=400 scripts\/test-owned-helper-windows064\.cjs _site test-results\/owned-helper-windows/g)||[]).length,1);assert.doesNotMatch(windows,/--test-name-pattern|--test-skip-pattern|continue-on-error:/);assert.match(windows,/if: always\(\)[\s\S]*name: owned-helper-windows-report[\s\S]*path: test-results\/owned-helper-windows/);
});

test('native Tepig default startup runs all17 callbacks and a broken preparation cannot pass with only a prefix',async()=>fixture(async out=>{
 const targetDir064=__dirname;
 const target=path.join(targetDir064,'tepig-native064.test.cjs'),cwd=path.resolve(targetDir064,'..'),env={...process.env};
 delete env.SOFFIOLIEVE_TEST_SOURCE;delete env.SOFFIOLIEVE_TEST_REPO;
 const flag=require(path.join(cwd,'scripts/node-test-options.cjs')).isolationFlag();
 const argv=['--expose-gc','--max-old-space-size=400','--test','--test-reporter=tap',flag,'--test-concurrency=1',target];
 const nominal=await run('tepig-default-start',process.execPath,argv,{out,cwd,env,timeout:180000,maxBytes:8*1024*1024});
 assert.equal(nominal.result,'PASS');assert.equal(nominal.exitCode,0);
 const text=fs.readFileSync(path.join(out,nominal.log),'utf8');
 for(const [key,value]of [['tests',17],['pass',17],['fail',0],['cancelled',0],['skipped',0],['todo',0]]){
  const rows=[...text.matchAll(new RegExp('^# '+key+' ([0-9]+)\\r?$','gm'))];assert.equal(rows.length,1,'One exact original TAP counter '+key);assert.equal(Number(rows[0][1]),value,'Complete original Tepig callback outcome '+key);
 }
 const preload=path.join(out,'fail-owned-catalog-preparation.cjs');
 fs.writeFileSync(preload,"const fs=require('node:fs'),old=fs.readFileSync;let fired=false;fs.readFileSync=function(file,...args){if(!fired&&String(file).replace(/\\\\/g,'/').endsWith('/assets/audio-catalog.js')){fired=true;process.stderr.write('INJECTED_TEPIG_CATALOG_PREPARATION_FAILURE\\n');throw Error('INJECTED_TEPIG_CATALOG_PREPARATION_FAILURE');}return old.call(this,file,...args);};\n");
 const broken=await run('tepig-incomplete-start',process.execPath,['--require',preload,...argv],{out,cwd,env,timeout:180000,maxBytes:8*1024*1024});
 assert.equal(broken.result,'FAIL');assert.notEqual(broken.exitCode,0);
 const bad=fs.readFileSync(path.join(out,broken.log),'utf8');assert.match(bad,/INJECTED_TEPIG_CATALOG_PREPARATION_FAILURE/);
 if(process.versions.node.startsWith('22.'))assert.match(bad,/TEPIG064_INCOMPLETE_TEST_REGISTRATION/);
}));

test('a real failed Node callback cannot pass when an exit listener overwrites the child status to zero',async()=>fixture(async out=>{
 const child=path.join(out,'misleading-exit.test.cjs');
 fs.writeFileSync(child,"const test=require('node:test'),assert=require('node:assert/strict');process.on('exit',()=>{process.exitCode=0});test('intentional original callback failure',()=>assert.equal(1,2));\n");
 const flag=require('../scripts/node-test-options.cjs').isolationFlag();
 const r=await run('tap-failed-zero',process.execPath,['--test','--test-reporter=tap',flag,child],{out,timeout:10000});
 assert.equal(r.exitCode,0,'The regression must actually exercise the misleading zero exit');
 const raw=fs.readFileSync(path.join(out,r.log),'utf8');assert.match(raw,/^# tests 1$/m);assert.match(raw,/^# fail 1$/m);
 assert.equal(r.result,'FAIL');assert.match(r.error,/Unit TAP did not prove/);
}));

test('unit admission uses complete stdout TAP, including chunk boundaries, and refuses partial or contradictory outcomes',async()=>fixture(async out=>{
 const {EventEmitter}=require('node:events'),{PassThrough}=require('node:stream'),vm=require('node:vm');
 const good='# tests 3\n# pass 3\n# fail 0\n# cancelled 0\n# skipped 0\n# todo 0\n';
 const cases=[
  {text:'TAP version 13\n    ok 1 - nested\nok 1 - parent\nok 2 - sibling\n1..2\n'+good,pass:true},
  {text:good.replace('# tests 3\n','')},{text:good+'# pass 3\n'},
  {text:good.replace('# pass 3','# pass 2').replace('# fail 0','# fail 1')},
  ...['cancelled','skipped','todo'].map(key=>({text:good.replace('# pass 3','# pass 2').replace('# '+key+' 0','# '+key+' 1')})),
  {text:good.replace('# tests 3','# tests 0').replace('# pass 3','# pass 0')},
  {text:good.replace('# pass 3','# pass 9007199254740992')},
  {text:'# tests 3\n',stderr:good},
 ];
 for(const [i,c]of cases.entries()){
  const child=new EventEmitter();child.stdout=new PassThrough();child.stderr=new PassThrough();let killed=0;
  child.kill=()=>{killed++;return true;};const module={exports:{}};
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../scripts/stage-runner.cjs'),'utf8'),{module,process,Date,setTimeout,clearTimeout,require:id=>id==='node:child_process'?{spawn(){setTimeout(()=>{for(let at=0;at<c.text.length;at+=7)child.stdout.write(c.text.slice(at,at+7));if(c.stderr)child.stderr.write(c.stderr);child.stdout.end();child.stderr.end();child.emit('close',0);},1);return child;}}:require(id)});
  const r=await module.exports('tap-protocol-'+i,'owned-process-port',['--test'],{out,timeout:5000});
  assert.equal(r.result,c.pass?'PASS':'FAIL','Original stdout TAP case '+i);assert.equal(r.exitCode,0);assert.equal(killed,0,'Collect the full original stream before admitting or rejecting');if(!c.pass)assert.match(r.error,/Unit TAP/);
 }
}));
