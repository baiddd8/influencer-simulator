/* ========== LE FIL DE RATIO : les créateurs écrivent eux-mêmes ==========
 Une ligne = une conversation :  auteur : texte | numéro : réponse | numéro : réponse …
 Drama : la ligne commence par  !victime effet[,autre effet]  (en% d'abonnés). S = Supérette, le média · f = un inconnu.
 Numéros : 0 Papy Manette · 1 Baby Piscine · 2 Chouquette · 3 Monsieur Sympa · 4 Maxi Concept · 5 Lola Positive · 6 Capitaine Clavier · 7 Jean-Biceps
 8 Léo Résume · 9 Pif et Rigolo · 10 Frérot Tranquille · 11 Presse-Agrume · 12 Un œuf · 13 Banane Studio · 14 Capitaine Zéro · 15 Fourchette · 16 Docteur W · 17 Mister Billet · 18 Le Retraité */
const PLOTS=`
!7 -8,9 5|7 : I’M NOT NAMING NAMES. BUT SOMEONE ON THIS APP TAKES THE ELEVATOR. FOR ONE FLOOR.|9 : we were carrying a couch|7 : THE COUCH SHOULD’VE WALKED TOO.|10 : stay strong, couch
!4 -9,14 4|4 : My new concept: 100 people in a lighthouse for 100 days!! 🚨|14 : Did you ask the lighthouse keeper?|4 : …there’s a KEEPER?|14 : He’s been messaging you for a week.
!10 -6,7 4|7 : CHILL BRO REFUSED MY “1 PUSH-UP” CHALLENGE. ONE. SINGLE. PUSH-UP.|10 : i was already lying down bro, i’d done half of it|7 : THAT’S THE EASY HALF.
!6 -9,0 5|0 : “Captain Keyboard” just said old games were “ugly”. I put down my controller. I put on my glasses. I’M COMING.|6 : i said “square”|0 : WE HAD FOUR SQUARES AND WE WERE HAPPY
!2 -5,8 4|8 : Chouquette said “what’s up, handsomes” 41 times in one video. The video is 40 seconds long.|2 : 42!!! You missed the one at the start!|8 : My ears wish they had.|2 : HERE’S ANOTHER ONE, HANDSOME!
!5 -10,1 6|1 : Lola Positive, “coffee and good vibes”??? I SAW her. Tuesday. She ordered a TEA. 💦|5 : They were out of coffee. 🥺|1 : AND SHE LOOKED GRUMPY.|5 : THEY WERE OUT OF COFFEE.
!9 -8,8 3|9 : Three facts about us: 1. we love each other 2. we share everything 3. Pif sold my bike|8 : I can confirm number 3. I bought the bike.|9 : …that was supposed to be the lie
!15 -9,14 5|15 : Day 3 of crossing the public pool with a teaspoon. I’m not giving up.|7 : I’M THE LIFEGUARD TODAY. GET OUT. WE’RE CLOSING.|15 : They did this to Christopher Columbus too.|14 : No.
!16 -9,11 4|16 : I was REJECTED for the good guy role in Juicer’s movie. REJECTED. ME.|11 : You laughed during the funeral scene, W.|16 : It was a SAD laugh.|11 : It lasted four minutes.
!17 -8,10 6|17 : I GAVE Chill Bro a suitcase!! He just had to stand up!! 💰|10 : thought about it, gonna pass|17 : IT’S A MILLION|10 : how many feet away is the suitcase
!0 -7,13 6|0 : Who put jelly on my cartridges?|13 : we thought they were toast|0 : TOAST??|13 : Lolo tried one. He says level 3 is tasty
!11 -5,4 -6|4 : I rented a plane for my video. And Juicer had rented THE SAME PLANE.|11 : We can share, there are 180 seats.|4 : I WANTED IT EMPTY.|11 : We’ll sit in the back, I promise.
!8 -9,16 5|8 : The news in 90 seconds: nothing happened. See you tomorrow.|16 : MY PLAY OPENED YESTERDAY.|8 : I stand by it.|16 : YOU ARE MY ENEMY. Number 14. I have a list.
!13 -8,6 5|13 : We played a game with Captain Keyboard!! We lost. Lolo cried. Not because of the game|6 : you scored on yourselves 11 times|13 : it was one of Lolo’s strategies|6 : you were on my team
!7 -12|7 : SLEEP IS JUST HORIZONTAL WEIGHTLIFTING.|10 : finally someone who speaks my language|8 : I checked. No.|f : i slept 14 hours and pulled a muscle
!14 -6,17 4|14 : Mister Cash gave a suitcase to a fish. On a live. We were raising money for a hospital right next door.|17 : THE FISH WAS VERY HAPPY|14 : That’s not the point.|17 : ok I give one to the hospital too|14 : Oh. Thank you. Thank you so much.
!5 -7,7 3|5 : Gentle reminder: you can say hello WITHOUT lifting the person up. 🌸 @JohnBiceps|7 : YOU WERE LIGHT. IT WAS A COMPLIMENT.|5 : I was holding soup.
!18 -4,2 7|18 : …|2 : HE’S PLANNING SOMETHING|8 : The Retiree posted three dots. Experts have gathered.|18 : I was wiping the screen.
!4 -8,17 5|4 : MY 1 MILLION EURO VIDEO IS OUT!!!|17 : cute 😊 this is my lunch budget|4 : …|5 : I thought your video was very good. 🥺
!15 -7,18 5|15 : I climbed the tallest escalator in the country. The wrong way. In slippers. I’m in tears.|18 : It was broken. I was behind you.|15 : …|18 : With my groceries.
!11 -8,1 7|1 : EXCLUSIVE. Juicer washes his dishes BEFORE the dishwasher. My source is certain. 💦|11 : Doesn’t everyone?|0 : NO.|10 : what’s “dishes” bro|11 : I’ll be releasing a statement.
!6 -7,14 4|6 : gg. we won the final|14 : Congrats! Against who?|6 : against us. the others didn’t show|0 : IN MY DAY WE PLAYED AGAINST A WALL AND THE WALL SHOWED UP
!16 -10,5 6|16 : Lola told me “have a nice day”. What is she PLOTTING?|5 : Nothing! I was wishing you a nice day! 😊|16 : That’s EXACTLY what someone plotting something would say.|5 : W., do you want some cake?|16 : …what kind?
!9 -6,4 3|4 : Pif & Giggles had me believing for 2 hours that penguins have knees.|9 : that was the TRUE one out of the three|8 : Confirmed. They have knees.|4 : I NO LONGER BELIEVE IN ANYTHING
!10 -7,2 5|2 : Chill Bro told me I WAS slow. Him. To me.|10 : and it took me three days to type|2 : It took me a week to read it.|8 : Your feud is the longest in history. 11 words.
!13 -7,0 6|0 : Banana Studio played my favorite game. They ate the manual.|13 : only page 4|0 : PAGE 4 IS THE CONTROLS|13 : ohhh that explains it
!17 -9,8 5|8 : Mister Cash bought my show in 90 seconds. I bought it back in 60.|17 : I forgot to read the contract 😅|8 : Contract recap: you lost a suitcase.
!2 -6,6 3|6 : chouquette talked into my mic. i no longer have a mic|2 : I SENT YOU 12 OF THEM!!!|6 : …they arrived. thanks|2 : CAN I TEST THEM?
S : We asked 14 people if they prefer John Biceps or an elevator. The elevator wins.|7 : THE ELEVATOR HAS NO HEART.|10 : it has a bench
S : Here’s why everyone’s talking about Grandpa Gamepad’s beanie (and why you should too)|0 : IT’S MY BEANIE. THERE IS NO STORY.|S : Number 6 will shock you.
!4 -8|S : Maxi Concept’s lighthouse is for sale. We took the tour. There are still 12 contestants in there.|4 : THEY WERE SUPPOSED TO BE OUT|f : Hi, I’m a contestant. What day is it?
!16 -9|S : Doctor W was seen HELPING a lady cross the street. Our team is in shock.|16 : LIES. I was FOLLOWING her. She just happened to be in front.|5 : That’s so sweet, W. 🌸|16 : STOP IT.
!11 5|S : Juicer said hello to his entire building. Even the 4th floor. Portrait of a humble man.|11 : It was my building.|13 : we say hello too and nobody writes an article
!14 8|S : Captain Zero raised enough for a scanner. He slept 40 minutes in 54 hours. We asked him why.|14 : Because they needed a scanner.|7 : RESPECT. I’M DOING 54 PUSH-UPS. NO. 540.
1 : I’ve got info. I can’t say ANYTHING. But it’s dripping. 💦|4 : Is it about me??|1 : Why do you ask, baby?|4 : No reason.
1 : Who left a pink swimsuit in Juicer’s studio fountain? Answer before I do. 💦|11 : It’s yours. It has your name in it.|1 : Oh. OK. Case closed.
1 : My source tells me a very BIG creator eats cold pasta. At the sink. Standing up.|10 : sitting in the sink. big difference|1 : HE CONFESSES.
1 : I NEVER spill. I splash.|8 : That means nothing.|1 : You mean nothing, Leo.
1 : Two top 10 creators shook hands YESTERDAY. Seven seconds. I timed it. SEVEN.|7 : IT WAS A CONTEST.|17 : I WON
1 : Someone sent me a photo of Fork. He’s SLEEPING. In a BED. His career is OVER.|15 : It was a bed of nails.|1 : …you’re no fun.
1 : I saw Grandpa Gamepad laugh. I repeat. LAUGH. At 2:12 PM. I have two witnesses and a pigeon.|0 : There was a pigeon?|1 : The pigeon’s the one who called me.
0 : I read the whole manual. 94 pages. The “power on” page was missing.
0 : THREE LIVES. WE HAD THREE LIVES. And we cleaned our rooms with them.|10 : i have one and it’s tired
0 : I blew into the cartridge. My wife asked if I was okay. I’m GREAT.
2 : WHAT’S UP, HANDSOMES!!!|f : it’s 6 am|2 : WHAT’S UP, MORNING HANDSOMES!!!
2 : I finished the intro.|8 : It took six years.|2 : Pretty good, huh.
2 : Fork sleeps in a tree. I yelled goodnight to him. He fell out. He’s fine!!!
4 : Does anyone know anyone who has a submarine? It’s for tomorrow.|14 : Tomorrow?|4 : 8 AM.
4 : I spent €90,000 on a video and my cat got more views than me by sneezing.
5 : Today I smiled at a lady. She asked me what I was selling. 🌸
5 : Reminder: you’re allowed to be tired. Even coffee takes a break, between coffees.|10 : thanks i’m framing this|7 : NO.
6 : i slept. it was fine. 6/10
6 : my kyboard lost its  ky. i probably dont vn nd it|0 : I’VE GOT ONE FROM 1987 IF YOU WANT
7 : 5 AM. I’M UP. THE SUN, HOWEVER, IS LATE.
7 : I ATE MY EGGS. I LIFTED THE FRIDGE. I PUT IT DOWN. I LIFTED IT AGAIN.|12 : .|7 : SORRY.
8 : My day, summarized: I summarized everyone else’s.
8 : Your news minute: a minute has passed.
9 : One of us ate all the cheese. The other one is typing this. He has cheese on his keyboard
9 : True or false: Giggles can swim|1 : ON MY WAY TO VERIFY 💦|9 : false. FALSE. GET HIM OUT OF THE WATER
10 : i almost filmed today|7 : ALMOST?|10 : i saw the camera. we looked at each other
10 : 30 million followers and still nobody to pass me the remote
11 : Thanks everyone. I didn’t do anything special, I just wanted to say thanks.|16 : SUSPICIOUS.
11 : I tasted an orange juice. It wasn’t orange. I haven’t sued anyone, but I’m thinking about it.
12 : .
12 : .|8 : An egg speaks out. Our analysis: it’s a period.
13 : Lolo bought walkie-talkies so we can talk to each other|13 : we’re in the same room|13 : OVER
13 : we tried to be serious for an entire video. It’s 4 seconds long
14 : Thanks to everyone who stayed until the end of the live. And sorry to whoever fell asleep on their P key. We read all your Ps.
14 : 54 hours live. I asked my chair its name. It hesitated.|5 : Go to sleep. 🌸
15 : Today’s challenge: one day without a challenge.|15 : This is awful.|15 : I lasted 11 minutes. I’m on a roof.
15 : Has anyone ever crossed a country walking backwards? Asking for yesterday.
16 : MWAHAHAHA.|5 : You okay, W.?|16 : Yes, sorry, I read a good joke.
16 : I played all 14 characters in my last video. Number 9 is a nightmare on a shoot.
17 : I GAVE a car to a man who said “hello”!! He already had a car. Now he has TWO hello!!
17 : who wants a suitcase? 💰|13 : US|17 : you must eat it|13 : …the small one or the big one
18 : I mowed.|2 : What a year. What a YEAR.
18 : No.|8 : The Retiree says no. We don’t know to what. 9 million views.
3 : Another beautiful day to HELP! The fundraiser link is here, and here, and here too. 😁|14 : Who for, this time?|3 : For HELPING! 😁
3 : I gave a man a sandwich and filmed it from six angles. That’s what kindness is: six angles. 😁|5 : …
S : 7 signs your plant is watching your videos without you
S : We tried it: a day living like Chill Bro. Our reporter never came back.|10 : he’s here. he’s good
S : This baker makes square croissants. The country is split in half. So are the croissants.
1 : Someone in the top 5 is afraid of ducks. I won’t say who. He’s tall. He wears orange. 💦|11 : They were GEESE.
1 : I hid inside a plant for 3 hours. Someone watered the plant. I heard EVERYTHING, but wet. 💦|5 : That was you, in my ficus??
1 : Doctor W bought a goldfish. He named it “Vengeance”. I have the receipt. 💦|16 : That’s his LAST NAME.
1 : Starting a poll. Who’s lying? A) Pif B) Giggles C) me 💦|9 : C|1 : BLOCKED.
1 : Captain Keyboard smiled. During a tournament. The crowd thought it was a glitch. 💦|6 : i had dust in my eye. and in my mouth
1 : I lost my swim goggles. I can no longer see the truth. Anyone? 💦|0 : On your forehead.|1 : …sponsored post.
1 : HAIR ALERT at Mister Cash’s. He switched his part. His PART. I’m calling everyone. 💦|17 : I PAID the wind
1 : The Retiree turned on his garage light at 11:04 PM. It went off at 11:06 PM. HE’S BACK. 💦|18 : I was looking for a lightbulb.
S : We met Captain Zero’s chair. It said nothing. A portrait.
S : Why Chouquette may be the nicest creator on the Internet (turn volume down before reading)|2 : THANKS, HANDSOMES!!!
10 : can somebody like posts for me|13 : done|10 : thanks i’ll pay you back someday
11 : I found my first video. It’s me looking for the button for six minutes.|0 : ME TOO. YESTERDAY.
5 : I made a list of everything that’s going well. Line 1: the list. 🌸
17 : I tried to buy the moon. They said “which one”|15 : I can go get it.|17 : HOW MUCH
`.trim().replace(/\u00a0/g,' ').split('\n').map(l=>{const p=l.split('|').map(x=>x.trim());let v=null,ef=[];if(p[0][0]==='!'){const h=p.shift().slice(1);const m=h.split(',').map(x=>x.trim());v=+m[0].split(' ')[0];ef=m.map(x=>{const y=x.split(' ').map(Number);return y})}
 const t=p.map(x=>{const i=x.indexOf(' : '),a=x.slice(0,i).trim();return[a==='S'?'S':a==='f'?'f':+a,x.slice(i+3).replace(/ ([!?:;%€»])/g,'\u00a0$1')]});return{v:v!=null&&ef[0][1]<0?v:null,ef,t}});
