const $=i=>document.getElementById(i),cv=$('c'),main=cv.getContext('2d');let cx=main;
const NET=11.9,LEN=23.8,HW=4.12,G=9.8,PZ=-.8,ZC=-.2,RZ=24.6,LAST=4,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a);
// spd: metres a second. err: base chance of a mistake. T: seconds their shot is in the air. wide: how far from centre they aim. smart: chance they hit away from you.
// tip: true means they have a line in tips.js, shown before the first serve.
const RIVALS=[
 {n:'Tortoise',spd:2.3,err:.05,T:1.55,wide:2.2,smart:.3,k:'tort',t:'Slow feet, but almost nothing gets missed. Move him around.'},
 {n:'Jackrabbit',spd:3.7,err:.14,T:1.4,wide:2.7,smart:.45,k:'hare',t:'Quick and jumpy. Keep the rally going and wait for a mistake.'},
 {n:'Coyote',spd:3.4,err:.07,T:1.32,wide:3.4,smart:.8,k:'coy',t:'Loves an angle and hits where you are not.'},
 {n:'Roadrunner',spd:4.7,err:.09,T:1.22,wide:3.1,smart:.65,k:'road',t:'Gets to everything. You will need clean timing.'},
 {n:'Bighorn',spd:4.2,err:.05,T:1.08,wide:3.4,smart:.8,k:'horn',t:'The last one on the mountain, and the hardest hitter in the valley.'},
 {n:'Hummingbird',spd:6,err:.15,T:1.12,wide:3.3,smart:.7,k:'hum',t:'Never lands, never stops. Every fifth challenger is this one.'},
 {n:'Javelina',spd:6.6,err:.04,T:1.22,wide:3,smart:.6,k:'jav',t:'Charges the net after every shot. Lob it over.',tip:true},
 {n:'Rattlesnake',spd:3.4,err:.07,T:1.4,wide:2.5,smart:.55,k:'rat',t:'Its ball bends wider after the bounce. Watch the ring move.',tip:true},
 {n:'Barn owl',spd:4.3,err:.08,T:1.36,wide:3,smart:.65,k:'owl',t:'Out every night. The ball goes dark on its way to you.',tip:true},
 // King of the court only, from round 20. min: their shots never get faster than this many seconds in the air.
 {n:'Scorpion',spd:3.8,err:.07,T:1.4,wide:2.9,smart:.55,min:.86,k:'sco',t:'Steady, until the stinger. Watch the tail.',tip:true},
 {n:'Tarantula',spd:3.8,err:.08,T:1.5,wide:2.8,smart:.55,min:.9,k:'tar',t:'Covers the whole net. Drop it short, then hit the open side.',tip:true},
 // The locals of the tour. Each turns up first in its own place, then joins the mix. grow: how much quicker each round makes them.
 {n:'Kangaroo rat',spd:4.6,err:.05,T:1.3,wide:3,smart:.6,min:.78,grow:.015,k:'krat',t:'Jumps early and smashes lobs. Hit the other way.',tip:true},
 {n:'Quail family',spd:4.2,err:.05,T:1.32,wide:3,smart:.6,min:.78,grow:.03,k:'quail',t:'The chicks cover everything behind mom, but they only pop it up.',tip:true},
 {n:'Chuckwalla',spd:3,err:.035,T:1.34,wide:3,smart:.6,min:.8,grow:.012,k:'chuck',t:'A wall, until he runs out of air.',tip:true},
 {n:'Raven',spd:4.6,err:.05,T:1.32,wide:3,smart:.7,min:.8,grow:.012,k:'raven',t:'Remembers where you like to hit and waits there.',tip:true},
 {n:'Vulture',spd:4.2,err:.05,T:1.34,wide:3,smart:.6,min:.8,grow:.012,k:'vult',t:'Lazy at first. Stronger with every shot.',tip:true},
 {n:'Kit fox',spd:4.7,err:.06,T:1.6,wide:2.9,smart:.6,min:.98,grow:.012,k:'fox',t:'Fakes one way and hits the other.',tip:true},
 {n:'Bobcat',spd:4.6,err:.05,T:1.36,wide:3,smart:.6,min:.82,grow:.012,k:'bob',t:'Waits, then pounces on anything soft.',tip:true},
 {n:'Sand lizard',spd:4.7,err:.05,T:1.36,wide:3,smart:.6,min:.82,grow:.012,k:'liz',t:'A fringe-toed lizard. Dives under and swims off.',tip:true},
 // The boss of round 100. Every point he plays like a different animal.
 {n:'Mountain lion',spd:4.5,err:.04,T:1.32,wide:3,smart:.6,min:.8,grow:.012,k:'lion',t:'He learned something from everyone.',tip:true}];
