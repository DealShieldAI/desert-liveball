/* ---------- real strokes, and how hard your opponents play ---------- */
// Your player from behind, drawn from a pose instead of a fixed stance.
// pose: racquet hand x, y, racquet angle, racquet length seen, other hand x, y, shoulder turn, lean, knee bend, stance width.
function athlete(L,o){const[hx,hy,ra,rl,gx,gy,turn,lean,dip,wide]=o.pose,B={...BODY[L.body]},p=FACE[L.face],skin=shade(L,'skin'),r=o.r||0,cloth=shade(L,'pants'),t=L.tee,tank=t===1||t===5||t>6&&t<10,sleeve=t===4?'#fff8ea':shade(L,'shirt'),tr=shade(L,'trim'),sway=lean*1.2;
  cx.scale(1,[.93,1,1.06][L.tall]);
  for(const q of[-1,1]){const x=q*(.2+r+wide),hip=[q*B.hp*.54+sway*.5,-.8+dip],knee=[q*(.19-r*.4+wide*.75+dip*.35)+sway*.35,-.42+dip*.45],ank=[x,-.1],c=q>0?skin:dark(skin,.92),w=B.leg,lw=(L.legs===3||L.legs===4)&&t!==5,cf=mix(knee,ank,.32),th=B.hp*.86;taper(hip,knee,th,w*.84,c);taper(knee,cf,w*.8,w*(B.def>.9?.96:.86),c);taper(cf,ank,w*(B.def>.9?.96:.86),w*.6,c);
    if(B.def>.9){const e=dark(c,.84);cx.strokeStyle=e;cx.lineWidth=.011;cx.lineCap='round';cx.beginPath();cx.moveTo(knee[0]-w*.2,knee[1]+.0);cx.quadraticCurveTo(knee[0],knee[1]+.012,knee[0]+w*.2,knee[1]);cx.moveTo(cf[0]+q*w*.08,cf[1]-.05);cx.quadraticCurveTo(cf[0]+q*w*.2,cf[1]+.03,cf[0]+q*w*.05,cf[1]+.1);cx.moveTo(knee[0]+q*w*.1,-.56);cx.quadraticCurveTo(knee[0]+q*w*.28,-.51,knee[0]+q*w*.16,-.47);cx.stroke()}
    if(L.tatleg===1&&q>0)inked(L,knee,ank,w*.8,'sun');if(L.tatleg===2&&q<0)inked(L,knee,ank,w*.84,'bands');if(L.tatleg===3&&q>0){inked(L,mix(hip,knee,.5),knee,w*.86,'sleeve');inked(L,knee,ank,w*.8,'sleeve',1)}
    if(L.legs===5&&t!==5)taper(hip,mix(hip,knee,.62),th+.016,th+(w*.84-th)*.62+.02,cloth);
    if(L.socks&&L.kicks!==3&&L.kicks!==6)line(cx,[mix(ank,knee,[0,.12,.34,.86][L.socks]),ank],w*.72+.02,'#fff8ea');if(L.socks>1&&L.kicks!==3&&L.kicks!==6)strip(mix(ank,knee,[0,0,.36,.88][L.socks]),mix(ank,knee,[0,0,.26,.78][L.socks]),w*.72+.024,tr==='#fff8ea'?'#d9ccb0':tr);
    if(lw){const g=L.legs===4?.05:.014;taper(hip,knee,th+g,w*.86+g,cloth);taper(knee,cf,w*.84+g,w*.88+g,cloth);taper(cf,mix(knee,ank,L.legs===4?.86:.8),w*.88+g,w*.68+g,cloth);if(L.legs===4)line(cx,[[knee[0]+q*(w*.4+.012),-.42],[ank[0]+q*(w*.34+.01),-.17]],.018,tr===cloth?dark(cloth,.85):tr)}
    shoe(L,q,x,false)}
  neon(()=>{for(const q of[-1,1])halo([[q*(.2+r+wide)-.06,-.015],[q*(.2+r+wide)+.06,-.015]],.045,'#6bffe0')});
  cx.translate(sway*.5,(o.bob||0)+dip);cx.translate(0,-.9);cx.rotate(lean);cx.translate(0,.9);
  const limb=(q,b,c,held)=>{const a=[q*(B.sh-B.arm*.42),-1.475+B.arm*.12],w=B.arm,fa=mix(b,c,.3),df=B.def>.9;taper(a,b,w*1.06,w*.84,skin);taper(b,fa,w*.86,w*.92,skin);taper(fa,c,w*.92,w*.62,skin);
    if(df){const m=mix(a,b,.52),k=B.mus?1:.86,n=[b[1]-a[1],a[0]-b[0]],nl=Math.hypot(n[0],n[1]),nx=n[0]/nl,ny=n[1]/nl,o=Math.sign(nx*q)||1;oval(cx,a[0]+q*.012,a[1]+.012,w*.66*k,w*.7*k,skin);oval(cx,m[0]+nx*o*w*.14,m[1]+ny*o*w*.14,w*.6*k,w*.6*k,skin);cx.strokeStyle=dark(skin,.82);cx.lineWidth=.011;cx.lineCap='round';if(tank){cx.beginPath();cx.moveTo(a[0]-q*w*.34,a[1]+w*.52);cx.quadraticCurveTo(a[0]+q*w*.2,a[1]+w*.82,a[0]+q*w*.56,a[1]+w*.42);cx.stroke();cx.beginPath();const u=mix(a,b,.62),v=mix(a,b,.94);cx.moveTo(u[0]-nx*o*w*.1,u[1]-ny*o*w*.1);cx.quadraticCurveTo(mix(u,v,.5)[0]-nx*o*w*.24,mix(u,v,.5)[1]-ny*o*w*.24,v[0],v[1]);cx.stroke()}cx.beginPath();cx.moveTo(fa[0],fa[1]);cx.lineTo(...mix(fa,c,.35));cx.stroke()}
    const T=L.tat;if(T&&(held||T===4)){if(T===1)inked(L,a,b,w*.96,'band');if(T===2||T===3||T===4)inked(L,b,mix(b,c,.86),w*.8,'sleeve');if(T===3||T===4)inked(L,mix(a,b,.12),b,w*.94,'sleeve',1);if(T===5)inked(L,b,c,w,'cactus');if(T===6){inked(L,a,b,w,'stars');inked(L,b,c,w*.8,'stars')}}
    if(t===3||t===6||t===10){line(cx,[a,b,mix(b,c,.55)],w+.045,sleeve);strip(mix(b,c,.5),mix(b,c,.8),w+.045,sleeve);if(t===6)line(cx,[[a[0]+q*.04,a[1]],[b[0]+q*.035,b[1]]],.018,tr);strip(mix(b,c,.7),mix(b,c,.84),w+.05,t===6||L.print&&t!==10?tr:dark(sleeve,.86))}
    else if(!tank){const e=mix(a,b,.5);line(cx,[a,e],w+.06,sleeve);strip(e,mix(a,b,.76),w+.06,sleeve);if(L.print===1||L.print===2||t===2)strip(mix(a,b,.62),mix(a,b,.76),w+.062,t===4?sleeve:tr)}
    if((L.wrist===2||L.wrist===1&&held)&&![3,6,10].includes(t))strip(mix(b,c,.5),mix(b,c,.8),w+.036,tr)};
  // Elbows find their own place between shoulder and hand.
  const sq=1-.24*Math.abs(turn),S0=B.sh*sq,reach=(q,x,y)=>{const a=[q*(S0-B.arm*.42),-1.475+B.arm*.12],dx=x-a[0],dy=y-a[1],d=Math.max(.05,Math.hypot(dx,dy)),l=clamp(d*1.1,.5,.82)/2,h=Math.sqrt(Math.max(0,l*l-d*d/4)),mx=(a[0]+x)/2,my=(a[1]+y)/2,one=[mx-dy/d*h,my+dx/d*h],two=[mx+dy/d*h,my-dx/d*h],w=e=>q*e[0]+e[1]*.55;return w(one)>w(two)?one:two};
  const sh0=B.sh;B.sh=S0;const right=()=>limb(1,reach(1,hx,hy),[hx,hy],1),left=()=>limb(-1,reach(-1,gx,gy),[gx,gy]),hidR=hx<.16,hidL=gx>-.2;
  if(hidL)left();if(hidR)right();
  cx.save();cx.translate(turn*.03,0);cx.scale(sq,1);B.sh=sh0;const hem=()=>bottoms(L,B,false),over=t===5||t>6&&t<10;if(!over)hem();outfit(L,B,false,tank);if(over)hem();cx.restore();
  line(cx,[[0,-1.64],[0,-1.555]],B.mus?.16:.13,dark(skin,.86));
  if(t===2||t===6||t===11)line(cx,[[-.09,-1.565],[.09,-1.565]],.055,t===6?tr:dark(sleeve,t===11?.9:sleeve==='#fff8ea'?.93:1));
  behind(L,{...B,sh:S0},false,r);B.sh=S0;
  if(!hidL)left();if(!hidR)right();
  const bat=()=>{cx.save();cx.translate(hx,hy);cx.rotate(ra);cx.scale(1,rl);racket(0,0,0,.76,shade(L,'racket'),shade(L,'strings'));cx.restore();oval(cx,hx,hy-.005,.056+B.arm*.06,.052+B.arm*.05,skin);if(Math.hypot(gx-hx,gy-hy)<.16)oval(cx,gx,gy,.05+B.arm*.06,.048+B.arm*.05,skin)},low=hy>-1.72&&Math.abs(ra)<2.6;
  if(!low)bat();friend(L,B,false);cx.save();cx.translate(turn*.05,-1.76);headBack(L);cx.restore();if(low)bat()}
