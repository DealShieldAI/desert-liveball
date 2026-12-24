/* ---------- sound ---------- */
let ac=null,mute=false;
function tone(f,v,d,at=0,ty='sine',drop=1){if(!ac||mute)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*drop,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const chime=a=>a.forEach((f,i)=>tone(f,.09,.22,i*.09,'triangle'));
let nb=null;function crowd(v){if(!ac||mute)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i*.0021)*Math.sin(i*.0007))}
  v*=1+Math.min(S.king?S.n:S.lv,10)*.12;const t=ac.currentTime,n=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();n.buffer=nb;f.type='bandpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1300,t+.35);f.Q.value=.7;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.18);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);n.connect(f).connect(g).connect(ac.destination);n.start(t);n.stop(t+1.5)}
const wake=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};

/* ---------- drawing ---------- */
let W=0,H=0,f=1,ch=1,hor=0,bg=null;const D=10;
const P=(x,y,z)=>{const s=f/(z+D);return[W/2+x*s,hor+(ch-y)*s,s]};
const poly=(c,a,col)=>{c.fillStyle=col;c.beginPath();a.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const oval=(c,x,y,a,b,col,r=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,Math.abs(a),Math.abs(b),r,0,7);c.fill()};
const line=(c,a,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();a.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
function size(){
  const q=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*q;cv.height=H*q;cx.setTransform(q,0,0,q,0,0);
  hor=H*.25;f=Math.min(W*.76,H*1.02);ch=H*.58*D/f;
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;const c=bg.getContext('2d');c.setTransform(q,0,0,q,0,0);scene(c);risen()}
function ridge(c,pts,base,g1,g2,shade){
  const path=()=>{c.beginPath();c.moveTo(-9,base);pts.forEach(([x,y],i)=>{const X=x*W,Y=base-y*H;if(!i)c.lineTo(X,Y);else{const[a,b]=pts[i-1];c.quadraticCurveTo((a+x)/2*W+(i%2?8:-8),base-Math.max(b,y)*H*.92-(i%3)*3,X,Y)}});c.lineTo(W+9,base);c.closePath()};
  const g=c.createLinearGradient(0,base-H*.2,0,base);g.addColorStop(0,g1);g.addColorStop(1,g2);path();c.fillStyle=g;c.fill();
  c.save();path();c.clip();c.fillStyle=shade;pts.forEach(([x,y],i)=>{if(i%2)return;c.beginPath();c.moveTo(x*W,base-y*H-9);c.quadraticCurveTo(x*W+W*.02,base-y*H*.5,x*W-W*.015,base);c.lineTo(x*W+W*.1,base);c.quadraticCurveTo(x*W+W*.07,base-y*H*.4,x*W,base-y*H-9);c.fill()});c.restore()}
function palm(c,x,y,h,l){l+=blow()*1.5;
  const b=l*h*.1;c.strokeStyle='#8a4a35';c.lineCap='round';c.lineWidth=h*.035;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+b*.2,y-h*.5,x+b,y-h);c.stroke();
  c.strokeStyle='#c98a62';c.lineWidth=h*.01;c.beginPath();c.moveTo(x-h*.009,y);c.quadraticCurveTo(x+b*.2-h*.009,y-h*.5,x+b-h*.009,y-h);c.stroke();
  line(c,[[x,y],[x+b*.35,y-h*.5]],h*.062,'#a06a45');for(let i=0;i<9;i++)line(c,[[x+b*.04*i-h*.03,y-h*.055*i],[x+b*.04*i+h*.03,y-h*.055*i-h*.02]],h*.008,'#7a4830');oval(c,x+b,y-h*.93,h*.05,h*.1,'#b98650');
  for(let i=0;i<9;i++){const a=Math.PI*(1.06+i*.11)+(i%2)*.05,L=h*(.27+(i%3)*.03),ex=x+b+Math.cos(a)*L+blow()*L*.45,ey=y-h+Math.sin(a)*L*.62+Math.abs(Math.cos(a))*L*.55,mx=x+b+Math.cos(a)*L*.55+blow()*L*.2,my=y-h+Math.sin(a)*L*.95;
    c.fillStyle=i%2?'#1c6a55':'#2c8a68';c.beginPath();c.moveTo(x+b,y-h);c.quadraticCurveTo(mx,my-h*.03,ex,ey);c.quadraticCurveTo(mx,my+h*.06,x+b,y-h);c.fill()}}