// Challengers from NEW on never show up in matches. Rounds are counted from 1, so round 20 is the one after holding the court 19 times.
const NEW=9,LATE=19;
const NEAR=NET+3.4,is=k=>RIVALS[S.lv].k===k||S.op.as===k&&RIVALS[S.lv].k==='lion';
// The tarantula reaches across the net, until a drop shot wears it out for a moment.
const worn=()=>is('tar')&&S.op.tire>0,late=()=>clamp((S.n-LATE)/80,0,1),reach=()=>is('tar')?worn()?1.35+.4*late():2.2:is('chuck')?spent()?1:1.5+S.op.air*.4:1.25;
// The chuckwalla puffs up to fill the court and loses a little air with every ball he returns. Once he is flat he needs a moment to fill up again.
const spent=()=>is('chuck')&&S.op.tire>0,slack=()=>is('bob')&&S.op.fast?1.9:worn()?.42+.2*late():spent()?.45+.42*late():is('quail')&&S.op.scat>0?.46+.2*late():1;
// How high they can reach. The kangaroo rat jumps for lobs.
const high=()=>is('krat')?4.4:2.7;
// The scorpion makes up its mind as your ball leaves, so the tail always has time to warn you. Never two stingers in a row.
const sting=()=>is('sco')&&S.rally>1&&!S.op.last&&Math.random()<.24+late()*.3;
// King of the court: each challenger you beat makes the next one quicker, steadier and harder hitting.
const R=()=>{const r=RIVALS[S.lv];if(!S.king)return r;const n=S.match?S.match.n:Math.min(S.n,25);return{...r,spd:r.spd*(1+(r.k==='jav'?Math.min(n,6)*.03:r.grow?n*r.grow:r.k==='tar'?n*.02:n*.045)),err:r.err*.94**n,T:Math.max(r.min||.72,r.T*(1-n*.022)),smart:Math.min(.95,r.smart+n*.03),...(is('vult')?warmed(r,n):{})}};
// The vulture wakes up over about fourteen shots.
const warmth=()=>clamp(S.rally/(16-4*late()),0,1);function warmed(r,n){const w=warmth();return{spd:r.spd*(1+n*r.grow)*(.58+.6*w),err:.15-.13*w,T:Math.max(r.min,r.T*(1-n*.022))*(1.42-.5*w)}}
// Round 11 always brings the first kangaroo rat, 21 the first scorpion, 22 the quail family, 23 the first tarantula and 31 the first chuckwalla. From there on, every new place opens with its own local. Round 100 is the mountain lion. After that they turn up a little more than the others.
function pick(){if(S.n===99||S.n>99&&S.n%25===24)return 19;if(S.n%5===4)return 5;if(S.n%10===7)return 8;if(S.n===20)return 9;if(S.n===22)return 10;if(S.n===10)return 11;if(S.n===21)return 12;if(S.n===30)return 13;if(S.n===40)return 14;if(S.n===50)return 15;if(S.n===60)return 16;if(S.n===70)return 17;if(S.n===80)return 18;const here=Math.floor(S.n/10)%9,a=(S.n<2?[0,1,2]:S.n<LATE?[1,2,3,4,6,7]:[1,2,3,4,6,7,9,9,10,10]).concat([11,12,13,14,15,16,17,18].flatMap((v,i)=>S.n<=[10,21,30,40,50,60,70,80][i]?[]:here===i+1?[v,v,v]:[v])).filter(i=>i!==S.lv||S.n===0);return a[Math.random()*a.length|0]}

// Weather, only in king of the court: {k:'wind',dir:-1 or 1,v:metres a shot drifts} or {k:'dust'}. weather.js decides when.
const wx=()=>S.king&&!S.match&&S.wx||null,wind=()=>{const w=wx();return w&&w.k==='wind'?w.dir*w.v:0};
// How hard the wind pushes this shot sideways. Lobs hang up there and get blown further, drop shots less.
const push=(T,kind)=>wind()*(kind==='lob'?1.5:kind==='drop'?.8:1)*2/(T*T);

