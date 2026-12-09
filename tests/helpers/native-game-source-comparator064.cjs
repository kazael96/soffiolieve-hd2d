'use strict';
// Test-only Game source admission. Historical text is returned for comparison
// with the immutable fixture tuple and MUST NEVER be a VM/compile input.
const path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const OLD=Object.freeze({bytes:25725,sha256:'b3b3dec1943b016f7d23fcd7ce5de40059ed1ef870f13268677c3b2fad868786'});
const CURRENT=Object.freeze({"bytes":27457,"sha256":"d4b0984df8bcfdf164c2380b0f04832a724115679d41a00c7502c34e1b76e14e"});
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function exact(text,q,label){assert.equal(Buffer.byteLength(text,'utf8'),q.bytes,label+' bytes');assert.equal(sha(text),q.sha256,label+' SHA256');}
function comparison(actualText,expected=OLD){
 assert.equal(typeof actualText,'string','Actual Game text required');assert.equal(Buffer.from(actualText,'utf8').toString('utf8'),actualText,'Actual Game UTF8 roundtrip');
 assert(expected&&Object.getPrototypeOf(expected)===Object.prototype,'Original fixture Game tuple required');assert.deepEqual(Object.keys(expected).sort(),['bytes','sha256']);assert.deepEqual(expected,OLD,'Only original reviewed fixture Game comparator');
 const current=actualText.replace(/\r\n/g,'\n');assert(!current.includes('\r'),'Bare CR Game source');exact(current,CURRENT,'Actual V10 Game');
 // Reuse the same actual repository lineage module/cache as the R6 guard.
 const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'../..'));
 const historical=require(path.join(repo,'tests/helpers/native-rocktomb-four-lineage064.cjs')).whole('game.js',actualText);
 assert.equal(typeof historical,'string');assert(!historical.includes('\r'),'Historical comparator must be LF');exact(historical,OLD,'Original fixture Game comparison');return historical;
}
module.exports=Object.freeze({comparison});
