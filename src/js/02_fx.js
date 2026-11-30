// ================= FX : particules, lueurs, textes, son =================
let shakeV=0,flashA=0,flashC='#ffffff',invertT=0,slowT=0,slowS=1,punch=0;
// réglages d'accessibilité / performance (pilotés par les paramètres)
const FXC={shake:1,flash:1,parts:1};
function shake(v){v*=(RM?0.25:1)*FXC.shake;if(v>shakeV)shakeV=Math.min(v,22)}
function slowmo(s,frames){if(slowT<=0||s<slowS)slowS=s;slowT=Math.max(slowT,frames)}
function flash(a,c='#ffffff'){a*=(RM?0.3:1)*FXC.flash;if(a>flashA){flashA=a;flashC=c}}
function invert(n){if(!RM&&FXC.flash>=1)invertT=Math.max(invertT,n)}

const parts=[],texts=[],ghosts=[];let pRing=0,MAXP=950;
const K_DEB=0,K_SHARD=1,K_SMOKE=2,K_DUST=3,K_SPARK=4,K_FIRE=5,K_GLOW=6,K_RING=7,K_STAR=8,K_LINE=9,K_EMBER=10;
function mk(k,x,y,vx,vy,l,s,c,g=0,dr=0){
 const p={k,x,y,vx,vy,l,m:l,s,c,g,dr,r:Math.random()*TAU,vr:0,add:k>=4};
 if(FXC.parts<1&&k!==K_RING&&k!==K_GLOW&&Math.random()>FXC.parts)return p;
 if(parts.length<MAXP)parts.push(p);else{if(pRing>=parts.length)pRing=0;parts[pRing++]=p}
 return p;
}
const glowCache={};
function glowSpr(col){
 let g=glowCache[col];if(g)return g;
 g=document.createElement('canvas');g.width=g.height=64;const x=g.getContext('2d');
 const gr=x.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,rgba(col,1));gr.addColorStop(.22,rgba(col,.75));gr.addColorStop(.55,rgba(col,.22));gr.addColorStop(1,rgba(col,0));
 x.fillStyle=gr;x.fillRect(0,0,64,64);glowCache[col]=g;return g;
}
function drawGlow(ctx,x,y,s,col,a=1){if(s<=0||a<=0)return;ctx.globalAlpha=Math.min(1,a);ctx.drawImage(glowSpr(col),x-s/2,y-s/2,s,s);ctx.globalAlpha=1}

