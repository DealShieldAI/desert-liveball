/* ---------- controls and loop ---------- */
const toX=e=>clamp((e.clientX-W/2)/(f/(PZ+D)),-6,6);let drag=null;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{keys.used=false;wake();if(e.pointerType==='mouse'){S.me.tx=toX(e);swing(e.button===2||e.ctrlKey?'drop':'drive')}else{if(S.mode==='serve'&&S.toss){swing();return}if(S.mode!=='serve')S.me.tx=S.me.x;drag={id:e.pointerId,x:e.clientX,m:S.me.tx,lock:null,p:[[e.timeStamp,e.clientX,e.clientY,S.me.tx]]};try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
// A finger does two jobs: sliding moves you, flicking up or down picks the shot. Once it is going mostly up or down, you hold your ground.
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){keys.used=false;S.me.tx=toX(e)}else if(drag&&drag.id===e.pointerId){
  const g=drag,o=g.p.find(p=>e.timeStamp-p[0]<130)||g.p[g.p.length-1],dx=Math.abs(e.clientX-o[1]),dy=Math.abs(e.clientY-o[2]);
  if(dy>9&&dy>dx*(g.lock===null?1.1:.7)){if(g.lock===null)g.lock=o[3];S.me.tx=g.lock}
  else{if(g.lock!==null){g.m=g.lock;g.x=e.clientX;g.lock=null}S.me.tx=clamp(g.m+(e.clientX-g.x)*1.5/(f/(PZ+D)),-6,6)}
  g.p.push([e.timeStamp,e.clientX,e.clientY,S.me.tx]);if(g.p.length>40)g.p.shift()}});
addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId){const g=drag;drag=null;let b=null,dy=0;for(const p of g.p)if(e.timeStamp-p[0]<240&&Math.abs(e.clientY-p[2])>Math.abs(dy)){dy=e.clientY-p[2];b=p}
  if(b&&Math.abs(dy)>22&&Math.abs(dy)>Math.abs(e.clientX-b[1])*.8){S.me.tx=g.lock!==null?g.lock:b[3];swing(dy<0?'lob':'drop')}else swing('drive')}});addEventListener('pointercancel',()=>drag=null);
const kn=e=>e.key.length===1?e.key.toLowerCase():e.key;
addEventListener('keydown',e=>{if(e.target===$('nm'))return;const k=kn(e);if(['ArrowLeft','ArrowRight','a','d'].includes(k)){keys[k]=keys.used=true;e.preventDefault()}
  const sh={s:'drop',ArrowDown:'drop',w:'lob',ArrowUp:'lob'}[k];if(sh&&$('card').hidden&&!e.repeat){e.preventDefault();wake();swing(sh)}
  if(k===' '&&$('card').hidden&&e.target!==$('mute')){e.preventDefault();if(!e.repeat){wake();swing()}}});
addEventListener('keyup',e=>{keys[kn(e)]=false});addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
$('go').onclick=e=>{wake();e.currentTarget.blur();if(resume){resume=false;start(true)}else begin(goKing)};$('kg').onclick=e=>{wake();e.currentTarget.blur();resume=false;begin(!goKing)};
$('mute').onclick=e=>{mute=!mute;e.currentTarget.textContent=mute?'Sound off':'Sound on';e.currentTarget.setAttribute('aria-pressed',mute);e.currentTarget.blur()};
if(matchMedia('(pointer:coarse)').matches){$('hm').textContent='by dragging a finger anywhere.';$('hs').textContent='by lifting your finger as the ring closes.';$('hd').textContent='by flicking down as you lift.';$('hl2').textContent='by flicking up.'}
if(far){$('tx').textContent='You left off at '+RIVALS[far].n+'. '+RIVALS[far].t;$('go').textContent='Play '+RIVALS[far].n}
bests();
/* ---------- challenge links, updates ---------- */
const LINK=location.protocol==='https:'&&!/claude/.test(location.hostname)?location.origin+location.pathname:'https://claude.ai/artifact/7F9hrv8XrMV8kAsVEvuBKE';
try{$('nm').value=localStorage.getItem('dl-name')||''}catch(e){}
$('nm').oninput=e=>{try{localStorage.setItem('dl-name',e.target.value)}catch(_){}$('url').hidden=true;$('cp').textContent='Copy challenge link'};
$('cp').onclick=async()=>{const who=$('nm').value.normalize('NFD').toLowerCase().replace(/[^a-z]/g,'').slice(0,12)||'afriend',u=LINK+'#beat-'+who+'-'+held;$('url').textContent=u;$('url').hidden=false;try{await navigator.clipboard.writeText(u);$('cp').textContent='Copied'}catch(e){$('cp').textContent='Copy it below'}};
function readDare(){const m=/^#beat-([a-z]{1,12})-(\d{1,3})$/.exec(location.hash);dare=m?{who:m[1]==='afriend'?'A friend':m[1][0].toUpperCase()+m[1].slice(1),n:+m[2]}:null;$('dare').hidden=!dare;if(dare)$('dare').textContent=dare.who+' held the court for '+dare.n+'. Play king of the court and beat it.'}
readDare();addEventListener('hashchange',readDare);$('chal').hidden=!held;$('cn').textContent=held;S.lv=far;
let resume=false;const hot=window.claude?.hot;
hot?.snapshot?.(()=>S.mode==='menu'?{}:{king:S.king,n:S.n,lv:S.lv,you:S.next==='feed'?S.you:0,them:S.next==='feed'?S.them:0});
hot?.ready?.(d=>{if(!d||d.lv===undefined||!RIVALS[d.lv]||S.mode!=='menu')return;Object.assign(S,{king:!!d.king,n:d.n|0,lv:d.lv,you:d.you|0,them:d.them|0,to:d.king?3:4});resume=true;card('The game just got an update','Your match against '+RIVALS[S.lv].n+' is right where you left it, '+S.you+' to '+S.them+'.','Keep playing',S.king,S.king?'Play the locals':'King of the court')});
let last=0,acc=0;function frame(t){acc+=Math.min((t-last)/1000||0,.05);last=t;while(acc>=1/120){step(1/120);acc-=1/120}draw();requestAnimationFrame(frame)}
addEventListener('resize',size);size();document.fonts?.load('40px Shrikhand').then(size,()=>{});requestAnimationFrame(frame);
/* ---------- keeping the sound alive on phones ---------- */
// Phones only hand sound back when a finger lifts, and they take it away after a lock, a call or an app switch. Sometimes it comes
// back claiming to run with its clock stopped, so if the clock has not moved since the last tap, start a fresh one.
let seen=null;function revive(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
  if(!ac)return;const now=performance.now();if(seen&&seen.ac===ac&&now-seen.t<400)return;
  if(seen&&seen.ac===ac&&ac.currentTime===seen.c){const old=ac;ac=null;try{old.close()}catch(_){}}
  wake();if(!ac)return;const s=ac.createBufferSource();s.buffer=ac.createBuffer(1,1,22050);s.connect(ac.destination);s.start();seen={ac,t:now,c:ac.currentTime}}
for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,revive,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{seen=null;if(!document.hidden&&ac)wake()});
$('mute').addEventListener('click',()=>{if(!mute){wake();warm();strike('clean',.6)}});
