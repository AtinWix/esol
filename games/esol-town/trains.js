// A train journey made of announcements. Every journey is different: the town, the times and the platforms change.
// journey(level, rnd) gives { to, time, list }. Each item in the list: say = the announcement, ask, o = choices, a = the right one, why.
((root) => {
  const TOWNS = ['Sandy Bay', 'Oakford', 'Milbridge', 'Weston Hill', 'London'], NUM = ['', 'one', 'two', 'three', 'four'], HOURS = { 9: 'nine', 10: 'ten', 11: 'eleven', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen' }, MINS = { 5: 'oh five', 10: 'ten', 15: 'fifteen', 20: 'twenty', 25: 'twenty-five', 30: 'thirty' };
  const digits = (h, m) => `${h}.${String(m).padStart(2, '0')}`;
  function journey(level, rnd) {
    const pick = list => list[rnd(list.length)], mix = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const [to, ...others] = mix(TOWNS), hs = level === 1 ? [9, 10, 11] : Object.keys(HOURS).map(Number), h = pick(hs), m = pick([5, 10, 15, 20]), m2 = m + 10, time = digits(h, m), said = `${HOURS[h]} ${MINS[m]}`, [p, p2] = mix([1, 2, 3, 4]), late = pick([15, 20, 25]), stops = 1 + rnd(2);
    const q = (say, ask, right, wrong, why) => { const o = mix([right, ...wrong]); return { say, ask, o, a: o.indexOf(right), why }; }, platform = (say, why) => ({ say, ask: 'Which platform do you need?', o: [1, 2, 3, 4].map(n => 'Platform ' + n), a: p - 1, why });
    const off = (say, mine) => ({ say, ask: 'What do you do now?', o: ['Get off the train', 'Stay on the train'], a: mine ? 0 : 1, why: mine ? `This is ${to}, your station.` : `You are going to ${to}.` });
    const wait = q('Please stand behind the yellow line. The next train is coming now.', 'Where do you stand?', 'behind the yellow line', ['next to the ticket desk', 'in front of the train'], '');
    const coach = mix(['A', 'B', 'C', 'D']), L = {
      1: () => [mix([`The ${said} train to ${to} is at platform ${NUM[p]}.`, `The ${HOURS[h]} ${MINS[m2]} train to ${others[0]} is at platform ${NUM[p2]}.`]).join(' '), wait,
        q(`Hello, and welcome to the train to ${to}. The café is in coach ${coach[0]}. The toilets are in coach ${coach[1]}.`, 'You want a cup of tea. Where do you go?', 'Coach ' + coach[0], ['Coach ' + coach[1], 'Coach ' + coach[2]], 'You can buy tea in the café.')],
      2: () => [`The ${said} train to ${to} isn't going to leave from platform ${NUM[p2]} today. It's going to leave from platform ${NUM[p]}.`,
        q(`We're sorry. The ${said} train to ${to} is ${late === 25 ? 'twenty-five' : late === 20 ? 'twenty' : 'fifteen'} minutes late, because there was a problem with a door.`, 'When is your train going to leave?', digits(h, m + late), [time, digits(h, m + late + 5)], `${late} minutes after ${time}.`),
        q(`Welcome to this train to ${to}. Coach ${coach[0]} is the quiet coach, so please don't use your phone there. You can buy hot food in coach ${coach[1]}.`, 'You want to phone a friend. Which coach is wrong for you?', 'Coach ' + coach[0], ['Coach ' + coach[1], 'Coach ' + coach[2]], 'People can\'t use their phones in the quiet coach.')],
      3: () => [`This is a platform alteration. The ${said} service to ${to}, which was due to leave from platform ${NUM[p2]}, will now depart from platform ${NUM[p]}.`,
        q(`We are sorry to announce that the ${said} service to ${to} is delayed by approximately ${late === 25 ? 'twenty-five' : late === 20 ? 'twenty' : 'fifteen'} minutes, owing to a signalling problem. We apologise for the inconvenience.`, 'What time should your train leave now?', digits(h, m + late), [time, digits(h, m + late + 5)], `It is delayed by about ${late} minutes.`),
        q(`Welcome aboard this service to ${to}. Please note that this train will divide at ${others[0]}. If you are travelling to ${to}, make sure you are in the front four coaches. The rear four coaches will go no further than ${others[0]}.`, 'Where should you sit?', 'in the front four coaches', ['in the back four coaches', 'It doesn\'t matter.'], `Only the front of the train goes to ${to}.`),
        q('Please keep your belongings with you at all times. If you notice a bag that nobody is looking after, please speak to a member of staff.', 'You see a bag, but nobody is near it. What should you do?', 'tell someone who works for the train company', ['open it to find a name', 'take it to your seat'], '"A member of staff" is someone who works there.')],
    }[level]();
    const next = (name, mine, last) => ({ 1: `The next station is ${name}.${mine ? ' Please take your bags with you.' : ''}`, 2: mine ? `We're now arriving at ${name}. Don't forget your bags when you get off.` : `We're now arriving at ${name}. Change here for trains to ${last}.`, 3: mine ? `We will shortly be arriving at ${name}, our final stop. Please make sure you have all your belongings with you.` : `We will shortly be arriving at ${name}. Please change here for local services to ${last}.` })[level];
    L[0] = platform(L[0], `The ${time} to ${to} goes from platform ${p}.`); for (let i = 0; i < stops; i++) L.push(off(next(others[i], false, others[3]), false)); L.push(off(next(to, true), true));
    return { to, time, list: L };
  }
  root.Trains = { journey, TOWNS };
})(typeof window === 'undefined' ? globalThis : window);
