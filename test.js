/* ---------- test mode: add #test to the end of the link ---------- */
// Lets you jump to any round of king of the court. Everything still works, but it all happens on a scratch copy: nothing is saved
// on the device and nothing is sent to the leaderboard. It has to load first, before anything reads what is saved.
const TEST=/^#test\b/.test(location.hash);
addEventListener('hashchange',()=>{if(TEST!==/^#test\b/.test(location.hash))location.reload()});
if(TEST){
  const pad={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);pad[k]=localStorage.getItem(k)}}catch(e){}delete pad['dl-tips'];
  Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>k in pad?pad[k]:null,setItem:(k,v)=>{pad[k]=String(v)},removeItem:k=>{delete pad[k]},key:i=>Object.keys(pad)[i]??null,get length(){return Object.keys(pad).length}}});
  const real=window.fetch;window.fetch=(u,o)=>o&&/post/i.test(o.method||'')?Promise.reject(new Error('Test runs are never posted')):real(u,o);
  addEventListener('DOMContentLoaded',()=>{
    document.head.insertAdjacentHTML('beforeend','<style>#chal{display:none!important}#tm{background:#f1e0ba;border-radius:14px;padding:12px;margin:0 0 14px}#tm b{display:block;margin-bottom:8px}#tm div{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 12px;align-items:center;margin-bottom:10px}#tm input,#tm select{font:500 16px Outfit,system-ui,sans-serif;min-height:42px;width:100%;padding:0 10px;border:2px solid #d9c294;border-radius:10px;background:#fff;color:var(--ink);user-select:text;-webkit-user-select:text}#tm button{min-height:44px;font-size:16px;padding:0 18px;margin-right:8px}#card:not([hidden])~#tag{display:none}#tm button{margin-bottom:6px}#tag{position:fixed;left:12px;top:14px;background:var(--ink);color:#fff;border-radius:99px;padding:6px 12px;font-weight:700;font-size:14px;pointer-events:none}</style>');
    document.body.insertAdjacentHTML('beforeend','<div id="tag">Test, not saved</div>');
    $('home').insertAdjacentHTML('afterbegin','<div id="tm"><b>Test mode. Nothing here is saved or posted.</b><div><label for="tr">Round</label><input id="tr" type="number" inputmode="numeric" min="1" max="300" value="20"><label for="tc">Challenger</label><select id="tc"><option value="">Whoever comes up</option></select>'+(window.forecast?'<label for="tw">Weather</label><select id="tw"><option value="">Whatever comes up</option><option value="none">Clear</option><option value="wind">Wind</option><option value="dust">Dust storm</option></select>':'')+'<label for="ts">Second serves</label><select id="ts"><option>0</option><option>1</option><option>2</option><option>3</option></select></div><button id="tg">Play this round</button><button id="tx2" class="lite">Leave test mode</button></div>');
    RIVALS.forEach((r,i)=>$('tc').append(new Option(r.n,i)));
    $('tm').addEventListener('keydown',e=>e.stopPropagation());
    $('tg').onclick=()=>{wake();document.activeElement.blur();const who=$('tc').value,sky=$('tw')?.value;store('dl-king',null);begin(true);S.n=clamp(Math.round(+$('tr').value)||1,1,300)-1;S.saves=+$('ts').value;S.lv=pick();if(who!=='')S.lv=+who;if(sky)S.wx=forecast(S.n,S.lv,sky);start()};
    $('tx2').onclick=()=>{location.href=location.pathname+location.search}})}
