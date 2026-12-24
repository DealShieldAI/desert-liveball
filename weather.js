/* ---------- weather in king of the court, from round 20: wind, then dust storms ---------- */
// About one round in three: a coin toss after a clear round, never two in a row. Round 20 always opens with wind and round 35 with dust.
function forecast(n,lv,want){const round=n+1;if(!want&&round<20)return null;const v=.6+clamp((round-20)/80,0,1)*.8,soft=RIVALS[lv].k==='tar'?.6:1,windy={k:'wind',dir:Math.random()<.5?-1:1,v:v*soft},dusty={k:'dust',t:0};
  if(want)return{wind:windy,dust:dusty}[want]||null;if(round>20&&round<24||round===31||round===34||round>40&&round<100&&round%10===1||round===100)return null;if(round===20)return windy;if(round===35)return dusty;
  if(S.wx||Math.random()<.5)return null;
  // The owl's ball already goes dark, so she only plays in the dust from round 60.
  return round<35||Math.random()<.5||RIVALS[lv].k==='owl'&&round<60?windy:dusty}
{const pick0=pick,begin0=begin;pick=function(){const lv=pick0();S.wx=forecast(S.n,lv);return lv};begin=function(k){S.wx=null;begin0(k)}}
// Up on the mountain it snows instead.
const grit=()=>PLACES[place()]?.snow?'SNOW':'DUST';
const live=()=>S.mode==='play'||S.mode==='ready'||S.mode==='point';

/* ---------- the scoreboard ---------- */
const arrow=(x,y,d,col,k=1)=>{lx.fillStyle=col;for(let r=0;r<7;r++){const o=3-Math.abs(r-3);lx.fillRect(Math.round(d>0?x+o*k:x+(3-o)*k),y+r*k,2*k,k)}};
{const plain=takeover;takeover=function(e){if(!e.wx)return plain(e);const a=now()-e.n0,d=e.wx.dir,col=e.wx.k==='wind'?L1.cyan:L1.amber;
    if(e.wx.k==='wind'){if(!calm)for(let i=0;i<9;i++){const u=((a*(34+i*5)+i*31)%(LW+20))-10,x=d>0?u:LW-u;lx.fillStyle='#123c49';lx.fillRect(Math.round(x),(i*7+2)%LH,8,1)}
      dots('WIND',d>0?3:33,2,col,2);const on=calm?3:a*7%4|0;for(let i=0;i<3;i++)arrow(d>0?48+i*9:22-i*9,5,d,i<on||calm?L1.yellow:'#4a4712',1);dots('ADVISORY',(LW-wide('ADVISORY'))/2,20,a%.5<.32||calm?L1.white:'#6b6256')}
    else{if(!calm)for(let i=0;i<60;i++){lx.fillStyle=i%3?'#4a2f10':'#7a4d18';lx.fillRect(Math.round((hash(i,3)*LW+a*(20+hash(i,4)*50))%LW),Math.round(hash(i,5)*LH),2,1)}
      dots(grit(),(LW-wide(grit(),2))/2,1,col,2);dots('STORM',(LW-wide('STORM',2))/2,16,a%.5<.32||calm?col:'#7a5312',2)}}
  // The arrow stays up beside your score for the whole round.
  const s0=scores;scores=function(){s0();const w=wx();if(!w)return;if(w.k==='wind'){const on=calm?2:now()*4%3|0;for(let i=0;i<3;i++)arrow(w.dir>0?34+i*6:46-i*6,2,w.dir,i===on||calm?L1.cyan:'#17505f')}else dots(grit(),38,2,dusk()>.05&&!calm&&now()%.5<.25?'#7a5312':L1.amber)};
  // The weather is announced as the round starts, and again when you come back from a break. Then the challenger, as always.
  const start0=start;start=function(keep){start0(keep);const w=wx();if(!w)return;const next=BD.cur;w.t=0;BD.q.length=0;BD.cur={t:'',theme:'big',s:2.2,wx:w,t0:S.t,n0:now()};if(next)BD.q.push(next);S.wait+=2.2;$('say').textContent=w.k==='wind'?'Wind advisory, blowing '+(w.dir>0?'right':'left'):grit()==='SNOW'?'Snow storm':'Dust storm'}}

