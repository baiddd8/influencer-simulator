/* ========== MOINS DE CONTACTS, PLUS DE VIE ========== */
/* les passants disparaissent ; toutes les marques passent par Agent Genhar */
for(const k of['pote','vois','tro0','ex','bot','prof','plag','tatt']){const i=MSG.findIndex(m=>m.k===k);if(i>=0)MSG.splice(i,1);delete MK[k]}
MK.fan1.t=[0,5];
const VICO='Agent Genhar',vKeys=new Set(Object.keys(MK).filter(k=>(MK[k].ad||MK[k].ct)&&!/^ca[AB]$/.test(k)).concat(['refu','mair','jour','tele','impo','mini','cire'].filter(k=>MK[k])));
const vPre=m=>{const l=maVi(m)?OUVV:OUVM;return l[hsh(m)%l.length]};
const fwd=(m,t,p)=>`<small class="fwd">${MK[m.k].n}${MK[m.k].ty?' · '+MK[m.k].ty:''}</small> ${t}`;
const vAv=()=>`<span class="av" style="overflow:hidden">${mug('agent',1)}</span>`;
/* visages des deux abonnées qui comptent */
const LUNE=()=>visage('lune'),BRIG=()=>visage('brigitte');
MK.fan1.img=LUNE;MK.hate.img=BRIG;
/* ---------- amitié avec les créateurs ---------- */
Object.assign(EXT,{f:['pos',"Friendship +"],e:['neg',"Friendship −"]});
const ami=i=>(S.am[i]||0)>=2;
/* une discussion = [texte de départ (vide : c'est toi qui écris), trois choix]
   un choix = [bouton, ton message, sa réponse, argent, karma, abonnés%/s, ce qui se passe, effets] */
const DISC=(k,x,o,f)=>[k,Array.isArray(x)?x:[x],o.map(q=>[q[0],q[3],q[4],q[5],q[6],undefined,q[7]||'']),o.map(q=>[q[1],q[2]]),f];
const AP=(i,l)=>l.forEach((c,j)=>{const[k,x,o,say]=DISC('ap'+i+'n'+j,c[0],c[1]);PS(k,i,x,o,say,(m,g)=>{const fl=o[g][6];m.fx=m.fx.replace("Friendship +","+ friendship").replace("Friendship −","− friendship");if(fl.includes('f'))S.am[i]=(S.am[i]||0)+1;if(fl.includes('e'))S.am[i]=Math.max(0,(S.am[i]||0)-1);if(S.am[i]===2&&fl.includes('f'))m.fx+=' · '+CR[i].n+" is now your friend: almost always says yes, and your videos together earn 20% more"})});
AP(0,[
 ["I WATCHED OUR VIDEO. WE LOOK VERY GOOD. BUT THERE ARE PEOPLE WRITING UNDERNEATH. ARE THEY AT YOUR HOUSE?",[
  ["Explain comments to him","No Grandpa, they’re at their own houses. They love you!","THEIR OWN HOUSES? THEN I’LL REPLY BY MAIL.",0,3,0,"He bought 400 stamps. Eleven people got a letter.",'f'],
  ["Let him reply to everyone","Answer them, they’re waiting!","HELLO MISTER XX_DARK_XX. EAT YOUR VEGETABLES.",0,0,26,"His replies got more views than the video."],
  ["Tell him yes, they’re at my place","Yes. There are 40,000 of them. In the kitchen.","I’LL PUT SOME WATER ON.",0,-3,14,"He showed up with 12 boxes of pasta. He was worried.",'e']]],
 ['',[
  ["Ask how he got started","By the way, why old games?","IT WAS MY GRANDSON’S CONSOLE. HE GREW UP. THE CONSOLE DIDN’T.",0,3,0,"You talked for an hour. He only yelled for forty minutes.",'f'],
  ["Send him the numbers","We crushed it! Look at the numbers","IS THAT MY SOCIAL SECURITY NUMBER?",0,0,16,"He played them in the lottery. He won €9."],
  ["Offer to sell his games","Your old games are worth a fortune, you know?","MOSTLY THEY’RE WORTH SUNDAYS.",45,-4,0,"He sold you one. Then he stared at the shelf for a long time.",'e']]],
 ["I’VE BEEN STUCK ON THE FINAL BOSS SINCE 1994. MY GRANDSON SAID IT TAKES TWO. WILL YOU HOLD THE OTHER CONTROLLER?",[
  ["Go, without a camera","On my way. No camera.","WE GOT HIM! WE GOT HIM! …HOLD ON, I’M CALLING MY GRANDSON.",0,5,0,"Thirty-two years. The grandson cried on the phone. So did Grandpa, very loudly.",'f'],
  ["Go and film it","On my way, and I’m filming everything!","THEN I’LL WEAR MY BOSS FIGHT TIE.",0,1,34,"“HE’D BEEN WAITING SINCE 1994”: the internet ran out of tissues.",'f'],
  ["Give him a cheat code","Up, up, down, down, and you win","YOU DON’T CHEAT ON A SUNDAY.",0,-4,10,"He put the manual away. He didn’t yell.",'e']]]]);
