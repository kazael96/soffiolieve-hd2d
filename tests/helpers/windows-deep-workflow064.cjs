'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),F=require('../fixtures/windows-deep-workflow064.json');
const repo=path.resolve(__dirname,'../..'),lf=s=>s.replace(/\r\n/g,'\n'),sha=s=>crypto.createHash('sha256').update(s).digest('hex');
assert.equal(sha(lf(fs.readFileSync(path.join(__dirname,'../fixtures/windows-deep-workflow064.json'),'utf8'))),'93ac717e462a9fc448b1c4ea01d5078c48c9ca035745ce40bbe21007113cb901','Exact current workflow/runtime provenance fixture');
function job(text,name){const m=text.match(new RegExp('^  '+name+':\\n([\\s\\S]*?)(?=^  [A-Za-z_][\\w-]*:|$(?![\\s\\S]))','m'));assert(m,'Windows workflow missing job '+name);return m[1];}
function shape(text,name){
 const producer=name==='qa.yml'?'regression':'build',source=job(text,producer),deep=job(text,'deep-windows');
 assert.match(deep,new RegExp('^    needs: '+producer+'$','m'),'Windows full suite depends on successful exact Linux producer');assert.match(deep,/^    runs-on: windows-2022$/m);
 assert.equal((source.match(/python3 scripts\/build-site\.py site\.zip _site/g)||[]).length,1,'One original Linux build');
 assert.equal((source.match(/node scripts\/test-browser-headless\.cjs.*test-results\/animation064-/g)||[]).length,19,'All19 actual Linux browser commands');
 assert.match(source,/name: current-deep-candidate\n[\s\S]*include-hidden-files: true/);assert.match(source,/name: current-deep-candidate-proof/);
 assert.match(source,/sha256.*p\.read_bytes/);assert.match(source,/key=lambda p:p\.relative_to\(r\)\.as_posix\(\)/);
 assert.match(deep,/name: current-deep-candidate\n\s+path: _site/);assert.match(deep,/name: current-deep-candidate-proof\n\s+path: input-proof/);assert.match(deep,/assert actual==want/,'Complete bytes and inventory must be compared');
 assert.equal((text.match(/node scripts\/test-deep\.cjs _site test-results\/deep/g)||[]).length,1,'One full shared runner');
 const at=deep.indexOf('      - name: Run the entire original shared regression inventory'),end=deep.indexOf('      - uses:',at),gate=deep.slice(at,end);assert(at>=0&&end>at);assert.match(gate,/node scripts\/test-deep\.cjs _site test-results\/deep "--python=\$env:QA_PYTHON"/);assert.match(gate,/SOFFIOLIEVE_CHROME_EXECUTABLE: \$\{\{ env\.QA_BROWSER \}\}/);
 assert.doesNotMatch(gate,/continue-on-error:|^\s+if:|--test-name-pattern|--test-skip-pattern|--test-concurrency=/m,'Full runner cannot skip or alter concurrency');assert.doesNotMatch(deep,/strategy:|matrix:|continue-on-error:/);
 assert.match(deep,/@napi-rs\/canvas@0\.1\.100 playwright@1\.62\.1/);assert.match(deep,/python-version: '3\.13'/);assert.match(deep,/node-version: '22'/);
 if(name==='pages.yml'){const deploy=job(text,'deploy');assert.match(deploy,/^    needs: \[build, deep-windows\]$/m,'Deployment waits for both gates');assert.doesNotMatch(deploy,/if: always|continue-on-error/);assert.match(source,/actions\/upload-pages-artifact@/);}
 return true;
}
function inverse(text,name){const q=F.workflows[name];assert(q);text=lf(text);const admission=F.ownedHelper35Admission;if(name===admission.workflow){assert.deepEqual(admission.beforeLF,q.currentLF,'Preserved29 workflow comparison pin');assert.equal(Buffer.byteLength(text),admission.currentLF.bytes,'Current35 workflow bytes');assert.equal(sha(text),admission.currentLF.sha256,'Current35 workflow SHA');const op=admission.inverse;assert.equal(text.split(op.after).length,2,'Exact unique35 callback step label');text=text.replace(op.after,op.before);assert.equal(Buffer.byteLength(text),admission.beforeLF.bytes);assert.equal(sha(text),admission.beforeLF.sha256);}assert.equal(Buffer.byteLength(text),q.currentLF.bytes,'Current Windows workflow bytes');assert.equal(sha(text),q.currentLF.sha256,'Current Windows workflow SHA');shape(text,name);let a=text.split(/(?<=\n)/);for(const op of q.inverseOperations.slice().reverse()){const n=op.after.split(/(?<=\n)/).filter(Boolean).length;assert.equal(a.slice(op.afterLine,op.afterLine+n).join(''),op.after,'Exact YAML inverse region');a.splice(op.afterLine,n,...op.before.split(/(?<=\n)/).filter(Boolean));}const prior=a.join('');assert.equal(Buffer.byteLength(prior),q.priorLF.bytes);assert.equal(sha(prior),q.priorLF.sha256);return prior;}
function negativeProof(text,name){for(const [a,b]of [['    needs: '+(name==='qa.yml'?'regression':'build')+'\n',''],['assert actual==want','assert actual is not None'],['        run: node scripts/test-deep.cjs','        if: always()\n        run: node scripts/test-deep.cjs']]){assert(text.includes(a));assert.throws(()=>shape(text.replace(a,b),name));}if(name==='pages.yml')assert.throws(()=>shape(text.replace('needs: [build, deep-windows]','needs: build'),name),/Deployment waits/);}
function admitCurrentRuntime131(name,text,prior){
 const lineage=require('./native-rocktomb-four-lineage064.cjs'),current=JSON.parse(fs.readFileSync(path.join(__dirname,'../fixtures/native-rocktomb-four-lineage064.json'),'utf8')),parent=current.privateNativeContexts130Admission.parent;
 const admittedPrior=name==='battle-ui.js'?parent.auxiliaryUI.currentLF:parent.programs[name]?.currentLF;
 assert.deepEqual(prior,admittedPrior,'Original workflow provenance remains the exact admitted parent '+name);
 if(name==='battle-ui.js')require('./current-historical-comparison064.cjs').uiForHistoricalComparison(text);
 else lineage.whole(name,text);
}
function read(name){assert(['qa.yml','pages.yml'].includes(name));for(const[n,q]of Object.entries(F.runtimeCanonicalLF)){const text=lf(fs.readFileSync(path.join(repo,'src',n),'utf8'));admitCurrentRuntime131(n,text,q);}const text=lf(fs.readFileSync(path.join(repo,'.github/workflows',name),'utf8'));negativeProof(text,name);return inverse(text,name);}
module.exports={read,shape,inverse};
