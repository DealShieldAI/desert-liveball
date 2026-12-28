/* ---------- taking a break from king of the court ---------- */
document.head.insertAdjacentHTML('beforeend','<style>#kp{pointer-events:auto;font-size:15px;min-height:44px;padding:0 14px;background:var(--cream);color:var(--ink);white-space:nowrap}#kp[aria-pressed=true]{background:var(--ink);color:#fff}</style>');
$('mute').insertAdjacentHTML('beforebegin','<button id="kp" aria-pressed="false" hidden>Pause</button>');
// The run is saved after every point, so closing the page never loses it. While a rally is on, the save is marked live: if the page
// closes then, that point counts as lost when you come back. So quitting never undoes a loss, not even at match point.
let resting=false,asleep=false;
const saved=()=>{const r=store('dl-king');return r&&RIVALS[r.lv]&&r.n>=0&&r.you<4&&r.them<4?{...r,quit:!!r.live,them:r.them+(r.live?1:0)}:null};
// A one-time rematch for Michael: round 99 against the tarantula, from 0-0, with the two second serves that bug cost him. A bug let the tarantula recover too early and ended his run at 98.
// It only works on a phone whose own best is exactly 98, and only once. Safe to delete after he has used it.
let rematch=false;if(location.hash==='#rematch'){if(held===98&&!store('dl-rematch')){store('dl-king',{n:98,lv:RIVALS.findIndex(r=>r.k==='tar'),you:0,them:0,wx:null,saves:2,spent2:helped?1:0,live:false});store('dl-rematch',1);rematch=true}history.replaceState(null,'',location.pathname)}
const run=()=>{const r=saved();return r&&(r.them<3||r.saves>0)?r:null};
// Only one tab can hold the run. If you pick it up in a second one, the first lets go.
const RUNTAB=Math.random().toString(36).slice(2);let holding=false;
function keepRun(live){if(holding&&store('dl-king')?.own!==RUNTAB)return letGo();
  store('dl-king',{n:S.n,lv:S.lv,you:S.you,them:S.them,wx:S.wx,saves:S.saves,spent2:S.spent2,live,own:RUNTAB});holding=store('dl-king')?.own===RUNTAB;return true}
function letGo(){holding=false;rest(false);leave();$('kp').hidden=true;card('Your run moved','You opened the game somewhere else on this device, so your run carries on there.','King of the court',true,'Play the locals');return false}
addEventListener('storage',e=>{if(e.key==='dl-king'&&holding&&S.king&&!S.match&&S.mode!=='menu'&&store('dl-king')?.own!==RUNTAB)letGo()});
const rest=on=>{resting=on;$('kp').textContent=on?'After this point':'Pause';$('kp').setAttribute('aria-pressed',on)};
function takeBreak(){const n=S.n,r=RIVALS[S.lv].n;if(!keepRun(false))return;rest(false);leave();$('kp').hidden=true;
  card('Take a breather',(n?'You have held the court against '+n+(n===1?' challenger':' challengers')+'. ':'')+(S.you||S.them?'You are at '+S.you+' to '+S.them+' with '+r+'. ':r+' is up next. ')+(S.saves?'You have '+S.saves+' second serve'+(S.saves>1?'s':'')+' saved. ':'')+'Your run will be here when you come back, even if you close the game.','Keep your run going',true,'Play the locals')}
