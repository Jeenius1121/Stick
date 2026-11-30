// ================= INTERFACE : écrans, menus, fenêtres, notifications =================
const ICONS={
 back:'<path d="M15 5l-7 7 7 7"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',
 fist:'<path d="M7 11V7.5a1.5 1.5 0 013 0V11M10 10V6.5a1.5 1.5 0 013 0V10M13 10V7.5a1.5 1.5 0 013 0V11M16 10.5a1.5 1.5 0 013 0V14a6 6 0 01-6 6h-1a6 6 0 01-6-6v-2.5a1.5 1.5 0 013 0"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8M9.5 17h5"/>',
 wave:'<path d="M3 15c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 3 3M3 9c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M14.6 9.6c-.3-1-1.3-1.6-2.6-1.6-1.5 0-2.6.8-2.6 1.9 0 2.6 5.3 1.4 5.3 4.2 0 1.1-1.2 1.9-2.7 1.9-1.4 0-2.4-.6-2.7-1.7"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 play:'<path d="M7 5l12 7-12 7z"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0111 0M16 5.5a3 3 0 010 6M17 14a5 5 0 014 5"/>',
 user:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
 gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.6"/><path d="M12 2.5v2.8M12 18.7v2.8M4.6 4.6l2 2M17.4 17.4l2 2M2.5 12h2.8M18.7 12h2.8M4.6 19.4l2-2M17.4 6.6l2-2"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',pause:'<path d="M8 5v14M16 5v14"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',shield:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>',
 refresh:'<path d="M20 11a8 8 0 00-14.3-4.3L4 8.5M4 4v4.5h4.5M4 13a8 8 0 0014.3 4.3L20 15.5M20 20v-4.5h-4.5"/>',
 download:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.4"/>',
 pad:'<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15.5 11.5v.1M18 13.5v.1"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 palette:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 004-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/>',
 home:'<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5"/>',skull:'<path d="M12 3a8 8 0 00-8 8c0 3 1.5 4.6 3 5.5V20h10v-3.5c1.5-.9 3-2.5 3-5.5a8 8 0 00-8-8z"/><circle cx="9" cy="11.5" r="1.6"/><circle cx="15" cy="11.5" r="1.6"/>',
 crown:'<path d="M4 18h16M4.5 16L3 7l5 4 4-6 4 6 5-4-1.5 9z"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9.5 2.5h5"/>',
 book:'<path d="M5 4h13v16H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h11"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9a4 4 0 010 6M19.5 6.5a8 8 0 010 11"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 hand:'<path d="M8 13V5.5a1.5 1.5 0 013 0V12M11 11V4.5a1.5 1.5 0 013 0V11M14 11V6a1.5 1.5 0 013 0v7c0 4-2.5 7-6.5 7-2.5 0-4-1.5-5.5-3.5L3 13a1.5 1.5 0 012.3-1.9L8 13.5"/>',
 save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
 jump:'<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;
const fmt=n=>Math.round(n).toLocaleString('fr-FR');
const MOVE_N={jab:'Direct',jab2:'Direct',cross:'Cross',hook:'Crochet',uppercut:'Uppercut',frontkick:'Coup de pied avant',roundhouse:'Circulaire',spinkick:'Retourné',sweep:'Balayage',knee:'Genou',elbow:'Coude',palm:'Paume d’énergie',dashpunch:'Poing éclair',shoryu:'Dragon montant',tornado:'Tornade',groundslam:'Écrasement',airslam:'Plongeon écrasant',grab:'Prise',headbutt:'Coup de boule',backfist:'Revers',bodyblow:'Coup au corps',hammer:'Marteau',lowkick:'Low kick',sidekick:'Coup de pied latéral',lariat:'Lariat',shoulder:'Charge d’épaule',flyknee:'Genou volant',flashkick:'Flash kick',flurry:'Rafale',mill:'Moulinet',stomp:'Piétinement',haymaker:'Coup de massue',crescent:'Croissant',dropkick:'Dropkick',airkick:'Coup de pied aérien',airpunch:'Poing aérien',airspin:'Vrille',axe:'Hache',divekick:'Plongeon',bicycle:'Ciseaux',elbowdrop:'Coude plongeant',shuriken:'Shurikens',beam:'Rayon',lightning:'Foudre',teleport:'Téléportation',rush:'Déferlante',meteor:'Météore',chargeup:'Concentration',burst:'Burst',roll:'Roulade',backflip:'Salto arrière'};
const moveName=(n,k)=>n==='kiball'?({fire:'Boule de feu',elec:'Sphère électrique',ice:'Sphère de givre'}[ARCH[k].ball]||'Sphère de ki'):MOVE_N[n]||n;
const STAT_N=['Puissance','Vitesse','Défense','Technique'];
const THEME_KEYS=Object.keys(THEMES);
const POSE_CYCLE=['stance','jabH','kickH','upH','roundH','taunt','hookH','crossH','sideH'];

const UI={
 cur:null,params:null,stack:[],el:null,modalEl:null,modalCb:null,animT:0,
 init(){
  const root=$('screens');
  root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled||b.closest('.scr.leaving'))return;const a=this.act[b.dataset.act];if(a){a.call(this,b,e)}});
  root.addEventListener('input',e=>{const t=e.target;if(t.matches('input[type=range][data-set]')){SAVE.settings[t.dataset.set]=+t.value;applySettings();Save.dirty();const o=t.parentNode.querySelector('output');if(o)o.textContent=Math.round(t.value*100)+' %'}});
  $('modal').addEventListener('click',e=>{if(e.target.id==='modal'&&this.modalEl&&this.modalEl.dismiss!==false)this.closeModal();const b=e.target.closest('[data-mb]');if(b){const btn=this.modalEl.buttons[+b.dataset.mb];sfx('ui');const r=btn.fn?btn.fn():undefined;if(r!==false)this.closeModal()}});
  $('toasts').addEventListener('click',e=>{const b=e.target.closest('[data-ta]');if(b&&b._fn)b._fn()});
  document.addEventListener('click',e=>{if(e.target.closest('button'))auInit()},true);
  setInterval(()=>this.tickAnim(),900);
 },
 // ----- navigation -----
 go(name,params={}){
  if(params.reset)this.stack=[];else if(this.cur&&!params.replace&&this.cur!==name&&!['vs','results','boot'].includes(this.cur))this.stack.push([this.cur,this.params]);
  this.show(name,params);
 },
 show(name,params){
  const root=$('screens'),old=this.el;
  if(old){old.classList.add('leaving');old.classList.remove('on');setTimeout(()=>old.remove(),260)}
  this.cur=name;this.params=params;
  const el=document.createElement('section');el.className='scr s-'+name;el.innerHTML=this.S[name].call(this,params);
  root.appendChild(el);this.el=el;
  document.body.dataset.screen=name;document.body.classList.toggle('ingame',false);
  this.paint(el);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')));
  const after=this.after[name];if(after)after.call(this,el,params);
 },
 refresh(){if(!this.cur)return;const sc=this.el&&this.el.querySelector('.sb');const y=sc?sc.scrollTop:0;
  this.el.innerHTML=this.S[this.cur].call(this,this.params);this.paint(this.el);const sc2=this.el.querySelector('.sb');if(sc2)sc2.scrollTop=y;const after=this.after[this.cur];if(after)after.call(this,this.el,this.params)},
 inGame(){
  const old=this.el;if(old){old.classList.add('leaving');old.classList.remove('on');setTimeout(()=>old.remove(),260)}
  this.el=null;this.cur=null;this.params=null;this.stack=[];document.body.dataset.screen='';document.body.classList.add('ingame');
  if(Match.isPlayer())$('controls').hidden=!TOUCH;
 },
 back(){
  if(this.modalEl){if(this.modalEl.dismiss!==false)this.closeModal();return}
  if(!$('sheet').hidden){closeSheet();return}
  const c=this.cur;
  if(!c){if(Match.running&&Game.mode!=='attract'&&Match.state!=='over')this.pause(true);return}
  sfx('uiBack');
  if(c==='boot'||c==='vs')return;
  if(c==='pause'){this.pause(false);return}
  if(c==='results'){Game.toMenu();return}
  if(c==='menu'){if(Platform.native)this.modal({title:'Quitter le jeu ?',html:'<p>À bientôt dans la tour !</p>',buttons:[{t:'Annuler'},{t:'Quitter',cls:'danger',fn:()=>Platform.exit()}]});return}
  const prev=this.stack.pop();
  if(prev)this.show(prev[0],prev[1]);else this.show('menu',{});
 },
 pause(on){
  if(on){if(!Match.running||Game.mode==='attract'||this.cur==='pause')return;Game.paused=true;Input.clear();$('controls').hidden=true;this.go('pause',{replace:true})}
  else{Game.paused=false;HUD.dock();this.inGame()}
 },
 play(cfg){Match.start(cfg);this.inGame()},
 // ----- composants -----
 head(title,opt={}){return`<header class="sh"><button class="ib" data-act="back" aria-label="Retour">${ic('back')}</button><h2>${title}</h2>${opt.right??this.wallet()}</header>`},
 wallet(){return`<div class="wallet"><span class="lv">NIV.&nbsp;${SAVE.profile.level}</span><span class="coins">${ic('coin')}<b>${fmt(SAVE.profile.coins)}</b></span></div>`},
 refreshWallet(){document.querySelectorAll('.wallet').forEach(w=>w.outerHTML=this.wallet())},
 seg(name,opts,cur,act='seg'){return`<div class="seg" data-name="${name}">${opts.map(([v,l])=>`<button data-act="${act}" data-v="${v}" aria-pressed="${String(v)===String(cur)}">${l}</button>`).join('')}</div>`},
 tog(name,on,act='tog'){return`<button class="tg" data-act="${act}" data-name="${name}" aria-pressed="${!!on}" aria-label="${name}"><i></i></button>`},
 row(label,ctl,sub=''){return`<div class="row"><div class="rl"><b>${label}</b>${sub?`<small>${sub}</small>`:''}</div><div class="rc">${ctl}</div></div>`},
 av(k,col,pose='stance',cls='',w=120,h=132,dim=false){return`<canvas class="av ${cls}" width="${w}" height="${h}" data-av="${k}" data-col="${col||''}" data-pose="${pose}"${dim?' data-dim="1"':''}></canvas>`},
 paint(root){root.querySelectorAll('canvas[data-av]').forEach(c=>drawAvatar(c,c.dataset.av,c.dataset.col||null,c.dataset.pose||'stance',{dim:!!c.dataset.dim,face:+c.dataset.face||1}))},
 tickAnim(){if(!this.el)return;this.animT++;this.el.querySelectorAll('canvas[data-anim]').forEach(c=>{c.dataset.pose=POSE_CYCLE[this.animT%POSE_CYCLE.length];drawAvatar(c,c.dataset.av,c.dataset.col||null,c.dataset.pose,{scale:+c.dataset.scale||undefined})})},
 fpick(sel,act='pickF',showLocked=true){
  return`<div class="fpick">${ROSTER.map(k=>{const lock=!Prog.isUnlocked(k);if(lock&&!showLocked)return'';const col=Prog.skinColor(k);
   return`<button class="fcard${k===sel?' sel':''}${lock?' locked':''}" data-act="${act}" data-k="${k}" style="--c:${lock?'#3a4050':col}">${this.av(k,col,k===sel?'taunt':'stance','',96,104,lock)}<b>${ARCH[k].name}</b>${lock?`<span class="lk">${ic('lock')}Niv.&nbsp;${INFO[k].unlock.lvl}</span>`:''}</button>`}).join('')}</div>`;
 },
 setup(m){const d={key:SAVE.lastFighter&&Prog.isUnlocked(SAVE.lastFighter)?SAVE.lastFighter:'BRAISE',diff:'normal',n:2,rule:'kos3',time:180,teams:'ffa',theme:'rand',events:true,powerups:true,dummy:'idle',dummyKey:'TITAN',count:4,koHits:20};return SAVE.setup[m]=Object.assign(d,SAVE.setup[m]||{})},
 // ----- fenêtres modales et notifications -----
 modal(o){
  this.closeModal(true);this.modalEl=o;const m=$('modal');
  m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true" style="${o.color?'--c:'+o.color:''}">${o.title?`<h3>${o.title}</h3>`:''}<div class="mbody">${o.html||''}</div><div class="mbtns">${(o.buttons||[{t:'OK'}]).map((b,i)=>`<button class="btn ${b.cls||''}" data-mb="${i}">${b.t}</button>`).join('')}</div></div>`;
  m.hidden=false;requestAnimationFrame(()=>m.classList.add('on'));if(o.onOpen)o.onOpen(m);
 },
 closeModal(instant){const m=$('modal');if(!this.modalEl)return;const o=this.modalEl;this.modalEl=null;m.classList.remove('on');if(instant){m.hidden=true;m.innerHTML=''}else setTimeout(()=>{if(!this.modalEl){m.hidden=true;m.innerHTML=''}},200);if(o.onClose)o.onClose()},
 toast(title,html,color='#ff5a3c',icon='info',action){
  const box=$('toasts'),t=document.createElement('div');t.className='toast';t.style.setProperty('--c',color);
  t.innerHTML=`<i>${ic(icon)}</i><div><b>${title}</b><p>${html}</p></div>${action?`<button class="btn sm" data-ta="1">${action.t}</button>`:''}`;
  if(action)t.querySelector('[data-ta]')._fn=()=>{action.fn();t.remove()};
  box.appendChild(t);requestAnimationFrame(()=>t.classList.add('on'));
  setTimeout(()=>{t.classList.remove('on');setTimeout(()=>t.remove(),300)},action?7000:3600);
  while(box.children.length>3)box.firstChild.remove();
 },
 changelog(){
  this.modal({title:'Nouveautés',html:CHANGELOG.map(c=>`<div class="clog"><h4>v${esc(c.version)} <small>${esc(c.date||'')}</small></h4>${c.title?`<p class="ct">${esc(c.title)}</p>`:''}<ul>${c.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>`).join(''),buttons:[{t:'Fermer',cls:'primary'}]});
 },
 vs(cfg){this.go('vs',{cfg,replace:true})},
 results(res){bannerO=null;this.go('results',{res,replace:true})},
};