function bird(c,wing){ // hummingbird, 1 unit is about its body length, facing left
  for(const q of[1,-1]){c.save();c.translate(.06,-.08);c.rotate(q*.25-.35-wing*q);oval(c,.1,-.42,.12,.42,q>0?'#bfe9e2':'#8fd0c8');c.restore()}
  poly(c,[[.2,.22],[.62,.62],[.5,.68],[.36,.6],[.1,.34]],'#1c6a55');oval(c,.08,.1,.2,.33,'#2c9a72',-.6);oval(c,-.01,.14,.12,.25,'#f6e4c4',-.6);
  poly(c,[[-.26,-.3],[-.82,-.36],[-.26,-.2]],'#17323a');oval(c,-.13,-.24,.18,.17,'#2c9a72');oval(c,-.13,-.1,.14,.1,'#d42a5b',-.2);oval(c,-.19,-.28,.035,.04,'#17323a');oval(c,-.2,-.295,.012,.013,'#fff')}
function sign(c,x,base,w){ // Center court: a tennis ball setting behind the mountains, with a starburst on top
  const h=w*.98,y=base-h-w*.13,L=x-w/2,g='#17323a',t=w*.04;
  for(const q of[-.3,.3])line(c,[[x+q*w,base],[x+q*w,y+h]],t,g);
  c.save();c.beginPath();c.rect(L,y,w,h);c.clip();for(const[q,col]of[[0,'#14677a'],[.2,'#2f9aa8'],[.36,'#f2a24a'],[.48,'#ef6a48']]){c.fillStyle=col;c.fillRect(L,y+h*q,w,h)}
  const bx=x+w*.06,by=y+h*.46,r=w*.27;oval(c,bx,by,r*1.16,r*1.16,'rgba(255,244,220,.35)');oval(c,bx,by,r,r,'#e3f23c');c.strokeStyle='#fffbe0';c.lineWidth=w*.022;for(const q of[-1,1]){c.beginPath();c.arc(bx+q*r*1.12,by,r*.86,q>0?2.2:-.95,q>0?4.1:.95);c.stroke()}
  poly(c,[[L,y+h*.6],[L+w*.2,y+h*.47],[L+w*.36,y+h*.6],[L+w*.56,y+h*.52],[L+w*.78,y+h*.62],[L+w,y+h*.5],[L+w,y+h],[L,y+h]],'#7a2f52');poly(c,[[L,y+h*.67],[L+w*.3,y+h*.6],[L+w*.62,y+h*.67],[L+w,y+h*.61],[L+w,y+h],[L,y+h]],'#4a2148');
  palm(c,L+w*.17,y+h*.72,h*.6,-.4);
  c.fillStyle='#17323a';c.fillRect(L,y+h*.7,w,h);c.fillStyle='#ffd98a';c.fillRect(L,y+h*.69,w,h*.02);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ffd98a';c.font=w*.16+'px Shrikhand,Georgia,serif';c.fillText('Center court',x,y+h*.855,w*.9);c.restore();
  c.strokeStyle='#fff4dc';c.lineWidth=Math.max(1.5,w*.026);c.strokeRect(L,y,w,h);
  const sx=L+w*.93,sy=y+h*.02;for(let i=0;i<8;i++){const a=i*Math.PI/4+.2,k=w*(i%2?.1:.16);line(c,[[sx,sy],[sx+Math.cos(a)*k,sy+Math.sin(a)*k]],w*.018,'#ffd23c');oval(c,sx+Math.cos(a)*k,sy+Math.sin(a)*k,w*.016,w*.016,'#fff4dc')}oval(c,sx,sy,w*.04,w*.04,'#ef6a48')}
