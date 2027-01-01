/* ========== LES QUÊTES DU DÉBUT ========== */
Object.assign(QST,{
 mam:{n:"Grandma’s birthday",st:[{j:'gf',n:1000,f:()=>S.taps,t:"Film the party on Goldfish: 1,000 videos."},{msg:'mmB'},{fin:1}]},
 cha:{n:"The building’s cat",st:[{vid:"WANTED: FOUR LEGS AND NO REMORSE"},{msg:'chB'},{msg:'chC',if:q=>q.v},{fin:1}]},
 clb:{n:"The little guys’ club",st:[{j:'sa',n:2,th:'clb',f:()=>S.mi.clbsa||0,t:"Promote your buddies: 2 videos on SkipAd."},{msg:'clB'},{fin:1}]},
 mai:{n:"The creator house",st:[{j:'en',n:2,th:'mai',f:()=>S.mi.maien||0,t:"Show off the house: take 2 photos on Envy."},{msg:'maB'},{j:'sa',n:2,th:'mai',f:()=>S.mi.maisa||0,t:"Shoot nonstop: 2 videos on SkipAd."},{msg:'maC'},{fin:1}]}});
QST.pix.st.unshift({msg:'pxG'});QST.zev.st.unshift({msg:'zvG'});QST.tro.st.splice(1,0,{msg:'tqG'});
Object.assign(MNAME,{clb:"The little guys’ club",mai:"The house"});
Object.assign(MTIT,{clb:["I TRY GRANDPA’S GAMES (HE YELLS THE WHOLE TIME)","CHOUQUETTE DOES THE SOUND (MY NEIGHBORS MOVED OUT)"],mai:["24H IN THE SAME HOUSE (NOBODY SHARES THE WIFI)","WHO FINISHED THE MILK? AN 11-PART INVESTIGATION"]});
Object.assign(MCAP,{mai:["The house. Shot from the only clean angle.","Four creators, one bathroom"]});
PROPS.mai=()=>'<path d="M50 8 6 46h12v44h64V46h12z" fill="#e8553d"/><path d="M18 46h64v44H18z" fill="#fff3d6"/><path d="M40 62h20v28H40z" fill="#8a5a2b"/><rect x="24" y="54" width="12" height="12" fill="#8fd0ef"/><rect x="64" y="54" width="12" height="12" fill="#8fd0ef"/>';
PROPS.clb=()=>'<path d="M50 88C-10 48 24 4 50 30c26-26 60 18 0 58z" fill="#e2475b"/><text x="50" y="60" font-size="26" font-weight="900" text-anchor="middle" fill="#fff">50k</text>';
Object.assign(QE,{
 mam:()=>["Grandma’s going viral","She blew out "+mamieAge()+" candles and said: “Who’s the man with the lamp?” The man is you. The video got ten times your usual numbers.",12,60,3],
 cha:q=>q.v?[`Welcome, ${CATN[S.cat]||"the cat"}!`,"He lives with you now. He’ll show up in your videos when he feels like it, and sometimes on Envy.",10,60,5]:["Wrong culprit","The cat was somewhere else. He came home on his own, with a sausage, and looked down on you. He’ll probably get lost again.",4,30,0],
 clb:()=>["The club is born","Three creators, one promise and 14 stickers. They all talked about you.",9,70,3],
 mai:q=>["The house is closing",["Everyone cried. Then everyone looked for their socks.","You gave back the keys. The landlord asked what “that smell” was. Nobody knows."][q.v?0:1],8,180,3]});
/* 1. Mamie */
const gFam=['g-fam',"Family ❤️ (do not leave)"],mFam=["Mom",'Enzo',"Grandma"];
GQ('mmA',...gFam,mFam,G("S:Mom added you to the group","M:Hello my loves! Grandma turns {age} on Saturday! What are we getting her? 🎂","m:I AM IN THE GROUP","M:Oh. Hello Mother.","E:AN ATV","E:grandma do you want an atv","m:WHAT IS AN ATV","M:Sweetie, any ideas?"),[
 ["A party, all together","Let’s throw a party. And I’ll film a bit.",G("m:I AM WEARING MY GREEN DRESS","M:Best idea in the whole world 🥰","E:WHAT ABOUT THE ATV?"),0,2,0,"Head to Goldfish to film the party.",'Q'],
 ["A smartphone","A phone! So she can watch my videos",G("m:I HAVE ONE. I AM TEXTING YOU ON IT.","E:lol grandma","M:So a party, and you film it? 🎈"),0,0,8,"Head to Goldfish to film the party.",'Q'],
 ["The ATV","Enzo’s right: an ATV",G("E:I KNEW IT","m:I WILL TAKE IT IN GREEN","M:No. NO. Fine. And we’re ALSO having a party."),0,1,14,"There’s a green ATV in the garage. Head to Goldfish to film the party.",'Q']],()=>qStart('mam'));
