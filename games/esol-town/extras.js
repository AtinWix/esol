// The save code, the links for teachers, and the tasks that a link opens. Load after shopping.js. game.js calls init and gives them what they need.
window.Save = (() => {
  // Every task that a save code remembers, for each level. The place in the list matters: only ever add new ones at the END, or old codes will be wrong.
  const IDS = {
    1: 'shop-1 chemist-1 super-1 doctor-1 council-1 cinema-1 sports-1 school-1 theatre-1 college-1 canteen-1 police-1 library-1 class-1 fire-1 station-1 cafe-1 football-1 post-1 museum-1 church-1 shop-1b chemist-1b market-1 doctor-1b council-1b super-1b sports-1b school-1b college-1b canteen-1b library-1b class-1b station-1b cafe-1b post-1b museum-1b ev-time ev-bag ev-new ev-read ph-meet ph-soup ph-doctor ph-super sos-1 job-cafe-1 job-shop-1 job-super-1 rep-tap-1 rep-light-1 cp-tutor-1 cp-maths-1 cp-head-1 cp-support-1 cp-classmate-1 list-1 bus-1 train-1 sg-gate-1 sg-station-1 sg-cafe-1 sg-post-1 sg-cinema-1 sg-park-1 sg-library-1 sg-hotel-1 sg-church-1 sg-super-1 sg-football-1 sg-theatre-1 sg-police-1 sg-market-1 post-electric-1 post-bins-1 post-water-1 money-week-1 w0 w1 w2 w3 w4 w5 w6 w7 w8 w9 w10 w11 w12 w13 w14 w15 w16 w17 w18 w19 w20 w21 w22 w23 w24 w25 w26 w27',
    2: 'shop-2 chemist-2 super-2 doctor-2 council-2 cinema-2 sports-2 school-2 theatre-2 college-2 canteen-2 police-2 library-2 class-2 fire-2 station-2 bank-2 football-2 post-2 hotel-2 church-2 shop-2b chemist-2b market-2 doctor-2b council-2b super-2b sports-2b school-2b college-2b canteen-2b library-2b class-2b station-2b bank-2b post-2b hotel-2b ev-dog ev-tourist ev-party ev-super ph-parcel ph-post ph-school ph-match sos-2 job-shop-2 job-cafe-2 job-cinema-2 rep-heat-2 rep-wash-2 cp-tutor-2 cp-maths-2 cp-head-2 cp-support-2 cp-classmate-2 list-2 bus-2 train-2 sg-gate-2 sg-station-2 sg-cafe-2 sg-post-2 sg-cinema-2 sg-park-2 sg-library-2 sg-hotel-2 sg-church-2 sg-super-2 sg-football-2 sg-theatre-2 sg-police-2 sg-market-2 post-gas-2 post-boiler-2 post-phone-2 money-month-2 w0 w1 w2 w3 w4 w5 w6 w7 w8 w9 w10 w11 w12 w13 w14 w15 w16 w17 w18 w19 w20 w21 w22 w23 w24 w25 w26 w27',
    3: 'shop-3 chemist-3 super-3 doctor-3 council-3 cinema-3 sports-3 school-3 theatre-3 college-3 canteen-3 police-3 library-3 class-3 fire-3 station-3 bank-3 football-3 hotel-3 museum-3 church-3 shop-3b chemist-3b market-3 doctor-3b council-3b super-3b sports-3b school-3b college-3b canteen-3b library-3b class-3b station-3b bank-3b hotel-3b museum-3b ev-survey ev-coffee ev-wallet ev-cross ph-boss ph-film ph-job ph-wallet sos-3 job-hotel-3 job-museum-3 job-super-3 rep-damp-3 rep-visit-3 cp-tutor-3 cp-maths-3 cp-head-3 cp-support-3 cp-classmate-3 list-3 bus-3 train-3 sg-gate-3 sg-station-3 sg-cafe-3 sg-post-3 sg-cinema-3 sg-park-3 sg-library-3 sg-hotel-3 sg-church-3 sg-super-3 sg-football-3 sg-theatre-3 sg-police-3 sg-market-3 post-council-3 post-tariff-3 post-prize-3 money-cut-3 w0 w1 w2 w3 w4 w5 w6 w7 w8 w9 w10 w11 w12 w13 w14 w15 w16 w17 w18 w19 w20 w21 w22 w23 w24 w25 w26 w27',
  };
  for (const l in IDS) IDS[l] = IDS[l].split(' ');
  const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', HEADS = ['short', 'long', 'bun', 'scarf', 'turban', 'cap'], $ = id => document.getElementById(id); let api;
  const reading = id => /^(sg|post|money)-/.test(id); // these are kept with the exam tasks
  const sum = s => { let n = 7; for (const c of s) n = (n * 33 + ABC.indexOf(c) + 1) % 1021; return ABC[n >> 5] + ABC[n & 31]; };
  // The code: 2 letters for the level and the character, one letter for every 5 tasks, and 2 letters that catch typing mistakes.
  function make(m) {
    const l = m.level, bits = IDS[l].map(id => (id[0] === 'w' && /^w\d+$/.test(id) ? !!m.words[`${l}-${id.slice(1)}`] : !!(reading(id) ? m.exam[id] : m.done[id]))), look = (l - 1) * 216 + m.skin * 36 + Math.max(0, HEADS.indexOf(m.head)) * 6 + m.top;
    let s = ABC[look >> 5] + ABC[look & 31]; for (let i = 0; i < bits.length; i += 5) s += ABC[[0, 1, 2, 3, 4].reduce((n, k) => n * 2 + (bits[i + k] ? 1 : 0), 0)]; s = s.replace(/0+$/, '').padEnd(2, '0'); return (s + sum(s)).match(/.{1,4}/g).join('-');
  }
  // Put a code back. Nothing that is already done on this computer is lost. Gives back how many tasks were found, or -1 for a wrong code.
  function load(text, m) {
    const t = String(text).toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1'); if (t.length < 4 || /U/.test(t)) return -1; const s = t.slice(0, -2), look = ABC.indexOf(s[0]) * 32 + ABC.indexOf(s[1]), l = Math.floor(look / 216) + 1;
    if (sum(s) !== t.slice(-2) || l > 3 || s.length - 2 > Math.ceil(IDS[l].length / 5)) return -1; let n = 0;
    IDS[l].forEach((id, i) => { const c = s[2 + Math.floor(i / 5)]; if (!c || !(ABC.indexOf(c) >> (4 - i % 5) & 1)) return; n++; if (/^w\d+$/.test(id)) { const k = `${l}-${id.slice(1)}`; m.words[k] = m.words[k] || 1; } else if (reading(id)) m.exam[id] = m.exam[id] || 1; else m.done[id] = m.done[id] || { kept: true, alone: 0, of: 1 }; });
    m.level = l; m.skin = Math.floor(look % 216 / 36) % 5; m.head = HEADS[Math.floor(look % 36 / 6)]; m.top = look % 6; return n;
  }
  const text = d => (d.kept || !d.of ? 'Done' : `Done: ${d.alone} of ${d.of} without help`);
  function open() { api.show('code', 'panel'); $('mycode').textContent = make(api.mem); $('codelevel').textContent = `This short code keeps your ${Content.LEVELS[api.mem.level]} tasks, your words and how you look. It does not keep your name, dates, exam practice or corrections. Your passport file keeps everything.`; $('codemsg').textContent = ''; $('codein').value = ''; }
  function init(a) {
    api = a; $('codeback').onclick = api.walk; $('codefile').onclick = () => Passport.open('keep'); $('codecopy').onclick = async () => { $('codemsg').textContent = await copy(make(api.mem)) ? 'Copied. Paste it into an email or a message to yourself.' : 'Write the code on paper, or take a photo of it.'; };
    $('codeload').onclick = () => { const n = load($('codein').value, api.mem); if (n < 0) { $('codemsg').textContent = 'That code is not right. Check every letter and number, then try again.'; return; } Passport.quiet(); api.save(); api.refresh(); open(); $('codemsg').textContent = `Welcome back! ${n} ${n === 1 ? 'thing is' : 'things are'} back.`; };
    $('codein').onkeydown = e => { if (e.key === 'Enter') $('codeload').click(); };
  }
  async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const x = document.createElement('textarea'); x.value = t; document.body.append(x); x.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (y) {} x.remove(); return ok; } }
  return { init, open, make, load, text, copy, IDS };
})();

