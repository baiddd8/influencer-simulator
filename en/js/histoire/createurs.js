/* ========== LES CRÉATEURS : caractères, vidéos, messages ========== */
[["This video game stole my childhood","The controller that only works on Tuesdays","I reread the manual while screaming","Pixel or mold?"],
["Who REALLY deleted this video?","4 hours on an account with 3 followers","He was replying to his own comments","I found the lookalike"],
["HELLO GORGEOUS PEOPLE!!! (recommended volume: 2)","I said hi to an entire train station","Trying to whisper for 24 hours (failed at 9:01 AM)","Fork took me to a volcano. I brought a sweater."],
["I’m giving it all away (donation link below)","Thank you. Just thank you.","One hug, €1","Tour of the charity’s headquarters (the pool)"],
["24 hours in a pool of melted cheese","I rented a country (small)","The €80,000 slide","We rebuilt my house out of chips"],
["Today’s look: confidence","10 reasons to smile on a Monday","I turned my rain into an accessory","Tidy up and glow up"],
["Now recruiting: one fast lefty","Lost the final, won the party","300 clicks per minute, 0 friends","The jersey ships without sleeves"],
["I carry my car instead of driving it","Squats on a plane","My breakfast: 40 eggs and one regret","I worked out with a tractor"],
["The news in 90 seconds, breathing included","5 stories, 4 bad","We explain what we didn’t understand","The debate lasts longer than the law"],
["3 stories, 1 lie, 0 shame","Loser tattoos their zip code","We swap moms for 24 hours","Dare: say “honk” in court"],
["Bro, I’m reacting to my own reaction","9-hour live, I said two sentences","I found a button in the settings","Pasta. Again."],
["WHO’S THE REAL ONE? (with 40 mailmen)","The movie we shouldn’t have watched","We sing off-key with an orchestra","I aged 10 years in one video"],
['…','.','(silence)',"Shell: The Movie"],null,
["54-hour live for a good cause","I haven’t slept, neither have you","The counter goes up, my eyelids go down","We hit the “mohawk” milestone"],
["I cross the Atlantic in a pedal boat","The Eiffel Tower, backwards","Crawling around the beltway: day 12","I lived in a roundabout for a month"],
["I play all 12 roles, especially the villains","He always ordered the same pizza","The voice actor quit","La mamma vs. pineapple"],
["Last one to let go of the cheese wins a town","I gave a pigeon a plane","€1 vs €1,000,000: The Sock","I buried some cash, start digging"],
["A video. There.","I was in the neighborhood","See you in three years","I had an idea in 2016"]].forEach((x,i)=>{if(x)CRV[i]=x});
/* ---------- règles d'invitation : ouvert = invitable même s'il est plus connu, p = chance d'accepter, x = gain, l = ses refus ---------- */
const CP={
 11:{ouvert:1,no:1,l:["Great idea! Really. But no. But really great.","Your message touched me. I’ll be saying no with a smile.","I love what you do. From afar. Keep going.","I’m fully booked until you retire. Kisses."]},
 18:{no:1,l:["I’m retired. Try again in three years.","I have an idea. It’s been ripening since 2016.","A video? Now? With my hands?"]},
 15:{ouvert:1,p:.5,x:2,cd:3e5,l:["Can’t. I’m crossing the Atlantic in a pedal boat.","I’m climbing the Eiffel Tower backwards right now. Floor 1.","Impossible, I’m crawling around the Paris beltway. I’ve got the right of way.","I live in a roundabout until next month. Come by and honk.","I’m riding down Mont Blanc on an office chair. Pray for me.","I’m eating a stepladder. One step at a time.","I’m balancing on a cactus. Day 4."]},
 10:{p:.65,x:1.4,l:["Bro, I can’t be bothered. Nothing personal. It’s a general thing.","Tomorrow. Not tomorrow tomorrow. A tomorrow.","I was just about to lie down."]},
 7:{x:1.5},2:{ouvert:1,x:1.2}};
