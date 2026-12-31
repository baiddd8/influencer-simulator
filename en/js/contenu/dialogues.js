/* ========== DIALOGUES ==========
 Pour chaque situation, 6 entrées dans l'ordre des réponses : [message envoyé, réponse de la personne, contexte]
 - réponse absente : le texte de la situation est déjà une réponse, il va dans la bulle
 - réponse écrite : le texte de la situation devient du contexte, hors bulle
 - réponse null : la personne ne répond pas ; contexte écrit : remplace le texte de la situation */
const SAY={
mumA:[["Mom, this is my real job now. Promise."],["Tell her to subscribe, it helps me!"],["Yeah yeah. Hey, any lasagna left?"],["By the way… could you lend me a little something?","This is the last time.","It’s the fourth last time."],["Can’t talk, I’m on a call"],["Oh no, that wasn’t me. Just someone who looks like me."]],
mumB:[["Thanks Mom, you’re the best"],["You know you’re my first fan, right?","Hold on, I’m printing this."],["I’ll come by tonight and show you how the app works","Okay. What’s the red button?"],["What if we did a video together?","What do I wear? I’m going to the hairdresser."],["Mom, please stop commenting",null,"She read your message. She commented anyway."],["I muted you, nothing personal","What’s muted? Is it good?"]],
mumC:[["Pick up, I’m calling you!","Hold on, let me turn down the TV."],["I’m coming Sunday. I’ll bring a cake.","Get one without nuts, your father’s being picky."],["Check your doorstep, I had something delivered","Oh, you shouldn’t have! What is it?"],["I got you an assistant to help you day to day","Now HE is polite. He cleared the table."],["Do you mind if I talk about it in a video?","Talk about what? Hello?"],["Take it up with my agent, he runs my calendar","Your agent. Okay."]],
cous:[["You’ll get paid, promise. In real money.","YES. I already have a list."],["You’re a genius, never change","I know. I’m skipping chemistry to make two more."],["Ask your mom, she’s the one who decides","She wants to talk to you. She has a spreadsheet."],["Do your homework first, then we’ll see","You’re not my mom. But ok."],["You’re paid in exposure, that’s even better","How much is exposure in euros?"],["Listen, I’m gonna have to let you go","Oh yeah? Ok. Ok ok ok."]],
pote:[["Yes that’s me, and I fully own it","Respect bro"],["Haha yes! Subscribe then","Done. Hang on, let me do the other two."],["Sorry, who is this?","It’s Thomas.","It’s always Thomas."],["Long time no see! Wanna grab coffee?","Totally! I actually have a little offer for you."],["What about you, what do you do? Still nothing?",null],["An autograph? That’s €5","Are you serious right now?"]],
vois:[["You’re right, sorry. Turning it down right now.","Thank you. Do you like tomatoes?"],["I’ll drop off some earplugs tomorrow morning","How thoughtful of you."],["Would you like to be in the next video?","Do I need to be angry? I already am."],["It’s art, Mr. Prigent","Very well. I make some too."],["Could you say that again, closer to the window?","Why is your phone propped up like that?"],["SUBSCRIBE MR. PRIGENT","I’m writing down the time."]],
fan1:[["Thank you, really. That means a lot.","OMG a reply"],["Sending you a little voice note, listen","I listened to it 14 times. Okay, 15."],['👍',"What does that thumb mean? Good? Meh?"],["Stay strong","You stay strong too!","Classic. Effective. Empty."],["You should check out my T-shirts, here’s the link","Oh… ok. I’ll take one."],["BEEP BOOP. I AM A ROBOT.","lmao. i mean i hope"]],
tro0:[["Turn left in 200 meters","ok that one was good"],["Thanks for your loyalty, it means a lot","uh. you’re welcome?"],[null,"HELLO","He brought it up in therapy."],["Okay, blocked. Safe travels.",null],["WHO DO YOU THINK YOU ARE, TARTINE?","thanks, that’s all i needed"],["Guys, go say hi to him for me","pls stop"]],
ex:[["You’re right. I’m deleting the video tonight, sorry.","Thanks. That’s more than I expected."],["Can we talk about it on the phone? Calmly.","Yes. I’d like that."],["That was a different toxic person, promise","A different one who also has a parrot?"],["What if I gave you a cut of the revenue?","How much?"],["Part 2 drops tomorrow, by the way","You wouldn’t dare."],["I made “Team Me” T-shirts. Are you a medium?",null]],
bot:[["Ok, I’ll take the basic pack","Payment received! Olga is coming. Olga is coming. Olga is coming."],["I’ll take the version with comments","Excellent choice dear friend. Beautiful car photo!"],["You’re a robot, right?","No. I own several knees.","He sent a photo of his knees. There were three."],["The pictures with traffic lights? Hang on, I’ll do it for you.","Thank you human. I mean: thank you fellow human."],["I’m reporting you","No problem dear friend. See you tomorrow under another name."],["Would you answer a few questions face to camera?","I have no face. But yes."]],
frig:[["I’d love to, let’s go","Great! The carrot ships tonight."],["Okay, but I’m cooking for real, no cuts","No one has ever asked us that before."],["I’m in, but we need to talk about the number","We can go up. And add a carrot."],["What if you paid me in vegetables?","Our intern is crying tears of joy. Do you like parsnips?"],["Thanks, but no thanks","Too bad. We’ll let the carrot know.","The carrot is offended."],["Sorry, it doesn’t fit my image","Noted. What is your image, again?"]],
vpn:[["Works for me, send the contract","Perfect. Don’t look behind you."],["Ok, but I’m shooting it as a conspiracy skit","We love it. A bit too realistic, even."],["I’ll do it for double","Okay."],["I can read it, that’s about it","That’ll do. What matters is the fear in your eyes."],["No thanks, I’d rather not"],["Before I answer: who funds you?","Great question. We will answ"]],
form:[["I’m all in! When do we announce it?","Yesterday. Mindset is yesterday."],["Ok, and I can say it changed my life","It’s not a lie, it’s an early truth."],["I want 50% of sales","You get the mindset.","He wept with pride."],["Not sure yet, I’ll just follow you for now","The lion is never “not sure yet”. The lion charges."],["No, it’s not for me","That’s your comfort zone talking.","He sent the same line to 4,000 people."],["I’m making a video about your course. Any comment?","Can we work something out? Hello?"]],
land:[["Send it all, I’m unboxing all 200!","Already shipped. Move the furniture."],["What if I tried it all on at once?","Legal says no. Marketing says YES."],["I can do one story, that’s it","A story works for us. Try not to move."],["Only if it’s recycled","Everything’s recyclable if you believe."],["I’ll pass, thanks","Too late, the delivery guy’s downstairs."],["I’d rather teach people to repair their clothes","Repair? Is that a brand?"]],
refu:[["I’m sending you a donation right now","Oh. Several of us are crying at the front desk. Thank you."],["I’ll be there tomorrow, all day","Wear old pants! Biscotte is waiting for you."],["I’m sharing your post in my story","Thank you so much, the phone’s already ringing."],["Can I borrow a dog for a photo?","Uh… one hour, then. And he gets breaks."],["Sorry, I don’t work for exposure","It was for the dogs, not for us."],["Please find my rate card attached","We have 34 dogs and €212 in the bank."]],
prof:[["I’ll be there! Just tell me what day.","Thursday, 2 p.m. Don’t be late, for once."],["I’m giving your video club a camera","I take back what I said in 2012. Some of it."],["Can I do it over video call?","We’ll try. The wifi is behind the radiator."],["I’ll send my little cousin, he knows everything","Enzo? He’s in the third row. He’s asleep."],["Happy to. I’ll send you my rates.","Your… rates."],["Remember that 4 out of 20?","Perfectly. It was generous."]],
hate:[["Brigitte, I’d be bored without you","Fine. That one was funny."],["What would you change, if you were me?","Sit down. I have notes."],[null,"Your silence is very poorly edited."],["Can I pin your comment?","Go ahead. No spelling mistakes this time."],["You want to settle this in front of everyone?","I was in choir. I have lungs."],["Everyone’s about to find out your full name","You wouldn’t do that."]],
mob:[["Ok, I’ll say it’s 100% free","Perfect. Whatever you do, don’t say “gems”."],["I’ll play it on a live, for real, okay?","You mean… open the game? Bold."],["Okay, but I want a hotter hero","We’re adding abs. A lot of abs."],["10 seconds of ad, not one more","10 it is. Talk fast."],["No thanks","Too bad. There was a legendary hero with your name on it.","The hero has been renamed “Kevin the Blazing”."],["I’d rather explain to my followers how gems work","Wait. Explain how?"]],
card:[["Okay, I’ll drink one. Just one.","Our lawyer can breathe again."],["I’ll present the “Monday” flavor","Nobody has ever picked “Monday”. We admire you."],["One? I’m drinking four.","The lawyer just left the room."],["Oops, I dropped it","Don’t touch anything. The floor will handle it. Or not."],["Thanks, I’m more of an herbal tea person","Herbal tea? What dosage is that?"],["Can I read the ingredients out loud?","No one has ever made it to the end."]],
plag:[["You’re right. I’ll credit you and apologize publicly.","I was expecting a lawsuit. Thank you. The duck says thanks too."],["We split the video’s revenue, 50/50","Hold on, I’m sitting down."],["What a funny coincidence, huh?","There’s the same stain on the fridge."],["What if we shot the sequel together?","Seriously? I’ll bring the duck."],["Nobody owns an idea","Ok. I made a comparison, you’ll see."],["I’m having your video taken down, sorry","You’re deleting MY video? I have the originals."]],
mair:[["I’d love to come!","Wonderful. We’ll get out the good scissors."],["I’m coming, and I’m filming everything","Even the speech? It’s 50 minutes long."],["I can’t make it, but I’ll send a video","How kind. The projector is from 1994."],["Depends. What’s on the buffet?","Turnip. In three forms."],["Sorry, where is that exactly?","You drove through it three times this year."],["I’ll come, but for a star’s fee","We will convene the town council. Urgently."]],
rug:[["I’m in. To the moon!","TO THE MOON! (Do not call us back at this number.)"],["What if we launched MY coin, with my face?","We love your face. We’ve already sold it twice."],["I can mention it discreetly","Discreet is our middle name. Our first name is fake."],["I don’t care about the crypto, I want to keep the rug","The rug? It’s all we own."],["No thanks, I’m good","Too bad, we were just leaving. By boat."],["I’m going to warn my followers","Warn them about what? There is no site. Go check."]],
casi:[["Uncle, here I come","Uncle knew. Sit down. You’re going to win."],["Okay, but at 3 a.m.","Uncle never sleeps."],["What if Uncle doubled the stakes?","Uncle doubles. Uncle always doubles."],["I’d like to speak to Uncle directly",null],["No, that’s not me","Uncle is disappointed. Uncle doesn’t forget.","Uncle sent a pen anyway."],["I kept the rigged script. I’m showing it tonight.","What script. What Uncle. Who are you."]],
sav:[["Happy to, I like the idea","Great. We’re sending you soap. It washes."],["Yes, and I’d like to tour the workshop","The boss is putting on a shirt. He never wears one."],["I’ll give you the friend discount","We didn’t see that coming. We’ll engrave your name on it."],["I’m in! Can I add glitter?","No."],["Not this time, but thanks for thinking of me","Thank you for replying. All the best.","Good people."],["You’re a bit small for me, sorry","We understand. There are nine of us, you know."]],
jour:[["Ask away, I’ll answer everything","Everything? People usually hang up on us."],["I’ll open up my stats for you","There are… a lot of Olgas in here."],["My team will get back to you","Your team just replied “sup”."],["As Einstein said: subscribe","We’ll print that word for word."],["How much for a nice article?","Our advertising department will call you within the minute."],["Publish that and you’ll be hearing from me","Is that a statement? Thanks, we needed a headline."]],
luxe:[["It would be an honor","Good. We find the word “honor” acceptable."],["Can I wear it to the supermarket?","To the… Pardon us, someone just fainted."],["And I keep the jacket after?","No. It wouldn’t keep you either."],["Quick question: is it real?",'…'],["It’s too expensive for my community, I’d rather decline","We had never heard that word before. “Too.”"],["Of course, send it over!","It is leaving under escort."]],
tele:[["Where do I sign?","Here, here, and where it says “crocodile”."],["Yes, but I’m staying myself","We’ve never tried that. Come on in."],["Sure, if I can bring toothpaste","One tube. To share."],["I’m not free, but I know someone","Same height? Same smile? Perfect."],["Honestly, TV is dead","You’re on the air right now."],["That’s sweet, but no","No problem. We’ll call Kevin back."]],
tatt:[["Thank you, really. But take care of yourself too.","Nobody’s ever said it to me like that."],["Want to tour the studio?","I’M ALREADY DOWNSTAIRS. I mean, figure of speech."],["Let me see!","Photo sent. It’s swollen, that’s normal."],["I’ll send you a signed photo","Thank you!! Does it come in ceiling size?"],["Have you heard of the “Ultimate Fan” membership?","Lifetime? I’ll take lifetime."],["Hang on, I’m telling this one on a live","Oh. Okay."]],
impo:[["You’re right, I’ll pay it all","This is unusual. Thank you. Have a nice day."],["Could you help me fill this out properly?","Gladly. I made a spreadsheet."],["The parrot really does work, you know","Very well. We will hear his testimony."],["Could I get a little more time?","Of course. We know where to find you."],["I’m moving, actually. Somewhere sunny.","We have an office there too."],[null,"We received a read receipt."]],
mini:[["Of course, tell me when we shoot","Tuesday. The minister bought a baseball cap."],["Yes, and I’ll do it for free","That’s rare. There’s a form for that."],["Can I pick the music?","The minister suggests the accordion."],["Send me the script, I’ll read it first","Gladly. We used “lit” a lot."],["Thanks, but I don’t do politics","We completely understand."],["Okay, if you make me minister","One moment, please."]],
cire:[["Put me next to Napoleon","Very well. He’ll be shorter than you, he’s going to sulk."],["Near the restrooms, there’s more foot traffic","In thirty years, nobody had thought of that."],["Can we touch up the chin a little?","A little how? A little Napoleon?"],["I’m sending my actual sweater for the statue","It smells like the studio. The public will love it."],["I want a museum wing in my name","We’ll have to move someone. Or an era."],["Thanks, but I’d rather stay flesh and blood","Fine. We have a backup plant."]],
oeuf:[['…','…'],["I’m going to pass you, you know",null],["Question: are you raw or hard-boiled?",null],["Wanna do a video, just the two of us?",'.'],["I have a frying pan, and I know how to use it",null],["I’ll leave you alone. Respect.",'…']]};
/* invitations de créateurs : ce que tu envoies vraiment */
const SAYI=[["Totally, when do we film?","On my way! What snacks do I bring?","Yes, but I’m making the thumbnail"],["I’m interested. Is there a budget?","My agent will send you a quote today"],["Can’t right now, sorry","I’m on a little creative break, some other time","Honestly, your channel’s a bit small for me"]];
/* ========== ÉQUILIBRE DES RÉPONSES ==========
 Six réponses par situation, dans l'ordre : [argent, karma, abonnés, effets]
 argent et abonnés en secondes de revenus ou de croissance ; abonnés négatif =% perdu
 Effets. D : laisse une casserole · L : ralentit ta croissance 3 min · F : marques fâchées 10 min
 P : ta cote monte 10 min · R : peut payer plus tard · N : à payer plus tard, plus cher
 Règle : aucune réponse ne doit être meilleure que les autres sur tous les plans. */