MK.mmA.o.flat().find(o=>o[0]==="The ATV").eu=500;
GQ('mmB',...gFam,mFam,G("E:GRANDMA","E:GRANDMA YOU’RE TRENDING","E:GRANDMA YOU GOT 400,000 VIEWS","m:IS THAT A LOT?","M:It’s more than he gets in a month 🙈","m:PEOPLE ARE SENDING ME HEARTS. WHERE DO THEY GO?"),[
 ["Tell her to enjoy it","You keep them, Grandma. They’re yours.",G("m:I AM PUTTING THEM IN THE DRAWER","M:I’m crying into the casserole",'React:❤️'),0,4,0,"She printed 60 hearts. The drawer won’t close anymore."],
 ["Suggest she start a channel","Grandma, you should start a channel!",G("m:I PREFER YOURS. IT NEEDS HELP.","E:OOOOOH",'React:😂'),0,1,22,"The internet wants Grandma in all your videos."],
 ["Be a little jealous","400,000? With one candle?",G("m:{age} CANDLES.","E:she got you","M:Sweetie, you’re very good too 💛"),0,-1,12,"Grandma sent you a heart. From the drawer."]],()=>{if(S.q?.k==='mam')qNext()});
/* pendant le guide d'Enzo, c'est lui qui choisit le moment (gSuite, dans guide.js) */
une('mmA',()=>!gdDeb()&&!gMami()&&S.peak>=200&&S.taps>=20&&qNew('mam'));
/* 2. le chat de l'immeuble */
const gImm=['g-imm',"Building B, URGENT"],mImm=["The lady downstairs","Mr. Prigent","The janitor"];
GQ('chA',...gImm,mImm,G("G:Hello. The lobby cat is missing.","p:What cat?","G:The one everybody feeds while saying “it wasn’t me.”","p:Oh. That one.","v:I saw nothing. I NEVER look out the window. Except at 2, 4 and 7 PM.","G:The young man upstairs makes videos, right?"),[
 ["Shoot a missing cat video","I’ll make a video to find him",G("G:Thanks. Use a photo where he looks honest.","v:There isn’t one."),0,3,0,"The video is waiting for you on SkipAd.",'Q'],
 ["Promise a reward","Offer a reward and we’ll have him back tonight!",G("p:How much?","v:Mr. Prigent, have you no shame?","p:Just asking."),-15,2,14,"The video is waiting for you on SkipAd.",'Q'],
 ["Not right now","I’m in the middle of a shoot, sorry",G("v:Oh, we can HEAR he’s in the middle of a shoot.","G:Keep us posted."),0,-2,0,"The cat is still out there.",'T']],(m,g)=>{if(g<2)qStart('cha')});
/* une fois adopté, le chat reste, avec son nom, dans toutes les parties : on ne le cherche plus */
STORY.chA=[12,()=>!S.cat&&S.peak>=1500&&open_('sa')&&qNew('cha'),1];
const CHQ=[
 G("G:Your video woke everybody up. We have three statements.","G:Me, I searched the basement. Nothing but three bikes and a Christmas tree.","v:There’s only my fish at my place. He’s fine. He is very ALIVE.","p:I don’t have a cat. I just bought 14 cans of sardines. I hate fish.","v:Your call, young man."),
 G("G:Your video woke everybody up. We have three statements.","p:I was playing cards. I lost, ask anyone.","v:I’m allergic. I tear up just looking at your photo of him.","G:Me, I… this hair on my jacket? It’s my beard. It’s ginger. In places. Since yesterday.","p:Your call, young man."),
 G("G:Your video woke everybody up. We have three statements.","G:I checked every floor. I heard meowing on the 3rd.","p:I’m on the 2nd. And my meow is terrible.","v:That’s my KETTLE. It goes “meow” when it’s ready. It’s a new model.","G:Your call, young man.")];
const CHOK=[G("p:…He was cold. His name is “It Wasn’t Me.”","G:Mr. Prigent, it’s 80 degrees out."),G("G:…He fell asleep in my cap. I didn’t have the heart.","v:That’s the first sign of affection this building has ever seen."),G("v:…He came in on his OWN. All I did was open the door, set up a cushion and roast a chicken.","p:A CHICKEN?")];
const CHKO=[G("p:ME? Search the place! …See? Nothing. Just sardines and dignity.","v:There he is, coming home by himself, with a sausage."),G("G:Me? After twenty years of service? …Oh look, he’s on the mailbox. With a sausage.","p:Great detective work."),G("v:ME? Young man, I will be commenting on this. At length.","G:He’s back. He has a sausage. We won’t ask questions.")];
GQ('chB',...gImm,mImm,CHQ,[
 ["Accuse Mr. Prigent","It was you, Mr. Prigent.",'',0,0,0,''],
 ["Accuse the super","It was you, the super.",'',0,0,0,''],
 ["Accuse the lady downstairs","It was you, ma’am.",'',0,0,0,'']],(m,g)=>{const ok=g===m.x;m.log=[{me:SAY.chB[g*2][0],rep:nmx((ok?CHOK:CHKO)[g])}];m.ctx=ok?"Nice work! The cat’s been found.":"Nope. But the cat came home by himself.";if(S.q?.k==='cha'){S.q.v=ok?1:0;qNext()}},{rx:1,quiz2:1});
