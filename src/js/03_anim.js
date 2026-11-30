// ================= ANIM : squelette, poses, coups =================
// pose = [torse, tête, brasArrière haut, bas, brasAvant haut, bas, jambeArrière haut, bas, jambeAvant haut, bas] (degrés, regard à droite, 90 = vers le bas)
const POSES={
 stance:[-80,5,70,-80,40,-70,112,100,68,92],
 guard:[-86,10,20,-100,2,-95,118,104,62,86],
 jabW:[-78,0,70,-80,55,-85,115,102,66,92],
 jabH:[-70,0,75,-85,-2,0,122,106,58,86],
 crossW:[-86,0,100,-40,40,-70,114,100,68,92],
 crossH:[-62,0,-3,-2,80,20,126,110,58,88],
 hookW:[-95,0,60,-70,165,90,112,100,70,92],
 hookH:[-68,0,70,-60,-8,35,122,106,60,88],
 crouch:[-62,10,80,-40,60,-60,95,170,5,95],
 upW:[-66,10,70,-60,110,50,100,165,15,100],
 upH:[-98,-10,80,40,-84,-92,108,96,75,92],
 kickW:[-96,0,40,-80,30,-70,96,96,0,100],
 kickH:[-112,0,60,-60,20,-60,98,96,-6,-4],
 roundW:[-104,0,160,170,30,-60,96,96,-25,70],
 roundH:[-132,-10,150,185,60,20,100,94,-48,-46],
 spinH:[-118,0,170,190,120,150,96,94,-15,-12],
 sweepH:[-50,15,110,100,40,-40,88,175,8,4],
 kneeH:[-74,0,20,70,10,80,100,96,-45,60],
 elbowH:[-70,0,70,-70,-15,150,120,104,60,88],
 palmW:[-92,0,130,120,120,110,118,100,62,88],
 palmH:[-72,0,0,0,-4,-4,126,108,56,86],
 dashH:[-48,0,-2,-2,120,140,140,120,50,80],
 shoryuR:[-100,-15,80,30,-86,-92,100,92,10,95],
 taunt:[-92,-10,-120,-100,70,140,100,92,80,88],
 charge:[-88,15,120,100,112,95,125,105,55,80],
 beamF:[-80,0,2,2,0,0,128,108,54,84],
 grabR:[-70,0,10,10,5,5,122,106,60,88],
 holdUp:[-100,0,-60,-75,-55,-70,112,98,70,90],
 suplex:[-160,-20,-150,-160,-140,-150,70,95,85,100],
 hurt:[-112,-25,150,175,165,200,102,112,74,92],
 hurt2:[-42,20,85,60,70,40,112,100,70,95],
 jump:[-86,0,140,170,40,-30,125,165,25,110],
 tuck:[-70,10,60,-20,40,-40,-30,90,-20,100],
 fall:[-96,-5,-150,-170,-30,-60,105,125,70,92],
 airKickW:[-110,0,150,170,40,-40,110,200,-10,100],
 airKick:[-128,0,170,190,-40,-20,115,205,22,26],
 diveKick:[-150,0,175,200,200,190,150,225,52,52],
 airPunch:[-62,0,80,40,6,6,130,190,100,150],
 axeW:[-112,0,150,160,60,20,100,110,-100,-98],
 axeH:[-58,10,60,30,100,80,120,130,78,82],
 gpAir:[-90,0,80,85,85,92,-20,95,-10,100],
 slamL:[-25,20,85,95,80,88,95,170,10,95],
 cast:[-96,-15,60,30,-72,-80,112,100,68,92],
 spinAir:[-90,0,180,180,0,0,100,110,-5,-5],
 wallS:[-92,0,-110,-100,40,-40,120,140,60,110],
 headW:[-104,-15,70,-70,50,-70,115,100,66,92],
 headH:[-45,35,100,40,90,30,128,110,55,88],
 backfW:[-95,0,60,-70,150,-170,114,100,66,92],
 backfH:[-78,0,70,-70,-5,-25,120,104,60,88],
 bodyW:[-68,10,70,-60,140,110,108,140,30,100],
 bodyH:[-55,15,75,-60,25,-15,118,128,40,100],
 hammerW:[-102,-10,-100,-130,-95,-125,112,100,66,92],
 hammerH:[-40,25,45,85,35,80,128,110,52,90],
 lowW:[-90,0,60,-80,40,-70,100,98,35,130],
 lowH:[-100,0,70,-80,50,-70,100,96,50,54],
 sideW:[-100,0,50,-80,30,-60,96,96,-25,115],
 sideH:[-128,-5,70,-40,40,-30,100,96,-2,2],
 lariatH:[-52,0,120,140,-6,-4,140,118,50,80],
 shoulderH:[-30,25,95,30,85,25,140,116,45,85],
 flyKnee:[-78,0,130,160,60,-40,120,165,-60,60],
 flashK:[-85,0,140,170,120,150,105,120,-95,-92],
 millA:[-88,0,178,180,2,0,114,100,66,92],
 stompW:[-82,10,60,-60,40,-60,108,100,20,120],
 stompH:[-70,20,70,-60,50,-60,115,100,78,88],
 hayW:[-108,-5,30,-80,178,140,122,104,60,88],
 hayH:[-52,0,85,-40,-6,-6,130,112,52,86],
 crescW:[-100,0,150,170,40,-50,96,96,35,75],
 crescH:[-122,-5,150,175,60,30,100,94,-78,-74],
 dropK:[-168,0,200,215,190,205,8,10,-4,-2],
 bikeW:[-140,0,180,200,160,180,60,60,100,120],
 bikeH:[-165,10,190,210,170,190,80,80,-60,-55],
 elbowA:[-25,30,100,60,80,-110,60,120,40,110],
 judoA:[-62,10,-15,-10,-10,-5,120,104,60,88],
 judoB:[-25,20,-120,-150,-110,-140,125,110,50,90],
 judoC:[-28,25,60,85,55,80,125,110,50,90],
 win:[-92,-12,-125,-100,-58,-82,112,100,68,92],
 winB:[-86,-6,-100,-80,-75,-100,108,98,72,94],
};
const LIMB={head:0,neck:1,hip:2,e1:3,h1:4,e2:5,h2:6,k1:7,f1:8,k2:9,f2:10};
// ragdoll : [a,b,longueur,raideur]
const RC=[[0,1,9],[1,2,22],[1,3,13],[3,4,13],[1,5,13],[5,6,13],[2,7,16],[7,8,16],[2,9,16],[9,10,16],[0,2,31,.5],[7,9,12,.15]];

