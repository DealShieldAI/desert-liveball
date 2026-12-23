const oc=document.createElement('canvas'),ox=oc.getContext('2d');let lit2=[];
const neon=fn=>{if(cx===ox)lit2.push([cx.getTransform(),fn])};
const halo=(a,w,col)=>{cx.globalAlpha=.22;line(cx,a,w*3.6,col);cx.globalAlpha=.4;line(cx,a,w*2,col);cx.globalAlpha=1;line(cx,a,w,col)};
function put(x,z,fn,at){const p=at||P(x,0,z),s=p[2];oval(cx,p[0]+s*.35,p[1],s*.75,s*.15,nt?'rgba(0,0,10,.5)':'rgba(20,20,40,.28)');
  if(!nt){cx.save();cx.translate(p[0],p[1]);cx.scale(s,s);fn();cx.restore();return}
  const M=cx.getTransform(),k=!at&&z>NET?3.7:1.9,X=Math.floor((p[0]-s*k)*M.a+M.e),Y=Math.floor((p[1]-s*k*1.7)*M.d+M.f),w=Math.ceil(s*k*2*M.a),h=Math.ceil(s*(k*1.7+.6)*M.d);
  if(oc.width<w)oc.width=w;if(oc.height<h)oc.height=h;ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-over';ox.globalAlpha=1;ox.clearRect(0,0,w,h);
  ox.setTransform(M.a,0,0,M.d,M.e-X,M.f-Y);cx=ox;lit2=[];cx.save();cx.translate(p[0],p[1]);cx.scale(s,s);fn();cx.restore();cx=main;
  ox.setTransform(1,0,0,1,0,0);ox.globalCompositeOperation='source-atop';ox.fillStyle='rgba(38,18,110,.6)';ox.fillRect(0,0,w,h);
  main.save();main.setTransform(1,0,0,1,0,0);main.drawImage(oc,0,0,w,h,X,Y,w,h);for(const[m,g]of lit2){main.setTransform(m.a,m.b,m.c,m.d,m.e+X,m.f+Y);g()}main.restore()}
const arm=o=>{const t=clamp(o.sw/.3,0,1);return o.sw<.3?1.9-t*3.4:o.sw<.55?-1.5+(o.sw-.3)*9:.75};
const dark=(h,k=.8)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
function drawMe(at){const m=S.me,col=k=>LOOKS[k][look[k]],skin=col('skin'),shirt=col('shirt'),hat=col('hat');put(m.x,PZ,()=>{
  if(m.yay<1.1&&!calm)cx.translate(0,-Math.abs(Math.sin(m.yay*8.5))*.22*(1.1-m.yay));
  const r=at?0:Math.sin(m.run)*.24,bob=-Math.abs(Math.cos(m.run))*(m.run?.06:0)+Math.sin(S.t*3)*.012,sd=m.side,a=arm(m);
  line(cx,[[-.15,-.8],[-.18+r*.4,-.42],[-.2-r,-.06]],.15,dark(skin,.9));line(cx,[[.15,-.8],[.18-r*.4,-.42],[.2+r,-.06]],.15,skin);
  line(cx,[[-.2-r,-.13],[-.2-r,-.05]],.17,'#fff');line(cx,[[.2+r,-.13],[.2+r,-.05]],.17,'#fff');neon(()=>{for(const q of[-1,1])halo([[q*(.2+r)-.05,-.02],[q*(.2+r)+.05,-.02]],.05,'#6bffe0')});
  cx.translate(0,bob);
  poly(cx,[[-.27,-.98],[.27,-.98],[.33,-.6],[.03,-.6],[0,-.72],[-.03,-.6],[-.33,-.6]],'#fff8ea');poly(cx,[[.1,-.98],[.27,-.98],[.33,-.6],[.16,-.6]],'#e3d3b2');
  cx.fillStyle=shirt;cx.beginPath();cx.moveTo(-.32,-1.52);cx.quadraticCurveTo(0,-1.64,.32,-1.52);cx.lineTo(.27,-.93);cx.lineTo(-.27,-.93);cx.fill();poly(cx,[[.13,-1.57],[.32,-1.52],[.27,-.93],[.12,-.93]],dark(shirt));cx.fillStyle=look.shirt===4?'#2f9aa8':'#fff4dc';cx.fillRect(-.3,-1.27,.59,.07);neon(()=>halo([[-.28,-1.235],[.28,-1.235]],.05,shirt==='#3b4a8c'?'#7f9cff':shirt==='#fff8ea'?'#c9f4ff':shirt));
  line(cx,[[-.3*sd,-1.44],[-.48*sd,-1.18],[-.36*sd,-1.0]],.12,skin);
  const hx=sd*(.34+.38*Math.abs(Math.cos(a*.6))),hy=-1.18-.1*Math.sin(a);
  line(cx,[[.3*sd,-1.44],[sd*.5,-1.24],[hx,hy]],.12,skin);racket(hx,hy,sd*(1.15-a*.75),.72,col('racket'));
  oval(cx,0,-1.75,.17,.2,skin);oval(cx,0,-1.8,.185,.165,'#4a2d22');
  cx.fillStyle=hat;cx.beginPath();cx.ellipse(0,-1.83,.195,.16,0,Math.PI,0);cx.fill();cx.fillRect(-.195,-1.85,.39,.05);neon(()=>halo([[-.17,-1.825],[.17,-1.825]],.045,hat==='#17323a'?'#b79aff':hat))},at)}