// 0 day, 1 sunset, 2 night. The light changes as you get further.
// Wind in the scenery, from -1 (blowing left) to 1. Windmills only turn from round 20 on, when the weather can change.
const blow=()=>{const w=wind();return Math.sign(w)*Math.min(1,.55+Math.abs(w)*.35)*(w?1:0)},turning=()=>S.king&&!S.match&&S.n>=LATE&&!calm&&!place();
// King of the court goes on tour: ten rounds in each place, morning to night, then home again. The court, stands and signs always come along. See places.js.
const PLACES=[null],place=()=>S.king&&!S.match?Math.floor(S.n/10)%PLACES.length:0;let bulbs=[];
const phase=()=>{if(S.mode==='menu'&&!S.king)return[0,0,1,1,2][Math.min(S.lv,4)];if(S.king){if(S.n>89&&S.n<100)return 2;const n=S.n%10;return n<3?0:n<5?1:2}return[0,0,1,1,2][S.lv]};
let lit='';const light=()=>{const k=phase()+'-'+(S.king?S.n:S.lv)+(wind()?'w'+wind():'')+(turning()?'t':'');if(k!==lit&&W){lit=k;size()}};
const SKY=[['#35a9b8','#a5dcd4','#ffe9c2'],['#4f7fae','#f59a72','#ffd792'],['#2b4a80','#5470ad','#9aa6d6']];
let nt=false;function glow(c,x,y,rad,col){const g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2)}
function glow2(c,x,y,rad,col){const g=c.createRadialGradient(x,y,0,x,y,rad);g.addColorStop(0,col);g.addColorStop(1,'rgba(90,40,200,0)');c.fillStyle=g;c.fillRect(x-rad,y-rad,rad*2,rad*2)}
function scene(c){nt=phase()===2;const ph=phase(),spot=PLACES[place()],sk=spot&&spot.sky&&spot.sky[ph]||SKY[ph];bulbs=[];
  let g=c.createLinearGradient(0,0,0,hor+H*.12);g.addColorStop(0,sk[0]);g.addColorStop(.75,sk[1]);g.addColorStop(1,sk[2]);c.fillStyle=g;c.fillRect(0,0,W,H);
  const far=P(0,0,46)[1]; if(ph<2){const y=far-H*(ph?.15:.2);oval(c,W*.77,y,H*.075,H*.075,ph?'#ffc98a':'#fff6cf');oval(c,W*.77,y,H*.056,H*.056,ph?'#ff8f5a':'#ffe27a')}
  if(!spot){ridge(c,[[0,.12],[.1,.19],[.2,.14],[.32,.24],[.43,.16],[.55,.2],[.66,.12],[.8,.16],[.9,.11],[1,.17]],far,'#e8a593','#f3c3a5','rgba(190,110,115,.25)');
  ridge(c,[[0,.1],[.09,.12],[.2,.07],[.33,.11],[.48,.05],[.62,.08],[.76,.05],[.88,.11],[1,.08]],far,'#c9684f','#de8a63','rgba(130,45,45,.25)');
  for(let i=0;i<7;i++){const x=W*(.4+i*.062),h=H*(.045+(i%3)*.012);line(c,[[x,far],[x,far-h]],1.6,'#fff8ea');if(!turning())for(let k=0;k<3;k++){const a=i+k*2.094;line(c,[[x,far-h],[x+Math.cos(a)*h*.45,far-h+Math.sin(a)*h*.45]],1.3,'#fff8ea')}}
  g=c.createLinearGradient(0,far,0,H);g.addColorStop(0,'#f0b57f');g.addColorStop(.35,'#e08e62');g.addColorStop(1,'#d87350');c.fillStyle=g;c.fillRect(0,far,W,H-far)}
  // palms, court lights and the club sign behind a green windscreen
  const a=P(0,0,33),top=a[1]-a[2]*2.9;
  if(spot)spot.draw(c,far,top,ph);
  for(let i=0;i<W/18;i++)oval(c,i*18+6,top+2,13,6+(i*7%9),i%2?'#2c8a68':'#1f6f5a');
  if(!spot)for(const[x,h,l]of[[.03,.15,1],[.1,.2,-1],[.2,.13,1],[.79,.17,-1],[.9,.19,-1],[.975,.15,1]])palm(c,W*x,top+4,H*h,l);
  for(const x of W>H?[.73]:[]){const X=W*x,h=H*.2;line(c,[[X,top],[X,top-h]],3,'#2f5d50');line(c,[[X-H*.03,top-h],[X+H*.03,top-h]],3,'#2f5d50');for(const q of[-1,1])line(c,[[X+q*H*.026,top-h+3],[X+q*H*.05,top-h+3]],7,'#4f9a86')}
  const sw=Math.min(H*.165,W*.19),sx=Math.max(sw*.6,Math.min(W*.29,boardAt().x-sw*.8)),sy=Math.min(top,P(0,rowY(ROWS-1)+1.3,Z1)[1]-sw*.07);for(const q of[-1,1])line(c,[[sx+q*sw*.3,sy],[sx+q*sw*.3,top+3]],sw*.04,'#17323a');sign(c,sx,sy,sw);boardFrame(c);
  c.fillStyle='#2f5146';c.fillRect(0,top,W,a[1]-top);c.fillStyle='#3a6355';for(let i=0;i<4;i++)c.fillRect(0,top+(a[1]-top)*(i/4),W,1.5);c.fillStyle='#234036';for(let x=W/2%90;x<W;x+=90)c.fillRect(x,top,3,a[1]-top);c.fillRect(0,a[1]-3,W,3);c.fillStyle='#17323a';c.fillRect(0,top-2,W,4);
  // court
  const Q=(x0,z0,x1,z1,col)=>poly(c,[P(x0,0,z0),P(x1,0,z0),P(x1,0,z1),P(x0,0,z1)],col);
  Q(-9.3,-6,9.3,33,'#a93f38');poly(c,[P(4,0,33),P(9.3,0,33),P(9.3,0,-6),P(7.4,0,-6)],'rgba(90,15,30,.16)');Q(-5.48,0,5.48,LEN,'#4b7d59');Q(-HW,0,HW,LEN,'#3c6b4b');
  poly(c,[P(-5.48,0,NET),P(5.48,0,NET),P(5.48,0,NET+1),P(-4.9,0,NET+1)],'rgba(10,40,28,.35)');
  seats=[];fans((...a)=>seats.push(a));stands(c);
  let lc='#fff8ea';const L=(x0,z0,x1,z1)=>{const v=Math.abs(x1-x0)<.01,w=.05;v?Q(x0-w,z0,x0+w,z1,lc):Q(x0,z0-w*1.4,x1,z0+w*1.4,lc)};
  const lines=()=>{for(const x of[-5.48,-HW,HW,5.48])L(x,0,x,LEN);L(-5.48,0,5.48,0);L(-5.48,LEN,5.48,LEN);L(-HW,5.5,HW,5.5);L(-HW,18.3,HW,18.3);L(0,5.5,0,18.3);L(0,0,0,.3);L(0,LEN-.3,0,LEN);};lines();
  if(ph){c.save();c.globalCompositeOperation='multiply';if(ph===1){c.fillStyle='#ffd6bd';c.fillRect(0,0,W,H)}
    else{c.fillStyle='#3f3f86';if(spot){const q=c.createLinearGradient(0,0,0,top);q.addColorStop(0,'#4a4796');q.addColorStop(.75,'#7a72c4');q.addColorStop(1,'#3f3f86');c.fillStyle=q}c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
      for(let i=0;i<60;i++){c.globalAlpha=.4+(i%5)*.12;oval(c,(i*.618%1)*W,(i*.377%1)*H*.14,1+(i%3)*.4,1+(i%3)*.4,'#fff')}c.globalAlpha=1;
      oval(c,W*.11,H*.085,H*.034,H*.034,'#fff4cf');oval(c,W*.11+H*.014,H*.078,H*.029,H*.029,'#17204f');
      const neon=(col,blur,fn)=>{c.save();c.shadowColor=col;c.shadowBlur=blur*(devicePixelRatio>1?2:1);fn();fn();c.restore()};
      // blacklight court
      Q(-9.3,-6,9.3,33,'#1b0f35');Q(-5.48,0,5.48,LEN,'#12214a');Q(-HW,0,HW,LEN,'#0d1838');
      c.globalCompositeOperation='screen';c.save();c.translate(W/2,H*.6);c.scale(1,.6);const v=c.createRadialGradient(0,0,0,0,0,Math.max(H*.8,W*.45));v.addColorStop(0,'rgba(110,60,230,.42)');v.addColorStop(1,'rgba(110,60,230,0)');c.fillStyle=v;c.beginPath();c.rect(-W,(a[1]-H*.6)/.6,W*2,H*2);c.fill();c.restore();c.globalCompositeOperation='source-over';
      lc='#6bffe0';neon('#19ffd0',12,lines);
      neon('#ff3fa4',12,()=>line(c,[P(-9.3,0,-6),P(-9.3,0,33),P(9.3,0,33),P(9.3,0,-6)],2.5,'#ff7cc4'));
      neon('#8a5bff',10,()=>line(c,[[P(-9.9,0,33)[0],top],[P(9.9,0,33)[0],top]],2.5,'#b79aff'));
      // glow sticks, lit palms, neon sign, blacklight lamps
      const gs=STICKS;for(const[,,p,id,on]of seats)if(on&&id%3===0)stick(c,p,id,.95);
      for(const q of[-1,1])neon('#8a5bff',9,()=>line(c,[P(q*10.1,1.08,-5),P(q*10.1,1.08,30.6)],2.5,'#b79aff'));
      spot?.glow?.(c,far,top);bulbs.forEach(([x,y],i)=>neon(gs[i%4],6,()=>oval(c,x,y,2.7,2.7,gs[i%4])));if(!spot)for(const[x,h,l]of[[.03,.15,1],[.1,.2,-1],[.2,.13,1],[.79,.17,-1],[.9,.19,-1],[.975,.15,1]])for(let i=0;i<6;i++){const col=gs[(i+(x*100|0))%4];neon(col,6,()=>oval(c,W*x+l*H*h*.012*i,top-H*h*(.1+i*.14),2,2,col))}
      const w=sw;neon('#ff3fa4',16,()=>sign(c,sx,sy,w));neon('#ff3fa4',10,()=>{c.strokeStyle='#ff9ad2';c.lineWidth=2.5;c.strokeRect(sx-w/2-1,sy-w*1.11-1,w+2,w*.98+2)});
      c.globalCompositeOperation='screen';for(const x of W>H?[.73]:[])for(const q of[-1,1]){const X=W*x+q*H*.038,Y=top-H*.195;glow2(c,X,Y,H*.09,'rgba(150,90,255,.95)');line(c,[[X-H*.012,Y],[X+H*.012,Y]],6,'#d9c8ff')}}
    c.restore()}}
