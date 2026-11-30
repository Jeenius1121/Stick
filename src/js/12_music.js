// ================= MUSIQUE PROCÉDURALE (séquenceur Web Audio) =================
const midi=n=>440*Math.pow(2,(n-69)/12);
const R16=s=>s.replace(/\s/g,'').split('').map(c=>c==='.'?0:+c||1);
// accords en notes MIDI ; motifs de 16 pas (x = coup, chiffre = intensité/indice)
const TRACKS={
 menu:{bpm:98,chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],
  kick:R16('x.......x.x.....'),snare:R16('....x.......x...'),hat:R16('..x...x...x...xx'),
  bass:R16('x..x..x...x..x..'),bassLen:2.2,arp:[0,1,2,4,2,1,0,1,2,4,5,4,2,1,2,4],arpVol:.05,pad:.032,lead:null},
 fight:{bpm:140,chords:[[52,55,59],[48,52,55],[50,54,57],[47,51,54]],
  kick:R16('x...x...x...x..x'),snare:R16('....x.......x...'),hat:R16('xxxxxxxxxxxxxxxx'),
  bass:R16('x.xxx.xxx.xxx.xx'),bassLen:.9,arp:[0,2,4,2,0,2,5,2,0,2,4,2,5,4,2,1],arpVol:.045,pad:.018,
  lead:[[0,4,7],[2,2,0],[4,4,4],[6,2,2],[8,4,7],[12,4,6]]},
 boss:{bpm:152,chords:[[48,51,55],[44,48,51],[46,50,53],[43,47,50]],
  kick:R16('x.x.x...x.x.x..x'),snare:R16('....x.......x.x.'),hat:R16('x.xxx.xxx.xxx.xx'),
  bass:R16('xxxxxxxxxxxxxxxx'),bassLen:.7,arp:[0,1,2,1,0,1,2,4,0,1,2,1,4,2,1,0],arpVol:.04,pad:.022,
  lead:[[0,6,7],[6,2,6],[8,6,3],[14,2,2]]},
};
const MUSIC={
 name:'',tr:null,step:0,next:0,iv:0,
 play(name){
  if(this.name===name)return;this.name=name;this.tr=TRACKS[name]||null;this.step=0;
  if(AU.ready)this.next=AU.ctx.currentTime+0.06;
  if(!this.iv)this.iv=setInterval(()=>this.tick(),30);
 },
 stop(){this.name='';this.tr=null},
 tick(){
  if(!AU.ready||!this.tr||AU.ctx.state!=='running'||SAVE.settings.music<=0)return;
  const c=AU.ctx,spb=60/this.tr.bpm/4;
  if(this.next<c.currentTime-0.2)this.next=c.currentTime+0.02;
  while(this.next<c.currentTime+0.14){this.play16(this.step,this.next,spb);this.step++;this.next+=spb}
 },
 play16(i,t,spb){
  const T=this.tr,s=i%16,bar=Math.floor(i/16)%T.chords.length,ch=T.chords[bar];
  try{
   if(T.kick[s])this.kick(t);
   if(T.snare[s])this.snare(t);
   if(T.hat[s])this.hat(t,s%4===2?.07:.035);
   if(T.bass[s])this.bass(midi(ch[s%8===6&&T.bpm>120?1:0]-12),t,spb*T.bassLen);
   if(T.arp){const a=T.arp[s],n=ch[a%3]+12*(1+Math.floor(a/3));this.pluck(midi(n),t,spb*1.6,T.arpVol)}
   if(s===0&&T.pad)this.pad(ch,t,spb*16,T.pad);
   if(T.lead&&bar%2===1)for(const [st,len,deg] of T.lead)if(st===s){const n=ch[deg%3]+12*(2+Math.floor(deg/3));this.lead(midi(n),t,spb*len)}
  }catch(e){}
 },
 env(g,t,a,v,d){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)},
 kick(t){const c=AU.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(42,t+0.22);this.env(g,t,0.004,0.55,0.26);o.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+0.32)},
 snare(t){const c=AU.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;f.type='bandpass';f.frequency.value=1900;f.Q.value=.8;this.env(g,t,0.002,0.22,0.16);s.connect(f);f.connect(g);g.connect(AU.mus);s.start(t,Math.random()*0.5);s.stop(t+0.2);
  const o=c.createOscillator(),g2=c.createGain();o.type='triangle';o.frequency.setValueAtTime(200,t);o.frequency.exponentialRampToValueAtTime(120,t+0.1);this.env(g2,t,0.002,0.12,0.1);o.connect(g2);g2.connect(AU.mus);o.start(t);o.stop(t+0.14)},
 hat(t,v){const c=AU.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=AU.nb;f.type='highpass';f.frequency.value=7500;this.env(g,t,0.001,v,0.045);s.connect(f);f.connect(g);g.connect(AU.mus);s.start(t,Math.random()*0.5);s.stop(t+0.07)},
 bass(fr,t,d){const c=AU.ctx,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o.frequency.value=fr;f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(220,t+d);f.Q.value=3;this.env(g,t,0.006,0.16,d);o.connect(f);f.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+d+0.05)},
 pluck(fr,t,d,v){const c=AU.ctx,o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='square';o.frequency.value=fr;f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(600,t+d);this.env(g,t,0.003,v,d);o.connect(f);f.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+d+0.05)},
 lead(fr,t,d){const c=AU.ctx,o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='sawtooth';o.frequency.value=fr;o2.frequency.value=fr*1.006;f.type='lowpass';f.frequency.value=2400;this.env(g,t,0.02,0.05,d*0.95);o.connect(f);o2.connect(f);f.connect(g);g.connect(AU.mus);o.start(t);o2.start(t);o.stop(t+d+0.05);o2.stop(t+d+0.05)},
 pad(ch,t,d,v){const c=AU.ctx,f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=1100;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+d*0.25);g.gain.linearRampToValueAtTime(v*0.8,t+d*0.8);g.gain.linearRampToValueAtTime(0.0001,t+d*1.02);f.connect(g);g.connect(AU.mus);
  for(const n of ch)for(const det of [-6,6]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=midi(n);o.detune.value=det;o.connect(f);o.start(t);o.stop(t+d*1.05)}},
};
