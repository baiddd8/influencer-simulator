/* ========== LES SUITES : ce que tes choix d'avant changent ==========
   Camille sur quatre parties, et ce que deviennent ceux qui t'ont déjà raconté leur histoire. Tout lit la mémoire (memoire.js). */
const SU=(k,n,c,x,o,say,cond,f,o2)=>{QM(k,n,c,x,o,say,f,o2);STORY[k]=[1,()=>!S.lt[k]&&!dejaVu(k)&&cond()]};
const KM={av:'photo'},KC='#d9486e';
/* ---------- Camille, partie 1 : l'ambiance est glaciale ---------- */
SU('km1','Camille',KC,["I sorted the photos. Your eyes are closed in 41 out of 43. Just like when I used to talk to you."],
 [["Apologize for real",0,7,0,"She lowered her camera. She said “noted”. For Camille, that’s huge."],["Ask for a touch-up",0,-2,18,"She opened your eyes in editing. Too much. You look terrifying."],["End the contract",0,-9,25,"She turned in her badge. She kept the 43 photos."]],
 [["You’re right. I wasn’t listening. I’m sorry.","…Stand up straight. Let’s retake it."],["Can you open my eyes in editing?","Nobody ever has."],["I think we should stop here, Camille","Again? Fine. This time, I’m keeping the charger."]],()=>S.staff.photo&&S.peak>=9e3,m=>{if(m.o[m.s][0]===2)camPart('message')},KM);
SU('km2','Camille',KC,["Work question. Can I keep a photo of the two of us? It’s for a thing of mine. Not to cry over. Well, not only."],
 [["Give her the photo",0,6,0,"She filed it in a box marked “taxes”. Nobody ever opens taxes."],["Ask what thing",0,1,14,"She talked about light for an hour. You understood “light”."],["Sell her the photo",30,-5,0,"She paid in 5-cent coins. One by one."]],
 [["Keep it. You did a better job on this story than I did.","Stop, you’re going to close your eyes."],["What’s this thing of yours?","A show. Maybe. One day. Shut up."],["Twenty euros and it’s yours","You REALLY haven’t changed."]],()=>S.staff.photo&&S.peak>=1.2e5&&vuQ('km1'),undefined,KM);
/* elle s'en va, et la mémoire le garde pour toutes les parties */
function camPart(w){if(!S.staff.photo)return;S.staff.photo=0;S.tr.photo=0;S.ts.photo=0;delete S.trs.photo;retient('renvoi_photo',w);notify('hu',"Camille is gone","She’s not coming back. She put it in writing. In bold.")}
/* ---------- partie 2 ---------- */
SU('km3','Camille',KC,["Hey again. I’m showing our old photos in a bar. Title: “Waiting for the Like”. Wanna come? Also, I’m looking for work. Real work."],
 [["Go to the opening",0,6,12,"You shook 40 hands in front of a photo of your own back. Camille is waiting in Humbled."],["Offer her a job",0,3,0,"She’s waiting in Humbled. She already picked her chair."],["Ask for a cut",35,-4,0,"You get 4% on your own face. Camille is still waiting in Humbled."]],
 [["On my way. Should I wear a shirt?","Wear the one from photo 12. For the joke."],["Come back and work with me","Same pay, but more respect. And a lamp."],["What’s my cut of the sales?","4%. And a glass of water."]],()=>partie()===2&&!camViree()&&!S.staff.photo&&S.peak>=6e3,undefined,KM);
SU('km4','Camille',KC,["Hi. I work for Baby Pool now. He gave me a HUGE telephoto lens. Look up. There. Thanks."],
 [["Wave at the lens",0,3,22,"The photo is beautiful. You’re very small in it."],["Apologize for firing her",0,7,0,"She lowered the lens. Three seconds. It’s her record."],["Close the curtains",0,-2,8,"The photo of the curtains made the front page."]],
 [["👋 Is this my good side?","You don’t have one. But it’s touching."],["I shouldn’t have fired you like that","…A little to the left. The light’s better for apologies."],["I’m closing the curtains!","They’re see-through."]],()=>partie()===2&&camViree()&&S.peak>=6e3,undefined,KM);