AP(1,[
 ["SPLASH 💦 Our video is out and I ALREADY have a rumor about it. I started it. Wanna know what they’re saying about us?",[
  ["Want to know","Go on, tell me everything","That you wear lifts in your shoes. I put “a close source.” I’m VERY close.",0,0,20,"You grew 2 inches in people’s minds."],
  ["Ask him to take it down","Take that down, please","…Fine. I’ll put “denied.” That makes two articles, thanks babe.",0,3,0,"Six people read the denial. It’s a start.",'f'],
  ["Start a rumor about him","People say you can’t swim","WHO TOLD YOU THAT?!",0,-4,30,"It was a joke. It was also true.",'e']]],
 ['',[
  ["Ask if he can swim","Seriously: the swim goggles, do you swim?","No. I’m scared of water. If you post that, I’ll die.",0,4,0,"You didn’t post anything. He’s still waiting for you to.",'f'],
  ["Ask about his very first photo","What was your first paparazzi shot?","My dad. At the beach. He was smiling, he didn’t know. It’s the only one I never published.",0,2,0,"He changed the subject in six seconds. With a SPLASH.",'f'],
  ["Sell him an exclusive","I have an exclusive on me. How much?","40,000 likes and a sandwich.",55,-3,0,"You sold him your shoe size. He was thrilled."]]],
 ["Babe, I have a HUGE photo. A creator, in tears, in a parking lot. Everyone would click. And for once, I don’t want to. Is that normal?",[
  ["Encourage him to delete it","Delete it. And go ask if they’re okay.","It’s Lola. She’d lost her cat. WE FOUND HIM, BABE.",0,6,0,"He posted the cat instead. His best numbers all year.",'f'],
  ["Tell him to blur it","At least blur the face","Blurred. Now it looks like you.",0,-2,24,"Everyone thought it was you. You got flowers."],
  ["Buy the photo from him","I’ll buy it, and we never speak of it again","Sold. You’re weird, but you’re an angel.",-50,5,0,"You deleted it. He asked to follow you “as a friend.”",'f']]]]);
AP(2,[
 ["HEY GORGEOUS!!! IT’S LIVE! I screamed so loud my neighbor followed me! WHEN DO WE DO ANOTHER ONE?",[
  ["Say yes right away","Tomorrow! Same time, same volume","YESSSS! I’ll sleep outside your door so I’m not late!",0,3,0,"He really did sleep outside your door. He brought cream puffs for the whole building.",'f'],
  ["Celebrate with a live","Let’s celebrate live? With a cake?","A CAKE! I’LL BLOW OUT THE CANDLES FROM HERE!",0,0,24,"He blew. Into the mic. 40,000 people took off their headphones."],
  ["Ask him to turn it down","Could you whisper the next one?","yes sorry (it’s written small, but i’m screaming it)",0,-3,16,"He whispered for eleven seconds. He went pale.",'e']]],
 ['',[
  ["Ask him why he yells","Why do you yell all the time, for real?","Because at first, nobody answered my hello. So I said it louder.",0,4,0,"You said hello to him. It took him three minutes to answer. That’s his silence record.",'f'],
  ["Have him record your ringtone","Can you record my ringtone?","HEY GORGEOUS, PHOOOONE!!! …I made 60, take your pick!",0,1,18,"Your phone rang on the subway. The whole car said hello.",'f'],
  ["Rent his voice to an alarm company","An alarm company is looking for a scream…","A SCREAM? ME? Is it to help people?",40,-4,0,"You got the money. He thinks it was for a hospital.",'e']]],
 ["Gorgeous… Fork climbed a crane for my birthday. He doesn’t know how to get down. What do I do?",[
  ["Go help him","On my way. I’m bringing a ladder.","THANK YOU! Bring four! It’s a BIG crane!",0,5,0,"The three of you ate the cake up there. Very nice view. Very small cake.",'f'],
  ["Film the rescue","Nobody move, I’m getting my camera","HE SAID “NOBODY MOVE,” FORK!",0,-1,36,"14 million views. Fork came down to count them."],
  ["Tell him to yell louder","Yell the instructions, he’ll hear you","FORK! LEFT FOOT! …THE OTHER LEFT!",0,2,12,"He came down. So did three other crane operators, to be polite.",'f']]]]);
AP(3,[
 ["Thank you for this video, truly. I got so much love. And so many donations. Mostly donations. Would you like a smile?",[
  ["Ask where the donations go","That’s great! Where do the donations go?","To the cause. …The cause is very happy.",0,3,0,"He smiled longer than necessary. You noticed."],
  ["Thank him","Thank YOU, you’re kindness itself","That’s what my plaque says. I had it engraved.",0,0,20,"The plaque is marble. Very expensive marble.",'f'],
  ["Accept a little gift","A smile, and that’s it?","And a watch. Don’t ask.",60,-3,0,"You didn’t ask. It runs slow.",'f']]],
 ['',[
  ["Ask to see the orphanage","Could we film at the orphanage?","It’s… under construction. Since forever.",0,4,0,"In his photo, the orphanage has a hot tub. Odd, for a construction site."],
  ["Suggest a second fundraiser","Should we do another one, you and me?","You have a HUGE heart. And a bank account?",70,-7,0,"A lot of money went by. You’re not sure where.",'f'],
  ["Change the subject","What are you doing this weekend?","Pool party. I mean, PRAYER party.",0,0,12,"The slip made a nice little video."]]],
 ["Say, if someone asked you questions about me… you’d say I’m nice, right? Just curious. No reason. Lovely weather, huh?",[
  ["Say you’ll tell the truth","I’ll say what I know","Ha ha. Of course. …And what do you know, exactly?",0,5,0,"He never used an exclamation point again.",'e'],
  ["Reassure him","Obviously, you’re Mister Nice!","I knew I could count on you. Counting is important.",0,-3,18,"He dropped your name everywhere. That might come back around.",'f'],
  ["Ask what it’s worth","Nice how? For how much?","…You learn fast.",80,-8,0,"An envelope arrived. It smelled like chlorine.",'f']]]]);
