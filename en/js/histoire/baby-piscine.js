/* ========== BABY PISCINE : spotted, photos volées et gros PLOUF ========== */
/* les photos volées : floues, avec un cercle rouge autour de ce qu'il faut voir */
/* c'est vraiment toi sur les photos (pull '#e8553d'), ou quelqu'un d'autre */
const tete=(x,y,h='#3a221b',c='#2fa7c4',k=1)=>{const t=c==='#e8553d',o=t?{...av(),...(k<1?{tenue:{...(av().tenue||ART.HABITS[av().habit][1]),p:ART.HABITS.piscine[1].p}}:{})}:0;return enPied(t?ART.interieur(ART.dessin(o,{fond:0,bouche:k<1?2:0})):figure(c==='#e0559b'?'nadege':c==='#ffd23e'?'chouquette':'mamie'),x,y+40,54)};
const nuit='<rect width="100" height="62" fill="#243250"/><path d="M0 44h100v18H0z" fill="#39496b"/>',jour='<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 44h100v18H0z" fill="#c9c2b0"/>';
const SPOT=()=>[
 [nuit+'<path d="M20 8h60v6H20z" fill="#ffb02e"/><path d="M24 14h52v22H24z" fill="#ffcf7a" opacity=".5"/>'+tete(38,26,'#3a221b','#e8553d')+tete(64,26,'#a8532c','#e0559b')+'<path d="M40 46h22v3H40zM50 49h3v12h-3z" fill="#fff"/><path d="M49 34h5v12h-5z" fill="#ff8a3d"/><path d="M50 34l-5-7M53 34l5-7" stroke="#fff" stroke-width="1.500"/>',51,34,15],
 [jour+'<path d="M60 4h40v40H60z" fill="#7a8a5a"/><path d="M66 12h28v8H66z" fill="#fff"/>'+tete(36,18,'#3a221b','#e8553d',.75),36,52,11],
 [nuit+'<path d="M42 16h16v36H42z" fill="#117a46"/><path d="M39 12h22v6H39z" fill="#0f6b3e"/><circle cx="46" cy="55" r="3.500" fill="#111"/><circle cx="55" cy="55" r="3.500" fill="#111"/>',50,32,25],
 [jour+'<path d="M8 10h84l-6 12H14z" fill="#e6002d"/><path d="M22 10h12l-2 12H20zM50 10h12l1 12H50zM78 10h10l-4 12H76z" fill="#fff"/><path d="M50 38h42v14H50z" fill="#a86a1a"/><g fill="#e8553d"><circle cx="58" cy="36" r="4"/><circle cx="67" cy="36" r="4"/><circle cx="76" cy="36" r="4"/><circle cx="85" cy="36" r="4"/></g>'+tete(30,30,'#8a8f98','#c2477f'),30,30,15],
 [nuit+'<path d="M10 8h80v36H10z" fill="#e6002d"/><path d="M18 14h64v6H18z" fill="#ffd23e"/>'+tete(44,30,'#3a221b','#e8553d')+'<path d="M58 34c0-9 16-9 16 0z" fill="#d98a3a"/><path d="M57 35h18v3H57z" fill="#7cc04b"/><path d="M58 38h16v5H58z" fill="#d98a3a"/>',66,36,13],
 [jour+'<path d="M58 14h34v40H58z" fill="#fff"/><path d="M62 18h26v14H62z" fill="#8fd0ef"/>'+tete(30,28,'#3a221b','#e8553d')+'<g fill="#b98a55"><path d="M40 40h16v14H40zM42 28h12v12H42z"/></g><path d="M46 28v26" stroke="#e6d2b0" stroke-width="3"/>',48,41,17],
 [nuit+'<path d="M0 0h20v62H0zM80 0h20v62H80z" fill="#117a46"/><path d="M14 6c8 6 8 12 0 18 8 6 8 12 0 18 8 6 8 12 0 18zM86 6c-8 6-8 12 0 18-8 6-8 12 0 18-8 6-8 12 0 18z" fill="#117a46"/>'+tete(50,28,'#2f7d6b','#ffd23e')+'<rect x="57" y="34" width="9" height="15" rx="2" fill="#111"/><rect x="59" y="36" width="5" height="9" fill="#8fd0ef"/>',61,41,12]];
const spotP=i=>{const p=SPOT()[i];return`<span class="spot"><svg viewBox="0 0 100 62" aria-label="Paparazzi shot, very blurry"><g class="flou">${p[0]}</g><circle cx="${p[1]}" cy="${p[2]}" r="${p[3]}" fill="none" stroke="#ff1f3d" stroke-width="2.500"/></svg></span>`};
const BP=(k,x,o,say,f)=>PS(k,1,x,o,say,f);
/* 1. vu avec une fille */
BP('bpG',["SPOTTED 📸 {ph0}YOU. A girl. Two straws, ONE glass. I’ve got 47 people asking me who she is. I’m not saying anything. But I am posting."],
 [["Say she’s a friend",0,4,0,"“JUST A FRIEND,” with 14 question marks. It blew over in an hour."],["Play it mysterious",0,0,0,''],["Lose it in a story",0,-6,-1.5,"Your story made twice as much noise as the photo."]],
 [["She’s a friend, and the second glass was on its way","The glass was ON ITS WAY. Love it. Still writing “to be continued.”"],["Maybe. Maybe not.",''],["You’re not allowed to take my picture!","Babe, you’re yelling. Should I turn the sound on?"]]);
