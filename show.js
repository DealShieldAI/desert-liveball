/* ---------- calls, announcements, and the sound of the ball ---------- */
{document.head.insertAdjacentHTML('beforeend','<style>#score,#ms,#rally{position:absolute!important;width:1px;height:1px;padding:0!important;overflow:hidden;clip-path:inset(50%);white-space:nowrap}#say{top:64px;font-size:clamp(26px,5vw,44px)}@media(min-width:760px){#say{top:12px;padding:0 220px}}@media(min-width:520px){#tabs{grid-template-columns:repeat(10,auto)}#tabs button{font-size:13px;padding:0 5px}}</style>');
  // Calls go up on the scoreboard. Everything else, like your timing, still floats over the court.
  const float=say,who=w=>w==='you'?'You':w;
  say=function(t,s){const m=/(\d+) mph/.exec(t),b=S.ball,name=RIVALS[S.lv].n;let x;
    if(m&&b){BD.mph=+m[1];BD.by=b.by;BD.at=S.t}
    const up=(...a)=>{put3(...a);$('say').textContent=t;$('say').classList.remove('on')};
    if(/^Ace/.test(t))return up('Ace!',(b.by==='you'?'You, ':'')+m[1]+' mph',b.by==='you'?'ace':'them',1.35);
    if(t==='Winner!')return up('Winner!','You','win',1.3);if(t==='Passed you')return up('Winner!',name,'them',1.3);
    if(t==='Out!')return CALL.t=S.t,call('out',.1),up('Out!',b&&b.by==='you'?'':'Your point','miss',1.2);
    if(t==='Into the net')return up('Net',b&&b.by==='you'?'':'Your point','miss',1.2);
    if(t==='Fault'||t==='Double fault')return CALL.t=S.t,call(t==='Fault'?'fault':'double',.1),up(t,t==='Fault'?'Second serve':S.match&&S.match.p&&b&&b.by!=='you'?'Your point':'','miss',1.1);
    if(t==='Second serve')return up(t,'','miss',.9);
    if(x=/^(Match|Set|Break) point$/.exec(t))return up(t,'','big',1.2);
    if(t==='Tiebreak!')return up(t,'First to 7','game',1.6);
    if(x=/^Game to (.+)$/.exec(t))return up('Game',who(x[1]),'game',1.5);if(x=/^Set to (.+), (.+)$/.exec(t))return up('Set',who(x[1])+', '+x[2],'game',1.6);
    if(x=/^(Next|First up): (.+)$/.exec(t))return up(x[2],x[1]==='Next'?'Next up':'First up','game',1.35);if(x=/^Lights out! Next: (.+)$/.exec(t))return up('Lights out!',x[1],'win',1.4);
    if(x=/^First to (\d)$/.exec(t))return up(t,'vs '+name,'game',.9);if(/serves? first$/.test(t))return up('Play!',/^You/.test(t)?'You serve':'They serve','game',1.5);
    if(m){t=t.replace(/,? ?\d+ mph!?/,'');if(!t)return}
    float(t,s)};
  const point0=point;point=function(won,why){lastWhy=why;const was=S.mode,b=S.ball,net=why==='Into the net';point0(won,why);if(was!=='play')return;
    if(net){netSound();const k=KIDS[0];if(k.go===undefined&&b){k.go=1;k.wait=.5}}
    if(S.mode==='point'&&S.match&&(S.next==='win'||S.next==='lose'))put3('Game, set, match',won?'You':RIVALS[S.lv].n,won?'win':'them',9,true),call('match',1.1)};
  const step0=step;step=function(h){step0(h);if(S.mode!=='replay')kidStep(h)};
  const start0=start;start=function(k){BD.cur=null;BD.q.length=0;start0(k);warm()};const play0=play;play=function(m){BD.cur=null;BD.q.length=0;BD.mph=0;play0(m);warm()};
  const card0=card;card=function(...a){BD.cur=null;BD.q.length=0;card0(...a)};
  // Aces and your winners bring the house down. Anything else gets polite clapping.
  crowd=function(v){const big=v>.1,hot=v>.03&&/^(Ace|Winner)/.test(lastWhy);cheer(v);if(big)stands2('roar',.85);else if(hot)stands2('roar',.55);else stands2('clap',v>.03?.4:/^(Ace|Passed)/.test(lastWhy)?.32:.14)}}
