/* PHONES. The class computer is the host. Each phone shows a big button, the answers, or the same controls that are on the board.
   view() says what every phone must show now; it is sent when it changes. If a team has no phone connected, P.live is false and the
   games take turns instead. The page gives us: P.see() -> the state of the game. */
window.Phones=(()=>{
const $=i=>document.getElementById(i),TEAM=['Red','Blue'],COL=['#d62f35','#2f6fd6'],AWAY=16000;
const P={on:false,link:null,code:'',ps:new Map(),no:new Set(),lob:null,sent:'',at:0,n:Date.now(),see:()=>({k:'wait'}),buzz(){},held:new Map(),cur:null,lag:0};
const here=w=>[...P.ps.values()].filter(p=>p.w===w&&Date.now()-p.seen<AWAY);
Object.defineProperty(P,'live',{get:()=>!!(P.on&&P.link?.up&&here(0).length&&here(1).length)});
P.count=()=>here(0).length+here(1).length;P.here=here;
/* whose turn is it to use the controls? The student in that team who has waited longest */
P.pilot=w=>{const p=here(w).sort((a,b)=>a.used-b.used)[0];if(p)p.used=++P.n;return p||null};
const clean=t=>String(t||'').replace(/[<>&"'`\\]/g,'').trim().slice(0,14);
function controls(){return P.controls?P.controls():[...$('ctrl').querySelectorAll('button:not(.long),input,.spin')]}
const label=b=>b.classList.contains('spin')?'spin':b.tagName==='INPUT'?'range':b.querySelector('kbd,small')?b.lastChild.textContent:b.textContent;
P.buttons=()=>controls().map(b=>label(b)==='spin'?{l:'spin'}:b.tagName==='INPUT'?{l:'range',r:[+b.min,+b.max],d:+b.disabled}:{l:label(b),g:+/\bgo\b/.test(b.className),h:+!!b.dataset.hold,d:+b.disabled});
function view(){if(P.lob)return{k:'lobby'};if(!P.on)return{k:'wait'};return P.see()||{k:'wait'}}
function tick(force){if(!P.link)return;const v=view();P.cur=v;const j=JSON.stringify(v),now=Date.now();if(force||j!==P.sent||now-P.at>3500){P.sent=j;P.at=now;P.link.send({n:++P.n,v,who:P.lob?[0,1].map(w=>here(w).length):undefined,team:Object.fromEntries([...P.ps.values()].map(p=>[p.id,p.w]))})}
  /* a button is let go if the phone that holds it goes quiet */
  for(const[k,h]of P.held)if(now-h.t>1300){P.held.delete(k);up(h.b)}}
const ev=(b,t)=>b.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true})),up=b=>{ev(b,'pointerup');ev(b,'pointerleave')};
function got(m){if(!P.link||P.no.has(m.id)||typeof m.id!=='string')return;let p=P.ps.get(m.id);
  if(m.t==='join'){const w=m.w===0||m.w===1?m.w:here(0).length>here(1).length?1:0;if(!p){if(P.ps.size>70)return;p={id:m.id,w,used:0,n:'',seq:0};P.ps.set(m.id,p)}else if(m.sw)p.w=w;p.n=clean(m.nm)||'Student '+P.ps.size;p.seen=Date.now();p.seq=Math.max(p.seq,m.s);tick(true);draw();return}
  if(!p)return tick(true);p.seen=Date.now();if(m.s<=p.seq)return;p.seq=m.s;if(m.t==='bye'){p.seen=0;draw();return}if(m.t==='k')return;
  const v=P.cur=view();P.lag=Math.min(18,Math.round((m.lag||0)/16.7));
  try{if(m.t==='b'){if(v.k==='buzz')P.buzz(p)}
  else if(m.t==='c'){const mine=v.k==='ctl'?(v.id?v.id===p.id:v.w===p.w):v.k==='two'&&v.ids[p.w]===p.id;const key=p.id+m.l;
    if(m.e==='u'){const h=P.held.get(key);if(h){P.held.delete(key);up(h.b)}return}
    if(!mine)return;const b=controls()[v.k==='two'?p.w:m.i];if(!b||b.disabled||(v.k!=='two'&&label(b)!==m.l))return;
    if(m.e==='v'&&m.l==='spin'){if(Array.isArray(m.v)&&m.v.length===2&&m.v.every(Number.isFinite))b.dispatchEvent(new CustomEvent('spin',{detail:m.v}))}
    else if(m.e==='v'){b.value=m.v;b.dispatchEvent(new Event('input',{bubbles:true}))}
    else if(b.dataset.hold){const h=P.held.get(key);if(h)h.t=Date.now();else{P.held.set(key,{b,t:Date.now()});ev(b,'pointerdown')}}
    else if(m.e==='d'){P.take?.(p);b.click()}}}finally{P.lag=0}
  tick()}
/* THE JOINING SCREEN */
const css=document.createElement('style');css.textContent=`#dph{width:min(1500px,calc(100% - 20px));padding:clamp(14px,2vw,30px);border:3px solid #21182e;border-radius:16px;background:#fff;color:#21182e;max-height:calc(100% - 16px);overflow:auto}#dph::backdrop{background:#21182ecc}
#dph .g{display:grid;grid-template-columns:minmax(200px,34%) minmax(0,1fr);gap:clamp(14px,2.4vw,40px);align-items:start}#dph h2{margin:0 0 .3em;font-size:clamp(28px,3.4vw,58px);line-height:1.05;font-weight:900}#dph p{margin:0 0 .5em;font-size:clamp(17px,1.7vw,30px);line-height:1.25}
#qr svg{width:100%;max-height:58vh;height:auto;display:block}#dph .cd{font-size:clamp(40px,6vw,104px);font-weight:900;letter-spacing:.06em;line-height:1;margin:.05em 0 .2em}#dph .tm{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 14px}#dph .tm>div{border-radius:12px;padding:10px 12px;color:#fff;min-height:clamp(90px,20vh,240px)}#dph .tm b{display:block;font-size:clamp(20px,2vw,36px);font-weight:900;margin-bottom:6px}
#dph .nm{display:inline-flex;align-items:center;background:#fff;color:#21182e;border-radius:8px;margin:0 6px 6px 0;font-weight:700;font-size:clamp(16px,1.5vw,26px);overflow:hidden}#dph .nm button{border:0;border-radius:0;min-height:38px;padding:2px 10px;font-size:inherit;color:inherit;background:none}#dph .nm button+button{border-left:2px solid #d9d4e0;padding:2px 9px}#dph .nm.off{opacity:.45}
#dph .bt{display:flex;flex-wrap:wrap;gap:10px}#dph .bt button{font:700 clamp(18px,1.7vw,30px)/1.1 Overpass,Verdana,Arial,sans-serif;min-height:54px;padding:8px 20px;border:2px solid #21182e;border-radius:8px;background:#fff;color:#21182e;cursor:pointer}#dph .bt button.go{background:#ffd23c}#dph .bt button:disabled{opacity:.45;cursor:default}#dph .st{font-weight:700}#dph .st.bad{color:#a81f26}
@media(max-width:700px){#dph .g{grid-template-columns:1fr}#qr svg{max-height:34vh}}@media(max-height:480px){#dph .tm>div{min-height:60px}}`;document.head.append(css);
const dlg=document.createElement('dialog');dlg.id='dph';dlg.setAttribute('aria-labelledby','dphh');dlg.innerHTML=`<div class="g"><div id="qr"></div><div><h2 id="dphh">Join with your phone</h2><p>Scan the square with your camera. Or go to <b id="purl"></b> and type this code:</p><div class="cd" id="pcode"></div><div class="tm"><div style="background:${COL[0]}"><b>Red team</b><span id="pt0"></span></div><div style="background:${COL[1]}"><b>Blue team</b><span id="pt1"></span></div></div><p class="st" id="pst" role="status"></p><div class="bt"><button class="go" id="pgo">Start</button><button id="pturn">No phones: take turns</button><button id="px">Close</button></div></div></div>`;document.body.append(dlg);
function draw(){for(const w of[0,1]){const e=$('pt'+w);e.textContent='';for(const p of P.ps.values()){if(p.w!==w)continue;const off=Date.now()-p.seen>AWAY,s=document.createElement('span');s.className='nm'+(off?' off':'');const a=document.createElement('button'),x=document.createElement('button');a.textContent=p.n;a.title='Move to the other team';a.onclick=()=>{p.w=1-p.w;tick(true);draw()};x.textContent='×';x.title='Take this name off';x.setAttribute('aria-label','Take '+p.n+' off');x.onclick=()=>{P.ps.delete(p.id);P.no.add(p.id);tick(true);draw()};s.append(a,x);e.append(s)}}
  const a=here(0).length,b=here(1).length,t=$('pst');t.classList.toggle('bad',P.bad&&!P.link?.up);t.textContent=!P.link?.up?(P.bad?'This computer can’t reach the phone service. Take turns instead: you need no phones.':'Connecting…'):a+b===0?'Ready. Waiting for the first phone.':!a||!b?`${a?'The Blue':'The Red'} team needs a phone.`:`${a+b} phones are ready. Click a name to change its team.`;$('pgo').disabled=!(P.link?.up&&a&&b)}
async function open(){if(P.link||P.opening)return;P.opening=true;P.code=String(100000+Math.floor(crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*900000));P.bad=false;setTimeout(()=>{P.bad=true;if(P.lob)draw()},9000);
  try{P.link=await Link.open(P.code,'h',got,()=>{draw();tick(true)})}finally{P.opening=false}
  const u=new URL('../physics-games/phone.html',location.href);u.search='';u.hash=P.code;P.url=u.href;const q=qrcode(0,'M');q.addData(P.url);q.make();$('qr').innerHTML=q.createSvgTag({cellSize:4,margin:8,scalable:true});$('pcode').textContent=P.code.slice(0,3)+' '+P.code.slice(3);$('purl').textContent=Link.LOCAL?u.host+u.pathname:'atinwix.github.io/esol/play';draw()}
/* start(live) begins the game: with phones, or taking turns */
P.lobby=start=>{P.lob=start;if(!dlg.open)dlg.showModal();draw();open().then(()=>tick(true)).catch(e=>{console.error(e);P.bad=true;draw()})};
const go=on=>{const f=P.lob;P.lob=null;P.on=on;dlg.close();f?.(on);tick(true)};
$('pgo').onclick=()=>go(true);$('pturn').onclick=()=>go(false);const no=()=>{P.lob=null;if(dlg.open)dlg.close();tick(true)};$('px').onclick=no;dlg.addEventListener('cancel',e=>{e.preventDefault();no()});
P.stop=()=>{P.on=false;for(const h of P.held.values())up(h.b);P.held.clear()};
setInterval(tick,90);setInterval(()=>{if(P.lob)draw()},1000);addEventListener('pagehide',()=>P.link?.send({n:++P.n,v:{k:'gone'}}));
P.nice=clean;return P})();
