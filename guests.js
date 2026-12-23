/* ---------- king of the court guests: javelina, rattlesnake, barn owl ---------- */
const local=drawOp,GUEST={jav(o,sd,a,rk){const A='#8c7a70',B='#5f5049',r=Math.sin(o.run)*.2;
  for(const q of[-1,1]){line(cx,[[q*.15,-.55],[q*.17-r*q*.3,-.3],[q*.17+r*q,-.07]],.13,B);poly(cx,[[q*.17+r*q-.08,-.1],[q*.17+r*q+.08,-.1],[q*.17+r*q+.1,0],[q*.17+r*q-.1,0]],'#2b2220')}
  for(let i=0;i<9;i++){const t=Math.PI*(1.08+i*.105);poly(cx,[[Math.cos(t-.09)*.36,-.86+Math.sin(t-.09)*.44],[Math.cos(t)*.5,-.86+Math.sin(t)*.6],[Math.cos(t+.09)*.36,-.86+Math.sin(t+.09)*.44]],'#3d322e')}
  oval(cx,0,-.85,.4,.46,A);oval(cx,.12,-.85,.27,.44,B);oval(cx,-.02,-.8,.24,.33,'#d8c8b8');
  cx.save();cx.beginPath();cx.ellipse(0,-.85,.41,.47,0,0,7);cx.clip();cx.fillStyle='#d42a5b';cx.fillRect(-.5,-1.08,1,.46);cx.fillStyle='#fff8ea';cx.fillRect(-.5,-.88,1,.07);cx.restore();neon(()=>halo([[-.34,-.845],[.34,-.845]],.045,'#ff3fa4'));
  const hx=sd*(.4+.32*Math.abs(Math.cos(a*.6))),hy=-.9-.1*Math.sin(a);line(cx,[[-.32*sd,-1.05],[-.5*sd,-.78]],.12,A);line(cx,[[.32*sd,-1.05],[hx,hy]],.12,A);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  cx.translate(0,-1.42);for(const q of[-1,1]){poly(cx,[[q*.1,-.14],[q*.3,-.36],[q*.27,-.04]],B);poly(cx,[[q*.15,-.14],[q*.26,-.28],[q*.24,-.08]],'#c98f88')}
  for(let i=-2;i<3;i++)poly(cx,[[i*.05-.035,-.18],[i*.07,-.4+Math.abs(i)*.04],[i*.05+.035,-.18]],'#3d322e');
  oval(cx,0,0,.26,.24,A);oval(cx,0,.17,.27,.055,'#d8c8b8');oval(cx,0,.13,.17,.14,B);oval(cx,0,.15,.12,.085,'#c98f88');for(const q of[-1,1]){oval(cx,q*.045,.15,.02,.03,'#4a2f2c');poly(cx,[[q*.13,.2],[q*.2,.05],[q*.18,.21]],'#fff8ea');line(cx,[[q*.17,-.15],[q*.06,-.1]],.03,'#2b2220')}eyes(-.05,.105,.04)},
 rat(o,sd,a,rk){const A='#c99a5e',B='#8a5f35',D='#5f3f25',w=calm?0:Math.sin(S.t*2.4)*.04,rt=calm?0:Math.sin(S.t*60)*.03;
  const tx=sd*(.5+.22*Math.abs(Math.cos(a*.6))),ty=-.78-.1*Math.sin(a);line(cx,[[sd*.3,-.12],[sd*.62,-.3],[tx,ty]],.13,B);rk(tx,ty,sd*(1.15-a*.75),.62,'#ef6a48');
  for(let i=0;i<3;i++)oval(cx,-sd*(.6+i*.09)+rt,-.2-i*.1,.075-i*.01,.06,i%2?'#e8d3a0':'#f6e4c4',-sd*.7);line(cx,[[-sd*.3,-.1],[-sd*.58,-.16]],.13,B);
  for(const[y,x]of[[-.14,.5],[-.36,.41],[-.55,.31]]){oval(cx,0,y,x,.17,D);oval(cx,0,y-.025,x,.15,A);for(let i=-2;i<3;i++)poly(cx,[[i*x*.36-.07,y-.02],[i*x*.36,y-.1],[i*x*.36+.07,y-.02],[i*x*.36,y+.06]],B)}
  neon(()=>{for(const[y,x]of[[-.1,.4],[-.32,.32],[-.52,.23]])halo([[-x,y],[0,y+.05],[x,y]],.03,'#ffb03c')});
  const nk=[[0,-.6],[w*2-.06*sd,-.85],[w,-1.12],[w*1.5,-1.34]];line(cx,nk,.27,D);line(cx,nk,.24,A);line(cx,nk,.12,'#f6e4c4');cx.fillStyle='#2f9aa8';cx.fillRect(w-.135,-1.13,.27,.075);neon(()=>halo([[w-.1,-1.09],[w+.1,-1.09]],.04,'#6bffe0'));
  cx.translate(w*1.5,-1.45);if((S.t*.7%1)<.45||calm){line(cx,[[0,.16],[0,.32]],.025,'#d42a5b');line(cx,[[-.05,.38],[0,.31],[.05,.38]],.022,'#d42a5b')}
  curve([-.13,-.13,-.3,-.02,-.29,.1,-.12,.18,-.05,.21,.05,.21,.12,.18,.29,.1,.3,-.02,.13,-.13,.06,-.18,-.06,-.18,-.13,-.13],A);curve([-.17,.1,-.08,.05,.08,.05,.17,.1,.1,.2,-.1,.2,-.17,.1],'#f6e4c4');for(const q of[-1,1]){oval(cx,q*.035,.1,.011,.014,D);poly(cx,[[q*.07,.15],[q*.085,.23],[q*.1,.145]],'#fff')}
  eyes(-.01,.11,.045);for(const q of[-1,1])poly(cx,[[q*.03,-.055],[q*.2,-.115],[q*.19,-.045]],B)},
 owl(o,sd,a,rk){const A='#d9a55c',B='#a87636',fl=calm?0:Math.sin(S.t*7)*.12,up=calm?0:Math.sin(S.t*2.2)*.05;cx.translate(0,-.16+up);
  for(const q of[-1,1])line(cx,[[q*.1,-.35],[q*.11,-.12]],.05,'#d99a4a'),line(cx,[[q*.11-.07,-.07],[q*.11,-.13],[q*.11+.07,-.07]],.035,'#d99a4a');poly(cx,[[-.14,-.5],[.14,-.5],[.09,-.14],[-.09,-.14]],B);
  const wing=(q,l)=>{curve([q*.22,-1.12,q*.6,-1.2+l,q*.72,-.8+l,q*.66,-.38+l,q*.5,-.48+l,q*.36,-.42,q*.2,-.55,q*.2,-.7,q*.2,-.9,q*.22,-1.12],B);for(let i=0;i<3;i++)line(cx,[[q*(.32+i*.09),-.98+l*.6+i*.04],[q*(.35+i*.1),-.6+l*.8]],.035,A);neon(()=>halo([[q*.4,-1.1+l*.7],[q*.6,-.88+l],[q*.65,-.48+l]],.028,'#ffd23c'))};
  wing(-sd,fl);const hx=sd*(.42+.24*Math.abs(Math.cos(a*.6))),hy=-.86-.1*Math.sin(a);wing(sd,-.1*Math.sin(a));rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  oval(cx,0,-.8,.29,.42,A);oval(cx,0,-.74,.22,.36,'#fff8ea');for(const[x,y]of[[-.1,-.85],[.08,-.8],[-.03,-.68],[.11,-.6],[-.12,-.58]])oval(cx,x,y,.014,.018,B);
  cx.translate(0,-1.3);oval(cx,0,-.01,.33,.3,B);oval(cx,0,-.03,.31,.27,A);const heart=[0,-.1,.06,-.27,.3,-.25,.27,.0,.25,.14,.1,.22,0,.27,-.1,.22,-.25,.14,-.27,0,-.3,-.25,-.06,-.27,0,-.1];curve(heart,'#fff8ea');
  neon(()=>{for(const q of[-1,1])halo([[0,-.1],[q*.1,-.2],[q*.22,-.17],[q*.26,-.02],[q*.18,.13],[0,.25]],.022,'#c9f4ff')});
  for(const q of[-1,1]){oval(cx,q*.115,-.02,.062,.068,'#17181f');oval(cx,q*.115+.018,-.045,.018,.02,'#fff')}neon(()=>{for(const q of[-1,1]){oval(cx,q*.115,-.02,.07,.076,'#f4ffe0');oval(cx,q*.115,-.015,.045,.052,'#1b1033')}});
  curve([-.03,.05,-.045,.1,-.02,.14,0,.17,.02,.14,.045,.1,.03,.05,.015,.03,-.015,.03,-.03,.05],'#e0a08a')}};
