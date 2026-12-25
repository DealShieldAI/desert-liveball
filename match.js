/* ---------- matches: serving, tennis scoring, the scoreboard, saving your place ---------- */
const LENGTHS={quick:{n:'Quick set',d:'First to 4 games',to:4,best:1},full:{n:'Full set',d:'First to 6 games',to:6,best:1},three:{n:'Best of three',d:'Full sets',to:6,best:3}};
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}};
const clone=o=>JSON.parse(JSON.stringify(o)),sum=a=>a[0]+a[1];
// m: p points, g games, s finished sets, srv who serves (0 you, 1 them), tb tiebreak, n how sharp the rival is.
const fresh=(lv,len)=>({lv,len,p:[0,0],g:[0,0],s:[],srv:Math.random()<.5?0:1,tb:false,n:Math.min(16,Math.round(held*.8)),ace:0,df:0});
// Plays one point into a match and says what it finished: '', 'game', 'set' or 'match'.
function score(m,w){
  const L=LENGTHS[m.len],o=1-w;m.p[w]++;
  if(m.p[w]<(m.tb?7:4)||m.p[w]-m.p[o]<2){if(m.tb&&sum(m.p)%2)m.srv=1-m.srv;return''}
  const low=m.p[o];if(m.tb)m.srv=m.tb1;m.p=[0,0];m.g[w]++;m.srv=1-m.srv;
  if(m.tb||m.g[w]>=L.to&&m.g[w]-m.g[o]>1){m.s.push(m.tb?[...m.g,low]:m.g);m.g=[0,0];m.tb=false;return m.s.filter(s=>s[w]>s[1-w]).length>L.best/2?'match':'set'}
  if(m.g[0]===L.to&&m.g[1]===L.to){m.tb=true;m.tb1=m.srv}
  return'game'}
const points=(m,w)=>m.tb?m.p[w]:m.p[0]>2&&m.p[1]>2?(m.p[w]>m.p[1-w]?'Ad':m.p[w]<m.p[1-w]?'':'40'):['0','15','30','40'][m.p[w]];
const rival=()=>RIVALS[S.lv].n,tale=m=>m.s.concat(sum(m.g)||sum(m.p)?[m.g]:[]).map(s=>s[0]+'-'+s[1]+(s.length>2?' ('+s[2]+')':'')).join(', ');
function tally(won){const m=S.match,w=won?0:1,who=won?'you':rival();
  if(S.ball&&S.ball.sv&&won)m.ace++;const was=m.tb,r=score(m,w),last=m.s[m.s.length-1];m.next=r==='match'?won?'win':'lose':'serve';
  m.msg=r==='set'?'Set to '+who+', '+last[w]+'-'+last[1-w]:r==='game'?!was&&m.tb?'Tiebreak!':'Game to '+who:'';S.second=false;store('dl-match',r==='match'?null:m);board2()}
/* ---------- serving ---------- */
const side=()=>sum(S.match.p)%2?-1:1; // 1 is the deuce court, -1 the ad court
const PEAK=.72,tossY=t=>1.5+1.5*(1-((t-PEAK)/PEAK)**2);
const inBox=b=>b.by==='you'?b.z>NET&&b.z<=18.38&&b.x*b.sv<=.08&&Math.abs(b.x)<=HW+.08:b.z<NET&&b.z>=5.42&&b.x*b.sv>=-.08&&Math.abs(b.x)<=HW+.08;
function sky(){const m=S.match,d=m.s.length*4+sum(m.g);S.n=is('owl')?7:d<3?0:d<6?3:7;light()}
// The court is a little slower than life so you can react, so the radar reads as it would on a real court.
const radar=()=>S.mph=Math.round(Math.hypot(S.ball.vx,S.ball.vz)*2.237*1.55);
function serveUp(){const m=S.match,o=S.op,k=side();
  if(m.msg){say(m.msg,1.5);m.msg='';S.mode='ready';S.wait=1.7;S.ball=null;sky();return}
  Object.assign(S,{ball:null,mark:null,toss:null,rally:0,hot:0});S.puffs.length=0;S.drops*=.6;S.lobs*=.6;S.me.yay=o.yay=o.mad=9;S.me.pend=null;o.z=RZ;o.goal=null;o.run=S.me.run=0;
  if(m.srv===0){S.mode='serve';S.me.x=k;S.me.tx=-k*2.1;o.x=-k*2.7;S.me.side=1}
  else{S.mode='oserve';S.wait=1.5;o.x=-k*1.1;o.side=1;S.me.x=S.me.tx=k*1.9}
  const big=[0,1].map(w=>{const c=clone(m);return score(c,w)}),lead=big.findIndex((r,w)=>r&&(r!=='game'||w!==m.srv));
  if(S.second)say('Second serve',1);else if(lead>=0)say({match:'Match point',set:'Set point',game:'Break point'}[big[lead]],1);
  hints();board2()}
