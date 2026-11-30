// ================= COMBATTANTS =================
const ARCH={
 BRAISE:{name:'Braise',col:'#ff5a3c',spd:2.9,jump:12,react:9,block:.3,dodge:.1,combo:.75,aggro:.85,aerial:.25,weight:1.2,dmg:1.15,lw:5,kite:0,breaker:1,wall:0,ball:'fire',
  w:{headbutt:1.8,hammer:2,haymaker:2,shoulder:1.8,lariat:1.8,bodyblow:1.5,stomp:1.6,mill:1.2,lowkick:.8,flashkick:.4,dropkick:.6,bicycle:.5,flyknee:.8,hook:1.6,uppercut:1.5,groundslam:2,airslam:1.6,grab:2.2,dashpunch:1.3,shoryu:1.6,palm:.5,kiball:.5,beam:0,lightning:0,shuriken:0,teleport:0,tornado:.6,divekick:.6,knee:1.4,elbow:1.4},sup:{rush:2,meteor:1.5,beam:0}},
 OMBRE:{name:'Ombre',col:'#33c9ff',spd:4,jump:12.6,react:6,block:.25,dodge:.45,combo:.9,aggro:.8,aerial:.45,weight:.9,dmg:1,lw:4,kite:0,wall:1,ball:'ki',
  w:{backfist:1.6,lowkick:1.5,sidekick:1.3,flashkick:1.6,flurry:2,crescent:1.4,dropkick:1.2,bicycle:1.4,mill:1.2,haymaker:.5,shoulder:.6,jab:1.3,cross:1.2,spinkick:1.7,sweep:1.6,tornado:1.6,teleport:2.2,shuriken:2.2,dashpunch:1.6,divekick:1.6,airspin:1.4,kiball:0,beam:0,lightning:0,groundslam:.4,palm:.3},sup:{rush:2,meteor:.5,beam:0}},
 ECLAT:{name:'Éclat',col:'#b46bff',spd:3.1,jump:12,react:8,block:.35,dodge:.3,combo:.7,aggro:.72,aerial:.3,weight:1,dmg:1,lw:4.2,kite:150,wall:0,ball:'ki',
  w:{sidekick:1.2,backfist:1.1,crescent:1.1,stomp:1.2,kiball:2.6,beam:1.6,lightning:2.2,palm:2.2,teleport:1.2,grab:.5,groundslam:.4,shuriken:0,shoryu:.5},sup:{rush:.6,meteor:.6,beam:2.5}},
 VOLT:{name:'Volt',col:'#ffd23c',spd:3.7,jump:13.2,react:7,block:.2,dodge:.35,combo:.85,aggro:.8,aerial:.65,weight:.95,dmg:1,lw:4,kite:0,wall:1,ball:'elec',
  w:{flyknee:2,dropkick:2,bicycle:2,flashkick:1.8,crescent:1.5,elbowdrop:1.6,lowkick:1.2,haymaker:.5,airkick:1.8,airpunch:1.5,airspin:1.6,axe:1.8,divekick:2,tornado:1.8,roundhouse:1.4,shoryu:1.1,lightning:.7,kiball:.6,shuriken:0,beam:0,groundslam:.8},sup:{rush:1,meteor:2,beam:.4}},
 JADE:{name:'Jade',col:'#47f59a',spd:3.7,jump:12.8,react:7,block:.3,dodge:.35,combo:.85,aggro:.88,aerial:.45,weight:1,dmg:1.1,lw:4.4,kite:0,wall:1,ball:'ki',w:{},sup:{rush:1.2,meteor:1,beam:1}},
 NOVA:{name:'Nova',col:'#ff4fa3',spd:3.9,jump:13.4,react:6.5,block:.2,dodge:.5,combo:.88,aggro:.82,aerial:.7,weight:.85,dmg:.95,lw:3.8,kite:0,wall:1,ball:'ki',
  w:{flashkick:1.8,crescent:1.6,bicycle:1.8,tornado:2,airspin:1.8,airkick:1.6,divekick:1.6,dropkick:1.4,backfist:1.3,shuriken:1.6,teleport:1.6,mill:1.4,kiball:0,beam:0,lightning:0,grab:.5,groundslam:.3,haymaker:.3,shoulder:.3,lariat:.3},sup:{rush:1,meteor:2,beam:0}},
 TITAN:{name:'Titan',col:'#d6914a',spd:2.35,jump:11.2,react:10,block:.42,dodge:.05,combo:.65,aggro:.9,aerial:.12,weight:1.6,dmg:1.3,lw:6.4,kite:0,breaker:1,wall:0,ball:'fire',armor:7.5,
  w:{grab:3,hammer:2.4,lariat:2.2,shoulder:2,headbutt:2,haymaker:2,groundslam:2.4,airslam:2,stomp:2,bodyblow:1.6,palm:1.2,uppercut:1.4,shoryu:1,flashkick:0,dropkick:0,bicycle:0,tornado:0,divekick:.3,airspin:.4,flurry:.4,mill:.6,kiball:.2,beam:0,lightning:0,shuriken:0,teleport:0,flyknee:.3,crescent:.2},sup:{rush:1.6,meteor:1.6,beam:0}},
 GIVRE:{name:'Givre',col:'#bfe8ff',spd:3.3,jump:12.2,react:7,block:.4,dodge:.3,combo:.78,aggro:.72,aerial:.3,weight:1.05,dmg:1,lw:4.2,kite:110,wall:0,ball:'ice',
  w:{kiball:2.2,palm:1.8,sidekick:1.5,lowkick:1.4,backfist:1.2,sweep:1.6,crescent:1.2,lightning:1.2,beam:1.2,teleport:.6,shuriken:0,grab:.8,groundslam:.6},sup:{rush:.6,meteor:.4,beam:2.4}},
};
// fiche de chaque combattant : présentation, statistiques (1-5), déblocage et coups du joueur
const INFO={
 BRAISE:{title:'La brute ardente',bio:'Cogneur au sang chaud : prises, coups de massue et poings enflammés. Lent, mais chaque coup fait trembler la tour.',st:[5,2,4,2],style:'Corps à corps · Prises',
  chain:['jab','cross','hook','haymaker'],hv:{n:'haymaker',f:'shoulder',u:'shoryu',d:'groundslam'},air:{n:'bicycle',d:'airslam',u:'tornado'},sp:{n:'kiball',u:'shoryu',d:'chargeup'},su:'rush'},
 OMBRE:{title:'Le ninja fantôme',bio:'Le plus rapide de la tour. Shurikens, téléportations et rafales de coups : il frappe là où on ne l’attend pas.',st:[2,5,2,4],style:'Vitesse · Feintes',
  chain:['jab','jab2','flurry','spinkick'],hv:{n:'spinkick',f:'dashpunch',u:'flashkick',d:'sweep'},air:{n:'airspin',d:'divekick',u:'tornado'},sp:{n:'shuriken',u:'teleport',d:'chargeup'},su:'rush'},
 ECLAT:{title:'La mage d’énergie',bio:'Elle garde ses distances et pilonne à coups de sphères, de foudre et de rayons. Redoutable de loin, fragile de près.',st:[3,3,3,5],style:'Distance · Énergie',
  chain:['jab','cross','palm'],hv:{n:'sidekick',f:'dashpunch',u:'shoryu',d:'sweep'},air:{n:'airkick',d:'axe',u:'airspin'},sp:{n:'kiball',u:'teleport',d:'lightning'},su:'beam'},
 VOLT:{title:'L’acrobate électrique',bio:'Toujours en l’air : coups de genou volants, ciseaux et plongeons. Il électrise tout ce qu’il touche.',st:[3,4,2,4],style:'Aérien · Électrique',
  chain:['jab','cross','knee','flyknee'],hv:{n:'roundhouse',f:'dropkick',u:'flashkick',d:'groundslam'},air:{n:'bicycle',d:'divekick',u:'tornado'},sp:{n:'kiball',u:'lightning',d:'chargeup'},su:'meteor'},
 JADE:{title:'La touche-à-tout',bio:'Équilibrée en tout, elle s’adapte à chaque adversaire. Rayon d’énergie dévastateur en super attaque.',st:[3,4,3,3],style:'Polyvalente',unlock:{lvl:3,coins:400},
  chain:['jab','jab2','cross','hook','uppercut'],hv:{n:'roundhouse',f:'dashpunch',u:'shoryu',d:'groundslam'},air:{n:'airkick',d:'axe',u:'airspin'},sp:{n:'kiball',u:'teleport',d:'palm'},su:'beam'},
 NOVA:{title:'L’étoile filante',bio:'Gymnaste insaisissable qui enchaîne vrilles, ciseaux et tornades. Légère : elle vole loin quand on la touche.',st:[2,5,1,5],style:'Acrobaties · Combos aériens',unlock:{lvl:5,coins:700},
  chain:['jab','backfist','crescent','spinkick'],hv:{n:'crescent',f:'dropkick',u:'flashkick',d:'sweep'},air:{n:'airspin',d:'divekick',u:'tornado'},sp:{n:'shuriken',u:'teleport',d:'tornado'},su:'meteor'},
 TITAN:{title:'Le colosse de bronze',bio:'Une montagne de muscles. Son armure encaisse les petits coups sans broncher pendant qu’il frappe : impossible de l’interrompre.',st:[5,1,5,2],style:'Armure · Puissance',unlock:{lvl:8,coins:1000},
  chain:['jab','cross','headbutt','hammer'],hv:{n:'hammer',f:'lariat',u:'shoryu',d:'groundslam'},air:{n:'airpunch',d:'airslam',u:'airspin'},sp:{n:'palm',u:'groundslam',d:'chargeup'},su:'rush'},
 GIVRE:{title:'Le sorcier de glace',bio:'Ses sphères de glace gèlent net l’adversaire, le temps de placer la suite. Patient, précis, glacial.',st:[3,3,4,4],style:'Contrôle · Gel',unlock:{lvl:12,coins:1400},
  chain:['jab','lowkick','backfist','sidekick'],hv:{n:'sidekick',f:'dashpunch',u:'flashkick',d:'sweep'},air:{n:'airkick',d:'axe',u:'airspin'},sp:{n:'kiball',u:'palm',d:'lightning'},su:'beam'},
};
const ROSTER=Object.keys(ARCH);
// niveaux de difficulté de l'IA
const DIFF={
 facile:{n:'Facile',react:1.9,block:.35,dodge:.4,combo:.45,aggro:.55,dmg:.7},
 normal:{n:'Normal',react:1.3,block:.75,dodge:.75,combo:.8,aggro:.8,dmg:.88},
 difficile:{n:'Difficile',react:1,block:1,dodge:1,combo:1,aggro:1,dmg:1},
 legende:{n:'Légende',react:.72,block:1.35,dodge:1.3,combo:1.15,aggro:1.08,dmg:1.12},
};
function archFor(key,diff){
 const b=ARCH[key],m=DIFF[diff];if(!m)return b;
 return Object.assign({},b,{react:b.react*m.react,block:Math.min(.72,b.block*m.block),dodge:Math.min(.7,b.dodge*m.dodge),combo:Math.min(.97,b.combo*m.combo),aggro:Math.min(.98,b.aggro*m.aggro),dmg:b.dmg*m.dmg});
}
let MSER=0;
const KO_DOWN=150;