$('kp').onclick=e=>{e.currentTarget.blur();if(S.match||!S.king)return;if(S.mode==='ready')return takeBreak();if(S.mode!=='menu')rest(!resting)};
{const begin1=begin,start1=start,feed1=feed,over1=over,point1=point,hud1=hud,card1=card,board1=board2;
  begin=function(k){const r=k===true&&run();holding=false;rest(false);S.saves=S.spent2=0;begin1(k);if(!r)return;Object.assign(S,{n:r.n,lv:r.lv,you:r.you,them:r.them,wx:r.wx||null,saves:clamp(r.saves|0,0,3),spent2:r.spent2|0});
    // Closed right after the last point of a round? Finish that round first.
    r.you>2?over(true):r.them>2?over(false):start(true)};
  start=function(keep){start1(keep);if(!S.king||S.match)return;keepRun(false)&&resting&&takeBreak()};
  feed=function(){if(!S.king||S.match)return feed1();if(resting)return takeBreak();feed1();if(S.mode==='play')keepRun(true)};
  // A round won counts toward your best right away, in case the page closes before the next one starts.
  point=function(won,why){point1(won,why);if(!S.king||S.match||S.mode!=='point')return;const n=S.n+1;if(S.you>2&&(n>held||n===held&&helped&&!S.spent2)){held=n;helped=S.spent2>0;save()}keepRun(false)};
  over=function(won){if(!won){rest(false);if(S.king&&!S.match){holding=false;store('dl-king',null)}}over1(won)};
  hud=function(){hud1();$('kp').hidden=!S.king||!!S.match};
  board2=function(){board1();$('kp').hidden=!S.king||!!S.match};
  const label=()=>{const r=run();for(const k of['go','kg'])if(r&&$(k).textContent==='King of the court')$(k).textContent='Keep your run going'+(r.n+(r.you>2)?', '+(r.n+(r.you>2))+' held':'')};
  card=function(...a){nap(false);card1(...a);label()};label();
  // Say so when closing the page cost something.
  addEventListener('DOMContentLoaded',()=>{if(rematch){$('tx').textContent='Round 99 again, from 0 to 0. This time the tarantula plays fair.';return}const r=saved();if(!r||S.mode!=='menu'||!r.quit&&r.them<3)return;const who=RIVALS[r.lv].n,n=r.n+(r.n===1?' challenger':' challengers');
    $('tx').textContent=(r.quit?'The page closed during a rally, so you lost that point. ':who+' won that round. ')+(r.them<3?'You are at '+r.you+' to '+r.them+' with '+who+'.':r.saves?'Your second serve gives you another try.':'Your run ended. You held the court against '+n+'.')})}
/* ---------- looking away: locking the phone or switching apps costs nothing ---------- */
// The game holds still until you are back and ready, even in the middle of a rally.
document.head.insertAdjacentHTML('beforeend','<style>#nap{position:fixed;inset:0;display:grid;place-items:center;padding:16px;cursor:pointer;touch-action:manipulation}#nap div{background:var(--cream);border-radius:24px;padding:18px 20px 20px;text-align:center;box-shadow:0 8px 0 var(--ink)}#nap b{display:block;font:400 26px/1.1 Shrikhand,Georgia,serif;color:var(--teal);margin-bottom:12px}</style>');
cv.insertAdjacentHTML('afterend','<div id="nap" role="dialog" aria-labelledby="np" hidden><div><b id="np">Welcome back</b><button id="ng"></button></div></div>');
let napT=0;function nap(on){clearTimeout(napT);asleep=on;$('nap').hidden=!on}
{const doze=()=>{if(asleep===true||!S.king||S.match||S.mode==='menu'||tipUp)return;$('ng').textContent=touch?'Tap to keep playing':'Click or press space';for(const k in keys)keys[k]=false;drag=null;blowing(0);nap(true)};
  // A short beat after the tap, so you can find the ball again.
  const rouse=()=>{if(asleep!==true)return;document.activeElement?.blur?.();wake();nap(false);asleep='soon';napT=setTimeout(()=>nap(false),800)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)doze()});addEventListener('blur',doze);
  $('nap').onclick=rouse;addEventListener('keydown',e=>{if(asleep!==true||e.target===$('kp')||e.target===$('mute'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)rouse()}},true);
  const step1=step;step=h=>{if(!asleep)step1(h)};const swing1=swing;swing=k=>{if(!asleep)swing1(k)}}
