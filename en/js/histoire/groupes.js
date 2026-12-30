/* ========== V15 : groupes de créateurs, quêtes du début, chat, Maman puis Genhar ========== */
/* ---------- qui parle dans les groupes ---------- */
Object.assign(WHO,{P:"Grandpa Gamepad",b:"Baby Pool",D:'Chouquette',X:'Maxi Concept',l:'Lola Positive',C:"Captain Keyboard",J:"John Biceps",r:"Leo Recaps",F:"Pif & Giggles",f:"Chill Bro",O:"Juicer",Z:"Captain Zero",g:"Fork",W:"Doctor W",m:"Grandma",v:"The lady downstairs",p:"Mr. Prigent",G:"The janitor"});
const PASS={"Grandma":'mamie',"The lady downstairs":'voisine',"Mr. Prigent":'prigent',"The janitor":'gardien',Basile:'basile',Nadège:'nadege',Titouan:'titouan',"Mom":'maman'};
/* un groupe où tu réponds, et un groupe que tu regardes seulement */
const GQ=(k,id,n,m,x,o,f,o2)=>{const[,xx,oo,say]=DISC(k,x,o);QM(k,n,'#117a46',xx,oo,say,f,o2);GRP[k]={id,n,m}};
const GW=(k,id,n,m,x,cond)=>{QM(k,n,'#117a46',Array.isArray(x)?x:[x],[['·',0,0,0,''],['·',0,0,0,''],['·',0,0,0,'']],[['',''],['',''],['','']],undefined,{w:1});GRP[k]={id,n,m};STORY[k]=[1,()=>!S.lt[k]&&!dejaVu(k)&&cond()]};
const une=(k,cond,pr=1)=>{STORY[k]=[1,()=>!S.lt[k]&&cond(),pr]};
/* ---------- le chat ---------- */
const CATC=[['#f0963c','#fff'],['#2b2f3a','#fff'],['#b9bcc4','#fff']],CATN=['',"Sausage",'Wifi',"Sir Kibble"];
/* il va et vient : présent deux fois sur trois, il change toutes les 2 minutes */
const catNow=()=>S.cat&&Math.floor(now()/12e4)%3?1:0;
const CATCAP=["He picked the angle. And the lighting. And me.","Take 40. He nailed it on the first.","He’s not looking at the camera. He’s judging you.","The box cost €0. The toy, €45.","He answered my emails by walking on them.","More likes than me. We don’t discuss it at dinner."];
/* ========== LES CINQ GROUPES ========== */
const gCre=['g-cre',"The creators (minus Juicer)"],mCre=['Lola Positive',"Captain Keyboard",'Maxi Concept',"John Biceps",'Chouquette'];
GQ('gc1',...gCre,mCre,G("S:Lola Positive added you to the group","l:Hiii! Welcome to the creators’ group! 🌸","C:who’s that","X:THE NEW GUY!!! WHAT’S HIS BUDGET?","J:HOW MUCH CAN HE LIFT?","l:Ignore them. Say hi!"),[
 ["Say hi to everyone","Hi everyone! Thanks for having me",G("l:Oh he’s POLITE","C:don’t trust him",'React:❤️'),0,3,0,"They gave you a nickname. You’ll find out what it is in six months."],
 ["Send a 4-minute voice note",'🎤 4:12',G("C:no","X:NO","J:I LISTENED WHILE RUNNING. I FINISHED BEFORE HE DID."),0,-1,20,"Your voice note is now a ringtone."],
 ["Ask who’s paying","What’s the going rate for a collab?",G('l:…',"C:oh. he’s one of those.","X:I’LL PAY! IN IDEAS!"),35,-3,0,"Maxi paid you in ideas. And a little in money."]]);
