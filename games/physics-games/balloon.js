/* SPELLING BALLOON: heat makes the balloon rise and it is slow to change direction. Fly into the right letters.
   Word format: "clue|w[right:wrong,wrong]rd" - each [ ] is a gate with three bubbles; the other letters are given. */
SG.add((()=>{
const{fx,ui,d,snd,shuffle,clamp}=SG;
const WORDS={
E1:["The day after Tuesday|W[e:a,i]d[n:m,s][e:i,a]sday","The month after January|Feb[r:l,w][u:o,a][a:e,i]ry","7 + 1|[ei:ay,ai]g[h:k,t]t","Your mother's daughter|s[i:e,a]st[e:a,i]r","Your father's brother|[u:a,o]nc[le:el,al]","You sleep in this room|b[e:a,i]dr[oo:u,ou]m","10 x 4|f[or:our,ore]t[y:ie,ey]","The first meal of the day|br[ea:e,i]kf[a:i,e]st","Apples and oranges|fr[ui:oo,u]t","It is not Saturday. It is the next day.|S[u:a,o]nd[ay:ey,ai]"],
E2:["Very nice to look at|b[eau:ue,ou]t[i:y,e]f[ul:ull,ol]","You borrow books here|l[i:e,y]b[r:l,a][ary:ery,ury]","Not the same|di[ff:f,v][e:a,i]r[ent:ant,int]","The day before today|y[e:a,i]st[er:ar,ir]d[ay:ey,ai]","The person who lives next door|n[ei:ie,ay]g[h:t,k]b[our:er,or]","You eat with friends here|rest[au:o,ua]r[a:e,o]nt","It gives a reason: I'm late, … I missed the bus|bec[au:o,ua][se:s,ze]","Not cheap|exp[e:a,i]n[s:c,z][ive:ave,if]","Not safe|dang[er:ar,ir][ous:us,ose]","The number after eleven|tw[el:al,le][ve:f,fe]"],
E3:["A place to live or stay|a[cc:c,k]o[mm:m,n]odation","You must have it|ne[c:cc,s]e[ss:s,c]ary","At once, without waiting|i[mm:m,n]ed[iate:eate,iet]l[y:ey,ie]","You make this to see a doctor|a[pp:p,b][oi:io,oy]ntm[ent:ant,int]","The people who run a country|gov[ern:er,en]m[ent:ant,int]","Air, land and sea around us|envir[on:o,en]m[ent:ant,int]","To get something that was sent to you|r[e:i,a]c[ei:ie,ea]v[e:,ed]","With a good result|su[cc:c,ss]e[ss:s,c]f[ul:ull,ol]","A strong wish to know things|cur[i:e,y]os[ity:aty,ety]","A person who works with you|coll[ea:ee,e]g[ue:,e]"],
L1:["To say that something is good and worth trying|re[c:cc,k]o[mm:m,n][e:a,i]nd","Not joined; on its own|s[e:i,a]p[a:e,i]r[ate:ete,at]","A plan that shows times and dates|s[ch:k,c]ed[ule:uel,ul]","Red in the face because of a mistake|emba[rr:r,l]a[ss:s,c][ed:t,id]","A list of questions to fill in|questi[onn:on,en][aire:are,air]","The beat in music|r[h:y,i]yt[hm:em,um]","It tells you what is right and wrong|cons[ci:i,che][ence:ance,ense]","It happened|o[cc:c,k]u[rr:r,l]ed","A person trained for a job such as law|profe[ss:s,c]ion[al:el,ul]","Three months of the year; also a taste|s[ea:ee,ie]s[on:en,an]ing"],
L2:["Communication between two groups|l[iai:ia,ai]s[on:en,an]","The work of keeping something in good condition|m[ai:ei,a]nt[e:ai,a]n[ance:ence,anse]","A special right or advantage|priv[i:e,a]l[e:i,a][ge:dge,j]","So important that you cannot do without it|indispens[a:i,e]b[le:el,al]","Very careful and hard-working|cons[ci:i,che]ent[ious:ous,eous]","To have enough space for; to adapt to|a[cc:c,k]o[mm:m,n][o:a,i]date","An army officer below a captain|l[ieu:eiu,ue]ten[ant:ent,unt]","Likely to cause public argument|contr[o:a,e]ver[sial:cial,tial]","Directly connected to the subject|p[er:ur,or]tin[ent:ant,int]","Annoying and causing trouble or damage|mis[chie:chei,che]v[ous:ious,eous]"]};
/* fix: "seasoning" has its own clue */
WORDS.L1[9]="Salt, pepper and herbs|s[ea:ee,ie]s[on:en,an]ing";
const BX=250,ROW=[118,300,482],LIVES=5,N=5;
const parse=w=>{const[clue,t]=w.split('|');return{clue,p:t.split(/(\[[^\]]*\])/).filter(Boolean).map(x=>{const m=x.match(/^\[([^:]*):([^\]]*)\]$/);return m?{r:m[1],o:m[2].split(',')}:{t:x}})}};
const g={K:{ROW},id:'balloon',name:'Spelling Balloon',blurb:'Fly into the right letters and spell the word.',warm:60,grabSpace:true,view:[0,8,1200,690],WORDS,parse,
how:['Read the clue and look at the word. Some letters are missing.','Hold the burner, or the space bar, to go up. Let go to come down. The balloon is slow to change, so think ahead.','Fly into the bubble with the correct letters. A dash (–) means “no letter here”.'],
desc:{E1:'Days, family, everyday words',E2:'beautiful, library, because…',E3:'necessary, receive, government…',L1:'recommend, separate, rhythm…',L2:'liaison, maintenance, privilege…'},
start(lv){const i=SG.lvi();this.s={lv:i,ws:shuffle(WORDS[lv]).slice(0,N).map(parse),k:-1,lives:LIVES,miss:0,y:300,v:0,T:.8,fire:false,sp:[2.5,2.7,2.9,3.1,3.3][i],sc:0,gate:null,cl:Array.from({length:9},(_,i)=>({x:i*190-100,y:40+((i*137)%420),z:.4+(i%3)*.25})),hurt:0};this.next()},
next(){const s=this.s;s.k++;if(s.k>=N){s.mode='end';return ui.end(true,s.lives>=5&&s.miss<=3?3:s.lives>=3?2:1,'All five words are right!',`You had ${s.lives} of ${LIVES} chances left.${s.miss?` You flew past the letters ${s.miss} ${s.miss===1?'time':'times'}.`:''}`)}
  s.w=s.ws[s.k];s.i=0;s.mode='fly';s.gate=null;s.wait=s.k?40:110;this.skip();ui.task(s.w.clue);this.showWord();ui.lives(s.lives,LIVES);ui.prog(`Word ${s.k+1} of ${N}`);
  ui.tip('burn','Hold the button, the space bar or the screen to go up. Let go to come down.');const[b]=ui.buttons([['Hold for heat',null,'go']]);if(b){b.addEventListener('pointerdown',e=>{e.preventDefault();s.fire=true});for(const e of['pointerup','pointerleave','pointercancel'])b.addEventListener(e,()=>s.fire=false)}},
skip(){const s=this.s;while(s.i<s.w.p.length&&s.w.p[s.i].t!==undefined)s.i++},
showWord(){ui.board('<b>'+this.word().map(p=>p.gap?`<i class="gap${p.now?'':' off'}">${p.now?'?':'&nbsp;'}</i>`:`<span class="${p.done?'done':''}">${p.t}</span>`).join('')+'</b>',{dock:'under',share:.17,max:104,cls:'word'})},
word(){const s=this.s;return s.w.p.map((p,i)=>p.t!==undefined?{t:p.t}:i<s.i?{t:p.r||'',done:1}:{gap:1,now:i===s.i})},
full(){return this.s.w.p.map(p=>p.t??p.r).join('')},
spawn(){const s=this.s,p=s.w.p[s.i];s.gate={x:1290,b:shuffle([p.r,...p.o]).map((t,i)=>({t,y:ROW[i],a:Math.random()*6})),hit:false}},
step(){const s=this.s;s.sc++;if(s.hurt>0)s.hurt--;
  /* hot air: the burner heats, the air cools, and lift depends on the heat */
  s.T=clamp(s.T+(s.fire?.021:0)-.0088*s.T,0,1.7);if(s.fire){ui.tipped('burn');if(s.sc%7===0)SG.noise(.12,.07,500)}
  s.v+=(-(s.T-.8)*.17-s.v*.034);s.y+=s.v;if(s.y<62){s.y=62;s.v=Math.max(0,s.v)}if(s.y>520){s.y=520;s.v=Math.min(0,-s.v*.3);s.T=Math.max(s.T,.62)}
  if(s.mode==='fly'){if(!s.gate){if(--s.wait<=0)this.spawn()}else{const G=s.gate;G.x-=s.sp;if(!G.hit)for(const b of G.b){const by=b.y+Math.sin(s.sc/26+b.a)*7;if(Math.hypot(G.x-BX,by-s.y)<88){G.hit=true;this.take(b,G.x,by);break}}
      if(s.gate&&G.x<-60){if(!G.hit){s.miss++;ui.say('You missed the letters. They are coming again.');}s.gate=null;s.wait=20}}}
  else if(s.mode==='done'&&--s.t<=0)this.next()},
take(b,x,y){const s=this.s,p=s.w.p[s.i];s.gate.b=s.gate.b.filter(q=>q!==b);if(b.t===p.r){snd.good();fx.burst(x,y,['#fff','#ffd23c','#8fd6ff'],24,7);s.i++;this.skip();this.showWord();s.gate=null;s.wait=26;
    if(s.i>=s.w.p.length){s.mode='done';s.t=120;snd.win();fx.pop(this.full(),620,300,'#ffd23c',70);fx.burst(620,300,['#ffd23c','#fff','#e4572e','#2fa08c'],60,11);ui.note('Well spelt!')}}
  else{s.lives--;s.hurt=30;s.v+=1.6;snd.bad();fx.shake(9);fx.burst(x,y,['#a81f26','#fff'],20,6);ui.lives(s.lives,LIVES);ui.miss(`${this.full()}: ${s.w.clue}`);
    if(s.lives<=0){s.mode='end';return ui.end(false,0,'The balloon is down',`The word was “${this.full()}”. You finished ${s.k} of ${N} words.`)}
    ui.say(b.t?`Not “${b.t}”. Try again: the letters are coming back.`:'There is a letter here. Try again.','bad',2600);s.gate=null;s.wait=50}},
down(){this.s.fire=true},up(){this.s.fire=false},key(k,dn){if(k===' '||k==='ArrowUp')this.s.fire=dn},
scene(c){const s=this.s;d.sky(c,'#54b3e8','#d8f1fb');d.circ(c,1050,100,56,'#fff6c2');
  for(const q of s.cl){const x=((q.x-s.sc*q.z)%1700+1700)%1700-250;c.fillStyle='#ffffffd0';for(const[a,b,r]of[[0,0,34],[38,8,26],[-38,9,24]]){c.beginPath();c.arc(x+a*q.z*1.6,q.y+b,r*q.z*1.5,0,7);c.fill()}}
  for(const[sp,y,h,col]of[[.35,520,60,'#9fd3a3'],[.7,565,42,'#6fb97b'],[1.3,602,24,'#4a9a5c']]){c.fillStyle=col;c.beginPath();c.moveTo(-2000,2000);for(let x=-2000;x<=3200;x+=30)c.lineTo(x,y+Math.sin((x+s.sc*sp)/140)*h*.5+Math.sin((x+s.sc*sp)/57)*h*.25);c.lineTo(3200,2000);c.fill()}
},
bub(c,b,x,y,k=1){c.save();c.translate(x,y);c.scale(k,k);x=y=0;d.circ(c,x,y,58,'#ffffffee','#21182e',5);c.beginPath();c.arc(x-20,y-21,20,3.4,4.7);c.strokeStyle='#8fd6ff';c.lineWidth=5;c.stroke();d.txt(c,b.t||'–',x,y,62,'#21182e',98,'center',900);c.restore()},
/* one balloon: q has y, v, hurt and fire */
bal(c,q,x,cols=['#e4472f','#ffd23c','#e4472f','#ffd23c','#e4472f']){c.save();c.translate(x+(q.hurt?Math.sin(q.hurt)*5:0),q.y);c.rotate(clamp(q.v*.02,-.12,.12));
  c.save();c.beginPath();c.arc(0,-6,52,Math.PI*.86,Math.PI*.14);c.lineTo(13,62);c.lineTo(-13,62);c.closePath();c.clip();for(let i=0;i<5;i++){c.fillStyle=cols[i];c.beginPath();const a=[-60,-34,-12,12,34,60];c.moveTo(a[i]*.25,64);c.quadraticCurveTo(a[i]*1.5,0,a[i]*.6,-64);c.lineTo(a[i+1]*.6,-64);c.quadraticCurveTo(a[i+1]*1.5,0,a[i+1]*.25,64);c.fill()}c.restore();
  c.beginPath();c.arc(0,-6,52,Math.PI*.86,Math.PI*.14);c.lineTo(13,62);c.lineTo(-13,62);c.closePath();c.strokeStyle='#21182e';c.lineWidth=4;c.stroke();
  if(q.fire){const f=14+Math.random()*12;d.poly(c,[[-7,74],[7,74],[0,74-f*1.5]],'#ff9d2e');d.poly(c,[[-3,74],[3,74],[0,74-f]],'#fff6c2')}
  d.line(c,-13,62,-13,80,'#21182e',3);d.line(c,13,62,13,80,'#21182e',3);d.rr(c,-19,78,38,24,4,'#b5762e','#21182e',4);c.restore()},
draw(c){const s=this.s;this.scene(c);if(s.gate)for(const b of s.gate.b)this.bub(c,b,s.gate.x,b.y+Math.sin(s.sc/26+b.a)*7);this.bal(c,s,BX);
  /* heat gauge */
  d.rr(c,24,150,30,300,8,'#fff','#21182e',4);const h=s.T/1.7*284;c.fillStyle=s.T>.8?'#ff7a3d':'#6db7e8';c.fillRect(30,444-h,18,h);d.line(c,20,444-.8/1.7*284,58,444-.8/1.7*284,'#21182e',4);d.txt(c,'heat',42,474,28);}
};return g})());