AP(4,[
 ["WE BROKE THE COUNTER! I already have the next concept: we build a roller coaster. In your living room. I ordered the tracks. They’re being delivered to you.",[
  ["Say yes","I’ll move the couch!","I LOVE YOU. There’s 1,300 feet of track. Do you have a window?",-40,1,34,"It goes through the bathroom. The neighbor got a season pass.",'f'],
  ["Suggest a small version","What if we made it… small?","SMALL? …For hamsters? WAIT. FOR HAMSTERS.",0,2,14,"Four hamsters screamed with joy. Or fear. It’s the same thing, but small.",'f'],
  ["Resell the tracks","Not at my place, sorry","Keep the tracks, I’ve got more. I’ve always got more.",45,-2,0,"A town hall bought them off you. Nobody asked any questions.",'e']]],
 ['',[
  ["Ask who pays for all this","By the way, who pays for your concepts?","Me. With the next concept. Don’t do the math, I tried.",0,3,0,"You did the math anyway. You both stopped at line two.",'f'],
  ["Give him a challenge","Dare you: a video for €0","ZERO? But… what do I make the flames with?",0,1,26,"He filmed a chair. It’s his favorite video.",'f'],
  ["Sell him an idea","I’ve got an idea: a shark carousel","HOW MUCH? I’ll take it. And the sharks?",60,-4,0,"The sharks are foam. He’s disappointed, but he paid."]]],
 ["I’m broke. It all went into a pizza catapult. It’s magnificent. It doesn’t work. It’s the first time I don’t have a next idea.",[
  ["Come fix the catapult","On my way with a screwdriver","YOU HAVE A SCREWDRIVER? I thought those were a legend.",0,3,18,"A pepperoni flew 650 feet. A stranger caught it. With his mouth.",'f'],
  ["Lend him money","I’ll spot you enough to start over","I’ll pay you back with the next concept. It’s a GIANT refund.",-60,6,0,"You got a 10-foot check. It doesn’t fit in the bank.",'f'],
  ["Buy the catapult","I’ll buy it off you, cheap","…Okay. Take care of her. She likes basil.",50,-5,8,"You resold it to a pizzeria at war.",'e']]]]);
AP(5,[
 ["Hi there! Our video put me in a good mood for three days. A lady watched it in the hospital, she says thank you. Want me to read you her message?",[
  ["Reply to her together","Yes! Should we both write back?","She asked if your hair is real. I said “80%.”",0,5,0,"The lady is out of the hospital. She sent you both cookies.",'f'],
  ["Make a video about it","We should read this in a video","Shouldn’t we ask her first? …She says yes, if we show her cat.",0,1,22,"The cat stole the show. Literally: he left with the mic."],
  ["Talk numbers","Great. So how many views did we get?","…Lots. Have a nice day!",0,-3,12,"She used an exclamation point. A small one.",'e']]],
 ['',[
  ["Ask how she stays positive","You’re always in a good mood, how do you do it?","I’m not always. I post the good days. On the others, I drink my coffee cold.",0,4,0,"She called you on a bad day. It was a beautiful call.",'f'],
  ["Suggest a closet sale","Wanna sell our old clothes together?","OH YES. I have a coat that lied to me for four years.",50,1,0,"Everything sold. Even the jacket you were wearing.",'f'],
  ["Ask her to pose for Envy","A photo of us two, for Envy?","Coffee on the left, you on the right, and breathe.",0,0,8,"The coffee got more likes than you. It’s very photogenic.",'C']]],
 ["Today is a cold coffee day. My cat Biscuit has been missing since yesterday. I haven’t posted anything. You’re the first one I’m writing to.",[
  ["Go look for him","On my way. Which street do we take?","Bring the kibble. And your video voice, he likes it.",0,6,0,"He was asleep in your trash can. Yours. Since yesterday. Very happy.",'f'],
  ["Put out a call to your followers","I’m putting my whole community on it","300 people are looking for MY cat. I’m crying. The good kind.",0,3,24,"They found Biscuit, 11 other cats and a llama.",'f'],
  ["Tell her to make content out of it","Film your search, it’ll blow up","I think I’m just going to look for my cat.",0,-6,20,"She found him without you. She didn’t mention it.",'e']]]]);