function hints(){const n=store('dl-serves')||0;$('sv').hidden=!(S.mode==='serve'&&!S.toss&&n<4)}
function serveStep(h){const m=S.me;S.t+=h;m.sw=S.toss?0:9;S.op.sw+=h;
  const k=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),q=-side();if(k)m.tx+=k*h*4;
  m.tx=q>0?clamp(m.tx,.35,3.85):clamp(m.tx,-3.85,-.35);
  if(S.toss&&(S.toss.t+=h)>PEAK*1.75){S.toss=null;say('Let it drop. Try again',.8);hints()}}
function serveTap(){const m=S.me;if(!S.toss){S.toss={t:0};hints();return}
  const d=S.toss.t-PEAK,a=Math.abs(d);if(d<-.4)return;
  const q=a<.055?2:a<.12?1:0,safe=S.second,bad=Math.random()<(safe?[.35,.06,.01]:[.6,.2,.05])[q],net=bad&&Math.random()<.5,x=m.tx+rnd(-.3,.3)*(q===2?.5:1.3),k=side();
  S.mode='play';S.toss=null;m.sw=.12;m.cool=.3;store('dl-serves',(store('dl-serves')||0)+1);hints();
  launch(m.x+.2,2.7,ZC,clamp(x,-3.95,3.95),bad&&!net?rnd(18.9,20.2):rnd(15.8,17.6),(safe?[1.15,.92,.8]:[1,.76,.51+a*.9])[q],'you',net,'serve');S.ball.sv=k;radar();if(!bad)S.match.top=Math.max(S.match.top||0,S.mph);
  const corner=Math.abs(x)>2.9||Math.abs(x)<1;S.op.react=q===2&&!safe?corner&&Math.random()<.42?.9:.46:.32;S.op.goal=plan();m.tx=m.x;say(q===2?S.mph+' mph!':(d<0?'Early, ':'Late, ')+S.mph+' mph',.7);thock(q===2?1.1:.7,q===2?340:230);for(let i=0;i<5;i++)puff(m.x+.2,2.7,ZC,'#e3f23c')}
function theirServe(){const r=R(),o=S.op,k=side(),safe=S.second,bad=Math.random()<(safe?.05+r.err*.6:.2+r.err),net=bad&&Math.random()<.5;
  S.mode='play';o.sw=0;const tx=k*(Math.random()<r.smart?rnd(2.4,3.6):rnd(.7,2.4)),T=r.T*(safe?.84:.62);bad?launch(o.x+.4,3.1,RZ-.4,tx,net?rnd(6.1,7.8):rnd(3.9,4.9),T,'them',net,'serve'):theirs(o.x+.4,3.1,RZ-.4,tx,rnd(6.1,7.8),T,false,'serve',5.8);S.ball.sv=k;say(radar()+' mph',.7);
  const p=bad?null:predict(S.ball,ZC);if(is('rat'))S.ball.bend=(S.ball.vx>0?1:-1)*rnd(1.6,2.4);S.mark=p&&{x:p.x,y:p.y,t:p.t,T:p.t};thock(.9,200)}