class Fighter{
 constructor(id,key,o={}){
  this.id=id;this.key=key;this.A=o.diff?archFor(key,o.diff):ARCH[key];this.name=this.A.name;this.col=o.color||this.A.col;this.dark=shade(this.col,.55);this.glowC=rgba(this.col,.2);
  this.human=!!o.human;this.team=o.team||0;this.spawnF=o.spawnF;this.maxHits=o.maxHits||RULES.koHits;this.stocks=o.stocks??Infinity;this.out=false;this.guest=!!o.guest;this.diff=o.diff||null;
  this.st={dmg:0,kos:0,deaths:0,maxCombo:0,parries:0,supers:0,landed:0};this.buff={rage:0,speed:0,shield:0};this.frozen=0;this.inp={chain:0,lastA:-99};
  this.x=W/2;this.y=H/2;this.vx=0;this.vy=0;this.face=1;this.onGround=false;this.jumps=2;this.wall=0;this.wallSliding=false;
  this.state='free';this.mode='norm';this.present=false;this.respawnT=o.respawnT??(20+id*28);
  this.pose=POSES.stance.slice();this.pFrom=this.pose.slice();this.pTo=POSES.stance;this.bt=0;this.bd=1;this.hurtPose=POSES.hurt;
  this.J=Array.from({length:11},()=>({x:0,y:0}));
  this.rag=Array.from({length:11},()=>({x:0,y:0,vx:0,vy:0,ox:0,oy:0,ivx:0,ivy:0,cx:0,cy:0}));
  this.move=null;this.mt=0;this.kfi=-1;this.hitWins=[];this.envT=[];this.hitConnected=false;this.forceNext=false;this.cd={};this.holdT=0;this.landFired=false;
  this.energy=25;this.dmg=0;this.hits=0;this.koOut=false;this.ko=false;this.stun=0;this.hitstop=0;this.flash=0;this.inv=0;
  this.guardT=0;this.guardDur=0;this.guardHP=0;this.combo=0;this.comboT=0;this.taken=0;this.juggle=0;
  this.target=null;this.grudge=null;this.grudgeT=0;this.seen={};
  this.ai={t:0,mv:0,face:0,jump:false,dj:false,drop:false,retT:0,chaseT:0,comboDone:false,counter:false,idle:0,roamT:rnd(500,1100),goalF:null,goalT:0,stayT:0};this.nav=null;
  this.heat=0;this.kos=0;this.sx=1;this.rot=0;this.flipT=-1;this.flipDir=1;this.trail=[];this.trailOn=false;
  this.ph=0;this.dropT=0;this.lowGrav=false;this.pinBy=null;this.grabbed=null;this.rushT=null;this.pinMode='h2';
  this.downT=0;this.ragT=0;this.still=0;this.ragPow=0;this.getT=0;this.snap=null;this.impactCd=0;
  this.hidden=false;this.diveV=null;this.meteor=false;this.charging=false;this.entering=false;this.hbOn=false;this.hbx=0;this.hby=0;this.hbr=0;
  this.rib=[{x:0,y:0},{x:0,y:0},{x:0,y:0},{x:0,y:0}];this.ms=0;
 }
 cx(){return this.mode==='rag'?this.rag[2].x:this.x}
 cy(){return this.mode==='rag'?(this.rag[1].y+this.rag[2].y)/2:this.y-34}
 fy(){if(this.mode!=='rag')return this.y;let m=-1e9;for(const p of this.rag)if(p.y>m)m=p.y;return m}
 hurt(cx,cy,r){
  if(!this.present||this.inv>0||this.hidden)return false;
  if(this.mode==='rag'){for(const i of [0,1,2,7,9]){const p=this.rag[i];if((p.x-cx)**2+(p.y-cy)**2<(r+8)**2)return true}return false}
  const nx=clamp(cx,this.x-9,this.x+9),ny=clamp(cy,this.y-66,this.y);return (nx-cx)**2+(ny-cy)**2<r*r;
 }
 bodyBlocked(){for(const dx of [-7,7])for(let yy=this.y-62;yy<=this.y-3;yy+=19)if(solidXY(this.x+dx,yy))return true;return false}
 standType(){return tAt(Math.floor(this.x/CELL),Math.floor(this.y/CELL))}

