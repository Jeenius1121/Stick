// ================= IA =================
const AI={
 validT(o,f){return o&&o.present&&!(o.ko&&o.mode==='rag')&&!o.hidden&&o.state!=='dead'&&o.state!=='leave'&&(!f||foe(f,o))},
 think(f,k){
  const ai=f.ai;ai.t-=k;ai.idle+=k;
  if(f.state==='hitstun'){
   if(f.taken>=4&&f.energy>=40&&Math.random()<0.05*k){f.state='free';f.energy-=40;f.startMove('burst')}
   return;
  }
  if(f.state==='attack'){this.comboLogic(f);return}
  if(f.state!=='free')return;
  if(Game.hold){ai.mv=0;return}
  if(f.A.passive){ai.mv=0;ai.jump=false;if(f.A.passive==='guard')this.threats(f);return}
  this.threats(f);
  if(f.state!=='free')return;
  if(ai.taunt&&f.onGround){ai.taunt=false;f.startMove('taunt');return}
  if(ai.counter){ai.counter=false;const t=this.nearest(f);if(t){f.face=sgn(t.cx()-f.x)||f.face;f.startMove(pick(['uppercut','spinkick','hook','dashpunch','sweep']));return}}
  if(ai.chaseT>0){ai.chaseT-=k;this.chase(f);if(f.state!=='free'||ai.chaseT>0)return}
  if(f.target&&!f.nav&&f.onGround&&this.validT(f.target))ai.face=sgn(f.target.cx()-f.x)||ai.face;
  if(f.nav)this.drive(f,k);
  if(f.onGround&&ai.mv&&!(f.nav&&f.nav.m==='down')){const d=sgn(ai.mv),c=Math.floor((f.x+d*15)/CELL),r=Math.floor(f.y/CELL);
   if((tAt(c,r)===0&&tAt(c,r+1)===0)||tAt(c,r)===11){const tg=f.target,below=ai.goalF===null?(tg&&this.validT(tg)&&tg.fy()-f.y>60):ai.goalF>floorOf(f.y-5);if(!below){ai.jump=true;if(Math.abs(f.vx)<2.5)f.vx=d*2.5}}}
  ai.roamT-=k;
  if(ai.goalF===null&&ai.stayT<=0&&Math.random()<0.01*k){const my=floorOf(f.y-5);if(fighters.filter(o=>o.present&&floorOf(o.fy()-5)===my).length>=3)ai.roamT=Math.min(ai.roamT,0)}
  if(ai.roamT<=0){ai.roamT=rnd(400,800);const my=floorOf(f.y-5);const same=fighters.filter(o=>o.present&&floorOf(o.fy()-5)===my).length;
   if(same>=3||Math.random()<0.6){const ok=x=>x!==closedF&&!blockedPath(my,x),up=[0,1,2,3].filter(x=>x<my&&ok(x)),all=[0,1,2,3].filter(x=>x!==my&&ok(x));if(!all.length){ai.goalF=null}else ai.goalF=(up.length&&Math.random()<0.85)?pick(up):pick(all.filter(x=>x!==3).length?all.filter(x=>x!==3):all);ai.goalT=900;f.nav=null}}
  if(ai.stayT>0)ai.stayT-=k;
  if(ai.goalF!==null&&(ai.goalF===closedF||blockedPath(floorOf(f.y-5),ai.goalF)))ai.goalF=null;
  if(ai.goalF!==null){ai.goalT-=k;const here=floorOf(f.y-5)===ai.goalF&&f.onGround;
   if(here){ai.stayT=rnd(600,1200);f.target=null;if(Math.random()<.3)f.startMove('taunt')}
   if(here||ai.goalT<=0)ai.goalF=null}
  if(f.state!=='free')return;
  if(ai.t<=0){ai.t=f.A.react*(0.6+Math.random()*0.9);this.decide(f)}
 },
 nearest(f){let b=null,bd=1e9;for(const o of fighters){if(o===f||!this.validT(o,f))continue;const d=Math.hypot(o.cx()-f.x,o.cy()-f.y+34);if(d<bd){bd=d;b=o}}return bd<120?b:null},
 usable(f,m,t,len){
  if(!m)return false;if(f.cd[m.n]>0)return false;
  if(m.req==='down'&&!(t.mode==='rag'&&!t.pinBy&&t.ragNearGround&&t.ragNearGround()))return false;if((m.cost||0)>f.energy)return false;
  const air=!f.onGround;if(m.air===0&&air)return false;if(m.air===1&&!air)return false;
  const dx=Math.abs(t.cx()-f.x),dy=t.fy()-f.y,s=len?1.35:1;
  return dx>=m.rng[0]/s&&dx<=m.rng[1]*s&&dy>=m.dy[0]*s&&dy<=m.dy[1]*s;
 },
 wt(f,n){const m=MOVES[n];return(m.w||1)*(f.A.w[n]??1)*(f.recent&&f.recent.includes(n)?0.35:1)},
 comboLogic(f){
  const d=f.move,ai=f.ai;if(ai.comboDone)return;
  const ready=(f.hitConnected&&f.mt>=d.cancel)||(f.forceNext&&f.mt>=d.total-1.5);
  if(!ready)return;
  ai.comboDone=true;f.forceNext=false;
  if(Math.random()>f.A.combo*(f.combo>7?0.75:1))return;
  const t=f.target;if(!this.validT(t))return;
  const opts=d.next.filter(n=>n==='CHASE'||this.usable(f,MOVES[n],t,true));
  const n=wpick(opts,n=>n==='CHASE'?3:this.wt(f,n));if(!n)return;
  f.face=sgn(t.cx()-f.x)||f.face;f.ai.face=f.face;
  if(n==='CHASE'){f.endMove();ai.chaseT=60;if(f.onGround){f.vy=-f.A.jump*1.02;f.onGround=false;f.jumps=1;FX.dust(f.x,f.y,6,3);sfx('jump',.6)}return}
  f.startMove(n);
 },
 chase(f){
  const t=f.target,ai=f.ai;if(!this.validT(t)){ai.chaseT=0;return}
  const dx=t.cx()-f.x,dy=t.cy()-(f.y-34);
  ai.mv=Math.abs(dx)>10?sgn(dx):0;ai.face=sgn(dx)||f.face;
  if(!f.onGround&&dy<-40&&f.vy>-3&&f.jumps>0)ai.dj=true;
  if(Math.hypot(dx,dy)<58){
   const c=['airpunch','airkick','airspin','axe','uppercut','shoryu','jab','knee'].filter(n=>this.usable(f,MOVES[n],t,true));
   const n=wpick(c,n=>this.wt(f,n));if(n){f.face=ai.face;f.startMove(n);ai.chaseT=0}
  }
 },
 threats(f){
  const A=f.A;
  for(const e of fighters){
   if(e===f||!e.present||e.state!=='attack'||!e.move||e.mode!=='norm'||!foe(f,e))continue;
   if(f.seen[e.id]===e.ms)continue;const m=e.move;if(e.mt>m.firstHit||m.firstHit>90)continue;
   const dx=f.x-e.x;if(Math.abs(dx)>m.rng[1]+30||Math.abs(f.y-e.y)>80)continue;if(sgn(dx)!==e.face&&Math.abs(dx)>12)continue;
   f.seen[e.id]=e.ms;const r=Math.random();
   if(r<A.block){f.state='guard';f.guardT=0;f.guardDur=Math.max(8,m.firstHit-e.mt)+8+Math.random()*10;f.face=sgn(e.x-f.x)||f.face;f.nav=null;return}
   if(r<A.block+A.dodge*0.55){this.dodge(f,e);return}
  }
  if(monster.alive()&&monster.state==='windup'&&!monster.seen.has(f)){const dx=f.x-monster.x;if(Math.abs(dx)<160&&(sgn(dx)===monster.face||Math.abs(dx)<30)&&Math.abs(f.y-monster.y)<90){monster.seen.add(f);if(Math.random()<A.dodge+A.block+0.25&&f.onGround){this.dodge(f,monster);return}}}
  for(const p of projs){
   if(p.dead||p.owner===f||(p.seen&&p.seen.has(f))||!foe(p.owner,f))continue;
   const dx=f.x-p.x;if(sgn(dx)!==sgn(p.vx)||Math.abs(dx)>150||Math.abs(f.y-34-p.y)>48)continue;
   (p.seen||(p.seen=new Set())).add(f);const r=Math.random();
   if(r<0.32&&f.onGround){f.ai.jump=true;f.ai.dj=Math.random()<.5;return}
   if(r<0.32+A.block){f.state='guard';f.guardT=10;f.guardDur=34;f.face=sgn(p.x-f.x)||f.face;return}
   if(r<0.8){f.face=sgn(p.x-f.x)||f.face;f.startMove(pick(['jab','cross','frontkick']));return}
  }
  for(const m of marks){
   if(m.f===f||(m.seen&&m.seen.has(f)))continue;
   if(Math.abs(m.x-f.x)<34&&Math.abs(m.y-f.y)<24){(m.seen||(m.seen=new Set())).add(f);
    if(Math.random()<A.dodge+0.3){f.ai.mv=sgn(f.x-m.x)||1;f.ai.face=f.ai.mv;f.ai.t=22;if(Math.random()<.5)f.ai.jump=true}}
  }
 },
 dodge(f,e){
  f.face=sgn(e.x-f.x)||f.face;const r=Math.random();
  if(r<0.45&&f.onGround)f.startMove('backflip');
  else if(r<0.75&&f.onGround){f.ai.jump=true;f.ai.mv=sgn(e.x-f.x)||1;f.ai.dj=true}
  else if(f.onGround)f.startMove('roll');
 },
 pickTarget(f){
  let best=null,bs=1e9;
  const stay=f.ai.stayT>0,my=floorOf(f.y-5);
  const cands=monster.alive()&&monster.state!=='enter'?fighters.concat([monster]):fighters;
  for(const o of cands){if(o===f||!this.validT(o,f))continue;const of=floorOf(o.fy()-5);if(stay&&of!==my)continue;if(blockedPath(my,of))continue;
   let s=Math.hypot(o.cx()-f.x,(o.fy()-f.y)*1.6)+((d=>d>0?d*420:-d*60)(floorOf(o.fy()-5)-floorOf(f.y-5)))+Math.random()*170;
   if(o===monster){if(!monster.foe(f))continue;s-=of===my?240:260}
   if(o.human)s-=Game.focusHuman;
   if(f.grudge===o&&f.grudgeT>0)s-=200;if(o.target===f)s-=70;
   else if(o.target&&o.target!==f&&o.target.target===o)s+=180;
   if(s<bs){bs=s;best=o}}
  return best;
 },
 decide(f){
  const ai=f.ai,A=f.A;
  ai.retT-=A.react*1.2;
  if(!this.validT(f.target,f)||ai.retT<=0||ai.idle>600){f.target=this.pickTarget(f);ai.retT=rnd(90,220);if(ai.idle>600)ai.idle=300}
  // bonus à ramasser à proximité
  const pu=PU.near(f,f.target&&this.validT(f.target)?Math.min(320,Math.hypot(f.target.cx()-f.x,f.target.fy()-f.y)):320);
  if(pu&&f.onGround&&Math.random()<.7){const d=pu.x-f.x;ai.mv=Math.abs(d)>6?sgn(d):0;ai.face=ai.mv||f.face;if(pu.y<f.y-40&&Math.abs(d)<60)ai.jump=true;if(ai.mv)this.handleObstacle(f,ai.mv,null);ai.t=12;return}
  if(f.nav&&!f.onGround)return;
  const t=f.target,gm=floorOf(f.y-5);
  if(ai.goalF!==null&&ai.goalF!==gm&&!(t&&floorOf(t.fy()-5)===gm&&Math.abs(t.cx()-f.x)<70&&Math.random()<.5)){
   const pt={cx:()=>f.x+rnd(-200,200),fy:()=>ai.goalF*FH+FH};
   if(ai.goalF<gm)this.planUp(f,pt);else this.planDown(f,pt);return}
  if(!t){this.wander(f);return}
  const dx=t.cx()-f.x,dy=t.fy()-f.y,adx=Math.abs(dx);
  const myF=floorOf(f.y-5),tF=floorOf(t.fy()-5);
  ai.face=sgn(dx)||f.face;

  if(f.energy>=100&&f.onGround&&Math.random()<0.15){
   const s=wpick(['rush','meteor','beam'],n=>(A.sup[n]??1)*(this.usable(f,MOVES[n],t,false)?1:0));
   if(s){f.face=ai.face;f.startMove(s);return}
  }
  if(myF===tF||Math.abs(dy)<70){
   f.nav=null;
   if(A.kite&&adx<A.kite*0.55&&Math.random()<0.4){ai.mv=-ai.face;if(Math.random()<.25&&f.onGround)ai.jump=true;if(this.obstacle(f,-ai.face))ai.mv=0}
   const c=MOVE_AI.filter(m=>this.usable(f,m,t,false));
   const closeIn=!A.kite&&adx>48&&Math.random()<0.72;
   if(c.length&&!closeIn&&Math.random()<A.aggro){
    const m=wpick(c,m=>this.wt(f,m.n)*(adx<45&&m.rng[1]<70?1.6:1)*(m.req==='down'?2:1)*(!A.kite&&m.rng[0]>=30?0.45:1));
    if(m){f.face=ai.face;f.startMove(m.n);ai.idle=Math.max(0,ai.idle-60);return}
   }
   const want=A.kite||14;
   if(!(A.kite&&adx<A.kite*0.55)){ai.mv=adx>want+10?ai.face:0}
   if(ai.mv)this.handleObstacle(f,sgn(ai.mv),t);
   if(f.onGround&&dy<-60&&adx<130){ai.jump=true;ai.dj=dy<-110;ai.mv=ai.face}
   else if(f.onGround&&dy>50&&adx<60&&f.standType()===8)ai.drop=true;
   else if(f.onGround&&Math.random()<A.aerial*0.15&&adx<180&&adx>50){ai.jump=true;ai.mv=ai.face}
   if(adx>240&&f.energy<85&&f.onGround&&Math.random()<0.05){f.startMove('chargeup');return}
   if(Math.random()<0.004&&f.onGround&&adx>120)f.startMove('taunt');
   return;
  }
  if(f.onGround&&!(f.cd.teleport>0)&&(A.w.teleport??1)>0&&Math.random()<0.07*(A.w.teleport??1)){f.startMove('teleport');return}
  if(dy<0)this.planUp(f,t);else this.planDown(f,t);
 },
 wander(f){const ai=f.ai;ai.mv=pick([-1,0,1]);ai.face=ai.mv||f.face;if(f.onGround&&Math.random()<.2)ai.jump=true;if(ai.mv)this.handleObstacle(f,ai.mv,null);ai.t=30;
  if(f.energy<90&&f.onGround&&Math.random()<0.15)f.startMove('chargeup')},
 obstacle(f,dir){const c=Math.floor((f.x+dir*14)/CELL),rb=Math.floor((f.y-3)/CELL),ra=Math.floor((f.y-62)/CELL);for(let r=rb;r>=ra;r--)if(solidCR(c,r))return{c,rb};return null},
 handleObstacle(f,dir,t){
  const o=this.obstacle(f,dir);if(!o)return;
  let h=0,r=o.rb;while(solidCR(o.c,r)&&h<12){h++;r--}
  let clear=true;for(let rr=r;rr>r-4;rr--)if(solidCR(o.c,rr)||solidCR(Math.floor(f.x/CELL),rr)){clear=false;break}
  if(h<=6&&clear){if(f.onGround){f.ai.jump=true;if(h>3)f.ai.dj=true}return}
  if(!f.onGround)return;
  f.face=dir;f.ai.face=dir;f.ai.mv=0;
  const ms=['frontkick','spinkick','hook','cross','palm','dashpunch'].filter(n=>!(f.cd[n]>0)&&(f.A.w[n]??1)>0);
  if(f.A.kite&&!(f.cd.beam>0)&&f.energy>=50&&Math.random()<.4)ms.push('beam');
  f.startMove(pick(ms));
 },
 planUp(f,t){
  const myF=floorOf(f.y-5);if(myF===0){f.ai.mv=sgn(t.cx()-f.x);return}
  const row=myF*12;
  if(f.nav&&(f.nav.m==='up'&&f.nav.row===row||!f.onGround))return;
  const gs=gapsUp(row);
  let best=null,bs=1e9;for(const g of gs){const s=Math.abs(g.x-f.x)+Math.abs(g.x-t.cx())*0.35;if(s<bs){bs=s;best=g}}
  if(f.onGround&&!(f.cd.superjump>0)&&this.canSuper(f,row)&&(!best||Math.abs(best.x-f.x)>200||Math.random()<0.3)){this.superJump(f,row,t);return}
  if(!best||(f.A.breaker&&Math.random()<0.2)){this.breakUp(f,t);return}
  f.nav={m:'up',row,hx:best.x,ph:0,T:0,tries:0,jt:0};
 },
 landSide(f,row,t){
  const c0=Math.floor(f.x/CELL);let L=99,R=99;
  for(let d=1;d<12;d++){if(L===99&&tAt(c0-d,row)!==0)L=d;if(R===99&&tAt(c0+d,row)!==0)R=d}
  const pref=t&&t.present?sgn(t.cx()-f.x):0;
  if(pref<0&&L<=R+2)return -1;if(pref>0&&R<=L+2)return 1;return L<R?-1:1;
 },
 canSuper(f,row){
  const c=Math.floor(f.x/CELL),rf=Math.floor((f.y-1)/CELL);
  for(let r=rf-4;r>row;r--)for(const cc of [c-1,c,c+1])if(solidCR(cc,r))return false;
  const t=tAt(c,row);return t!==6&&t!==1&&t!==10&&t!==11;
 },
 superJump(f,row,t){
  f.ai.mv=0;f.vx=0;f.startMove('superjump');f.cd.superjump=90;
  f.nav={m:'up',row,hx:f.x,ph:2,T:0,tries:0,jt:0,side:this.landSide(f,row,t)};
 },
 breakUp(f,t){
  if(f.onGround&&!(f.cd.shoryu>0)){f.ai.mv=0;f.startMove('shoryu');return}
  this.wander(f);
 },
 planDown(f,t){
  const myF=floorOf(f.y-5);if(myF===3)return;const row=(myF+1)*12;
  if(f.nav&&(f.nav.m==='down'&&f.nav.row===row||!f.onGround))return;
  const gs=gaps(row);
  if((!gs.length||(f.A.breaker&&Math.random()<0.25)||Math.random()<0.05)&&f.onGround&&!(f.cd.groundslam>0)){f.startMove('groundslam');return}
  if(!gs.length){this.wander(f);return}
  let best=null,bs=1e9;for(const g of gs){const s=Math.abs(g.x-f.x)+Math.abs(g.x-t.cx())*0.3;if(s<bs){bs=s;best=g}}
  f.nav={m:'down',row,hx:best.x,ph:0,T:0,plat:best.plat};
 },
 drive(f,k){
  const n=f.nav,ai=f.ai;n.T+=k;if(n.T>360){f.nav=null;return}
  const t=f.target;
  if(n.m==='up'){
   const slabTop=n.row*CELL;
   if(n.ph===0&&f.onGround&&floorOf(f.y-5)*12!==n.row){f.nav=null;return}
   if(n.ph===0){const dx=n.hx-f.x;
    if(Math.abs(dx)>5){ai.mv=sgn(dx);ai.face=sgn(dx);this.handleObstacle(f,sgn(dx),t)}
    else{ai.mv=0;f.vx*=0.5;if(f.onGround){ai.jump=true;n.ph=1;n.jt=n.T}}}
   else if(n.ph===1){const dx=n.hx-f.x;ai.mv=Math.abs(dx)>3?sgn(dx)*0.5:0;
    if(!f.onGround&&f.vy>-3&&f.jumps>0)ai.dj=true;
    if(f.y<slabTop-3){n.ph=2;n.side=this.landSide(f,n.row,t)}
    else if(f.onGround&&n.T-n.jt>12){n.ph=0;if(++n.tries>2){f.nav=null;this.breakUp(f,t)}}}
   else{if(n.side===undefined)n.side=this.landSide(f,n.row,t);ai.mv=n.side;ai.face=n.side;if(f.onGround&&f.y<=slabTop+1)f.nav=null;else if(f.y>slabTop+40)n.ph=0}
  }else{
   if(floorOf(f.y-5)>=n.row/12){f.nav=null;return}
   const dx=n.hx-f.x;
   if(Math.abs(dx)>6){ai.mv=sgn(dx);ai.face=sgn(dx);this.handleObstacle(f,sgn(dx),t)}
   else{ai.mv=0;if(f.onGround&&f.standType()===8)ai.drop=true;else if(f.onGround&&n.T>90)ai.mv=sgn(dx)||1}
  }
 },
};
