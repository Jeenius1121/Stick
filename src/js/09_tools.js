// ================= BAC À SABLE : OUTILS DU DOIGT, GESTES ET PANNEAU =================
const TOOL_IC={
 cam:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
 suivre:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 boom:'<path d="M12 2l2 5 5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2z"/>',
 foudre:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 baril:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M6 9h12M6 15h12"/>',
 lancer:'<circle cx="7" cy="17" r="3"/><path d="M9.5 15C12 9 16 6 20 5M16 3l4 2-2 4"/>',
 mur:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 12h18M10 5v7M15 12v7M7 12v7"/>',
 energie:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
};
const TOOLS=[
 {id:'cam',n:'Caméra',d:'Glissez pour déplacer la caméra, pincez pour zoomer. Toucher l\'écran ne fait rien.'},
 {id:'suivre',n:'Suivre',d:'Touchez un stickman (ou le monstre) : la caméra le suit.'},
 {id:'boom',n:'Explosion',d:'Touchez l\'arène pour tout faire sauter.'},
 {id:'foudre',n:'Foudre',d:'Touchez un étage pour y faire tomber un éclair.'},
 {id:'baril',n:'Baril',d:'Touchez pour lâcher un baril explosif.'},
 {id:'lancer',n:'Lancer',d:'Attrapez un stickman du doigt et lancez-le contre les murs.'},
 {id:'mur',n:'Mur',d:'Glissez le doigt pour construire des murs de briques.'},
 {id:'energie',n:'Énergie',d:'Touchez un stickman : énergie au maximum, prêt pour une super attaque.'},
];
let tool='cam';
const chip=$('toolchip'),chipTxt=$('toolchipTxt'),chipX=$('toolchipX');
function setTool(id){
 tool=id;const t=TOOLS.find(t=>t.id===id);
 for(const b of document.querySelectorAll('#tools button'))b.setAttribute('aria-pressed',b.dataset.t===id);
 $('toolDesc').textContent=t.d;
 if(id==='cam'){chip.classList.remove('on');chip.classList.add('hide')}
 else{chipTxt.innerHTML=`<svg viewBox="0 0 24 24">${TOOL_IC[id]}</svg>${t.n} · ${t.d.split(/[.:]/)[0].replace('Touchez','touchez').replace('Glissez','glissez').replace('Attrapez','attrapez')}`;chip.classList.add('on');chip.classList.remove('hide')}
}
chipX.onclick=()=>setTool('cam');