 // ---------- apparition ----------
 spawn(){
  const sp=findSpot(-1,this.spawnF),x=sp.x,y=sp.y;
  Object.assign(this,{x,y,vx:0,vy:3,present:true,mode:'norm',state:'free',ko:false,dmg:0,energy:this.human?40:30,inv:70,entering:true,hidden:false,juggle:0,taken:0,downT:0,pinBy:null,fingerPin:null,hits:0,koOut:false,nav:null,sx:1,rot:0,frozen:0,combo:0});
  this.buff.rage=this.buff.speed=this.buff.shield=0;
  this.pose=POSES.tuck.slice();this.endMoveQuiet();this.solve();
  FX.glow(x,y-40,140,this.col,20);FX.ring(x,y-40,6,70,this.col,18,4);FX.sparks(x,y-40,14,this.col,7,null,0,18,2);sfx('tele',.8);
  if(this.back){this.back=false;this.heat=Math.max(this.heat,4);FX.text(x,y-90,this.name.toUpperCase()+' REVIENT !',this.col,22,80)}
  hudDirty=true;
 }
 vanish(){
  for(let i=0;i<5;i++){const p=this.rag[rint(0,10)];FX.embers(p.x,p.y,4,this.col,2)}
  FX.glow(this.cx(),this.cy(),90,this.col,20);FX.smoke(this.cx(),this.cy(),6,12,'#30333d');
  for(const p of this.rag)FX.fire(p.x,p.y,2,9,0.6,this.col);
  this.fingerPin=null;this.present=false;this.mode='norm';this.ko=false;this.respawnT=RULES.respawn;this.back=true;this.pinBy=null;this.state='free';hudDirty=true;
  if(this.stocks<=0){this.out=true;this.respawnT=Infinity;this.back=false;FX.text(this.cx(),this.cy()-60,this.name.toUpperCase()+' ÉLIMINÉ !',this.col,22,80)}
  if(this.guest){this.respawnT=Infinity;this.back=false;this.koOut=false;this.active=false;FX.text(this.cx(),this.cy()-60,this.name.toUpperCase()+' ÉLIMINÉ !',this.col,22,80)}
  HOOK.vanish(this);
 }

 leave(){
  this.releaseHeld();FX.glow(this.x,this.y-40,160,this.col,22);FX.ring(this.x,this.y-40,6,80,this.col,18,4);FX.smoke(this.x,this.y-30,10,14,'#30333d');
  FX.text(this.x,this.y-90,this.name.toUpperCase()+" S'EN VA",this.col,20,80);sfx('tele');
  this.fingerPin=null;this.present=false;this.respawnT=Infinity;this.active=false;this.endMoveQuiet();this.state='free';
  for(const o of fighters)if(o.target===this)o.target=null;
 }
 // ---------- coups ----------
 startMove(n){
  const d=MOVES[n];if(!d)return;
  this.endMoveQuiet();
  this.move=d;this.mt=-0.001;this.kfi=-1;this.hitWins=d.h.map(()=>[]);this.envT=[];this.hitConnected=false;this.forceNext=false;
  this.holdT=0;this.landFired=false;this.state='attack';this.ms=++MSER;(this.recent||(this.recent=[])).push(n);if(this.recent.length>5)this.recent.shift();this.trail.length=0;
  if(d.cd)this.cd[n]=d.cd;if(d.cost)this.energy=Math.max(0,this.energy-d.cost);
 }
 releaseHeld(){if(this.grabbed){this.grabbed.pinBy=null;this.grabbed=null}if(this.rushT){this.rushT.pinBy=null;this.rushT=null}}
 endMoveQuiet(){
  if(this.move){this.releaseHeld();this.move=null;this.sx=1;if(this.flipT<0)this.rot=0;this.charging=false;this.diveV=null;this.meteor=false;if(this.hidden){this.hidden=false;this.inv=0}}
  this.ai.comboDone=false;this.landFired=false;this.trailOn=false;this.hbOn=false;
 }
 endMove(){this.endMoveQuiet();this.state='free'}
 fireLand(){for(const e of this.move.ev)if(e[0]==='land')EV[e[1]](this)}
 stepMove(k){
  const d=this.move,prev=this.mt;let next=prev+k;
  let i=Math.max(0,this.kfi);
  for(;;){
   const kf=d.kf[i];
   if(kf.hold&&next>=kf.start){
    if(this.onGround&&next>kf.start+1){if(!this.landFired){this.landFired=true;this.fireLand();if(this.move!==d)return}if(next<kf.start+kf.dur)next=kf.start+kf.dur}
    else if(!this.onGround){this.holdT+=k;if(this.holdT<90&&next>=kf.start+kf.dur-0.01)next=kf.start+kf.dur-0.01}
   }
   if(i<d.kf.length-1&&next>=d.kf[i+1].start)i++;else break;
  }
  this.mt=next;
  if(i!==this.kfi){this.kfi=i;const kf=d.kf[i];this.pFrom=this.pose.slice();this.pTo=kf.p;this.bt=0;this.bd=kf.blend}
  for(const e of d.ev){if(typeof e[0]==='number'&&e[0]>prev&&e[0]<=next){EV[e[1]](this);if(this.move!==d)return}}
  for(const v of d.v){
   const f0=v[0],mode=v[3];
   if(mode==='keep'||mode==='keepx'){if(next>=f0&&next<(v[4]??1e9)){this.vx=v[1]*this.face;if(mode==='keep'){this.vy=v[2];this.onGround=false}}continue}
   if(f0>prev&&f0<=next){
    if(mode==='set'){this.vx=v[1]*this.face;this.vy=v[2];if(v[2]<0)this.onGround=false}
    else if(mode==='setx')this.vx=v[1]*this.face;
    else{this.vx+=v[1]*this.face;this.vy+=v[2];if(v[2]<0)this.onGround=false}
   }
  }
  if(this.diveV&&d.kf[i].hold){this.vx=this.diveV.x;this.vy=this.diveV.y}
  if(d.float&&next>=d.float[0]&&next<d.float[1]){this.lowGrav=true;this.vy*=Math.pow(0.86,k)}
  if(d.turn){const [a,b,n]=d.turn,p=clamp((next-a)/(b-a),0,1);this.sx=Math.cos(TAU*n*p);if(Math.abs(this.sx)<0.12)this.sx=0.12*sgn(this.sx)}
  if(d.rot){const [a,b,n]=d.rot,p=clamp((next-a)/(b-a),0,1);this.rot=-this.face*TAU*n*easeOut(p)}
  if(d.ghost&&next>=d.ghost[0]&&next<d.ghost[1]&&Math.floor(next)!==Math.floor(prev)&&Math.floor(next)%2===0)FX.ghost(this);
  if(d.inv&&next>=d.inv[0]&&next<d.inv[1])this.inv=Math.max(this.inv,1.5);
  if(d.firstHit-2>prev&&d.firstHit-2<=next)sfx('swish',.8);
  let near=false;
  for(let w=0;w<d.h.length;w++){const h=d.h[w];
   if(next>=h.f-2&&next<h.f+h.n)near=true;
   if(next>=h.f&&next<h.f+h.n){this.hitbox(h,w);if(this.move!==d)return}}
  this.trailOn=near;
  if(next>=d.total)this.endMove();
 }
 hitbox(h,w){
  const p=this.J[LIMB[h.l]];let x=p.x,y=p.y;if(h.off){x+=h.off[0]*this.face;y+=h.off[1]}const mv=this.move;
  this.hbOn=true;this.hbx=x;this.hby=y;this.hbr=h.r;
  for(const t of fighters){
   if(t===this||!t.present||t.inv>0||t.hidden||t.pinBy||(t.ko&&t.mode==='rag')||!foe(this,t))continue;
   if(this.hitWins[w].includes(t))continue;
   if(t.hurt(x,y,h.r)){this.hitWins[w].push(t);this.resolve(t,h,x,y);if(this.move!==mv)return}
  }
  if(monster.alive()&&!this.hitWins[w].includes(monster)&&monster.hurt(x,y,h.r)){this.hitWins[w].push(monster);monster.takeHit((h.d||4)*this.A.dmg,this,x,y,sgn(monster.x-this.x)||this.face)}
  if(h.e){const last=this.envT[w];if(last===undefined||this.mt-last>=6){this.envT[w]=this.mt;
   if(envHit(x,y,h.er||h.r+3,h.e*this.A.dmg,this.face,this)&&!this.hitConnected)this.hitstop=Math.max(this.hitstop,2)}}
  for(const pr of projs){if(pr.owner===this||pr.dead)continue;
   if((pr.x-x)**2+(pr.y-y)**2<(h.r+pr.r+4)**2){pr.owner=this;pr.vx=-pr.vx*1.25;pr.vy*=-.4;pr.col=this.col;pr.life=Math.max(pr.life,90);
    FX.sparks(pr.x,pr.y,10,'#ffffff',7);FX.text(pr.x,pr.y-24,'RENVOI !',this.col,20);sfx('block');this.hitstop=Math.max(this.hitstop,4)}}
 }
 resolve(t,h,x,y){
  const ddx=t.cx()-this.x,dir=Math.abs(ddx)>4?sgn(ddx):this.face;
  if(t.state==='attack'&&t.hbOn&&!h.grab&&!h.rush&&Math.hypot(t.hbx-x,t.hby-y)<t.hbr+h.r+8){clash(this,t,(x+t.hbx)/2,(y+t.hby)/2);return}
  if(t.mode==='norm'&&t.state==='guard'&&t.face===-dir&&!h.unblock){blockHit(t,this,h,dir,x,y);return}
  if(h.grab){if(t.mode==='norm')startGrab(this,t);return}
  if(h.rush){startRush(this,t);return}
  applyHit(t,this,h,dir,x,y);
 }

