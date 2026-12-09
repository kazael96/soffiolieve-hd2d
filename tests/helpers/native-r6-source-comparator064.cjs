'use strict';
// SOURCE9 R6 comparison only. The historical string is NEVER a VM input.
// No file read or lineage module load occurs until an explicit guard call.
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const OLD=Object.freeze({bytes:38207,sha256:'21659b383ccb922ce2ac87022a121788d09ce4a33551bd520763089b6709792f'});
const CURRENT=Object.freeze({"bytes":1107780,"sha256":"fe5bdf51dcd1ad555a72ea9f75589f3d2c3c4b1bef0605a8b60fa554931e0301"}),RAW=Object.freeze({"bytes":1107948,"sha256":"51c35d26df2a9629ed9c64707fe307fe29e53d89df50648d6fc6bf8cb0eb968b"});
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function exact(text,q,label){assert.equal(Buffer.byteLength(text,'utf8'),q.bytes,label+' bytes');assert.equal(sha(text),q.sha256,label+' SHA256');}
function comparison(actualText,expected=OLD){
 assert.equal(typeof actualText,'string','Actual R6 text required');assert.equal(Buffer.from(actualText,'utf8').toString('utf8'),actualText,'Actual R6 UTF8 roundtrip');
 assert(expected&&Object.getPrototypeOf(expected)===Object.prototype,'Original fixture R6 tuple required');assert.deepEqual(Object.keys(expected).sort(),['bytes','sha256']);assert.deepEqual(expected,OLD,'Only original reviewed fixture R6 comparator');
 assert([CURRENT,RAW].some(q=>Buffer.byteLength(actualText,'utf8')===q.bytes&&sha(actualText)===q.sha256),'Only current RAW or canonical LF R6 admission');
 const current=actualText.replace(/\r\n/g,'\n');assert(!current.includes('\r'),'Bare CR R6 source');exact(current,CURRENT,'Actual SOURCE9 R6');
 const historical=require('./native-rocktomb-four-lineage064.cjs').whole('pokemon-anim.js',actualText);assert.equal(typeof historical,'string');assert(!historical.includes('\r'),'Historical comparator must be LF');exact(historical,OLD,'Original fixture R6 comparison');return historical;
}
function readActual(file,expected=OLD){
 const raw=fs.readFileSync(file),actualText=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(raw);assert(Buffer.from(actualText,'utf8').equals(raw),'Strict actual R6 UTF8 roundtrip');comparison(actualText,expected);return actualText;
}
module.exports=Object.freeze({comparison,readActual});
