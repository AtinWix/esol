// Reading practice: texts, questions and how they are checked. Formats follow ESB's specifications for ESOL Skills for Life (Reading):
//   SPEC C36 v5, 28 October 2026 (Entry 1); C37 v4 and C38 v4, 30 June 2025 (Entry 2 and Entry 3)
// From the specifications: the time, three tasks, the length of each text, the number of questions in the paper, the question
// types and the skills tested. The texts and questions, and how many questions go with each text, are our own.
//
// A text is a list of lines. '# ' starts a heading, '- ' a bullet, [a, b] is a row of a price list or timetable, {pic} a picture.
// A question: s = skill, q = question, a = answer, x = the part of the text that shows it.
//   choose one: o = choices, a = number of the right one (from 0)     write: ok = pattern to accept
//   words = put these in alphabetical order
// { match, o, items } shares one set of choices. { table, items } is a table to complete.
((root) => {
  const SKILLS = {
    main: ['Main idea and events', 'Read the whole text once before you look at the questions. Ask: who, what, where, when?'],
    purpose: ['What the text is for', 'Look at the first line, the headings and the end. Who wrote it, and what do they want?'],
    info: ['Finding information', 'Find the important word from the question in the text, then read that sentence slowly.'],
    language: ['Using grammar to understand', 'Look at the words just before and after. Little words like he, she, it and which point to something in the text.'],
    word: ['Meaning of words', 'Read the whole sentence. The other words help you to guess the meaning.'],
    picture: ['Signs and pictures', 'Look carefully at the shapes, colours and labels.'],
    letters: ['Recognising words and letters', 'Look at each letter, from left to right.'],
    abc: ['Alphabetical order', 'Look at the first letter of each word. If two are the same, look at the second letter.'],
  };

  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="Lexend,Verdana,sans-serif">${body}</svg>`;
  const place = (x, y, name, c) => `<rect x="${x}" y="${y}" width="130" height="62" rx="6" fill="${c}"/><text x="${x + 65}" y="${y + 38}" text-anchor="middle" font-size="18" font-weight="600" fill="#fff">${name}</text>`;
  const sun = '<circle r="17" fill="#f2a71b"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0-23V-32" stroke="#f2a71b" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"/>`).join('');
  const cloud = '<path d="M-24 14a13 13 0 0 1 2-26 18 18 0 0 1 34-3 15 15 0 0 1 11 29z" fill="#8b9aa3"/>', drops = [-14, 0, 14].map(x => `<path d="M${x} 21l-5 13" stroke="#2467a8" stroke-width="4" stroke-linecap="round"/>`).join('');
  const PICS = {
    phone: svg(60, 60, '<circle cx="30" cy="30" r="26" fill="#fff" stroke="#c8202f" stroke-width="6"/><rect x="21" y="13" width="18" height="34" rx="3" fill="#14261f"/><rect x="24" y="18" width="12" height="21" fill="#fff"/><path d="M12 12l36 36" stroke="#c8202f" stroke-width="6"/>', 'A sign: a phone in a red circle, with a red line across it'),
    parking: svg(60, 60, '<rect x="3" y="3" width="54" height="54" rx="6" fill="#1f5fae"/><text x="30" y="46" text-anchor="middle" font-size="44" font-weight="800" fill="#fff">P</text>', 'A sign: a white letter P on blue'),
    noentry: svg(60, 60, '<circle cx="30" cy="30" r="27" fill="#c8202f"/><rect x="12" y="24" width="36" height="12" fill="#fff"/>', 'A sign: a white line on a red circle'),
    map: svg(560, 230, `<rect width="560" height="230" rx="10" fill="#dcebd3"/><rect y="92" width="560" height="46" fill="#aab1b5"/><text x="280" y="122" text-anchor="middle" font-size="18" font-weight="600" fill="#14261f">Park Street</text>${place(20, 18, 'Bus station', '#8a2b36')}${place(215, 18, 'Bank', '#2f5d8c')}${place(410, 18, 'Library', '#0b4a3a')}${place(20, 150, 'Market', '#8a5a1c')}${place(215, 150, 'Chemist', '#187a41')}${place(410, 150, 'School', '#5b3a80')}`, 'A map of Park Street. On one side: bus station, bank, library. On the other side: market, chemist, school.'),
    weather: svg(560, 130, ['Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d, i) => `<g transform="translate(${70 + i * 140} 0)"><text y="24" text-anchor="middle" font-size="18" font-weight="600" fill="#14261f">${d}</text><g transform="translate(0 78)">${[sun, cloud, cloud + drops, sun][i]}</g></g>`).join(''), 'Weather pictures. Tuesday: sun. Wednesday: cloud. Thursday: a cloud with drops. Friday: sun.'),
  };

  const PAPERS = {
    1: { total: 30, count: 16, tasks: [
      { title: 'A message from Lena', range: [20, 40], text: ['Hi Omar,', 'I\'m at the shop. Do you want some milk? We have bread and eggs at home. Phone me now, please. The shop closes at 8 o\'clock.', 'Thanks,', 'Lena'],
        questions: [
          { s: 'purpose', q: 'What is this text?', o: ['a form', 'a message', 'a poster'], a: 1, x: 'It starts with "Hi Omar" and ends with a name.' },
          { s: 'info', q: 'Where is Lena?', o: ['at the shop', 'at home', 'at work'], a: 0, x: 'I\'m at the shop.' },
          { s: 'info', q: 'What time does the shop close?', o: ['6 o\'clock', '3 o\'clock', '8 o\'clock'], a: 2, x: 'The shop closes at 8 o\'clock.' },
          { s: 'main', q: 'What does Lena want Omar to do?', o: ['cook some eggs', 'phone her', 'go to the shop'], a: 1, x: 'Phone me now, please.' },
          { s: 'letters', q: 'Which word is the same as BREAD?', o: ['beard', 'broad', 'bread'], a: 2, x: 'B-R-E-A-D and b-r-e-a-d' },
        ] },
      { title: 'A poster', range: [40, 80], text: ['# Elm Road Sports Centre', '# Come and swim!', 'Open every day, 7 am to 9 pm', ['Adults', '£4.50'], ['Children', '£2'], 'We have a big pool and a small pool. The small pool is for children. There is a café next to the changing rooms.', 'Please don\'t run. Don\'t eat near the pool.', 'Phone 01632 960145'],
        questions: [
          { match: 'These signs are at the sports centre. What do they mean?', o: ['You can park your car here', 'Don\'t use your phone here', 'Don\'t go in here', 'You can buy food here'], items: [
            { s: 'picture', pic: 'phone', q: 'Sign 1', a: 1, x: 'A red circle with a line means "don\'t".' }, { s: 'picture', pic: 'parking', q: 'Sign 2', a: 0, x: 'P is for parking.' }, { s: 'picture', pic: 'noentry', q: 'Sign 3', a: 2, x: 'This red sign means "no entry".' }] },
          { s: 'purpose', q: 'The poster is for people who want to…', o: ['swim', 'find a job', 'play football'], a: 0, x: 'Come and swim!' },
          { s: 'info', q: 'How much is it for one child?', o: ['£4.50', '£9', '£2'], a: 2, x: 'Children £2' },
          { s: 'letters', q: 'Which word is the same as pool?', o: ['POLO', 'POOL', 'LOOP'], a: 1, x: 'p-o-o-l and P-O-O-L' },
        ] },
      { title: 'Rosa and her sister', range: [40, 60], text: ['My name is Rosa. I live in a small flat with my sister. I work in a hotel. I start at six o\'clock in the morning. My sister is a student. She goes to college by bus. On Sundays we cook lunch and watch films.'],
        questions: [
          { match: 'Who is it?', o: ['Rosa', 'Rosa\'s sister', 'Rosa and her sister'], items: [
            { s: 'info', q: 'works in a hotel', a: 0, x: 'I work in a hotel.' }, { s: 'info', q: 'watches films on Sundays', a: 2, x: 'On Sundays we cook lunch and watch films.' }] },
          { s: 'language', q: '"She goes to college by bus." Who is "she"?', o: ['Rosa', 'a teacher', 'Rosa\'s sister'], a: 2, x: 'My sister is a student. She goes to college by bus.' },
          { s: 'main', q: 'What is the text about?', o: ['Rosa\'s life', 'a new film', 'a bus journey'], a: 0, x: 'Rosa talks about her home, her job and her sister.' },
          { s: 'language', q: '"On Sundays we cook lunch." Who is "we"?', o: ['Rosa and her sister', 'people at the hotel', 'students'], a: 0, x: 'I live in a small flat with my sister.' },
        ] },
    ] },
    2: { total: 45, count: 21, tasks: [
      { title: 'An email from Sami', range: [100, 150], text: ['Hi Dana,', 'How are you? I\'m writing to tell you about my weekend. On Saturday I went to the food festival in the park with my brother. We wanted to get there by ten o\'clock, but the bus was late and we arrived at half past eleven.', 'First, we watched a cooking lesson. Then we tried food from different countries. I liked the Turkish bread, but my brother thought the Thai soup was better. After that it started to rain, so we ran into a big tent. A band played there and everybody danced. I danced too, but I\'m not very good at it!', 'Finally, we bought some cakes for our neighbour, Mr Cole. He is 85 and he can\'t walk very far.', 'There is going to be a music festival next month. Do you want to come with us?', 'Love,', 'Sami'],
        questions: [
          { s: 'purpose', q: 'Why is Sami writing to Dana?', o: ['to say sorry to a friend', 'to tell a friend about a day out', 'to ask how to cook'], a: 1, x: 'I\'m writing to tell you about my weekend.' },
          { s: 'main', q: 'What did they do first at the festival?', o: ['They watched a cooking lesson.', 'They bought some cakes.', 'They danced.'], a: 0, x: 'First, we watched a cooking lesson.' },
          { s: 'main', q: 'Why did they go into the tent?', ok: /rain|wet|weather/i, a: 'Because it started to rain.', x: 'After that it started to rain, so we ran into a big tent.' },
          { s: 'info', q: 'What time did they arrive?', ok: /half ?past ?(eleven|11)|11[:. ]?30|eleven thirty/i, a: 'Half past eleven.', x: 'The bus was late and we arrived at half past eleven.' },
          { s: 'word', q: 'In this email, a "band" is a group of people who…', o: ['cook food', 'sell tents', 'play music'], a: 2, x: 'A band played there and everybody danced.' },
          { s: 'language', q: '"He is 85." Who is "he"?', o: ['Sami\'s brother', 'Mr Cole', 'Dana'], a: 1, x: 'our neighbour, Mr Cole. He is 85' },
          { s: 'abc', words: ['soup', 'bread', 'tent', 'cakes'], x: 'b, c, s, t' },
        ] },
      { title: 'A leaflet from the library', range: [100, 150], text: ['# Free computer classes at Atin Town Library', 'Do you want to use a computer better? Join one of our small, friendly classes!', ['Monday, 10 am to 12 pm', 'Beginners: learn to use a mouse and keyboard'], ['Wednesday, 6 pm to 8 pm', 'Email and the internet'], ['Friday, 1 pm to 3 pm', 'Find a job online'], 'Classes are free, but you must book a place. Speak to someone at the front desk or call 01632 960188. Please bring a pen and a notebook. You mustn\'t bring food or drink into the computer room, but there is a café on the ground floor.', '# How to find us', 'The library is on Park Street. Get off the bus at the bus station and walk past the bank. We are opposite the school.', { pic: 'map' }],
        questions: [
          { s: 'purpose', q: 'What is this leaflet for?', o: ['to sell computers', 'to tell people about classes', 'to give the library\'s opening times'], a: 1, x: 'Free computer classes… Join one of our small, friendly classes!' },
          { match: 'Which day is best for each person?', o: ['Monday', 'Wednesday', 'Friday'], items: [
            { s: 'info', q: 'Ali wants to write emails to his family.', a: 1, x: 'Wednesday… Email and the internet' }, { s: 'info', q: 'Bea is looking for work.', a: 2, x: 'Friday… Find a job online' }] },
          { s: 'picture', q: 'Look at the map. What is between the bus station and the library?', o: ['the market', 'the school', 'the bank'], a: 2, x: 'On the map: bus station, bank, library.' },
          { s: 'picture', q: 'Look at the map. What is opposite the bank?', ok: /chemist|pharmacy/i, a: 'The chemist.', x: 'On the map, the chemist is on the other side of the street.' },
          { s: 'language', q: 'Complete the sentence with one word. You ____ book a place before the class.', ok: /^\W*(must|should)\W*$|\bmust\b|have to|need to/i, a: 'must', x: 'Classes are free, but you must book a place.' },
          { s: 'abc', words: ['pen', 'mouse', 'keyboard', 'notebook'], x: 'k, m, n, p' },
        ] },
      { title: 'A letter from school', range: [100, 150], text: ['# Park Primary School', 'Dear parents,', 'Next Thursday Class 4 is going to visit Sandy Bay. They are going to look for shells and visit the old lighthouse. The children will travel by coach with two teachers. The coach leaves school at quarter to nine. Please don\'t be late, because the driver can\'t wait!', 'Your child needs:', '- a packed lunch and a bottle of water', '- a warm coat and strong shoes', '- a small bag', 'Children mustn\'t bring phones or expensive toys. We will be back at school at about four o\'clock.', 'The trip costs £6. Please sign the form and give it to the office by Monday. If you can\'t pay, please talk to Mrs Reed. She can help you.', 'Thank you,', 'Mr Hall, Class 4 teacher', '# The weather next week at Sandy Bay', { pic: 'weather' }],
        questions: [
          { s: 'purpose', q: 'Why did Mr Hall write this letter?', o: ['to give information about a trip', 'to say a child is ill', 'to ask for a new teacher'], a: 0, x: 'Next Thursday Class 4 is going to visit Sandy Bay.' },
          { s: 'info', q: 'Complete the sentence. The coach leaves school at ____.', ok: /quarter to (nine|9)|8[:. ]?45|eight forty/i, a: 'quarter to nine', x: 'The coach leaves school at quarter to nine.' },
          { s: 'info', q: 'How much does the trip cost?', ok: /\b(6|six)\b/i, a: '£6', x: 'The trip costs £6.' },
          { s: 'word', q: 'A "packed lunch" is food that you…', o: ['buy at a restaurant', 'cook at school', 'bring with you from home'], a: 2, x: 'Your child needs: a packed lunch' },
          { s: 'language', q: '"Children mustn\'t bring phones." This means…', o: ['Phones are a good idea.', 'Phones are not allowed.', 'Phones are not necessary, but they are OK.'], a: 1, x: 'We use "mustn\'t" to say that something is not allowed.' },
          { s: 'picture', q: 'Look at the weather pictures. What will the weather be like on the day of the trip?', o: ['sunny', 'cloudy and dry', 'rainy'], a: 2, x: 'The trip is on Thursday, and the picture for Thursday shows rain.' },
          { s: 'abc', words: ['shoes', 'coat', 'water', 'bag', 'lunch'], x: 'b, c, l, s, w' },
        ] },
    ] },
    3: { total: 60, count: 21, tasks: [
      { title: 'A newspaper article', range: [200, 250], text: ['# The soup that changed a street', 'Five years ago, Nadia Rahman didn\'t know anybody on Mill Street. She was working at night in a warehouse, and she used to sleep while her neighbours were at work. "I said hello to people, but I didn\'t know their names," she says.', 'Everything changed one winter evening. Nadia was cooking a large pot of soup when the electricity stopped working in the whole street. Because she had a gas cooker, she was the only person with hot food. She knocked on every door and invited people in. Nineteen neighbours came, although there were only six chairs!', 'After that night, people asked her to cook again. At first, the meals were once a month in her kitchen. Soon it was too small, so the local church offered its hall for free. Now the Mill Street Supper happens every Friday. Visitors pay what they can, and anyone who can\'t pay is welcome to help with the washing-up instead.', 'The supper is about more than food. People who live alone look forward to it all week, and some guests found work through friends they met there. Last year Nadia left the warehouse and opened a small café, but she still cooks on Fridays.', 'Her advice is simple. "Don\'t wait for the lights to go out. If you want to know your neighbours, you should knock on a door today."'],
        questions: [
          { s: 'main', q: 'What is the main point of the article?', o: ['Gas cookers are better than electric ones.', 'It is hard to open a café.', 'One woman\'s cooking brought her neighbours together.'], a: 2, x: 'The supper is about more than food.' },
          { s: 'purpose', q: 'The writer wants to…', o: ['tell readers about someone in the community', 'teach readers to make soup', 'complain about the electricity'], a: 0, x: 'The article tells the story of Nadia and her street.' },
          { s: 'main', q: 'What did Nadia do when the electricity stopped?', o: ['She went to work.', 'She invited her neighbours in.', 'She phoned the church.'], a: 1, x: 'She knocked on every door and invited people in.' },
          { table: 'The Mill Street Supper today', items: [
            { s: 'info', q: 'How often?', ok: /friday|week/i, a: 'every Friday', x: 'Now the Mill Street Supper happens every Friday.' }, { s: 'info', q: 'Where?', ok: /church|hall/i, a: 'the church hall', x: 'The local church offered its hall for free.' }] },
          { s: 'word', q: '"People who live alone look forward to it all week." This means they…', o: ['are happy that it is going to happen', 'are worried about it', 'forget about it'], a: 0, x: 'They enjoy the supper, so they think about it happily all week.' },
          { s: 'abc', words: ['night', 'kitchen', 'neighbour', 'knock'], x: 'k-i, k-n, n-e, n-i' },
        ] },
      { title: 'A web page', range: [200, 250], text: ['# Atin Town Bikes', 'Borrow a bike for an hour, a day or a weekend!', '# How it works', '- Download the free Elm Bikes app and create an account. You need a bank card and an email address, and you must be 16 or over.', '- Find a bike. The map in the app shows bikes near you. A green bike is ready to use. A grey one is not.', '- Scan the code on the back wheel and wait until the lock opens.', '- When you finish, leave the bike at any bike station and close the lock. If you forget to lock it, you will continue to pay.', '# Prices', ['First 20 minutes', 'free'], ['Each hour after that', '£1.50'], ['One day', '£8'], ['Weekend', '£14'], 'Students pay less. Show your student card at the college to get a code.', '# Staying safe', 'We don\'t lend helmets, so you should bring your own. Check the brakes before you set off. In the evening, turn on the lights, which are at the front and back of the bike. You mustn\'t carry another person.', '# Is something wrong?', 'Press "Report a problem" in the app, or phone 01632 960171 between 8 am and 6 pm. If the bike breaks down a long way from a bike station, stay where you are and we will come and collect it. If you have an accident and someone is hurt, call 999 first, and then tell us.'],
        questions: [
          { s: 'purpose', q: 'What is this web page for?', o: ['to sell second-hand bikes', 'to explain how to use a service', 'to tell a story about a journey'], a: 1, x: 'How it works' },
          { table: 'Prices', items: [{ s: 'info', q: 'Two days, Saturday and Sunday', ok: /\b14\b|fourteen/i, a: '£14', x: 'Weekend £14' }, { s: 'info', q: 'The first twenty minutes', ok: /free|nothing|£ ?0|\b0\b|zero/i, a: 'free', x: 'First 20 minutes free' }] },
          { s: 'info', q: 'What happens if you don\'t lock the bike at the end?', ok: /\bpay|charg|money|cost/i, a: 'You will continue to pay.', x: 'If you forget to lock it, you will continue to pay.' },
          { s: 'word', q: '"Check the brakes before you set off." "Set off" means…', o: ['stop', 'fall', 'start a journey'], a: 2, x: 'You check the bike before you start riding.' },
          { s: 'language', q: 'Which part of the page would you read for advice about helmets?', o: ['Staying safe', 'How it works', 'Prices'], a: 0, x: 'Headings tell you what each part is about.' },
          { s: 'abc', words: ['lock', 'helmet', 'lights', 'handle'], x: 'h-a, h-e, l-i, l-o' },
        ] },
      { title: 'An email to a company', range: [150, 200], text: ['Subject: Washing machine, order 4471', 'Dear Sir or Madam,', 'I am writing about a washing machine that I bought from your website on 3 November. I am very unhappy with it.', 'The machine arrived two days late, so I had to miss work twice. The men who brought it were polite, but they were in a hurry and they didn\'t check it. When I used it for the first time, water came out all over my kitchen floor. I rang your helpline three times. Each time I waited for more than twenty minutes, and then the call ended.', 'I don\'t want another machine of the same type. I would rather have my money back. I think you should also pay for my kitchen mat, which cost £25. I am sending you photos of the floor and a copy of the receipt.', 'Please reply by Friday 28 November. If I do not hear from you, I will ask for advice about what to do next.', 'Yours faithfully,', 'Daniel Osei'],
        questions: [
          { s: 'purpose', q: 'Why did Daniel write this email?', o: ['to order a machine', 'to thank the company', 'to complain and ask for something'], a: 2, x: 'I am very unhappy with it… I would rather have my money back.' },
          { s: 'main', q: 'What does Daniel want the company to do about the washing machine?', ok: /money|refund|pay (him|it) back/i, a: 'Give him his money back.', x: 'I would rather have my money back.' },
          { s: 'main', q: 'What happened when he first used the machine?', o: ['It made a loud noise.', 'Water came out.', 'It didn\'t start.'], a: 1, x: 'Water came out all over my kitchen floor.' },
          { s: 'word', q: 'The men "were in a hurry". This means they…', o: ['wanted to finish quickly', 'were angry', 'were very careful'], a: 0, x: 'They were in a hurry and they didn\'t check it.' },
          { s: 'language', q: '"…which cost £25." What cost £25?', o: ['the washing machine', 'the phone calls', 'the kitchen mat'], a: 2, x: 'my kitchen mat, which cost £25' },
          { s: 'info', q: 'Complete the sentence. Daniel wants a reply by ____.', ok: /\b28\b|friday/i, a: 'Friday 28 November', x: 'Please reply by Friday 28 November.' },
          { s: 'abc', words: ['polite', 'money', 'photos', 'machine'], x: 'm-a, m-o, p-h, p-o' },
        ] },
    ] },
  };

  // Every single question of a task, in order. Matching and table items count one each, as in a paper.
  const flat = t => t.questions.flatMap(q => (q.items ? q.items.map(i => ({ ...i, o: q.o, intro: q.match || q.table })) : [q]));
  const sorted = q => [...q.words].sort();
  const answer = q => (q.words ? sorted(q).join(', ') : q.o ? q.o[q.a] : q.a);
  function right(q, v) {
    if (v === undefined || v === null || !String(v).trim()) return false;
    if (q.words) return (String(v).toLowerCase().match(/[a-z]+/g) || []).filter(w => w !== 'and').join() === sorted(q).join();
    return q.o ? Number(v) === q.a : q.ok.test(String(v).replace(/\u2019/g, "'"));
  }
  const plain = t => t.text.filter(x => !x.pic).map(x => (Array.isArray(x) ? x.join(' ') : x.replace(/^[#-] /, ''))).join('\n');
  // The feedback: one line for each skill, and each wrong answer with the right one.
  function mark(t, values) {
    const qs = flat(t), ok = qs.map((q, i) => right(q, values[i])), list = [];
    for (const [k, [label, tip]] of Object.entries(SKILLS)) { const mine = qs.map((q, i) => [q, ok[i]]).filter(([q]) => q.s === k), n = mine.filter(m => m[1]).length; if (mine.length) list.push({ ok: n === mine.length, label: `${label}: ${n} of ${mine.length}`, more: n === mine.length ? '' : tip }); }
    const wrong = qs.map((q, i) => ({ q, i })).filter(({ i }) => !ok[i]).map(({ q, i }) => { const v = values[i], has = v !== undefined && String(v).trim(); return { said: has ? (q.o ? q.o[v] : String(v)) : '', better: answer(q), why: `Question ${i + 1}. ${q.x}` }; });
    return { list, wrong, good: ok.filter(Boolean).length, of: qs.length };
  }

  root.Reading = { PAPERS, SKILLS, PICS, flat, right, answer, plain, mark };
})(typeof window === 'undefined' ? globalThis : window);
