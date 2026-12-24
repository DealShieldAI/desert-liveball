/* ---------- tips in king of the court ---------- */
// One short line, 8 words at most, before the first serve and never during a rally. Play waits until you tap.
// You see a tip the first time you face someone, and again only after you have lost to them.
const touch=matchMedia('(pointer:coarse)').matches;
const TIPS={
 jav:touch?'He rushes the net. Flick up to lob!':'He rushes the net. Press W to lob!',
 rat:'The ball curves after it bounces.',
 owl:'The ball goes dark. Remember the ring!',
 sco:'Tail glowing? A fast one is coming!',
 tar:touch?'Flick down to drop, then go around!':'Press S to drop, then go around!',
 krat:'He jumps early. Hit the other way!',
 quail:'Hit at her chicks, then the gap!',
 chuck:'Rally until he deflates, then attack!',
 raven:'He expects your usual side. Switch!',
 vult:'He starts slow. Win the point early!',
 fox:'The ring can lie. Trust the ball.',
 bob:'He pounces on soft shots. Hit clean!',
 liz:'Hit away from the bump in the sand.',
 lion:'Each point he copies another animal!'};
let told=false,tipUp=null,forget;
{document.head.insertAdjacentHTML('beforeend','<style>#tip{position:fixed;inset:0;display:grid;place-items:center;padding:16px;cursor:pointer;touch-action:manipulation}#tip div{background:var(--cream);border-radius:24px;padding:18px 16px 20px;text-align:center;box-shadow:0 8px 0 var(--ink);max-width:100%}#tip b{display:block;font:400 26px/1.1 Shrikhand,Georgia,serif;color:var(--teal)}#tip p{margin:6px 0 14px;font-weight:700;font-size:clamp(14px,4.4vw,24px);line-height:1.3;white-space:nowrap}</style>');
  // It sits under the Pause and Sound buttons, so both still work.
  cv.insertAdjacentHTML('afterend','<div id="tip" role="dialog" aria-labelledby="tn" aria-describedby="tt" hidden><div><b id="tn"></b><p id="tt"></p><button id="tc2">Tap to continue</button></div></div>');
  if(!touch)$('tc2').textContent='Click or press space';
  let seen=store('dl-tips')||'';const has=k=>seen.includes(' '+k+' '),keep=()=>store('dl-tips',seen);
  const next=()=>{const r=RIVALS[S.lv],w=wx();if(TIPS[r.k]&&!has(r.k))return[r.k,r.n,TIPS[r.k]];if(!w||has(w.k))return null;
    return w.k==='wind'?['wind','Wind','Shots drift '+(w.dir>0?'right':'left')+'. Aim a little '+(w.dir>0?'left.':'right.')]:['dust',grit()==='SNOW'?'Snow storm':'Dust storm','Ball disappears? Trust the ring!']};
  let at=0;const hide=()=>{tipUp=null;$('tip').hidden=true};
  const go=()=>{if(!tipUp||performance.now()-at<350)return;seen+=' '+tipUp+' ';keep();hide();document.activeElement?.blur?.();wake();S.wait=.5};
  $('tip').onclick=go;addEventListener('keydown',e=>{if(!tipUp||e.target===$('kp')||e.target===$('mute'))return;if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)go()}},true);
  // The serve only happens once every tip has been read. The mountain lion also says who he is copying before each point.
  const feed1=feed;feed=function(){if(S.king&&!S.match&&!resting){const t=next();
      if(t){tipUp=t[0];at=performance.now();$('tn').textContent=t[1];$('tt').textContent=t[2];$('say').classList.remove('on');$('tip').hidden=false;S.mode='ready';S.next='feed';S.wait=1e9;return}
      if(RIVALS[S.lv].k==='lion'&&!told){told=true;S.mode='ready';S.next='feed';S.wait=1.7;S.ball=null;say('He plays like '+STYLES[(S.you+S.them+S.n)%5][1]+'!',1.6);return}}
    told=false;feed1()};
  // Lose to someone and their tip comes back the next time you meet.
  forget=k=>{seen=seen.split(' '+k+' ').join(' ');keep()};
  const over1=over;over=function(won){if(S.king&&!S.match&&!won)forget(RIVALS[S.lv].k);over1(won)};
  const start1=start;start=function(keep){told=false;hide();start1(keep)};
  const leave1=leave;leave=function(){hide();leave1()}}