GQ('chC',...gImm,mImm,G("G:We voted. He sleeps at everyone’s place and pays rent to no one.","p:He picked your door, young man. He’s outside it.","v:Give him a REAL name. Not an internet name.","G:What’s his name?"),[
 ["Sausage","Sausage. It’s his passion.",G("G:Suits him.","v:I once knew a Sausage. A very fine man.",'React:🌭'),0,3,0,"Sausage walked in, looked around, and took your chair."],
 ['Wifi',"Wifi. Because he keeps dropping out.",G("p:And he’s slow in the morning.","v:I said NOT an internet name."),0,3,0,"Wifi’s signal is strongest near the radiator."],
 ["Sir Kibble","Sir Kibble",G("G:Sir. Very good. He likes a little respect.","p:Good morning, Sir."),0,3,0,"Sir Kibble shook your hand. Once."]],(m,g)=>{S.cat=g+1;if(S.q?.k==='cha')qNext()});
/* 3. le club des petits */
const gClb=['g-clb',"Under 50k, big hearts"],mClb=["Grandpa Gamepad","Baby Pool",'Chouquette'];
GQ('clA',...gClb,mClb,G("S:Grandpa Gamepad created the group","P:WE ARE ALL SMALL. TOGETHER WE ARE ONE MEDIUM.","b:Speak for yourself, sweetheart, I’m on the rise 💦","D:HEY THERE GORGEOUS PEOPLE!!!","b:…He has 10 million followers, that one.","P:HE SAID HELLO. HE STAYS.","P:I PROPOSE A PACT. EVEN FAMOUS, WE STAY BUDDIES. WHO SIGNS?"),[
 ["Promise for real","I’m in. Even at a billion.",G("P:I AM PUTTING IT ON THE FRIDGE","D:I’M SIGNING TOO! I’M SIGNING TWICE!",'React:🤝'),0,4,0,"The paper is on Grandpa’s fridge. It’ll be there a long time.",'Q'],
 ["Sign with fingers crossed","I’m in! (more or less)",G("b:I SAW YOUR FINGERS. SPLASH.","P:WHAT FINGERS"),0,-3,16,"Baby has a photo of your crossed fingers. He’s keeping it.",'Q'],
 ["Ask what’s in it for you","And what do we get out of this pact?",G("P:BUDDIES.","D:AND STICKERS! I have 11,000!"),20,-1,0,"There really were stickers. You sold yours.",'Q']],(m,g)=>{S.pr.clb=[3,1,2][g];qStart('clb')});
GQ('clB',...gClb,mClb,G("P:I GAINED 11 FOLLOWERS. I CALLED ALL 11.","b:200 for me. I said you were crying on video. It helped.","D:90,000 FOR ME SINCE THIS MORNING! Is that good or not?","P:SHALL WE CELEBRATE? I HAVE CIDER FROM 1998"),[
 ["Come drink the cider","I’ll bring glasses",G("P:AND A DRILL. THE CORK IS FIGHTING BACK.","D:ON MY WAY, GORGEOUS PEOPLE!",'React:🥂'),0,4,0,"Chouquette brought 40 cream puffs. He ate 38. He cried for the other 2."],
 ["Celebrate on video","We’re opening the cider live",G("b:I’m filming the ceiling, just in case.","P:STAND BACK"),0,1,24,"The cork never came back down."],
 ["Sell the cider","1998? That’s a collector’s bottle",G("P:THAT IS A BOTTLE OF FORGOTTEN JUICE, KIDDO.","b:SPLASH."),30,-3,0,"Someone bought it. We never saw them again."]],()=>{if(S.q?.k==='clb')qNext()});