 // ---------- boucle ----------
 update(k){
  if(!this.present){this.respawnT-=k;if(this.respawnT<=0)this.spawn();return}
  if(this.guest){this.leaveT-=k;if(this.leaveT<=0&&this.mode==='norm'&&this.state!=='attack'&&!this.koOut){this.leave();return}}
  this.fl=floorOf((this.mode==='rag'?this.rag[2].y:this.y)-5);this.env=FMOD[floorTheme[this.fl]]||{};
  if(this.burnCd>0)this.burnCd-=k;
  if(this.env.regen&&!this.ko&&this.energy<100){this.energy=Math.min(100,this.energy+this.env.regen*k);if(Math.random()<0.05*k)FX.sparks(this.x+rnd(-10,10),this.y-rnd(10,60),1,'#ffcf8a',1.5,-Math.PI/2,0.6,20,1.4)}
  this.inv=Math.max(0,this.inv-k);this.flash=Math.max(0,this.flash-k);this.heat*=Math.pow(.985,k);
  if(this.frozen>0)this.frozen=Math.max(0,this.frozen-k);
  const B=this.buff;if(B.rage>0)B.rage-=k;if(B.speed>0)B.speed-=k;if(B.shield>0)B.shield-=k;
  if(this.comboT>0){this.comboT-=k;if(this.comboT<=0)this.combo=0}
  if(this.grudgeT>0)this.grudgeT-=k;
  for(const n in this.cd)if(this.cd[n]>0)this.cd[n]-=k;
  if(!this.ko)this.energy=Math.min(100,this.energy+0.02*k);
  if(this.hitstop>0){this.hitstop-=k;return}
  this.hbOn=false;
  if(this.mode==='rag'){this.ragUpdate(k);return}
  if(this.human)Player.think(this,k);else AI.think(this,k);
  if(this.mode==='rag'||!this.present)return;
  this.lowGrav=false;
  switch(this.state){
   case 'free':this.locomote(k);break;
   case 'attack':this.stepMove(k);break;
   case 'hitstun':this.stun-=k;if(this.stun<=0&&(this.onGround||this.stun<-40)){this.state='free'}break;
   case 'guard':this.guardT+=k;if(this.guardT>this.guardDur){this.state='free';this.guardHP=Math.max(0,this.guardHP-10)}break;
   case 'getup':this.getT+=k;if(this.getT>=20){this.state='free';this.snap=null}break;
  }
  if(this.mode==='rag')return;
  this.physics(k);this.animate(k);this.solve();this.postFx(k);
 }
 locomote(k){
  const ai=this.ai,A=this.A;
  const tv=ai.mv*A.spd*(this.energy>=100?1.1:1)*(this.buff.speed>0?1.35:1);
  const acc=this.onGround?(this.env&&this.env.fric?0.16:0.9):0.4;
  this.vx+=clamp(tv-this.vx,-acc*k,acc*k);
  if(ai.face)this.face=ai.face;else if(ai.mv)this.face=sgn(ai.mv);
  if(ai.jump){ai.jump=false;this.doJump()}
  if(ai.dj&&!this.onGround&&this.vy>-2.5&&this.jumps>0){ai.dj=false;this.doJump()}
  if(ai.drop){ai.drop=false;if(this.onGround&&this.standType()===8){this.dropT=14;this.y+=3;this.onGround=false}}
  this.wallSliding=!this.onGround&&this.wall!==0&&this.vy>1.5&&sgn(ai.mv)===this.wall&&ai.mv!==0;
  if(this.wallSliding){this.vy=Math.min(this.vy,2.4);if(Math.random()<0.3*k)FX.sparks(this.x+this.wall*9,this.y-50,1,'#ffffff',2,-Math.PI/2,1,8,1)}
 }
 doJump(){
  const A=this.A;
  if(this.onGround){this.vy=-A.jump;this.onGround=false;this.jumps=1;FX.dust(this.x,this.y,5,2.5);sfx('jump',.6)}
  else if(this.wall&&A.wall){this.vy=-A.jump*0.92;this.vx=-this.wall*6.5;this.face=-this.wall;this.ai.face=this.face;this.startFlip();FX.dust(this.x+this.wall*8,this.y-30,4,2);sfx('jump',.6)}
  else if(this.jumps>0){this.vy=-A.jump*0.93;this.jumps=0;this.startFlip();FX.ring(this.x,this.y-2,4,26,'#ffffff',12,2);sfx('jump',.6)}
 }
 startFlip(){this.flipT=0;this.flipDir=this.face}
 physics(k){
  if(this.dropT>0)this.dropT-=k;
  const env=this.env||{};
  this.vy=Math.min(this.vy+G*(this.lowGrav?0.2:1)*(env.grav||1)*k,15);
  if(this.state!=='free'){if(this.onGround)this.vx*=Math.pow(env.fric?0.975:this.state==='attack'?0.8:0.87,k);else this.vx*=Math.pow(0.985,k)}
  if(env.wind&&windV){this.vx+=windV*(this.onGround?0.07:0.2)*k}
  const was=this.onGround,vyb=this.vy;
  this.moveX(this.vx*k);
  this.onGround=false;
  this.moveY(this.vy*k);
  if(this.onGround&&!was)this.onLand(vyb);
  if(this.onGround){const st=this.standType();
   if(st===11)this.burn();
   else if(st===12)STATS.conv++,this.moveX(convDir[floorOf(this.y-5)]*1.5*k);}
  this.wall=solidXY(this.x+10,this.y-30)||solidXY(this.x+10,this.y-55)?1:solidXY(this.x-10,this.y-30)||solidXY(this.x-10,this.y-55)?-1:0;
  if(this.bodyBlocked()&&solidXY(this.x,this.y-30))this.unstick();
  this.x=clamp(this.x,CELL+9,W-CELL-9);if(this.y>H-CELL)this.y=H-CELL;if(this.y<CELL+66)this.y=CELL+66;
 }
 unstick(){
  const c=Math.floor(this.x/CELL);
  for(let d=1;d<6;d++){for(const s of [-1,1]){const r=Math.floor((this.y-1)/CELL)+d*s;
   if(!solidCR(c,r)&&!solidCR(c,r-1)&&!solidCR(c,r-2)&&!solidCR(c,r-3)){this.y=(r+1)*CELL-0.5;this.vy=0;return}}}
 }
 onLand(vy){
  this.jumps=2;
  if(this.standType()===13&&vy>2.5){STATS.bounce++;this.vy=-Math.min(17,Math.max(13,vy*1.1));this.onGround=false;FX.ring(this.x,this.y,4,40,'#ff4d6d',12,3);FX.sparks(this.x,this.y,6,'#ffffff',4,-Math.PI/2,1.2,12,1.5);sfx('jump',.8);this.startFlip();return}
  if(this.flipT>=0){this.flipT=-1;this.rot=0}
  if(vy>8){FX.land(this.x,this.y,vy*0.5);sfx('land',Math.min(1,vy/14))}
  if(this.entering){this.entering=false;FX.ring(this.x,this.y-4,6,90,this.col,18,4);FX.dust(this.x,this.y,10,4);shake(4);sfx('thud',.8);this.pose=POSES.slamL.slice();
   for(const t of fighters)if(t!==this&&t.present&&t.mode==='norm'&&Math.abs(t.x-this.x)<70&&Math.abs(t.y-this.y)<40){t.vx=sgn(t.x-this.x)*5}}
  if(this.state==='hitstun'&&vy>10){envHit(this.x,this.y+8,14,vy*3,0,null);this.vy=-vy*0.35;this.onGround=false;shake(4)}
 }
 moveX(dx){
  let rem=dx,guard=0;
  while(Math.abs(rem)>1e-4&&guard++<8){
   const s=clamp(rem,-8,8);rem-=s;
   const nx=this.x+s,edge=nx+sgn(s)*8,c=Math.floor(edge/CELL);
   const ra=Math.floor((this.y-62)/CELL),rb=Math.floor((this.y-3)/CELL);
   let hit=false;for(let r=ra;r<=rb;r++)if(solidCR(c,r)){hit=true;break}
   if(!hit){this.x=nx;continue}
   const sp=Math.abs(this.vx);
   if(this.state==='hitstun'&&sp>6.5){
    for(let r=ra;r<=rb;r++)if(solidCR(c,r))damageCell(c,r,sp*6,{vx:this.vx*0.5,vy:-1});
    FX.dust(edge,this.y-30,4,3);shake(sp*0.45);sfx('thud',.7);
    let still=false;for(let r=ra;r<=rb;r++)if(solidCR(c,r)){still=true;break}
    if(!still){this.vx*=0.72;this.x=nx;continue}
    this.vx=-this.vx*0.45;this.dmg+=1.5;
   }else this.vx=0;
   this.x=s>0?c*CELL-8.01:(c+1)*CELL+8.01;return;
  }
 }
 moveY(dy){
  let rem=dy,guard=0;
  while(Math.abs(rem)>1e-4&&guard++<8){
   const s=clamp(rem,-9,9);rem-=s;const ny=this.y+s;
   const ca=Math.floor((this.x-6)/CELL),cb=Math.floor((this.x+6)/CELL);
   if(s>0){
    const r=Math.floor(ny/CELL),top=r*CELL;let land=false;
    for(let c=ca;c<=cb;c++){const t=tAt(c,r);if(t===0)continue;if(t===8&&(this.dropT>0||this.y>top+0.6))continue;land=true;break}
    if(land&&this.y<=top+0.6){this.y=top;this.vy=0;this.onGround=true;return}
    this.y=ny;
   }else{
    const r=Math.floor((ny-64)/CELL);let bonk=false;
    for(let c=ca;c<=cb;c++)if(solidCR(c,r)){bonk=true;break}
    if(bonk){
     if(this.state==='hitstun'&&this.vy<-7){for(let c=ca;c<=cb;c++)damageCell(c,r,-this.vy*5,{vy:-3});shake(3)}
     this.y=(r+1)*CELL+64.01;this.vy=Math.max(0,this.vy*-0.15);return}
    this.y=ny;
   }
  }
 }
 animate(k){
  if(this.state==='attack'){this.bt+=k;const e=easeOut(Math.min(1,this.bt/this.bd));for(let i=0;i<10;i++)this.pose[i]=lerp(this.pFrom[i],this.pTo[i],e)}
  else{
   const tg=this.state==='hitstun'?this.hurtPose:this.state==='guard'?POSES.guard:this.state==='getup'?POSES.stance:this.locoPose();
   const r=1-Math.pow(this.state==='hitstun'?0.35:0.62,k);
   for(let i=0;i<10;i++)this.pose[i]+=(tg[i]-this.pose[i])*r;
  }
  if(this.flipT>=0){this.flipT+=k;const p=Math.min(1,this.flipT/22);this.rot=this.flipDir*TAU*easeOut(p);if(p>=1){this.flipT=-1;this.rot=0}}
  else if(this.state!=='attack')this.rot=0;
 }
 locoPose(){
  const T=this._lp||(this._lp=new Array(10));
  if(!this.onGround){
   const src=this.flipT>=0?POSES.tuck:this.wallSliding?POSES.wallS:this.vy<0?POSES.jump:POSES.fall;
   for(let i=0;i<10;i++)T[i]=src[i];
   if(this.flipT<0&&this.vy>0){T[2]+=Math.sin(time*0.3+this.id)*16;T[4]+=Math.cos(time*0.27)*16;T[8]+=Math.sin(time*0.2)*10}
   return T;
  }
  const sp=Math.abs(this.vx);
  if(sp>0.7){
   this.ph+=sp*0.085;const back=sgn(this.vx)!==this.face;
   const amp=back?26:Math.min(54,18+sp*9);
   T[0]=back?-94:-90+Math.min(26,sp*6);T[1]=6;
   const leg=ph=>{const s=Math.sin(ph),c=Math.cos(ph);const th=90-amp*s;return[th,th+12+Math.max(0,c)*amp*1.3]};
   const a=leg(this.ph),b=leg(this.ph+Math.PI);
   T[6]=a[0];T[7]=a[1];T[8]=b[0];T[9]=b[1];
   const s=Math.sin(this.ph);T[2]=90+amp*0.9*s;T[3]=T[2]-80;T[4]=90-amp*0.9*s;T[5]=T[4]-85;
   return T;
  }
  const st=POSES.stance;for(let i=0;i<10;i++)T[i]=st[i];
  const br=Math.sin(time*0.09+this.id*1.7);T[0]+=br*2.5;T[3]+=br*5;T[5]+=br*4;
  if(this.hits>=this.maxHits*0.65){T[0]+=10;T[1]+=12;T[4]+=15}
  return T;
 }
 solve(){
  if(this.mode==='rag'){for(let i=0;i<11;i++){this.J[i].x=this.rag[i].x;this.J[i].y=this.rag[i].y}return}
  joints(this.pose,this.x,this.y,this.face,this.sx,this.rot,this.J);
  if(this.state==='getup'&&this.snap){const e=easeIO(Math.min(1,this.getT/20));for(let i=0;i<11;i++){this.J[i].x=lerp(this.snap[i].x,this.J[i].x,e);this.J[i].y=lerp(this.snap[i].y,this.J[i].y,e)}}
 }
 postFx(k){
  // traînée du membre qui frappe
  if(this.trailOn&&this.move){const h=this.move.h.find(h=>this.mt>=h.f-2&&this.mt<h.f+h.n)||this.move.h[0];const p=this.J[LIMB[h.l]];this.trail.push({x:p.x,y:p.y});if(this.trail.length>8)this.trail.shift()}
  else if(this.trail.length)this.trail.shift();
  // aura pleine énergie
  if(this.energy>=100&&Math.random()<0.55*k){const p=this.J[rint(0,10)];FX.fire(p.x+rnd(-5,5),p.y+rnd(-4,4),1,7,1.2,this.col)}
  if(this.hits>=this.maxHits*0.75&&Math.random()<0.08*k)FX.smoke(this.J[0].x,this.J[0].y-4,1,5,'#55565e');
  if(this.charging){
   this.energy=Math.min(100,this.energy+(this.move&&this.move.n==='chargeup'?0.75:0)*k);
   const h=this.J[6];if(Math.random()<0.8*k){const a=Math.random()*TAU,R=rnd(30,60);const p=mk(K_SPARK,h.x+Math.cos(a)*R,h.y+Math.sin(a)*R,-Math.cos(a)*R/9,-Math.sin(a)*R/9,9,1.8,this.col,0,0)}
   if(Math.random()<0.25*k)FX.glow(h.x,h.y,50,this.col,8);
   if(this.move&&this.move.n==='chargeup'&&Math.random()<0.2*k){FX.debris(this.x+rnd(-40,40),this.y-2,1,['#8d877d','#6b665e'],0,-2,0.5);const q=parts[parts.length-1];if(q)q.g=-0.15;shake(1.5)}
  }
  if(this.move&&this.move.charge&&this.mt>=this.move.charge[0]&&this.mt<this.move.charge[1]){const h=this.J[6];if(Math.random()<0.8*k)FX.fire(h.x,h.y,1,7+this.mt*0.4,0.8,this.col);if(Math.random()<0.15*k)FX.sparks(h.x,h.y,2,'#ffffff',3,null,0,10,1.4)}
  if(this.move&&this.move.fire&&this.mt>=this.move.fire[0]&&this.mt<this.move.fire[1]&&Math.random()<0.9*k){const p=this.J[this.meteor?2:6];FX.fire(p.x,p.y,2,this.meteor?16:10,2)}
  if(this.meteor&&Math.random()<0.6*k){FX.fire(this.x+rnd(-10,10),this.y-30+rnd(-20,20),2,18,1.5);FX.smoke(this.x,this.y-30,1,10)}
  this.ribbon();
  if(this.key==='VOLT'&&Math.abs(this.vx)>3&&Math.random()<0.15*k){const p=this.J[rint(0,10)];FX.sparks(p.x,p.y,1,'#fff58a',3,null,0,8,1.2)}
  if(this.key==='GIVRE'&&Math.random()<0.06*k){const p=this.J[rint(0,10)];mk(K_EMBER,p.x,p.y,rnd(-.3,.3),rnd(.2,.6),rnd(30,50),rnd(1.2,2),'#e6f8ff',0.02,0.01)}
  if(this.frozen>0&&Math.random()<0.25*k){const p=this.J[rint(0,10)];FX.sparks(p.x,p.y,1,'#dff6ff',1.5,null,0,10,1.2)}
  if(this.buff.rage>0&&Math.random()<0.35*k){const p=this.J[rint(0,10)];FX.fire(p.x,p.y,1,8,1,'#ff3b3b')}
  if(this.buff.speed>0&&Math.random()<0.3*k&&Math.abs(this.vx)>1.5)FX.ghost(this);
 }