une('gc1',()=>S.peak>=6e4&&on('col'));
GW('gc2',...gCre,mCre,G("C:who used MY thumbnail","X:not me","C:Maxi. my face is on it.","X:IT’S A TRIBUTE","l:Boys…","J:FIGHT. WITH PUSH-UPS.","C:i’ve got no voice left to argue","X:so I win!!!","C:i’m typing it in CAPS: NO",'J:142, 143, 144',"l:Nobody asked you to start, John."),()=>S.lt.gc1&&S.peak>=9e4);
GW('gc3',...gCre,mCre,G("S:Chouquette joined the group","D:HEY THERE GORGEOUS PEOPLE!!!","C:my phone just fell off the table","C:that was a text message. how does he do it.","l:Hi Chouquette! Who invited you?","D:NOBODY! I saw the light was on!","X:is he nice?","J:HE LIKED MY LAST 4,000 VIDEOS WHILE WE WERE TALKING","l:Okay. We’re keeping him."),()=>S.lt.gc2&&S.peak>=2e5);
GQ('gc4',...gCre,mCre,G("X:IMPORTANT VOTE","X:which one of us would last longest on an island?","J:ME. I BECOME THE ISLAND.","C:me. if there’s wifi.","D:FORK ALREADY LIVES ON AN ISLAND! He forgot why!","l:I’d have decorated the island. 🌺","X:what about you, who’s your vote?"),[
 ["Vote for Lola","Lola. She’d have a couch by day two.",G("l:Day TWO? Day one. 💅","J:I’LL CARRY THE COUCH",'React:🌺'),0,3,0,"Lola sent you a map of the island. It has a walk-in closet."],
 ["Vote for yourself","Me, obviously",G("C:he’s scared of pigeons","X:THERE’S VIDEO EVIDENCE",'React:😂'),0,-1,24,"The pigeon video got another 2 million views."],
 ["Suggest doing it for real","What if we actually did it?",G("X:I ALREADY BOUGHT THE ISLAND","l:Maxi, NO","X:IT’S 13 FEET BY 13 FEET. IT’S COZY."),0,1,30,"You lasted two hours. Blame the tide."]]);
une('gc4',()=>S.lt.gc3&&S.peak>=5e5);
GW('gc5',...gCre,mCre,G("X:did you guys hear about his restaurant","C:shh he’s in the group","X:WHAT RESTAURANT","l:Thinking of you 💛","J:I HAD THE YEARLY BURGER SUBSCRIPTION","C:that was a thing?","J:NO. I JUST GAVE THEM MONEY.","D:I SHARED EVERYTHING! THE MENU! THE ADDRESS! THE CLOSING DATE!"),()=>S.lt.gc1&&rF());
GW('gc6',...gCre,mCre,G("S:Lola Positive renamed the group “THE CAT’S FAN CLUB”","l:I SAW HIM IN THE BACKGROUND. HE’S PERFECT.","C:he’s better framed than all of us","X:is he free for a collab?","J:HOW MUCH CAN HE LIFT","l:Spirits, John. He lifts spirits.","S:Captain Keyboard renamed the group “The creators (minus Juicer)”"),()=>S.lt.gc1&&!!S.cat);
GQ('gc7',...gCre,[...mCre,"Chill Bro"],G("S:Chill Bro joined the group",'f:salut',"f:i wanted to leave the group but the button’s all the way up there","C:you just got here",'f:justement',"l:You just have to lift your thumb! 👍",'f:lequel'),[
 ["Remove him to help out","I’ll remove you, don’t move",G("S:You removed Chill Bro","S:Chill Bro joined the group","f:oh no i clicked"),0,2,14,"He is now part of the group forever."],
 ["Talk him into staying","Stay, you don’t have to say anything",G("f:oh. ok. that i can do.",'React:👍',"l:Whole words in a row! 🥹"),0,4,0,"He wrote nothing for eleven days. He read everything."],
 ["Start a bet","I bet he can’t manage to leave",G("C:€20 on him","X:200 ON THE BUTTON","f:i’m team button"),40,-2,0,"The button won. So did you."]]);