STORY.clA=[12,()=>S.peak>=6e3&&open_('sa')&&qNew('clb'),1];
/* des heures plus tard, la promesse revient */
GQ('clC',...gClb,mClb,G("S:Grandpa Gamepad pinned a message","P:I CLEANED MY FRIDGE. I FOUND THE PAPER.","D:THE PAPER WITH A HEART ON IT? THE HEART WAS ME!","P:“EVEN FAMOUS, WE STAY BUDDIES.” YOUR SIGNATURE IS ON IT.","b:He has millions of followers, Grandpa. He doesn’t answer little guys anymore.","P:I THINK HE WILL ANSWER."),[
 ["Keep your promise","I’m here. Saturday, at Grandpa’s. I’m bringing everything.",G("P:I KNEW IT. BABY, YOU OWE ME €5.","b:…I’m crying. Don’t tell anyone. I’ll do it myself.","D:SATURDAY!!! I’M BRINGING FORK! HE’S CLIMBING DOWN FROM A PYLON!"),-40,9,0,"The 1998 cider was even better this time. Even the juice."],
 ["Put them in a massive video","Saturday, we shoot. All four of us. On my channel.",G("P:IN FRONT OF ALL THOSE PEOPLE? I AM WEARING THE BOSS TIE.","b:SPLASH. SPLASH SPLASH SPLASH."),0,4,45,"“WE MADE A PROMISE”: your most shared video of the year."],
 ["Have your assistant reply","Hello, this is an automated reply",G("P:…HELLO, AUTOMATED REPLY.","S:Grandpa Gamepad unpinned the message"),60,-10,0,"The paper isn’t on the fridge anymore."]],(m,g)=>{for(const i of[0,1,2])S.am[i]=g===2?0:Math.max(2,S.am[i]||0);m.fx=[m.fx,g===2?"− friendship with all three":"+ friendship: all three are your friends"].filter(Boolean).join(' · ')});
une('clC',()=>S.qd.clb&&S.peak>=6e6);
/* 4. la maison des créateurs */
const gMai=['g-mai',"Roomies (who finished the milk)"],mMai=['Lola Positive',"Captain Keyboard",'Maxi Concept'];
GQ('maA',...gMai,mMai,G("X:I RENTED A HOUSE","l:He rented a house.","X:WE ALL LIVE THERE. WE FILM NONSTOP. THAT’S THE CONCEPT.","C:does it have fiber?","X:IT HAS A POOL","C:not what i asked","l:There’s one bedroom left. Well, a closet. You in? 🏡"),[
 ["Take the closet","I’ll take the closet. I’m used to it.",G("l:I’ll make you curtains!","X:WELCOME HOME!!!",'React:🏡'),0,2,10,"You sleep with the vacuum cleaner. His name is Bruno.",'Q'],
 ["Negotiate for the big bedroom","I’m in if I get the big bedroom",G("C:that’s mine","X:OK TAKE MINE, I’LL SLEEP IN THE POOL"),0,-2,20,"Maxi sleeps on an air mattress. In the pool.",'Q'],
 ["Not right now","I like my own place better",G("l:We’ll keep the closet warm for you 💛"),0,2,0,"The closet awaits.",'T']],(m,g)=>{if(g<2)qStart('mai')});
STORY.maA=[14,()=>S.peak>=1.2e5&&open_('en')&&S.lt.gc1&&qNew('mai'),1];
GQ('maB',...gMai,mMai,G("l:We need to talk about the dishes.","C:not mine","X:not mine","l:There’s a plate with “MAXI” written on it.","X:that’s a DIFFERENT Maxi","C:who finished the milk","l:And who put the EMPTY milk back in the fridge?"),[
 ["Do the dishes","It’s fine, I’ll do them",G("l:You’re an angel.","C:that’s suspicious",'React:🧽'),0,4,0,"211 plates. There are four of you."],
 ["Hold a trial on camera","Trial tonight, live. I’m the judge.",G("X:I PLEAD GUILTY BUT WITH SPECIAL EFFECTS","C:i have evidence. and no voice left."),0,1,30,"Verdict: the cat did it. There is no cat."],
 ["Confess about the milk","…The milk was me.",G('l:…','C:…',"X:THE TRAITOR SLEEPS IN THE CLOSET"),0,2,12,"You bought twelve new bottles. They’re already empty."]],()=>{if(S.q?.k==='mai')qNext()});
GQ('maC',...gMai,mMai,G("l:So. The landlord saw the catapult video.","X:which one","l:We have to give up the house. Or one of us leaves, and we keep the lease.","C:who’s leaving?","l:You decide. You’re the only one who’s ever washed a plate."),[
 ["We all leave together","Nobody leaves alone. We’re giving back the keys.",G("X:I’M CRYING IN THE POOL","C:it’s been empty since tuesday",'l:💛'),0,6,0,"One last photo outside the house. There’s a wall missing, but you can’t tell."],
 ["A big finale on video","We say goodbye on video. Huge.",G("X:LET’S BLOW UP… okay, we’re not blowing it up.","l:Thank you."),0,2,34,"A two-hour goodbye. The landlord cried. From rage, at first."],
 ["Keep the lease for yourself","I’m keeping the house. Alone.",G("C:oh","X:oh","l:…We’ll get our things."),110,-8,0,"You sublet the rooms. It’s very quiet."]],(m,g)=>{if(S.q?.k==='mai'){S.q.v=g===2?0:1;qNext()}});
