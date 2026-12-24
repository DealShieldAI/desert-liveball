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
/* ---------- from round 20: scorpion and tarantula ---------- */
GUEST.sco=(o,sd,a,rk)=>{const A='#d98f3f',B='#a35f27',C='#f0bd72',hit=o.last&&o.sw<.34,k=hit?Math.sin(o.sw/.34*Math.PI):0,q=-sd,sw=calm?0:Math.sin(S.t*2)*.035,hot=o.st||hit,r=Math.sin(o.run)*.09,pulse=calm?.8:.65+.35*Math.sin(S.t*16);cx.scale(1.14,1.14);
  // The tail arches over his head. In a stinger it whips forward.
  const tail=[[q*.12,-.42],[q*.46,-.62],[q*.68,-.98],[q*.68+sw,-1.38],[q*(.46-k*.2)+sw,-1.72+k*.06],[q*(.14-k*.5)+sw,-1.9+k*.14]],tip=[q*(-.1-k*.6)+sw,-1.76+k*.34],end=tail[5],g=nt?'#d8fff4':'#ffe45c';
  line(cx,tail,.21,B);tail.forEach(([x,y],i)=>i&&oval(cx,x,y,.135-i*.006,.125-i*.006,A));
  if(hot){const gl=cx.createRadialGradient(end[0],end[1],0,end[0],end[1],.72);gl.addColorStop(0,nt?'rgba(150,255,225,.95)':'rgba(255,214,60,.95)');gl.addColorStop(1,nt?'rgba(150,255,225,0)':'rgba(255,190,40,0)');const G=()=>{cx.globalAlpha=pulse;cx.fillStyle=gl;cx.beginPath();cx.arc(end[0],end[1],.72,0,7);cx.fill();cx.globalAlpha=1};G();neon(G)}
  oval(cx,end[0],end[1],.16,.145,hot?g:B);line(cx,[end,tip],.075,hot?g:'#5f3417');
  for(const p of[-1,1])for(let i=0;i<3;i++)line(cx,[[p*.2,-.5-i*.1],[p*(.46+i*.05),-.62-i*.12+p*r],[p*(.5+i*.13),-.05]],.07,B);
  oval(cx,0,-.42,.25,.22,B);oval(cx,0,-.66,.31,.24,A);oval(cx,0,-.42,.17,.05,C);
  const claw=(x,y,p)=>{oval(cx,x,y,.13,.12,A);curve([x-.12,y,x-.19,y-.18,x-.09,y-.3,x-.02,y-.31,x-.07,y-.2,x-.04,y-.12,x,y-.02],B);curve([x+.12,y,x+.19,y-.18,x+.09,y-.3,x+.02,y-.31,x+.07,y-.2,x+.04,y-.12,x,y-.02],A)};
  const hx=sd*(.42+.3*Math.abs(Math.cos(a*.6))),hy=-.84-.1*Math.sin(a);line(cx,[[q*.25,-.86],[q*.5,-.76],[q*.52,-.98]],.1,B);claw(q*.52,-1.02,q);line(cx,[[sd*.25,-.86],[sd*.44,-.72],[hx,hy]],.1,B);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');oval(cx,hx,hy,.12,.11,A);
  oval(cx,0,-.98,.33,.27,A);oval(cx,0,-.88,.22,.13,C);cx.fillStyle='#2f9aa8';cx.beginPath();cx.ellipse(0,-1.08,.315,.19,0,Math.PI,0);cx.fill();cx.fillRect(-.315,-1.09,.63,.05);line(cx,[[-.08,-.83],[0,-.8],[.08,-.83]],.025,'#5f3417');
  // Real scorpions glow blue-green under ultraviolet light.
  neon(()=>{const T='#2fe6c8',U='#a8fff0';line(cx,tail,.15,'#159d94');tail.forEach(([x,y],i)=>i&&oval(cx,x,y,.11-i*.005,.1-i*.005,T));oval(cx,end[0],end[1],.15,.135,hot?'#fff':U);line(cx,[end,tip],.06,hot?'#fff':U);
    for(const p of[-1,1])for(let i=0;i<3;i++)line(cx,[[p*.26,-.52-i*.1],[p*(.46+i*.05),-.62-i*.12+p*r],[p*(.5+i*.13),-.05]],.04,T);oval(cx,0,-.42,.22,.18,'#159d94');oval(cx,0,-.66,.28,.2,T);oval(cx,0,-.98,.31,.25,T);for(const x of[q*.52,hx])oval(cx,x,x===hx?hy:-1.02,.11,.1,U);halo([[-.29,-1.07],[.29,-1.07]],.04,'#ff7cc4')});
  cx.translate(0,-.97);eyes(0,.115,.05)};
