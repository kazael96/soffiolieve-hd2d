'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const R=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'../..')),SOURCE=path.resolve(process.env.SOFFIOLIEVE_TEST_SOURCE||path.join(R,'src')),SITE=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(R,'_site'));
const H=x=>crypto.createHash('sha256').update(x).digest('hex'),P=x=>JSON.parse(JSON.stringify(x));
const source={};for(const name of ['double-rules.js','double-battles.js','battle-ground.js','pokemon-anim.js'])source[name]=path.join(SOURCE,name);
async function setup(){
 const C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),canvases=new Set(),reads=[],recordedCombatants=[];
 const canvas=(w,h)=>{const a=C.createCanvas(w,h);canvases.add(a);a.getContext('2d').imageSmoothingEnabled=false;return a;};
 const ownedTimers=new Set(),timerRecords=[];const c={console,performance};c.setTimeout=(fn,ms,...args)=>{const row={ms,ran:false,cancelled:false};let timer;timer=setTimeout(()=>{ownedTimers.delete(timer);row.ran=true;return fn(...args);},ms);ownedTimers.add(timer);timerRecords.push([timer,row]);return timer;};c.clearTimeout=timer=>{clearTimeout(timer);ownedTimers.delete(timer);const row=timerRecords.find(x=>x[0]===timer)?.[1];if(row)row.cancelled=true;};c.window=c;vm.createContext(c);
 const read=name=>{const target=path.join(SOURCE,name),canonical=path.join(R,'src',name),file=source[name]||(fs.existsSync(target)?target:fs.existsSync(canonical)?canonical:path.join(SITE,name)),b=fs.readFileSync(file);reads.push({name,path:file,bytes:b.length,sha256:H(b)});const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(b);assert(Buffer.from(text,'utf8').equals(b));return text;};
 const load=name=>vm.runInContext(read(name),c,{filename:source[name]||name});
 for(const name of ['assets/battle-data.js','battle-sim.js','double-rules.js','native-forms.js','pokemon-visuals.js','battle-events.js','assets/move-fx-data.js','assets/visual-camera.js','native-visual.js','move-fx.js','pokemon-anim.js'])load(name);
 const fixtureFile=path.join(__dirname,'../fixtures/petilil548-support-native064.json'),fixtureRaw=fs.readFileSync(fixtureFile);assert.equal(H(fixtureRaw),'ab71e6a35f4a23aadadd271b70b778f342bb454eda7a856c8966197adb06a178');const fixture=JSON.parse(fixtureRaw),assets=new Map(fixture.nativeAssets.map(q=>[q.path,q]));
 const exactAsset=rel=>{const q=assets.get(rel);assert(q,'Historical actual asset row '+rel);const file=path.join(SITE,rel),b=fs.readFileSync(file);assert.equal(b.length,q.bytes);assert.equal(H(b),q.sha256);reads.push({name:rel,path:file,bytes:b.length,sha256:q.sha256});return b;};
 c.document={createElement(tag){assert.equal(tag,'canvas');return canvas(1,1);}};
 c.RuntimeAssets={json:async rel=>JSON.parse(exactAsset(rel)),image:async rel=>{const im=await C.loadImage(exactAsset(rel));Object.defineProperties(im,{naturalWidth:{get:()=>im.width},naturalHeight:{get:()=>im.height}});return im;}};
 await c.ROM_SPRITE_ANIM.prepare([548,531,495,498].flatMap(id=>[false,true].map(back=>({id,back}))),{gate:false});
 // Token/geometry protocol stand-ins only. No play, pose, source clock, audio,
 // arena ACK, or graphical acceptance is claimed by this CPU fixture.
 c.GameSpeed={now:()=>0};c.PatratMoves={stanceSpecies:()=>0,setStance(){}};
 c.turn=async()=>{};c.snapshotPartner=()=>{};c.combatant=(ctx,name,x,y,size,back,side,support,view)=>{recordedCombatants.push({name,x,y,size,back,side,viewHP:view?.hp,viewMax:view?.max,graphic:view?.spriteId});};c.startBattle=async()=>{};c.busy=false;c.finished=false;c.visualState={p1:{},p2:{}};c.visualBattleContext={};
 // The framing test installs the actual compiler below. The support token
 // itself does not depend on camera output, and consumes actual ready banks.
 load('battle-diorama.js');c.BattleEnvironment={context:Object.freeze({id:'route1',label:'Percorso 1',terrain:'grass',variant:'grass'})};assert.equal(c.BattleDiorama.supported(c.BattleEnvironment.context),true);load('battle-ground.js');load('double-battles.js');
 return{c,load,read,reads,canvas,recordedCombatants,fixture,close(){for(const timer of ownedTimers)c.clearTimeout(timer);assert.equal(ownedTimers.size,0);console.log('NATIVE548_UNIT_TIMER_CLEANUP '+JSON.stringify({scope:'Owned pending UI wait timers closed when disposing protocol context; no actual UI automatic-turn claim.',records:timerRecords.map(x=>x[1])}));c.DoubleBattles?.readSupport548()?.release();for(const key of Object.keys(c.ROM_SPRITE_ANIM.cache))delete c.ROM_SPRITE_ANIM.cache[key];c.ROM_SPRITE_ANIM.setCacheLimits({bankBytes:0,bankEntries:0,layerBytes:0,layerEntries:0});for(const a of canvases)a.width=a.height=1;canvases.clear();}};
}
module.exports={setup,R,SITE,SOURCE,source,H,P};
