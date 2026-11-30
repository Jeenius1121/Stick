// ================= CONTRÔLE DU COMBATTANT PAR LE JOUEUR =================
// Frappe : enchaînement propre au combattant (haut = uppercut, bas = balayage / piétinement)
// Lourd  : neutre / en avançant / haut / bas (+ variantes aériennes)
// Spécial: neutre / haut / bas · en étant touché : Burst (40 énergie)
// Garde  : maintenir · tap juste avant l'impact = parade · garde + direction = roulade / salto · garde + frappe = prise
// Super  : énergie pleine
const Player={
 dir(){const x=Input.x,y=Input.y;return{h:Math.abs(x)>.4?sgn(x):0,up:y<-.55&&Math.abs(y)>Math.abs(x)*.8,down:y>.55&&Math.abs(y)>Math.abs(x)*.8}},
 nearest(f){
  let best=null,bd=1e9;
  const c=monster.alive()&&monster.state!=='enter'&&monster.foe(f)?fighters.concat([monster]):fighters;
  for(const o of c){if(o===f||!AI.validT(o,f))continue;const d=Math.abs(o.cx()-f.x)+Math.abs(o.fy()-f.y)*2.2;if(d<bd){bd=d;best=o}}
  return best;
 },
 think(f,k){
  const ai=f.ai,inp=f.inp;ai.mv=0;ai.face=0;ai.jump=false;ai.dj=false;ai.drop=false;
  if(!inp.tgtT||time-inp.tgtT>15||!AI.validT(f.target,f)){f.target=this.nearest(f);inp.tgtT=time}
  if(Game.hold||Game.paused){Input.buf.length=0;return}
  const d=this.dir(),hEdge=d.h&&d.h!==inp.prevH,upEdge=d.up&&!inp.prevUp;inp.prevH=d.h;inp.prevUp=d.up;
  if(f.state==='hitstun'){
   if(Input.take('spc')&&f.energy>=40&&f.taken>=2&&f.frozen<=0){f.state='free';f.energy-=40;f.startMove('burst')}
   return;
  }
  if(f.state==='getup')return;
  // super attaque
  if(Input.peek('sup')){
   if(f.energy>=100&&f.onGround&&(f.state==='free'||f.state==='guard'||this.cancellable(f))){Input.take('sup');this.super(f,d);return}
   if(f.energy<100||!f.onGround){Input.take('sup');this.fizzle(f)}
  }
  // garde, esquives, prises
  const G=Input.btn.grd;
  if(f.state==='guard'){
   if(!G){f.state='free';f.guardHP=Math.max(0,f.guardHP-10);return}
   f.guardDur=1e9;
   if(Input.take('atk')||Input.take('hvy')){f.state='free';this.start(f,'grab');return}
   if(hEdge&&f.onGround){f.state='free';f.face=d.h;this.start(f,'roll');return}
   if(upEdge&&f.onGround){f.state='free';this.start(f,'backflip');return}
   return;
  }
  if(f.state==='attack'){
   const m=f.move;
   if(m&&m.n==='chargeup'&&(G||Input.btn.jmp||Input.peek('atk')||Input.peek('hvy')||(d.h&&f.mt>8))){f.endMove()}
   else{
    const b=Input.first(['atk','hvy','spc','jmp']);
    if(b&&this.cancellable(f)){Input.take(b);if(b==='jmp'){f.endMove();ai.jump=true;inp.jumpT=time;inp.cut=false}else this.attack(f,b,d,true)}
    return;
   }
  }
  if(f.state!=='free')return;
  if(G&&f.onGround){f.state='guard';f.guardT=0;f.guardDur=1e9;f.vx*=0.4;return}
  // déplacement
  const ax=Math.abs(Input.x)>.22?Input.x:0;
  ai.mv=ax?sgn(ax)*Math.min(1,Math.abs(ax)*1.25):0;if(ai.mv)ai.face=sgn(ai.mv);
  // saut (hauteur variable), traversée de passerelle
  if(Input.take('jmp')){if(d.down&&f.onGround&&f.standType()===8)ai.drop=true;else{ai.jump=true;inp.jumpT=time;inp.cut=false}}
  if(!f.onGround&&!Input.btn.jmp&&!inp.cut&&f.vy<-4&&time-inp.jumpT<26){f.vy*=0.55;inp.cut=true}
  const b=Input.first(['atk','hvy','spc']);if(b){Input.take(b);this.attack(f,b,d,false)}
 },
 cancellable(f){const m=f.move;if(!m)return true;if(f.hitConnected&&f.mt>=m.cancel)return true;return f.mt>=m.total-2.5},
 attack(f,b,d,chain){
  const I=INFO[f.key],air=!f.onGround;
  if(d.h)f.face=d.h;
  let n=null;
  if(b==='atk'){
   if(air)n=d.down?'axe':d.up?'airspin':this.chainNext(f,['airpunch','airkick','airspin'],chain);
   else if(d.up)n='uppercut';
   else if(d.down)n=this.downedFoe(f)?'stomp':'sweep';
   else n=this.chainNext(f,I.chain,chain);
  }else if(b==='hvy'){
   n=air?(d.down?I.air.d:d.up?I.air.u:I.air.n):(d.up?I.hv.u:d.down?I.hv.d:d.h?I.hv.f:I.hv.n);
  }else{
   n=d.up?I.sp.u:d.down?I.sp.d:I.sp.n;
  }
  n=this.fallback(f,n,b,air);
  if(!n){this.fizzle(f);return}
  this.start(f,n);
 },
 start(f,n){f.startMove(n);f.inp.last=n},
 chainNext(f,list,chain){
  const cur=f.move&&f.move.n,i=list.indexOf(cur);
  f.inp.chain=chain&&i>=0?(i+1)%list.length:0;
  return list[f.inp.chain];
 },
 can(f,n){
  const m=MOVES[n];if(!m)return false;if(f.cd[n]>0)return false;if((m.cost||0)>f.energy)return false;
  const air=!f.onGround;if(m.air===0&&air)return false;if(m.air===1&&!air)return false;
  if(m.req==='down'&&!this.downedFoe(f))return false;return true;
 },
 fallback(f,n,b,air){
  if(this.can(f,n))return n;
  const alts=air?(b==='atk'?['airpunch','airkick']:['airkick','airpunch']):b==='spc'?[]:b==='hvy'?['sidekick','roundhouse','cross']:['jab','cross'];
  for(const a of alts)if(this.can(f,a))return a;return null;
 },
 downedFoe(f){return fighters.some(o=>o!==f&&foe(f,o)&&o.present&&o.mode==='rag'&&!o.pinBy&&o.ragNearGround()&&Math.abs(o.cx()-f.x)<48&&Math.abs(o.fy()-f.y)<34)},
 super(f,d){
  const n=INFO[f.key].su;if(d.h)f.face=d.h;else if(f.target)f.face=sgn(f.target.cx()-f.x)||f.face;
  if(f.state==='attack')f.endMoveQuiet();f.state='free';
  f.startMove(n);f.energy=0;f.cd[n]=0;
 },
 fizzle(f){if(time-(f.inp.fz||0)<20)return;f.inp.fz=time;FX.ring(f.cx(),f.cy(),4,22,'#8b93a7',8,2);sfx('uiBack',.5)},
};