AP(6,[
 ["GG. Nice video. (whispering, lost my voice) My team watched it during warm-up. We lost right after. Unrelated. Surely.",[
  ["Send him some honey","I’m sending you honey for your voice","You’re the first person to think of my voice. (he cried in silence, no choice)",-10,4,0,"He got three letters back: A, G and G.",'f'],
  ["Offer to coach","I’ll come fire up your team!","Ok. But you yell for me, I’ll mime.",0,0,24,"You yelled for 4 hours. Now neither of you has a voice.",'f'],
  ["Bet against his team","Next one, I’m betting against you","…I heard that. I lost my voice, not my ears.",50,-5,0,"You won your bet. He looked at you in silence.",'e']]],
 ['',[
  ["Ask when he sleeps","Do you ever sleep?","Between rounds. 40 seconds. I dream very fast.",0,3,0,"You made him promise 6 hours. He did 5. New record.",'f'],
  ["Ask for his best memory","Your greatest match?","A final we lost. The new kid said “same time next year?” We came back.",0,2,12,"You watched the final together. You knew the ending. You still believed.",'f'],
  ["Sell him a keyboard","I have a “champion” keyboard for sale","The enter key is missing.",35,-3,0,"He bought it anyway. He collects them."]]],
 ["My best player wants to leave. A team is offering him ten times more. I told him “go for it.” And I’ve been staring at his chair ever since. Say something.",[
  ["Reassure him","You did the right thing. That’s a good captain.","(12-second voice message. You can’t hear a thing. It was a thank you.)",0,5,0,"The player came back three days later. “Nobody whispers over there.”",'f'],
  ["Host a farewell live","Let’s throw him a party, live","YES. With tears and pizza.",0,2,28,"He left, he cried, he came back for his charger. He stayed.",'f'],
  ["Take the open spot","What if I played instead of him?","…Have you ever touched a controller?",0,-2,20,"0 wins, 9 losses, one sprained wrist. The crowd loved it."]]]]);
AP(7,[
 ["WELL, CHAMP! Our video got more views than I’ve got abs! And I’ve got a LOT! Are you sore?",[
  ["Admit it: yes, everywhere","I can’t lift my arms anymore","THAT’S YOUR BODY SAYING THANK YOU! Lift your pinky. There. WORKOUT COMPLETE.",0,2,0,"He brought you soup. Running. There was a little left.",'f'],
  ["Lie","Not at all! Same again tomorrow?","NOW YOU’RE TALKING. 5 A.M. BRING A TIRE.",0,-1,26,"You came. You brought the tire. You left inside it."],
  ["Sell your workout plan","I’m selling “My Month with John Biceps”","YOU’RE SELLING MY SQUATS? …THEY BELONG TO EVERYONE. BUT STILL.",60,-5,0,"The plan is mostly photos of chairs.",'e']]],
 ['',[
  ["Ask if he ever rests","When do you stop?","On Sundays I knit. It’s cardio for the fingers.",0,4,0,"He knitted you a headband. It’s enormous. It’s very soft.",'f'],
  ["Challenge him to stay still","Challenge: 10 minutes without moving","WITHOUT… MOVING? (he’s already sweating)",0,1,28,"He lasted 4 minutes. He called it “the worst workout of my life.”",'f'],
  ["Ask if he has a brand to plug","Is your protein brand looking for anyone?","ALWAYS! It tastes like chalk and VICTORY.",55,-3,0,"Mostly chalk."]]],
 ["I’m gonna tell you something, but don’t repeat it. I hurt my knee. The doctor says six weeks, NO SPORTS. I don’t know who I am without sports.",[
  ["Spend time with him","I’m coming over. We’re knitting.","…You’d come? To KNIT? BRING YOUR NEEDLES, CHAMP.",0,6,0,"Six weeks, eleven scarves. He says they were good weeks.",'f'],
  ["Suggest he coach sitting down","Coach people from your couch","SITTING SPORTS. FOR PEOPLE WHO CAN’T GET UP. THAT’S BEAUTIFUL.",0,3,26,"Thousands of people got into it. Including your mom.",'f'],
  ["Announce it to everyone","The whole internet will support you, I’m posting it!","I said not to repeat it.",0,-8,30,"He got 80,000 messages. He turned off his phone.",'e']]]]);