GUEST.tar=(o,sd,a,rk)=>{const A='#4a3733',B='#2e2220',K='#ef7f3a',tired=o.tire>0,dn=tired?.3:0,r=Math.sin(o.run)*.1,br=calm?0:Math.sin(S.t*(tired?9:2.4))*(tired?.03:.012);
  const legs=[];for(const p of[-1,1])for(let i=0;i<4;i++){if(p===sd&&i===3)continue;const u=(i%2?1:-1)*p*r;legs.push([[p*.22,-.62-i*.07+dn*.4],[p*(.52+i*.17),-.8-i*.2+dn*(1+i*.35)+u],[p*(.68+i*.3),i===3&&!tired?-.42:-.03]])}
  for(const l of legs){line(cx,l,.15,B);line(cx,l,.09,A);const m=(s,t)=>[l[s][0]+(l[s+1][0]-l[s][0])*t,l[s][1]+(l[s+1][1]-l[s][1])*t];line(cx,[m(0,.78),l[1],m(1,.2)],.14,K);line(cx,[m(1,.62),m(1,.74)],.12,K)}
  cx.translate(0,dn*.55+br);for(let i=0;i<13;i++){const t=Math.PI*(1.02+i*.08);poly(cx,[[Math.cos(t-.07)*.42,-.98+Math.sin(t-.07)*.38],[Math.cos(t)*.55,-.98+Math.sin(t)*.5],[Math.cos(t+.07)*.42,-.98+Math.sin(t+.07)*.38]],B)}oval(cx,0,-.98,.46,.42,A);oval(cx,.1,-.98,.32,.39,B);
  const hx=sd*(.5+.42*Math.abs(Math.cos(a*.6))),hy=-.86-.12*Math.sin(a);line(cx,[[sd*.2,-.72],[sd*.46,-1.02],[hx,hy]],.14,B);line(cx,[[sd*.36,-.9],[sd*.46,-1.02],[sd*.56,-.98]],.13,K);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  oval(cx,0,-.66,.36,.31,A);oval(cx,0,-.55,.25,.17,'#6b514a');cx.fillStyle='#d42a5b';cx.fillRect(-.33,-.89,.66,.075);for(const p of[-1,1]){curve([p*.03,-.5,p*.16,-.5,p*.17,-.36,p*.08,-.27,p*.05,-.33,p*.03,-.4,p*.03,-.5],B);poly(cx,[[p*.06,-.33],[p*.1,-.2],[p*.13,-.34]],'#fff8ea');oval(cx,p*.25,-.75,.04,.045,'#fff');oval(cx,p*.25,-.745,.022,.026,'#1b1b1b');oval(cx,p*.05,-.8,.032,.036,'#fff');oval(cx,p*.05,-.795,.018,.02,'#1b1b1b')}
  neon(()=>{for(const l of legs){const m=(s,t)=>[l[s][0]+(l[s+1][0]-l[s][0])*t,l[s][1]+(l[s+1][1]-l[s][1])*t-dn*.55-br];halo([m(0,.8),[l[1][0],l[1][1]-dn*.55-br],m(1,.18)],.05,'#ff9a3c')}halo([[-.3,-.85],[.3,-.85]],.04,'#ff4fb0');for(const p of[-1,1]){oval(cx,p*.25,-.75,.04,.045,'#f4ffe0');oval(cx,p*.05,-.8,.032,.036,'#f4ffe0')}});
  cx.save();cx.translate(0,-.65);eyes(0,.125,.055);cx.restore();
  if(tired){for(const p of[-1,1])line(cx,[[p*.06,-.71],[p*.2,-.71]],.05,A);if(!calm)for(let i=0;i<3;i++){const u=(S.t*1.6+i*.37)%1,p=i%2?1:-1;oval(cx,p*(.4+u*.25),-1.05-u*.25+u*u*.5,.035,.055,'#8fe0f0')}}};