const FX={
 sparks(x,y,n,c,spd=6,ang=null,spread=Math.PI,life=16,w=2){for(let i=0;i<n;i++){const a=ang===null?Math.random()*TAU:ang+(Math.random()-.5)*spread;const v=spd*(0.35+Math.random()*0.85);mk(K_SPARK,x,y,Math.cos(a)*v,Math.sin(a)*v,life*(0.6+Math.random()*0.6),w,c,0.12,0.06)}},
 embers(x,y,n,c,spd=4){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(.3,1);mk(K_EMBER,x,y,Math.cos(a)*v,Math.sin(a)*v-1,rnd(30,60),rnd(1.5,3),c,0.35,0.02)}},
 glow(x,y,s,c,l=10){mk(K_GLOW,x,y,0,0,l,s,c)},
 ring(x,y,r0,r1,c,l=16,w=4){const p=mk(K_RING,x,y,0,0,l,w,c);p.r0=r0;p.r1=r1},
 star(x,y,s,c,l=7){const p=mk(K_STAR,x,y,0,0,l,s,c);p.n=rint(6,9)},
 lines(x,y,n,c,F){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=rnd(8,14)+F*0.4;mk(K_LINE,x+Math.cos(a)*10,y+Math.sin(a)*10,Math.cos(a)*v,Math.sin(a)*v,rnd(6,10),1.6,c,0,0.08)}},
 dust(x,y,n,spd=2,c='#b9b2a6',s=7){for(let i=0;i<n;i++){const a=-Math.PI*Math.random();mk(K_DUST,x+rnd(-6,6),y-2,Math.cos(a)*spd*rnd(.3,1.3),Math.sin(a)*spd*rnd(.1,.5),rnd(24,44),s*rnd(.6,1.3),c,-0.01,0.05)}},
 smoke(x,y,n,s=12,c='#3a3a42'){for(let i=0;i<n;i++){mk(K_SMOKE,x+rnd(-s,s)*.6,y+rnd(-s,s)*.6,rnd(-1.2,1.2),rnd(-1.6,-.2),rnd(45,90),s*rnd(.7,1.3),c,-0.03,0.03)}},
 fire(x,y,n,s=10,spd=3,c){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(.2,1);mk(K_FIRE,x+rnd(-4,4),y+rnd(-4,4),Math.cos(a)*v,Math.sin(a)*v-1,rnd(16,32),s*rnd(.6,1.4),c||pick(['#ffd34d','#ff8a1f','#ff4d1f','#ffb347']),-0.07,0.05)}},
 debris(x,y,n,cols,vx=0,vy=0,spd=4){for(let i=0;i<n;i++){const p=mk(K_DEB,x+rnd(-7,7),y+rnd(-7,7),vx+rnd(-spd,spd),vy+rnd(-spd*1.3,spd*0.3),rnd(70,140),rnd(2.5,6),pick(cols),1,0.004);p.vr=rnd(-.35,.35);p.asp=rnd(.45,1)}},
 shards(x,y,n,vx,vy,cols){for(let i=0;i<n;i++){const p=mk(K_SHARD,x+rnd(-8,8),y+rnd(-8,8),vx+rnd(-5,5),vy+rnd(-6,2),rnd(60,120),rnd(3,8),pick(cols),1,0.004);p.vr=rnd(-.4,.4)}},
 text(x,y,str,c,size=22,l=55){if(texts.length>14)texts.shift();texts.push({x,y,str,c,size,l,m:l,vy:-0.55})},
 ghost(f){if(ghosts.length>40)ghosts.shift();ghosts.push({J:f.J.map(p=>({x:p.x,y:p.y})),c:f.col,l:16,m:16,lw:f.A.lw})},
 hit(x,y,F,c,dir,kind){
  const big=F>=7.5,a0=dir>0?0:Math.PI;
  FX.glow(x,y,big?80:44,'#ffffff',big?8:6);
  FX.glow(x,y,big?130:70,c,big?14:9);
  FX.star(x,y,big?34:20,'#ffffff',big?8:6);
  FX.sparks(x,y,big?16:8,'#fff6c8',big?10:6,a0,1.6,big?18:13,big?2.6:2);
  FX.sparks(x,y,big?10:5,c,big?8:5,a0,2.4,20,2);
  if(big){FX.ring(x,y,6,64,'#ffffff',12,5);shake(3+F*0.5);FX.lines(x,y,10,'#ffffff',F)}
  else shake(1.5+F*0.2);
  if(kind==='energy'){FX.ring(x,y,10,90,c,20,6);FX.glow(x,y,160,c,16);FX.embers(x,y,8,c,5)}
  if(kind==='fire'){FX.fire(x,y,14,12,4)}
  if(kind==='elec'){FX.sparks(x,y,18,'#fff58a',11,null,0,14,1.6)}
 },
 boom(x,y,R){
  FX.glow(x,y,R*3.4,'#ff9d3b',18);FX.glow(x,y,R*1.8,'#fff1c4',9);
  FX.ring(x,y,R*0.3,R*1.6,'#ffd27a',22,8);FX.ring(x,y,R*0.2,R*2.6,'#ffffff',14,3);
  FX.fire(x,y,30,17,6);FX.smoke(x,y,14,R*0.32,'#2e2b2b');
  FX.sparks(x,y,26,'#ffe08a',13,null,0,26,2.6);FX.embers(x,y,18,'#ffb347',7);
  shake(10+R*0.06);flash(.32,'#ffdca0');sfx('boom');punch=Math.max(punch,.08);
 },
 breakCell(x,y,t,vx,vy,quiet){
  const m=MAT[t];if(!m)return;
  if(m.glass){FX.shards(x,y,quiet?3:9,vx,vy,m.deb);FX.sparks(x,y,quiet?2:6,'#e8fbff',4,null,0,14,1.4);if(m.glow)FX.glow(x,y,56,m.glow,14)}
  else{FX.debris(x,y,quiet?3:7,m.deb,vx*0.6,vy*0.6,3.5);FX.dust(x,y+6,quiet?1:3,2,'#8d877d',9)}
  if(!quiet)sfx(m.snd||'crunch',.8);
 },
 materialize(c,r,col){const x=c*CELL+10,y=r*CELL+10;FX.glow(x,y,46,col,12);FX.sparks(x,y,3,col,3,null,0,12,1.4)},
 land(x,y,p){FX.dust(x,y,Math.round(4+p),2+p*0.3);if(p>6)FX.ring(x,y-2,4,30+p*3,'#ffffff',10,2)},
};
function partStep(k){
 for(let i=parts.length-1;i>=0;i--){
  const p=parts[i];p.l-=k;
  if(p.l<=0){parts[i]=parts[parts.length-1];parts.pop();continue}
  p.vy+=p.g*G*k;const d=1-p.dr*k;p.vx*=d;p.vy*=d;
  const nx=p.x+p.vx*k,ny=p.y+p.vy*k;p.r+=p.vr*k;
  if((p.k===K_DEB||p.k===K_SHARD||p.k===K_EMBER)&&solidXY(nx,ny)){
   if(!solidXY(p.x,ny)){p.x=nx;p.vx*=0.6}else if(!solidXY(nx,p.y)){p.y=ny;p.vy*=-0.3;p.vx*=0.75;p.vr*=0.5}
   else{p.vx*=-0.3;p.vy*=-0.3}
   if(Math.abs(p.vy)<0.9&&p.g>0)p.vy=0;
   continue;
  }
  p.x=nx;p.y=ny;
 }
 for(let i=texts.length-1;i>=0;i--){const t=texts[i];t.l-=k;t.y+=t.vy*k;if(t.l<=0)texts.splice(i,1)}
 for(let i=ghosts.length-1;i>=0;i--){const g=ghosts[i];g.l-=k;if(g.l<=0)ghosts.splice(i,1)}
}
function drawParts(ctx,add){
 for(const p of parts){
  if(p.add!==add)continue;
  const a=p.l/p.m;
  switch(p.k){
   case K_DEB:{ctx.globalAlpha=Math.min(1,a*3);ctx.fillStyle=p.c;const s=p.s,h=s*p.asp,c=Math.cos(p.r),n=Math.sin(p.r);
    ctx.beginPath();ctx.moveTo(p.x+c*s-n*h,p.y+n*s+c*h);ctx.lineTo(p.x-c*s-n*h,p.y-n*s+c*h);ctx.lineTo(p.x-c*s+n*h,p.y-n*s-c*h);ctx.lineTo(p.x+c*s+n*h,p.y+n*s-c*h);ctx.fill();break}
   case K_SHARD:{ctx.globalAlpha=Math.min(.9,a*3);const s=p.s;ctx.fillStyle=Math.sin(time*0.4+p.r*7)>0.85?'#ffffff':p.c;
    ctx.beginPath();ctx.moveTo(p.x+Math.cos(p.r)*s,p.y+Math.sin(p.r)*s);ctx.lineTo(p.x+Math.cos(p.r+2.3)*s*.55,p.y+Math.sin(p.r+2.3)*s*.55);ctx.lineTo(p.x+Math.cos(p.r+4.1)*s*.8,p.y+Math.sin(p.r+4.1)*s*.8);ctx.fill();break}
   case K_SMOKE:{ctx.globalAlpha=a*0.42;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1.7-a*0.7),0,TAU);ctx.fill();break}
   case K_DUST:{ctx.globalAlpha=a*0.32;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.s*(1.9-a),0,TAU);ctx.fill();break}
   case K_SPARK:{ctx.globalAlpha=Math.min(1,a*1.5);ctx.strokeStyle=p.c;ctx.lineWidth=p.s*a+0.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*1.8,p.y-p.vy*1.8);ctx.stroke();break}
   case K_FIRE:{const s=p.s*(0.5+a*0.9)*2.4;ctx.globalAlpha=a;ctx.drawImage(glowSpr(p.c),p.x-s/2,p.y-s/2,s,s);break}
   case K_GLOW:{const s=p.s*(0.7+0.3*(1-a));ctx.globalAlpha=a;ctx.drawImage(glowSpr(p.c),p.x-s/2,p.y-s/2,s,s);break}
   case K_RING:{ctx.globalAlpha=a;ctx.strokeStyle=p.c;ctx.lineWidth=p.s*a+0.5;ctx.beginPath();ctx.arc(p.x,p.y,lerp(p.r0,p.r1,easeOut(1-a)),0,TAU);ctx.stroke();break}
   case K_STAR:{ctx.globalAlpha=a;ctx.fillStyle=p.c;const R=p.s*(0.55+0.6*(1-a)),ri=R*0.16;ctx.beginPath();for(let i=0;i<p.n*2;i++){const rr=i%2?ri:R*(i%4?0.7:1),an=p.r+i*Math.PI/p.n;ctx.lineTo(p.x+Math.cos(an)*rr,p.y+Math.sin(an)*rr)}ctx.fill();break}
   case K_LINE:{ctx.globalAlpha=a;ctx.strokeStyle=p.c;ctx.lineWidth=p.s;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);ctx.stroke();break}
   case K_EMBER:{ctx.globalAlpha=Math.min(1,a*2);ctx.fillStyle=p.c;ctx.fillRect(p.x-p.s/2,p.y-p.s/2,p.s,p.s);break}
  }
 }
 ctx.globalAlpha=1;
}
function drawGhosts(ctx){
 ctx.lineCap='round';ctx.lineJoin='round';
 for(const g of ghosts){const a=g.l/g.m,J=g.J;ctx.globalAlpha=a*0.5;ctx.strokeStyle=g.c;ctx.lineWidth=g.lw;
  ctx.beginPath();ctx.moveTo(J[4].x,J[4].y);ctx.lineTo(J[3].x,J[3].y);ctx.lineTo(J[1].x,J[1].y);ctx.lineTo(J[5].x,J[5].y);ctx.lineTo(J[6].x,J[6].y);
  ctx.moveTo(J[1].x,J[1].y);ctx.lineTo(J[2].x,J[2].y);ctx.moveTo(J[8].x,J[8].y);ctx.lineTo(J[7].x,J[7].y);ctx.lineTo(J[2].x,J[2].y);ctx.lineTo(J[9].x,J[9].y);ctx.lineTo(J[10].x,J[10].y);ctx.stroke();
  ctx.fillStyle=g.c;ctx.beginPath();ctx.arc(J[0].x,J[0].y,6.5,0,TAU);ctx.fill()}
 ctx.globalAlpha=1;
}
function drawTexts(ctx,z){
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 for(const t of texts){const a=t.l/t.m,age=t.m-t.l,sc=age<7?1.7-age/7*0.7:1;
  const s=t.size*sc/Math.max(z,0.35)*0.78;
  ctx.font=`${s.toFixed(1)}px Bungee, Impact, sans-serif`;ctx.globalAlpha=Math.min(1,a*2.2);
  ctx.lineWidth=s*0.22;ctx.strokeStyle='#000000';ctx.strokeText(t.str,t.x,t.y);ctx.fillStyle=t.c;ctx.fillText(t.str,t.x,t.y)}
 ctx.globalAlpha=1;
}