AP(8,[
 ["Our video, recapped: two people, one idea, zero plan. Useful runtime: 14 seconds. I say that with affection. 90 seconds of affection.",[
  ["Ask for a real opinion","And in more than 90 seconds, what do you think?","…Nobody’s ever let me run over. Sit down.",0,4,0,"He talked for 3 hours. It was fascinating. He cried at “in conclusion.”",'f'],
  ["Ask for a flattering recap","Could you give us a nice recap on your news show?","“They exist, and that’s fine.” There. That’s the best I can do.",0,-1,26,"4 million people know you exist, and that it’s fine."],
  ["Recap his life in return","You: a tie, a stopwatch, no pants","…You CAN’T see the pants. We agreed not to discuss it.",0,-3,20,"Now everyone’s asking to see the pants.",'e']]],
 ['',[
  ["Ask what he chooses to leave out","Is there any news you keep to yourself?","One a day. A good one. I send it to my grandma.",0,4,0,"He added you to the list. Today: a duck crossed a freeway. Alive.",'f'],
  ["Give him a scoop","I’ve got news for you: I’m working on something big","“Something big.” Source: himself. Reliability: low. Publishing.",0,-2,24,"Everyone is waiting for “something big.” Now you are too."],
  ["Buy a good spot","How much to open your news show?","The news is not for sale. The weather, however…",-35,0,34,"You appeared on the map, between a rain shower and Cleveland."]]],
 ["I made a mistake. I recapped too fast, and I accused someone who was innocent. A baker. I can correct it in 2 seconds, at the end. Or do it right.",[
  ["Tell him to do it right","Take the whole show. He deserves it.","90 seconds, nothing but apologies. I didn’t look at the stopwatch.",0,6,0,"The baker gave him a loaf of bread. He ate it off the air.",'f'],
  ["Go to the bakery with him","Let’s go together, and film it","He served us two croissants and a lecture.",0,3,24,"The lecture lasted 40 minutes. Nobody recapped it.",'f'],
  ["Tell him everyone will forget","Let it go, it’s forgotten by tomorrow","That’s exactly what scares me.",0,-6,12,"The baker did not forget.",'e']]]]);
AP(9,[
 ["HUGE, that video! Pif says it’s better than usual. Giggles says it’s the same. ONE of them is lying. Guess!",[
  ["Accuse Pif","Pif is lying!","YES! He even lies when he sneezes!",0,1,18,"Pif sulked. Giggles sulked in solidarity.",'f'],
  ["Accuse Giggles","It’s Giggles","WRONG! Penalty: say “good evening” to everyone this morning.",0,0,22,"The baker answered “good night.”"],
  ["Refuse to play","I don’t have time right now","Oh. …No time. Which one of us said the wrong thing?",0,-3,0,"They spent the evening trying to work out which one.",'e']]],
 ['',[
  ["Ask how they met","Where did you two meet?","At school. He lied to me. I laughed. We never stopped.",0,4,0,"It was true. You checked. Three times.",'f'],
  ["Lie to them for a change","I quit making videos yesterday","WHAT?! …NO. …YES? GIGGLES, THIS ONE’S GOOD.",0,-1,26,"They believed you for eleven minutes. You have a “Liar of the Year” plaque.",'f'],
  ["Sell them a story","I have a golden story. €50.","Deal! Is it true?",45,-3,0,"It was fake. They’re thrilled: they were looking for the lie."]]],
 ["It’s Giggles, by myself. Pif hasn’t answered in two days. We had a fight, a real one. Nobody believes me, they think it’s a bit.",[
  ["Believe him","I believe you. Tell me.","…Thanks. It’s dumb. I said his joke was average.",0,5,0,"You put them in the same room. Pif said: “it WAS average.” End of the war.",'f'],
  ["Text Pif","I’m texting Pif, hang on","Tell him… tell him a nice lie.",0,3,16,"You told Pif that Giggles was crying. It was true. He showed up in his slippers.",'f'],
  ["Yell “That’s the lie!”","HA! That’s the lie!","…No.",0,-7,22,"The audience laughed. Giggles hung up. They made up without you.",'e']]]]);
AP(10,[
 ["Dude. The video. I moved TWICE in it. My mom called, she thought I was sick.",[
  ["Congratulate him","You were incredible. Especially the second time.","I got up for water. It was personal.",0,3,0,"He printed your message. He put it within arm’s reach. Couch reach.",'f'],
  ["Edit a “sports” version","I’m making an edit of your best moves","So that’s what, 4 seconds long?",0,0,28,"3 seconds. 40 million views."],
  ["Send him a fatigue bill","I made you move, that’s worth some cash","Take it. The wallet’s far away, but take it.",60,-4,0,"You took it. He didn’t count. He has never counted.",'e']]],
 ['',[
  ["Ask why he never goes out","Don’t you ever feel like going out?","Outside, people yell my name. Inside, I yell people’s names. I like that better.",0,4,0,"You came over to watch a movie. You both fell asleep during the credits. The opening ones.",'f'],
  ["Suggest a walk on camera","What if we took a walk? 300 feet.","THREE HUNDRED? …I’m calling a friend to walk with me. Oh, that’s you.",0,1,30,"200 feet. The crowd clapped at every step.",'f'],
  ["Rent a spot on his couch","I’ll rent the spot next to you","It’s not for rent. But your money’s weird, so ok.",-30,0,34,"An hour on screen, next to him. You just ate chips."]]],
 ["Dude, serious stuff. I changed couches. The new one’s better. And I can’t sleep anymore. I did everything on the old one: my first video, my first million, my best naps.",[
  ["Find the old couch","Where is it? Let’s go get it.","At the dump. You’d go? FOR A COUCH?",-25,6,0,"You carried it together. He got up for it. Nobody filmed it.",'f'],
  ["Put out a missing couch alert","Nationwide missing couch alert","Say it has a stain shaped like Belgium.",0,2,34,"11,000 couches reported. Only one with Belgium.",'f'],
  ["Sell him one “just like it”","I’ve got one just like it for sale","The stain is marker, dude.",70,-6,0,"He kept it anyway. He said “it’s the thought that counts.” You felt ashamed.",'e']]]]);
