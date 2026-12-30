/* CABBAGE CATAPULT. Two games in one file:
   solo = one player hits the tower with the right verb (falling blocks by Matter.js);
   duel = two teams race to answer; the winner of the question fires at the other team's castle. For the class projector. */
SG.add((()=>{
const{fx,ui,d,snd,shuffle,clamp}=SG,M=Matter;
/* which groups of BANK are about verbs, for each level: [bridge, groups] */
const USE={E1:[[0,[0,1]],[1,[0,1]],[2,[0,1]]],E2:[[4,[0,1,2]],[6,[0,1,2,3]]],E3:[[8,[1,3]],[9,[0,1,2]],[11,[0,2]]],L1:[[12,[0,1]],[13,[0,1]],[15,[0,1,2]]],L2:[[16,[0,1]],[18,[0,1]],[17,[0]]]};
const gapped=t=>t.replace('___','<i class="gap">?</i>');
const SX=190,SY=452,GY=590,GR=.2778,SHOTS=12,N=6;
const solo={view:[20,50,1175,645],id:'catapult',name:'Cabbage Catapult',blurb:'Hit the tower that has the correct verb.',warm:40,grabSpace:true,
how:['Read the sentence. Which tower has the correct verb?','Pull the cabbage back, aim and let go. Or use the arrow keys and the space bar.',`You have ${SHOTS} cabbages for ${N} sentences. The wrong tower costs one extra. The dotted line shows your last shot.`],
desc:{E1:'Present simple verbs, do / does',E2:'Past simple, present continuous',E3:'Present perfect, if, the passive',L1:'Would, had done, used to',L2:'Would have, should have, inversion'},
start(lv){const i=SG.lvi(),q=USE[lv].flatMap(([b,gs])=>gs.flatMap(k=>BANK[b][k][1].map(t=>({t,tip:BANK[b][k][0]}))));
  this.s={lv:i,qs:shuffle(q).slice(0,N),k:-1,shots:SHOTS,ang:45,pow:70,drag:null,ball:null,trail:null,dots:[26,20,15,11,8][i],bits:[],eng:null};this.next()},
next(){const s=this.s;s.k++;if(s.k>=N){const st=s.shots>=4?3:s.shots>=2?2:1;s.mode='end';return ui.end(true,st,'Six out of six!',`You had ${s.shots} ${s.shots===1?'cabbage':'cabbages'} left.`)}
  const[t,...a]=s.qs[s.k].t.split('|');s.q=t;s.ans=a;s.wind=s.lv<2?0:(Math.random()*2-1)*[0,0,.018,.026,.034][s.lv];
  s.eng=M.Engine.create();M.Composite.add(s.eng.world,M.Bodies.rectangle(600,GY+50,6000,100,{isStatic:true,friction:1}));
  const xs=[540,800,1060].map(x=>x+(Math.random()*2-1)*28),ord=shuffle([0,1,2]),hs=shuffle([2,3,4,5]).slice(0,3);
  s.tow=xs.map((x,i)=>{const n=hs[i],bl=[];for(let k=0;k<n;k++)bl.push(M.Bodies.rectangle(x,GY-22-44*k,70,44,{friction:.8,density:.0012}));bl.push(M.Bodies.rectangle(x,GY-44*n-27,150,54,{friction:.8,density:.0008}));bl.forEach(b=>b.tw=i);M.Composite.add(s.eng.world,bl);return{x,n,bl,o:ord[i],down:false}});
  s.ball=null;s.trail=null;s.mode='aim';s.lock=20;ui.tip('aim','Pull the cabbage back and let go. The white dots show where it will go.');ui.task('Which verb is right? Hit that tower.');ui.board(`<b>${gapped(t)}</b>`,{share:.24,max:88});this.hud();
  M.Events.on(s.eng,'collisionStart',e=>{for(const p of e.pairs){const b=p.bodyA===s.ball?p.bodyB:p.bodyB===s.ball?p.bodyA:null;if(b&&s.mode==='fly'&&b.tw!==undefined&&!s.tow[b.tw].down){s.hit=b.tw;return}}})},
hud(){const s=this.s;ui.lives(s.shots,SHOTS);ui.prog(`Sentence ${s.k+1} of ${N}`);
  ui.buttons([['Lower',()=>this.nudge(-1.5,0),'nud',1],['Higher',()=>this.nudge(1.5,0),'nud',1],['Weaker',()=>this.nudge(0,-1.5),'nud',1],['Stronger',()=>this.nudge(0,1.5),'nud',1],['Fire!',()=>this.fire(),'go']])},
nudge(a,p){const s=this.s;if(s.mode!=='aim')return;s.ang=clamp(s.ang+a,5,85);s.pow=clamp(s.pow+p,20,100)},
vel(){const s=this.s,v=19.5*s.pow/100,a=s.ang*Math.PI/180;return{x:v*Math.cos(a),y:-v*Math.sin(a)}},
fire(){const s=this.s;if(s.mode!=='aim'||s.lock>0||s.shots<1)return;ui.tipped('aim');s.shots--;ui.lives(s.shots,SHOTS);const v=this.vel();s.ball=M.Bodies.circle(SX,SY,19,{frictionAir:0,density:.006,restitution:.25,friction:.6});M.Body.setVelocity(s.ball,v);M.Composite.add(s.eng.world,s.ball);s.mode='fly';s.t=0;s.hit=null;s.path=[];snd.tap();SG.tone(220,.25,'sawtooth',.05,0,520);ui.hush()},
after(ok){const s=this.s;s.mode='wait';s.ok=ok;s.t=0},
step(){const s=this.s;M.Engine.update(s.eng,1000/60);if(s.lock>0)s.lock--;s.bits=s.bits.filter(b=>{b.x+=b.vx;b.y+=b.vy;b.vy+=.3;return--b.t>0});
  if(s.mode==='fly'){const b=s.ball;s.t++;M.Body.setVelocity(b,{x:b.velocity.x+(s.hit===null&&s.t<400&&b.position.y<GY-24?s.wind:0),y:b.velocity.y});if(s.t%3===0)s.path.push([b.position.x,b.position.y]);
    if(s.hit!==null){const T=s.tow[s.hit];s.trail=s.path;T.down=true;fx.shake(9);snd.crash();for(let i=0;i<22;i++)s.bits.push({x:b.position.x,y:b.position.y,vx:Math.random()*8-4,vy:-Math.random()*7,t:40+Math.random()*30,c:['#7fb43c','#b9dd6b','#fff'][i%3]});
      T.bl.forEach(q=>M.Body.setVelocity(q,{x:q.velocity.x+3+Math.random()*2,y:q.velocity.y-2}));const w=s.ans[T.o];
      if(T.o===0){snd.good();fx.pop('Hit!',T.x,GY-44*T.n-90,'#ffd23c',44);ui.say(s.q.replace('___',w),'good');this.after(true)}else{s.shots=Math.max(0,s.shots-1);ui.lives(s.shots,SHOTS);snd.bad();ui.miss(s.q.replace('___',s.ans[0])+' '+s.qs[s.k].tip);ui.say(`Not “${w}”. ${s.qs[s.k].tip}`,'bad',5200);this.after(false)}}
    else if(b.position.x>1330||b.position.x<-150||(s.t>25&&b.position.y>GY-26)||s.t>420){s.trail=s.path;snd.thud();ui.say(b.position.x>1200?'Too far! Use less power.':'You missed. Look at the dotted line and change your aim.','',2600);this.after(false)}}
  else if(s.mode==='wait'){s.t++;if(s.t>(s.ok?120:55)){if(s.ball)M.Composite.remove(s.eng.world,s.ball);s.ball=null;if(s.ok&&(s.shots>0||s.k===N-1))return this.next();if(s.shots<1){s.mode='end';return ui.end(false,0,'No more cabbages',`You finished ${s.k+(s.ok?1:0)} of ${N} sentences. Use the dotted line from your last shot to correct your aim.`)}
      s.tow.forEach(T=>{if(T.down&&!T.gone){T.gone=true;T.bl.forEach(q=>M.Composite.remove(s.eng.world,q))}});s.mode='aim'}}
  if(s.held&&s.mode==='aim'){for(const k in s.held)this.nudge(k==='ArrowUp'?.5:k==='ArrowDown'?-.5:0,k==='ArrowRight'?.5:k==='ArrowLeft'?-.5:0)}},
down(x,y){const s=this.s;if(s.mode==='aim'&&Math.hypot(x-SX,y-SY)<170){s.drag=[x,y,0]}},
move(x,y){const s=this.s;if(!s.drag)return;s.drag[2]=Math.hypot(x-s.drag[0],y-s.drag[1]);if(s.drag[2]<8)return;const dx=SX-x,dy=y-SY,r=Math.hypot(dx,dy);if(r<12)return;s.ang=clamp(Math.atan2(dy,Math.max(dx,1))*180/Math.PI,5,85);s.pow=clamp(r/1.5,20,100)},
/* a tap or a very small pull must not fire */
up(){const g=this.s.drag;if(g){this.s.drag=null;g[2]>25?this.fire():ui.say('Pull the cabbage back, then let go.','',2200)}},cancel(){this.s.drag=null},
key(k,dn){const s=this.s;s.held=s.held||{};if(k===' '){if(dn)this.fire()}else if(k.startsWith('Arrow')){if(dn)s.held[k]=1;else delete s.held[k]}},
scene(c){d.sky(c,'#ff9d5c','#ffe6b0');d.circ(c,860,190,74,'#fff4d0');
  c.fillStyle='#e88a5a';c.beginPath();c.moveTo(-2000,2000);for(let x=-2000;x<=3200;x+=40)c.lineTo(x,455+Math.sin(x/170)*42+Math.sin(x/61)*12);c.lineTo(3200,2000);c.fill();
  c.fillStyle='#c25e4c';c.beginPath();c.moveTo(-2000,2000);for(let x=-2000;x<=3200;x+=40)c.lineTo(x,525+Math.sin(x/120+2)*30);c.lineTo(3200,2000);c.fill();
  c.fillStyle='#4f8a3c';c.fillRect(-2000,GY,5200,1500);c.fillStyle='#3c6f2e';for(let i=-22;i<36;i++)d.poly(c,[[i*90,GY+16],[i*90+40,GY+16],[i*90+30,GY+24],[i*90+10,GY+24]],'#3c6f2e');},
cab(c,x,y,r,q){c.save();c.translate(x,y);c.rotate(q);d.circ(c,0,0,r,'#7fb43c','#21182e',4);d.circ(c,0,0,r*.62,'#b9dd6b');c.strokeStyle='#4d7a22';c.lineWidth=2.5;for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(r*.5,r*.2,r*.8*Math.cos(i*1.257),r*.8*Math.sin(i*1.257));c.stroke()}c.restore()},
draw(c){const s=this.s;this.scene(c);
  /* wind flag */
  if(s.lv>1){const f=s.wind*2600;d.line(c,370,GY,370,400,'#21182e',6);d.poly(c,[[370,402],[370+f,418],[370,436]],'#d62f35','#21182e',3);d.txt(c,Math.abs(s.wind)<.004?'no wind':`wind ${Math.round(Math.abs(s.wind)*600)}`,370,GY-212,30)}
  for(const T of s.tow){if(T.gone)continue;T.bl.forEach((b,i)=>{const top=i===T.bl.length-1;if(!top){d.body(c,b,i%2?'#b9b2c4':'#d3cddb','#21182e');return}
      c.save();c.translate(b.position.x,b.position.y);c.rotate(b.angle);const t=s.ans[T.o];c.font='900 38px Overpass,Verdana,Arial,sans-serif';if(c.measureText(t).width<=160||!t.includes(' ')){d.rr(c,-88,-30,176,57,5,'#fff','#21182e',4);d.txt(c,t,0,-1,40,'#21182e',162,'center',900)}
      else{/* long answers on two lines */const w=t.split(' '),k=w.length>2?w.length-1:1,L=[w.slice(0,k).join(' '),w.slice(k).join(' ')];if(w.length>2&&c.measureText(L[0]).width>210){L[0]=w[0];L[1]=w.slice(1).join(' ')}d.rr(c,-104,-60,208,87,5,'#fff','#21182e',4);L.forEach((q,j)=>d.txt(c,q,0,-37+j*41,38,'#21182e',194,'center',900))}c.restore()})}
  if(s.trail){c.fillStyle='#21182e';s.trail.forEach((p,i)=>{if(i%2===0){c.beginPath();c.arc(p[0],p[1],4,0,7);c.fill()}})}
  /* catapult */
  const v=this.vel(),a=s.ang*Math.PI/180,pull=s.mode==='aim'?s.pow*1.05:0,bx=SX-Math.cos(a)*pull,by=SY+Math.sin(a)*pull;
  if(s.mode==='aim'){let x=SX,y=SY,vx=v.x,vy=v.y;for(let i=1;i<=s.dots;i++){vx+=s.wind;x+=vx;vy+=GR;y+=vy;if(i%2===0&&y<GY){c.beginPath();c.arc(x,y,6,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle='#21182e';c.stroke()}}}
  d.line(c,SX+16,SY-6,bx,by,'#5b2b1c',9);d.poly(c,[[SX-14,GY],[SX+22,GY],[SX+14,SY+36],[SX+44,SY-16],[SX+26,SY-26],[SX+4,SY+16],[SX-18,SY-26],[SX-36,SY-16],[SX-8,SY+36]],'#8b5a2b','#21182e',5);d.line(c,SX-26,SY-14,bx,by,'#7b3b26',9);
  const cab=(x,y,r,q)=>this.cab(c,x,y,r,q);
  if(s.mode==='aim'){cab(bx,by,21,0);d.txt(c,`Angle ${Math.round(s.ang)}   Power ${Math.round(s.pow)}`,SX+30,GY+30,32,'#fff')}
  for(let i=0;i<Math.max(0,s.shots-(s.mode==='aim'?1:0));i++)cab(30+(i%5)*24-i%2*2,GY-15-Math.floor(i/5)*24,13,i);
  if(s.ball)cab(s.ball.position.x,s.ball.position.y,20,s.ball.angle);s.bits.forEach(b=>d.circ(c,b.x,b.y,5,b.c))}
};
/* ---------- DUEL ---------- */
const TEAM=[{n:'RED',k:'A',c:'#d62f35',l:'#f7a7a4'},{n:'BLUE',k:'L',c:'#2f6fd6',l:'#a9c8f7'}],CX=[318,882],COLX=[[62,136,210],[1138,1064,990]],BKH=37,CW=62;
const duel={view:[20,125,1180,645],
/* the question board, large enough for the back of the room */
show(){const s=this.s,m=s.mode,c=s.who<0?'':TEAM[s.who].c;if(m==='aim')return ui.board(`<b>${s.name||TEAM[s.who].n}: one shot!</b>`,{cls:'team',col:c,share:.15,max:78});if(m==='fly')return;
  let k=0;ui.board(`<b>${gapped(s.q)}</b>${`<div class="ops">${s.op.map(o=>`<span class="${m==='wait'&&o===s.right?'ok':s.gone.includes(o)?'no':''}">${m==='answer'&&!s.gone.includes(o)?`<i class="num">${++k}</i>`:''}${o}</span>`).join('')}</div>`}${m==='wait'||s.turns?'':'<div class="tb"><div class="tm"></div></div>'}`,{share:.4,max:92,col:c})},
start(lv){const i=SG.lvi(),pool=USE[lv].flatMap(([b,gs])=>gs.flatMap(k=>BANK[b][k][1].map(t=>({t,tip:BANK[b][k][0]}))));
  this.s={duel:true,lv:i,pool,qs:[],dots:[17,15,13,11,9][i],aim:[{ang:50,pow:76},{ang:50,pow:76}],trail:[null,null],bits:[],cas:[0,1].map(t=>COLX[t].map((x,j)=>({x,n:[4,6,5][j],hit:0,up:true}))),round:0};ui.lives(0,0);this.ask()},
ask(){const s=this.s;s.name=s.pid='';s.first=1-(s.first??1);if(!s.qs.length)s.qs=shuffle(s.pool);const q=s.qs.pop(),[t,...a]=q.t.split('|');s.round++;s.q=t;s.tip=q.tip;s.right=a[0];s.op=shuffle(a);s.gone=[];s.tried=[];s.who=-1;s.mode='buzz';s.t=0;s.hill=70+Math.random()*(110+s.lv*14);s.wind=s.lv<2?0:(Math.random()*2-1)*[0,0,.014,.02,.026][s.lv];s.ball=null;ui.hush();
  this.prog();if(!SG.phones?.live)return this.byturn();s.turns=false;ui.task(`<small>Who knows the answer first? New phones: code ${SG.phones.code}</small>Press the button on your phone!`);const b=ui.buttons([['RED TEAM',()=>this.buzz(0)],['BLUE TEAM',()=>this.buzz(1)]]);b.forEach((e,i)=>{e.style.cssText=`background:${TEAM[i].c};color:#fff;flex:1 1 0;max-width:none`});this.show()},
/* no phones: the teams take turns, and there is no clock */
byturn(){const s=this.s;if(SG.phones?.on&&!s.told)ui.say('The phones are not connected, so take turns.','',3500);s.told=SG.phones?.on;s.turns=true;s.who=s.first;s.name=s.pid='';this.turn()},
pilot(){const s=this.s;if(s.pid||!SG.phones?.live)return;const p=SG.phones.pilot(s.who);if(p){s.pid=p.id;s.name=p.n}},
flags(t){return this.s.cas[t].filter(c=>c.up).length},
prog(){ui.score(this.flags(0),this.flags(1),'towers left')},
buzz(w,phone){const s=this.s;if(s.mode!=='buzz'||s.t<20)return;s.name=phone?phone.n:'';s.pid=phone?phone.id:'';s.who=w;this.turn();SG.tone(w?660:520,.25,'square',.08)},
/* the team in s.who must choose an answer */
turn(){const s=this.s;s.mode='answer';s.t=0;ui.task(`<small>${s.turns?(s.tried.length?'Now you can win it! Say the number.':'Talk together. Then say the number of the answer.'):s.tried.length?'A second chance! Choose on your phone.':'First to press! Choose on your phone.'}</small>${s.name?s.name+' ('+TEAM[s.who].n+')':TEAM[s.who].n+' TEAM'}: which word is right?`);ui.choose(s.op.filter(o=>!s.gone.includes(o)),(w)=>this.answer(w));document.querySelectorAll('#ctrl button').forEach(b=>b.style.border=`6px solid ${TEAM[s.who].c}`);this.show()},
answer(w){const s=this.s;if(s.mode!=='answer')return;
  if(w===s.right){snd.good();fx.pop('Correct!',600,250,'#ffd23c',56);ui.say(s.q.replace('___',w),'good',3000);s.mode='aim';s.t=0;s.lock=20;this.aimHud();return}
  snd.bad();fx.shake(7);if(w)s.gone.push(w);s.tried.push(s.who);
  if(s.tried.length>1){ui.miss(s.q.replace('___',s.right)+' '+s.tip);ui.say(`The answer is “${s.right}”. ${s.tip}`,'bad',5000);s.mode='wait';s.t=0;s.wait=300;this.show();ui.note('Nobody fires this time.');return}
  ui.say(w?`Not “${w}”. Now the other team can try.`:'Too slow! Now the other team can try.','bad',2600);s.who=1-s.who;s.name=s.pid='';this.turn()},
aimHud(){const s=this.s;this.pilot();this.show();ui.task(`<small>${s.turns?`${TEAM[s.who].n}: say “higher”, “lower”, “stronger”, “weaker” or “fire!”`:(s.name||TEAM[s.who].n+' TEAM')+' has the catapult'}</small>Hit the ${TEAM[1-s.who].n} castle!`);ui.tip('duel','Pull the cabbage back and let go, or use the buttons. You have one shot.');ui.buttons([['Lower',()=>this.nudge(-1.5,0),'nud',1],['Higher',()=>this.nudge(1.5,0),'nud',1],['Weaker',()=>this.nudge(0,-1.5),'nud',1],['Stronger',()=>this.nudge(0,1.5),'nud',1],['Fire!',()=>this.fire(),'go']])},
nudge(a,p){const s=this.s,q=s.aim[s.who];if(s.mode!=='aim')return;q.ang=clamp(q.ang+a,8,85);q.pow=clamp(q.pow+p,20,100)},
vel(w){const q=this.s.aim[w],v=19.5*q.pow/100,a=q.ang*Math.PI/180;return{x:v*Math.cos(a)*(w?-1:1),y:-v*Math.sin(a)}},
hy(x){const s=this.s,e=Math.abs(x-600);return GY-(e<92?s.hill*Math.cos(e/92*Math.PI/2):0)},
fire(){const s=this.s;if(s.mode!=='aim'||s.lock>0)return;ui.tipped('duel');const v=this.vel(s.who);s.ball={x:CX[s.who],y:SY,vx:v.x,vy:v.y,r:0};s.path=[];s.mode='fly';s.t=0;SG.tone(220,.25,'sawtooth',.05,0,520);ui.note('…');ui.hush()},
step(){const s=this.s;s.t++;if(s.mode==='buzz'&&!SG.phones?.live)return this.byturn();if(s.mode==='answer'&&!s.turns&&!SG.phones?.live){s.turns=true;this.show()}if(s.mode==='buzz'||(s.mode==='answer'&&!s.turns))ui.timer(1-s.t/(s.mode==='answer'?900:1800),s.mode==='answer'?TEAM[s.who].c:'#ffd23c');if(s.lock>0)s.lock--;for(const b of s.bits){b.vy+=.32;b.x+=b.vx;b.y+=b.vy;b.a+=b.w;if(b.y>GY-15){b.y=GY-15;b.vy*=-.3;b.vx*=.6;b.w*=.5}}s.bits=s.bits.filter(b=>--b.t>0);
  if(s.mode==='buzz'){if(s.t>1800){ui.miss(s.q.replace('___',s.right)+' '+s.tip);ui.say(`The answer is “${s.right}”. ${s.tip}`,'',4500);s.mode='wait';s.wait=280;s.t=0;this.show();ui.note('Nobody pressed. Next question…')}}
  else if(s.mode==='answer'){if(s.t>900&&!s.turns)this.answer('')}
  else if(s.mode==='aim'){if(s.held)for(const k in s.held)this.nudge(k==='ArrowUp'?.5:k==='ArrowDown'?-.5:0,k==='ArrowRight'?.5:k==='ArrowLeft'?-.5:0)}
  else if(s.mode==='fly'){const b=s.ball,w=s.who,T=1-w;b.vx+=s.wind;b.vy+=GR;b.x+=b.vx;b.y+=b.vy;b.r+=.12;if(s.t%3===0)s.path.push([b.x,b.y]);
    const h=s.cas[T].find(c=>c.up&&Math.abs(b.x-c.x)<CW/2+15&&b.y>GY-BKH*c.n-12);
    if(h){/* the first hit breaks off the top half; the second brings the tower down */
      h.hit++;const down=h.hit>1,n0=h.n,left=down?0:Math.floor(h.n/2);if(down)h.up=false;s.trail[w]=s.path;snd.crash();fx.shake(16);fx.burst(b.x,b.y,['#7fb43c','#b9dd6b','#fff'],30,9);fx.pop(down?'Tower down!':'Half gone!',h.x+(T?-90:90),GY-BKH*h.n-60,'#ffd23c',56);for(let i=left;i<n0;i++)s.bits.push({x:h.x,y:GY-BKH*(i+.5),vx:(w?-1:1)*(1+Math.random()*3+i*.3),vy:-Math.random()*5-1,a:0,w:Math.random()*.2-.1,t:170,c:TEAM[T].l});if(down)s.bits.push({flag:1,x:h.x,y:GY-BKH*h.n-20,vx:(w?-1:1)*3,vy:-8,a:0,w:.12,t:170,c:TEAM[T].c});h.n=left||n0;this.prog();s.mode='wait';s.wait=170;s.t=0;ui.note(down?`${this.flags(T)} ${this.flags(T)===1?'tower':'towers'} left for ${TEAM[T].n}.`:'One more hit will bring that tower down.')}
    else if(b.y>this.hy(b.x)-14||b.x<-160||b.x>1360){s.trail[w]=s.path;snd.thud();fx.burst(b.x,Math.min(b.y,GY-10),['#7fb43c','#b9dd6b'],14,5);ui.say(b.x>1360||b.x<-160?'Too far!':Math.abs(b.x-600)<96?'It hit the hill. Aim higher.':'Missed! The dots show your shot for next time.','',2600);s.mode='wait';s.wait=140;s.t=0;ui.note('A miss.')}}
  else if(s.mode==='wait'&&s.t>s.wait){for(const T of[0,1])if(!this.flags(T)){s.mode='end';const W=TEAM[1-T];return ui.end(null,0,`${W.n} TEAM wins!`,`${W.n} knocked down all three ${TEAM[T].n} towers in ${s.round} questions.`)}this.ask()}},
down(x,y){const s=this.s;if(s.mode==='aim'&&Math.hypot(x-CX[s.who],y-SY)<180){s.drag=[x,y,0]}},
move(x,y){const s=this.s;if(!s.drag)return;s.drag[2]=Math.hypot(x-s.drag[0],y-s.drag[1]);if(s.drag[2]<8)return;const w=s.who,dx=(CX[w]-x)*(w?-1:1),dy=y-SY,r=Math.hypot(dx,dy);if(r<12)return;s.aim[w].ang=clamp(Math.atan2(dy,Math.max(dx,1))*180/Math.PI,8,85);s.aim[w].pow=clamp(r/1.5,20,100)},
/* a tap or a very small pull must not fire */
up(){const g=this.s.drag;if(g){this.s.drag=null;g[2]>25?this.fire():ui.say('Pull the cabbage back, then let go.','',2200)}},cancel(){this.s.drag=null},
key(k,dn){const s=this.s;s.held=s.held||{};if(dn&&s.mode==='buzz'){if(/^a$/i.test(k))this.buzz(0);if(/^l$/i.test(k))this.buzz(1)}if(k===' '){if(dn)this.fire()}else if(k.startsWith('Arrow')){if(dn)s.held[k]=1;else delete s.held[k]}},
draw(c){const s=this.s;solo.scene(c);
  c.beginPath();c.moveTo(508,GY+2);for(let x=508;x<=692;x+=6)c.lineTo(x,this.hy(x));c.lineTo(692,GY+2);c.fillStyle='#5f9a48';c.fill();c.strokeStyle='#21182e';c.lineWidth=4;c.stroke();
  if(s.lv>1){const y=this.hy(600),f=s.wind*3000;d.line(c,600,y,600,y-78,'#21182e',6);d.poly(c,[[600,y-77],[600+f,y-62],[600,y-46]],'#ffd23c','#21182e',3);d.txt(c,Math.abs(s.wind)<.004?'no wind':'wind',600,y-96,28)}
  for(const T of[0,1])s.cas[T].forEach(q=>{if(!q.up){d.rr(c,q.x-CW/2,GY-10,CW,10,2,'#8d87a0','#21182e',3);return}for(let i=0;i<q.n;i++)d.rr(c,q.x-CW/2,GY-BKH*(i+1),CW,BKH,3,i%2?TEAM[T].l:'#fff','#21182e',3);const y=GY-BKH*q.n;for(const k of[-1,0,1])d.rr(c,q.x+k*23-8,y-13,16,14,2,TEAM[T].l,'#21182e',3);d.line(c,q.x,y-12,q.x,y-58,'#21182e',4);d.poly(c,[[q.x,y-58],[q.x+(T?-32:32),y-47],[q.x,y-35]],TEAM[T].c,'#21182e',3)});
  s.bits.forEach(b=>{c.save();c.translate(b.x,b.y);c.rotate(b.a);c.globalAlpha=Math.min(1,b.t/30);if(b.flag){d.line(c,0,24,0,-24,'#21182e',4);d.poly(c,[[0,-24],[30,-13],[0,-2]],b.c,'#21182e',3)}else d.rr(c,-CW/2,-BKH/2,CW,BKH,3,b.c,'#21182e',3);c.restore()});c.globalAlpha=1;
  if(s.who>=0&&s.trail[s.who]&&s.mode==='aim'){c.fillStyle=TEAM[s.who].c;s.trail[s.who].forEach((p,i)=>{if(i%2===0){c.beginPath();c.arc(p[0],p[1],4,0,7);c.fill()}})}
  for(const w of[0,1]){const on=s.mode==='aim'&&s.who===w,q=s.aim[w],a=q.ang*Math.PI/180,p=on?q.pow*1.05:16,m=w?-1:1,X=CX[w],bx=X-m*Math.cos(a)*p,by=SY+Math.sin(a)*p;
    if(on){const v=this.vel(w);let x=X,y=SY,vx=v.x,vy=v.y;for(let i=1;i<=s.dots;i++){vx+=s.wind;x+=vx;vy+=GR;y+=vy;if(i%2===0){d.circ(c,x,y,6,'#fff','#21182e',2)}}}
    d.line(c,X+m*16,SY-6,bx,by,'#5b2b1c',9);d.poly(c,[[X-18,GY],[X+18,GY],[X+11,SY+36],[X+40,SY-18],[X+24,SY-27],[X,SY+14],[X-24,SY-27],[X-40,SY-18],[X-11,SY+36]],TEAM[w].c,'#21182e',5);d.line(c,X-m*26,SY-14,bx,by,'#7b3b26',9);if(on||s.mode==='buzz'||s.mode==='answer')solo.cab(c,bx,by,on?21:15,0);if(on)d.txt(c,`Angle ${Math.round(q.ang)}   Power ${Math.round(q.pow)}`,X-m*110,GY+32,32,'#fff')}
  if(s.ball&&s.mode==='fly')solo.cab(c,s.ball.x,s.ball.y,19,s.ball.r);
}};
/* ---------- the game on the menu: choose one of the two ---------- */
const g={id:'catapult',name:'Cabbage Catapult',blurb:'Two teams race to answer. The winner fires at the other castle.',warm:2,grabSpace:true,cur:duel,
how:['<b>Two teams with phones:</b> press first, choose the right verb, and win one shot at the other team’s castle. If you are wrong, the other team can answer. Each tower needs two hits. Knock down all three towers to win.','<b>Two teams, taking turns:</b> no phones. Red answers, then Blue. If you are wrong, the other team can answer.','<b>One player:</b> hit the tower that has the correct verb.','To aim, pull the cabbage back and let go. Or use the buttons, or the arrow keys and the space bar.'],desc:solo.desc,
start(lv){SG.phones?.stop();this.cur=duel;duel.start(lv);if(SG.quietNow())return;this.wait=true;ui.board('');ui.task('How do you want to play?');ui.prog('');ui.hush();const two=()=>{this.wait=false;this.cur=duel;duel.start(lv)};ui.buttons([['Two teams with phones',()=>SG.phones.lobby(two),'go'],['Two teams, taking turns',two],['One player',()=>{this.wait=false;this.cur=solo;solo.start(lv)}]])},
get view(){return this.cur.view},get s(){return this.cur.s},step(){if(!this.wait)this.cur.step()},draw(c){this.cur.draw(c)},down(...a){if(!this.wait)this.cur.down(...a)},move(...a){if(!this.wait)this.cur.move(...a)},up(...a){if(!this.wait)this.cur.up(...a)},cancel(){if(!this.wait)this.cur.cancel()},key(...a){if(!this.wait)this.cur.key(...a)},solo,duel};
return g})());
