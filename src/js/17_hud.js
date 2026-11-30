// ================= HUD EN PARTIE (DOM) =================
const TOUCH=(()=>{try{return matchMedia('(pointer: coarse)').matches||'ontouchstart' in window}catch(e){return false}})();
const HUD={
 cards:[],pcard:null,lastCount:null,comboN:0,hurtT:0,
 init(){
  $('hudPause').onclick=()=>{sfx('ui');UI.pause(true)};
  // barre du bac à sable
  $('bMenu').onclick=()=>{sfx('ui');UI.pause(true)};
  $('bPause').onclick=()=>{Game.paused=!Game.paused;this.dock()};
  const SP=[1,2,0.5];let si=0;
  $('bSpeed').onclick=()=>{si=(si+1)%3;speedMul=SP[si];this.dock()};
  $('bCam').onclick=()=>{setCam(camMode==='auto'?'all':'auto')};
 },
 dock(){
  const bp=$('bPause');bp.setAttribute('aria-pressed',Game.paused);bp.querySelector('span').textContent=Game.paused?'Lecture':'Pause';
  bp.querySelector('svg').innerHTML=Game.paused?'<path d="M7 5l12 7-12 7z"/>':'<path d="M8 5v14M16 5v14"/>';
  const bs=$('bSpeed');bs.querySelector('span').textContent='×'+String(speedMul).replace('.',',');bs.setAttribute('aria-pressed',speedMul!==1);
  this.camLabel();
 },
 camLabel(){const b=$('bCam');if(!b)return;const lab={auto:'Auto',all:'Large',manual:'Libre',follow:cam.follow?cam.follow.name:'Suivi',player:'Joueur'}[camMode]||'Auto';b.querySelector('span').textContent=lab;b.setAttribute('aria-pressed',camMode!=='auto')},
 build(){
  const m=Game.mode,hud=$('hud'),pm=PLAYER_MODES.includes(m);
  hud.hidden=m==='attract';hud.dataset.mode=m;
  $('dock').hidden=m!=='sandbox';if(m==='sandbox')this.dock();
  $('controls').hidden=!(pm&&TOUCH);
  $('kbHint').hidden=!(pm&&!TOUCH);
  this.cards=[];this.pcard=null;
  const p=Match.player;
  // carte du joueur
  if(p){
   $('pcard').hidden=false;
   $('pcard').innerHTML=`<canvas width="88" height="88"></canvas><div class="pc-body"><div class="pc-name"><b>${esc(p.name)}</b><span class="pc-stock"></span></div><div class="bar hp"><i></i><em></em></div><div class="bar en"><i></i><u></u></div></div>`;
   drawAvatar($('pcard').querySelector('canvas'),p.key,p.col,'stance',{scale:1.05,y:.95});
   this.pcard={f:p,el:$('pcard'),hp:$('pcard').querySelector('.hp i'),hpGhost:$('pcard').querySelector('.hp em'),en:$('pcard').querySelector('.en i'),stock:$('pcard').querySelector('.pc-stock'),k:''};
   this.pcard.el.style.setProperty('--c',p.col);
  }else{$('pcard').hidden=true;$('pcard').innerHTML=''}
  // adversaires / combattants
  const list=fighters.filter(f=>!f.pl&&!f.guest);
  const box=$('ocards');box.className=p?'ocards':'ocards roster';
  box.innerHTML=list.map((f,i)=>`<div class="oc" style="--c:${f.col}" data-i="${i}"><i class="dot"></i><b>${esc(f.name)}</b><span class="ko"></span><div class="bar hp sm"><i></i></div></div>`).join('');
  const els=box.querySelectorAll('.oc');
  list.forEach((f,i)=>this.cards.push({f,el:els[i],hp:els[i].querySelector('.hp i'),ko:els[i].querySelector('.ko'),k:''}));
  if(m==='bet'&&Match.cfg.bet){const c=this.cards[Match.cfg.bet.idx];if(c)c.el.classList.add('bet')}
  $('hudSub').textContent='';$('hudTimer').textContent='';
  $('hudCombo').className='';this.comboN=0;
  this.applyControls();
  requestAnimationFrame(()=>{const r=$('hudTop').getBoundingClientRect();uiTop=m==='attract'?10:Math.round(r.bottom+8)});
  hudDirty=true;
 },
 applyControls(){
  const S=SAVE.settings,c=$('controls');
  c.style.setProperty('--cs',S.ctlSize);c.style.setProperty('--co',S.ctlOpacity);c.classList.toggle('lefty',!!S.lefty);
 },
 hpOf(f){if(!f.present)return 0;if(f.koOut)return 0;return clamp(1-f.hits/f.maxHits,0,1)},
 update(){
  hudDirty=false;
  if(Game.mode==='attract')return;
  const pc=this.pcard;
  if(pc){const f=pc.f,hp=this.hpOf(f),en=f.energy/100;
   pc.hp.style.transform=`scaleX(${hp})`;pc.hp.parentNode.dataset.lvl=hp<.25?'low':hp<.5?'mid':'ok';
   pc.en.style.transform=`scaleX(${en})`;pc.el.classList.toggle('full',en>=1);
   const rule=Match.cfg.rule;let st='';
   if(Number.isFinite(f.stocks))st='<span class="lives">'+'<i></i>'.repeat(Math.max(0,f.stocks))+'</span>';
   else if(rule==='kos')st=`<span class="k" title="K.O. infligés">${f.kos}<small>/${Match.cfg.kos}</small></span>`;
   else if(Game.mode==='training')st=`<span class="k">${Math.round(f.st.dmg)}<small> dmg</small></span>`;
   if(f.koOut||!f.present){const rem=f.present?Math.max(0,RULES.koDown-f.downT)+RULES.respawn:f.respawnT;if(Number.isFinite(rem)&&!f.out)st+=`<span class="resp">retour ${Math.max(1,Math.ceil(rem/60))} s</span>`}
   if(st!==pc.k){pc.k=st;pc.stock.innerHTML=st}
   // boutons tactiles : super prêt, spécial en recharge
   $('cbU').classList.toggle('ready',f.energy>=100);
   const sp=INFO[f.key].sp.n;$('cbS').classList.toggle('cd',(f.cd[sp]||0)>0);
   $('cbS').style.setProperty('--en',(f.energy/100).toFixed(3));
   // combo
   const cn=f.combo>=2&&f.comboT>0?f.combo:0;
   if(cn!==this.comboN){this.comboN=cn;const el=$('hudCombo');if(cn){el.innerHTML=`<b>${cn}</b><span>COUPS</span>`;el.className='on';el.style.setProperty('--c',f.col);el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}else el.className=''}
  }
  for(const c of this.cards){const f=c.f,hp=this.hpOf(f);
   c.hp.style.transform=`scaleX(${hp})`;
   let k;if(f.out)k='ÉLIMINÉ';else if(f.koOut||!f.present){const rem=f.present?Math.max(0,RULES.koDown-f.downT)+RULES.respawn:f.respawnT;k=Number.isFinite(rem)?'K.O. '+Math.max(1,Math.ceil(rem/60/speedMul))+'s':'—'}
   else k=Number.isFinite(f.stocks)?'♥'.repeat(Math.max(0,f.stocks)):String(f.kos);
   if(k!==c.k){c.k=k;c.ko.textContent=k;c.el.classList.toggle('out',!!(f.out||f.koOut||!f.present))}}
  // minuteur / vague
  const tl=Match.timeLeft(),T=$('hudTimer'),S=$('hudSub');
  if(Match.sv){T.textContent='VAGUE '+Match.sv.wave;S.textContent=Match.sv.score.toLocaleString('fr-FR')+' pts'}
  else if(tl!==null){const s=Math.ceil(tl/60);T.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');T.classList.toggle('warn',s<=10&&Match.state==='play')}
  else if(Game.mode==='training'){T.textContent='∞';S.textContent='combo max '+(Match.player?Match.player.st.maxCombo:0)}
  else if(Game.mode==='sandbox'){T.textContent='';S.textContent=''}
  if(Match.cfg&&Match.cfg.rule==='kos'&&!Match.sv&&Game.mode!=='training')S.textContent='premier à '+Match.cfg.kos+' K.O.';
  if(Match.cfg&&Match.cfg.title&&Match.state==='intro')S.textContent=Match.cfg.title;
 },
 count(t){
  const el=$('hudCount');
  if(t<0){if(this.lastCount!==null){el.className='';this.lastCount=null}return}
  const n=t>40?Math.ceil((t-40)/((60*2.7-40)/3)):0,txt=n>0?String(n):'BASTON !';
  if(txt!==this.lastCount){this.lastCount=txt;el.textContent=txt;el.className='';void el.offsetWidth;el.className='on'+(n?'':' go');sfx(n?'count':'go',n?.8:1)}
 },
 hurt(){const el=$('hurtFx');el.classList.remove('on');void el.offsetWidth;el.classList.add('on')},
};
