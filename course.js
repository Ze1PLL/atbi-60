// ATBI-60 course. Notation used in every practice line:
//   *  the next syllable is stressed        ^  the next syllable carries the main stress (the "nucleus")
//   |  pause here
//   Prefix f: falling tone, r: rising tone, v: fall-rise tone
// Day format:  # Place | Title | drill id | tip      lines      ? free-speaking task      = phrase: meaning
const COURSE_TEXT = `
# Dover | Say who you are | schwa | The commonest vowel in British English is schwa /ə/, the tiny "uh" in "a", "the", "to" and "from". Say it small and quick so the important words stand out.
f: *Hi, | I'm *new to the ^team.
f: I've *just *moved *here from a^broad.
f: It's a *pleasure to ^meet you.
? Introduce yourself to a new colleague: your name, where you have come from and what you do.
= Nice to meet you: The standard first greeting. "How do you do?" now sounds very formal.
= I'm still finding my feet: I am new and getting used to things.
# Canterbury | Greet people like a local | intonation-fall | "You all right?" is a greeting, not a question about your health. Answer "Yeah, good thanks, you?" with an easy falling tone.
r: *Morning, | you all ^right?
f: *Yeah, *good ^thanks. | How are ^you?
f: *Not too ^bad, | *thank you for ^asking.
? You meet three people on your way to your desk. Greet each one in a slightly different way.
= Not too bad: Fine, or even good. British people often understate.
= Can't complain: Things are fine.
# Hastings | Drop the R | non-rhotic | Standard British English does not sound an R after a vowel. "Car" is /kɑː/, "work" is /wɜːk/. Keep the R only when a vowel sound comes next.
f: The *car park is *near the *north ^door.
f: We *start *work at a *quarter past ^four.
f: I'll *order the *other *folder ^first.
? Describe how you get to work, using "car", "door", "corner", "park" or "far".
= The car park is chock-a-block: Completely full.
= I'll be there on the dot: Exactly on time.
# Brighton | Open the long AH | bath | In the south of England, "ask", "can't", "last", "class" and "half" take the long /ɑː/ of "car". Drop your jaw and hold the vowel.
f: I *can't *ask her till *half past ^one.
f: The *last *class was *rather ^fast.
f: We'll *pass the *draft on *after ^lunch.
? Tell a colleague about a class or training course you took last year. Use "class", "last", "after" or "can't".
= Half one: Half past one, 1.30. Never 12.30.
= Fancy a walk along the front?: An invitation to stroll by the sea.
# Portsmouth | Round the short O | lot | "Not", "got", "job" and "office" have a short rounded /ɒ/. Push your lips forward slightly and keep it very short.
f: I've *got a *lot on at the ^office.
f: The *doctor is *often on ^holiday.
r: Have you *got the *wrong ^box?
? Talk about your job: what you do a lot of, and what you do not do.
= I've got a lot on: I am very busy.
= A dogsbody: The person given all the boring small jobs.
# Winchester | Put your tongue between your teeth | th | For TH, the tongue tip lightly touches the top teeth and air flows over it. It is voiceless in "think" and voiced in "this". Avoid S, Z, T or D.
f: I *think the *third ^Thursday is best.
f: There are *three *other *things to *think a^bout.
f: *Both *brothers were *there with their ^mother.
? Say three things you think about your home town, starting each with "I think that…".
= Thanks for that: A light way to thank someone who has done or said something.
= On the other hand: Introduces the opposite point.
# Bournemouth | Tell V from W | v-w | For V, the top teeth rest on the lower lip and buzz. For W, round the lips and use no teeth at all.
f: We *very *much *value your ^views.
f: The *weather was *vile all ^week.
f: *When will the *visitors ar^rive?
? Describe the weather this week and what you would do on a perfect weekend.
= Lovely weather for ducks: A joke about heavy rain.
= It's brightening up: The weather is improving, a safe topic with anyone.
# Exeter | Stretch long vowels, clip short ones | ship-sheep | "Leave" is long and tense. "Live" is short and relaxed. The length and the shape both change.
f: I *live *near here | but I'll *leave at ^six.
f: *Each *seat is *fit for a ^queen.
f: *Please *fill in this *sheet by the *end of the ^week.
? Explain where you live, how long you have lived there and when you leave for work.
= At a loose end: With nothing to do.
= I'm easy: I have no preference, any choice is fine.
# Plymouth | Glide on GOAT and FACE | diphthongs | "Go" and "phone" start from a central /ə/ and glide to /ʊ/. "Day" and "late" glide from /e/ to /ɪ/. Move your mouth during the vowel.
f: I *don't *know if I'm ^going.
f: The *phone was *broken all ^day.
f: *Wait till *late to^day | and *phone ^home.
? Leave a short phone message to say you will be late today and why.
= I'll give you a bell: I will phone you.
= Don't hold your breath: It is not likely to happen soon.
# Penzance | Halfway through the sounds: ER as in WORK | nurse | "Work", "first", "learn" and "nurse" share one long vowel, /ɜː/. Keep the tongue in the middle, the lips neutral and make no R.
f: My *first *word was the *worst ^word.
f: I *work from *home on ^Thursdays.
f: She *learned the *service from the *person be^fore.
? Talk about the first thing you do at work and one thing you learned this week.
= First come, first served: No reservations. Whoever arrives first gets it.
= It's early days: Too soon to judge.
# Truro | Hit the right syllable | word-stress | In longer words one syllable is louder, longer and higher. The others shrink. Wrong stress confuses British listeners more than a wrong vowel.
f: The de*velopment is a *great oppor^tunity.
f: She's a pho*tographer, | not a poli^tician.
f: We're *comfortable with the ^schedule.
? Describe your profession and what you studied. Stress each long word clearly.
= Rota: The work timetable that shows who works when.
= Fortnight: Two weeks. "See you in a fortnight."
# Bath | Move the stress, change the word | noun-verb | Many two-syllable pairs stress the first syllable as a noun and the second as a verb: a REcord, to reCORD.
f: We *need to re*cord a new ^record.
f: They pre*sented her with a ^present.
f: The *contract says *costs may in^crease.
? Describe a project: how it progressed, what increased, and what you had to present.
= To project-manage something: To run it from start to finish.
= It's a work in progress: Not finished yet.
# Bristol | Shrink the small words | weak-forms | "Can", "and", "for", "of" and "was" have weak forms: /kən/, /ən/, /fə/, /əv/, /wəz/. Use them inside the sentence.
f: I can *meet you for a *cup of ^tea.
f: There was a *lot of *bread and ^butter.
f: We were *going to the *shops for ^milk.
? Say what you need from the shops and what you can cook with it.
= A cuppa: A cup of tea.
= Popping to the shops: Going out quickly to buy something.
# Cardiff | Keep the beat | rhythm | English beats fall on stressed syllables at roughly even gaps. Squeeze the small words between them. Tap the table as you speak.
f: *Cats *chase ^mice.
f: The *cats will *chase the ^mice.
f: The *cats will have been *chasing all the ^mice.
? Describe your morning routine while tapping a steady beat on the important words.
= Lush: Lovely, in Wales and the South West.
= I'll do it now in a minute: Welsh English for "soon".
# Swansea | Join your words together | linking | When a word ends in a consonant and the next begins with a vowel, slide them together: "an_apple", "turn_it_off".
f: *Turn it *off and *on a^gain.
f: I'll *pick it *up in *half an ^hour.
f: *Come and *have a *look at ^all of it.
? Explain to someone how to restart a computer or use a machine at work.
= Have a look: Look at something, more natural than "look at it" alone.
= Give us a shout: Tell me when you are ready or need help.
# Aberystwyth | Bring back the R | linking-r | A silent R returns before a vowel: "far away" is /fɑːr əˈweɪ/. Many speakers also add one in "law and order".
f: It *isn't *far a^way.
f: There are *four or *five in the ^car already.
f: The *manager is *here all ^day.
? Say where your favourite places are and how far away each one is.
= More or less: Almost, approximately.
= Over and above: In addition to what is expected.
# Caernarfon | Finish your words | final-consonants | Final consonants carry the grammar: "work", "works", "worked". Close the word lightly, without adding an extra vowel.
f: She *asked and I ^helped.
f: He *works on *projects and ^budgets.
f: We *checked the *lists and *locked the ^desks.
? Tell the story of what you did yesterday. Make every past ending audible.
= It's done and dusted: Completely finished.
= I'm knackered: Very tired. Informal, for friends only.
# Conwy | Come down to land | intonation-fall | Statements and WH-questions normally fall at the end. A clear fall sounds certain. A rise there can sound unsure.
f: The *meeting is on ^Monday.
f: *Where did you *put the ^keys?
f: *What time does it ^start?
? State four facts about your work this week. Let your voice fall at the end of each.
= Bob's your uncle: And there you have it, it is as simple as that.
= Sorted: It is arranged or solved.
# Chester | Go up to ask | intonation-rise | Yes/no questions often rise at the end. The rise starts on the main stressed word and carries on to the finish.
r: Are you *coming to ^lunch?
r: *Is this *seat ^taken?
r: Could I *borrow your ^pen?
? You are in a busy café. Ask four different yes/no questions.
= Is anyone sitting here?: The polite way to ask for a free seat.
= Do you mind if I…?: Asks permission. "No, not at all" means yes, go ahead.
# Liverpool | First checkpoint | pauses | Good speakers pause between ideas, not between words. Breathe at the full stops and let each group of words flow.
f: I'm *settling *in ^well, | and *everyone has been *very ^kind.
f: *First I *listen, | *then I *think, | and *then I ^speak.
f: When I'm *not *sure, | I *stop | and *start a^gain.
? Speak for a minute about your first weeks in a new place: what surprised you and what you enjoy.
= Boss: Excellent, in Liverpool.
= Ta-ra: Goodbye, in the North West and Midlands.
# Manchester | Make small talk | intonation-fallrise | Small talk needs warmth. A fall-rise, down then slightly up, shows you are friendly and have more to say.
v: It's *quite ^mild today.
v: I *wouldn't *say it's ^warm.
r: *Did you *have a *nice week^end?
? Start a chat in a lift: the weather, the weekend, then a friendly way to finish.
= Mild: Not cold for the season. A favourite weather word.
= Mustn't grumble: I am fine, said with humour.
# Bolton | Offer a brew | requests | Tea is a team ritual. If you make one for yourself, offer one to others. "Would you like" is often said /wʊdʒə laɪk/.
r: Would *anyone *like a ^brew?
r: *Milk and ^sugar?
f: *Just a *splash of ^milk, please.
? Offer drinks to four colleagues, check how they take them and repeat the order back.
= A brew: A cup of tea or coffee, especially in the North.
= Builder's tea: Strong tea with milk and usually sugar.
# Blackpool | Ask politely | requests | British requests are cushioned: "Could you possibly…", "Would you mind…". Rise gently. A flat tone can sound like an order.
r: Could you *possibly *send me the ^file?
r: Would you *mind *closing the ^window?
r: I *wonder if you could *help me with ^this?
? Ask your manager for a day off, a colleague for help and a stranger for directions.
= Would you mind…?: "Not at all" means yes, I will do it.
= When you get a chance: Not urgent, but please do not forget.
# Lancaster | Say no nicely | intonation-fallrise | Soften a refusal: thank or apologise, give a brief reason, then offer an option. The fall-rise carries the "but".
v: I'd *love to, | but I'm a *bit *tied ^up.
v: I'm a*fraid I *can't make ^Tuesday.
f: *Could we *do it on ^Wednesday instead?
? Turn down an invitation to after-work drinks and a request to take on extra work.
= I'm a bit tied up: I am busy.
= I'm afraid…: Introduces bad news politely. It has nothing to do with fear.
# Kendal | Take a phone call | numbers | On the phone people lose your face, so speak a little slower. Say numbers in groups, with a rise on each group and a fall on the last.
f: Good *morning, | *Sam ^speaking.
r: *May I *ask who's ^calling?
f: I'll *put you ^through.
? Answer a call for a colleague who is out. Take a message and repeat a phone number back.
= Bear with me: Please wait a moment.
= Double four: Two fours in a phone number. Zero is usually "oh".
# Carlisle | Spell and clarify | clarify | Do not pretend to understand. Asking someone to repeat is normal and polite, and a rising "Sorry?" is often enough.
r: *Sorry, | could you *say that a^gain?
r: *Did you say fif*teen or ^fifty?
f: *Let me *just *check I've *got that ^right.
? You are on a bad line. Ask the caller to repeat a name, spell it and confirm a date.
= I didn't quite catch that: I did not hear or understand.
= Zed: The British name for the letter Z.
# Dumfries | Speak up in meetings | meetings | To enter a discussion, signal first and then speak: "Could I just add something?" Say the first two words a little louder.
r: Could I *just *come *in ^there?
f: I'd *like to *add *one *more ^point.
f: That *ties in with what ^Priya said.
? Join a meeting about office hours. Interrupt politely, make one point and hand back.
= Any other business: The last item in a meeting, often written AOB.
= To table something: In Britain, to put it forward for discussion now.
# Glasgow | Agree and disagree | contrast | British disagreement often starts with agreement: "I see what you mean, but…". Put the contrast on the word that matters.
v: I *see what you ^mean, | but I'm *not *sure I a^gree.
f: That's a *fair ^point.
f: It's *not the ^cost, | it's the ^timing.
? Someone wants to cancel all meetings. Agree with part of the idea and disagree with the rest.
= With respect: A warning that strong disagreement follows.
= Fair enough: I accept that, even if I do not fully agree.
# Belfast | Give an update | chunking | Structure a spoken update in three parts: done, doing, stuck. Pause before each part so that listeners can follow.
f: *Yesterday | I *finished the re^port.
f: To*day | I'm *working on the ^slides.
f: The *only *problem | is the ^budget.
? Give your stand-up update: what you did, what you are doing and what is in your way.
= Wee: Small, or just friendly. Heard in Scotland and Northern Ireland.
= On track: Going to plan.
# Derry | Read between the lines | modulation | "Quite good" may mean only fairly good, and "interesting" may mean doubtful. The tone tells you which. Stress on "quite" lowers the praise.
v: It's ^quite good.
f: It's *quite ^brilliant.
v: That's an ^interesting idea.
? Give feedback on a film, a meal and a colleague's idea without being too direct.
= Not bad at all: Very good.
= I hear what you say: Often means "I disagree".
# Oban | Explain a problem | chunking | State the problem, the effect and what you need, one breath for each. Stay level and calm, and do not rush the middle.
f: The *system went *down at ^nine, | so *nobody could *log ^in.
f: It's *holding *up the whole ^team.
r: Could *someone *look at it this ^morning?
? Report a problem to the IT desk: what happened, when it started and how it affects you.
= On the blink: Not working properly.
= To chase something up: To ask again about something that is late.
# Fort William | Say sorry | modulation | "Sorry" does many jobs. For a real apology, stress it, let it fall and then say what you will do.
f: I'm *so *sorry I'm ^late.
f: I *should have *told you ^sooner.
f: I'll *make *sure it *doesn't *happen a^gain.
? You missed a deadline. Apologise, explain briefly and say how you will put it right.
= My bad: Informal, for small mistakes only.
= No harm done: It is all right, there was no damage.
# Portree | Describe a process | pauses | Use signposts such as first, then, after that and finally. Rise on each step to show there is more, then fall on the last.
f: *First | you *fill in the ^form.
f: *Then | you *send it to ^payroll.
f: And *finally, | you *wait for the ^email.
? Explain step by step how to do one task in your job to a complete beginner.
= Payslip: The document that shows your pay and deductions.
= Red tape: Slow official rules and paperwork.
# Inverness | See a doctor | clarify | You register with a GP, a general practitioner. Describe what is wrong, for how long and how bad it is.
f: I've had a *sore *throat since ^Sunday.
f: It *hurts when I ^swallow.
r: Do I *need a pre^scription?
? Explain a health problem to a receptionist and ask for an appointment.
= Under the weather: Slightly ill.
= A and E: Accident and Emergency, the hospital emergency department.
# Aberdeen | Rent a flat | numbers | Say prices and dates in clear chunks. "Thirteen" is stressed at the end and "thirty" at the start.
r: *Is the *council tax in^cluded?
f: The *rent is *nine *hundred *pounds a ^month.
r: *When could I *come and ^view it?
? Phone a letting agent about a flat. Ask about rent, deposit, bills and a viewing.
= Council tax: A local tax that the person living in the home usually pays.
= Bills included: Rent covers energy and water.
# Dundee | Sort out the bank | numbers | Speak slowly for reference numbers and dates. Leave a small gap between groups and check that the listener is keeping up.
f: I'd *like to *open a *current ac^count.
f: I've *brought my *passport and *proof of ad^dress.
r: *How *long will it ^take?
? Open a bank account: say what you need, what documents you have and ask two questions.
= Current account: An everyday bank account.
= Proof of address: A bill or letter that shows where you live.
# Perth | Sell your skills | word-stress | In an interview, use strong verbs with clear stress: "I managed", "I developed", "I led". Drop your pitch at the end to sound sure.
f: I *managed a *team of ^twelve.
f: I'm at my *best | when I'm *solving ^problems.
f: We de*livered it *two *weeks ^early.
? Answer: "Tell me about yourself." Cover your present, your past and why you want this role.
= Notice period: The time you must keep working after you resign.
= A track record: Proof of past success.
# Stirling | Tell a success story | chunking | Shape interview answers as situation, task, action, result. Pause after each and slow down for the result.
f: The *project was *running ^late, | so I *spoke to the ^client.
f: We a*greed a *new ^plan.
f: In the *end, | we *cut the *cost by a ^third.
? Tell the story of a problem you solved at work: situation, task, action and result.
= To hit the ground running: To start well, straight away.
= To go the extra mile: To do more than is required.
# Falkirk | Chat after work | tongue-reductions | In relaxed speech "going to" becomes "gonna" and "want to" becomes "wanna". Understand them, and use them with friends rather than clients.
r: Are you *going to the *pub ^later?
f: I'll *get the *first ^round.
r: *What are you ^having?
? You are at the pub with your team. Offer a round, chat about sport or films and say goodbye.
= My round: It is my turn to buy drinks for everyone in the group.
= Cheers: Thanks, goodbye, or a toast. Context tells you which.
# Edinburgh | Second checkpoint | pattern | Bring it together: small weak words, clear beats, one main stress in each group and a definite ending.
f: I've *learned to *speak more ^slowly, | and *people *seem to *listen ^more.
v: It *isn't *always ^easy, | but it's *getting ^better.
f: *Next *week | I'm *leading the *meeting my^self.
? Speak for a minute about what has changed in your English and what you still find hard.
= Outwith: Outside or beyond, used in Scotland.
= I'm chuffed: I am very pleased.
# Berwick | Hold the room | modulation | Vary pitch, pace and volume to keep attention. Slow down and go lower for the key message, then lift again.
f: *Thank you *all for ^coming.
f: *This | is the *number that ^matters.
f: *Let me *tell you ^why.
? Open a presentation: welcome people, give your topic and preview three points.
= Without further ado: Let us begin straight away.
= Housekeeping: Practical notes at the start of an event, such as fire exits.
# Alnwick | Explain a chart | contrast | Say what the picture shows before the details. Stress the direction and the size: "rose SHARPLY", "fell SLIGHTLY".
f: *Sales *rose *sharply in ^March.
f: *Costs, | on the *other *hand, | *fell ^slightly.
f: The *main *thing to *notice | is the ^gap.
? Describe a trend you know well: what went up, what went down and why it matters.
= Ballpark figure: A rough estimate.
= To level off: To stop rising or falling.
# Newcastle | Handle questions | clarify | Buy time naturally: "That's a good question." Then answer the point first and explain afterwards.
f: *That's a *good ^question.
v: I *don't have the *figures to ^hand, | but I'll *find ^out.
r: Does *that *answer your ^question?
? Answer three difficult questions about your work, including one that you cannot answer.
= Off the top of my head: Without checking.
= Howay: Come on, in the North East.
# Durham | Run the meeting | meetings | A chair guides with short, falling sentences. Be warm at the start, brisk in the middle and clear at the close.
f: *Shall we *make a ^start?
f: *Let's *move *on to the *next ^item.
f: *So, | to *sum ^up, | *Tom will *call the ^client.
? Chair a five-minute meeting: open it, move people on, sum up the actions and close.
= Let's take that offline: Let us discuss it separately, after this meeting.
= Minutes: The written record of a meeting.
# Whitby | Tell a good story | modulation | Stories live on contrast. Speed up for action, pause before the surprise and lower your voice for secrets.
f: So *there I ^was, | *soaking ^wet.
f: And *then, | *out of ^nowhere, | the *lights went ^out.
f: You'll *never *guess what *happened ^next.
? Tell a funny or frightening true story from your life. Pause just before the best part.
= Out of the blue: Unexpectedly.
= To cut a long story short: I will skip to the end.
# York | Understand British humour | modulation | Dry humour is said with a straight, level voice. The words and the tone do not match, and that is the joke.
f: Well, | *that went ^well.
f: *Lovely *day for a ^barbecue.
f: I'm *not *saying it was ^bad, | but the *dog *wouldn't ^eat it.
? Describe a day when everything went wrong, using dry understatement.
= Taking the mickey: Teasing someone.
= Tongue in cheek: Not meant seriously.
# Leeds | Negotiate calmly | intonation-fallrise | Conditional offers use both tones: a fall-rise on the condition and a fall on the offer. "If you can do May, we can do it."
v: If you could *move on ^price, | we could *sign to^day.
v: That's a *little *more than we'd ^planned.
f: *Let's *meet in the ^middle.
? Negotiate a lower price or a later deadline. Make an offer with "if" and reach a deal.
= To meet halfway: To compromise.
= A done deal: Something finally agreed.
# Bradford | Give feedback | contrast | Be specific and kind: what worked, what to change and how you can help. Do not hide the message so well that it is missed.
f: I *really *liked the ^opening.
v: The *middle *section could be ^shorter.
r: *Shall we *go *through it to^gether?
? Give a colleague feedback on a report: one strength, one change and an offer of help.
= There's room for improvement: It is not good enough yet.
= Constructive criticism: Feedback meant to help.
# Sheffield | Handle a complaint | pauses | Listen, repeat the problem, apologise and act. Speak lower and slower than the person who is upset.
f: I com*pletely under^stand.
f: *Let me *see what I can ^do.
f: I'll *call you *back by *five o'^clock.
? A customer's order is a week late. Calm them, explain and promise a clear next step.
= To put something right: To fix a mistake.
= Gutted: Very disappointed.
# Nottingham | Ask for a pay rise | meetings | State your case, name the figure and stop. The silence after the number is part of the message.
f: I'd *like to *talk about my ^salary.
f: I've *taken on a *lot more responsi^bility.
f: I'm *looking for *ten per^cent.
? Ask your manager for a pay rise. Give two achievements, name a figure and pause.
= A pay rise: More salary. Americans say "a raise".
= Annual leave: Paid holiday from work.
# Derby | Explain something complex | chunking | Break hard ideas into short groups. Put new information at the end of each group, where the main stress naturally falls.
f: *Think of it as a ^library.
f: *Every *book has a ^number, | and *every *number has a ^shelf.
f: In *other ^words, | it's a *way of *finding ^things.
? Explain a technical idea from your field to someone's grandmother. Use one comparison.
= In layman's terms: In simple, non-technical words.
= It's not rocket science: It is not difficult.
# Birmingham | Work with accents | linking | You will hear many accents, often in one meeting. Listen for the stressed words and let the small ones go.
r: *Sorry, | *was that *Monday or ^Sunday?
f: I'm *still *getting *used to the ^accent.
f: *Everyone *round here *says it ^differently.
? Compare how people speak in two places you know: speed, melody and favourite words.
= Bab: A friendly word for someone, in Birmingham.
= Innit: Isn't it. Informal, heard mostly in casual speech.
# Coventry | Persuade people | modulation | Three is a persuasive number. Build your voice up through the first two and land hard on the third.
f: It's *simpler, | it's *quicker | and it's ^cheaper.
f: *Ask your*self *one ^question.
f: If *not *now, | ^when?
? Persuade your team to try one new way of working. Use a list of three.
= A no-brainer: An obvious choice.
= To win someone over: To persuade someone.
# Stratford-upon-Avon | Speak with feeling | rhythm | Shakespeare wrote in the natural beat of English: de-DUM, de-DUM. Read it for the beat first and the meaning second.
f: Shall *I com*pare thee *to a *summer's ^day?
f: Thou *art more *lovely *and more ^temperate.
f: All the *world's a ^stage.
? Describe someone you admire. Let your voice show how you feel about them.
= Break the ice: Make people relaxed when they first meet. Shakespeare helped to make it popular.
= Wild goose chase: A hopeless search. An early use is in Romeo and Juliet.
# Oxford | Debate with care | intonation-fallrise | Hedge with "it seems", "arguably" and "to some extent". The fall-rise signals that there is another side.
v: To *some ex^tent, | that's ^true.
v: It *could be *argued that it's too ^early.
f: The *evidence sug*gests | *quite the ^opposite.
? Argue for or against working from home. Give both sides, then your own view.
= To play devil's advocate: To argue the other side for the sake of discussion.
= By and large: Generally.
# Cambridge | Interview for the job | pauses | Pause before you answer. One silent breath looks thoughtful and gives you time to plan your first sentence.
f: What at*tracted me | was the ^team.
f: I'd *bring *ten *years of ex^perience.
r: *What would *success look like in the *first *six ^months?
? Answer: "Why should we hire you?" Then ask the interviewer two good questions.
= To keep someone posted: To send them news as it comes.
= The benefits package: Pension, leave and other extras.
# Norwich | Be a good neighbour | intonation-rise | Neighbourly English is light and indirect. Start with something pleasant, and raise problems as if they were small.
f: We've *just *moved in next ^door.
r: *Would you *mind *turning it *down a ^bit?
f: *Let me *know if you *need any^thing.
? Introduce yourself to a neighbour, then politely mention the noise late at night.
= To pop round: To visit informally.
= Bin day: The day the council collects your rubbish.
# Ipswich | Network with ease | requests | Ask, listen and add. End kindly: "I'll let you mingle" or "It's been lovely talking to you."
r: So *what *brings you ^here?
f: I've *heard *good *things about your ^company.
f: It's been *lovely ^talking to you.
? Start a conversation at an industry event, find something in common and leave politely.
= To put a face to a name: To meet someone you have only heard of or emailed.
= Small world: Said when you discover you both know the same person.
# Windsor | Full dress rehearsal | pattern | Read the line silently, look up and then say it to a person. Your eyes and your breath shape the melody.
f: *Good *evening, | and *welcome to the ^Guildhall.
f: *Sixty *days ago, | I could *barely *order a ^coffee.
f: *To^night, | I'd *like to *raise a ^toast.
? Give a two-minute speech at a leaving party: a memory, a thank you and a toast.
= To raise a toast: To lift your glass in someone's honour.
= A good send-off: A warm farewell party.
# London | Arrive | pattern | You have come all the way round. Speak to be understood, not to hide where you come from. Your accent is part of your voice.
f: I *came *here to ^work, | and I've *stayed | because it *feels like ^home.
f: I *know what I *want to ^say, | and I *know how to ^say it.
f: *Mind the *gap, | and *mind your ^language.
? Tell the story of your sixty days: where you started, what changed and what comes next.
= Mind the gap: The famous warning on the London Underground.
= Home from home: A place where you feel as comfortable as in your own home.
`;
const PASSAGE = "f: *Last ^Thursday | I *took the *early *train to ^work. | It was *raining, | of ^course, | and *everybody *looked ^tired. | A *woman *asked me | if the *seat was ^free, | and we *talked about the *weather | for *half an ^hour. | By the *time we ar^rived, | the *sun was ^out.";