/* ce que chaque créateur répond : [te soutient, se moque, te remercie, t'en veut] */
const VOIX={
 0:["Leave the kid alone. So young. Never known defeat without a save file.","GAME OVER. And there’s no “continue”.","Thanks, kid. I’ll lend you a cartridge. The bad one.","I’m writing down your username. In the manual. Page 94."],
 1:["I believe it. I went through the trash, it’s clean, baby. 💦","SPLASH. I’ll get the towels. 💦","You’re a sweetheart. I’m deleting one photo of you. ONE.","Oh. OK. I have 340 photos of you. Goodnight. 💦"],
 2:["HANDS OFF MY HANDSOME!!!","I made a video for you. I scream in it. It’s love.","THANK YOU! YOU’RE THE HANDSOMEST OF THE HANDSOMES!","I’m sad. I’m saying it loudly, but I’m sad."],
 3:["I’m starting a fundraiser for them! 😁","I’m starting a fundraiser against them! 😁","Thank you! Want to donate too? 😁","I forgive you. In front of six cameras. 😁"],
 4:["I bet you €100,000 they’re innocent!!","I’m making it a 12-part series. UNLIMITED BUDGET.","THANK YOU!! I’m sending you a helicopter!!","You’re banned from my island. It arrives Thursday."],
 5:["We all have bad days. Hang in there. 🌸","I’m very disappointed. But with a smile. 🌸","You’re a beautiful person. I’m sending you a coffee. 🌸","That wasn’t necessary. I still wish you a day. 🌸"],
 6:["did nothing wrong. let them play","gg wp. they’re dead","thanks. you’re on the team. on the bench","reported"],
 7:["STILL STANDING. THAT’S WHAT MATTERS.","SELF-INFLICTED INJURY. NOT ENOUGH WARM-UP.","THANKS. COME OVER. WE’LL LIFT SOMETHING.","YOU OWE ME 200 PUSH-UPS."],
 8:["I checked: it’s exaggerated. In 90 seconds.","Recap: not looking good.","Thanks. Noted, sourced, dated.","Recap of your reply: ouch."],
 9:["two truths, one lie: nice person, innocent, great shoes","we’ve got three stories about them. ALL THREE ARE TRUE","we love you. and that’s not the lie","who’s this again? oh right. the lie"],
 10:["leave it bro. it goes away on its own. like the dishes","ouch. ok back to sleep","thanks bro. i’m almost getting up","i was gonna reply but nah"],
 11:["I know them, they’re lovely. Let’s all calm down.","That’s a shame. It really is. I wish them well.","Thank you, that’s really kind. I won’t forget it.","That’s your opinion, and I respect it. You, less. But I respect it."],
 13:["DID NOTHING WRONG|ok maybe but it was funny","should we make a video about it? we’re making a video about it","THANKS|Lolo’s making you a heart out of a banana","ok|Lolo’s drawing your face on an egg|this won’t end well"],
 14:["Let’s breathe. Let’s check. And let’s all get some sleep.","This needs explaining. Calmly. I have 54 hours.","Thank you. Really. Come to our next live.","That was petty. We’re better than that."],
 15:["I’ve done worse. I was on a donkey.","Challenge accepted: surviving this drama for them.","Thanks. I’m carving your name on a mountain. A small one.","We settle this at the summit. My bag’s already packed."],
 16:["INNOCENT. I know it. It was ME. MWAHAHA. …okay no, but innocent.","FINALLY, another villain. Welcome.","Thank you. Tell no one.","LIST OF ENEMIES. Number 15. Congratulations."],
 17:["I LIKE THIS ONE. here is a suitcase 💰","1 MILLION to delete the channel!!",'THANK YOU!! you want a car?','no suitcase for you 😐'],
 18:["Good kid.","I saw.","Thanks.",'Ah.']};
