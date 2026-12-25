/* ---------- the stadium: stands, crowd, scoreboard, umpire, ball kids ---------- */
const night={};const N=h=>{if(!nt||h[0]!=='#'||h.length!==7)return h;return night[h]||(night[h]='#'+[1,3,5].map((i,k)=>Math.round(parseInt(h.slice(i,i+2),16)*.42+[38,18,110][k]*.58).toString(16).padStart(2,'0')).join(''))};
const ROWS=7,rowX=i=>10.1+i*.95,rowY=i=>.95+i*.62,Z0=-5,Z1=30.6,aisle=z=>z>9.4&&z<10.7||z>20.6&&z<21.9;
const SHIRTS=['#ef6a48','#fff4dc','#2f9aa8','#f2c23e','#d42a5b','#3b4a8c','#7fd6e8','#ff9ec4','#3f7d4e','#fff8ea','#7d5ba6'],SKINS=['#f9dfc9','#f0c8a0','#e2b684','#dba577','#c98058','#96593a','#643a26'],HAIRS=['#231c20','#4a2d22','#8a4d2b','#dcae55','#c5c9cf','#b9502a'],STICKS=['#ff5fb4','#6bffe0','#e8ff3c','#ff9a3c'];
const hash=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
// The stands fill up the longer you hold the court. A match always draws a good crowd.
const full=()=>S.match||S.mode==='menu'?.9:Math.min(.96,.5+(S.king?S.n:S.lv)*.06);
function fans(fn){const part=full();for(let i=ROWS-1;i>=0;i--)for(const q of[-1,1])for(let k=36;k>=0;k--){const z=Z0+.6+k*.97;if(z>Z1-.4||aisle(z))continue;const p=P(q*(rowX(i)+.5),rowY(i),z);if(p[0]<-p[2]||p[0]>W+p[2])continue;const id=i*97+k*3+(q>0?1:0);fn(i,q,p,id,hash(id,1)<part)}}
function fan(c,q,p,id,up){const[x,y,s]=p,h=n=>hash(id,n),shirt=SHIRTS[h(2)*11|0],skin=SKINS[h(3)*7|0],hair=HAIRS[h(4)*6|0],kid=h(9)<.14?.8:1,t=(up?1.12:.78)*kid;
  c.save();c.translate(x,y);c.scale(s,s);
  if(up){for(const k of[-1,1]){line(c,[[k*.2,-t+.05],[k*(.34+h(5)*.1),-t-.3],[k*(.2+h(6)*.22),-t-.62]],.11,skin)}line(c,[[-.1,-.3],[-.1,.1]],.16,'#3b4a5c');line(c,[[.1,-.3],[.1,.1]],.16,'#3b4a5c')}
  c.fillStyle=shirt;c.beginPath();c.moveTo(-.27,.08);c.lineTo(-.29,-t+.2);c.quadraticCurveTo(-.27,-t,0,-t);c.quadraticCurveTo(.27,-t,.29,-t+.2);c.lineTo(.27,.08);c.fill();c.fillStyle='rgba(20,16,30,.14)';c.fillRect(q>0?.06:-.28,-t+.1,.22,t);
  if(!up){line(c,[[-q*.1,-.08],[-q*.34,-.06]],.17,dark(shirt,.6));}
  const hy=-t-.17,fx=-q*.05;if(h(7)<.35)oval(c,q*.03,hy+.06,.19,.24,hair);oval(c,0,hy,.165,.185,skin);
  const hat=h(8);if(hat<.4){const col=SHIRTS[h(10)*11|0];c.fillStyle=col;c.beginPath();c.ellipse(0,hy-.03,.178,.17,0,Math.PI,0);c.fill();if(hat<.12)oval(c,0,hy-.03,.3,.05,col);else oval(c,-q*.13,hy-.03,.13,.035,dark(col,.85))}
  else{c.fillStyle=hair;c.beginPath();c.ellipse(q*.02,hy-.02,.18,.185,0,Math.PI,0);c.fill();oval(c,q*.12,hy,.07,.12,hair)}
  if(s>13){for(const k of[-.055,.06])oval(c,fx+k,hy+.03,.018,.022,'#1b1b1b');if(h(11)<.25){c.fillStyle='#16181f';c.fillRect(fx-.1,hy+.005,.21,.05)}if(up)oval(c,fx,hy+.105,.045,.04,'#6d2424');else line(c,[[fx-.03,hy+.1],[fx+.035,hy+.095]],.016,'#8a4a3a')}
  c.restore()}