window.Teacher = (() => {
  const $ = id => document.getElementById(id), { CHALLENGES, LEVELS, PLACES } = Content, HOME = 'https://atinwix.github.io/esol/games/esol-town/', MOST = 20; let api, picked = [], level = 1, open_ = new Set(['Challenge cards']);
  // Everything that a link can open: [group, id, title, a short note]
  const list = l => { const own = x => x.level === l, S = Exams.SPEAK[l], sets = Exams.SETS, b = n => (n ? 'b' : ''), set = n => `practice set ${n + 1}`; return [
    ...CHALLENGES.filter(own).map(c => ['Challenge cards', c.id, `${PLACES[c.place].short}: ${c.title}`, c.practise]), ['Shopping, buses and trains', 'list-' + l, 'Shopping trip in the supermarket', 'reading labels, adding up prices'], ['Shopping, buses and trains', 'bus-' + l, 'Take the bus', 'buying a ticket, listening for a stop'], ['Shopping, buses and trains', 'train-' + l, 'Catch a train', 'listening to announcements'], ...More.SOS.filter(own).map(x => ['999 practice', x.id, x.title.replace('Practise a ', ''), 'speaking in an emergency']),
    ...Life.PHONE.filter(own).map(x => ['Phone tasks', x.id, x.title, { call: 'a phone call', voicemail: 'listening to a message', text: 'reading and writing messages' }[x.kind]]), ...Jobs.SHIFTS.filter(own).map(x => ['Jobs', x.id, x.title, 'serving a customer, then reading a payslip']), ...Life.EVENTS.filter(own).map(x => ['Street surprises', x.id, x.title, 'an unplanned conversation']), ...Home.REPAIRS.filter(own).map(x => ['Repairs at home', x.id, x.title, 'phoning about a problem']),
    ...Life.SIGNS.map(x => ['Signs to read', `${x.id}-${l}`, x.title, 'a sign or notice, with three questions']), ...[...Home.POST, ...Home.MONEY].filter(own).map(x => ['Letters, bills and money', `${x.id}-${l}`, x.title, 'reading, with questions']),
    ...sets.flatMap((_, n) => S.names.map((t, i) => ['Exam practice: speaking and listening', `s${l}${i + 1}${b(n)}`, `Task ${i + 1}: ${t}`, set(n)])), ...sets.flatMap((s, n) => s.READ[l].tasks.map((t, i) => ['Exam practice: reading', `r${l}${i + 1}${b(n)}`, `Task ${i + 1}: ${t.title}`, set(n)])), ...sets.flatMap((s, n) => s.PAPERS[l].tasks.map((t, i) => ['Exam practice: writing', `w${l}${i + 1}${b(n)}`, `Task ${i + 1}: ${t.title}`, set(n)]))]; };
  const all = {}, find = id => { for (const l of [1, 2, 3]) all[l] = all[l] || new Map(list(l).map(x => [x[1], x])); return [1, 2, 3].map(l => all[l].get(id)).find(Boolean); }, levelOf = id => (find(id), [1, 2, 3].find(l => all[l].has(id)));
  // Settings that go in the link: [what is remembered, the word in the address, the label, [[the value in the address, what it means, what is remembered], ...]]. The first choice is the usual one, and it is left out of the address.
  const RULES = [
    ['voice', 'voices', 'Voices', [['', 'on'], ['off', 'off, for a room without headphones', false]]],
    ['mode', 'answer', 'Answers', [['', 'students choose'], ['write', 'writing only', 'write'], ['speak', 'start with speaking', 'speak']]],
    ['steps', 'steps', 'Steps', [['', 'one at a time at Entry 2 and 3'], ['all', 'show all of them', true]]],
    ['twists', 'endings', 'Unexpected endings', [['', 'on'], ['off', 'off', false]]],
    ['surprises', 'surprises', 'Surprises and phone calls', [['', 'on'], ['off', 'off', false]]],
  ], chosen = Object.fromEntries(RULES.map(r => [r[0], 0]));
  const link = (ids, rules = {}) => HOME + '?tasks=' + ids.join(',') + RULES.map(([k, word, , o]) => (rules[k] ? `&${word}=${o[rules[k]][0]}` : '')).join('');
  // What the address of the page asks for: { set: { voice: false, ... }, writing: true if the microphone is off }
  function rules(search) { const out = {}; let q; try { q = new URLSearchParams(search); } catch (e) { return { set: out, writing: false }; } for (const [k, word, , o] of RULES) { const hit = o.find(x => x[0] && x[0] === q.get(word)); if (hit) out[k] = hit[2]; } return { set: out, writing: out.mode === 'write' }; }
  function open() { level = api.mem.level; picked = []; draw(); api.show('teacher', 'panel'); }
  function draw() {
    $('tlevels').textContent = ''; for (const l of [1, 2, 3]) { const b = api.el('button', LEVELS[l]); b.setAttribute('aria-pressed', l === level); b.onclick = () => { level = l; draw(); $('tlevels').children[l - 1].focus(); }; $('tlevels').append(b); }
    const box = $('tlist'); box.textContent = ''; const groups = new Map(); for (const x of list(level)) groups.set(x[0], [...(groups.get(x[0]) || []), x]);
    for (const [g, items] of groups) {
      const d = api.el('details'), s = api.el('summary'), name = () => { const n = items.filter(x => picked.includes(x[1])).length; s.textContent = `${g} (${n ? `${n} of ${items.length} chosen` : items.length})`; }; name(); d.open = open_.has(g); d.ontoggle = () => { if (d.open) open_.add(g); else open_.delete(g); }; d.append(s);
      for (const [, id, title, note] of items) { const a = api.el('label', undefined, 'opt'), i = api.el('input'), t = api.el('span'); i.type = 'checkbox'; i.checked = picked.includes(id); i.onchange = () => { if (i.checked && picked.length >= MOST) { i.checked = false; $('tmsg').textContent = `A link can hold ${MOST} tasks.`; return; } picked = i.checked ? [...picked, id] : picked.filter(x => x !== id); name(); show(); }; t.append(api.el('b', title), ' ', api.el('span', note, 'soft')); a.append(i, t); d.append(a); }
      box.append(d);
    }
    const R = $('trules'); R.textContent = ''; for (const [k, , label, o] of RULES) { const b = api.el('button'), say = () => { b.textContent = `${label}: ${o[chosen[k]][1]}`; b.classList.toggle('dark', chosen[k] > 0); }; say(); b.onclick = () => { chosen[k] = (chosen[k] + 1) % o.length; say(); show(); }; R.append(b); }
    show();
  }
  const now = () => link(picked, chosen);
  function show() {
    const on = picked.length > 0; $('tcount').textContent = on ? `${picked.length} ${picked.length === 1 ? 'task' : 'tasks'}, in this order: ${picked.map(id => find(id)[2]).join('; ')}` : 'Choose one or more tasks. Students will do them in the order that you choose them.';
    for (const id of ['tlink', 'tcopy', 'tclear', 'tboard']) $(id).hidden = !on; $('tlink').textContent = $('tlink').href = on ? now() : ''; $('tmsg').textContent = '';
  }
  // The QR code, for the board. Students point a phone at it. Black on white with a wide edge, so that phones can read it from the back of the room.
  function qr(canvas, text) {
    const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(), edge = 4, k = Math.max(4, Math.floor(1000 / (n + edge * 2))), c = canvas.getContext('2d'); canvas.width = canvas.height = (n + edge * 2) * k; c.fillStyle = '#fff'; c.fillRect(0, 0, canvas.width, canvas.height); c.fillStyle = '#000';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) c.fillRect((x + edge) * k, (y + edge) * k, k, k);
  }
  function board() { qr($('bcode'), now()); $('blevel').textContent = [...new Set(picked.map(levelOf))].sort().map(l => LEVELS[l]).join(' and '); const L = $('btasks'); L.textContent = ''; picked.forEach(id => L.append(api.el('li', find(id)[2]))); L.classList.toggle('many', picked.length > 7); $('board').hidden = false; $('bclose').focus(); }
  const close = () => { $('board').hidden = true; $('tboard').focus(); };
  // The tasks in the address of the page: ?tasks=police-2,sos-2
  const fromLink = search => { try { return [...new Set((new URLSearchParams(search).get('tasks') || '').split(',').map(x => x.trim()).filter(id => find(id)))].slice(0, MOST); } catch (e) { return []; } };
  function init(a) { api = a; $('tback').onclick = api.walk; $('tcopy').onclick = async () => { $('tmsg').textContent = await Save.copy(now()) ? 'Copied. Paste it into Teams or an email.' : 'Right-click the link, then choose "Copy link".'; }; $('tclear').onclick = () => { picked = []; draw(); }; $('tboard').onclick = board; $('bclose').onclick = close; addEventListener('keydown', e => { if (!$('board').hidden && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); } }, true); }
  return { init, open, list, find, link, fromLink, rules, levelOf };
})();