const FUR={tort:['#7fa35a','#5d8040'],hare:['#d2a679','#aa7c52'],coy:['#b98d62','#87603f'],road:['#43586b','#2b3b4b'],horn:['#a87a55','#7d5638'],hum:['#2c9a72','#1c6a55']};
function eyes(y,g=.1,s=.045){for(const k of[-1,1]){oval(cx,k*g,y,s*1.35,s*1.5,'#fff');oval(cx,k*g,y+.008,s*.75,s*.9,'#1b1b1b');oval(cx,k*g+.012,y-.014,s*.25,s*.28,'#fff')}neon(()=>{for(const k of[-1,1]){oval(cx,k*g,y,s*1.35,s*1.5,'#f4ffe0');oval(cx,k*g,y+.008,s*.75,s*.9,'#1b1033')}})}
function drawOp(at){const o=S.op,k=RIVALS[S.lv].k,[A,B]=FUR[k];put(o.x,o.z,()=>{
  if(!at&&!calm){if(o.yay<1.1)cx.translate(0,-Math.abs(Math.sin(o.yay*9))*.6*(1.1-o.yay));if(o.mad<1.4)cx.rotate(Math.sin(o.mad*22)*.05)}
  const rk=(x,y,a,l,c)=>{const t=o.mad;if(at||t>8)return racket(x,y,a,l,c);racket(x+o.side*Math.min(t,.9)*1.3,Math.min(y-t*2.4+t*t*4.2,-.05),a+(t<.9?t*11:9.9),l,c)};
  const big=at?1:Math.max(1.9,46/P(0,0,RZ)[2]/1.6);cx.scale(big,big);if(k==='hum'){const tt=S.t,fl=calm?0:Math.sin(tt*46)*.6;cx.translate(Math.sin(tt*2.1)*.07,-.95+Math.sin(tt*3.3)*.09);const t=arm(o),q=o.side;rk(q*(.3+.12*Math.cos(t)),.12,q*(1.15-t*.75),.62,'#ef6a48');cx.scale(q>0?1:-1,1);cx.scale(.95,.95);bird(cx,fl);neon(()=>{for(const al of[[.25,1.7],[1,1]]){cx.globalAlpha=al[0];oval(cx,-.13,-.1,.14*al[1],.1*al[1],'#ff3fa4',-.2)}cx.globalAlpha=1;oval(cx,-.19,-.28,.045,.05,'#f4ffe0');oval(cx,-.19,-.275,.025,.03,'#1b1033');for(const q of[1,-1]){cx.save();cx.translate(.06,-.08);cx.rotate(q*.25-.35-fl*q);for(const[al,w]of[[.25,.09],[1,.025]]){cx.globalAlpha=al;cx.strokeStyle='#6bffe0';cx.lineWidth=w;cx.beginPath();cx.ellipse(.1,-.42,.12,.42,0,0,7);cx.stroke()}cx.restore()}});return}const r=Math.sin(o.run)*.2,bob=-Math.abs(Math.cos(o.run))*(o.run?.07:0)+Math.sin(S.t*2.6)*.015,sd=o.side,a=arm(o),lw=k==='road'?.06:.15,hip=k==='tort'?-.4:-.62;
  for(const q of[-1,1])line(cx,[[q*.13,hip],[q*(.16)-r*q*.3,hip/2],[q*.17+r*q,-.05]],lw,k==='road'?'#d99a4a':B),oval(cx,q*.17+r*q,-.04,.12,.055,k==='road'?'#d99a4a':'#fff8ea');
  cx.translate(0,bob);
  if(k==='tort'){oval(cx,0,-.75,.52,.47,'#8a5a34');oval(cx,-.05,-.8,.42,.37,'#ad7743');for(const[x,y]of[[-.36,-.98],[.34,-.98],[.44,-.7],[-.45,-.7]])oval(cx,x,y,.07,.09,'#6e4426')}
  if(k==='road'){poly(cx,[[-.1,-.6],[-.75,-1.05],[-.62,-.72],[0,-.4]],B);poly(cx,[[-.1,-.6],[-.72,-.88],[-.6,-.62],[0,-.4]],A)}
  if(k==='coy')cx.beginPath(),cx.fillStyle=B,cx.moveTo(.15,-.6),cx.quadraticCurveTo(.65,-.55,.6,-1),cx.quadraticCurveTo(.4,-.75,.15,-.8),cx.fill();
  const by=k==='tort'?-.7:-.88;oval(cx,0,by,.3,.38,A);oval(cx,.09,by,.2,.36,B);oval(cx,-.02,by+.03,.19,.29,k==='tort'?'#e6d38c':'#f6e4c4');
  if(k!=='tort'){cx.save();cx.beginPath();cx.ellipse(0,by,.31,.39,0,0,7);cx.clip();cx.fillStyle={hare:'#2f9aa8',coy:'#b93f24',road:'#f2c23e',horn:'#17323a'}[k];cx.fillRect(-.4,by-.24,.8,.44);cx.fillStyle='#fff8ea';cx.fillRect(-.4,by-.05,.8,.06);cx.restore();neon(()=>halo([[-.25,by-.02],[.25,by-.02]],.045,{hare:'#6bffe0',coy:'#ff9a3c',road:'#e8ff3c',horn:'#b79aff'}[k]))}
  const hx=sd*(.32+.32*Math.abs(Math.cos(a*.6))),hy=by-.04-.1*Math.sin(a);line(cx,[[-.24*sd,by-.18],[-.42*sd,by+.05]],.1,A);line(cx,[[.24*sd,by-.18],[hx,hy]],.1,A);rk(hx,hy,sd*(1.15-a*.75),.62,'#ef6a48');
  cx.translate(0,by-.52);
  if(k==='tort'){oval(cx,0,.06,.2,.22,A);oval(cx,0,.13,.15,.11,'#a5c276');cx.fillStyle='#ef6a48';cx.fillRect(-.2,-.11,.4,.075);neon(()=>halo([[-.17,-.07],[.17,-.07]],.06,'#ff9a3c'));eyes(.02);line(cx,[[-.08,.17],[0,.19],[.08,.17]],.02,'#3c5526')}
  if(k==='hare'){for(const q of[-1,1])oval(cx,q*.12,-.42,.075,.32,A,q*.14),oval(cx,q*.12,-.4,.038,.24,'#f3b9a4',q*.14);oval(cx,0,0,.22,.22,A);oval(cx,0,.1,.12,.09,'#fbeedb');oval(cx,0,.05,.03,.022,'#7a3b35');cx.fillStyle='#fff';cx.fillRect(-.035,.13,.07,.07);eyes(-.05,.1,.05)}
  if(k==='coy'){for(const q of[-1,1])poly(cx,[[q*.06,-.13],[q*.21,-.44],[q*.25,-.02]],B),poly(cx,[[q*.1,-.13],[q*.2,-.34],[q*.21,-.05]],'#f0c9a0');oval(cx,0,0,.23,.2,A);poly(cx,[[-.16,.04],[0,.27],[.16,.04]],'#f6e4c4');oval(cx,0,.22,.045,.035,'#1b1b1b');eyes(-.03,.1,.042);line(cx,[[-.17,-.12],[-.05,-.07]],.025,'#4c3322');line(cx,[[.17,-.12],[.05,-.07]],.025,'#4c3322')}
  if(k==='road'){for(let i=0;i<4;i++)poly(cx,[[-.12+i*.06,-.12],[-.3+i*.09,-.42+i*.025],[-.03+i*.06,-.12]],i%2?A:B);oval(cx,0,0,.19,.19,A);poly(cx,[[-.02,-.03],[.46,.07],[-.02,.1]],'#e0b35a');poly(cx,[[-.02,.04],[.46,.07],[-.02,.1]],'#b98a35');oval(cx,.13,-.06,.06,.03,'#ef6a48');eyes(-.05,.07,.045)}
  if(k==='horn'){for(const q of[-1,1]){oval(cx,q*.27,0,.25,.27,'#a98a58');oval(cx,q*.26,-.01,.225,.245,'#dcc292');const sp=[];for(let i=0;i<26;i++){const t=i*.36,R=.225*(1-i/30);sp.push([q*(.27-Math.cos(t)*R),-Math.sin(t)*R])}line(cx,sp,.035,'#a98a58')}oval(cx,0,.02,.18,.25,A);oval(cx,0,.17,.13,.12,'#f6e4c4');oval(cx,-.04,.15,.017,.013,'#4c3322');oval(cx,.04,.15,.017,.013,'#4c3322');eyes(-.04,.09,.042);line(cx,[[-.16,-.14],[-.04,-.09]],.028,'#4c3322');line(cx,[[.16,-.14],[.04,-.09]],.028,'#4c3322')}
  cx.lineWidth=.01},at)}