/* ---------- the dust: rolls in, hides the far side for a few seconds, clears ---------- */
// First gust a moment into the round. Later rounds bring slightly longer gusts, with shorter breaks between them.
const dusk=()=>{const w=wx();if(!w||w.k!=='dust'||S.mode!=='play'&&S.mode!=='point'&&S.mode!=='replay')return 0;if(S.mode==='replay')return 0;const g=clamp((S.n-34)/65,0,1),on=3.2+1.4*g,off=5.5-1.3*g,t=w.t-2.2;if(t<0)return 0;const u=t%(on+off);return clamp(Math.min(u/.7,(on-u)/.8),0,1)};
let cloud=null;function puffs2(){cloud=document.createElement('canvas');cloud.width=512;cloud.height=192;const c=cloud.getContext('2d');for(let i=0;i<150;i++){const x=hash(i,21)*512,y=hash(i,22)*170+11,r=24+hash(i,23)*46,col=['240,196,140','222,164,108','250,220,172','204,140,92'][i%4];for(const o of[-512,0,512]){const g=c.createRadialGradient(x+o,y,0,x+o,y,r);g.addColorStop(0,`rgba(${col},.5)`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x+o-r,y-r,r*2,r*2)}}}
// Painted small and stretched, which is quick on a phone and keeps the edges soft. The top rolls like a real wall of dust.
const haze=document.createElement('canvas');
function dust(){const k=dusk();if(!k)return;if(!cloud)puffs2();const b=boardAt(),top=b.y+b.h*1.04,bot=P(0,0,NET)[1]+H*.02,h=bot-top,q=.3,w=Math.ceil(W*q),t=calm?0:S.t,c=haze.getContext('2d'),hh=Math.ceil(h*q);
  if(haze.width!==w||haze.height!==hh){haze.width=w;haze.height=hh}c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,w,hh);const pale=PLACES[place()]?.haze;c.fillStyle=nt?pale?'#8f86bd':'#6d5590':pale||'#e0aa72';
  const mid=Math.abs,roll2=x=>{const e=mid(x-w/2)/w,u=x/w*(W/H+.6);return hh*(.03+(.5-Math.min(.5,e))*.02+.1*mid(Math.sin(u*7+t*.9))*(.3+e*1.4)+.05*mid(Math.sin(u*17-t*1.3)))};
  c.beginPath();c.moveTo(0,hh);for(let x=0;x<=w;x+=4)c.lineTo(x,roll2(x));c.lineTo(w+4,hh);c.fill();
  c.globalCompositeOperation='source-atop';const cw=Math.max(w,hh*2.4);for(const[sp,y,a]of[[.16,-.1,1],[.3,.12,.8]]){const x=Math.round(-((t*sp+y+1)%1)*cw);c.globalAlpha=a*(pale?.16:nt?.4:1);for(let i=0;i<3;i++)if(x+i*cw<w)c.drawImage(cloud,Math.round(x+i*cw),hh*y,Math.ceil(cw)+1,hh*1.15)}
  c.globalAlpha=1;c.globalCompositeOperation='destination-out';const g=c.createLinearGradient(0,0,0,hh);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(.1,'rgba(0,0,0,0)');g.addColorStop(.88,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');c.fillStyle=g;c.fillRect(0,0,w,hh);
  cx.save();cx.globalAlpha=k*.97;cx.imageSmoothingEnabled=true;cx.drawImage(haze,0,top,W,h);cx.restore()}
{const net0=net;net=function(){dust();net0()}}

/* ---------- things blowing past, and windmills ---------- */
const VANE={mask:null,a:0};
// The windmills stand behind the palms, the fence and the stands, so keep a cut-out of whatever is in front of them.
{const scene0=scene;scene=function(c){scene0(c);VANE.on=turning();if(!VANE.on)return;const far=P(0,0,46)[1],q=bg.width/W,m=VANE.mask=document.createElement('canvas');VANE.y=far-H*.14;VANE.h=H*.14;VANE.x=W*.36;VANE.w=W*.46;m.width=Math.ceil(VANE.w*q);m.height=Math.ceil(VANE.h*q);VANE.o=document.createElement('canvas');VANE.o.width=m.width;VANE.o.height=m.height;
    const o=m.getContext('2d');o.setTransform(q,0,0,q,-VANE.x*q,-VANE.y*q);const a=P(0,0,33),top=a[1]-a[2]*2.9,keep=holes;for(let i=0;i<W/18;i++)oval(o,i*18+6,top+2,13,6+(i*7%9),'#000');for(const[x,h,l]of[[.79,.17,-1],[.9,.19,-1]])palm(o,W*x,top+4,H*h,l);if(W>H){const X=W*.73,h=H*.2;line(o,[[X,top],[X,top-h]],3,'#000')}boardFrame(o);holes=keep;
    o.fillStyle='#000';o.fillRect(0,top-2,W,H);for(const s of[-1,1])poly(o,[P(s*rowX(ROWS),rowY(ROWS-1)+.95,Z0),P(s*rowX(ROWS),rowY(ROWS-1)+.95,Z1),P(s*rowX(ROWS),0,Z1),P(s*rowX(ROWS),0,Z0)],'#000');VANE.far=far;VANE.col=['#fff8ea','#fff0df','#7a78b8'][phase()]};
  const stadium0=stadium;stadium=function(){vanes();stadium0()}}
