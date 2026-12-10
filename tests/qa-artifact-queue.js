/* Isolated QA only: immutable, ordered artifacts with explicit acknowledgement. */
(function(root){
 function create(send){
  let tail=Promise.resolve(),paused=null,firstFailure=null;const failures=[];
  function failed(){if(failures.length)throw Error('QA artifact write failed: '+failures.join('; '),{cause:firstFailure.value});}
  function enqueue(kind,payload){const body=JSON.stringify(payload),gate=paused?.ready,task=tail.then(()=>gate?gate.then(()=>send(kind,body)):send(kind,body));tail=task.catch(error=>{if(firstFailure===null)firstFailure={value:error};failures.push(String(error));});return task;}
  async function flush(){await tail;failed();}
  async function pauseAndDrain(){
   if(paused)throw Error('QA artifacts already paused');
   // Capture the old barrier BEFORE new enqueue calls can wait on this gate.
   const before=tail;let release;const ready=new Promise(resolve=>{release=resolve;}),owned=paused={ready,release};
   try{await before;failed();return {paused:true};}catch(value){if(paused===owned){paused=null;owned.release();}throw value;}
  }
  async function resumeAndFlush(){if(!paused)throw Error('QA artifacts are not paused');const owned=paused;paused=null;owned.release();await flush();return {paused:false};}
  return {enqueue,flush,pauseAndDrain,resumeAndFlush};
 }
 const api={create};root.QAArtifactQueue=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