const person0=person;person=function(L,o){if(o.front||o.r===undefined||!S.me.pose)return person0(L,o);athlete(L,{...o,pose:S.me.pose})};
/* ---------- the strokes ---------- */
const flip=p=>[-p[0],p[1],-p[2],p[3],-p[4],p[5],-p[6],-p[7],p[8],p[9]];
const READY=[.36,-1.12,.35,.9,.06,-1.2,0,0,.05,.03];
// Each stroke: take the racquet back, drop it, meet the ball, follow through, finish.
const FORE={
 drive:[[.6,-1.42,.55,.82,.34,-1.3,.8,.04,.09,.07],[.68,-.98,2.15,.74,.02,-1.25,.6,.05,.12,.09],[.62,-1.08,1.5,1,-.46,-1.28,.05,.05,.07,.09],[.16,-1.52,.1,.86,-.42,-1.3,-.5,-.02,.02,.07],[-.3,-1.6,-2.05,.86,-.44,-1.46,-.8,-.04,.02,.05]],
 slice:[[.56,-1.62,.3,.84,.2,-1.35,.7,.03,.1,.07],[.64,-1.42,.75,.86,-.05,-1.3,.5,.05,.14,.1],[.62,-1.08,1.3,.95,-.45,-1.2,.1,.07,.16,.12],[.54,-.92,1.7,.78,-.5,-1.15,-.05,.06,.16,.12],[.34,-.94,1.05,.76,-.48,-1.15,-.25,.02,.12,.1]],
 lob:[[.58,-1.3,.8,.82,.3,-1.3,.75,.03,.14,.08],[.62,-.82,2.5,.76,.0,-1.2,.55,.04,.2,.12],[.6,-1.02,1.6,1,-.44,-1.3,.05,.02,.1,.1],[.46,-1.66,.6,.92,-.44,-1.4,-.2,-.05,0,.06],[.16,-1.96,-.25,.9,-.42,-1.42,-.4,-.06,-.03,.04]]};
