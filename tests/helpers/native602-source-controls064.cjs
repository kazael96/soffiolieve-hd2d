'use strict';
// Current-source finite602 controls. Historical deltas are pinned TEXT ONLY;
// no inverse historical/derived program is returned to the native host.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {repo,sourceRoot,sourcePath}=require('./minccino-slap-paths064.cjs'),sha=s=>crypto.createHash('sha256').update(s).digest('hex'),canonical=s=>s.replace(/\r\n/g,'\n');
const meta=canonical(fs.readFileSync(path.join(__dirname,'../fixtures/native602-control-deltas064.json'),'utf8'));
if(sha(meta)!=='b40b11b4bc3925d07671c4eb15aa68eec4318e0da4c69e769373f1e91b1c7181')throw Error('Declared native602 control delta metadata changed');
const contract=JSON.parse(meta),source=file=>canonical(fs.readFileSync(sourcePath(file),'utf8'));
function replace(text,from,to){assert.equal(text.split(from).length,2,'Native602 control must match exactly one finite current-source delta');return text.replace(from,to);}
function section(text,start,end){const a=text.indexOf(start),b=text.indexOf(end,a);assert(a>=0&&b>a,'Shared full-silhouette helper section unavailable');return text.slice(a,b);}
function project(file,text,variant='candidate'){
 const current=canonical(text);if(!['candidate','common','base'].includes(variant))throw Error('Unknown native602 control variant');if(variant==='candidate'||file!=='battle-ground.js')return current;
 const lineage=require('./native-rocktomb-four-lineage064.cjs');lineage.whole(file,current);
 // Authenticate the current descendant of the old density helper as text;
 // neither this witness nor any inverse lineage stage is ever compiled.
 assert.equal(section(current,contract.slotStart,contract.slotEnd),lineage.currentChunk064(file,current,contract.densitySlot),'Density policy must be the exact current lineage-approved slot helper');
 const from=variant==='common'?"pixelRatio=plan.slotKind==='548-support'?1:(b[3]-b[1])/(ref[3]-ref[1]);":"if(!has602&&!support548)throw Error('UNSUPPORTED_SLOT_NO602_OR548_SUPPORT');";
 const to=variant==='common'?"pixelRatio=plan.slotKind==='548-support'?1:1;":"if(has602)throw Error('UNSUPPORTED_SLOT_NO602');"+from;
 // common:602 density ratio alone becomes1 before the same common K.
 // base:602 slot admission alone is disabled. Singles/non602 and548-only
 // routing, owner/readiness checks, helper bodies and all other source survive.
 const controlled=replace(current,from,to);assert.equal(replace(controlled,to,from),current,'Finite control roundtrip must restore every current source byte');
 assert.equal(section(controlled,contract.fullStart,contract.fullEnd),section(current,contract.fullStart,contract.fullEnd),'All current full-silhouette helper bytes must survive each control');return controlled;
}
function read(file,variant='candidate'){return project(file,source(file),variant);}
module.exports={repo,sourceRoot,sourcePath,read,project};