function stands(c){for(const q of[-1,1]){const pt=(x,y,z)=>P(q*x,y,z),k=q>0?.9:1,wall=(x,a,b,col)=>poly(c,[pt(x,a,Z0),pt(x,b,Z0),pt(x,b,Z1),pt(x,a,Z1)],col),deck=(x0,x1,y,col)=>poly(c,[pt(x0,y,Z0),pt(x1,y,Z0),pt(x1,y,Z1),pt(x0,y,Z1)],col);
    const X=rowX(ROWS),Y=rowY(ROWS-1);poly(c,[pt(9.75,0,Z0),pt(10.1,0,Z0),pt(10.1,0,Z1),pt(9.75,0,Z1)],'rgba(90,30,30,.3)');
    // flags along the top
    for(let i=0;i<7;i++){const z=Z1-1-i*4.7,a=pt(X,Y,z),s=a[2],col=['#ef6a48','#f2c23e','#2f9aa8','#fff4dc','#d42a5b'][i%5];line(c,[a,[a[0],a[1]-s*2.7]],Math.max(1,s*.07),'#fff4dc');poly(c,[[a[0],a[1]-s*2.7],[a[0]+s*(blow()?1.6*Math.sign(blow()):1.15),a[1]-s*(blow()?2.45:2.35)],[a[0],a[1]-s*1.95]],col)}
    wall(X,Y,Y+.95,dark('#2f5d50',k));line(c,[pt(X,Y+.95,Z0),pt(X,Y+.95,Z1)],2,'#4f9a86');
    for(let i=ROWS-1;i>=0;i--){const x=rowX(i),y=rowY(i);deck(x,x+.95,y,dark(i%2?'#d9bf97':'#e4cca6',k));wall(x,i?rowY(i-1):0,y,i?dark('#b99b73',k):dark('#1d5a45',k));
      for(const[a,b]of[[9.4,10.7],[20.6,21.9]]){poly(c,[pt(x,y,a),pt(x+.95,y,a),pt(x+.95,y,b),pt(x,y,b)],dark('#fff4dc',k));if(i)poly(c,[pt(x,rowY(i-1),a),pt(x,y,a),pt(x,y,b),pt(x,rowY(i-1),b)],dark('#dcc7a0',k))}
      row(c,i,q)}
    wall(10.1,0,.95,dark('#1d5a45',k));wall(10.1,.62,.7,'#fff4dc');wall(10.1,.95,1.08,dark('#b93f24',k));}}
