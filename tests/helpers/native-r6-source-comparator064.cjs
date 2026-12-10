'use strict';
// SOURCE9 R6 comparison only. The historical string is NEVER a VM input.
// No file read or lineage module load occurs until an explicit guard call.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const OLD=Object.freeze({bytes:38207,sha256:'21659b383ccb922ce2ac87022a121788d09ce4a33551bd520763089b6709792f'});
const PARENT_CURRENT=Object.freeze({"bytes":1107780,"sha256":"fe5bdf51dcd1ad555a72ea9f75589f3d2c3c4b1bef0605a8b60fa554931e0301"}),PARENT_RAW=Object.freeze({"bytes":1107948,"sha256":"51c35d26df2a9629ed9c64707fe307fe29e53d89df50648d6fc6bf8cb0eb968b"});
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function exact(text,q,label){assert.equal(Buffer.byteLength(text,'utf8'),q.bytes,label+' bytes');assert.equal(sha(text),q.sha256,label+' SHA256');}
function comparison(actualText,expected=OLD){
 assert.equal(typeof actualText,'string','Actual R6 text required');assert.equal(Buffer.from(actualText,'utf8').toString('utf8'),actualText,'Actual R6 UTF8 roundtrip');
 assert(expected&&Object.getPrototypeOf(expected)===Object.prototype,'Original fixture R6 tuple required');assert.deepEqual(Object.keys(expected).sort(),['bytes','sha256']);assert.deepEqual(expected,OLD,'Only original reviewed fixture R6 comparator');
 const L=require('./native-rocktomb-four-lineage064.cjs'),F=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'../fixtures/native-rocktomb-four-lineage064.json'),'utf8')),a=F.privatePetilil548ReleaseAdmission,p=F.programs['pokemon-anim.js'],parent=a?.parentPrograms?.['pokemon-anim.js'];
 assert(a&&a.parentMainRegions===253&&a.historicalProjectionCompiled===false,'Finite current Petilil source admission required');assert.deepEqual(parent.currentLF,PARENT_CURRENT,'Exact253 canonical parent');assert.equal(L.currentLFHashes['pokemon-anim.js'],p.currentLF.sha256,'Authenticated current lineage endpoint');assert.equal(sha(JSON.stringify(p.inverseLF.slice(0,parent.inverseCount))),parent.inverseCanonicalJSONSHA256,'Original253 R6 prefix exact');
 const allowed=[p.currentLF,a.sourceUTF8AndLF['pokemon-anim.js'].raw];assert(allowed.some(q=>Buffer.byteLength(actualText,'utf8')===q.bytes&&sha(actualText)===q.sha256),'Only current RAW or canonical LF R6 admission');
 const current=actualText.replace(/\r\n/g,'\n');assert(!current.includes('\r'),'Bare CR R6 source');exact(current,p.currentLF,'Actual current R6');
 const added=p.inverseLF.slice(parent.inverseCount);assert.equal(added.length,55,'Exact finite Petilil R6 operations');let parentComparison=current;for(const op of added.slice().reverse()){assert.equal(parentComparison.split(op.after).length,2,'Unique text-only R6 parent projection');parentComparison=parentComparison.replace(op.after,()=>op.before);}exact(parentComparison,PARENT_CURRENT,'Whole original253 R6 parent; never executed');
 assert.deepEqual(PARENT_RAW,{bytes:1107948,sha256:'51c35d26df2a9629ed9c64707fe307fe29e53d89df50648d6fc6bf8cb0eb968b'},'Preserved actual parent RAW witness; never admitted as current');
 const historical=require('./native-rocktomb-four-lineage064.cjs').whole('pokemon-anim.js',actualText);assert.equal(typeof historical,'string');assert(!historical.includes('\r'),'Historical comparator must be LF');exact(historical,OLD,'Original fixture R6 comparison');return historical;
}
function readActual(file,expected=OLD){
 const raw=fs.readFileSync(file),actualText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(actualText,'utf8').equals(raw),'Strict actual R6 UTF8 roundtrip');comparison(actualText,expected);return actualText;
}
module.exports=Object.freeze({comparison,readActual});