function fault(){const m=S.match,mine=m.srv===0;S.mark=null;S.me.pend=null;
  if(S.second){S.ball.sv=0;if(mine)m.df++;point(!mine,'Double fault');return}
  S.second=true;S.mode='point';S.wait=1.1;S.next='serve';S.match.next='serve';say('Fault',.9);chime([330])}
/* ---------- drawing ---------- */
const meOnly=drawMe,opOnly=drawOp,markOnly=drawMark;
const flat=(a,col)=>poly(cx,a.map(p=>P(p[0],0,p[1])),col);
drawMark=function(){if(S.mode!=='serve')return markOnly();const q=-side(),x=S.me.tx;
  flat([[0,NET+.1],[q*HW,NET+.1],[q*HW,18.3],[0,18.3]],nt?'rgba(212,255,46,.14)':'rgba(227,242,60,.2)');const p=P(x,0,16.8),s=p[2];for(const[r,c]of[[.62,'#17323a'],[.52,'#e3f23c'],[.3,'#17323a'],[.2,'#fff8ea']])oval(cx,p[0],p[1],s*r,s*r*.5,c)};
const lob=(x,y,z,ring)=>{const p=P(x,y,z),s=p[2],r=Math.max(s*.12,3.2);if(nt){cx.globalAlpha=.25;oval(cx,p[0],p[1],r*2.4,r*2.4,'#d4ff2e');cx.globalAlpha=1}oval(cx,p[0],p[1],r,r,'#e3f23c');
  if(ring!==undefined){const near=Math.abs(ring)<.12;cx.strokeStyle='#17323a';cx.lineWidth=near?7:5;const R1=s*(.2+Math.abs(ring)*1.5);for(const[w,c]of[[near?8:6,'#17323a'],[near?5:3,near?'#ffffff':'#e3f23c']]){cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.arc(p[0],p[1],R1,0,7);cx.stroke()}}};
drawMe=function(at){meOnly(at);if(!at&&S.mode==='serve'&&S.toss)lob(S.me.x+.22,tossY(S.toss.t),PZ,S.toss.t-PEAK)};
drawOp=function(at){opOnly(at);if(!at&&S.mode==='oserve'&&S.wait<1)lob(S.op.x-.5,2.6+2*(1-((S.wait-.35)/.65)**2),RZ-.3)};
/* ---------- the scoreboard ---------- */
function board2(){const m=S.match;$('ms').hidden=!m;$('score').hidden=$('rally').hidden=!!m;$('ps').hidden=!m;if(!m)return;
  $('ms').replaceChildren(...[0,1].flatMap(w=>[[w===m.srv?'\u25cf':'','d'],[w?rival():'You','n'],...m.s.map(s=>[s[w],s[w]>s[1-w]?'w':'']),[m.g[w],'g'],[points(m,w),'p']].map(([t,c])=>{const e=document.createElement('span');e.textContent=t;e.className=c;return e})));
  $('ms').style.gridTemplateColumns=`12px max-content repeat(${m.s.length+1},max-content) minmax(28px,max-content)`;
  $('ms').setAttribute('aria-label',(m.srv?rival():'You')+' to serve. Games '+m.g.join(' to ')+'. Points you '+(points(m,0)||'40')+', '+rival()+' '+(points(m,1)||'40'))}