 burn(){
  if(this.burnCd>0||!this.present||this.inv>0)return;this.burnCd=60;STATS.burn++;
  const c0=Math.floor(this.cx()/CELL),row=Math.floor((this.fy()+2)/CELL);let L=99,R=99;
  for(let d=1;d<14;d++){if(L===99&&tAt(c0-d,row)!==11&&tAt(c0-d,row)!==0)L=d;if(R===99&&tAt(c0+d,row)!==11&&tAt(c0+d,row)!==0)R=d}
  const dir=L<R?-1:L>R?1:pick([-1,1]);
  applyHit(this,null,{d:3,a:-62,b:11,g:.4,s:20,launch:1,fx:'fire',noFx:1},dir,this.cx(),this.fy()-10);
  FX.fire(this.cx(),this.fy()-6,16,14,4);FX.text(this.cx(),this.fy()-80,'BRÛLÉ !','#ff8a3d',16,40);sfx('fire');
 }
 ribbon(){
  if(this.key!=='OMBRE'&&this.key!=='NOVA')return;const hd=this.J[0];let px=hd.x-this.face*4,py=hd.y-2;
  if(Math.hypot(this.rib[0].x-px,this.rib[0].y-py)>40)for(const r of this.rib){r.x=px;r.y=py}
  for(const r of this.rib){r.x+=(px-r.x)*0.45;r.y+=(py-r.y)*0.45+0.6;const dx=r.x-px,dy=r.y-py,d=Math.hypot(dx,dy);if(d>6){r.x=px+dx/d*6;r.y=py+dy/d*6}px=r.x;py=r.y}
 }
 // ---------- ragdoll ----------
 toRag(vx,vy,spin=0){
  if(this.mode==='rag'){this.ragImpulse(vx,vy,1);return}
  this.endMoveQuiet();this.mode='rag';this.state='rag';this.ragT=0;this.still=0;this.nav=null;this.downT=0;
  const hp=this.J[2];
  for(let i=0;i<11;i++){const p=this.rag[i],j=this.J[i];p.x=j.x;p.y=j.y;const rx=j.x-hp.x,ry=j.y-hp.y;p.vx=vx-spin*ry;p.vy=vy+spin*rx;p.cx=p.cy=0}
  this.flipT=-1;this.rot=0;this.sx=1;this.entering=false;
 }
 ragImpulse(vx,vy,m){const hp=this.rag[2];for(const p of this.rag){p.vx=p.vx*(1-m)+vx;p.vy=p.vy*(1-m)+vy-(p.y-hp.y)*0.004*vx*sgn(vx)}this.ragT=Math.min(this.ragT,10);this.still=0}
 ragUpdate(k){
  this.ragT+=k;if(this.impactCd>0)this.impactCd-=k;this.ragPow*=Math.pow(0.985,k);
  let maxv=0;for(const p of this.rag){const v=Math.abs(p.vx)+Math.abs(p.vy);if(v>maxv)maxv=v}
  const n=maxv*k>10?2:1,kk=k/n;
  for(let s=0;s<n;s++)this.ragStep(kk,s===0);
  this.solve();this.ribbon();
  if(this.pinBy||this.fingerPin){this.still=0;return}
  const hp=this.rag[2],hv=Math.hypot(hp.vx,hp.vy);
  if(hv<0.9&&this.ragT>20)this.still+=k;else this.still=Math.max(0,this.still-k*0.5);
  if(this.ko){if(this.still>10||this.ragT>300){this.downT+=k;if(this.downT>RULES.koDown)this.vanish()}return}
  if(this.still>8||this.ragT>420){this.getUp();return}
  if(this.human){if(Input.tech&&this.ragT>14&&hv<12&&this.juggle<8&&!this.ragNearGround()){Input.tech=false;this.airTech()}else if(Input.tech&&this.still>2){Input.tech=false;this.getUp()}return}
  if(this.ragT>24&&hv<10&&hv>1.2&&this.juggle<6&&Math.random()<0.016*k*(1+this.A.aerial*2.5)&&!this.ragNearGround())this.airTech();
 }
 ragNearGround(){for(const p of this.rag)if(solidXY(p.x,p.y+14))return true;return false}
 ragStep(k,first){
  const P=this.rag;
  const env=this.env||{},gm=env.grav||1,wv=env.wind?windV*0.25:0;
  for(const p of P){p.ox=p.x;p.oy=p.y;p.vy+=G*k*gm;p.vx+=wv*k;const v=Math.hypot(p.vx,p.vy);if(v>18){p.vx*=18/v;p.vy*=18/v}p.ivx=p.vx;p.ivy=p.vy;p.x+=p.vx*k;p.y+=p.vy*k;p.cx=0;p.cy=0}
  let pin=null;if(this.fingerPin)pin=this.fingerPin;else if(this.pinBy){const a=this.pinBy;if(!a.present||a.mode==='rag'||!a.move)this.pinBy=null;else pin=a.pinPoint()}
  const iters=pin?7:4;
  for(let it=0;it<iters;it++){
   for(const c of RC){const a=P[c[0]],b=P[c[1]];const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||0.001;
    if(c[3]===.15&&d>c[2])continue;
    const df=(d-c[2])/d*0.5*(c[3]||1);a.x+=dx*df;a.y+=dy*df;b.x-=dx*df;b.y-=dy*df}
   if(pin){P[1].x=pin.x;P[1].y=pin.y}
   for(let i=0;i<11;i++)this.ragCollide(P[i],i,first&&it===0);
   if(pin){P[1].x=pin.x;P[1].y=pin.y}
  }
  for(const p of P){
   p.vx=(p.x-p.ox)/k*0.998;p.vy=(p.y-p.oy)/k*0.998;
   if(p.cy){p.vy=Math.abs(p.ivy)>3?-p.ivy*0.28:0;p.vx*=env.fric?0.985:0.8;
    if(p.cy<0){const tt=typeXY(p.x,p.y+2);
     if(tt===13&&p.ivy>2){p.vy=-Math.max(9,p.ivy*1.05);if(this.impactCd<=0){this.impactCd=8;FX.ring(p.x,p.y,4,34,'#ff4d6d',10,3);sfx('jump',.5)}}
     else if(tt===12)p.vx+=(convDir[floorOf(p.y-25)]*1.5-p.vx)*0.3;
     else if(tt===11)this.burn();}}
   if(p.cx){p.vx=Math.abs(p.ivx)>3?-p.ivx*0.35:0;p.vy*=0.92}
  }
 }
 ragCollide(p,i,canBreak){
  const c=Math.floor(p.x/CELL),r=Math.floor(p.y/CELL),t=tAt(c,r);
  if(t===0)return;
  const top=r*CELL,bot=top+CELL,left=c*CELL,right=left+CELL;
  if(t===8){if(p.oy<=top+0.5&&!this.pinBy){p.y=top-0.01;p.cy=-1}return}
  if(i<=2&&canBreak&&t>1){
   const sp=Math.hypot(p.ivx,p.ivy);
   if(sp>7.5&&this.ragPow>6){
    const broke=damageCell(c,r,sp*5.5,{vx:p.ivx*0.5,vy:p.ivy*0.5});
    this.impact(p,sp,broke);
    if(broke){this.ragPow*=0.85;p.x=lerp(p.ox,p.x,0.8);p.y=lerp(p.oy,p.y,0.8);return}
   }else if(sp>5)this.impact(p,sp,false);
  }
  if(p.oy<=top+0.01){p.y=top-0.01;p.cy=-1}
  else if(p.oy>=bot-0.01){p.y=bot+0.01;p.cy=1}
  else if(p.ox<=left+0.01){p.x=left-0.01;p.cx=-1}
  else if(p.ox>=right-0.01){p.x=right+0.01;p.cx=1}
  else{const dl=p.x-left,dr=right-p.x,dt=p.y-top,db=bot-p.y,m=Math.min(dl,dr,dt,db);
   if(m===dt){p.y=top-0.01;p.cy=-1}else if(m===db){p.y=bot+0.01;p.cy=1}else if(m===dl){p.x=left-0.01;p.cx=-1}else{p.x=right+0.01;p.cx=1}}
 }
 impact(p,sp,broke){
  if(this.impactCd>0&&!broke)return;this.impactCd=7;
  FX.dust(p.x,p.y,broke?5:3,sp*0.3);shake(Math.min(12,sp*0.6));sfx(broke?'crunch':'thud',Math.min(1,sp/14));
  if(sp>10){FX.ring(p.x,p.y,4,34,'#ffffff',10,3);FX.star(p.x,p.y,16,'#ffffff',5)}
  this.dmg+=broke?1:0.4;this.heat+=0.6;
 }
 airTech(){
  const hp=this.rag[2];let my=-1e9;for(const p of this.rag)if(p.y>my)my=p.y;
  this.x=clamp(hp.x,CELL+9,W-CELL-9);this.y=my+1;
  if(this.bodyBlocked()){this.getUp();return}
  this.mode='norm';this.state='free';this.vx=hp.vx*0.5;this.vy=Math.min(hp.vy,0)-3;this.onGround=false;this.juggle=0;this.ragPow=0;this.taken=0;
  this.inv=14;this.pose=POSES.tuck.slice();this.startFlip();
  FX.ring(this.x,this.y-34,4,40,this.col,12,3);FX.sparks(this.x,this.y-34,8,'#ffffff',5);sfx('jump',.7);this.solve();
 }
 getUp(){
  const hp=this.rag[2];const x=clamp(hp.x,CELL+10,W-CELL-10);
  const c=Math.floor(x/CELL);let r=Math.floor(hp.y/CELL),g=0;
  while(solidCR(c,r)&&g++<6)r--;
  let y=H-CELL;for(let rr=r;rr<ROWS;rr++){if(tAt(c,rr)!==0){y=rr*CELL;break}}
  this.x=x;this.y=y;
  if(this.bodyBlocked()){for(const dx of [20,-20,40,-40,60,-60,80,-80]){this.x=clamp(x+dx,CELL+10,W-CELL-10);if(!this.bodyBlocked())break}}
  this.snap=this.J.map(p=>({x:p.x,y:p.y}));
  this.mode='norm';this.state='getup';this.getT=0;this.vx=0;this.vy=0;this.onGround=false;this.inv=34;this.juggle=0;this.ragPow=0;this.taken=0;
  this.pose=POSES.crouch.slice();
  if(this.target&&this.target.present)this.face=sgn(this.target.cx()-this.x);
  if(Math.random()<.4){this.vy=-5;FX.dust(this.x,this.y,4,2)}
 }
 pinPoint(){
  if(this.pinMode==='front')return{x:this.x+this.face*24,y:this.y-46};
  if(this.pinMode==='hands')return{x:(this.J[4].x+this.J[6].x)/2,y:(this.J[4].y+this.J[6].y)/2};
  return{x:this.J[6].x,y:this.J[6].y};
 }
}