function vanes(){if(!VANE.on||!VANE.mask)return;const w=Math.abs(wind()),dt=clamp(S.t-(VANE.t??S.t),0,.05);VANE.t=S.t;VANE.a+=dt*(w?7+w*5:.8)*(wind()<0?-1:1);
  const o=VANE.o.getContext('2d'),q=bg.width/W;o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='source-over';o.clearRect(0,0,VANE.o.width,VANE.o.height);o.setTransform(q,0,0,q,-VANE.x*q,-VANE.y*q);o.strokeStyle=VANE.col;o.lineWidth=1.3;o.lineCap='round';o.beginPath();
  for(let i=0;i<7;i++){const x=W*(.4+i*.062),h=H*(.045+(i%3)*.012);for(let k=0;k<3;k++){const a=i+k*2.094+VANE.a*(1+i%3*.12);o.moveTo(x,VANE.far-h);o.lineTo(x+Math.cos(a)*h*.45,VANE.far-h+Math.sin(a)*h*.45)}}o.stroke();o.setTransform(1,0,0,1,0,0);o.globalCompositeOperation='destination-out';o.drawImage(VANE.mask,0,0);cx.drawImage(VANE.o,VANE.x,VANE.y,VANE.w,VANE.h)}
// Streaks of wind and bits of grit across the court. A few cheap lines, drawn behind the ball.
{const front0=stadiumFront;stadiumFront=function(){front0();const w=wx();if(calm||!w||!live())return;const windy=w.k==='wind',k=windy?1:dusk();if(!k)return;const d=windy?w.dir:1,v=windy?w.v:1;cx.save();cx.lineCap='round';cx.strokeStyle=nt?'#c9b8ff':windy?'#fff8ea':'#f3cf98';
    for(let i=0;i<14;i++){const L=W*(.05+hash(i,31)*.09),sp=W*(.55+hash(i,32)*.5)*(.7+v*.4),span=W+L*2,u=(S.t*sp+hash(i,33)*span)%span-L,x=d>0?u:W-u,y=H*(.36+hash(i,34)*.6)+Math.sin(S.t*2+i)*H*.008;cx.globalAlpha=k*(.12+hash(i,35)*.2);cx.lineWidth=1+hash(i,36)*1.6;cx.beginPath();cx.moveTo(x-d*L,y+3);cx.quadraticCurveTo(x-d*L*.5,y-4,x,y);cx.stroke()}cx.restore()}}

/* ---------- the sound of it, and the clock ---------- */
let gust=null;function hush(){if(!gust)return;const g=gust;gust=null;try{g.g.gain.setTargetAtTime(.0001,g.ac.currentTime,.25);g.s.stop(g.ac.currentTime+1.2)}catch(e){}}
function blowing(v){if(gust&&(gust.ac!==ac||!v||mute))hush();if(!ac||mute||!v)return;
  if(!gust){const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let y=0;for(let i=0;i<n;i++){y+=.12*(Math.random()*2-1-y);d[i]=y*3*(.62+.38*Math.sin(i/n*12.566)*Math.sin(i/n*31.416))}const f=ac.sampleRate*.05|0;for(let i=0;i<f;i++){d[i]*=i/f;d[n-1-i]*=i/f}
    const s=ac.createBufferSource(),f1=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=true;f1.type='bandpass';f1.frequency.value=420;f1.Q.value=.6;g.gain.value=.0001;s.connect(f1).connect(g).connect(ac.destination);s.start();gust={s,g,ac,v:0}}
  if(Math.abs(gust.v-v)>.004){gust.v=v;gust.g.gain.setTargetAtTime(v,ac.currentTime,.3)}}
{const step0=step;step=function(h){step0(h);const w=wx();if(w&&w.k==='dust'&&S.mode==='play')w.t+=h;blowing(!w||!live()?0:w.k==='wind'?.05+w.v*.05:.035+dusk()*.09)};
  // First time in each kind of weather, one line of help.
  let felt=store('dl-sky')||'';const over0=over;over=function(won){const w=wx();if(w&&!felt.includes(w.k))store('dl-sky',felt+=w.k+' ');over0(won)};
  coach.push(()=>{const w=wx();if(!w||felt.includes(w.k)||S.rally>8)return;return w.k==='wind'?'Your shots drift '+(w.dir>0?'right':'left')+'. Aim a little '+(w.dir>0?'left':'right')+'.':dusk()>.3?'Trust the ring. The ball comes out of the '+grit().toLowerCase()+' at the net.':''})}