let seats=[];function row(c,i,q){for(const[r,s,p,id,on]of seats)if(r===i&&s===q){if(on)fan(c,q,p,id,false);else{const u=p[2];c.fillStyle=id%2?'#2f9aa8':'#268592';c.beginPath();c.roundRect(p[0]-u*.24,p[1]-u*.55,u*.48,u*.6,u*.1);c.fill()}}}
// Two layers of fans on their feet. They are only drawn over the seated ones when there is something to cheer.
let upA=[];const CH={t:-9,n:1,d:1};
function risen(){const q=bg.width/W;upA=[0,1].map(g=>{const o=document.createElement('canvas');o.width=bg.width;o.height=bg.height;const c=o.getContext('2d');c.setTransform(q,0,0,q,0,0);for(const[,s,p,id,on]of seats)if(on&&(hash(id,12)<.5?0:1)===g)fan(c,s,p,id,true);
    if(nt){c.globalCompositeOperation='source-atop';c.fillStyle='rgba(38,18,110,.6)';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';for(const[,s,p,id,on]of seats)if(on&&(hash(id,12)<.5?0:1)===g&&id%3===0)stick(c,p,id,1.75)}return o})}
function stick(c,p,id,y){const s=p[2],col=STICKS[id%4],t=(hash(id,13)-.5)*1.1,x=p[0]+s*.25,Y=p[1]-s*y,L=s*.62,a=[[x,Y],[x+Math.sin(t)*L,Y-Math.cos(t)*L]];c.globalAlpha=.25;line(c,a,s*.4,col);c.globalAlpha=1;line(c,a,Math.max(1.6,s*.12),col)}
function crowdNow(){const a=S.t-CH.t;if(a<0||a>CH.d||!upA.length)return;const k=Math.min(1,a/.12,(CH.d-a)/.2);for(let g=0;g<CH.n;g++){const y=calm?0:Math.abs(Math.sin(a*8+g*1.4))*H*.007;cx.globalAlpha=k;cx.drawImage(upA[g],0,-y,W,H)}cx.globalAlpha=1}
function cheer(v){CH.t=S.t;CH.n=v>.03?2:1;CH.d=v>.1?2.6:v>.03?1.5:.9}
/* ---------- umpire and ball kids ---------- */
const CALL={t:-9};
function umpire(){const p=P(-7.75,0,NET),s=p[2],c=cx,L=(a,w,col)=>line(c,a,w,N(col)),O=(x,y,a,b,col,r)=>oval(c,x,y,a,b,N(col),r),b=S.ball,near=!b||b.z<NET,out=S.t-CALL.t<1&&S.t>=CALL.t;
  c.save();c.translate(p[0],p[1]);oval(c,.4,0,.95,.16,'rgba(20,20,40,.28)');c.scale(s,s);
  for(const q of[-1,1]){L([[q*.5+.08,-.05],[q*.3+.08,-1.62]],.07,'#17323a');L([[q*.52,0],[q*.3,-1.62]],.09,'#fff8ea')}for(const y of[.4,.8,1.2])L([[-.46+y*.12,-y],[.46-y*.12,-y]],.06,'#fff8ea');
  L([[-.42,-1.6],[-.42,-3.35]],.05,'#d5dbe2');c.fillStyle=N('#1d5a45');c.fillRect(-.45,-1.72,.92,.14);c.fillRect(-.45,-2.5,.12,.85);
  L([[-.1,-1.82],[.34,-1.82],[.38,-1.3]],.17,'#e8dcc0');L([[.36,-1.27],[.47,-1.27]],.11,'#17323a');
  c.fillStyle=N('#2b3a6b');c.beginPath();c.moveTo(-.28,-1.75);c.lineTo(-.27,-2.3);c.quadraticCurveTo(-.2,-2.48,0,-2.48);c.quadraticCurveTo(.2,-2.48,.24,-2.3);c.lineTo(.24,-1.75);c.fill();poly(c,[[.0,-2.47],[.16,-2.44],[.1,-2.18]],N('#fff8ea'));
  if(out)L([[.16,-2.32],[.45,-2.5],[.78,-2.72]],.12,'#2b3a6b'),O(.82,-2.75,.07,.07,'#c98058');else L([[.08,-2.3],[.24,-2.0],[.42,-1.98]],.12,'#23305a'),O(.45,-1.98,.06,.06,'#c98058');
  const f=near?.03:.07;O(.0,-2.68,.17,.19,'#c98058');if(near){O(f,-2.67,.022,.026,'#1b1b1b');O(f+.09,-2.67,.02,.026,'#1b1b1b');L([[f,-2.58],[f+.08,-2.58]],.018,'#8a4a3a')}else O(-.03,-2.68,.15,.17,'#4a2d22');
  c.fillStyle=N('#fff8ea');c.beginPath();c.ellipse(0,-2.73,.185,.16,0,Math.PI,0);c.fill();O(near?.12:.14,-2.73,.16,.035,'#e3d3b2');
  const u=['#ef6a48','#fff4dc','#ef6a48','#fff4dc','#ef6a48'],x0=-1.2,w=.46;for(let i=0;i<5;i++){c.fillStyle=N(u[i]);c.beginPath();c.moveTo(-.05,-3.78);c.quadraticCurveTo(-.05+(x0+i*w+.05)*.75,-3.72,x0+i*w,-3.24);c.quadraticCurveTo(x0+(i+.5)*w,-3.36,x0+(i+1)*w,-3.24);c.quadraticCurveTo(-.05+(x0+(i+1)*w+.05)*.75,-3.72,-.05,-3.78);c.fill()}O(-.05,-3.8,.05,.05,'#17323a');c.restore()}
const KIDS=[{x:7.05,z:NET+.35,home:7.05,crouch:1,i:0},{x:-8.4,z:31.9,i:1},{x:8.4,z:31.9,i:2},{x:-8.55,z:3.4,back:1,i:3},{x:8.55,z:3.4,back:1,i:4}];
function kid(k){const p=P(k.x,0,k.z),s=p[2]*(k.z>30?1.35:1);if(p[0]<-s||p[0]>W+s)return;const c=cx,L=(a,w,col)=>line(c,a,w,N(col)),O=(x,y,a,b,col,r)=>oval(c,x,y,a,b,N(col),r),skin=SKINS[[4,1,5,2,6][k.i]],hair=HAIRS[[0,3,0,1,0][k.i]],run=k.run||0,r=run?Math.sin(run)*.22:0,girl=k.i%2,dn=k.crouch&&!run?.3:0,face=k.dir||0;
  c.save();c.translate(p[0],p[1]);c.scale(s,s);oval(c,.15,0,.38,.08,'rgba(20,20,40,.28)');
  for(const q of[-1,1]){const kx=q*(dn?.2:.1)+(dn?-.05:r*q*.5),fx=q*.12+r*q;L([[q*.08,-.52+dn*.75],[kx,-.27+(dn?-.04:0)],[fx,-.06]],.11,skin);L([[fx-.03,-.035],[fx+.05,-.035]],.075,'#fff8ea')}
  c.translate(face*.06*(run?1:0),dn*.8+(run?-Math.abs(Math.cos(run))*.05:0));poly(c,[[-.17,-.72],[.17,-.72],[.21,-.46],[.02,-.46],[0,-.54],[-.02,-.46],[-.21,-.46]],N('#17323a'));
  c.fillStyle=N('#2f9aa8');c.beginPath();c.moveTo(-.19,-.66);c.lineTo(-.2,-.98);c.quadraticCurveTo(0,-1.1,.2,-.98);c.lineTo(.19,-.66);c.fill();c.fillStyle=N('#fff4dc');c.fillRect(-.195,-.86,.39,.06);
  if(k.back||k.z>30&&!run){for(const q of[-1,1])L([[q*.19,-.95],[q*.27,-.76],[q*.08,-.66]],.08,skin)}else if(run)for(const q of[-1,1])L([[q*.18,-.95],[q*.28,-.8],[q*.16+face*.16,-.76-q*r*.5]],.08,skin);else for(const q of[-1,1])L([[q*.18,-.95],[q*.25,-.74],[q*.13,-.6]],.08,skin);
  if(k.ball)O(face*.3,-.74,.075,.075,'#e3f23c');
  if(girl)O(k.back?0:.13*(k.i>2?1:-1),-1.12,.06,.17,hair);O(0,-1.24,.155,.17,skin);if(k.back){O(0,-1.25,.16,.165,hair);if(girl)O(0,-1.08,.05,.15,hair)}else{const f=face*.05;O(f-.05,-1.22,.02,.024,'#1b1b1b');O(f+.055,-1.22,.02,.024,'#1b1b1b');L([[f-.03,-1.15],[f+.03,-1.15]],.018,'#8a4a3a')}
  c.fillStyle=N('#ef6a48');c.beginPath();c.ellipse(0,-1.28,.17,.15,0,Math.PI,0);c.fill();if(!k.back)O(face*.08,-1.28,.17,.035,'#c94f30');c.restore()}
// After a ball dies in the net, the kid at the net post sprints out, scoops it up and carries on to whichever side is closer.
function kidStep(h){const k=KIDS[0];if(k.go===undefined)return;if((k.wait-=h)>0)return;const b=S.ball,to=k.go===1?b?b.x:k.at:k.home,d=clamp(to-k.x,-11*h,11*h);if(k.go===1&&b){k.at=b.x;k.z=b.z<NET?NET-.55:NET+.35}k.x+=d;k.dir=Math.sign(to-k.x)||k.dir;k.run=(k.run||0)+h*19;
  if(Math.abs(to-k.x)<.12){if(k.go===1){k.go=2;k.ball=1;k.home=k.x>0?7.05:-6.65;if(S.mode!=='play')S.ball=null}else{k.go=undefined;k.run=k.ball=0;k.dir=0;k.z=NET+.35}}}
/* ---------- the scoreboard: a real grid of LEDs, LW lights across and LH down ---------- */
const LW=76,LH=30,led=document.createElement('canvas'),lx=led.getContext('2d');led.width=LW;led.height=LH;let holes=null;
const boardAt=()=>{const a=P(0,0,33),top=a[1]-a[2]*2.9,w=Math.min(H*.36,W*.46),h=w*LH/LW;return{x:W/2-w/2,y:top-h-H*.018,w,h,top}};
function boardFrame(c){const{x,y,w,h,top}=boardAt(),g='#1d5a45',t=w*.03;for(const q of[.16,.84])line(c,[[x+w*q,y+h],[x+w*q,top+2]],t*1.5,g);c.fillStyle=g;c.beginPath();c.roundRect(x-t,y-t,w+t*2,h+t*2,t*1.2);c.fill();c.fillStyle='#2f7d63';c.fillRect(x-t*.7,y-t*.75,w+t*1.4,t*.25);c.fillStyle='#07090b';c.fillRect(x-t*.35,y-t*.35,w+t*.7,h+t*.7);
  for(const q of[.2,.5,.8]){line(c,[[x+w*q,y-t],[x+w*q,y-t*2.6]],t*.6,g);line(c,[[x+w*q-t*1.4,y-t*2.8],[x+w*q+t*1.4,y-t*2.8]],t*1.1,'#4f9a86')}
  // The black face of the board, with a round hole for every light.
  const u=Math.max(3,Math.round(w/LW*(bg.width/W)*1.5));holes=document.createElement('canvas');holes.width=LW*u;holes.height=LH*u;const o=holes.getContext('2d');o.fillStyle='#07090b';o.fillRect(0,0,holes.width,holes.height);o.globalCompositeOperation='destination-out';o.fillStyle='#000';o.beginPath();for(let i=0;i<LW;i++)for(let j=0;j<LH;j++){o.moveTo((i+.94)*u,(j+.5)*u);o.arc((i+.5)*u,(j+.5)*u,u*.44,0,7)}o.fill()}
const BD={cur:null,q:[],mph:0,by:'',at:-9},now=()=>performance.now()/1000;
// t: the big words, sub: the line under them, look: which show to run, s: seconds on screen.
function put3(t,sub,theme,s,then){const e={t,sub,theme,s};if(then&&BD.cur)BD.q.push(e);else{BD.cur=e;e.t0=S.t;e.n0=now();if(!then)BD.q.length=0}}
// Letters: width, then seven rows of lights.
const DOT={A:'4699f999',B:'4e99e99e',C:'47888887',D:'4e99999e',E:'4f88e88f',F:'4f88e888',G:'478bb997',H:'4999f999',I:'37222227',J:'41111996',K:'499aca99',L:'4888888f',M:'5hrllhhh',N:'49ddbb99',O:'46999996',P:'4e99e888',Q:'469999b7',R:'4e99ea99',S:'4788611e',T:'5v444444',U:'49999996',V:'5hhhhaa4',W:'5hhhllra',X:'49966699',Y:'5hha4444',Z:'4f12248f',0:'46999996',1:'32622227',2:'4691248f',3:'4e11611e',4:'4999f111',5:'4f88e11e',6:'4688e996',7:'4f112244',8:'46996996',9:'46997116','!':'11111101','?':'46912202','.':'10000001',',':'20000012',':':'10010010','-':'30007000','/':'31122444',"'":'11100000',' ':'20000000',
  // Narrow letters and numbers, for HELD, RALLY, GOAL and DUST, so three-digit numbers fit beside them.
  h:'35557555',e:'37446447',l:'34444447',d:'36555556',r:'36556555',a:'32557555',y:'35552222',g:'33445553',o:'32555552',u:'35555557',s:'33442116',t:'37222222',n:'36555555',w:'35555775',
  '⁰':'37555557','¹':'32622227','²':'37117447','³':'37117117','⁴':'35557111','⁵':'37447117','⁶':'37447557','⁷':'37111222','⁸':'37557557','⁹':'37557117'};
const thin=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const wide=(s,k=1)=>[...s].reduce((n,ch)=>n+(+(DOT[ch]||DOT[' '])[0]+1)*k,-k);
function dots(s,x,y,col,k=1,ky=k){lx.fillStyle=col;x=Math.round(x);y=Math.round(y);for(const ch of s){const d=DOT[ch]||DOT[' '],w=+d[0];for(let r=0;r<7;r++){const v=parseInt(d[r+1],32);for(let i=0;i<w;i++)if(v>>(w-1-i)&1)lx.fillRect(x+i*k,y+r*ky,k,ky)}x+=(w+1)*k}}
const L1={amber:'#ffae1a',red:'#ff4a30',green:'#46ff7a',yellow:'#eaff3a',white:'#fff1d8',cyan:'#4fdcff',pink:'#ff5fae',off:'#1c1a19'};
const SHORT={hare:'J.RABBIT',road:'R.RUNNER',hum:'H.BIRD',rat:'RATTLER',krat:'KANGA RAT',quail:'QUAIL FAM',liz:'S.LIZARD',lion:'MTN LION'};
// Numbers roll over like a real board when they change.
const ROLL={};function roll(id,s,right,y,col){const r=ROLL[id]||(ROLL[id]={v:s,t:-9});if(r.v!==s){r.old=r.v;r.v=s;r.t=now()}const p=calm?1:Math.min(1,(now()-r.t)/.32);if(p>=1)return dots(s,right-wide(s)+1,y,col);
  lx.save();lx.beginPath();lx.rect(right-14,y,15,7);lx.clip();dots(r.old,right-wide(r.old)+1,y-9*p,col);dots(s,right-wide(s)+1,y+9*(1-p),col);lx.restore()}
function scores(){const m=S.match;for(const k of[0,1]){const y=k?11:2,col=k?L1.red:L1.yellow,full=k?RIVALS[S.lv].n.toUpperCase():'YOU',x=m?5:2;let r=74;roll('p'+k,String(m?points(m,k):k?S.them:S.you),r,y,L1.white);r=62;
    if(m){roll('g'+k,String(m.g[k]),r,y,L1.green);for(let i=m.s.length-1;i>=0;i--){r-=6;dots(String(m.s[i][k]),r-3,y,m.s[i][k]>m.s[i][1-k]?L1.amber:'#7a5312')}r-=6;if(m.srv===k)lx.fillStyle=S.mode==='serve'||S.mode==='oserve'?(calm||now()%.6<.4?L1.green:'#0d3a1c'):L1.green,lx.fillRect(1,y+2,3,3)}
    dots(wide(full)+x<=r+1?full:SHORT[RIVALS[S.lv].k]||full,x,y,col)}
  lx.fillStyle='#3a2a12';for(let i=1;i<LW;i+=2)lx.fillRect(i,19,1,1);
  if(m&&BD.mph){const f=S.t-BD.at<1.1,mine=BD.by==='you',s=BD.mph+' MPH',up=calm?1:clamp((S.t-BD.at)/.45,0,1),n=f&&up<1?Math.round(BD.mph*(.4+.6*up))+' MPH':s;if(f&&!calm&&(S.t-BD.at)*8%2<1&&up>=1)return dots('SERVE',2,21,mine?L1.yellow:L1.red);dots('SERVE',2,21,mine?L1.yellow:L1.red);dots(n,75-wide(n),21,f?L1.white:L1.amber)}
  else if(m){const s={quick:'QUICK SET',full:'FULL SET',three:'BEST OF THREE'}[m.len];dots(s,(LW-wide(s))/2,21,L1.amber)}
  // The words never move, and each number has room for three digits. A challenge link's goal sits up on your own line.
  else{if(S.king){dots('held',2,21,L1.amber);dots(String(S.n),20,21,L1.amber);dots('rally',40,21,L1.cyan);if(dare){dots('goal',22,2,L1.amber);dots(thin(dare.n+1),38,2,L1.amber)}}else dots('FIRST TO '+S.to,2,21,L1.amber);roll('r',String(S.rally),74,21,L1.cyan)}}
const SHOW={ace:L1.yellow,win:L1.pink,them:L1.red,miss:L1.red,game:L1.green,big:L1.amber};
// The takeover for an ace, a winner, a fault, a big point.
function takeover(e){const a=now()-e.n0,col=SHOW[e.theme],T=e.t.toUpperCase(),sub=(e.sub||'').toUpperCase(),two=T.split(' '),R=(i,n)=>hash(i,n+(e.n0*7|0)),tall=wide(T,2)>72&&two.length===2&&!sub;
  if(!calm){
    if(e.theme==='ace'||e.theme==='win'){for(let i=0;i<34;i++){const b=(i%3)*.32,u=(a-b)/.8;if(u<0||u>1)continue;const g=i%3,cx0=[18,58,38][g],cy0=[9,11,14][g],t=R(i,1)*6.28,d=u*(6+R(i,2)*15);lx.globalAlpha=1-u;lx.fillStyle=[L1.yellow,L1.pink,L1.cyan,L1.amber][i%4];lx.fillRect(Math.round(cx0+Math.cos(t)*d*1.4),Math.round(cy0+Math.sin(t)*d+u*u*6),1,1)}lx.globalAlpha=1}
    if(e.theme==='game'||e.theme==='them')for(let i=-2;i<8;i++)for(let y=0;y<LH;y++){const X=Math.round(i*13+(a*26)%13+(y<15?y:LH-1-y)*.6);lx.fillStyle=e.theme==='game'?'#0b3d1d':'#3f130c';lx.fillRect(X,y,3,1)}
    if(e.theme==='big')for(let i=0;i<LW;i+=2){const h=Math.round((Math.sin(i*.35+a*9)*.5+.5)*4);lx.fillStyle='#5c3606';lx.fillRect(i,0,1,h);lx.fillRect(i,LH-h,1,h)}
    if(e.theme!=='big'&&!tall)for(let i=0;i<LW*2+LH*2;i++)if((i+Math.floor(a*16))%4<2){const x=i<LW?i:i<LW+LH?LW-1:i<LW*2+LH?LW*2+LH-1-i:0,y=i<LW?0:i<LW+LH?i-LW:i<LW*2+LH?LH-1:LW*2+LH*2-1-i;lx.fillStyle=col;lx.fillRect(x,y,1,1)}}
  const blink=(e.theme==='miss'||e.theme==='big')&&!calm&&a>.35&&a%.4>.3,in2=calm?0:Math.round((1-clamp(a/.22,0,1))**2*LW);
  if(tall){if(!blink){dots(two[0],(LW-wide(two[0],2))/2-in2,1,col,2);dots(two[1],(LW-wide(two[1],2))/2+in2,16,col,2)}return}
  let kx=wide(T,3)<=68?3:wide(T,2)<=72?2:1,ky=kx===3?2:2;if(!sub&&kx===3)ky=3;
  if(kx===1&&two.length>2&&!calm){const w=wide(T,2),X=LW-(a*44)%(w+LW);dots(T,X,3,col,2)}
  else if(!blink)dots(T,(LW-wide(T,kx))/2+in2,sub?3:(LH-7*ky)/2,e.theme==='ace'&&!calm&&a%.24>.12&&a<.75?L1.white:col,kx,ky);
  if(sub){const n=RIVALS[S.lv].n.toUpperCase(),s=wide(sub)<=71?sub:sub.replace(n,SHORT[RIVALS[S.lv].k]||n),w=wide(s);dots(s,w<=73?(LW-w)/2-in2:LW-(a*50)%(w+LW),21,L1.white)}
  if(e.theme==='ace'&&!calm&&a<.7){const X=Math.round(-6+a/.6*(LW+12)),y=Math.round(9+Math.sin(a*9)*4);for(let i=1;i<9;i++){lx.globalAlpha=1-i/9;lx.fillStyle=L1.green;lx.fillRect(X-i*2,y,2,2)}lx.globalAlpha=1;lx.fillStyle='#fff';lx.fillRect(X,y-1,3,4);lx.fillRect(X-1,y,5,2)}}
function board(){const{x,y,w,h}=boardAt(),c=cx;let e=BD.cur;if(e&&(S.t-e.t0>e.s||S.t<e.t0)){e=BD.cur=BD.q.shift()||null;if(e){e.t0=S.t;e.n0=now()}}
  lx.globalAlpha=1;lx.fillStyle=L1.off;lx.fillRect(0,0,LW,LH);
  // On the home screen the second line takes turns: 4 seconds still, then 6 seconds of bananas sliding past whoever stands in front.
  if(e)takeover(e);else if(S.mode==='menu'){const s='DESERT LIVEBALL',z=now()%10-4,b=z>=0?'BANANAS WELCOME':held?'BEST REIGN '+held:'WHO CAN HOLD IT?';if(calm)dots(s,(LW-wide(s))/2,5,L1.yellow);else dots(s,LW-now()*22%(wide(s,2)+LW),3,L1.yellow,2);dots(b,z>=0&&!calm?LW-z*25:(LW-wide(b))/2,21,L1.amber)}else scores();
  // Hard-edged lights behind the holes, then the same picture again, soft and faint, for the glow.
  c.save();c.imageSmoothingEnabled=false;c.drawImage(led,x,y,w,h);c.imageSmoothingEnabled=true;c.drawImage(holes,x,y,w,h);c.globalCompositeOperation='lighter';c.globalAlpha=nt?.42:.26;c.drawImage(led,x,y,w,h);c.restore();
  if(nt){const col=e?SHOW[e.theme]:'#6bffe0';c.save();c.strokeStyle=col;for(const[lw,al]of[[8,.18],[4.5,.35],[1.8,1]]){c.globalAlpha=al;c.lineWidth=lw;c.strokeRect(x-w*.03,y-w*.03,w*1.06,h+w*.06)}c.restore()}}
function stadium(){crowdNow();board();for(const k of KIDS)if(k.z>30)kid(k);umpire();if(KIDS[0].z>NET)kid(KIDS[0])}
function stadiumFront(){if(KIDS[0].z<=NET)kid(KIDS[0]);kid(KIDS[3]);kid(KIDS[4])}