// ----- son synthétisé (Web Audio) : effets + bus musique -----
const AU={ctx:null,ready:false,master:null,fx:null,mus:null,nb:null,last:{},n:0,t0:0};
function auInit(){
 if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});return}
 try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();
  const c=AU.ctx,comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=6;
  AU.master=c.createGain();AU.master.connect(c.destination);
  AU.fx=c.createGain();AU.fx.connect(comp);comp.connect(AU.master);
  AU.mus=c.createGain();AU.mus.connect(AU.master);
  AU.m=AU.fx;
  const len=c.sampleRate;const b=c.createBuffer(1,len,c.sampleRate);const d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;AU.nb=b;
  AU.ready=true;auVolumes();
 }catch(e){AU.ctx=null}
}
function auVolumes(){
 if(!AU.ready)return;const S=SAVE.settings,t=AU.ctx.currentTime;
 AU.master.gain.setTargetAtTime(S.master,t,.05);AU.fx.gain.setTargetAtTime(0.55*S.sfx,t,.05);AU.mus.gain.setTargetAtTime(0.42*S.music,t,.05);
}
function nz(dur,f0,f1,q,vol,type='bandpass',when=0,out){
 const c=AU.ctx,t=c.currentTime+when,s=c.createBufferSource();s.buffer=AU.nb;s.playbackRate.value=rnd(.8,1.2);
 const fl=c.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);fl.Q.value=q;
 const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
 s.connect(fl);fl.connect(g);g.connect(out||AU.fx);s.start(t,Math.random()*0.4);s.stop(t+dur+0.05);
}
function tone(type,f0,f1,dur,vol,when=0,out){
 const c=AU.ctx,t=c.currentTime+when,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
 const g=c.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);o.connect(g);g.connect(out||AU.fx);o.start(t);o.stop(t+dur+0.05);
}
function sfx(n,v=1){
 if(!AU.ready||AU.ctx.state!=='running')return;
 const now=performance.now();if(AU.last[n]&&now-AU.last[n]<45)return;AU.last[n]=now;
 if(now-AU.t0>100){AU.t0=now;AU.n=0}if(++AU.n>8)return;
 v=Math.min(1,v)*(speedMul>1?0.7:1);
 try{switch(n){
  case 'swish':nz(0.13,700,2800,1.2,0.14*v);break;
  case 'hit':nz(0.08,1800,500,0.8,0.5*v);tone('sine',190,60,0.09,0.45*v);break;
  case 'hitH':nz(0.22,1500,180,0.7,0.8*v,'lowpass');tone('sine',120,34,0.24,0.9*v);tone('square',90,40,0.08,0.12*v);break;
  case 'block':tone('triangle',760,520,0.07,0.22*v);nz(0.05,3000,1500,2,0.2*v);break;
  case 'clash':tone('triangle',1240,1180,0.5,0.22*v);tone('triangle',1660,1600,0.45,0.16*v);nz(0.15,4000,2000,1,0.35*v,'highpass');break;
  case 'boom':nz(1.1,900,60,0.5,0.95*v,'lowpass');tone('sine',70,25,0.8,0.9*v);break;
  case 'glass':nz(0.25,6000,3000,1,0.32*v,'highpass');for(let i=0;i<3;i++)tone('sine',rnd(2200,4200),rnd(2000,4000),0.18,0.07*v,i*0.03);break;
  case 'crunch':nz(0.2,700,180,0.9,0.42*v);break;
  case 'wood':nz(0.15,900,300,2,0.42*v);tone('triangle',220,140,0.08,0.18*v);break;
  case 'metal':tone('square',330,300,0.12,0.1*v);nz(0.1,2500,800,3,0.28*v);break;
  case 'ki':tone('sawtooth',300,900,0.25,0.1*v);tone('sine',600,1400,0.25,0.18*v);break;
  case 'kihit':nz(0.3,1200,200,0.8,0.45*v,'lowpass');tone('sine',400,80,0.3,0.35*v);break;
  case 'beam':tone('sawtooth',90,115,1.1,0.16*v);tone('square',180,230,1.1,0.05*v);nz(1.1,800,1800,1,0.22*v);break;
  case 'zap':nz(0.35,5000,1500,0.6,0.55*v,'highpass');tone('square',160,60,0.3,0.14*v);break;
  case 'thud':nz(0.12,420,100,0.8,0.45*v,'lowpass');tone('sine',90,45,0.12,0.45*v);break;
  case 'ko':tone('sine',55,30,1.2,0.9*v);nz(0.9,600,80,0.5,0.6*v,'lowpass');tone('triangle',220,110,1,0.14*v);break;
  case 'jump':nz(0.1,500,1500,1,0.07*v);break;
  case 'super':tone('sawtooth',200,800,0.5,0.13*v);tone('sine',400,1600,0.6,0.14*v);nz(0.6,500,4000,0.7,0.18*v);break;
  case 'shuri':nz(0.15,3000,6000,4,0.14*v);break;
  case 'tele':tone('sine',1200,300,0.2,0.14*v);nz(0.15,2000,500,2,0.14*v);break;
  case 'land':nz(0.12,500,150,0.8,0.3*v,'lowpass');break;
  case 'fire':nz(0.5,400,1200,0.8,0.28*v);break;
  case 'roar':tone('sawtooth',90,45,1.1,0.22*v);tone('square',62,38,1.1,0.1*v);nz(1,700,120,0.6,0.5*v,'lowpass');break;
  case 'freeze':nz(0.4,7000,2500,2,0.28*v,'highpass');tone('sine',1800,2600,0.3,0.08*v);tone('triangle',900,1300,0.25,0.08*v,0.05);break;
  case 'pickup':tone('triangle',660,990,0.12,0.2*v);tone('triangle',990,1480,0.16,0.18*v,0.08);break;
  case 'ui':tone('triangle',880,820,0.05,0.12*v);nz(0.03,4000,3000,3,0.05*v,'highpass');break;
  case 'uiBack':tone('triangle',620,440,0.07,0.12*v);break;
  case 'uiOk':tone('triangle',660,990,0.08,0.14*v);tone('triangle',990,1320,0.1,0.12*v,0.06);break;
  case 'coin':tone('square',1320,1320,0.06,0.06*v);tone('square',1760,1760,0.14,0.06*v,0.06);break;
  case 'count':tone('square',440,440,0.12,0.12*v);tone('sine',880,880,0.12,0.1*v);break;
  case 'go':tone('sawtooth',440,880,0.35,0.12*v);tone('square',660,1320,0.35,0.08*v);nz(0.4,800,5000,0.7,0.2*v);break;
  case 'win':[0,4,7,12].forEach((s,i)=>tone('triangle',523*Math.pow(2,s/12),523*Math.pow(2,s/12),0.22,0.16*v,i*0.11));tone('sawtooth',523,1046,0.6,0.05*v,0.44);break;
  case 'lose':[7,3,0,-5].forEach((s,i)=>tone('triangle',392*Math.pow(2,s/12),392*Math.pow(2,s/12)*0.98,0.3,0.15*v,i*0.16));break;
  case 'level':[0,4,7,11,12].forEach((s,i)=>tone('square',659*Math.pow(2,s/12),659*Math.pow(2,s/12),0.12,0.07*v,i*0.07));break;
 }}catch(e){}
}
