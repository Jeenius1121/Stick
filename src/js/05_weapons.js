// ================= PROJECTILES, RAYONS, FOUDRE, ÉVÉNEMENTS DE COUPS =================
const projs=[],beams=[],bolts=[],marks=[];
function spawnProj(o){projs.push(Object.assign({dead:false,trail:[],life:150,grav:0,spin:0},o))}
function projPop(p){p.dead=true;FX.glow(p.x,p.y,p.r*10,p.col,12);FX.ring(p.x,p.y,4,p.r*5,p.col,14,4);FX.sparks(p.x,p.y,10,p.col,6,null,0,16,2);if(p.kind==='fire')FX.fire(p.x,p.y,10,10,3);sfx('kihit',.6)}
function projStep(k){
 for(const p of projs){
  if(p.dead)continue;
  p.life-=k;p.vy+=p.grav*G*k;p.x+=p.vx*k;p.y+=p.vy*k;p.spin+=k*0.6;
  p.trail.push({x:p.x,y:p.y});if(p.trail.length>9)p.trail.shift();
  if(p.kind!=='star'&&Math.random()<0.5*k)FX.sparks(p.x,p.y,1,p.col,1.5,null,0,10,1.4);
  if(p.life<=0){p.dead=true;FX.glow(p.x,p.y,40,p.col,8);continue}
  const t=typeXY(p.x,p.y);
  if(t!==0&&t!==8){envHit(p.x,p.y,p.r+5,p.e,sgn(p.vx),p.owner);projPop(p);continue}
  for(const f of fighters){
   if(f===p.owner||!f.present||f.inv>0||f.hidden||f.pinBy||(f.ko&&f.mode==='rag')||!foe(p.owner,f))continue;
   if(f.hurt(p.x,p.y,p.r)){const dir=sgn(p.vx);
    if(f.mode==='norm'&&f.state==='guard'&&f.face===-dir)blockHit(f,null,{d:p.d*0.3,b:p.b*0.6,g:0},dir,p.x,p.y);
    else applyHit(f,p.owner,p,dir,p.x,p.y);
    projPop(p);break}
  }
  if(!p.dead&&monster.hurt(p.x,p.y,p.r)){monster.takeHit(p.d,p.owner,p.x,p.y,sgn(p.vx));projPop(p)}
 }
 for(let i=0;i<projs.length;i++)for(let j=i+1;j<projs.length;j++){const a=projs[i],b=projs[j];
  if(a.dead||b.dead||a.owner===b.owner||!foe(a.owner,b.owner))continue;
  if((a.x-b.x)**2+(a.y-b.y)**2<(a.r+b.r+2)**2){projPop(a);projPop(b);const x=(a.x+b.x)/2,y=(a.y+b.y)/2;FX.glow(x,y,120,'#ffffff',10);FX.text(x,y-24,'CLASH !','#ffe680',22);sfx('clash',.7)}}
 for(let i=projs.length-1;i>=0;i--)if(projs[i].dead)projs.splice(i,1);
}
function beamStep(k){
 for(const b of beams){
  const f=b.o;b.t+=k;
  const alive=f.present&&f.mode==='norm'&&f.move&&f.move.n==='beam';
  if(!alive&&b.t<b.dur-8)b.t=b.dur-8;
  if(alive){const h=f.J[6],h1=f.J[4];b.x=(h.x+h1.x)/2+f.face*4;b.y=(h.y+h1.y)/2;b.dir=f.face;f.vx-=f.face*0.05*k}
  const w=b.w*(b.t<6?b.t/6:b.t>b.dur-8?Math.max(0,(b.dur-b.t)/8):1);b.cw=w;
  let len=0,stop=false;
  for(len=0;len<1000;len+=6){const x=b.x+b.dir*len;if(x<=CELL||x>=W-CELL)break;
   for(const oy of [-w*0.35,0,w*0.35]){const c=Math.floor(x/CELL),r=Math.floor((b.y+oy)/CELL),t=tAt(c,r);
    if(t===0||t===8)continue;if(t>1)damageCell(c,r,4.2*k,{vx:b.dir*5,vy:rnd(-3,1),owner:f});stop=true;break}
   if(stop)break}
  b.len=len;
  const ex=b.x+b.dir*len;
  if(Math.random()<0.7*k)FX.sparks(ex,b.y+rnd(-w/3,w/3),2,'#ffffff',7,b.dir>0?Math.PI:0,2,14,2);
  if(Math.random()<0.6*k)FX.sparks(b.x+b.dir*rnd(0,len),b.y+rnd(-w/2,w/2),1,b.col,8,b.dir>0?0:Math.PI,0.3,12,1.6);
  if(stop&&Math.random()<0.3*k)FX.debris(ex,b.y,1,['#c8c2b8','#8d877d'],-b.dir*4,-2,3);
  shake(2.2);f.heat+=0.05*k;
  const x0=Math.min(b.x,ex),x1=Math.max(b.x,ex),y0=b.y-w/2-4,y1=b.y+w/2+4;
  for(const t of fighters){
   if(t===f||!t.present||t.inv>0||t.hidden||(t.ko&&t.mode==='rag')||t.pinBy||!foe(f,t))continue;
   let tx0,tx1,ty0,ty1;
   if(t.mode==='rag'){tx0=1e9;tx1=-1e9;ty0=1e9;ty1=-1e9;for(const p of t.rag){tx0=Math.min(tx0,p.x);tx1=Math.max(tx1,p.x);ty0=Math.min(ty0,p.y);ty1=Math.max(ty1,p.y)}}
   else{tx0=t.x-9;tx1=t.x+9;ty0=t.y-66;ty1=t.y}
   if(tx1<x0||tx0>x1||ty1<y0||ty0>y1)continue;
   const hx=clamp(b.x+b.dir*len*0.98,tx0,tx1),hy=clamp(b.y,ty0,ty1);
   if(b.t>b.dur-12){if(!b.fin.has(t)){b.fin.add(t);applyHit(t,f,{d:6,a:-18,b:13,g:2.2,s:30,fx:'energy',launch:1},b.dir,hx,hy)}}
   else if(b.t-(b.hits.get(t)??-99)>=5){b.hits.set(t,b.t);
    if(t.mode==='norm'&&t.state==='guard'&&t.face===-b.dir){t.vx=b.dir*4;t.guardT=10;FX.sparks(t.x+t.face*12,t.y-44,4,'#9fe6ff',5)}
    else applyHit(t,f,{d:1.6,a:-12,b:4,g:.3,s:14,fx:'energy',noStop:1},b.dir,hx,hy)}
  }
  if(monster.alive()&&monster.x+28>x0&&monster.x-28<x1&&monster.y>y0&&monster.y-176<y1&&b.t-(b.hits.get(monster)??-99)>=5){b.hits.set(monster,b.t);monster.takeHit(2,f,clamp(ex,monster.x-28,monster.x+28),b.y,b.dir)}
 }
 for(let i=beams.length-1;i>=0;i--)if(beams[i].t>=beams[i].dur)beams.splice(i,1);
}
function boltStep(k){for(let i=bolts.length-1;i>=0;i--){bolts[i].t+=k;if(bolts[i].t>=bolts[i].dur)bolts.splice(i,1)}}
function markStep(k){for(let i=marks.length-1;i>=0;i--){const m=marks[i];m.t+=k;if(m.storm&&!m.done&&m.t>=m.dur){m.done=true;stormStrike(m.x,m.fl)}if(m.t>=m.dur+2)marks.splice(i,1)}}
function strike(x,f){
 const fl=floorOf(f.y-5);const ytop=(fl*12+1)*CELL,gy=groundBelow(x,ytop+5);
 bolts.push({x,y0:ytop,y1:gy,t:0,dur:16,col:f.col,seed:Math.random()*1000});
 for(const t of fighters){
  if(t===f||!t.present||t.inv>0||t.hidden||t.pinBy||(t.ko&&t.mode==='rag')||!foe(f,t))continue;
  const tx=t.cx(),ty=t.cy();
  if(Math.abs(tx-x)<24&&ty>ytop-10&&ty<gy+10)applyHit(t,f,{d:9,a:-82,b:10,g:1.7,s:30,fx:'elec',launch:1},sgn(tx-x)||1,tx,ty);
 }
 if(monster.alive()&&Math.abs(monster.x-x)<40&&monster.y>ytop&&monster.y<=gy+10)monster.takeHit(9,f,x,monster.y-90,1);
 envHit(x,gy+4,14,30,0,f);envHit(x,ytop-6,14,30,0,f);
 FX.glow(x,gy,150,'#ffffff',10);FX.glow(x,gy,220,f.col,16);FX.ring(x,gy-4,6,74,'#ffffff',14,5);FX.sparks(x,gy-4,22,'#fff7a0',10,-Math.PI/2,2.6,20,2);
 flash(.28,'#e8f0ff');shake(9);sfx('zap');f.heat+=3;
}
function groundAt(x,y){return groundBelow(x,y)}

