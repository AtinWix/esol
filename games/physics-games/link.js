/* The connection between the class computer and the phones. It uses free public message relays (MQTT over a secure web socket).
   Everything is encrypted with the game code before it is sent, and nothing is stored. Several relays are used at the same time,
   so the game goes on if one of them is blocked or slow. */
window.Link=(()=>{
const LOCAL=/^(localhost|127\.)/.test(location.hostname);
const RELAYS=LOCAL?[`ws://${location.hostname}:9883`,`ws://${location.hostname}:9884`]:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const E=new TextEncoder,D=new TextDecoder,rid=()=>Math.random().toString(36).slice(2,12);
const str=s=>{const b=E.encode(s);return[b.length>>8,b.length&255,...b]};
const pkt=(h,b)=>{const l=[];let n=b.length;do{let q=n%128;n>>=7;if(n)q|=128;l.push(q)}while(n);const u=new Uint8Array(1+l.length+b.length);u[0]=h;u.set(l,1);u.set(b,1+l.length);return u};
function relay(url,topics,got,state){
  let ws,ok=false,dead=false,wait=1000,buf=new Uint8Array(0),heard=0,tm;
  const set=v=>{if(ok!==v){ok=v;state()}};
  function open(){if(dead)return;try{ws=new WebSocket(url,'mqtt')}catch{return again()}ws.binaryType='arraybuffer';const me=ws;heard=Date.now();buf=new Uint8Array(0);
    ws.onopen=()=>me.send(pkt(0x10,[...str('MQTT'),4,2,0,40,...str('atin'+rid())]));
    ws.onmessage=e=>{heard=Date.now();const a=new Uint8Array(e.data),n=new Uint8Array(buf.length+a.length);n.set(buf);n.set(a,buf.length);buf=n;
      for(;;){if(buf.length<2)return;let i=1,len=0,m=1,q;do{if(i>=buf.length)return;q=buf[i++];len+=(q&127)*m;m*=128}while(q&128);if(buf.length<i+len)return;const h=buf[0],b=buf.slice(i,i+len);buf=buf.slice(i+len);
        const t=h>>4;if(t===2){if(b[1])return me.close();me.send(pkt(0x82,[0,1,...topics.flatMap(x=>[...str(x),0])]))}else if(t===9){wait=1000;set(true)}else if(t===3){const k=b[0]<<8|b[1];got(D.decode(b.slice(2,2+k)),b.slice(2+k+((h>>1&3)?2:0)))}}};
    ws.onclose=()=>{if(me===ws){set(false);again()}};ws.onerror=()=>{try{me.close()}catch{}}}
  function again(){if(dead)return;clearTimeout(tm);tm=setTimeout(open,wait);wait=Math.min(wait*1.7,12000)}
  const beat=setInterval(()=>{if(!ws||ws.readyState>1)return;if(Date.now()-heard>32000){try{ws.close()}catch{}return}if(ok)ws.send(pkt(0xc0,[]))},12000);
  open();
  return{get ok(){return ok},send(t,u){if(ok&&ws.readyState===1)ws.send(pkt(0x30,[...str(t),...u]))},close(){dead=true;clearInterval(beat);clearTimeout(tm);try{ws.close()}catch{}}}}
/* role: 'h' (the class computer) or 'p' (a phone). on(message) is called for every message; up() when the connection changes */
async function open(code,role,on,up=()=>{}){
  const k=new Uint8Array(await crypto.subtle.digest('SHA-256',E.encode('atin-physics-games:'+code))),room='atingames/'+[...k.slice(16,26)].map(x=>x.toString(16).padStart(2,'0')).join('');
  const key=await crypto.subtle.importKey('raw',k.slice(0,16),'AES-GCM',false,['encrypt','decrypt']),me=rid(),echo=room+'/e/'+me;let q=Promise.resolve(),out=Promise.resolve(),lag=120,rs=[];
  const got=(t,u)=>{q=q.then(async()=>{if(t===echo){const r=Date.now()-Number(D.decode(u));if(r>=0&&r<4000)lag=lag*.7+r*.3;return}let m;try{m=JSON.parse(D.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))))}catch{return}on(m)}).catch(e=>console.error(e))};
  const L={get up(){return rs.some(r=>r.ok)},get n(){return rs.filter(r=>r.ok).length},get lag(){return Math.round(lag)},
    send(m){const s=JSON.stringify(m);out=out.then(async()=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,E.encode(s))),u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);rs.forEach(r=>r.send(room+(role==='h'?'/p':'/h'),u))}).catch(e=>console.error(e))},
    /* measure the delay: a message to ourselves */ping(){const u=E.encode(String(Date.now())),r=rs.find(r=>r.ok);r?.send(echo,u)},
    close(){rs.forEach(r=>r.close());rs=[]}};
  rs=RELAYS.map(u=>relay(u,[room+(role==='h'?'/h':'/p'),echo],got,()=>up(L)));return L}
return{open,rid,LOCAL}})();