/* sorties de vidéo : ce que chacun laisse derrière lui */
const AFT={15:()=>{S.mood.L=now()+18e4;notify('@fourchette',"Fork wore you out","Huge video, but you can’t feel your legs: growth slowed for 3 min.",'gh')},
 7:()=>{S.mood.L=now()+18e4;const v=fee(45);earn(v);notify('@biceps',"The whole team is sore","The protein brand pays +"+eur(v)+". Growth slowed for 3 min.",'gh')},
 5:()=>{if(open_('en'))cote(12);karma(2,"Video with Lola Positive")}};
/* nouveaux effets affichés sur les choix */
Object.assign(EXT,{Z:['pos',"Followers ++++"],B:['neg',"SkipAd locked for 4 min"],J:['pos',"nonstop money"],X:['neg',"shuts the door on their rival"],C:['pos',"Envy clout +"],W:['pos',"clears your skeletons"],V:['pos',"Shack will pay more"],Y:['neg',"Shack will pay less"],a:['pos',"video that pays a ton"],b:['pos',"video packed with followers"],c:['pos',"a bit of both"],g:['neg',"shoot within 15 min"],h:['neg',"Goldfish banned for 3 min"],H:['neg',"Goldfish banned for 6 min"],q:['pos',"fuller lives"],t:['pos',"your videos earn for longer"]});
/* ce que chaque réponse déclenche : (message, numéro du choix, argent reçu, réponse) */
const HK={};
const PS=(k,i,x,o,say,f)=>{ST(k,CR[i].n,CR[i].h,x,o,say);MK[k].cr=i;if(f)HK[k]=f};
/* Presse-Agrume : le patron. On ne l'invite pas, il invite. */
PS('paA',11,["Hey {n}! I’m shooting a thing with 40 mailmen and one fake. I’m one person short. You in?","I’ve got a three-day video, a bus and zero script. I thought of you.","We’re playing hide-and-seek in an airport. The airport doesn’t know. You in?"],
 [["Accept the shoot",0,0,0,"Four minutes of shooting. He’s in your edits now.",undefined,'ZB'],["Pitch him your own idea",0,3,20,"He listened to the end. He even took notes. On a napkin."],["Say no, you’re swamped",0,-1,0,"Turning down the boss? Brands find that very classy.",undefined,'P']],
 [["On my way. What should I bring?","One sweater, one water bottle and no ego. It pays zero, just so you know."],["What if we did my idea instead?","Not bad! I’m keeping it. I mean, I’m keeping it for you."],["Can’t, I’ve got too much work","Respect. Nobody’s told me no since 2014."]],
 (m,g)=>{if(!g)S.shoot={h:S.home,e:now()+24e4,f:Math.max(fans()*.07,rateAll(0)*160),k:'pa'}});
/* Frérot Tranquille : 30 millions d'abonnés, jamais touché au bouton */
PS('ftA',10,["Dude. Dumb question. Does SkipAd actually make money?","Bro, there are people getting PAID on SkipAd? Like for real?"],
 [["Ask him why",0,0,0,''],["Tell him no",0,-5,12,"He thanked you. That’s the worst part."],["Send him a 9-minute voice note",0,2,-.3,"He played it at double speed. He missed all of it."]],
 [["Uh, yeah. Why?",''],["Nah. We all do it for fun.","Ah ok, that’s what I figured. Thanks man, you’re a real one."],["(9 min 12 voice note)","I paused it to eat. You were saying?"]],
 (m,g)=>{if(m.nd?.length>1&&/button|film/i.test(m.log.at(-1).me)){S.pr.ft=1;S.cf[10]=CR[10].f*1.35}else if(g===1||m.nd?.length>1){S.pr.fl=1;S.lt.ftD=now()}});
