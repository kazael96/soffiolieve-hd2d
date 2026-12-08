'use strict';
// Original native identities and static fallback rendering. CPU Canvas only;
// this does not approve animation, GPU integration, or a species' whole moveset.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const repo=path.resolve(process.env.SOFFIOLIEVE_TEST_REPO||path.join(__dirname,'..'));
const site=path.resolve(process.env.SOFFIOLIEVE_TEST_SITE||path.join(repo,'_site'));
const asset=relative=>{const source=path.join(repo,'src',relative);return fs.existsSync(source)?source:path.join(site,relative);};
function nativeHost(){
 const c=require('./helpers/finale-moves-host.cjs').setup({withoutEmboar:true});
 for(const relative of ['assets/form-sprites.js','native-forms.js'])vm.runInContext(fs.readFileSync(asset(relative),'utf8'),c,{filename:relative});
 return c;
}
test('all offered native identities, seasonal forms and female variants have complete static and animated resources',()=>{
 const c=nativeHost(),graphics=new Set(),species=new Set(),progression=c.TRAINING_DATA.progression;
 assert.equal(c.TRAINING_DATA.levelCap,54);assert.equal(Object.keys(progression).length,147);
 function check(name,p,gender){
  const first=p.moves[0],s=new c.GEN5.Session([{name,level:54,moves:[first.id],...(gender?{gender}:{})}],[{name:'Throh',level:54,moves:[116]}],{seed:[1,2,3,4]});
  const mon=s.active('p1'),view=s.snapshot('p1'),graphic=c.PokemonVisuals.graphic(view);
  assert.equal(mon.species.num,c.GEN5.dex.species.get(p.dexName||name).num,name);
  assert.equal(c.GEN5.dex.moves.get(mon.moveSlots[0].id).num,first.id,name);
  if(name==='Basculin-Blue-Striped')assert.equal(graphic,699);
  if(gender==='F')assert.equal(graphic,p.id+'-female');
  graphics.add(String(graphic));species.add(mon.species.num);
  for(const side of ['front','back']){
   for(const kind of ['pokemon','animated']){
    const relative='assets/'+kind+'/'+graphic+'-'+side+'.png',bytes=fs.readFileSync(asset(relative));
    assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a',relative);
    assert(bytes.readUInt32BE(16)>0&&bytes.readUInt32BE(20)>0,relative);
   }
   const data=JSON.parse(fs.readFileSync(asset('assets/animated/'+graphic+'-'+side+'.json'),'utf8'));
   assert(data.cells.length&&data.maps.length&&data.animations.length&&data.parent.length,name+'/'+side);
  }
 }
 for(const [name,p]of Object.entries(progression))check(name,p,['Unfezant','Frillish','Jellicent'].includes(name)?'M':undefined);
 for(const name of ['Unfezant','Frillish','Jellicent'])check(name,progression[name],'F');
 assert.equal(graphics.size,150);assert.equal(species.size,140);
});

test('actual Game.monster draws original blue Basculin static portraits when its composite bank is still pending',async()=>{
 const C=require(process.env.SOFFIOLIEVE_CANVAS_MODULE||'@napi-rs/canvas'),c=nativeHost();
 c.document={createElement(tag){assert.equal(tag,'canvas');return C.createCanvas(1,1);}};
 vm.runInContext(fs.readFileSync(asset('pokemon-anim.js'),'utf8'),c,{filename:'pokemon-anim.js'});
 // Isolate this one original declaration without running the field/DOM startup.
 const game=fs.readFileSync(path.join(repo,'src/game.js'),'utf8'),declaration=game.split(/\r?\n/).find(line=>line.startsWith('function monster('));
 assert(declaration&&declaration.endsWith('}}'));
 c.battleImages={};c.performance={now:()=>0};
 const decoded=new Map();
 for(const side of ['front','back']){
  const relative='assets/pokemon/699-'+side+'.png',image=await C.loadImage(asset(relative));
  const canvas=C.createCanvas(image.width,image.height);canvas.getContext('2d').drawImage(image,0,0);
  Object.assign(canvas,{complete:true,naturalWidth:image.width,naturalHeight:image.height});
  decoded.set(relative,canvas);c.ROM_SPRITE_ANIM.cache['699-'+side]={ready:false,pending:true,used:0};
 }
 // Canvas needs a native image object, so return the decoded canvas at creation.
 const order=['front','back'];c.Image=function(){const side=order.shift();assert(side);const image=decoded.get('assets/pokemon/699-'+side+'.png');Object.defineProperty(image,'src',{set(value){assert.equal(value,'assets/pokemon/699-'+side+'.png');},configurable:true});return image;};
 vm.runInContext(declaration,c,{filename:'original-Game.monster-declaration'});
 for(const back of [false,true]){
  const canvas=C.createCanvas(192,160),ctx=canvas.getContext('2d'),side=back?'back':'front';
  c.monster(ctx,'Basculin-Blue-Striped',96,144,1,back,0,699);
  const actual=ctx.getImageData(0,0,192,160).data,b=c.ROM_SPRITE_ANIM.alphaBounds(actual,192,160);
  assert(b&&b[0]>0&&b[1]>0&&b[2]<192&&b[3]===144,side+' full static fallback anchored above ground');
  const reference=C.createCanvas(192,160),rx=reference.getContext('2d'),im=decoded.get('assets/pokemon/699-'+side+'.png'),width=80*im.width/im.height;
  rx.imageSmoothingEnabled=false;rx.drawImage(im,0,0,im.width,im.height,96-width/2,64,width,80);
  assert.deepEqual(Buffer.from(actual),Buffer.from(rx.getImageData(0,0,192,160).data),side+' exact decoded blue pixels');
  assert.equal(c.ROM_SPRITE_ANIM.cache['699-'+side].ready,false);
 }
 assert.equal(order.length,0);
});