function joints(pose,x,y,face,sx,rot,out){
 const d=face*sx,A=pose;
 const cs=i=>Math.cos(A[i]*D2R)*d,sn=i=>Math.sin(A[i]*D2R);
 const k1x=cs(6)*16,k1y=sn(6)*16,f1x=k1x+cs(7)*16,f1y=k1y+sn(7)*16;
 const k2x=cs(8)*16,k2y=sn(8)*16,f2x=k2x+cs(9)*16,f2y=k2y+sn(9)*16;
 const drop=Math.max(f1y,f2y,8);
 const hx=x,hy=y-drop;
 const nx=cs(0)*22,ny=sn(0)*22;
 const ha=(A[0]+A[1])*D2R,hdx=nx+Math.cos(ha)*d*9,hdy=ny+Math.sin(ha)*9;
 const e1x=nx+cs(2)*13,e1y=ny+sn(2)*13,h1x=e1x+cs(3)*13,h1y=e1y+sn(3)*13;
 const e2x=nx+cs(4)*13,e2y=ny+sn(4)*13,h2x=e2x+cs(5)*13,h2y=e2y+sn(5)*13;
 const P=[[hdx,hdy],[nx,ny],[0,0],[e1x,e1y],[h1x,h1y],[e2x,e2y],[h2x,h2y],[k1x,k1y],[f1x,f1y],[k2x,k2y],[f2x,f2y]];
 if(rot){const cx=nx*.5,cy=ny*.5,c=Math.cos(rot),s=Math.sin(rot);
  for(const p of P){const px=p[0]-cx,py=p[1]-cy;p[0]=cx+px*c-py*s;p[1]=cy+px*s+py*c}}
 for(let i=0;i<11;i++){out[i].x=hx+P[i][0];out[i].y=hy+P[i][1]}
}

