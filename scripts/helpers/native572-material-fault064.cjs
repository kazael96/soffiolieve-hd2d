'use strict';
// Distinct actual Game recovery mode. Normal nominal and original541 recovery do not install this route.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
async function installMaterialFault(page,{context,config:c,out}){
 assert.equal(c.localMaterialRecovery,'BOTTA1_P2_MANIFEST_503_OFFLINE_KEYBOARD');assert.deepEqual(c.sides,['p2']);assert.equal(c.fault.pathname,'/assets/native572-botta1-local/manifest.json');assert.equal(c.fault.status,503);assert.deepEqual(c.viewport,{name:'desktop',width:1280,height:720});assert.equal(c.rate,1);
 const tuple=c.nativeAssets[c.fault.pathname];assert(tuple&&tuple.sourceKind==='authored-local-material-build-assets'&&tuple.sha256===tuple.manifestSHA256&&tuple.fileManifestAbsent===true&&tuple.rootOnlyFilesSchema==='ROOT_ONLY_SITE_GLOB_STAR'&&!Object.hasOwn(tuple,'fileSHA256'));
 const ledger={schema:1,status:'ARMED',intentionalFaultURL:c.fault.pathname,faultCount:0,success200:0,requestCount:0,armed:true,records:[],offline:[],retry:null,errors:[],overflow:0,restoration:{},scope:'One real Botta p2 manifest503/offline/manual keyboard case; hidden,touch,cancel,session-switch and family alternation are not tested here'};
 const own=new WeakMap(),tasks=[];let armed=true,closed=false,primary=null,offlineOwned=false,qaPauseOwned=false;
 ledger.artifactTransport={pauseRequested:false,pausedAndDrained:false,resumedAndFlushed:false};
 const save=()=>{const b=Buffer.from(JSON.stringify(ledger)+'\n');assert(b.length<=16384,'Existing recovery metadata16KiB');fs.writeFileSync(path.join(out,'local-material-fault-ledger.json'),b);};
 const fail=value=>{if(primary===null)primary={value};if(ledger.errors.length<8)ledger.errors.push(String(value?.stack??value));else ledger.overflow++;ledger.status='FAIL';try{save();}catch{ledger.overflow++;}};
 const record=row=>{assert(ledger.records.length<32,'Existing fault32records');ledger.records.push(row);save();};
 const exact=u=>u.hostname==='127.0.0.1'&&u.pathname===c.fault.pathname;
 const query=u=>{assert.equal(u.protocol,'http:');assert.equal(u.search,'','Local material request must retain its original unversioned URL');assert.equal(u.origin,new URL(page.url()).origin,'Only the owned normal QA server');};
 const request=r=>{try{const u=new URL(r.url());if(exact(u)){query(u);assert(++ledger.requestCount<=32,'Bounded actual target request count');save();}}catch(value){fail(value);}};
 const handler=async route=>{try{if(primary!==null)throw primary.value;assert(!closed);const r=route.request(),u=new URL(r.url());query(u);assert.equal(r.method(),'GET');if(!armed)return await route.continue();const row={id:ledger.faultCount+1,event:'OWNED_MANIFEST503',url:u.href,status:503,fulfilled503:true,responseObserved:false,console:null};own.set(r,row);ledger.faultCount++;record(row);await route.fulfill({status:503,headers:{'cache-control':'no-store'},contentType:'text/plain; charset=utf-8',body:'Intentional isolated material recovery probe'});}catch(value){fail(value);try{await route.abort('failed');}catch(error){fail(error);}}};
 const response=r=>{const u=new URL(r.url());if(!exact(u))return;if(tasks.length>=32){fail(Error('Target response32 bound'));return;}tasks.push((async()=>{try{query(u);const row=own.get(r.request());if(r.status()===503){assert(row?.fulfilled503&&row.url===u.href);row.responseObserved=true;save();return;}assert.equal(r.status(),200);assert(!row);const bytes=await r.body();assert.equal(bytes.length,tuple.bytes);assert.equal(sha(bytes),tuple.sha256);ledger.success200++;record({event:'ORIGINAL_NORMAL200',url:u.href,bytes:bytes.length,sha256:sha(bytes),manifestSHA256:tuple.manifestSHA256,fileManifestAbsent:tuple.fileManifestAbsent,rootOnlyFilesSchema:tuple.rootOnlyFilesSchema});}catch(value){fail(value);}})());};
 const isExpectedFault=r=>r.status()===503&&own.get(r.request())?.url===r.url();
 const isExpectedFaultConsole=m=>{if(m.type()!=='error')return false;let u;try{u=new URL(m.location().url);}catch{return false;}if(!exact(u)||!/^Failed to load resource:.*\b503\b/.test(m.text()))return false;try{query(u);const row=ledger.records.find(r=>r.fulfilled503&&r.url===u.href&&!r.console);assert(row,'Only actual owned503 console may be exempted');row.console={text:m.text(),location:m.location()};save();return true;}catch(value){fail(value);return false;}};
 const live=()=>{assert(!closed);if(primary!==null)throw primary.value;};
 const snapshot=()=>({armed,faultCount:ledger.faultCount,success200:ledger.success200,requestCount:ledger.requestCount});
 page.on('request',request);page.on('response',response);await page.route(exact,handler);
 await page.exposeFunction('Native572MaterialFault064',command=>{live();if(command==='release'){assert(armed&&ledger.faultCount>=3&&ledger.success200===0);armed=false;ledger.armed=false;record({event:'RELEASE_TO_NORMAL_NETWORK'});}else assert.equal(command,'status');return snapshot();});
 await page.exposeFunction('Native572MaterialOffline064',async value=>{
  try{
   live();assert(typeof value==='boolean');assert(armed&&ledger.success200===0);
   if(value){
    assert(!offlineOwned&&!qaPauseOwned);assert.equal(await page.evaluate(()=>navigator.onLine),true);live();
    // Own the pause before awaiting the browser; cleanup must attempt release even on a lost reply.
    qaPauseOwned=true;ledger.artifactTransport.pauseRequested=true;save();
    const paused=await page.evaluate(()=>window.DeepQAArtifacts.pauseAndDrain());live();assert.equal(paused.paused,true);ledger.artifactTransport.pausedAndDrained=true;save();
    assert.equal(await page.evaluate(()=>navigator.onLine),true);live();offlineOwned=true;await context.setOffline(true);live();
   }else{assert(offlineOwned&&qaPauseOwned);await context.setOffline(false);live();offlineOwned=false;}
   await page.waitForFunction(v=>navigator.onLine===!v,value,{timeout:5000});
   const actualOnline=await page.evaluate(()=>navigator.onLine);live();assert.equal(actualOnline,!value);
   if(!value){const resumed=await page.evaluate(()=>window.DeepQAArtifacts.resumeAndFlush());live();assert.equal(resumed.paused,false);qaPauseOwned=false;ledger.artifactTransport.resumedAndFlushed=true;}
   const row={requestedOffline:value,actualOnline,...snapshot()};ledger.offline.push(row);assert(ledger.offline.length<=2);save();return row;
  }catch(value){fail(value);throw primary.value;}
 });
 await page.exposeFunction('Native572MaterialQuiet064',async()=>{live();assert(offlineOwned&&await page.evaluate(()=>navigator.onLine===false));const before=snapshot(),start=performance.now();await page.waitForTimeout(1100);live();assert(offlineOwned&&await page.evaluate(()=>navigator.onLine===false));const after=snapshot(),result={before,after,elapsedMs:performance.now()-start,noRequests:before.requestCount===after.requestCount&&before.faultCount===after.faultCount};assert(result.noRequests,'Resource transport occurred while actual offline');ledger.quiet=result;save();return result;});
 await page.exposeFunction('Native572MaterialRetry064',async()=>{live();assert(!armed&&!offlineOwned&&ledger.success200===0);const button=page.locator('.resource-status button').filter({hasText:/^Riprova caricamento$/});assert.equal(await button.count(),1);assert(await button.isVisible()&&await button.isEnabled());const before=await button.evaluate(b=>({focusOwned:document.activeElement===b,text:b.textContent,visible:!b.hidden,rect:{width:b.getBoundingClientRect().width,height:b.getBoundingClientRect().height}}));assert(before.focusOwned&&before.visible&&before.rect.width>0&&before.rect.height>0,'Original manual Recovery must already own keyboard focus');await page.keyboard.press('Enter');ledger.retry={...before,method:'Playwright.keyboard.press(Enter)',...snapshot()};save();return ledger.retry;});
 save();
 return{isExpectedFault,isExpectedFaultConsole,ledger,
  async validate(p){for(let i=0;i<tasks.length;i++)await tasks[i];live();assert(!armed&&!offlineOwned&&!qaPauseOwned);assert(ledger.artifactTransport.pausedAndDrained&&ledger.artifactTransport.resumedAndFlushed);assert(ledger.faultCount>=3&&ledger.success200>0&&ledger.quiet?.noRequests);assert.equal(ledger.offline.length,2);assert(ledger.offline[0].requestedOffline&&!ledger.offline[0].actualOnline&&!ledger.offline[1].requestedOffline&&ledger.offline[1].actualOnline);assert(ledger.records.filter(r=>r.fulfilled503).every(r=>r.responseObserved));assert.deepEqual(ledger.errors,[]);assert.equal(ledger.overflow,0);assert.equal(p.materialRecovery.state,'RECOVERED_SAME_PENDING_TURN');assert.deepEqual(p.materialRecovery.stages.map(r=>r.label),['manual-before-offline','offline','offline-after-observation','manual-after-online']);const first=p.materialRecovery.stages[0];for(const s of p.materialRecovery.stages){assert.equal(s.generation,first.generation);assert.equal(s.cursor,first.cursor);assert.deepEqual(s.native,first.native);assert(s.promiseStillPending&&s.active===false&&s.clock===null);}assert.equal(p.materialRecovery.retry.method,'Playwright.keyboard.press(Enter)');assert(p.materialRecovery.retry.focusOwned);ledger.status='ACTUAL_MANIFEST503_OFFLINE_KEYBOARD_SAME_PENDING_TURN_PASS';save();},
  async close(){
   closed=true;armed=false;ledger.armed=false;
   try{
    try{if(offlineOwned){await context.setOffline(false);offlineOwned=false;}await page.waitForFunction(()=>navigator.onLine===true,undefined,{timeout:5000});ledger.restoration.online=await page.evaluate(()=>navigator.onLine);assert.equal(ledger.restoration.online,true,'Owned context must restore actual online state');}catch(value){fail(value);}
    try{if(ledger.restoration.online===true){if(qaPauseOwned){const resumed=await page.evaluate(()=>window.DeepQAArtifacts.resumeAndFlush());assert.equal(resumed.paused,false);qaPauseOwned=false;}else await page.evaluate(()=>window.DeepQAArtifacts.flush());ledger.restoration.artifactsResumedAndFlushed=true;}else throw Error('Cannot flush QA artifacts before actual online restoration');}catch(value){fail(value);}
    try{await page.unroute(exact,handler);ledger.restoration.routeRemoved=true;}catch(value){fail(value);}
   }finally{
    let removed=true;for(const [name,listener]of [['request',request],['response',response]])try{page.off(name,listener);}catch(value){removed=false;fail(value);}ledger.restoration.listenersRemoved=removed;
    for(let i=0;i<tasks.length;i++)try{await tasks[i];}catch(value){fail(value);}
    try{save();}catch(value){fail(value);}
   }
   if(primary!==null)throw primary.value;
  }
 };
}
module.exports={installMaterialFault};