const BAL={
mumA:[[0,3,0,'L'],[0,-2,25],[15,-1,0],[35,-4,0],[0,-3,30],[0,-1,15]],
mumB:[[0,3,0],[0,2,12],[0,6,0,'L'],[-10,-1,50],[0,-3,0,'P'],[0,-5,30]],
pote:[[0,1,15],[0,-1,28],[0,-2,0,'P'],[-10,4,0],[0,-5,45],[12,-3,0]],
fan1:[[0,4,0],[0,5,10,'L'],[0,-1,0,'P'],[0,1,12],[18,-4,0],[0,-1,25]],
tro0:[[0,-1,35],[0,4,0],[0,1,12],[0,0,18],[0,-5,50,'D'],[0,-9,75,'D']],
oeuf:[[0,3,20],[0,-2,60],[0,-1,40],[-30,1,70],[0,-10,110,'D'],[0,6,0]],
mumC:[[0,6,0,'L'],[-25,7,0,'L'],[-60,4,0],[-35,2,0],[0,-6,70,'D'],[25,-5,0]],
cous:[[-20,5,0],[0,-3,35],[-12,2,0],[0,5,0,'L'],[15,-4,0],[25,-5,0]],
vois:[[0,5,0,'L'],[-10,4,0],[-8,0,35],[0,-3,20],[0,-7,75,'D'],[10,-5,30]],
ex:[[0,7,-.6],[0,4,0,'L'],[0,-3,25],[-35,4,0],[0,-8,85,'D'],[50,-6,0,'D']],
bot:[[-50,-6,130,'D'],[-80,-9,190,'D'],[0,1,0],[0,-2,20],[0,4,-.4],[-25,2,35]],
frig:[[40,-2,0],[22,1,0],[62,-3,-.3],[0,2,0,'R'],[0,4,0,'F'],[0,1,15,'F']],
vpn:[[50,-3,0],[42,-4,25],[80,-5,-.4],[30,-1,0],[0,4,0,'F'],[0,2,30,'F']],
form:[[90,-9,0,'D'],[120,-12,0,'D'],[105,-10,-.5,'D'],[0,-1,12],[0,4,0,'F'],[-30,6,40,'F']],
land:[[75,-7,0,'D'],[60,-7,35,'D'],[30,-3,0],[18,1,0],[0,4,0,'F'],[0,4,15,'L']],
refu:[[-70,10,0],[0,8,0,'L'],[0,2,12],[0,-4,45],[0,-7,70,'D'],[45,-9,-.8,'D']],
prof:[[0,6,0,'L'],[-55,9,0],[0,2,8],[0,-2,20],[35,-5,-.3],[0,-4,45]],
hate:[[0,-2,35],[0,5,0,'L'],[0,2,-.2],[-20,2,25],[0,-7,70,'D'],[0,-9,90,'D']],
mob:[[70,-6,0,'D'],[30,0,10,'L'],[62,-4,0],[35,-2,0],[0,4,0,'F'],[0,3,30,'F']],
card:[[45,-2,0],[40,-4,20],[55,-6,40,'L'],[-15,0,30],[0,4,0,'F'],[0,3,25,'F']],
plag:[[0,7,-.4],[-50,9,0],[25,-4,0],[0,3,20,'L'],[35,-7,15,'D'],[60,-12,0,'D']],
mair:[[10,4,0,'L'],[10,0,40],[0,2,6],[18,-1,0],[0,-4,50],[60,-7,0,'D']],
rug:[[180,-15,-1,'D'],[250,-20,-2,'D'],[90,-9,0,'D'],[-30,1,25],[0,5,0,'F'],[0,6,30,'FL']],
casi:[[200,-17,0,'D'],[150,-13,0,'D'],[240,-20,-1,'D'],[0,-1,10],[0,6,0,'F'],[0,8,30,'FL']],
sav:[[45,1,0],[30,4,0,'L'],[15,5,0,'R'],[50,-3,15],[0,0,18],[0,-4,0,'P']],
jour:[[0,4,15,'L'],[0,8,-.6,'F'],[0,-1,0,'P'],[0,-3,35],[-80,-6,80,'D'],[0,-7,55,'D']],
luxe:[[95,-1,0],[70,-3,45],[110,-4,0],[50,0,15],[0,5,15,'F'],[150,-11,0,'D']],
tele:[[60,-2,35,'L'],[25,3,15,'L'],[75,-3,0],[45,-5,30],[0,-3,45],[0,4,0]],
tatt:[[0,6,0,'L'],[0,4,18,'L'],[0,-1,28],[-10,3,0],[45,-8,0,'D'],[0,-10,65,'D']],
impo:[[-120,8,0],[-85,5,0,'L'],[-55,-1,30],[0,0,0,'N'],[110,-14,0,'D'],[30,-8,0,'D']],
mini:[[10,6,0,'L'],[-25,9,0],[0,1,35],[30,2,0],[0,0,0,'P'],[0,-4,45]],
cire:[[-30,1,30],[10,0,25],[-20,0,0,'P'],[0,4,0],[85,-8,0,'D'],[0,1,12]]};
{const q=(k,g,i,o)=>{Object.assign(MK[k].o[g][i],o)};
q('refu',2,0,{4:"Screenshot posted. Ouch, but everyone’s talking about you."});
q('mair',2,0,{4:"It’s where 900 of your followers live. The rest of the Internet had a good laugh."});
q('hate',2,1,{0:"Make a compilation of her typos",4:"It’s 11 minutes long. Brigitte was right about the comma, though.",5:"made a compilation of Brigitte’s typos"});SAY.hate[5][0]="I’m making a compilation of your typos, you’ll laugh";
q('tatt',2,1,{0:"Tell his story on a live",4:"Record audience. He was watching too.",5:"exposed a fan on a live"});
q('bot',2,0,{4:"Your report was reviewed by another robot. Your own bots unfollowed you, in solidarity."});
q('impo',1,1,{4:"Granted. With a smile that chilled you to the bone."});
for(const k in BAL)MK[k].o.flat().forEach((o,i)=>{const[c,ka,f,x='']=BAL[k][i];o[1]=c;o[2]=ka;o[3]=f;if(!x.includes('D'))o[5]=undefined;else if(!o[5])throw Error("skeleton without text "+k+i);o[6]=x.replace('D','')})}
/* tendance affichée avant de choisir ; les vrais chiffres viennent après */
const EXT={L:['neg',"growth slowed 3 min"],F:['neg',"brands mad 10 min"],P:['pos',"your clout rises 10 min"],R:['pos',"may pay off later"],N:['neg',"you’ll pay for it later"]};
/* plus ta réputation est haute, plus il est difficile de la faire monter encore */
/* plus ton karma est haut, plus il est dur à monter */
const kGain=d=>d<=0?d:Math.max(.1,Math.round(d*(S.karma>=90?.08:S.karma>=75?.18:S.karma>=55?.32:S.karma>=35?.5:.8)*10)/10);
const step3=(v,a,b)=>v<=a?1:v<=b?2:3;
function trend3(o){const r=[],add=(n,v,s)=>{if(v)r.push([v>0?'pos':'neg',n+' '+(v>0?'+':'−').repeat(s)])};
 add("Money",o[1],step3(Math.abs(o[1]),30,80));add("Followers",o[3],o[3]>0?step3(o[3],25,55):step3(-o[3],.4,.9));{const k=kGain(o[2]);add('Karma',k,step3(Math.abs(k),3,7))};
 if(o[5])r.push(['neg',"leaves a skeleton"]);for(const x of o[6]||'')EXT[x]&&r.push(EXT[x]);return r}