// Drill library.  id | group | name | how | minimal pairs | lines (separated by ;;)
const DRILL_TEXT = `
schwa | Sounds | Schwa /ə/ | Relax the jaw, tongue in the middle, and make the shortest "uh" you can. It is never stressed. | | f: a *cup of ^tea ;; f: a*bout a *week a^go ;; f: The ba*nana was a*nother ^problem.
non-rhotic | Sounds | Silent R | End the vowel with your tongue flat. Do not curl it back. Lengthen the vowel to replace the R. | card/cod, form/foam, hurt/hut, farm/fun | f: *Park the *car in the ^yard. ;; f: *Her *daughter was *born in ^March.
bath | Sounds | Long AH /ɑː/ | Drop the jaw, keep the tongue low and back, and hold the vowel. | cart/cat, heart/hat, march/match, barn/ban | f: I *can't *dance after ^class. ;; f: *Pass the *glass to my ^aunt.
lot | Sounds | Short O /ɒ/ | Round the lips, open the jaw and stop early. | cot/caught, shot/short, not/note, stock/stalk | f: The *clock *stopped at *one o'^clock. ;; f: *Not a *lot of *coffee in the ^pot.
th | Sounds | TH /θ/ and /ð/ | Tongue tip on the edge of the top teeth, then let the air run. Add voice for "this" and "mother". | think/sink, three/free, thin/tin, then/den, mouth/mouse | f: I *think that *both are ^there. ;; f: *Thirty-three *thousand ^things.
v-w | Sounds | V and W | V needs teeth on the lip. W needs a small round mouth. Look in a mirror and switch slowly. | vest/west, vine/wine, veil/whale, verse/worse | f: *Why are *vowels *very ^weird? ;; f: *We *went *over the *village ^wall.
ship-sheep | Sounds | SHIP and SHEEP | For /iː/ smile and hold. For /ɪ/ relax everything and cut it short. | ship/sheep, live/leave, fill/feel, sit/seat, bin/bean | f: *These *six *sheets are ^clean. ;; f: *Sit in this *seat for a ^bit.
trap-dress | Sounds | TRAP and DRESS | For /æ/ open the jaw wide. For /e/ close it halfway. | bad/bed, man/men, sat/set, pan/pen | f: The *man *sent ten ^bags. ;; f: I *left my *hat on the ^bed.
strut | Sounds | CUP and CAP | /ʌ/ is short, central and relaxed. Do not open as far as in "cap". | cup/cap, run/ran, much/match, luck/lack | f: *Some *lunch would be ^lovely. ;; f: My *brother *runs on ^Sundays.
nurse | Sounds | ER /ɜː/ | Neutral lips, tongue in the centre, long and steady, with no R. | bird/bed, work/walk, first/fast, turn/ten | f: The *early *bird *works ^first. ;; f: *Thirty *nurses *turned the ^corner.
diphthongs | Sounds | Gliding vowels | Start strongly on the first sound, then glide lightly to the second. | coat/caught, late/let, pain/pen, boat/bought | f: *No, | I *won't *go a^lone. ;; f: They *made a *great *day of the de^lay.
dark-l | Sounds | Light and dark L | Before a vowel, L is light and at the front. At the end of a word, the back of the tongue rises, as in "milk" and "full". | light/right, fall/four, bowl/bow, collect/correct | f: *Will you *fill the *small ^bottle? ;; f: *All the *people *felt a *little ^ill.
final-consonants | Sounds | Endings and clusters | Finish each word cleanly, then move on. Do not add a vowel after the last sound. | rope/robe, back/bag, worked/work, asks/ask | f: She *asked for the *next *six ^texts. ;; f: He *helped and we ^watched.
word-stress | Stress | Stress in long words | Clap on the strong syllable. Make it longer, louder and higher, and rush the others. | | f: de^velopment ;; f: pho^tographer ;; f: oppor^tunity ;; f: ^comfortable ;; f: ad^vertisement ;; f: The *government *published the ^figures.
noun-verb | Stress | REcord or reCORD | Noun: strong first syllable. Verb: strong second syllable. | | f: They re*fused to ex*port the ^record. ;; f: The *project will pro^ject our image. ;; f: *Sales in*crease with *every ^increase.
contrast | Stress | Move the main stress | The same words mean different things when the main stress moves. Say each one as an answer to a different question. | | f: ^I didn't say she took it. ;; f: I *didn't say ^she took it. ;; f: I *didn't *say she ^took it.
rhythm | Rhythm | Even beats | Tap each strong syllable. Keep the taps steady while the number of small words grows. | | f: *Dogs *eat ^bones. ;; f: The *dogs will *eat the ^bones. ;; f: The *dogs will have been *eating all the ^bones. ;; f: *This is the *house that ^Jack built.
weak-forms | Rhythm | Weak forms | Reduce "to", "for", "of", "and", "can" and "was" to a schwa. They should almost disappear. | | f: *Fish and ^chips. ;; f: I can *do it for you to^morrow. ;; f: She was at the *end of the ^queue.
linking | Rhythm | Joined-up words | Move the final consonant to the start of the next word: "pick it up" becomes "pi-ki-tup". | | f: *Pick it *up and *put it a^way. ;; f: *Not at ^all. ;; f: *Half an *hour a^go.
linking-r | Rhythm | Linking R | Bring back the R only when a vowel follows. | | f: *Far a^way. ;; f: There's *more *over ^there. ;; f: My *brother and *sister are in a *pair of ^cars.
tongue-reductions | Rhythm | Relaxed contractions | Say the full form, then the relaxed form. Know when each one fits. | | f: I'm *going to *get some ^lunch. ;; f: We *should have *gone ^earlier. ;; f: I *don't *want to *miss the ^bus.
intonation-fall | Tone | The fall | Step up to the main word, then slide down to the bottom of your voice. | | f: ^No. ;; f: *Thank you *very ^much. ;; f: *What do you ^think?
intonation-rise | Tone | The rise | Start low on the main word and climb without stopping. | | r: ^Really? ;; r: *Are you ^ready? ;; r: *Would you like ^sugar?
intonation-fallrise | Tone | The fall-rise | Fall on the main word, then lift a little at the end. It says "there is a but". | | v: ^Maybe. ;; v: I ^like it. ;; v: *Not on a ^Monday.
requests | Tone | Polite requests | Start high, keep it light and rise at the end. | | r: Could you *pass me the ^salt? ;; r: *Would you *mind if I sat ^here? ;; r: *Can I *get a *word ^later?
clarify | Tone | Checking and repeating | Rise on the word you are unsure of. Fall when you confirm. | | r: ^Sorry? ;; r: On *which ^day? ;; f: So *that's *Friday at ^noon.
pattern | Tone | Whole melodies | Hum the line first with no words, then put the words back on the same tune. | | f: I *thought it was *going to ^rain. ;; v: I *would ^help you, | but I'm *going ^out. ;; f: *Once *upon a ^time, | there was a *king with *three ^sons.
pauses | Delivery | Pauses that work | Breathe in silently at each bar. Hold the pause for one count, then go. | | f: *Ladies and ^gentlemen, | *thank you for ^waiting. ;; f: We have *one ^problem, | and *one ^answer. ;; f: When the *music ^stops, | *sit ^down.
chunking | Delivery | Groups of words | Say each group in one breath with one main stress. | | f: The *man in the *blue ^coat | is my *new ^manager. ;; f: On *Monday ^morning, | *after the ^meeting, | *come and ^see me.
modulation | Delivery | Light and shade | Say the line bored, then delighted, then secret. Keep the words and change the music. | | f: I *don't be^lieve it! ;; f: *What a ^wonderful surprise! ;; f: *Come ^closer, | and I'll *tell you a ^secret.
numbers | Delivery | Numbers and dates | Group them. Stress "-teen" at the end and "-ty" at the start. | thirteen/thirty, fifteen/fifty, eighteen/eighty | f: It *leaves at *ten *past ^three. ;; f: Not ^thirty, | thir^teen. ;; f: The *twenty-*first of ^June.
meetings | Delivery | Sounding sure | Lower your starting pitch, take out "um" and finish every sentence. | | f: *Here's *what I sug^gest. ;; f: I *think we should *wait a ^week. ;; f: *Let's a*gree on *three ^actions.
twisters | Delivery | Tongue twisters | Start slowly and perfectly. Speed up only when every consonant is clean. | | f: *Red *lorry, | *yellow ^lorry. ;; f: *She *sells *sea shells on the ^sea shore. ;; f: *Peter *Piper *picked a *peck of *pickled ^pepper. ;; f: The *thirty-three *thieves *thought that they *thrilled the ^throne.
`;

