// A shopping trip in the supermarket: take a list, find the right things on the shelves, and pay at the till. At the end of the file: the progress report.
// The list never names the product. It says what the learner needs it for, so they have to think and read the labels.
window.Shopping = (() => {
  const $ = id => document.getElementById(id), { LEVELS } = Content;
  const AISLES = { fruit: 'Fruit and vegetables', fridge: 'Fridge', bread: 'Bread and cakes', dry: 'Tins, packets and jars', drinks: 'Drinks and snacks', clean: 'Cleaning and bathroom' };
  // id: [aisle, name, price in pence, label]
  const P = {
    apples: ['fruit', 'Apples', 180, 'Bag of 6'], bananas: ['fruit', 'Bananas', 100, 'Bag of 5'], potatoes: ['fruit', 'Potatoes', 150, '2 kg'], carrots: ['fruit', 'Carrots', 80, '1 kg'], onions: ['fruit', 'Onions', 90, 'Bag of 6'], tomatoes: ['fruit', 'Tomatoes', 140, '1 kg'],
    milk1: ['fridge', 'Milk, small', 120, '1 litre'], milk2: ['fridge', 'Milk, large', 170, '2 litres'], soya: ['fridge', 'Soya drink', 160, '1 litre. Made from beans. No milk.'], cheese: ['fridge', 'Cheese', 200, '350 g. Contains milk.'], butter: ['fridge', 'Butter', 220, '250 g. Contains milk.'], eggsA: ['fridge', 'Eggs', 200, '12 eggs. Hens kept indoors.'], eggsB: ['fridge', 'Free-range eggs', 280, '12 eggs. Hens can go outside.'], chickA: ['fridge', 'Chicken pieces', 380, '500 g. Use by Saturday.'], chickB: ['fridge', 'Chicken pieces', 450, '500 g. Use by Monday.'], fish: ['fridge', 'Fish', 500, '2 pieces. Use by Monday.'],
    white: ['bread', 'White bread', 110, 'Large. Contains wheat.'], brown: ['bread', 'Brown bread', 140, 'Large. Contains wheat.'], nutty: ['bread', 'Seed and nut bread', 200, 'Contains wheat and nuts.'], cake: ['bread', 'Birthday cake', 600, 'For 10 people. Contains milk, eggs and wheat.'], biscuits: ['bread', 'Biscuits', 130, '20 biscuits. Contains wheat and milk.'],
    rice1: ['dry', 'Rice, small bag', 180, '1 kg'], rice4: ['dry', 'Rice, large bag', 480, '4 kg'], pasta5: ['dry', 'Pasta, small packet', 90, '500 g. Contains wheat.'], pasta1: ['dry', 'Pasta, large packet', 160, '1 kg. Contains wheat.'], creamy: ['dry', 'Tomato soup', 100, 'Tin. Contains milk.'], lentil: ['dry', 'Lentil soup', 120, 'Tin. Lentils, carrots, water, salt.'], oil: ['dry', 'Cooking oil', 250, '1 litre'], flour: ['dry', 'Flour', 100, '1.5 kg. Contains wheat.'], sugar: ['dry', 'Sugar', 120, '1 kg'], muesli: ['dry', 'Fruit and nut cereal', 240, '500 g. Contains nuts.'], oats: ['dry', 'Oats', 150, '1 kg. No added sugar. No nuts.'],
    tea: ['drinks', 'Tea', 200, '80 bags'], coffee: ['drinks', 'Coffee', 350, '200 g'], juice: ['drinks', 'Orange juice', 180, '1 litre'], cola: ['drinks', 'Cola', 150, '2 litres'], cola0: ['drinks', 'Cola, no sugar', 150, '2 litres. Sugar: 0 g.'], crisps: ['drinks', 'Crisps', 130, '6 small bags'],
    shampoo: ['clean', 'Shampoo', 250, '400 ml'], soap: ['clean', 'Soap', 100, '2 bars'], paste: ['clean', 'Toothpaste', 150, '100 ml'], dishes: ['clean', 'Washing-up liquid', 120, '500 ml. For plates and pans.'], laundry: ['clean', 'Washing powder', 500, '40 washes. For clothes.'], paper4: ['clean', 'Toilet paper, small pack', 220, '4 rolls'], paper9: ['clean', 'Toilet paper, large pack', 405, '9 rolls'], bags: ['clean', 'Bin bags', 160, '20 bags. For rubbish.'], plasters: ['clean', 'Plasters', 200, '30 plasters. For small cuts.'],
  };
  // [what the learner needs, the products that are right, why]
  const NEEDS = {
    1: [
      ['You need something to wash your hair.', ['shampoo'], 'You wash your hair with shampoo.'], ['You want to clean your teeth.', ['paste'], 'You clean your teeth with toothpaste.'], ['Your plates and cups are dirty.', ['dishes'], 'You clean plates with washing-up liquid.'], ['There is no paper in the bathroom.', ['paper4', 'paper9'], 'You need toilet paper.'],
      ['Your son is six today. You want to have a party.', ['cake'], 'We eat a birthday cake at a party.'], ['You cut your finger. It is only a small cut.', ['plasters'], 'You put a plaster on a small cut.'], ['You have cheese. You want to make a sandwich.', ['white', 'brown', 'nutty'], 'You need bread to make a sandwich.'], ['You want to cook an omelette for dinner.', ['eggsA', 'eggsB'], 'You make an omelette with eggs.'],
      ['You want a hot drink in the morning. You don\'t like tea.', ['coffee'], 'Coffee is a hot drink too.'], ['You want some fruit. You don\'t like apples.', ['bananas'], 'Bananas are fruit too.'], ['You want to put your rubbish outside.', ['bags'], 'You put rubbish in bin bags.'], ['You want to make chips.', ['potatoes'], 'You make chips from potatoes.'], ['Your clothes are dirty.', ['laundry'], 'You wash clothes with washing powder.'],
    ],
    2: [
      ['You\'re going to make coffee for a friend who can\'t drink milk.', ['soya'], 'The soya drink is made from beans, and it has no milk in it.'], ['You want some soup, but you can\'t have milk.', ['lentil'], 'The tomato soup contains milk. The lentil soup doesn\'t.'], ['Your daughter can\'t eat nuts. Find a cereal that is safe for her breakfast.', ['oats'], 'The other cereal contains nuts.'], ['You live alone, and your kitchen is very small. You only need a little rice.', ['rice1'], 'The small bag is better for one person.'],
      ['You like cola, but your dentist told you to stop having sugar.', ['cola0'], 'This cola has no sugar in it.'], ['You\'re going to make vegetable soup. You need the vegetable that makes people cry when they cut it.', ['onions'], 'Cutting onions makes people cry.'], ['You haven\'t got anything to put on your toast. You don\'t like cheese.', ['butter'], 'People put butter on toast.'], ['You want to fry some fish. You need something to put in the pan first.', ['oil', 'butter'], 'You need oil or butter to fry food.'],
      ['Six children are coming to your house. You want to give each one a small bag of something to eat.', ['crisps'], 'There are six small bags of crisps in the packet.'], ['You want to make your own bread this weekend.', ['flour'], 'Flour is the main thing that you need to make bread.'], ['You wore your white shirt yesterday, and it got dirty.', ['laundry'], 'You wash clothes with washing powder.'], ['Your hands are dirty after working in the garden.', ['soap'], 'You wash your hands with soap.'], ['You\'re going to cook pasta for eight people, so you need a kilo.', ['pasta1'], 'The large packet is one kilo.'],
    ],
    3: [
      ['Today is Thursday. You\'re planning to cook chicken on Sunday. Choose one that will still be safe to eat.', ['chickB'], 'One packet has to be used by Saturday, so you need the one marked "Use by Monday".'], ['You\'ve run out of toilet paper. Choose the pack that costs less for each roll.', ['paper9'], 'Nine rolls for £4.05 is 45p each. Four rolls for £2.20 is 55p each.'], ['You cook rice every day for a big family. Choose the bag that is better value.', ['rice4'], 'The large bag costs £1.20 a kilo. The small one costs £1.80.'], ['You care about how animals are treated, but you do eat eggs.', ['eggsB'], '"Free-range" means that the hens can go outside.'],
      ['A guest who doesn\'t eat anything from animals is coming for lunch. Find a soup that you could serve.', ['lentil'], 'The tomato soup contains milk, which comes from animals.'], ['You\'ve been told to cut down on sugar, but you\'d still like something sweet and fizzy.', ['cola0'], 'The label says that it contains no sugar.'], ['You get through two litres of milk every couple of days. Choose the better value.', ['milk2'], 'Two litres cost £1.70. Two small ones would cost £2.40.'], ['The frying pan is covered in grease, and water alone won\'t shift it.', ['dishes'], 'Washing-up liquid removes grease.'],
      ['Your colleague has a serious nut allergy. Choose a loaf for the sandwiches that you\'re making together.', ['white', 'brown'], 'The seed and nut bread contains nuts.'], ['You\'re about to paint the living room, and you\'ll be throwing a lot of old things away.', ['bags'], 'You\'ll need bin bags for the rubbish.'], ['You\'d like something filling for breakfast that has no nuts and no added sugar.', ['oats'], 'The label says "No added sugar. No nuts."'], ['Your neighbour has looked after your cat all week. She has a sweet tooth, but you don\'t want to spend more than £2.', ['biscuits'], 'Someone with a sweet tooth likes sweet food. The biscuits cost £1.30.'],
    ],
  };
  const money = p => (p < 100 ? `${p}p` : `£${(p / 100).toFixed(2)}`), rnd = n => Math.floor(Math.random() * n), shuffle = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let api, trip = null, at = null;
  const level = () => api.mem.level, el = (...a) => api.el(...a), total = () => trip.basket.reduce((n, id) => n + P[id][2], 0);
  // The list on the screen while the learner walks round. It stays until the trip is finished or stopped.
  const note = () => trip && !trip.paid && { kind: 'list', title: 'Your shopping list', story: (api.coarse ? 'Tap here to read your list. ' : '') + (trip.basket.length ? `In your basket: ${trip.basket.map(id => P[id][1].toLowerCase()).join('; ')}` : 'Your basket is empty. Walk to the shelves, then pay at the self-checkout.'), steps: trip.needs.map(n => ({ task: n[0] })) };
  function screen(title, text) { api.show('shopping', 'panel'); $('shoptitle').textContent = title; $('shoptext').textContent = text; $('shopbody').textContent = ''; $('shopgo').hidden = $('shopmore').hidden = true; $('panel').scrollTop = 0; }
  const button = (id, text, go) => { $(id).textContent = text; $(id).hidden = false; $(id).onclick = go; };
  function pick() { const used = new Set(), out = []; for (const n of shuffle(NEEDS[level()])) { if (n[1].some(id => used.has(id))) continue; n[1].forEach(id => used.add(id)); out.push(n); if (out.length === 5) break; } return out; }
  function start() { trip = { level: level(), needs: pick(), basket: [], paid: false }; list(); }
  function list() { // at the baskets, or from the menu
    if (trip && (trip.paid || trip.level !== level())) trip = null;
    if (!trip) { screen('Go shopping', 'Take a basket and a shopping list. The list tells you what you need, but not what it is called. Read the labels on the shelves, choose five things, and pay.'); const b = api.mem.best['list' + level()]; if (b) $('shopbody').append(el('p', `Your best score at ${LEVELS[level()]}: ${b[0]} of ${b[1]}`, 'soft')); button('shopgo', 'Take a list', start); return; }
    screen('Your shopping list', 'Find one thing for each line. The list stays on your screen.'); const o = el('ol'); trip.needs.forEach(n => o.append(el('li', n[0]))); $('shopbody').append(o); button('shopgo', 'Start shopping', api.walk); button('shopmore', 'Stop this trip', () => { trip = null; api.walk(); });
  }
  function shelf(a) {
    if (!trip || trip.paid || trip.level !== level()) { list(); return; } at = a; screen(AISLES[a], 'Read the labels. Put what you need in your basket.');
    for (const id in P) { if (P[id][0] !== a) continue; const [, name, price, label] = P[id], d = el('div', undefined, 'msg'), t = el('div'), b = el('button'); t.append(el('b', `${name}, ${money(price)}`), el('span', label, 'soft'));
      const draw = () => { const on = trip.basket.includes(id); b.textContent = on ? 'Take it out' : 'Put it in'; b.className = on ? 'dark' : ''; b.setAttribute('aria-label', `${b.textContent}: ${name}, ${label}`); }; b.onclick = () => { const i = trip.basket.indexOf(id); if (i < 0) trip.basket.push(id); else trip.basket.splice(i, 1); draw(); api.note(); }; draw(); d.append(t, b); $('shopbody').append(d); }
    button('shopgo', 'Back to the shelves', api.walk);
  }
  function till() {
    if (!trip || trip.paid || trip.level !== level()) { list(); return; }
    if (!trip.basket.length) { screen('Self-checkout', 'Your basket is empty. Find something on the shelves first.'); button('shopgo', 'Back to the shelves', api.walk); return; }
    screen('Self-checkout', `You have ${trip.basket.length} ${trip.basket.length === 1 ? 'thing' : 'things'}, and there are five lines on your list. Add up the prices.`);
    const dl = el('dl', undefined, 'slip'); for (const id of trip.basket) dl.append(el('dt', P[id][1]), el('dd', money(P[id][2]))); $('shopbody').append(dl);
    const sum = total(), notes = [500, 1000, 2000, 5000, 10000], cash = notes.find(n => n > sum) || 20000, sums = [];
    const ask = (text, right, near, then) => { const box = el('div', undefined, 'choices'); $('shopbody').append(el('p', text, 'ask'), box); for (const v of [...new Set([right, ...near.filter(x => x > 0 && x !== right)])].slice(0, 4).sort((a, b) => a - b)) { const b = el('button', money(v), 'choice'); b.onclick = () => { box.querySelectorAll('button').forEach(k => { k.disabled = true; if (k.textContent === money(right)) k.classList.add('yes'); }); if (v !== right) b.classList.add('no'); sums.push([text, v === right, money(right)]); then(); }; box.append(b); } $('panel').scrollTop = 1e6; };
    ask('How much is it altogether?', sum, [sum + 100, sum - 50, sum + 20], () => { $('shopmore').hidden = true; ask(`You put in £${cash / 100}. How much change do you get?`, cash - sum, [cash - sum + 50, cash - sum - 100, cash - sum + 100, cash - sum + 10], () => button('shopgo', 'Take your receipt', () => over(sums))); });
    button('shopmore', 'Go back to the shelves', api.walk);
  }
  function over(sums) {
    trip.paid = true; const m = api.mem, right = trip.needs.map(n => trip.basket.some(id => n[1].includes(id))), good = right.filter(Boolean).length + sums.filter(s => s[1]).length, of = right.length + sums.length, k = 'list' + trip.level, extra = trip.basket.filter(id => !trip.needs.some(n => n[1].includes(id)));
    if (!m.best[k] || good > m.best[k][0]) m.best[k] = [good, of]; m.done['list-' + trip.level] = 1; m.tasks++; api.did('list-' + trip.level); api.save();
    screen('Your receipt', good === of ? 'You bought the right things, and your numbers were right too!' : 'Look at what was right, and what to change next time.'); const s = el('div', undefined, 'score'); s.append(el('b', `${good}/${of}`), el('span', 'right answers')); const u = el('ul', undefined, 'checks');
    trip.needs.forEach((n, i) => { const li = el('li', undefined, right[i] ? 'yes' : ''); li.append(el('b', n[0]), ' ', right[i] ? n[2] : `You needed: ${n[1].map(id => P[id][1].toLowerCase()).join(' or ')}. ${n[2]}`); u.append(li); }); sums.forEach(([text, ok, ans]) => { const li = el('li', undefined, ok ? 'yes' : ''); li.append(el('b', text), ` ${ans}`); u.append(li); });
    $('shopbody').append(s, u); if (extra.length) $('shopbody').append(el('p', `You also bought something that wasn't on your list: ${extra.map(id => P[id][1].toLowerCase()).join(', ')}.`)); button('shopgo', 'Take another list', start); button('shopmore', 'Back to town', api.walk);
  }
  function init(a) { api = a; $('shopleave').onclick = api.walk; }
  return { init, list, shelf, till, note, use: s => (s.shop === 'list' ? list() : s.shop === 'till' ? till() : shelf(s.shop)), P, NEEDS, AISLES, get trip() { return trip; } };
})();

