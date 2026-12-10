/* HD-2D presentation and command collection for native double/partner battles. */
(()=>{
 const singleTurn=turn,singleSnapshot=snapshotPartner,baseLayout=BattleGround.layout,baseEffect=BattleGround.effect,baseCombatant=combatant,baseSpeciesPose=MoveFX.speciesPose,basePose=MoveFX.pose,baseIdleTick=MoveFX.idleTick;
 let views={},poses={},refs={p1:'p1a',p2:'p2a'},targets=[],override=null,extras=[],drawingRole=null,passive=false,automatic=false,stances={};
 // PRIVATE: two successful, ally-targeted native548 support events only.
 // Neither a public pose nor a caller-supplied slot/context can mint this record.
 const supportEvents548=new WeakMap(),supportConsumed548=new WeakMap(),supportEventParser548=window.BATTLE_EVENTS?.events,supportSession548=window.GEN5?.Session,supportMethods548=['active','targetChoices','snapshot','act'].map(name=>[name,supportSession548?.prototype[name]]);
 let support548=null,supportPaint548=null;
 const supportState548=s=>!!s&&!s.hidden&&!s.faint&&!s.substitute&&!s.minimized;
 function supportProjection548(value,multi){return multi&&typeof value==='string'?value.replace(/p3[ab]:/g,'p1b:').replace(/p4[ab]:/g,'p2b:'):value;}
 function supportSlots548(multi){return multi?['p1a','p2a','p3b','p4b']:['p1a','p1b','p2a','p2b'];}
 function recordSupport548(events){
  if(!enabled()||typeof supportSession548!=='function'||!(session instanceof supportSession548)||window.GEN5?.Session!==supportSession548||supportMethods548.some(([name,fn])=>typeof fn!=='function'||session[name]!==fn)||session.double!==true||![false,true].includes(session.multi)||session.battle.gameType!==(session.multi?'multi':'doubles')||session.battle.activePerHalf!==2||window.BATTLE_EVENTS?.events!==supportEventParser548)return;
  const log=session.battle.log,cursor=Number.isInteger(session.cursor)?session.cursor:0;
  for(const e of events){
   if(e.kind!=='move')continue;const at=log.lastIndexOf(e.line);if(at<cursor)continue;
   const native=supportEventParser548(log.slice(at)),n=native[0];
   if(!n||n.line!==e.line||n.kind!==e.kind||n.actor!==e.nativeActor||JSON.stringify(n.args)!==JSON.stringify(e.args))continue;
   const id=GEN5.dex.moves.get(n.args[0]).num,actor=n.actor?.split(':')[0],ally=n.args[1]?.split(':')[0];
   if(![270,495].includes(id)||!supportSlots548(session.multi).includes(actor)||!supportSlots548(session.multi).includes(ally)||actor===ally||id===270&&owner(actor)!==owner(ally)||mon(actor)?.species.num!==548||mon(actor).getSlot()!==actor||mon(ally)?.getSlot()!==ally||!session.battle.validTargetLoc(mon(actor).getLocOf(mon(ally)),mon(actor),GEN5.dex.moves.get(n.args[0]).target))continue;
   const stop=native.findIndex((v,i)=>i>0&&['move','cant','turn'].includes(v.kind)),following=native.slice(1,stop<0?undefined:stop);
   if(following.some(v=>['-fail','-miss','-immune','-notarget'].includes(v.kind)))continue;
   const kind=id===270?'-singleturn':'-activate',cue=id===270?/helping ?hand/i:/after ?you/i;
   if(!following.some(v=>v.kind===kind&&v.actor?.split(':')[0]===ally&&cue.test(v.line)))continue;
   supportEvents548.set(e,{session,battle:session.battle,log,length:log.length,at,line:e.line,id,actor,ally,nativeActor:e.nativeActor,nativeTarget:e.nativeTarget,multi:session.multi,gameType:session.battle.gameType,args:JSON.stringify(e.args.map(v=>supportProjection548(v,session.multi))),logTail:log.slice(at),following:JSON.stringify(following.map(v=>({line:supportProjection548(v.line,session.multi),kind:v.kind,actor:supportProjection548(v.actor,session.multi),args:v.args.map(a=>supportProjection548(a,session.multi))})))});
  }
 }
 function nativeMemberAtSupport548(key,limit){
  const native=mon(key),view=views[key],log=session?.battle?.log;if(!native||native.getSlot()!==key||!view||!Number.isFinite(view.hp)||view.hp<0||window.PokemonVisuals?.graphic(view)!==native.species.num||!Array.isArray(log)||!Number.isInteger(limit))return null;
  if(native.hp>0&&!native.fainted&&view.hp>0)return{kind:'alive',native,view,viewHP:view.hp,nativeHP:native.hp};
  if(native.hp!==0||native.fainted!==true)return null;const past=view.hp===0,step=past?-1:1;
  for(let at=limit+step;at>=0&&at<log.length;at+=step){const parsed=supportEventParser548([log[at]])[0];if(parsed?.actor?.split(':')[0]!==key)continue;if(['switch','drag','replace'].includes(parsed.kind))return null;if(parsed.kind==='faint'){if(parsed.actor!==key+': '+native.name)return null;const from=past?at:limit,to=past?limit:at+1;return{kind:past?'pastFaint':'pendingFaint',native,view,viewHP:view.hp,at,line:log[at],from,span:log.slice(from,to)};}}return null;
 }
 function currentMemberAtSupport548(pin,key,limit){const native=mon(key),view=views[key];if(native!==pin.native||view!==pin.view||native?.getSlot()!==key||view.hp!==pin.viewHP)return false;if(pin.kind==='alive')return native.hp===pin.nativeHP&&native.hp>0&&!native.fainted&&view.hp>0;if(native.hp!==0||native.fainted!==true||pin.span.some((line,i)=>session.battle.log[pin.from+i]!==line))return false;return pin.kind==='pastFaint'?view.hp===0&&pin.at<limit:pin.kind==='pendingFaint'&&view.hp>0&&pin.at>limit;}
 function focusSupport548(e){
  support548=null;supportPaint548=null;const origin=supportEvents548.get(e);if(!origin||origin.at<=(supportConsumed548.get(session)??-1))return;
  if(origin.session!==session||origin.battle!==session.battle||origin.log!==session.battle.log||origin.length!==origin.log.length||origin.log[origin.at]!==origin.line||origin.logTail.some((line,i)=>origin.log[origin.at+i]!==line)||e.line!==supportProjection548(origin.line,origin.multi)||e.actor!==supportProjection548(origin.nativeActor,origin.multi)||e.nativeActor!==origin.nativeActor||e.nativeTarget!==origin.nativeTarget||JSON.stringify(e.args)!==origin.args)return;
  const side=owner(origin.actor),targetSide=side==='p1'?'p2':'p1';if(refs[side]!==origin.actor||refs[targetSide]!==origin.ally)return;
  const held=framingActors(),keys=supportSlots548(origin.multi);if(Object.keys(held).sort().join(',')!==keys.join(','))return;
  const memberPins={};for(const key of keys){const a=held[key],member=nativeMemberAtSupport548(key,origin.at);if(!member||member.kind==='pastFaint'&&(key===origin.actor||key===origin.ally)||!a.nativeMon||a.nativeMon!==member.native||a.substitute||a.minimized||!a.bank?.ready||a.bank.pending||!a.bank.data||!a.bank.image||a.graphic!==a.nativeMon.species.num||member.kind!=='pastFaint'&&(!a.visible||a.hidden||a.faint))return;memberPins[key]=member;}
  const generation=()=>window.MoveFX?.generation,bankPins=Object.fromEntries(keys.map(k=>[k,{...held[k],data:held[k].bank.data,image:held[k].bank.image,json:JSON.stringify(held[k].bank.data)}]));
  const focus={...refs},nativeFocus={...session.focus},selected=session.selectionSlot,roleViews={p1:partner,p2:enemy},states={p1:visualState.p1,p2:visualState.p2};let bound=null,released=false;
  const token={id:origin.id,side,targetSide,session,battle:origin.battle,actors:Object.freeze(Object.fromEntries(['p1','p2'].map(r=>[r,mon(focus[r])]))),backs:Object.freeze(Object.fromEntries(['p1','p2'].map(r=>[r,owner(focus[r])==='p1']))),slots:Object.freeze({...focus}),
   current(){
    if(released||support548!==token||window.DoubleBattles?.readSupport548!==readSupport548||window.DoubleBattles?.framingActors!==framingActors||window.DoubleBattles?.focusEvent!==focusEvent||window.DoubleBattles?.backFor!==backFor||window.BATTLE_EVENTS?.events!==supportEventParser548||window.GEN5?.Session!==supportSession548||!(session instanceof supportSession548)||supportMethods548.some(([name,fn])=>typeof fn!=='function'||session[name]!==fn)||!enabled()||session!==origin.session||session.double!==true||session.multi!==origin.multi||(origin.multi?['p1','p2','p3','p4']:['p1','p2']).some(side=>session.battle[side]?.active?.length!==(origin.multi?1:2))||session.battle!==origin.battle||session.battle.gameType!==origin.gameType||session.battle.activePerHalf!==2||session.battle.log!==origin.log||origin.log.length!==origin.length||origin.log[origin.at]!==origin.line||origin.logTail.some((line,i)=>origin.log[origin.at+i]!==line)||session.selectionSlot!==selected||session.focus.p1!==nativeFocus.p1||session.focus.p2!==nativeFocus.p2||refs.p1!==focus.p1||refs.p2!==focus.p2||partner!==roleViews.p1||enemy!==roleViews.p2||visualState.p1!==states.p1||visualState.p2!==states.p2||!supportState548(states.p1)||!supportState548(states.p2)||bound!==null&&generation()!==bound)throw Error('Native548 support focus/owner changed');
    const now=framingActors();for(const key of keys){const a=now[key],h=bankPins[key];if(!a||a.nativeMon!==h.nativeMon||mon(key)!==h.nativeMon||a.nativeMon.getSlot()!==key||!currentMemberAtSupport548(memberPins[key],key,origin.at)||a.nativeMon.species.num!==h.graphic||a.graphic!==h.graphic||a.back!==h.back||memberPins[key].kind!=='pastFaint'&&(!a.visible||a.hidden||a.faint)||a.substitute||a.minimized||a.bank!==h.bank||!a.bank.ready||a.bank.pending||a.bank.data!==h.data||a.bank.image!==h.image||JSON.stringify(h.data)!==h.json)throw Error('Native548 support slot/ally/bank changed');}return true;
   },
   ownsNativeKOAtEvent548(key,native,bank){token.current();const member=memberPins[key];return !!member&&member.kind!=='alive'&&member.native===native&&bankPins[key].bank===bank;},
   matches(p,s,cry){token.current();return p?.species===548&&p.id===origin.id&&s===side&&cry?.p1===bankPins[focus.p1].graphic&&cry?.p2===bankPins[focus.p2].graphic;},
   matchesSource(s){token.current();return s?.side===side&&s.targetSide===targetSide&&s.miss===false&&(s.variant??0)===0&&!s.effect&&!s.hiddenSides?.length&&(s.context?.phase??0)===0&&!s.context?.preparing&&!s.context?.storing&&Array.isArray(s.context?.events)&&JSON.stringify(s.context.events.map(v=>({line:v.line,kind:v.kind,actor:v.actor,args:v.args})))===origin.following;},
   bind(value){token.current();if(value!==generation()||bound!==null&&bound!==value)throw Error('Native548 support generation changed');if(bound===null){if(origin.at<=(supportConsumed548.get(origin.session)??-1))throw Error('Native548 support event already consumed');supportConsumed548.set(origin.session,origin.at);}bound=value;return true;},
   drawn(role,id){if(supportPaint548?.passive)return false;token.current();return !!supportPaint548&&!supportPaint548.passive&&supportPaint548.key===focus[role]&&supportPaint548.role===role&&supportPaint548.mon===token.actors[role]&&supportPaint548.view===roleViews[role]&&supportPaint548.back===token.backs[role]&&String(id)===String(bankPins[focus[role]].graphic);},
   expired(){return released||session!==origin.session||session?.battle!==origin.battle||bound!==null&&generation()!==bound;},
   release(){released=true;if(support548===token)support548=null;}
  };support548=Object.freeze(token);try{token.current();}catch{support548=null;}
 }
 function readSupport548(){if(support548?.expired())support548.release();try{if(!support548||support548.current()!==true)return null;return support548;}catch{return null;}}
 const enabled=()=>!!session?.double;
 const ref=(side,slot)=>session.multi?(slot?(side==='p1'?'p3b':'p4b'):side+'a'):side+(slot?'b':'a');
 const owner=key=>/^p[13]/.test(key)?'p1':'p2';
 function mon(key){const match=/^(p[1-4])([ab])/.exec(key);return match&&session.battle[match[1]]?.active[session.multi?0:match[2]==='b'?1:0];}
 function snapshot(key){const old={...session.focus},side=owner(key),slot=session.multi?(/^p[34]/.test(key)?1:0):key.endsWith('b')?1:0;session.focus[side]=slot;const p=session.snapshot(side),m=mon(key);session.focus=old;const view={...p,gender:m?.gender,nickname:m?.name!==m?.species.name?m?.name:''};return typeof battleVisualMon==='function'?battleVisualMon(view,m):view;}
 function rememberStances(){if(!enabled())return;for(const [role,key]of Object.entries(refs))if(views[key]){stances[key]=PatratMoves.stanceSpecies(role);poses[key]=visualState[role]||poses[key]||{};}}
 function restoreStances(){if(!enabled())return;for(const [role,key]of Object.entries(refs))PatratMoves.setStance(role,!!stances[key],stances[key]);}
 function storedStance(key,id){if(stances[key]!==id)return null;const tick=26+(GameSpeed.now()*.06)%40;return id===504?PatratMoves.sample(PatratMoves.bide.store,tick,owner(key)):id===532?ChapterMoves.sample(ChapterMoves.select(532,117,{storing:true}),tick,owner(key)):null;}
 function resetViews(){rememberStances();const previousViews=views,previousPoses=poses;views={};poses={};for(const side of ['p1','p2'])for(let slot=0;slot<2;slot++){const key=ref(side,slot);if(mon(key)){views[key]=snapshot(key);poses[key]=previousViews[key]?.spriteId===views[key].spriteId?previousPoses[key]||{}:{};}}refs={p1:ref('p1',session.selectionSlot),p2:ref('p2',0)};targets=[];restoreStances();}
 function display(){if(!enabled())return;for(const side of ['p1','p2']){const key=refs[side],p=views[key];if(!p)continue;visualState[side]=poses[key]||(poses[key]={});if(side==='p1')partner=p;else enemy=p;}}
 combatant=function(...args){if(support548?.expired())support548.release();const previous=drawingRole,previousPaint=supportPaint548;drawingRole=args[6];const key=passive||refs[drawingRole];supportPaint548=support548?{role:drawingRole,key,mon:mon(key),passive:!!passive,view:args[8]||views[key],back:args[5]}:null;try{return baseCombatant(...args);}finally{supportPaint548=previousPaint;drawingRole=previous;}};
 MoveFX.speciesPose=(side,id)=>passive?storedStance(passive,id):baseSpeciesPose(drawingRole||side,id);
 MoveFX.idleTick=side=>passive?undefined:baseIdleTick(side);
 MoveFX.pose=side=>{if(!passive)return basePose(side);const a=storedStance(passive,views[passive]?.spriteId);return {x:0,y:0,scale:1,alpha:1,...(a?{scaleY:1-a.crouch,scaleX:1+a.crouch*.4,pauseAnimation:true}:{})};};
 BattleGround.effect=function(side,w,h,context){if(!enabled())return baseEffect(side,w,h,context);const p=BattleGround.layout(w,h)[side];return {x:p.x,y:p.y-p.height*.55};};
 const rawSlotCache=new WeakMap();
 function slots(w,h){const normal=baseLayout(w,h);let out=rawSlotCache.get(normal);if(out)return BattleGround.frameSlots?.(out)??out;out={};
  for(const side of ['p1','p2'])out[side]=[0,1].map(i=>{const base=normal[side],x=w*(side==='p1'?(i?.43:.19):(i?.79:.56)),y=h*(side==='p1'?(i?.84:.77):(i?.57:.61)),height=base.height*.76;
   const world=base.view?BattleGround.groundPoint(base.view,x,y,w,h,.02):undefined;return {...base,x,y,height,size:height/80,world,pixelsPerUnit:world?h/(2*base.view.lens[1]*BattleGround.project(base.view,world,w,h).depth):base.pixelsPerUnit};});rawSlotCache.set(normal,out);return BattleGround.frameSlots?.(out)??out;
 }
 function position(key,w,h){const side=owner(key),slot=session.multi?(/^p[34]/.test(key)?1:0):key.endsWith('b')?1:0;return slots(w,h)[side][slot];}
 BattleGround.layout=function(w,h,...args){if(!enabled())return baseLayout(w,h,...args);const result={};for(const side of ['p1','p2'])result[side]=override?.[side]||position(refs[side],w,h);return result;};

 function framingActors(){if(!enabled())return null;const actors={};for(const side of['p1','p2'])for(let index=0;index<2;index++){const key=ref(side,index),nativeMon=mon(key),view=views[key],role=Object.keys(refs).find(r=>refs[r]===key),state=(role?visualState[role]:poses[key])||{},graphic=window.PokemonVisuals?.graphic?.(view)??view?.spriteId,back=side==='p1';actors[key]={nativeMon,slot:key,supportSide:side,supportIndex:index,graphic,back,visible:!!view&&!state.hidden&&!state.faint,bank:window.ROM_SPRITE_ANIM?.cache[graphic+'-'+(back?'back':'front')],hidden:!!state.hidden,substitute:!!state.substitute,minimized:!!state.minimized,faint:!!state.faint};}return actors;}

 function prepareInput(){if(!enabled()||busy||finished)return;rememberStances();const r=session.battle.p1.activeRequest;
  if(r?.active&&!session.battle.p1.active[session.selectionSlot]?.hp){const alive=session.battle.p1.active.findIndex(p=>p?.hp>0);if(alive>=0)session.selectionSlot=alive;}
  if(r?.forceSwitch){const pending=r.forceSwitch.findIndex((force,i)=>force&&!session.queued[i]);if(pending>=0)session.selectionSlot=pending;}
  if(r?.wait&&!automatic){automatic=true;setTimeout(()=>{automatic=false;if(enabled()&&!busy&&!finished)void turn('wait');},0);}
  session.focus={p1:session.selectionSlot,p2:0};refs={p1:ref('p1',session.selectionSlot),p2:ref('p2',0)};
  for(const key of Object.values(refs))if(mon(key)){views[key]=snapshot(key);poses[key]??={};}restoreStances();display();
 }
 snapshotPartner=function(){singleSnapshot();if(enabled()){if(!Object.keys(views).length||!busy){resetViews();prepareInput();}display();}};
 function normalizeEvents(events){if(!enabled())return;for(const e of events){e.nativeActor=e.actor;e.nativeTarget=e.args[1];}recordSupport548(events);
  for(let i=0;i<events.length;i++){const e=events[i];if(e.kind==='move'){let following=events.slice(i+1),end=following.findIndex(e=>['move','cant','turn'].includes(e.kind));if(end>=0)following=following.slice(0,end);e.doubleTargets=[...new Set(following.filter(f=>['-damage','-unboost','-status','-boost','-heal','-start','-activate'].includes(f.kind)&&/^p[1-4][ab]:/.test(f.nativeActor||'')).map(f=>f.nativeActor.split(':')[0]).filter(k=>k!==e.nativeActor?.split(':')[0]))];}}
  for(const e of events){if(session.multi){const convert=s=>typeof s==='string'?s.replace(/p3[ab]:/g,'p1b:').replace(/p4[ab]:/g,'p2b:'):s;e.actor=convert(e.actor);e.args=e.args.map(convert);e.line=convert(e.line);if(e.kind==='win')e.actor=session.battle.winner;}}
 }
 function focusEvent(e){if(!enabled())return;support548?.release();rememberStances();const actor=e.nativeActor?.split(':')[0],target=e.nativeTarget?.split(':')[0];
  if(e.kind==='move'&&mon(actor)){
   refs={p1:ref('p1',0),p2:ref('p2',0)};const side=owner(actor);refs[side]=actor;targets=e.doubleTargets||[];
   if(mon(target)&&target!==actor)refs[side==='p1'?'p2':'p1']=target;
  }
  if(mon(actor)){
   let role=Object.keys(refs).find(side=>refs[side]===actor);if(!role){role=owner(actor);refs[role]=actor;}
   e.side=role;if(e.kind==='move'){const m=mon(actor);visualBattleContext[role]={item:m.item,types:m.getTypes(),screens:!!(m.side.sideConditions.reflect||m.side.sideConditions.lightscreen)};}if(e.kind==='switch'||e.kind==='drag'){views[actor]=snapshot(actor);poses[actor]={};}
   if(!views[actor])views[actor]=snapshot(actor);restoreStances();display();focusSupport548(e);
  }
 }
 function moveMiss(following){return !following.some(e=>['-damage','-unboost','-boost','-status','-heal','-start'].includes(e.kind))&&following.some(e=>['-miss','-immune','-fail','-notarget'].includes(e.kind));}
 function targetSide(e){const key=e.nativeTarget?.split(':')[0];return Object.keys(refs).find(side=>refs[side]===key)||e.side;}
 async function chooseMove(index){const side=session.battle.p1,slot=session.selectionSlot,entry=side.activeRequest?.active?.[slot]?.moves?.[index];if(!entry||entry.disabled)return;
  const move=GEN5.dex.moves.get(entry.id),choices=session.targetChoices('p1',slot,move);let loc=choices[0]?.loc||session.missingAllyTarget548?.(side.active[slot],move,choices)||0;
  if(choices.length>1){const selected=await BattleScreen.targets(choices.map(c=>({loc:c.loc,name:c.mon.species.name,level:c.mon.level,id:c.mon.species.num,label:c.mon.species.name+(c.loc>0?' avversario ':' alleato ')+Math.abs(c.loc)})));if(selected===null)return;loc=selected;}
  return submit('move '+(index+1)+(loc?' '+loc:''));
 }
 async function submit(choice){
  const s=session;if(!s?.double)return;const slot=s.selectionSlot;if(choice.startsWith('switch ')&&s.queued.some((c,i)=>i!==slot&&c===choice))return false;s.queued[slot]=choice;
  const r=s.battle.p1.activeRequest,needed=r.forceSwitch?r.forceSwitch.map((f,i)=>f?i:-1).filter(i=>i>=0):s.battle.p1.active.map((p,i)=>p?.hp>0?i:-1).filter(i=>i>=0);
  const next=needed.find(i=>!s.queued[i]);if(!s.multi&&next!==undefined){s.selectionSlot=next;prepareInput();singleSnapshot();BattleScreen.commands();updateBattle();return;}
  const complete=s.multi?choice:s.battle.p1.active.map((p,i)=>s.queued[i]||'pass').join(', ');s.queued=[];s.selectionSlot=0;s.focus={p1:0,p2:0};resetViews();display();await singleTurn(complete);prepareInput();singleSnapshot();updateBattle();
 }
 turn=async function(index,action){if(!enabled())return singleTurn(index,action);if(busy||finished)return;if(action==='potion'&&!session.multi){const id=session.potionItem||17,target=session.potionTarget||session.selectionSlot+1;if((session.queued||[]).filter(c=>c?.startsWith('item '+id+' ')).length>=Journey.itemCount(id))return;session.potionItem=null;session.potionTarget=null;return submit('item '+id+' '+target);}if(typeof index==='number')return chooseMove(index);if(typeof index==='string'&&index.startsWith('switch '))return submit(index);resetViews();await singleTurn(index,action);prepareInput();singleSnapshot();updateBattle();};
 function undo(){if(!enabled()||!session.queued.some(Boolean))return false;session.queued=[];session.selectionSlot=0;prepareInput();singleSnapshot();updateBattle();return true;}
 function drawIdle(c,w,h){if(!enabled())return;const focused=new Set(Object.values(refs)),active=MoveFX.active;
  for(const [key,p]of Object.entries(views)){if(focused.has(key)||p.hp<=0)continue;const at=position(key,w,h),side=owner(key);
   if(active&&targets.includes(key)&&active.profile){const role=active.targetSide,oldCry=active.cryIds?.[role],oldState=visualState[role];override={[role]:at};if(active.cryIds)active.cryIds[role]=p.spriteId;visualState[role]=poses[key]||{};try{combatant(c,p.name,at.x,at.y,at.size,side==='p1',role,at,p);}finally{visualState[role]=oldState;if(active.cryIds)active.cryIds[role]=oldCry;override=null;}}
   else {passive=key;const oldState=visualState[side];visualState[side]=poses[key]||{};override={[side]:at};try{combatant(c,p.name,at.x,at.y,at.size,side==='p1',side,at,p);}finally{visualState[side]=oldState;passive=false;override=null;}}
  }
 }
 function captureTarget(){if(!enabled())return true;const foes=Object.keys(views).filter(k=>owner(k)==='p2'&&mon(k)?.hp>0);if(foes.length!==1)return false;refs={p1:ref('p1',session.selectionSlot),p2:foes[0]};session.focus.p2=foes[0].endsWith('b')?1:0;display();return true;}
 function backFor(side){return enabled()?owner(refs[side])==='p1':side==='p1';}
 function cards(draw){for(const e of extras)e.hidden=!enabled();if(!enabled())return;
  if(!extras.length)for(const side of ['p1','p2']){const box=document.createElement('div');box.className='double-card '+(side==='p1'?'double-own':'double-foe');document.getElementById('battle').append(box);extras.push(box);}
  const other=Object.keys(views).filter(k=>!Object.values(refs).includes(k));for(let i=0;i<2;i++){const key=other[i];extras[i].hidden=!key;if(key)draw(extras[i],views[key],owner(key)==='p1');}
  document.getElementById('battle').classList.add('is-double');
 }
 async function partnerBattle(args){const [ally,first,second]=args,team=id=>structuredClone(OPENING_TRAINERS[id].party).map(p=>({...p,item:GEN5.items.find(i=>i.id===p.heldItem)?.key||''}));rival=first===401?'Mila e Michelino':'Team Plasma';await startBattle(true,{story:rival,trainerId:first,doubles:true,aiFlags:OPENING_TRAINERS[first].aiFlags,ally:team(ally),secondFoe:team(second),p1:Journey.configs(),p2:team(first)});session.partnerTrainers=[first,second];resetViews();display();updateBattle();}
 const originalStart=startBattle;startBattle=async function(...args){support548?.release();views={};poses={};stances={};for(const e of extras)e.hidden=true;document.getElementById('battle').classList.remove('is-double');await originalStart(...args);if(enabled()){session.onItemUsed=id=>Journey.consumeItem(id);resetViews();display();updateBattle();}};
 window.DoubleBattles={readSupport548,framingActors,isReserved:index=>enabled()&&session.queued.some((c,i)=>i!==session.selectionSlot&&c==='switch '+index),combatantFor:side=>enabled()?mon(refs[side]):null,captureTarget,prepareInput,normalizeEvents,focusEvent,moveMiss,targetSide,drawIdle,backFor,cards,partner:partnerBattle,undo,slots};
})();