const WARMUPS = [
 {id:'breath', name:'Steady breath', kind:'hiss', secs:20, how:'Breathe in low and slowly. Then let the air out on one long, even "sss". Aim for 15 seconds without a wobble.', why:'Steady air keeps the ends of your sentences strong.'},
 {id:'siren', name:'Voice siren', kind:'siren', secs:15, how:'On "oo", slide from your lowest comfortable note to your highest and back down, like a slow siren. Keep it soft.', why:'Opens up your pitch range so that your voice can rise and fall.'},
 {id:'pataka', name:'Pa-ta-ka', kind:'pataka', secs:10, how:'Say "pa-ta-ka, pa-ta-ka" as evenly and crisply as you can. Speed matters less than evenness.', why:'Wakes up the lips, the tongue tip and the back of the tongue.'},
 {id:'jaw', name:'Loosen the face', kind:'steps', steps:['Drop your jaw and breathe out with a sigh.','Chew slowly, with big movements, while humming "mmm".','Blow through loose lips so that they flutter, up and down in pitch.','Smile wide, then push your lips forward. Repeat "ee – oo".','Circle your tongue inside your lips, both ways.'], how:'Five movements, about ten seconds each.', why:'British vowels need a loose jaw and lively lips.'},
 {id:'hum', name:'Hum to speech', kind:'steps', steps:['Hum "mmm" on one easy note. Feel your lips buzz.','Hum up and down three notes.','Open the hum: "mmm-ah, mmm-oh, mmm-ee".','Hum the tune of "How are you today?" with no words.','Now say it with the words, on the same tune.'], how:'Move from a buzz to a sentence.', why:'Brings the voice forward so that it carries without shouting.'},
 {id:'ladder', name:'Consonant ladder', kind:'steps', steps:['Whisper: "p, t, k" five times.','Voice it: "b, d, g" five times.','"Red leather, yellow leather" three times, slowly.','"Unique New York" three times.','"The tip of the tongue, the teeth and the lips", getting faster.'], how:'Clean first, quick second.', why:'Crisp consonants make you clear even when you speak quietly.'}
];