une('gc7',()=>S.lt.gc4&&S.peak>=3e6);
GQ('gc8',...gCre,[...mCre,"Juicer"],G("S:Chouquette added Juicer",'C:CHOUQUETTE','X:CHOUQUETTE',"l:Chouquette, the group is called “MINUS JUICER”","D:BUT HE WAS ALL ALONE IN THE TITLE!","O:Hello everyone! What a lovely group name. I’m not offended. Not at all. 🍊",'J:…'),[
 ["Tell the truth","Sorry. We were a little scared of you.",G("O:Of ME? I collect spoons.","l:Spoons?! Show us!",'React:🥄'),0,5,0,"340 photos of spoons. The group has never been happier."],
 ["Make up an excuse","“Minus Juicer” is a cocktail recipe.",G("O:Of course. And is it any good, this cocktail, without me?","C:he’s toast","O:I’m bringing a pie."),0,-2,26,"He brought a pie. Written on it: “No hard feelings (some).”"],
 ["Rename the group","(you rename the group)",G("S:You renamed the group “Plus Juicer”","O:Thank you. Truly. There’s a tear in my eye, and it’s pure citrus.","S:Captain Keyboard renamed the group “The creators (minus Juicer)”"),0,2,16,"He found it very funny. Politely."]]);
une('gc8',()=>S.lt.gc7&&S.peak>=2e7);
GW('gc9',...gCre,mCre,G("l:We didn’t know. About Mister Nice. Nobody knew.","C:he gave me a watch","X:ME TOO","J:ME TOO. IT RUNS SLOW.","D:i used to hold mine to my ear so it’d be less scared","l:How many can we sell, if it all goes to the real shelter?","C:eleven watches.","X:TWELVE. I HAD TWO."),()=>S.lt.gc1&&!!S.pr.fall);
GW('gc10',...gCre,[...mCre,'Enzo'],G("S:Maxi Concept added Enzo",'E:YOOOOO',"E:IT’S THE FAMOUS PEOPLE GROUP","E:I’M IN THE FAMOUS PEOPLE GROUP","C:who added him","E:THIS IS SO COOL","E:can i invite lolo","l:He’s so cute 🥺","C:he’s sent 41 messages",'E:42',"S:Captain Keyboard muted the group"),()=>S.lt.gc4&&S.enz.st>=3);
GQ('gc11',...gCre,mCre,G("l:Serious question. You’re huge now.","C:like, really huge","X:BIGGER THAN MY BUDGET","l:Are you staying in the group?","D:IF HE LEAVES I’LL CRY AND I CRY VERY LOUD"),[
 ["Stay, obviously","This is the first thing I read in the morning",G('l:💛💛💛',"J:I’M CRYING. IT’S CARDIO.",'React:❤️'),0,7,0,"They dug up your first voice note. 4 min 12. They all listened again."],
 ["Stay, and film it","I’m staying. And we’re making a video of it, all of us.",G("X:THE BIGGEST CONCEPT IN THE WORLD","C:it’s just us on a couch","X:YES"),0,3,42,"An hour on a couch. Nobody wanted it to end."],
 ["Sell access to the group","Do you know what people would pay to read this?",G('C:…',"S:Lola Positive deleted 4,000 messages","l:There."),95,-9,0,"You sold the screenshots. The group went quiet for a while."]]);
une('gc11',()=>S.lt.gc7&&S.peak>=1.2e8);
/* ---------- on ne dit rien à Baby ---------- */
const gBab=['g-bab',"Nobody tell Baby"],mBab=['Lola Positive','Maxi Concept',"Captain Keyboard"];
GQ('bb1',...gBab,mBab,G("S:Maxi Concept created the group","X:RULE #1: we tell Baby Pool NOTHING","C:he posted my slippers","l:He posted my breakfast. At 6 AM. I was on the 4th floor.","X:so we talk HERE. Where it’s safe.","l:Got any secrets? They won’t leave this chat. 🤫"),[
 ["Share a real secret","I still sleep with my teddy",G('l:Oh 🥹','C:respect',"X:does he have a name?"),0,3,0,"The next day, Baby Pool posted: “SPOTTED: the teddy.” Weird.",'L'],
 ["Say something random","I’m allergic to Wednesdays",G("X:IS IT SERIOUS?","C:it clears up on thursday",'React:😂'),0,0,22,"The next day, Baby Pool’s headline was: “HIS WEDNESDAY AGONY.” Weird."],
 ["Get suspicious","How many people are in this group?",G('X:4 !',"C:i’m counting 5","X:that’s me, I count double"),0,4,0,"They didn’t look into it any further. You did."]]);
