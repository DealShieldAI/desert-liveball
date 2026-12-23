/* ---------- bananas, for Zack ---------- */
const NANA='#ffd93b',NANAD='#e0a81c',PEELIN='#fff3c4',STEM='#6b4a1f';
// One banana, tip to stem, curved around its middle. k is its length.
function banana(x,y,k,a=0,face){cx.save();cx.translate(x,y);cx.rotate(a);cx.scale(k,k);
  curve([-.5,-.2,-.42,.16,-.1,.3,.12,.24,.34,.18,.48,-.02,.52,-.3,.44,-.3,.36,-.12,.22,-.04,.06,.04,-.24,.02,-.42,-.24,-.46,-.27,-.5,-.25,-.5,-.2],NANA);
  curve([-.47,-.1,-.38,.18,-.1,.3,.12,.24,.34,.18,.48,-.02,.52,-.3,.44,-.05,.3,.08,.12,.14,-.12,.2,-.36,.1,-.47,-.1],NANAD);
  line(cx,[[.48,-.28],[.5,-.4]],.085,STEM);line(cx,[[-.47,-.22],[-.49,-.26]],.07,STEM);
  if(face){for(const q of[-1,1]){oval(cx,q*.1-.03,.06,.03,.042,'#2a1a1a');oval(cx,q*.1-.02,.045,.01,.013,'#fff')}cx.strokeStyle='#2a1a1a';cx.lineWidth=.022;cx.lineCap='round';cx.beginPath();cx.arc(-.03,.11,.06,.35,2.8);cx.stroke()}
  cx.restore()}
