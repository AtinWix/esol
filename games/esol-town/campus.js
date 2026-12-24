// The college campus: who works there, what they say and how reception gives directions. The buildings are drawn in town.js, and the way to each one is in life.js.
// Conversations use the same steps as the challenge cards (see the top of challenges.js). There is one for each level.
((root) => {
  Object.assign(root.Content.PEOPLE, {
    desk: { name: 'Zara', job: 'college receptionist', voice: 'f', skin: 0xc68e62, hair: 0x1b120e, head: 'long', top: 0x4a3572, legs: 0x22303a },
    tutor: { name: 'Ben', job: 'English teacher', voice: 'm', skin: 0xf4cdb0, hair: 0x5a3a22, head: 'short', top: 0x2467a8, legs: 0x4b5358 },
    maths: { name: 'Olu', job: 'maths teacher', voice: 'm', skin: 0x4f3324, hair: 0x15100d, head: 'short', top: 0xf2a71b, legs: 0x2b2d42 },
    head: { name: 'Ms Clarke', job: 'college manager', voice: 'f', skin: 0x8d5a3b, hair: 0x15100d, head: 'bun', top: 0x8a1f4a, legs: 0x22303a },
    support: { name: 'Tariq', job: 'student support officer', voice: 'm', skin: 0xb97d50, hair: 0x1d1512, head: 'short', top: 0x2aa198, legs: 0x2b3440 },
    classmate: { name: 'Jin', job: 'student in your class', voice: 'f', skin: 0xeec39a, hair: 0x15100d, head: 'long', top: 0xe8432e, legs: 0x3d405b },
  });

  // ---------- reception ----------
  const DESK = {
    hello: 'Hello, and welcome to the college. How can I help you?', which: 'Of course. Which exam would you like to take: speaking and listening, reading, or writing?', pick: 'Sorry, which exam? Speaking and listening, reading, or writing?',
    go: 'Thank you. The exam hall is Block B, on the other side of the gate. Please go in, sit down at an empty table and wait for Helen. Good luck!', bye: 'You\'re welcome. Goodbye!', what: 'Yes, of course. What are you looking for?', lost: 'Sorry, I don\'t understand. Are you looking for a building, or would you like to take an exam?', where: 'Which building are you looking for?', here: 'This is reception. If you want to join a course, please talk to David.',
  };
  const PAPER = [['write', /writ/i], ['read', /read/i], ['speak', /speak|listen|talk/i]], AGAIN = /\b(again|repeat|pardon|slow(ly|er)?|didn'?t (understand|hear|catch)|don'?t understand)\b|^\W*(sorry|what)\W*$/i, BYE = /\b(thanks?|thank you|cheers|bye|goodbye)\b/i;
  // What Zara says back. s = { asking, last, before } from the turn before. book = the exam that has been arranged.
  function reception(text, s, level) {
    const t = text.replace(/\u2019/g, '\''), paper = PAPER.find(p => p[1].test(t)), exam = /\bexams?\b|\btests?\b/i.test(t);
    if (s.last && AGAIN.test(t)) return { ok: true, says: s.last, before: s.before, asking: s.asking };
    if (paper && (s.asking || exam)) return { ok: true, says: DESK.go, book: paper[0] };
    if (exam) return { ok: true, says: DESK.which, asking: true };
    const r = root.Life.neighbour(t, level, s.before, true);
    if (r.place === 'r-reception') return { ok: true, says: DESK.here };
    if (r.kind === 'way') { const p = { ...root.Life.ROOMS, ...root.Life.WAY }[r.place]; return { ok: true, before: r.place, says: `${p.say[0].toUpperCase() + p.say.slice(1)}? ${p[level]}` }; }
    if (r.kind === 'land' || r.kind === 'check') return { ok: true, says: r.says, before: r.place };
    if (BYE.test(t)) return { ok: true, says: DESK.bye, done: true };
    if (s.asking) return { ok: false, says: DESK.pick, asking: true };
    if (/\bwhere\b|looking for|\bfind\b|\bbuilding\b/i.test(t)) return { ok: false, says: DESK.where };
    if (/\b(hello|hi|hey|good (morning|afternoon|evening)|excuse me|help)\b/i.test(t) && t.split(' ').length < 7) return { ok: true, says: DESK.what };
    return { ok: false, says: DESK.lost };
  }

  // ---------- conversations in the rooms ----------
  const s = (say, task, need, hint, model, polite) => ({ say, task, need: need.map(([ok, miss, yes]) => ({ ok, miss, ...(yes && { yes }) })), hint, model, ...(polite && { polite }) });
  const bye = (say, model) => s(say, 'Say thank you and goodbye', [[/\b(thanks?|thank you|cheers|bye|goodbye|you too|see you|take care|have a (nice|good|lovely)|great|lovely|no problem)\b/i, 'OK. Goodbye!', true]], 'Thank you… Goodbye.', model || 'Thank you very much. Goodbye.');
  const WHY = /because|cause|\bso\b|\bas\b|since|have to|had to|need|work|ill|sick|doctor|bus|train|child|kids|son|daughter|appointment/i, YN = /\b(yes|yeah|no|not|ok|okay|sure|fine|please|thanks?|sorry|can'?t|can|will|i'?ll|great|perfect|of course)\b/i;
  const TALKS = {
    tutor: [
      ['Tell your teacher why you were late', 'You were late for class this morning. The bus was late.', [
        s('Hello! Come in. We didn\'t see you at nine o\'clock. Are you OK?', 'Say sorry, and say you were late', [[/sorry|late|ok|fine|yes/i, 'Were you late today?', true]], 'Hello. I\'m sorry I was…', 'Hello, Ben. I\'m sorry I was late.'),
        s('That\'s OK. What was the problem?', 'Say why you were late', [[/bus|train|traffic|child|son|daughter|ill|doctor|sleep|late|work/i, 'Was it the bus?', true]], 'The bus was…', 'The bus was late.'),
        s('I see. We did page twelve today. Can you do it at home?', 'Say yes, and ask when he wants it', [[/yes|ok|okay|sure|can|will|of course|no problem/i, 'Can you do page twelve tonight?', true]], 'Yes, I can. When…?', 'Yes, I can. When do you want it?'),
        bye('Tomorrow is fine. See you in class!', 'Thank you. See you tomorrow.')], 'Bye! Don\'t be late!'],
      ['You haven\'t done your homework', 'Your homework was for today, but your son was ill last night, so you couldn\'t finish it. Ask for more time.', [
        s('Hi there! Are you looking for me? Have you got your homework?', 'Say you haven\'t finished it, and why', [[/not|n'?t\b|sorry|no\b|half|finish/i, 'So is your homework finished?'], [/son|child|ill|sick|hospital|work|busy|time|because/i, 'Oh. What happened?']], 'I\'m sorry, I didn\'t… because…', 'I\'m sorry, I didn\'t finish it because my son was ill last night.'),
        s('Oh, I\'m sorry to hear that. How is he now?', 'Say how he is', [[/better|fine|ok|okay|well|good|still|worse|home|bed|sleeping/i, 'Is he feeling better?', true]], 'He\'s…, thank you.', 'He\'s much better today, thank you.'),
        s('Good. So when can you give me the homework?', 'Ask for more time, politely', [[/(mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|week|days|tonight|more time/i, 'Which day is good for you?']], 'Could I give it to you on…?', 'Could I give it to you on Thursday, please?'),
        bye('Yes, that\'s fine. I hope your son is well soon.', 'Thank you, Ben. See you on Thursday.')], 'Bye! See you in class.'],
      ['Moving to a higher class', 'You think your class is too easy for you. Ask your teacher if you could move up. You are free on Mondays and Wednesdays only.', [
        s('Hello! Have a seat. What did you want to talk about?', 'Explain why you want to move up', [[/higher|move|level|class|easy|next|difficult|change/i, 'Is it about your class?'], [/easy|bored|know|fast|finish|already|ready|because|learn|need|improve/i, 'And why do you feel that way?']], 'I was wondering if I could… because…', 'I was wondering if I could move to a higher class, because the work is quite easy for me now.'),
        s('I can see why. Your speaking is very good, but your writing still needs some work. What do you think?', 'Agree or disagree politely, and say what you will do', [[/agree|right|true|think|know|but|understand|see|disagree|yes|no/i, 'Do you agree with me about the writing?', true], [/practi[sc]e|write|more|homework|try|will|'ll|could|help|every|improve/i, 'So what could you do about it?']], 'I see what you mean. I could…', 'I see what you mean. I could write something every day and show it to you.'),
        s('I like that plan. The higher class is on Mondays and Thursdays. Would that suit you?', 'Explain the problem with the days, and ask about another way', [[/thursday|wednesday|only|n'?t|can'?t|unfortunately|afraid|problem|not/i, 'Are you free on both days?'], [/could|is there|other|another|different|possible|instead|swap|change|if|wednesday/i, 'What could we do about it, then?']], 'Unfortunately…. Is there another…?', 'Unfortunately, I\'m not free on Thursdays. Is there another group on a Wednesday?'),
        bye('There might be. I\'ll ask the manager, and I\'ll let you know by Friday.', 'Thank you, I really appreciate it. Goodbye.')], 'You\'re welcome. Keep up the good work!']],
    maths: [
      ['Join the maths class', 'You want to study maths. You are free in the evening. Ask when the class is.', [
        s('Hello. I\'m Olu. I teach maths. Can I help you?', 'Say you want to study maths', [[/math|number|class|course|study|learn/i, 'Do you want to study maths?', true]], 'Hello. I want to…', 'Hello. I want to study maths, please.', ['hello']),
        s('Great! Are you free in the morning or in the evening?', 'Say when you are free', [[/evening|morning|afternoon|night|after/i, 'Morning or evening?']], 'I\'m free…', 'I\'m free in the evening.'),
        s('Good. We have an evening class. Do you have a question?', 'Ask about the day or the time', [[/when|what time|what day|which day|how (long|much)|where|start|day|time/i, 'Do you want to know the day and the time?', true]], 'What time…? / What day…?', 'What day is the class, and what time does it start?'),
        bye('It\'s on Tuesday, from six to eight. Bring a pen and a calculator.', 'Thank you. See you on Tuesday.')], 'See you on Tuesday!'],
      ['You don\'t understand the maths', 'You missed two maths lessons last week because you were working. Now you don\'t understand percentages.', [
        s('Hi! We missed you last week. Where were you?', 'Say where you were and why', [[/work|job|shift|busy|boss|manager/i, 'Were you ill, or were you working?']], 'I was… because…', 'I was working. I had extra shifts last week, so I missed two lessons.'),
        s('I understand. We studied percentages. Did you find them difficult?', 'Say what you don\'t understand', [[/yes|difficult|hard|understand|percent|confus|n'?t|bit|how/i, 'Do you understand percentages?', true]], 'Yes. I don\'t understand how to…', 'Yes, I don\'t understand how to find ten per cent of a number.'),
        s('Don\'t worry. I can help you before the next class, or you can watch a video at home. Which is better for you?', 'Choose one and say why', [[/before|class|video|home|help|both|you\b/i, 'So, extra help or the video?'], [/because|better|easier|quick|ask|questions?|time|free|busy|work|again|slow/i, 'Why is that better for you?']], '… is better, because…', 'Extra help is better, because I can ask you questions.'),
        bye('Good idea. Come at half past five on Tuesday.', 'Thank you, Olu. See you on Tuesday.')], 'Bye! You\'ll be fine.'],
      ['Should you take the maths exam?', 'Your teacher thinks you should take the maths exam in the summer. You are worried that you aren\'t ready. You would rather wait until the autumn.', [
        s('Ah, I\'m glad you\'re here. I think you should take the exam this summer. How do you feel about it?', 'Say how you feel, and why', [[/worr|nervous|not sure|ready|scared|happy|think|feel|rather|afraid|excited|unsure/i, 'Are you happy about it, or a bit worried?'], [/because|since|as|so|n'?t|need|more|time|difficult|practi/i, 'What makes you feel like that?']], 'To be honest, I\'m… because…', 'To be honest, I\'m a bit worried, because I don\'t feel ready yet.'),
        s('That\'s natural. But you got 80 per cent in the last test, which is excellent. What worries you most?', 'Explain what worries you most', [[/time|questions?|read|english|word|forget|fail|fractions|percent|nervous|exam|understand|long|finish/i, 'Is it the maths, or the English in the questions?']], 'What worries me most is…', 'What worries me most is the long questions, because the English is difficult.'),
        s('I can help you with that. So, what would you rather do: take it in the summer, or wait until the autumn?', 'Say what you would rather do, and why', [[/summer|autumn|wait|now|later/i, 'Summer or autumn?'], [/because|so|if|more|practi|time|help|ready|then|better/i, 'Can you tell me why?']], 'I\'d rather… because…', 'I\'d rather wait until the autumn, because I\'d have more time to practise.'),
        bye('That\'s your decision, and it makes sense. Let\'s make a study plan together next week.', 'Thank you for understanding. See you next week.')], 'My pleasure. See you then.']],
    head: [
      ['Complain about your teacher', 'Your teacher speaks very fast and you don\'t understand. Tell the manager. Be polite.', [
        s('Hello. I\'m Ms Clarke, the manager. Please sit down. What is the problem?', 'Say you have a problem with your teacher', [[/teacher|class|lesson/i, 'Is it about your class or your teacher?'], [/fast|quick|understand|slow/i, 'What does your teacher do?']], 'I have a problem with… He speaks…', 'I have a problem with my teacher. He speaks very fast.'),
        s('I see. I\'m sorry. Do you like the lessons?', 'Say what you like or don\'t like', [[/yes|no|like|love|but|good|nice|difficult|understand|ok/i, 'Are the lessons good or bad?', true]], 'Yes, but… / No, because…', 'Yes, I like the lessons, but I don\'t understand everything.'),
        s('Thank you for telling me. What do you want your teacher to do?', 'Say what you want', [[/slow|speak|help|write|again|repeat|more|board|explain/i, 'Do you want him to speak slowly?', true]], 'I want him to…', 'I want him to speak slowly and write the words on the board.'),
        bye('OK. I can talk to him today.')], 'You\'re welcome. Goodbye.'],
      ['Your teacher is always late', 'Your teacher was late three times last week, and he ended the lesson early on Friday. Explain this to the manager.', [
        s('Come in. How can I help you today?', 'Say why you came', [[/teacher|lesson|class|complain/i, 'Is it about your course?'], [/late|early|time/i, 'What happened exactly?']], 'I\'d like to talk about… He was…', 'I\'d like to talk about my teacher. He was late three times last week.'),
        s('Oh, I\'m sorry. How late was he, and did anything else happen?', 'Give more details', [[/minutes|hour|early|friday|ended|finish|left|long/i, 'For example, how many minutes did you wait?']], 'We waited… And on Friday…', 'We waited for twenty minutes, and on Friday he finished the lesson early.'),
        s('That isn\'t good. How did the other students feel?', 'Describe how the other students felt', [[/angry|unhappy|annoyed|upset|bored|sad|tired|worried|not happy|same|left|home|cross/i, 'Were they angry, or was it OK for them?']], 'They were… because…', 'They were annoyed because we pay for the course and we want to learn.'),
        s('I understand. What would you like me to do?', 'Say what you want to happen', [[/talk|speak|tell|ask|time|extra|lesson|change|teacher|money/i, 'Should I speak to him?', true]], 'Could you…, please?', 'Could you talk to him, please? We also need some extra time.'),
        bye('Yes, I\'m going to speak to him this afternoon. Thank you for telling me.')], 'Goodbye. My door is always open.'],
      ['Make a formal complaint', 'Your teacher hasn\'t marked any homework for six weeks, and the exam is getting close. You have already spoken to him, but nothing has changed. Stay calm and polite.', [
        s('Good morning. I understand that you\'d like to make a complaint. Could you tell me what has happened?', 'Explain the problem clearly', [[/homework|mark|feedback|correct/i, 'What is the complaint about, exactly?'], [/weeks?|month|six|since|yet|never|any/i, 'And how long has this been going on?']], 'I\'m sorry to say that my teacher hasn\'t… for…', 'I\'m sorry to say that my teacher hasn\'t marked any of our homework for six weeks.'),
        s('I\'m concerned to hear that. Have you spoken to your teacher about it?', 'Say what you have already done, and the result', [[/yes|spoke|spoken|told|asked|talked|already|have|no|emailed/i, 'Did you try to talk to him first?', true], [/but|nothing|change|promis|said|still|busy|same|again/i, 'And what was the result?']], 'Yes, I have, but…', 'Yes, I\'ve already spoken to him. He said that he was busy, but nothing has changed.'),
        s('To be fair, he has had a lot of extra classes this term. How is this affecting you?', 'Accept his point politely, but explain why it matters', [[/exam|mistake|learn|progress|know|improve|worr|prepare|fail|ready|behind|stress/i, 'Why is it a problem for you in particular?']], 'I understand that he\'s busy. However,…', 'I understand that he\'s busy. However, the exam is getting close, and I don\'t know what mistakes I\'m making.'),
        s('That\'s a very reasonable point. What would you see as a good solution?', 'Suggest a solution', [[/could|should|would|like|if|mark|week|another|teacher|feedback|date|by|someone|help/i, 'What would you like to happen next?']], 'It would help if… / Perhaps he could…', 'It would help if he could mark our last two pieces of work by the end of next week.'),
        bye('I think that\'s fair. I\'ll meet him today, and I\'ll write to you by Friday to tell you what we\'ve agreed.', 'Thank you for taking this seriously. Goodbye.')], 'Thank you for explaining it so calmly. Goodbye.']],
    support: [
      ['You lost your student card', 'You lost your student card yesterday. You need a new one. You can use a made-up name.', [
        s('Hello. This is student services. What do you need?', 'Say you lost your student card', [[/card/i, 'Is it about your student card?', true], [/lost|lose|new|find|can'?t|where/i, 'What is the problem with your card?']], 'Hello. I lost…', 'Hello. I lost my student card. I need a new one, please.', ['hello']),
        s('OK, no problem. When did you lose it?', 'Say when you lost it', [[/yesterday|today|(mon|tues|wednes|thurs|fri|satur|sun)day|morning|night|last|week|ago|know/i, 'Today or yesterday?']], 'I lost it…', 'I lost it yesterday.'),
        s('What\'s your first name, please, and how do you spell it?', 'Say your name and spell it', [[/\w{2,}/i, 'What\'s your name, please?']], 'My name is… It\'s spelt…', 'My name is Ana. It\'s spelt A, N, A.'),
        bye('Thank you. Your new card is ready tomorrow. It\'s free.')], 'Goodbye. Be careful with the new one!'],
      ['Help with travel money', 'You live a long way from the college. You take two buses and it is expensive. You heard that the college can help.', [
        s('Hi, I\'m Tariq. How can I help?', 'Ask about help with travel money', [[/travel|bus|money|transport|help|pay|expensive|ticket/i, 'Is it about money, your course or something else?']], 'I heard that… Can you help me with…?', 'I heard that the college can help students with travel money. Is that right?'),
        s('Yes, sometimes we can. How do you travel to college, and how long does it take?', 'Describe your journey', [[/bus|train|walk|car|bike|tube|two/i, 'Do you come by bus?', true], [/minutes|hour|long|half/i, 'And how long does the journey take?']], 'I take… It takes…', 'I take two buses. It takes about an hour.'),
        s('That\'s a long journey. How many days a week do you come here?', 'Answer the question', [[/\b(one|two|three|four|five|every|1|2|3|4|5|once|twice)\b|(mon|tues|wednes|thurs|fri)day/i, 'For example, two or three days a week?']], 'I come here…', 'I come here three days a week.'),
        bye('Then I think we can help you. Fill in this form and bring it back with your bus tickets.')], 'You\'re welcome. See you soon.'],
      ['Changing your class time', 'You have found a new job which starts at one o\'clock every day, so you can\'t come to your afternoon class any more. You don\'t want to leave the college.', [
        s('Hello, take a seat. What brings you here today?', 'Explain your situation', [[/job|work/i, 'Has something changed for you?'], [/afternoon|class|time|one|come|attend|can'?t|clash/i, 'And how does that affect your course?']], 'I\'ve just found a job which…, so…', 'I\'ve just found a job which starts at one o\'clock, so I can\'t come to my afternoon class.'),
        s('Congratulations on the job! You could leave the course and come back next year. How would you feel about that?', 'Say politely that you would rather not, and why', [[/rather|not|n'?t|prefer|don'?t want|no\b|continue|stay|keep/i, 'So would you like to stay on the course?', true], [/because|exam|forget|need|improve|learn|progress|important|want|english|friends/i, 'Why is it important to you to continue?']], 'I\'d rather not, because…', 'I\'d rather not, because I need to improve my English for my new job.'),
        s('I\'m glad to hear it. There\'s a morning class, but it\'s full at the moment. What else could you do?', 'Suggest a solution', [[/wait|list|evening|online|saturday|weekend|if|could|another|home|different|until/i, 'Have you thought about evenings, or a waiting list?']], 'Could I…? / If…, I could…', 'Could I join the waiting list, and study in the evening until there is a place?'),
        bye('That would work very well. I\'ll put your name on the list, and the evening class starts on Monday.', 'That\'s wonderful. Thank you for all your help.')], 'Good luck with the new job!']],
    classmate: [
      ['Meet another student', 'Jin is a new student in your class. Say hello and talk to her. You can use a made-up name.', [
        s('Hello! I\'m Jin. I\'m new here. What\'s your name?', 'Say hello and say your name', [[/\w{2,}/i, 'What\'s your name?']], 'Hello. My name is…', 'Hello, Jin. My name is Ana. Nice to meet you.', ['hello']),
        s('Nice to meet you! Where are you from?', 'Say where you are from', [[/from|\b[A-Z][a-z]+\b|country|live|here/, 'Which country are you from?']], 'I\'m from…', 'I\'m from Brazil.'),
        s('Oh, nice! I\'m from Korea. Do you like this class?', 'Say if you like the class, and why', [[/yes|no|like|love|good|nice|fun|great|difficult|friendly/i, 'Is it a good class?', true]], 'Yes, I do. The teacher is…', 'Yes, I do. The teacher is funny and the students are friendly.'),
        s('Good! I want to have a coffee now. Do you want to come with me?', 'Say yes or no, politely', [[YN, 'Would you like a coffee?', true]], 'Yes, please. / Sorry, I can\'t…', 'Yes, please. Let\'s go to the canteen.')], 'Great! Let\'s go.'],
      ['Jin missed the lesson', 'Jin was at the dentist yesterday, so she missed the lesson. You read a story about a man who lost his wallet, and you had to write about your weekend for homework.', [
        s('Hi! I went to the dentist yesterday, so I missed the lesson. What did you do in class?', 'Tell her what you did', [[/read|stor|wallet|man|lost|wrote|talk|learn|studied|did/i, 'Did you read something, or was it grammar?']], 'We read… about…', 'We read a story about a man who lost his wallet.'),
        s('That sounds interesting. What happened to him?', 'Tell her what happened in the story', [[/lost|wallet|found|police|bus|shop|gave|money|someone|woman/i, 'What did he lose?']], 'He lost… and then…', 'He lost his wallet on a bus, and then a kind woman found it.'),
        s('Oh, how nice! Is there any homework?', 'Tell her about the homework', [[/writ|weekend|yes/i, 'Do we have to write something?', true]], 'Yes. We have to…', 'Yes. We have to write about our weekend.'),
        s('Thanks! Do you want to do it together in the learning centre?', 'Agree, or say no politely and give a reason', [[YN, 'Are you free after class?', true]], 'Yes, good idea. / Sorry, I have to…', 'Yes, good idea. Let\'s meet after class.')], 'Perfect. You\'re a good friend!'],
      ['A group presentation', 'You and Jin have to give a presentation about a problem in your town. Another student in your group, Marco, isn\'t doing any work.', [
        s('Hi. I\'m getting worried about our presentation. Marco hasn\'t done anything! What do you think we should do?', 'Give your opinion or suggest something', [[/should|could|talk|ask|tell|speak|maybe|perhaps|why don'?t|let'?s|teacher|think|message/i, 'Should we talk to him, or tell the teacher?']], 'I think we should… before we…', 'I think we should talk to him before we tell the teacher.'),
        s('You\'re probably right, but I don\'t want to argue with him. How could we say it nicely?', 'Suggest what to say to Marco', [[/say|ask|could|would|if|is everything|help|need|all right|okay|ok|problem|tell|worr|busy/i, 'What words would you use?']], 'We could ask him if…', 'We could ask him if everything is all right, and if he needs any help.'),
        s('That\'s kind. Now, what should our presentation be about? I was thinking about traffic.', 'Agree, or suggest another topic, with a reason', [[/traffic|rubbish|litter|hous|rent|noise|bus|crime|park|pollution|agree|idea|cars|prices|shops|jobs/i, 'Do you like the idea of traffic?', true], [/because|since|as|so|everyone|people|interesting|important|easy|lots?|many/i, 'Why do you think so?']], 'That\'s a good idea, because… / How about…?', 'That\'s a good idea, because everyone in the class has an opinion about it.'),
        s('Great. If I make the slides, what will you do?', 'Offer to do something', [[/i'?ll|i will|i can|i could|find|write|speak|talk|photos?|research|information|start|begin|practi/i, 'Would you rather write it or speak first?']], 'If you…, I\'ll…', 'If you make the slides, I\'ll find some information and take some photos.')], 'Deal! I feel much better now. Thank you.']],
  };
  const talkFor = (id, level) => { const [title, story, steps, end] = TALKS[id][level - 1]; return { id: `cp-${id}-${level}`, kind: 'campus', level, title, story, steps, end }; };

  // What Claude can choose from when it plays a character, so that every word has been recorded.
  const REACT = ['Oh, I see.', 'That\'s great!', 'Good idea.', 'No problem at all.', 'Oh dear, I\'m sorry to hear that.', 'Thank you for telling me.', 'That\'s very kind of you.', 'I understand.', 'That\'s fine.', 'Oh, really?', 'All right, no problem.', 'Lovely!'];
  const ASK = ['Sorry, I don\'t understand. Could you say that in a different way?', 'Sorry, could you tell me a little more?', 'I\'m not sure what you mean. Can you explain?'];

  root.Campus = { DESK, TALKS, reception, talkFor, REACT, ASK };
})(typeof window === 'undefined' ? globalThis : window);