DEEP.bpG={2:{r:"“Maybe”?! Babe, you just made my week. One clue. ONE.",o:[
 ["Give a fake clue","She’s very famous. In Luxembourg.",{p:.6,ok:[[0,-1,38],"LUXEMBOURG. I’m calling Luxembourg.","The whole internet is searching. So is Luxembourg. It’s flattered."],ko:[[0,-4,-1],"I called. Nobody’s famous over there.","“HE LIED ABOUT LUXEMBOURG”: a rough day."]}],
 ["Shut it all down","No, seriously: we had a drink, that’s it.",[0,3,6],"Fine. You’re less fun, but you’re decent.","He blurred her face. For once."],
 ["Announce a big reveal","Answer tonight, on my channel",[45,-5,14],"AN APPOINTMENT. I’ll get the popcorn and the poll ready.","The big reveal: she’s a friend. Lots of views, and lots of sighs."]]}};
/* 2. les claquettes */
BP('bpS',["SPOTTED 📸 {ph1}Slides. WITH SOCKS. In public. I sent the photo to three stylists, one of them had to sit down. Any comment?"],
 [["Own it completely",0,4,0,"Socks and slides are sold out in two cities."],["Say it’s a collab",40,-4,0,"A sock brand paid you to make it true."],["Say it’s your lookalike",0,-2,8,"Your lookalike got interviewed. His name is Bernard. He spoke very well."]],
 [["Yes. And tomorrow I’m wearing sandals.","SANDALS. I’m alerting the authorities."],["It’s a partnership, obviously","A BRAND? For THAT? Which one, so I can spot it."],["That’s not me, that’s my lookalike","You have a LOOKALIKE? Where is he? What does he eat?"]]);
/* 3. ce n'est pas toi */
BP('bpT',["SPOTTED 📸 {ph2}You, last night, alone, not moving, in the rain, for FOUR HOURS. My followers are very worried. You okay, babe?"],
 [["Say it’s a trash can",0,4,0,"He published a correction. The trash can has an account now."],["Say everything’s fine",0,-2,16,"You got 900 messages of support. The trash can got none."],["Ask who won the photo",0,0,12,"He ran a poll: you or the trash can. You lost by a little."]],
 [["Baby. That’s a trash can.","…Zooming in. …Oh. It has your shoulders."],["I’m feeling better, thanks","You’re so STRONG. Four hours without moving."],["Do I look good in it?","Babe, it’s your best one. You’re not talking."]]);
/* 4. ta mère */
BP('bpM',["SPOTTED 📸 {ph3}YOUR MOM. At the farmers market. I followed her for two hours. She saw me right away, gave me a tomato and told me I was too skinny."],
 [["Ask him to leave Mom alone",0,4,0,"He deleted the photo. He kept the tomato."],["Invite them both on a video",0,0,18,"Mom asked the questions. He answered ALL of them. He cried."],["Get her to say nice things about you",0,-3,30,"“HIS MOM TELLS ALL: he cleans his room.” Nobody believed it."]],
 [["My mom is off limits.","Got it. She told me no, too. With the finger wag."],["What if the three of us shot a video?","She scares me. I’m on my way."],["Ask her what I was like as a kid","She said “clean.” That’s it. What am I supposed to do with “clean”?"]]);
/* 5. sa source, c'est Enzo */
BP('bpE',["SPLASH 💦 I NEVER reveal my sources. But my source types in all caps, posts during math and just sold me your grocery list for a kebab."],
 [["Forgive Enzo",0,4,0,"Enzo gave you half the kebab. The half with no meat."],["Feed him fake info",0,-3,18,"“HE SLEEPS IN A BATHTUB FULL OF RICE”: Enzo got a second kebab."],["Buy back your own list",-25,2,8,"You got it back. It said “ham.”"]],
 [["That’s my cousin. Leave him alone, he means well.","Mostly he means LUNCH, babe."],["Great source! He also knows I sleep in rice.","RICE. SPLASH. I’m posting."],["How much for you to forget it?","One kebab. That’s the going rate. Your source is badly underpaid."]]);
/* 6. la fausse photo volée */
BP('bpF',["Babe, it’s a slow week. Nobody’s crying, nobody’s moving. Wanna fake a paparazzi shot? You pretend not to see me. I pretend to be discreet."],
 [["Accept",0,0,0,''],["Decline",0,4,0,"He photographed a pigeon. The pigeon said no too."],["Offer to swap roles",0,1,12,"You spotted him in his bush. He was in pajamas. Gorgeous."]],
 [["Okay. Where do we do it?",''],["No, I’d rather stay natural","“Natural.” Nobody’s clicked on that word since 2014."],["What if I took a picture of YOU?","Me? But I’m… I’m the bush."]]);
