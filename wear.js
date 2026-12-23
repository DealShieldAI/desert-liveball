/* ---------- one set of colors for everything you wear ---------- */
const PALETTE=[['White','#fff8ea'],['Gray','#9aa5ab'],['Black','#1d1c24'],['Ink','#17323a'],['Navy','#3b4a8c'],['Blue','#3f6fd0'],['Sky','#7fd6e8'],['Teal','#2f9aa8'],['Green','#3f7d4e'],['Lime','#4fb560'],['Optic yellow','#e3f23c'],['Gold','#f2c23e'],['Orange','#ff9a3c'],['Coral','#ef6a48'],['Red','#d8323c'],['Magenta','#d42a5b'],['Pink','#ff9ec4'],['Lavender','#b79aff'],['Purple','#7d5ba6'],['Burgundy','#7c2f3e'],['Brown','#7a4a2b'],['Straw','#e8cf9a']];
{const HEX=PALETTE.map(p=>p[1]),far=(a,b)=>Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)));
  // Old looks are saved by position, so nothing moves: missing colors go on the end, and AT remembers where each one landed.
  const AT={},add=(k,list=LOOKS[k])=>{LOOKS[k]=list;AT[k]=HEX.map(h=>{let i=list.findIndex(x=>far(x,h)<12);if(i<0)i=list.push(h)-1;return i})};
  LOOKS.trim=[...LOOKS.trim];LOOKS.pants=[...LOOKS.pants];LOOKS.shoes=[...LOOKS.shoes];
  const WEAR=['shirt','trim','pants','hat','shoes','racket','strings'],BODYC=['tint','lipc','iris','metal'];for(const k of[...WEAR,...BODYC])add(k);
  const NEW={sockc:['socks','Sock color'],wristc:['wrist','Wristband color'],specc:['specs','Glasses color'],backc:['back','Wings, cape and pack color']};for(const k in NEW){add(k,[...HEX]);KEYS.push(k)}
  const at=n=>PALETTE.findIndex(p=>p[0]===n),like=h=>HEX.map((x,i)=>[far(x,h),i]).sort((a,b)=>a[0]-b[0])[0][1],SPEC=[2,at('Black'),at('Burgundy'),at('Magenta'),at('Orange'),at('Gray'),at('Gold'),at('Black')],RED=AT.hat[at('Red')];
  // Until you choose, new pieces keep the color they always had.
  const settle=l=>{const t=like(shade(l,'trim'));l.sockc??=0;l.wristc??=t;l.specc??=SPEC[l.specs]??2;l.backc??=l.back===2?0:t;return l};
  for(const p of PEOPLE)settle(p.set);
  {let l=null;try{l=JSON.parse(localStorage.getItem('dl-look')||'null')}catch(_){}if(l){const f=fit(l);for(const k in NEW)if(l[k]===undefined)delete f[k];if(l.sockc===undefined&&f.top===11)f.hat=RED;Object.assign(look,settle(f))}else settle(look);for(const i in mine){const f={...PEOPLE[i]?.set,...mine[i]};for(const k in NEW)if(mine[i][k]===undefined)delete f[k];if(f.trim!==undefined)Object.assign(mine[i],settle(f))}}
  // Paint swaps: while a piece is being drawn, trade its built-in color for yours.
  const swap=(map,fn)=>{const g=cx,P=CanvasRenderingContext2D.prototype,go=(m,s)=>function(...a){const o=this[s],n=map(o,this,m);if(!n)return P[m].apply(this,a);this[s]=n;P[m].apply(this,a);this[s]=o},had=[g.fill,g.stroke].map((f,i)=>Object.hasOwn(g,['fill','stroke'][i])?f:0);g.fill=go('fill','fillStyle');g.stroke=go('stroke','strokeStyle');try{return fn()}finally{delete g.fill;delete g.stroke;if(had[0])g.fill=had[0];if(had[1])g.stroke=had[1]}};
  const gl=document.createElement('canvas').getContext('2d'),norm=c=>{gl.fillStyle=c;return gl.fillStyle};
  let leg=true;const person2=person,shoe2=shoe,head2=headFront,hat2=hatOn,behind2=behind;
  let foot=0,feet=0;shoe=function(...a){foot++;shoe2(...a);if(!--foot&&++feet===2)leg=false};
  person=function(L,o){leg=true;feet=0;const sock=shade(L,'sockc'),wb=shade(L,'wristc'),tr=norm(shade(L,'trim')),bw=BODY[L.body].arm+.036;
    swap((c,g,m)=>{if(m!=='stroke'||foot)return;if(leg)return c==='#fff8ea'&&g.lineWidth>.08?sock:g.lineCap==='butt'&&g.lineWidth>.08&&(c===tr||c==='#d9ccb0')&&L.legs!==4?(tr===norm(sock)?dark(sock,.8):shade(L,'trim')):0;return Math.abs(g.lineWidth-bw)<1e-6&&g.lineCap==='butt'&&c===tr?wb:0},()=>person2(L,o))};
  headFront=function(L,joy){const s=L.specs;if(!s)return head2(L,joy);const c=shade(L,'specc'),G={3:'#ff4f7d',4:'#ffb03c',5:'#54606e',6:'#ffd23c'}[s],map=s===1?{'#16181f':c}:s===2?{'#7c2f3e':c}:s===7?{'#1d1c24':c}:{[G]:c,[s===4||s===5?'#none':norm(dark(G,.7))]:dark(c,.7)};swap(x=>map[x],()=>head2(L,joy))};
  hatOn=function(L,p,back){if(L.top!==11)return hat2(L,p,back);const c=shade(L,'hat');swap(x=>x==='#d8323c'?c:0,()=>hat2(L,p,back))};
  behind=function(L,B,front,r){if(L.back!==2)return behind2({...L,trim:AT.trim[L.backc]},B,front,r);const c=shade(L,'backc'),m={'#ffffff':c,'#f1f5f9':dark(c,.95),'#cfd9e4':dark(c,.82)};swap(x=>L.backc?m[x]:0,()=>behind2(L,B,front,r))};
  /* the picker */
  const pan=$('pan'),save=()=>{const{who,...rest}=look;mine[who]=rest;try{localStorage.setItem('dl-look',JSON.stringify(look));localStorage.setItem('dl-looks',JSON.stringify(mine))}catch(_){}};
  const tidy=()=>{if(pan.querySelector('[data-tidy]'))return;const was=document.activeElement;pan.insertAdjacentHTML('beforeend','<i data-tidy hidden></i>');
    for(const k in NEW){const b=pan.querySelector(`.pics [data-k="${k==='specc'?'specs':NEW[k][0]}"]`);if(b)b.parentNode.insertAdjacentHTML('afterend',`<h2>${NEW[k][1]}</h2><div class="sw">${HEX.map((h,i)=>`<button type="button" data-wear="${k}" data-k="${k}" data-i="${i}" style="--c:${h}" aria-label="${PALETTE[i][0]}" aria-pressed="${look[k]===i}"></button>`).join('')}</div>`)}
    for(const k in AT){if(NEW[k])continue;const row=pan.querySelector(`.sw [data-k="${k}"]`)?.parentNode;if(!row)continue;const own=WEAR.includes(k);AT[k].forEach((i,j)=>{const b=row.querySelector(`[data-i="${i}"]`);if(own||b.getAttribute('aria-label')==='undefined')b.setAttribute('aria-label',PALETTE[j][0]);if(own)row.append(b)});if(own)for(const b of[...row.children])if(!AT[k].includes(+b.dataset.i))b.getAttribute('aria-pressed')==='true'?row.prepend(b):b.remove()}
    if(was&&pan.contains(was)&&was!==document.activeElement)was.focus({preventScroll:true})};
  new MutationObserver(tidy).observe(pan,{childList:true});
  $('sw').addEventListener('click',e=>{const b=e.target.closest('#pan button');if(!b)return;const k=b.dataset.wear;
    if(k){e.stopPropagation();look[k]=+b.dataset.i;const need={sockc:['socks',2],wristc:['wrist',2]}[k];if(need&&!look[need[0]])look[need[0]]=need[1];save();const y=pan.scrollTop,i=b.dataset.i;$('tabs').querySelector('[aria-selected=true]').click();setTimeout(()=>{pan.scrollTop=y;pan.querySelector(`[data-wear="${k}"][data-i="${i}"]`)?.focus({preventScroll:true})});return}
    const kind=b.dataset.k,v=+b.dataset.i;setTimeout(()=>{ // a whole outfit brings its own matching pieces
      if(kind==='set'||b.dataset.nana!==undefined&&!kind){look.wristc=like(shade(look,'trim'));look.sockc=0;if(look.top===11)look.hat=RED;save()}
      if(kind==='top'&&v===11&&look.hat===0){look.hat=RED;save()}})},true)}