DEEP.ftA={0:{r:"Because I have 30 million followers and I’ve been eating plain pasta for four years.",o:[
 ["Tell him about monetization","Did you press “Turn on monetization”?",{r:"What’s “turn on”?",o:[["Show him the button","It’s the big yellow button. Press it.",[0,8,0],"DUDE. DUDE. DUDE. It’s going CHA-CHING and it won’t stop.","He bought his building. By accident, he wanted a sandwich."],["Film the big discovery","Don’t move, I’m coming to film this",[0,1,60],"Sure but which pants do I wear","“HE DISCOVERS MONEY LIVE”: 11 million views."],["Change the subject","Never mind. So, what’s for dinner?",[0,-4,0,'P'],"Pasta. I told you, man.","Brands save their money for you. He saves his pasta."]]}],
 ["Lend him €20","Here’s €20, go buy some sauce",[-4,4,0],"You’re a brother. I’ll pay you back in followers.","He bought a sauce. A very good sauce."],
 ["Turn it into a video","Can I talk about this on my channel?",[0,-3,40],"Go for it, I always forget to post","The entire Internet sent him pasta."]]}};
PS('ftB',10,["Dude. I got the transfer. I thought it was my phone number. What do you want as a present?"],
 [["A little money",160,0,0,"He sent it three times. And now he defends you in a crisis: 20% fewer losses."],["A video together",0,1,60,"Golden pasta, live. And now he defends you in a crisis: 20% fewer losses."],["Nothing, it’s on me",0,9,0,"He cried, then he fell asleep. Now he defends you in a crisis: 20% fewer losses."]],
 [["A small cut, if that’s cool","A CUT? Take it, my pockets aren’t big enough."],["Let’s shoot something, you and me","Yes. Sitting down. I must insist on sitting down."],["Nothing at all, enjoy it","You’re too pure. I’m naming my son after you."]],()=>{S.pr.fb=1});
/* Docteur W : l'ancien, imperturbable, et un peu de sauce tomate */
PS('dwA',16,["Ma che bella channel! Doctor W speaking. Do you know my mamma’s frozen pizza?","Ascolta. I have a pizza, a mustache and some free time. Shall we have fun?"],
 [["Taste it on camera",45,0,-.5,"You said “mamma mia” 14 times. It was in the contract."],["Suggest a pineapple version",0,-5,50,"Mamma saw the video. He can’t go home anymore."],["Ask him for advice",0,4,0,"“Never watch the counter. Watch the oven.”"]],
 [["Send the pizza, I’ll get the camera","Bravissimo! Let it thaw, it too has its own rhythm."],["What about pineapple?",'…','' ],["How do you stay so calm?","I don’t rise, I don’t fall. Unlike good dough."]]);
/* Capitaine Zéro */
PS('czA',14,["Captain Zero here. My live ends in 2 minutes and I have 40,000 people to drop off somewhere. Your place?","My crowd is warm, my chair is tired. Should I send everyone over?"],
 [["Take in his whole crowd",0,0,0,"They all showed up at once. They commented on everything, even the lamp.",undefined,'q'],["Do a live together",0,4,24,"Six hours straight. You ended up talking about cheese.",undefined,'L'],["Tell him to keep them",0,2,-.2,"He booted up a game from 2009. Everyone was thrilled.",undefined,'P']],
 [["Send them! I’m tidying up fast.","Doors are open. They’re nice, but there are A LOT of them."],["Stay, let’s do it together","Fine. Five minutes. (he stayed until morning)"],["Keep them, they’re happy at your place","That’s sweet. I’ll tell them."]],
 (m,g)=>{if(!g){const v=Math.max(60,fans()*.015);gain('ba',v);S.liveCd=0;S.liveLog=[]}});