// Two hands on the backhand. The slice lets the other hand go.
const BACK={
 drive:[[-.46,-1.24,-.6,.82,-.5,-1.33,-.8,-.04,.09,.07],[-.54,-.94,-2.15,.74,-.6,-1.02,-.65,-.05,.12,.09],[-.52,-1.06,-1.5,1,-.44,-1.09,-.1,-.05,.07,.09],[-.06,-1.5,-.1,.86,-.13,-1.55,.5,.02,.02,.07],[.32,-1.6,2.05,.86,.25,-1.62,.8,.04,.02,.05]],
 slice:[[-.36,-1.6,-.3,.84,-.46,-1.66,-.75,-.03,.1,.07],[-.5,-1.4,-.75,.86,-.5,-1.5,-.6,-.05,.14,.1],[-.58,-1.08,-1.3,.95,-.36,-1.28,-.35,-.07,.16,.12],[-.52,-.9,-1.7,.78,-.42,-1.12,-.3,-.06,.16,.12],[-.3,-.96,-1.05,.76,-.46,-1.1,-.2,-.02,.12,.1]],
 lob:[[-.46,-1.16,-.8,.82,-.5,-1.25,-.75,-.03,.14,.08],[-.52,-.8,-2.5,.76,-.57,-.88,-.6,-.04,.2,.12],[-.52,-1.0,-1.6,1,-.44,-1.03,-.1,-.02,.1,.1],[-.36,-1.62,-.5,.92,-.4,-1.7,.2,.04,0,.06],[-.08,-1.94,.25,.9,-.14,-2.0,.4,.05,-.03,.04]]};