const DMOI={C:["Honestly, they did nothing wrong","We’ve all done worse. Me, on Tuesday","Let them breathe, they’ll explain","I know them, they’re a good person","Can we calm down for two minutes?","I like them. There. I said it","Drink some water and read the post again","They made one mistake. They also made 400 videos"],K:["I’m not surprised AT ALL","Anyone have a screenshot? For a friend","I always knew. Always","And to think I lent them a microphone","That’s the last straw. I already had a haystack","Okay, next","I’m not saying anything. But I’m saying it","They still owe me €12, by the way"],V:["Anyway, what did you guys have for lunch?","I’m here for the comments","I’m calling it: a tie","Anyone want my opinion? No? Okay","Popcorn’s in the microwave, wait for me?","My horoscope warned me about you two","I suggest a pillow fight","Ref! REF!"]};
/* Baby Piscine est le seul à pouvoir poster des photos, et il le fait rarement */
const BIMG=[
 ["I HAVE THE PHOTO. Chill Bro. STANDING. Zoom in.",10,'<rect width="100" height="62" fill="#243250"/><path d="M8 40h50v14H8z" fill="#7a8a5a"/><path d="M8 28h10v26H8z" fill="#6a794c"/><path d="M70 22h12v34H70z" fill="#7a8a5a"/><circle cx="76" cy="15" r="7" fill="#c98a62"/><path d="M69 13c1-9 13-9 14 0z" fill="#17181b"/>',76,28,20,[[10,"i was about to sit down"],[7,"FIRST TIME EVER. I’M CRYING."]]],
 ["EXCLUSIVE PHOTO. A pigeon stole John Biceps’ fries. He RAN. The pigeon WON.",7,'<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 46h100v16H0z" fill="#c9c2b0"/><ellipse cx="66" cy="22" rx="12" ry="7" fill="#8a8f98"/><path d="M60 18c-8-12 6-14 10-2z" fill="#6d727c"/><circle cx="78" cy="17" r="5" fill="#6d727c"/><path d="M83 17l6 2-6 2z" fill="#ffb02e"/><path d="M86 20h9l-2 10h-5z" fill="#e6002d"/><path d="M87 20v-6M90 20v-8M93 20v-6" stroke="#ffd23e" stroke-width="2"/><path d="M14 54c0-22 26-22 26 0z" fill="#ffb02e"/><circle cx="27" cy="30" r="8" fill="#e0a37c"/>',78,20,18,[[7,"IT HAD WINGS. THAT’S DOPING."],[14,"Is the pigeon okay?"]]],
 ["I HAVE A PHOTO OF CHOUQUETTE WITH HIS MOUTH CLOSED. IT EXISTS.",2,'<rect width="100" height="62" fill="#2f6fe0"/><path d="M0 44h100v18H0z" fill="#17294a"/>'+enPied(figure('chouquette',0),50,112,112),50,45,13,[[2,"I WAS BREATHING!!!"],[8,"Four seconds. A new record."],[2,"FIVE!!!"]]],
 ["Look what I found parked outside Banana Studio. I have NO questions. Okay, I do. 40.",13,'<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 48h100v14H0z" fill="#8a8f98"/><path d="M18 38h64l-6-12H34z" fill="#e8553d"/><rect x="14" y="36" width="72" height="12" rx="4" fill="#e8553d"/><circle cx="30" cy="49" r="6" fill="#17181b"/><circle cx="70" cy="49" r="6" fill="#17181b"/><path d="M22 20c14 12 42 12 56-4l4 4C70 36 34 36 18 24z" fill="#ffd23e"/>',50,22,24,[[13,"it’s our company car"],[13,"Lolo drives the banana"],[0,"IN REVERSE?"]]],
 ["PHOTO. Juicer. At the supermarket. Standing in LINE. Like a HUMAN.",11,'<rect width="100" height="62" fill="#eceef1"/><path d="M0 48h100v14H0z" fill="#c9c2b0"/><g><path d="M14 56c0-20 18-20 18 0z" fill="#5b74c4"/><circle cx="23" cy="32" r="7" fill="#f0c3a4"/></g><g><path d="M42 56c0-20 18-20 18 0z" fill="#ff9a2e"/><circle cx="51" cy="32" r="7" fill="#f7cdb0"/><path d="M44 30c0-9 14-9 14 0z" fill="#6b4226"/></g><path d="M74 40h24v16H74z" fill="#6d727c"/>',51,40,18,[[11,"I had three items."],[17,'you can BUY the store??'],[11,"I just wanted butter."]]]];