const EV={
 palmFx(f){const h=f.J[6];FX.ring(h.x+f.face*10,h.y,6,62,f.col,16,6);FX.glow(h.x,h.y,110,f.col,12);FX.sparks(h.x,h.y,12,f.col,8,f.face>0?0:Math.PI,1,16,2);sfx('ki',.8)},
 kiball(f){const h=f.J[6],kind=f.A.ball||'ki';const col=kind==='fire'?'#ff8a1f':kind==='elec'?'#fff06a':kind==='ice'?'#bff0ff':f.col;
  const ice=kind==='ice';
  spawnProj({x:h.x+f.face*8,y:h.y,vx:f.face*(ice?7.5:8.5),vy:0,r:9,owner:f,d:ice?5:7,a:-18,b:ice?3:8.5,g:ice?.4:1.5,s:24,e:30,col,kind,fx:kind==='fire'?'fire':kind==='elec'?'elec':'energy',freeze:ice?48:0});
  FX.glow(h.x,h.y,80,col,10);FX.ring(h.x,h.y,4,32,col,12,3);sfx(kind==='fire'?'fire':ice?'freeze':'ki',ice?.5:1)},
 shuriken(f){const h=f.J[6];for(const a of [-0.12,0,0.12])spawnProj({x:h.x,y:h.y,vx:f.face*11*Math.cos(a),vy:11*Math.sin(a),r:5,owner:f,d:3,a:-15,b:4.5,g:.6,s:16,e:10,col:'#bff3ff',kind:'star',grav:0.04,life:90});sfx('shuri')},
 chargeFx(f){f.charging=true;sfx('super',.5);FX.glow(f.x,f.y-30,120,f.col,30)},
 beam(f){f.charging=false;HOOK.super(f);if(f.human)Platform.haptic('heavy');const h=f.J[6];beams.push({o:f,x:h.x,y:h.y,dir:f.face,t:0,dur:50,w:22,len:0,cw:0,col:f.col,hits:new Map(),fin:new Set()});
  flash(.3,f.col);slowmo(.5,14);sfx('beam');FX.ring(h.x,h.y,8,95,f.col,18,6);FX.text(f.x,f.y-90,'RAYON !',f.col,24,50);f.heat+=6;punch=Math.max(punch,.1)},
 castFx(f){FX.glow(f.J[6].x,f.J[6].y,70,f.col,22);sfx('zap',.3)},
 lightningMark(f){const t=f.target;const x=t&&t.present?t.cx():f.x+f.face*120;const fl=floorOf(f.y-5);const gy=groundBelow(x,(fl*12+2)*CELL);marks.push({x,y:gy,t:0,dur:20,f,col:f.col});f.boltX=x},
 lightning(f){const m=marks.find(m=>m.f===f);const x=m?m.x:(f.boltX??f.x);if(m)m.t=m.dur;strike(x,f)},
 vanish(f){FX.smoke(f.x,f.y-30,10,14,'#555a66');FX.ring(f.x,f.y-30,4,42,f.col,12,3);FX.ghost(f);f.hidden=true;f.inv=99;sfx('tele')},
 appear(f){const t=f.target;
  if(t&&t.present&&!t.hidden){const tx=t.cx(),side=-(t.face||1),ty=t.mode==='rag'?groundBelow(tx,t.rag[2].y-10):t.y;
   f.x=clamp(tx+side*30,CELL+10,W-CELL-10);f.y=ty;if(f.bodyBlocked())f.x=clamp(tx-side*30,CELL+10,W-CELL-10);if(f.bodyBlocked())f.x=tx;
   if(f.bodyBlocked())f.unstick();f.face=sgn(tx-f.x)||1;f.vy=0}
  f.hidden=false;f.inv=0;FX.smoke(f.x,f.y-30,8,12,'#555a66');FX.ring(f.x,f.y-30,4,44,f.col,12,3);sfx('tele');f.forceNext=true;f.solve()},
 superFx(f){HOOK.super(f);if(f.human)Platform.haptic('heavy');FX.text(f.x,f.y-90,'SUPER !',f.col,30,60);flash(.3,f.col);invert(3);slowmo(.35,24);sfx('super');FX.ring(f.x,f.y-34,10,150,f.col,24,6);FX.glow(f.x,f.y-34,220,f.col,20);f.heat+=8;punch=Math.max(punch,.15)},
 meteorJump(f){f.vy=-15;f.vx=f.face*2;f.onGround=false;FX.dust(f.x,f.y,10,4);FX.ring(f.x,f.y,6,64,'#ffffff',14,4);sfx('jump')},
 meteorDive(f){const t=f.target;const tx=t&&t.present?t.cx():f.x+f.face*100,ty=t&&t.present?t.fy():f.y+200;
  const dx=tx-f.x,dy=Math.max(80,ty-f.y),d=Math.hypot(dx,dy);f.diveV={x:dx/d*15,y:dy/d*15};f.face=sgn(dx)||f.face;f.meteor=true;sfx('fire')},
 meteorImpact(f){f.meteor=false;f.diveV=null;explode(f.x,f.y-8,118,108,f);FX.fire(f.x,f.y,30,18,7);slowmo(.4,22);punch=Math.max(punch,.18);FX.text(f.x,f.y-80,'MÉTÉORE !',f.col,26,60)},
 slamImpact(f){const x=f.x,y=f.y;envHit(x,y+10,26,90,0,f);
  FX.ring(x,y-4,6,115,'#ffffff',18,6);FX.dust(x-20,y,8,5);FX.dust(x+20,y,8,5);FX.glow(x,y,160,f.col,12);shake(11);sfx('boom',.6);
  for(const t of fighters){if(t===f||!t.present||t.inv>0||t.hidden||t.pinBy||(t.ko&&t.mode==='rag')||!foe(f,t))continue;
   const dx=t.cx()-x,dy=t.fy()-y;if(Math.abs(dx)<115&&Math.abs(dy)<50)applyHit(t,f,{d:7,a:-65,b:9,g:1.5,s:28,fx:'heavy',launch:1},sgn(dx)||1,t.cx(),t.cy())}},
 diveLand(f){FX.dust(f.x,f.y,6,3);envHit(f.x+f.face*6,f.y+8,12,25,f.face,f);shake(4)},
 release(f){const t=f.grabbed;if(!t)return;f.grabbed=null;t.pinBy=null;t.ragPow=12;
  applyHit(t,f,{d:8,a:-22,b:13,g:1.6,s:30,fx:'heavy',launch:1},f.face,t.rag[1].x,t.rag[1].y)},
 releaseSuplex(f){const t=f.grabbed;if(!t)return;f.grabbed=null;t.pinBy=null;t.ragPow=14;
  applyHit(t,f,{d:10,a:80,b:15,g:1.5,s:30,fx:'heavy',launch:1},-f.face,t.rag[1].x,t.rag[1].y);
  envHit(f.x-f.face*22,f.y+8,20,40,-f.face,f);shake(12);FX.dust(f.x-f.face*20,f.y,10,5)},
 rushHit(f){const t=f.rushT;if(!t||t.pinBy!==f)return;t.dmg+=1.5;t.hits+=0.5;f.combo=f.comboT>0?f.combo+1:1;f.comboT=75;f.hitConnected=true;comboPopup(f);
  const p=t.rag[rint(0,2)];FX.hit(p.x,p.y,5,f.col,f.face,null);FX.ghost(f);sfx('hit',.6);t.ragImpulse(f.face*rnd(1,3),rnd(-2,1),0.5);t.flash=3;f.energy=Math.min(100,f.energy+1)},
 rushFinish(f){const t=f.rushT;f.rushT=null;if(!t||t.pinBy!==f)return;t.pinBy=null;t.ragPow=16;
  applyHit(t,f,{d:12,a:-24,b:17,g:2.2,s:30,fx:'energy',launch:1},f.face,t.rag[1].x,t.rag[1].y);slowmo(.3,30);punch=Math.max(punch,.15)},
 burst(f){f.taken=0;const cx=f.x,cy=f.y-34;
  FX.ring(cx,cy,10,135,f.col,22,8);FX.glow(cx,cy,230,f.col,14);FX.sparks(cx,cy,24,f.col,10,null,0,20,2);FX.text(cx,cy-56,'BURST !',f.col,26);shake(8);sfx('kihit');
  for(const t of fighters){if(t===f||!t.present||t.inv>0||t.hidden||t.pinBy||(t.ko&&t.mode==='rag')||!foe(f,t))continue;
   const dx=t.cx()-cx,dy=t.cy()-cy,d=Math.hypot(dx,dy);if(d<125)applyHit(t,f,{d:3,a:Math.atan2(dy-20,Math.abs(dx)||1)/D2R,b:10,g:.5,s:24,launch:1,fx:'energy'},sgn(dx)||1,t.cx(),t.cy())}},
 sjCharge(f){FX.dust(f.x,f.y,6,2);FX.glow(f.x,f.y-10,70,f.col,10);shake(2)},
 sjGo(f){FX.ring(f.x,f.y-2,6,70,'#ffffff',14,4);FX.dust(f.x,f.y,10,4);FX.lines(f.x,f.y-30,8,f.col,6);sfx('jump',1);sfx('swish',.8);f.heat+=2},
 stompFx(f){const p=f.J[10];FX.dust(p.x,p.y+2,6,3);FX.ring(p.x,p.y,4,40,'#ffffff',10,3);shake(4)},
 hayCharge(f){sfx('super',.35);FX.glow(f.J[6].x,f.J[6].y,60,f.col,18)},
 clinchHit(f){const t=f.grabbed;if(!t||t.pinBy!==f)return;t.dmg+=2;t.hits+=1;t.heat+=1;f.combo=f.comboT>0?f.combo+1:1;f.comboT=75;f.hitConnected=true;comboPopup(f);
  const p=f.J[9];FX.hit(p.x+f.face*6,p.y,6,f.col,f.face,null);sfx('hitH',.6);shake(3);t.ragImpulse(f.face*1.5,-2.5,0.5);t.flash=3;f.energy=Math.min(100,f.energy+2)},
 clinchEnd(f){const t=f.grabbed;if(!t)return;f.grabbed=null;t.pinBy=null;t.ragPow=12;applyHit(t,f,{d:7,a:-10,b:12,g:1.8,s:28,fx:'heavy',launch:1},f.face,t.rag[1].x,t.rag[1].y)},
 judoRelease(f){const t=f.grabbed;if(!t)return;f.grabbed=null;t.pinBy=null;t.ragPow=14;
  applyHit(t,f,{d:10,a:72,b:15,g:1.5,s:30,fx:'heavy',launch:1},f.face,t.rag[1].x,t.rag[1].y);
  envHit(f.x+f.face*24,f.y+8,20,40,f.face,f);shake(11);FX.dust(f.x+f.face*24,f.y,10,5)},
 auraStart(f){f.charging=true;FX.ring(f.x,f.y-34,6,80,f.col,18,4);sfx('super',.4)},
};