/* Monsieur Sympa : trop beau pour être vrai */
PS('msA',3,["Hi {n}! I’m making a big video for the orphans. You in? It pays really well. The orphans, I mean.","Hello you! New fundraiser, new smile. Your face next to mine would do the world some good.","I’m throwing a gala. Free entry, free champagne, a check for you. All thanks to donations!"],
 [["Shoot with him",90,0,30,"He smiled for 6 hours. Without blinking."],["Ask where the money goes",0,4,-.3,"“Into some lovely hot water, with bubbles.” Then he changed the subject."],["Kindly refuse",0,1,0,"He sent you a heart. Then an invoice for the heart.",undefined,'P']],
 [["Gladly, it’s for a good cause","You’re an angel. Sign here. And here. Don’t read there."],["Where does the money go, exactly?","Haha! You’re funny. So funny! Kisses."],["That’s kind, but not this time","No worries! I’m writing down your name. No reason."]],
 (m,g)=>{if(!g)S.pr.ms=(S.pr.ms||0)+1});
/* Léo Résume : il parle de ce que TU viens de faire */
PS('lrA',8,["Hello {n}, Leo Recaps. We’re covering your crisis in 90 seconds of video. How long is your side?","Hello {n}, Leo Recaps. Congrats on your new award. Any reaction, while seated?","Hello {n}, Leo Recaps. Someone close to you is accusing you. We publish in an hour. Any reply?"],
 [["Calmly give your side",0,6,-.4,"90 seconds, 3 sources, 0 screaming. Everyone found it restful."],["Cry on camera",0,-5,55,"The clip lasts 4 seconds. It’s everywhere."],["Decline to comment",0,0,0,"“Their team did not respond to our request.” It’s a hoodie now.",undefined,'P']],
 [["I’ll answer everything, in order","Perfect. Breathe, we’re rolling."],["(sniffs) It’s… so hard…","We’re keeping it. The mic has water damage, but we’re keeping it."],["No comment","Noted. It’s the headline, actually."]],()=>{S.news=0});
/* Mister Billet : le défi */
PS('mbA',17,["HELLO {n}! A suitcase of cash if you DON’T touch Goldfish for 3 minutes. Start the clock?","I have too much money and you have too many thumbs. No Goldfish for 3 minutes and the suitcase is yours."],
 [["Take the challenge",0,0,0,"The clock is ticking. Tap Goldfish and the suitcase leaves.",undefined,'h'],["Double it: 6 minutes, 2 suitcases",0,0,0,"Six minutes. Your thumbs are already shaking.",undefined,'H'],["Say no, you have your dignity",0,5,0,"He gave the suitcase to a pigeon. The pigeon has 2 million followers."]],
 [["Easy. Start the clock.","LET’S GO! 40 cameras are on you. Don’t look at Goldfish."],["Double the prize, double the time","OH! Love it. We’re adding fireworks and a lawyer."],["Keep your suitcase, I’m keeping my thumbs","Respect. I’ll throw it in the ocean for the video."]],
 (m,g)=>{if(g<2)S.defi={e:now()+(g?36e4:18e4),v:g?520:220}});
/* Pif et Rigolo : trois anecdotes, une fausse (toujours écrite en premier ici, mélangée à l'écran) */
[["We tell you three stories. ONE is fake. Get it wrong and you pay a forfeit. Which one’s fake?","Pif won a seagull screaming contest","Giggles had dinner with a senator in a bathrobe","Pif got his head stuck in a school desk"],
["New round! Three stories, one lie. Which one’s made up?","Giggles raised a lobster in his bathtub","Pif failed his driving test because of a duck","Giggles sang at the wrong guy’s funeral"],
["Careful, these are solid. Which one’s fake?","Pif played a chair in a movie","Giggles texted “I love you” to his mechanic","Pif got locked in a furniture store overnight"],
["Rematch! Find the lie.","Giggles was a national napping champion","Pif lost a shoe on live TV","Giggles mistook a mayor for a waiter"]].forEach((q,j)=>{const k='pr'+j;
 PS(k,9,[q[0]],[[q[1],0,1,45,"Nice! That was the lie. They hate you, so they adore you."],[q[2],0,0,-.4,"Nope, that really happened. Forfeit: a pony as your profile pic for 3 minutes.",undefined,'L'],[q[3],0,0,-.4,"Nope, there’s even footage. Forfeit: you answer everything with “honk” for 3 minutes.",undefined,'L']],
 [["That one. You lie like toddlers.","OH NO. THEY SAW MY EYEBROW."],["That one, no way","IT’S TRUE! We have the photo. FORFEIT!"],["That one smells fake","WRONG! We’re crying laughing. FORFEIT!"]]);MK[k].quiz=1});
