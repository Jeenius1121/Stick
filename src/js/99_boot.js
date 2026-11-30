// ================= DÉMARRAGE =================
function applySettings(){
 const S=SAVE.settings;
 FXC.shake=S.shake?1:0;FXC.flash=S.flashes?1:0.25;FXC.parts=S.particles;
 setQuality(S.quality);auVolumes();HUD.applyControls();
}
UI.init();HUD.init();Input.init();applySettings();
Match.start(attractCfg());
UI.go('boot',{reset:true});
requestAnimationFrame(t=>{last=t;frame(t)});
Platform.init().catch(()=>{}).finally(()=>{Platform.hideSplash();Updater.init()});
try{document.fonts&&document.fonts.ready.then(()=>{bgDirty=true})}catch(e){}
// accès de débogage (tests automatisés)
window.__B={step:n=>{for(let i=0;i<n;i++)step(1)},fighters,cam,Match,Game,UI,SAVE:()=>SAVE,Input,monster,PU,Updater,Platform,
 info:()=>fighters.map(f=>({n:f.name,k:f.key,st:f.state,m:f.mode,x:Math.round(f.x),y:Math.round(f.y),hits:f.hits,kos:f.kos,mv:f.move&&f.move.n,p:f.present,out:f.out,team:f.team,human:f.human})),
 ev:id=>{const e=EVENTS.find(e=>e.id===id);if(e&&(!e.ok||e.ok()))runEvent(e)},tap:(x,y)=>tapAction({x,y}),tool:id=>setTool(id),
 dbg:()=>({parts:parts.length,texts:texts.length,projs:projs.length,falling:falling.length,pu:PU.items.length,fighters:fighters.length})};
