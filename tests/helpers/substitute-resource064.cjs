'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const catalog=require('../fixtures/substitute-resource-recovery064/catalog.json');
const {assertDirectTestInvocation}=require('../../scripts/node-test-options.cjs');let registered=false;
assert.equal(require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../fixtures/substitute-resource-recovery064/catalog.json'),'utf8').replace(/\r\n/g,'\n')).digest('hex'),'1d198215ed09b4bb97547dbe5c8232488bec3d35f8d3b0440e22b07c684dd728','Exact finite native recovery catalog');
const wrapperText=key=>"'use strict';\nrequire('./helpers/substitute-resource064.cjs').register("+JSON.stringify(key)+");\n";
function register(key){
 assert.equal(registered,false,'One directly owned original browser case per Node process');registered=true;assertDirectTestInvocation();
 const rows=catalog.cases.filter(c=>c.key===key);assert.equal(rows.length,1,'Exact finite portable case');const q=rows[0];
 test('Original native UI recovery '+q.key,{timeout:180000},async()=>{
  assert.deepEqual(catalog.budgets,{seconds:180,RSSMiB:400,CPU:2,logMiB:8,retry:0});assert.equal(+process.versions.node.split('.')[0],22);
  const repo=path.resolve(__dirname,'../..'),candidate=process.env.SOFFIOLIEVE_TEST_SITE;assert(candidate&&path.isAbsolute(candidate),'Declared actual candidate required; no historical site fallback');
  const parent=process.env.SOFFIOLIEVE_TEST_RESULTS?path.resolve(process.env.SOFFIOLIEVE_TEST_RESULTS):path.join(repo,'test-results/deep/substitute-resource064');assert(parent!==path.resolve(candidate)&&!parent.startsWith(path.resolve(candidate)+path.sep),'Evidence outside candidate');fs.mkdirSync(parent,{recursive:true});assert(fs.statSync(parent).isDirectory());
  const owner=fs.mkdtempSync(path.join(parent,'substitute-resource064-'+String(q.index+1).padStart(2,'0')+'-')),out=path.join(owner,'observed');
  const options={repo,candidate,out,side:q.side,fault:q.fault};if(q.group==='blue-cin'||q.group==='dig')options.caseId=q.caseId;
  // Canonical invocation admits only the physical candidate's pinned programs.
  // The driver retains raw reports/PNGs and original owned-browser cleanup.
  const result=await require(path.join(repo,q.driver)).run(options);assert.equal(result.error,null);assert.equal(result.report.status,'PASS_PRIVATE_SUBSTITUTE_EVENT_CURSOR_RESOURCE_RECOVERY');
 });
}
module.exports={register,wrapperText};
