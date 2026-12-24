// Exam practice content and checks. The formats (tasks, times, word lengths, what markers look for) follow ESB's own
// specifications for ESOL Skills for Life, all dated June 2025:
//   Speaking and Listening  SPEC C46 v3 (Entry 1), C47 v3 (Entry 2), C48 v3 (Entry 3)
//   Writing                 SPEC C41 v4 (Entry 1), C42 v4 (Entry 2), C43 v4 (Entry 3)
// The questions, texts and pictures are our own. They are not ESB papers. Check esbuk.org for newer versions.
((root) => {
  const SPEAK = {
    1: { total: 22, minutes: [4, 4, 4, 10], names: ['Personal information', 'A talk', 'Describe a photograph', 'Listening and discussion'] },
    2: { total: 25, minutes: [5, 6, 4, 10], names: ['Personal information', 'A two-minute talk', 'Describe and compare two photographs', 'Listening and discussion'] },
    3: { total: 29, minutes: [6, 8, 5, 10], names: ['Personal information', 'A two-minute talk', 'Role play', 'Listening and discussion'] },
  };

  // Elena, the other learner. The first pattern that fits the question gives the answer.
  const ELENA = [
    [2, /\b(yesterday|last night)\b/i, 'Yesterday I worked in the morning. Then I met a friend and we went to the park.'],
    [2, /last (week|weekend|saturday|sunday)|at the weekend.*\bdid\b|\bdid\b.*weekend/i, 'Last weekend I visited my cousin in Leeds. We cooked a big dinner together.'],
    [2, /\bwhen did you (come|arrive|move)|why did you (come|move)/i, 'I came here three years ago because I wanted to study and find a good job.'],
    [2, /holiday|summer|next (week|year|month|weekend)|tomorrow|plan|going to|future|will you/i, 'Next summer I\'m going to visit my parents in Brazil. After that, I want to train as a chef.'],
    [2, /used to|child(hood)?|when you were/i, 'When I was a child I lived near the sea. I went swimming every day.'],
    [1, /birthday|how old|\bage\b/i, 'I\'m thirty-two. My birthday is in May.'],
    [1, /\b(name|spell)\b/i, 'My name is Elena. E, L, E, N, A.'],
    [1, /\b(country|nationality|come from|from)\b/i, 'I\'m from Brazil. It\'s a very big country.'],
    [1, /language|speak/i, 'I speak Portuguese, English and a little Spanish.'],
    [1, /\b(home|house|flat|live|address|area|street)\b/i, 'I live in a small flat near the park. It\'s quiet and I like it.'],
    [1, /\b(famil|children|kids|brother|sister|married|husband|wife|parents|son|daughter)/i, 'I\'ve got one brother. He lives in Brazil with my parents.'],
    [1, /\b(work|job)\b/i, 'I work in a café in the town centre. I make coffee and sandwiches.'],
    [1, /english|study|learn|class|college|school/i, 'I study English here on Mondays and Wednesdays. I like the speaking lessons.'],
    [1, /\b(eat|food|cook|breakfast|lunch|dinner|drink|restaurant)/i, 'I like fish and rice, and I love cooking. I don\'t like cheese.'],
    [1, /get up|wake|morning|every day|usually|routine|what time/i, 'I get up at half past six. I have breakfast and go to work by bus.'],
    [1, /free time|weekend|hobb|enjoy|evening|\bfun\b|relax/i, 'At the weekend I cook, listen to music and walk in the park.'],
    [1, /sport|football|swim|gym|run/i, 'I like swimming. I don\'t like football very much.'],
    [1, /music|film|tv|book|read|watch/i, 'I like old films and Brazilian music.'],
    [1, /bus|car|travel|transport|train|drive/i, 'I travel by bus. I can\'t drive.'],
    [1, /weather/i, 'It\'s cold here in winter. I like the summer.'],
    [1, /\b(like|favourite)\b/i, 'I like cooking and swimming.'],
    [1, /how are you/i, 'I\'m fine, thank you. And you?'],
  ];
  function elena(q, level) {
    const hit = ELENA.find(([l, re]) => l <= level && re.test(q)) || ELENA.find(([, re]) => re.test(q));
    return hit ? hit[2] : null;
  }

  const TASKS = {
    1: {
      personal: { ask: 'Please ask Elena two questions about her life. For example, ask about her home, her job or her free time.', back: ['And you? Where do you live?', 'What do you do in your free time?'], examiner: ['What do you do in the morning?', 'What do you like about this town?'] },
      talks: [
        { topic: 'your home', points: ['where it is', 'the rooms', 'what you like about it'], ask: ['How many people live in your home?', 'What is your favourite room?'] },
        { topic: 'food you like', points: ['what you eat', 'where you buy it', 'what you don\'t like'], ask: ['Can you cook?', 'What do you drink with your dinner?'] },
        { topic: 'your day', points: ['when you get up', 'what you do in the day', 'what you do in the evening'], ask: ['What time do you go to bed?', 'What do you eat for breakfast?'] },
      ],
      elena: { topic: 'my friend', text: 'I want to talk about my friend Rosa. She is from Spain. She lives near the station with her two sons. Rosa works in a hospital. She is very kind and funny. At the weekend we go to the market and drink coffee. She can cook very good soup.', about: 'Rosa', answers: 'She works five days a week, and she loves her job.' },
      photos: { kinds: ['park'], ask: 'Please look at the photograph. Tell me about it. What can you see? What are the people doing?', more: ['Do you like this place? Why?', 'What do you do in the park?'] },
      listen: [
        { intro: 'You will hear a message.', lines: [['m', 'Hello. This is Tom from the sports centre. Your swimming class is on Monday at half past six. The class is in the small pool. Please bring a towel. Thank you. Goodbye.']],
          gist: { q: 'What is the message about?', ok: /swim|class|lesson|pool/i, a: 'A swimming class.' },
          detail: [{ q: 'What time is the class?', ok: /half ?past ?six|6[:. ]?30|six thirty/i, a: 'Half past six.' }, { q: 'What do you need to bring?', ok: /towel/i, a: 'A towel.' }] },
        { intro: 'You will hear two people talking in the street.', lines: [['f', 'Excuse me. Is there a bus to the hospital?'], ['m', 'Yes. Take the number twelve. The bus stop is opposite the library.'], ['f', 'How much is a ticket?'], ['m', 'It\'s two pounds.'], ['f', 'Thank you very much.']],
          gist: { q: 'What are the two people talking about?', ok: /bus|hospital|transport|travel/i, a: 'The bus to the hospital.' },
          detail: [{ q: 'What number is the bus?', ok: /\b(12|twelve)\b/i, a: 'Number twelve.' }, { q: 'Where is the bus stop?', ok: /library/i, a: 'Opposite the library.' }] },
      ],
      discuss: ['How do you travel in your town?', 'Do you like buses? Why?'],
    },
    2: {
      personal: { ask: 'Please ask Elena two or three questions. Ask about her life now, and about something she did last weekend.', back: ['And what did you do last weekend?', 'How often do you see your friends?'], examiner: ['What are you going to do next weekend?', 'Why is your local area good or bad?'] },
      talks: [
        { topic: 'a day out you enjoyed', points: ['where you went and who with', 'what you did', 'why you liked it'], ask: ['How did you travel there?', 'Do you want to go again?'] },
        { topic: 'a person who is important to you', points: ['who the person is', 'what the person is like', 'something you did together'], ask: ['When did you meet?', 'How often do you see this person?'] },
        { topic: 'a festival or celebration in your country', points: ['when it is', 'what people do and eat', 'the last time you went'], ask: ['What food do people eat?', 'Is it better in your country or in the UK?'] },
      ],
      elena: { topic: 'a trip I went on', text: 'Last summer I went to Brighton with two friends from work. We travelled by train because it was quicker than the bus. First we walked by the sea and took a lot of photos. After that we had fish and chips on the beach. The weather was sunny but really windy, so my hat went into the water! I want to go back next year with my brother.', about: 'the trip', answers: 'We stayed for one day. It was quite expensive, but it was a really good day.' },
      photos: { kinds: ['park', 'street'], ask: 'Please look at these two photographs. Describe them. Then tell me how the two places are different.', more: ['Which place do you prefer? Why?', 'Is your local area more like the first photograph or the second one?'] },
      listen: [
        { intro: 'You will hear a phone message.', lines: [['f', 'Hi, it\'s Sara. I\'m sorry, but I can\'t meet you for lunch on Saturday. My sister had a baby last night, so I\'m going to visit her in hospital. Can we meet next Wednesday? The new café near the station is cheaper than the old one, and the cakes are really good. Call me this evening. Bye!']],
          gist: { q: 'Why is Sara calling?', ok: /can'?t|cannot|not (meet|come)|chang|cancel|lunch|wednesday|another day|different day/i, a: 'She can\'t meet her friend for lunch on Saturday. She wants to change the day.' },
          detail: [{ q: 'What is Sara going to do on Saturday?', ok: /visit|sister|hospital|baby/i, a: 'She is going to visit her sister in hospital.' }, { q: 'Why does Sara like the new café?', ok: /cheap|cake|expensive/i, a: 'It is cheaper and the cakes are really good.' }] },
        { intro: 'You will hear a woman phoning Mr Green about her flat.', lines: [['f', 'Hello, Mr Green? The heating in my flat isn\'t working. It stopped yesterday evening.'], ['m', 'Oh no, I\'m sorry. Is the water hot?'], ['f', 'No, it isn\'t, and it was really cold last night.'], ['m', 'I can come tomorrow morning at half past eight.'], ['f', 'I have to take my son to school then. Could you come after ten?'], ['m', 'Yes, that\'s fine. I\'ll bring you a small heater, too.']],
          gist: { q: 'What is the problem?', ok: /heat|cold|hot water|boiler/i, a: 'The heating isn\'t working.' },
          detail: [{ q: 'When did the heating stop?', ok: /yesterday|last night/i, a: 'Yesterday evening.' }, { q: 'What is Mr Green going to bring?', ok: /heater/i, a: 'A small heater.' }] },
      ],
      discuss: ['What do you do when something in your home breaks?', 'Do you like meeting friends in cafés or at home? Why?'],
    },
    3: {
      personal: { ask: 'Please ask Elena three questions. Ask about something in the past, her life now, and her plans for the future.', back: ['And what about you? What are your plans for next year?', 'What did you use to do when you were a child?'], examiner: ['What do you enjoy most about living here, and why?', 'What might you do differently next year?'] },
      talks: [
        { topic: 'a journey you remember well', points: ['where you were going and why', 'what happened', 'how you felt about it'], ask: ['What was the best part of the journey?', 'Would you do it again?'] },
        { topic: 'a job you would like to do', points: ['what the job is', 'why you would like it', 'what you need to do to get it'], ask: ['What would be the hardest part of that job?', 'What did you want to be when you were a child?'] },
        { topic: 'how mobile phones changed our lives', points: ['what people used to do', 'what is better now', 'what is worse now'], ask: ['How often do you use your phone?', 'Should children have mobile phones?'] },
      ],
      elena: { topic: 'a problem I had and how I solved it', text: 'I\'d like to tell you about my first month in this country. I was looking for a flat, and I didn\'t know anyone. One day, while I was waiting for a bus in the rain, I started talking to an older woman. She said that her neighbour was looking for someone to rent a room. I went to see it that evening, and it was perfect. It was the cheapest room I saw, and the people were lovely. I lived there for two years. If you have a problem, I think you should talk to people, because you might be surprised.', about: 'the room or the woman', answers: 'Yes, we are still friends. She comes to my café every Friday.' },
      role: {
        brief: 'Your English course finishes next week. You and Elena want to thank your teacher. You have £40. Decide what to do, where and when. You must agree on a plan.',
        end: 'Perfect. That\'s our plan, then!',
        steps: [
          { say: 'So, our course finishes next week. What do you think we should do for our teacher?', task: 'Suggest an idea', need: [{ ok: /\b(could|should|let'?s|how about|what about|why don'?t|maybe|perhaps|buy|give|make|have|party|present|gift|card|flowers|cake|meal|dinner|lunch|think)\b/i, miss: 'Do you have any ideas? Maybe a present, or a small party?' }], hint: 'We could… / How about…?', model: 'How about having a small party? We could also buy some flowers.' },
          { say: 'That\'s a nice idea, but I\'m a bit worried about the money. We\'ve only got forty pounds. What do you think?', task: 'Answer the worry and find a solution', need: [{ ok: /\b(could|can|should|if|cheap|cheaper|bring|cook|everyone|each|pay|collect|make|home|enough|don'?t worry|share|small|spend|pounds?|only)\b|£/i, miss: 'I see. But how can we do that with forty pounds?' }], hint: 'I see what you mean, but we could…', model: 'I see what you mean, but everyone could bring some food, so we only need to buy the flowers.' },
          { say: 'Good thinking. Now, where should we do it? The classroom is free, but the park would be more fun.', task: 'Say which place you prefer and why', need: [{ ok: /class ?room|park|college|caf[eé]|home|house|restaurant|there|outside|inside/i, miss: 'So which place do you prefer?' }, { ok: /because|so|if|might|rain|weather|cheap|better|easier|more|quiet|nice|cold|warm|rather|fun|space/i, miss: 'OK. Why do you think that\'s better?' }], hint: 'I\'d rather… because…', model: 'I\'d rather use the classroom, because it might rain next week.' },
          { say: 'You\'re right. I\'m free on Thursday afternoon or Friday evening. When is best for you?', task: 'Agree on a day and time', need: [{ ok: /thursday|friday|afternoon|evening|first|second|both|either/i, miss: 'So is Thursday or Friday better for you?' }], hint: '… would be better for me, because…', model: 'Thursday afternoon would be better, because everyone is at college then.' },
          { say: 'Great. There\'s quite a lot to do. Who\'s going to do what?', task: 'Decide who does each job', need: [{ ok: /\b(i'?ll|i will|i can|i could|i'?m going to|you can|you could|will you|can you|could you|you|i)\b.*\w+/i, miss: 'For example, what will you do, and what should I do?' }], hint: 'I\'ll… if you…', model: 'I\'ll buy the flowers if you tell the other students about the food.' },
          { say: 'That\'s fine with me. So, can you say our plan again, to make sure we agree?', task: 'Sum up the plan', need: [{ ok: /thursday|friday|afternoon|evening|next week/i, miss: 'And when are we doing it?' }, { ok: /party|present|gift|card|flowers|cake|food|meal|dinner|lunch|picnic|class ?room|park|college|caf[eé]|buy|bring/i, miss: 'And what are we going to do?' }], hint: 'So, we\'re going to… on… and I\'ll…', model: 'So, we\'re going to have a small party in the classroom on Thursday afternoon. I\'ll buy the flowers and everyone will bring some food.' },
        ],
      },
      listen: [
        { intro: 'You will hear part of a local radio programme.', lines: [['m', 'And now some local news. The community garden on Park Road, which opened last spring, is looking for volunteers. You don\'t need any experience, because Marta, who runs the garden, will show you what to do. People meet there every Sunday from ten until one. If it rains, they usually go inside and plan the next month\'s work over a cup of tea. If you\'d like to join, don\'t phone the council. Just go along and speak to Marta.']],
          gist: { q: 'What is the main point of this news?', ok: /garden|volunteer|help/i, a: 'A community garden is looking for volunteers.' },
          detail: [{ q: 'Why don\'t you need any experience?', ok: /marta|show|teach|tell you|explain|learn/i, a: 'Because Marta will show you what to do.' }, { q: 'What do people do if it rains?', ok: /inside|plan|tea/i, a: 'They go inside and plan the next month\'s work.' }] },
        { intro: 'You will hear two friends talking.', lines: [['m', 'How was your first week in the new job?'], ['f', 'It was tiring, but I enjoyed it. The people are friendlier than in my old job.'], ['m', 'What do you have to do?'], ['f', 'I check the orders, and then I help the drivers. The worst part is starting at six. I used to start at nine.'], ['m', 'Might they change your hours?'], ['f', 'My manager says I might be able to work afternoons from March. I\'d rather do that, because I could take the children to school.']],
          gist: { q: 'What are the friends talking about?', ok: /job|work/i, a: 'The woman\'s new job.' },
          detail: [{ q: 'What is the worst part of the job?', ok: /six|\b6\b|early|start|hours/i, a: 'She has to start at six o\'clock.' }, { q: 'Why would she rather work in the afternoon?', ok: /child|school|kids/i, a: 'Because she could take the children to school.' }] },
      ],
      discuss: ['What are the good and bad points of starting work early?', 'Would you like to be a volunteer? Why, or why not?'],
    },
  };

  // ---------- writing ----------
  const F = (id, label, name) => ({ id, label, name });
  const PAPERS = {
    1: { total: 40, tasks: [
      { kind: 'form', words: 15, title: 'Fill in a form', text: 'You want to join the town library. Fill in the form. You can use made-up details.', fields: [F('first', 'First name', 1), F('last', 'Surname', 1), F('dob', 'Date of birth'), F('address', 'Address', 1), F('phone', 'Phone number'), F('lang', 'First language', 1), F('likes', 'What do you like reading or watching?')],
        model: { first: 'Sara', last: 'Ali', dob: '4 May 1990', address: '12 Park Road, Leeds', phone: '07700 900123', lang: 'Arabic', likes: 'I like books about food.' } },
      { kind: 'text', words: 25, type: 'message', title: 'Write a message to a classmate', text: 'You are not well today. You can\'t go to your English class. Write a message to your classmate.', points: [['Say how you feel', /\b(ill|sick|not (very )?well|headache|cold|cough|temperature|throat|bad|hurts?|tired|stomach|flu|unwell)\b/i], ['Say you can\'t go to class', /can'?t|cannot|not (go|come|in class)|miss/i], ['Ask one question about the lesson', /\?/]],
        model: 'Hi Omar,\nI am not well today. I have a bad cold and I am in bed. I can\'t come to class. What is the homework for Monday?\nThank you.\nAna' },
      { kind: 'text', words: 25, type: 'invitation', title: 'Write an invitation to a neighbour', text: 'It is your birthday on Saturday. Invite your neighbour to your home.', points: [['Invite your neighbour', /\b(come|invite|party|join|birthday)\b/i], ['Say what time it is', /\b\d{1,2}([:.]\d\d)?\b|o'?clock|half past|quarter|\b(one|two|three|four|five|six|seven|eight|nine|ten|noon|afternoon|evening)\b/i], ['Say what food or drink there is', /food|cake|drink|tea|coffee|pizza|dinner|lunch|eat|juice|rice|sandwich/i]],
        model: 'Dear Maria,\nIt is my birthday on Saturday. Please come to my home at 3 o\'clock. There is a big cake and we have tea and coffee. Can you come?\nFrom Ali' },
    ] },
    2: { total: 45, tasks: [
      { kind: 'form', words: 15, title: 'Fill in a form', text: 'You want to do a computer course at the college. Fill in the form. You can use made-up details.', fields: [F('first', 'First name', 1), F('last', 'Surname', 1), F('dob', 'Date of birth'), F('address', 'Address and postcode', 1), F('email', 'Email address'), F('job', 'Job now, or last job'), F('days', 'Which days can you come?', 1), F('why', 'Why do you want to do this course?')],
        model: { first: 'Omar', last: 'Hassan', dob: '12 June 1988', address: '12 Park Road, Leeds', email: 'omar@example.com', job: 'Driver', days: 'Monday and Friday', why: 'I want to get a better job.' } },
      { kind: 'text', words: 60, type: 'email', title: 'Write an email to a friend', text: 'You moved to a new home last month. Write an email to your friend about it.', points: [['Say where your new home is', /\b(near|next to|in|on|by|opposite|centre|street|road|town|city|village)\b/i], ['Describe it', /room|kitchen|garden|flat|house|window|big|small|quiet|bright/i], ['Say what you did there last weekend', /\b(last|weekend|saturday|sunday)\b[\s\S]*\b(\w+ed|went|had|made|bought|was|were|ate|put|did)\b|\b(\w+ed|went|had|made|bought|was|were|ate|put|did)\b[\s\S]*\b(last|weekend|saturday|sunday)\b/i]],
        model: 'Hi Lena,\nHow are you? I moved to a new flat last month. It is near the park and it is quieter than my old home. There is a small kitchen and a large, sunny living room, so I am very happy here. Last weekend I painted my bedroom and my brother cooked a big dinner. Do you want to visit me next month?\nLove,\nAna' },
      { kind: 'text', words: 70, type: 'email', title: 'Write an email to your teacher', text: 'You missed your English class yesterday. Write an email to your teacher.', points: [['Say sorry', /sorry|apolog/i], ['Explain why you missed the class', /because|\bso\b|had to|was|didn'?t|couldn'?t/i], ['Say when you are coming back', /\b(monday|tuesday|wednesday|thursday|friday|tomorrow|next|will|'ll|going to|coming)\b/i], ['Ask what work to do at home', /\?/]],
        model: 'Dear Helen,\nI am sorry that I missed your class yesterday. My young son was ill, so I had to take him to the doctor. It was a long, tiring day, but he is better now and he can go to school tomorrow. I am going to come back to class on Thursday. I want to study at home before the next lesson. Could you tell me which pages to read? Do we have any homework?\nThank you for your help.\nBest wishes,\nAna' },
    ] },
    3: { total: 70, tasks: [
      { kind: 'form', words: 50, title: 'Fill in a form', text: 'The community garden is looking for volunteers. Fill in the form. You can use made-up details.', fields: [F('first', 'First name', 1), F('last', 'Surname', 1), F('address', 'Address and postcode', 1), F('phone', 'Phone number'), F('days', 'Which days are you free?', 1), { ...F('why', 'Why do you want to be a volunteer, and what are you good at? Write two short paragraphs.'), long: true }],
        model: { first: 'Omar', last: 'Hassan', address: '12 Park Road, Leeds', phone: '07700 900123', days: 'Saturday and Sunday', why: 'I would like to be a volunteer because I enjoy working outside. I also want to meet people who live near me.\nI am good at growing vegetables. I used to help my father on his farm, so I know how to look after plants.' } },
      { kind: 'text', words: 100, type: 'article', plan: true, title: 'Write an article for the college website', text: 'Write an article about a place in your town that is worth visiting. Make a plan first.', points: [['Say what the place is and where it is', /\b(near|next to|in|on|by|opposite|centre|street|road|town|city|outside)\b/i], ['Explain what people can do there', /\b(can|could|you|people|visitors)\b[\s\S]*\b(see|do|eat|walk|visit|buy|enjoy|play|learn|watch|sit|try|take)\b/i], ['Say why you recommend it', /because|recommend|should|worth|best|favourite|love|reason/i]],
        model: 'A place you should visit\nIf you want to relax at the weekend, you should visit Elm Park. It is in the centre of town, opposite the chemist. It opened over a hundred years ago, and it is still the most popular park in the area.\nFirst, walk around the pond, where you can watch the ducks. After that, you can have a picnic under the trees or visit the small café which sells home-made cakes. In summer there are also free concerts.\nI recommend this park because it is quiet, clean and free. When I was looking for a job, I used to sit there every morning. It always made me feel better!' },
      { kind: 'text', words: 100, type: 'email', title: 'Write an email to a friend', text: 'You went to an event last weekend and something went wrong. Write an email to a friend about it.', points: [['Say what the event was', /party|concert|wedding|festival|match|market|event|show|dinner|birthday|game|film|class|picnic/i], ['Explain what went wrong', /\b(but|unfortunately|problem|wrong|late|rain\w*|lost|forgot|broke\w*|didn'?t|couldn'?t|stopped|cancel\w*|when|while)\b/i], ['Invite your friend to do something next weekend', /next|would you like|do you want|why don'?t|how about|let'?s|come|join|\?/i]],
        model: 'Hi Lena,\nHow are you? I must tell you about last weekend! On Saturday I went to my cousin\'s wedding in Leeds. First, we had a wonderful lunch in a large garden. However, while we were eating the cake, it suddenly started to rain.\nEveryone ran inside, but the music system was still in the garden, so it stopped working. In the end, my uncle played the guitar and we danced until midnight. It was the funniest wedding I can remember.\nWould you like to come to the cinema with me next Saturday? I will probably be free after four o\'clock.\nLove,\nAna' },
    ] },
  };

  // ---------- checks: simple signs a computer can see. They are a guide, not a mark. ----------
  const words = t => (t.match(/[A-Za-z0-9'\u2019@.:£-]*[A-Za-z0-9][A-Za-z0-9'\u2019@.:-]*/g) || []).length;
  const LINK = /\b(first|firstly|then|next|after that|finally|also|however|because|when|while|although|so|if|in the end|later|before)\b/gi;
  const ADJ = /\b(big|small|large|little|new|old|good|bad|nice|lovely|beautiful|quiet|quieter|noisy|busy|clean|dirty|bright|sunny|dark|warm|cold|hot|happy|sad|kind|friendly|funny|long|short|tiring|tired|ill|sick|better|easy|difficult|cheap|cheaper|expensive|modern|comfortable|great|wonderful|interesting|important|young|white|blue|green|red|delicious|pretty|tall|free|ready|sorry)\b/gi;
  const PAST = /\b(was|were|did|didn'?t|went|had|came|saw|made|met|took|bought|ate|got|felt|gave|told|said|left|found|started|\w{2,}ed)\b/i;
  const FUTURE = /\b(will|won'?t|going to|next (week|weekend|month|year|summer)|tomorrow|might|plan to|want to|hope to)\b|'ll\b/i;
  const COMPARE = /\b(more \w+|\w+er than|quieter|busier|bigger|smaller|better|worse|noisier|cleaner|cheaper|nicer|than|different|but|both)\b/i;
  const uniq = (t, re) => new Set((t.match(re) || []).map(x => x.toLowerCase())).size;
  const isAsk = t => /\?/.test(t) || /^\W*((and|so|ok|okay|hello|hi|elena)\W+)*(who|what|when|where|why|which|how|whose|do|does|did|are|is|was|were|can|could|will|would|have|has|may|might|should|tell me|can you)\b/i.test(t);
  const lines = t => t.split(/\n+/).map(x => x.trim()).filter(Boolean);
  const greeting = l => l.length < 30 && /^(dear|hi|hello|hey)\b/i.test(l), closing = l => words(l) <= 3 && !/[?!]$/.test(l);
  // The sentences of a message, without the greeting, the name at the end or a title.
  function body(text, type) { const l = lines(text); if (l.length && greeting(l[0])) l.shift(); else if (type === 'article' && l.length > 1 && !/[.!?]$/.test(l[0])) l.shift(); while (l.length > 1 && closing(l[l.length - 1])) l.pop(); return l; }

  // answer: { fields: {id: text}, text, plan }. Gives [{ok, label, more}].
  function checkWriting(task, level, answer) {
    const out = [], add = (ok, label, more) => out.push({ ok: !!ok, label, more: ok ? '' : more });
    if (task.kind === 'form') {
      const v = answer.fields || {}, empty = task.fields.filter(f => !(v[f.id] || '').trim());
      add(!empty.length, 'The form is complete', 'Still empty: ' + empty.map(f => f.label.split(/[?,]/)[0].toLowerCase()).join(', ') + '. In the exam you can leave a box empty only if it is not about you.');
      const small = task.fields.filter(f => f.name && (v[f.id] || '').trim() && !/[A-Z]/.test(v[f.id]));
      if (level < 3) add(!small.length && empty.length < task.fields.length, 'Names, places, days and languages start with a capital letter', small.length ? 'Look at: ' + small.map(f => f.label.toLowerCase()).join(', ') + '.' : 'Fill in the form first.');
      const long = task.fields.find(f => f.long);
      if (long) { const t = v[long.id] || ''; add(lines(t).length >= 2, 'The long answer has two paragraphs', 'Press Enter to start a second paragraph.'); add(words(t) >= 35, 'The long answer gives enough information', `You wrote ${words(t)} words. The whole form should be about ${task.words} words.`); }
      return out;
    }
    const t = (answer.text || '').replace(/\u2019/g, "'"), n = words(t), b = body(t, task.type), sent = b.join(' ').split(/(?<=[.!?])\s+/).filter(s => words(s) >= 3), low = Math.ceil(task.words * 0.9);
    add(n >= low, `Long enough (about ${task.words} words)`, `You wrote ${n} words. Try to add more detail.`);
    task.points.forEach(([label, re]) => add(re.test(t), label, 'The computer could not find this. If you wrote it in different words, that is fine.'));
    if (task.plan) add(words(answer.plan || '') >= 6, 'You made a plan', 'Write a few notes in the plan box first. The plan is part of the marking.');
    const min = [0, 2, 3, 4][level]; add(sent.length >= min, `At least ${min} full sentences`, `I found ${sent.length}. Finish each sentence with a full stop.`);
    add(b.length && b.every(l => /[.!?]["')]*$/.test(l)), 'Full stops and question marks', 'Every sentence needs a full stop or a question mark at the end.');
    const caps = sent.filter(s => /^[a-z]/.test(s)).length; if (level === 1 ? task.type === 'message' : true) add(sent.length && !caps && !/(^|\s)i(?=\s|'|$)/.test(t), 'Capital letters', 'Start every sentence with a capital letter, and always write "I" with a capital.');
    if (level === 2) { add(/\b(and|but|so|because|or)\b/i.test(t), 'A longer sentence with and, but, so or because', 'Join two ideas in one sentence.'); add(uniq(t, ADJ) >= 2, 'Adjectives (describing words)', 'Add two or more, for example: quiet, sunny, friendly.'); }
    if (level === 3) { if (task.plan) add(b.length >= 2, 'Two or more paragraphs', 'Press Enter to start a new paragraph for each main point.'); add(uniq(t, LINK) >= 3, 'Linking words that put your ideas in order', 'Try: first, after that, however, because, in the end.'); }
    return out;
  }

  // turns: [{ kind: 'ask' | 'answer' | 'talk' | 'describe' | 'opinion' | 'listen', text, right }]
  function checkSpeaking(no, level, turns) {
    const out = [], add = (ok, label, more) => out.push({ ok: !!ok, label, more: ok ? '' : more }), of = k => turns.filter(t => t.kind === k), all = turns.map(t => t.text).join(' . ').replace(/\u2019/g, "'");
    const asks = of('ask').filter(t => isAsk(t.text)).length, full = t => words(t.text) >= [0, 4, 6, 8][level], reason = /\b(because|so|as|since)\b/i;
    if (no === 1) {
      add(asks >= 2, 'You asked your partner questions', 'Ask two or more clear questions, for example: Where…? What…? Do you…?');
      const a = of('answer'); add(a.length && a.filter(full).length >= Math.ceil(a.length * 0.75), 'You gave full answers', 'Say one more thing each time. Do not answer with one or two words.');
      if (level > 1) add(PAST.test(all), 'You talked about the past', 'Use past verbs, for example: I went… I visited…'); if (level > 2) add(FUTURE.test(all), 'You talked about the future', 'Use going to, will or might.');
    } else if (no === 2) {
      const n = words(of('talk').map(t => t.text).join(' ')), aim = [0, 40, 90, 120][level];
      add(n >= aim, 'You talked for long enough', `You said about ${n} words. ${level === 1 ? 'Try to say a little more about each point.' : 'The talk should last two minutes, so give more detail about each point.'}`);
      if (level === 2) add(/\b(and|but|so|because)\b/i.test(all) && uniq(all, ADJ) >= 2, 'You gave details', 'Add describing words, and join your ideas with and, but, so or because.'); if (level === 3) add(uniq(of('talk').map(t => t.text).join(' '), LINK) >= 3, 'You put your ideas in order', 'Try: first, after that, however, in the end.');
      const a = of('answer'); add(a.length && a.every(t => words(t.text) >= 3), 'You answered your partner\'s questions', 'Give a full answer to each question.');
      add(asks >= 2, 'You asked your partner two questions', 'Listen for something interesting, and ask two clear questions about it.');
    } else if (no === 3 && level < 3) {
      const d = of('describe').map(t => t.text).join(' '); add(words(d) >= [0, 15, 35][level], level === 1 ? 'You described the photograph' : 'You described both photographs', 'Say more: the place, the people, the colours and what is happening.');
      if (level === 1) add(/\b(there (is|are)|there's|i can see|\w+ing)\b/i.test(d), 'You said what there is and what people are doing', 'Try: There is… There are… They are …ing.'); else add(COMPARE.test(d), 'You compared the photographs', 'Try: The first place is quieter than the second one.');
      add(of('opinion').some(t => /\b(like|love|prefer|think|don'?t|nice|good|better|beautiful|enjoy|favourite)\b/i.test(t.text)), 'You gave your opinion', 'Try: I like… I don\'t like… I think…'); if (level === 2) add(of('opinion').some(t => reason.test(t.text)), 'You gave a reason', 'Use because.');
    } else if (no === 3) {
      add(/\b(could|should|shall|let'?s|how about|what about|why don'?t|maybe|perhaps)\b/i.test(all), 'You made suggestions', 'Try: We could… How about…? Why don\'t we…?');
      add(reason.test(all), 'You gave reasons', 'Say why, with because or so.'); add(turns.every(t => !t.helped), 'You moved the plan forward by yourself', 'Try the role play again without help.'); add(turns.some(t => t.kind === 'plan'), 'You agreed on a plan', 'Finish by saying the plan together.');
    } else {
      const g = of('gist'), d = of('detail'); add(g.length && g.every(t => t.right), `Main idea: ${g.filter(t => t.right).length} of ${g.length}`, 'The first time, listen for the topic. Do not worry about every word.');
      add(d.length && d.every(t => t.right), `Details: ${d.filter(t => t.right).length} of ${d.length}`, 'You hear the question before the second listening. Listen only for that answer.');
      const o = of('opinion'); add(o.length && o.every(t => words(t.text) >= [0, 4, 6, 8][level]), 'You joined in the discussion', 'Say what you think and add a reason or an example.');
    }
    return out;
  }

  root.Exams = { SPEAK, TASKS, PAPERS, elena, words, isAsk, checkWriting, checkSpeaking };
})(typeof window === 'undefined' ? globalThis : window);