/* ---------- game state and rules ---------- */
// helped: the best reign needed a second serve, so it is not a Perfect run.
let helped=false,best=0,far=0,held=0,dare=null,met='';const LOOKS={shirt:['#ef6a48','#2f9aa8','#f2c23e','#d42a5b','#fff8ea','#3b4a8c'],hat:['#fff8ea','#17323a','#ef6a48','#e3f23c','#2f9aa8'],racket:['#e3f23c','#ff7fa5','#7fd6e8','#ff9a3c','#fff8ea'],skin:['#f0c8a0','#dba577','#c98058','#96593a','#643a26']},look={shirt:0,hat:0,racket:0,skin:2};let dressing=false;
try{best=+localStorage.getItem('dl-best')||0;held=+localStorage.getItem('dl-held')||0;helped=localStorage.getItem('dl-helped')==='1';met=localStorage.getItem('dl-met')||'';const lk=JSON.parse(localStorage.getItem('dl-look')||'{}');for(const k in look)if(LOOKS[k][lk[k]])look[k]=lk[k];far=clamp(+localStorage.getItem('dl-far')||0,0,4)}catch(e){}
// saves: second serves in hand. spent2: how many this run has used.
const S={saves:0,spent2:0,mode:'menu',king:false,n:0,to:4,lv:far,you:0,them:0,rally:0,hot:0,t:0,wait:0,ball:null,trail:[],mark:null,puffs:[],next:null,
 me:{x:0,tx:0,sw:9,side:1,run:0,cool:0,pend:null,yay:9},op:{x:0,z:RZ,sw:9,side:1,run:0,react:0,goal:null,yay:9,mad:9,tire:-9},hist:[],clip:null,rt:0,cut:0,drops:0,lobs:0,match:null,toss:null,second:false};
const keys={};
// Whole names only: 'krat' has 'rat' inside it, so meeting the kangaroo rat used to unlock the rattlesnake too.
// Anyone who already got the rattlesnake that way keeps it. 'v2' marks a list that has been through this.
const hasMet=k=>met.split(' ').includes(k);if(!hasMet('v2'))met+=(hasMet('krat')&&!hasMet('rat')?'rat ':'')+'v2 ';
const save=()=>{try{localStorage.setItem('dl-best',best);localStorage.setItem('dl-far',far);localStorage.setItem('dl-held',held);localStorage.setItem('dl-helped',helped?'1':'');localStorage.setItem('dl-met',met)}catch(e){}};

function predict(b,line){            // where and when the ball crosses a line of depth
  let {x,y,z,vx,vy,vz,sx,sy}=b,t=0,n=b.bn;const h=1/120,wd=b.wd||0;
  while(t<4){t+=h;vy-=G*h;vx+=wd*h;x+=vx*h;y+=vy*h;z+=vz*h;
    if(y<=0&&vy<0){y=0;vy*=-sy;vx=vx*sx+(line===ZC?b.bend||0:0);vz*=sx;if(++n>1)return null}
    if(vz<0?z<=line:z>=line)return{x,y,t}}
  return null}
// The rival picks where to meet your ball: the baseline when they are back, otherwise whichever spot they can reach most easily.
function plan(){
  const b=S.ball,o=S.op,spd=R().spd*slack(),up=is('krat')&&b.kind==='lob'?4.2:2.4,c=[];let{x,y,z,vx,vy,vz,sx,sy}=b,t=0,n=0;const h=1/120,wd=b.wd||0;
  while(t<5){t+=h;vy-=G*h;vx+=wd*h;x+=vx*h;y+=vy*h;z+=vz*h;if(y<=0&&vy<0){y=0;vy*=-sy;vx*=sx;vz*=sx;if(++n>1)break}
    if(z>RZ+3.5)break;if(y<up&&y>.05&&(n||z>NET+.8))c.push({x,z,t,n})}
  const line=c.find(p=>p.n&&p.z>=RZ-.4);
  if(line&&o.z>RZ-3)return line;
  let g=null,top=-1e9;for(const p of c){const q=spd*Math.max(0,p.t-o.react)-Math.hypot(p.x-o.x,(p.z-o.z)*(p.z>o.z+1?is('jav')?5:is('tar')?1.3:2.8:1));if(q>top){top=q;g=p}}
  return g||{x:o.x,z:o.z,t:99}}
const home=()=>is('tar')?NET+2.4:is('jav')?NEAR+Math.min(2.4,S.lobs*.8):RZ-Math.min(2.4,S.drops*.6);
function launch(x,y,z,tx,tz,T,by,netted,kind){
  // The rivals know the wind and aim into it, so their ball curves to its spot. Yours starts straight and drifts: aim into the wind yourself.
  const mk=T=>({x,y,z,wd:push(T,kind),vx:(tx-x)/T-(by==='them'?push(T,kind)*T/2:0),vz:(tz-z)/T,vy:(.5*G*T*T-y)/T,bn:0,by,age:0,kind,sx:kind==='drop'?.36:kind==='lob'?.6:.76,sy:kind==='drop'?.46:kind==='lob'?.55:.72});
  let b=mk(T);
  if(netted){const t=Math.abs(NET-z)/Math.abs(b.vz);b.vy=(.5-y+.5*G*t*t)/t}
  else for(let i=0;i<40;i++){const t=(NET-z)/b.vz,h=y+b.vy*t-.5*G*t*t;if(h>(kind==='drop'?1.08:kind==='serve'||kind==='sting'?1.02:1.25))break;T*=1.04;b=mk(T)}
  b.z0=tz;S.ball=b;S.trail.length=0;return b}
