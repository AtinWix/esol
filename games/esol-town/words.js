// Words to find in the town, and the questions for the quick games. No screen code here (that is in play.js).
((root) => {
  // ---------- words to find ----------
  // Each place has one word for each level: [word, clue, example]. The clue never uses the word itself.
  // x, z = where the star is. Keep it more than 3.3 metres from people behind counters, and 3 metres from bus stops and signs.
  const w = (x, z, one, two, three) => ({ x, z, 1: one, 2: two, 3: three });
  const PLACES = [
    w(33.2, -6.6, ['postbox', 'It is red. You put letters in it.', 'There is a postbox near the post office.'], ['stamp', 'You buy it and put it on a letter before you send it.', 'I need a stamp for this letter.'], ['envelope', 'A paper cover for a letter. You write the address on the front.', 'Write the address on the envelope.']),
    w(2.8, 5.6, ['road', 'Cars and buses drive on it.', 'Look both ways before you cross the road.'], ['traffic', 'All the cars, buses and lorries that are moving in the street.', 'There is a lot of traffic in the morning.'], ['pedestrian', 'A person who is walking, not driving or cycling.', 'Drivers must stop for pedestrians at a crossing.']),
    w(-57, 6.4, ['bus', 'It is big and red. A lot of people can travel in it.', 'I go to work by bus.'], ['timetable', 'A list of the times when buses or trains leave.', 'Check the timetable before you go.'], ['fare', 'The money that you pay for a journey by bus, train or taxi.', 'The bus fare went up in January.']),
    w(-23.2, 16.2, ['bench', 'It is long. Two or three people can sit on it in the park.', 'We sat on a bench in the park.'], ['path', 'A narrow way for people to walk on, but not for cars.', 'Follow the path through the park.'], ['litter', 'Rubbish that people have dropped on the ground.', 'Please don\'t drop litter in the park.']),
    w(-13.2, 17, ['water', 'You drink it. Fish live in it.', 'The water is very cold today.'], ['pond', 'A small area of water in a park or a garden. It is smaller than a lake.', 'There are some fish in the pond.'], ['shallow', 'Not deep.', 'The pond is shallow, so you can see the bottom.']),
    w(-6.1, 13.8, ['swing', 'A seat for children. It goes up and down.', 'My daughter loves the swing.'], ['playground', 'A place outside where children play. There is one at most schools.', 'The children are in the playground.'], ['childhood', 'The time when a person is young.', 'I spent my childhood in a small village.']),
    w(54.5, -10.9, ['fruit', 'Apples, bananas and oranges are all this.', 'I buy fruit at the market.'], ['stall', 'A table or a small open shop in a market.', 'He sells vegetables from a stall.'], ['bargain', 'Something that is good and costs less than you expected.', 'These shoes were a real bargain.']),
    w(14, -6.4, ['street', 'A road in a town, with shops or houses.', 'The bank is in this street.'], ['pavement', 'The part at the side of the road where people walk.', 'Please walk on the pavement.'], ['neighbourhood', 'The part of a town around your home.', 'We live in a friendly neighbourhood.']),
    w(-3.2, 7, ['phone', 'You use it to talk to people who are not with you.', 'My phone is in my bag.'], ['call', 'To speak to someone by phone.', 'I\'ll call you this evening.'], ['emergency', 'A sudden and dangerous situation. You need help at once.', 'In an emergency, phone 999.']),
    w(38, -22, ['tree', 'It is tall and green. Birds live in it.', 'There is a big tree behind my house.'], ['leaves', 'They are green in summer. In autumn they turn brown and fall.', 'The leaves fall in October.'], ['shade', 'A cool place where the sun can\'t reach you.', 'It was hot, so we sat in the shade.']),
    w(-16.6, -11.4, ['money', 'You need it to buy things.', 'How much money have you got?'], ['cash machine', 'You put your card in it, and it gives you notes.', 'Is there a cash machine near here?'], ['withdraw', 'To take money out of your bank account.', 'I\'d like to withdraw fifty pounds.']),
    w(-12.3, -58, ['train', 'It is long and fast. It takes people from one town to another.', 'The train to London is at quarter past nine.'], ['platform', 'The place in a station where you stand and wait.', 'Your train leaves from platform two.'], ['passenger', 'A person who is travelling, but who isn\'t the driver.', 'All passengers must have a ticket.']),
    w(26.1, -32.2, ['table', 'You sit at it to eat.', 'A table for two, please.'], ['menu', 'A list of the food and drinks that you can order.', 'Can I see the menu, please?'], ['customer', 'A person who buys something from a shop or a café.', 'The waiter is serving another customer.']),
    w(11.5, 7, ['fire', 'It is very hot, and it burns things.', 'There is a fire in the kitchen!'], ['fire engine', 'A big red vehicle. It arrives quickly when a building is burning.', 'I can hear a fire engine.'], ['rescue', 'To save someone from danger.', 'They rescued two people from the building.']),
    w(-50, 7, ['church', 'Some people go there on Sunday to pray.', 'There is a church on Elm Road.'], ['tower', 'A tall, narrow building, or the tall part of a building.', 'You can see the church tower from here.'], ['wedding', 'The day when two people get married.', 'My cousin\'s wedding is in June.']),
    w(-7.7, 31.2, ['bone', 'It is hard and white. You have about two hundred in your body.', 'The dog is eating a bone.'], ['dinosaur', 'A very big animal that lived millions of years ago.', 'The children want to see the dinosaur.'], ['ancient', 'Very, very old. It describes things from thousands of years ago.', 'The museum has some ancient pots.']),
    w(14.3, -55.3, ['bag', 'You carry your shopping in it.', 'My bag is under the table.'], ['suitcase', 'You put your clothes in it when you go on holiday.', 'My suitcase is too heavy.'], ['luggage', 'All the bags that you take with you on a journey. This word has no plural.', 'You can leave your luggage at the front desk.']),
    w(-34.6, 93, ['student', 'A person who is learning at a college.', 'She is a student at this college.'], ['fountain', 'Water goes up into the air here. It is often in the middle of a square.', 'Let\'s meet by the fountain.'], ['courtyard', 'An open area with buildings around it.', 'Our classroom looks out on the courtyard.']),
    w(-75.6, 80.6, ['bike', 'It has two wheels and no engine.', 'He goes to college by bike.'], ['helmet', 'A hard hat. It protects your head.', 'Always wear a helmet on your bike.'], ['cyclist', 'A person who is riding a bike.', 'Watch out for cyclists on this road.']),
    w(-1, 106, ['ball', 'It is round. You throw it, kick it or hit it.', 'The children are playing with a ball.'], ['net', 'It is in the middle of a tennis court. You hit the ball over it.', 'The ball hit the net.'], ['opponent', 'The person who you are playing against.', 'My opponent was much faster than me.']),
    w(-76, 106, ['flower', 'It is beautiful and it often smells nice. People give it as a present.', 'This flower is red.'], ['plant', 'To put a seed or a small tree in the ground.', 'We\'re going to plant some vegetables.'], ['bloom', 'To open and show its colours. This is what a rose does in summer.', 'The roses bloom in June.']),
    w(-59.6, 123.4, ['goal', 'In football, you get one when the ball goes in the net.', 'She wants to score a goal.'], ['match', 'A game between two teams or two players.', 'The match starts at three o\'clock.'], ['referee', 'The person in charge of a football game, who makes sure that everyone follows the rules.', 'The referee gave him a yellow card.']),
    w(11.5, 36.9, ['door', 'You open it to go into a room.', 'Please close the door.'], ['stage', 'The part of a theatre where the actors stand.', 'The actors are on the stage.'], ['audience', 'All the people who are watching a play or a concert.', 'The audience laughed all evening.']),
    w(31.2, -15, ['box', 'It is square, and you can put things in it.', 'What is in that box?'], ['parcel', 'Something in paper or a box that you send by post.', 'I\'d like to send this parcel.'], ['deliver', 'To take something to a person\'s home or office.', 'They can deliver it on Friday.']),
  ];
  // The right word and two others from the same level, always in the same order for the same word. avoid: words that would also fit the clue.
  const AVOID = [['road', 'street', 'bus'], ['bag', 'box'], ['fruit', 'flower', 'tree'], ['path', 'pavement'], ['parcel', 'suitcase'], ['match', 'net'], ['pedestrian', 'passenger', 'customer', 'cyclist', 'opponent'], ['courtyard', 'neighbourhood'], ['ball', 'goal'], ['leaves', 'plant'], ['train', 'bus', 'bike'], ['envelope', 'luggage'], ['bench', 'table', 'swing'], ['student', 'water']];
  function choices(i, level) {
    const own = PLACES[i][level][0], others = PLACES.map(p => p[level][0]).filter(x => x !== own && !AVOID.some(a => a.includes(own) && a.includes(x)));
    const a = others[(i * 7 + 3) % others.length], b = others[(i * 7 + 3 + 5) % others.length], list = [a, b]; list.splice(i % 3, 0, own); return list;
  }
  const same = (a, b) => a.toLowerCase().replace(/[^a-z]/g, '') === b.toLowerCase().replace(/[^a-z]/g, '');

  // ---------- quick games ----------
  // Put the words in order. If two orders are right, the second one is after a |.
  const ORDER = {
    1: ['Where is the bus stop?', 'Can I have a coffee, please?', 'How much is this bag?', 'I live in a small flat.', 'She works at the hospital.', 'What time does the shop open?', 'My brother has two children.', 'I don\'t like cold weather.', 'There is a park near here.|Near here there is a park.', 'He goes to work by bus.', 'Do you have any brothers?', 'I am learning English at college.|At college I am learning English.', 'We are waiting for the train.', 'Can you help me, please?'],
    2: ['I went to the dentist yesterday.|Yesterday I went to the dentist.', 'The train is faster than the bus.|The bus is faster than the train.', 'You should see a doctor.', 'I was at home when he phoned.|He phoned when I was at home.|When he phoned I was at home.|When I was at home he phoned.|He was at home when I phoned.|I phoned when he was at home.|When I phoned he was at home.|When he was at home I phoned.', 'We are going to visit my aunt.', 'Did you go shopping last Saturday?', 'You have to show your ticket.', 'This shop is cheaper than that one.|That one is cheaper than this shop.|That shop is cheaper than this one.', 'What did you do last weekend?', 'I moved here two years ago.|Two years ago I moved here.', 'Could you say that again, please?', 'He can\'t come because he is ill.|He is ill because he can\'t come.|Because he is ill he can\'t come.', 'When did you start working here?', 'I didn\'t have enough money.'],
    3: ['If it rains, we\'ll stay at home.|We\'ll stay at home if it rains.', 'Could you tell me where it is?', 'I was waiting when the bus arrived.|When the bus arrived I was waiting.', 'You don\'t need to pay for this.', 'I used to have more free time.', 'She told me that she was busy.', 'The letter was sent on Monday.|On Monday the letter was sent.', 'I\'d rather go by train.', 'He used to work in a factory.', 'I look forward to hearing from you.', 'Do you know what time it starts?', 'It was so cold that we left.', 'I would buy it if I could.|If I could I would buy it.', 'Would you mind opening the window?'],
  };
  // Choose the best reply: [what the person says, the best reply, two that do not fit, why]
  const REPLIES = {
    1: [
      ['How are you?', 'I\'m fine, thank you. And you?', 'I\'m thirty.', 'I\'m a cleaner.', '"How are you?" is a question about your health or your day.'],
      ['Here\'s your coffee.', 'Thank you.', 'You\'re welcome.', 'Yes, I do.', 'Say "Thank you" when someone gives you something.'],
      ['Thank you for your help.', 'You\'re welcome.', 'Yes, please.', 'Never mind.', 'Say "You\'re welcome" when someone thanks you.'],
      ['How old is your son?', 'He\'s five.', 'He\'s fine.', 'He\'s tall.', '"How old" asks about age.'],
      ['Would you like some tea?', 'Yes, please.', 'Yes, I am.', 'Yes, I like.', 'Say "Yes, please" or "No, thank you" when someone offers you something.'],
      ['What do you do?', 'I\'m a driver.', 'I\'m fine.', 'I\'m reading a book now.', '"What do you do?" asks about your job.'],
      ['Sorry I\'m late.', 'That\'s OK.', 'Yes, you\'re right.', 'Thank you very much.', '"That\'s OK" is a friendly answer when someone says sorry.'],
      ['Have a nice weekend!', 'Thanks. You too!', 'Yes, it is.', 'I\'m sorry.', '"You too" means that you want the same for them.'],
      ['Can I sit here?', 'Yes, of course.', 'Yes, I can.', 'Yes, please sit you.', '"Yes, of course" is a friendly way to say yes.'],
      ['Where are you from?', 'I\'m from Brazil.', 'I\'m from the bus.', 'I go to Brazil.', '"Where are you from?" asks about your country or your town.'],
      ['What time is it?', 'It\'s ten past four.', 'It\'s Tuesday.', 'It\'s ten pounds.', '"What time" asks for the time on the clock.'],
      ['I\'m not very well today.', 'Oh dear. I hope you feel better soon.', 'Oh good!', 'Well done!', 'When someone is ill, say something kind.'],
    ],
    2: [
      ['I passed my driving test!', 'Congratulations!', 'Good luck!', 'What a pity!', '"Congratulations" is for good news. "Good luck" is for before a test.'],
      ['I\'ve got an interview tomorrow.', 'Good luck!', 'Congratulations!', 'Get well soon!', 'Say "Good luck" before something difficult.'],
      ['Do you mind if I open the window?', 'No, not at all.', 'Yes, please do it.', 'I don\'t have a window.', '"Do you mind?" means "Is it a problem?", so "No" means that it is OK.'],
      ['Shall we meet at six?', 'Yes, that\'s fine.', 'Yes, we shall meeting.', 'Yes, I met him.', '"Shall we…?" is a suggestion.'],
      ['How long does it take to get there?', 'About twenty minutes.', 'About two kilometres.', 'About twenty people.', '"How long does it take" asks about time.'],
      ['I\'m afraid we\'re closed.', 'Oh, OK. What time do you open tomorrow?', 'Don\'t be afraid.', 'Yes, I\'m closed too.', '"I\'m afraid" often means "I\'m sorry, but…".'],
      ['What\'s the weather like?', 'It\'s cold and windy.', 'I like it very much.', 'Yes, it is.', '"What\'s it like?" asks you to describe something.'],
      ['Could you give me a hand with this?', 'Sure. What shall I do?', 'My hands are cold.', 'No, it\'s mine.', '"Give me a hand" means "help me".'],
      ['Why don\'t we go by bus?', 'Good idea. It\'s cheaper.', 'Because I went by bus.', 'Because it is a bus.', '"Why don\'t we…?" is a suggestion here, not a real question.'],
      ['Is the form ready?', 'Not yet. I need five more minutes.', 'Yes, I finish tomorrow.', 'I have a form.', '"Not yet" means that you are still doing it.'],
      ['I\'m sorry, but I can\'t come on Friday.', 'Never mind. How about Saturday?', 'You\'re welcome.', 'I\'m glad to hear that.', '"Never mind" means that it is not a problem.'],
      ['How was your holiday?', 'It was great, thanks.', 'It will be great.', 'It\'s in August.', '"How was…?" asks about the past.'],
    ],
    3: [
      ['Would you mind waiting for a moment?', 'Not at all.', 'Yes, I would love to.', 'I\'m waiting since a moment.', '"Not at all" means that waiting is no problem.'],
      ['I\'ve just lost my job.', 'I\'m so sorry to hear that.', 'I\'m so sorry about it, it was me.', 'Better late than never.', '"I\'m sorry to hear that" shows that you care. It doesn\'t mean that it was your fault.'],
      ['I think the rent here is far too high.', 'I see what you mean, but it includes the bills.', 'You are wrong.', 'Yes, it\'s on the third floor.', '"I see what you mean, but…" is a polite way to disagree.'],
      ['You couldn\'t lend me a pen, could you?', 'Of course. Here you are.', 'No, I could.', 'I lent it from Sam.', 'This is a polite request, although it sounds negative.'],
      ['It\'s freezing in here, isn\'t it?', 'Yes, shall I close the window?', 'Yes, it doesn\'t.', 'I don\'t freeze it.', 'People often say this because they want you to do something.'],
      ['We\'ll have to put the meeting off until Monday.', 'No problem. I\'ll change it in my diary.', 'Shall I turn it on again?', 'Then I\'ll see you today.', '"Put off" means "move to a later time".'],
      ['How come you didn\'t reply to my message?', 'Sorry, my phone was switched off.', 'I came by bus.', 'I\'ll reply it yesterday.', '"How come" is an informal way to say "why".'],
      ['Do you fancy going out for a meal tonight?', 'I\'d love to, but I\'m working.', 'Yes, it\'s very fancy.', 'I went out last night, please.', '"Do you fancy…?" is an informal invitation.'],
      ['I\'d have the soup if I were you.', 'Thanks, I\'ll try that.', 'But you aren\'t me.', 'Did you like being me?', '"If I were you" gives advice.'],
      ['Sorry to interrupt, but there\'s a phone call for you.', 'Thanks for letting me know.', 'Don\'t interrupt it.', 'You should be sorry.', '"Thanks for letting me know" is polite when someone gives you information.'],
      ['I\'m not sure this is the right form.', 'Let me have a look.', 'Let me to see it.', 'You must be sure.', '"Let me have a look" offers help.'],
      ['It might be worth asking for a refund.', 'That\'s a good point. I\'ll keep the receipt.', 'How much is it worth?', 'Yes, I was worth it.', '"It might be worth…" is a gentle suggestion.'],
    ],
  };
  // Listen and choose. rnd(n) gives a whole number from 0 to n - 1. Each question: what you hear, and four answers with the right one's number.
  const NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], TEN = { 2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty', 6: 'sixty', 7: 'seventy', 8: 'eighty', 9: 'ninety' }, TEEN = { 2: 'twelve', 3: 'thirteen', 4: 'fourteen', 5: 'fifteen', 6: 'sixteen', 7: 'seventeen', 8: 'eighteen', 9: 'nineteen' };
  const clock = (h, m) => { const n = h % 12 + 1; return { 0: `${NUM[h]} o'clock`, 5: `five past ${NUM[h]}`, 10: `ten past ${NUM[h]}`, 15: `quarter past ${NUM[h]}`, 20: `twenty past ${NUM[h]}`, 30: `half past ${NUM[h]}`, 40: `twenty to ${NUM[n]}`, 45: `quarter to ${NUM[n]}`, 50: `ten to ${NUM[n]}`, 55: `five to ${NUM[n]}` }[m]; };
  const show = (h, m) => `${h}.${String(m).padStart(2, '0')}`;
  function hear(level, rnd) {
    const mix = (right, wrong) => { const o = [...new Set(wrong)].filter(x => x !== right).slice(0, 3); o.splice(rnd(o.length + 1), 0, right); return { o, a: o.indexOf(right) }; }, kind = rnd(level === 1 ? 3 : 4), h = 1 + rnd(12), k = 3 + rnd(7);
    if (kind === 0) { const ms = level === 1 ? [0, 15, 30, 45] : [5, 10, 20, 40, 50, 55, 15, 45], m = ms[rnd(ms.length)], n = h % 12 + 1, p = (h + 10) % 12 + 1; return { say: { 1: `It's ${clock(h, m)}.`, 2: `The next bus is at ${clock(h, m)}.`, 3: `The appointment has been moved to ${clock(h, m)}.` }[level], ask: 'What time do you hear?', ...mix(show(h, m), [show(n, m), show(h, (60 - m) % 60 || 30), show(p, m), show(h, (m + 15) % 60), show(n, (m + 15) % 60)]) }; }
    if (kind === 1) { const teen = rnd(2), right = teen ? 10 + k : k * 10; return { say: { 1: `It's ${teen ? TEEN[k] : TEN[k]} pounds.`, 2: `That's ${teen ? TEEN[k] : TEN[k]} pounds, please.`, 3: `It was reduced to ${teen ? TEEN[k] : TEN[k]} pounds in the sale.` }[level], ask: 'What price do you hear?', ...mix(`£${right}`, [`£${teen ? k * 10 : 10 + k}`, `£${k}`, `£${right + 1}`]) }; }
    if (kind === 2) { const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], i = rnd(7), near = { 1: 3, 3: 1, 5: 6, 6: 5 }[i] ?? (i + 2) % 7; return { say: level === 1 ? `The class is on ${D[i]}.` : level === 2 ? `We're not open on ${D[(i + 3) % 7]}, but you can come on ${D[i]}.` : `I was going to come on ${D[(i + 3) % 7]}, but ${D[i]} would suit me better.`, ask: level === 1 ? 'Which day is the class?' : level === 2 ? 'Which day can you come?' : 'Which day does the person want?', ...mix(D[i], [D[near], D[(i + 3) % 7], D[(i + 4) % 7], D[(i + 5) % 7]]) }; }
    const d = Array.from({ length: 5 }, () => 1 + rnd(9)), join = x => x.join(''), swap = (i, j) => { const x = [...d]; [x[i], x[j]] = [x[j], x[i]]; return join(x); }; for (let i = 1; i < 5; i++) if (d[i] === d[i - 1]) d[i] = d[i] % 9 + 1;
    const plus = (i, n) => { const x = [...d]; x[i] = (x[i] + n - 1) % 9 + 1; return join(x); }; return { say: `The code is ${d.map(x => NUM[x]).join(', ')}.`, ask: 'Which code do you hear?', ...mix(join(d), [swap(1, 2), swap(3, 4), plus(4, 1), plus(0, 2), plus(2, 3)]) };
  }
  root.Words = { PLACES, choices, same, ORDER, REPLIES, hear, clock };
})(typeof window === 'undefined' ? globalThis : window);