une('bb1',()=>S.lt.gc1&&S.peak>=1.5e5&&!!S.lt.bpS);
GW('bb2',...gBab,mBab,G("C:he posted everything again. HOW does he do it.","X:are our houses bugged?","l:I changed my locks.","C:i took my keyboard apart","X:I MOVED","b:oh my, this is just incredible, who could it possibly be 💦","l:I know, right.","C:weird","X:so weird"),()=>S.lt.bb1&&S.peak>=3e5);
GQ('bb3',...gBab,[...mBab,"Baby Pool"],G("C:wait","C:who said “💦” yesterday",'l:…','X:…',"b:nobody 💦","C:BABY?!","b:I’ve been here from the start. I came up with the group name.","l:To be fair, it was a good name."),[
 ["Kick him out","Baby, out",G("S:You removed Baby Pool","S:An account named “Not Baby” joined the group","X:Welcome!!!"),0,-2,22,"Everyone loves “Not Baby.” He brings croissants."],
 ["Keep him","Stay. But you post nothing.",G("b:…NOTHING nothing?","l:Nothing.","b:Nobody’s ever kept me in a group before. (I’m crying, I’m not posting it)"),0,6,0,"He posted nothing for three days. He nearly exploded.",'L'],
 ["Use him","What if we only fed him fake news?",G("b:I can READ this","X:RELEASE THE DRAGON RUMOR","b:what dragon 👀"),0,-1,38,"“THEY HAVE A DRAGON”: a historic week for everyone."]]);
une('bb3',()=>S.lt.bb2&&S.peak>=8e5);
GW('bb4',...gBab,[...mBab,"Baby Pool"],G("S:Maxi Concept created the group “Nobody tell Baby 2”","X:finally, some privacy","C:finally","l:Phew.",'b:ouf','X:…','C:…',"b:oops 💦"),()=>S.lt.bb3&&S.peak>=5e6);
/* ---------- pixels, on dort pas ---------- */
const gPix=['g-pix',"Pixels, nobody sleeps"],mPix=["Captain Keyboard","Grandpa Gamepad","Fork"];
GQ('pxG',...gPix,mPix,G("S:Captain Keyboard created the group","C:ok team. we defend. nobody sleeps.","P:WHAT IS A PIXEL. CAN YOU EAT IT?","g:BRO i’m swimming over, be there in 40 minutes","C:it’s on the internet","g:swimming anyway","C:you, what are you doing?"),[
 ["Take the night shift","I’ll take the night. Alone.",G("C:a HERO","P:I AM FAXING YOU SOME HERBAL TEA",'React:☕'),0,3,14,"You counted 4,000 pixels. Number 2,317 was looking at you."],
 ["Train Grandpa","Grandpa, click the red square",G("P:WHICH ONE. I CAN SEE MY REFLECTION.","C:he painted his screen","P:IT LOOKS LOVELY"),0,5,0,"He painted it all with nail polish. His screen is gorgeous."],
 ["Send Fork in as a spy","Fork, infiltrate Team Tortilla",G("g:ALREADY DID. they’re super nice","C:fork NO","g:they made a tortilla"),0,-1,26,"He came back with their plan, and a slice for everyone."]],()=>{if(S.q?.k==='pix')qNext()});