// Every shot of theirs that lands in has to get to you before its second bounce, no lower than LOW, or it could never be returned.
// From close to the net a ball aimed at mid-court dies too soon, so it lands deeper instead. If that is not enough, it travels a little quicker.
const LOW=.35,playable=()=>{const p=predict(S.ball,ZC);return!!p&&p.y>=LOW};
function theirs(x,y,z,tx,tz,T,net,kind,deep=1.2){
  let b=launch(x,y,z,tx,tz,T,'them',net,kind);if(net)return b;
  for(let i=0;i<60&&!playable();i++){if(tz>deep)tz=Math.max(deep,tz-.25);else T*=.96;b=launch(x,y,z,tx,tz,T,'them',net,kind)}
  return b}
function rivalHit(feed){
  const r=R(),o=S.op,b=S.ball,st=!feed&&(o.st||is('krat')&&b.kind==='lob'),pop=o.pop;o.pop=false;o.hop=0;o.fast=false;o.dug=0;if(is('liz'))o.burrow=rnd(-3,3);o.last=st;o.st=false;
  const stretch=feed?0:Math.min(1,Math.hypot(b.x-o.x,b.z-o.z)/reach())*(b.kind==='drop'?1.25:1),rush=feed?0:clamp((Math.abs(b.vz)-9)/12,0,1);
  const bad=!feed&&!pop&&Math.random()<r.err+((is('jav')||is('tar')||is('chuck'))&&b.kind!=='lob'?.06*stretch**2+.02*rush:.2*stretch**2+.14*rush);
  let tx=feed?rnd(-1.8,1.8):rnd(.35,1)*r.wide*(Math.random()<r.smart?(S.me.x>0?-1:1):(Math.random()<.5?-1:1));
  const net=bad&&Math.random()<.5;if(bad&&!net)tx=Math.sign(tx||1)*rnd(4.7,5.6);
  if(st&&!bad)tx=clamp(S.me.x+(S.me.x>0?-1:1)*rnd(.8,2.6),-3.2,3.2);if(!feed&&is('tar')&&b.kind==='drop')o.tire=2.4-.5*late();if(!feed&&is('chuck')&&!spent()&&--o.air<1){o.tire=2.9-.4*late();o.air=0;tone(300,.07,.7,0,'sawtooth',.3)}if(pop)tx=clamp(b.x*.4,-1.6,1.6);
  const x=feed?o.x+.6:b.x,y=feed?1.1:is('krat')&&b.kind==='lob'?clamp(b.y,1.9,3.4):st?2.1:clamp(b.y,.3,1.9),z=feed?RZ-.4:b.z,easy=!feed&&b.kind==='lob'&&o.z>RZ-3;
  o.side=x>=o.x?1:-1;o.sw=0;
  // A chick's pop-up is soft, but it comes at a pace you can time.
  const T=pop?1.05+.15*clamp((z-NET)/(RZ-NET),0,1):st?.6:(feed?1.65:r.T*rnd(.95,1.08))*(1-Math.min(S.rally,20)*.004)*(.72+.28*clamp((z-NET)/(RZ-NET),0,1))*(easy?.88:1);
  const kind=st?'sting':undefined;(bad?launch(x,y,z,tx,rnd(2.6,6),T,'them',net,kind):theirs(x,y,z,tx,pop?rnd(3.2,4.6):st?rnd(4.5,6.5):rnd(2.6,6),T,net,kind));
  if(wind()&&!bad)for(let i=0,p;i<12&&(p=predict(S.ball,ZC))&&Math.abs(p.x)>5.2;i++){tx-=Math.sign(p.x)*.35;theirs(x,y,z,tx,S.ball.z0,T,net,kind)}
  if(!feed)S.rally++;
  S.me.pend=null;const p=bad?null:predict(S.ball,ZC);if(is('rat')&&!feed)S.ball.bend=(S.ball.vx>0?1:-1)*rnd(2.4,3.4);
  S.mark=p&&{x:p.x,y:p.y,t:p.t,T:p.t};if(is('fox')&&!feed&&p&&Math.random()<.6+.2*late()){S.mark.real=p.x;S.mark.x=clamp(Math.abs(p.x)<1.2?(p.x>0?-3:3):-p.x,-4,4)}st?thock(1,200):thock(feed?.5:.8,180)}