function net(){
  const h=.98,a=P(-6,0,NET),s=a[2];cx.strokeStyle=nt?'rgba(170,140,255,.4)':'rgba(255,255,255,.42)';cx.lineWidth=1;cx.beginPath();
  for(let x=-6;x<=6;x+=.24){const p=P(x,0,NET);cx.moveTo(p[0],p[1]);cx.lineTo(p[0],p[1]-h*s)}for(let y=0;y<h;y+=.17){const p=P(-6,y,NET),q=P(6,y,NET);cx.moveTo(p[0],p[1]);cx.lineTo(q[0],q[1])}cx.stroke();
  const t=P(-6,h,NET),u=P(6,h,NET);if(nt)halo([t,u],s*.08,'#ff7cc4');else line(cx,[t,u],s*.1,'#fffaf0');line(cx,[P(0,0,NET),P(0,h,NET)],s*.07,'#fffaf0');
  for(const x of[-6,6])line(cx,[P(x,0,NET),P(x,h+.08,NET)],s*.13,'#17323a')}
function racket(x,y,a,L,c1){cx.save();cx.translate(x,y);cx.rotate(a);line(cx,[[0,0],[0,-L*.45]],.07,'#17323a');cx.lineWidth=.055;cx.strokeStyle=c1;cx.fillStyle='rgba(255,255,255,.35)';cx.beginPath();cx.ellipse(0,-L*.76,L*.24,L*.32,0,0,7);cx.fill();cx.stroke();cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=.014;cx.beginPath();for(let i=-2;i<3;i++){cx.moveTo(i*L*.08,-L*1.04);cx.lineTo(i*L*.08,-L*.48);cx.moveTo(-L*.2,-L*.76+i*L*.1);cx.lineTo(L*.2,-L*.76+i*L*.1)}cx.stroke();
  neon(()=>{const col=c1==='#ef6a48'?'#ff4fb0':c1;for(const[al,w]of[[.2,.2],[.4,.12],[1,.05]]){cx.globalAlpha=al;cx.strokeStyle=col;cx.lineWidth=w;cx.beginPath();cx.ellipse(0,-L*.76,L*.24,L*.32,0,0,7);cx.stroke()}cx.globalAlpha=1});cx.restore()}