/* ---------- the tour locals: kangaroo rat, quail family, chuckwalla ---------- */
GUEST.krat=(o,sd,a,rk,at)=>{const A='#d9a066',B='#a87243',C='#fff1d8',air=!at&&o.hop&&o.hopT<.34?Math.sin(o.hopT/.34*Math.PI):0,sm=!at&&o.last&&o.sw<.45?Math.sin(o.sw/.45*Math.PI):0,idle=calm||at?0:Math.abs(Math.sin(S.t*6))*.05,up=Math.max(air*.42,sm*.75,idle),q=-sd,w=calm?0:Math.sin(S.t*5)*.05,crouch=1-up*.12;
  cx.translate(0,-up);const tl=[[q*.2,-.3],[q*.62,-.16+up*.3],[q*.98,-.42+w+up*.4],[q*1.2,-.86+w+up*.3]];line(cx,tl,.055,B);oval(cx,q*1.22,-.96+w+up*.3,.085,.17,'#5f4230',q*.35);oval(cx,q*1.24,-1.05+w+up*.3,.045,.07,C,q*.35);
  for(const p of[-1,1]){oval(cx,p*.26,-.36,.19,.25,p===sd?A:B,p*.25);line(cx,[[p*.3,-.22],[p*.26,-.05+up*.16]],.09,B);oval(cx,p*.33,-.03+up*.2,.25,.065,C,p*(-.06-up*.5))}
  oval(cx,0,-.62*crouch,.33,.42,A);oval(cx,sd*.1,-.62,.2,.4,B);oval(cx,0,-.56,.23,.34,C);cx.fillStyle='#2f9aa8';cx.beginPath();cx.roundRect(-.29,-.83,.58,.085,.03);cx.fill();
  const hx=sd*(.4+.3*Math.abs(Math.cos(a*.6))),hy=-.8-.12*Math.sin(a)-sm*.35;line(cx,[[q*.22,-.8],[q*.34,-.66],[q*.22,-.6]],.065,A);line(cx,[[sd*.22,-.82],[hx,hy]],.075,A);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  cx.translate(0,-1.14*crouch);for(const p of[-1,1]){oval(cx,p*.25,-.23,.115,.14,B,p*.5);oval(cx,p*.25,-.22,.065,.09,'#f3b9a4',p*.5)}oval(cx,0,0,.35,.3,A);oval(cx,0,.13,.24,.14,C);for(const p of[-1,1])oval(cx,p*.27,.06,.07,.11,C,p*.2);oval(cx,0,.09,.045,.035,'#d46a78');for(const p of[-1,1])for(let i=0;i<3;i++)line(cx,[[p*.08,.13],[p*.42,.07+i*.07]],.009,'#7a5a42');cx.fillStyle='#fff';cx.fillRect(-.035,.19,.07,.07);
  for(const p of[-1,1]){oval(cx,p*.16,-.06,.095,.11,'#201a1c');oval(cx,p*.16+.03,-.1,.032,.036,'#fff')}neon(()=>{for(const p of[-1,1]){oval(cx,p*.16,-.06,.1,.115,'#f4ffe0');oval(cx,p*.16,-.05,.07,.085,'#1b1033')}halo([[-.24,.27],[.24,.27]],.05,'#6bffe0')})};
