/* DOMINO STORY: put the sentences in order AND leave gaps that a falling domino can cross. The falling is worked out from gravity, balance and the push of each domino on the next.
   Sentences are written in the right order, separated by "|". */
SG.add((()=>{
const{fx,ui,d,snd,shuffle,clamp}=SG;
const TEXT={
E1:["I wake up at seven o'clock and go to the bathroom.|I have a shower there, and then I go to the kitchen.|In the kitchen, I make tea and toast.|When I finish my toast, I leave the house.",
"Sam goes to the supermarket because he has no food.|In the supermarket, he puts bread and eggs in his basket.|He takes the basket to the till and pays.|He carries his shopping home and makes an egg sandwich.",
"On Monday, Lina finds a small cat in the street.|The cat is hungry, so she gives it some fish.|It eats the fish, and then it goes to sleep on her bed.|When it wakes up, she gives it a name: Monday.",
"Every morning, Mr Khan opens his café at six.|The first customer is always a bus driver called Ed.|Ed asks for tea and sits by the window.|From there he can see his bus, so he is never late."],
E2:["Last Friday I lost my wallet on the bus.|I phoned the bus company to ask about it.|They told me to look in the lost property office.|When I got to the office, I saw my wallet on the desk.|I was so happy that I bought everyone there a coffee.",
"To make tea, first fill the kettle and switch it on.|While the water is heating, put a tea bag in a cup.|When the water boils, pour it onto the tea bag.|Leave the bag in for three minutes, then take it out.|Now that the bag is out, add a little milk and enjoy it.",
"Omar wanted to learn to swim, but he was afraid of water.|His friend told him about a class for nervous beginners.|At the first class, he only put his feet in the pool.|By the fifth class, he could swim across it.|Now he teaches that same class himself.",
"My sister bought a cheap tent on the internet.|When it arrived, we took it to the seaside.|There, we tried to put it up, but one piece was missing.|We used a broom instead of the missing piece.|That night the broom broke, and we slept in the car."],
E3:["My neighbour, Mrs Ali, is eighty-two and lives alone.|Last winter her heating broke down, and she didn't tell anyone.|I only found out because I saw her wearing a coat indoors.|I rang an engineer straight away, and he repaired it the same day.|Since then, I have knocked on her door every morning.",
"If you want to rent a flat, first work out how much you can pay.|Once you have that figure, look for flats that fit it.|When you find one you like, arrange to visit it.|During the visit, check for damp and ask about bills.|If you are happy with the answers, read the contract and sign it.",
"A café in Hackney had too much bread left every night.|The owner hated throwing it away, so she contacted a local charity.|The charity agreed to collect it each evening.|Soon other cafés heard about this and offered their bread too.|Today the group feeds two hundred people a week.",
"Every year our street has a party in July.|Two summers ago it nearly didn't happen because of the rain.|Someone suggested moving it into the church hall next door.|The hall was tiny, so everybody had to sit close together.|Strangely, that was the year I finally got to know my neighbours."],
L1:["Repair cafés are places where people mend broken things together.|The first one opened in Amsterdam in 2009.|It was so popular that the idea soon spread abroad.|There are now thousands of them, including several in London.|At the London ones, volunteers help visitors to fix lamps, clothes and bikes.|As a result, far fewer of these items end up in the bin.",
"I am writing to complain about a washing machine I bought from you in May.|It worked well at first, but it began to leak after six weeks.|I reported the leak at once, and you promised to send an engineer.|He did not arrive on the agreed day, and nobody rang to explain.|Because of this, I had to take a second day off work.|I would therefore like a refund for both the machine and the lost pay.",
"Nadia had always wanted to run her own bakery.|However, the bank refused to lend her the money.|Instead of giving up, she began selling cakes at a street market.|Her stall there became so busy that a newspaper wrote about it.|The owner of an empty shop read the article and offered her a low rent.|Six months later, the same bank asked her to make its Christmas cake.",
"Most people blame the alarm clock when they wake up tired.|In fact, the trouble usually starts the evening before.|It is then that we drink coffee, watch screens and go to bed late.|Each of these habits makes deep sleep harder to reach.|Without enough of it, the body has not recovered by morning.|So before you buy a new clock, change your evenings."],
L2:["It is often claimed that working from home makes people lazy.|Some studies, however, point in the opposite direction.|One reason they give is the time saved on commuting.|Much of that time, it turns out, goes straight back into work.|There is a price to pay for this extra effort, though.|Unless it is managed, that price may well be exhaustion.",
"The council intends to close our local library in the spring.|Its main justification is that visitor numbers have fallen.|What it fails to mention is that opening hours were halved last year.|With the doors shut for half the week, a fall was inevitable.|Restoring the original hours would therefore be a fairer test.|Only if that were to fail would closure be justified.",
"Few inventions have been as underrated as the shipping container.|Before it existed, each item had to be loaded onto a ship by hand.|Doing so could take a week, during which the ship earned nothing.|The container cut that week to a matter of hours.|Freight costs collapsed as a consequence, and trade boomed.|The humble steel box had, in effect, shrunk the world.",
"Learning a language as an adult is said to be a losing battle.|The claim rests largely on the fact that children end up with better accents.|Accent, however, is only one measure of success.|By most others, such as reading or building an argument, adults progress faster.|What holds them back is rarely the brain; it is the fear of looking foolish.|Overcome that, and the battle is far from lost."]};
const DW=22,DH=138,FY=556,LIVES=6,GAP=124,LIM=152,COL=['#f2b134','#2fa08c','#e4572e','#7d6be0','#4a90d9','#d65a9a'];
const g={K:{FY,DH,DW,GAP,COL},id:'dominoes',name:'Domino Story',blurb:'Put the sentences in order, then knock them all down.',warm:5,view(){const s=this.s;return s?.x0?[s.x0-70,FY-DH-34,s.x1+70,FY+88]:[0,0,1200,640]},TEXT,
how:['Read the sentences. Look for words that join them, such as “it”, “there” and “then”.','Drag the dominoes into the right order, from left to right.','A domino must be close enough to hit the next one. Push the first one. If everything is right, the bell rings.'],
desc:{E1:'Four sentences: he, she, it, there',E2:'Five sentences: when, while, by',E3:'Five sentences: since then, once, this',L1:'Six sentences: however, as a result',L2:'Six sentences: arguments and reasons'},
start(lv){const i=SG.lvi();this.s={lv:i,set:shuffle(TEXT[lv]).slice(0,3),k:-1,lives:LIVES};this.next()},
next(){const s=this.s;s.k++;if(s.k>=3){s.mode='end';return ui.end(true,s.lives>=6?3:s.lives>=3?2:1,'Three stories told!',`You had ${s.lives} of ${LIVES} chances left.`)}
  const t=s.set[s.k].split('|'),n=t.length;let o;do{o=shuffle(t.map((x,i)=>i))}while(o.every((x,i)=>x===i)||o[0]===0);
  s.n=n;const len=(n+1)*GAP;s.x0=600-len/2;s.x1=s.x0+len;s.txt=o.map(i=>t[i]);
  /* letters follow the cards; the dominoes start in card order, badly spaced */
  const f=o.map(()=>Math.random()-.5);s.dm=o.map((r,i)=>({r,l:'ABCDEF'[i],c:COL[i],x:s.x0+(i+1)*GAP+f[i]*46}));this.space();s.mode='set';s.sim=null;s.drag=null;s.good=0;ui.task(`<small>${s.lv<3?'The yellow arcs show what each domino can hit.':'Leave gaps that a falling domino can cross.'}</small>Drag the dominoes into story order.`);ui.board(s.txt.map((t,i)=>`<div><b style="background:${COL[i]}">${'ABCDEF'[i]}</b><span>${t}</span></div>`).join(''),{dock:'top',share:.66,max:66,cls:'cards n'+n});this.hud();0},
hud(){const s=this.s;ui.lives(s.lives,LIVES);ui.prog(`Story ${s.k+1} of 3`);ui.buttons([...(s.lv>1?[]:[['Same gaps',()=>{if(s.mode==='set'){this.sort().forEach((q,i)=>q.x=s.x0+(i+1)*GAP);snd.tap()}}]]),['Push the first domino',()=>this.push(),'go']])},
/* the bell stands where the last domino can always reach it, so only the order and the gaps between dominoes matter */
bell(){const s=this.s;if(s.sim&&s.bell)return s.bell;return s.dm.length<s.n?s.x1:Math.min(s.x1,Math.max(...s.dm.map(q=>q.x))+130)},
sort(){return this.s.dm.slice().sort((a,b)=>a.x-b.x)},
space(){const s=this.s,a=this.sort();for(let k=0;k<30;k++){for(let i=0;i<a.length;i++){a[i].x=clamp(a[i].x,s.x0+38+i*36,s.x1-38-(a.length-1-i)*36);if(i&&a[i].x-a[i-1].x<36){const m=(36-(a[i].x-a[i-1].x))/2;a[i-1].x-=m;a[i].x+=m}}}},
push(){const s=this.s;if(s.mode!=='set')return;ui.tipped('drag');s.bell=0;s.bell=this.bell();s.mode='fall';s.t=0;s.ring=false;s.drag=null;const a=this.sort();s.ord=a;s.bad=a.findIndex((q,i)=>q.r!==i);
  /* each domino turns on its front bottom corner: a = angle, w = speed of turning, x = that corner */
  s.sim=[{x:s.x0+DW/2,a:0,w:.026},...a.map((q,i)=>({x:q.x+DW/2,a:0,w:0,q,fix:i===s.bad}))];s.hits=new Set();s.still=0;ui.hush();ui.note('Watch them fall…')},
/* the back face of domino j at height y */
face(j,y){const n=(y-DW*Math.sin(j.a))/Math.cos(j.a);return j.x-DW*Math.cos(j.a)+n*Math.sin(j.a)},
move1(){const s=this.s,D=s.sim,I=(DW*DW+DH*DH)/3,G=.42;
  for(const b of D){if(b.fix)continue;b.w+=G*(DH/2*Math.sin(b.a)-DW/2*Math.cos(b.a))/I;b.w*=.999;b.a+=b.w;if(b.a<0){b.a=0;b.w=0}if(b.a>1.5){b.a=1.5;b.w=0}}
  for(let i=D.length-1;i>=0;i--){const b=D[i],n=D[i+1];if(!n){/* the last one can reach the bell */const lim=s.bell-6;if(b.x+DH*Math.sin(b.a)>=lim){if(!s.ring&&s.bad<0&&i===D.length-1){s.ring=true;s.rt=0}b.a=Math.asin(clamp((lim-b.x)/DH,0,1));b.w=0;b.stop=true}continue}
    let k=0;const over=()=>b.x+DH*Math.sin(b.a)-this.face(n,DH*Math.cos(b.a));if(over()>0){if(!s.hits.has(i)&&!n.fix||n.fix&&!s.hits.has(i)){s.hits.add(i);SG.tone(300+i*70,.09,'square',.05);SG.noise(.05,.2,1500);fx.burst(n.x-DW,556-DH*Math.cos(b.a),['#fff','#ffd23c'],6,3)}
      if(n.fix||n.stop){while(over()>0&&b.a>0&&k++<400)b.a-=.002;b.w=0;b.stop=true}else{const w=(b.w+n.w)/2;if(b.w>n.w){b.w=w*.98;n.w=w*1.02}while(over()>0&&n.a<1.5&&k++<800)n.a+=.002;if(over()>0){while(over()>0&&b.a>0&&k++<1200)b.a-=.002;b.w=0}}}}},
step(){const s=this.s;if(s.mode==='fall'){s.t++;for(let i=0;i<2;i++)this.move1();
    if(s.ring){if(s.rt++===0){[0,1,2].forEach(i=>SG.tone(1568,.5,'sine',.14,i*.16));fx.burst(s.bell+20,FY-150,['#ffd23c','#fff','#e4572e','#2fa08c'],60,11);fx.pop('Ding!',s.bell,FY-190,'#ffd23c',56)}if(s.rt>110)return this.next();return}
    s.still=s.sim.every(b=>Math.abs(b.w)<.0006)?s.still+1:0;if((s.t>50&&s.still>12)||s.t>420)this.fail()}},
fail(){const s=this.s;s.lives--;ui.lives(s.lives,LIVES);snd.bad();fx.shake(7);
  /* how far did it get? */
  const reach=s.hits.size?Math.max(...s.hits):-1;let m;if(s.bad>=0&&reach>=s.bad){const q=s.ord[s.bad];m=s.bad===0?`The story cannot start with ${q.l}. Which sentence needs nothing before it?`:`${q.l} does not come after ${s.ord[s.bad-1].l}. Look at the joining words.`;ui.miss('Story order: '+s.set[s.k].split('|').slice(0,2).join(' ')+' …')}
  else{const a=reach<0?'START':s.ord[reach].l,b=reach+1<s.ord.length?s.ord[reach+1].l:'the bell';m=`The gap between ${a} and ${b} is too wide.`}
  s.good=s.bad<0?s.n:Math.min(s.bad,reach+1);s.ord.forEach((q,i)=>q.ok=i<s.good);
  if(s.lives<=0){s.mode='end';return ui.end(false,0,'The story stopped',`You finished ${s.k} of 3 stories. Look for words such as “it”, “there” and “this”. What do they talk about?`)}
  ui.say(m,'bad',5200);s.mode='set';s.sim=null;this.hud()},
down(x,y){const s=this.s;if(s.mode!=='set'||y<FY-DH-50)return;let b=null,m=46;s.dm.forEach(q=>{const e=Math.abs(q.x-x);if(e<m){m=e;b=q}});if(b){s.drag=b;s.o=x-b.x;document.querySelectorAll('#board.cards>div').forEach((e,i)=>e.classList.toggle('on','ABCDEF'[i]===b.l))}},
move(x){const s=this.s;if(s.drag){s.drag.x=clamp(x-s.o,s.x0+34,s.x1-34)}},up(){const s=this.s;if(s.drag){s.drag=null;document.querySelectorAll('#board .on').forEach(e=>e.classList.remove('on'));this.space();ui.tipped('drag');snd.tap()}},
tile(c,x,y,a,q,l){c.save();c.translate(x,y);c.rotate(a);d.rr(c,-DW/2,-DH/2,DW,DH,4,q?q.c:'#fff','#21182e',4);if(q){d.circ(c,0,-DH/2+26,0,'#fff')}c.restore();},
draw(c){const s=this.s;d.sky(c,'#f6d9c0','#fbead9');c.fillStyle='#efc9a8';for(let i=-20;i<40;i++)c.fillRect(i*96,-1500,48,3600);
  /* shelf */
  c.fillStyle='#7a4a2e';c.fillRect(-2000,FY,5200,26);c.fillStyle='#21182e';c.fillRect(-2000,FY+26,5200,4);c.fillStyle='#5b3522';c.fillRect(-2000,FY+30,5200,1500);
  if(!s.txt)return;
  /* bell and start */
  const bx=this.bell()+10;d.line(c,bx,FY,bx,FY-112,'#21182e',9);const sw=s.ring?Math.sin(s.rt*.6)*Math.max(0,1-s.rt/90)*.6:0;c.save();c.translate(bx,FY-112);c.rotate(sw);c.beginPath();c.moveTo(-34,30);c.quadraticCurveTo(-26,24,-24,0);c.arc(0,0,24,Math.PI,0);c.quadraticCurveTo(26,24,34,30);c.closePath();c.fillStyle='#ffd23c';c.fill();c.lineWidth=4;c.strokeStyle='#21182e';c.stroke();d.circ(c,0,34,8,'#d62f35','#21182e',3);c.restore();
  if(s.sim)s.sim.forEach(b=>{c.save();c.translate(b.x,FY);c.rotate(b.a);d.rr(c,-DW,-DH,DW,DH,4,b.q?(b.fix?'#8d87a0':b.q.c):'#fff','#21182e',4);c.restore();if(b.q){d.circ(c,b.x-DW/2,FY+58,24,b.q.c,'#fff',3);d.txt(c,b.q.l,b.x-DW/2,FY+59,32,'#fff',40,'center',900)}});
  else{const a=this.sort();this.tile(c,s.x0,FY-DH/2,0,null);if(s.lv<3&&!s.duel)[{x:s.x0},...a].forEach((q,i)=>{const nx=i<a.length?a[i].x:this.bell(),ok=nx-q.x<LIM;c.beginPath();c.arc(q.x+DW/2,FY,DH,-Math.PI/2,-.35);c.strokeStyle=ok?'#e0a100':'#d62f35';c.lineWidth=3;c.setLineDash([6,8]);c.stroke();c.setLineDash([])});
    a.forEach(q=>{this.tile(c,q.x,FY-DH/2,0,q);d.circ(c,q.x,FY+58,s.drag===q?28:24,q.c,'#fff',3);d.txt(c,q.l,q.x,FY+59,32,'#fff',40,'center',900);if(q.ok)d.txt(c,'✓',q.x,FY-DH-16,34,'#1f8a4c')})}
  d.txt(c,'START',s.x0,FY+58,28,'#fff')}
};return g})());