/* ---------- pictogrammes : abonnés, karma, argent, amitié ---------- toujours à droite du texte */
const PIC={ab:["followers",'<circle cx="12" cy="7.600" r="4.600"/><path d="M3 21.500c0-5.600 3.700-8 9-8s9 2.400 9 8z"/>'],
 ka:['karma','<circle cx="12" cy="12" r="9.400" fill="none" stroke="currentColor" stroke-width="1.800"/><path fill-rule="evenodd" d="M12 2.600a9.400 9.400 0 0 1 0 18.800 4.700 4.700 0 0 1 0-9.400 4.700 4.700 0 0 0 0-9.400zM12 14.900a1.800 1.800 0 1 0 .01 0z"/><circle cx="12" cy="7.300" r="1.800"/>'],
 ar:['argent','<path fill-rule="evenodd" d="M12 1.800a10.200 10.200 0 1 0 0 20.400 10.200 10.200 0 0 0 0-20.400zm3.900 5-1.300 2.100c-2.300-1.500-4.500-.6-5.100 1.200h4.300v1.700H9.200v.9h4.600v1.700H9.500c.7 1.800 2.900 2.600 5.200 1.100l1.300 2.100c-3.900 2.500-8.300.7-9.200-3.200H5.500v-1.700h1.100v-.9H5.500v-1.700h1.300c.9-3.900 5.400-5.700 9.100-3.300z"/>'],
 am:["friendship",'<path d="M12 21.300C-1.500 12.600 4 2.700 9.300 3.900c1.300.3 2.200 1.200 2.700 2.200.5-1 1.400-1.900 2.700-2.200C20 2.700 25.500 12.600 12 21.300z"/>']};