function myHit(q,kind='drive'){
  const m=S.me,b=S.ball,dx=b.x-m.x,hot=S.hot>=3&&q===2&&kind==='drive';
  m.side=dx>=0?1:-1;
  let tx=dx*3.5+rnd(-.25,.25),tz,T,net=false;
  if(q===2){tx=clamp(tx,-3.8,3.8);tz=rnd(18.5,22);T=hot?.74:.92;S.hot++}
  else if(q===1){tx=clamp(tx,-4.4,4.4);tz=rnd(17.5,21.5);T=1.15;S.hot=0}
  else{tz=rnd(16.5,19);T=1.5;net=Math.random()<.25;S.hot=0}
  if(kind==='drop'){S.drops++;tx=clamp(tx,-3.5,3.5);T=1.3;tz=NET+(q===2?rnd(1.8,2.6):q===1?rnd(3,4.6):rnd(4.6,6));net=q===0&&Math.random()<.6}
  if(kind==='lob'){tx=clamp(tx,-3.7,3.7);T=2;tz=q===2?rnd(20.4,22.6):q===1?(Math.random()<.05?24.7:rnd(18.5,21.8)):rnd(15,18);net=false}
  launch(b.x,clamp(b.y,.4,1.9),ZC,tx,tz,T,'you',net,kind);
  S.rally++;S.mark=null;S.op.react=kind==='drop'?Math.max(.1,.36-.05*S.drops):kind==='lob'?(S.op.z<RZ-3?.6:.3):.24;
  S.lobs=kind==='lob'?S.lobs+1:Math.max(0,S.lobs-.5);if(is('jav')&&kind==='drive')S.op.react=.1;if(is('tar')&&kind!=='drop')S.op.react=.14;if(is('krat')&&S.op.hop&&kind==='drive'&&tx*S.op.hop>.9)S.op.st=true;if(is('krat')&&S.op.hop&&tx*S.op.hop<0)S.op.react=.4-.1*late(); // caught in the air
  if(sting()&&(S.op.st=true))tone(740,.05,.3,0,'triangle',1.7); // lob too often and it hangs back
  // The raven leans toward the side you have been picking. The bobcat waits, then jumps on anything that is not clean.
  if(is('raven')){const g=guess();if(g&&kind==='drive'){S.op.react=tx*g<0?.42-.1*late():.08;if(tx*g>1.2)S.op.st=true}}S.op.mem=[...S.op.mem||[],Math.sign(tx)].slice(-3);
  if(is('bob')){const soft=q===0||kind!=='drive'||q===1&&Math.random()<.35+.25*late();S.op.fast=soft;S.op.react=soft?.04:.4-.1*late();if(soft)S.op.st=true}if(is('liz'))S.op.react=.3-.08*late();
  S.op.goal=plan();
  if(q===2)say(hot?'Scorcher!':kind==='drop'?'Drop shot!':kind==='lob'?'Lob!':'Clean!',.55);else if(!q)say('Mistimed',.5);
  thock(q===2?1:.7,q===2?320:230);for(let i=0;i<(q===2?9:4);i++)puff(b.x,b.y,ZC,'#e3f23c')}
function swing(kind='drive'){
  if(S.mode==='serve')return serveTap();
  if(S.mode==='replay'){S.rt=1e9;return}
  const m=S.me,b=S.ball;if(S.mode!=='play'||m.cool>0||m.pend!=null)return;
  m.sw=0;m.cool=.38;
  if(!b||b.by!=='them'){return}
  m.side=b.x>=m.x?1:-1;
  const dt=(b.z-ZC)/-b.vz,a=Math.abs(dt);
  if(dt>.27||dt<-.2){if(dt<.8)say(dt>0?'Too early':'Too late',.6);return}
  const q=a<.075?2:a<.15?1:0;
  m.kind=kind;if(dt>0)m.pend=q;else connect(q)}
function connect(q){S.me.pend=null;
  if(Math.abs(S.ball.x-S.me.x)>1.65||S.ball.bn>1){say('Out of reach',.6);S.hot=0;return}
  myHit(q,S.me.kind)}
function point(won,why){
  if(S.mode!=='play')return;
  if(S.ball&&S.ball.sv){if(why==='Out!'||why==='Into the net')return fault();why='Ace! '+S.mph+' mph'}
  S.mode='point';S.wait=1.35;S.mark=null;S.me.pend=null;
  if(S.match)tally(won);else if(won)S.you++;else S.them++;
  if(S.rally>best){best=S.rally;save()}
  say(why,1.2);won?chime([523,659,784]):chime([330,262]);hud();
  S.next=S.match?S.match.next:S.you>=S.to?'win':S.them>=S.to?'lose':'feed';
  if(won)S.me.yay=0;else S.op.yay=0;if(S.next==='win'){S.op.mad=0;S.cut=.45}
  crowd(won?.05+Math.min(S.rally,20)*.004+(S.next==='win'?.06:0):.025)}