let lastWhy='';
// The sound of the ball. Every strike is built from a few parts: a snap (strings meeting felt, a couple of milliseconds), a thump
// that drops in pitch as the ball squashes and springs back, a short ring from the string bed, and sometimes air or frame.
// thump: from Hz, to Hz, how long, how loud. ring: Hz, how long, how loud. air: low Hz, high Hz, loudness, fade, rise, start.
const VOICE={
 clean:{thump:[430,260,.012,.6],ring:[[560,.01,.42],[870,.007,.36],[1960,.03,.02]],air:[[1500,9000,4.6,.0018],[450,3200,3,.0095],[250,1400,1.6,.016]],drive:1.35,room:.07},
 flat:{thump:[370,240,.013,.7],ring:[[500,.011,.42],[760,.007,.3]],air:[[1200,6500,2.8,.0018],[350,2400,2.6,.011],[200,1100,1.4,.016]],drive:1.2,room:.06},
 crack:{thump:[520,270,.013,.6],ring:[[660,.01,.42],[1040,.007,.4]],air:[[1200,12000,8,.0026],[700,5500,4.4,.009],[300,1800,1.8,.017]],drive:1.8,room:.15},
 spin:{thump:[390,230,.016,.65],ring:[[570,.017,.65],[850,.011,.48],[1230,.006,.26]],air:[[1900,7500,1.5,.024,.002],[1200,8000,3,.002,.0003,.005]],drive:1.15,room:.06},
 slice:{thump:[280,200,.016,.3],ring:[[450,.014,.24]],air:[[1500,5500,1.5,.032,.006],[500,2600,.9,.016,.002]],drive:1,room:.05},
 frame:{thump:[300,230,.012,.4],ring:[[415,.024,.6],[1130,.03,.36],[1790,.025,.34],[2660,.018,.24]],air:[[1000,6000,1.8,.0015]],drive:1.1,room:.05},
 bounce:{thump:[340,200,.015,.9],ring:[[460,.012,.65],[760,.007,.42]],air:[[600,4500,2,.002],[350,1800,.6,.008]],drive:1,room:.05},
 zip:{thump:[200,200,.01,0],ring:[],air:[[1900,7500,1.5,.024,.003]],drive:1,room:0},
 air:{thump:[200,200,.01,0],ring:[],air:[[1500,5500,1.5,.034,.006],[500,2600,.8,.018,.003]],drive:1,room:.05},
 net:{thump:[110,80,.05,.15],ring:[],air:[[250,1800,1,.055,.006]],drive:1,room:0}};
function forge(p){const r=ac.sampleRate,n=r*.3|0,buf=ac.createBuffer(1,n,r),d=buf.getChannelData(0),j=1+(Math.random()-.5)*.07,T=6.2832,[f0,f1,td,tg]=p.thump,air=p.air.map(([lo,hi,g,fade,rise=.0002,at=0])=>({a:1-Math.exp(-T*hi/r),b:1-Math.exp(-T*lo/r),g,fade,rise,at,x:0,y:0}));let ph=0,top=0;
  for(let i=0;i<n;i++){const t=i/r;ph+=T*j*(f1+(f0-f1)*Math.exp(-t/.011))/r;let v=tg*Math.sin(ph)*Math.exp(-t/td);for(const[f,dec,g]of p.ring)v+=g*Math.sin(T*f*j*t)*Math.exp(-t/dec);v*=Math.min(1,t/.0004);
    for(const q of air){q.x+=q.a*(Math.random()*2-1-q.x);q.y+=q.b*(q.x-q.y);const u=t-q.at;if(u>0)v+=(q.x-q.y)*q.g*Math.min(1,u/q.rise)*Math.exp(-u/q.fade)}d[i]=Math.tanh(v*p.drive)}
  if(p.room){const dry=d.slice();for(const[at,g]of[[.029,1],[.047,.6],[.083,.4]]){const o=at*r|0;let e=0;for(let i=0;i+o<n;i++){e+=.3*(dry[i]-e);d[i+o]+=e*g*p.room}}}
  for(let i=0;i<n;i++){d[i]*=Math.min(1,(n-i)/(r*.02));top=Math.max(top,Math.abs(d[i]))}for(let i=0;i<n;i++)d[i]/=top;return buf}
