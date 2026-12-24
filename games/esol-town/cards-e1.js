// A second Entry 1 card for every place. Load after challenges.js.
// Each step: [what the person says, the task, [[pattern, what they say if it is missing, 'yes' if a plain yes is then enough]], hint, example, polite extras]
((C) => {
  const { P, card, bye } = C.make, HP = ['hello', 'please'];
  const add = (id, person, title, practise, story, steps, end, fact) => card(1, id, person, title, practise, story, steps, end, fact);

  add('shop-1b', 'shopkeeper', 'A birthday card', 'saying who something is for, choosing',
    'You want to buy a birthday card for your friend Lena. She is thirty on Friday. You need a pen too.', [
      ['Hello there. What are you looking for?', 'Say hello and ask for a birthday card', [[/\bcards?\b/i, 'Would you like a card?', 'yes']], "Hello. I'm looking for…", "Hello. I'm looking for a birthday card, please.", ['hello']],
      ['The cards are here. Who is it for?', 'Say who the card is for', [[/\b(friend|lena|her|she|girl|woman|lady)\b/i, 'Is it for a friend?', 'yes']], "It's for…", "It's for my friend Lena."],
      ["That's nice. How old is she?", 'Say how old she is', [[/\b(30|thirty|thirtieth)\b/i, 'Sorry, how old is she on Friday?']], 'She is… on Friday.', 'She is thirty on Friday.'],
      ['We have a card with flowers and a card with a cat. Which one do you like?', 'Choose a card', [[/\b(flowers?|cat|both|one|first|second)\b/i, 'The flowers or the cat?']], 'I like the one with…', 'I like the one with the flowers, please.', ['please']],
      ['Lovely. Do you need anything else?', 'Ask for a pen', [[/\bpens?\b/i, 'Do you need a pen to write in the card?', 'yes']], 'Yes, can I have…?', 'Yes, can I have a pen, please?', ['please']],
      bye("Of course. That's two pounds fifty altogether. Thank you."),
    ], 'Goodbye. I hope Lena likes her card!');

  add('chemist-1b', 'pharmacist', 'A cut knee', 'talking about your child, following instructions',
    'Your son is six. He has a small cut on his knee. You want to buy some plasters.', [
      ['Hello. Can I help you?', 'Say hello and ask for plasters', [[/\bplasters?\b|band.?aids?|\b(cut|knee)\b/i, 'Do you need some plasters?', 'yes']], 'Hello. Can I have…, please?', 'Hello. Can I have some plasters, please?', HP],
      ['Yes, of course. Who are they for?', 'Say who the plasters are for', [[/\b(son|boy|child|kid|him|he|six|little one)\b/i, 'Are they for your child?', 'yes']], "They're for…", "They're for my son. He is six years old."],
      ['Poor boy. Where is the cut?', 'Say where the cut is', [[/\b(knee|leg)\b/i, 'Sorry, is it on his arm or his leg?']], "It's on his…", "It's on his knee."],
      ['We have small plasters and big plasters. Which ones do you want?', 'Choose the plasters', [[/\b(small|big|large|little|both|ones?|bigger|smaller)\b/i, 'Small or big?']], "I'd like the… ones, please.", "I'd like the small ones, please.", ['please']],
      ['First, wash the cut with clean water. Then dry it, and put the plaster on. What do you do first?', 'Listen, and say what you do first', [[/\b(wash|clean|water)\b/i, 'Listen again. First, wash the cut with clean water. What do you do first?']], 'First, I…', 'First, I wash the cut with clean water.'],
      bye("That's right. They're two pounds, please. Thank you."),
    ], 'Bye! I hope his knee is OK.');

  add('doctor-1b', 'receptionist', 'Seeing the nurse', 'giving information, asking where something is',
    'You have an appointment with the nurse at ten o\'clock today. You are at the surgery now. You also need the toilet. (You can use a made-up name.)', [
      ['Good morning. How can I help?', 'Say hello and say you have an appointment', [[/\bappointment\b|\b(see|seeing|with|for) the nurse\b/i, 'Do you have an appointment?', 'yes']], 'Good morning. I have…', 'Good morning. I have an appointment with the nurse.', ['hello']],
      ['OK. What time is your appointment?', 'Say the time of your appointment', [[/\b(10|ten)\b/i, 'Is it at nine or at ten?']], "It's at…", "It's at ten o'clock."],
      ['Thank you. And what is your name, please?', 'Say your name', [[P.name, 'Sorry, what is your name?']], 'My name is…', 'My name is Omar Hassan.'],
      ['Thank you. The nurse is in room three. It is upstairs. Where is the nurse?', 'Listen, and say where the nurse is', [[/\b(3|three)\b/i, 'Listen again. The nurse is in room three, upstairs. Which room is it?'], [/up ?stairs|\bup\b|first floor/i, 'Yes, room three. Is it upstairs or downstairs?']], "The nurse is in…", 'The nurse is in room three, upstairs.'],
      ['Yes. Please sit down here first. The nurse is not ready.', 'Ask where the toilet is', [[/\b(toilets?|loo|bathroom|washroom|ladies|gents|wc)\b/i, 'Do you need the toilet?', 'yes']], 'Excuse me, where is…?', 'OK. Excuse me, where is the toilet, please?', ['please']],
      bye("It's next to the front door, on the left."),
    ], "You're welcome.");

  add('council-1b', 'officer', 'A bus pass', 'giving information about yourself',
    'You are sixty-eight years old. You want a free bus pass from the council. You have a photo with you. (Use a made-up name. Your address is 12 Park Road.)', [
      ['Hello. What can I do for you?', 'Say hello and ask for a bus pass', [[/\b(bus|travel) ?(pass|card)\b|\bpass\b|free bus/i, 'Would you like a bus pass?', 'yes']], "Hello. I'd like…", "Hello. I'd like a bus pass, please.", HP],
      ['No problem. How old are you?', 'Say how old you are', [[/\b(68|sixty[- ]?eight)\b/i, 'Sorry, can you say your age again?']], 'I am… years old.', 'I am sixty-eight years old.'],
      ["Good. You can have a free pass. What's your name and address?", 'Give your name and address', [[/\b(12|twelve)\b|park (road|rd)\b/i, "Thank you. And what's your address?"]], 'My name is… I live at…', 'My name is Maria Lopez. I live at 12 Park Road.'],
      ['Thank you. I need a photo of you. Have you got one?', 'Answer the question about the photo', [[/\b(yes|yeah|yep|have|got|here|photo|this)\b/i, 'Is there a photo in your bag?', 'yes']], 'Yes, …', 'Yes, I have. Here it is.'],
      ["That's a good photo! Your pass comes in the post in ten days. When does your pass come?", 'Listen, and say when the pass comes', [[/\b(10|ten)\b/i, 'Listen again. Your pass comes in ten days. When does it come?']], 'It comes in…', 'It comes in ten days.'],
      bye("That's right. We're finished."),
    ], 'Goodbye. Enjoy the bus!', 'The age for a free bus pass is different in England, Scotland, Wales and Northern Ireland. Your council can tell you.');

  add('sports-1b', 'coach', 'Badminton on Sunday', 'booking a time, asking to borrow something',
    'You want to play badminton with your friend on Sunday morning. There are two of you. Your friend has a racket, but you haven\'t got one.', [
      ['Hi there! How can I help?', 'Say hello and say what you want to play', [[/badminton/i, 'Which sport do you want to play?']], 'Hello. I want to play…', "Hello. I'd like to play badminton, please.", ['hello']],
      ['Great! Which day do you want to play?', 'Say which day', [[/\bsunday|weekend/i, 'We have courts on Saturday and Sunday. Which day is good for you?']], 'On…', 'On Sunday morning, please.', ['please']],
      ['No problem. How many people are there?', 'Say how many people there are', [[/\b(two|2|both|me and|and me|and i|friend)\b/i, 'Sorry, how many of you are there?']], 'There are…', 'There are two of us.'],
      ['OK. Have you got your rackets?', 'Say you need a racket', [[/\b(rackets?|racquets?|borrow|need|no|haven'?t|don'?t|only|one)\b/i, 'Do you need a racket?', 'yes']], "My friend has one, but I…", "My friend has one, but I haven't got a racket. Can I borrow one, please?"],
      ["Yes, you can borrow one from me. You're on court four, at eleven o'clock. Which court are you on, and what time?", 'Listen, and say the court and the time', [[/\b(4|four)\b/i, 'The time is eleven. Listen again: court four. Which court is it?'], [/\b(11|eleven)\b/i, "Yes, court four. It's at eleven o'clock. What time is it?"]], "We're on court… at…", "We're on court four at eleven o'clock."],
      bye("That's it. See you on Sunday!", 'Thank you. See you on Sunday.'),
    ], 'Bye! Have fun!');

  add('school-1b', 'secretary', "Sami's coat", 'describing things',
    'Your son Sami is in Class 2. His coat is not at home. It is blue, and it has a hood. You think it is at school.', [
      ['Good afternoon. Can I help you?', 'Say hello and say what you are looking for', [[/\b(coat|jacket)\b/i, 'Are you looking for something?']], "Hello. I'm looking for…", "Good afternoon. I'm looking for my son's coat.", ['hello']],
      ["Oh dear. What's your son's name, and which class is he in?", 'Give his name and class', [[/\bsami\b/i, "And what's his name?"], [/\b(class|year)? ?(2|two)\b/i, 'Which class is Sami in?']], 'His name is… He is in…', 'His name is Sami. He is in Class 2.'],
      ['What colour is the coat?', 'Say what colour it is', [[/\bblue\b/i, 'Is it red, green or blue?']], "It's…", "It's blue."],
      ['We have three blue coats here! Can you tell me more about it?', 'Say more about the coat', [[/\b(hood|small|big|size|pockets?|warm|new|old|name|dark|light|zip|buttons?|age|long|short)\b/i, 'Has it got a hood?', 'yes']], "It's got…", "It's got a hood, and it's quite small."],
      ['Is it this one? There are some sweets in the pocket!', 'Answer the question', [[/\b(yes|yeah|yep|that'?s (it|his|the one)|it is|this is|no|sami)\b/i, 'Is this his coat?', 'yes']], 'Yes, …', "Yes, that's his coat!"],
      bye('Wonderful. Please write his name in it.', 'I can do that today. Thank you very much. Goodbye.'),
    ], 'Goodbye. Say hello to Sami for me!');

  add('college-1b', 'adviser', 'Where is my class?', 'asking for and following directions',
    'It is Monday and you have an English class. Your teacher is Rosa and you are in Entry 1. You can\'t find the room. You have a pen, but you haven\'t got any paper.', [
      ['Hello. Are you OK?', "Say hello and say what the problem is", [[/\b(find|where|room|class(room)?|lost|looking)\b/i, 'Are you looking for a room?', 'yes']], "Hello. I can't find…", "Hello. I can't find my English class.", ['hello']],
      ["Don't worry. What's your teacher's name?", "Say your teacher's name", [[/\brosa\b/i, 'We have three English teachers: Rosa, Peter and Jan. Which one is your teacher?']], 'My teacher is…', "My teacher's name is Rosa."],
      ['Rosa has two classes today. Which level are you?', 'Say your level', [[/entry|\b(1|one)\b|beginner/i, 'Is it Entry 1 or Entry 3?']], "I'm in…", "I'm in Entry 1."],
      ['OK. Go upstairs. Your room is the second door on the left. Where is your room?', 'Listen, and say where the room is', [[/\b(second|2nd|two)\b/i, 'Listen again. Go upstairs, and it is the second door on the left. Which door is it?'], [/\bleft\b/i, 'The second door, yes. Is it on the left or the right?']], "It's upstairs. It's…", "It's upstairs, the second door on the left."],
      ['Very good. Have you got a pen and some paper?', 'Say what you have, and what you need', [[/\b(paper|pen|yes|no|need|both)\b/i, 'Do you need some paper?', 'yes']], "I've got… but I haven't got…", "I've got a pen, but I haven't got any paper."],
      bye("Here's some paper for you. Your class starts in five minutes!"),
    ], 'Have a good lesson!');

  add('canteen-1b', 'cook', 'A quick breakfast', 'ordering food and drink',
    'Your class starts in ten minutes and you are hungry. You want a hot drink and some toast. You want to take them with you.', [
      ["Morning! What would you like?", 'Say hello and ask for a hot drink and some toast', [[/\b(tea|coffee|chocolate|hot drink|latte|cappuccino)\b/i, "Would you like tea or coffee?"], [/\btoast\b/i, 'Of course. And what would you like to eat? We have toast.', 'yes']], 'Good morning. Can I have… and…, please?', 'Good morning. Can I have a coffee and some toast, please?', HP],
      ['Sure. Do you want butter or jam on your toast?', 'Say what you want on your toast', [[/\b(butter|jam|both|nothing|plain|no|neither|just)\b/i, 'Butter, or jam, or both?']], '…, please.', 'Butter and jam, please.', ['please']],
      ['And do you want milk and sugar in your drink?', 'Say what you want in your drink', [[/\b(milk|sugar|no|yes|both|black|just|neither|nothing|one|two)\b/i, 'Some milk? Some sugar?', 'yes']], 'With… but no…, please.', 'With milk, but no sugar, please.', ['please']],
      ['No problem. Is that to eat here?', 'Say you want to take it with you', [[/\b(take ?away|take|to go|with me|no|class|lesson|out)\b/i, 'Do you want to eat here, or take it with you?']], "No, I'd like to…", "No, I'd like to take it with me. My class starts in ten minutes."],
      ["Then here's a cup with a lid, and here's a bag.", 'Ask about the price', [[/how much|price|\bcosts?\b|total|to pay|come to|\bowe\b/i, 'Do you want to know the price?', 'yes']], 'How much…?', 'Thank you. How much is that?'],
      bye("That's two pounds forty. Thank you. Be careful, it's hot!"),
    ], 'Bye! Have a good lesson.');

  add('library-1b', 'librarian', 'A computer for an hour', 'asking if you can do something, numbers',
    'You want to use a computer in the library for one hour. You have a library card. You also want to print a form.', [
      ['Good morning. Can I help you?', 'Say hello and ask to use a computer', [[/\b(computers?|pc|internet|laptop)\b/i, 'Do you want a book or a computer?']], 'Good morning. Can I use…?', 'Good morning. Can I use a computer, please?', HP],
      ['Yes, you can. Do you have a library card?', 'Answer the question about your card', [[P.yesNo, 'Have you got a library card with you?', 'yes']], 'Yes, …', 'Yes, I do. Here it is.'],
      ['Thank you. How long do you need the computer for?', 'Say how long you need it', [[/\b(hours?|60|sixty|minutes?|1|one)\b/i, 'Is one hour OK?', 'yes']], 'For…', 'For one hour, please.'],
      ['OK. You can use computer six, next to the window. Which computer is it, and where is it?', 'Listen, and say which computer and where it is', [[/\b(6|six)\b/i, "It's by the window. Listen again: computer six. Which computer is it?"], [/\bwindow\b/i, "Yes, computer six. Where is it?"]], "It's computer…, next to…", "It's computer six, next to the window."],
      ["That's right. Do you need any help?", 'Ask about printing', [[/\bprint(er|ing|s)?\b/i, 'Do you want to print something?', 'yes']], 'Can I…?', 'Yes, please. Can I print a form here?'],
      bye("Yes, you can. The printer is behind you, and it's ten pence for one page."),
    ], "You're welcome.");

  add('class-1b', 'teacher', 'All about you', 'talking about your family, your day and your free time',
    'It is a speaking lesson today. Your teacher asks you about your life. (You can use true answers or made-up answers.)', [
      ['Hello! Today we are talking about our lives. How are you?', 'Say hello and answer the question', [[/\b(fine|good|well|ok|okay|great|tired|bad|cold|happy|ill|sick|all right|alright|hungry|busy|better|excited|nervous)\b/i, 'Are you well today?', 'yes']], "Hello. I'm…", "Hello, Rosa. I'm very well, thank you. How are you?", ['hello']],
      ["I'm fine, thanks. Now, tell me about your family.", 'Talk about your family', [[/\b(family|mother|father|mum|dad|parents?|husband|wife|partner|sons?|daughters?|child(ren)?|kids?|brothers?|sisters?|alone|married|single|grand\w+|uncles?|aunts?|cousins?|baby|people|nobody|no one|boyfriend|girlfriend|cat|dog)\b/i, 'Do you have any brothers or sisters?', 'yes']], 'I have… / I live with…', 'I live with my husband and my two sons. My sister lives in Poland.'],
      ['Thank you. What do you do in the morning?', 'Say two things you do in the morning', [[/\b(get|gets?|wake|have|eat|drink|make|go|take|wash|brush|walk|run|sleep|pray|cook|work|start|leave|watch|read|clean|shower|breakfast|coffee|tea|bus|listen|help|dress|feed|check|study|do)\b/i, 'What time do you get up? And then?']], 'I get up at… and then I…', 'I get up at seven and have breakfast. Then I take my sons to school.'],
      ['That sounds busy! And what do you like doing in your free time?', 'Say what you like doing', [[/\b(like|love|enjoy|play\w*|watch\w*|read\w*|cook\w*|walk\w*|listen\w*|swim\w*|danc\w*|sing\w*|go|going|football|music|tv|films?|games?|sport|garden\w*|shopping|sleep\w*|run\w*|sew\w*|draw\w*|paint\w*|nothing|free time|friends|bak\w*|travel\w*|gym|knit\w*|cycl\w*)\b/i, 'Do you like music, sport or cooking?']], 'I like…', 'I like cooking, and I love listening to music.'],
      ['Very good. Your homework is to write five sentences about your family. What is your homework?', 'Listen, and say what your homework is', [[/\b(5|five|sentences?|write|writing)\b/i, 'Listen again. Write five sentences about your family. What do you need to do?'], [/\bfamily\b/i, 'Yes, five sentences. What are they about?']], 'I need to write…', 'I need to write five sentences about my family.'],
      bye("Perfect. That's the end of the lesson.", 'Thank you, Rosa. Goodbye.'),
    ], 'Well done today. Goodbye!');

  add('station-1b', 'clerk', 'A day at the seaside', 'asking about times, buying tickets for a family',
    'You want to go to Sandy Bay on Saturday with your two children. You want a train in the morning.', [
      ['Hello. How can I help?', 'Say hello and ask about trains to Sandy Bay', [[/\bsandy bay\b|\b(sea|seaside|beach)\b/i, 'Where do you want to go?']], 'Hello. What time are the trains to…?', 'Hello. What time are the trains to Sandy Bay on Saturday, please?', ['hello']],
      ['On Saturday there is a train at five past ten and a train at five past three. Which one do you want?', 'Choose a train', [[/\b(10|ten|3|three|15|10\W?05|3\W?05|first|morning|second|afternoon|early)\b/i, 'The five past ten train or the five past three train?']], "I'd like…", "I'd like the five past ten train, please.", ['please']],
      ['OK. How many tickets do you need?', 'Say how many tickets you need', [[/\b(three|3|two|2|child(ren)?|kids?|sons?|daughters?)\b/i, 'How many adults, and how many children?']], '… adult and … children, please.', 'One adult and two children, please.', ['please']],
      ["That's twenty-four pounds, please.", 'Ask which platform you need', [[/\bplatform\b|where/i, 'Do you want to know the platform?', 'yes']], 'Here you are. Which…?', 'Here you are. Which platform is it?'],
      ["It's platform one. There is one change. Change trains at Oakford. Where do you change trains?", 'Listen, and say where you change trains', [[/oak ?ford/i, 'Listen again. Change trains at Oakford. Where do you change?']], 'We change at…', 'We change trains at Oakford.'],
      bye('Good. Here are your tickets. Children love Sandy Bay!'),
    ], 'Have a lovely day!');

  add('cafe-1b', 'waiter', 'No nuts, please', 'saying what you can\'t eat',
    'You want a piece of cake and a drink. You can\'t eat nuts. They make you ill.', [
      ['Good afternoon. What would you like?', 'Say hello and ask for some cake', [[/\bcakes?\b/i, 'Would you like some cake?', 'yes']], "Hello. I'd like…", "Good afternoon. I'd like some cake, please.", HP],
      ['We have carrot cake, lemon cake and chocolate cake. They are all very good!', "Say that you can't eat nuts", [[/\bnuts?\b/i, 'Is there anything you can\'t eat?']], "I can't eat… Are there…?", "I can't eat nuts. Are there any nuts in the cakes?"],
      ["Thank you for telling me. There are nuts in the carrot cake. There are no nuts in the lemon cake or the chocolate cake.", 'Choose a cake that is safe for you', [[/\b(lemon|chocolate)\b/i, 'Be careful! There are nuts in the carrot cake. Would you like lemon or chocolate?']], "Then I'd like the…, please.", "Then I'd like the lemon cake, please.", ['please']],
      ['Good choice. Do you want a drink with that?', 'Ask for a drink', [[/\b(tea|coffee|water|juice|milk|cola|coke|lemonade|chocolate|latte|cappuccino|smoothie|drink|no)\b/i, 'We have tea, coffee and juice.']], 'Yes, …, please.', 'Yes, a cup of tea, please.', ['please']],
      ["Of course. Where do you want to sit? There's a table inside and a table outside.", 'Say where you want to sit', [[/\b(inside|outside|in|out|here|there|mind|sun|window)\b/i, 'Inside or outside?']], '…, please.', "Inside, please. It's cold today.", ['please']],
      bye("Here's your cake and your drink. Enjoy!", 'Thank you very much.'),
    ], "You're welcome.", 'In the UK, a café must tell you if there are nuts, milk, eggs or some other foods in what you buy. Always ask.');

  add('post-1b', 'postclerk', 'Three letters', 'numbers, choosing, following directions',
    'You have three letters to send. Two are for friends in the UK. One is for your family in another country. You can choose the country.', [
      ['Hello. What can I do for you?', 'Say hello and ask for some stamps', [[/\bstamps?\b|\bletters?\b/i, 'Do you need some stamps?', 'yes']], 'Hello. Can I have…, please?', 'Hello. Can I have some stamps, please?', HP],
      ['Yes, of course. How many letters have you got?', 'Say how many letters you have', [[/\b(3|three)\b/i, 'Is it two letters or three letters?']], "I've got…", "I've got three letters."],
      ['Are they all for people in the UK?', 'Say where the letters are going', [[t => P.country.test(t) || /\b(no|one|two|family|other|abroad)\b/i.test(t), 'Is one for another country?', 'yes']], 'Two are for the UK, and one is for…', 'No. Two are for the UK, and one is for India.'],
      ['OK. For the UK, you can have first class or second class. First class is fast. Second class is cheap. Which do you want?', 'Choose first class or second class', [[/\b(first|second|1st|2nd|fast|cheap|slow)\b/i, 'First class or second class?']], '… class, please.', 'Second class, please.', ['please']],
      ['Here are your stamps. The post box is outside, on the right. Where is the post box?', 'Listen, and say where the post box is', [[/\b(outside|right)\b/i, "Listen again. It's outside, on the right. Where is it?"]], "It's…", "It's outside, on the right."],
      bye("That's right. It's six pounds altogether, please. Thank you."),
    ], 'Goodbye. Have a nice day!');

  add('museum-1b', 'guide', 'Your big bag', 'asking if you can do something',
    'You are at the museum. You have a very big bag. You want to take photos, and you are hungry.', [
      ['Welcome to the museum. Oh! That is a big bag.', 'Say hello and ask where you can put your bag', [[/\b(bag|put|leave|it|suitcase|lockers?)\b/i, 'Do you want to leave your bag here?', 'yes']], 'Hello. Where can I…?', 'Hello. Where can I put my bag, please?', ['hello']],
      ["You can leave it with me. It's safe here.", 'Ask if you can take photos', [[/\b(photos?|pictures?|photographs?|camera|selfies?)\b/i, 'Do you want to take photos?', 'yes']], 'Thank you. Can I…?', 'Thank you. Can I take photos in the museum?'],
      ['Yes, you can. But please don\'t touch the old things. What do you want to see first?', 'Say what you want to see', [[/\b(see|look|dinosaurs?|paintings?|pictures?|clothes|coins?|egypt\w*|animals?|everything|old|train|history|first|ships?|art|bones?|roman|things|know|like)\b/i, 'We have a dinosaur, old clothes and paintings. Which do you like?']], "I'd like to see…", "I'd like to see the old clothes."],
      ['Good idea. They are upstairs.', 'Ask where you can eat', [[/\b(eat|food|caf[eé]?|restaurant|hungry|lunch|drink|snack|sandwich\w*|coffee|tea)\b/i, 'Are you hungry?', 'yes']], 'Is there… here?', 'Is there a café here? I am hungry.'],
      ['Yes, there is. The café is downstairs, and it closes at four o\'clock. Where is the café, and what time does it close?', 'Listen, and say where the café is and when it closes', [[/\bdown ?stairs\b|\bdown\b/i, 'It closes at four. Is it upstairs or downstairs?'], [/\b(4|four)\b/i, 'Downstairs, yes. What time does it close?']], "It's… and it closes at…", "It's downstairs, and it closes at four o'clock."],
      bye('Perfect. Enjoy the museum!'),
    ], "You're welcome. See you later.");
})(typeof window === 'undefined' ? globalThis.Content : window.Content);
