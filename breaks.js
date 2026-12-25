/* ---------- taking a break from king of the court ---------- */
document.head.insertAdjacentHTML('beforeend','<style>#kp{pointer-events:auto;font-size:15px;min-height:44px;padding:0 14px;background:var(--cream);color:var(--ink);white-space:nowrap}#kp[aria-pressed=true]{background:var(--ink);color:#fff}</style>');
$('mute').insertAdjacentHTML('beforebegin','<button id="kp" aria-pressed="false" hidden>Pause</button>');
// A saved run is used up the moment you pick it back up, and a rally always plays out first, so a break never undoes a loss.
let resting=false;const run=()=>{const r=store('dl-king');return r&&RIVALS[r.lv]&&r.n>=0&&r.you<3&&r.them<3?r:null};
const rest=on=>{resting=on;$('kp').textContent=on?'After this point':'Pause';$('kp').setAttribute('aria-pressed',on)};
function takeBreak(){const n=S.n,r=RIVALS[S.lv].n;store('dl-king',{n,lv:S.lv,you:S.you,them:S.them,wx:S.wx,saves:S.saves,spent2:S.spent2});rest(false);leave();$('kp').hidden=true;
  card('Take a breather',(n?'You have held the court against '+n+(n===1?' challenger':' challengers')+'. ':'')+(S.you||S.them?'You are at '+S.you+' to '+S.them+' with '+r+'. ':r+' is up next. ')+(S.saves?'You have '+S.saves+' second serve'+(S.saves>1?'s':'')+' saved. ':'')+'Your run will be here when you come back, even if you close the game.','Keep your run going',true,'Play the locals')}
$('kp').onclick=e=>{e.currentTarget.blur();if(S.match||!S.king)return;if(S.mode==='ready')return takeBreak();if(S.mode!=='menu')rest(!resting)};
{const begin1=begin,start1=start,feed1=feed,over1=over,hud1=hud,card1=card,board1=board2;
  begin=function(k){const r=k===true&&run();if(k===true)store('dl-king',null);rest(false);S.saves=S.spent2=0;begin1(k);if(!r)return;Object.assign(S,{n:r.n,lv:r.lv,you:r.you,them:r.them,wx:r.wx||null,saves:clamp(r.saves|0,0,3),spent2:r.spent2|0});start(true)};
  start=function(keep){start1(keep);if(resting&&S.king&&!S.match)takeBreak()};
  feed=function(){resting&&S.king&&!S.match?takeBreak():feed1()};
  over=function(won){if(!won)rest(false);over1(won)};
  hud=function(){hud1();$('kp').hidden=!S.king||!!S.match};
  board2=function(){board1();$('kp').hidden=!S.king||!!S.match};
  const label=()=>{const r=run();for(const k of['go','kg'])if(r&&$(k).textContent==='King of the court')$(k).textContent='Keep your run going'+(r.n?', '+r.n+' held':'')};
  card=function(...a){card1(...a);label()};label();}