DEEP.bpF={0:{r:"I’VE GOT THREE IDEAS. Pick fast, we’re losing the light and my bush closes at 7.",o:[
 ["By a private jet","At the airport, dark glasses, looking rushed.",{p:.45,ok:[[0,-4,60],"STUNNING. It looks like you’re going somewhere.","“WHERE’S HE GOING?” Nowhere. The jet was cardboard."],ko:[[0,-9,-2],"Babe… you can see the cardboard. It SAYS “cardboard.”","“CARDBOARD JET-GATE”: the internet’s favorite scandal this week."]}],
 ["At the bakery","At the bakery, with a baguette, nothing fancy.",[0,2,14],"Simple. Human. Warm. I ate half the set.","People found you “approachable.” The baguette too."],
 ["Helping an old lady","I’m helping a lady cross the street. In slow motion.",{p:.6,ok:[[0,5,24],"I CRIED. So did the lady. She didn’t want to cross.","Beautiful. The lady is now on the wrong side of the street."],ko:[[0,-7,-1],"She told everyone. She has a blog, babe.","“HE MADE ME CROSS SIX TIMES.”"]}]]}};
/* 7 et 8. il réagit à ce que tu fais */
BP('bpR',["SPOTTED 📸 {ph4}Your restaurant closes, and I find you WHERE? At the competition. With a SUPERSIZE combo. Was it good, at least?"],
 [["Admit it was really good",0,3,8,"The competition gave you a loyalty card. It hurts, but it’s handy."],["Say you were spying",0,-3,20,"“HE INFILTRATES THE COMPETITION”: you ordered three desserts, for the investigation."],["Trash the burger",35,-6,0,"Another competitor paid you to say even more."]],
 [["It was better than mine","Oh babe. I’ll let you finish your fries. Then I’ll post."],["I was on a mission","With sauce on your chin. What a professional."],["Honestly? Overcooked.","You had TWO. I have a photo of the second one."]]);
BP('bpD',["SPOTTED 📸 {ph5}You’re MOVING? I counted: 14 boxes, a lamp and a poster you were trying to hide. WHO is on the poster?"],
 [["Show the poster",0,4,0,"It was you. But bigger. Nobody said anything for a while."],["Keep the secret",0,-1,16,"The internet thinks it’s a horse. Let them think."],["Make him carry a box",20,-2,0,"He carried it up three floors. He photographed everything inside."]],
 [["Look. It’s me. But big.","Ah. …Okay. That tracks."],["You’ll never know","It’s a horse. I’m going with horse."],["Since you’re here, grab the lamp","I WATCH people carry things, babe. It’s my job."]]);
/* 9. à son tour */
BP('bpZ',["Babe, it’s a DISASTER. Someone spotted ME. {ph6}In MY bush. With MY swim goggles. There was no pool. What do I do??"],
 [["Defend him",0,6,0,"He promised never to spot you again. It lasted until lunch."],["Confess it was you",0,-1,30,"He yelled SPLASH for eleven seconds. Then he asked for the photo in HD."],["Give him his own advice",0,2,14,"He denied it, then confessed, then ran a poll. He’s doing much better."]],
 [["I’ll tell them you were looking for your cat","I don’t have a cat. …I HAVE A CAT NOW. Thanks babe."],["SPOTTED 📸 It was me.","YOU?! …I’m so proud."],["Breathe. Any comment, or do I post?","Oh. OH. THAT’S what it feels like?!"]]);
/* chaque histoire n'arrive qu'une fois */
const bp1=(k,c)=>()=>!S.lt[k]&&!hot(1)&&c();
Object.assign(STORY,{bpS:[1,bp1('bpS',()=>S.peak>=6e3)],bpT:[1,bp1('bpT',()=>S.peak>=2e4&&S.lt.bpS)],bpG:[1,bp1('bpG',()=>S.peak>=5e4&&S.lt.bpS),1],bpE:[1,bp1('bpE',()=>esp()&&S.peak>=3e4&&S.lt.bpS)],bpM:[1,bp1('bpM',()=>S.peak>=15e4)],bpF:[1,bp1('bpF',()=>S.peak>=4e5&&S.lt.bpG)],bpD:[1,bp1('bpD',()=>S.home>=2&&S.lt.bpS)],bpR:[1,bp1('bpR',()=>rF()),1],bpZ:[1,bp1('bpZ',()=>S.peak>=4e6&&S.lt.bpF)]});
/* tourner avec lui a un prix : il raconte tout */
AFT[1]=()=>{const f=fans()*.012;spread(f);karma(-2,"Behind the scenes, as told by Baby Pool");notify('@piscine',"Baby Pool spilled everything","SPLASH. +"+fmt(f)+" snoops, −2 karma, and a photo of your socks.",'gh')};
