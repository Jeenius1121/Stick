// ================= RENDU : canvas, décor, combattants, caméra, boucle =================
const cv=$('cv'),ctx=cv.getContext('2d');
const stage=$('stage');
let hudT=0,qLevel=0,perfAcc=0,perfN=0,dpr=1,vw=360,vh=360,time=0,speedMul=1,camMode='auto',hudDirty=true,uiTop=10,fps=60,fpsAcc=0,fpsN=0;
const cam={x:W/2,y:H/2,z:0.4,focus:null,follow:null,fz:0};
const GS=2,BS=1;
const gridCv=document.createElement('canvas');gridCv.width=W*GS;gridCv.height=H*GS;const gctx=gridCv.getContext('2d');gctx.setTransform(GS,0,0,GS,0,0);
const bgCv=document.createElement('canvas');bgCv.width=W*BS;bgCv.height=H*BS;const bctx=bgCv.getContext('2d');
const fighters=[];

function resize(){const r=stage.getBoundingClientRect();vw=Math.max(200,r.width);vh=Math.max(200,r.height);dpr=Math.max(1,Math.min(2,window.devicePixelRatio||1)*[1,.75,.5][qLevel]);cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr)}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
function setQuality(q){
 const S={haute:0,moyenne:1,basse:2}[q];
 if(S!==undefined&&S!==qLevel){qLevel=S;resize()}else if(q==='auto'&&qLevel>0){qLevel=0;resize()}
 MAXP=[950,700,420][S??0];
}

