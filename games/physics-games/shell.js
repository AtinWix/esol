/* Shared by all six games: menu, levels, controls, scoring, sound and drawing helpers.
   A game is an object: {id,name,blurb,bg,how:[],desc:{E1..L2},start(lv),step(),draw(c), down/move/up(x,y), key(k,isDown)}
   The world is always 1200 x 640; the shell scales it to the screen. step() runs 60 times a second. */
window.SG=(()=>{
const ICON={on:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5q3 3.500 7M18.500 5.500q5.500 6.500 0 13" fill="none" stroke="currentColor" stroke-width="2"/></svg>'.replace('3.500 7M18.500 5.500','3.5 0 7M18.5 5.5').replace('5.500 6.500','5.5 6.5'),off:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.4"/></svg>'};
const $=i=>document.getElementById(i),LEVELS=[['E1','Entry 1'],['E2','Entry 2'],['E3','Entry 3'],['L1','Level 1'],['L2','Level 2']];
const games=[];let G=null,lv='E1',on=false,quiet=false,misses=[],W=0,H=0,sc=1,ox=0,oy=0,keys=null;
const mem={get(){try{return JSON.parse(localStorage.getItem('esolPhysics')||'{}')}catch{return{}}},set(v){try{localStorage.setItem('esolPhysics',JSON.stringify(v))}catch{}}};
const total=()=>Object.values(sv.stars).reduce((a,b)=>a+b,0);
const sv=mem.get();sv.stars=sv.stars||{};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lvi=()=>LEVELS.findIndex(l=>l[0]===lv);
/* sound */
let ac=null;
function tone(f,d=.12,type='triangle',v=.12,at=0,to){if(sv.mute||quiet)return;try{ac=ac||new AudioContext();const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch{}}
function noise(d,v,fr){if(sv.mute||quiet)return;try{ac=ac||new AudioContext();const n=ac.sampleRate*d,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=fr;g.gain.value=v;s.connect(f).connect(g).connect(ac.destination);s.start()}catch{}}
const snd={tap:()=>tone(500,.06),good:()=>{tone(660,.1);tone(880,.16,'triangle',.12,.08)},bad:()=>tone(170,.28,'sawtooth',.07,0,90),thud:()=>noise(.16,.4,500),crash:()=>noise(.4,.5,2200),splash:()=>noise(.6,.35,900),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.13,i*.12))};
/* interface */
let tt,tips={};
const ui={
  task(h){if(!quiet)$('task').innerHTML=h},
  lives(n,max,sym='●'){if(!quiet){$('life').textContent=sym.repeat(Math.max(0,n))+'○'.repeat(Math.max(0,max-n));$('life').setAttribute('aria-label',n+' chances left')}},
  /* the score of two teams, always in view */
  score(a,b,t=''){if(quiet)return;$('life').removeAttribute('aria-label');$('life').innerHTML=`<span class="sc t0">Red ${a}</span><span class="sc t1">Blue ${b}</span>`;$('prog').textContent=t},
  prog(t){if(!quiet)$('prog').textContent=t},
  say(t,kind='',ms=2600){if(quiet)return;const e=$('say');e.textContent=t;e.className=kind+(G?.sayTop?' top':'');e.hidden=false;clearTimeout(tt);if(ms)tt=setTimeout(()=>e.hidden=true,ms)},
  /* the words of the game: a large panel of real text. It fits itself to the space (see layout).
     dock: 'left' (beside the picture), 'top' (above it), 'over' (on the top of the picture), 'under' (on the bottom of it) */
  board(h,o={}){if(quiet)return;const e=$('board');bd={dock:'over',share:.34,max:64,...o};e.hidden=!h;if(h!==bh){e.innerHTML=h||'';bh=h}e.className=(o.cls||'');e.style.borderColor=o.col||'';bk='';size()},
  timer(p,col){const e=$('board').querySelector('.tm');if(e&&!quiet){e.style.width=clamp(p,0,1)*100+'%';if(col)e.style.background=col}},
  hush(){if(!quiet)$('say').hidden=true},
  note(t){if(!quiet){keys=null;$('ctrl').innerHTML=`<p>${t}</p>`}},
  /* buttons for a choice; cb gets the option and its button. Number keys work too */
  choose(opts,cb,long){if(quiet)return;$('ctrl').innerHTML='';opts.forEach((o,i)=>{const b=document.createElement('button');b.innerHTML=`<kbd>${i+1}</kbd>`;b.append(o);if(long)b.className='long';b.onclick=()=>{if(!b.disabled)cb(o,b)};$('ctrl').append(b)});keys=[...$('ctrl').children]},
  buttons(list){if(quiet)return[];keys=null;$('ctrl').innerHTML='';return list.map(([t,f,cls,rep])=>{const b=document.createElement('button');b.textContent=t;b.className=cls||'';if(rep||!f)b.dataset.hold=1;if(f&&rep){/* hold the button to go on turning */let h=0;const stop=()=>{clearTimeout(h);h=0},go=n=>{if(!b.isConnected)return stop();f();h=setTimeout(()=>go(45),n)};b.addEventListener('pointerdown',e=>{e.preventDefault();stop();go(320)});for(const e of['pointerup','pointerleave','pointercancel'])b.addEventListener(e,stop);b.onclick=e=>{if(!e.detail)f()}}else if(f)b.onclick=f;$('ctrl').append(b);return b})},
  /* a tip for a new player: shown the first two times they play this game, until they have done it */
  tip(id,t){if(quiet)return;sv.tips=sv.tips||{};const k=G.id+id;if((sv.tips[k]||0)>=2||tips[k])return;tips[k]=1;const e=$('tip');e.textContent=t;e.hidden=false;e.dataset.k=k},
  tipped(id){const e=$('tip'),k=G.id+id;if(quiet||e.hidden||e.dataset.k!==k)return;e.hidden=true;sv.tips[k]=(sv.tips[k]||0)+1;mem.set(sv)},
  miss(t){if(!quiet&&!misses.includes(t))misses.push(t)},
  end(win,stars,title,text){if(quiet)return;on=false;const k=G.id+lv;if(win)sv.stars[k]=Math.max(sv.stars[k]||0,stars);mem.set(sv);win||win===null?snd.win():snd.bad(); /* win = null: a team game, with no stars */
    $('stars').textContent=win?'★'.repeat(stars)+'☆'.repeat(3-stars):'';$('deh').textContent=title;$('dep').textContent=text;
    $('rev').hidden=!misses.length;$('rev').innerHTML='<b>Look at these again:</b><ul></ul>';misses.slice(-6).forEach(m=>{const l=document.createElement('li');l.textContent=m;$('rev').lastChild.append(l)});
    $('up').hidden=!(win&&lvi()<4);$('stars').classList.remove('in');void $('stars').offsetWidth;$('stars').classList.add('in');$('best').hidden=!win;$('best').textContent=win?`You have ${total()} of ${games.length*15} stars.`:'';$('de').showModal()}
};
/* effects shared by every game: bits that fly, words that float up, and a shake of the screen */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let bits=[],pops=[],shk=0;
const fx={burst(x,y,cols=['#ffd23c','#fff','#d62f35'],n=26,v=7){if(calm||quiet)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,q=Math.random()*v;bits.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.45,r:3+Math.random()*6,a:Math.random()*6,w:Math.random()*.4-.2,t:40+Math.random()*35,c:cols[i%cols.length]})}},
  pop(t,x,y,col='#fff',size=34){if(!quiet)pops.push({t,x,y,col,size,k:75})},shake(n=8){if(!calm&&!quiet)shk=Math.max(shk,n)},
  step(){bits=bits.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.28;b.vx*=.985;b.a+=b.w;return--b.t>0});pops=pops.filter(p=>--p.k>0);if(shk>0)shk*=.88;if(shk<.3)shk=0},
  draw(c){for(const b of bits){c.save();c.translate(b.x,b.y);c.rotate(b.a);c.globalAlpha=Math.min(1,b.t/16);c.fillStyle=b.c;c.fillRect(-b.r,-b.r*.6,b.r*2,b.r*1.2);c.restore()}
    for(const p of pops){const z=p.k>65?1.35-(75-p.k)*.035:1;c.globalAlpha=Math.min(1,p.k/18);c.font=`900 ${p.size*z}px Overpass,Verdana,Arial,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineWidth=8;c.lineJoin='round';c.strokeStyle='#21182e';const y=p.y-(75-p.k)*.7;c.strokeText(p.t,p.x,y);c.fillStyle=p.col;c.fillText(p.t,p.x,y)}c.globalAlpha=1},
  clear(){bits=[];pops=[];shk=0}};
/* drawing helpers */
const d={
  rr(c,x,y,w,h,r,f,s,lw=3){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}},
  txt(c,t,x,y,size,col='#21182e',max=1e9,al='center',wt=700){c.font=`${wt} ${size}px Overpass,Verdana,Arial,sans-serif`;const w=c.measureText(t).width;if(w>max)c.font=`${wt} ${size*max/w}px Overpass,Verdana,Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y+size*.06)},
  /* wrapped text; returns the y below the last line. measure=true only counts */
  para(c,t,x,y,w,size,col='#21182e',lh=1.28,al='left',wt=500,measure=false){c.font=`${wt} ${size}px Overpass,Verdana,Arial,sans-serif`;c.textAlign=al;c.textBaseline='top';c.fillStyle=col;let l='';for(const q of t.split(' ')){if(l&&c.measureText(l+' '+q).width>w){if(!measure)c.fillText(l,x,y);y+=size*lh;l=q}else l=l?l+' '+q:q}if(!measure)c.fillText(l,x,y);return y+size*lh},
  sky(c,a,b){const g=c.createLinearGradient(0,-200,0,640);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-2000,-1500,5200,3600)},
  poly(c,p,f,s,lw=3){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}},
  circ(c,x,y,r,f,s,lw=3){c.beginPath();c.arc(x,y,r,0,7);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}},
  line(c,x1,y1,x2,y2,s,w=3){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.stroke()},
  city(c,y,col,sd=3,u=64){c.fillStyle=col;for(let i=-20;i<40;i++){const h=60+((i*i*sd+i*37+400)%130);c.fillRect(i*u,y-h,u*.94,h+400)}},
  body(c,b,f,s){this.poly(c,b.vertices.map(v=>[v.x,v.y]),f,s)}
};
const cv=$('cv'),c=cv.getContext('2d');
/* LAYOUT. Each game names the part of the world that must be visible: view=[left,top,right,bottom]. The words get their share of the
   screen first; the picture fills what is left. */