/* ---------- partie 3 : elle est célèbre ---------- */
SU('km5','Camille',KC,["The museum said yes. Three rooms. You’re in the first one, next to the restrooms. It’s the most visited room. Coming to the opening?"],
 [["Go, and keep quiet",0,8,0,"You said nothing for two hours. She thanked you twice."],["Go, and film it",0,-1,38,"The museum asked you to turn off the flash. And yourself."],["Ask for a different room",0,1,12,"You’re now in the elevator. You go up, you go down. It’s livelier."]],
 [["I’ll come. I won’t say a word. Promise.","Then this really is a big event."],["I’m bringing three cameras!","Zero. You’re bringing zero cameras."],["Next to the restrooms? Seriously?","It’s the best light in the building."]],()=>partie()===3&&camAmie()&&S.peak>=1e4,undefined,KM);
SU('km6','Camille',KC,["Hello. This is the museum. The artwork “My Ex, Blurry” depicts you. Ten feet by six. We need a signature. — Camille (yes, it’s me)"],
 [["Sign",0,4,18,"Children point at it. They say “the blur”. You’re the blur."],["Ask to be in focus",0,-1,10,"She replied: “I would’ve liked that too.”"],["Buy the painting",-60,2,0,"It doesn’t fit in the elevator. It lives in the lobby. The janitor talks to it."]],
 [["I’ll sign. I earned it.","That’s the clearest thing you’ve ever done."],["Can you put me in focus?","I tried for two years."],["I’ll buy it","It’s expensive. So were you."]],()=>partie()===3&&!camAmie()&&S.peak>=1e4,undefined,KM);
/* ---------- partie 4 : le mariage ---------- */
SU('km7','Camille',KC,["I’m getting married Saturday. To someone who keeps their eyes open. I still need a photographer. Don’t laugh. I’m asking seriously."],
 [["Say yes",0,9,0,"You took 43 photos. Her eyes are closed in 41. You two laughed like old times."],["Say yes, but live",0,-6,45,"2 million people threw rice at their screens."],["Send an intern",0,-2,10,"He got the cake in frame. Only the cake. It’s stunning."]],
 [["I’ll be there. No filter.","A little to the left. Yes. There. Thanks for coming."],["Can we stream it?","I knew I should’ve asked Baby Pool."],["I’m sending you my best person","It’s an intern, isn’t it?"]],()=>partie()>=4&&S.peak>=2e4,undefined,KM);

/* ---------- ceux dont l'histoire est déjà racontée ---------- */
/* lune.sombre : amie d'enfance d'Internet, ou élève déçue si tu lui as vendu ta formation */
SU('rtLu','lune.sombre','#3b3f8f',["My star channel is doing great! I have a rocket. Made of cardboard. A man from the real space agency said “cute”. Should I save you a seat?","I’m done paying off your course. Lesson 1: “smile”. Lesson 2: “smile more”. I turned it into a free video. It’s doing really well."],
 [["Say you’re proud of her",0,6,0,"She sent a heart. A real one, handpicked. Not a group one."],["Share her channel",0,4,20,"She gained 9,000 followers. One is a whale, but it’s just a username."],["Ask to be in the video",0,-3,26,"You talked for eleven minutes. The stars waited."]],
 [["I’m proud of you, Inès. Really.","You remembered my name."],["I’m telling everyone about it tonight","Warn them. We’re doing black holes."],["Can I be in your next video?","…We’ll put you where Pluto used to be."]],()=>dejaVu('lu3')&&S.peak>=3e4,undefined,{img:LUNE});
XS.rtLu=()=>jamaisOuv('lu3',v=>v===2)?1:0;
/* Brigitte : au bord de la mer, ou toujours en dessous */
SU('rtBr',"Brigitte_Truth",'#7a5a8c',["Hello, neighbor. The silence upstairs was unbearable. I nearly complained. There was no one to complain to. Welcome back.","Welcome back, neighbor. Reception is terrible at the seaside. So I rented a boat. For your videos. Don’t tell anyone."],
 [["Knock twice on the floor",0,6,0,"Someone knocked back. You asked no questions."],["Dedicate the next video to her",0,3,20,"She gave it 11 out of 20. She wrote “improving”."],["Say she’s the one you missed",0,5,8,"She corrected a mistake in your sentence. There wasn’t one."]],
 [["Knock knock.","Knock knock. …It is 11 PM."],["The next one’s for you, Brigitte","Then mind your framing."],["I missed you, you know","That’s well written. Suspicious."]],()=>dejaVu('bg2')&&S.peak>=1.5e4,undefined,{img:BRIG});
