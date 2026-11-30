// ================= COMMANDES : tactile (joystick + boutons), clavier, manette =================
const KEYMAP={KeyJ:'atk',KeyX:'atk',KeyK:'hvy',KeyC:'hvy',KeyL:'spc',KeyV:'spc',Space:'jmp',KeyZ:'jmp',KeyU:'grd',ShiftLeft:'grd',ShiftRight:'grd',KeyI:'sup',KeyB:'sup'};
const KEYDIR={ArrowLeft:'l',KeyA:'l',KeyQ:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
const Input={
 x:0,y:0,btn:{atk:0,hvy:0,spc:0,jmp:0,grd:0,sup:0},buf:[],tech:false,techT:0,
 T:{x:0,y:0,b:{}},K:{b:{},l:0,r:0,u:0,d:0},P:{x:0,y:0,b:{},prev:{},start:0},
 poll(){
  let x=this.T.x,y=this.T.y;
  const kx=(this.K.r?1:0)-(this.K.l?1:0),ky=(this.K.d?1:0)-(this.K.u?1:0);if(kx||ky){x=kx;y=ky}
  this.pollPad();if(Math.abs(this.P.x)>.3||Math.abs(this.P.y)>.3){x=this.P.x;y=this.P.y}
  this.x=x;this.y=y;
  for(const b in this.btn)this.btn[b]=(this.T.b[b]||this.K.b[b]||this.P.b[b])?1:0;
  const now=performance.now();
  if(this.buf.length)this.buf=this.buf.filter(e=>now-e.t<170);
  if(this.tech&&now-this.techT>280)this.tech=false;
 },
 press(b){const now=performance.now();this.buf.push({b,t:now});if(b==='jmp'||b==='atk'||b==='hvy'){this.tech=true;this.techT=now}},
 take(b){const i=this.buf.findIndex(e=>e.b===b);if(i<0)return false;this.buf.splice(i,1);return true},
 peek(b){return this.buf.some(e=>e.b===b)},
 first(list){const e=this.buf.find(e=>list.includes(e.b));return e?e.b:null},
 clear(){this.buf.length=0;this.tech=false;for(const b in this.T.b)this.T.b[b]=0;for(const b in this.K.b)this.K.b[b]=0;this.T.x=this.T.y=0;
  document.querySelectorAll('#pad .cb.on').forEach(e=>e.classList.remove('on'))},
 pollPad(){
  const gs=navigator.getGamepads?navigator.getGamepads():null;let g=null;if(gs)for(const p of gs)if(p&&p.connected){g=p;break}
  const P=this.P;if(!g){P.x=P.y=0;P.b={};return}
  const bt=i=>!!(g.buttons[i]&&g.buttons[i].pressed);
  let x=g.axes[0]||0,y=g.axes[1]||0;
  if(bt(14))x=-1;if(bt(15))x=1;if(bt(12))y=-1;if(bt(13))y=1;
  P.x=Math.abs(x)>.2?x:0;P.y=Math.abs(y)>.2?y:0;
  P.b={jmp:bt(0),spc:bt(1),atk:bt(2),hvy:bt(3),grd:bt(4)||bt(5)||bt(6),sup:bt(7)};
  for(const b in P.b){if(P.b[b]&&!P.prev[b])this.press(b);P.prev[b]=P.b[b]}
  const st=bt(9);if(st&&!P.start)UI.back();P.start=st;
 },
 init(){
  // joystick flottant
  const zone=$('joyZone'),joy=$('joy'),knob=$('joyKnob');let id=null,cx=0,cy=0;
  const R=()=>48*SAVE.settings.ctlSize;
  const move=e=>{let dx=e.clientX-cx,dy=e.clientY-cy,d=Math.hypot(dx,dy),r=R();
   if(d>r*1.5){const k=1-r*1.5/d;cx+=dx*k;cy+=dy*k;const z=zone.getBoundingClientRect();joy.style.left=(cx-z.left)+'px';joy.style.top=(cy-z.top)+'px';dx=e.clientX-cx;dy=e.clientY-cy;d=Math.hypot(dx,dy)}
   const m=Math.min(d,r),a=Math.atan2(dy,dx);knob.style.transform=`translate(${Math.cos(a)*m}px,${Math.sin(a)*m}px)`;
   this.T.x=clamp(dx/r,-1,1);this.T.y=clamp(dy/r,-1,1);
   if(Math.abs(this.T.x)<.22)this.T.x=0;if(Math.abs(this.T.y)<.22)this.T.y=0};
  const end=e=>{if(e.pointerId!==id)return;id=null;this.T.x=this.T.y=0;knob.style.transform='';joy.classList.remove('on');joy.style.left='';joy.style.top=''};
  zone.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{zone.setPointerCapture(id)}catch(_){}
   const z=zone.getBoundingClientRect();cx=e.clientX;cy=e.clientY;joy.style.left=(cx-z.left)+'px';joy.style.top=(cy-z.top)+'px';joy.classList.add('on');move(e)});
  zone.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e)});
  zone.addEventListener('pointerup',end);zone.addEventListener('pointercancel',end);
  // boutons
  for(const el of document.querySelectorAll('#pad .cb')){
   const b=el.dataset.b;let pid=null;
   el.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;try{el.setPointerCapture(pid)}catch(_){}this.T.b[b]=1;this.press(b);el.classList.add('on')});
   const up=e=>{if(e.pointerId!==pid)return;pid=null;this.T.b[b]=0;el.classList.remove('on')};
   el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up);
   el.addEventListener('contextmenu',e=>e.preventDefault());
  }
  $('controls').addEventListener('contextmenu',e=>e.preventDefault());
  // clavier
  window.addEventListener('keydown',e=>{
   if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
   if(e.code==='Escape'||e.code==='KeyP'){e.preventDefault();UI.back();return}
   const playing=Match.isPlayer()&&!Game.paused;
   const d=KEYDIR[e.code],b=KEYMAP[e.code];
   if(playing&&(d||b))e.preventDefault();
   if(d)this.K[d]=1;
   if(b&&!e.repeat){this.K.b[b]=1;this.press(b)}
  });
  window.addEventListener('keyup',e=>{const d=KEYDIR[e.code],b=KEYMAP[e.code];if(d)this.K[d]=0;if(b)this.K.b[b]=0});
  window.addEventListener('blur',()=>{this.K={b:{},l:0,r:0,u:0,d:0}});
 },
};
