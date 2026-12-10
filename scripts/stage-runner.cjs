/* Sequential callers get live, bounded evidence even if a child stalls. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
function runStage(name,exe,args,{cwd,out,env=process.env,timeout=180000,maxBytes=8*1024*1024}={}){
 if(!/^[a-z0-9-]+$/.test(name)||!Number.isInteger(timeout)||timeout<1||!Number.isInteger(maxBytes)||maxBytes<1)throw Error('Invalid stage budget or name');
 const start=Date.now(),log=name+'.log',file=path.join(out,log);
 return new Promise(resolve=>{
  const sink=fs.createWriteStream(file);let child,reason=null,size=0,timer,finished=false;
  // Node's exit status can be overwritten by an exit listener. Admit a unit
  // stage only when its ORIGINAL stdout TAP also proves complete success.
  // Runtime/Python commands keep their own protocols; stderr cannot supply TAP.
  const tapRequired=args.includes('--test'),counts=Object.create(null);let tapLine='';
  const tapLineDone=line=>{const m=/^# (tests|pass|fail|cancelled|skipped|todo) ([0-9]+)\r?$/.exec(line);if(m)(counts[m[1]]??=[]).push(Number(m[2]));};
  const tapChunk=chunk=>{tapLine+=chunk.toString('utf8');let at;while((at=tapLine.indexOf('\n'))>=0){tapLineDone(tapLine.slice(0,at));tapLine=tapLine.slice(at+1);}};
  const tapError=()=>{
   if(tapLine)tapLineDone(tapLine);
   for(const key of ['tests','pass','fail','cancelled','skipped','todo'])if(counts[key]?.length!==1||!Number.isSafeInteger(counts[key][0]))return 'Unit TAP requires one complete unambiguous '+key+' counter';
   const value=key=>counts[key][0];
   if(value('tests')<1||value('pass')!==value('tests')||['fail','cancelled','skipped','todo'].some(key=>value(key)!==0))return 'Unit TAP did not prove all callbacks passed without failures, cancellations, skips or todos';
   return null;
  };
  const failure=message=>{if(reason)return;reason=message;child?.kill();};
  const finish=code=>{if(finished)return;finished=true;clearTimeout(timer);if(!reason&&tapRequired)reason=tapError();if(reason)sink.write('\n'+reason+'\n');sink.end(()=>resolve({name,result:code===0&&!reason?'PASS':'FAIL',exitCode:code,durationMs:Date.now()-start,log,...(reason?{error:reason}:{})}));};
  sink.on('error',error=>{failure('Stage log failed: '+error.message);finished=true;clearTimeout(timer);resolve({name,result:'FAIL',exitCode:null,durationMs:Date.now()-start,log,error:reason});});
  child=cp.spawn(exe,args,{cwd,env,windowsHide:true,stdio:['ignore','pipe','pipe']});
  const consume=(stream,chunk)=>{const keep=Math.max(0,Math.min(chunk.length,maxBytes-size));size+=chunk.length;if(keep&&!sink.write(chunk.subarray(0,keep))){stream.pause();sink.once('drain',()=>stream.resume());}if(size>maxBytes)failure('Stage output exceeded '+maxBytes+' bytes');};
  child.stdout.on('data',chunk=>{if(tapRequired&&size+chunk.length<=maxBytes)tapChunk(chunk);consume(child.stdout,chunk);});child.stderr.on('data',chunk=>consume(child.stderr,chunk));
  child.on('error',error=>failure('Stage process failed: '+error.message));child.on('close',code=>finish(code));
  timer=setTimeout(()=>failure('Stage exceeded '+timeout+'ms'),timeout);
 });
}
module.exports=runStage;

/* Explicit opt-in; the original default implementation above is unchanged. */
const originalStageRunner064=module.exports;
module.exports=function(name,exe,args,options){
 if(!options?.ownedBudget)return originalStageRunner064(name,exe,args,options);
 return require('./owned-stage-process-port064.cjs').run(name,exe,args,options);
};