const begin0=begin;
begin=function(k){const kept=k==='r'&&store('dl-match');if(kept)return play(kept);if(k==='m')return play(fresh(S.lv,again));S.match=null;S.second=false;S.toss=null;board2();begin0(k)};
let again='quick';
function play(m){wake();again=m.len;S.match=m;S.lv=m.lv;S.king=true;S.second=false;S.toss=null;S.drops=S.lobs=0;S.hist.length=0;S.clip=null;S.me.yay=S.op.yay=S.op.mad=9;S.op.x=S.me.x=S.me.tx=0;S.op.z=RZ;S.ball=null;
  $('mt').hidden=true;$('home').hidden=false;$('card').hidden=true;$('hud').hidden=false;document.activeElement.blur();sky();store('dl-match',m);
  m.msg='';m.next=S.next='serve';S.mode='ready';S.wait=1.7;const q=RIVALS[m.lv];if(q.tip&&!met.includes(q.k)){met+=q.k+' ';save()}say(sum(m.g)||sum(m.p)||m.s.length?'Where were we?':(m.srv?rival():'You')+(m.srv?' serves first':' serve first'),1.5);board2()}
function leave(){S.match=null;S.mode='menu';S.ball=S.mark=S.toss=null;S.op.sw=9;S.op.run=0;S.second=false;$('sv').hidden=true;$('skip').hidden=true;$('say').classList.remove('on')}
function matchOver(won){const m=S.match,rec=store('dl-rec')||{},r=rec[m.lv]||[0,0];r[won?0:1]++;rec[m.lv]=r;store('dl-rec',rec);store('dl-match',null);
  const res=tale({...m,g:[0,0],p:[0,0]}),n=(x,a)=>x+' '+a+(x===1?'':'s');leave();
  card(won?'You beat '+rival():rival()+' wins',res+'. '+n(m.ace,'ace')+', '+n(m.df,'double fault')+(m.top?', fastest serve '+m.top+' mph':'')+'. You are '+r[0]+' and '+r[1]+' against '+rival()+'.','Rematch','m','Play the locals');board2();save()}