let strikes=null;
const synth=(kind,v,rate=1,cut=16000)=>{if(!ac||mute)return;strikes||=Object.fromEntries(Object.entries(VOICE).map(([k,p])=>[k,[0,1,2].map(()=>forge(p))]));
  const a=strikes[kind],s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=a[Math.random()*a.length|0];s.playbackRate.value=rate*rnd(.97,1.03);f.type='lowpass';f.frequency.value=cut;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start()};
// The real thing: a pro hitting, recorded by jacklilley and shared on Freesound for anyone to use. Three hits, two bounces.
let takes=null;const HITS=[.052,.364,.676],DROPS=[.988,1.17];
function listen(b){const d=b.getChannelData(0),r=b.sampleRate,find=t=>{const p=(t-.03)*r|0,q=Math.min(d.length,(t+.09)*r|0);let m=0;for(let i=p;i<q;i++)if(i>=0)m=Math.max(m,Math.abs(d[i]));for(let i=Math.max(0,p);i<q;i++)if(Math.abs(d[i])>m*.14)return Math.max(0,i/r-.0015);return t};takes={b,hit:HITS.map(find),drop:DROPS.map(find)}}
let turn2=0;function real(v,{rate=1,cut=16000,low=0,edge=0,len=.25,drop=0,back=0}={}){const list=drop?takes.drop:takes.hit,s=ac.createBufferSource(),f=ac.createBiquadFilter(),e=ac.createBiquadFilter(),h=ac.createBiquadFilter(),g=ac.createGain();s.buffer=takes.b;s.playbackRate.value=rate*rnd(.97,1.03);f.type='lowpass';f.frequency.value=cut;h.type='highpass';h.frequency.value=low||20;e.type='highshelf';e.frequency.value=2200;e.gain.value=edge;g.gain.value=v*rnd(.92,1.05);s.connect(h).connect(f).connect(e).connect(g).connect(ac.destination);
  if(back){const d=ac.createDelay(.3),k=ac.createGain();d.delayTime.value=.085;k.gain.value=back;g.connect(d).connect(k).connect(ac.destination)}s.start(0,list[turn2++%list.length],len)}
// Every shot starts from a real hit, then gets shaped: brighter for a crack, duller when you are late, airy for a slice.
const strike=(kind,v,rate=1,cut=16000)=>{if(!ac||mute)return;if(!takes||kind==='net'||!v)return synth(kind,v,rate,cut);
  if(kind==='bounce')return real(v*1.5,{drop:1,rate,cut,len:.12});if(kind==='clean')return real(v,{rate,cut});if(kind==='flat')return real(v*.85,{rate:rate*.93,cut:Math.min(cut,3400)});
  if(kind==='crack')return real(v,{rate:rate*1.1,cut,edge:5,back:.16});if(kind==='spin'){real(v*.9,{rate:rate*1.04,cut});return synth('zip',v*.4)}
  if(kind==='slice'){real(v*.6,{rate:rate*.95,cut:2000,len:.1});return synth('air',v*.75)}real(v*.55,{rate:1.3,low:500,len:.12});synth('frame',v*.6)};
const netSound=()=>strike('net',.4);
// Which sound your shot makes: drop shots slice, lobs brush up the back, mistimed ones catch the frame, and a scorcher cracks.
let shot='';const myHit0=myHit;myHit=function(q,kind='drive'){shot=q===0?'frame':kind==='drop'?'slice':kind==='lob'?'spin':q===2?S.hot>=3?'crack':'clean':'flat';myHit0(q,kind);shot=''};
// v: how hard, f: what happened. 120 is a bounce, 180 a hit from the far end, 200 a serve from the far end, the rest are you.
function thock(v,f){if(f===120){const far=S.ball?clamp(S.ball.z/LEN,0,1):.5;return strike('bounce',.36-.2*far,1.03-.06*far,7000-4500*far)}
  if(f===200)return strike('crack',.45,.97,5200);if(f===180)return strike('clean',.3*v+.13,.96,4200);
  if(shot)return strike(shot,{clean:.9,flat:.75,crack:1,spin:.75,slice:.6,frame:.6}[shot]);strike(f>300?'crack':'flat',f>300?1:.75)}