// ----- gestes -----
const ptrs=new Map();let gest=null;
const toWorld=(px,py)=>({x:(px-vw/2)/cam.z+cam.x,y:(py-vh/2)/cam.z+cam.y});
const inArena=w=>w.x>CELL&&w.x<W-CELL&&w.y>CELL&&w.y<H-CELL;
function pickAt(w,withMonster){
 const R=Math.max(34,30/cam.z);let best=null,bd=R;
 for(const f of fighters){if(!f.present||f.hidden)continue;for(const p of f.J){const d=Math.hypot(p.x-w.x,p.y-w.y);if(d<bd){bd=d;best=f}}}
 if(withMonster&&monster.alive()&&Math.abs(w.x-monster.x)<40&&w.y>monster.y-190&&w.y<monster.y+10&&!best)best=monster;
 return best;
}
function localPt(e){const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function grabFinger(f,w){
 if(f.pinBy){const a=f.pinBy;if(a.grabbed===f)a.grabbed=null;if(a.rushT===f)a.rushT=null;f.pinBy=null}
 f.releaseHeld();if(f.mode!=='rag')f.toRag(0,0,0);f.fingerPin={x:w.x,y:w.y};f.heat+=3;
 FX.ring(w.x,w.y,4,34,'#ffffff',10,2);sfx('swish',.6);
}
function throwFinger(g){
 const f=g.held;if(!f||!f.fingerPin){return}
 const tr=g.trail;let vx=0,vy=0;
 if(tr.length>=2){const a=tr[0],b=tr[tr.length-1],dt=Math.max(16,b.t-a.t)/16.667;vx=(b.x-a.x)/dt;vy=(b.y-a.y)/dt}
 const sp=Math.hypot(vx,vy),m=sp>22?22/sp:1;vx*=m;vy*=m;
 f.fingerPin=null;for(const p of f.rag){p.vx=vx;p.vy=vy}f.ragPow=Math.hypot(vx,vy);f.ragT=0;f.still=0;f.heat+=5;
 if(f.ragPow>8){FX.text(f.cx(),f.cy()-40,'LANCÉ !','#ffffff',20,45);FX.lines(f.cx(),f.cy(),8,'#ffffff',f.ragPow);sfx('swish');SAVE.stats.throws++;Save.dirty()}
}
let lastPaint=-1;
function paintWall(w){
 const c=Math.floor(w.x/CELL),r=Math.floor(w.y/CELL),i=ix(c,r);if(i===lastPaint)return;lastPaint=i;
 if(c<1||c>47||r<1||r>47||gT[i]!==0||cellOccupied(c,r))return;
 gT[i]=3;gHP[i]=MAT[3].hp;gR[i]=0;dirty.add(i);FX.materialize(c,r,'#ff9a6b');sfx('crunch',.25);
}
function tapAction(w){
 if(!inArena(w))return;
 switch(tool){
  case 'suivre':{const f=pickAt(w,true);if(f){setCam('follow',f);FX.ring(f.cx(),f.cy(),6,50,f.col,14,3)}break}
  case 'boom':explode(w.x,w.y,72,70,null);FX.text(w.x,w.y-30,'BOUM !','#ffcf6b',26,50);break;
  case 'foudre':{const fl=floorOf(w.y);if(fl!==closedF)stormStrike(w.x,fl);break}
  case 'baril':{const c=Math.floor(w.x/CELL),r=Math.floor(w.y/CELL);if(tAt(c,r)===0){falling.push({x:c*CELL,y:r*CELL,vy:0,t:7,hit:[]});FX.glow(c*CELL+10,r*CELL+10,40,'#ff5b4a',8)}break}
  case 'energie':{const f=pickAt(w,false);if(f){f.energy=100;FX.ring(f.cx(),f.cy(),6,80,f.col,18,5);FX.glow(f.cx(),f.cy(),180,f.col,18);FX.text(f.cx(),f.cy()-60,'ÉNERGIE MAX !',f.col,18,60);sfx('super',.6)}break}
  case 'lancer':{const f=pickAt(w,false);if(f&&f.mode==='norm'){f.toRag(rnd(-3,3),-10,0.12);f.ragPow=6;f.heat+=3;sfx('swish')}break}
 }
}
cv.addEventListener('pointerdown',e=>{
 if(!Game.gestures)return;
 try{cv.setPointerCapture(e.pointerId)}catch(_){}
 const p=localPt(e);ptrs.set(e.pointerId,p);
 if(ptrs.size===2){
  if(gest&&gest.mode==='hold')throwFinger(gest);
  const [a,b]=[...ptrs.values()];gest={mode:'pinch',d0:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),z0:cam.z,m0:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},c0:{x:cam.x,y:cam.y}};
  if(camMode==='auto'||camMode==='all')setCam('manual');return}
 if(ptrs.size>2)return;
 gest={mode:'none',sx:p.x,sy:p.y,lx:p.x,ly:p.y,moved:false,t0:performance.now(),trail:[]};
 const w=toWorld(p.x,p.y);
 if(tool==='lancer'){const f=pickAt(w,false);if(f){grabFinger(f,w);gest.mode='hold';gest.held=f;gest.trail.push({x:w.x,y:w.y,t:performance.now()})}}
 else if(tool==='mur'){gest.mode='paint';lastPaint=-1;paintWall(w)}
});
cv.addEventListener('pointermove',e=>{
 if(!ptrs.has(e.pointerId)||!gest)return;
 const p=localPt(e);ptrs.set(e.pointerId,p);
 if(gest.mode==='pinch'){if(ptrs.size<2)return;const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),m={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
  const fit=fitZ(),nz=clamp(gest.z0*d/gest.d0,fit*0.9,fit*4.5);
  const wx=(gest.m0.x-vw/2)/gest.z0+gest.c0.x,wy=(gest.m0.y-vh/2)/gest.z0+gest.c0.y;
  cam.z=nz;if(camMode==='follow')cam.fz=nz;else{cam.x=wx-(m.x-vw/2)/nz;cam.y=wy-(m.y-vh/2)/nz}clampCam();return}
 if(gest.mode==='done')return;
 const dx=p.x-gest.lx,dy=p.y-gest.ly;gest.lx=p.x;gest.ly=p.y;
 if(!gest.moved&&Math.hypot(p.x-gest.sx,p.y-gest.sy)>8)gest.moved=true;
 const w=toWorld(p.x,p.y);
 if(gest.mode==='hold'){const f=gest.held;if(!f.present||!f.fingerPin){gest.mode='done';return}
  f.fingerPin.x=clamp(w.x,CELL+4,W-CELL-4);f.fingerPin.y=clamp(w.y,CELL+4,H-CELL-4);
  gest.trail.push({x:w.x,y:w.y,t:performance.now()});if(gest.trail.length>5)gest.trail.shift();return}
 if(gest.mode==='paint'){const n=Math.ceil(Math.hypot(dx,dy)/cam.z/8)||1;for(let i=1;i<=n;i++)paintWall(toWorld(p.x-dx*(1-i/n),p.y-dy*(1-i/n)));return}
 if(gest.moved){if(gest.mode==='none'){gest.mode='pan';if(camMode!=='manual')setCam('manual')}cam.x-=dx/cam.z;cam.y-=dy/cam.z;clampCam()}
});
function endPtr(e){
 if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId);ptrs.delete(e.pointerId);
 if(!gest)return;
 if(gest.mode==='pinch'){gest=ptrs.size?{mode:'done'}:null;return}
 if(gest.mode==='hold')throwFinger(gest);
 else if(gest.mode==='none'&&!gest.moved&&performance.now()-gest.t0<450)tapAction(toWorld(p.x,p.y));
 if(ptrs.size===0)gest=null;
}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
cv.addEventListener('wheel',e=>{
 e.preventDefault();if(!Game.gestures&&camMode!=='player')return;
 if(camMode==='player'){SAVE.settings.zoom=clamp(SAVE.settings.zoom*Math.exp(-e.deltaY*0.001),.6,1.8);return}const p=localPt(e),fit=fitZ(),w=toWorld(p.x,p.y);
 const nz=clamp(cam.z*Math.exp(-e.deltaY*0.0015),fit*0.9,fit*4.5);
 if(camMode==='auto'||camMode==='all')setCam('manual');
 cam.z=nz;if(camMode==='follow')cam.fz=nz;else{cam.x=w.x-(p.x-vw/2)/nz;cam.y=w.y-(p.y-vh/2)/nz}clampCam();
},{passive:false});