// The lion changes his game every point. tips.js announces whose before the serve.
const STYLES=[['bob','a bobcat'],['krat','a kangaroo rat'],['raven','a raven'],['sco','a scorpion'],['fox','a kit fox']];
function feed(){S.op.as=null;if(RIVALS[S.lv].k==='lion'){const w=STYLES[(S.you+S.them+S.n)%5];S.op.as=w[0]}S.mode='play';S.rally=0;S.hot=0;S.puffs.length=0;S.ball=null;S.op.x*=.3;S.op.z=is('jav')||is('tar')?RZ:home();S.op.goal=null;S.op.st=S.op.last=S.op.pop=false;S.op.hop=0;S.op.air=4;S.op.scat=0;S.op.kids=null;S.op.tire=-9;S.op.mem=[];S.op.fast=false;S.op.dug=0;S.op.burrow=0;rivalHit(true);hud()}
function begin(k){S.king=k;S.to=k?3:4;if(k){S.n=0;S.lv=pick()}else S.lv=far;start()}
function start(keep){if(!keep)S.you=S.them=0;S.op.st=S.op.last=S.op.pop=false;S.op.hop=0;S.op.air=4;S.op.scat=0;S.op.kids=null;S.op.tire=-9;S.op.mem=[];S.op.fast=false;S.op.dug=0;S.op.burrow=0;S.drops=S.lobs=0;S.op.z=RZ;S.op.yay=S.op.mad=S.me.yay=9;S.hist.length=0;S.clip=null;light();S.op.x=0;S.me.x=S.me.tx=0;$('card').hidden=true;$('hud').hidden=false;S.mode='ready';S.wait=S.king?1.4:.8;S.ball=null;S.next='feed';const q=RIVALS[S.lv];if(S.king&&q.tip&&!hasMet(q.k)){met+=q.k+' ';save()}say(S.king?(S.n%10===5?'Lights out! Next: ':S.n?'Next: ':'First up: ')+q.n:'First to '+S.to,S.king?1.3:.8);hud()}
function step(h){
  if(S.mode==='replay'){S.rt+=h*.5;if(S.rt*120>=S.clip.length){$('skip').hidden=true;$('say').classList.remove('on');S.clip=null;over(true)}return}
  if(S.mode==='serve')return serveStep(h);
  const m=S.me,o=S.op,r=R();S.t+=h;
  m.sw+=h;o.sw+=h;m.yay+=h;o.yay+=h;o.mad+=h;m.cool-=h;
  const k=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0);
  if(k)m.tx=clamp(m.x+k*1.2,-6,6);
  let d=clamp(m.tx-m.x,-7.5*h,7.5*h);if(!k&&(keys.used))d=0;
  m.x+=d;m.run=Math.abs(d)>.004?m.run+h*13:0;
  // Once you have hit into the opening it stays open until the ball gets there. He can't recover while it is in the air.
  if(!(o.tire>0&&S.ball?.by==='you'))o.tire-=h;let gx=0,gz=home(),os=1.7,oz=2.2;
  if(S.ball&&S.ball.by==='you'&&S.mode==='play'&&o.goal){o.react-=h;if(o.react<0){gx=o.goal.x;gz=o.goal.z;os=oz=r.spd;if(gz>o.z+1)os=oz=r.spd*(is('jav')?.2:is('tar')?.9:.36);if(slack()!==1)os=oz=r.spd*slack()}else{gx=o.x;gz=o.z}}else if(is('jav')&&S.mode==='play')oz=5.5;else if(is('tar')&&S.mode==='play')os=worn()?1.1+.8*late():5.5;
  if(S.mode==='play')habits(h);if(is('quail')&&o.scat>0&&S.ball&&S.ball.by==='them'){gx=o.flee*2.7;gz=RZ;os=oz=3.4}if(is('krat')&&o.hop&&S.ball&&S.ball.by==='them'){gx=o.hop*2.6;os=8}
  if(S.mode==='play'&&S.ball&&S.ball.by==='them'){if(is('raven')&&guess()){gx=guess()*2.3;os=4.6}if(is('liz')&&S.rally>0){o.dug+=h;if(o.dug>.22){gx=o.burrow;os=5.5}}}
  if(S.mode==='point'||S.mode==='menu'||S.mode==='oserve'){gx=o.x;gz=o.z}
  if(S.mode==='oserve'&&(S.wait-=h)<=0)theirServe();
  let ax=gx-o.x,az=gz-o.z,al=Math.hypot(ax,az)||1,am=Math.min(al,(os===1.7?Math.hypot(os*ax/al,oz*az/al):os)*h);
  o.x+=ax/al*am;o.z+=az/al*am;o.run=am>.002?o.run+h*(5+r.spd*1.8):0;
  for(const p of S.puffs){p.l-=h;p.x+=p.vx*h;p.y+=p.vy*h;p.vy-=5*h}
  S.puffs=S.puffs.filter(p=>p.l>0);
  if(S.mark){const k=S.mark;k.t-=h;if(k.real!==undefined&&S.ball&&S.ball.z<NET+4){k.to=k.real;k.real=undefined}if(k.to!==undefined)k.x+=(k.to-k.x)*Math.min(1,h*14)}
  const b=S.ball;
  if(b){const z0=b.z;b.age+=h;b.vy-=G*h;if(b.wd)b.vx+=b.wd*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
    S.trail.push([b.x,b.y,b.z]);if(S.trail.length>16)S.trail.shift();
    if((z0-NET)*(b.z-NET)<=0&&z0!==b.z&&b.y<.98&&S.mode==='play'){b.vz*=-.06;b.vx*=.2;b.z=z0;point(b.by==='them','Into the net')}
    if(b.y<=0&&b.vy<0){b.y=0;b.vy*=-b.sy;b.vx*=b.sx;b.vz*=b.sx;if(!b.bn++&&b.bend){b.vx+=b.bend;const p=predict({...b,bend:0},ZC);if(p&&S.mark)S.mark.to=p.x}
      for(let i=0;i<5;i++)puff(b.x,.05,b.z,'#ffd9bd');thock(.25,120);
      if(S.mode==='play'){const mine=b.by==='you';
        if(b.bn===1){const ok=b.sv?inBox(b):Math.abs(b.x)<=HW+.08&&(mine?b.z>NET&&b.z<=LEN+.08:b.z<NET&&b.z>=-.08);if(!ok)point(!mine,'Out!')}
        else point(mine,mine?'Winner!':'Passed you')}}
    if(S.mode==='play'){
      if(b.by==='them'){if(m.pend!=null&&b.z<=ZC)connect(m.pend);if(S.ball===b&&b.z<-6)point(false,'Passed you')}
      else if(chick(b))rivalHit();else if(b.age>=o.goal.t&&b.y<high()&&Math.hypot(b.x-o.x,b.z-o.z)<=reach())rivalHit();else if(b.z>RZ+4)point(true,'Winner!')}
  }
  if(S.ball&&(S.mode==='play'||S.mode==='point')){S.hist.push({b:{...S.ball},m:{...m},o:{...o}});if(S.hist.length>170)S.hist.shift()}
  if(S.cut>0&&(S.cut-=h)<=0)S.clip=S.hist.slice();
  if(S.mode==='point'||S.mode==='ready'){S.wait-=h;if(S.wait<=0){
    if(S.next==='serve')serveUp();else if(S.next==='feed')feed();else if(S.next==='win'&&S.clip&&!calm){S.mode='replay';S.rt=0;say('Replay',9);$('skip').hidden=false}else over(S.next==='win')}}}