const FEL=["I didn’t do anything. And if I did, it was last year.","I’m working on a video to explain. It’ll be 3 hours long. It’ll explain nothing.","(changed their profile picture to a gray square)","It wasn’t me, it was my team. I don’t have a team."];
const cara=()=>Math.min(10,S.dw);
const drM=()=>(S.crisis?1-S.crisis.h*.006:1)*(1+.02*cara());
/* ---------- trois boutons, toujours les mêmes : Calmer, Clasher, Vanner ----------
 La bonne réponse dépend de la nature du drama : V c'est vrai · F c'est faux · R c'est ridicule · C un partenaire a mal agi */
const B3=[['C',"Calm"],['K',"Clash"],['V',"Joke"]];
/* chances qu'un premier message suffise, avant l'effet du karma */
const DRB={V:{C:.95,K:.25,V:.55},F:{C:.3,K:.95,V:.6},R:{C:.55,K:.25,V:.95},C:{C:.95,K:.5,V:.25}};
/* [ton message, réaction si ça passe, réaction si ça rate] */
const DRT={
 V:{C:[["Yes, I did it. It was dumb. I’m sorry.","Well. At least they own it.","They read the apology. You can see their eyes moving."],["I’ll fix it. For everyone it hurt.","They paid my aunt back. I’m out of insults.","Fixing it with duct tape. We can see the tape."],["I’m sorry. That’s it. No “but”.","An apology WITHOUT the word “but”? Is that legal?","I was waiting for the “but”. I’m still waiting."],["Ask me anything. I’ll answer it all, even Kev1n.","They answered Kev1n. For 40 minutes. Respect.","They answered everything except the question."]],
  K:[["That’s FALSE. Who’s saying that? Show yourself.","They sounded pretty sure. Fine.","Proof came out 11 minutes later."],["You’re jealous. All of you. Even you, Josiane.","Josiane’s gone quiet. That’s a sign.","Josiane has the full file. With tabs."],["My account was hacked. In 2019. And yesterday.","I got hacked once too. Stay strong.","The hacker has the same scarf as you."],["It was the intern. His name’s Théo. Talk to Théo.","Poor Théo. I mean, bad Théo.","THÉO DOESN’T EXIST."]],
  V:[["I’ve done worse. You’re not ready.","I laughed. I’m still mad, but I laughed.","Laughing. They’re LAUGHING. My thumb is shaking."],["My defense: I was hungry.","The only excuse I accept.","That’s the defense? A sandwich?"],["I’m quitting the Internet. Back in 4 minutes.","4 minutes on the dot. A promise kept.","This is no time for jokes. (412,000 people)"],["New T-shirt: “YES, IT WAS ME”.","I bought two. I’m against it, but two.","Wait. Are they SELLING something right now?"]]},
 F:{C:[["Sorry if this hurt anyone. Even if it’s false.","Apologizing for nothing. So classy.","If they’re apologizing, it’s true. LOGIC."],["I understand your anger. I’m lost too.","Okay. They do look lost. Let them go.","“I understand”. So they ADMIT it."],["I’m going to reflect on what I didn’t do.","That’s deep. I think.","Reflect? Innocent people don’t reflect!"],["Official apology, just in case.","Just in case. How polite.","JUST IN CASE? So there IS a CASE."]],
  K:[["It’s false. Here’s the proof, big, not blurry.","Oh yeah. It’s different when it’s big.","Your proof is upside down."],["Your source is your cousin. And your cousin lies.","THE COUSIN DELETED HIS ACCOUNT.","The cousin responds. He has a binder."],["Say it to my face. I’m live in 2 minutes.","They showed up. The other one didn’t. Case closed.","The other one showed up. With a mic. And a dog."],["Show the video. Go on. We’re waiting. We brought chairs.","Still no video. I wore out my chair.","Somebody made a fake video. It’s very well done."]],
  V:[["Correct. And I’m also three raccoons.","Team raccoons.","They’re NOT DENYING the raccoons."],["You forgot the worst part: I pour the milk before the cereal.","OK, THAT’s serious. Forget the rest.","They’re changing the subject. With MILK."],["I confirm everything. Especially the false parts.","Nice one. Putting my pitchfork away.","CONFIRMED. Screenshots taken."],["My lawyer is a duck. He says “quack”.","The duck won.","THE DUCK IS NOT ANSWERING THE QUESTION."]]},
 R:{C:[["I didn’t mean to hurt anyone. Really, anyone.","Okay. That’s cute. Pitchforks down.","An apology FOR THAT? So it’s serious?"],["I consulted experts. I’ll do better.","Experts! For this! Respect.","What experts? WE WANT NAMES."],["Apology video is up. 22 minutes. Gray hoodie.","I cried at 14:30.","22 minutes. For THIS. Now I’m even madder."],["I hear you. I’m growing.","They’re growing. Beautiful.","“I’m growing”. With a piano in the background. Help."]],
  K:[["Don’t you have anything better to do? Seriously?","…no. Fair enough. Nothing.","WE DO. BUT WE CHOSE THIS."],["First person to comment gets blocked.","I didn’t comment. I’m barely breathing.","They blocked their own mother."],["I’m suing the Internet.","The Internet got scared. A little.","The Internet hired a better lawyer."],["You’re the problem. You there. In the back.","I’m in the back. It’s true.","THE BACK IS ORGANIZING."]],
  V:[["Press conference at 6 PM. Bring a snack.","I brought cookies. I’m not mad anymore.","There were NO snacks."],["It was a test. You all failed.","I laughed. Case closed.","A TEST? What are we, hamsters?"],["Next scandal: I breathe through my nose.","THROUGH THE NOSE??? I’m following.","We knew that already. There’s a thread."],["Vote. Option 1: prison. Option 2: a pizza.","Pizza wins with 94%.","Prison wins. It’s close, but it wins."]]},
 C:{C:[["I didn’t know. I’m taking our videos down.","All gone. Even the thumbnails. Clean.","They missed one. The one with the hug."],["My thoughts are with the people it hurt. So is some money.","They really sent the money. I checked.","They sent €4. I checked too."],["I should have checked. I will check.","Okay, nobody could’ve guessed. Well, a little.","Checked what? Everybody KNEW."],["I knew he was weird. Not that weird.","Thank you. Someone talking like a human.","SO YOU KNEW."]],
  K:[["He’s the problem. I was just holding the camera.","Fair. Just holding the camera.","We can see you IN the video. Who was holding the camera?"],["Who? Never met him. Nice name, though.","I forget people too.","You have 4 hours of video together. 4 HOURS."],["I always thought he was lame. ALWAYS.","Finally, someone said it.","“My brother from another mother”, you said. In March."],["Give me back my sweater, and lose my number.","The sweater part convinced me.","He replied. He’s wearing the sweater."]],
  V:[["I put a blur over my face. Problem solved.","It’s so badly done that I forgive you.","We can tell by your voice. And your name, in huge letters."],["Anyone looking for a partner? I have an opening.","Filled in 4 seconds. We laughed.","People are sad, and this one’s recruiting."],["I barely knew him. Especially since this morning.","“Since this morning”. Well played.","Too soon. Way too soon."],["I’m auctioning off his sock. Starting bid: €90.",'91.',"They’re SELLING a sock. Mid-drama."]]}};
