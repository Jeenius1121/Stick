// ================= MISES À JOUR EN DIRECT (OTA) =================
// L'APK embarque une version du jeu. Au lancement (et au retour dans l'appli), on lit
// update.json sur la dernière release GitHub. Si une version plus récente existe :
//  - même socle natif  -> on télécharge le bundle web (zip) et on l'installe sans réinstaller l'APK ;
//  - socle natif requis plus récent -> on propose de télécharger la nouvelle APK.
const Updater={
 st:'idle',info:null,bundle:null,progress:0,lastCheck:0,err:'',listening:false,
 init(){
  if(!Platform.native)return;const U=Platform.updater();if(!U)return;
  try{U.addListener('download',e=>{this.progress=Math.round(e.percent||0);this.emit()});this.listening=true}catch(e){}
  setTimeout(()=>this.check(false),3000);
 },
 onResume(){if(Platform.native&&this.st!=='downloading'&&Date.now()-this.lastCheck>20*60e3)this.check(false)},
 newer(a,b){const p=v=>String(v).split(/[.-]/).map(x=>parseInt(x,10)||0);const A=p(a),B=p(b);for(let i=0;i<3;i++){if((A[i]||0)>(B[i]||0))return true;if((A[i]||0)<(B[i]||0))return false}return false},
 async check(manual){
  if(!Platform.native){if(manual)UI.toast('Version navigateur','Les mises à jour automatiques concernent l’application Android.','#8b93a7','info');return}
  if(this.st==='checking'||this.st==='downloading')return;
  if(this.st==='ready'&&this.bundle){if(manual)this.prompt();return}
  this.st='checking';this.emit();this.lastCheck=Date.now();
  try{
   const info=await Platform.getJSON(UPDATE_URL);
   if(!info||!info.version||!info.bundle)throw new Error('réponse invalide');
   this.info=info;
   if(!this.newer(info.version,APP_VERSION)){this.st='uptodate';this.emit();if(manual)UI.toast('Déjà à jour','Tu as la dernière version (v'+esc(APP_VERSION)+').','#47f59a','check');return}
   if((info.minNative||1)>Platform.nativeBuild){this.st='native';this.emit();this.promptNative();return}
   this.st='available';this.emit();
   if(SAVE.settings.autoUpdate&&!manual)this.download(true);else this.prompt();
  }catch(e){this.st='error';this.err=String(e&&e.message||e);this.emit();if(manual)UI.toast('Vérification impossible','Pas de connexion ou serveur indisponible.','#ff8a6b','info')}
 },
 notes(){const i=this.info;return i?(i.title?`<p class="ct">${esc(i.title)}</p>`:'')+(i.notes&&i.notes.length?`<ul>${i.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''):''},
 prompt(){
  const i=this.info;if(!i)return;
  const ready=this.st==='ready';
  UI.modal({title:ready?'Mise à jour prête':'Mise à jour disponible',color:'#47f59a',
   html:`<p class="updv"><span>v${esc(APP_VERSION)}</span>${ic('arrow')}<b>v${esc(i.version)}</b>${i.bundle.size?`<small>${Math.max(1,Math.round(i.bundle.size/1024))} Ko</small>`:''}</p>${this.notes()}<div class="dlbar" data-upd="bar"><i></i></div><p class="dlst" data-upd="dl"></p>`,
   buttons:[{t:'Plus tard'},{t:ready?'Redémarrer':'Mettre à jour',cls:'primary',fn:()=>{if(this.st==='ready')this.apply();else this.download(false);return false}}],onOpen:()=>this.emit()});
 },
 promptNative(){
  const i=this.info;
  UI.modal({title:'Nouvelle version de l’application',color:'#ffd23c',
   html:`<p>La version <b>v${esc(i.version)}</b> demande d’installer une nouvelle APK. Installe-la par-dessus l’application actuelle : ta progression est conservée.</p><p class="small">Par sécurité, ton code de sauvegarde sera copié dans le presse-papiers. Si Android refuse l’installation, désinstalle l’ancienne version, installe la nouvelle puis utilise « Importer » à l’accueil.</p>${this.notes()}`,
   buttons:[{t:'Plus tard'},{t:'Télécharger l’APK',cls:'primary',fn:()=>{Save.write();Platform.copy(Save.exportCode()).then(ok=>{if(ok)UI.toast('Sauvegarde copiée','Ton code de sauvegarde est dans le presse-papiers.','#47f59a','save')});Platform.open(i.apk&&i.apk.url||RELEASES_URL+'/latest')}}]});
 },
 async download(silent){
  const U=Platform.updater(),i=this.info;if(!U||!i)return;
  this.st='downloading';this.progress=0;this.emit();
  try{
   const b=await U.download({url:i.bundle.url,version:i.version,checksum:i.bundle.checksum});
   this.bundle=b;this.st='ready';this.progress=100;this.emit();
   if(silent){try{await U.next({id:b.id})}catch(e){}
    UI.toast('Mise à jour v'+esc(i.version)+' prête','Elle s’installera au prochain lancement.','#47f59a','download',{t:'Redémarrer',fn:()=>this.apply()})}
   else this.apply();
  }catch(e){this.st='error';this.err=String(e&&e.message||e);this.emit();if(!silent)UI.toast('Échec du téléchargement','Réessaie plus tard.','#ff8a6b','info')}
 },
 async apply(){
  if(!this.bundle)return;
  if(Match.isPlayer()&&Match.state==='play'){UI.toast('Partie en cours','La mise à jour s’installera à la fin de la partie ou au prochain lancement.','#ffd23c','info');return}
  Save.write();UI.closeModal(true);
  try{await Platform.updater().set({id:this.bundle.id})}catch(e){UI.toast('Installation impossible',esc(String(e&&e.message||e)),'#ff8a6b','info')}
 },
 label(){
  switch(this.st){
   case 'checking':return'Recherche…';case 'uptodate':return'À jour';case 'available':return'v'+this.info.version+' disponible';
   case 'downloading':return'Téléchargement '+this.progress+' %';case 'ready':return'v'+this.info.version+' prête';
   case 'native':return'Nouvelle APK v'+this.info.version;case 'error':return'Hors ligne';default:return Platform.native?'—':'Version web';
  }
 },
 emit(){
  const lab=this.label(),hot=['available','ready','native'].includes(this.st);
  document.querySelectorAll('[data-upd="badge"]').forEach(e=>{e.textContent=hot?'MAJ':'';e.classList.toggle('hot',hot)});
  document.querySelectorAll('[data-upd="line"]').forEach(e=>{e.innerHTML=Platform.native?(hot?`<button class="link" data-act="installUpd">${ic('download')} ${esc(lab)}</button>`:esc(lab)):''});
  document.querySelectorAll('[data-upd="state"]').forEach(e=>{e.textContent=lab;e.className='updst '+this.st});
  document.querySelectorAll('[data-upd="install"]').forEach(e=>e.hidden=!hot);
  document.querySelectorAll('[data-upd="bar"]').forEach(e=>{e.style.setProperty('--p',this.progress+'%');e.classList.toggle('on',this.st==='downloading'||this.st==='ready')});
  document.querySelectorAll('[data-upd="dl"]').forEach(e=>e.textContent=this.st==='downloading'?'Téléchargement… '+this.progress+' %':this.st==='ready'?'Prête : le jeu va redémarrer.':this.st==='error'?'Erreur : '+this.err:'');
 },
};