let bd={},bh='',bk='';
function fit(e,wide,tall,max){/* the largest text that fits */let lo=13,hi=max;e.style.fontSize=hi+'px';const ok=()=>e.offsetHeight<=tall+1&&e.scrollWidth<=e.clientWidth+1;if(ok())return;while(hi-lo>.6){const m=(lo+hi)/2;e.style.fontSize=m+'px';ok()?lo=m:hi=m}e.style.fontSize=lo+'px'}
function layout(){const e=$('board'),st=$('stage').style,tb=$('turn').offsetHeight,f={x:0,y:0,w:W,h:H-tb};let l=0,t=0;if(!e.hidden){const dk=bd.dock==='left'&&(W<760||W<H*1.1)?'top':bd.dock,k=[W|0,H|0,dk,bh].join();
    if(k!==bk){bk=k;e.dataset.dock=dk;const max=Math.min(bd.max,Math.max(20,W*.062));if(dk==='left'){e.style.width=Math.round(W*bd.share)-8+'px';fit(e,0,H-16,max)}else{e.style.width='';fit(e,0,H*(bd.dock==='left'?.46:bd.share),max)}}
    if(dk==='left'){l=e.offsetWidth+10;f.x=l;f.w=W-l}else if(dk==='top'){t=e.offsetHeight+10;f.y=t;f.h=H-t-tb}else if(dk==='over')t=e.offsetHeight+10;else if(dk==='under'&&W<H)f.h-=e.offsetHeight+14}
  const v=(typeof G?.view==='function'?G.view():G?.view)||[0,0,1200,640];sc=Math.min(f.w/(v[2]-v[0]),f.h/(v[3]-v[1]));ox=f.x+(f.w-(v[2]-v[0])*sc)/2-v[0]*sc;oy=f.y+(f.h-(v[3]-v[1])*sc)*(G?.va??1)-v[1]*sc;if(G?.tipAt)t=Math.max(t,oy+G.tipAt*sc);st.setProperty('--sb',tb+14+'px');st.setProperty('--bl',l+'px');st.setProperty('--bt',t+'px')}