const LEC={V:"it was true, you had to calm things",F:"it was false, you had to clash",R:"it was ridiculous, you had to joke",C:"it was serious, you had to calm things"};
const BEST={V:'C',F:'K',R:'V',C:'C'},VB={C:"calmed",K:"clashed",V:"joked"};
const BZN='RRRRRRRRRRVRRRRRVVVVVVFFFFFFF',LKN='RRVRVRRVRRFFF';
const nat=c=>c.k==='moi'?'V':c.k==='col'?'C':c.k==='oeuf'?'R':c.k==='buzz'?BZN[c.b]||'R':LKN[LEAK.indexOf(c.w)]||'R';
const drP=t=>S.crisis?.log.length?1:Math.max(.08,Math.min(.98,DRB[nat(S.crisis)][t]+(S.karma-50)*.005));
const drCost=()=>Math.min(S.cash,Math.max(5,cashR()*45)),drSell=()=>Math.max(25,cashR()*110);
const tri=(f)=>`<div class="tri">${B3.map(([k,n])=>`<button class="t${k}" data-a="${f(k)}">${n}</button>`).join('')}</div>`;
const tagN=()=>String(S.name).replace(/[^\p{L}\p{N}]/gu,'')||"You";
const dg=x=>(x<0?'−':'+')+Math.max(1,Math.round(Math.abs(x)))+'°';
const kSg=k=>(k>0?'+':'−')+Math.abs(k).toLocaleString("en-US",{maximumFractionDigits:1})+' karma';
/* ---------- le fil ---------- */
function feed(a,x,o={}){S.feed.unshift({a,x,at:now(),e:'',...o});S.feed.length=Math.min(DRA.feed,S.feed.length);if(R.app==='ra'&&!$('modal').innerHTML&&R.rtab!=='d')show('ra')}
const raAlive=(but=[])=>CR.map((_,i)=>i).filter(i=>i!==12&&!but.includes(i)&&!(i===3&&S.pr.fall)&&(i!==13||S.enz.st>=2)&&!hot(i));
/* ---------- publier ---------- */
const raOk=i=>i==='S'||i==='f'||(i===13?S.enz.st>=2:i!==3||!S.pr.fall);
const fanN=()=>pick(NM);
const bigs=()=>raAlive([1]).filter(i=>VOIX[i]);
const vx=(i,k)=>String(VOIX[i][k]).replaceAll('|',' ');
/* une conversation écrite d'avance entre créateurs, avec ses effets sur le classement */
function plotGo(i){const q=PLOTS[i],e=[];for(const [c,p] of q.ef){if(!raOk(c))continue;if(c!==13)S.cf[c]=CR[c].f*(1+p/100);e.push(CR[c].n+' '+(p>0?'+':'−')+Math.abs(p)+'%')}
 feed(q.t[0][0]==='f'?fanN():q.t[0][0],q.t[0][1],{i:q.v??undefined,e:e.length?"Followers: "+e.join(', '):'',rp:q.t.slice(1).map(([a,x])=>[a==='f'?fanN():a,x])});if(q.ef.length)ranks(1)}