const SERVE={hold:[.3,-1.12,-.15,.9,.02,-1.16,.45,0,.02,.02],trophy:[.5,-1.7,-.3,.92,-.34,-2.1,.65,.05,.15,.03],drop:[.4,-1.74,2.75,.7,-.32,-1.85,.35,.03,.04,.02],hit:[.2,-2.14,.05,1,-.28,-1.3,-.1,-.06,-.1,0],thru:[.0,-1.45,-1.2,.9,-.24,-1.2,-.6,-.07,.03,.06],end:[-.32,-1.02,-2.5,.84,-.32,-1.22,-.85,-.06,.11,.1]};
const blend=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),soft=t=>t*t*(3-2*t),kindOf=k=>k==='drop'?'slice':k==='lob'?'lob':'drive';
function stroke(side,kind,hit,by,dx){const m=S.me,five=(side>0?FORE:BACK)[kindOf(kind)].map(p=>p.slice()),c=five[2],up=clamp(1.5-Math.max(0,by-1)*1.05,.4,1.5),y=clamp(-by-.12+.6*Math.cos(up),-1.78,-.72)-c[1],x=side*clamp(Math.abs(dx)-.6*Math.sin(up),.2,.68)-c[0];c[0]+=x;c[1]+=y;c[2]=side*up;if(side<0){c[4]+=x;c[5]+=y}m.st={five,t:0,hit:Math.max(.035,hit),from:m.pose||READY}}
const swing0=swing;swing=function(kind='drive'){const m=S.me,b=S.ball,on=S.mode==='play'&&!(m.cool>0)&&m.pend==null,z=b&&b.by==='them'?{dt:(b.z-ZC)/-b.vz,x:b.x,y:b.y}:null,toss=S.mode==='serve'&&S.toss;swing0(kind);
  if(toss&&S.mode==='play')m.st={five:[SERVE.drop,SERVE.drop,SERVE.hit,SERVE.thru,SERVE.end],t:0,hit:.05,from:m.pose||SERVE.trophy};
  else if(on&&z){const near=z.dt>-.2&&z.dt<.27,k=S.mark;stroke((near&&k?k.x:z.x)>=m.x?1:-1,kind,near?z.dt:.12,near&&k?Math.min(k.y,2):1.05,near?(k?k.x:z.x)-m.x:.9)}};
