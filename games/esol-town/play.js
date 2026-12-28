// Screens for collecting words and for the quick games, and the marks over words and friends in the town.
// The words and questions are in words.js, and the friends' chats are in friends.js. game.js calls Play.init once the town is ready.
window.Play = (() => {
  const $ = id => document.getElementById(id), { PLACES, choices, same, ORDER, REPLIES, hear } = Words, { LEVELS } = Content;
  let api, spots = [], bubbles = [];
  const level = () => api.mem.level, rate = () => [0, 0.8, 0.9, 1][level()], el = (...a) => api.el(...a), key = i => `${level()}-${i}`, rnd = n => Math.floor(Math.random() * n), VOICE = { name: 'Word', voice: 'f' };
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const found = () => PLACES.map((p, i) => i).filter(i => api.mem.words[key(i)]);

  // ---------- marks in the town ----------
  function sprite(draw, size) {
    const c = document.createElement('canvas'); c.width = c.height = 128; draw(c.getContext('2d')); const map = new api.THREE.CanvasTexture(c); map.colorSpace = api.THREE.SRGBColorSpace; const m = new api.THREE.Sprite(new api.THREE.SpriteMaterial({ map, toneMapped: false })); m.scale.setScalar(size); api.scene.add(m); return m;
  }
  const star = g => { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 25 : 56, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(64 + Math.cos(a) * r, 68 + Math.sin(a) * r); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = '#14261f'; g.stroke(); g.fillStyle = '#ffd23c'; g.fill(); };
  const bubble = g => { g.beginPath(); g.roundRect(10, 16, 108, 72, 26); g.moveTo(44, 84); g.lineTo(44, 116); g.lineTo(78, 84); g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = '#14261f'; g.stroke(); g.fillStyle = '#fff'; g.fill(); g.fillStyle = '#0b4a3a'; for (const x of [38, 64, 90]) { g.beginPath(); g.arc(x, 52, 8, 0, 7); g.fill(); } };
  function init(a) {
    api = a; const m = api.mem; m.words = m.words || {}; m.pals = m.pals || {}; m.best = m.best || {}; m.tasks = m.tasks || 0;
    spots = PLACES.map((p, i) => { const s = { kind: 'word', i, x: p.x, z: p.z, mark: sprite(star, 0.62) }; s.mark.position.set(p.x, 1.25, p.z); api.town.spots.push(s); return s; });
    bubbles = api.town.walkers.filter(w => Friends.LIST[w.name]).map(w => ({ w, mark: sprite(bubble, 0.7) }));
  }
  // Every frame. A star goes when its word is found. A friend with something new to say has a speech bubble.
  function tick(me) {
    for (const s of spots) { s.off = !!api.mem.words[key(s.i)]; s.mark.visible = !s.off && Math.hypot(s.x - me.x, s.z - me.z) < 60; }
    for (const b of bubbles) { b.mark.visible = !b.w.event && b.w.model.visible && !!ready(b.w.name); if (b.mark.visible) b.mark.position.set(b.w.x, 2.45, b.w.z); }
  }

  const hide = () => { [...spots, ...bubbles].forEach(s => { s.mark.visible = false; }); }; // for a photograph

  // ---------- friends ----------
  // The next chat is ready after you have done something else, or after four minutes.
  function ready(name) {
    const f = Friends.LIST[name], p = api.mem.pals[name] || {}; if (!f || f.level !== level() || (p.n || 0) >= f.chats.length) return null;
    return !p.n || api.mem.tasks > p.tasks || Date.now() - p.at > 240000 ? f : null;
  }
  const next = name => (ready(name) ? Friends.chat(name, api.mem.pals[name], api.mem.name) : null);
  function finished(c, turns) { // after any task. c = the task
    const m = api.mem; m.tasks++; if (c.kind !== 'friend') return; const { name, ...facts } = Friends.remember(c, turns), old = m.pals[c.who] || {}; if (name) m.name = name;
    m.pals[c.who] = { ...old, ...facts, n: Math.max(old.n || 0, +c.id.split('-').pop()), tasks: m.tasks, at: Date.now() };
  }

  // ---------- finding a word ----------
  function word(s) {
    const [w, clue, example] = PLACES[s.i][level()]; api.show('word', 'panel'); $('wclue').textContent = clue; $('wdone').hidden = true; $('wmsg').textContent = ''; $('wopts').textContent = '';
    for (const c of choices(s.i, level())) {
      const b = el('button', c, 'choice'); b.onclick = () => {
        if (!same(c, w)) { b.disabled = true; $('wmsg').textContent = `Not "${c}". Read the clue again and choose another word.`; return; }
        api.mem.words[key(s.i)] = api.mem.words[key(s.i)] || 1; api.save(); $('wopts').textContent = ''; const n = found().length;
        $('wmsg').textContent = `Yes! You have ${n} of ${PLACES.length} words at ${LEVELS[level()]}.`; $('wword').textContent = w; $('wword').classList.remove('hideword'); $('wexample').textContent = example; $('whear').hidden = !Voice.canTalk(); $('whear').onclick = () => Voice.say(`${w}. ${example}`, VOICE, rate());
        $('wspell').value = ''; $('wresult').textContent = ''; $('wdone').hidden = false; $('wspell').oninput = () => $('wword').classList.add('hideword');
        $('wcheck').onclick = () => { if (!$('wspell').value.trim()) return; $('wword').classList.remove('hideword'); if (same($('wspell').value, w)) { api.mem.words[key(s.i)] = 2; api.save(); $('wresult').textContent = 'Correct. You can spell it!'; $('wback').focus({ preventScroll: true }); } else $('wresult').textContent = 'Not quite. Look at the word, then write it again.'; };
        if (api.mem.voice) $('whear').onclick(); if (!api.coarse) $('wspell').focus({ preventScroll: true });
      }; $('wopts').append(b);
    }
    if (!api.coarse) $('wopts').firstChild.focus({ preventScroll: true });
  }
  function book() {
    api.show('book', 'panel'); const list = found(); $('bookcount').textContent = list.length ? `You have found ${list.length} of ${PLACES.length} words at ${LEVELS[level()]}.` : `You have no words at ${LEVELS[level()]} yet. Look for the yellow stars in the town.`; $('booklist').textContent = '';
    for (const i of list) { const [w, clue, example] = PLACES[i][level()], d = el('div', undefined, 'msg'), a = el('div'); a.append(el('b', w), el('span', clue, 'soft'), el('span', example)); d.append(a); if (Voice.canTalk()) { const b = el('button', 'Hear it'); b.onclick = () => Voice.say(`${w}. ${example}`, VOICE, rate()); d.append(b); } $('booklist').append(d); }
    $('bookquiz').hidden = list.length < 4;
  }

  // ---------- jobs ----------
  // The learner stands behind the counter. The customer stands in front of it until the learner goes back to town.
  let shift = null;
  function jobs() {
    api.show('jobs', 'panel'); const m = api.mem; $('wages').textContent = m.wages ? `You have earned ${Jobs.money(m.wages)} so far.` : 'You have not earned any money yet.'; $('joblist').textContent = '';
    for (const s of Jobs.SHIFTS.filter(x => x.level === level())) { const d = m.done[s.id], b = el('button', '', 'stamp' + (d ? ' got' : '')); b.append(el('b', s.title), `${LEVELS[s.level]}. ${d ? Save.text(d) : `${Jobs.money(s.pay.rate)} an hour`}`); b.onclick = () => work(s); $('joblist').append(b); }
  }
  function work(s) {
    leave(); const at = api.town.staff.find(p => p.id === s.staff), a = at.model.rotation.y, fx = Math.sin(a), fz = Math.cos(a), c = api.town.makePerson(s.who), x = at.x + fz * 1.1, z = at.z - fx * 1.1;
    c.position.set(x + fx * 2.7, 0.08, z + fz * 2.7); c.rotation.y = a + Math.PI; api.scene.add(c); shift = { model: c, back: api.place(x, z, a) }; api.startTalk({ ...s, kind: 'job' }, { name: s.who.name, job: s.who.job || 'customer', voice: s.who.voice });
  }
  function leave() { if (!shift) return; api.scene.remove(shift.model); shift.back(); shift = null; } // also called whenever the learner goes back to walking
  function payslip(s) { const p = Jobs.payslip(s); api.mem.wages = Math.round(((api.mem.wages || 0) + p.net) * 100) / 100; api.save(); game = { id: 'pay', ...p, i: 0, good: 0 }; api.show('game', 'panel'); $('gtitle').textContent = 'Your payslip'; ask(); }

  // ---------- home ----------
  // part = the corner of the house where the learner is standing, or nothing when it is opened from the menu.
  function home(part) {
    api.show('home', 'panel'); const m = api.mem, own = x => x.level === level(), card = (box, x, note, go) => { const b = el('button', '', 'stamp' + (note ? ' got' : '')); b.append(el('b', x.title), note || 'Not done yet'); b.onclick = go; $(box).append(b); };
    for (const [box, what, list] of [['homepost', 'Read your post', Home.POST], ['homemoney', 'Plan your money', Home.MONEY]]) { $(box).textContent = ''; for (const x of list.filter(own)) { const d = m.exam[`${x.id}-${level()}`]; card(box, x, d ? 'Done' : '', () => api.read({ ...x, what, backTo: 'Back to your home', back: () => home(part) })); } }
    $('homerepairs').textContent = ''; for (const x of Home.REPAIRS.filter(own)) { const d = m.done[x.id]; card('homerepairs', x, d ? Save.text(d) : '', () => api.startTalk(x, x.who)); }
    if (part) $('home' + part).previousElementSibling.scrollIntoView({ block: 'start' });
  }

  // ---------- trains ----------
  function train() { const t = Trains.journey(level(), rnd); game = { id: 'train', ...t, i: 0, good: 0 }; api.show('game', 'panel'); $('gtitle').textContent = 'Catch a train'; ask(); }

  // ---------- quick games ----------
  const GAMES = {
    order: ['Word order', 'Put the words in order to make a sentence.', () => shuffle(ORDER[level()]).slice(0, 8)],
    reply: ['Best reply', 'Choose the best thing to say.', () => shuffle(REPLIES[level()]).slice(0, 8)],
    hear: ['Listen carefully', 'Listen to times, prices, days and numbers.', () => Array.from({ length: 8 }, () => hear(level(), rnd))],
    slips: ['My corrections', 'Correct the mistakes that you made before.', () => shuffle(api.mem.slips).slice(0, 8)],
    words: ['My words', 'Remember the words that you found in the town.', () => shuffle(found()).slice(0, 8)],
  };
  let game = null;
  function games() {
    game = null; api.show('games', 'panel'); $('gamelevel').textContent = `These are ${LEVELS[level()]} games. Each game has up to eight questions.`; $('gamelist').textContent = '';
    for (const [id, [title, what]] of Object.entries(GAMES)) {
      const best = api.mem.best[id + level()], off = id === 'slips' ? !api.mem.slips.length : id === 'hear' ? !Voice.canTalk() : id === 'words' && found().length < 4, b = el('button', '', 'stamp' + (best ? ' got' : '')); b.append(el('b', title), off ? (id === 'slips' ? 'You have no mistakes to practise now.' : id === 'hear' ? 'This browser has no voices.' : 'Find four words in the town first.') : what + (best ? ` Best: ${best[0]} of ${best[1]}` : '')); b.disabled = off; b.onclick = () => start(id); $('gamelist').append(b);
    }
  }
  function start(id) { game = { id, list: GAMES[id][2](), i: 0, good: 0 }; if (!game.list.length) { games(); return; } api.show('game', 'panel'); $('gtitle').textContent = GAMES[id][0]; ask(); }
  function ask() {
    const g = game, x = g.list[g.i]; $('gcount').textContent = `Question ${g.i + 1} of ${g.list.length}`; $('gbody').textContent = ''; $('gmsg').textContent = ''; $('gmsg').className = 'gmsg'; $('gnext').hidden = true; $('gcheck').hidden = true; $('gagain').hidden = $('gwords').hidden = true; $('gscore').hidden = true; $('panel').scrollTop = 0; $('gcount').tabIndex = -1; if (!api.coarse) $('gcount').focus({ preventScroll: true });
    if (g.id === 'pay') { const d = el('dl', undefined, 'slip'); for (const [k, v] of g.rows) d.append(el('dt', k), el('dd', v)); $('gbody').append(d, el('p', x.ask, 'ask')); options(x.o, x.a, '', true); }
    else if (g.id === 'order') order(x); else if (g.id === 'slips') slip(x);
    else if (g.id === 'reply') { $('gbody').append(el('p', x[0], 'line them')); options([x[1], x[2], x[3]], 0, x[4], true); if (api.mem.voice && Voice.canTalk()) Voice.say(x[0], VOICE, rate()); }
    else if (g.id === 'hear' || g.id === 'train') { // the words stay hidden until the learner asks for them, or if there are no voices
      if (g.id === 'train') { const d = el('dl', undefined, 'slip'); d.append(el('dt', 'Your ticket'), el('dd', g.to), el('dt', 'Your train'), el('dd', g.time)); $('gbody').append(d); }
      const words = el('p', x.say, 'line them'), can = Voice.canTalk(), say = () => Voice.say(x.say, g.id === 'train' ? { name: 'Station', voice: 'f' } : VOICE, rate()), show = () => { words.hidden = false; $('gwords').hidden = true; }; words.hidden = can; $('gbody').append(words, el('p', x.ask, 'ask')); options(x.o, x.a, x.why || '', false);
      $('gagain').hidden = $('gwords').hidden = !can; $('gagain').onclick = say; $('gwords').onclick = show; if (can) say();
    }
    else { const [w, clue] = PLACES[x][level()], c = choices(x, level()); $('gbody').append(el('p', clue, 'line them')); options(c, c.indexOf(w), '', true); }
  }
  function options(list, right, why, mix) {
    const box = el('div', undefined, 'choices'), all = list.map((t, i) => ({ t, ok: i === right })); for (const o of mix ? shuffle(all) : all) { const b = el('button', o.t, 'choice'); b.onclick = () => { box.querySelectorAll('button').forEach((k, i) => { k.disabled = true; }); b.classList.add(o.ok ? 'yes' : 'no'); if (!o.ok) [...box.children].find(k => k.textContent === list[right]).classList.add('yes'); mark(o.ok, (o.ok ? '' : `The answer is "${list[right]}". `) + why); }; box.append(b); } $('gbody').append(box);
  }
  // A mistake from an earlier task. The learner writes it correctly. After two right answers, it does not come back.
  function slip(x) {
    const i = el('input'), l = el('label', 'Write it correctly.'); i.maxLength = 160; i.autocomplete = 'off'; i.spellcheck = false; l.append(i); $('gbody').append(el('p', 'You wrote this, but it has a mistake:'), el('p', x.said, 'line me'), l); $('gcheck').hidden = false; if (!api.coarse) i.focus({ preventScroll: true });
    const flat = t => t.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
    $('gcheck').onclick = () => { if (!i.value.trim()) return; const ok = x.better.split(' / ').some(b => flat(i.value) === flat(b)); i.disabled = true; $('gcheck').hidden = true; x.n = ok ? (x.n || 0) + 1 : 0; if (x.n > 1) { api.mem.slips = api.mem.slips.filter(s => s !== x); api.mem.fixed = (api.mem.fixed || 0) + 1; } api.save(); mark(ok, `${ok ? '' : `It should be: "${x.better}". `}${x.why}${x.n > 1 ? ' You know this one now.' : ''}`); };
    i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); $('gcheck').click(); } };
  }
  function addSlips(list) { for (const { said, better, why } of list) { const old = api.mem.slips.find(s => s.better === better); if (old) old.n = 0; else api.mem.slips.push({ said, better, why, n: 0 }); } api.mem.slips = api.mem.slips.slice(-30); }
  const bare = t => t.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
  const rightOrder = (x, said) => x.split('|').some(s => { const b = bare(s), t = bare(said); return b === t || (b.endsWith(' please') && t === 'please ' + b.slice(0, -7)); });
  function order(x) {
    const full = x.split('|')[0], end = full.slice(-1), parts = full.slice(0, -1).replace(/,/g, '').split(' ').map((t, i) => (i || /^I('|$)/.test(t) ? t : t.toLowerCase())); let mixed = shuffle(parts); if (rightOrder(x, mixed.join(' '))) mixed = [...parts].reverse();
    const line = el('div', undefined, 'tiles made'), pool = el('div', undefined, 'tiles'), used = []; $('gbody').append(line, pool); line.setAttribute('aria-live', 'polite');
    const draw = at => { line.textContent = pool.textContent = ''; used.forEach((k, n) => { const b = el('button', mixed[k]); b.onclick = () => { used.splice(n, 1); draw(k); }; line.append(b); }); line.append(el('span', end)); mixed.forEach((t, k) => { const b = el('button', t); b.disabled = used.includes(k); b.onclick = () => { used.push(k); draw(k); }; pool.append(b); }); $('gcheck').hidden = used.length < mixed.length; if (at === undefined || api.coarse) return; const all = [...pool.children], to = $('gcheck').hidden ? all.slice(at).find(b => !b.disabled) || all.find(b => !b.disabled) : $('gcheck'); to.focus({ preventScroll: true }); }; // keep the keyboard's place
    draw(); $('gmsg').textContent = 'Press the words in the right order. Press a word again to take it out.';
    $('gcheck').onclick = () => { const ok = rightOrder(x, used.map(k => mixed[k]).join(' ')); $('gcheck').hidden = true; $('gbody').querySelectorAll('button').forEach(b => { b.disabled = true; }); mark(ok, ok ? '' : `One right answer: ${full}`); };
  }
  function mark(ok, text) {
    const g = game; if (ok) g.good++; $('gmsg').textContent = (ok ? 'Yes, that\'s right. ' : 'Not this time. ') + text; $('gmsg').className = 'gmsg ' + (ok ? 'yes' : 'no'); $('gnext').hidden = false; $('gnext').textContent = g.i + 1 < g.list.length ? 'Next question' : 'See your score'; $('gnext').focus({ preventScroll: true });
    $('gnext').onclick = () => { Voice.stop(); g.i++; if (g.i < g.list.length) ask(); else over(); };
  }
  function over() {
    const g = game, pay = g.id === 'pay', k = g.id + level(), old = api.mem.best[k]; if (!old || g.good / g.list.length >= old[0] / old[1]) api.mem.best[k] = [g.good, g.list.length]; api.mem.tasks++; api.save();
    $('gcount').textContent = 'Finished'; $('gbody').textContent = ''; $('gmsg').textContent = ''; $('gmsg').className = 'gmsg'; $('gagain').hidden = $('gwords').hidden = true; $('gscore').hidden = false; $('gnum').textContent = `${g.good}/${g.list.length}`; $('gwhat').textContent = g.good === g.list.length ? 'Every answer was right!' : 'Play again to get a better score. The questions change.'; if (pay) $('gwhat').textContent = `You have earned ${Jobs.money(api.mem.wages)} so far.`; if (g.id === 'train') { api.mem.done['train-' + level()] = 1; if (g.good * 2 >= g.list.length) api.did('train-' + level()); api.save(); $('gwhat').textContent = g.good === g.list.length ? `You arrived in ${g.to}. You understood everything!` : `You arrived in ${g.to} in the end. Take another train to get a better score.`; } $('gnext').textContent = pay ? 'Back to town' : g.id === 'train' ? 'Take another train' : 'Play again'; $('gnext').hidden = false; $('gnext').onclick = () => (pay ? api.walk() : g.id === 'train' ? train() : start(g.id)); { const more = g.id === 'train' && api.after('train-' + level()); if (more) { $('gnext').textContent = 'Next task'; $('gnext').onclick = more; } } $('gnext').focus({ preventScroll: true });
  }
  document.addEventListener('DOMContentLoaded', wire); if (document.readyState !== 'loading') wire();
  function wire() {
    $('wback').onclick = $('bookback').onclick = $('gamesback').onclick = () => { Voice.stop(); api.walk(); }; $('jobsback').onclick = $('homeback').onclick = () => api.walk(); $('gleave').onclick = () => { Voice.stop(); if (game && (game.id === 'pay' || game.id === 'train')) api.walk(); else games(); }; $('bookquiz').onclick = () => start('words'); $('wspell').onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('wcheck').click(); } };
  }
  return { addSlips, home, train, jobs, work, leave, payslip, init, tick, hide, next, finished, word, book, games, start, rightOrder, found, count: () => PLACES.length };
})();
