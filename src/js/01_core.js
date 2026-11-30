// ================= CORE : monde, grille destructible, étages =================
const CELL=20,COLS=49,ROWS=49,W=COLS*CELL,H=ROWS*CELL,FH=240,NC=COLS*ROWS;
const G0=0.5;let G=G0;
const D2R=Math.PI/180,TAU=Math.PI*2;
const RM=(()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}})();
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const sgn=v=>v<0?-1:1;
const easeOut=t=>1-(1-t)*(1-t);
const easeIO=t=>t<.5?2*t*t:1-((-2*t+2)**2)/2;
function wpick(arr,wf){let s=0;const ws=arr.map(x=>{const w=Math.max(0,wf(x)||0);s+=w;return w});if(s<=0)return null;let r=Math.random()*s;for(let i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
function rgba(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
function shade(hex,m){const n=parseInt(hex.slice(1),16);const f=v=>clamp(Math.round(v*m),0,255);return `rgb(${f(n>>16&255)},${f(n>>8&255)},${f(n&255)})`}
const hash2=(c,r)=>((c*73856093)^(r*19349663)^0x5bd1e995)>>>0;
// équipes : deux combattants de la même équipe ne se frappent pas (null = environnement)
const foe=(a,b)=>!(a&&b&&a!==b&&a.team&&a.team===b.team);
// crochets branchés par le gestionnaire de partie (stats, succès, vibrations)
const HOOK={hit(){},ko(){},parry(){},super(){},vanish(){},monsterDie(){},pickup(){}};
// statistiques de la partie en cours
const RUN={blocks:0};
// règles de la partie en cours (modifiées par le gestionnaire de partie)
const RULES={koHits:20,respawn:60*8,koDown:150};
// arène « propre » (entraînement) : dalles et passerelles, sans obstacles
let ARENA_CLEAN=false;

const MAT=[null,
 {n:'cadre',hp:1e9},
 {n:'béton',hp:70,c:'#5d6474',c2:'#454b58',c3:'#7b8394',deb:['#7d8494','#5f6675','#9aa1ad'],snd:'crunch'},
 {n:'brique',hp:40,c:'#8e4030',c2:'#5e281d',c3:'#b35a42',deb:['#a24a36','#7e3424','#c46a4f'],snd:'crunch'},
 {n:'verre',hp:5,deb:['#bff2ff','#8fdcff','#ffffff'],snd:'glass',glass:1},
 {n:'bois',hp:22,c:'#8a5a2b',c2:'#5e3b1a',c3:'#b07a40',deb:['#a8743c','#8a5a2b','#c99556'],snd:'wood'},
 {n:'métal',hp:150,c:'#66717d',c2:'#454d57',c3:'#9aa6b3',deb:['#8a96a3','#5d6873','#c0c8d0'],snd:'metal'},
 {n:'baril',hp:8,c:'#c8322a',c2:'#7a1a14',c3:'#f0c030',deb:['#d8342a','#f0c030','#333333'],snd:'metal',boom:1},
 {n:'passerelle',hp:30,c:'#c9a227',c2:'#6e5512',deb:['#d0a43a','#8a6a1a'],snd:'wood'},
 {n:'cristal',hp:12,c:'#6d43e8',c2:'#3f2399',c3:'#d2bdff',deb:['#b08cff','#7b4dff','#e0d0ff'],snd:'glass',glass:1,glow:'#9a6bff'},
 {n:'verrou',hp:1e9},
 {n:'lave',hp:1e9,c:'#c2410c',c2:'#7c1d06',c3:'#ffb347'},
 {n:'tapis',hp:120,c:'#2b3038',c2:'#1a1d22',c3:'#ffcc33',deb:['#3a3f48','#22262d','#ffcc33'],snd:'metal'},
 {n:'trampoline',hp:60,c:'#ff4d6d',c2:'#5a0f1e',c3:'#ffffff',deb:['#ff4d6d','#ffffff','#333333'],snd:'wood'},
 {n:'stalactite',hp:6,deb:['#e8fbff','#bfeaff','#ffffff'],snd:'glass',glass:1},
 {n:'bobine',hp:90,c:'#56606b',c2:'#2c333b',c3:'#c87533',deb:['#8a96a3','#c87533','#7df9ff'],snd:'metal'},
 {n:'papier',hp:2,c:'#efe2c4',c2:'#6e4220',deb:['#f3e7cc','#e2d3b0','#7a4a24'],snd:'wood'},
 {n:'glace',hp:40,c:'#9fdcf5',c2:'#5fa8c8',c3:'#eafaff',deb:['#cdeffc','#9fdcf5','#ffffff'],snd:'glass',glass:1},
];
const gT=new Uint8Array(NC),gO=new Uint8Array(NC),gHP=new Float32Array(NC),gR=new Float32Array(NC);
const dirty=new Set();let allDirty=true,bgDirty=true;
const ix=(c,r)=>r*COLS+c;
function tAt(c,r){return(c<0||r<0||c>=COLS||r>=ROWS)?1:gT[r*COLS+c]}
function solidCR(c,r){const t=tAt(c,r);return t!==0&&t!==8}
function solidXY(x,y){return solidCR(Math.floor(x/CELL),Math.floor(y/CELL))}
function typeXY(x,y){return tAt(Math.floor(x/CELL),Math.floor(y/CELL))}
function floorOf(y){return clamp(Math.floor((y-21)/FH),0,3)}
const isSlabRow=r=>r%12===0;

const THEMES={
 DOJO:{name:'DOJO',rule:'Concentration : énergie ×2',bg:['#2a170f','#3b2316'],acc:'#ff9a4a',slab:5},
 GLACIER:{name:'GLACIER',rule:'Sol glissant · stalactites',bg:['#0b2433','#174a63'],acc:'#9fe9ff',slab:17,conc:['#8fb8c9','#5d8799','#d6f1fb']},
 USINE:{name:'USINE',rule:'Tapis roulants · caisses et barils',bg:['#14181e','#232a33'],acc:'#ffcc33',slab:6},
 FORGE:{name:'FORGE',rule:'Lave brûlante · geysers de feu',bg:['#1c0905','#3a120a'],acc:'#ff7a2e',slab:2,conc:['#3a2c28','#211715','#5a4239']},
 LABO:{name:'LABO',rule:'Gravité faible · bobines Tesla',bg:['#091229','#122046'],acc:'#5cf0ff',slab:6},
 ARENE:{name:'ARÈNE',rule:'Trampolines · coups +25 %',bg:['#230a12','#3a121e'],acc:'#ff4d6d',slab:2},
 TOIT:{name:'TOIT',rule:'Rafales de vent · pluie',bg:['#070b18','#18213a'],acc:'#a9b8ff',slab:2,conc:['#4a4f5c','#30343d','#6b7180']},
};
const FMOD={DOJO:{regen:.12},GLACIER:{fric:1},USINE:{},FORGE:{},LABO:{grav:.55},ARENE:{kb:1.25},TOIT:{wind:1}};
const TKEYS=Object.keys(THEMES);
let floorTheme=[];
const convDir=[1,-1,1,-1];
const hardT=t=>t===1||t===10||t===11;

function genFloor(f,key){
 const L=new Map(),r0=f*12+1,gr=(f+1)*12,b=gr-1,th=THEMES[key];
 const set=(c,r,t)=>{if(c>=1&&c<=47&&r>=r0&&r<=gr)L.set(ix(c,r),t)};
 const get=(c,r)=>L.get(ix(c,r))||0;
 convDir[f]=pick([-1,1]);
 for(let c=1;c<=47;c++)set(c,gr,f<3?th.slab:1);
 const secs=[];
 const sec=(t,w,n)=>{for(let k=0;k<n;k++)for(let i=0;i<30;i++){const s=rint(3,44-w);if(secs.every(q=>s>q.e+3||s+w<q.s-3)){secs.push({s,e:s+w-1});for(let c=s;c<s+w;c++)set(c,gr,t);break}}};
 if(key==='USINE')sec(12,rint(7,10),2);
 if(key==='FORGE')sec(11,rint(3,4),2);
 if(key==='ARENE')sec(13,3,2);
 if(key==='LABO'&&f<3)sec(4,5,1);
 if(key==='TOIT'&&f<3)sec(4,4,1);
 if(f<3){
  const hs=[],nh=rint(2,3);
  for(let i=0;i<80&&hs.length<nh;i++){const c=rint(2,44);if(hs.every(h=>Math.abs(h-c)>8)&&secs.every(q=>c+2<q.s-1||c>q.e+1))hs.push(c)}
  for(const h of hs)for(let c=h;c<h+3;c++)set(c,gr,0);
 }
 const support=c=>{const t=get(c,gr);return t!==0&&t!==11&&t!==12&&t!==13};
 const clear=(c,w)=>{for(let x=c-1;x<=c+w;x++){if(x<1||x>47)return false;if(!support(x)||get(x,b)!==0)return false}return true};
 const spot=w=>{for(let i=0;i<60;i++){const c=rint(3,45-w);if(clear(c,w))return c}return -1};
 const stack=(c,w,h,t)=>{for(let x=c;x<c+w;x++)for(let r=b;r>b-h&&r>=r0;r--)set(x,r,t)};
 const plat=(c,r,w,t=8)=>{for(let x=c;x<c+w;x++)if(x>=1&&x<=47&&get(x,r)===0)set(x,r,t)};
 const hang=(c,h,t)=>{for(let r=r0;r<r0+h;r++)set(c,r,t)};
 if(ARENA_CLEAN){plat(rint(5,12),b-5,6);plat(rint(33,40),b-5,6);plat(rint(20,26),b-8,5);return L}
 switch(key){
  case 'DOJO':
   for(let i=0,m=rint(2,3);i<m;i++){const c=spot(1);if(c>0)stack(c,1,11,16)}
   {const c=spot(1);if(c>0)stack(c,1,11,5)}
   plat(rint(4,38),b-4,rint(6,8));
   {const c=spot(3);if(c>0)stack(c,3,1,5)}
   break;
  case 'GLACIER':
   for(let i=0,m=rint(6,8);i<m;i++){const c=rint(3,45);if(get(c,r0)===0)hang(c,rint(1,2),14)}
   for(let i=0,m=rint(2,3);i<m;i++){const c=spot(2);if(c>0)stack(c,2,rint(1,3),17)}
   plat(rint(6,36),b-5,rint(5,7));
   break;
  case 'USINE':
   for(let i=0,m=rint(2,3);i<m;i++){const c=spot(2);if(c>0)stack(c,2,pick([2,4]),5)}
   for(let i=0,m=rint(2,3);i<m;i++){const c=spot(1);if(c>0)stack(c,1,2,7)}
   plat(rint(4,38),b-5,rint(5,7));
   plat(rint(6,36),b-7,5,6);
   break;
  case 'FORGE':
   for(let i=0;i<2;i++){const c=spot(2);if(c>0)stack(c,2,rint(3,5),2)}
   {const c=spot(1);if(c>0)stack(c,1,2,3)}
   plat(rint(10,30),b-5,5,2);
   break;
  case 'LABO':
   for(let i=0;i<2;i++){const c=spot(1);if(c>0)stack(c,1,rint(2,3),15)}
   for(let i=0,m=rint(1,2);i<m;i++){const c=spot(2);if(c>0)stack(c,rint(1,2),rint(1,2),9)}
   for(let i=0,m=rint(2,3);i<m;i++){const c=rint(3,45);if(get(c,r0)===0)hang(c,rint(1,2),9)}
   {const c=spot(1);if(c>0)stack(c,1,4,4)}
   plat(rint(5,38),b-5,rint(5,6));
   break;
  case 'ARENE':
   for(let i=0;i<2;i++){const c=spot(2);if(c>0)stack(c,2,1,13)}
   plat(rint(3,10),b-6,6);plat(rint(34,40),b-6,6);plat(rint(19,24),b-6,5);
   for(let i=0;i<2;i++){const c=spot(1);if(c>0)stack(c,1,2,7)}
   break;
  case 'TOIT':
   for(let i=0;i<2;i++){const c=spot(1);if(c>0)stack(c,1,rint(5,6),6)}
   {const c=spot(3);if(c>0)stack(c,3,2,6)}
   {const c=spot(2);if(c>0)stack(c,2,3,3)}
   {const c=spot(2);if(c>0)stack(c,2,1,6)}
   break;
 }
 return L;
}
function floorRows(f){return[f*12+1,(f+1)*12]}
function applyFloorNow(f){
 const L=genFloor(f,floorTheme[f]),[r0,r1]=floorRows(f);
 for(let r=r0;r<=r1;r++)for(let c=1;c<=47;c++){const i=ix(c,r),t=L.get(i)||0;gT[i]=gO[i]=t;gHP[i]=t?MAT[t].hp:0;gR[i]=0}
}
function initArena(themes){
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const i=ix(c,r);if(c===0||r===0||c===COLS-1||r===ROWS-1){gT[i]=gO[i]=1;gHP[i]=1e9}else{gT[i]=gO[i]=0;gHP[i]=0}gR[i]=0}
 floorTheme=themes&&themes.length===4?themes.slice():TKEYS.slice().sort(()=>Math.random()-.5).slice(0,4);
 for(let f=0;f<4;f++)applyFloorNow(f);
 allDirty=true;bgDirty=true;
}
// ouvertures dans une dalle (trous ou passerelles traversables)
function gaps(row){
 const out=[];let s=-1;
 for(let c=1;c<=48;c++){const t=c<=47?tAt(c,row):1;const pass=t===0||t===8;
  if(pass&&s<0)s=c;
  if(!pass&&s>=0){if(c-s>=2)out.push({x:(s+c)/2*CELL,w:c-s,plat:tAt(s,row)===8});s=-1}}
 return out;
}
function gapsUp(row){
 return gaps(row).filter(g=>{const c0=Math.floor(g.x/CELL);if(tAt(c0,row+12)===0)return false;for(let r=row+1;r<=row+7;r++)for(const c of [c0-1,c0,c0+1]){if(c<1||c>47)continue;if(solidCR(c,r))return false}return true});
}
function groundBelow(x,y){const c=Math.floor(x/CELL);for(let r=Math.max(0,Math.floor(y/CELL));r<ROWS;r++){if(tAt(c,r)!==0)return r*CELL}return H-CELL}

// ----- destruction -----
function damageCell(c,r,amt,o={}){
 if(c<1||r<1||c>=COLS-1||r>=ROWS-1)return false;
 const i=ix(c,r),t=gT[i];if(t<2||hardT(t))return false;
 gHP[i]-=amt;dirty.add(i);
 if(gHP[i]<=0){breakCell(c,r,o);return true}
 return false;
}
function breakCell(c,r,o={}){
 const i=ix(c,r),t=gT[i];if(t<2||hardT(t))return;
 gT[i]=0;gHP[i]=0;dirty.add(i);if(!o.quiet)RUN.blocks++;
 if(gO[i])gR[i]=o.regen??(isSlabRow(r)?rnd(260,480):rnd(600,1100));
 const m=MAT[t],x=c*CELL+10,y=r*CELL+10;
 FX.breakCell(x,y,t,o.vx||0,o.vy||0,o.quiet);
 if(m.boom&&!o.quiet)queueBoom(x,y,78,72,o.owner||null,rint(3,9));
}
function envHit(x,y,r,amt,dir,owner){
 let any=false;
 const c0=Math.floor((x-r)/CELL),c1=Math.floor((x+r)/CELL),r0=Math.floor((y-r)/CELL),r1=Math.floor((y+r)/CELL);
 for(let rr=r0;rr<=r1;rr++)for(let c=c0;c<=c1;c++){
  const t=tAt(c,rr);if(t<2||hardT(t))continue;
  const nx=clamp(x,c*CELL,c*CELL+CELL),ny=clamp(y,rr*CELL,rr*CELL+CELL);
  if((nx-x)**2+(ny-y)**2>r*r)continue;
  any=true;damageCell(c,rr,amt,{vx:dir*3,vy:-1.5,owner});
  FX.sparks(nx,ny,3,'#ffe9b0',4,null,0,10,1.5);
 }
 if(any){sfx('crunch',.45);FX.dust(x,y,2,1.5,'#9a948a',6)}
 return any;
}
function cellOccupied(c,r){
 const x0=c*CELL,y0=r*CELL,x1=x0+CELL,y1=y0+CELL;
 for(const f of fighters){
  if(!f.present)continue;
  if(f.mode==='rag'){for(const p of f.rag)if(p.x>x0-5&&p.x<x1+5&&p.y>y0-5&&p.y<y1+5)return true}
  else if(f.x+9>x0&&f.x-9<x1&&f.y>y0&&f.y-66<y1)return true;
 }
 return false;
}

// ----- blocs qui tombent (bois / barils sans support) -----
const falling=[];
function looseCheck(){
 for(let r=ROWS-2;r>=1;r--){if(isSlabRow(r))continue;
  for(let c=1;c<COLS-1;c++){const i=ix(c,r),t=gT[i];if(t!==5&&t!==7)continue;
   if(gT[i+COLS]===0){gT[i]=0;gHP[i]=0;dirty.add(i);gR[i]=gO[i]?rnd(600,1000):0;falling.push({x:c*CELL,y:r*CELL,vy:0,t,hit:[]})}}}
}
function fallStep(k){
 for(let j=falling.length-1;j>=0;j--){
  const b=falling[j];b.vy=Math.min(b.vy+G*k,16);b.y+=b.vy*k;
  const c=Math.floor((b.x+10)/CELL),r=Math.floor((b.y+20)/CELL);
  if(b.vy>4)for(const f of fighters){if(!f.present||b.hit.includes(f)||f.inv>0)continue;
   if(f.hurt(b.x+10,b.y+10,12)){b.hit.push(f);applyHit(f,null,{d:4,a:-70,b:5,g:.6,s:18},sgn(f.cx()-b.x-10),b.x+10,b.y+16)}}
  const t=tAt(c,r);
  if((t!==0)||b.y>H){
   falling.splice(j,1);
   const x=b.x+10,y=b.y+12;
   if(b.t===7)explode(x,y,80,74,null);
   else{FX.breakCell(x,y,b.t,0,-2,false);if(b.vy>9&&t>1)damageCell(c,r,b.vy*2.5,{vy:2})}
  }
 }
}

// ----- explosions -----
const boomQ=[];
function queueBoom(x,y,R,P,owner,delay){boomQ.push({x,y,R,P,owner,t:delay})}
function explode(x,y,R,P,owner){
 const c0=Math.floor((x-R)/CELL),c1=Math.floor((x+R)/CELL),r0=Math.floor((y-R)/CELL),r1=Math.floor((y+R)/CELL);
 for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const t=tAt(c,r);if(t<2||hardT(t))continue;
  const cx=c*CELL+10,cy=r*CELL+10,d=Math.hypot(cx-x,cy-y);if(d>R)continue;
  damageCell(c,r,P*1.7*(1-d/R)+6,{vx:(cx-x)/(d||1)*6,vy:(cy-y)/(d||1)*6-2,owner})}
 for(const f of fighters){
  if(!f.present||f===owner||f.inv>0||(f.ko&&f.mode==='rag')||!foe(owner,f))continue;
  const fx=f.cx(),fy=f.cy(),d=Math.hypot(fx-x,fy-y);if(d>R+14)continue;
  const fall=1-d/(R+14),dx=fx-x,dy=fy-y-18;
  const ang=Math.atan2(dy,Math.abs(dx)||1)/D2R;
  applyHit(f,owner,{d:P*0.13*fall+2,a:ang,b:P*0.1*fall+6,g:1.4,s:30,launch:1,fx:'fire',noFx:1},sgn(dx)||1,fx,fy);
  f.heat+=4;
 }
 if(monster.alive()&&monster!==owner){const d=Math.hypot(monster.x-x,monster.y-85-y);if(d<R+50)monster.takeHit(P*0.14*(1-d/(R+50))+2,owner,x,y,sgn(monster.x-x)||1)}
 FX.boom(x,y,R);
}

// ----- régénération & mutations d'étage -----
function regenStep(k){
 for(let i=COLS;i<NC-COLS;i++){
  if(gT[i]!==0||gO[i]===0)continue;
  gR[i]-=k;if(gR[i]>0)continue;
  const c=i%COLS,r=(i/COLS)|0;
  if(cellOccupied(c,r)){gR[i]=25;continue}
  gT[i]=gO[i];gHP[i]=MAT[gT[i]].hp;dirty.add(i);FX.materialize(c,r,THEMES[floorTheme[floorOf(r*CELL+5)]].acc);
 }
}
const mutQ=[];
function mutateFloor(f,quietBanner,newTheme){
 let key=floorTheme[f];
 if(newTheme){const used=floorTheme.filter((_,i)=>i!==f);const opts=TKEYS.filter(k=>!used.includes(k)&&k!==floorTheme[f]);key=pick(opts.length?opts:TKEYS);floorTheme[f]=key;bgDirty=true;allDirty=true}
 const L=genFloor(f,key);
 const [r0,r1]=floorRows(f),sc=Math.random()<.5?1:47;
 for(let r=r0;r<=r1;r++)for(let c=1;c<=47;c++){
  const i=ix(c,r),nt=L.get(i)||0;if(nt===gO[i]&&gT[i]===nt)continue;
  gO[i]=nt;mutQ.push({i,t:Math.abs(c-sc)*1.7+rnd(8)+(r-r0)*0.6});
 }
 if(!quietBanner)banner('ÉTAGE '+(4-f)+' — '+THEMES[key].name,THEMES[key].rule,THEMES[key].acc);
}
function mutStep(k){
 for(let j=mutQ.length-1;j>=0;j--){
  const m=mutQ[j];m.t-=k;if(m.t>0)continue;mutQ.splice(j,1);
  const i=m.i,c=i%COLS,r=(i/COLS)|0,cur=gT[i],nt=gO[i];
  if(cur===nt||cur===10)continue;
  if(r===ROWS-1||hardT(cur)||hardT(nt)){gT[i]=nt;gHP[i]=nt?MAT[nt].hp:0;gR[i]=0;dirty.add(i);FX.materialize(c,r,THEMES[floorTheme[floorOf(r*CELL+5)]].acc);continue}
  if(cur!==0)breakCell(c,r,{quiet:true,regen:rnd(10,40)});
  if(nt!==0)gR[i]=rnd(8,40);
 }
}
