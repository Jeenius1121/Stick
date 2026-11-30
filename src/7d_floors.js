// ================= IDENTITÉ DES ÉTAGES : mécaniques & ambiance =================
const STATS={burn:0,bounce:0,icicle:0,zap:0,geyser:0,gust:0,conv:0};
let windV=0,windT=60*6,windDir=1,windDur=0,floorT=0;
const geysers=[],arcs=[],teslaQ=[];
const teslaT=[200,260,320,380];const geyT=[240,300,360,420];let skyFlash=[0,0,0,0];
function floorInterior(f){return{y0:f*FH+CELL,y1:(f+1)*FH}}
function fightersOn(f){return fighters.filter(o=>o.present&&!o.hidden&&floorOf(o.fy()-5)===f)}
function floorStep(k){
 floorT+=k;
 // vent du toit : rafales alternées
 windT-=k;
 if(windT<=0&&windDur<=0){STATS.gust++;windDir=pick([-1,1]);windDur=60*3.2;windT=rnd(60*5,60*8);
  for(let f=0;f<4;f++)if(floorTheme[f]==='TOIT'&&f!==closedF){const {y0,y1}=floorInterior(f);FX.text(W/2,(y0+y1)/2-40,windDir>0?'RAFALE  >>>':'<<<  RAFALE','#c8d4ff',22,70);sfx('swish',.8)}}
 if(windDur>0){windDur-=k;const p=1-windDur/(60*3.2);windV=windDir*2.6*Math.sin(Math.PI*clamp(p,0,1))}else windV*=Math.pow(0.9,k);
 for(let f=0;f<4;f++){
  if(f===closedF)continue;
  const key=floorTheme[f],{y0,y1}=floorInterior(f);
  // ambiance
  if(key==='DOJO'&&Math.random()<0.25*k){const p=mk(K_DEB,rnd(CELL,W-CELL),y0+2,rnd(-.6,.6),rnd(.2,.6),rnd(120,200),rnd(2,3.2),pick(['#ffb7c9','#ff9fb8','#ffd1dc']),0.04,0.01);p.vr=rnd(-.08,.08);p.asp=.6}
  if(key==='GLACIER'&&Math.random()<0.55*k)mk(K_EMBER,rnd(CELL,W-CELL),y0+2,rnd(-.4,.4),rnd(.4,1),rnd(120,200),rnd(1.5,2.6),'#eaf8ff',0.02,0.01);
  if(key==='FORGE'&&Math.random()<0.45*k)mk(K_EMBER,rnd(CELL,W-CELL),y1-4,rnd(-.4,.4),rnd(-1.4,-.5),rnd(60,120),rnd(1.5,2.6),pick(['#ff8a1f','#ffb347','#ff4d1f']),-0.03,0.01);
  if(key==='LABO'&&Math.random()<0.12*k)mk(K_GLOW,rnd(CELL,W-CELL),rnd(y0+20,y1-10),rnd(-.2,.2),rnd(-.4,-.1),rnd(70,120),rnd(8,14),'#5cf0ff',0,0);
  if(key==='USINE'){if(Math.random()<0.03*k)FX.smoke(rnd(40,W-40),y1-6,2,10,'#59606b');if(Math.random()<0.02*k)FX.sparks(rnd(40,W-40),y0+6,5,'#ffd36b',4,Math.PI/2,1,16,1.4)}
  if(key==='ARENE'&&Math.random()<0.06*k)FX.glow(rnd(CELL,W-CELL),y1-rnd(8,18),rnd(10,18),'#ffffff',6);
  if(key==='TOIT'){for(let i=0;i<2;i++)if(Math.random()<0.7*k)mk(K_LINE,rnd(CELL-60,W-CELL+60),y0+rnd(0,30),windV*3+rnd(-.3,.3),rnd(8,10),rnd(18,26),1,'#8fa6ff',0.2,0);
   if(Math.random()<0.003*k){skyFlash[f]=8;sfx('zap',.25)}}
  if(skyFlash[f]>0)skyFlash[f]-=k;
  const fo=()=>fightersOn(f);
  // stalactites qui tombent
  if(key==='GLACIER'&&Math.floor(floorT/6)!==Math.floor((floorT-k)/6)){
   const r0=f*12+1,on=fo();
   for(let c=1;c<=47;c++)for(let r=r0;r<r0+2;r++){const i=ix(c,r);if(gT[i]!==14||gT[i+COLS]===14)continue;
    const cx=c*CELL+10;if(on.some(o=>Math.abs(o.cx()-cx)<26)&&Math.random()<0.1){
     for(let rr=r;rr>=r0;rr--){const j=ix(c,rr);if(gT[j]!==14)break;gT[j]=0;gHP[j]=0;dirty.add(j);gR[j]=gO[j]?rnd(500,900):0;falling.push({x:c*CELL,y:rr*CELL,vy:1,t:14,hit:[]})}
     FX.sparks(cx,r*CELL,4,'#eaf8ff',2,Math.PI/2,1,12,1.2);sfx('glass',.4);STATS.icicle++}}
  }
  // bobines Tesla
  if(key==='LABO'){teslaT[f]-=k;if(teslaT[f]<=0){teslaT[f]=rnd(150,230);const on=fo();
    for(let c=1;c<=47;c++)for(let r=f*12+1;r<(f+1)*12;r++){const i=ix(c,r);if(gT[i]!==15||gT[i-COLS]===15)continue;
     const x=c*CELL+10,y=r*CELL+4;let best=null,bd=135;for(const o of on){if(o.inv>0||(o.ko&&o.mode==='rag'))continue;const d=Math.hypot(o.cx()-x,o.cy()-y);if(d<bd){bd=d;best=o}}
     if(best)teslaQ.push({x,y,o:best,t:26})}}}
  // geysers de lave
  if(key==='FORGE'){geyT[f]-=k;if(geyT[f]<=0){geyT[f]=rnd(200,330);const row=(f+1)*12,cs=[];for(let c=1;c<=47;c++)if(tAt(c,row)===11)cs.push(c);
    if(cs.length){const c=pick(cs);geysers.push({x:c*CELL+10,y:row*CELL,top:f*FH+CELL+20,t:0,warn:40,dur:46,hit:new Set()})}}}
 }
 for(let i=teslaQ.length-1;i>=0;i--){const q=teslaQ[i];q.t-=k;if(Math.random()<0.5*k)FX.sparks(q.x,q.y,1,'#7df9ff',3,null,0,10,1.2);
  if(q.t<=0){teslaQ.splice(i,1);const o=q.o;if(!o.present||o.hidden)continue;const tx=o.cx(),ty=o.cy();
   STATS.zap++;arcs.push({x0:q.x,y0:q.y,x1:tx,y1:ty,t:0,dur:12,seed:Math.random()*999});
   if(o.inv<=0&&!(o.ko&&o.mode==='rag'))applyHit(o,null,{d:3,a:-60,b:7.5,g:.6,s:24,fx:'elec'},sgn(tx-q.x)||1,tx,ty);
   FX.glow(q.x,q.y,80,'#7df9ff',10);sfx('zap',.6)}}
 for(let i=arcs.length-1;i>=0;i--){arcs[i].t+=k;if(arcs[i].t>=arcs[i].dur)arcs.splice(i,1)}
 for(let i=geysers.length-1;i>=0;i--){const g=geysers[i];g.t+=k;
  if(g.t<g.warn){if(Math.random()<0.6*k)FX.fire(g.x+rnd(-8,8),g.y-2,1,7,1.2)}
  else{const h=g.y-g.top;if(Math.random()<k)FX.fire(g.x+rnd(-6,6),g.y-rnd(0,h),2,16,2);if(g.t-g.warn<2)shake(4);
   for(const o of fighters){if(!o.present||o.hidden||o.inv>0||g.hit.has(o)||(o.ko&&o.mode==='rag'))continue;
    if(Math.abs(o.cx()-g.x)<22&&o.fy()>g.top&&o.fy()-60<g.y){g.hit.add(o);STATS.geyser++;applyHit(o,null,{d:5,a:-88,b:12,g:.8,s:26,launch:1,fx:'fire'},sgn(o.cx()-g.x)||1,o.cx(),o.cy())}}
   if(monster.alive()&&Math.abs(monster.x-g.x)<36&&!g.hit.has(monster)){g.hit.add(monster);monster.takeHit(6,null,g.x,monster.y-60,1)}}
  if(g.t>=g.warn+g.dur)geysers.splice(i,1)}
}
function drawFloorFx(g){
 for(let f=0;f<4;f++){if(f===closedF)continue;const key=floorTheme[f],{y0,y1}=floorInterior(f);
  if(key==='ARENE'){g.globalCompositeOperation='lighter';for(let s=0;s<2;s++){const x=W/2+Math.sin(time*0.012+s*2.4)*360;const lg=g.createLinearGradient(0,y0,0,y1);lg.addColorStop(0,'rgba(255,120,150,.16)');lg.addColorStop(1,'rgba(255,120,150,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x-8,y0);g.lineTo(x+8,y0);g.lineTo(x+80,y1);g.lineTo(x-80,y1);g.fill()}g.globalCompositeOperation='source-over'}
  if(key==='TOIT'&&skyFlash[f]>0){g.fillStyle=`rgba(200,215,255,${skyFlash[f]/8*0.18})`;g.fillRect(CELL,y0,W-2*CELL,y1-y0)}
  if(key==='TOIT'&&Math.abs(windV)>0.4){g.globalAlpha=Math.min(.5,Math.abs(windV)/4);g.strokeStyle='#c8d4ff';g.lineWidth=1.2;g.beginPath();for(let i=0;i<7;i++){const yy=y0+30+i*26,ph=(time*windV*3+i*137)%(W+200);const x=windV>0?ph-100:W+100-ph;g.moveTo(x,yy);g.lineTo(x-windV*22,yy)}g.stroke();g.globalAlpha=1}
 }
 g.globalCompositeOperation='lighter';
 for(const gy of geysers){if(gy.t<gy.warn){drawGlow(g,gy.x,gy.y,50+gy.t,'#ff7a2e',0.6+0.3*Math.sin(gy.t*0.6));continue}
  const p=(gy.t-gy.warn)/gy.dur,a=p<0.15?p/0.15:p>0.8?(1-p)/0.2:1,h=(gy.y-gy.top)*Math.min(1,p*4);
  for(let yy=0;yy<h;yy+=14)drawGlow(g,gy.x+Math.sin(yy*0.1+time*0.5)*5,gy.y-yy,46-yy*0.08,'#ff8a1f',a);
  drawGlow(g,gy.x,gy.y-h*0.5,80,'#ffd34d',a*0.6)}
 for(const q of teslaQ)drawGlow(g,q.x,q.y,30+(26-q.t)*2.5,'#7df9ff',0.8);
 for(const ar of arcs){const a=1-ar.t/ar.dur;let s=Math.floor(ar.t/2)+ar.seed;const R=()=>{s=(s*9301+49297)%233280;return s/233280};
  const n=8,pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([lerp(ar.x0,ar.x1,u)+(i&&i<n?(R()-.5)*18:0),lerp(ar.y0,ar.y1,u)+(i&&i<n?(R()-.5)*18:0)])}
  for(const [lw,c,al] of [[7,'#7df9ff',.35*a],[2.5,'#7df9ff',.8*a],[1.2,'#ffffff',a]]){g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(const q of pts)g.lineTo(q[0],q[1]);g.stroke()}
  g.globalAlpha=1;drawGlow(g,ar.x1,ar.y1,60,'#7df9ff',a)}
 g.globalCompositeOperation='source-over';
}

window.__B.stats=STATS;window.__B.setThemes=a=>{floorTheme=a.slice();for(let f=0;f<4;f++)applyFloorNow(f);allDirty=true;bgDirty=true};