const plume=(x,y,s,col)=>{cx.strokeStyle=col;cx.lineCap='round';cx.lineWidth=.035*s;cx.beginPath();cx.moveTo(x,y);cx.quadraticCurveTo(x+.01*s,y-.2*s,x+.13*s,y-.26*s);cx.stroke();oval(cx,x+.17*s,y-.24*s,.085*s,.055*s,col,.7)};
function chickArt(k,i){const r=Math.sin(k.run||0)*.09,hop=k.run&&!calm?Math.abs(Math.sin(k.run))*.05:0;for(const p of[-1,1]){line(cx,[[p*.07,-.16],[p*.08+r*p,-.02]],.03,'#d99a4a');oval(cx,p*.08+r*p+.03,-.015,.05,.016,'#d99a4a')}cx.translate(0,-hop);oval(cx,0,-.25,.18,.17,i%2?'#e0b877':'#d6a762');for(const p of[-.09,0,.09])line(cx,[[p,-.4],[p*1.25,-.24]],.03,'#8f6236');oval(cx,0,-.19,.11,.08,'#fff1d8');oval(cx,0,-.44,.135,.125,i%2?'#ecc88a':'#e0b877');line(cx,[[0,-.56],[0,-.46]],.05,'#8f6236');plume(0,-.55,.42,'#4a3526');poly(cx,[[-.035,-.42],[.035,-.42],[0,-.355]],'#e08a3c');for(const p of[-1,1])oval(cx,p*.06,-.455,.022,.026,'#1b1b1b');neon(()=>{for(const p of[-1,1])oval(cx,p*.06,-.455,.026,.03,'#f4ffe0');halo([[-.1,-.3],[.1,-.3]],.03,'#e8ff3c')})}
GUEST.quail=(o,sd,a,rk,at)=>{const A='#8796a6',B='#5f6f82',C='#f3e2bd',r=Math.sin(o.run)*.17,q=-sd;
  if(at)for(const[i,x]of[[0,-.72],[1,.74],[2,-1.02]]){cx.save();cx.translate(x,.02);chickArt({run:0},i);cx.restore()}
  for(const p of[-1,1]){line(cx,[[p*.13,-.42],[p*.15-p*r*.3,-.22],[p*.15+p*r,-.04]],.05,'#c98f4a');for(const t of[-.07,0,.07])line(cx,[[p*.15+p*r,-.04],[p*.15+p*r+t,-.005]],.028,'#c98f4a')}
  poly(cx,[[q*.2,-.62],[q*.7,-.42],[q*.62,-.3],[q*.1,-.34]],B);oval(cx,0,-.74,.4,.42,A);oval(cx,0,-.6,.31,.27,C);oval(cx,0,-.53,.15,.12,'#3a2a26');for(let i=0;i<4;i++)for(const p of[-1,1])line(cx,[[p*(.29+i*.012),-.66+i*.075],[p*(.39-i*.028),-.55+i*.06]],.035,'#fff4dc'),line(cx,[[p*(.31+i*.01),-.69+i*.075],[p*(.41-i*.028),-.59+i*.06]],.02,'#8a4a2e');cx.fillStyle='#d42a5b';cx.beginPath();cx.roundRect(-.31,-1.0,.62,.085,.03);cx.fill();
  const hx=sd*(.42+.32*Math.abs(Math.cos(a*.6))),hy=-.82-.12*Math.sin(a);curve([q*.3,-.95,q*.55,-.85,q*.54,-.55,q*.36,-.42,q*.33,-.55,q*.25,-.75,q*.3,-.95],B);curve([sd*.25,-.98,sd*.4,-1.0,hx,hy-.13,hx+sd*.05,hy,hx,hy+.12,sd*.4,-.62,sd*.25,-.72],B);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  cx.translate(0,-1.27);oval(cx,0,0,.25,.24,A);curve([-.24,-.03,-.26,-.3,.26,-.3,.24,-.03,.13,-.13,-.13,-.13,-.24,-.03],'#a4502e');line(cx,[[-.21,-.02],[-.12,-.105],[0,-.125],[.12,-.105],[.21,-.02]],.04,'#fff4dc');curve([-.16,.03,-.17,.22,.17,.22,.16,.03,.06,-.02,-.06,-.02,-.16,.03],'#2b2326');line(cx,[[-.17,.12],[-.09,.215],[.09,.215],[.17,.12]],.03,'#fff4dc');poly(cx,[[-.05,.04],[.05,.04],[0,.14]],'#e08a3c');plume(0,-.22,1.25,'#2b2326');eyes(-.02,.1,.045);neon(()=>{halo([[-.2,-.03],[0,-.125],[.2,-.03]],.03,'#6bffe0');halo([[-.26,.32],[.26,.32]],.04,'#ff4fb0')})};