// ----- actions (data-act) -----
UI.act={
 back(){this.back()},
 start(){auInit();MUSIC.play('menu');sfx('uiOk');this.go('menu',{reset:true});
  if(!SAVE.seenVersion)setTimeout(()=>this.modal({title:'Bienvenue dans la tour !',color:'#ff5a3c',html:'<p>Huit combattants, quatre étages destructibles et une baston qui ne s’arrête jamais.</p><p>Commence par l’<b>Entraînement</b> pour apprendre les commandes, puis lance-toi en <b>Combat</b>, en <b>Arcade</b> ou en <b>Survie</b>.</p><p class="small">Tu réinstalles le jeu ? « Importer » restaure ta progression à partir de ton code de sauvegarde.</p>',buttons:[{t:'Importer',fn:()=>{setTimeout(()=>this.act.importSave.call(this),220)}},{t:'Plus tard'},{t:'Entraînement',cls:'primary',fn:()=>this.go('setup',{mode:'training'})}]}),400);
  else if(SAVE.seenVersion!==APP_VERSION){const c=CHANGELOG.find(c=>c.version===APP_VERSION);if(c)setTimeout(()=>this.modal({title:'Mise à jour installée · v'+esc(APP_VERSION),color:'#47f59a',html:(c.title?`<p class="ct">${esc(c.title)}</p>`:'')+`<ul>${c.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`,buttons:[{t:'Super !',cls:'primary'}]}),400)}
  SAVE.seenVersion=APP_VERSION;Save.dirty();
 },
 nav(b){sfx('ui');this.go(b.dataset.to,b.dataset.mode?{mode:b.dataset.mode}:b.dataset.k?{key:b.dataset.k}:{})},
 mode(b){sfx('ui');const m=b.dataset.mode;if(m==='bet')this.go('bet',{});else this.go('setup',{mode:m})},
 pickF(b){const k=b.dataset.k;if(!Prog.isUnlocked(k)){sfx('uiBack');this.go('fighter',{key:k});return}sfx('ui');const s=this.setup(this.params.mode);s.key=k;SAVE.lastFighter=k;Save.dirty();this.refresh()},
 pickDummy(b){sfx('ui');this.setup('training').dummyKey=b.dataset.k;Save.dirty();this.refresh()},
 seg(b){sfx('ui');const name=b.parentNode.dataset.name,v=b.dataset.v,s=this.setup(this.params.mode);s[name]=isNaN(+v)?v:+v;Save.dirty();this.refresh()},
 tog(b){sfx('ui');const name=b.dataset.name,s=this.setup(this.params.mode);s[name]=!s[name];Save.dirty();this.refresh()},
 sset(b){sfx('ui');const name=b.parentNode.dataset.name,v=b.dataset.v;SAVE.settings[name]=isNaN(+v)?v:+v;Save.dirty();applySettings();this.refresh()},
 stog(b){sfx('ui');const n=b.dataset.name;SAVE.settings[n]=!SAVE.settings[n];Save.dirty();applySettings();this.refresh();if(n==='haptics'&&SAVE.settings.haptics)Platform.haptic('medium')},
 launch(){sfx('uiOk');Launch[this.params.mode].call(this,this.setup(this.params.mode))},
 // combattants
 buyF(b){const k=b.dataset.k;if(Prog.buyFighter(k)){sfx('coin');this.toast('Nouveau combattant',ARCH[k].name+' rejoint ton équipe !',ARCH[k].col,'users');this.refresh()}else sfx('uiBack')},
 skin(b){const k=this.params.key,id=b.dataset.id;if(Prog.owns(k,id)){sfx('ui');SAVE.skinSel[k]=id;Save.dirty();this.refresh();return}
  const s=SKINS[k].find(x=>x[0]===id);if(SAVE.profile.coins<s[3]){sfx('uiBack');this.toast('Pas assez de pièces','Il te faut '+s[3]+' pièces pour la tenue '+s[1]+'.','#ff8a6b','coin');return}
  this.modal({title:'Acheter la tenue '+s[1]+' ?',color:s[2],html:`<p>${s[3]} pièces · ${ARCH[k].name}</p>`,buttons:[{t:'Annuler'},{t:'Acheter',cls:'primary',fn:()=>{if(Prog.buySkin(k,id)){sfx('coin');this.refresh()}}}]})},
 fighter(b){sfx('ui');this.go('fighter',{key:b.dataset.k})},
 // paris
 betPick(b){sfx('ui');this.params.pick=+b.dataset.i;this.refresh()},
 betStake(b){sfx('ui');this.params.stake=+b.dataset.v;this.refresh()},
 betReroll(){sfx('ui');this.params.list=null;this.params.pick=null;this.refresh()},
 betGo(){const P=this.params,o=P.list[P.pick];if(P.pick==null)return;const stake=Math.min(P.stake,SAVE.profile.coins);if(stake<=0)return;
  Prog.addCoins(-stake);sfx('coin');
  this.play({mode:'bet',opp:P.list.map(x=>({key:x.key,diff:'difficile'})),rule:'kos',kos:3,time:120,events:true,powerups:true,respawn:60*4,bet:{idx:P.pick,stake,odds:o.odds,key:o.key},banner:['PARI ENGAGÉ',stake+' pièces sur '+ARCH[o.key].name+' · cote ×'+o.odds.toFixed(1).replace('.',','),ARCH[o.key].col]})},
 betHelp(){Prog.addCoins(60);sfx('coin');this.refresh()},
 // en partie
 resume(){sfx('ui');this.pause(false)},
 restart(){sfx('uiOk');if(Game.mode==='arcade'){Match.start(Match.arcadeCfg());this.inGame();return}if(Game.mode==='bet'){this.go('bet',{});return}Match.restart();this.inGame()},
 quit(){sfx('uiBack');Game.toMenu()},
 next(){sfx('uiOk');Match.nextStage()},
 vsGo(){if(this._vsT){clearTimeout(this._vsT);this._vsT=0}const cfg=this.params.cfg;this.play(cfg)},
 howto(){sfx('ui');this.go('howto',{key:Match.player?Match.player.key:SAVE.lastFighter})},
 settingsIn(){sfx('ui');this.go('settings',{})},
 // paramètres
 checkUpd(){sfx('ui');Updater.check(true)},
 installUpd(){sfx('ui');Updater.prompt()},
 releases(){Platform.open(RELEASES_URL+'/latest')},
 changelog(){sfx('ui');this.changelog()},
 exportSave(){const code=Save.exportCode();Platform.copy(code).then(ok=>{this.modal({title:'Sauvegarde exportée',html:`<p>${ok?'Le code a été copié dans le presse-papiers.':'Copie ce code et garde-le précieusement :'}</p><textarea class="code" readonly>${esc(code)}</textarea>`,buttons:[{t:'Fermer',cls:'primary'}],onOpen:m=>{const t=m.querySelector('textarea');t.focus();t.select()}})})},
 importSave(){this.modal({title:'Importer une sauvegarde',html:'<p>Colle le code d’export (il remplace ta progression actuelle).</p><textarea class="code" id="impCode" placeholder="BI2-…"></textarea>',buttons:[{t:'Annuler'},{t:'Importer',cls:'primary',fn:()=>{try{Save.importCode($('impCode').value);applySettings();this.toast('Sauvegarde importée','Progression restaurée.','#47f59a','check');this.refresh()}catch(e){this.toast('Code invalide','Vérifie le code copié.','#ff5a3c','info');return false}}}]})},
 resetSave(){this.modal({title:'Réinitialiser la progression ?',color:'#ff5a3c',html:'<p>Niveau, pièces, combattants, tenues, succès et statistiques seront effacés. Les paramètres sont conservés.</p>',buttons:[{t:'Annuler'},{t:'Tout effacer',cls:'danger',fn:()=>{Save.reset();this.toast('Progression effacée','Nouveau départ !','#ff5a3c','trash');this.refresh()}}]})},
 testSound(){auInit();sfx('hitH');setTimeout(()=>sfx('ko',.6),180)},
};

