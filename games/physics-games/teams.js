/* TWO TEAMS. Every game (except Cabbage Catapult, which has its own) gets a class version here.
   A team game inherits from the one-player game and changes only what it must.
   s.ph = the phase: buzz (who is first?), answer, play (the winners do the physical part), both (two balloons), wait, end. */
(()=>{
const{fx,ui,d,snd,shuffle,cap,clamp,games}=SG,M=Matter;
const TEAM=[{n:'RED',k:'A',c:'#d62f35',l:'#f7a7a4'},{n:'BLUE',k:'L',c:'#2f6fd6',l:'#a9c8f7'}];
const WAIT=420,chip=w=>`<em class="t${w}">${TEAM[w].n}:</em>`;
const quiz={
/* open a question: right, op (the choices), rev (for the review at the end), why, lim and alim (time to press and to answer) */
open(o){const s=this.s;Object.assign(s,{right:o.right,op:o.op,rev:o.rev,why:o.why||'',lim:o.lim||2100,alim:o.alim||600,ask1:o.task,gone:[],tried:[],who:-1,name:'',ph:'buzz',qt:0,mode:'quiz'});s.pid='';s.round++;s.first=1-(s.first??1);this.score();
  if(!SG.phones?.live)return this.byturn();s.turns=false;s.alim=Math.max(s.alim,900);
  ui.task(`<small>Press the button on your phone! New phones: code ${SG.phones.code}</small>${cap(o.task)}`);
  s.btns=ui.buttons([['RED TEAM',()=>this.buzz(0),'t0'],['BLUE TEAM',()=>this.buzz(1),'t1']]);this.held();this.show()},
/* no phones: the teams take turns, and there is no clock */
byturn(){const s=this.s;if(SG.phones?.on&&!s.told)ui.say('The phones are not connected, so take turns.','',3500);s.told=SG.phones?.on;s.turns=true;s.alim=1e9;s.who=s.first;s.name=s.pid='';this.turn()},
bar(){return this.s.turns?'':this.timerBar},
/* a team that has won two questions in a row waits, so that the other team can press first */
waits(w){const s=this.s,n=(s.run2||0)>=2&&s.last===w?Math.ceil((WAIT-s.qt)/60):0;return s.ph==='buzz'?Math.max(0,n):0},
held(){const s=this.s;s.btns?.forEach((b,w)=>{const n=this.waits(w);if(b.n===n)return;b.n=n;b.disabled=!!n;b.textContent=n?`${TEAM[w].n}: wait ${n}`:`${TEAM[w].n} TEAM`})},

score(){const s=this.s;ui.score(s.pts[0],s.pts[1],this.stage?.()||'')},
who(){const s=this.s;return s.name?`<em class="t${s.who}">${s.name}:</em>`:chip(s.who)},
buzz(w,phone){const s=this.s;if(s.ph!=='buzz'||s.qt<20||this.waits(w))return;s.name=phone?phone.n:'';s.pid=phone?phone.id:'';s.who=w;SG.tone(w?660:520,.25,'square',.08);this.turn()},
turn(){const s=this.s;s.ph='answer';s.qt=0;ui.task(`<small>${s.turns?(s.tried.length?'Now you can win it! Say the number.':'Talk together. Then say the number of the answer.'):s.tried.length?'A second chance! Choose on your phone.':'First to press! Choose on your phone.'}</small>${this.who()} ${s.ask1}`);ui.choose(s.op.filter(o=>!s.gone.includes(o)),w=>this.answer(w));document.querySelectorAll('#ctrl button').forEach(b=>b.style.border=`6px solid ${TEAM[s.who].c}`);this.show()},
answer(w){const s=this.s;if(s.ph!=='answer')return;
  if(w===s.right){snd.good();this.took();return this.won()}
  snd.bad();fx.shake(7);if(w)s.gone.push(w);s.tried.push(s.who);if(s.rev)ui.miss(s.rev);
  if(s.tried.length>1)return this.lost();
  s.who=1-s.who;s.name=s.pid='';
  if(s.op.length-s.gone.length===1){/* only the right answer is left */ui.say(`Not “${w}”. ${TEAM[s.who].n} gets this one.`,'bad',2600);this.took();return this.won()}
  ui.say(w?`Not “${w}”. Now the other team can try.`:'Too slow! Now the other team can try.','bad',2600);this.turn()},
/* a student from the team in s.who gets the controls */
pilot(){const s=this.s;if(s.pid||!SG.phones?.live)return;const p=SG.phones.pilot(s.who);if(p){s.pid=p.id;s.name=p.n}},
took(){const s=this.s;this.pilot();s.run2=s.last===s.who?(s.run2||0)+1:1;s.last=s.who},
lost(){const s=this.s;s.run2=0;ui.say(`The answer is “${s.right}”. ${s.why}`,'bad',4500);this.nobody()},
later(n,f){const s=this.s;s.ph='wait';s.wait=n;s.qt=0;s.then=f},
play(){this.s.ph='play';this.s.qt=0},
steal(){const s=this.s;if(s.stole)return false;s.stole=true;s.who=1-s.who;s.name=s.pid='';s.tried=[0];this.pilot();return true},
give(n=1){const s=this.s;s.pts[s.who]+=n;this.score()},
tick(){const s=this.s;s.qt++;if(s.ph==='buzz'&&!SG.phones?.live)return this.byturn();if(s.ph==='answer'&&!s.turns&&!SG.phones?.live){s.turns=true;s.alim=1e9;this.show()}
  if(s.ph==='buzz'){this.held();ui.timer(1-s.qt/s.lim,'#ffd23c');if(s.qt>s.lim){if(s.rev)ui.miss(s.rev);s.tried=[0,1];this.lost()}}
  else if(s.ph==='answer'){if(!s.turns)ui.timer(1-s.qt/s.alim,TEAM[s.who].c);if(s.qt>s.alim)this.answer('')}
  else if(s.ph==='wait'&&s.then&&s.qt>s.wait){const f=s.then;s.then=null;f.call(this)}},
finish(t){const s=this.s,[a,b]=s.pts;s.ph=s.mode='end';this.score();ui.end(null,0,a===b?'It’s a draw!':`${TEAM[a>b?0:1].n} TEAM wins!`,`Red ${a}, Blue ${b}. ${t}`)},
key(k,dn){const s=this.s;if(dn&&s.ph==='buzz'){if(/^a$/i.test(k))this.buzz(0);if(/^l$/i.test(k))this.buzz(1);return}if(s.ph==='play')this.solo.key?.call(this,k,dn)},
timerBar:'<i class="tb"><i class="tm"></i></i>',
ops(){const s=this.s;let k=0;return`<div class="ops">${s.op.map(o=>s.gone.includes(o)?`<span class="no">${o}</span>`:`<span><i class="num">${++k}</i>${o}</span>`).join('')}</div>`}
};
const MAKE={
/* ---------- CRANE: the winners drop the crate. One point; two for a perfect drop ---------- */
crane:solo=>({how:'<b>Two teams (whole class):</b> press first, choose the next word, and drop its crate. A crate on the tower wins one point, and a perfect drop wins two. If you miss, the other team can drop it.',
start(lv){const i=SG.lvi();this.s={duel:true,lv:i,set:shuffle(solo.TEXT[lv]).slice(0,2),k:-1,lives:0,w0:[2.0,2.1,2.25,2.4,2.55][i],guide:i<3,bits:[],pts:[0,0],round:0,ph:'wait'};this.next()},
stage(){const s=this.s;return`Tower ${s.k+1} of 2`},
next(){if(this.s.k>=1)return this.finish('Both sentences are finished.');solo.next.call(this)},
offer(){const s=this.s;s.stole=false;s.cur=s.hook=null;
  if(s.step>=s.steps.length){s.mode='quiz';this.words();snd.win();fx.burst(solo.K.PX,200,['#f2b134','#2f9bb3','#e4572e','#8cb84a','#fff'],70,12);ui.say(s.steps.map((x,i)=>this.word(i)).join(' '),'good',3200);ui.note('The sentence is finished!');return this.later(210,this.next)}
  const o=s.steps[s.step],ca=w=>s.step===0?cap(w):w;if(o.length===1){this.words();return this.auto()}
  this.open({right:ca(o[0]),op:shuffle(o).map(ca),task:'which word comes next?',rev:s.steps.map((x,i)=>this.word(i)).join(' ')})},
show(){this.words()},
words(){const s=this.s,q=s.ph==='buzz'||s.ph==='answer';let h=`<small>Clue</small><b>${s.cue}</b><small>The sentence</small><p>`;for(let i=0;i<s.step;i++)h+=this.word(i)+' ';ui.board(h+(s.step<s.steps.length?'<i class="gap">?</i>':'')+'</p>'+(q?this.ops()+this.bar():''),{dock:'left',share:.46,max:86,cls:'sent'})},
won(){const s=this.s;this.play();this.words();this.lift()},
lift(){const s=this.s;this.play();ui.task(`${this.who()} drop the crate on the tower!`);this.hoist()},
drop(){const s=this.s;solo.drop.call(this);if(s.cur&&s.cur.team===undefined)s.cur.team=s.who},
auto(){const s=this.s,{PX,PY,CH,CW}=solo.K,b=M.Bodies.rectangle(PX,PY-CH*(s.step+.5),CW,CH,{isStatic:true,friction:.95});b.team=-1;M.Composite.add(s.eng.world,b);s.landed.push(b);s.step++;s.mode='quiz';snd.thud();this.score();ui.task('This word is free. Look at the sentence.');ui.note('…');this.words();this.later(60,this.offer)},
nobody(){this.auto();ui.task('Nobody wins this word.');this.s.wait=200},
judge(){const s=this.s,{PX,PY,CH,CW}=solo.K,b=s.cur;s.cur=null;s.mode='quiz';
  if(Math.abs(b.position.y-(PY-CH*(s.landed.length+.5)))<CH*.4&&Math.abs(b.angle)<.35){/* it stays where it landed */
    const off=Math.abs(b.position.x-PX),n=off<11?2:1,y=b.position.y+s.cam;M.Body.setAngle(b,0);M.Body.setPosition(b,{x:b.position.x,y:PY-CH*(s.landed.length+.5)});M.Body.setStatic(b,true);s.landed.push(b);s.step++;snd.thud();for(const k of[-60,60])fx.burst(b.position.x+k,y+30,['#fff','#d9c9a0'],8,3);
    fx.pop(n>1?'Perfect! 2 points':'1 point',PX,y-56,n>1?'#ffd23c':'#fff',40);if(n>1)SG.tone(1047,.18,'triangle',.1,.05);this.give(n);ui.note('…');return this.later(60,this.offer)}
  b.collisionFilter.mask=0;M.Body.setVelocity(b,{x:b.position.x<PX?-3:3,y:-4});b.word=this.word(s.step);s.junk.push(b);snd.crash();fx.shake(12);
  if(this.steal()){ui.say(`It missed! ${TEAM[s.who].n} can drop it.`,'bad');ui.note('…');return this.later(70,this.lift)}
  ui.say('Both teams missed. The crane puts it there.','bad');ui.note('…');this.later(80,this.auto)},
step(){const s=this.s;this.tick();if(s.ph==='end')return;if(s.mode==='swing'&&s.hook?.t>1200)this.drop();solo.step.call(this)},
col(b){const t=b?b.team:this.s.who;return t>=0?TEAM[t].c:'#a7a0b3'},down(){if(this.s.mode==='swing')this.drop()}}),

/* ---------- DOMINOES: what comes next? The winners stop the sliding domino: green zone = two points ---------- */
dominoes:solo=>({how:'<b>Two teams (whole class):</b> press first and say which sentence comes next. Then stop your domino as it slides. In the green zone it wins two points, and outside it one point.',
start(lv){const i=SG.lvi();this.s={duel:true,lv:i,set:shuffle(solo.TEXT[lv]).slice(0,[3,3,2,2,2][i]),k:-1,pts:[0,0],round:0,zone:[20,18,16,15,14][i],sp:[.05,.055,.06,.065,.07][i],dm:[]};this.next()},
stage(){const s=this.s;return`Story ${s.k+1} of ${s.set.length}`},
next(){const s=this.s,{GAP}=solo.K;s.k++;if(s.k>=s.set.length){s.k--;return this.finish('Every domino fell, and the bell rang.')}
  const t=s.set[s.k].split('|'),n=t.length;let o;do{o=shuffle(t.map((x,i)=>i))}while(o.every((x,i)=>x===i)||o[0]===0);s.n=n;const len=(n+1)*GAP;s.x0=600-len/2;s.x1=s.x0+len;s.txt=o.map(i=>t[i]);s.cards=o.map((r,i)=>({r,l:'ABCDEF'[i],t:t[r]}));s.at=0;s.dm=[];s.sim=s.mv=null;s.ring=false;s.ord=[];this.ask()},
left(){return this.s.cards.filter(q=>q.w===undefined)},
slot(){return this.s.x0+(this.s.at+1)*solo.K.GAP},
ask(){const s=this.s,L=this.left();s.mv=null;s.mode='quiz';if(!L.length){this.show();return this.later(50,()=>{s.mode='set';s.ph='wait';s.then=null;solo.push.call(this)})}
  if(L.length===1){this.put(L[0],-1);return this.later(60,this.ask)}
  s.now=L.find(q=>q.r===s.at);this.open({right:s.now.l,op:L.map(q=>q.l),task:s.at?'which sentence comes next?':'which sentence comes first?',lim:s.at?2700:5400,alim:900,rev:`Story order: ${s.at?s.cards.find(q=>q.r===s.at-1).t+' → ':''}${s.now.t}`})},
put(q,w){const s=this.s;q.w=w;s.dm.push({r:q.r,l:q.l,c:w<0?'#a7a0b3':TEAM[w].c,x:this.slot()});s.at++;snd.thud();this.show()},
show(){const s=this.s,q=s.ph==='buzz'||s.ph==='answer';ui.board(s.cards.map((k,i)=>`<div class="${k.w!==undefined?'used':s.gone?.includes(k.l)&&q?'used':''}"><b style="background:${k.w===undefined?'#5b4a74':k.w<0?'#a7a0b3':TEAM[k.w].c}">${k.w===undefined?k.l:k.r+1}</b><span>${k.t}</span></div>`).join('')+(q?this.bar():''),{dock:'top',share:.66,max:66,cls:'cards n'+s.n})},
won(){const s=this.s;this.play();this.show();s.mode='slide';s.mv={x:0,t:Math.random()*60};ui.task(`${this.who()} stop the domino in the green zone!`);ui.tip('stop','Press the space bar, the button or the picture to stop it.');ui.buttons([['Stop!',()=>this.stop(),'go']])},
stop(){const s=this.s;if(s.mode!=='slide'||s.qt<20)return;ui.tipped('stop');s.mode='quiz';const g=SG.phones?.lag||0;if(g)s.mv.x=this.slot()+Math.sin((s.mv.t-g)*s.sp)*56;const n=Math.abs(s.mv.x-this.slot())<=s.zone?2:1;fx.pop(n>1?'2 points!':'1 point',this.slot()+80,solo.K.FY-60,n>1?'#ffd23c':'#fff',38);if(n>1)SG.tone(1047,.18,'triangle',.1,.05);s.mv=null;this.give(n);this.put(s.now,s.who);ui.note('…');this.later(70,this.ask)},
nobody(){const s=this.s;this.put(s.now,-1);ui.note('Nobody wins this one.');this.later(230,this.ask)},
step(){const s=this.s;this.tick();if(s.ph==='end')return;if(s.mode==='slide'){s.mv.t++;s.mv.x=this.slot()+Math.sin(s.mv.t*s.sp)*56;if(s.qt>1200)this.stop()}solo.step.call(this)},fail(){this.next()},
down(){this.stop()},move(){},up(){},key(k,dn){if(dn&&k===' ')return this.stop();quiz.key.call(this,k,dn)},
draw(c){solo.draw.call(this,c);const s=this.s,{FY,DH}=solo.K;if(s.mode!=='slide')return;const X=this.slot();d.rr(c,X-s.zone-11,FY,s.zone*2+22,26,4,'#3fc66b','#21182e',3);solo.tile(c,s.mv.x,FY-DH/2,0,{c:TEAM[s.who].c});d.circ(c,s.mv.x,FY+58,24,TEAM[s.who].c,'#fff',3);d.txt(c,s.now.l,s.mv.x,FY+59,32,'#fff',40,'center',900)}}),

/* ---------- BALLOON: two balloons, the same letters, at the same time ---------- */
balloon:solo=>({nobuzz:true,how:'<b>Two teams (whole class):</b> two balloons fly at the same time, one for each team. Hold to go up, and let go to come down. Every team that flies into the right letters wins a point.',N:8,X:[105,1095],
start(lv){const i=SG.lvi();this.s={duel:true,lv:i,ws:shuffle(solo.WORDS[lv]).slice(0,this.N).map(solo.parse),k:-1,pts:[0,0],round:0,ph:'both',sp:[1.25,1.35,1.45,1.6,1.75][i],sc:0,gate:null,b:[0,1].map(()=>({y:300,v:0,T:.8,fire:false,hurt:0})),cl:Array.from({length:9},(_,i)=>({x:i*190-100,y:40+((i*137)%420),z:.4+(i%3)*.25})),ptr:{}};this.next()},
stage(){return`Word ${this.s.k+1} of ${this.N}`},
next(){const s=this.s;s.k++;if(s.k>=this.N){s.k--;return this.finish('All eight words are finished.')}s.w=s.ws[s.k];s.i=0;s.mode='fly';s.ph='both';s.gate=null;s.again=0;s.wait=s.k?130:200;s.round++;const L=SG.phones?.live,pp=[0,1].map(w=>L?SG.phones.pilot(w):null);s.pids=pp.map(p=>p?.id||'');s.pilot=pp.map(p=>p?.n||'');s.only=L?-1:s.k%2;s.b.forEach(q=>q.fire=false);this.skip();
  ui.task((s.pilot[0]||s.pilot[1]?`<small>${s.pilot.map((n,w)=>n?`<em class="t${w}">${n}</em>`:'').join(' and ')} ${s.pilot[0]&&s.pilot[1]?'are':'is'} flying</small>`:s.only>=0?`<small>Call “up!” and “down!” to your teacher.</small>${chip(s.only)} `:'<small>Two balloons, one for each team</small>')+s.w.clue);this.showWord();this.score();
  ui.tip('burn2','Hold to go up. Let go to come down. Fly into the right letters.');const b=ui.buttons([0,1].filter(w=>s.only<0||w===s.only).map(w=>[`${TEAM[w].n}: hold for heat`,null,'t'+w]));b.forEach((e,i)=>{const w=s.only<0?i:s.only;e.addEventListener('pointerdown',v=>{v.preventDefault();this.burn(w,true)});for(const n of['pointerup','pointerleave','pointercancel'])e.addEventListener(n,()=>this.burn(w,false))})},
burn(w,on){if(this.s.only>=0)w=this.s.only;this.s.b[w].fire=on;if(on)ui.tipped('burn2')},
showWord(){ui.board('<b>'+this.word().map(p=>p.gap?`<i class="gap${p.now?'':' off'}">${p.now?'?':'&nbsp;'}</i>`:`<span class="${p.done?'done':''}">${p.t}</span>`).join('')+'</b>',{dock:'under',share:.17,max:104,cls:'word mid'})},
step(){const s=this.s;s.sc++;s.qt=(s.qt||0)+1;for(const q of s.b){if(q.hurt>0)q.hurt--;q.T=clamp(q.T+(q.fire?.021:0)-.0088*q.T,0,1.7);if(q.fire&&s.sc%7===0)SG.noise(.12,.05,500);q.v+=(-(q.T-.8)*.17-q.v*.034);q.y+=q.v;if(q.y<62){q.y=62;q.v=Math.max(0,q.v)}if(q.y>520){q.y=520;q.v=Math.min(0,-q.v*.3);q.T=Math.max(q.T,.62)}}
  if(s.mode==='done'){if(--s.wait<=0)this.next();return}
  if(!s.gate){if(--s.wait<=0){const p=s.w.p[s.i];s.gate={x:75,t:0,st:[0,1].map(w=>s.only>=0&&w!==s.only?2:0),b:shuffle([p.r,...p.o]).map((t,i)=>({t,y:solo.K.ROW[i],a:Math.random()*6}))}}return}
  const G=s.gate,p=s.w.p[s.i];G.t++;if(G.t>30)G.x+=s.sp;
  /* both balloons are checked in the same way, so neither team has an advantage */
  s.b.forEach((q,w)=>{if(G.st[w])return;const X=w?600+G.x:600-G.x;for(const b of G.b){const by=b.y+Math.sin(s.sc/26+b.a)*7;if(Math.hypot(X-this.X[w],by-q.y)<88){if(b.t===p.r){G.st[w]=1;s.pts[w]++;this.score();SG.tone(w?880:660,.16);fx.burst(X,by,['#fff','#ffd23c',TEAM[w].c],24,7);fx.pop('+1',X+(w?-70:70),by,'#ffd23c',46)}else{G.st[w]=-1;q.hurt=30;q.v+=1.6;snd.bad();fx.burst(X,by,['#a81f26','#fff'],20,6);ui.miss(`${this.full()}: ${s.w.clue}`)}break}}});
  if((G.st[0]&&G.st[1]&&!G.e?(G.e=1):0)){G.off=25}if(G.off&&--G.off>0)return;
  if(G.e||G.x>560){const got=G.st.includes(1);s.gate=null;if(!got&&!s.again){s.again=1;s.wait=45;ui.say('Nobody was right. The letters are coming again.','bad',2200);return}
    if(!got)ui.say(`The letters are “${p.r||'–'}”.`,'bad',2600);s.again=0;s.i++;this.skip();this.showWord();s.wait=35;if(s.i>=s.w.p.length){s.mode='done';s.wait=130;snd.win();fx.pop(this.full(),600,300,'#ffd23c',76)}}},
down(x,y,e){const w=x<600?0:1;this.s.ptr[e?.pointerId??0]=w;this.burn(w,true)},move(){},up(x,y,e){const k=e?.pointerId??0,w=this.s.ptr[k];if(w!==undefined){delete this.s.ptr[k];this.burn(w,false)}},cancel(...a){this.up(...a)},
key(k,dn){if(/^a$/i.test(k))this.burn(0,dn);if(/^l$/i.test(k))this.burn(1,dn);if(k===' '&&this.s.only>=0)this.burn(0,dn)},
draw(c){const s=this.s;this.scene(c);c.setLineDash([12,14]);d.line(c,600,-200,600,560,'#ffffffa0',4);c.setLineDash([]);
  if(s.gate){const G=s.gate,k=Math.min(1,G.t/22);for(const b of G.b){const y=b.y+Math.sin(s.sc/26+b.a)*7;for(const w of[0,1]){if(G.st[w]&&!(G.st[w]<0))continue;c.globalAlpha=G.st[w]<0?.35:1;this.bub(c,b,w?600+G.x:600-G.x,y,k)}}c.globalAlpha=1}
  s.b.forEach((q,w)=>this.bal(c,q,this.X[w],w?['#2f6fd6','#fff','#2f6fd6','#fff','#2f6fd6']:['#d62f35','#fff','#d62f35','#fff','#d62f35']))}}),

/* ---------- MOON: one point for the answer, one more for a safe landing ---------- */
moon:solo=>({how:'<b>Two teams (whole class):</b> read the text, press first and answer the question for one point. Then land on that pad for one more point. If you crash, the other team can try to land.',Q:4,
start(lv){const i=SG.lvi();this.s={duel:true,lv:i,Ts:shuffle(solo.TEXT[lv]).slice(0,2).map(T=>({t:T.t,q:shuffle(T.q.map((q,i)=>i)).slice(0,4).sort((a,b)=>a-b).map(i=>T.q[i])})),n:-1,k:-1,lives:0,pw:[156,148,142,134,128][i],st:Array.from({length:70},(_,i)=>[(i*197)%1240-20,(i*131)%470,(i%3)+1]),sm:[],t:0,pts:[0,0],round:0,ph:'wait'};this.next()},
stage(){return`Question ${this.s.n+1} of ${this.Q*2}`},
next(){const s=this.s;if(s.n>=this.Q*2-1)return this.finish('You have answered questions about two texts.');s.n++;s.T=s.Ts[Math.floor(s.n/this.Q)];s.k=s.n%this.Q-1;s.fl=false;s.stole=false;solo.next.call(this)},
ready(){const s=this.s;solo.ready.call(this);if(s.fl){s.msg=`${TEAM[s.who].n}: land on the right answer`;s.pads.forEach(p=>p.off=p.o!==0);ui.task(`${this.who()} land on “${s.a[0]}”.`);this.score();this.play();return}
  s.msg='Read, then press first';this.open({right:s.a[0],op:s.pads.map(p=>s.a[p.o]),why:s.why,task:s.q,rev:`${s.q} ${s.a[0]}. ${s.why}`,lim:s.n%this.Q?2700:7200,alim:900})},
show(){const s=this.s;ui.board(`<p>${s.T.t}</p>${s.ph==='buzz'||s.ph==='answer'?this.bar():''}`,{dock:'left',share:.45,max:66,cls:'read'})},
won(){const s=this.s;this.give(1);ui.say(`${s.a[0]}: ${s.why}`,'good',2600);s.fl=true;this.ready()},
nobody(){ui.note('Nobody wins this one.');this.later(260,this.next)},
touch(){const s=this.s,q=s.ship,p=s.pads.find(p=>Math.abs(q.x-p.x)<s.pw/2&&Math.abs(q.y+solo.K.R-p.y)<14);
  if(p&&!p.off&&this.soft()){q.y=p.y-solo.K.R;q.vx=q.vy=0;q.a=0;snd.good();fx.pop('Safe landing! +1',clamp(q.x,640,1010),q.y-70,'#ffd23c',40);fx.burst(q.x,p.y,['#ffd23c','#fff','#8fd6ff'],40,8);this.give(1);s.mode='quiz';ui.note('A safe landing!');return this.later(130,this.next)}
  snd.crash();fx.shake(16);fx.burst(q.x,q.y,['#ff9d2e','#ffd23c','#fff','#d62f35'],50,10);q.dead=true;s.mode='boom';s.w=1e9;ui.note('Crash!');const m=p&&!p.off?(q.vy>=1.15?'Too fast!':'You were moving sideways.'):'You missed the pad.';
  if(this.steal()){ui.say(`${m} ${TEAM[s.who].n} can try to land.`,'bad',2800);return this.later(110,this.ready)}ui.say(m,'bad',2000);this.later(110,this.next)},
step(){this.tick();if(this.s.ph!=='end')solo.step.call(this)},shipc(){const s=this.s;return s.who>=0&&s.ph!=='buzz'&&s.ph!=='answer'?TEAM[s.who].c:'#e8edf2'}}),

/* ---------- POOL: turns, as in real pool ---------- */
pool:solo=>({nobuzz:true,GOAL:10,how:'<b>Two teams (whole class):</b> take turns. Pot a ball in the right pocket to win two points and one more shot. If you lift the white ball first, you win one point. If you miss, or use the wrong pocket, the other team plays. The first team with ten points wins.',
start(lv){this.s=null;this.rack(lv,{pts:[0,0],who:0,round:0})},
rack(lv,k){solo.start.call(this,lv);Object.assign(this.s,{duel:true,ph:'play',run:0,lvk:lv},k);this.turn()},
stage(){return`first to ${this.GOAL}`},
turn(){const s=this.s;s.round++;s.run=0;s.name=s.pid='';this.pilot();this.hud()},
hud(){const s=this.s;solo.hud.call(this);if(!s.duel)return;this.score();ui.task(`<small>${s.run?'One more shot!':'Which word goes in the yellow box?'}</small>${s.name?`<em class="t${s.who}">${s.name}:</em>`:chip(s.who)} pot a ball!`)},
rest(){const s=this.s,n=s.bs.filter(b=>b.done).length,bad=s.bs.some(b=>b.wrong)||s.cue.in;s.bs=s.bs.filter(b=>!b.done);for(const b of s.bs)if(b.in){b.in=0;b.wrong=false;[b.x,b.y]=this.free(820,322,b)}const worth=this.worth();this.fresh();if(s.cue.in){s.cue.in=0;s.hand=true;[s.cue.x,s.cue.y]=this.free(330,322,s.cue)}[s.cue,...s.bs].forEach(b=>b.vx=b.vy=0);s.pts[s.who]+=n*worth;s.sel=0;
  if(s.pts[s.who]>=this.GOAL)return this.finish('Well potted!');
  const more=n&&!bad&&!s.run,who=more?s.who:1-s.who;if(!s.bs.length)return this.rack(s.lvk,{pts:s.pts,who,round:s.round});
  s.mode='aim';s.lock=8;if(more){s.run=1;this.hud()}else{s.who=who;this.turn();fx.pop(`${TEAM[who].n} plays`,600,322,TEAM[who].l,54)}},
step(){solo.step.call(this)},key(k,dn){solo.key.call(this,k,dn)},stick(){return TEAM[this.s.who||0].c}}),

/* ---------- VAN: the winners drive that part of the road. Every egg that arrives is a point ---------- */
van:solo=>({R:6,LIM:[10,9.7,9.4,9.2,9],ZONE:[52,48,44,41,38],how:'<b>Two teams (whole class):</b> read the notice, press first and choose the right road. Then drive to the green box and stop in it. Every egg that arrives is one point. When the time ends, you lose an egg every second.',
start(lv){solo.start.call(this,lv);const s=this.s;Object.assign(s,{duel:true,pts:[0,0],round:0,time:1e9,ph:'wait',n:-1});this.next()},
stage(){return`Road ${this.s.n+1} of ${this.R}`},
next(){const s=this.s;if(s.n>=this.R-1)return this.finish('All the eggs are at the café.');s.n++;s.k=s.n;s.on=0;s.lane=0;s.in={};s.eggs=6;this.place();const f=s.f[s.k];s.nb=null;
  this.open({right:f.a,op:shuffle([f.a,f.b]),why:f.why,task:'which road is right?',lim:2700,alim:720,rev:`${f.n} ${f.sit?`(${f.sit}) `:''}→ ${f.a}. ${f.why}`})},
/* put the van at the start of this part of the road, with six eggs */
place(){const s=this.s,x=solo.K.X0+s.k*solo.K.SEG+62,W=s.eng.world,R=solo.K.WR+8,yb=solo.hy.call(this,x-52)-R,yf=solo.hy.call(this,x+54)-R,a=Math.atan2(yf-yb,106),C=Math.cos(a),D=Math.sin(a),at=(dx,dy)=>({x:x+dx*C-dy*D,y:(yb+yf)/2+dx*D+dy*C});for(const e of s.eg)M.Composite.remove(W,e);
  this.lanes(1|2|4);for(const b of[s.van,s.w1,s.w2]){M.Body.setVelocity(b,{x:0,y:0});M.Body.setAngularVelocity(b,0)}M.Body.setAngle(s.van,a);M.Body.setPosition(s.van,at(0,-34));M.Body.setPosition(s.w1,at(-52,0));M.Body.setPosition(s.w2,at(54,0));
  s.eg=[0,1,2,3,4,5].map(n=>{const p=at(s.off.x-73+n*17.4,s.off.y-52);return M.Bodies.circle(p.x,p.y,8.4,{density:.0004,friction:.7,restitution:.25,frictionAir:.002,collisionFilter:{mask:1|2|4}})});M.Composite.add(W,s.eg);for(let i=0;i<50;i++){for(const q of[s.w1,s.w2])M.Body.setAngularVelocity(q,q.angularVelocity*.7);M.Engine.update(s.eng,1000/120)}s.eggs=6;if(s.n===0)s.cam=x-360},
hud(){const s=this.s;if(s.duel)this.score()},
bay(){return solo.K.X0+(this.s.n+1)*solo.K.SEG+20},
show(){const s=this.s,f=s.f[s.n],q=s.ph==='buzz'||s.ph==='answer';ui.board(`<b>${f.n}</b>${f.sit?`<em>${f.sit}</em>`:''}${q?this.ops()+this.bar():''}`,{share:q?.46:.31,max:84,cls:'notice'})},
won(){const s=this.s,f=s.f[s.k];ui.say(`${f.a}. ${f.why}`,'good',2600);s.lane=f.good;s.mode='drive';s.in={};this.play();s.clock=this.LIM[s.lv]*60;s.still=0;this.show();ui.task(`${this.who()} stop in the green box!`);this.pedals()},
nobody(){ui.note('Nobody drives this time.');this.later(270,this.next)},
pedals(){const s=this.s;if(!s.duel||s.ph!=='play')return;const hold=(e,k)=>{if(!e)return;e.addEventListener('pointerdown',v=>{v.preventDefault();s.in[k]=1});for(const v of['pointerup','pointerleave','pointercancel'])e.addEventListener(v,()=>{delete s.in[k]})};const b=ui.buttons([['◀ Brake',null],['Go ▶',null,'go']]);hold(b[0],'b');hold(b[1],'g');s.btn=[]},
pick(){},
crack(t,gone,n=1){const s=this.s;if(s.ph!=='play')return;s.eggs=Math.max(0,s.eggs-n);if(!gone)for(let i=0;i<n&&s.eg.length;i++){const e=s.eg.pop();M.Composite.remove(s.eng.world,e);fx.burst(e.position.x-s.cam,e.position.y,['#fff','#ffcf2e'],22,6)}snd.crash();fx.shake(8);ui.say(t,'bad',2200);if(s.eggs<=0)this.done()},
done(){const s=this.s,n=s.eggs;s.in={};s.mode='quiz';s.pts[s.who]+=n;this.score();ui.note(n?'Delivered!':'No eggs left!');if(n){snd.good();fx.pop(`${n} ${n===1?'point':'points'}!`,560,330,'#ffd23c',64)}this.later(120,this.next)},
step(){const s=this.s;this.tick();if(s.ph==='end')return;
  if(s.ph==='play'){const k=s.k;solo.step.call(this);if(s.ph!=='play')return;s.clock--;if(s.clock<=0&&-s.clock%60===0)this.crack('Too slow! One egg is lost every second.');if(s.ph!=='play')return;if(s.k!==k)this.lanes(1|2|4);s.still=Math.abs(s.van.position.x-this.bay())<this.ZONE[s.lv]&&Math.abs(s.van.velocity.x)<.35?s.still+1:0;if(s.still>14)this.done()}
  else{if(s.ph==='wait')for(let i=0;i<2;i++){for(const q of[s.w1,s.w2])M.Body.setAngularVelocity(q,q.angularVelocity*.8);M.Engine.update(s.eng,1000/120)}s.cam+=(s.van.position.x-360-s.cam)*.09}},
flip(){solo.flip.call(this)},vanc(){const s=this.s;return s.who>=0?TEAM[s.who].c:'#6d6580'},
draw(c){solo.draw.call(this,c);const s=this.s;if(s.n>=0){const X=this.bay()-s.cam,w=this.ZONE[s.lv]+86,y=470;d.rr(c,X-w,y-9,w*2,18,5,'#3fc66bd0','#21182e',3);for(const k of[-1,1]){d.line(c,X+k*w,y,X+k*w,y-112,'#21182e',7);d.poly(c,[[X+k*w,y-112],[X+k*(w-46),y-96],[X+k*w,y-80]],'#3fc66b','#21182e',3)}}if(s.ph==='play'){const t=s.clock/60,q=Math.max(0,Math.ceil(t));d.rr(c,320,584,330,48,10,'#fff','#21182e',4);d.txt(c,t>0?`${q} ${q===1?'second':'seconds'}`:'Too slow!',485,609,32,t>3?'#21182e':'#a81f26',310,'center',900)}}})
};
/* the choice on the first screen, and a wrapper that sends everything to the game chosen */
for(const id in MAKE){const i=games.findIndex(g=>g.id===id),solo=games[i],own=MAKE[id](solo),duel=Object.assign(Object.create(solo),quiz,{solo},own);
  if(own.nobuzz)duel.show=()=>{};
  const val=v=>typeof v==='function'?null:v;
  games[i]={id,name:solo.name,blurb:solo.blurb,desc:solo.desc,warm:solo.warm,grabSpace:true,how:[own.how.replace('(whole class)','with phones')+(own.nobuzz?'':' A team that wins two questions in a row must wait seven seconds.'),'<b>Two teams, taking turns:</b> no phones. '+(own.nobuzz?'Red plays, then Blue.':'Red answers, then Blue. If you are wrong, the other team can answer.'),'<b>One player:</b> '+solo.how[0],...solo.how.slice(1)],solo,duel,cur:solo,
    start(lv){SG.phones?.stop();this.wait=false;this.cur=solo;solo.start(lv);if(SG.quietNow())return;this.wait=true;ui.board('');ui.lives(0,0);ui.prog('');ui.hush();document.getElementById('tip').hidden=true;ui.task('How do you want to play?');
      const two=()=>{this.wait=false;this.cur=duel;duel.start(lv)};ui.buttons([['Two teams with phones',()=>SG.phones.lobby(two),'go'],['Two teams, taking turns',two],['One player',()=>{this.wait=false;this.cur=solo;solo.start(lv)}]])},
    get view(){const v=this.cur.view;return typeof v==='function'?this.cur.view():v},get side(){return solo.side},get va(){return solo.va},get tipAt(){return solo.tipAt},get s(){return this.cur.s},
    step(){if(!this.wait)this.cur.step()},draw(c){this.cur.draw(c)}};
  for(const k of['down','move','up','key'])games[i][k]=function(...a){if(!this.wait)this.cur[k]?.(...a)};games[i].cancel=function(...a){if(!this.wait)(this.cur.cancel||this.cur.up)?.call(this.cur,...a)}}
SG.TEAM=TEAM;
})();