/* ---------- choosing a match ---------- */
{document.head.insertAdjacentHTML('beforeend','<style>#ms{flex:none;background:var(--cream);border-radius:14px;padding:8px 12px 8px 8px;display:grid;gap:3px 9px;font-weight:700;align-items:center;font-variant-numeric:tabular-nums;white-space:nowrap}#ms span{text-align:center;font-size:17px;line-height:1.3}#ms .n{text-align:left;font-size:16px}#ms .d{color:#b93f24;font-size:13px}#ms .p{background:var(--ink);color:#fff;border-radius:7px;padding:0 6px;min-height:1.3em}#ms .w{color:#14677a}#ms span:not(.w):not(.n):not(.d):not(.g):not(.p){opacity:.6}#mute{white-space:nowrap;padding:0 12px}#ps{pointer-events:auto;font-size:15px;min-height:44px;padding:0 14px;background:var(--cream);color:var(--ink)}#side{flex-wrap:wrap;flex:1;justify-content:flex-end}#sv{position:fixed;left:16px;right:16px;bottom:5%;text-align:center;font-weight:700;font-size:18px;color:#fff;-webkit-text-stroke:5px var(--ink);paint-order:stroke fill;pointer-events:none;text-wrap:balance}#mt .pics{grid-template-columns:repeat(3,minmax(0,1fr))}#mt .pics button{gap:1px;padding:3px 0 4px}#mt .pics small{font-size:12px;font-weight:500}#mt .pics button:disabled{opacity:.55;cursor:default}#mt .pics button:disabled:hover{background:none}#ln{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:4px 0 14px}#ln button{padding:8px 4px;font-size:15px;line-height:1.2;border-radius:14px;background:none;color:var(--ink);box-shadow:inset 0 0 0 2px #d9c294}#ln button small{display:block;font-size:12px;font-weight:500}#ln button[aria-pressed=true]{background:var(--ink);color:#fff;box-shadow:none}#mt h1{font-size:30px}#keep{width:100%;margin-bottom:12px}#mrow{display:flex;gap:10px}@media(max-height:620px){#mt .pics canvas{width:40px!important;height:40px!important}}</style>');
  $('score').insertAdjacentHTML('afterend','<div id="ms" role="img" hidden></div>');$('mute').insertAdjacentHTML('beforebegin','<button id="ps" hidden>Pause</button>');
  $('skip').insertAdjacentHTML('afterend','<div id="sv" hidden></div>');$('sv').textContent=matchMedia('(pointer:coarse)').matches?'Slide to aim and lift to toss. Tap again when the ring closes.':'Move to aim. Click to toss, then click again when the ring closes.';
  $('look').insertAdjacentHTML('afterend','<div id="mt" hidden><h1>Play a match</h1><button id="keep"></button><div id="who" class="pics"></div><div id="ln"></div><div id="mrow"><button id="mgo">Play</button><button id="mx" class="lite">Back</button></div></div>');
  let pickLv=0,len='quick';const open=i=>i<5||i<NEW&&(i===5?held>=5:met.includes(RIVALS[i].k)||(i===8&&held>=8));
  const pic=i=>{const c=document.createElement('canvas'),d=Math.min(devicePixelRatio||1,3),px=46;c.width=c.height=px*d;c.style.cssText=`position:static;width:${px}px;height:${px}px;border-radius:50%`;const g=c.getContext('2d'),keep=[cx,nt,S.lv,S.op];cx=g;nt=false;S.lv=i;S.op={...S.op,x:0,z:RZ,sw:9,side:1,run:0,yay:9,mad:9};
    g.fillStyle='#f3cf98';g.fillRect(0,0,px*d,px*d);opOnly([px*d*.47,px*d*(i===5?1.12:.99),px*d*.5]);if(!open(i)){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(23,50,58,.88)';g.fillRect(0,0,px*d,px*d)}[cx,nt,S.lv,S.op]=keep;return c};
  const draw2=()=>{const m=store('dl-match'),rec=store('dl-rec')||{};$('keep').hidden=!m;if(m)$('keep').textContent='Keep playing '+RIVALS[m.lv].n+(tale(m)?', '+tale(m):'');
    $('who').replaceChildren(...RIVALS.slice(0,NEW).map((r,i)=>{const b=document.createElement('button'),ok=open(i);b.type='button';b.disabled=!ok;b.setAttribute('aria-pressed',i===pickLv);b.append(pic(i),ok?r.n:'???');const s=document.createElement('small');s.textContent=!ok?'Not met':rec[i]?rec[i].join('-'):'\u00a0';b.append(s);b.onclick=()=>{pickLv=i;S.lv=i;draw2()};return b}));
    $('ln').replaceChildren(...Object.entries(LENGTHS).map(([k,l])=>{const b=document.createElement('button'),s=document.createElement('small');b.type='button';b.setAttribute('aria-pressed',k===len);s.textContent=l.d;b.append(l.n,s);b.onclick=()=>{len=k;draw2()};return b}));$('mgo').textContent='Play '+RIVALS[pickLv].n};
  const label=()=>$('mb').textContent=store('dl-match')&&$('go').textContent!=='Keep playing'?'Keep playing your match':'Play a match',show=on=>{$('mt').hidden=!on;$('home').hidden=on;$('card').scrollTop=0;if(on)draw2();else label();(on?store('dl-match')?$('keep'):$('mgo'):$('mb')).focus({preventScroll:true})};
  $('mb').onclick=()=>{S.king=true;S.n=0;pickLv=open(S.lv)?S.lv:0;light();show(true)};$('mx').onclick=()=>show(false);$('mgo').onclick=()=>play(fresh(pickLv,len));$('keep').onclick=()=>{const m=store('dl-match');if(m)play(m)};
  $('ps').onclick=()=>{const m=S.match;if(!m)return;store('dl-match',m);const t=tale(m);leave();card('Match paused',(t?t+' against '+rival()+'. ':'')+'It will be here when you come back, even if you close the game.','Keep playing','r','Play the locals');board2()};
  const card0=card;card=function(...a){card0(...a);label()};label()}
