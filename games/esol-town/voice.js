// Speaking and listening. The people in the town have recorded British voices, so they sound the same in every browser.
// The recordings are in the voice folder: voice/index.json says where each line is. A line that was not recorded uses Claude's voice or the browser's.
window.Voice = (() => {
  const synth = window.speechSynthesis, Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const onClaude = !!(window.claude && window.claude.use);
  let dictation = null, tts = null, voices = [], change = () => {};
  const load = () => { try { voices = synth ? synth.getVoices().filter(v => /^en/i.test(v.lang)) : []; } catch (e) { voices = []; } };
  load(); if (synth) synth.addEventListener?.('voiceschanged', load);
  if (onClaude) {
    window.claude.use('dictation').then(d => { dictation = d; if (d) wire(d); change(); }).catch(() => {});
    window.claude.use('tts').then(t => { tts = t; }).catch(() => {});
  }

  // ---------- the recordings ----------
  // index: { packs: [file], cast: { name: { text: [pack, first byte, bytes, seconds, level] } } }. Each pack is many short MP3s, one after another.
  const PACE = [0.9, 0.8, 0.9, 1], player = new Audio(), packs = new Map(); player.preservesPitch = true;
  let index = null, broken = false, turn = 0, clipUrl = '';
  const ready = fetch('voice/index.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(j => { index = j; }).catch(() => { broken = true; });
  const pack = i => { if (!packs.has(i)) packs.set(i, fetch('voice/' + index.packs[i]).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(e => { packs.delete(i); throw e; })); return packs.get(i); };
  const castOf = who => who.cast || who.name || (who === 'm' || who.voice === 'm' ? 'man' : 'woman');
  // Some browsers only let a page play sound after a click, so wake the player up on the first one.
  const wake = () => { if (player.paused && !clipUrl) { player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; const p = player.play(); if (p) p.catch(() => {}); } };
  addEventListener('pointerdown', wake, { once: true, capture: true }); addEventListener('keydown', wake, { once: true, capture: true });
  // The clips that make up a text: the whole of it if it was recorded like that, or the longest pieces that were. null = some of it is missing.
  // Train announcements and codes are made of smaller pieces, as they are at a real station. The learner's own name can't be recorded, so it is left out.
  let learner = '';
  function clips(text, who) {
    const own = index && index.cast[castOf(who)]; if (!own) return null; const parts = text.trim().split(/(?<=[.!?])\s+/);
    const all = join(own, parts) || (/^(Word|Station)$/.test(castOf(who)) && join(own, text.trim().split(/\s+/))); if (all || !learner) return all || null;
    const named = new RegExp(`(, )?(?<![\\w'])${learner.replace(/[^\w'-]/g, '')}(?![\\w'])`); if (!parts.some(b => named.test(b))) return null;
    return join(own, parts.map(b => { const m = b.match(named); return !m ? b : m[1] ? b.replace(named, '') : ''; }).filter(Boolean));
  }
  function join(own, bits) {
    const out = [];
    for (let i = 0; i < bits.length;) { let n = bits.length; while (n > i && !own[bits.slice(i, n).join(' ')]) n--; if (n === i) return null; out.push(own[bits.slice(i, n).join(' ')]); i = n; }
    return out.length ? out : null;
  }
  function playClip([p, at, size, seconds, level], rate, mine) {
    return pack(p).then(buf => new Promise((ok, no) => {
      if (mine !== turn) return ok(); if (clipUrl) URL.revokeObjectURL(clipUrl); clipUrl = URL.createObjectURL(new Blob([buf.slice(at, at + size)], { type: 'audio/mpeg' }));
      const speed = Math.max(0.6, Math.min(1.3, rate / PACE[level])), t = setTimeout(ok, 3000 + seconds / speed * 1000), end = f => v => { clearTimeout(t); f(v); };
      player.onended = end(ok); player.onerror = end(no); player.onpause = () => { if (mine !== turn) end(ok)(); }; player.src = clipUrl; player.defaultPlaybackRate = player.playbackRate = speed; player.play().catch(end(no));
    }));
  }
  function warm(who, level) { ready.then(() => { const own = index && index.cast[castOf(who)]; if (own) new Set(Object.values(own).filter(c => c[4] === 0 || c[4] === level).map(c => c[0])).forEach(p => pack(p).catch(() => {})); }); }

  // ---------- voices for anything that was not recorded ----------
  // Choose the most natural voice there is: Edge has "Natural" British voices and Chrome has "Google UK English" ones.
  const HE = /\b(male|ryan|thomas|george|daniel|arthur|alfie|elliot|ethan|noah|oliver|guy|christopher|eric|roger|steffan|brian|andrew|david|mark)\b/i;
  const SHE = /\b(female|sonia|libby|hazel|susan|kate|serena|martha|zira|abbi|bella|hollie|olivia|aria|jenny|michelle|ava|emma|clara|natasha|samantha)\b/i;
  const score = v => { const gb = /GB/i.test(v.lang), nice = /natural|neural|premium|enhanced/i.test(v.name); return nice && gb ? 5 : gb && /google/i.test(v.name) ? 4 : nice ? 3 : gb ? 2 : 1; };
  const number = s => [...(s || '')].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  // Different people get different voices when there are several good ones. The same person always sounds the same.
  function pick(kind, name) {
    const mine = voices.filter(v => (kind === 'm' ? HE : SHE).test(v.name)), list = mine.length ? mine : voices, best = Math.max(...list.map(score)), top = list.filter(v => score(v) === best);
    return top[number(name) % top.length];
  }
  let queue = [], finish = null; // ends the promise of the line being spoken
  function stop() { turn++; try { player.pause(); } catch (e) {} if (finish) finish(); try { synth && synth.cancel(); } catch (e) {} try { tts && tts.stop(); } catch (e) {} }
  const canTalk = () => !broken || !!pick('f') || !!tts;
  // Speaks, and resolves when the words are finished or stopped. The timer covers browsers that never report the end.
  // who is a person ({ name, voice }) or just 'f' or 'm'.
  function say(text, who, rate) {
    stop(); const mine = turn; let done; const over = new Promise(ok => { done = finish = () => { if (finish === done) finish = null; ok(); }; });
    (async () => {
      await ready; if (mine !== turn) return; const list = clips(text, who); if (!list) { window.VoiceMissing?.push([castOf(who), text]); await spare(text, who, rate, mine); return; }
      try { for (const c of list) { await playClip(c, rate, mine); if (mine !== turn) return; } } catch (e) { if (mine === turn) await spare(text, who, rate, mine); }
    })().catch(() => {}).then(() => done());
    return over;
  }
  function spare(text, who, rate) {
    const kind = who.voice || who, name = who.name, before = finish;
    let mine; const over = new Promise(ok => { const t = setTimeout(() => mine(), 2500 + text.length * 110 / rate); mine = finish = () => { clearTimeout(t); ok(); if (finish === mine) finish = null; if (before) before(); }; });
    const v = pick(kind, name);
    if (v && !(tts && score(v) < 5)) { // one sentence at a time, because some Chrome voices stop in the middle of a long text
      const parts = text.split(/(?<=[.!?])\s+/); queue = parts.map((p, i) => { const u = new SpeechSynthesisUtterance(p); u.voice = v; u.lang = v.lang; u.rate = rate; u.pitch = name ? 0.95 + (number(name) % 11) / 100 : 1; u.onerror = () => mine(); if (i === parts.length - 1) u.onend = () => mine(); return u; });
      try { queue.forEach(u => synth.speak(u)); } catch (e) { mine(); }
    } else if (tts) tts.speak(text, { rate, language: 'en', voice: kind === 'm' ? 'rounded' : 'airy' }).then(mine, mine); else mine();
    return over;
  }
  const using = () => { if (!broken) return 'recorded British voices'; const v = pick('f', ''); return v ? v.name : tts ? 'Claude' : 'none on this computer'; };

  // ---------- the learner talking ----------
  let rec = null, cb = null, final = '';
  const live = part => cb && cb.text((final + ' ' + (part || '')).trim());
  function wire(d) {
    d.onPartial(({ text }) => live(text));
    d.onFinal(({ text }) => { final = (final + ' ' + text).trim(); live(); });
    d.onState(({ state }) => { if (cb) cb.state(state === 'listening'); });
  }
  let noMic = false; // a teacher's link can ask for writing only
  const canListen = () => !noMic && (!!dictation || (!onClaude && !!Rec));
  function listen(on) { // call straight from a click
    stop(); cb = on; final = '';
    if (dictation) { dictation.start().catch(e => { on.state(false); on.fail(e && e.code === 'not_granted' ? 'blocked' : 'failed'); }); return; }
    rec = new Rec(); rec.lang = 'en-GB'; rec.interimResults = true; rec.continuous = true;
    const mine = rec; let heard = '';
    rec.onresult = e => { heard = [...e.results].map(r => r[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); if (mine === rec) on.text(heard); };
    rec.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') on.fail(/not-allowed|service/.test(e.error) ? 'blocked' : 'failed'); };
    rec.onend = () => { if (mine === rec) { rec = null; on.state(false); } };
    try { rec.start(); on.state(true); } catch (e) { rec = null; on.state(false); on.fail('failed'); }
  }
  async function hush() { try { if (dictation) await dictation.stop(); else if (rec) rec.stop(); } catch (e) {} }
  function drop() { cb = null; if (dictation) { try { Promise.resolve(dictation.stop()).catch(() => {}); } catch (e) {} } else if (rec) { const r = rec; rec = null; try { r.abort(); } catch (e) {} } }

  return { say, stop, warm, using, canTalk, listen, hush, drop, canListen, set learner(n) { learner = n || ''; }, get noMic() { return noMic; }, set noMic(v) { noMic = v; }, set onchange(f) { change = f; } };
})();