document.fonts?.addEventListener?.('loadingdone',()=>{bk='';size()});
function size(){const r=$('stage')?.getBoundingClientRect(),p=Math.min(2,devicePixelRatio||1);if(!r?.width)return;W=r.width;H=r.height;$('turn').hidden=W>H*1.05||W>700;cv.width=W*p;cv.height=H*p;layout()}
const ro=new ResizeObserver(size);ro.observe($('stage'));
/* the observer misses a change that is undone in the same moment (for example "Play again"), so check here too */
function render(){const e=$('stage');if(Math.abs(e.clientHeight-H)>1||Math.abs(e.clientWidth-W)>1)size();const p=cv.width/W;c.setTransform(p*sc,0,0,p*sc,p*ox,p*oy);if(shk)c.translate((Math.random()-.5)*shk,(Math.random()-.5)*shk);G.draw(c);fx.draw(c)}
let last=0,acc=0;
function loop(ms){const dt=Math.min(.05,(ms-last)/1000);last=ms;if(G&&!$('play').hidden){if(on&&!document.querySelector('dialog[open]')){acc+=dt;while(acc>=1/60){acc-=1/60;if(on){G.step();fx.step()}}}render()}requestAnimationFrame(loop)}
/* pointer and keys */
const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left-ox)/sc,(e.clientY-r.top-oy)/sc]};
for(const[ev,fn]of[['pointerdown','down'],['pointermove','move'],['pointerup','up']])cv.addEventListener(ev,e=>{if(!on||!G)return;if(fn==='down')try{cv.setPointerCapture(e.pointerId)}catch{}G[fn]?.(...at(e),e)});
cv.addEventListener('pointercancel',e=>{if(on&&G)(G.cancel||G.up)?.call(G,...at(e),e)});
const NAV=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '];
addEventListener('keydown',e=>{if(!on||document.querySelector('dialog[open]'))return;const b=keys?.['123456'.indexOf(e.key)];if(b&&'123456'.includes(e.key)){b.click();return}if(NAV.includes(e.key)&&!(e.key===' '&&document.activeElement?.tagName==='BUTTON'&&!G.grabSpace)){e.preventDefault()}if(!e.repeat||e.key!==' ')G.key?.(e.key,true)});
addEventListener('keyup',e=>{if(on)G.key?.(e.key,false)});
/* flow */
function start(l){lv=l;sv.lv=l;mem.set(sv);misses=[];tips={};fx.clear();ui.board('');$('play').classList.toggle('side',!!G.side);$('tip').hidden=true;$('say').hidden=true;$('de').close();$('dl').close();$('menu').hidden=true;$('play').hidden=false;$('name').textContent=G.name;$('lvl').textContent=LEVELS[lvi()][1];$('ctrl').innerHTML='';size();on=true;acc=0;document.activeElement?.blur();G.start(l)}
function levels(){on=false;$('dlh').textContent=G.name;$('how').innerHTML=G.how.map(h=>`<li>${h}</li>`).join('');$('pick').innerHTML=LEVELS.map(([l,n])=>{const s=sv.stars[G.id+l]||0;return`<button data-l="${l}"><b>${n}</b><span>${G.desc[l]}</span><small aria-label="${s} of 3 stars">${s?'★'.repeat(s)+'☆'.repeat(3-s):''}</small></button>`}).join('');$('dlx').textContent=$('play').hidden?'Back to the menu':'Close';if(!$('dl').open)$('dl').showModal()}
function menu(){on=false;$('de').close();$('dl').close();$('play').hidden=true;$('menu').hidden=false;cards()}
function cards(){$('cards').querySelectorAll('small').forEach((e,i)=>{const n=LEVELS.reduce((a,[l])=>a+(sv.stars[games[i].id+l]||0),0);e.textContent=n?`${n} of 15 stars`:''});$('tot').textContent=total()?`You have ${total()} of ${games.length*15} stars.`:''}
function boot(){
  $('cards').innerHTML=games.map((g,i)=>`<button data-i="${i}"><canvas width="600" height="320"></canvas><div><b>${g.name}</b><span>${g.blurb}</span><small></small></div></button>`).join('')+'<button data-go="../sentence-bridge/"><img src="sentence-bridge.webp" alt=""><div><b>Sentence Bridge</b><span>Build a bridge from a sentence, then send the lorry over it.</span></div></button>';
  quiet=true;lv='E1';games.forEach((g,i)=>{G=g;const k=$('cards').children[i].querySelector('canvas').getContext('2d');k.setTransform(.5,0,0,.5,0,0);try{g.start('E1');for(let n=0;n<(g.warm||30);n++)g.step();g.draw(k)}catch(e){console.error(g.id,e)}});quiet=false;G=null;
  $('cards').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.go)location.href=b.dataset.go;else if(b){G=games[b.dataset.i];levels()}};
  $('pick').onclick=e=>{const b=e.target.closest('button');if(b)start(b.dataset.l)};
  const shut=()=>{$('dl').close();if(!$('play').hidden)on=true};$('dlx').onclick=shut;$('dl').addEventListener('cancel',()=>{if(!$('play').hidden&&!$('de').open)on=true});
  $('home').onclick=$('dem').onclick=menu;$('lvl').onclick=levels;$('deh2').onclick=()=>{$('de').close();levels()};$('again').onclick=()=>start(lv);$('up').onclick=()=>start(LEVELS[lvi()+1][0]);
  $('de').addEventListener('cancel',e=>e.preventDefault());
  const ms=()=>{$('snd').innerHTML=ICON[sv.mute?'off':'on'];$('snd').title=sv.mute?'Turn the sound on':'Turn the sound off';$('snd').setAttribute('aria-label','Sound');$('snd').setAttribute('aria-pressed',!sv.mute)};ms();$('snd').onclick=()=>{sv.mute=!sv.mute;mem.set(sv);ms()};
  $('full').hidden=!document.documentElement.requestFullscreen;$('full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})};document.addEventListener('fullscreenchange',()=>$('full').title=document.fullscreenElement?'Leave full screen':'Full screen');
  cards();requestAnimationFrame(loop);
  /* #crane, #catapult and so on open one game directly */
  const h=games.find(g=>'#'+g.id===location.hash);if(h){G=h;levels()}
  const hot=window.claude?.hot;hot?.snapshot?.(()=>({g:$('play').hidden?null:G?.id,lv}));const back=s=>{const g=games.find(g=>g.id===s?.g);if(g){G=g;start(s.lv)}};if(hot?.ready)hot.ready(back);else back(hot?.data)}
return{/* where a point of the world is on the screen (used by the tests) */xy:(x,y)=>{const r=cv.getBoundingClientRect();return[r.left+ox+x*sc,r.top+oy+y*sc]},fx,games,quietNow:()=>quiet,add:g=>games.push(g),boot,ui,d,snd,shuffle,cap,clamp,tone,noise,lvi,LEVELS,start:(id,l)=>{G=games.find(g=>g.id===id);start(l)},get G(){return G},get on(){return on},set quiet(v){quiet=v},setLv(l){lv=l}}})();