// ----- décor de fond -----
function paintBG(){
 const g=bctx;g.setTransform(BS,0,0,BS,0,0);g.fillStyle='#07080c';g.fillRect(0,0,W,H);
 for(let f=0;f<4;f++){
  const th=THEMES[floorTheme[f]],key=floorTheme[f],y0=f*FH+CELL,y1=(f+1)*FH,x0=CELL,x1=W-CELL,hh=y1-y0;
  const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,th.bg[0]);gr.addColorStop(1,th.bg[1]);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,hh);
  g.save();g.beginPath();g.rect(x0,y0,x1-x0,hh);g.clip();
  const A=(a)=>rgba(th.acc,a);
  if(key==='DOJO'){for(let i=0;i<6;i++){const x=60+i*150;g.fillStyle='rgba(255,226,180,.07)';g.fillRect(x,y0+30,90,110);g.strokeStyle='rgba(255,226,180,.12)';g.lineWidth=2;g.strokeRect(x,y0+30,90,110);
    g.beginPath();for(let j=1;j<3;j++){g.moveTo(x+j*30,y0+30);g.lineTo(x+j*30,y0+140)}for(let j=1;j<4;j++){g.moveTo(x,y0+30+j*27.5);g.lineTo(x+90,y0+30+j*27.5)}g.stroke()}
   for(let i=0;i<4;i++){const x=130+i*230;g.strokeStyle='rgba(0,0,0,.4)';g.beginPath();g.moveTo(x,y0);g.lineTo(x,y0+22);g.stroke();const rg=g.createRadialGradient(x,y0+34,2,x,y0+34,40);rg.addColorStop(0,'rgba(255,110,60,.5)');rg.addColorStop(1,'rgba(255,110,60,0)');g.fillStyle=rg;g.fillRect(x-40,y0-6,80,80);g.fillStyle='#c8402a';g.beginPath();g.ellipse(x,y0+34,9,12,0,0,TAU);g.fill()}}
  if(key==='GLACIER'){
   for(let i=0;i<7;i++){const x=70+i*140,hgt=rnd(60,130);g.fillStyle='rgba(210,240,255,.08)';g.beginPath();g.moveTo(x-40,y1);g.lineTo(x,y1-hgt);g.lineTo(x+40,y1);g.fill();g.fillStyle='rgba(255,255,255,.06)';g.beginPath();g.moveTo(x,y1-hgt);g.lineTo(x+40,y1);g.lineTo(x+12,y1);g.fill()}
   g.fillStyle='rgba(235,250,255,.16)';g.beginPath();g.moveTo(x0,y0);for(let x=x0;x<=x1;x+=18)g.lineTo(x+9,y0+6+((x*13)%22));g.lineTo(x1,y0);g.fill();
   const au=g.createLinearGradient(0,y0,0,y0+90);au.addColorStop(0,'rgba(120,255,200,.10)');au.addColorStop(1,'rgba(120,255,200,0)');g.fillStyle=au;g.fillRect(x0,y0,x1-x0,90)}
  if(key==='USINE'){for(let x=x0;x<x1;x+=14){g.fillStyle=(x/14)%2?'rgba(255,255,255,.022)':'rgba(0,0,0,.1)';g.fillRect(x,y0,7,hh)}
   const gear=(cx,cy,R,n)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?R*0.78:R;g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(cx,cy,R*0.3,0,TAU);g.fill()};
   g.fillStyle='rgba(255,204,51,.07)';gear(160,y0+90,64,10);g.fillStyle='rgba(255,204,51,.06)';gear(262,y0+150,40,8);g.fillStyle='rgba(255,204,51,.07)';gear(760,y0+100,76,12);g.fillStyle='rgba(255,204,51,.05)';gear(880,y0+170,36,8);
   g.strokeStyle='rgba(170,180,195,.14)';g.lineWidth=9;g.beginPath();g.moveTo(x0,y0+40);g.lineTo(520,y0+40);g.lineTo(520,y0+120);g.lineTo(x1,y0+120);g.stroke();
   g.save();g.beginPath();g.rect(x0,y1-26,x1-x0,14);g.clip();for(let x=x0-20;x<x1;x+=24){g.fillStyle='rgba(255,204,51,.2)';g.beginPath();g.moveTo(x,y1-12);g.lineTo(x+12,y1-12);g.lineTo(x+26,y1-26);g.lineTo(x+14,y1-26);g.fill()}g.restore()}
  if(key==='FORGE'){for(let i=0;i<26;i++){const x=x0+((i*97)%(x1-x0)),yy=y0+((i*53)%hh);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.moveTo(x,yy);g.lineTo(x+50,yy+12);g.lineTo(x+30,yy+44);g.lineTo(x-14,yy+30);g.fill()}
   g.strokeStyle='rgba(255,110,40,.28)';g.lineWidth=2;g.beginPath();for(let i=0;i<9;i++){let x=60+i*105,yy=y0+30;g.moveTo(x,yy);for(let j=0;j<5;j++){x+=((i*7+j*13)%30)-15;yy+=30;g.lineTo(x,yy)}}g.stroke();
   const lg=g.createLinearGradient(0,y1-90,0,y1);lg.addColorStop(0,'rgba(255,90,20,0)');lg.addColorStop(1,'rgba(255,90,20,.28)');g.fillStyle=lg;g.fillRect(x0,y1-90,x1-x0,90)}
  if(key==='TOIT'){g.fillStyle='rgba(255,255,255,.5)';for(let i=0;i<40;i++)g.fillRect(x0+((i*137)%(x1-x0)),y0+((i*71)%110),1.5,1.5);
   g.fillStyle='rgba(230,236,255,.85)';g.beginPath();g.arc(x1-120,y0+50,22,0,TAU);g.fill();g.fillStyle=th.bg[0];g.beginPath();g.arc(x1-110,y0+44,20,0,TAU);g.fill();
   let x=x0;while(x<x1){const w=rnd(40,90),h=rnd(50,150);g.fillStyle='rgba(4,6,14,.85)';g.fillRect(x,y1-h,w,h);g.fillStyle='rgba(255,214,120,.5)';for(let wx=x+6;wx<x+w-6;wx+=10)for(let wy=y1-h+8;wy<y1-10;wy+=12)if(Math.random()<.22)g.fillRect(wx,wy,4,5);x+=w+rnd(2,12)}
   g.strokeStyle='rgba(169,184,255,.35)';g.lineWidth=2;g.beginPath();g.moveTo(x0,y1-24);g.lineTo(x1,y1-24);for(let px=x0;px<x1;px+=40){g.moveTo(px,y1-24);g.lineTo(px,y1)}g.stroke()}
  if(key==='LABO'){g.strokeStyle='rgba(92,240,255,.06)';g.lineWidth=1;g.beginPath();for(let x=x0;x<x1;x+=20){g.moveTo(x,y0);g.lineTo(x,y1)}for(let y=y0;y<y1;y+=20){g.moveTo(x0,y);g.lineTo(x1,y)}g.stroke();
   for(const yy of [y0+40,y0+56]){g.strokeStyle='rgba(92,240,255,.22)';g.lineWidth=3;g.beginPath();g.moveTo(x0,yy);g.lineTo(x1,yy);g.stroke()}}
  if(key==='ARENE'){for(let i=0;i<4;i++){const x=120+i*250;const lg=g.createLinearGradient(0,y0,0,y1);lg.addColorStop(0,'rgba(255,90,120,.18)');lg.addColorStop(1,'rgba(255,90,120,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x-6,y0);g.lineTo(x+6,y0);g.lineTo(x+70,y1);g.lineTo(x-70,y1);g.fill()}
   g.fillStyle='rgba(0,0,0,.35)';for(let x=x0;x<x1;x+=16){const h=10+((x*7)%9);g.beginPath();g.arc(x+8,y1-h,6,0,TAU);g.fill();g.fillRect(x+2,y1-h,12,h)}}
  g.font='74px Bungee, Impact, sans-serif';g.textBaseline='middle';g.fillStyle=A(.07);g.fillText(th.name,44,y0+hh/2+4);
  g.font='15px Bungee, Impact, sans-serif';g.fillStyle=A(.55);g.fillText('ÉTAGE '+(4-f)+' · '+th.name,44,y0+22);
  g.font='600 13px Rubik, system-ui, sans-serif';g.fillStyle=A(.6);g.fillText(th.rule,44,y0+42);
  const vg=g.createLinearGradient(0,y0,0,y1);vg.addColorStop(0,'rgba(0,0,0,.35)');vg.addColorStop(.25,'rgba(0,0,0,0)');vg.addColorStop(.85,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=vg;g.fillRect(x0,y0,x1-x0,hh);
  g.restore();
 }
}
// ----- tuiles -----
function paintCell(g,c,r){
 const x=c*CELL,y=r*CELL,i=ix(c,r),t=gT[i];g.clearRect(x,y,CELL,CELL);if(!t)return;
 const m=MAT[t],h=hash2(c,r);
 switch(t){
  case 1:g.fillStyle='#161a21';g.fillRect(x,y,20,20);g.fillStyle='#222731';g.fillRect(x+1,y+1,18,17);if(h%3===0){g.fillStyle='#363c48';g.fillRect(x+4,y+4,2,2);g.fillRect(x+14,y+13,2,2)}break;
  case 2:{const pc=THEMES[floorTheme[floorOf(y+5)]]?.conc||[m.c,m.c2,m.c3];g.fillStyle=pc[0];g.fillRect(x,y,20,20);g.fillStyle=pc[2];g.fillRect(x,y,20,2);g.fillStyle=pc[1];g.fillRect(x,y+17,20,3);}g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x+(h%16)+1,y+4+((h>>5)%10),2,2);g.fillRect(x+((h>>9)%16)+1,y+4+((h>>13)%10),3,1);break;
  case 3:{g.fillStyle=m.c2;g.fillRect(x,y,20,20);g.fillStyle=m.c;const o=(r%2)*6;g.fillRect(x,y+1,8+o,8);g.fillRect(x+9+o,y+1,11-o,8);g.fillRect(x,y+11,13-o,8);g.fillRect(x+14-o,y+11,6+o,8);g.fillStyle=m.c3;g.fillRect(x,y+1,20,1);g.fillRect(x,y+11,20,1);break}
  case 4:g.fillStyle='rgba(120,210,255,.18)';g.fillRect(x,y,20,20);g.strokeStyle='rgba(210,245,255,.6)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,19,19);g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();g.moveTo(x+4,y+15);g.lineTo(x+14,y+5);g.moveTo(x+9,y+17);g.lineTo(x+16,y+10);g.stroke();break;
  case 5:g.fillStyle=m.c;g.fillRect(x,y,20,20);g.fillStyle=m.c3;g.fillRect(x,y,20,2);g.strokeStyle=m.c2;g.lineWidth=1.5;g.strokeRect(x+1,y+1,18,18);g.beginPath();if(isSlabRow(r)){g.moveTo(x,y+10);g.lineTo(x+20,y+10)}else{g.moveTo(x+2,y+2);g.lineTo(x+18,y+18)}g.stroke();break;
  case 6:g.fillStyle=m.c;g.fillRect(x,y,20,20);g.fillStyle=m.c3;g.fillRect(x,y,20,2);g.fillRect(x,y,2,20);g.fillStyle=m.c2;g.fillRect(x,y+18,20,2);g.fillRect(x+18,y,2,20);g.fillStyle='#2c323a';g.fillRect(x+4,y+4,2,2);g.fillRect(x+14,y+4,2,2);g.fillRect(x+4,y+14,2,2);g.fillRect(x+14,y+14,2,2);break;
  case 7:g.fillStyle=m.c2;g.fillRect(x+2,y,16,20);g.fillStyle=m.c;g.fillRect(x+3,y,14,20);g.fillStyle=m.c3;g.fillRect(x+3,y+7,14,5);g.fillStyle='#1a1a1a';g.fillRect(x+8,y+8,4,3);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x+5,y,2,20);break;
  case 8:g.fillStyle=m.c;g.fillRect(x,y,20,5);g.fillStyle=m.c2;g.fillRect(x,y+5,20,2);if(c%2===0){g.fillRect(x+4,y+7,2,5);g.fillRect(x+14,y+7,2,5)}break;
  case 10:{g.fillStyle='#1d1f24';g.fillRect(x,y,20,20);g.save();g.beginPath();g.rect(x,y+3,20,14);g.clip();g.fillStyle='#ffcc33';for(let s=-20;s<20;s+=10){g.beginPath();g.moveTo(x+s,y+17);g.lineTo(x+s+5,y+17);g.lineTo(x+s+19,y+3);g.lineTo(x+s+14,y+3);g.fill()}g.restore();g.fillStyle='#55585f';g.fillRect(x,y,20,2);g.fillRect(x,y+18,20,2);break}
  case 11:{g.fillStyle=m.c2;g.fillRect(x,y,20,20);g.fillStyle=m.c;g.fillRect(x,y+3,20,17);g.fillStyle=m.c3;g.fillRect(x,y,20,3);break}
  case 12:{g.fillStyle=m.c;g.fillRect(x,y,20,20);g.fillStyle=m.c2;g.fillRect(x,y+14,20,6);g.fillStyle='#5b616c';g.beginPath();g.arc(x+5,y+15,3,0,TAU);g.arc(x+15,y+15,3,0,TAU);g.fill();g.fillStyle='#111317';g.fillRect(x,y,20,2);break}
  case 13:{g.fillStyle='#1d1f24';g.fillRect(x,y+6,20,14);g.strokeStyle='#9aa1ad';g.lineWidth=1.5;g.beginPath();g.moveTo(x+3,y+8);for(let i=0;i<4;i++)g.lineTo(x+(i%2?17:3),y+11+i*2.5);g.stroke();g.fillStyle=m.c;g.fillRect(x,y,20,6);g.fillStyle=m.c3;g.fillRect(x+4,y,4,6);g.fillRect(x+12,y,4,6);break}
  case 14:{g.fillStyle='rgba(225,248,255,.92)';g.beginPath();g.moveTo(x+3,y);g.lineTo(x+17,y);g.lineTo(x+10,y+20);g.fill();g.fillStyle='rgba(150,215,245,.8)';g.beginPath();g.moveTo(x+10,y);g.lineTo(x+17,y);g.lineTo(x+10,y+20);g.fill();break}
  case 15:{g.fillStyle=m.c2;g.fillRect(x+3,y,14,20);g.fillStyle=m.c;g.fillRect(x+5,y,10,20);g.fillStyle=m.c3;for(let k=2;k<20;k+=5)g.fillRect(x+3,y+k,14,2);if(tAt(c,r-1)!==15){g.fillStyle='#9aa1ad';g.beginPath();g.arc(x+10,y+2,6,0,TAU);g.fill()}break}
  case 16:{g.fillStyle=m.c;g.fillRect(x+2,y,16,20);g.strokeStyle=m.c2;g.lineWidth=1.6;g.strokeRect(x+2,y,16,20);g.beginPath();g.moveTo(x+10,y);g.lineTo(x+10,y+20);g.moveTo(x+2,y+10);g.lineTo(x+18,y+10);g.stroke();break}
  case 17:{g.fillStyle='rgba(150,215,240,.85)';g.fillRect(x,y,20,20);g.fillStyle=m.c3;g.globalAlpha=.7;g.beginPath();g.moveTo(x+3,y+3);g.lineTo(x+12,y+3);g.lineTo(x+3,y+12);g.fill();g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,19,19);break}
  case 9:g.fillStyle=m.c2;g.beginPath();g.moveTo(x+10,y);g.lineTo(x+19,y+7);g.lineTo(x+16,y+20);g.lineTo(x+4,y+20);g.lineTo(x+1,y+7);g.fill();g.fillStyle=m.c;g.beginPath();g.moveTo(x+10,y+2);g.lineTo(x+16,y+8);g.lineTo(x+10,y+18);g.lineTo(x+4,y+8);g.fill();g.fillStyle=m.c3;g.globalAlpha=.6;g.beginPath();g.moveTo(x+10,y+2);g.lineTo(x+13,y+7);g.lineTo(x+8,y+9);g.fill();g.globalAlpha=1;break;
 }
 if(t>1){const hp=gHP[i]/m.hp;if(hp<0.78){g.strokeStyle=m.glass?'rgba(255,255,255,.85)':'rgba(0,0,0,.6)';g.lineWidth=1.1;const n=hp<0.35?3:hp<0.6?2:1;g.beginPath();
  for(let j=0;j<n;j++){const sx=x+3+((h>>(j*5))%14),sy=y+2+((h>>(j*3+7))%10);g.moveTo(sx,sy);g.lineTo(sx+((h>>(j+11))%9)-4,sy+5);g.lineTo(sx+((h>>(j+15))%11)-5,sy+11)}g.stroke()}}
}
function repaintGrid(){gctx.clearRect(0,0,W,H);for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)paintCell(gctx,c,r)}