// ----- dessin -----
function drawProjs(ctx){
 for(const p of projs){
  for(let i=0;i<p.trail.length;i++){const q=p.trail[i],a=i/p.trail.length;drawGlow(ctx,q.x,q.y,p.r*3.4*a,p.col,a*0.6)}
  if(p.kind==='star'){ctx.globalCompositeOperation='source-over';ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.spin);ctx.fillStyle='#e8fbff';ctx.beginPath();
   for(let i=0;i<8;i++){const r=i%2?2:7;ctx.lineTo(Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r)}ctx.fill();ctx.restore();ctx.globalCompositeOperation='lighter';drawGlow(ctx,p.x,p.y,20,p.col,.5);continue}
  drawGlow(ctx,p.x,p.y,p.r*7,p.col,1);drawGlow(ctx,p.x,p.y,p.r*2.6,'#ffffff',1);
  if(p.kind==='ice'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.spin*0.5);ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(235,250,255,.9)';ctx.beginPath();for(let i=0;i<6;i++){const r=i%2?4:10;ctx.lineTo(Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r)}ctx.fill();ctx.restore();ctx.globalCompositeOperation='lighter'}
  if(p.kind==='elec'){ctx.strokeStyle='#ffffff';ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<3;i++){let x=p.x,y=p.y;ctx.moveTo(x,y);for(let j=0;j<3;j++){x+=rnd(-9,9);y+=rnd(-9,9);ctx.lineTo(x,y)}}ctx.stroke()}
 }
}
function drawBeams(ctx){
 for(const b of beams){
  const w=b.cw;if(w<=0.5)continue;const ex=b.x+b.dir*b.len,x0=Math.min(b.x,ex),L=Math.abs(ex-b.x),fl=1+Math.sin(time*1.9)*0.13;
  ctx.fillStyle=rgba(b.col,0.22);ctx.fillRect(x0,b.y-w*1.15*fl,L,2.3*w*fl);
  ctx.fillStyle=rgba(b.col,0.65);ctx.fillRect(x0,b.y-w*0.5*fl,L,w*fl);
  ctx.fillStyle='rgba(255,255,255,0.92)';ctx.fillRect(x0,b.y-w*0.2,L,w*0.4);
  ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.4;ctx.beginPath();
  for(let s=0;s<2;s++){const ph=time*0.6+s*3;ctx.moveTo(b.x,b.y);for(let d=0;d<=L;d+=14)ctx.lineTo(b.x+b.dir*d,b.y+Math.sin(d*0.06-ph*2)*w*0.42*(s?1:-1))}
  ctx.stroke();
  drawGlow(ctx,b.x,b.y,w*3.4,b.col,1);drawGlow(ctx,b.x,b.y,w*1.4,'#ffffff',1);drawGlow(ctx,ex,b.y,w*4,b.col,1);drawGlow(ctx,ex,b.y,w*1.8,'#ffffff',1);
 }
}
function drawBolts(ctx){
 for(const b of bolts){
  const a=1-b.t/b.dur,seed=Math.floor(b.t/2)+b.seed;let s=seed;const R=()=>{s=(s*9301+49297)%233280;return s/233280};
  const pts=[];for(let y=b.y0;y<b.y1;y+=14)pts.push([b.x+(R()-.5)*22,y]);pts.push([b.x,b.y1]);
  for(const [lw,c,al] of [[9,b.col,.35*a],[4,b.col,.8*a],[1.8,'#ffffff',a]]){ctx.globalAlpha=al;ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(const p of pts)ctx.lineTo(p[0],p[1]);
   for(let i=2;i<pts.length-1;i+=3){const p=pts[i];ctx.moveTo(p[0],p[1]);ctx.lineTo(p[0]+(R()-.5)*50,p[1]+R()*30)}ctx.stroke()}
  ctx.globalAlpha=1;drawGlow(ctx,b.x,b.y1,90,b.col,a);drawGlow(ctx,b.x,b.y0,60,'#ffffff',a*0.7);
 }
}
function drawMarks(ctx){
 for(const m of marks){if(m.t>=m.dur)continue;const p=m.t/m.dur,pulse=0.5+0.5*Math.sin(m.t*0.9);
  ctx.globalAlpha=0.35+0.5*pulse;ctx.strokeStyle=m.col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y-2,26*(1-p*0.5),6*(1-p*0.5),0,0,TAU);ctx.stroke();
  ctx.globalAlpha=0.12+0.2*p;ctx.fillStyle=m.col;ctx.fillRect(m.x-2,m.y-220,4,218);ctx.globalAlpha=1}
}
