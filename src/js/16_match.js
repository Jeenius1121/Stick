// ================= ÉTAT DU JEU, MODES ET DÉROULEMENT DES PARTIES =================
const MODES={
 versus:{n:'Combat',d:'Toi contre l’IA : mêlée générale ou tous contre toi. Premier à X K.O. ou dernier debout.',c:'#ff5a3c',ic:'fist'},
 arcade:{n:'Arcade',d:'Six étapes, des rivaux de plus en plus coriaces et le monstre en boss final.',c:'#ffd23c',ic:'trophy'},
 survival:{n:'Survie',d:'Des vagues d’ennemis sans fin et un boss toutes les 5 vagues. Trois vies.',c:'#47f59a',ic:'wave'},
 bet:{n:'Paris',d:'Mise tes pièces sur un combattant, puis regarde la baston. Grosse cote, gros gain.',c:'#33c9ff',ic:'coin'},
 training:{n:'Entraînement',d:'Un mannequin, la liste des coups et tout ton temps pour maîtriser les combos.',c:'#b46bff',ic:'target'},
 sandbox:{n:'Bac à sable',d:'La baston infinie d’origine : l’IA se bat sans fin et tu sèmes le chaos du bout du doigt.',c:'#ff7a2e',ic:'spark'},
};
const DIFF_KEYS=Object.keys(DIFF),DIFF_MULT={facile:.7,normal:1,difficile:1.35,legende:1.8};
const diffStep=(d,n)=>DIFF_KEYS[clamp(DIFF_KEYS.indexOf(d)+n,0,DIFF_KEYS.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PLAYER_MODES=['versus','arcade','survival','training'];

const Game={
 mode:'attract',paused:false,hold:false,gestures:false,showWorldUI:false,focusHuman:0,evGap:0,evFilter:null,teamColors:null,pillLeft:false,
 evAllowed(e){return this.evFilter?this.evFilter(e):true},
 onAppState(active){
  if(!active){if(Match.isPlayer()&&!this.paused)UI.pause(true);if(AU.ready)AU.ctx.suspend().catch(()=>{});Save.write()}
  else{if(AU.ready)AU.ctx.resume().catch(()=>{});Updater.onResume()}
 },
 toMenu(){Match.start(attractCfg());UI.go('menu',{reset:true})},
};

function resetWorld(themes){
 cancelEventQuiet();monster.present=false;monster.state='off';monster.side=0;
 parts.length=0;texts.length=0;ghosts.length=0;projs.length=0;beams.length=0;bolts.length=0;marks.length=0;falling.length=0;boomQ.length=0;mutQ.length=0;
 geysers.length=0;arcs.length=0;teslaQ.length=0;
 blackoutT=quakeT=lowGT=rainN=turboT=stormT=0;closedF=-1;closeWarnT=0;closeT=0;lockSave=[];windV=0;windDur=0;
 fighters.length=0;guest=null;PU.reset();
 initArena(themes);
 slowT=0;slowS=1;shakeV=0;flashA=0;invertT=0;punch=0;bannerO=null;RUN.blocks=0;
 cam.x=W/2;cam.y=H/2;cam.z=fitZ();
}
function attractCfg(){return{mode:'attract',opp:shuffle(ROSTER).slice(0,4).map(k=>({key:k})),rule:'none',evGap:60*16,firstEv:60*8,intro:false,music:'menu',respawn:60*5}}
function randThemes(one){if(one&&THEMES[one])return[one,one,one,one];return null}

// ----- échelle du mode Arcade -----
const ARCADE=[
 {n:'Échauffement',sub:'Un contre un · premier à 2 K.O.',opp:1,rule:'kos',kos:2,dd:-1},
 {n:'Le sparring',sub:'Un contre un · premier à 2 K.O.',opp:1,rule:'kos',kos:2,dd:0},
 {n:'Deux contre un',sub:'Élimine-les tous les deux · 3 vies',opp:2,rule:'stock',ps:3,os:1,team:true,dd:0},
 {n:'Le rival',sub:'Un adversaire d’élite · premier à 3 K.O.',opp:1,rule:'kos',kos:3,dd:1},
 {n:'Mêlée générale',sub:'Chacun pour soi · premier à 3 K.O.',opp:3,rule:'kos',kos:3,dd:0},
 {n:'Le monstre',sub:'Terrasse le boss · 3 vies',opp:1,rule:'boss',ps:3,team:true,dd:0,boss:true},
];

const Match={
 running:false,cfg:null,state:'idle',t:0,introT:0,endT:0,result:null,player:null,monsterDead:false,bossSpawned:false,sv:null,arc:null,nid:0,victoryF:null,
 isPlayer(){return this.running&&!!this.player&&(this.state==='play'||this.state==='intro')&&PLAYER_MODES.includes(Game.mode)},
 start(cfg){
  this.cfg=cfg;Game.mode=cfg.mode;Game.paused=false;
  ARENA_CLEAN=!!cfg.clean;resetWorld(cfg.themes);ARENA_CLEAN=false;Game.noMutate=!!cfg.clean;
  RULES.koHits=cfg.koHits||20;RULES.respawn=cfg.respawn??60*4;RULES.koDown=cfg.koDown||(cfg.player?110:150);
  Game.gestures=cfg.mode==='sandbox';Game.showWorldUI=cfg.mode!=='attract';Game.focusHuman=cfg.player?(cfg.focusHuman??60):0;
  Game.evGap=cfg.evGap||EV_GAP;evAuto=cfg.events!==false;evT=cfg.firstEv??Game.evGap*0.6;Game.evFilter=cfg.evFilter||null;
  Game.teamColors=cfg.teamColors||null;Game.pillLeft=!!cfg.player;
  PU.on=cfg.powerups!==false;speedMul=1;
  this.player=null;this.t=0;this.monsterDead=false;this.bossSpawned=false;this.result=null;this.victoryF=null;this.nid=0;
  if(cfg.player){const p=new Fighter(this.nid++,cfg.player.key,{human:true,team:1,color:cfg.player.color,stocks:cfg.playerStocks??Infinity,maxHits:cfg.playerHits,respawnT:14,spawnF:cfg.spawnF});p.pl=true;this.player=p;fighters.push(p)}
  (cfg.opp||[]).forEach((o,i)=>{const f=new Fighter(this.nid++,o.key,{diff:o.diff,team:o.team||0,color:o.color,stocks:o.stocks??Infinity,maxHits:o.maxHits,respawnT:o.respawnT??(24+i*30),spawnF:cfg.spawnF});
   if(o.passive)f.A=Object.assign({},f.A,{passive:o.passive,block:o.passive==='guard'?.8:0,dodge:0});fighters.push(f)});
  this.sv=cfg.mode==='survival'?{wave:0,between:60*0.5,score:0,boss:false}:null;
  if(this.player)setCam('player',this.player);else setCam('auto');
  this.running=true;this.state=cfg.intro===false?'play':'intro';this.introT=cfg.intro===false?0:60*2.7;Game.hold=this.state==='intro';
  Input.clear();HUD.build();
  MUSIC.play(cfg.music||'fight');
  if(cfg.banner)banner(cfg.banner[0],cfg.banner[1],cfg.banner[2]||'#ff5a3c');
 },
 restart(){if(this.cfg.mode==='bet'){UI.go('bet');return}this.start(this.cfg)},
 step(k){
  if(!this.running)return;
  if(this.state==='intro'){this.introT-=k;HUD.count(this.introT);if(this.introT<=0){this.state='play';Game.hold=false;HUD.count(-1)}return}
  if(this.state==='play'){
   this.t+=k;
   if(this.cfg.boss&&!this.bossSpawned){this.bossSpawned=true;monster.side=2;monster.spawn(Infinity,Math.round(380*(DIFF_MULT[this.cfg.diff]||1)));MUSIC.play('boss');banner('LE MONSTRE','terrasse-le pour gagner','#ff3b3b')}
   if(this.sv)this.survivalStep(k);
   const r=this.check();if(r)this.end(r);
  }else if(this.state==='end'){
   this.endT-=k;const v=this.victoryF;
   if(v&&v.present&&v.mode==='norm'&&v.onGround&&(v.state==='free'||v.state==='guard')&&!(v.move&&v.move.n==='victory')&&this.endT<130){v.state='free';v.startMove('victory');this.victoryF=null}
   if(this.endT<=0){this.state='over';Game.hold=false;if(this.player)this.player.human=false;UI.results(this.result)}
  }
 },
 timeLeft(){const c=this.cfg;return c&&c.time?Math.max(0,c.time*60-this.t):null},
 ranking(){
  const stock=this.cfg.rule==='stock'||this.cfg.rule==='boss';
  return fighters.filter(f=>!f.guest).sort((a,b)=>(stock?((b.out?0:1)-(a.out?0:1)||(b.stocks-a.stocks)):0)||b.kos-a.kos||a.st.deaths-b.st.deaths||b.st.dmg-a.st.dmg);
 },
 check(){
  const c=this.cfg,p=this.player;
  if(c.time&&this.t>=c.time*60)return this.timeUp();
  switch(c.rule){
   case 'kos':{let top=null;for(const f of fighters)if(!f.guest&&(!top||f.kos>top.kos))top=f;if(top&&top.kos>=c.kos)return this.resultFor(top);break}
   case 'stock':{
    if(p&&p.out)return this.resultFor(this.ranking().find(f=>!f.out)||null);
    const sides=new Set();for(const f of fighters)if(!f.out&&!f.guest)sides.add(f.team||('f'+f.id));
    if(sides.size<=1){const w=fighters.find(f=>!f.out&&!f.guest)||null;return this.resultFor(w)}
    break}
   case 'boss':if(this.monsterDead)return this.resultFor(p);if(p&&p.out)return this.resultFor(null,false,'LE MONSTRE GAGNE');break;
   case 'survival':if(p&&p.out)return{win:null,survival:true,title:'FIN DE PARTIE',sub:'vague '+this.sv.wave+' · '+this.sv.score+' points',col:'#47f59a',ranking:[]};break;
  }
  return null;
 },
 timeUp(){const r=this.ranking();const a=r[0],b=r[1];if(a&&b&&a.kos===b.kos&&this.cfg.rule==='kos')return this.resultFor(a,true);return this.resultFor(a||null)},
 resultFor(w,draw,lostTitle){
  const p=this.player,c=this.cfg;let win=null;
  if(p)win=draw?null:!!w&&(w===p||(c.teams!==false&&!!p.team&&w.team===p.team));
  if(p&&!w&&!draw)win=false;
  const title=draw?'ÉGALITÉ':win===true?'VICTOIRE !':win===false?(lostTitle||'DÉFAITE'):w?w.name.toUpperCase()+' GAGNE !':'FIN';
  const sub=draw?'personne ne lâche rien':w?(w===p?'tu remportes la baston':w.name+' l’emporte'):'';
  return{win,winner:w,draw:!!draw,title,sub,col:win===true?'#ffd23c':win===false?'#ff5a3c':w?w.col:'#ffffff',ranking:this.ranking()};
 },
 end(res){
  this.state='end';this.endT=60*2.6;this.result=res;
  slowmo(.35,60);Game.hold=true;Input.clear();
  if(res.winner&&res.winner.present)this.victoryF=res.winner;
  res.rewards=this.reward(res);
  banner(res.title,res.sub||'',res.col||'#ffffff',300);
  MUSIC.stop();
  if(res.win===true||(res.bet&&res.bet.won))sfx('win');else if(res.win===false||(res.bet&&!res.bet.won))sfx('lose');else sfx('go',.6);
  if(this.player)Platform.haptic(res.win?'heavy':'medium');
  HUD.count(-1);
 },
 // ----- survie -----
 survivalStep(k){
  const sv=this.sv,p=this.player;
  if(sv.between>0){sv.between-=k;if(sv.between<=0)this.nextWave();return}
  const alive=fighters.some(f=>!f.pl&&!f.out&&f.team===2)||(sv.boss&&monster.alive());
  if(!alive&&sv.wave>0){
   sv.between=60*3.2;const bonus=250*sv.wave;sv.score+=bonus;
   if(p.present){p.hits=Math.max(0,p.hits-p.maxHits*0.5);p.dmg=Math.max(0,p.dmg-60)}
   let sub='+'+bonus+' points · vie récupérée';
   if(sv.wave%5===0&&p.stocks<5){p.stocks++;sub+=' · +1 vie'}
   banner('VAGUE '+sv.wave+' NETTOYÉE',sub,'#47f59a');sfx('uiOk');hudDirty=true;sv.boss=false;MUSIC.play('fight');
  }
 },
 nextWave(){
  const sv=this.sv,w=++sv.wave;
  for(let i=fighters.length-1;i>=0;i--){const f=fighters[i];if(!f.pl&&f.out)fighters.splice(i,1)}
  const boss=w%5===0,n=boss?1+Math.floor(w/10):Math.min(1+Math.floor((w+1)/3),4);
  const diff=w<3?'facile':w<6?'normal':w<10?'difficile':'legende';
  const pool=ROSTER.filter(k=>k!==this.player.key);
  for(let i=0;i<n;i++)fighters.push(new Fighter(this.nid++,pick(pool),{diff,team:2,stocks:1,maxHits:Math.min(26,9+Math.floor(w*1.6)),respawnT:20+i*40}));
  if(boss){monster.side=2;monster.spawn(Infinity,160+w*30);sv.boss=true;MUSIC.play('boss')}
  banner('VAGUE '+w,boss?'LE MONSTRE ARRIVE !':n+(n>1?' adversaires':' adversaire')+' · '+DIFF[diff].n,boss?'#ff3b3b':'#47f59a');
  HUD.build();
 },
 // ----- arcade -----
 startArcade(key,color,diff){this.arc={key,color,diff,stage:0,order:shuffle(ROSTER.filter(k=>k!==key))};UI.vs(this.arcadeCfg())},
 arcadeCfg(){
  const a=this.arc,S=ARCADE[a.stage];const opp=[];
  for(let i=0;i<S.opp;i++){const key=a.order[(a.stage*2+i)%a.order.length];opp.push({key,diff:diffStep(a.diff,S.dd),team:S.team?2:0,stocks:S.os??Infinity})}
  return{mode:'arcade',player:{key:a.key,color:a.color},opp,rule:S.rule,kos:S.kos,playerStocks:S.ps??Infinity,time:S.rule==='kos'?180:0,boss:!!S.boss,diff:a.diff,stage:a.stage,
   teamColors:S.team?{2:'#ff5a5a'}:null,events:true,evFilter:e=>e.id!=='invite'&&e.id!=='monstre'&&e.id!=='ferme',powerups:true,respawn:60*3,title:'Étape '+(a.stage+1)+' · '+S.n};
 },
 nextStage(){this.arc.stage++;UI.vs(this.arcadeCfg())},
 // ----- récompenses et statistiques -----
 reward(res){
  const c=this.cfg,p=this.player,S=SAVE.stats;
  if(c.mode==='attract'||c.mode==='sandbox')return null;
  S.blocks+=RUN.blocks;S.playTime+=Math.round(this.t/60);
  const lines=[];let xp=0;const add=(t,v)=>{if(v>0){lines.push([t,Math.round(v)]);xp+=v}};
  if(c.mode==='bet'){
   const b=c.bet,w=res.winner,won=!!w&&fighters.indexOf(w)===b.idx&&!res.draw;
   S.bets++;let coins=0;
   if(res.draw){coins=b.stake;res.title='ÉGALITÉ';res.sub='mise remboursée';}
   else if(won){coins=Math.round(b.stake*b.odds);S.betsWon++;S.betBestOdds=Math.max(S.betBestOdds,b.odds);res.title='PARI GAGNÉ !';res.sub=w.name+' gagne · +'+coins+' pièces';res.col='#ffd23c'}
   else{res.title='PARI PERDU';res.sub=(w?w.name+' gagne':'personne ne gagne')+' · −'+b.stake+' pièces';res.col='#ff5a3c'}
   res.bet={won,coins,stake:b.stake,odds:b.odds,key:b.key};
   Prog.addCoins(coins);add('Spectateur',30);
   const lv=Prog.addXP(xp);Save.dirty();const ach=Ach.check();
   return{xp:Math.round(xp),coins,lines,lv,ach};
  }
  if(!p)return null;
  const st=p.st,dm=c.mode==='survival'?1:(DIFF_MULT[c.diff]||1);
  S.matches++;if(res.win===true)S.wins++;else if(res.win===false)S.losses++;
  S.kos+=st.kos;S.deaths+=st.deaths;S.bestCombo=Math.max(S.bestCombo,st.maxCombo);S.parries+=st.parries;S.supers+=st.supers;S.dmg+=Math.round(st.dmg);
  if(res.win===true&&st.deaths===0&&c.mode!=='training')S.perfect++;
  if(c.mode==='training'){add('Entraînement',Math.min(60,15+st.landed*0.2))}
  else{
   add('Participation',40);add('K.O. × '+st.kos,25*st.kos);if(res.win===true)add('Victoire',120);
   add('Meilleur combo · '+st.maxCombo,Math.min(150,st.maxCombo*4));add('Parades · '+st.parries,st.parries*8);add('Supers · '+st.supers,st.supers*10);
  }
  if(c.mode==='survival'){const sv=this.sv;add('Vagues · '+sv.wave,sv.wave*50);S.bestWave=Math.max(S.bestWave,sv.wave);S.bestScore=Math.max(S.bestScore,sv.score);res.score=sv.score;res.wave=sv.wave}
  if(c.mode==='arcade'&&this.arc){
   const a=this.arc;SAVE.arcade.best[a.diff]=Math.max(SAVE.arcade.best[a.diff]||0,a.stage+(res.win?1:0));
   if(res.win){add('Étape '+(a.stage+1),60*(a.stage+1));
    if(a.stage>=ARCADE.length-1){SAVE.arcade.done[a.diff]=true;add('Arcade terminée !',600);res.title='CHAMPION !';res.sub='arcade terminée en '+DIFF[a.diff].n;res.arcadeDone=true}
    else res.next=true}
  }
  if(c.mode!=='survival'&&c.mode!=='training'&&dm!==1)lines.push(['Difficulté '+DIFF[c.diff].n,'×'+dm]);
  xp*=dm;const coins=Math.round(xp/3);
  const lv=Prog.addXP(xp);Prog.addCoins(coins);Save.dirty();const ach=Ach.check();
  return{xp:Math.round(xp),coins:coins+lv.coins,lines,lv,ach};
 },
};

// ----- crochets du moteur -----
HOOK.hit=(t,a,dm,F,ko)=>{if(a&&a.human)Platform.haptic(F>8?'medium':'light');if(t.human){Platform.haptic(ko||F>8?'heavy':'medium');HUD.hurt()}};
HOOK.ko=(t,a)=>{hudDirty=true;if(Match.sv&&a&&a.pl&&Match.state==='play'){Match.sv.score+=100*Match.sv.wave+(a.combo>5?a.combo*10:0)}};
HOOK.parry=t=>{if(t.human)Platform.haptic('medium')};
HOOK.super=f=>{if(f.st)f.st.supers++};
HOOK.vanish=()=>{hudDirty=true};
HOOK.monsterDie=a=>{Match.monsterDead=true;if(a&&a.pl){SAVE.stats.monsters++;Save.dirty();Ach.soon()}};
HOOK.pickup=f=>{if(f.pl){SAVE.stats.pickups++;Save.dirty()}};
HOOK.event=()=>{if(Game.mode==='sandbox'){SAVE.stats.events++;Save.dirty();Ach.soon()}};
