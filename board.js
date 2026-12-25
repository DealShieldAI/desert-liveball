/* ---------- leaderboard ---------- */
{
  document.head.insertAdjacentHTML('beforeend','<style>#lb ol{list-style:none;margin:0 0 14px;padding:0}#lb li{display:grid;grid-template-columns:20px 44px minmax(0,1fr) auto auto;gap:10px;align-items:center;padding:4px 10px;border-radius:10px;font-size:17px}#lb li:nth-child(odd){background:#f6e6c3}#lb li.me{background:var(--teal);color:#fff}#lb li b{font-size:20px;font-variant-numeric:tabular-nums}#lb li small{font-size:14px}#lb li em{display:block;font:700 13px/1.2 Outfit,system-ui,sans-serif;color:var(--teal)}#lb li.me em{color:var(--ball)}#lb p{min-height:1.5em}#post:disabled{background:#dfe8cf;box-shadow:none;cursor:default}</style>');
  $('lk').insertAdjacentHTML('afterend','<button id="lbb" class="lite">Leaderboard</button>');
  $('cp').insertAdjacentHTML('beforebegin','<button id="post" class="lite">Post my score</button>');
  $('look').insertAdjacentHTML('afterend','<div id="lb" hidden><h1>Longest reigns</h1><p id="lbm"></p><ol id="lbl"></ol><button id="lbx">Done</button></div>');
  document.querySelector('#chal label').firstChild.textContent='Your best is ';document.querySelector('#chal label').lastChild.textContent='. Post it or dare a friend:';
  let id='';try{id=localStorage.getItem('dl-player')||'';if(!id){id=crypto.randomUUID();localStorage.setItem('dl-player',id)}}catch(e){id=crypto.randomUUID()}
  const show=on=>{$('lb').hidden=!on;$('home').hidden=on;$('card').scrollTop=0;(on?$('lbx'):$('go')).focus({preventScroll:true})};
  const fill=(d,msg)=>{$('lbm').textContent=msg||(d.top.length?'Challengers beaten in a row, then longest rally. A Perfect run used no second serves.':'Nobody is on the board yet. Be the first.');
    $('lbl').replaceChildren(...d.top.map((r,i)=>{const li=document.createElement('li');if(r.me)li.className='me';for(const[t,x]of[['span',i+1],['span',r.name],['b',r.held],['small','rally '+r.rally]]){const e=document.createElement(t);e.textContent=x;li.append(e)}if(r.perfect){const e=document.createElement('em');e.textContent='Perfect run';li.children[1].append(e)}li.children[0].after(portrait(decode(r.look),44));return li}))};
  const call=async o=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);try{const r=await fetch('/api/scores',{...o,signal:c.signal});if(!r.ok)throw r.status;return await r.json()}finally{clearTimeout(t)}};
  const sorry='The leaderboard isn\u2019t answering right now. Try again in a minute.';
  $('lbb').onclick=async()=>{show(true);$('lbl').replaceChildren();$('lbm').textContent='Loading\u2026';try{fill(await call())}catch(e){$('lbm').textContent=sorry}};
  $('lbx').onclick=()=>show(false);
  // Remembers what is already on the board, so the button only asks when there is something new.
  const key=()=>held+'/'+best+'/'+$('nm').value.trim().toLowerCase()+(helped?'/2':'');
  const sync=()=>{let p='';try{p=localStorage.getItem('dl-posted')||''}catch(e){}const on=held>0&&p===key();$('post').disabled=on;$('post').textContent=on?'On the leaderboard':'Post my score'};
  const send=async auto=>{const k=key();$('post').disabled=true;$('post').textContent=auto?'Saving\u2026':'Posting\u2026';
    try{const d=await call({method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:$('nm').value,held,rally:best,player:id,look:code(),helped})});try{localStorage.setItem('dl-posted',k);localStorage.setItem('dl-face',code())}catch(_){}sync();
      if(auto){if(d.place&&!$('card').hidden)$('best').textContent+='. Number '+d.place+' on the leaderboard'}else{show(true);fill(d,d.place?'You are number '+d.place+' of '+d.players+'. New bests are saved for you from now on.':'')}}
    catch(e){$('post').textContent=e===400?'Letters and numbers only':'Try again';$('post').disabled=false}};
  $('post').onclick=()=>{if($('nm').value.trim())send(false);else{$('nm').focus();$('nm').placeholder='Name first'}};
  // After the first post, new bests go up by themselves under the same name.
  const auto=()=>{let p='';try{p=localStorage.getItem('dl-posted')||''}catch(e){}const[h,r,n,u]=p.split('/');if(n&&n===$('nm').value.trim().toLowerCase()&&(held>+h||held===+h&&(best>+r||u&&!helped)))send(true)};
  $('nm').addEventListener('input',sync);
  const old=card;card=function(...a){old(...a);sync();auto()};
  // Change your player and the face on the board changes too.
  const reface=async()=>{let p='',f='';try{p=localStorage.getItem('dl-posted')||'';f=localStorage.getItem('dl-face')||''}catch(e){}const[h,r,n]=p.split('/'),c=code();if(!n||f===c||n!==$('nm').value.trim().toLowerCase())return;
    try{await call({method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:$('nm').value,held:+h,rally:+r,player:id,look:c})});localStorage.setItem('dl-face',c)}catch(e){}};
  addEventListener('dl-look',reface);
  sync();auto();reface();
}