AP(11,[
 ["Our video is out! Thank you infinitely. Truly. I had a basket of oranges delivered to you. And a letter. And a letter to explain the letter.",[
  ["Thank him in writing","I’m writing you a letter too","Oh. A LETTER. I’ll have to thank you for your letter.",0,4,0,"You’re at 14 letters. Nobody dares to stop.",'f'],
  ["Post the oranges","I’m posting your basket, thank you!","Excellent idea. Put the clementine in front, she’s shy.",0,0,30,"The oranges have an account. It’s verified."],
  ["Ask when you’ll do it again","When do we do another one?","With immense joy, I’m going to say no. For now. Thank you.",0,1,8,"No “no” has ever made you this happy."]]],
 ['',[
  ["Ask how he stays polite","How do you stay so polite?","I get angry once a year. Alone. In a forest. It’s scheduled for April.",0,4,0,"He sent you a postcard from the forest. One tree looked shaken.",'f'],
  ["Ask for advice","One piece of advice for becoming number 1?","Keep a friend who knew you before. And text them back.",0,3,18,"You called Enzo. He screamed for two minutes.",'f'],
  ["Ask how much he makes","How much do you make, exactly?","What a direct question! I admire it. I will not answer. Here, have an apple.",30,-3,0,"The apple was solid gold. You didn’t dare give it back."]]],
 ["May I be frank? Politely frank? I’m tired. Being first means everyone is behind you, and nobody’s beside you. Would you like to take my place someday?",[
  ["Tell him to rest","Take a vacation. We’ll wait for you.","…You’ll wait for me? Nobody has ever said that to me.",0,6,0,"He left for ten days. He came back tanned and late. A first.",'f'],
  ["Accept the duel","I’ll take your place. Fair and square.","THANK YOU. Finally, someone. May the best one win, and the other bring the juice.",0,2,34,"The duel is announced. You shook hands for six minutes.",'f'],
  ["Make it a headline","“NO. 1 IS TIRED,” may I?","You may. I resent you. Politely.",0,-7,40,"The whole internet got worried. He sent you a lemon.",'e']]]]);
AP(13,[
 ["It’s us. Enzo says the video is amazing. Lolo says it’s amazing too, but with a Lolo face. We saved you a banana.",[
  ["Say you’re proud of them","I’m proud of you guys. Really.","Wait, Enzo went to the other room. He says he’s got something in his eye. A banana.",0,5,0,"He renamed the video “with my cousin.”",'f'],
  ["Ask for half the banana","Half the banana, and we’re even","HALF?! Lolo, get the contract.",0,0,26,"Negotiation on camera: 2 hours. You got 40% of the banana."],
  ["Ask for a cut of the money","What about my cut?","…He sounds like Agent Genhar. He’s turning. Lolo, the garlic!",60,-5,0,"They paid you in 2-cent coins. All of them.",'e']]],
 ['',[
  ["Check in on Enzo","Enzo, are you okay? For real?","Yeah! …Sometimes it’s scary, all these people. But Lolo snores, it’s comforting.",0,5,0,"He came by on Sunday. He ate the gratin. All of the gratin.",'f'],
  ["Check in on Lolo","And Lolo, is he okay?","THAT’S THE FIRST TIME ANYONE’S ASKED. HE’S OKAY. HE’S CRYING.",0,3,14,"Lolo gave you his best pen. It doesn’t work. It’s the thought that counts.",'f'],
  ["Give them a challenge","Challenge: a whole video without yelling","Easy. (you can hear them yelling from the street)",0,0,28,"They lasted 9 seconds. Between the two of them. Taking turns."]]],
 ["We found your very first video. The one with the lamp. And you can hear someone laughing in the back. It’s me. It’s Enzo. I was already there.",[
  ["Repost it together","Should we repost it, the three of us?","With a title: “WE USED TO SUCK.” Lolo says “we.” He wasn’t even there.",0,2,38,"The lamp got famous. Mom wants it back.",'f'],
  ["Keep it for yourselves","Let’s keep this one for us","…Yeah. This one’s ours.",0,6,0,"You watched it eleven times. It’s really very bad.",'f'],
  ["Sell it to a TV channel","A TV channel would pay big for it","Are you serious? …No but are you serious?",80,-9,0,"It aired between two ads. Enzo didn’t watch.",'e']]]]);
