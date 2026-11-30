// ================= ÉVÉNEMENTS ALÉATOIRES (1 à 2 min d'écart) =================
const BO_DUR=60*10;
let blackoutT=0,quakeT=0,lowGT=0,rainN=0,rainT=0,turboT=0,turboG=0,stormT=0,stormCd=0;
const EV_GAP=60*30;
let mutT=rnd(60*50,60*80),evT=EV_GAP,lastEv='',evActive=null,evAuto=true;
let closedF=-1,closeWarnT=0,closeT=0,lockSave=[];

// ----- invité surprise : un combattant de plus, temporaire -----
let guest=null;
function guestIn(dur){
 const used=fighters.filter(f=>f.present||f.respawnT<Infinity).map(f=>f.key),opts=ROSTER.filter(k=>!used.includes(k));
 const key=opts.includes('JADE')?'JADE':pick(opts.length?opts:ROSTER);
 guest=new Fighter(fighters.length,key,{guest:true,respawnT:1});guest.leaveT=dur;guest.active=true;fighters.push(guest);hudDirty=true;
}
function guestCleanup(){if(guest&&!guest.active&&!guest.present){const i=fighters.indexOf(guest);if(i>=0)fighters.splice(i,1);guest=null;hudDirty=true}}

// ----- monstre destructeur -----
const MS=2.6;
class Monster{
 constructor(){
  this.present=false;this.hidden=false;this.ko=false;this.mode='norm';this.inv=0;this.target=null;this.face=1;
  this.x=W/2;this.y=H/2;this.vx=0;this.vy=0;this.onGround=false;this.state='off';this.st=0;this.heat=0;
  this.pose=POSES.stance.slice();this.J=Array.from({length:11},()=>({x:0,y:0}));this.tmp=Array.from({length:11},()=>({x:0,y:0}));
  this.name='Monstre';this.col='#ff3b3b';this.seen=new Set();this.hitCd=new Map();this.rot=0;
 }
 cx(){return this.x}cy(){return this.y-85}fy(){return this.y}
 foe(o){return !(this.side&&o.team===this.side)}
 alive(){return this.present&&this.state!=='dead'&&this.state!=='leave'}
 hurt(x,y,r){if(!this.alive())return false;const nx=clamp(x,this.x-28,this.x+28),ny=clamp(y,this.y-176,this.y);return (nx-x)**2+(ny-y)**2<r*r}
 spawn(dur,hp=150){
  const pop=[0,1,2,3].filter(f=>f!==closedF).map(f=>({f,n:fighters.filter(o=>o.present&&floorOf(o.fy()-5)===f).length})).sort((a,b)=>b.n-a.n);
  const fl=pop[0].n>0?pop[0].f:pick(pop).f;
  Object.assign(this,{x:rnd(150,W-150),y:fl*FH+CELL+178,vx:0,vy:0,onGround:false,face:pick([-1,1]),present:true,state:'enter',st:0,dur,hp,maxhp:hp,
   flash:0,smashCd:60,stompCd:rnd(240,360),ph:0,lastHit:null,heat:8,stomping:false,heavy:false,rot:0});
  this.seen=new Set();this.hitCd=new Map();this.clearBody();this.solve();
  FX.glow(this.x,this.y-90,340,'#ff3b3b',30);FX.smoke(this.x,this.y-90,22,30,'#1a0f12');FX.ring(this.x,this.y-90,10,180,'#ff3b3b',24,6);shake(12);sfx('roar');
 }
 clearBody(){
  const c0=Math.floor((this.x-26)/CELL),c1=Math.floor((this.x+26)/CELL),r0=Math.floor((this.y-176)/CELL),r1=Math.floor((this.y-3)/CELL);
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const t=tAt(c,r);if(t>1&&t!==10)breakCell(c,r,{vx:this.face*5,vy:-3})}
 }
 pickT(){
  let best=null,bd=1e9;
  for(const o of fighters){if(!o.present||o.hidden||(o.ko&&o.mode==='rag')||!this.foe(o))continue;
   let d=Math.abs(o.cx()-this.x)+Math.abs(o.fy()-this.y)*3;if(o===this.lastHit)d-=120;if(d<bd){bd=d;best=o}}
  return best;
 }
 update(k){
  if(!this.present)return;
  this.dur-=k;this.st+=k;this.flash=Math.max(0,this.flash-k);this.heat=Math.max(this.heat*Math.pow(.99,k),2.5);
  if(this.smashCd>0)this.smashCd-=k;if(this.stompCd>0)this.stompCd-=k;
  for(const [f,t] of this.hitCd){if(t-k<=0)this.hitCd.delete(f);else this.hitCd.set(f,t-k)}
  if(this.state==='dead'){this.rot=Math.min(1.3,this.rot+0.03*k);if(Math.random()<0.6*k)FX.fire(this.x+rnd(-30,30),this.y-rnd(10,160),1,14,2);if(this.st>55){this.present=false;FX.debris(this.x,this.y-80,24,['#1b0d10','#3a1418','#ff5a3c'],0,-4,7)}this.solve();return}
  if(this.state==='leave'){this.y+=0.4*k;if(Math.random()<0.7*k)FX.smoke(this.x+rnd(-30,30),this.y-rnd(0,170),1,16,'#1a0f12');if(this.st>55)this.present=false;this.solve();return}
  if(this.dur<=0&&this.state!=='enter'){this.state='leave';this.st=0;FX.text(this.x,this.y-200,"LE MONSTRE S'EN VA",'#ff8a7a',20,90);sfx('roar',.6);return}
  // vertical
  this.vy=Math.min(this.vy+G*k,15);const ny=this.y+this.vy*k;
  if(this.vy>0){const r=Math.floor(ny/CELL);let land=false;
   for(let c=Math.floor((this.x-20)/CELL);c<=Math.floor((this.x+20)/CELL);c++){const t=tAt(c,r);if(t===8){damageCell(c,r,999);continue}if(t!==0)land=true}
   if(land&&this.y<=r*CELL+0.6){const v=this.vy;this.y=r*CELL;this.vy=0;const was=this.onGround;this.onGround=true;if(!was&&v>3)this.landImpact(v)}else{this.y=ny;this.onGround=false}}
  else{this.y=ny;this.onGround=false}
  // comportement
  this.vx=0;
  const t=this.pickT();this.target=t;
  if(this.state==='walk'){
   if(t){const dx=t.cx()-this.x;this.face=sgn(dx)||this.face;
    if(Math.abs(dx)<125&&Math.abs(t.fy()-this.y)<90&&this.smashCd<=0){this.state='windup';this.st=0;this.seen.clear();sfx('roar',.4)}
    else if(this.stompCd<=0&&this.onGround){this.state='stomp';this.st=0;this.vy=-6.5;this.onGround=false;this.stomping=true;this.heavy=Math.random()<.5&&floorOf(this.y-5)<3;this.stompCd=rnd(300,420)}
    else if(Math.abs(dx)>30)this.vx=this.face*1.15}
   else this.vx=this.face*0.9;
  }else if(this.state==='windup'){if(this.st>=30){this.state='smash';this.st=0}}
  else if(this.state==='smash'){if(this.st>=4&&!this.smashed){this.smashed=true;this.smash()}if(this.st>=16){this.state='walk';this.smashed=false;this.smashCd=rnd(70,110)}}
  // horizontal
  if(this.vx){const nx=this.x+this.vx*k,edge=nx+sgn(this.vx)*28;let blocked=edge<CELL||edge>W-CELL;
   if(!blocked){const c=Math.floor(edge/CELL);for(let r=Math.floor((this.y-170)/CELL);r<=Math.floor((this.y-3)/CELL);r++)if(tAt(c,r)===10||tAt(c,r)===1){blocked=true;break}}
   if(blocked)this.face=-this.face;else{this.x=nx;const p0=Math.floor(this.ph/Math.PI);this.ph+=Math.abs(this.vx)*0.05*k;
    if(Math.floor(this.ph/Math.PI)!==p0){shake(3.5);sfx('thud',.7);FX.dust(this.x+this.face*14,this.y,5,3,'#8d877d',10)}}}
  this.clearBody();
  // contact
  if(this.state!=='enter')for(const o of fighters){if(!o.present||o.mode!=='norm'||o.inv>0||o.hidden||o.state==='attack'||this.hitCd.has(o)||!this.foe(o))continue;
   if(Math.abs(o.x-this.x)<30&&o.y>this.y-176&&o.y-66<this.y){this.hitCd.set(o,90);applyHit(o,null,{d:2,a:-45,b:8,g:.5,s:22,launch:1,fx:'heavy'},sgn(o.x-this.x)||this.face,o.x,o.y-40)}}
  this.solve();
 }
 landImpact(v){
  shake(Math.min(18,v*1.3));FX.dust(this.x-30,this.y,8,4);FX.dust(this.x+30,this.y,8,4);FX.ring(this.x,this.y-4,10,130+v*6,'#ffffff',18,5);sfx('boom',.7);
  if(this.state==='enter'){this.state='walk';this.st=0;FX.text(this.x,this.y-210,'GRRRAAAH !','#ff3b3b',30,80);sfx('roar');shake(14)}
  if(this.stomping){this.stomping=false;this.state='walk';
   FX.ring(this.x,this.y-4,10,230,'#ff7a2e',22,7);FX.glow(this.x,this.y,260,'#ff5a3c',14);
   for(const o of fighters){if(!o.present||o.inv>0||o.hidden||o.pinBy||(o.ko&&o.mode==='rag')||!this.foe(o))continue;
    const dx=o.cx()-this.x;if(Math.abs(dx)<220&&Math.abs(o.fy()-this.y)<60)applyHit(o,null,{d:5,a:-78,b:10,g:.8,s:28,launch:1,fx:'heavy'},sgn(dx)||1,o.cx(),o.cy())}
   if(this.heavy){envHit(this.x,this.y+10,36,160,0,null);FX.text(this.x,this.y-200,'LE SOL CÈDE !','#ffb36b',20,60)}
  }else if(v>12)envHit(this.x,this.y+10,30,v*6,0,null);
 }
 smash(){
  const h=this.J[6],f=this.face;
  envHit(h.x,h.y,36,160,f,null);FX.ring(h.x,h.y,10,120,'#ff7a2e',18,6);FX.glow(h.x,h.y,200,'#ff7a2e',12);FX.debris(h.x,h.y,10,['#8d877d','#5f6675'],f*3,-5,5);shake(13);sfx('hitH');sfx('boom',.5);
  for(const o of fighters){if(!o.present||o.inv>0||o.hidden||o.pinBy||(o.ko&&o.mode==='rag')||!this.foe(o))continue;
   const dx=(o.cx()-this.x)*f,dy=o.cy()-(this.y-80);if(dx>-20&&dx<140&&Math.abs(dy)<110)applyHit(o,null,{d:8,a:-32,b:14,g:1,s:30,launch:1,fx:'heavy'},f,o.cx(),o.cy())}
 }
 takeHit(d,a,x,y,dir){
  if(!this.alive()||this.state==='enter')return;
  this.hp-=d;this.flash=4;this.heat+=1.2;if(a&&a.A&&a.ai)this.lastHit=a;
  FX.hit(x,y,6,a&&a.col?a.col:'#ffffff',dir,null);sfx('hit',.7);
  if(a&&a.ai){a.hitConnected=true;a.combo=a.comboT>0?a.combo+1:1;a.comboT=75;a.energy=Math.min(100,a.energy+d*0.6);a.heat+=1;a.ai.idle=0;comboPopup(a);a.hitstop=Math.max(a.hitstop,3)}
  if(this.hp<=0)this.die();
 }
 die(){
  this.state='dead';this.st=0;const a=this.lastHit;
  FX.text(this.x,this.y-210,'MONSTRE TERRASSÉ !','#ffffff',30,110);
  if(a){a.kos++;if(a.st)a.st.kos++;hudDirty=true;FX.text(this.x,this.y-175,a.name.toUpperCase()+' +1 K.O.',a.col,18,110)}
  HOOK.monsterDie(a);
  slowmo(.3,55);flash(.5,'#ff6b4a');invert(4);punch=Math.max(punch,.2);sfx('roar');
  for(let i=0;i<6;i++)queueBoom(this.x+rnd(-30,30),this.y-rnd(20,160),70,58,a,4+i*8);
 }
 solve(){
  const P=this.pose,T=this.tmp,s=this.state,ph=this.ph;let tg;
  if(s==='windup')tg=[-104,10,60,20,-130,-160,118,100,64,90];
  else if(s==='smash')tg=[-38,25,110,90,35,50,128,104,52,86];
  else if(s==='stomp'||!this.onGround)tg=[-90,15,-60,-90,-50,-80,60,120,40,110];
  else if(s==='dead')tg=[-120,-30,150,170,160,190,100,110,80,95];
  else{const si=Math.sin(ph),c=Math.cos(ph);const leg=p=>{const a=90-24*Math.sin(p);return[a,a+10+Math.max(0,Math.cos(p))*28]};const l1=leg(ph),l2=leg(ph+Math.PI);
   tg=[-72+si*3,24,96+20*si,70,82-20*si,55,l1[0],l1[1],l2[0],l2[1]]}
  for(let i=0;i<10;i++)P[i]+=(tg[i]-P[i])*(s==='smash'?0.6:0.25);
  joints(P,0,0,this.face,1,this.rot*-this.face,T);
  for(let i=0;i<11;i++){this.J[i].x=this.x+T[i].x*MS;this.J[i].y=this.y+T[i].y*MS}
 }
}
const monster=new Monster();
function drawMonster(g){
 const m=monster;if(!m.present)return;
 const J=m.J,a=m.state==='leave'?Math.max(0,1-m.st/55):1,dmg=1-m.hp/m.maxhp,wh=m.flash>0;
 g.globalAlpha=a;
 g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(m.x,m.y-2,48,8,0,0,TAU);g.fill();
 const path=()=>{g.beginPath();g.moveTo(J[4].x,J[4].y);g.lineTo(J[3].x,J[3].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[5].x,J[5].y);g.lineTo(J[6].x,J[6].y);
  g.moveTo(J[0].x,J[0].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[2].x,J[2].y);g.moveTo(J[8].x,J[8].y);g.lineTo(J[7].x,J[7].y);g.lineTo(J[2].x,J[2].y);g.lineTo(J[9].x,J[9].y);g.lineTo(J[10].x,J[10].y)};
 g.lineCap='round';g.lineJoin='round';
 g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(255,40,30,${0.18+dmg*0.2})`;g.lineWidth=28;path();g.stroke();g.globalCompositeOperation='source-over';
 g.strokeStyle=wh?'#ffffff':'#1b0d10';g.lineWidth=14;path();g.stroke();
 g.strokeStyle=`rgba(255,${(90+dmg*130)|0},40,${0.3+dmg*0.65})`;g.lineWidth=3;path();g.stroke();
 for(const i of [4,6]){g.fillStyle=wh?'#ffffff':'#1b0d10';g.beginPath();g.arc(J[i].x,J[i].y,11,0,TAU);g.fill()}
 const h=J[0],f=m.face;
 g.strokeStyle=wh?'#ffffff':'#2a1418';g.lineWidth=6;g.beginPath();
 g.moveTo(h.x-9,h.y-11);g.quadraticCurveTo(h.x-22,h.y-24,h.x-12,h.y-38);g.moveTo(h.x+9,h.y-11);g.quadraticCurveTo(h.x+22,h.y-24,h.x+12,h.y-38);g.stroke();
 g.fillStyle=wh?'#ffffff':'#1b0d10';g.beginPath();g.arc(h.x,h.y,18,0,TAU);g.fill();
 g.fillStyle='#ffe066';g.beginPath();g.arc(h.x+f*9,h.y-3,3.4,0,TAU);g.arc(h.x+f*1,h.y-3,3.4,0,TAU);g.fill();
 g.strokeStyle='#ff5a3c';g.lineWidth=2;g.beginPath();g.moveTo(h.x-f*2,h.y+8);for(let i=0;i<5;i++)g.lineTo(h.x-f*2+f*i*3,h.y+(i%2?5:9));g.stroke();
 g.globalCompositeOperation='lighter';
 drawGlow(g,h.x+f*5,h.y-3,40,'#ff3b3b',.8);
 if(m.state==='windup')drawGlow(g,J[6].x,J[6].y,40+m.st*4,'#ff7a2e',.9);
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
}

// ----- étage fermé temporairement -----
function findSpot(excl,want){
 for(let i=0;i<80;i++){const f=want!=null&&i<40?want:pick([0,0,1,1,2,3]);if(f===excl||f===closedF)continue;const c=rint(3,45),r0=f*12+1;let ok=true;
  for(let r=r0;r<r0+5;r++)if(tAt(c,r)!==0){ok=false;break}if(ok)return{x:c*CELL+10,y:(r0+4)*CELL-1}}
 const f=[0,1,2,3].find(x=>x!==excl&&x!==closedF)??0;return{x:W/2,y:(f*12+5)*CELL-1};
}
function inClosed(o){return closedF>=0&&o.present&&(o.mode==='rag'?floorOf(o.rag[2].y-5):floorOf(o.y-5))===closedF}
function blockedPath(a,b){if(closedF<0||a===closedF)return false;return closedF>=Math.min(a,b)&&closedF<=Math.max(a,b)}
function relocate(o){
 if(!o.present)return;
 if(o.koOut){o.vanish();return}
 o.releaseHeld();o.pinBy=null;o.fingerPin=null;if(o.mode==='rag')o.getUp();
 FX.smoke(o.cx(),o.cy(),8,14,'#3a3d46');FX.ring(o.cx(),o.cy(),4,50,'#ffcc33',14,3);
 const p=findSpot(closedF);o.endMoveQuiet();
 Object.assign(o,{x:p.x,y:p.y,vx:0,vy:2,onGround:false,state:'free',move:null,nav:null,inv:40,snap:null});o.solve();
 FX.glow(o.x,o.y-40,120,o.col,16);FX.text(o.x,o.y-84,'EXPULSÉ !','#ffcc33',18,60);
}
function closeFloorStart(){
 const mf=monster.alive()?floorOf(monster.y-5):-1;
 const f=pick([0,1,2,3].filter(x=>x!==mf));closedF=f;closeWarnT=60*4;closeT=0;
 for(const o of fighters)if(o.present&&floorOf(o.fy()-5)===f){const nb=[f-1,f+1].filter(x=>x>=0&&x<=3);o.ai.goalF=pick(nb);o.ai.goalT=600;o.nav=null;o.ai.stayT=0}
 sfx('metal');return{n:'ÉTAGE '+(4-f)+' FERMÉ',s:'évacuation dans 4 secondes',rem:()=>closedF<0?0:closeWarnT>0?closeWarnT+60*18:closeT};
}
function sealFloor(){
 const f=closedF;lockSave=[];
 for(const row of [f*12,(f+1)*12]){if(row<=0||row>=ROWS-1)continue;
  for(let c=1;c<=47;c++){const i=ix(c,row),t=gT[i];if(t===0||t===8){lockSave.push({i,t});gT[i]=10;gHP[i]=1e9;dirty.add(i);if(Math.random()<.3)FX.sparks(c*CELL+10,row*CELL+10,3,'#ffcc33',4,null,0,12,1.5)}}}
 for(const o of fighters)if(inClosed(o)||(o.present&&(o.mode==='rag'?o.rag.some(p=>typeXY(p.x,p.y)===10):o.bodyBlocked()||typeXY(o.x,o.y-1)===10)))relocate(o);
 for(let j=falling.length-1;j>=0;j--)if(floorOf(falling[j].y+10)===f)falling.splice(j,1);
 for(const p of projs)if(floorOf(p.y)===f)p.dead=true;
 closeT=60*18;shake(9);sfx('metal');sfx('thud');
}
function reopenFloor(){
 for(const s of lockSave)if(gT[s.i]===10){gT[s.i]=s.t;gHP[s.i]=s.t?MAT[s.t].hp:0;dirty.add(s.i);const c=s.i%COLS,r=(s.i/COLS)|0;if(Math.random()<.3)FX.sparks(c*CELL+10,r*CELL+10,3,'#ffcc33',4,null,0,12,1.5)}
 lockSave=[];banner('ÉTAGE '+(4-closedF)+' ROUVERT','la voie est libre','#ffcc33');closedF=-1;
}
function drawClosed(g){
 if(closedF<0)return;
 const y0=closedF*FH+CELL,y1=(closedF+1)*FH,x0=CELL,x1=W-CELL,hh=y1-y0,cy=(y0+y1)/2;
 g.textAlign='center';g.textBaseline='middle';
 if(closeWarnT>0){const p=0.5+0.5*Math.sin(time*0.35);g.fillStyle=`rgba(255,40,30,${0.1+0.16*p})`;g.fillRect(x0,y0,x1-x0,hh);
  g.font='64px Bungee, Impact, sans-serif';g.fillStyle=`rgba(255,220,120,${0.55+0.4*p})`;g.fillText('FERMETURE '+Math.ceil(closeWarnT/60),W/2,cy);return}
 g.fillStyle='rgba(8,8,12,.88)';g.fillRect(x0,y0,x1-x0,hh);
 g.save();g.beginPath();g.rect(x0,y0,x1-x0,hh);g.clip();
 for(const yy of [y0,y1-18]){for(let x=x0-30;x<x1;x+=28){g.fillStyle='rgba(255,204,51,.5)';g.beginPath();g.moveTo(x,yy+18);g.lineTo(x+14,yy+18);g.lineTo(x+32,yy);g.lineTo(x+18,yy);g.fill()}}
 g.strokeStyle=`rgba(255,60,40,${0.35+0.25*Math.sin(time*0.2)})`;g.lineWidth=2;g.beginPath();for(let i=1;i<6;i++){const yy=y0+20+i*(hh-40)/6;g.moveTo(x0,yy);g.lineTo(x1,yy)}g.stroke();
 g.restore();
 g.font='70px Bungee, Impact, sans-serif';g.fillStyle='rgba(255,204,51,.9)';g.fillText('FERMÉ',W/2,cy-10);
 g.font='22px Bungee, Impact, sans-serif';g.fillStyle='rgba(255,255,255,.7)';g.fillText('réouverture dans '+Math.ceil(closeT/60)+' s',W/2,cy+42);
}

// ----- vague d'explosions & tempête -----
function waveStart(){
 const dir=Math.random()<.5?1:-1;
 for(let s=0;s<9;s++){const x=dir>0?70+s*105:W-70-s*105;
  for(let f=0;f<4;f++){if(f===closedF)continue;queueBoom(x+rnd(-20,20),f*FH+CELL+rnd(50,190),62,48,null,12+s*16+f*4+rnd(0,6))}}
}
function stormStrike(x,fl){
 const ytop=(fl*12+1)*CELL,gy=groundBelow(x,ytop+5);
 bolts.push({x,y0:ytop,y1:gy,t:0,dur:16,col:'#b9c8ff',seed:Math.random()*1000});
 for(const t of fighters){if(!t.present||t.inv>0||t.hidden||t.pinBy||(t.ko&&t.mode==='rag'))continue;
  const tx=t.cx(),ty=t.cy();if(Math.abs(tx-x)<24&&ty>ytop-10&&ty<gy+10)applyHit(t,null,{d:7,a:-82,b:10,g:1.4,s:30,fx:'elec',launch:1},sgn(tx-x)||1,tx,ty)}
 if(monster.alive()&&Math.abs(monster.x-x)<40&&monster.y>ytop&&monster.y<=gy+10)monster.takeHit(9,null,x,monster.y-90,1);
 envHit(x,gy+4,14,30,0,null);envHit(x,ytop-6,14,30,0,null);
 FX.glow(x,gy,150,'#ffffff',10);FX.glow(x,gy,220,'#8fa6ff',16);FX.ring(x,gy-4,6,74,'#ffffff',14,5);FX.sparks(x,gy-4,22,'#fff7a0',10,-Math.PI/2,2.6,20,2);
 flash(.25,'#e8f0ff');shake(8);sfx('zap');
}

// ----- catalogue -----
const EVENTS=[
 {id:'panne',lab:'Panne de courant',n:'PANNE DE COURANT',s:'seuls les combattants brillent',c:'#9fb4ff',run(){blackoutT=BO_DUR;return{rem:()=>blackoutT}}},
 {id:'seisme',lab:'Séisme',n:'SÉISME',s:'tout tremble, tout casse',c:'#ffb36b',run(){quakeT=60*5;return{rem:()=>quakeT}}},
 {id:'barils',lab:'Pluie de barils',n:'PLUIE DE BARILS',s:'attention à vos têtes',c:'#ff5b4a',run(){rainN=10;rainT=0;return{rem:()=>rainN>0?rainN*16+Math.max(0,rainT):(falling.length?30:0)}}},
 {id:'lune',lab:'Gravité réduite',n:'GRAVITÉ RÉDUITE',s:'jonglages lunaires',c:'#8fe6ff',run(){lowGT=60*12;return{rem:()=>lowGT}}},
 {id:'rage',lab:'Rage totale',n:'RAGE TOTALE',s:'super attaques pour tous',c:'#ffd23c',run(){for(const f of fighters)if(f.present)f.energy=100;return{rem:()=>0}}},
 {id:'vague',lab:"Vague d'explosions",n:"VAGUE D'EXPLOSIONS",s:"tout saute d'un mur à l'autre",c:'#ff7a2e',run(){waveStart();return{rem:()=>boomQ.length?Math.max(...boomQ.map(b=>b.t))+30:0}}},
 {id:'turbo',lab:'Turbo',n:'TURBO',s:'tout le monde accélère',c:'#5cf0ff',run(){turboT=60*14;return{rem:()=>turboT}}},
 {id:'invite',lab:'Invité surprise',n:'INVITÉ SURPRISE',s:'un combattant de plus entre dans la mêlée',c:'#47f59a',ok:()=>!guest&&Game.mode==='sandbox',run(){guestIn(60*28);return{s:guest.name+' entre dans la mêlée',rem:()=>guest&&guest.active?guest.leaveT:0}}},
 {id:'monstre',lab:'Monstre',n:'UN MONSTRE ATTAQUE',s:'il détruit tout sur son passage',c:'#ff3b3b',ok:()=>!monster.present,run(){monster.spawn(60*30);return{rem:()=>monster.alive()?Math.max(0,monster.dur):0}}},
 {id:'bonus',lab:'Pluie de bonus',n:'PLUIE DE BONUS',s:'soins, rage, vitesse, bouclier…',c:'#7df9ff',run(){PU.rain(7);return{rem:()=>PU.raining()}}},
 {id:'ferme',lab:'Étage fermé',c:'#ffcc33',ok:()=>closedF<0,run(){return closeFloorStart()}},
 {id:'foudre',lab:'Tempête de foudre',n:'TEMPÊTE DE FOUDRE',s:'le ciel se déchaîne',c:'#c8d4ff',run(){stormT=60*9;stormCd=20;return{rem:()=>stormT}}},
];
function evOk(e){return(!e.ok||e.ok())&&Game.evAllowed(e)}
function evBusy(){return !!(evActive&&evActive.rem()>0)}
function cancelEvent(){
 blackoutT=0;quakeT=0;lowGT=0;rainN=0;turboT=0;stormT=0;boomQ.length=0;
 for(let i=marks.length-1;i>=0;i--)if(marks[i].storm)marks.splice(i,1);
 if(monster.alive()){monster.state='leave';monster.st=0;FX.text(monster.x,monster.y-200,"LE MONSTRE S'EN VA",'#ff8a7a',20,80)}
 if(guest&&guest.active){if(guest.present)guest.leave();else{guest.active=false;guest.respawnT=Infinity}}
 if(closedF>=0){if(closeWarnT>0){closedF=-1;closeWarnT=0}else reopenFloor()}
 if(evActive)banner('ÉVÉNEMENT ANNULÉ','retour au calme','#8b93a7');
 evActive=null;evT=Game.evGap||EV_GAP;
}
function randomEvent(){if(evBusy())return false;const c=EVENTS.filter(e=>e.id!==lastEv&&evOk(e));if(!c.length)return false;runEvent(pick(c));return true}
function runEvent(e){
 lastEv=e.id;const r=e.run()||{};const n=r.n||e.n;
 banner(n,r.s||e.s,e.c);evActive={n,c:e.c,rem:r.rem||(()=>0)};HOOK.event&&HOOK.event(e);
}
function resetEvents(){
 cancelEventQuiet();mutT=rnd(60*50,60*80);evT=Game.evGap||EV_GAP;lastEv='';
}
function cancelEventQuiet(){evActive=null;cancelEvent();texts.length=0}
function eventsStep(k){
 guestCleanup();
 if(Game.hold){monster.update(k);return}
 mutT-=k;if(mutT<=0&&!Game.noMutate){mutT=rnd(60*50,60*80);const fs=[0,1,2,3].filter(f=>f!==closedF);mutateFloor(pick(fs),true)}
 if(evActive){if(evActive.rem()<=0){evActive=null;evT=Game.evGap||EV_GAP}}
 else if(evAuto){evT-=k;if(evT<=0){const c=EVENTS.filter(e=>e.id!==lastEv&&evOk(e));if(c.length)runEvent(pick(c));else evT=Game.evGap||EV_GAP}}
 if(blackoutT>0)blackoutT-=k;if(lowGT>0)lowGT-=k;
 if(turboT>0){turboT-=k;turboG+=k;if(turboG>=3){turboG=0;for(const f of fighters)if(f.present&&f.mode==='norm'&&!f.hidden&&(Math.abs(f.vx)>1.5||f.move))FX.ghost(f)}}
 if(quakeT>0){quakeT-=k;shake(3.5);
  if(Math.random()<0.12*k){const c=rint(1,47),r=rint(1,47),t=tAt(c,r);if(t>1&&t!==8)damageCell(c,r,rnd(15,40),{vy:2})}
  if(Math.random()<0.5*k){const s=pick([12,24,36]);FX.debris(rnd(30,W-30),s*CELL+CELL+2,1,['#8d877d','#6b665e'],0,1,0.5)}
  for(const f of fighters)if(f.present&&f.mode==='norm'&&f.onGround&&Math.random()<0.01*k){f.vy=-3;f.onGround=false}}
 if(rainN>0){rainT-=k;if(rainT<=0){rainT=16;rainN--;const fl=pick([0,1,2,3].filter(f=>f!==closedF)),c=rint(2,46),r=fl*12+1;if(tAt(c,r)===0)falling.push({x:c*CELL,y:r*CELL,vy:0,t:7,hit:[]})}}
 if(stormT>0){stormT-=k;stormCd-=k;if(stormCd<=0){stormCd=rnd(14,30);
  const fl=pick([0,1,2,3].filter(f=>f!==closedF)),on=fighters.filter(o=>o.present&&floorOf(o.fy()-5)===fl);
  const x=on.length&&Math.random()<.55?clamp(pick(on).cx()+rnd(-30,30),40,W-40):rnd(40,W-40);
  marks.push({x,y:groundBelow(x,(fl*12+2)*CELL),t:0,dur:22,f:null,col:'#c8d4ff',storm:true,fl})}}
 if(closedF>=0){if(closeWarnT>0){closeWarnT-=k;if(closeWarnT<=0)sealFloor()}else{for(const o of fighters)if(inClosed(o)&&!o.pinBy)relocate(o);closeT-=k;if(closeT<=0)reopenFloor()}}
 monster.update(k);
}
function drawEventPill(g){
 if(bannerO&&bannerO.a<bannerO.life-20)return;
 const r=evActive?evActive.rem():0,idle=!evActive||r<=0;if(idle&&!evAuto)return;
 const txt=idle?'Prochain événement · '+Math.max(1,Math.ceil(evT/60/speedMul))+' s':evActive.n+' · '+Math.ceil(r/60/speedMul)+' s';
 const col=idle?'#8b93a7':evActive.c;
 g.font='600 13px Rubik, system-ui, sans-serif';const w=g.measureText(txt).width+26;
 const px=Game.pillLeft?10:vw-w-10,py=uiTop;g.globalAlpha=idle?.7:.92;g.fillStyle='rgba(8,9,14,.85)';g.beginPath();g.roundRect?g.roundRect(px,py,w,28,14):g.rect(px,py,w,28);g.fill();
 g.strokeStyle=col;g.lineWidth=1.5;g.stroke();g.fillStyle=col;g.beginPath();g.arc(px+13,py+14,4,0,TAU);g.fill();
 g.fillStyle=idle?'#c9cfdc':'#ffffff';g.textAlign='left';g.textBaseline='middle';g.fillText(txt,px+23,py+14.5);g.globalAlpha=1;
}