GUEST.chuck=(o,sd,a,rk,at)=>{const tired=!at&&o.tire>0&&!o.air,goal=at?3:o.air,p0=tired?.0:goal/4;o.puff===undefined&&(o.puff=p0);if(!at)o.puff+=(p0-o.puff)*.08;const u=at?.8:o.puff,A='#4d3b38',B='#33282a',C='#e0673c',w=.5+u*.42,h=.46+u*.2,r=Math.sin(o.run)*.12,q=-sd,br=calm?0:Math.sin(S.t*(tired?8:2.2))*(tired?.03:.012);
  line(cx,[[q*w*.7,-.3],[q*(w+.35),-.16],[q*(w+.75),-.2],[q*(w+1.02),-.36]],.2,'#c9905a');line(cx,[[q*(w+.4),-.17],[q*(w+.75),-.2],[q*(w+1.02),-.36]],.11,'#e6b47c');for(let i=0;i<3;i++)line(cx,[[q*(w+.32+i*.2),-.26+i*.0],[q*(w+.34+i*.2),-.09]],.03,B);
  for(const p of[-1,1]){line(cx,[[p*w*.6,-.26],[p*(w*.9+.08),-.2+p*r],[p*(w*.86+.06),-.05]],.17,B);oval(cx,p*(w*.86+.1),-.035,.15,.05,B)}
  oval(cx,0,-.24-h*.72+br,w,h,C);cx.save();cx.beginPath();cx.ellipse(0,-.24-h*.72+br,w,h,0,0,7);cx.clip();oval(cx,sd*w*.45,-.24-h*.6,w*.75,h,'rgba(90,30,40,.25)');for(let i=0;i<22;i++)oval(cx,(hash(i,91)-.5)*w*2,-.24-h*(.05+hash(i,92)*1.5),.035,.03,i%3?'#f3a06c':'#8c3a2e');oval(cx,0,-.14,w*.7,h*.45,'#f0b184');cx.restore();
  // Loose skin when he is flat, tight and shiny when he is full.
  if(u<.45)for(const p of[-1,1])for(let i=0;i<3;i++)line(cx,[[p*w*(.95-i*.16),-.55+i*.1],[p*w*(.8-i*.16),-.3+i*.07]],.028,'#8c3a2e');else oval(cx,-w*.42,-.24-h*1.25,w*.2,h*.12,'rgba(255,240,214,.5)',-.5);
  const ty=-.24-h*1.5+br,hx=sd*(w+.12+.2*Math.abs(Math.cos(a*.6))),hy=ty+.3-.12*Math.sin(a);line(cx,[[sd*w*.6,ty+.32],[hx,hy]],.13,B);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');line(cx,[[q*w*.6,ty+.32],[q*(w+.06),ty+.52],[q*(w-.02),ty+.72]],.13,B);
  cx.translate(0,ty+(tired?.1:0));for(let i=0;i<3;i++)oval(cx,0,.17-i*.05,.33-i*.03,.1,i%2?B:A);oval(cx,0,-.08,.31,.235,A);oval(cx,0,.03,.33,.14,A);oval(cx,0,.07,.25,.075,'#7a5f55');cx.fillStyle='#f2c23e';cx.beginPath();cx.ellipse(0,-.16,.29,.17,0,Math.PI,0);cx.fill();cx.fillRect(-.29,-.17,.58,.045);line(cx,tired?[[-.09,.1],[0,.075],[.09,.1]]:[[-.12,.05],[0,.09],[.12,.05]],.024,B);for(const p of[-1,1])oval(cx,p*.05,-.01,.014,.011,B);
  neon(()=>{halo([[-.26,-.155],[.26,-.155]],.05,'#e8ff3c');halo([[-w*.7,.62],[0,.72],[w*.7,.62]],.04,'#ff7a3c')});eyes(-.09,.14,.046);
  if(tired){for(const p of[-1,1])line(cx,[[p*.08,-.13],[p*.21,-.13]],.05,A);if(!calm)for(let i=0;i<3;i++){const v=(S.t*1.5+i*.33)%1;cx.globalAlpha=(1-v)*.75;oval(cx,sd*(.32+v*.5),.08-v*.25,.05+v*.09,.05+v*.08,'#fff4dc');cx.globalAlpha=1}}};
