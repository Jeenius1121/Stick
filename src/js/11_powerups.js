// ================= BONUS À RAMASSER =================
const PU_T={
 soin:{n:'SOIN',c:'#47f59a',d:'Rend 40 % de vie'},
 energie:{n:'ÉNERGIE',c:'#33c9ff',d:'+50 énergie'},
 rage:{n:'RAGE',c:'#ff3b3b',d:'Dégâts ×1,5 pendant 10 s'},
 vitesse:{n:'VITESSE',c:'#ffd23c',d:'Vitesse ×1,35 pendant 10 s'},
 bouclier:{n:'BOUCLIER',c:'#7df9ff',d:'Invulnérable 6 s'},
};
const PU_KEYS=Object.keys(PU_T);
const PU={
 items:[],t:0,rainN:0,rainT:0,on:false,
 reset(){this.items.length=0;this.t=rnd(60*10,60*18);this.rainN=0;this.rainT=0},
 spawn(x,y,type){if(this.items.length>=10)return;this.items.push({x,y,vy:0,type:type||pick(PU_KEYS),t:0,life:60*22,land:false});FX.glow(x,y,60,PU_T[this.items[this.items.length-1].type].c,14)},
 spawnRandom(type){
  for(let i=0;i<30;i++){const fl=pick([0,1,2,3].filter(f=>f!==closedF));const c=rint(3,45),r=fl*12+2;
   if(tAt(c,r)!==0||tAt(c,r+1)!==0)continue;this.spawn(c*CELL+10,r*CELL+10,type);return true}
  return false;
 },
 rain(n){this.rainN=n;this.rainT=0},
 raining(){return this.rainN>0?this.rainN*20+1:0},
 near(f,maxd){
  let best=null,bd=maxd||300;const fl=floorOf(f.y-5);
  for(const it of this.items){if(!it.land||floorOf(it.y-5)!==fl)continue;const d=Math.abs(it.x-f.x)+Math.abs(it.y-f.y)*0.5;if(d<bd){bd=d;best=it}}
  return best;
 },
 step(k){
  if(this.on&&!Game.hold){this.t-=k;if(this.t<=0){this.t=rnd(60*13,60*22);if(this.items.length<3)this.spawnRandom()}}
  if(this.rainN>0){this.rainT-=k;if(this.rainT<=0){this.rainT=20;this.rainN--;this.spawnRandom()}}
  for(let i=this.items.length-1;i>=0;i--){const it=this.items[i];it.t+=k;it.life-=k;
   const below=tAt(Math.floor(it.x/CELL),Math.floor((it.y+12)/CELL));
   if(below===0){it.land=false;it.vy=Math.min(it.vy+G*0.5*k,7);it.y+=it.vy*k}
   else if(!it.land){it.land=true;it.vy=0;it.y=Math.floor((it.y+12)/CELL)*CELL-12;FX.dust(it.x,it.y+12,3,1.5)}
   if(it.life<=0||it.y>H){this.items.splice(i,1);FX.smoke(it.x,it.y,4,8,'#3a3d46');continue}
   for(const f of fighters){if(!f.present||f.hidden||f.out)continue;
    const dx=f.cx()-it.x,dy=f.cy()-it.y;if(dx*dx+dy*dy<34*34){this.apply(f,it);this.items.splice(i,1);break}}
  }
 },
 apply(f,it){
  const T=PU_T[it.type];
  switch(it.type){
   case 'soin':f.hits=Math.max(0,f.hits-f.maxHits*0.4);f.dmg=Math.max(0,f.dmg-40);break;
   case 'energie':f.energy=Math.min(100,f.energy+50);break;
   case 'rage':f.buff.rage=60*10;break;
   case 'vitesse':f.buff.speed=60*10;break;
   case 'bouclier':f.buff.shield=60*6;break;
  }
  FX.ring(it.x,it.y,6,70,T.c,16,5);FX.glow(it.x,it.y,150,T.c,16);FX.sparks(it.x,it.y,14,T.c,6,null,0,18,2);
  FX.text(f.cx(),f.cy()-60,T.n+' !',T.c,18,55);sfx('pickup');hudDirty=true;HOOK.pickup(f,it.type);
 },
 draw(g){
  for(const it of this.items){
   const T=PU_T[it.type],bob=it.land?Math.sin(it.t*0.08)*3:0,x=it.x,y=it.y+bob-2,blink=it.life<120&&Math.floor(it.life/6)%2===0;
   if(blink)continue;
   g.globalCompositeOperation='lighter';drawGlow(g,x,y,58+Math.sin(it.t*0.12)*6,T.c,.8);g.globalCompositeOperation='source-over';
   g.fillStyle='rgba(8,10,16,.85)';g.beginPath();g.arc(x,y,10,0,TAU);g.fill();
   g.strokeStyle=T.c;g.lineWidth=2.2;g.beginPath();g.arc(x,y,10,0,TAU);g.stroke();
   g.strokeStyle='#fff';g.fillStyle='#fff';g.lineWidth=2.2;g.lineCap='round';g.lineJoin='round';g.beginPath();
   switch(it.type){
    case 'soin':g.moveTo(x-5,y);g.lineTo(x+5,y);g.moveTo(x,y-5);g.lineTo(x,y+5);g.stroke();break;
    case 'energie':g.moveTo(x+1.5,y-6);g.lineTo(x-3,y+1);g.lineTo(x+1,y+1);g.lineTo(x-1.5,y+6);g.lineTo(x+3.5,y-1);g.lineTo(x-0.5,y-1);g.closePath();g.fill();break;
    case 'rage':g.moveTo(x-4,y-5);g.lineTo(x,y+1);g.lineTo(x+4,y-5);g.moveTo(x,y+4);g.lineTo(x,y+4.2);g.stroke();break;
    case 'vitesse':g.moveTo(x-5,y-4);g.lineTo(x-1,y);g.lineTo(x-5,y+4);g.moveTo(x,y-4);g.lineTo(x+4,y);g.lineTo(x,y+4);g.stroke();break;
    case 'bouclier':g.moveTo(x,y-6);g.lineTo(x+5,y-3.5);g.lineTo(x+4,y+2);g.lineTo(x,y+6);g.lineTo(x-4,y+2);g.lineTo(x-5,y-3.5);g.closePath();g.stroke();break;
   }
  }
 },
};