const MOVES={};
function M(n,o){
 o.n=n;let t=0;
 o.kf=o.k.map(([p,d,opt])=>{if(!POSES[p])throw new Error('pose '+p);const kf={p:POSES[p],start:t,dur:d,blend:typeof opt==='number'?opt:Math.min(d,4),hold:opt==='hold'};t+=d;return kf});
 o.total=t;o.h=o.h||[];o.v=o.v||[];o.ev=o.ev||[];
 o.firstHit=o.h.length?Math.min(...o.h.map(h=>h.f)):(o.fh??99);
 o.cancel=o.cancel??(o.h.length?Math.max(...o.h.map(h=>h.f+h.n)):o.total);
 o.air=o.air??0;o.rng=o.rng||[0,40];o.dy=o.dy||[-45,30];o.w=o.w??0;o.next=o.next||[];
 MOVES[n]=o;
}
// --- poings & pieds au sol
M('jab',{k:[['jabW',3],['jabH',6],['stance',7]],h:[{f:3,n:3,l:'h2',r:11,d:3,a:-8,b:3.5,g:.6,s:15,e:6}],v:[[2,2.2,0,'add']],rng:[0,36],dy:[-45,25],next:['cross','knee','elbow','frontkick','jab2','bodyblow','lowkick','backfist','flurry'],w:7});
M('jab2',{k:[['jabW',2],['jabH',5],['stance',6]],h:[{f:2,n:3,l:'h2',r:11,d:3,a:-8,b:3.6,g:.6,s:15,e:6}],v:[[1,2,0,'add']],rng:[0,36],dy:[-45,25],next:['cross','hook','uppercut']});
M('cross',{k:[['crossW',4],['crossH',7],['stance',8]],h:[{f:4,n:4,l:'h1',r:12,d:4,a:-12,b:4.5,g:.8,s:17,e:9}],v:[[3,3.5,0,'add']],rng:[0,40],dy:[-45,25],next:['hook','uppercut','frontkick','roundhouse','spinkick','grab','elbow','sweep','headbutt','haymaker','sidekick','crescent','hammer'],w:6});
M('hook',{k:[['hookW',6],['hookH',7],['stance',9]],h:[{f:6,n:4,l:'h2',r:13,d:6,a:-25,b:6,g:1.4,s:20,e:14,fx:'heavy'}],v:[[5,3,0,'add']],rng:[0,38],dy:[-45,25],next:['uppercut','spinkick','sweep','cross','dashpunch','bodyblow','headbutt','hammer'],w:5});
M('uppercut',{k:[['upW',6],['upH',10],['stance',9]],h:[{f:6,n:5,l:'h2',r:14,d:7,a:-84,b:10.5,g:1.2,s:30,e:18,fx:'heavy',launch:1}],v:[[6,1.5,-3,'add']],rng:[0,34],dy:[-40,25],next:['CHASE','CHASE','shoryu'],w:5});
M('frontkick',{k:[['kickW',6],['kickH',7],['stance',9]],h:[{f:6,n:4,l:'f2',r:13,d:6,a:-6,b:8,g:1.6,s:22,e:24,fx:'heavy'}],v:[[6,2,0,'add']],rng:[8,52],dy:[-40,25],next:['dashpunch','kiball','spinkick','shuriken','shoulder','lariat'],w:5});
M('roundhouse',{k:[['roundW',7],['roundH',8],['stance',10]],h:[{f:7,n:4,l:'f2',r:15,d:8,a:-38,b:8.5,g:1.7,s:24,e:18,fx:'heavy'}],rng:[10,50],dy:[-70,20],next:['dashpunch','tornado','CHASE'],w:5});
M('spinkick',{k:[['roundW',9],['spinH',8],['stance',11]],turn:[0,9,1],h:[{f:9,n:4,l:'f2',r:16,d:10,a:-18,b:11.5,g:2.1,s:30,e:34,fx:'heavy',launch:1}],v:[[8,3,0,'add']],rng:[10,54],dy:[-45,25],next:['dashpunch','kiball'],w:4});
M('sweep',{k:[['crouch',4],['sweepH',9],['crouch',5],['stance',6]],turn:[3,13,1],h:[{f:5,n:7,l:'f2',r:14,d:5,a:-75,b:7,g:1,s:30,e:10,trip:1}],rng:[0,48],dy:[-20,20],next:['CHASE','uppercut','stomp','hammer'],w:4});
M('knee',{k:[['kneeH',8],['stance',8]],h:[{f:2,n:4,l:'k2',r:13,d:6,a:-62,b:6.5,g:1.2,s:22,e:10}],v:[[1,2,-1,'add']],rng:[0,32],dy:[-45,20],next:['elbow','uppercut','grab','headbutt'],w:4});
M('elbow',{k:[['hookW',4],['elbowH',6],['stance',8]],h:[{f:4,n:4,l:'e2',r:13,d:5,a:-15,b:5.5,g:1,s:18,e:12}],v:[[3,3,0,'add']],rng:[0,32],dy:[-45,20],next:['uppercut','spinkick','hook'],w:4});
M('palm',{k:[['palmW',9],['palmH',10],['stance',10]],h:[{f:9,n:4,l:'h2',r:20,d:9,a:-14,b:11,g:2,s:28,e:38,fx:'energy',launch:1}],ev:[[9,'palmFx']],rng:[0,48],dy:[-45,25],cd:80,w:3,next:['kiball','teleport']});
M('dashpunch',{k:[['crouch',6],['dashH',14],['stance',10]],v:[[6,13,0,'keepx',16]],ghost:[6,20],h:[{f:6,n:11,l:'h1',r:14,d:9,a:-18,b:10.5,g:2,s:26,e:30,fx:'heavy',launch:1}],rng:[50,230],dy:[-35,30],cd:50,w:4});
M('shoryu',{k:[['crouch',5],['shoryuR',22],['fall',6]],turn:[5,27,2],v:[[5,2.5,-14.5,'set']],h:[{f:5,n:6,l:'h2',r:15,d:5,a:-86,b:6,g:.4,s:22,e:55,er:24},{f:12,n:9,l:'h2',r:16,d:7,a:-80,b:11,g:1.8,s:30,e:55,er:24,fx:'fire',launch:1}],rng:[0,34],dy:[-160,20],cd:70,w:3,fire:[5,27]});
M('tornado',{k:[['jump',4],['spinAir',30],['fall',6]],turn:[4,34,3],v:[[3,5.5,-7,'set']],float:[4,34],h:[6,12,18,24].map(f=>({f,n:3,l:'f2',r:17,d:3,a:-40,b:4,g:.3,s:20,e:12})).concat([{f:30,n:4,l:'f2',r:17,d:6,a:-25,b:10,g:1.8,s:28,e:20,fx:'heavy',launch:1}]),air:2,rng:[10,90],dy:[-70,30],cd:60,w:3});
M('groundslam',{k:[['jump',8],['gpAir',6],['gpAir',4,'hold'],['slamL',18],['stance',6]],v:[[1,1,-10,'set'],[9,0,15,'set']],ev:[['land','slamImpact']],rng:[0,140],dy:[-20,220],cd:120,w:2,fire:[9,18]});
M('airslam',{k:[['gpAir',6],['gpAir',4,'hold'],['slamL',18],['stance',6]],v:[[3,0,15,'set']],ev:[['land','slamImpact']],air:1,rng:[0,50],dy:[20,260],cd:100,w:2});
M('grab',{k:[['grabR',5],['grabR',6],['stance',8]],h:[{f:4,n:6,l:'h2',r:12,grab:1,unblock:1}],v:[[3,3,0,'add']],rng:[0,36],dy:[-20,20],w:5});
M('throwspin',{k:[['holdUp',4],['holdUp',22],['beamF',8],['stance',8]],turn:[3,27,2],ev:[[27,'release']]});
M('suplex',{k:[['grabR',4],['holdUp',8],['suplex',10],['suplex',10],['crouch',6],['stance',6]],ev:[[20,'releaseSuplex']]});
// --- nouveaux coups au corps à corps
M('headbutt',{k:[['headW',6],['headH',6],['stance',10]],h:[{f:6,n:4,l:'head',r:12,d:6,a:-10,b:6,g:1.2,s:26,e:8,fx:'heavy'}],v:[[5,3,0,'add']],rng:[0,32],dy:[-40,20],next:['hook','uppercut','grab','bodyblow','haymaker'],w:4});
M('backfist',{k:[['backfW',6],['backfH',6],['stance',9]],turn:[0,7,1],h:[{f:6,n:4,l:'h2',r:13,d:7,a:-15,b:7,g:1.4,s:22,e:14,fx:'heavy'}],v:[[5,2,0,'add']],rng:[0,40],dy:[-45,25],next:['spinkick','sidekick','crescent','dashpunch'],w:5});
M('bodyblow',{k:[['bodyW',5],['bodyH',6],['stance',9]],h:[{f:5,n:4,l:'h2',r:13,d:6,a:-35,b:5,g:1,s:30,e:10,hp:'hurt2'}],v:[[4,2.5,0,'add']],rng:[0,32],dy:[-30,20],next:['uppercut','headbutt','knee','hook','hammer','grab'],w:5});
M('hammer',{k:[['hammerW',9],['hammerH',7],['stance',10]],h:[{f:9,n:4,l:'h2',r:17,d:9,a:80,b:10,g:1.8,s:30,e:30,fx:'heavy',launch:1,spike:1}],rng:[0,40],dy:[-30,30],next:['CHASE','stomp'],w:4});
M('lowkick',{k:[['lowW',3],['lowH',5],['stance',7]],h:[{f:3,n:3,l:'f2',r:13,d:4,a:-50,b:4.5,g:.6,s:22,e:8,hp:'hurt2'}],rng:[0,44],dy:[-20,20],next:['cross','hook','roundhouse','sidekick','backfist','grab'],w:6});
M('sidekick',{k:[['sideW',7],['sideH',8],['stance',10]],h:[{f:7,n:4,l:'f2',r:14,d:9,a:-4,b:10,g:2.2,s:26,e:40,fx:'heavy',launch:1}],v:[[7,2,0,'add']],rng:[10,56],dy:[-40,25],next:['dashpunch','shoulder','lariat','kiball'],w:5});
M('lariat',{k:[['crouch',4],['lariatH',18],['stance',10]],v:[[4,8.5,0,'keepx',20]],ghost:[4,22],h:[{f:4,n:16,l:'h2',r:15,d:8,a:-70,b:10,g:1.5,s:26,e:20,fx:'heavy',launch:1}],rng:[40,170],dy:[-35,25],next:['stomp','hammer'],w:3,cd:40});
M('shoulder',{k:[['crouch',5],['shoulderH',14],['stance',9]],v:[[5,10,0,'keepx',15]],ghost:[5,19],h:[{f:5,n:11,l:'neck',off:[10,6],r:16,d:7,a:-25,b:9,g:1.8,s:24,e:30,fx:'heavy'}],rng:[30,150],dy:[-35,25],next:['uppercut','hook','haymaker'],w:3,cd:40});
M('flyknee',{k:[['crouch',4],['flyKnee',14],['fall',6]],v:[[4,5,-9,'set']],h:[{f:4,n:12,l:'k2',r:14,d:8,a:-72,b:10.5,g:1.6,s:28,e:20,fx:'heavy',launch:1}],rng:[20,90],dy:[-60,20],next:['CHASE','airpunch'],w:4});
M('flashkick',{k:[['crouch',4],['flashK',18],['fall',6]],v:[[4,-1.5,-10.5,'set']],rot:[4,22,1],h:[{f:6,n:10,l:'f2',r:17,d:9,a:-88,b:11,g:1.7,s:30,e:30,fx:'energy',launch:1}],rng:[0,40],dy:[-90,20],next:['CHASE','CHASE','airkick'],w:3,cd:50});
{const k=[['jabW',2]],h=[];let t=2;for(let i=0;i<5;i++){k.push([i%2?'crossH':'jabH',3,1]);const last=i===4;h.push({f:t,n:2.5,l:i%2?'h1':'h2',r:12,d:last?4:2,a:last?-15:-8,b:last?7:2.5,g:last?1.4:.2,s:16,e:5,noStop:last?0:1});t+=3}
 k.push(['stance',8]);M('flurry',{k,h,v:[[2,1.5,0,'keepx',16]],ghost:[2,17],rng:[0,34],dy:[-40,25],next:['uppercut','sidekick','haymaker','spinkick'],w:4})}
{const h=[];for(let i=0;i<8;i++)h.push({f:3+i*3,n:2.5,l:i%2?'h1':'h2',r:16,d:2,a:-35,b:4,g:.3,s:18,e:8,noStop:1});h.push({f:27,n:3,l:'h2',r:17,d:5,a:-30,b:9,g:1.6,s:26,e:14,fx:'heavy',launch:1});
 M('mill',{k:[['millA',30],['stance',8]],turn:[0,30,3],h,rng:[0,40],dy:[-40,25],next:['sidekick','uppercut'],w:3,cd:40})}