// Which side the raven expects: whichever you have used most lately.
const guess=()=>{const m=S.op.mem||[];return m.length<2?0:Math.sign(m.reduce((a,b)=>a+b,0)+m[m.length-1]*.1)};
// What some of them do between shots. The kangaroo rat picks a side just before you hit. The chuckwalla fills back up. The chicks run in a line behind mom, and when they scatter they all end up on her side, so the other half of the court is empty.
function habits(h){const o=S.op,b=S.ball;
  if(is('krat')){if(o.hop)o.hopT+=h;else if(b&&b.by==='them'&&S.rally>0&&S.mark&&S.mark.t<.74-.16*late()){o.hop=Math.random()<.5?-1:1;o.hopT=0;tone(420,.05,.16,0,'triangle',1.9)}}
  if(is('chuck')&&!o.air&&o.tire<=0){o.air=4;tone(150,.05,.35,0,'sawtooth',1.8)}
  if(is('quail')){let k=o.kids||[1,2,3,4].map(i=>({x:o.x+i*1.1,z:RZ+.3,run:0}));if(!(b&&b.by==='you'))o.scat-=h;if(o.scat>0&&!mute&&(o.peep=(o.peep||0)-h)<=0){o.peep=.2+Math.random()*.12;tone(1700+Math.random()*700,.028,.06,0,'sine',1.35)}let a=o;o.kids=k=k.map((c,i)=>{let x=c.x,z=c.z;if(o.scat>0){const[u,v]=RUNS[i],t=S.t*5+i*2.1,dx=o.flee*u+Math.cos(t)*.22-x,dz=v+Math.sin(t*1.3)*.3-z,d=Math.hypot(dx,dz)||1,g=Math.min(d,7.5*h);x+=dx/d*g;z+=dz/d*g}else{const dx=a.x-x,dz=o.z+.3-z,d=Math.abs(dx),v=Math.min(Math.max(0,d-1.1),11*h);x+=Math.sign(dx)*v;if(d<.7)x-=(Math.sign(dx)||1)*Math.min(.7-d,3*h);z+=clamp(dz,-6*h,6*h);if(i===3&&b&&b.by==='you'&&o.goal&&(o.goal.x-o.x)*(x-o.x)>0&&Math.abs(o.goal.x-o.x)>1)x+=clamp(o.goal.x-x,-7*h,7*h)}const q={x:clamp(x,-6.5,6.5),z:clamp(z,NET+2,RZ+3),run:Math.abs(x-c.x)>.002?c.run+h*26:0};a=q;return q})}}