function feud(){const ok=PLOTS.map((q,i)=>i).filter(i=>PLOTS[i].t.every(x=>raOk(x[0]))&&!(PLOTS[i].v!=null&&hot(PLOTS[i].v))),la=S.feed.slice(0,3).map(p=>p.a);
 /* Baby Piscine publie plus que les autres, Supérette de temps en temps, et une photo presque jamais */
 const u=Math.random(),W=l=>l.filter(i=>!la.includes(PLOTS[i].t[0][0])||PLOTS[i].t[0][0]===1);
 if(u<.018){const l=BIMG.map((_,i)=>i).filter(i=>raOk(BIMG[i][1])&&!S.seen['bi'+i]);if(l.length){const i=pick(l),b=BIMG[i];S.seen['bi'+i]=1;return feed(1,b[0],{im:i,rp:b[6]})}}
 const sel=u<.19?ok.filter(i=>PLOTS[i].t[0][0]===1):u<.27?ok.filter(i=>PLOTS[i].t[0][0]==='S'):u<.66?ok.filter(i=>PLOTS[i].ef.length&&PLOTS[i].t[0][0]!=='S'):ok.filter(i=>!PLOTS[i].ef.length&&typeof PLOTS[i].t[0][0]==='number');
 const l=W(sel).length?W(sel):sel;if(l.length)plotGo(+oldest(l.map(i=>'plz'+i)).split('z').pop())}
/* des créateurs réagissent à ton drama : plus ton karma est bon, plus ils te soutiennent */
function reacs(n,but=[],good=S.karma/100){return shuffle(bigs().filter(i=>!but.includes(i))).slice(0,n).map(i=>[i,vx(i,Math.random()<good?0:1)])}

/* ---------- un drama commence ---------- */
function drStart(k,o={}){if(S.crisis)return;S.news=k==='moi'?1:k==='ex'?3:S.news;if(k!=='oeuf')S.seen.crisis1=1;const h=Math.max(24,Math.min(86,46+(50-S.karma)*.35+S.dirt.length*(k==='moi'?4:1)-cara()*2+rnd(-5,8)+(k==='buzz'?-6:0)));
 S.crisis={k,w:'',h,mx:h,t:now(),r:0,rd:0,c:{C:0,K:0,V:0},s:{f:0,k:0,e:0},g:freshI('tg',TEND),log:[],...o};if(k!=='oeuf'){const c=S.crisis,l=bigs();c.a=k==='ex'?'x':k==='col'?'S':Math.random()<.35?1:Math.random()<.2?'S':pick(l.length?l:[1]);if(S.riv!=null&&(k==='moi'||k==='buzz')){if(raAlive().includes(S.riv)&&VOIX[S.riv]){c.a=S.riv;c.rv=1}S.riv=null}c.rp=reacs(c.rv?2:3,[c.a,c.i]);if(c.rv)c.rp.unshift([c.a,vx(c.a,3)])};beep(180,.4,'square',.04);if(k!=='oeuf'){if(enzLa()&&on('gh')&&!R.live&&!R.gl)gDit('dr',Math.random()*3|0);else notify('ra',plain(crWho())+" is talking about you",plain(crTitle()))}if(['home','ra'].includes(R.app))show(R.app)}