/* Lola Positive */
PS('lpA',5,["Hey you! I’m off to Fashion Week with an empty seat next to me and way too much good mood. Coming?","Hello {n}! I’m launching a “one outfit, one smile” challenge. Kick it off with me?"],
 [["Go and post the photos",0,1,-.3,"Your photos are divine. You said “stunning” 200 times.",undefined,'C'],["Go in pajamas",0,-3,38,"The pajamas are now in a store window. You didn’t get a cent."],["Give up your seat",0,7,0,"She took her grandma. The grandma got scouted."]],
 [["On my way, in my best jacket","YAY! We’re going to shine. Even sitting down."],["On my way, not getting changed","LOVE IT. It’s very “tomorrow morning”."],["Take someone who deserves it","You’re a ray of sunshine with a phone."]]);
/* Papy Manette */
PS('pmA',0,["OKAY. I found your old videos. The FRAMING is AWFUL. I’m making a show about it. Yes or no?","Listen, kid. I watched your channel on my old TV. The TV refused. Can I talk about it?"],
 [["Let him rant",0,2,-.5,"He yelled for 40 minutes. Everyone went to watch your old videos.",undefined,'t'],["Yell right back",0,-4,42,"You yelled in harmony. It was almost beautiful."],["Give him a new gamepad",-25,6,0,"He plugged it in backwards. He’s very happy."]],
 [["Go ahead, let it out","I ALWAYS LET IT OUT, KID."],["YOUR TAPES HAVE AWFUL FRAMING TOO","HA! FINALLY, SOMEONE WHO YELLS BACK!"],["Here, a gamepad. Brand new.","It has no cord! SOMEBODY STOLE MY CORD!"]],
 (m,g)=>{if(!g)for(const x of S.tail)if(x.e>now())x.e+=6e5});
/* Maxi Concept */
PS('mcA',4,["I have a genius idea: a swimming pool of melted cheese. I’m missing half the budget. And the cheese. You in?","We’re building a 9-story bouncy castle. Wind is forecast for tomorrow. Split the bill?"],
 [["Pay half",0,0,0,''],["Come, but don’t pay",0,-3,22,"He filmed you not paying. That’s the video now."],["Suggest a free idea",0,4,0,"He filmed “24 hours in a closet”. He’s still looking for the way out."]],
 [["I’m in. Show me the quote.",''],["I’m bringing good vibes, that’s it","And a teaspoon? Bring a spoon."],["How about a closet? Closets are free.","Oh. OH. I’m calling my carpenter."]]);
DEEP.mcA={0:{r:"The quote is 14 pages long. Page 9 has been eaten. How do we play it?",o:[
 ["Go all in on the giant version","The biggest one possible",{p:.55,ok:[[-60,1,130],"IT’S HOLDING! IT’S HOLDING AND IT’S MELTING!","World record. The official judge had seconds."],ko:[[-60,-1,6],"So. It spilled into the neighbor’s place.","There’s nothing left. A smell, maybe."]}],
 ["Go with the safe version","The small version, with edges",[-25,1,38],"Edges. What a concept. I love it.","It was small, clean, and almost real."],
 ["Cancel everything","Actually, I’m out",[-6,3,0,'P'],"Too bad, the cheese truck already left.","You got to keep 9 pounds of deposit."]]}};