// ----- menu des outils -----
const sheet=$('sheet');
$('tools').innerHTML=TOOLS.map(t=>`<button data-t="${t.id}" aria-pressed="${t.id==='cam'}"><svg viewBox="0 0 24 24">${TOOL_IC[t.id]}</svg><span>${t.n}</span></button>`).join('');
for(const b of document.querySelectorAll('#tools button'))b.onclick=()=>{setTool(b.dataset.t);closeSheet()};
function buildEvs(){
 const busy=evBusy();
 $('evNow').textContent=busy?'En cours : '+evActive.n.toLowerCase()+' · '+Math.ceil(evActive.rem()/60/speedMul)+' s':(evAuto?'Prochain événement automatique dans '+Math.max(1,Math.ceil(evT/60/speedMul))+' s':'Événements automatiques désactivés');
 $('aStop').disabled=!busy;$('aRand').disabled=busy;
 $('evs').innerHTML=EVENTS.filter(e=>Game.evAllowed(e)).map(e=>{const ok=!busy&&evOk(e);return `<button data-e="${e.id}" ${ok?'':'disabled'} style="--c:${e.c}"><i></i><span>${e.lab}</span></button>`}).join('');
 for(const b of document.querySelectorAll('#evs button'))b.onclick=()=>{const e=EVENTS.find(x=>x.id===b.dataset.e);if(e&&!evBusy()&&(!e.ok||e.ok())){runEvent(e);closeSheet()}};
}
let sheetIv=0;
function openSheet(){buildEvs();clearInterval(sheetIv);sheetIv=setInterval(()=>{if(!sheet.hidden)updEvUI(true)},500);$('aAuto').setAttribute('aria-pressed',evAuto);$('aAuto').querySelector('span').textContent=evAuto?'Événements : activés':'Événements : désactivés';sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add('open'));$('bTools').setAttribute('aria-expanded','true')}
function closeSheet(){clearInterval(sheetIv);sheet.classList.remove('open');$('bTools').setAttribute('aria-expanded','false');setTimeout(()=>{if(!sheet.classList.contains('open'))sheet.hidden=true},220)}
$('bTools').onclick=()=>sheet.hidden?openSheet():closeSheet();
$('sheetClose').onclick=closeSheet;$('sheetBg').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)closeSheet()});
function setAuto(v){evAuto=v;if(!v)cancelEvent();else if(!evActive)evT=Game.evGap||EV_GAP;$('aAuto').setAttribute('aria-pressed',v);$('aAuto').querySelector('span').textContent=v?'Événements : activés':'Événements : désactivés';updEvUI(true)}
$('aAuto').onclick=()=>setAuto(!evAuto);
$('aStop').onclick=()=>{cancelEvent();updEvUI(true)};
$('aRand').onclick=()=>{if(randomEvent())closeSheet()};
const bEv=$('bEvent');let evUiKey='';
bEv.onclick=()=>{auInit();randomEvent();updEvUI(true)};
function updEvUI(force){
 const busy=evBusy(),key=busy+'|'+evAuto+'|'+(busy?Math.ceil(evActive.rem()/60):0)+'|'+Math.ceil(evT/60);
 if(!force&&key===evUiKey)return;evUiKey=key;
 bEv.disabled=busy;bEv.querySelector('span').textContent=busy?'En cours…':'Événement';
 if(Game.mode!=='sandbox')return;
 if(!sheet.hidden)buildEvs();
}
$('aRemix').onclick=()=>{for(let f=0;f<4;f++)if(f!==closedF)setTimeout(()=>mutateFloor(f,true,true),f*350);banner('NOUVELLE ARÈNE','4 étages remixés','#ff5a3c');closeSheet()};
$('aReset').onclick=()=>{for(const f of fighters)f.kos=0;hudDirty=true;closeSheet()};
$('aView').onclick=()=>{setCam('all');closeSheet()};
setTool('cam');
setInterval(()=>{if(Game.mode==='sandbox')updEvUI(false)},250);