GW('pxW',...gPix,mPix,G("C:it’s over. we can sleep.","P:SLEEP? I JUST FIGURED OUT HOW TO CLICK","g:i made it!!! i’m here!!! where is it?","C:it was yesterday","g:SO COOL when’s the next one","P:I BOUGHT 11 NAIL POLISHES"),()=>S.qd.pix!=null&&S.q?.k!=='pix');
/* ---------- live caritatif ---------- */
const gZev=['g-zev',"Charity live, who’s bringing cables?"],mZev=["Captain Zero",'Lola Positive','Chouquette'];
GQ('zvG',...gZev,mZev,G("Z:Hello team! 54 hours. One cape each. Who’s bringing cables?","l:I’ve got cupcakes and string lights! 🧁","D:CABLES ARE ON ME, GORGEOUS PEOPLE!","Z:Do you know what a cable is?","D:NO BUT I’M BRINGING LOADS!","l:We should plan for other cables.","Z:What about you, what are you bringing?"),[
 ["Cables, just in case","Cables. I know Chouquette.",G("l:Thank you 🙏","Z:A man who plans ahead. You get the big cape.","D:HE KNOWS ME!!!"),-20,5,0,"Chouquette brought 40 jump ropes. He was so happy that nobody said a word."],
 ["Mom","My mom. She made 60 crêpes.",G("Z:SIXTY?","l:I love her already",'React:🥞'),0,4,18,"Mom lasted all 54 hours. Nobody dared fall asleep in front of her."],
 ["Ideas for pledges","I have ideas for pledges. Bad ones.",G("Z:The worse they are, the more people give.","l:I am NOT shaving my head.","Z:I am. Already done."),0,1,28,"He’d shaved it before it even started."]],()=>{if(S.q?.k==='zev')qNext()});
GW('zvW',...gZev,mZev,G("Z:We did it. I’m asleep. Thank you. Zzz","l:Is he sleep-texting?","Z:zzzzzz yes","D:HEY THERE GORGEOUS PEOPLE!!!","l:Shh! He’s sleeping.","D:hey there gorgeous people (whispering)","Z:zzz hi chouquette zzz"),()=>S.qd.zev&&S.q?.k!=='zev');
/* ---------- trottinettes, c'est du sérieux ---------- */
const gTro=['g-tro',"Scooters are serious business"],mTro=["Juicer","Fork",'Maxi Concept','Enzo'];
GQ('tqG',...gTro,mTro,G("O:Hello everyone. Only one rule: we overtake politely.","X:I PUT A ROCKET ENGINE ON MINE","O:Then a second rule: no rockets.","g:i’m scootering over from Lisbon, just warming up","E:I PUT FLAME STICKERS ON MINE","E:flames make it go faster","O:That’s… scientifically charming. And you, what’s your strategy?"),[
 ["Ask Enzo for stickers","Enzo, got any flames left?",G("E:YES!!! I HAVE 200!!!","X:I WANT SOME TOO","O:…A small one, for me. Discreet."),0,4,10,"Everyone has flames. Juicer has one, under his shoe."],
 ["Trash-talk everyone","I’ll wait for you at the finish line. With a coffee.",G('g:OHHHHH',"X:THE ROCKET’S GOING BACK ON","O:I accept the challenge. With great respect. And speed."),0,-1,32,"Juicer trains at night now. Politely."],
 ["Study the track","Turn 3 is tricky. I’ll send you all a map.",G("O:You’re helping your rivals? How classy.","X:did he say MAP? I’m building turn 3 in my yard"),0,3,0,"Your team pulled ahead. Maxi no longer has a yard."]],(m,g)=>{if(S.q?.k==='tro'){S.q.v+=[1,0,2][g];qNext()}});
GW('tqW',...gTro,mTro,G("O:Congratulations, everyone. I loved every inch.","X:my rocket left without me","E:I PASSED A GROWN MAN","g:just got to Bordeaux! did it start?","O:It’s over, my friend.","g:guess i’ll turn around then","E:it was the BEST DAY OF MY LIFE","E:after my birthday","E:no before"),()=>S.qd.tro&&S.q?.k!=='tro');
