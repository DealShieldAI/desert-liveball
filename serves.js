/* ---------- second serves: extra lives in king of the court ---------- */
// One for every 20 rounds held, 3 at most. Lose with one in hand and you replay the same round, same challenger, same weather, from 0-0.
const EVERY=20,MOST=3;let joy=-9;
{const queue=(...list)=>{const rest=[BD.cur,...BD.q].filter(Boolean);for(const e of list)S.wait+=e.s;BD.cur=Object.assign(list[0],{t0:S.t,n0:now()});BD.q=[...list.slice(1),...rest]};
  const over1=over;over=function(won){if(!S.king||S.match)return over1(won);
    if(!won&&S.saves){S.saves--;S.spent2++;forget(RIVALS[S.lv].k);start();
      // You already know where you are, so skip the place name the second time.
      if(S.mode==='ready'){const here=[BD.cur,...BD.q].filter(Boolean);if(S.n&&S.n%10===0){S.wait-=2.1;BD.cur=null;BD.q=here.filter(e=>e.sub||e.wx)}queue({t:'Second serve!',sub:'Round '+(S.n+1)+' again',theme:'big',s:2.2});$('say').textContent='Second serve. Round '+(S.n+1)+' again.';chime([392,523,659])}return}
    const earn=won&&(S.n+1)%EVERY===0&&S.saves<MOST;if(earn){S.saves++;joy=now()}
    over1(won);
    if(earn&&S.mode==='ready'){queue({t:'Extra life!',sub:'1 second serve',theme:'win',s:2.4});$('say').textContent='You earned a second serve';crowd(.2);setTimeout(()=>chime([523,659,784,1047]),350)}};
  const hud1=hud;hud=function(){hud1();if(S.king&&!S.match)$('sh').textContent+=S.saves?', '+S.saves+' second serve'+(S.saves>1?'s':'')+' saved':''};
  // The little tennis balls tucked against the scoreboard. A new one pops in.
  const board1=board;board=function(){board1();if(!S.king||S.match||!S.saves||S.mode==='menu'||S.mode==='replay')return;const{x,y,w,h}=boardAt(),r=w*.036;
    for(let i=0;i<S.saves;i++){const X=x+w+w*.085,Y=y+h-r*1.1-i*r*2.5,u=now()-joy,k=i===S.saves-1&&u<1.2&&!calm?1+Math.sin(Math.min(1,u/1.2)*Math.PI)*1.1:1;
      oval(cx,X,Y,r*k*1.16,r*k*1.16,'#17323a');oval(cx,X,Y,r*k,r*k,'#e3f23c');cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,r*k*.2);for(const p of[-1,1]){cx.beginPath();cx.arc(X+p*r*k*1.25,Y,r*k*.85,p>0?Math.PI*.72:-Math.PI*.28,p>0?Math.PI*1.28:Math.PI*.28);cx.stroke()}}}}
