'use strict';
// Test-only lexical closure of the actual current UI. No source reconstruction,
// replacement helper, fake successful resource, or game-code mutation.
const assert=require('node:assert/strict'),vm=require('node:vm');
const installed=new WeakMap();
module.exports=function installActualSubstituteUI064(context,source){
 assert(vm.isContext(context),'A real existing VM context is required');
 assert.equal(typeof source,'string');
 const first='const substituteNativeRounds064=',last='let visualBattleContext=';
 const start=source.indexOf(first),end=source.indexOf(last,start);
 assert(start>=0&&end>start,'Actual original Substitute dependency closure missing');
 assert.equal(source.indexOf(first,start+1),-1,'Ambiguous dependency start');
 assert.equal(source.indexOf(last,end+1),-1,'Ambiguous dependency end');
 const originalCalls=['actUproarOriginalNative064'].map(name=>{const rows=source.split(/\r?\n/).filter(line=>line.startsWith('function '+name+'('));assert.equal(rows.length,1,'Exact actual current UI call dependency '+name);assert(rows[0].endsWith('}'),'Complete original one-line UI function '+name);return rows[0];});
 const text=source.slice(start,end)+'\n'+originalCalls.join('\n')+'\n',previous=installed.get(context);
 if(previous!==undefined){assert.equal(text,previous,'Current UI dependencies changed in an already installed context');return false;}
 vm.runInContext(text,context,{filename:'battle-ui.js:actual-Substitute-lexical-dependencies064'});
 installed.set(context,text);return true;
};
