'use strict';
// Test-only Game source admission. Historical text is returned for comparison
// with the immutable fixture tuple and MUST NEVER be a VM/compile input.
const path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const OLD=Object.freeze({bytes:25725,sha256:'b3b3dec1943b016f7d23fcd7ce5de40059ed1ef870f13268677c3b2fad868786'});
const PARENT_CURRENT=Object.freeze({"bytes":27457,"sha256":"d4b0984df8bcfdf164c2380b0f04832a724115679d41a00c7502c34e1b76e14e"});
const sha=s=>crypto.createHash('sha256').update(s).digest('hex');
function exact(text,q,label){assert.equal(Buffer.byteLength(text,'utf8'),q.bytes,label+' bytes');assert.equal(sha(text),q.sha256,label+' SHA256');}
function comparison(actualText,expected=OLD){
 assert.equal(typeof actualText,'string','Actual Game text required');assert.equal(Buffer.from(actualText,'utf8').toString('utf8'),actualText,'Actual Game UTF8 roundtrip');
 assert(expected&&Object.getPrototypeOf(expected)===Object.prototype,'Original fixture Game tuple required');assert.deepEqual(Object.keys(expected).sort(),['bytes','sha256']);assert.deepEqual(expected,OLD,'Only original reviewed fixture Game comparator');
 const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'../..')),fs=require('node:fs'),L=require(path.join(repo,'tests/helpers/native-rocktomb-four-lineage064.cjs')),F=JSON.parse(fs.readFileSync(path.join(repo,'tests/fixtures/native-rocktomb-four-lineage064.json'),'utf8')),a=F.privatePetilil548ReleaseAdmission,p=F.programs['game.js'],parent=a?.parentPrograms?.['game.js'];
 assert(a&&a.parentMainRegions===253&&a.historicalProjectionCompiled===false,'Finite current Petilil Game admission required');assert.deepEqual(parent.currentLF,PARENT_CURRENT,'Exact253 canonical Game parent');assert.equal(L.currentLFHashes['game.js'],p.currentLF.sha256,'Authenticated current Game lineage endpoint');assert.equal(sha(JSON.stringify(p.inverseLF.slice(0,parent.inverseCount))),parent.inverseCanonicalJSONSHA256,'Original253 Game prefix exact');
 const allowed=[p.currentLF,a.sourceUTF8AndLF['game.js'].raw];assert(allowed.some(q=>Buffer.byteLength(actualText,'utf8')===q.bytes&&sha(actualText)===q.sha256),'Only current RAW or canonical LF Game admission');const current=actualText.replace(/\r\n/g,'\n');assert(!current.includes('\r'),'Bare CR Game source');exact(current,p.currentLF,'Actual current Game');
 const added=p.inverseLF.slice(parent.inverseCount);assert.equal(added.length,3,'Exact finite Petilil Game operations');let parentComparison=current;for(const op of added.slice().reverse()){assert.equal(parentComparison.split(op.after).length,2,'Unique text-only Game parent projection');parentComparison=parentComparison.replace(op.after,()=>op.before);}exact(parentComparison,PARENT_CURRENT,'Whole original253 Game parent; never executed');
 // Historical strings remain comparison-only; the renderer always reads actual source.
 const historical=L.whole('game.js',actualText);
 assert.equal(typeof historical,'string');assert(!historical.includes('\r'),'Historical comparator must be LF');exact(historical,OLD,'Original fixture Game comparison');return historical;
}
module.exports=Object.freeze({comparison});
