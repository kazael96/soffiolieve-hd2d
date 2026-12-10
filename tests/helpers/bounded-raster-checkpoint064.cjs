'use strict';
// CPU raster fixture only. Retain the original400MiB ceiling and every sample;
// collect at most once per checkpoint, every eighth profile or under pressure.
// Original native541 hosts and production runtime do not use this helper.
const assert=require('node:assert/strict');
module.exports=function makeBoundedRasterCheckpoint064({rss=()=>process.memoryUsage().rss,collect=global.gc,yieldTick=()=>new Promise(setImmediate)}={}){
 assert.equal(typeof rss,'function');assert.equal(typeof collect,'function');assert.equal(typeof yieldTick,'function');
 const ceiling=419430400,pressure=369098752,period=8;
 let checkpoints=0,collections=0,sinceCollection=0,maxObservedRSS=0,busy=false;
 function sample(){const n=rss();assert(Number.isSafeInteger(n)&&n>0,'Valid raster RSS observation');maxObservedRSS=Math.max(maxObservedRSS,n);assert(n<=ceiling,'Original RSS400MiB');return n;}
 async function checkpoint(){
  assert(!busy,'Sequential raster checkpoint required');busy=true;
  try{
   const before=sample();checkpoints++;sinceCollection++;
   if(before>=pressure||sinceCollection>=period){collect();collections++;sinceCollection=0;sample();}
   await yieldTick();sample();
  }finally{busy=false;}
 }
 checkpoint.stats=()=>({checkpoints,collections,maxObservedRSS,ceiling,pressure,period});
 return checkpoint;
};