AP(14,[
 ["54 hours live, and I still saw our video. When I woke up. I think it was a dream. We were wearing capes, right?",[
  ["Say yes","Yes, capes. Magnificent ones.","I KNEW IT. I’m keeping mine. It’s a bedsheet. It’s my cape.",0,1,18,"He went grocery shopping in the bedsheet. With dignity."],
  ["Tell him to go to bed","Captain, bedtime. That’s an order.","Nobody gives orders to Capt… (he fell asleep)",0,4,0,"He slept for 19 hours. He thanked you by snoring.",'f'],
  ["Offer him a drink","A sponsor sells a drink that wakes you up","Does it wake the dead? Because right now…",45,-4,0,"He now sees notifications before they arrive.",'e']]],
 ['',[
  ["Ask why he does all this","Why do you do it all for charity?","One day, strangers paid for my train home to see my mom. I’m paying it back.",0,4,0,"You paid for a train too. You didn’t tell anyone. Except him.",'f'],
  ["Donate to his next fundraiser","Put me on your next list","A square with your name on it! Next to “Grandma from Boise, €5.” It’s the best square.",-40,7,0,"Grandma from Boise wrote to you. She wants to feed you.",'f'],
  ["Suggest a live challenge","What if you shaved your head for 1 million?","For 1 million? I’d do it for €100.",0,1,28,"He did it for €60. He’s cold. The cape is now a hat."]]],
 ["They offered me an ad during the charity live. Lots of money. For the cause. But it’s Uncle Jackpot Casino. What would you do?",[
  ["Say no with him","Not them. We’ll find another way.","There. That’s what I wanted to hear. How do we find it?",0,6,0,"You sold 9,000 pancakes. You still smell like pancake.",'f'],
  ["Find another brand","I’ll find a cleaner replacement","Honest Soap? That’s… very clean, indeed.",0,4,20,"The soap saved everything. The people were clean too.",'f'],
  ["Take the money","Money doesn’t smell","It does. It smells like casino carpet.",70,-8,0,"The cause got its money. The chat got suspicious.",'e']]]]);
AP(15,[
 ["BRO, the video! We jumped off a bridge singing and I ALREADY forgot! Right now I’m off to cross a lake on a cow. Wanna hear about it?",[
  ["Ask how the cow is doing","Is the cow okay with this?","Her name’s Sylvie. She’s more motivated than I am.",0,3,0,"Sylvie finished first. Fork is still asleep on the shore.",'f'],
  ["Ask for footage","Send me footage, I’ll post it!","Here! Sorry, it’s mostly my thumb and Sylvie.",0,0,26,"The thumb has a fan page. So does Sylvie. Hers is bigger."],
  ["Bet on him failing","€20 says you fall in halfway","DEAL! …Lakes are cold.",35,-3,0,"He fell in. Sylvie went to get him. You won €20 and zero glory.",'e']]],
 ['',[
  ["Ask what scares him","Is there anything that scares you?","Tuesdays. When there’s nothing planned.",0,4,0,"You called him on Tuesday. You folded laundry together. He said: “intense.”",'f'],
  ["Give him a really dumb challenge","Challenge: one normal day","NORMAL? …Hang on, I need to train first.",0,1,30,"He made it to 11 AM. Then he climbed the bakery.",'f'],
  ["Sell him insurance","Got insurance? I sell some","Does it cover “cow”?",50,-4,0,"It does not cover “cow.” He signed anyway."]]],
 ["Dude, I’m at the top of the thing. The summit I spent two years training for. I thought I’d be happy. It’s really beautiful. It’s really high. And nobody’s here.",[
  ["Stay on the phone","Tell me what you see","A cloud that looks like your head. With better hair.",0,6,0,"A four-hour call, on 8% battery. He talked the whole way down.",'f'],
  ["Bring your followers up there with him","Don’t move, there’s 200,000 of us with you on live","TWO HUNDRED… HIII! THERE’S AN ECHO! ARE YOU GUYS THE ECHO?",0,3,38,"200,000 people yelled out their windows. He swears he heard it.",'f'],
  ["Ask if he put up the sponsor’s logo","Did you remember to plant the sponsor’s flag?","…Yeah. It’s here. It’s flapping nicely.",75,-7,0,"The sponsor is thrilled. Fork hung up and took in the view alone.",'e']]]]);
AP(16,[
 ["MWAHAHA. Our masterpiece is online. The doctor is pleased. The doctor also played the neighbor, the dog and the door. Who was your favorite?",[
  ["The door","The door. A devastating performance.","Finally, someone who GETS IT. I creaked from the diaphragm.",0,3,0,"He sent you the door. Autographed. On both sides.",'f'],
  ["The dog","The dog, no contest","WOOF. He thanks you. He has an agent now, careful.",0,0,28,"The dog got three movie offers. The doctor is jealous."],
  ["Your own role","Me. I was the best one.","Ha. HA. MWAHAHAHA. …Oh, you were serious.",0,-3,16,"He gave you a mustache in the edit.",'e']]],
 ['',[
  ["Ask who he is without the costume","And without the costumes, who are you?","A guy who really likes costumes. That’s already a lot, isn’t it?",0,5,0,"You had tea. He played the teapot, but quietly.",'f'],
  ["Ask for a part","Can I play a villain?","You have the face of an accountant. That’s WORSE. You’re hired.",0,1,30,"“THE SHADOW ACCOUNTANT”: you terrify people who did nothing wrong.",'f'],
  ["Rent his costumes","Do you rent out your capes?","A cape must be EARNED. But fine. €40.",-25,0,32,"You filmed in a cape for a week. Your views are flying."]]],
 ["They want me to drop the characters. “Be yourself, it’s more modern.” I tried this morning. I said hello. Nobody laughed. Am I a has-been?",[
  ["Defend the characters","Stay a doctor. The world has enough normal people.","…MWAHAHA. (that was a small one. the big one’s coming.)",0,6,0,"He came back with eleven new characters. One is you. It’s a great likeness.",'f'],
  ["Shoot a video with no costume","Let’s do one with no costume. Just one.","No net. No mustache. I’m scared. LET’S GO.",0,3,38,"He talked about his first show ever, in a garage. Nobody moved.",'f'],
  ["Tell him to sell his name","Sell the “Doctor W” brand and go lie down","Sell the doctor? Then who’d play the door?",90,-8,0,"A theme park signed. There, the door is played by an actual door.",'e']]]]);