function drawBall(){const b=S.ball;if(!b||b.z<-8)return;
  const g=P(b.x,0,b.z);oval(cx,g[0]+b.y*g[2]*.25,g[1],g[2]*.15,g[2]*.05,'rgba(10,25,35,.45)');
  const hot=S.hot>=3&&b.by==='you';S.trail.forEach((t,i)=>{if(t[2]<-8)return;const p=P(...t);cx.globalAlpha=i/(nt?22:40);oval(cx,p[0],p[1],p[2]*.13*i/16,p[2]*.13*i/16,hot?'#ff7a3c':nt?'#b9ff2e':'#f4ff9a')});cx.globalAlpha=1;
  const p=P(b.x,b.y+.12,b.z),r=Math.max(p[2]*.15,3.4);if(nt){for(const[k,al]of[[3.6,.1],[2.5,.16],[1.7,.28]]){cx.globalAlpha=al;oval(cx,p[0],p[1],r*k,r*k,hot?'#ff7a3c':'#d4ff2e')}cx.globalAlpha=1}oval(cx,p[0],p[1],r,r,hot?'#ff9a3c':'#c3d41f');oval(cx,p[0]-r*.12,p[1]-r*.14,r*.84,r*.82,hot?'#ffc24a':'#e3f23c');cx.strokeStyle='#fffbe0';cx.lineWidth=r*.16;cx.beginPath();cx.arc(p[0]-r*1.05,p[1],r*.95,-.7,.7);cx.stroke()}
