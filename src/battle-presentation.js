/* A battle pose advances only after its complete visible draw is acknowledged.
 * Ordinary draws count rendering time; required poses and interrupted draws
 * hold their own frame instead of accumulating catch-up time.
 */
(function(root){
 'use strict';
 function create({duration,keys,now=0}){
  if(!Number.isFinite(duration)||duration<=0||!Number.isFinite(now)||!Array.isArray(keys)||keys.length>256)throw Error('Invalid battle presentation clock');
  const required=Object.freeze([...new Set([0,...keys,duration])].sort((a,b)=>a-b));
  if(required.some(frame=>!Number.isFinite(frame)||frame<0||frame>duration))throw Error('Invalid battle presentation key');
  let value=0,anchorAt=now,lastObserved=now,serial=0,pending=null,pendingSampleAt=now,rejected=false,holdValue=false,cancelled=false,complete=false,paused=false;
  const shown=new Set();
  function observe(at){if(!Number.isFinite(at)||at<lastObserved)throw Error('Battle presentation time must be monotonic');lastObserved=at;}
  function begin(at){
   observe(at);if(cancelled||complete||paused)return null;if(pending)return pending;
   if(shown.size&&!holdValue){const desired=Math.min(duration,value+(at-anchorAt)*.06),next=required.find(frame=>frame>value);value=next!==undefined&&next<=desired?next:desired;}
   pendingSampleAt=at;rejected=false;holdValue=false;pending=Object.freeze({id:++serial,frame:value});return pending;
  }
  function presented(token,at,{drawable=true,visible=true}={}){
   if(!pending||token!==pending||cancelled||complete||paused)return false;observe(at);if(!drawable||!visible){rejected=true;return false;}
   const key=required.includes(value);if(key)shown.add(value);anchorAt=key||rejected?at:pendingSampleAt;pending=null;rejected=false;complete=value===duration;
   return Object.freeze({frame:value,key,complete,nextKey:required.find(frame=>frame>value)??null});
  }
  function pause(at){observe(at);if(cancelled||complete)return;paused=true;pending=null;anchorAt=at;rejected=false;holdValue=true;}
  function resume(at){observe(at);if(cancelled||complete)return;paused=false;pending=null;anchorAt=at;rejected=false;holdValue=true;}
  return Object.freeze({get value(){return value;},begin,presented,pause,resume,cancel(){cancelled=true;pending=null;},snapshot(){return{value,shown:[...shown],required,complete,cancelled,paused,pending};}});
 }
 // Colpocoda has no target-impact sound. Native attacker cues map to60 and
 //86.25; retain those onsets while protecting both authored tail gestures.
 const tailDefinition=Object.freeze({nativeFrames:88,nativeAnchor:0,cues:[],keys:[0,12.6,21.42,25.2,31.5,42.84,45.36,56.7,60,69.3,75.6,78.12,88.2,99.54,100.8,109.62,110.88,117.18,126]});
 // Private572/3: protect the exact source-tail key poses and retain every old SPA163 key.
 const nativeSlapKeys064=Object.freeze([...new Set([0,12,20,24,42,44,56,58,60,62,64,66,70,72,78,80,84,88,90,92,96,108,118,126,...[0,5,10,15,20,22,25,28,33,38,43,47,52,56,100,129].map(n=>60+n/129*66)])].sort((a,b)=>a-b));
 const nativeSlapContext064=q=>!!q&&Object.keys(q).sort().join(',')==='hitCount,hitIndex'&&Number.isInteger(q.hitCount)&&q.hitCount>=0&&q.hitCount<=5&&Number.isInteger(q.hitIndex)&&q.hitIndex>=0&&(q.hitCount===0?q.hitIndex===0:q.hitIndex<q.hitCount);
 const definitions=Object.freeze({
  // Private572/1: a local source-material accent; target SPA161/audio remain native.
  '572:1':Object.freeze({privateBotta1:true,duration:108,impact:53,nativeFrames:72,nativeAnchor:24,cues:[],keys:[0,12,32,53,61,78,96,108]}),
  '572:541':Object.freeze({privateTail541:true,nativeFrames:39,nativeAnchor:0,cues:[],keys:[...new Set([0,12,24,38,48,60,72,96,118,126,...Array.from({length:40},(_,n)=>60+n/39*66)])].sort((a,b)=>a-b)}),
  '572:3':Object.freeze({privateSlap:true,nativeFrames:129,nativeAnchor:0,cues:[],keys:nativeSlapKeys064}),
  '500:205':Object.freeze({nativeFrames:112,nativeAnchor:41,cues:[1475],keys:[0,25,38,48,60,63,84,98,107,116,126]}),
  '500:360':Object.freeze({nativeFrames:135,nativeAnchor:84,cues:[1686],keys:[0,25,36,48,60,63,88,102,110,119,126]}),
  '521:16':Object.freeze({nativeFrames:182,nativeAnchor:34,cues:[1497,1717],keys:[0,8,9,21,33,43,54,64,78,91,95,101,106,111,112,126]}),
  '500:39':tailDefinition,'503:39':tailDefinition,
  '510:10':Object.freeze({nativeFrames:80,nativeAnchor:29,cues:[1423],keys:[0,27,28,29,30,31,32,33,36,43,47,51,54,55,56,60,68,69,75,76,77,82,83,89,90,95,97.5,112,126]}),
  '495:43':Object.freeze({duration:100,impact:46,profileKey:'snivy-43',nativeFrames:126,nativeAnchor:52,cues:[1836],keys:[0,22,25,40,46,64,65,76,82,84,100]}),
  '498:39':Object.freeze({duration:108,impact:51,profileKey:'tepig-39',nativeFrames:88,nativeAnchor:0,cues:[],keys:[0,1.35,14.85,21.6,28.35,35.1,41.85,48.6,51,55.35,62.1,68.85,70,75.6,82.35,83.16,89,89.1,95.85,102.6,108]}),
  // Existing602 recipe: wind reaches1 at.23 and releases at.74.
  // Contact advance peaks at impact, returns at impact+.08, ends at.94;
  // sampled phase landmarks also retain its sin6 tail / sin4 electric pulses.
  '602:33':Object.freeze({nativeFrames:72,nativeAnchor:24,cues:[1437],keys:[0,10.5,28.98,31.5,52.5,60,70.08,73.5,93.24,94.5,115.5,118.44,126]}),
  '602:209':Object.freeze({nativeFrames:245,nativeAnchor:193,cues:[1505,1458],keys:[0,10.5,28.98,31.5,52.5,60,70.08,73.5,93.24,94.5,115.5,118.44,126]}),
  '602:86':Object.freeze({nativeFrames:205,nativeAnchor:53,cues:[1522],keys:[0,10.5,15.75,28.98,31.5,47.25,52.5,60,73.5,78.75,93.24,94.5,110.25,115.5,126]}),
  '602:451':Object.freeze({nativeFrames:194,nativeAnchor:0,cues:[],keys:[0,10.5,15.75,28.98,31.5,47.25,52.5,60,73.5,78.75,93.24,94.5,110.25,115.5,126]})
 });
 function plan(profile,sequence){
  if(profile?.species===572&&profile.id===1&&profile.nativeBotta1064===undefined)return null;
  if(profile?.species===572&&profile.id===541&&profile.nativeTail541064===undefined)return null;
  // Unmarked pre-existing572/3 keeps its previous unsupported/null result.
  if(profile?.species===572&&profile.id===3&&profile.minccinoNativeSlap064===undefined)return null;
  const definition=definitions[profile?.species+':'+profile?.id];if(!definition)return null;
  const openingStatus=!!definition.profileKey,duration=definition.duration??126,impact=definition.impact??60;
  if(profile.frames!==duration||profile.impact!==impact||(!openingStatus&&profile.nativeEffects!==true)||sequence?.frames!==duration||sequence.nativeFrames!==definition.nativeFrames||sequence.nativeAnchor!==definition.nativeAnchor||!Array.isArray(sequence.audio))throw Error('Supported battle presentation timing changed');
  if(definition.privateBotta1){
   if(profile.nativeBotta1064!=='native572-1-local-column/v1'||profile.key!=='minccino-1'||profile.kind!=='tailPound'||profile.chapter!==undefined||profile.training!==undefined||profile.target!=='foe'||profile.attachment!=='leaf'||profile.damage!==true||profile.graphic!==undefined&&profile.graphic!==572||sequence.customImpact!==53)throw Error('Private Botta1 requires its exact local profile');
   if(root.ROM_MOVE_FX?.moves?.[1]?.sha256!=='cd5c0ef5842ac58f017a23e538ab485705729466ec62b9933e00b1b174bc4af2'||root.ROM_MOVE_FX.moves[1].variants?.length!==1)throw Error('Private Botta1 source program changed');
   const expected=[[1420,1,16,53],[1420,2,16,53+8/48*55]],raw=[[1420,1,16,0,0,115,0,0,0],[1420,2,16,8,300,100,0,0,0]];
   if(sequence.audio.length!==2||sequence.audio.some((e,i)=>e.kind!=='sfx'||[e.id,e.channel,e.target,e.start].some((v,j)=>v!==expected[i][j])||JSON.stringify(e.raw)!==JSON.stringify(raw[i])))throw Error('Private Botta1 native cue changed');
   if(!Array.isArray(sequence.events)||sequence.events.length!==2||sequence.events.some((e,i)=>e.op!==7||e.spa?.id!==161||e.emitterIndex!==i||e.target!==11||e.travel!==false||e.start!==24||e.end!==[48,35][i]||JSON.stringify(e.args)!==JSON.stringify([161,i,11,8,8192,0,0,4096,4096,4096,4096])))throw Error('Private Botta1 SPA161 changed');
  }
  if(definition.privateTail541){
   const q=profile.nativeTailContext541;
   if(profile.nativeTail541064!=='native572-tail541-oam-partition/v1'||!nativeSlapContext064(q)||profile.key!=='training-572-541'||profile.kind!=='tailSlam'||profile.chapter!==true||profile.training!==true||profile.target!=='foe'||profile.attachment!=='mouth'||profile.damage!==true||profile.graphic!==undefined&&profile.graphic!==572||sequence.customImpact!==60)throw Error('Native541 requires its exact profile/context');
   const expected=[[1651,1,16,60],[1427,2,16,60]],raw=[[1651,1,16,0,0,127,0,0,0],[1427,2,16,0,0,50,0,0,0]];
   if(sequence.audio.length!==2||sequence.audio.some((e,i)=>e.kind!=='sfx'||[e.id,e.channel,e.target,e.start].some((v,j)=>v!==expected[i][j])||JSON.stringify(e.raw)!==JSON.stringify(raw[i])))throw Error('Native541 cue changed');
   if(!Array.isArray(sequence.events)||sequence.events.length!==3||sequence.events.some((e,i)=>e.spa?.id!==704||e.emitterIndex!==[2,1,0][i]||e.target!==11||e.travel!==false||e.start!==0||e.end!==[30,25,39][i]))throw Error('Native541 SPA704 changed');
  }
  if(definition.privateSlap){
   if(profile.minccinoNativeSlap064!=='private-native-tail-SPA163/v1'||!nativeSlapContext064(profile.nativeSlapContext064)||profile.key!=='training-572-3'||profile.kind!=='palmFlurry'||profile.chapter!==true||profile.training!==true||profile.target!=='foe'||profile.attachment!=='hand'||profile.damage!==true||profile.graphic!==undefined&&profile.graphic!==572||sequence.customImpact!==60)throw Error('Private Minccino presentation requires its exact native slap profile/context');
   const expected=[[1422,1,16,60],[1420,2,16,60],[1422,1,16,60+25/129*66],[1420,2,16,60+25/129*66]];
   if(sequence.audio.length!==4||sequence.audio.some((e,i)=>e.kind!=='sfx'||[e.id,e.channel,e.target,e.start].some((v,j)=>v!==expected[i][j])||JSON.stringify(e.raw)!==JSON.stringify([expected[i][0],expected[i][1],16,i<2?0:25,0,expected[i][0]===1422?125:35,0,0,0])))throw Error('Private Minccino native cue changed');
   if(!Array.isArray(sequence.events)||sequence.events.length!==4||sequence.events.some((e,i)=>e.spa?.id!==163||e.emitterIndex!==[1,3,4,2][i]||e.target!==11||e.travel!==false||e.start!==0||e.end!==[100,58,27,129][i]))throw Error('Private Minccino native SPA163 order changed');
  }
  if(profile.species===510&&(profile.id!==10||profile.key!=='training-510-10'||profile.kind!=='furySlash'||profile.chapter!==true||profile.training!==true||profile.target!=='foe'||profile.attachment!=='hand'||profile.damage!==true))throw Error('Liepard presentation requires its unchanged authored claw profile');
  if(openingStatus&&(profile.key!==definition.profileKey||profile.nativeEffects!==undefined||Object.keys(profile).sort().join(',')!=='frames,id,impact,key,name,species'))throw Error('Opening status presentation requires its unchanged authored profile');
  if(openingStatus){const expected=profile.id===43?[[1449,1,14,24/52*46],[1449,2,14,39/52*46],[1836,1,16,46]]:[[1527,1,14,51],[1527,1,14,51+35/88*57]];if(sequence.audio.length!==expected.length||sequence.audio.some((e,i)=>e.kind!=='sfx'||[e.id,e.channel,e.target,e.start].some((v,j)=>v!==expected[i][j])))throw Error('Opening status native cue changed');}
  if(profile.id===39&&!openingStatus){
   if(profile.kind!=='nativeTailWhipStatus064'||profile.tailWhip064!=='native500503TailWhip064'||profile.damage!==false||profile.target!=='foe')throw Error('TailWhip presentation requires its guarded native status profile');
   if(sequence.audio.length!==2||sequence.audio.some((event,i)=>event.kind!=='sfx'||event.id!==1527||event.channel!==1||event.target!==14||event.start!==[60,86.25][i]))throw Error('Native TailWhip attacker cue changed');
  }
  if(profile.species===602){
   const kind={33:'bodyRam',86:'electricWave',209:'flameRush',451:'electricWave'}[profile.id];
   if(!kind||profile.kind!==kind||profile.training!==true||profile.chapter!==true||profile.target!=='foe'||profile.damage!==(profile.id!==86)||profile.graphic!==undefined&&profile.graphic!==602)throw Error('Tynamo presentation requires its unchanged native recipe');
   if(profile.id===451)for(const [id,start]of[[1445,60],[1963,90.61855670103093],[1407,90.61855670103093]]){const cues=sequence.audio.filter(event=>event.kind==='sfx'&&event.id===id&&event.target===14);if(cues.length!==1||cues[0].start!==start)throw Error('Native Tynamo attacker cue changed');}
  }
  for(const id of definition.cues){const cues=sequence.audio.filter(event=>event.kind==='sfx'&&event.id===id&&event.target===16);if(cues.length!==1||cues[0].start!==impact)throw Error('Native battle impact cue changed');}
  const keys=definition.keys.slice();for(const event of sequence.audio){if(!Number.isFinite(event.start)||event.start<0||event.start>duration||!['sfx','control','panControl'].includes(event.kind))throw Error('Invalid supported battle audio event');keys.push(event.start);}
  return Object.freeze({duration,keys:Object.freeze([...new Set(keys)].sort((a,b)=>a-b))});
 }
 const api=Object.freeze({create,plan});root.BattlePresentation=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
