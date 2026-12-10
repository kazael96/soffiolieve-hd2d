'use strict';
// Proposed assertions for the ONE already owned support-host callback, after
// its26events/framing checks. No new VM, Session class, body lease or M.play.
// This is an admission/resource UNIT. Real UI/clock/Canvas/automatic Recovery
// and Session-switch continuity are separately qualified by the six DOM cases.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
module.exports=async function assertNative548SubstituteHandoff064(h,{repo,sourceRoot}){
 const {c}=h,Native=c.GEN5.Session,proto=Native.prototype,methods=Object.fromEntries(['active','act','snapshot'].map(k=>[k,proto[k]]));
 const native=()=>{assert.equal(c.GEN5.Session,Native);for(const[k,v]of Object.entries(methods))assert.equal(proto[k],v);};
 const file=path.join(sourceRoot,'battle-ui.js'),source=fs.readFileSync(file,'utf8');
 // Same exact closure boundaries as current-substitute-ui-dependencies064;
 // lexical ownership is local to this unit, so earlier26 protocol assertions
 // retain their global context and no product-private API is exported.
 const begin=source.indexOf('const substituteNativeRounds064='),end=source.indexOf('let visualBattleContext=',begin);assert(begin>=0&&end>begin);
 const originalCall=source.split(/\r?\n/).filter(s=>s.startsWith('function actUproarOriginalNative064('));assert.equal(originalCall.length,1);
 const currentClosure=source.slice(begin,end)+'\n'+originalCall[0];
 const capture=source.split(/\r?\n/).filter(s=>s.startsWith('function captureVisualContext('));assert.equal(capture.length,1);
 const saved={session:c.session,$:c.$,visualState:c.visualState};let releasePending=null,unitPending=null;
 c.$=()=>({dataset:{animationHistory:'[]'},hidden:false});c.visualState={p1:{},p2:{}};
 const api=vm.runInContext('(()=>{'+currentClosure+'\nlet visualBattleContext={};\n'+capture[0]+'\nreturn({capture:captureVisualContext,register:registerSubstituteNativeEvents064,begin:beginSubstituteVisualPlayback064,start:beginSubstituteVisualEvent064,commit:commitSubstituteVisualEvent064,prepare:prepareSubstituteDollResource064,typed:substituteTypedResourceFailure064,current:substitutePlaybackCurrent064});})()',c,{filename:file+':actual-original-548164-resource-unit'});
 const plain=x=>JSON.parse(JSON.stringify(x)),observe=s=>plain({p1:s.snapshot('p1'),p2:s.snapshot('p2'),log:s.battle.log,inputs:s.battle.inputLog,seed:s.battle.prng.getSeed()}),originalJSON=c.RuntimeAssets.json;
 function originalRound(side){
  native();const plant=[{name:'Petilil',level:50,moves:[164]}],target=[{name:'Audino',level:100,moves:[45]}],s=c.session=new Native(side==='p1'?plant:target,side==='p2'?plant:target,{seed:[1,2,3,4]});
  const before=observe(s),cursor=s.battle.log.length;api.capture();s.act('move 1',{opponentChoice:'move 1'});native();const after=observe(s),rows=c.BATTLE_EVENTS.events(s.battle.log.slice(cursor));api.register(rows);const progress=api.begin(rows);
  assert(progress,'Actual native548 successful Substitute must acquire existing UI resource cursor');assert.equal(progress.owner,s);assert.equal(progress.complete,false);assert.equal(progress.cursor,0);
  const index=rows.findIndex(e=>e.kind==='-start'&&e.side===side&&e.args[0]==='Substitute');assert(index>=0);for(let i=0;i<index;i++){api.start(progress,i);api.commit(progress,i);}api.start(progress,index);
  assert.equal(after[side].hp,before[side].hp-Math.floor(before[side].max/4));assert.equal(after[side].moves.find(m=>m.id===164).left,before[side].moves.find(m=>m.id===164).left-1);assert.equal(api.current(progress),true);
  return{s,progress,event:rows[index],index,after,side};
 }
 try{
  const back=originalRound('p1');assert.equal(!!c.visualState.p1.substitute,false);let rejectRead=true,reads=0;
  c.RuntimeAssets.json=async function(rel){const data=await originalJSON.call(this,rel);if(rel==='assets/animated/800-back.json'){reads++;if(rejectRead)throw Error('Explicit owned QA real800 JSON read failure');}return data;};
  let actualFailure=null;try{await api.prepare(back.progress,back.event);}catch(error){actualFailure=error;}
  assert(actualFailure);assert.equal(actualFailure.name,'BattlePresentationResourceError');assert.equal(actualFailure.resource,'assets/animated/800-back.json');assert.equal(api.typed(back.progress,actualFailure),true);assert.equal(api.typed(back.progress,Object.assign(Error('forged fields'),{name:actualFailure.name,resource:actualFailure.resource,cause:actualFailure.cause})),false);
  assert.equal(back.progress.cursor,back.index);assert.equal(!!c.visualState.p1.substitute,false);assert.deepEqual(observe(back.s),back.after,'Actual resource rejection must not replay native turn or cost');
  rejectRead=false;await api.prepare(back.progress,back.event);const bank=c.ROM_SPRITE_ANIM.cache['800-back'];assert(bank.ready&&bank.data&&bank.image);assert.equal(bank.image.complete,true);assert.equal(!!c.visualState.p1.substitute,false,'Preparation itself never switches visual state');
  await api.prepare(back.progress,back.event);assert.equal(c.ROM_SPRITE_ANIM.cache['800-back'],bank,'Warm real bank identity retained');assert(reads>=2);assert.deepEqual(observe(back.s),back.after);assert.equal(back.progress.cursor,back.index);
  c.RuntimeAssets.json=originalJSON;const front=originalRound('p2');let enteredResolve;const entered=new Promise(resolve=>enteredResolve=resolve);
  c.RuntimeAssets.json=async function(rel){const data=await originalJSON.call(this,rel);if(rel==='assets/animated/800-front.json'){enteredResolve();await new Promise(resolve=>releasePending=resolve);}return data;};
  const pending=unitPending=api.prepare(front.progress,front.event);await Promise.race([entered,pending.then(()=>{throw Error('Actual pending original JSON unexpectedly completed');})]);assert.equal(!!c.visualState.p2.substitute,false);assert.equal(front.progress.cursor,front.index);assert.deepEqual(observe(front.s),front.after);
  c.session=new Native([{name:'Petilil',level:50,moves:[164]}],[{name:'Audino',level:100,moves:[45]}],{seed:[5,6,7,8]});api.capture();const fresh=c.session,stable=observe(fresh);releasePending();await assert.rejects(pending,/Substitute resource owner or loader changed/);
  assert.equal(c.session,fresh);assert.deepEqual(observe(fresh),stable,'Late old loader cannot mutate fresh native Session');assert.deepEqual(observe(front.s),front.after,'Late old loader cannot reapply old HP/PP cost');assert.equal(api.current(front.progress),false);native();
  return{scope:'ONE_EXISTING_GEN5_R6_CONTEXT_ADMISSION_AND_REAL800_RESOURCE_UNIT_NOT_FULL_UI_OR_CLOCK',realNativeRounds:2,actual800Rejection:true,realWarmBank:true,noNativeReplay:true,lateOwnerRejected:true};
 }finally{releasePending?.();if(unitPending)await unitPending.catch(()=>{});c.RuntimeAssets.json=originalJSON;c.session=saved.session;c.$=saved.$;c.visualState=saved.visualState;native();}
};