// Works out where the body should be right now. Runs with the game, so replays show the same strokes.
function moveBody(h){const m=S.me,b=S.ball,ease=(to,k)=>{m.pose=blend(m.pose||READY,to,1-Math.exp(-h*k))};
  if(m.st){const s=m.st,[bk,dr,ht,th,en]=s.five;s.t+=h;const t=s.t,a=t/s.hit;
    if(a<1){m.pose=s.hit>.09?a<.45?blend(s.from,dr,soft(a/.45)):blend(dr,ht,((a-.45)/.55)**1.5):blend(s.from,ht,soft(a));return}
    const u=t-s.hit;if(u<.11){m.pose=blend(ht,th,1-(1-u/.11)**1.6);return}if(u<.27){m.pose=blend(th,en,soft((u-.11)/.16));return}if(u<.4){m.pose=en;return}m.st=null}
  if(S.mode==='serve'){if(!S.toss)return ease(SERVE.hold,9);const t=S.toss.t;m.pose=t<.42?blend(m.pose||SERVE.hold,SERVE.trophy,1-Math.exp(-h*11)):t<PEAK-.16?SERVE.trophy.map((v,i)=>m.pose[i]+(v-m.pose[i])*Math.min(1,h*16)):blend(m.pose,SERVE.drop,1-Math.exp(-h*13));return}
  if(S.mode==='play'&&b&&b.by==='them'){const k=S.mark,hop=b.age<.26?Math.sin(b.age/.26*Math.PI)*-.07:0;
    if(k&&k.t<.72){const d=k.x-m.x;if(!m.side2||Math.abs(d)>.18)m.side2=d>=0?1:-1;const f=(m.side2>0?FORE:BACK).drive;return ease(k.t<.16?blend(f[0],f[1],.5):f[0],k.t<.3?16:11)}
    m.side2=0;const p=READY.slice();p[8]+=.04+hop;return ease(p,12)}
  m.side2=0;ease(READY,9)}