const SCENES = [
 {id:'firstday', name:'First day in the office', who:'Hannah, a friendly team leader in Leeds', you:'the new starter', open:"Morning! You must be our new starter. I'm Hannah. Did you find us all right?", goal:'Introduce yourself, ask two questions and accept or refuse a tea.'},
 {id:'smalltalk', name:'Small talk by the kettle', who:'Dev, a colleague from another team who loves football and gardening', you:'new to the building and making a drink', open:"All right? Kettle's just boiled if you want one. Good weekend?", goal:'Keep the chat going for five turns and finish it politely.'},
 {id:'standup', name:'Morning stand-up', who:'Claire, a brisk project manager', you:'a member of the project team', open:"Right, shall we make a start? You're up first. How are you getting on?", goal:'Say what is done, what is next and what is in your way.'},
 {id:'interview', name:'Job interview', who:'Marcus, a courteous hiring manager at a British firm', you:'the candidate for a job in your own field', open:"Thanks for coming in today. Shall we start with you telling me a bit about yourself?", goal:'Give structured answers and ask one good question.'},
 {id:'flat', name:'Viewing a flat', who:'Olivia, a letting agent in Bristol', you:'someone looking for a one-bedroom flat', open:"Hiya, come on in. So this is the living room. It gets lovely light in the mornings. Was it just for yourself?", goal:'Ask about rent, bills, the deposit and the moving date.'},
 {id:'gp', name:'Phoning the GP', who:'a busy but kind surgery receptionist', you:'a patient who needs an appointment', open:"Good morning, Park Road Surgery. How can I help?", goal:'Explain the problem clearly and agree a time.'},
 {id:'disagree', name:'Disagreeing with the boss', who:'Fiona, a senior manager from Edinburgh who wants to launch two weeks early', you:'the person who thinks that is too soon', open:"So I'm thinking we bring the launch forward by a fortnight. You're happy with that, I take it?", goal:'Disagree politely, give a reason and suggest an option.'},
 {id:'complaint', name:'An unhappy customer', who:'Mr Whitfield, a polite but annoyed customer whose order is a week late', you:'the customer service adviser', open:"Yes, hello. I ordered a desk three weeks ago, and I'm afraid I'm still waiting for it.", goal:'Apologise, find out the details and promise a clear next step.'},
 {id:'pub', name:'At the pub', who:'Gareth, a joking colleague from Cardiff', you:'a new member of the team, out with colleagues', open:"There you are! It's my round. What are you having?", goal:'Order, join in the teasing and offer the next round.'},
 {id:'payrise', name:'Asking for a pay rise', who:'Simon, a fair manager with a tight budget', you:'an employee with a strong year behind you', open:"Come in, have a seat. You said you wanted a word?", goal:'State your case, name a figure and agree a next step.'}
];