// ================= résolution des coups =================
function comboPopup(a){
 const n=a.combo;if(a.st&&n>a.st.maxCombo)a.st.maxCombo=n;if(n<3)return;
 if(a.cpop&&texts.includes(a.cpop)){a.cpop.str=n+' COUPS';a.cpop.l=a.cpop.m=50;a.cpop.size=Math.min(34,18+n*1.2);a.cpop.x=a.J[0].x;a.cpop.y=a.J[0].y-30}
 else{FX.text(a.J[0].x,a.J[0].y-30,n+' COUPS',a.col,20,50);a.cpop=texts[texts.length-1]}
 if(n===8||n===15||n===25){FX.text(a.J[0].x,a.J[0].y-60,pick(['ÉNORME !','INARRÊTABLE !','DÉLUGE !','QUELLE SÉRIE !']),'#ffffff',22,60)}
}
function applyHit(t,a,h,dir,x,y){
 if(!t.present||t.inv>0)return false;
 if(t.buff&&t.buff.shield>0){FX.ring(t.cx(),t.cy(),6,48,'#7df9ff',12,4);FX.sparks(x,y,6,'#bff8ff',5);sfx('block',.7);if(a)a.hitstop=Math.max(a.hitstop,3);return false}
 const dm=h.d*(a?a.A.dmg*(a.buff&&a.buff.rage>0?1.5:1):1);
 t.dmg+=dm;t.flash=5;if(a){t.grudge=a;t.grudgeT=300}
 if(t.grabbed||t.rushT)t.releaseHeld();
 if(t.pinBy&&t.pinBy!==a)t.pinBy=null;
 if(a){a.energy=Math.min(100,a.energy+dm*0.9);a.hitConnected=true;a.combo=a.comboT>0?a.combo+1:1;a.comboT=75;a.heat+=1.5+dm*0.15;a.ai.idle=0;if(a.st){a.st.dmg+=dm;a.st.landed++}comboPopup(a)}
 t.energy=Math.min(100,t.energy+dm*0.5);t.heat+=1.5+dm*0.15;t.taken++;t.hits+=h.noStop?0.34:1;
 const airborne=t.mode==='rag'||!t.onGround;if(airborne)t.juggle++;
 let F=(h.b+h.g*t.dmg/100)/t.A.weight*((t.env&&t.env.kb)||1),launch=!!h.launch||!!h.trip;
 if(t.juggle>7){F=Math.max(F,12);launch=true}
 let ko=false;
 if(!t.ko&&t.hits>=t.maxHits){ko=true;F=Math.max(F*1.4+5,13);launch=true}
 if(F>9.5)launch=true;
 HOOK.hit(t,a,dm,F,ko);
 // armure (Titan) : les coups légers ne l'interrompent pas pendant qu'il attaque
 if(!ko&&t.A.armor&&t.mode==='norm'&&t.state==='attack'&&F<t.A.armor&&!h.grab){
  t.flash=4;FX.sparks(x,y,7,'#ffd9a0',5,null,0,12,1.8);FX.ring(x,y,4,30,'#ffcf8a',10,3);sfx('metal',.7);
  if(a)a.hitstop=Math.max(a.hitstop,3);t.hitstop=Math.max(t.hitstop,1.5);return true}
 const ang=h.a*D2R;let vx=Math.cos(ang)*F*dir,vy=Math.sin(ang)*F;
 if(h.spike&&t.mode==='norm'&&t.onGround){vy=-Math.abs(vy)*0.5;envHit(t.x,t.y+10,18,25,0,a)}
 if(!h.noFx)FX.hit(x,y,F,a?a.col:'#ffffff',dir,h.fx);
 sfx(F>7?'hitH':'hit',0.5+F/14);
 const hs=clamp(2+F*0.5,3,12)*(ko?1.8:1);
 if(a)a.hitstop=Math.max(a.hitstop,hs*(h.noStop?0.15:1));t.hitstop=Math.max(t.hitstop,hs*(h.noStop?0.25:1));
 if(ko)doKO(t,a,x,y);
 if(launch){if(t.mode==='rag')t.ragImpulse(vx,vy,1);else t.toRag(vx,vy,dir*rnd(0.05,0.16));t.ragPow=Math.max(t.ragPow,F);t.ko=t.ko||ko;t.frozen=0}
 else if(t.mode==='rag')t.ragImpulse(vx,vy,0.7);
 else{t.endMoveQuiet();t.state='hitstun';t.stun=h.s*(1+t.dmg/320);t.vx=vx;t.vy=vy;if(vy<-1)t.onGround=false;t.face=-dir;
  t.hurtPose=h.hp?POSES[h.hp]:Math.abs(h.a)>55||Math.random()<.5?POSES.hurt:POSES.hurt2;t.nav=null;t.guardHP=0;t.flipT=-1;t.rot=0;
  if(h.freeze){t.frozen=h.freeze;t.stun=Math.max(t.stun,h.freeze);t.vx*=0.3;FX.shards(t.cx(),t.cy(),8,0,-2,['#dff6ff','#9fdcf5','#ffffff']);FX.text(t.cx(),t.cy()-50,'GELÉ !','#bfe8ff',18,45);sfx('freeze')}}
 return true;
}
function doKO(t,a,x,y){
 t.koOut=true;t.downT=0;hudDirty=true;
 if(Number.isFinite(t.stocks))t.stocks--;
 if(t.st)t.st.deaths++;
 if(a){a.kos++;if(a.st)a.st.kos++;a.heat+=10;if(Math.random()<.6)a.ai.taunt=true}
 t.heat+=12;
 FX.text(x,y-30,'K.O. !','#ffffff',44,90);
 if(a)FX.text(x,y-70,a.name.toUpperCase()+' ▸ '+t.name.toUpperCase(),a.col,16,90);
 slowmo(0.22,50);flash(.45);invert(5);punch=Math.max(punch,.22);
 FX.ring(x,y,8,140,'#ffffff',26,7);FX.ring(x,y,8,220,a?a.col:'#ffffff',34,4);FX.glow(x,y,260,a?a.col:'#ffffff',22);
 sfx('ko');shake(16);
 HOOK.ko(t,a);
}
function clash(a,b,x,y){
 for(const f of [a,b]){const d=sgn(f.x-x)||-f.face;f.endMoveQuiet();f.state='hitstun';f.stun=16;f.vx=d*6;f.vy=-2;f.onGround=false;f.hurtPose=POSES.hurt2;f.hitstop=10;f.heat+=3}
 FX.glow(x,y,170,'#ffffff',12);FX.star(x,y,46,'#ffffff',10);FX.ring(x,y,6,95,'#ffe680',18,6);FX.sparks(x,y,26,'#fff3a0',11,null,0,22,2.5);
 FX.text(x,y-30,'CLASH !','#ffe680',30,60);slowmo(.35,26);shake(9);sfx('clash');punch=Math.max(punch,.12);
}
function blockHit(t,a,h,dir,x,y){
 const F=((h.b||4)+(h.g||0)*t.dmg/100)/t.A.weight;t.vx=dir*F*0.45;t.guardHP+=h.d||2;
 if(a){a.hitstop=Math.max(a.hitstop,4);a.hitConnected=false}t.hitstop=Math.max(t.hitstop,4);
 const gx=t.x+t.face*12,gy=t.y-44;
 FX.sparks(gx,gy,8,'#9fe6ff',6,t.face>0?0:Math.PI,1.6,14,2);FX.ring(gx,gy,4,26,'#9fe6ff',10,3);sfx('block');
 if(a&&a.mode==='norm'&&a.state==='attack'&&t.guardT<7){
  a.endMoveQuiet();a.state='hitstun';a.stun=34;a.hurtPose=POSES.hurt2;a.vx=-dir*3;
  FX.text(gx,gy-24,'PARADE !','#9fe6ff',24);FX.glow(gx,gy,100,'#9fe6ff',10);slowmo(.45,18);t.state='free';t.ai.counter=true;t.ai.t=0;
  if(t.st)t.st.parries++;HOOK.parry(t,a);
 }else if(t.guardHP>30){
  t.state='hitstun';t.stun=42;t.hurtPose=POSES.hurt2;t.guardHP=0;
  FX.text(gx,gy-24,'GARDE BRISÉE !','#ff9a6b',22);FX.shards(gx,gy,10,dir*3,-2,['#9fe6ff','#ffffff']);sfx('glass');shake(5);
 }
}
function startGrab(a,t){
 t.endMoveQuiet();t.toRag(0,-1,0);t.ragPow=0;t.dmg+=2;t.heat+=3;a.heat+=3;
 const W=a.key==='BRAISE'||a.key==='TITAN'?{suplex:3,judo:2,clinch:2,throwspin:1}:{suplex:1,judo:2,clinch:2,throwspin:2};
 const thr=wpick(Object.keys(W),n=>W[n]);
 a.pinMode=thr==='clinch'?'front':thr==='throwspin'?'h2':'hands';
 a.startMove(thr);a.grabbed=t;t.pinBy=a;
 FX.text(a.J[0].x,a.J[0].y-34,{suplex:'SUPLEX !',throwspin:'PROJECTION !',judo:'IPPON !',clinch:'CLINCH !'}[thr],a.col,20,45);
 a.hitstop=3;sfx('hit',.5);FX.star(t.cx(),t.cy(),18,'#ffffff',6);
}
function startRush(a,t){
 if(t.mode!=='rag')t.toRag(0,0,0);t.pinBy=a;a.pinMode='front';t.ragPow=0;
 a.startMove('rushcombo');a.rushT=t;
 slowmo(.4,20);flash(.25,a.col);invert(3);FX.text(a.x,a.y-90,'DÉFERLANTE !',a.col,26,60);a.heat+=10;t.heat+=10;if(a.human)Platform.haptic('heavy');
}