const crTitle=()=>{const c=S.crisis;return(c.k==='moi'?(c.a===1?"I HAVE A FILE. @{n} ":"Friendly reminder: @{n} ")+c.w:c.k==='oeuf'?"An EGG, number 1 in the world? He can’t even read!":c.k==='buzz'?BUZZ[c.b]:c.k==='col'?CR[c.i].n+' '+c.w+". And @{n} filmed with him":"I worked for @{n}. I’m telling all: "+c.w).replaceAll('{n}',esc(S.name))};
const crWho=()=>S.crisis.a==='x'?S.crisis.n:raN(S.crisis.a);
const crStart=()=>{const d=pick(S.dirt);if(d)drStart('moi',{w:d.w})};
function silence(q){const c=S.crisis;if(!c)return;drClose();const l=lose(4*lossM());karma(-3,"Vanished mid-drama");feed('S',"@{n} vanished in the middle of a drama. We asked 14 people to finish their sentences",{rp:reacs(2,[],.3),e:'−'+fmt(l)+" followers · −3 karma"});R.crCd=now()+48e4;if(!q&&['home','ra'].includes(R.app))show(R.app)}
/* ce qui est réglé ne ressort plus */
function drClose(){const c=S.crisis;S.crisis=null;R.drT=0;if(c.k==='moi')S.dirt=S.dirt.filter(d=>d.w!==c.w);if(c.k==='col'){S.cg[c.i]=0;if(c.c.C)S.vlist=S.vlist.filter(v=>v.d!==c.i)}}
function drEnd(ok){const c=S.crisis,T0=plain(crTitle()),n=c.log.length;drClose();closeS();let h;const dit=c.log.length?`<div class="rrs">${raR([['me',c.log.at(-1).me],[c.log.at(-1).a,c.log.at(-1).re]])}</div>`:'';
 if(ok){const n1=n===1,b0=c.log[0]?.b,N=nat(c),L=cara(),k0=S.karma,F=fans(),f=F*((.008+.03*c.mx/100)*(n1?1:.2)*(c.c.K?1.5:c.c.V?1.2:1)-c.s.f),e=c.s.e;
  f>=0?spread(f):lose(-f/F*100);if(c.s.k)karma(c.s.k,'Drama '+(VB[c.log.at(-1)?.b]||"handled"));if(e>0)earn(e);else if(e<0)S.cash=Math.max(0,S.cash+e);S.dw++;const up=cara()>L,dk=Math.round((S.karma-k0)*10)/10;
  if(c.c.K&&typeof c.a==='number'&&c.a!==1&&VOIX[c.a])S.riv=c.a;
  const bil=[(f<0?'−':'+')+fmt(Math.abs(f))+" followers",...(dk?[kSg(dk)]:[]),...(Math.abs(e)>=1?[(e<0?'−':'+')+eur(Math.abs(e))]:[])];
  feed('me',c.log.at(-1)?.me||"There. Moving on.",{rp:reacs(3,[],n1?.95:.6),e:bil.join(' · ')});chime();
  h=`<h2>${n1?"Drama extinguished":"Drama extinguished, but it got hot"}</h2><p>${b0===BEST[N]?"You "+VB[b0]+" at the right time.":n1?"You "+VB[b0]+", and it worked. Barely.":"You "+(VB[b0]||"waited")+", but "+LEC[N]+'.'}${c.s.m?" Your joke became a T-shirt. It’s selling.":''}${S.riv!=null?' '+raN(S.riv)+" didn’t like that. It will be remembered.":''}</p>${raC(bil.join(' · ')+' · '+(up?"+1 shell":''))}${dit}${up?"<p class=\"note\">A thicker shell means +2% growth, forever.</p>":''}<button class="btn big" data-a="shut">Continue</button>`}
 else{const l=lose(DRA.annule*lossM());karma(-8,"Canceled by the Internet");S.dl++;S.mood.L=now()+3e5;feed(1,"It’s official: @{n} is CANCELED. Until Thursday. I saw their suitcases. They were crying. 💦",{rp:reacs(3,[1],.12),e:'−'+fmt(l)+" followers · −8 karma"});beep(140,.5,'square',.05);
  h=`<h2>You’re canceled</h2><p>${n?"You stopped right in the middle.":"You said nothing. The Internet spoke for you."} The drama hit 100°.</p>${raC('−'+fmt(l)+" followers · −8 karma · −30% growth for 5 min")}<p class="note">The higher your karma, the softer a drama starts, and the more people believe you.</p><button class="btn big" data-a="shut">It’ll be better Thursday</button>`}
 R.crCd=now()+6e4;save();if(R.live)return;if(R.app==='ra'||R.app==='home')show(R.app);if(R.app==='ra')sheet(h);else notify('ra',ok?"Drama extinguished":"You’re canceled",ok?"The curious ones stayed.":"−8 karma, and growth slows down for 5 minutes.")}
function drTick(dt,n){if(!on('ra'))return;const c=S.crisis;
 if(c){if(R.live)return;const w=c.rd>n-dt*1e3-400&&c.rd<=n;c.h=Math.min(100,c.h+DRA.monte*dt);c.mx=Math.max(c.mx,c.h);if(c.h>80&&!c.w8){c.w8=1;if(R.app!=='ra')notify('ra',"Your drama is heating up","Reply on Ratio before it boils over.")}if(c.h>=100)return drEnd(0);if(c.z&&n>c.z)return drEnd(1);if(w&&R.app==='ra'&&!c.z&&!$('modal').innerHTML)show('ra');return}
 S.karma>50&&(S.karma-=(S.karma-50)*25e-5*dt);           /* Internet oublie vite le bien que tu fais */
 if(!S.feed.length)for(let i=0;i<5;i++){feud();if(S.feed[0])S.feed[0].at-=(5-i)*14e4}
 if(!R.fdT)R.fdT=n+rnd(1,2)*6e4;if(n>R.fdT&&!R.live){R.fdT=n+rnd(...DRA.feu)*6e4;feud()}
 if(R.live||S.peak<DRA.min||$('modal').innerHTML||R.anim||S.q&&qs()?.live)return;
 if(S.glx||R.gl)return;                               /* un drama ne coupe pas Glaude */
 if(!S.seen.dr1){S.seen.dr1=1;return drStart('buzz',{b:0,h:38,mx:38})}
 if(S.pr.oe)return;                                      /* on laisse respirer après Monsieur Sympa */
 if(!R.drT)R.drT=Math.max(R.crCd||0,n)+rnd(...DRA.base)*6e4*Math.max(.6,Math.min(1.8,S.karma/50));
 if(n>R.drT){R.drT=0;S.dirt.length&&Math.random()<.35+S.dirt.length*.1?crStart():drStart('buzz',{b:freshI('bz',BUZZ)})}}