// ----- combattants -----
function drawShadow(g,f){
 if(!f.present||f.hidden)return;
 const x=f.cx(),y=f.fy(),gy=groundBelow(x,y-4),d=gy-y;if(d<-4||d>160)return;
 const k=1-Math.max(0,d)/160;g.globalAlpha=.38*k;g.fillStyle='#000';g.beginPath();g.ellipse(x,gy+1,16*(0.6+0.4*k),3.6*(0.6+0.4*k),0,0,TAU);g.fill();g.globalAlpha=1;
}
function drawFighter(g,f,z){
 if(!f.present||f.hidden)return;
 const J=f.J,lw=f.A.lw;
 let ox=0,oy=0;if(f.hitstop>0&&f.flash>0){ox=rnd(-2,2);oy=rnd(-1,1)}
 if(ox||oy){g.save();g.translate(ox,oy)}
 if(f.trail.length>1){g.globalCompositeOperation='lighter';g.lineCap='round';
  for(let i=1;i<f.trail.length;i++){const a=i/f.trail.length;g.strokeStyle=rgba(f.col,a*0.7);g.lineWidth=lw*2.6*a;g.beginPath();g.moveTo(f.trail[i-1].x,f.trail[i-1].y);g.lineTo(f.trail[i].x,f.trail[i].y);g.stroke()}
  g.globalCompositeOperation='source-over'}
 const path=()=>{g.beginPath();g.moveTo(J[4].x,J[4].y);g.lineTo(J[3].x,J[3].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[5].x,J[5].y);g.lineTo(J[6].x,J[6].y);
  g.moveTo(J[0].x,J[0].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[2].x,J[2].y);g.moveTo(J[8].x,J[8].y);g.lineTo(J[7].x,J[7].y);g.lineTo(J[2].x,J[2].y);g.lineTo(J[9].x,J[9].y);g.lineTo(J[10].x,J[10].y)};
 g.lineCap='round';g.lineJoin='round';
 g.globalCompositeOperation='lighter';g.strokeStyle=f.energy>=100?rgba(f.col,.38):f.glowC;g.lineWidth=lw+7;path();g.stroke();
 drawGlow(g,J[0].x,J[0].y,44,f.col,f.energy>=100?.7:.35);
 if(f.key==='ECLAT'||f.key==='GIVRE'){drawGlow(g,J[4].x,J[4].y,22,f.col,.8);drawGlow(g,J[6].x,J[6].y,22,f.col,.8)}
 if((f.key==='BRAISE'||f.key==='TITAN')&&f.energy>=60){drawGlow(g,J[4].x,J[4].y,26,'#ff8a1f',.7);drawGlow(g,J[6].x,J[6].y,26,'#ff8a1f',.7)}
 if(f.buff.rage>0){g.strokeStyle='rgba(255,50,40,.35)';g.lineWidth=lw+11;path();g.stroke()}
 g.globalCompositeOperation='source-over';
 const col=f.flash>0?'#ffffff':f.col;
 g.strokeStyle=f.flash>0?'#ffffff':f.dark;g.lineWidth=lw;g.beginPath();g.moveTo(J[1].x,J[1].y);g.lineTo(J[3].x,J[3].y);g.lineTo(J[4].x,J[4].y);g.moveTo(J[2].x,J[2].y);g.lineTo(J[7].x,J[7].y);g.lineTo(J[8].x,J[8].y);g.stroke();
 g.strokeStyle=col;g.beginPath();g.moveTo(J[0].x,J[0].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[2].x,J[2].y);g.lineTo(J[9].x,J[9].y);g.lineTo(J[10].x,J[10].y);g.moveTo(J[1].x,J[1].y);g.lineTo(J[5].x,J[5].y);g.lineTo(J[6].x,J[6].y);g.stroke();
 g.fillStyle=col;g.beginPath();g.arc(J[0].x,J[0].y,f.key==='TITAN'?8:7,0,TAU);g.fill();
 drawGear(g,f,col);
 if(f.frozen>0){const a=Math.min(1,f.frozen/20);g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(190,240,255,${.55*a})`;g.lineWidth=lw+3;path();g.stroke();drawGlow(g,J[1].x,J[1].y,70,'#bfe8ff',.5*a);g.globalCompositeOperation='source-over'}
 if(f.buff.shield>0){const a=Math.min(1,f.buff.shield/30)*(0.6+0.25*Math.sin(time*.3));g.globalCompositeOperation='lighter';g.strokeStyle=`rgba(125,249,255,${a*.7})`;g.lineWidth=2;g.beginPath();g.arc(f.cx(),f.cy()-4,40,0,TAU);g.stroke();drawGlow(g,f.cx(),f.cy()-4,96,'#7df9ff',a*.35);g.globalCompositeOperation='source-over'}
 if(f.state==='guard'){g.globalCompositeOperation='lighter';g.strokeStyle='rgba(159,230,255,.55)';g.lineWidth=2;g.beginPath();g.arc(f.x+f.face*6,f.y-40,26,-Math.PI/2.4+(f.face<0?Math.PI:0),Math.PI/2.4+(f.face<0?Math.PI:0));g.stroke();g.globalCompositeOperation='source-over'}
 if(f.inv>0&&f.state==='getup'&&Math.floor(time/3)%2===0){g.globalAlpha=.25;g.fillStyle='#ffffff';g.beginPath();g.arc(J[1].x,J[1].y,18,0,TAU);g.fill();g.globalAlpha=1}
 // repère au-dessus de la tête
 const s=6/Math.max(z,.3),mx=J[0].x,my=Math.min(J[0].y,J[1].y,J[2].y)-12-s*1.2;
 if(f.pl&&Game.mode!=='attract'){
  const fs=11/Math.max(z,.35);g.font=`${fs.toFixed(1)}px Bungee, Impact, sans-serif`;g.textAlign='center';g.textBaseline='bottom';g.lineJoin='round';
  g.lineWidth=fs*.28;g.strokeStyle='#000';g.strokeText('TOI',mx,my-s*.2);g.fillStyle='#fff';g.fillText('TOI',mx,my-s*.2);
  g.fillStyle=f.col;g.beginPath();g.moveTo(mx-s*.7,my+s*.05);g.lineTo(mx+s*.7,my+s*.05);g.lineTo(mx,my+s*.9);g.fill();
 }else{g.fillStyle=f.team&&Game.teamColors?Game.teamColors[f.team]||f.col:f.col;g.globalAlpha=.85;g.beginPath();g.moveTo(mx-s*.8,my-s);g.lineTo(mx+s*.8,my-s);g.lineTo(mx,my);g.fill();g.globalAlpha=1}
 if(f.ko&&f.mode==='rag'){const hx=J[0].x,hy=J[0].y-4;for(let i=0;i<3;i++){const a=time*0.12+i*TAU/3,sx=hx+Math.cos(a)*11,sy=hy+Math.sin(a)*4-6;g.fillStyle='#ffe680';g.beginPath();for(let j=0;j<10;j++){const r=j%2?1.4:3.6,an=j*Math.PI/5+time*0.1;g.lineTo(sx+Math.cos(an)*r,sy+Math.sin(an)*r)}g.fill()}g.font=`${(11/Math.max(z,.35)).toFixed(1)}px Bungee, Impact`;g.textAlign='center';g.fillStyle='#ffffff';g.globalAlpha=.6+.4*Math.sin(time*.2);g.fillText('K.O.',mx,my-s*2.2);g.globalAlpha=1}
 if(ox||oy)g.restore();
}
// accessoires propres à chaque combattant (aussi utilisés pour les portraits)
function drawGear(g,f,col){
 const J=f.J,hx=J[0].x,hy=J[0].y,fc=f.face||1;
 switch(f.key){
  case 'OMBRE':case 'NOVA':g.strokeStyle=f.key==='NOVA'?'#ffd1ea':col;g.lineWidth=f.key==='NOVA'?2.8:2.2;g.beginPath();g.moveTo(hx,hy-2);for(const r of f.rib)g.lineTo(r.x,r.y);g.stroke();
   if(f.key==='NOVA'){g.fillStyle='#ffd1ea';g.beginPath();g.arc(hx-fc*3,hy-6,3,0,TAU);g.fill()}break;
  case 'VOLT':g.strokeStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(hx-5,hy-5);g.lineTo(hx-3,hy-12);g.lineTo(hx,hy-6);g.lineTo(hx+3,hy-13);g.lineTo(hx+5,hy-5);g.stroke();break;
  case 'JADE':g.fillStyle='#ffd23c';g.beginPath();g.moveTo(hx-7,hy-6);g.lineTo(hx-7,hy-14);g.lineTo(hx-3.5,hy-9);g.lineTo(hx,hy-16);g.lineTo(hx+3.5,hy-9);g.lineTo(hx+7,hy-14);g.lineTo(hx+7,hy-6);g.fill();break;
  case 'BRAISE':g.strokeStyle=f.dark;g.lineWidth=2.4;g.beginPath();g.moveTo(hx-6,hy-2);g.lineTo(hx+6,hy-2);g.stroke();break;
  case 'TITAN':g.fillStyle=f.dark;g.beginPath();g.arc(hx,hy-1,8.6,Math.PI,0);g.fill();
   g.strokeStyle='#f2e3c6';g.lineWidth=2.6;g.beginPath();g.moveTo(hx-7,hy-5);g.quadraticCurveTo(hx-13,hy-9,hx-12,hy-17);g.moveTo(hx+7,hy-5);g.quadraticCurveTo(hx+13,hy-9,hx+12,hy-17);g.stroke();
   g.fillStyle='#ffcf8a';g.fillRect(hx+fc*1-4,hy-3,8,2);break;
  case 'GIVRE':g.fillStyle='#e8fbff';g.beginPath();g.moveTo(hx-7,hy-5);g.lineTo(hx-5,hy-13);g.lineTo(hx-2.5,hy-7);g.lineTo(hx,hy-17);g.lineTo(hx+2.5,hy-7);g.lineTo(hx+5,hy-13);g.lineTo(hx+7,hy-5);g.fill();break;
 }
}
// portrait de combattant dessiné dans un petit canvas (menus, HUD, écran VS)
function drawAvatar(cnv,key,color,pose,opt={}){
 const g=cnv.getContext('2d'),w=cnv.width,h=cnv.height;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);
 const A=ARCH[key],col=color||A.col,sc=opt.scale||h/105;
 const f={key,col,dark:shade(col,.55),face:opt.face||1,J:Array.from({length:11},()=>({x:0,y:0})),rib:[],A};
 joints(POSES[pose||'stance'],0,0,f.face,1,0,f.J);
 const hd=f.J[0];for(let i=0;i<4;i++)f.rib.push({x:hd.x-f.face*(5+i*5),y:hd.y+2+i*3});
 g.save();g.translate(w/2-(opt.dx||0)*sc,h*(opt.y||0.92));g.scale(sc,sc);
 g.lineCap='round';g.lineJoin='round';const J=f.J,lw=A.lw;
 if(opt.glow!==false){g.globalCompositeOperation='lighter';g.strokeStyle=rgba(col,.22);g.lineWidth=lw+7;g.beginPath();g.moveTo(J[4].x,J[4].y);g.lineTo(J[3].x,J[3].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[5].x,J[5].y);g.lineTo(J[6].x,J[6].y);g.moveTo(J[0].x,J[0].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[2].x,J[2].y);g.moveTo(J[8].x,J[8].y);g.lineTo(J[7].x,J[7].y);g.lineTo(J[2].x,J[2].y);g.lineTo(J[9].x,J[9].y);g.lineTo(J[10].x,J[10].y);g.stroke();drawGlow(g,J[0].x,J[0].y,44,col,.5);g.globalCompositeOperation='source-over'}
 g.strokeStyle=opt.dim?'#2a2f3c':f.dark;g.lineWidth=lw;g.beginPath();g.moveTo(J[1].x,J[1].y);g.lineTo(J[3].x,J[3].y);g.lineTo(J[4].x,J[4].y);g.moveTo(J[2].x,J[2].y);g.lineTo(J[7].x,J[7].y);g.lineTo(J[8].x,J[8].y);g.stroke();
 const c2=opt.dim?'#3a4050':col;
 g.strokeStyle=c2;g.beginPath();g.moveTo(J[0].x,J[0].y);g.lineTo(J[1].x,J[1].y);g.lineTo(J[2].x,J[2].y);g.lineTo(J[9].x,J[9].y);g.lineTo(J[10].x,J[10].y);g.moveTo(J[1].x,J[1].y);g.lineTo(J[5].x,J[5].y);g.lineTo(J[6].x,J[6].y);g.stroke();
 g.fillStyle=c2;g.beginPath();g.arc(J[0].x,J[0].y,key==='TITAN'?8:7,0,TAU);g.fill();
 if(!opt.dim)drawGear(g,f,c2);
 g.restore();
}
function drawFalling(g){for(const b of falling){const m=MAT[b.t];g.fillStyle=m.c||'#888';g.fillRect(b.x+1,b.y+1,18,18);g.fillStyle=m.c2||'#555';g.fillRect(b.x+1,b.y+15,18,4);if(b.t===7){g.fillStyle=m.c3;g.fillRect(b.x+3,b.y+7,14,5)}}}

// ----- caméra -----
function fitZ(){return Math.min(vw/(W+12),vh/(H+12))}
function clampCam(){const hw=vw/(2*cam.z),hh=vh/(2*cam.z);cam.x=hw*2>=W+12?W/2:clamp(cam.x,hw-6,W-hw+6);cam.y=hh*2>=H+12?H/2:clamp(cam.y,hh-6,H-hh+6)}
function updateCamera(dt){if(cam.lock)return;
 const fit=fitZ();let tx=W/2,ty=H/2,tz=fit;
 if(camMode==='manual'){cam.z=clamp(cam.z,fit*0.9,fit*4.5);clampCam();return}
 if(camMode==='follow'){const f=cam.follow;cam.fz=clamp(cam.fz||fit*2,fit*0.9,fit*4.5);tz=cam.fz;if(f&&f.present&&!f.hidden){tx=f.cx();ty=f.cy()}else{tx=cam.x;ty=cam.y}}
 else if(camMode==='player'){
  const p=cam.follow,port=vh>vw*1.15;
  if(p&&p.present&&!p.hidden){
   let x0=p.cx(),x1=x0,y0=p.cy(),y1=y0;const t=p.target;
   if(t&&AI.validT(t,p)){const ax=t.cx(),ay=t.cy();if(Math.hypot(ax-x0,ay-y0)<(port?300:420)){x0=Math.min(x0,ax);x1=Math.max(x1,ax);y0=Math.min(y0,ay);y1=Math.max(y1,ay)}}
   const pad=port?90:120,bw=Math.max(x1-x0+pad*2,port?300:360),bh=Math.max(y1-y0+pad*2,280);
   tz=clamp(Math.min(vw/bw,vh*0.7/bh),fit*1.1,fit*(port?2.9:2.6))*SAVE.settings.zoom;
   tx=(x0+x1)/2;ty=(y0+y1)/2+vh*(port?0.12:0.06)/tz;
  }else{tz=cam.z;tx=cam.x;ty=cam.y}
 }
 else if(camMode==='auto'){
  let hot=null,hh=0;for(const f of fighters){if(!f.present)continue;if(f.heat>hh){hh=f.heat;hot=f}}
  if(monster.present&&monster.heat>hh){hh=monster.heat;hot=monster}
  const cf=cam.focus;if(cf&&cf.present&&hot&&hot!==cf&&hot.heat<cf.heat*1.6+1)hot=cf;
  cam.focus=hot;
  if(hot&&hot.heat>1){
   const hx=hot.cx(),hy=hot.cy();let x0=hx,x1=hx,y0=hy,y1=hy;
   for(const f of fighters){if(!f.present||f===hot)continue;const fx=f.cx(),fy=f.cy();if(Math.hypot(fx-hx,fy-hy)<260&&f.heat>0.4){x0=Math.min(x0,fx);x1=Math.max(x1,fx);y0=Math.min(y0,fy);y1=Math.max(y1,fy)}}
   const pad=120,bw=Math.max(x1-x0+pad*2,320),bh=Math.max(y1-y0+pad*2,300);
   tz=clamp(Math.min(vw/bw,vh/bh),fit,fit*(vh>vw*1.2?2.9:2.3));tx=(x0+x1)/2;ty=(y0+y1)/2;
  }
 }
 const a=1-Math.pow(camMode==='player'?0.88:0.93,dt),b=1-Math.pow(0.955,dt);
 cam.z+=(tz-cam.z)*b;
 const hw=vw/(2*cam.z),hh2=vh/(2*cam.z);
 // en mode joueur, on autorise la caméra à dépasser l'arène pour garder le combattant au-dessus des boutons
 let bt=0,tp=0;if(camMode==='player'){bt=(vh>vw*1.15?vh*0.3:vh*0.22)/cam.z;tp=(uiTop+10)/cam.z}
 tx=hw*2>=W+12?W/2:clamp(tx,hw-6,W-hw+6);ty=hh2*2>=H+12+bt+tp?H/2+(bt-tp)/2:clamp(ty,hh2-6-tp,H-hh2+6+bt);
 cam.x+=(tx-cam.x)*a;cam.y+=(ty-cam.y)*a;
}
function setCam(m,f){
 camMode=m;if(m==='follow'||m==='player'){cam.follow=f;cam.fz=Math.max(cam.z,fitZ()*1.9)}
 if(typeof HUD!=='undefined')HUD.camLabel();
}

// ----- bandeau -----
let bannerO=null;
function banner(t,sub,col,life=200){bannerO={t,sub,col:col||'#ffffff',a:0,life}}

// ----- boucle de simulation -----
function separate(k){
 for(let i=0;i<fighters.length;i++)for(let j=i+1;j<fighters.length;j++){const a=fighters[i],b=fighters[j];
  if(!a.present||!b.present||a.mode!=='norm'||b.mode!=='norm'||a.hidden||b.hidden)continue;
  const dx=b.x-a.x;if(Math.abs(dx)<14&&Math.abs(a.y-b.y)<50){const p=(14-Math.abs(dx))*0.25*k,s=dx===0?(a.id<b.id?1:-1):sgn(dx);
   if(!solidXY(a.x-s*(p+9),a.y-30))a.x-=s*p;if(!solidXY(b.x+s*(p+9),b.y-30))b.x+=s*p}}
}
let looseT=0;
function step(k){
 time+=k;G=G0*(lowGT>0?0.42:1);
 const fk=turboT>0?k*1.6:k;for(let i=0;i<fighters.length;i++)fighters[i].update(fk);
 separate(k);
 projStep(k);beamStep(k);boltStep(k);markStep(k);
 for(let i=boomQ.length-1;i>=0;i--){const b=boomQ[i];b.t-=k;if(b.t<=0){boomQ.splice(i,1);explode(b.x,b.y,b.R,b.P,b.owner)}}
 fallStep(k);
 looseT+=k;if(looseT>=6){looseT=0;looseCheck()}
 regenStep(k);mutStep(k);partStep(k);eventsStep(k);floorStep(k);PU.step(k);Match.step(k);
}
function render(){
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#07080c';ctx.fillRect(0,0,vw,vh);
 if(bgDirty){paintBG();bgDirty=false}
 if(allDirty){repaintGrid();allDirty=false;dirty.clear()}else if(dirty.size){for(const i of dirty)paintCell(gctx,i%COLS,(i/COLS)|0);dirty.clear()}
 const z=cam.z*(1+punch),sx=(Math.random()-.5)*shakeV*2,sy=(Math.random()-.5)*shakeV*2;
 ctx.setTransform(dpr*z,0,0,dpr*z,dpr*(vw/2-cam.x*z+sx),dpr*(vh/2-cam.y*z+sy));
 ctx.imageSmoothingEnabled=true;
 ctx.drawImage(bgCv,0,0,W,H);ctx.drawImage(gridCv,0,0,W,H);
 ctx.globalCompositeOperation='lighter';
 for(let i=COLS;i<NC;i++){const t=gT[i];
  if(t===11){const c=i%COLS,r=(i/COLS)|0,x=c*CELL,y=r*CELL;const fl=0.55+0.25*Math.sin(time*0.08+c*0.9);drawGlow(ctx,x+10,y+2,46,'#ff6a1a',fl);ctx.fillStyle=`rgba(255,${170+((Math.sin(time*0.11+c*1.7)*40)|0)},60,.85)`;ctx.fillRect(x,y,20,3+2*Math.sin(time*0.13+c));if(Math.random()<0.004)FX.embers(x+10,y,2,'#ffb347',2)}
  else if(t===12){const c=i%COLS,r=(i/COLS)|0,x=c*CELL,y=r*CELL,d=convDir[Math.min(3,floorOf(y-5))],o=((time*1.5*d)%10+10)%10;ctx.globalCompositeOperation='source-over';ctx.strokeStyle='rgba(255,204,51,.75)';ctx.lineWidth=1.6;ctx.beginPath();for(let k=-10;k<20;k+=10){const xx=x+k+o;if(xx<x||xx>x+16)continue;ctx.moveTo(xx,y+4);ctx.lineTo(xx+d*4,y+8);ctx.lineTo(xx,y+12)}ctx.stroke();ctx.globalCompositeOperation='lighter'}
  else if(t===15&&gT[i-COLS]!==15){const c=i%COLS,r=(i/COLS)|0;drawGlow(ctx,c*CELL+10,r*CELL+2,34,'#7df9ff',.45+.2*Math.sin(time*.2+i))}
  else if(t===9){const c=i%COLS,r=(i/COLS)|0;drawGlow(ctx,c*CELL+10,r*CELL+10,46,'#9a6bff',.35+.15*Math.sin(time*.05+i))}
  else if(t===0&&gO[i]&&gR[i]<50){const c=i%COLS,r=(i/COLS)|0,a=(1-gR[i]/50)*0.7;ctx.strokeStyle=rgba(THEMES[floorTheme[floorOf(r*CELL+5)]].acc,a);ctx.lineWidth=1.2;ctx.strokeRect(c*CELL+1.5,r*CELL+1.5,17,17)}}
 ctx.globalCompositeOperation='source-over';
 drawMarks(ctx);drawFalling(ctx);PU.draw(ctx);drawParts(ctx,false);
 if(blackoutT>0){const a=Math.min(1,blackoutT/30,(BO_DUR-blackoutT)/30)*0.86;ctx.fillStyle=`rgba(2,3,10,${a})`;ctx.fillRect(0,0,W,H);if(Math.random()<0.01){flash(.25,'#c8d4ff')}}
 ctx.globalCompositeOperation='lighter';drawGhosts(ctx);ctx.globalCompositeOperation='source-over';
 for(const f of fighters)drawShadow(ctx,f);
 drawMonster(ctx);
 for(const f of fighters)if(!f.pl)drawFighter(ctx,f,z);
 for(const f of fighters)if(f.pl)drawFighter(ctx,f,z);
 drawFloorFx(ctx);
 ctx.globalCompositeOperation='lighter';drawProjs(ctx);drawBeams(ctx);drawBolts(ctx);drawParts(ctx,true);ctx.globalCompositeOperation='source-over';
 drawClosed(ctx);
 drawTexts(ctx,z);
 // écran
 ctx.setTransform(dpr,0,0,dpr,0,0);
 if(flashA>0.01){ctx.globalAlpha=Math.min(.8,flashA);ctx.fillStyle=flashC;ctx.fillRect(0,0,vw,vh);ctx.globalAlpha=1}
 if(invertT>0){ctx.globalCompositeOperation='difference';ctx.fillStyle='#ffffff';ctx.fillRect(0,0,vw,vh);ctx.globalCompositeOperation='source-over'}
 if(slowT>0&&slowS<0.6){const a=Math.min(.35,slowT/40);const vg=ctx.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*.3,vw/2,vh/2,Math.max(vw,vh)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(0,0,0,${a})`);ctx.fillStyle=vg;ctx.fillRect(0,0,vw,vh)}
 if(Game.showWorldUI){
  if(bannerO){const b=bannerO;const a=Math.min(1,b.a/12,(b.life-b.a)/20);if(a>0){const fs=clamp(vw*0.065,18,34),cy=uiTop+fs*1.6;
   ctx.globalAlpha=a;ctx.fillStyle='rgba(5,6,10,.72)';ctx.fillRect(0,cy-fs*0.9,vw,fs*2.4);ctx.fillStyle=b.col;ctx.fillRect(0,cy-fs*0.9,vw,3);ctx.fillRect(0,cy+fs*1.5-3,vw,3);
   ctx.textAlign='center';ctx.textBaseline='middle';const sl=(1-Math.min(1,b.a/14))*60;
   ctx.font=`${fs}px Bungee, Impact, sans-serif`;ctx.fillStyle='#ffffff';ctx.fillText(b.t,vw/2+sl,cy+fs*0.05);
   ctx.font=`600 ${Math.max(13,fs*0.45)}px Rubik, system-ui, sans-serif`;ctx.fillStyle=b.col;ctx.fillText(b.sub,vw/2-sl,cy+fs*0.95);ctx.globalAlpha=1}}
  drawEventPill(ctx);
 }
 if(SAVE.settings.fps){ctx.font='600 11px Rubik, monospace';ctx.textAlign='left';ctx.textBaseline='bottom';ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(4,vh-22,74,18);ctx.fillStyle=fps<45?'#ff8a6b':'#8bf5b5';ctx.fillText(fps.toFixed(0)+' IPS · Q'+qLevel,8,vh-7)}
}
let last=performance.now();
function frame(now){
 requestAnimationFrame(frame);
 let dt=(now-last)/16.667;last=now;if(dt>3)dt=3;if(dt<=0)return;
 fpsAcc+=dt;fpsN++;if(fpsN>=30){fps=60/(fpsAcc/fpsN);fpsAcc=0;fpsN=0}
 if(dt<2.5&&SAVE.settings.quality==='auto'){perfAcc+=dt;perfN++;if(perfN>=120){const avg=perfAcc/perfN;perfAcc=0;perfN=0;if(avg>1.35&&qLevel<2){qLevel++;resize()}}}
 Input.poll();
 if(!Game.paused){
  if(slowT>0){slowT-=dt;if(slowT<=0){slowT=0;slowS=1}}
  const sim=dt*speedMul*(slowT>0?slowS:1),n=Math.max(1,Math.ceil(sim-1e-6)),k=sim/n;
  for(let i=0;i<n;i++)step(k);
  if(bannerO){bannerO.a+=dt;if(bannerO.a>bannerO.life)bannerO=null}
 }
 updateCamera(dt);render();
 shakeV*=Math.pow(0.86,dt);flashA*=Math.pow(0.84,dt);punch*=Math.pow(0.9,dt);if(invertT>0)invertT-=dt;
 hudT+=dt;if(hudDirty||hudT>6){hudT=0;HUD.update()}
}
