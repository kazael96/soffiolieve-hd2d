/* Defender choreography shares each species' verified anatomical rig. */
(function(root){
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const rigs={495:'SpeciesMoves',498:'TepigMoves',501:'OshawottMoves',504:'PatratMoves',506:'LillipupMoves',509:'PurrloinMoves',572:'DemoMoves',511:'ChapterMoves',513:'ChapterMoves',515:'ChapterMoves',517:'ChapterMoves',518:'ChapterMoves',519:'ChapterMoves',522:'ChapterMoves',524:'ChapterMoves',527:'ChapterMoves',532:'ChapterMoves',535:'ChapterMoves'};
 // A shared visual recipe can be used by both a damaging and a status move.
 // Resolve the actual native move once; recipe names do not establish damage.
 let moveSource,moveIndex=new Map();
 function nativeMove(id){const rows=root.GEN5?.moves;if(rows!==moveSource){moveSource=rows;moveIndex=new Map((rows||[]).map(m=>[m.id,m]));}return moveIndex.get(+id);}
 const nativeKinds={seed:'alert',acid:'alert',smoke:'fire',flameRush:'fire',flareRush:'fire',fireRing:'fire',flameJet:'fire',waterPulse:'water',waterRush:'water',waterTail:'water',hydroJet:'water',crunch:'bite',superFang:'bite',hyperFang:'bite',squeeze:'constricted',hypnosis:'intimidated',meanLook:'intimidated',sandKick:'distracted',roar:'intimidated',encourage:'alert',clap:'distracted',bow:'alert',web:'distracted',poisonTrap:'alert',camouflage:'alert',healingWave:'alert',iceShard:'ice',iceWind:'ice',spiritWind:'spectral',groundStamp:'ground',gearGrind:'impact',energyBall:'whip'};
 // Bide's native self target applies to storage; the proven release hits its foe.
 function bideRelease(p){return p.id===117&&p.phase===1&&p.target==='foe'&&p.damage===true;}
 function classify(p,move){
  const status=p.damage===false||move?.category===0||[39,43,45,316].includes(p.id);
  if(status){
   if([43,45].includes(p.id)||['hypnosis','meanLook','roar'].includes(p.kind))return 'intimidated';
   if(p.id===316)return 'alert';
   if([39,148].includes(p.id)||['tailPound','sandKick','clap','powder','smoke','silk','charm','soundWave','yawn'].includes(p.kind))return 'distracted';
   return 'alert';
  }
  if(bideRelease(p))return 'release';
  return p.nativeEffects?nativeKinds[p.kind]||'impact':p.id===52?'fire':p.id===55?'water':p.id===44?'bite':p.id===35?'constricted':p.id===22?'whip':p.id===117?'release':'impact';
 }
 function sample(p,f,side,id,miss=false){const graphic=id;id=root.PokemonVisuals?.speciesId(id)||id;if(!p||p.target==='self'||miss||!(rigs[id]||root.ChapterMoves?.rigs[id])||p.id===117&&p.phase!==1)return null;const move=nativeMove(p.id);if([7,10,11,12].includes(move?.target)&&!(move.target===7&&bideRelease(p)))return null;const kind=classify(p,move),status=['intimidated','distracted','alert'].includes(kind),age=f-p.impact,duration=status?38:p.id===35?54:32;if(age<0||age>duration)return null;const u=age/duration,envelope=Math.sin(Math.PI*ease(u)),dir=side==='p1'?1:-1,strength=({495:.9,498:.65,501:.8,504:1,506:.85,509:.8,572:.7,511:.85,513:.9,515:.8,517:.65,518:.6,519:.75,522:.8,524:.45,527:.7,532:.85,535:.65})[id]??root.ChapterMoves?.rigs[graphic]?.recoil??root.ChapterMoves?.rigs[id]?.recoil??.75,q=envelope*strength;
 const a={species:+id,graphic,reaction:true,kind,dir,t:u,wind:q,hit:q,lean:0,crouch:0,reach:0,lift:0,head:0,tail:0,arms:0,feet:0,coil:0,glare:0,ears:0,sniff:0,breath:0,cheeks:0,hip:0,jaw:0};
 if(status){a.head=(kind==='alert'?Math.sin(u*Math.PI*3)*.1:kind==='distracted'?.1:-.12)*q;a.tail=-.18*q;a.ears=-.2*q;a.crouch=kind==='intimidated'?.045*q:0;}
 else{a.head=(kind==='bite'?.17:-.14)*q;a.arms=(kind==='fire'?.4:kind==='water'?.3:.16)*q;a.tail=-.24*q;a.ears=-.26*q;a.crouch=(kind==='constricted'?.12:.075)*q;a.feet=.09*Math.sin(u*Math.PI*2)*q;a.hip=-.05*q;a.cheeks=kind==='water'?.025*q:0;}
 if([563,593,606,608].includes(+id)){a.feet=0;a.lift=.025*q;}if([558,598,623].includes(+id)){a.crouch*=.4;a.head*=.5;}if([521,566,581,592].includes(+id)){a.arms*=1.4;a.lift=(kind==='ground'?.012:.028)*q;}if([582,583,602].includes(+id)){a.feet=0;a.tail+=.14*Math.sin(u*Math.PI*3)*q;a.lift=.025*q;}if([597,599].includes(+id)){a.arms=0;a.feet=0;a.crouch*=.35;}if([585,586].includes(+id)){a.head*=1.35;a.feet*=1.5;}a.recoil=status?0:(kind==='release'?.13:kind==='bite'?.04:.075)*q;a.rotation=status?0:-dir*(kind==='constricted'?.025:.07)*q;return a;}
 function pose(a,layout,side){if(!a)return null;const h=layout[side].height,s=Math.min(layout[side].w/1000,layout[side].h/650);return{x:-a.dir*a.recoil*h/s,y:0,groundY:0,rotation:a.rotation,scale:1,alpha:1,scaleX:1+a.crouch*.3,scaleY:1-a.crouch,pauseAnimation:true,reaction:a.kind};}
 const api={sample,pose,rigs};root.BattleReactions=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
