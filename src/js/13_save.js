// ================= SAUVEGARDE, PROGRESSION, TENUES, SUCCÈS =================
const SAVE_KEY='baston.save.v2';
function defaultSave(){return{v:2,
 settings:{master:.85,music:.55,sfx:.9,quality:'auto',particles:1,shake:true,flashes:true,fps:false,haptics:true,ctlSize:1,ctlOpacity:.85,lefty:false,zoom:1,autoUpdate:true},
 profile:{xp:0,level:1,coins:250},
 unlocked:{BRAISE:true,OMBRE:true,ECLAT:true,VOLT:true},
 skins:{},skinSel:{},
 stats:{matches:0,wins:0,losses:0,kos:0,deaths:0,bestCombo:0,parries:0,supers:0,blocks:0,monsters:0,bets:0,betsWon:0,betBestOdds:0,playTime:0,events:0,throws:0,bestWave:0,bestScore:0,pickups:0,perfect:0,dmg:0},
 arcade:{best:{},done:{}},
 ach:{},setup:{},seenVersion:'',lastFighter:'BRAISE'}}
function mergeDeep(d,s){if(!s||typeof s!=='object')return d;for(const k in s){if(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])&&typeof s[k]==='object')mergeDeep(d[k],s[k]);else if(s[k]!==undefined)d[k]=s[k]}return d}
function loadSave(){try{const r=localStorage.getItem(SAVE_KEY);if(r)return mergeDeep(defaultSave(),JSON.parse(r))}catch(e){}return defaultSave()}
let SAVE=loadSave();
const Save={
 _t:0,
 dirty(){clearTimeout(this._t);this._t=setTimeout(()=>this.write(),500)},
 write(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}},
 reset(){const s=SAVE.settings;SAVE=defaultSave();SAVE.settings=s;SAVE.seenVersion=APP_VERSION;this.write()},
 exportCode(){return'BI2-'+btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))))},
 importCode(code){
  code=String(code||'').trim().replace(/^BI2-/,'');
  const d=JSON.parse(decodeURIComponent(escape(atob(code))));
  if(!d||d.v!==2||!d.profile||!d.stats)throw new Error('code invalide');
  SAVE=mergeDeep(defaultSave(),d);this.write();
 },
};

// ----- tenues (couleurs alternatives) : [id, nom, couleur, prix] -----
const SKINS={
 BRAISE:[['def','Classique',null,0],['cendre','Cendre','#ff9b7a',150],['magma','Magma','#ff2d55',250],['or','Or royal','#ffcf4a',400]],
 OMBRE:[['def','Classique',null,0],['minuit','Minuit','#5b7bff',150],['lagon','Lagon','#2de0c0',250],['spectre','Spectre','#e6f2ff',400]],
 ECLAT:[['def','Classique',null,0],['amethyste','Améthyste','#e07bff',150],['nebuleuse','Nébuleuse','#7b5cff',250],['solaire','Solaire','#ffb347',400]],
 VOLT:[['def','Classique',null,0],['plasma','Plasma','#c8ff3c',150],['ambre','Ambre','#ffa63c',250],['neon','Néon','#3cffd2',400]],
 JADE:[['def','Classique',null,0],['emeraude','Émeraude','#1fd17a',150],['menthe','Menthe','#9effc8',250],['toxique','Toxique','#c6ff3c',400]],
 NOVA:[['def','Classique',null,0],['corail','Corail','#ff7a7a',150],['lilas','Lilas','#d59bff',250],['aurore','Aurore','#ffa1d6',400]],
 TITAN:[['def','Classique',null,0],['acier','Acier','#a8b3c4',150],['rouille','Rouille','#c2552d',250],['obsidienne','Obsidienne','#8a7cff',400]],
 GIVRE:[['def','Classique',null,0],['blizzard','Blizzard','#ffffff',150],['glacier','Glacier','#7fd8ff',250],['boreal','Boréal','#8affd0',400]],
};
const Prog={
 need(l){return 120+(l-1)*90},
 isUnlocked(k){return !!SAVE.unlocked[k]},
 addCoins(n){SAVE.profile.coins=Math.max(0,Math.round(SAVE.profile.coins+n));Save.dirty();if(typeof UI!=='undefined')UI.refreshWallet()},
 addXP(x){
  const out={levels:[],unlocks:[],coins:0},P=SAVE.profile;P.xp+=Math.round(x);
  while(P.xp>=this.need(P.level)){P.xp-=this.need(P.level);P.level++;const c=60+P.level*15;P.coins+=c;out.coins+=c;out.levels.push(P.level);
   for(const k of ROSTER){const u=INFO[k].unlock;if(u&&!SAVE.unlocked[k]&&P.level>=u.lvl){SAVE.unlocked[k]=true;out.unlocks.push(k)}}}
  Save.dirty();return out;
 },
 buyFighter(k){const u=INFO[k].unlock;if(!u||SAVE.unlocked[k]||SAVE.profile.coins<u.coins)return false;SAVE.profile.coins-=u.coins;SAVE.unlocked[k]=true;Save.dirty();Ach.check();return true},
 owns(k,id){return id==='def'||(SAVE.skins[k]||[]).includes(id)},
 buySkin(k,id){const s=SKINS[k].find(x=>x[0]===id);if(!s||this.owns(k,id)||SAVE.profile.coins<s[3])return false;SAVE.profile.coins-=s[3];(SAVE.skins[k]=SAVE.skins[k]||[]).push(id);SAVE.skinSel[k]=id;Save.dirty();Ach.check();return true},
 skinColor(k){const id=SAVE.skinSel[k]||'def',s=SKINS[k].find(x=>x[0]===id);return s&&s[2]||ARCH[k].col},
 skinCount(){let n=0;for(const k in SAVE.skins)n+=SAVE.skins[k].length;return n},
};