function drawMark(){const k=S.mark;if(!k||k.t<-.15||S.mode!=='play')return;
  const g=P(k.x,0,ZC),p=P(k.x,Math.min(k.y,2)+.12,ZC),s=p[2];oval(cx,g[0],g[1],s*.4,s*.09,'rgba(227,242,60,.45)');
  const t=clamp(k.t/k.T,0,1),near=k.t<.1;cx.strokeStyle=near?'#fff':'#e3f23c';cx.lineWidth=near?5:3;cx.globalAlpha=near?1:.35+.5*(1-t);
  cx.beginPath();cx.arc(p[0],p[1],s*(.24+t*1.5),0,7);cx.stroke();cx.globalAlpha=.9;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(p[0],p[1],s*.24,0,7);cx.stroke();cx.globalAlpha=1}
let shown=-1;function draw(){
  if(shown!==S.rally)$('rally').textContent='Rally '+(shown=S.rally);
  if(S.mode==='replay'&&S.clip){const k=S.clip[Math.min(S.clip.length-1,S.rt*120|0)],keep=[S.me,S.op,S.ball,S.trail,S.puffs],i=Math.min(S.clip.length-1,S.rt*120|0);
    S.me=k.m;S.op=k.o;S.ball=k.b;S.puffs=[];S.trail=S.clip.slice(Math.max(0,i-22),i).map(q=>[q.b.x,q.b.y,q.b.z]);
    const p=P(k.b.x,k.b.y,Math.max(k.b.z,0)),zm=1.55,X=clamp(p[0]*.7+W*.15,W/2/zm,W-W/2/zm),Y=clamp(p[1],H/2/zm,H-H/2/zm);
    cx.save();cx.translate(W/2,H/2);cx.scale(zm,zm);cx.translate(-X,-Y);court();cx.restore();[S.me,S.op,S.ball,S.trail,S.puffs]=keep;return}
  cx.drawImage(bg,0,0,W,H);
  if(S.mode==='menu'){stadium();net();stadiumFront();const top=$('card').getBoundingClientRect().top,s=Math.min(H*.2,(top-20)/1.75,W*.36);if(dressing)drawMe([W/2,top+s*.08,s*.95]);else drawOp([W/2,top+s*.12,s]);return}
  court()}
function court(){
  cx.drawImage(bg,0,0,W,H);stadium();drawOp();const b=S.ball,over=b&&b.z>NET;
  if(over)drawBall();net();stadiumFront();drawMark();const front=b&&b.z<PZ;if(b&&!over&&!front)drawBall();drawMe();if(front)drawBall();
  for(const p of S.puffs){const q=P(p.x,Math.max(p.y,0),p.z);cx.globalAlpha=clamp(p.l*3,0,1);oval(cx,q[0],q[1],q[2]*.05,q[2]*.05,p.c)}cx.globalAlpha=1}