LOOKS.top.push('Banana hood','Banana peel');LOOKS.tee.push('Banana suit');LOOKS.print.push('Bananas');LOOKS.back.push('Big banana');LOOKS.pal.push('Banana buddy');
const HOOD=14,PEEL=15,SUIT=12,NANAS=12;
{const out=outfit,hat=hatOn,hb=hairBehind,hf=hairFront,bk=headBack,bh=behind,fr=friend,hem=bottoms;
  // The hood swallows the hair.
  hairBehind=(L,p)=>{if(L.top!==HOOD)hb(L,p)};hairFront=(L,p)=>{if(L.top!==HOOD)hf(L,p)};headBack=L=>bk(L.top===HOOD?{...L,hair:0}:L);
  bottoms=function(L,B,front){if(L.tee!==SUIT)hem(L,B,front)};
  outfit=function(L,B,front,tank){
    if(L.tee===SUIT){const s=B.sh+.03,m=Math.max(B.wa,B.hp)+.07;curve([-s*.55,-1.62,-s-.03,-1.52,-m-.02,-1.3,-m,-1.05,-m,-.82,-m*.72,-.62,-.13,-.52,-.06,-.49,.06,-.49,.13,-.52,m*.72,-.62,m,-.82,m,-1.05,m+.02,-1.3,s+.03,-1.52,s*.55,-1.62],NANA);
      curve([s*.3,-1.62,s+.03,-1.54,m+.02,-1.3,m,-1.05,m,-.82,m*.72,-.62,.13,-.52,m*.5,-.75,m*.62,-1.2,s*.3,-1.62],NANAD);
      for(const q of[-1,.15])line(cx,[[q*s*.42,-1.56],[q*m*.5,-1.2],[q*m*.46,-.85],[q*.09,-.58]],.014,NANAD);curve([-.13,-.535,-.06,-.47,.06,-.47,.13,-.535,.06,-.555,-.06,-.555,-.13,-.535],STEM);
      neon(()=>halo([[-m*.8,-1.2],[m*.8,-1.2]],.06,NANA));return}
    if(L.print!==NANAS)return out(L,B,front,tank);
    // Borrow the polka dots and turn every third one into a banana.
    const g=cx;let n=0;g.ellipse=function(x,y,a,b,...z){if(a===.02&&b===.02){const i=n++;if(i%3===0)banana(x,y,.125,(i%4)*1.3-.5);return}CanvasRenderingContext2D.prototype.ellipse.call(g,x,y,a,b,...z)};try{out({...L,print:9},B,front,tank)}finally{delete g.ellipse}};
  hatOn=function(L,p,back){const w=p.w+.03;
    if(L.top===HOOD){const c=p.c;cx.beginPath();cx.moveTo(-w-.03,c+.03);cx.bezierCurveTo(-w-.1,-.1,-w-.02,-.36,-.02,-.5);cx.lineTo(.06,-.5);cx.bezierCurveTo(w*.7,-.42,w+.1,-.2,w+.03,c+.03);cx.quadraticCurveTo(0,c+.12,-w-.03,c+.03);
      if(!back){cx.moveTo(p.w-.012,.012);cx.ellipse(0,.012,p.w-.012,p.c-.02,0,0,Math.PI*2)};cx.fillStyle=NANA;cx.fill(back?'nonzero':'evenodd');
      curve([.05,-.49,w*.7,-.42,w+.1,-.2,w+.03,c+.03,w,c+.06,w-.01,c+.07,w-.02,c+.07,w,.02,w+.02,-.24,.05,-.49],NANAD);line(cx,[[-.0,-.45],[-.09,-.34],[back?-.1:-.13,back?.2:-.2]],.012,NANAD);if(back)line(cx,[[.03,-.45],[.07,-.3],[.07,.2]],.012,NANAD);line(cx,[[.02,-.49],[.032,-.56]],.07,STEM);return}
    if(L.top===PEEL){const y=BAND-.02,flap=(q,a,b,col)=>curve([q*.0,-.33,q*a*.7,-.34,q*a,-.2,q*(a+.015),y+b,q*(a-.02),y+b+.03,q*(a-.075),y+b-.03,q*(a-.09),y+b-.06,q*(a-.09),-.14,q*.04,-.2,q*.0,-.2],col);
      curve([-w,y+.0,-w,-.32,w,-.32,w,y,.08,y-.03,-.08,y-.03,-w,y],PEELIN);for(const q of[-1,1])flap(q,w+.045,.17,q>0?NANAD:NANA);
      curve([-.055,-.31,-.09,-.16,-.06,y+.03,0,y+.045,.06,y+.03,.09,-.16,.055,-.31],NANA);line(cx,[[-.012,-.28],[-.02,-.13]],.01,NANAD);curve([-.09,-.3,-.05,-.34,.05,-.34,.09,-.3,.05,-.27,-.05,-.27,-.09,-.3],NANA);line(cx,[[0,-.33],[.02,-.42]],.055,STEM);return}
    hat(L,p,back)};
  behind=function(L,B,front,r){if(L.back!==6)return bh(L,B,front,r);if(front){banana(.02,-1.42,1.25,-.5);return}banana(0,-1.22,.92,-.95);line(cx,[[-B.sh*.8,-1.5],[B.sh*.62,-1.02]],.03,STEM)};
  friend=function(L,B,front){if(L.pal!==4)return fr(L,B,front);const t=calm?0:S.t;banana(-B.sh-.25,-1.78-Math.abs(Math.sin(t*3.2))*.09,.36,calm?0:Math.sin(t*3.2)*.18,1)};
  // Your saved look was read before these existed, so read it again.
  try{const l=JSON.parse(localStorage.getItem('dl-look')||'null');if(l)Object.assign(look,fit(l))}catch(_){}
  /* in the picker: four outfits mixed in with the others, and the new hats and suit at the end of their rows */
  const W=['tee','shirt','print','trim','legs','pants','socks','kicks','shoes','top','hat','wrist'],SETS=[['Banana suit',SUIT,2,0,0,3,4,1,0,4,HOOD,6,0],['Top banana',2,2,NANAS,0,0,4,2,0,4,PEEL,6,1],['Going bananas',11,4,NANAS,4,0,4,2,2,4,4,6,1],['All yellow',0,2,0,4,1,4,3,1,4,1,6,2]].map(([n,...v])=>({n,v:Object.fromEntries(W.map((k,i)=>[k,v[i]]))}));
  const pan=$('pan'),put=(at,html,L,view,w,h)=>{at.insertAdjacentHTML('beforeend',html);at.lastElementChild.prepend(portrait(L,w,view,h))};
  const fill=()=>{if(pan.querySelector('.nana'))return;const tab=pan.getAttribute('aria-label'),btn=(k,i)=>{const at=pan.querySelector(`[data-k="${k}"]`)?.parentNode;if(at)put(at,`<button type="button" class="nana" data-k="${k}" data-i="${i}" aria-pressed="${look[k]===i}">${LOOKS[k][i]}</button>`,{...look,[k]:i},k==='top'?'peel':'torso',48)};
    if(tab==='Gear'){btn('top',HOOD);btn('top',PEEL)}if(tab==='Clothes')btn('tee',SUIT);
    if(tab==='Outfits'){const all=pan.querySelector('.pics');SETS.forEach((o,i)=>{put(all,`<button type="button" class="nana" data-nana="${i}" aria-pressed="${W.every(k=>look[k]===o.v[k])}">${o.n}</button>`,{...look,...o.v},'full',62,92);all.insertBefore(all.lastElementChild,all.children[[2,7,12,17][i]])})}};
  VIEW.peel=[0,-1.86,.98];new MutationObserver(fill).observe(pan,{childList:true});
  pan.addEventListener('click',e=>{const b=e.target.closest('[data-nana],button.nana');if(!b)return;e.stopImmediatePropagation();const{nana:i,k,i:v}=b.dataset,y=pan.scrollTop;Object.assign(look,k?{[k]:+v}:SETS[i].v);const{who,...rest}=look;mine[who]=rest;try{localStorage.setItem('dl-look',JSON.stringify(look));localStorage.setItem('dl-looks',JSON.stringify(mine))}catch(_){}
    $('tabs').querySelector('[aria-selected=true]').click();fill();pan.scrollTop=y;pan.querySelector(k?`[data-k="${k}"][data-i="${v}"]`:`[data-nana="${i}"]`).focus({preventScroll:true})},true)}