XS.rtBr=()=>dejaVu('bg4')?1:0;
/* Mamie : elle écrit en majuscules, et maintenant elle a une chaîne */
SU('rtMa',"Grandma",'#4f8f6a',["SWEETHEART. I HAVE {mam} FOLLOWERS. THEY WANT MY SOUP RECIPE. IT’S WATER. DO I TELL THEM?"],
 [["Tell the truth",0,5,0,"“It’s water.” 6 million views. A water brand wrote in."],["Keep the mystery",0,1,24,"Top chefs tried it. They all added salt. Wrong."],["Ask her for a shout-out",0,-2,30,"She said your name live. Then your cousin’s. Then the dog’s."]],
 [["Tell them the truth, Grandma","ALL RIGHT. BUT I’M KEEPING THE TURNIP TO MYSELF."],["Say NOTHING. It’s your secret.","NOT EVEN TO YOUR MOTHER?"],["Can you mention me in your video?","WHICH ONE ARE YOU AGAIN? JUST KIDDING. EAT."]],()=>partie()>=2&&mamieChaine()&&S.peak>=4e3,undefined,{img:()=>visage('mamie')});
A.mamie=()=>sheet(`<div class="big-e"><span class="ava">${visage('mamie')}</span><div><h2 style="font-size:24px">Grandma, except Thursdays</h2><p>${mamieAge()} years old, ${fmt(mamieF())} followers. Thursday is bingo night.</p></div></div><h3>Her latest videos</h3>${["I FIND THE MICROPHONE","THE SOUP (IT’S WATER)","I GRADE MY GRANDKID’S VIDEOS"].map((t,i)=>`<div class="stat"><span>${t}</span><b>${fmt(mamieF()*[.8,2.1,.5][i])} views</b></div>`).join('')}<button class="btn big" data-a="shut">I’ll call her tonight</button>`);
/* la fête de Mamie, quand elle a déjà sa chaîne : même groupe, autre conversation */
MK.mmA.x.push(G("S:Mom added you to the group","M:My loves! Grandma turns {age} on Saturday! 🎂","m:I AM LIVE. SAY HELLO TO THE {mam}.","E:GRANDMA I’M IN MY PAJAMAS","m:THEY SENT HEARTS","E:what about the quad bike?","m:I HAVE TWO OFFERS FROM QUAD BIKE BRANDS","M:Sweetie, any ideas? Quick, she’s filming."));
XS.mmA=()=>mamieChaine()?1:0;
{const e=QST.mam.st.find(x=>x.msg==='mmB');e.if=()=>!mamieChaine()}
/* une quête déjà vécue : le groupe s'en souvient aussi */
const BIS=["S:Again? Again.","S:Edition {ed}. Everyone signed a waiver.","S:Same as last year, but with a fire extinguisher."];
const bisT=(k,x)=>{const n=toursAvant().filter(t=>t.c?.[k]!=null).length;return n&&GRP[k]&&k!=='mmA'?G(BIS[(n+k.length)%BIS.length].replace('{ed}',n+1))+'<br>'+x:x};
/* ---------- Maman s'occupe de tes mails : son message ouvre les sponsors, à 20 000 abonnés ---------- */
SU('msI',"Mom",'#c2477f',["Hello my darling. Your room is very quiet. I keep the laundry in there, and I talk to your bed a little.|Listen, I know you never read your emails. It’s all right, you work so hard.|But now people are calling THE HOUSE to talk to you. I think they want to sell things.|If you like, I’ll read everything for you. I’ll only send you the important ones, and you tell me yes or no.","Sweetie, I’m writing to you from the kitchen so I don’t disturb you. I can hear you talking to your phone through the door.|Listen, I know you never read your emails. It’s fine, you work so much.|But now people are calling THE HOUSE to talk to you. I think they want to sell things.|I write everything down in a notebook, and I keep the best ones for you. And come out of your room, there’s gratin."],
 [["Say yes",0,3,0,"Mom bought a notebook. She wrote “Work” on it, with a heart."],["Swear you read your emails",0,0,0,"You had 4,812 unread emails. Mom started with the saddest ones."],["Tell him to rest",0,5,0,"She rested for eleven minutes."]],
 [["Oh yes Mom, you’re saving my life","You see! I’ll put my glasses on and take care of it. And eat something green."],["I do read my emails!","Sweetheart. I wrote to you in March. You replied “unsubscribe”. Come on, I’ll take care of it."],["Get some rest, I’ll manage","I enjoy it, you know. This way I have a reason to call. I’ll take care of it."]],
 ()=>S.peak>=SPMIN&&!S.staff.agent,()=>{S.seen.msI=1});