/* ---------- l'écran ---------- */
const raAv=a=>typeof a==='number'?`<span class="av">${face(a)}</span>`:a==='me'?`<span class="av">${moi('duck')}</span>`:a==='S'?`<span class="av" style="background:#e8553d"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 26h36l-5 22H17z" fill="#fff"/><path d="M20 26 28 12M40 26 32 12" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><path d="M24 32v10M30 32v10M36 32v10" stroke="#e8553d" stroke-width="3.500" stroke-linecap="round"/></svg></span>`:`<span class="av" style="background:${['#5b74c4','#2f7d6b','#a8532c','#7b4dff'][String(a).length%4]}">${esc(String(a)[0].toUpperCase())}</span>`;
const raN=a=>typeof a==='number'?CR[a].n:a==='me'?'@'+esc(S.name):a==='S'?"Mini Mart":esc(a);
const ago=t=>{const s=(now()-t)/1e3;return s<60?"just now":s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j'};
const cnt=(p,k)=>fmt(Math.max(3,((Math.floor(p.at/10)*k)%97+10)*Math.min(400,3+(now()-p.at)/4e3)));
const nm_=x=>esc(jetons(x)).replaceAll('{n}',esc(S.name));
const raR=(l)=>l.map(([a,x])=>`<div class="rr">${raAv(a)}<p><b>${raN(a)}</b> ${nm_(x)}</p></div>`).join('');
/* les conséquences, comme à la fin d'une conversation Ghosted : une phrase, puis des pastilles.
 Marche aussi avec les anciens textes gardés dans la sauvegarde (« Bilan : +3 k abonnés, −4 karma, … ») */
const raC=(...t)=>{const mots=[],ch=[];for(const x of t.filter(Boolean)){const ab=/^(Followers|Abonnés)\s*:/.test(x);for(const q of x.replace(/^(Recap|Followers|Bilan|Abonnés)\s*:\s*/,'').split(/, | · /)){if(!q)continue;const g=q.match(/([+−])\s?\d/);g?ch.push([g[1]==='+'?'pos':'neg',esc(q)+(ab?" followers":'')]):mots.push(q)}}
 return mots.length||ch.length?`<div class="ctx rac">${mots.map(q=>`<span>${esc(q[0].toUpperCase()+q.slice(1))}.</span>`).join(' ')}${ch.length?tchips(ch):''}</div>`:''};
const raP=p=>{const live=p.i!=null&&!p.c&&now()-p.at<9e5&&CR[p.i],m=p.m&&S.msgs.find(z=>z.id===p.m&&z.a==null),l=p.rp||[],op=R.rx===p.at,im=p.im!=null?BIMG[p.im]:null;
 return `<article class="rp">${raAv(p.a)}<div><p class="rh"><b>${raN(p.a)}</b> · ${ago(p.at)}</p><p>${nm_(p.x)}</p>${im?`<svg class="rim" viewBox="0 0 100 62" role="img" aria-label="Paparazzi photo">${im[2]}<circle cx="${im[3]}" cy="${im[4]}" r="${im[5]}" fill="none" stroke="#ff1f3d" stroke-width="2.500"/></svg>`:p.ph!=null?spotP(p.ph):''}${raC(p.e)}
 ${p.v?`<div class="drr ${p.v}" role="status"><b>${p.vt}</b>${raC(p.b)}</div>`:''}${op?`<div class="rrs">${raR(l)}</div>`:p.v?`<div class="rrs">${raR(l.slice(Math.max(0,l.map(q=>q[0]).lastIndexOf('me'))))}</div>`:''}${p.v?'':raC(p.b)}${live&&R.ry===p.at?tri(k=>'ract:'+k+'-'+p.at):''}
 <div class="ra">${l.length?`<button data-a="rex:${p.at}" aria-expanded="${op}">${op?"Hide replies":"Read "+(l.length>1?"the "+l.length+" replies":"the reply")}</button>`:''}${m?`<button class="k" data-a="rarep:${p.m}">Reply</button>`:live&&R.ry!==p.at?`<button class="k" data-a="rry:${p.at}">Reply</button>`:''}<span aria-hidden="true">♥ ${cnt(p,13)}</span></div></div></article>`};
function drCard(){const c=S.crisis;if(!c)return'';const w=c.rd>now();
 return `<section class="dra"><small>Trending no. 1 · ${c.k==='oeuf'?"#AnEggSeriously":TEND[c.g].replace('{n}',esc(tagN()))}</small><div class="drt"><div class="thm" role="img" aria-label="Drama temperature"><div class="tub"><i id="thi" style="height:${c.h}%"></i></div><div class="bul"><b data-t="drh"></b></div></div><div><div class="rr big">${raAv(c.a==='x'?c.n:c.a)}<p><b>${crWho()}</b> ${crTitle()}</p></div></div></div>
 ${c.log.slice(-1).map(l=>`<div class="drr ${l.d<0?'g':'b'}" role="status"><b>${l.d<0?"It worked!":"Nope, it’s heating up"}</b><em>${l.d<0?"Drama extinguished":'+'+Math.round(l.d)+'°'}</em>${l.fx?raC(l.fx):''}</div><div class="rrs">${raR([['me',l.me],[l.a,l.re]])}</div>`).join('')}
 <button class="rmo" data-a="rex:1" aria-expanded="${R.rx===1}">${R.rx===1?"Hide replies":"Read "+(c.rp.length+c.log.length*2)+" replies"}</button>
 ${R.rx===1?`<div class="rrs">${raR(c.rp)}${raR(c.log.slice(0,-1).flatMap(l=>[['me',l.me],[l.a,l.re]]))}</div>`:''}
 ${c.z?"<p class=\"wt\">The Internet is moving on…</p>":w?'<p class="wt" data-t="drw"></p>':tri(k=>'dre:'+k)}</section>`}
const freqT=()=>{const m=1+17*Math.max(.6,Math.min(1.8,S.karma/50));return"about every "+Math.round(m)+' min'};
function dossier(){const L=lvl(),k=LV[L],pc=x=>x===1?'normal':(x>1?'+':'−')+Math.round(Math.abs(x-1)*100)+'%',b=S.karma-50;
 return `<h3>${k.n}, karma ${Math.round(S.karma)} out of 100</h3><div class="kbar">${LV.map((l,i)=>`<i class="${i===L?'on':''}" style="background:${l.col}"></i>`).join('')}<b style="left:${S.karma}%;border-top-color:#0f1115"></b></div><p>${k.d}</p>
 <h3>What your karma changes</h3><div class="tiles"><div>A drama<b>${S.peak<DRA.min?"starting at "+fmt(DRA.min)+" followers":freqT()}</b></div><div>People believe you<b>${S.karma>=75?"almost always":S.karma>=50?"often":S.karma>=25?"sometimes":"rarely"}</b></div><div>Followers lost<b>${pc(k.loss)}</b></div><div>Growth<b>${pc(k.g)}</b></div><div>Ad rates<b>${pc(k.fee)}</b></div></div>
 <p class="note" style="margin-top:8px">Above 50, your karma slowly drops: the Internet forgets good deeds fast.</p>
 <h3>Your skeletons</h3>${S.dirt.length?`<p class="note">One day, someone will dig up that you:</p>${S.dirt.map((d,i)=>`<div class="row" style="grid-template-columns:1fr auto"><p style="color:inherit;font-weight:600">${esc(d.w)}</p><button class="btn" data-a="aveu:${i}">Confess</button></div>`).join('')}<p class="note" style="margin-top:8px">Confessing costs ${fmt(fans()*.012)} followers, and the story can never resurface.</p>`:"<p class=\"note\">None. That still leaves outrage over nothing, and the creators you’ve filmed with.</p>"}
 <h3>Shell: level ${cara()} of 10</h3><p class="note">One level per drama handled: +2% growth forever. Handled: ${S.dw}. Canceled: ${S.dl} times.</p>
 <h3>Latest changes</h3>${S.klog.length?S.klog.map(x=>`<div class="stat"><span>${esc(x.w)}</span><b style="color:${x.d>0?'#0c5c34':'#96141d'}">${kSg(x.d).replace(' karma','')}</b></div>`).join(''):"<p class=\"note\">Nothing for now.</p>"}<p class="note" style="margin-top:8px">Ads accepted in the last 10 minutes: ${adsN()}. From the 3rd one on, you lose karma and followers.</p>`}