M('stomp',{k:[['stompW',7],['stompH',8],['stance',8]],h:[{f:7,n:4,l:'f2',off:[4,4],r:17,d:6,a:-70,b:5,g:.5,s:20,e:22,fx:'heavy'}],ev:[[7,'stompFx']],rng:[0,44],dy:[-30,30],req:'down',next:['stomp','hammer','uppercut'],w:5});
M('haymaker',{k:[['hayW',18],['hayH',9],['stance',12]],charge:[0,18],ev:[[0,'hayCharge']],h:[{f:18,n:5,l:'h2',r:16,d:13,a:-20,b:14,g:2.3,s:34,e:55,fx:'heavy',launch:1}],v:[[17,4,0,'add']],rng:[0,46],dy:[-45,25],next:['dashpunch','lariat'],w:3,cd:60});
M('crescent',{k:[['crescW',6],['crescH',8],['stance',10]],h:[{f:6,n:5,l:'f2',r:16,d:7,a:-55,b:8,g:1.5,s:24,e:18,fx:'heavy'}],rng:[8,50],dy:[-60,20],next:['sidekick','spinkick','dropkick'],w:4});
M('dropkick',{k:[['crouch',5],['dropK',16],['fall',10]],v:[[5,6.5,-7.5,'set']],ghost:[5,21],h:[{f:5,n:14,l:'f2',r:17,d:8,a:-12,b:11,g:2,s:28,e:30,fx:'heavy',launch:1}],rng:[30,110],dy:[-40,20],w:3,cd:40});
M('clinch',{k:[['grabR',3],['kneeH',6],['stance',4],['kneeH',6],['stance',4],['kneeH',6],['kickW',5],['kickH',8],['stance',8]],ev:[[5,'clinchHit'],[15,'clinchHit'],[25,'clinchHit'],[34,'clinchEnd']]});
M('judo',{k:[['judoA',5],['judoB',10],['judoC',8],['crouch',6],['stance',6]],ev:[[18,'judoRelease']]});
// --- aérien
M('airkick',{k:[['airKickW',4],['airKick',14],['fall',6]],v:[[4,5,1.5,'set']],h:[{f:4,n:10,l:'f2',r:14,d:6,a:-28,b:7,g:1.5,s:22,e:18}],air:1,rng:[0,64],dy:[-70,50],next:['airpunch','axe','airspin','bicycle'],w:6});
M('airpunch',{k:[['jabW',3],['airPunch',6],['fall',5]],h:[{f:3,n:4,l:'h2',r:12,d:4,a:-50,b:5.5,g:.8,s:20,e:8}],v:[[2,1.5,-2.5,'add']],air:1,rng:[0,40],dy:[-60,40],next:['airkick','airspin','axe','airpunch','bicycle','elbowdrop'],w:6});
M('airspin',{k:[['spinAir',20],['fall',5]],turn:[0,20,2],float:[0,20],h:[{f:2,n:4,l:'f2',r:15,d:3,a:-70,b:5,g:.3,s:20,e:8},{f:8,n:4,l:'f2',r:15,d:3,a:-70,b:5,g:.3,s:20,e:8},{f:14,n:5,l:'f2',r:16,d:5,a:-30,b:9,g:1.6,s:26,e:14,launch:1}],air:1,rng:[0,46],dy:[-60,40],next:['axe','airkick'],w:4});
M('axe',{k:[['axeW',8],['axeH',8],['fall',6]],float:[0,10],h:[{f:8,n:5,l:'f2',r:16,d:9,a:84,b:12,g:2,s:30,e:25,fx:'heavy',launch:1,spike:1}],air:1,rng:[0,42],dy:[-20,90],w:4});
M('divekick',{k:[['tuck',6],['diveKick',40,'hold'],['crouch',8],['stance',4]],v:[[6,8.5,10,'keep',46]],h:[{f:6,n:40,l:'f2',r:14,d:8,a:-35,b:9,g:1.8,s:24,e:30,fx:'heavy',launch:1}],ghost:[6,46],ev:[['land','diveLand']],air:1,rng:[30,220],dy:[30,280],w:4});
// --- spéciaux
M('bicycle',{k:[['bikeW',4],['bikeH',10],['fall',6]],float:[0,14],h:[{f:4,n:8,l:'f2',r:16,d:8,a:35,b:10,g:1.8,s:28,e:25,fx:'heavy',launch:1,spike:1}],air:1,rng:[0,46],dy:[-60,30],w:4});
M('elbowdrop',{k:[['elbowA',6],['elbowA',40,'hold'],['crouch',8],['stance',4]],v:[[6,2,12,'keep',46]],ghost:[6,46],h:[{f:6,n:40,l:'e2',r:15,d:8,a:70,b:10,g:1.6,s:28,e:30,fx:'heavy',launch:1,spike:1}],ev:[['land','diveLand']],air:1,rng:[0,90],dy:[30,260],next:['stomp'],w:3});
M('kiball',{k:[['palmW',10],['palmH',12],['stance',8]],ev:[[10,'kiball']],air:2,rng:[70,700],dy:[-40,40],cd:70,w:4,next:['dashpunch']});
M('shuriken',{k:[['jabW',4],['jabH',6],['stance',6]],ev:[[4,'shuriken']],air:2,rng:[60,700],dy:[-50,50],cd:60,w:4});
M('beam',{k:[['charge',46],['beamF',52],['stance',14]],ev:[[0,'chargeFx'],[46,'beam']],float:[0,98],air:2,rng:[60,900],dy:[-35,35],cd:420,cost:50,w:3});
M('lightning',{k:[['cast',22],['cast',16],['stance',10]],ev:[[0,'castFx'],[2,'lightningMark'],[22,'lightning']],rng:[0,900],dy:[-60,60],cd:240,w:3});
M('teleport',{k:[['stance',12],['stance',3]],ev:[[0,'vanish'],[12,'appear']],rng:[60,500],dy:[-60,40],cd:150,w:2,next:['spinkick','uppercut','hook','sweep']});
M('rush',{k:[['charge',18],['dashH',14],['stance',10]],ev:[[0,'superFx']],v:[[18,15,0,'keepx',30]],ghost:[18,32],h:[{f:18,n:12,l:'h1',r:16,rush:1,unblock:1}],rng:[30,260],dy:[-40,40],cost:100,sup:1,w:3});
M('meteor',{k:[['charge',14],['jump',12],['tuck',16],['diveKick',60,'hold'],['slamL',20],['stance',6]],ev:[[0,'superFx'],[14,'meteorJump'],[42,'meteorDive'],['land','meteorImpact']],h:[{f:42,n:60,l:'f2',r:20,d:8,a:-50,b:10,g:1.5,s:26,e:40,fx:'fire',launch:1}],rng:[0,600],dy:[-120,240],cost:100,sup:1,w:2,fire:[14,102]});
{const k=[],ev=[];let t=0;for(let i=0;i<12;i++){k.push([i%2?'crossH':'jabH',3,1]);ev.push([t+1,'rushHit']);t+=3}
 k.push(['roundW',6],['spinH',10],['stance',10]);ev.push([t+7,'rushFinish']);M('rushcombo',{k,ev,turn:[t,t+7,1],ghost:[0,t+16]})}
M('superjump',{k:[['crouch',9],['jump',24],['tuck',10]],v:[[9,0,-17.2,'set']],ghost:[9,30],h:[{f:9,n:20,l:'head',r:16,er:24,d:6,a:-80,b:8,g:1,s:20,e:140,fx:'heavy',launch:1}],ev:[[0,'sjCharge'],[9,'sjGo']]});
M('burst',{k:[['charge',6],['palmH',14],['stance',8]],ev:[[6,'burst']],inv:[0,12]});
M('backflip',{k:[['tuck',20],['crouch',6]],v:[[0,-4.5,-8.5,'set']],rot:[0,20,1],inv:[0,14]});
M('roll',{k:[['crouch',18],['stance',4]],v:[[0,7,0,'keepx',16]],rot:[0,18,-1],inv:[0,14]});
M('taunt',{k:[['taunt',50],['stance',8]]});
M('chargeup',{k:[['charge',60],['stance',6]],ev:[[0,'auraStart']]});
M('victory',{k:[['win',14],['winB',12],['win',12],['winB',12],['win',40],['stance',8]]});
const MOVE_AI=Object.values(MOVES).filter(m=>m.w>0&&!m.sup);