// The progress report: what this learner has done at this level, with a text version to send to a teacher.
window.Progress = (() => {
  const $ = id => document.getElementById(id), { CHALLENGES, PLACES, LEVELS } = Content; let api;
  const group = () => {
    const m = api.mem, l = m.level, has = k => !!(m.done[k] || m.exam[k]), own = x => x.level === l, talks = Object.keys(Campus.TALKS).map(k => `cp-${k}-${l}`), row = (name, keys) => [name, keys.filter(has).length, keys.length];
    return [row('Street surprises', Life.EVENTS.filter(own).map(x => x.id)), row('Phone calls and messages', Life.PHONE.filter(own).map(x => x.id)), row('999 practice', More.SOS.filter(own).map(x => x.id)), row('Signs read', Life.SIGNS.map(x => `${x.id}-${l}`)), row('Jobs', Jobs.SHIFTS.filter(own).map(x => x.id)), row('College conversations', talks), row('Repairs at home', Home.REPAIRS.filter(own).map(x => x.id)), row('Shopping, bus and train', ['list-' + l, 'bus-' + l, 'train-' + l]), ['Words found', Play.found().length, Play.count()]];
  };
  function report() {
    const m = api.mem, done = CHALLENGES.filter(c => c.level === m.level && m.done[c.id]), here = done.filter(c => !m.done[c.id].kept), all = CHALLENGES.filter(c => c.level === m.level).length, sum = k => here.reduce((n, c) => n + m.done[c.id][k], 0);
    return ['Atin Town: progress report', `Name: ${m.name || '…'}`, `Date: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, `Level: ${LEVELS[m.level]}`, '', `Challenge cards: ${done.length} of ${all}${here.length ? ` (on this computer: ${sum('alone')} of ${sum('of')} steps done without help)` : ''}`, ...done.map(c => `- ${PLACES[c.place].short}: ${c.title} (${c.practise})${m.done[c.id].kept ? '' : `, ${m.done[c.id].alone}/${m.done[c.id].of}`}`), '', ...group().map(([n, a, b]) => `${n}: ${a} of ${b}`)].join('\n');
  }
  function open() {
    api.show('progress', 'panel'); const m = api.mem, box = $('proplaces'); box.textContent = ''; $('prolevel').textContent = `${LEVELS[m.level]}. Every place has a stamp. You get it when you have done all its cards.`; $('procopied').textContent = '';
    for (const id in PLACES) { const cs = CHALLENGES.filter(c => c.place === id && c.level === m.level), n = cs.filter(c => m.done[c.id]).length; if (!cs.length) continue; const d = api.el('div', '', 'stamp' + (n === cs.length ? ' got' : '')); d.append(api.el('b', PLACES[id].short), n === cs.length ? 'Stamped!' : `${n} of ${cs.length} ${cs.length === 1 ? 'card' : 'cards'}`); box.append(d); }
    const u = $('protable'); u.textContent = ''; for (const [n, a, b] of group()) u.append(api.el('dt', n), api.el('dd', `${a} of ${b}`)); $('proname').value = m.name || ''; $('protext').value = report();
  }
  function init(a) {
    api = a; $('proback').onclick = api.walk; $('proname').oninput = () => { api.mem.name = $('proname').value.replace(/[^\p{L}\p{M}' -]/gu, '').trim().slice(0, 30); api.save(); $('protext').value = report(); };
    $('procopy').onclick = async () => { const t = $('protext'); let ok = false; try { await navigator.clipboard.writeText(t.value); ok = true; } catch (e) { t.focus(); t.select(); try { ok = document.execCommand('copy'); } catch (x) {} } $('procopied').textContent = ok ? 'Copied. Now paste it into a message to your teacher.' : 'Select the text above and copy it with Ctrl and C.'; };
  }
  return { init, open, report };
})();