drawOp=function(at){const o=S.op,g=GUEST[RIVALS[S.lv].k];if(!g)return local(at);put(o.x,o.z,()=>{
  if(!at&&!calm){if(o.yay<1.1)cx.translate(0,-Math.abs(Math.sin(o.yay*9))*.6*(1.1-o.yay));if(o.mad<1.4)cx.rotate(Math.sin(o.mad*22)*.05)}
  const big=at?1:Math.max(1.9,46/P(0,0,RZ)[2]/1.6);cx.scale(big,big);cx.translate(0,is('rat')?0:-Math.abs(Math.cos(o.run))*(o.run?.07:0)+Math.sin(S.t*2.6)*.015);
  g(o,o.side,arm(o),(x,y,a,l,c)=>{const t=o.mad;if(at||t>8)return racket(x,y,a,l,c);racket(x+o.side*Math.min(t,.9)*1.3,Math.min(y-t*2.4+t*t*4.2,-.05),a+(t<.9?t*11:9.9),l,c)})},at)};
// The chicks are little people of their own out there, so they are drawn where they really are.
{const alone=drawOp;drawOp=function(at){if(!at&&is('quail')&&S.op.kids){const big=Math.max(1.9,46/P(0,0,RZ)[2]/1.6);S.op.kids.forEach((k,i)=>put(k.x,k.z,()=>{cx.scale(big*1.05,big*1.05);chickArt(k,i)}))}alone(at)}}
// The owl's ball goes dark once it reaches the net, and so does the ring. Both come back with the same time left to react, however fast she hits.
const left=b=>(Math.max(0,b.z-4)+Math.min(4.2,b.z+.2)/b.sx)/-b.vz;
const dim=()=>{const b=S.ball;return is('owl')&&b&&b.by==='them'&&b.age>.05&&S.mode==='play'&&!b.bn&&b.z<17&&left(b)>.58};
const litBall=drawBall,litMark=drawMark;
drawBall=function(){if(!dim())return litBall();const b=S.ball,p=P(b.x,b.y+.12,b.z);cx.globalAlpha=.3;oval(cx,p[0],p[1],Math.max(p[2]*.1,2),Math.max(p[2]*.1,2),'#6a5cc0');cx.globalAlpha=1};
// Arrows beside the ring show which way the rattlesnake's ball will bend.
drawMark=function(){if(dim())return;litMark();const k=S.mark,b=S.ball;if(!k||!b||!b.bend||b.bn||S.mode!=='play')return;
  const q=Math.sign(b.bend),p=P(k.x,Math.min(k.y,2)+.12,ZC),s=p[2],y=p[1]-s*1.35,on=calm?2:S.t*6%3|0;for(let i=0;i<3;i++){const x=p[0]+q*s*(i*.34-.2);for(const[w,c]of[[.2,'#17323a'],[.11,i===on||calm?'#ff7a3c':'#fff4dc']])line(cx,[[x-q*s*.1,y-s*.2],[x+q*s*.1,y],[x-q*s*.1,y+s*.2]],s*w,c)}};