const pic=k=>`<svg viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="${PIC[k][0]}">${PIC[k][1]}</svg>`;
const PICK={"Followers":'ab',"followers":'ab',Karma:'ka',karma:'ka',"Money":'ar','€':'ar',Amitié:'am'};
/* « Karma ++ » devient une pastille sans chiffre, « −4 karma » une pastille avec son chiffre ; rien si le texte parle d'autre chose */
const picT=x=>{x=String(x);let m=x.match(/^(Followers|Karma|Money|Friendship)\s*([+−])[+−]*$/)||x.match(/^()([+−])\s?friendship$/);
 if(m)return`<i class="po ${m[2]==='+'?'pos':'neg'}">${m[2]}${pic(PICK[m[1]]||'am')}</i>`;
 m=x.replace(/([+−])\s?€(\d[\d.,]*[KMBTa-zQ]*)$/,'$1$2 €').match(/^(.*?)\s*([+−])\s?(\d[\d\s.,]*(?:[a-zA-Z%]{1,2}\s)?)\s?(followers|karma|€)$/);
 if(m&&!/[:,]/.test(m[1]))return`<i class="po ${m[2]==='+'?'pos':'neg'}">${m[1]?`<span>${m[1]}</span>`:''}${m[2]}${m[4]==='€'?'€':''}${m[3].trim()}${pic(PICK[m[4]])}</i>`;
 m=x.match(/^([+−])\s?friendship\s*:?\s*(.*)$/);return m?`<i class="po ${m[1]==='+'?'pos':'neg'}">${m[1]}${m[2]?`<span>${m[2]}</span>`:''}${pic('am')}</i>`:''};
const tchips=l=>`<span class="chips">${l.map(x=>picT(x[1])||`<i class="chip ${x[0]}">${x[1]}</i>`).join('')}</span>`;
/* avant de choisir : on voit ce que ça touche, jamais combien ; « ? » quand ça peut mal tourner */
const apercu=c=>{const l=[...new Set(c.match(/<i class="po .*?<\/i>/g)||[])];if(/risky|lose it all|50.50/.test(c)&&!/low risk/.test(c))l.push("<i class=\"po\" role=\"img\" aria-label=\"risky\">?</i>");return l.length?`<span class="pt">${l.join('')}</span>`:''};
/* le rappel des pictos et du karma : pour les trois premières réponses de la toute première partie, puis plus jamais */
const aideM=()=>S.answered<3&&!S.rec;
const LEGP=()=>`<p class="legp">${Object.keys(PIC).map(k=>`<span>${PIC[k][0][0].toUpperCase()+PIC[k][0].slice(1)}${pic(k)}</span>`).join('')}</p>`;