// ----- lancement de chaque mode depuis son écran de réglages -----
const Launch={
 versus(s){
  const pool=ROSTER.filter(k=>k!==s.key),opp=shuffle(pool).slice(0,s.n),all=s.teams==='all',stock=s.rule==='stock';
  this.play({mode:'versus',player:{key:s.key,color:Prog.skinColor(s.key)},opp:opp.map(k=>({key:k,diff:s.diff,team:all?2:0,stocks:stock?(all?1:3):Infinity})),
   rule:stock?'stock':'kos',kos:s.rule==='kos5'?5:3,playerStocks:stock?3:Infinity,time:s.time,diff:s.diff,teams:all,teamColors:all?{2:'#ff5a5a'}:null,
   themes:randThemes(s.theme!=='rand'&&s.theme),events:s.events,powerups:s.powerups,evFilter:e=>e.id!=='invite',respawn:60*3.5,title:'Combat · '+DIFF[s.diff].n});
 },
 arcade(s){Match.startArcade(s.key,Prog.skinColor(s.key),s.diff)},
 survival(s){
  this.play({mode:'survival',player:{key:s.key,color:Prog.skinColor(s.key)},opp:[],rule:'survival',playerStocks:3,events:true,evGap:60*45,firstEv:60*60,
   evFilter:e=>!['invite','monstre','ferme'].includes(e.id),powerups:true,respawn:60*2.5,diff:'normal',teamColors:{2:'#ff5a5a'},title:'Survie'});
 },
 training(s){
  this.play({mode:'training',player:{key:s.key,color:Prog.skinColor(s.key)},playerHits:99999,opp:[{key:s.dummyKey,diff:'facile',passive:s.dummy==='fight'?null:s.dummy,maxHits:40,respawnT:40}],
   rule:'none',events:false,powerups:false,respawn:60,intro:false,themes:['DOJO','DOJO','DOJO','DOJO'],clean:true,spawnF:3,diff:'normal',
   banner:['ENTRAÎNEMENT','Pause › Commandes pour la liste des coups','#b46bff']});
 },
 sandbox(s){
  const pool=ROSTER.filter(k=>Prog.isUnlocked(k)),keys=shuffle(pool.length>=s.count?pool:ROSTER).slice(0,s.count);
  this.play({mode:'sandbox',opp:keys.map(k=>({key:k})),rule:'none',koHits:s.koHits,respawn:60*8,events:s.events,powerups:s.powerups,intro:false,music:'menu',
   themes:randThemes(s.theme!=='rand'&&s.theme),banner:['BASTON INFINIE','K.O. au bout de '+s.koHits+' coups · retour 8 s après','#ff5a3c']});
  setTool('cam');
 },
};