// Where each chick bolts to: how far across on mom's side, and how deep.
const RUNS=[[1.3,RZ+2.4],[5.9,RZ-.5],[5.2,NET+5.6],[1.5,NET+4.2]];
// A chick can pop your ball back, soft and short. That scatters the family for a moment.
function chick(b){const o=S.op;if(!is('quail')||!o.kids||o.scat>0||!b.bn||b.y>2.2||!o.kids.some(k=>Math.abs(k.x-b.x)<.66&&Math.abs(k.z-b.z)<1.3))return false;o.scat=2.7-.35*late();o.flee=o.x>=0?1:-1;o.peep=.1;o.pop=true;tone(1500,.05,.09,0,'sine',1.4);tone(1900,.05,.09,.1,'sine',1.3);return true}
function over(won){
  if(S.match)return matchOver(won);
  if(S.king&&won){S.n++;if(S.n>held){held=S.n;helped=S.spent2>0;save()}else if(S.n===held&&helped&&!S.spent2){helped=false;save()}const passed=dare&&S.n===dare.n+1;S.lv=pick();chime([392,523,659,784]);start();if(S.n===100)put3('King of the desert','You beat the mountain lion','win',3.4),S.wait+=3.4;if(passed)say('You passed '+dare.who+'!',1.4);return}
  S.mode='menu';S.ball=null;S.op.sw=9;S.op.run=0;const r=RIVALS[S.lv],score=S.you+' to '+S.them;
  if(S.king)card(r.n+' took the court',(S.n?'You held it against '+S.n+(S.n===1?' challenger':' challengers')+' in a row. ':'It went in the first match. ')+'The last one finished '+score+'.','Take it back',true,'Play the locals');
  else if(won&&S.lv===LAST){far=0;card('The court is yours','You beat all five locals, Bighorn included. Now see how long you can hold it.','King of the court',true,'Play the locals again')}
  else if(won){far=++S.lv;const x=RIVALS[S.lv];card(r.n+' is out','Next up is '+x.n+'. '+x.t,'Play '+x.n,false,'King of the court')}
  else card(r.n+' holds the court','It finished '+score+'. '+r.t,'Rematch',false,'King of the court');
  save()}
let goKing=false;const bests=()=>{$('best').textContent=[held&&'Longest reign: '+held,best&&'Longest rally: '+best].filter(Boolean).join(', ')};
function card(t,x,b,king,k2){goKing=king;$('kg').textContent=k2;$('ht').textContent=t;$('tx').textContent=x;$('go').textContent=b;$('how').hidden=true;$('card').hidden=false;$('hud').hidden=true;
  bests();$('chal').hidden=!held;$('cn').textContent=held;$('url').hidden=true;$('cp').textContent='Copy challenge link';$('card').scrollTop=0;$('go').focus({preventScroll:true})}
function hud(){$('sy').textContent=S.you;$('sr').textContent=S.them;$('rn').textContent=RIVALS[S.lv].n;$('hl').hidden=$('sh').hidden=!S.king;$('sh').textContent=S.n+(dare?' of '+(dare.n+1):'')}
let sayT=0;function say(t,s){$('say').textContent=t;$('say').classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>$('say').classList.remove('on'),s*1000)}
function puff(x,y,z,c){S.puffs.push({x,y,z,c,l:rnd(.25,.5),vx:rnd(-1.6,1.6),vy:rnd(.4,2.4)})}