drawOp=function(at){const o=S.op,g=GUEST[RIVALS[S.lv].k];if(!g)return local(at);put(o.x,o.z,()=>{
  if(!at&&!calm){if(o.yay<1.1)cx.translate(0,-Math.abs(Math.sin(o.yay*9))*.6*(1.1-o.yay));if(o.mad<1.4)cx.rotate(Math.sin(o.mad*22)*.05)}
  const big=at?1:Math.max(1.9,46/P(0,0,RZ)[2]/1.6);cx.scale(big,big);cx.translate(0,is('rat')?0:-Math.abs(Math.cos(o.run))*(o.run?.07:0)+Math.sin(S.t*2.6)*.015);
  g(o,o.side,arm(o),(x,y,a,l,c)=>{const t=o.mad;if(at||t>8)return racket(x,y,a,l,c);racket(x+o.side*Math.min(t,.9)*1.3,Math.min(y-t*2.4+t*t*4.2,-.05),a+(t<.9?t*11:9.9),l,c)})},at)};
// The owl's ball goes dark once it reaches the net, and so does the ring. Both come back with the same time left to react, however fast she hits.
const left=b=>(Math.max(0,b.z-4)+Math.min(4.2,b.z+.2)/b.sx)/-b.vz;
const dim=()=>{const b=S.ball;return is('owl')&&b&&b.by==='them'&&b.age>.05&&S.mode==='play'&&!b.bn&&b.z<17&&left(b)>.58};
const litBall=drawBall,litMark=drawMark;
drawBall=function(){if(!dim())return litBall();const b=S.ball,p=P(b.x,b.y+.12,b.z);cx.globalAlpha=.3;oval(cx,p[0],p[1],Math.max(p[2]*.1,2),Math.max(p[2]*.1,2),'#6a5cc0');cx.globalAlpha=1};
// Arrows beside the ring show which way the rattlesnake's ball will bend.
drawMark=function(){if(dim())return;litMark();const k=S.mark,b=S.ball;if(!k||!b||!b.bend||b.bn||S.mode!=='play')return;
  const q=Math.sign(b.bend),p=P(k.x,Math.min(k.y,2)+.12,ZC),s=p[2],y=p[1]-s*1.35,on=calm?2:S.t*6%3|0;for(let i=0;i<3;i++){const x=p[0]+q*s*(i*.34-.2);for(const[w,c]of[[.2,'#17323a'],[.11,i===on||calm?'#ff7a3c':'#fff4dc']])line(cx,[[x-q*s*.1,y-s*.2],[x+q*s*.1,y],[x-q*s*.1,y+s*.2]],s*w,c)}};