/* ---------- the crowd and the umpire ---------- */
// A crowd is lots of separate people: each one claps at their own speed with their own hands, over a wash of voices.
let house=null;
function gather(dur,people,voice){const r=ac.sampleRate,n=r*dur|0,buf=ac.createBuffer(2,n,r),ch=[buf.getChannelData(0),buf.getChannelData(1)];
  for(let p=0;p<people;p++){const pan=Math.random(),amp=(.25+Math.random()**2)*.5,f=700+Math.random()*1500,gap=.17+Math.random()*.1,late=Math.random()*.35,stop=dur*(.55+Math.random()*.4),c=2*Math.cos(6.2832*f/r)*.93,q=.93*.93,m=r*.03|0;
    for(let t=late;t<stop;t+=gap*(.92+Math.random()*.16)){const o=t*r|0,g=amp*Math.min(1,(stop-t)/(dur*.4)+.25);let a=0,b=0;for(let i=0;i<m&&o+i<n;i++){const x=(Math.random()*2-1)*Math.exp(-i/(r*.0035))+c*a-q*b;b=a;a=x;ch[0][o+i]+=x*g*(1-pan*.7);ch[1][o+i]+=x*g*(.3+pan*.7)}}}
  if(voice){for(const d of ch){let a1=0,b1=0,a2=0,b2=0,w=0;const c1=2*Math.cos(6.2832*620/r)*.985,q1=.985**2,c2=2*Math.cos(6.2832*1150/r)*.98,q2=.98**2;for(let i=0;i<n;i++){const t=i/r;w+=.002*(Math.random()*2-1-w);const x=(Math.random()*2-1)*(1+w*14),y=x+c1*a1-q1*b1,z=x+c2*a2-q2*b2;b1=a1;a1=y;b2=a2;a2=z;d[i]+=(y*.055+z*.045)*voice*Math.min(1,t/.16)*Math.exp(-Math.max(0,t-.5)/(dur*.3))}}
    for(let p=0;p<9;p++){const at=.05+Math.random()*.7,len=.45+Math.random()*.6,f0=260+Math.random()*260,pan=Math.random(),g=.1*voice;let ph=0,y1=0,y2=0;const F=650+Math.random()*350,k=2*Math.cos(6.2832*F/r)*.985,q=.985**2;for(let i=0;i<len*r;i++){const o=(at*r|0)+i;if(o>=n)break;const u=i/(len*r);ph+=f0*(1+.55*Math.sin(Math.PI*Math.min(1,u*1.25)))*(1+.012*Math.sin(i*.0009*(p+3)))/r;const y=((ph%1)*2-1)*.05+k*y1-q*y2;y2=y1;y1=y;const v=y*g*Math.sin(Math.PI*u)**.7;ch[0][o]+=v*(1-pan*.7);ch[1][o]+=v*(.3+pan*.7)}}}
  let top=0;for(const d of ch)for(let i=0;i<n;i++)top=Math.max(top,Math.abs(d[i]));for(const d of ch)for(let i=0;i<n;i++)d[i]*=Math.min(1,(n-i)/(r*.3))/top;return buf}
function stands2(kind,v){if(!ac||mute)return;house||={clap:gather(1.8,46,0),roar:gather(3.4,90,1)};const s=ac.createBufferSource(),g=ac.createGain();s.buffer=house[kind];s.playbackRate.value=rnd(.96,1.04);g.gain.value=v*(.75+.25*full());s.connect(g).connect(ac.destination);s.start()}
// The umpire: one short recording holding all four calls, played through the stadium speakers.
let tape=null,asked=false,heard=false,lead=0;const CUE={out:[.1,.6],fault:[.77,.58],double:[1.4,.78],match:[2.24,1.7]};
function warm(){if(!ac)return;strike('clean',0);setTimeout(()=>stands2('clap',0),80);if(!takes&&!heard){heard=true;fetch('hits.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(listen).catch(()=>{heard=false})}if(asked)return;asked=true;fetch('calls.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((ok,no)=>ac.decodeAudioData(b,ok,no))).then(b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.06)i++;lead=clamp(i/b.sampleRate-.15,-.1,.15);tape=b}).catch(()=>{asked=false})}
function call(k,wait=0){if(!ac||mute||!tape)return;const[at,len]=CUE[k],s=ac.createBufferSource(),hp=ac.createBiquadFilter(),g=ac.createGain(),e=ac.createDelay(1),eg=ac.createGain(),t=ac.currentTime+wait;s.buffer=tape;hp.type='highpass';hp.frequency.value=220;g.gain.value=.9;e.delayTime.value=.13;eg.gain.value=.2;
  s.connect(hp).connect(g).connect(ac.destination);g.connect(e).connect(eg).connect(ac.destination);s.start(t,Math.max(0,at+lead),len)}