/* Capitaine Clavier */
PS('ccA',6,["Big match tonight at Captain Keyboard’s. Loser wears the other team’s jersey. Who are you backing?","Regional finals in my garage. I need a famous sponsor. Who’s your money on?"],
 [["Pick a side",0,0,0,''],["Commentate without picking",0,3,14,"You said “what a play” during the ad break."],["Make fun of both teams",0,-5,36,"Both teams unfollowed you. At the same time. Great coordination."]],
 [["I’m picking a side. Show me the teams.",''],["I’ll commentate, I’m neutral","Neutral! Like my fridge. Have a seat."],["Are they playing with their feet?","I’ll pass it on. They’re crying, but I’ll pass it on."]]);
DEEP.ccA={0:{r:"On the left: The Fast Fingers, the favorites. On the right: The Soggy Thumbs, never won.",o:[
 ["Back the favorites","The Fast Fingers, obviously",{p:.7,ok:[[0,0,30],"VICTORY! Predictable, but VICTORY!","You lifted a plastic cup. It lives with you now."],ko:[[0,0,-.6],"They lost. To an unplugged keyboard.","You’re wearing the other team’s jersey. It’s itchy."]}],
 ["Back the losers","The Soggy Thumbs. On principle.",{p:.35,ok:[[0,3,110],"THEY WON? THEY WON! DID ANYONE FILM IT?","A movie is in the works. You play yourself, badly."],ko:[[0,1,-.6],"They lost. But with a smile and zero points.","They thanked you in tears. Still zero points."]}],
 ["Ask to play yourself","Let me play",[0,-2,20,'L'],"You’re holding the mouse backwards. PERFECT.","You eliminated your own team in 11 seconds."]]}};
/* Baby Piscine : il sort un dossier quand tes casseroles s'accumulent */
PS('eqA',1,["SPLASH 💦 Baby, I have a FILE on you. 14 screenshots, a voice note and a photo of your thumb. I’m posting at 6. A few words for my followers?","SPLASH 💦 Someone told me EVERYTHING about you. I won’t say who. It’s everyone. Any comment before it hits my story?"],
 [["Confess everything",0,5,-3,"He has nothing left to expose. He posted a photo of his snack instead.",undefined,'W'],["Deny everything",0,0,0,''],["Tell him about another creator",0,-8,10,"The story’s about someone else now. With a pool in the background."]],
 [["Fine, I’ll tell you everything","Wait, I’m recording. Uh. I mean: I’m listening, sweetie."],["That’s not true",''],["Me? Look what THAT guy did","OH. Hold on. I’m deleting your story and doing his."]],
 (m,g)=>{if(!g)S.dirt=[];if(g===2){const l=[0,2,4,6,7,9].filter(i=>!hot(i)&&!(S.cg[i]>0));if(l.length)fall(pick(l),0)}});
DEEP.eqA={2:{r:"Not true? Baby, I have the screenshot. It’s blurry, but it’s very SURE of itself.",o:[
 ["Hold your ground","Then show the full picture.",{p:.5,ok:[[0,0,18],"Ah. In the full picture, it’s clearly a lamppost.","He posted a “CORRECTION”. The lamppost gained 3,000 followers."],ko:[[0,-8,-1.5],"THE FULL PICTURE IS WORSE. Thanks baby.","Twelve stories, one poll and some sad music."]}],
 ["Give him a better scoop","Forget that, I’ve got better: I’m changing my hair.",[-50,-4,0],"NEW HAIR? Cancel everything. CANCEL EVERYTHING.","He forgot the file. You actually had to get a haircut.",undefined],
 ["Beat him to the story","I’m posting my version in five minutes",[0,3,-1],"You’re stealing MY story about YOU? …Respect.","Your version is 20 seconds long. Everyone moved on."]]}};