// ----- écrans -----
UI.S={
 boot(){return`<div class="boot" data-act="start">
  <div class="logo big"><span class="l1">BASTON</span><span class="l2">INFINIE<em>∞</em></span></div>
  <p class="tap">Touchez pour commencer</p>
  <p class="ver">v${APP_VERSION}${Platform.native?'':' · version web'}</p></div>`},
 menu(){
  const P=SAVE.profile,pct=Math.round(P.xp/Prog.need(P.level)*100);
  return`<div class="menu">
  <div class="mtop"><button class="lvchip" data-act="nav" data-to="profile"><span class="ring" style="--p:${pct}"><b>${P.level}</b></span><span><small>Niveau</small><b>${pct} %</b></span></button>
   <span class="coins big">${ic('coin')}<b>${fmt(P.coins)}</b></span></div>
  <div class="mmain">
   <div class="logo"><span class="l1">BASTON</span><span class="l2">INFINIE<em>∞</em></span></div>
   <nav class="mlist">
    <button class="mbtn primary" data-act="nav" data-to="modes">${ic('play')}<span>Jouer</span><small>6 modes</small></button>
    <button class="mbtn" data-act="nav" data-to="fighters" style="--c:#33c9ff">${ic('users')}<span>Combattants</span><small>${ROSTER.filter(k=>SAVE.unlocked[k]).length}/${ROSTER.length}</small></button>
    <button class="mbtn" data-act="nav" data-to="profile" style="--c:#ffd23c">${ic('trophy')}<span>Profil &amp; succès</span><small>${Ach.count()}/${ACHS.length}</small></button>
    <button class="mbtn" data-act="nav" data-to="settings" style="--c:#b46bff">${ic('gear')}<span>Paramètres</span><small data-upd="badge"></small></button>
   </nav>
  </div>
  <footer class="mfoot"><span>v${APP_VERSION}</span><span data-upd="line"></span></footer></div>`},
 modes(){
  const S=SAVE.stats,rec={versus:S.wins?S.wins+' victoires':'',arcade:Object.keys(SAVE.arcade.done).length?'Terminé · '+Object.keys(SAVE.arcade.done).map(d=>DIFF[d].n).join(', '):(Object.values(SAVE.arcade.best).length?'Étape max '+Math.min(6,Math.max(...Object.values(SAVE.arcade.best))+1)+'/6':''),
   survival:S.bestWave?'Record : vague '+S.bestWave+' · '+fmt(S.bestScore)+' pts':'',bet:S.bets?S.betsWon+'/'+S.bets+' paris gagnés':'',training:'',sandbox:''};
  return this.head('Modes de jeu')+`<div class="sb"><div class="modes">${Object.entries(MODES).map(([k,m])=>`<button class="mcard" data-act="mode" data-mode="${k}" style="--c:${m.c}"><i>${ic(m.ic)}</i><div><b>${m.n}</b><p>${m.d}</p>${rec[k]?`<small>${rec[k]}</small>`:''}</div>${ic('arrow','go')}</button>`).join('')}</div></div>`},
 setup(p){
  const m=p.mode,s=this.setup(m),M=MODES[m];let body='';
  const pickF=m!=='sandbox'?`<h3>Ton combattant</h3>${this.fpick(s.key)}<p class="fdesc"><b style="color:${Prog.skinColor(s.key)}">${ARCH[s.key].name}</b> · ${INFO[s.key].style} — ${INFO[s.key].title}</p>`:'';
  const themes=[['rand','Aléatoire']].concat(THEME_KEYS.map(k=>[k,THEMES[k].name]));
  if(m==='versus')body=pickF+`<h3>Adversaires</h3>`+this.row('Nombre',this.seg('n',[[1,'1'],[2,'2'],[3,'3'],[4,'4']],s.n))+this.row('Difficulté',this.seg('diff',DIFF_KEYS.map(d=>[d,DIFF[d].n]),s.diff))+this.row('Camps',this.seg('teams',[['ffa','Chacun pour soi'],['all','Tous contre toi']],s.teams))
   +`<h3>Règles</h3>`+this.row('Victoire',this.seg('rule',[['kos3','3 K.O.'],['kos5','5 K.O.'],['stock','3 vies']],s.rule))+this.row('Durée',this.seg('time',[[120,'2 min'],[180,'3 min'],[300,'5 min'],[0,'∞']],s.time))
   +`<h3>Arène</h3>`+this.row('Thème',this.seg('theme',themes,s.theme))+this.row('Événements aléatoires',this.tog('events',s.events),'séisme, panne, monstre…')+this.row('Bonus à ramasser',this.tog('powerups',s.powerups),'soin, rage, vitesse, bouclier');
  if(m==='arcade'){const best=SAVE.arcade.best[s.diff]||0;body=pickF+`<h3>Difficulté</h3>`+this.seg('diff',DIFF_KEYS.map(d=>[d,DIFF[d].n]),s.diff)+`<p class="note">${SAVE.arcade.done[s.diff]?'★ Arcade terminée dans cette difficulté.':'Meilleure progression : étape '+Math.min(6,best+1)+' / 6'}</p><h3>Le parcours</h3><ol class="ladder">${ARCADE.map((a,i)=>`<li class="${i<best?'done':''}"><b>${i+1}</b><span>${a.n}<small>${a.sub}</small></span></li>`).join('')}</ol>`}
  if(m==='survival')body=pickF+`<div class="stats3"><div><small>Record</small><b>Vague ${SAVE.stats.bestWave}</b></div><div><small>Meilleur score</small><b>${fmt(SAVE.stats.bestScore)}</b></div><div><small>Vies</small><b>3</b></div></div><p class="note">Les vagues grossissent et l’IA devient plus féroce. Le monstre surgit toutes les 5 vagues. Chaque vague nettoyée rend de la vie, et une vie supplémentaire toutes les 5 vagues.</p>`;
  if(m==='training')body=pickF+`<h3>Mannequin</h3>${this.fpick(s.dummyKey,'pickDummy',false)}`+this.row('Comportement',this.seg('dummy',[['idle','Immobile'],['guard','En garde'],['fight','Se défend']],s.dummy));
  if(m==='sandbox')body=`<p class="note">La version d’origine : l’IA se bat seule pendant que tu observes… ou que tu sèmes le chaos avec les outils (explosions, foudre, barils, lancer, murs).</p><h3>Combattants</h3>`+this.row('Nombre',this.seg('count',[[2,'2'],[3,'3'],[4,'4'],[5,'5'],[6,'6']],s.count))+this.row('K.O. après',this.seg('koHits',[[10,'10'],[20,'20'],[30,'30'],[50,'50']],s.koHits),'coups encaissés')
   +`<h3>Arène</h3>`+this.row('Thème',this.seg('theme',themes,s.theme))+this.row('Événements aléatoires',this.tog('events',s.events))+this.row('Bonus à ramasser',this.tog('powerups',s.powerups));
  return this.head(M.n)+`<div class="sb"><div class="setup">${body}</div></div><footer class="sf"><button class="btn primary big" data-act="launch" style="--c:${M.c}">${ic('play')}<span>${m==='arcade'?'Commencer l’arcade':m==='survival'?'Première vague':m==='training'?'S’entraîner':m==='sandbox'?'Lancer la baston':'Combattre'}</span></button></footer>`;
 },
 bet(p){
  if(!p.list){const keys=shuffle(ROSTER).slice(0,4),r=keys.map(k=>{const s=INFO[k].st;return Math.max(4,s[0]*1.15+s[1]+s[2]+s[3]*.9+rnd(-2.4,2.4))}),w=r.map(x=>Math.pow(x,4)),sum=w.reduce((a,b)=>a+b,0);
   p.list=keys.map((k,i)=>({key:k,odds:clamp(Math.round(0.9/(w[i]/sum)*10)/10,1.3,9.5)}));p.pick=null;p.stake=p.stake||25}
  const C=SAVE.profile.coins,stakes=[10,25,50,100,250].filter(v=>v<=Math.max(10,C));if(p.stake>C)p.stake=stakes.filter(v=>v<=C).pop()||C;
  const o=p.pick!=null?p.list[p.pick]:null;
  return this.head('Paris')+`<div class="sb"><div class="setup"><p class="note">Quatre combattants, premier à 3 K.O. (2 minutes). Choisis ton champion et ta mise.</p>
   <div class="betgrid">${p.list.map((x,i)=>`<button class="bcard${p.pick===i?' sel':''}" data-act="betPick" data-i="${i}" style="--c:${ARCH[x.key].col}">${this.av(x.key,null,p.pick===i?'taunt':'stance','',96,104)}<b>${ARCH[x.key].name}</b><span class="odds">×${x.odds.toFixed(1).replace('.',',')}</span><small>${INFO[x.key].style}</small></button>`).join('')}</div>
   <button class="btn ghost sm" data-act="betReroll">${ic('dice')}<span>Autres combattants</span></button>
   <h3>Mise</h3>${C<10?`<p class="note">Plus assez de pièces pour parier.</p><button class="btn" data-act="betHelp">${ic('coin')}<span>Recevoir 60 pièces d’aide</span></button>`:`<div class="seg">${stakes.map(v=>`<button data-act="betStake" data-v="${v}" aria-pressed="${v===p.stake}">${v}</button>`).join('')}<button data-act="betStake" data-v="${C}" aria-pressed="${p.stake===C}">Tout (${fmt(C)})</button></div>`}
   <p class="gain">${o?`Gain possible : <b>${fmt(Math.round(p.stake*o.odds))}</b> pièces`:'Touchez un combattant pour parier sur lui.'}</p></div></div>
   <footer class="sf"><button class="btn primary big" data-act="betGo" ${o&&C>=1?'':'disabled'} style="--c:#33c9ff">${ic('coin')}<span>Parier ${p.stake} pièces</span></button></footer>`},
 fighters(){return this.head('Combattants')+`<div class="sb"><div class="fgrid">${ROSTER.map(k=>{const lock=!Prog.isUnlocked(k),col=Prog.skinColor(k);
  return`<button class="fcard big${lock?' locked':''}" data-act="fighter" data-k="${k}" style="--c:${lock?'#3a4050':col}">${this.av(k,col,'stance','',120,132,lock)}<b>${ARCH[k].name}</b><small>${lock?ic('lock')+'Niv. '+INFO[k].unlock.lvl+' ou '+fmt(INFO[k].unlock.coins)+' pièces':INFO[k].style}</small></button>`}).join('')}</div></div>`},
 fighter(p){
  const k=p.key,I=INFO[k],A=ARCH[k],lock=!Prog.isUnlocked(k),col=Prog.skinColor(k),sel=SAVE.skinSel[k]||'def';
  const sp=I.sp;
  return this.head(A.name)+`<div class="sb"><div class="fdet" style="--c:${col}">
   <div class="fhero"><canvas class="av" width="220" height="240" data-av="${k}" data-col="${col}" data-pose="stance" data-anim="1" data-scale="2.1"></canvas><div class="fglow"></div></div>
   <div class="finfo"><p class="ftitle">${I.title}</p><p class="fstyle">${I.style}</p><p>${I.bio}</p>
    <div class="fstats">${I.st.map((v,i)=>`<div><span>${STAT_N[i]}</span><i>${'<b></b>'.repeat(v)}${'<u></u>'.repeat(5-v)}</i></div>`).join('')}</div>
    ${lock?`<div class="unlock">${ic('lock')}<div><b>Verrouillé</b><small>Débloqué au niveau ${I.unlock.lvl} (tu es niveau ${SAVE.profile.level})</small></div><button class="btn primary sm" data-act="buyF" data-k="${k}" ${SAVE.profile.coins>=I.unlock.coins?'':'disabled'}>${ic('coin')}<span>${fmt(I.unlock.coins)}</span></button></div>`:''}
    <h3>Coups spéciaux</h3><ul class="moves">
     <li><kbd>SPÉ</kbd><span>${moveName(sp.n,k)}</span></li><li><kbd>↑ SPÉ</kbd><span>${moveName(sp.u,k)}</span></li><li><kbd>↓ SPÉ</kbd><span>${moveName(sp.d,k)}</span></li>
     <li><kbd>LOURD</kbd><span>${moveName(I.hv.n,k)}</span></li><li><kbd>→ LOURD</kbd><span>${moveName(I.hv.f,k)}</span></li><li><kbd>↑ LOURD</kbd><span>${moveName(I.hv.u,k)}</span></li>
     <li class="sup"><kbd>SUPER</kbd><span>${moveName(I.su,k)}</span></li></ul>
    <p class="chain"><b>Enchaînement :</b> ${I.chain.map(n=>moveName(n,k)).join(' › ')}</p>
    <h3>Tenues</h3><div class="skins">${SKINS[k].map(([id,n,c,price])=>{const own=Prog.owns(k,id);return`<button class="skin${sel===id?' sel':''}" data-act="skin" data-id="${id}" style="--s:${c||A.col}" ${lock?'disabled':''}><i></i><b>${n}</b><small>${own?(sel===id?'Équipée':'Possédée'):ic('coin')+price}</small></button>`}).join('')}</div>
   </div></div></div>`},
 profile(){
  const P=SAVE.profile,S=SAVE.stats,need=Prog.need(P.level),pct=P.xp/need*100,wr=S.matches?Math.round(S.wins/S.matches*100):0,h=Math.floor(S.playTime/3600),mn=Math.floor(S.playTime/60)%60;
  const st=[['Parties',S.matches],['Victoires',S.wins],['Taux de victoire',wr+' %'],['K.O. infligés',S.kos],['K.O. subis',S.deaths],['Meilleur combo',S.bestCombo],['Parades',S.parries],['Supers',S.supers],['Dégâts',fmt(S.dmg)],['Vague max',S.bestWave],['Meilleur score',fmt(S.bestScore)],['Paris gagnés',S.betsWon+'/'+S.bets],['Monstres terrassés',S.monsters],['Bonus ramassés',S.pickups],['Blocs détruits',fmt(S.blocks)],['Temps de jeu',h+' h '+String(mn).padStart(2,'0')]];
  return this.head('Profil')+`<div class="sb"><div class="prof">
   <div class="pcardbig"><span class="ring xl" style="--p:${pct}"><b>${P.level}</b></span><div><small>Niveau ${P.level}</small><div class="xpbar"><i style="width:${pct}%"></i></div><small>${fmt(P.xp)} / ${fmt(need)} XP</small></div><span class="coins big">${ic('coin')}<b>${fmt(P.coins)}</b></span></div>
   <h3>Statistiques</h3><div class="sgrid">${st.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
   <h3>Succès <small>${Ach.count()} / ${ACHS.length}</small></h3><div class="achs">${ACHS.map(a=>{const ok=!!SAVE.ach[a.id],pr=!ok&&a.p?a.p(S):null;
    return`<div class="ach${ok?' ok':''}"><i>${ic(ok?'trophy':'lock')}</i><div><b>${a.n}</b><small>${a.d}</small>${pr?`<div class="xpbar sm"><i style="width:${Math.min(100,pr[0]/pr[1]*100)}%"></i></div><small>${fmt(Math.min(pr[0],pr[1]))} / ${fmt(pr[1])}</small>`:''}</div><span class="rw">${ok?ic('check'):'+'+a.r}</span></div>`}).join('')}</div>
  </div></div>`},
 settings(){
  const S=SAVE.settings,sl=(k,l)=>this.row(l,`<input type="range" min="0" max="1" step="0.05" value="${S[k]}" data-set="${k}"><output>${Math.round(S[k]*100)} %</output>`);
  const seg=(n,o)=>this.seg(n,o,S[n],'sset'),tg=n=>this.tog(n,S[n],'stog');
  return this.head('Paramètres')+`<div class="sb"><div class="setup">
   <h3>${ic('sound')} Audio</h3>${sl('master','Volume général')}${sl('music','Musique')}${sl('sfx','Effets sonores')}${this.row('Tester le son',`<button class="btn sm" data-act="testSound">${ic('play')}<span>Écouter</span></button>`)}
   <h3>${ic('eye')} Graphismes</h3>${this.row('Qualité',seg('quality',[['auto','Auto'],['haute','Haute'],['moyenne','Moyenne'],['basse','Basse']]),'Auto baisse la résolution si le jeu ralentit')}
   ${this.row('Particules',seg('particles',[[1,'Max'],[0.6,'Moyen'],[0.3,'Réduit']]))}${this.row('Secousses de l’écran',tg('shake'))}${this.row('Flashs lumineux',tg('flashes'),'désactiver atténue les éclairs et inversions')}${this.row('Afficher les IPS',tg('fps'))}
   <h3>${ic('hand')} Commandes</h3>${this.row('Vibrations',tg('haptics'))}${this.row('Taille des boutons',seg('ctlSize',[[0.85,'S'],[1,'M'],[1.15,'L'],[1.3,'XL']]))}${this.row('Opacité',seg('ctlOpacity',[[0.5,'50 %'],[0.7,'70 %'],[0.85,'85 %'],[1,'100 %']]))}
   ${this.row('Mode gaucher',tg('lefty'),'boutons à gauche, joystick à droite')}${this.row('Zoom de la caméra',seg('zoom',[[0.8,'Large'],[1,'Normal'],[1.2,'Proche']]))}${this.row('Liste des commandes',`<button class="btn sm" data-act="howto">${ic('book')}<span>Voir</span></button>`)}
   <h3>${ic('download')} Mises à jour</h3>
   ${this.row('Version installée','<b class="mono">v'+APP_VERSION+'</b>',Platform.native?'application Android · build '+Platform.nativeBuild:'version navigateur')}
   ${Platform.native?this.row('Mises à jour automatiques',tg('autoUpdate'),'télécharge en arrière-plan, installe au prochain lancement')+this.row('État','<span data-upd="state" class="updst"></span>')+`<div class="rowbtns"><button class="btn" data-act="checkUpd">${ic('refresh')}<span>Rechercher</span></button><button class="btn primary" data-act="installUpd" data-upd="install" hidden>${ic('download')}<span>Installer</span></button></div>`
    :`<p class="note">Sur Android, l’application se met à jour toute seule. Télécharge l’APK depuis la page des versions.</p><div class="rowbtns"><button class="btn" data-act="releases">${ic('download')}<span>Télécharger l’APK</span></button></div>`}
   <div class="rowbtns"><button class="btn ghost" data-act="changelog">${ic('star')}<span>Nouveautés</span></button></div>
   <h3>${ic('save')} Données</h3><div class="rowbtns"><button class="btn" data-act="exportSave">${ic('save')}<span>Exporter</span></button><button class="btn" data-act="importSave">${ic('download')}<span>Importer</span></button><button class="btn danger" data-act="resetSave">${ic('trash')}<span>Réinitialiser</span></button></div>
   <p class="note">L’export produit un code texte qui permet de retrouver ta progression sur un autre appareil ou après une réinstallation.</p>
   <h3>${ic('info')} À propos</h3><p class="note">Baston Infinie v${APP_VERSION} · build du ${BUILD_DATE}.<br>Moteur, physique, sons et musique 100 % procéduraux. Polices Bungee et Rubik (SIL OFL).</p>
  </div></div>`},
 howto(p){
  const k=p.key&&ARCH[p.key]?p.key:'BRAISE',I=INFO[k];
  const r=(b,t)=>`<li><kbd>${b}</kbd><span>${t}</span></li>`;
  return this.head('Commandes',{right:''})+`<div class="sb"><div class="setup howto">
   <h3>Déplacements</h3><ul class="moves">${r('JOYSTICK','Se déplacer · le combattant se tourne dans la direction')}${r('SAUT','Saut, double saut, saut mural (contre un mur) · maintenir = plus haut')}${r('↓ + SAUT','Traverser une passerelle')}${r('SAUT en vol','Se rétablir après avoir été projeté')}</ul>
   <h3>Attaques</h3><ul class="moves">${r('FRAPPE','Enchaînement : '+I.chain.map(n=>moveName(n,k)).join(' › '))}${r('↑ FRAPPE','Uppercut (projette en l’air)')}${r('↓ FRAPPE','Balayage · piétinement sur un adversaire au sol')}${r('FRAPPE en vol','Poing aérien › coup de pied › vrille · ↓ = hache')}
    ${r('LOURD',moveName(I.hv.n,k))}${r('→ LOURD',moveName(I.hv.f,k)+' (en avançant)')}${r('↑ LOURD',moveName(I.hv.u,k))}${r('↓ LOURD',moveName(I.hv.d,k))}${r('LOURD en vol',moveName(I.air.n,k)+' · ↓ '+moveName(I.air.d,k))}</ul>
   <h3>Spéciaux &amp; énergie</h3><ul class="moves">${r('SPÉ',moveName(I.sp.n,k))}${r('↑ SPÉ',moveName(I.sp.u,k))}${r('↓ SPÉ',moveName(I.sp.d,k))}${r('SUPER',moveName(I.su,k)+' · quand la jauge d’énergie est pleine')}${r('SPÉ touché','Burst : repousse tout le monde (40 énergie)')}</ul>
   <h3>Défense</h3><ul class="moves">${r('GARDE','Maintenir pour bloquer · appuyer juste avant l’impact = PARADE')}${r('GARDE + ←/→','Roulade d’esquive')}${r('GARDE + ↑','Salto arrière')}${r('GARDE + FRAPPE','Prise / projection')}</ul>
   <h3>Astuces</h3><ul class="tips"><li>Touché en plein coup, enchaîne directement le coup suivant : c’est le secret des gros combos.</li><li>Les dégâts accumulés augmentent la distance de projection. Projeter quelqu’un contre un mur fait casser les blocs.</li><li>Le monstre rapporte un K.O. à celui qui l’achève.</li><li>Les bonus apparaissent régulièrement : l’IA aussi les convoite !</li></ul>
   <h3>Clavier &amp; manette</h3><ul class="moves">${r('← → ↑ ↓ / ZQSD','Joystick')}${r('J · K · L','Frappe · Lourd · Spécial')}${r('ESPACE','Saut')}${r('U / MAJ','Garde')}${r('I','Super')}${r('ÉCHAP','Pause')}${r('MANETTE','X frappe · Y lourd · B spécial · A saut · LB/RB garde · RT super')}</ul>
  </div></div>`},
 pause(){
  const m=Game.mode,pm=PLAYER_MODES.includes(m);
  return`<div class="pausebox"><h2>PAUSE</h2><p>${MODES[m]?MODES[m].n:''}${Match.cfg&&Match.cfg.title&&m==='arcade'?' · '+Match.cfg.title:''}</p>
   <button class="mbtn primary" data-act="resume">${ic('play')}<span>Reprendre</span></button>
   ${m!=='sandbox'?`<button class="mbtn" data-act="restart" style="--c:#ffd23c">${ic('refresh')}<span>${m==='bet'?'Nouveau pari':'Recommencer'}</span></button>`:''}
   ${pm?`<button class="mbtn" data-act="howto" style="--c:#b46bff">${ic('book')}<span>Commandes</span></button>`:''}
   <button class="mbtn" data-act="settingsIn" style="--c:#33c9ff">${ic('gear')}<span>Paramètres</span></button>
   <button class="mbtn" data-act="quit" style="--c:#ff5a3c">${ic('home')}<span>Quitter${m==='bet'?' (mise perdue)':''}</span></button></div>`},
 vs(p){
  const c=p.cfg,pl=c.player;
  return`<div class="vsbox" data-act="vsGo"><p class="vstitle">${esc(c.title||'')}</p>
   <div class="vsrow"><div class="vsside l" style="--c:${pl.color}">${this.av(pl.key,pl.color,'taunt','',200,220)}<b>${ARCH[pl.key].name}</b></div>
   <div class="vsx">VS</div>
   <div class="vsside r">${c.boss?`<div class="vsboss">${ic('skull')}<b>LE MONSTRE</b></div>`:''}<div class="vsopp n${c.opp.length}">${c.opp.map(o=>`<div style="--c:${ARCH[o.key].col}"><canvas class="av" width="${c.opp.length>1?130:200}" height="${c.opp.length>1?142:220}" data-av="${o.key}" data-pose="stance" data-face="-1"></canvas><b>${ARCH[o.key].name}</b><small>${DIFF[o.diff]?DIFF[o.diff].n:''}</small></div>`).join('')}</div></div></div>
   <p class="vssub">${ARCADE[c.stage]?ARCADE[c.stage].sub:''}</p><p class="tap">Touchez pour combattre</p></div>`},
 results(p){
  const r=p.res,R=r.rewards,pl=Match.player;
  let rank='';
  if(r.survival)rank=`<div class="stats3"><div><small>Vague atteinte</small><b>${r.wave}</b></div><div><small>Score</small><b>${fmt(r.score)}</b></div><div><small>K.O.</small><b>${pl.st.kos}</b></div></div>${r.score>=SAVE.stats.bestScore&&r.score>0?'<p class="newrec">★ NOUVEAU RECORD ★</p>':''}`;
  else if(r.ranking&&r.ranking.length)rank=`<ol class="rank">${r.ranking.map((f,i)=>`<li class="${f.pl?'me':''}${Game.mode==='bet'&&Match.cfg.bet&&fighters.indexOf(f)===Match.cfg.bet.idx?' bet':''}" style="--c:${f.col}"><span class="pos">${i+1}</span>${this.av(f.key,f.col,i===0?'win':'stance','',44,48)}<b>${esc(f.name)}${f.pl?' <em>toi</em>':''}</b><span class="kv"><b>${f.kos}</b><small>K.O.</small></span><span class="kv"><b>${Math.round(f.st.dmg)}</b><small>dégâts</small></span></li>`).join('')}</ol>`;
  let rw='';
  if(R){
   rw=`<div class="rewards"><ul>${R.lines.map(([a,b])=>`<li><span>${a}</span><b>${typeof b==='number'?'+'+fmt(b)+' XP':b}</b></li>`).join('')}</ul>
    <div class="rtot"><span class="xp">+${fmt(R.xp)} XP</span><span class="coins big">${ic('coin')}<b>+${fmt(R.coins)}</b></span></div>
    ${R.lv&&R.lv.levels.length?`<p class="lvup">${ic('star')} NIVEAU ${R.lv.levels[R.lv.levels.length-1]} ATTEINT !</p>`:''}
    ${R.lv&&R.lv.unlocks.length?R.lv.unlocks.map(k=>`<p class="unl" style="--c:${ARCH[k].col}">${ic('users')} Nouveau combattant : <b>${ARCH[k].name}</b></p>`).join(''):''}
    ${R.ach&&R.ach.length?R.ach.map(a=>`<p class="unl" style="--c:#ffd23c">${ic('trophy')} Succès : <b>${esc(a.n)}</b> (+${a.r})</p>`).join(''):''}</div>`}
  const m=Game.mode;let btns='';
  if(m==='arcade'){if(r.next)btns=`<button class="btn primary big" data-act="next">${ic('arrow')}<span>Étape suivante</span></button>`;else if(r.arcadeDone)btns=`<button class="btn primary big" data-act="quit">${ic('crown')}<span>Retour au menu</span></button>`;else btns=`<button class="btn primary big" data-act="restart">${ic('refresh')}<span>Réessayer l’étape</span></button>`}
  else if(m==='bet')btns=`<button class="btn primary big" data-act="restart" style="--c:#33c9ff">${ic('coin')}<span>Nouveau pari</span></button>`;
  else btns=`<button class="btn primary big" data-act="restart">${ic('refresh')}<span>Rejouer</span></button>`;
  return`<div class="resbox" style="--c:${r.col||'#fff'}"><h2 class="rtitle">${esc(r.title)}</h2><p class="rsub">${esc(r.sub||'')}</p>
   <div class="sb">${rank}${rw}</div>
   <footer class="sf">${btns}<button class="btn big" data-act="quit">${ic('home')}<span>${m==='arcade'&&r.next?'Abandonner':'Menu'}</span></button></footer></div>`},
};
UI.after={
 menu(){Updater.emit()},settings(){Updater.emit()},
 vs(el,p){sfx('super',.6);this._vsT=setTimeout(()=>{if(this.cur==='vs')this.act.vsGo.call(this)},3200)},
 results(el,p){const t=el.querySelector('.rtitle');if(t){t.classList.add('pop')}},
};
