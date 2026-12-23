/* ---------- tattoos: solid black shapes that taper to points, follow the limb, and leave thin lines of skin between them ---------- */
LOOKS.tat.splice(1,6,'Tribal band','Tribal forearm','Tribal sleeve','Tribal, both arms','Cactus','Nautical stars','Island sleeve','Island, both arms','Rose sleeve','Snake','Barbed wire','Blackout');
LOOKS.tatleg.splice(1,3,'Calf sun','Calf bands','Tribal leg','Tribal calf','Island leg','Rose calf','Snake');
LOOKS.tatbody.splice(1,5,'Sun','Desert','Roses','Wings','Hummingbird','Tribal','Island','Eagle');
{let I,H,K,part='leg'; // ink, half tone, skin
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),blend=(a,b,t)=>{const x=rgb(a),y=rgb(b);return`rgb(${x.map((v,i)=>v+(y[i]-v)*t|0)})`},tone=L=>{K=shade(L,'skin');I=blend(K,'#0d1319',.88);H=blend(K,'#0d1319',.4)};
  const shape=(d,fill=I,gap=.011)=>{cx.beginPath();d();cx.closePath();if(gap){cx.strokeStyle=K;cx.lineWidth=gap*2;cx.lineJoin='round';cx.stroke()}if(fill){cx.fillStyle=fill;cx.fill()}};
  const wire=(d,w=.008,col=I)=>{cx.beginPath();d();cx.strokeStyle=col;cx.lineWidth=w;cx.lineCap=cx.lineJoin='round';cx.stroke()};
  // A blade: pointed at both ends, bent through c, t thick at the belly. bias slides the belly toward one side for a hooked look.
  const blade=(x0,y0,mx,my,x1,y1,t,fill,gap)=>{const l=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/l*t,ny=(x1-x0)/l*t;shape(()=>{cx.moveTo(x0,y0);cx.quadraticCurveTo(mx+nx,my+ny,x1,y1);cx.quadraticCurveTo(mx-nx,my-ny,x0,y0)},fill,gap)};
  // A hook winds around a point from angle a0 to a1 as it grows from r0 to r1. q mirrors it.
  const hook=(q,x,y,r0,r1,a0,a1,t)=>{const n=22,P=(u,e)=>{const a=a0+(a1-a0)*u,r=r0+(r1-r0)*u+e*t/2*Math.sin(Math.PI*u**.75);return[q*(x+Math.cos(a)*r),y+Math.sin(a)*r]};shape(()=>{for(let i=0;i<=n;i++)cx.lineTo(...P(i/n,1));for(let i=n;i>=0;i--)cx.lineTo(...P(i/n,-1))},I,.008)};
  const leaf=(x,y,a,k)=>{const c=Math.cos(a)*k,s=Math.sin(a)*k;blade(x,y,x+c*.5,y+s*.5,x+c,y+s,k*.42);wire(()=>{cx.moveTo(x+c*.1,y+s*.1);cx.lineTo(x+c*.85,y+s*.85)},.005,K)};
  const rose=(x,y,r)=>{for(const[n,R,p,o]of[[6,.62,.46,0],[5,.4,.4,.5],[4,.2,.3,.2]])for(let i=0;i<n;i++){const a=i/n*6.283+o,u=x+Math.cos(a)*r*R,v=y+Math.sin(a)*r*R;cx.beginPath();cx.arc(u,v,r*p,0,7);cx.fillStyle=I;cx.fill();cx.beginPath();cx.arc(u+Math.cos(a)*r*.07,v+Math.sin(a)*r*.07,r*(p-.085),0,7);cx.fillStyle=R>.5?K:H;cx.fill();cx.beginPath();cx.arc(u-Math.cos(a)*r*.12,v-Math.sin(a)*r*.12,r*(p-.14),0,7);cx.fillStyle=R>.5?H:I;cx.fill()}
    cx.beginPath();cx.arc(x,y,r*.27,0,7);cx.fillStyle=I;cx.fill();wire(()=>{for(let t=0;t<9;t+=.4){const q=r*.022*t;cx.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q)}},r*.05,K)};
  const sunny=(x,y,r)=>{for(let i=0;i<16;i++){const a=i*Math.PI/8,b=a+(i%2?.16:.3),R=r*(i%2?.78:1);blade(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,x+Math.cos(a-.12)*r*.75,y+Math.sin(a-.12)*r*.75,x+Math.cos(b)*R,y+Math.sin(b)*R,r*.12,I,r*.02)}
    wire(()=>cx.arc(x,y,r*.43,0,7),r*.07);cx.beginPath();cx.arc(x,y,r*.32,0,7);cx.fillStyle=I;cx.fill();for(let i=0;i<8;i++){const a=i*Math.PI/4;blade(x,y,x+Math.cos(a)*r*.14,y+Math.sin(a)*r*.14,x+Math.cos(a)*r*.27,y+Math.sin(a)*r*.27,r*.045,K,0)}cx.beginPath();cx.arc(x,y,r*.07,0,7);cx.fillStyle=I;cx.fill()};
  const nautical=(x,y,r,o=0)=>{const P=i=>{const a=o+i*Math.PI/5-Math.PI/2,m=i%2?r*.42:r;return[x+Math.cos(a)*m,y+Math.sin(a)*m]};for(let i=0;i<10;i++){const a=P(i),b=P(i+1);cx.beginPath();cx.moveTo(x,y);cx.lineTo(...a);cx.lineTo(...b);cx.closePath();cx.fillStyle=i%2?H:I;cx.fill()}wire(()=>{for(let i=0;i<11;i++)cx.lineTo(...P(i))},r*.1)};
  // Rows of carved pattern, top to bottom, h tall each.
  const rows=(x0,x1,y0,y1,h,first=0)=>{for(let y=y0,i=first;y<y1;i++){const m=i%6,t=h*[1,.62,1.05,.42,.9,.62][m],g=h*.13;cx.fillStyle=I;const n=Math.max(3,Math.round((x1-x0)/(h*.62))),s=(x1-x0)/n;
      if(m===0){cx.fillRect(x0,y,x1-x0,t);for(let j=0;j<n;j++)poly(cx,[[x0+j*s+s*.12,y+t*.82],[x0+j*s+s*.5,y+t*.2],[x0+j*s+s*.88,y+t*.82]],K)}
      if(m===1)for(let j=0;j<n;j++)poly(cx,[[x0+j*s,y],[x0+j*s+s,y],[x0+j*s+s*.5,y+t]],I);
      if(m===2){cx.fillRect(x0,y,x1-x0,t);cx.strokeStyle=K;cx.lineWidth=h*.12;cx.lineJoin='miter';cx.beginPath();for(let j=0;j<=n*2;j++)cx.lineTo(x0+j*s/2,y+t*(j%2?.28:.72));cx.stroke()}
      if(m===3){cx.fillRect(x0,y,x1-x0,t*.4);cx.fillRect(x0,y+t*.68,x1-x0,t*.32)}
      if(m===4)for(let j=0;j<n;j++){const u=x0+j*s+s/2;poly(cx,[[u-s*.44,y+t*.5],[u,y],[u+s*.44,y+t*.5],[u,y+t]],I);poly(cx,[[u-s*.16,y+t*.5],[u,y+t*.3],[u+s*.16,y+t*.5],[u,y+t*.7]],K)}
      if(m===5){cx.fillRect(x0,y,x1-x0,t);for(let j=0;j<n*1.5;j++)oval(cx,x0+(j+.5)*s/1.5,y+t*.5,h*.12,h*.12,K)}y+=t+g}};
  const snake=(w,l,s0,end=1)=>{const n=30,X=u=>Math.sin((u+s0)*7.4)*w*.62,Y=u=>-l*.06+u*l*1.1,run=(lw,c)=>wire(()=>{for(let i=0;i<=n;i++)cx.lineTo(X(i/n*end),Y(i/n*end))},lw,c);run(w*.42,K);run(w*.36,I);
    for(let i=0;i<n*1.4;i++){const u=i/n/1.4;if(u>end)break;const a=Math.atan2(Y(u+.01)-Y(u),X(u+.01)-X(u)),x=X(u),y=Y(u),d=w*.085;poly(cx,[[x+Math.cos(a)*d,y+Math.sin(a)*d],[x-Math.sin(a)*d*1.2,y+Math.cos(a)*d*1.2],[x-Math.cos(a)*d,y-Math.sin(a)*d],[x+Math.sin(a)*d*1.2,y-Math.cos(a)*d*1.2]],i%2?K:H)}if(end<1){cx.save();cx.translate(X(end),0);viper(w,Y(end)-.01);cx.restore()}};
  const viper=(w,y)=>{shape(()=>{cx.moveTo(-w*.12,y-.03);cx.bezierCurveTo(-w*.42,y,-w*.34,y+.05,0,y+.095);cx.bezierCurveTo(w*.34,y+.05,w*.42,y,w*.12,y-.03)},I,.009);for(const q of[-1,1])oval(cx,q*w*.16,y+.022,.007,.011,K,q*-.5);wire(()=>{cx.moveTo(0,y+.09);cx.lineTo(0,y+.115);cx.lineTo(-.01,y+.13);cx.moveTo(0,y+.115);cx.lineTo(.01,y+.13)},.005)};
  // Long blades that wind down the arm or leg. x is in half widths, y in lengths.
  const TRIBE={up:[[-1.1,-.12,.5,.1,.15,.98,.24],[1.15,-.05,.5,.35,-.75,.62,.2],[-1.05,.22,-.5,.5,-.25,.95,.15],[1.05,.38,.75,.65,.35,1.02,.17],[-.2,-.2,.7,-.12,1.1,.2,.13],[-1.1,.55,-.8,.75,-.6,1.02,.1]],
    low:[[-1,-.06,.7,.18,-.35,.72,.24],[1.05,.0,.3,.3,.35,.97,.2],[-1.05,.28,-.75,.55,.0,.98,.17],[1.02,.32,.9,.52,.65,.82,.12],[-.1,-.1,.75,-.03,1.05,.16,.12]]};TRIBE.thigh=TRIBE.up;TRIBE.calf=TRIBE.low;
  const tribe=(p,w,l)=>{for(const[a,b,c,d,e,f,t]of TRIBE[p])blade(a*w/2,b*l,c*w/2,d*l,e*w/2,f*l,t*w)};
  const wrap=(p,w,l)=>{const[a,m,b]={up:[.57,.52,.46],low:[.54,.56,.41],thigh:[.6,.55,.5],calf:[.5,.58,.38]}[p];cx.beginPath();cx.moveTo(-w*a,p==='up'?-l*.3:-l*.03);cx.lineTo(w*a,p==='up'?-l*.3:-l*.03);cx.lineTo(w*m,l*.32);cx.lineTo(w*b,l*1.03);cx.lineTo(-w*b,l*1.03);cx.lineTo(-w*m,l*.32);cx.closePath();cx.clip()};
  const ARM={7:3,8:4,9:3,10:3,11:1,12:2},LEG={4:1,5:3,6:1,7:3};
  inked=function(L,a,b,w,k,s0=0){tone(L);const l=Math.hypot(b[0]-a[0],b[1]-a[1]),arm=part==='arm',v=arm?L.inkA??L.tat:L.inkL??L.tatleg,p=arm?k==='sleeve'?s0?'up':'low':k==='band'?'up':'low':k==='sleeve'&&!s0?'thigh':'calf';
    cx.save();cx.translate(a[0],a[1]);cx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2);wrap(p,w,l);
    if(arm){if(v===1){const y=l*.5;for(const d of[-.062,.062]){cx.fillStyle=I;cx.fillRect(-w,y+d-.006,w*2,.012)}for(let i=-2;i<3;i++){const x=i*w*.3;blade(x-w*.26,y+.04,x+w*.02,y+.03,x+w*.22,y-.045,w*.17);blade(x-w*.05,y+.045,x+w*.14,y+.02,x+w*.2,y-.01,w*.08)}}
      if(v===2||v===3||v===4)tribe(p,w,l);if(v===7||v===8)rows(-w*.6,w*.6,p==='up'?-l*.26:0,l*1.05,w*.3,p==='up'?0:3);
      if(v===9){if(p==='up'){leaf(-w*.1,l*.3,2.6,w*.75);leaf(w*.1,l*.28,.3,w*.7);leaf(w*.05,l*.42,1.1,w*.75);leaf(-w*.1,l*.5,2.2,w*.7);rose(0,l*.2,w*.48);rose(w*.08,l*.82,w*.36)}else{leaf(0,l*.5,2.5,w*.7);leaf(0,l*.42,.5,w*.7);leaf(0,l*.6,1.3,w*.8);leaf(-w*.1,l*.2,-2.4,w*.6);rose(-w*.04,l*.34,w*.42);rose(w*.05,l*.86,w*.27)}}
      if(v===10){snake(w,l,s0?.1:1.2,s0?1:.55)}
      if(v===11){const y=l*.5;for(const f of[0,Math.PI])wire(()=>{for(let i=0;i<=24;i++){const u=i/24;cx.lineTo((u-.5)*w*1.3,y+(u-.5)*.03+Math.sin(u*15+f)*.012)}},.009);for(let i=-2;i<3;i++){const x=i*w*.26,z=y+i*.007;for(const[c,d]of[[1,1],[1,-1]])blade(x-.02*c,z-.034*d,x,z,x+.02*c,z+.034*d,.012,I,.004)}}
      if(v===12){cx.fillStyle=I;cx.fillRect(-w,l*.04,w*2,l*.8);cx.fillStyle=K;for(const y of[.13,.17,.62,.66,.7])cx.fillRect(-w,l*y,w*2,.008);cx.fillStyle=I;cx.fillRect(-w,l*.88,w*2,.012);cx.fillRect(-w,l*.94,w*2,.006)}
      if(v===5){const c=l*.12,r=(x0,y0,x1,y1,t)=>{line(cx,[[x0,y0],[x1,y1]],t,I);line(cx,[[x0-t*.17,y0],[x1-t*.17,y1]],t*.1,K);line(cx,[[x0+t*.17,y0],[x1+t*.17,y1]],t*.1,K)};wire(()=>cx.arc(.0,c+.07,w*.36,0,7),.006);for(let i=0;i<5;i++)wire(()=>{cx.moveTo(-w*.32+i*.004,c+.03+i*.018);cx.lineTo(w*.32-i*.004,c+.03+i*.018)},.004,H);
        line(cx,[[-w*.27,c+.075],[-w*.27,c+.115],[0,c+.125]],.02,I);line(cx,[[w*.27,c+.05],[w*.27,c+.09],[0,c+.1]],.02,I);r(0,c+.02,0,c+.19,.042);r(-w*.27,c+.075,-w*.27,c+.11,.021);r(w*.27,c+.05,w*.27,c+.085,.021);blade(-w*.5,c+.2,0,c+.19,w*.5,c+.2,.014)}
      if(v===6)for(const[x,y,r,o]of[[-.14,.12,.34,.1],[.2,.38,.24,-.2],[-.16,.62,.3,.3],[.14,.88,.24,0]]){nautical(x*w,y*l,r*w,o);for(let i=0;i<5;i++)oval(cx,x*w+Math.sin(i*2.4+y*9)*w*.36,y*l+l*.12+Math.cos(i*1.9)*.014,.0035,.0035,I)}}
    else{if(v===1)sunny(0,l*.34,w*.46);if(v===2){for(const[y,h]of[[.14,.012],[.2,.045],[.36,.012]]){cx.fillStyle=I;cx.fillRect(-w,l*y,w*2,h)}for(let i=-3;i<4;i++)poly(cx,[[i*w*.2-w*.1,l*.43],[i*w*.2+w*.1,l*.43],[i*w*.2,l*.55]],I)}
      if(v===3||v===4)tribe(p,w,l);if(v===5)rows(-w*.65,w*.65,0,l*1.05,w*.27,p==='thigh'?0:3);if(v===6){leaf(0,l*.45,2.4,w*.7);leaf(0,l*.4,.6,w*.7);leaf(0,l*.55,1.5,w*.9);leaf(0,l*.25,-2.2,w*.6);rose(0,l*.33,w*.42)}if(v===7){snake(w,l,s0?1.2:.1,s0?.5:1)}}
    cx.restore()};
  // Chest and back pieces, drawn at body scale: s shoulder, w waist.
  const feather=(x,y,a,k,t)=>{const c=Math.cos(a)*k,s=Math.sin(a)*k,n=[-s*.12,c*.12];blade(x,y,x+c*.55+n[0],y+s*.55+n[1],x+c,y+s,t);wire(()=>{cx.moveTo(x+c*.12,y+s*.12);cx.quadraticCurveTo(x+c*.55+n[0]*.5,y+s*.55+n[1]*.5,x+c*.86,y+s*.86)},.0045,K)};
  // A wing hangs from a bone that rises from (x,y) then sweeps out. k is its size, drop how far the feathers fall.
  const wing=(q,x,y,W,rise,drop)=>{const at=u=>[x+q*W*u,y-rise*Math.sin(Math.min(1,u*1.25)*Math.PI*.62)+rise*.3*u*u];for(const[n,k,t,from]of[[9,1,.03,0],[8,.62,.028,.02],[7,.34,.024,.04]])for(let i=0;i<n;i++){const u=.06+i/(n-1)*.94,[a,b]=at(u),ang=Math.PI/2-q*(.05+u*.95),len=drop*k*(.62+.5*Math.sin(u*2.2));feather(a,b+from*.3,ang,len,t)}
    shape(()=>{for(let i=0;i<=12;i++){const[a,b]=at(i/12);i?cx.lineTo(a,b-.012):cx.moveTo(a,b-.012)}for(let i=12;i>=0;i--){const[a,b]=at(i/12);cx.lineTo(a,b+.02*(1-i/14))}},I,.006)};
  chest=function(L,front){const k=L.tatbody;if(!k)return;tone(L);const B=BODY[L.body],s=B.sh,w=B.wa,both=f=>{for(const q of[-1,1])f(q)};cx.save();
    if(k===1){front?sunny(0,-1.36,.17):sunny(0,-1.3,.245)}
    if(k===2){const y=front?-1.27:-1.12,z=front?1:1.45,W=Math.min(s*.86,.3*z);cx.save();if(!front){cx.beginPath();cx.arc(0,-1.27,Math.min(.25,w+.02),0,7);cx.clip()}
        for(let i=0;i<14;i++){const a=Math.PI+i*Math.PI/13;blade(Math.cos(a)*.075*z,y-.09*z+Math.sin(a)*.075*z,Math.cos(a)*.1*z,y-.09*z+Math.sin(a)*.1*z,Math.cos(a)*(i%2?.12:.145)*z,y-.09*z+Math.sin(a)*(i%2?.12:.145)*z,.008*z,I,0)}oval(cx,0,y-.09*z,.058*z,.058*z,I);
        const peaks=[[-W,0],[-W*.62,-.1],[-W*.45,-.06],[-W*.22,-.145],[W*.05,-.05],[W*.3,-.12],[W*.48,-.06],[W*.66,-.09],[W,0]].map(([a,b])=>[a,y+b*z]);shape(()=>peaks.forEach((p,i)=>i?cx.lineTo(...p):cx.moveTo(...p)),K,.008);wire(()=>peaks.forEach(p=>cx.lineTo(...p)),.01);
        for(const[a,b,c]of[[-W*.62,-.1,W*.2],[-W*.22,-.145,W*.26],[W*.3,-.12,W*.22],[W*.66,-.09,W*.22]])poly(cx,[[a,y+b*z],[a+c,y],[a+c*.28,y],[a+c*.12,y+b*z*.45]],I);
        blade(-W*1.05,y+.012,0,y-.004,W*1.05,y+.012,.018);for(let i=0;i<3;i++)blade(-W*(.8-i*.2),y+.035+i*.02,0,y+.03+i*.02,W*(.8-i*.2),y+.035+i*.02,.008,I,0);
        both(q=>{const x=q*W*.8,h=(q<0?.17:.13)*z;blade(x,y+.01,x+q*.02,y-h*.5,x+q*.012,y-h,.013*z);for(const a of[-2.9,-2.3,-1.57,-.85,-.25])blade(x+q*.012,y-h,x+q*.012+Math.cos(a)*.035*z,y-h+Math.sin(a)*.03*z-.012,x+q*.012+Math.cos(a)*.062*z,y-h+Math.sin(a)*.03*z+.022,.012*z,I,.003)});cx.restore();
        if(!front){const r=Math.min(.25,w+.02);wire(()=>cx.arc(0,-1.27,r,0,7),.016);wire(()=>cx.arc(0,-1.27,r+.02,0,7),.006)}}
    if(k===3)both(q=>{const x=q*s*.52,y=front?-1.41:-1.36,r=front?.082:.11;for(const[a,d]of[[.35,1.7],[1.1,1.75],[2.2,1.7],[-.5,1.5],[2.9,1.45]])leaf(x,y,q>0?a:Math.PI-a,r*d);rose(x,y,r);if(!front){leaf(0,-1.16,1.57,.15);both(z=>leaf(0,-1.14,1.57+z*.8,.14));rose(0,-1.16,.1)}else{blade(q*.01,-1.32,x*.4,-1.36,x*.7,-1.35,.01);leaf(q*.05,-1.335,q>0?1:2.1,.07)}});
    if(k===4){both(q=>front?wing(q,q*.02,-1.36,s*.92,.1,.17):wing(q,q*.035,-1.33,s*.93,.16,.4))}
    if(k===5){cx.translate(front?-.02:0,front?-1.36:-1.28);const z=front?1.15:1.65;cx.scale(z,z);for(let i=0;i<7;i++)feather(.0+i*.006,-.035-i*.002,-2.35+i*.2,.17-i*.008,.017);for(let i=0;i<5;i++)feather(.035,-.03,-1.0+i*.24,.15-i*.013,.017);for(let i=-1;i<2;i++)blade(.045,.055,.075+i*.012,.1,.085+i*.034,.155,.016);
      shape(()=>{cx.moveTo(-.19,-.03);cx.quadraticCurveTo(-.12,-.035,-.095,-.045);cx.bezierCurveTo(-.085,-.085,-.03,-.085,-.018,-.045);cx.bezierCurveTo(.04,-.035,.075,.02,.06,.085);cx.bezierCurveTo(.02,.08,-.035,.05,-.05,.0);cx.bezierCurveTo(-.06,-.015,-.09,-.012,-.095,-.034);cx.quadraticCurveTo(-.12,-.026,-.19,-.03)},I,.007);oval(cx,-.068,-.052,.007,.007,K);for(let i=0;i<4;i++)wire(()=>cx.arc(-.045+i*.022,-.012+i*.018,.018,.3,2.2),.004,K)}
    if(k===6)both(q=>{const h=(x,y,r0,r1,a0,a1,t)=>hook(q,x,y,r0,r1,a0,a1,t);
      if(front){const x=s*.54,y=-1.405;h(x,y,.03,.082,.2,5.2,.036);h(x,y,.1,.128,2.5,6.1,.036);h(x+.005,y,.105,.135,.35,2.75,.034);
        blade(q*(x-.1),y-.075,q*s*.3,-1.53,q*.012,-1.56,.018);blade(q*(x+.02),y-.115,q*s*.8,-1.56,q*s*1.03,-1.53,.026);blade(q*(x+.1),y-.05,q*s*.95,-1.47,q*s*1.08,-1.36,.022);
        blade(q*.014,-1.3,q*s*.26,-1.26,q*(x-.02),y+.125,.03);blade(q*.014,-1.265,q*w*.3,-1.2,q*w*.62,-1.255,.024);blade(q*w*.98,-1.27,q*w*.5,-1.19,q*w*.7,-1.05,.036);blade(q*w*1.02,-1.19,q*w*.82,-1.12,q*w*.86,-.98,.026);blade(q*.008,-1.25,q*.035,-1.18,q*.004,-1.09,.012)}
      else{const x=s*.5,y=-1.39;h(x,y,.03,.095,3.3,8.6,.04);h(x,y,.118,.155,3.5,6.9,.042);h(x,y,.12,.15,.75,2.6,.04);
        blade(q*(x+.06),y-.13,q*s*.9,-1.55,q*s*1.04,-1.46,.024);blade(q*(x-.13),y-.05,q*.07,-1.5,q*.012,-1.6,.026);blade(q*.01,-1.5,q*.075,-1.36,q*.008,-1.22,.024);
        h(w*.42,-1.13,.02,.075,2.2,7.2,.032);h(w*.42,-1.13,.09,.12,3.0,6.0,.03);blade(q*(w*.42+.07),-1.07,q*w*.9,-1.02,q*w*.86,-1.22,.026);blade(q*.008,-1.2,q*.06,-1.1,q*.006,-.93,.024);blade(q*w*.36,-1.02,q*w*.3,-.96,q*w*.52,-.92,.02)}});
    if(k===7){const path=()=>{if(front){cx.moveTo(.012,-1.62);cx.lineTo(s+.04,-1.62);cx.lineTo(s+.04,-1.3);cx.quadraticCurveTo(s*.6,-1.24,.03,-1.3);cx.quadraticCurveTo(.06,-1.42,.012,-1.62)}else{cx.moveTo(-s-.04,-1.62);cx.lineTo(s+.04,-1.62);cx.lineTo(s+.04,-1.38);cx.quadraticCurveTo(w*.6,-1.24,0,-1.0);cx.quadraticCurveTo(-w*.6,-1.24,-s-.04,-1.38)}};cx.save();cx.beginPath();path();cx.closePath();cx.clip();rows(-s-.03,s+.03,-1.6,-.98,front?.062:.075);cx.restore();wire(()=>{path();cx.closePath()},.016);
      if(!front){sunny(0,-1.37,.105)}else{cx.beginPath();cx.arc(s*.56,-1.41,.074,0,7);cx.fillStyle=K;cx.fill();sunny(s*.56,-1.41,.07)}}
    if(k===8){const y=front?-1.37:-1.3,z=front?1:1.35;both(q=>wing(q,q*.03*z,y,s*.92,.09*z,.2*z));for(let i=-2;i<3;i++)feather(i*.01*z,y+.09*z,Math.PI/2-i*.2,.12*z,.02*z);shape(()=>{cx.moveTo(-.036*z,y-.02*z);cx.bezierCurveTo(-.05*z,y+.06*z,-.03*z,y+.1*z,0,y+.13*z);cx.bezierCurveTo(.03*z,y+.1*z,.05*z,y+.06*z,.036*z,y-.02*z);cx.quadraticCurveTo(0,y-.05*z,-.036*z,y-.02*z)},I,.006);for(let r=0;r<4;r++)for(let i=-1;i<2;i++)wire(()=>cx.arc((i+(r%2)*.5-.25)*.022*z,y+(.0+r*.022)*z,.009*z,.2,2.9),.004,K);
      shape(()=>{cx.moveTo(-.034*z,y-.015*z);cx.bezierCurveTo(-.045*z,y-.075*z,-.01*z,y-.105*z,.022*z,y-.085*z);cx.quadraticCurveTo(.062*z,y-.078*z,.056*z,y-.04*z);cx.quadraticCurveTo(.045*z,y-.058*z,.024*z,y-.052*z);cx.quadraticCurveTo(.028*z,y-.03*z,.034*z,y-.015*z)},K,.004);wire(()=>{cx.moveTo(-.034*z,y-.015*z);cx.bezierCurveTo(-.045*z,y-.075*z,-.01*z,y-.105*z,.022*z,y-.085*z);cx.quadraticCurveTo(.062*z,y-.078*z,.056*z,y-.04*z);cx.quadraticCurveTo(.045*z,y-.058*z,.024*z,y-.052*z);cx.quadraticCurveTo(.028*z,y-.03*z,.034*z,y-.015*z)},.007*z);oval(cx,.013*z,y-.07*z,.006*z,.006*z,I);line(cx,[[.0,y-.082*z],[.022*z,y-.074*z]],.006*z,I)}
    cx.restore()};
  // The strokes only know a few places to put ink, so each new design borrows the closest one.
  const person1=person,shoe1=shoe;let feet=0,deep=0;shoe=function(...a){deep++;shoe1(...a);if(!--deep&&++feet===2)part='arm'}; // both feet down means arms are next

  person=function(L,o){part='leg';feet=0;person1(ARM[L.tat]||LEG[L.tatleg]?{...L,inkA:L.tat,inkL:L.tatleg,tat:ARM[L.tat]||L.tat,tatleg:LEG[L.tatleg]||L.tatleg}:L,o)};
  VIEW.arm=[.41,-1.24,.52];
  try{const l=JSON.parse(localStorage.getItem('dl-look')||'null');if(l)Object.assign(look,fit(l))}catch(_){}}