const step1=step;step=function(h){step1(h);if(S.mode!=='replay')moveBody(h)};
/* ---------- how hard the locals and match opponents play ---------- */
const LEVELS={easy:{n:'Easy',spd:.78,err:2.2,add:.07,T:1.22,wide:.78,smart:.45},medium:{n:'Medium',spd:1.3,err:.8,add:0,T:.87,wide:1,smart:1.2},hard:{n:'Difficult',spd:2,err:.22,add:0,T:.56,wide:1.1,smart:1.8}},BORN=RIVALS.map(r=>({...r}));
let level='medium';{const s=store('dl-level');if(LEVELS[s])level=s}
// King of the court always starts from everyone's natural game and gets tougher by itself.
function tune(k){const v=LEVELS[k];RIVALS.forEach((r,i)=>{const o=BORN[i];if(!v)return Object.assign(r,{spd:o.spd,err:o.err,T:o.T,wide:o.wide,smart:o.smart});const quick=o.spd>5&&v.spd>1?1+(v.spd-1)*.35:v.spd;Object.assign(r,{spd:o.spd*quick,err:o.err*v.err+v.add,T:Math.max(.72,o.T*v.T),wide:Math.min(3.6,o.wide*v.wide),smart:Math.min(.95,o.smart*v.smart)})})}
const begin1=begin;begin=function(k){if(k===true||k===false)tune(k?null:level);S.me.st=null;begin1(k)};
const play1=play;play=function(m){if(!LEVELS[m.d])m.d=m.s.length||m.g[0]+m.g[1]+m.p[0]+m.p[1]?'medium':level;m.n=0;tune(m.d);S.me.st=null;play1(m)};
const over1=matchOver;matchOver=function(won){const d=S.match.d;over1(won);$('tx').textContent+=' Played on '+LEVELS[d].n.toLowerCase()+'.'};
{document.head.insertAdjacentHTML('beforeend','<style>.lvl{display:flex;align-items:center;gap:4px;margin:0 0 10px;font-size:15px;flex-wrap:wrap}.lvl span{font-weight:700;margin-right:6px}.lvl button{flex:1;min-height:40px;padding:0 8px;font-size:15px;background:#f1e0ba;color:var(--ink);border-radius:10px}.lvl button:hover{background:#e8d3a4}.lvl button[aria-pressed=true]{background:var(--ink);color:#fff}#row+.lvl{margin:12px 0 0}</style>');
  const all=[],make=t=>{const d=document.createElement('div');d.className='lvl';d.setAttribute('role','group');d.setAttribute('aria-label','Difficulty');d.innerHTML='<span>'+t+'</span>'+Object.entries(LEVELS).map(([k,v])=>`<button type="button" data-l="${k}">${v.n}</button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(b){level=b.dataset.l;store('dl-level',level);paint()}};all.push(d);return d},paint=()=>all.forEach(d=>d.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===level)));
  $('row').after(make('Locals'));$('mrow').before(make('Difficulty'));paint()}

/* ---------- one line of coaching under your player, until you have got the idea ---------- */
// Each entry gives the words to show right now, or nothing. The first one with something to say gets the line.
const coach=[],touch=matchMedia('(pointer:coarse)').matches;
{document.head.insertAdjacentHTML('beforeend','<style>#nudge{position:fixed;left:12px;right:12px;bottom:max(10px,2.5%);text-align:center;text-wrap:balance;font-weight:700;font-size:19px;color:#fff;-webkit-text-stroke:5px var(--ink);paint-order:stroke fill;pointer-events:none}</style>');
  $('skip').insertAdjacentHTML('afterend','<div id="nudge" aria-live="polite" hidden></div>');
  let on='';const step2=step;step=function(h){step2(h);let t='';if(S.mode==='play')for(const f of coach)if(t=f()||'')break;if(t!==on){on=t;$('nudge').textContent=t;$('nudge').hidden=!t}};
  // The javelina lives at the net: say how to lob him until one lands.
  let lobbed=!!store('dl-lob');coach.push(()=>{if(lobbed||!is('jav'))return;const b=S.ball;if(b&&b.by==='you'&&b.kind==='lob'&&b.bn)return store('dl-lob',lobbed=true),'';
    return S.rally>0&&S.op.z<RZ-3&&(touch?'He is at the net! Flick up as you lift to lob him.':'He is at the net! Press W to lob him.')});
  // The tarantula: drop it short, then go around him. Stops once you have won a point that way.
  let around=!!store('dl-drop');const point2=point;point=function(won,why){if(won&&why==='Winner!'&&is('tar')&&S.op.tire>-1.5)store('dl-drop',around=true);point2(won,why)};
  coach.push(()=>!around&&is('tar')&&(worn()?'He is worn out. Hit to the open side!':S.rally>0&&S.op.z<RZ-5&&(touch?'He covers the net! Flick down as you lift for a drop shot.':'He covers the net! Press S for a drop shot.')))
  // The tour locals: one reminder each until you have beaten them with a clean winner.
  let got=store('dl-tour')||'';const point3=point;point=function(won,why){const k=RIVALS[S.lv].k;if(won&&why==='Winner!'&&say3[k]&&!got.includes(k))store('dl-tour',got+=k+' ');point3(won,why)};
  const say3={krat:()=>'He jumps early! Hit the other way.',quail:()=>S.op.scat>0?'The chicks are scattered. Put it away!':'Hit it at the chicks. They only pop it up.',raven:()=>guess()?'He expects it '+(guess()>0?'right':'left')+'. Go '+(guess()>0?'left!':'right!'):'',vult:()=>warmth()<.45?'He is still sleepy. Finish it now!':'He is waking up!',fox:()=>S.mark&&S.mark.real!==undefined?'Is that ring real? Watch the ball.':'',bob:()=>S.op.fast?'':'Hit it clean, or he pounces.',liz:()=>'Hit away from the bump in the sand.',chuck:()=>spent()?'He is out of air! Go for it!':'Keep it going. He is losing air.'};
  coach.push(()=>{const k=RIVALS[S.lv].k;return say3[k]&&!got.includes(k)&&S.rally>0&&say3[k]()})}