AP(17,[
 ["AMAZING video! I gave the cameraman a house, the intern an island and the island a pony! I’ve got 11 million left. WHAT DO YOU WANT?",[
  ["Nothing at all","Nothing, keep your money!","NOTHING?! Nobody has EVER said that. Is this a CHALLENGE?",0,6,0,"He gave you “nothing,” in a 13-foot box. It’s a gorgeous box.",'f'],
  ["Send it to actual people","Give it to the people who write to you","I’M REPLYING TO EVERYONE. IN CASH.",0,4,20,"400 rents paid. And one more pony, he slipped.",'f'],
  ["The briefcase","That briefcase, right behind you","THE BRIEFCASE! CATCH! …Ouch. Sorry.",110,-3,0,"A suitcase to the face. A full one. You signed your own cast."]]],
 ['',[
  ["Ask what people give him","What about you, what do people give you?","…Me? Letters. Mostly letters asking for stuff.",0,5,0,"You sent him a pair of socks. He wears them in every video.",'f'],
  ["Give him a €1 challenge","Dare you: one video on a €1 budget","ONE EURO? One MILLION euro?",0,1,34,"He bought a piece of gum. 90 million views. The gum has aged.",'f'],
  ["Ask him for an advance","Could you spot me some cash?","OF COURSE! Jump in the Jell-O pool first!",85,-4,0,"You jumped. It was “pineapple.” So are you, still.",'e']]],
 ["Hey, if I ran out of money tomorrow, like all of it, would people still watch? This one’s not for a video.",[
  ["Answer honestly","I would. I think you’re funny, too.","TOO? …He said I was funny. STOP THE CONFETTI, HE SAID IT.",0,6,0,"He kept the message. He framed it. The frame cost €2.",'f'],
  ["Put it to the test","Let’s test it: one video, zero cents","No confetti? No pony? …Let’s do it. My hands are shaking.",0,3,42,"Two people talking on a bench. New record. He cried, free of charge.",'f'],
  ["Tell him never to stop","Then whatever you do, don’t stop paying","…Okay. Here, have a briefcase.",120,-9,0,"The briefcase was heavy. So was his walk home.",'e']]]]);
/* après les trois chapitres : des petits mots, plus courts */
CR.forEach((c,i)=>{if(i===12||i===18)return;const G1=[["Thank him","Thanks for everything, that was great","Anytime. Well, not tomorrow.",0,2,0,"A nice little message. It’s free, and people notice.",'f'],["Share the bloopers","I’m posting the bloopers, brace yourself","Not the one where I fall! …Okay, the one where I fall.",0,-1,22,"Obviously it’s the one where someone falls."],["Talk money","So how do we split the money?","Fifty-fifty, and you pay for the pizza.",35,-2,0,"There were eleven pizzas."]];
 AP(i,[]);const[k,x,o,say]=DISC('ap'+i+'g',["Another hit! We’re actually getting good at this. It’s worrying.","Video’s up! People already want a sequel. What do we tell them?","I read the comments. They think we’re related.","Okay. Let’s be honest: that was our best one. Until the next one.",''],G1);PS(k,i,x,o,say,(m,g)=>{m.fx=m.fx.replace("Friendship +","+ friendship");if(!g)S.am[i]=(S.am[i]||0)+1})});
/* la vidéo sort : la discussion arrive quelques secondes après */
function apres(i,t){const j=S.chap[i]||0,k=MK['ap'+i+'n'+j]?'ap'+i+'n'+j:'ap'+i+'g';if(!MK[k]||i===3&&S.pr.fall||S.msgs.some(m=>/^ap\d/.test(m.k)&&MK[m.k].cr===i&&m.a==null))return;if(k.at(-1)==='g'&&Math.random()<.4)return;S.chap[i]=j+1;S.apq.push({k,v:String(t||'').slice(0,90),at:now()+5e3})}
function apTick(n){if(!S.apq.length||S.crisis||R.live||R.anim||S.apq[0].at>n)return;const q=S.apq.shift();push({k:q.k,v:q.v,x:q.k.at(-1)==='g'?freshI(q.k+'x',MK[q.k].x):0,o:shuffle([[0,0],[1,0],[2,0]])})}
/* ce qui s'affiche au-dessus du premier message */
const preM=m=>/^ap\d/.test(m.k)?`<p class="ctx">${m.v?'« '+esc(m.v)+"” just came out.":"Your video together just came out."}${MK[m.k].x[m.x]?'':" You text first."}</p>`:vKeys.has(m.k)?`<div class="bub">${vPre(m)}</div>`:'';
const T0M="Your video together is out. Gonna text them?";
