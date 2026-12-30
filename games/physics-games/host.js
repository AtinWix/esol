/* What the phones see in the physics games. */
{const $=i=>document.getElementById(i),P=SG.phones=Phones,cur=()=>SG.G?.cur;
P.see=()=>{const g=cur(),s=g?.s;if($('de').open)return{k:'end',t:$('deh').textContent,s:$('dep').textContent};if($('play').hidden||$('dl').open||!s?.duel||SG.G.wait)return{k:'wait'};
  const ph=s.ph||(s.mode==='aim'?'play':s.mode),T=$('task').cloneNode(true);T.querySelectorAll('small').forEach(e=>e.remove());const t=T.textContent;
  if(ph==='buzz')return{k:'buzz',w:[0,1].map(w=>g.waits?.(w)||0)};
  if(ph==='both')return{k:'two',ids:s.pids||['',''],names:s.pilot,b:[{l:'Hold for heat',g:1,h:1,d:0}],t:s.w.clue};
  if(ph!=='answer'&&ph!=='play')return{k:'wait'};
  if(ph==='play')g.pilot?.();const b=P.buttons();return b.length?{k:'ctl',w:s.who,id:s.pid||'',n:s.name||'',b,t,ans:ph==='answer'?1:0}:{k:'wait'}};
P.buzz=p=>cur()?.buzz?.(p.w,{id:p.id,n:p.n});
/* after a wrong answer, anyone in the other team can choose. The student who does so also gets the controls */
P.take=p=>{const s=cur()?.s;if(s&&(s.ph||s.mode)==='answer'&&!s.pid){s.pid=p.id;s.name=p.n}}}