// ----- succès -----
const ACHS=[
 {id:'first_ko',n:'Premier sang',d:'Mettre un adversaire K.O.',r:50,t:S=>S.kos>=1},
 {id:'first_win',n:'Première victoire',d:'Gagner un combat',r:100,t:S=>S.wins>=1},
 {id:'combo10',n:'Enchaîneur',d:'Réussir un combo de 10 coups',r:100,t:S=>S.bestCombo>=10,p:S=>[S.bestCombo,10]},
 {id:'combo25',n:'Déluge',d:'Réussir un combo de 25 coups',r:250,t:S=>S.bestCombo>=25,p:S=>[S.bestCombo,25]},
 {id:'parry10',n:'Mur d’acier',d:'Réussir 10 parades parfaites',r:150,t:S=>S.parries>=10,p:S=>[S.parries,10]},
 {id:'super1',n:'Puissance max',d:'Déclencher une super attaque',r:50,t:S=>S.supers>=1},
 {id:'monster',n:'Chasseur de monstre',d:'Porter le coup fatal au monstre',r:200,t:S=>S.monsters>=1},
 {id:'wave5',n:'Survivant',d:'Atteindre la vague 5 en Survie',r:150,t:S=>S.bestWave>=5,p:S=>[S.bestWave,5]},
 {id:'wave10',n:'Increvable',d:'Atteindre la vague 10 en Survie',r:400,t:S=>S.bestWave>=10,p:S=>[S.bestWave,10]},
 {id:'arcade',n:'Champion d’arcade',d:'Terminer le mode Arcade',r:300,t:()=>Object.keys(SAVE.arcade.done).length>0},
 {id:'arcade_leg',n:'Légende vivante',d:'Terminer l’Arcade en difficulté Légende',r:800,t:()=>!!SAVE.arcade.done.legende},
 {id:'bet1',n:'Flair',d:'Gagner un pari',r:50,t:S=>S.betsWon>=1},
 {id:'bet_big',n:'Coup de poker',d:'Gagner un pari à une cote de 4 ou plus',r:250,t:S=>S.betBestOdds>=4},
 {id:'ko100',n:'Centurion',d:'Infliger 100 K.O. au total',r:400,t:S=>S.kos>=100,p:S=>[S.kos,100]},
 {id:'matches10',n:'Habitué',d:'Jouer 10 parties',r:100,t:S=>S.matches>=10,p:S=>[S.matches,10]},
 {id:'matches50',n:'Pilier de la tour',d:'Jouer 50 parties',r:300,t:S=>S.matches>=50,p:S=>[S.matches,50]},
 {id:'perfect',n:'Intouchable',d:'Gagner un combat sans être mis K.O.',r:200,t:S=>S.perfect>=1},
 {id:'blocks',n:'Démolisseur',d:'Détruire 2 000 blocs',r:200,t:S=>S.blocks>=2000,p:S=>[S.blocks,2000]},
 {id:'chaos',n:'Maître du chaos',d:'Déclencher 25 événements',r:150,t:S=>S.events>=25,p:S=>[S.events,25]},
 {id:'throws',n:'Lanceur fou',d:'Lancer 20 stickmen du doigt',r:100,t:S=>S.throws>=20,p:S=>[S.throws,20]},
 {id:'pickups',n:'Opportuniste',d:'Ramasser 25 bonus',r:100,t:S=>S.pickups>=25,p:S=>[S.pickups,25]},
 {id:'collector',n:'Collectionneur',d:'Débloquer les 8 combattants',r:500,t:()=>ROSTER.every(k=>SAVE.unlocked[k]),p:()=>[ROSTER.filter(k=>SAVE.unlocked[k]).length,ROSTER.length]},
 {id:'fashion',n:'Garde-robe',d:'Acheter 5 tenues',r:200,t:()=>Prog.skinCount()>=5,p:()=>[Prog.skinCount(),5]},
 {id:'level10',n:'Vétéran',d:'Atteindre le niveau 10',r:300,t:()=>SAVE.profile.level>=10,p:()=>[SAVE.profile.level,10]},
];
const Ach={
 _t:0,
 soon(){clearTimeout(this._t);this._t=setTimeout(()=>this.check(),800)},
 check(){
  const S=SAVE.stats,got=[];
  for(const a of ACHS)if(!SAVE.ach[a.id]&&a.t(S)){SAVE.ach[a.id]=Date.now();SAVE.profile.coins+=a.r;got.push(a);
   if(typeof UI!=='undefined')UI.toast('Succès débloqué','<b>'+esc(a.n)+'</b> · +'+a.r+' pièces','#ffd23c','trophy');sfx('level',.8)}
  if(got.length){Save.dirty();if(typeof UI!=='undefined')UI.refreshWallet()}
  return got;
 },
 count(){return ACHS.filter(a=>SAVE.ach[a.id]).length},
};