const LEGS = [
 {name:'Teach', from:1, to:20, text:'The sounds, stress and melody of British speech, round the south coast and Wales.'},
 {name:'Prepare', from:21, to:40, text:'The situations every newcomer meets at work and at home, through the North West and Scotland.'},
 {name:'Communicate', from:41, to:60, text:'Lead, persuade, joke and tell stories, down through England to London.'}
];

function parseCourse(t){
  const days=[]; let d;
  for(const raw of t.trim().split('\n')){
    const s=raw.trim(); if(!s) continue;
    if(s[0]==='#'){const [place,title,drill,tip]=s.slice(1).split('|').map(x=>x.trim()); d={n:days.length+1,place,title,drill,tip,lines:[],phrases:[]}; days.push(d);}
    else if(s[0]==='?') d.speak=s.slice(1).trim();
    else if(s[0]==='='){const i=s.search(/:\s/); d.phrases.push([s.slice(1,i).trim(),s.slice(i+1).trim()]);}
    else d.lines.push(s);
  }
  return days;
}
function parseDrills(t){
  return t.trim().split('\n').map(l=>{const p=l.split(' | ');
    // lines may themselves contain " | " pauses, so rejoin the tail
    const [id,group,name,how]=p.map(x=>x.trim()); let rest=l.split(' | ').slice(4).join(' | ');
    let pairs=[]; const bar=rest.indexOf('| ');
    const m=l.match(/^(?:[^|]*\|){4}([^|]*)\|(.*)$/); 
    pairs=m[1].trim()?m[1].split(',').map(x=>x.trim().split('/')):[];
    return {id,group,name,how,pairs,lines:m[2].split(';;').map(x=>x.trim())};
  });
}
const curl=s=>s.replace(/"([^"]*)"/g,'“$1”');
const DAYS=parseCourse(COURSE_TEXT), DRILLS=parseDrills(DRILL_TEXT);
DAYS.forEach(d=>{d.tip=curl(d.tip);d.speak=curl(d.speak);d.phrases.forEach(p=>{p[0]=curl(p[0]);p[1]=curl(p[1])})});DRILLS.forEach(d=>d.how=curl(d.how));WARMUPS.forEach(w=>{w.how=curl(w.how);if(w.steps)w.steps=w.steps.map(curl)});
if(typeof module!=='undefined') module.exports={DAYS,DRILLS,WARMUPS,SCENES,LEGS,PASSAGE};
