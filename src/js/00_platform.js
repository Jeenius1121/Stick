// ================= PLATEFORME : application Android (Capacitor) ou navigateur =================
const CAP=window.Capacitor||null;
const NATIVE=!!(CAP&&typeof CAP.isNativePlatform==='function'&&CAP.isNativePlatform());
function plug(n){try{return NATIVE&&CAP.Plugins?CAP.Plugins[n]||null:null}catch(e){return null}}
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// le bundle courant est sain : sans cet appel, le module de mise à jour reviendrait à la version précédente
try{const U=plug('CapacitorUpdater');if(U)U.notifyAppReady().catch(()=>{})}catch(e){}

const Platform={
 native:NATIVE,
 nativeBuild:NATIVE_VERSION,nativeVersion:APP_VERSION,
 async init(){
  const SB=plug('StatusBar');if(SB){SB.setOverlaysWebView({overlay:true}).catch(()=>{});SB.hide().catch(()=>{})}
  const A=plug('App');
  if(A){
   try{const i=await A.getInfo();this.nativeBuild=parseInt(i.build,10)||NATIVE_VERSION;this.nativeVersion=i.version||APP_VERSION}catch(e){}
   A.addListener('backButton',()=>UI.back());
   A.addListener('appStateChange',s=>Game.onAppState(!!s.isActive));
  }
  document.addEventListener('visibilitychange',()=>Game.onAppState(!document.hidden));
 },
 hideSplash(){const S=plug('SplashScreen');if(S)S.hide({fadeOutDuration:250}).catch(()=>{})},
 haptic(kind='light'){
  if(!SAVE.settings.haptics)return;
  const H=plug('Haptics');
  if(H){H.impact({style:kind==='heavy'?'HEAVY':kind==='medium'?'MEDIUM':'LIGHT'}).catch(()=>{});return}
  try{navigator.vibrate&&navigator.vibrate(kind==='heavy'?35:kind==='medium'?18:8)}catch(e){}
 },
 async getJSON(url){
  const H=plug('CapacitorHttp');
  if(H){const r=await H.get({url,headers:{'Cache-Control':'no-cache'},responseType:'json',connectTimeout:12000,readTimeout:12000});
   if(r.status>=400)throw new Error('HTTP '+r.status);return typeof r.data==='string'?JSON.parse(r.data):r.data}
  const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return r.json();
 },
 open(url){const B=plug('Browser');if(B)B.open({url}).catch(()=>window.open(url,'_blank'));else window.open(url,'_blank','noopener')},
 exit(){const A=plug('App');if(A)A.exitApp()},
 async copy(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){}
  try{const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();return ok}catch(e){return false}
 },
 updater(){return plug('CapacitorUpdater')},
};
