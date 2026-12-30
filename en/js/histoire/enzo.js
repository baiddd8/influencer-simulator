/* ========== L'HISTOIRE D'ENZO ==========
 Étapes (S.enz.st) : 0 dans l'équipe · 1 il vient de partir · 2 Banane Studio monte · 3 il t'a dépassé, les piques
 · 4 on attend Maman · 5 retrouvailles acceptées · 6 réconciliés. Tous les textes et réglages sont ici. */
const ENZ={
 /* objectif : combien de fois ta taille ils atteignent · piques : nombre de vidéos sur toi · retour : part des abonnés perdus que tu récupères */
 voies:{vire:{top:1.5,piques:4,retour:1.9},part:{top:1.35,piques:3,retour:1.6},aide:{top:1.2,piques:2,retour:1.4}},
 agace:[5,8],pique:[6,9],lance:2,montee:9};
const B=13;
/* une conversation de groupe, ligne par ligne : E Enzo · L Lolo · M Maman · S info du groupe · R réaction posée sur ta bulle */
const WHO={E:'Enzo',L:'Lolo',M:"Mom",S:"Group",R:'React'};
const G=(...l)=>l.map(x=>`<b>${WHO[x[0]]} :</b> ${x.slice(2)}`).join('<br>');
const ST=(k,n,c,x,o,say,av)=>{MK[k]={k,n,c,t:[9,9],x,o:o.map(q=>[q]),av};SAY[k]=say.flatMap(y=>[y,y])};
/* messages d'Enzo quand il est encore là */
const VIR=["We need to talk, Enzo",0,0,0,"You opened the “Enzo” file. He’d put stickers in it."];
const agace=(k,x,a,b,sa,sb)=>ST(k,'Enzo','#2fa7c4',[x],[a,b,VIR],[sa,sb,["Enzo, we need to talk","Uh-oh. The serious voice."]],'cousin');
agace('enA1',"I changed your profile pic. It’s my foot. It’s art.",["Keep his foot",0,2,-.6,"400 people liked the foot."],["Put your photo back",0,-1,0,"He put up the other foot instead.",undefined,'L'],["Ok, it’s art","I knew you were open-minded"],["I’m putting mine back right now","Too bad. My foot was getting more views."]);
agace('enA2',"I want my name BEFORE yours in the intro. It’s alphabetical order.",["Accept",0,3,-.7,"The intro is now 48 seconds long. 40 of them are “Enzo”."],["Decline",0,-3,0,"He said your name backwards all week.",undefined,''],["Fine, but make it quick","QUICK? I booked an orchestra"],["No. It’s my channel.","“It’s my channel”. Do you hear yourself?"]);
agace('enA3',"Lolo’s at the studio. Yes, THE Lolo. He has more ideas. He’s in your bed.",["Hear his ideas",0,2,15,"There were 74 ideas. Only one without an explosion.",undefined,'L'],["Send him home",0,-3,0,"He left with your charger."],["Go ahead, I’m listening","SO. Idea number 1: a banana."],["Lolo goes home, now","He says you’re no fun. I didn’t say anything."]);
agace('enA4',"I ordered something with your card. A banana. A 10-foot one. Inflatable.",["Keep it",-70,2,20,"It takes up the whole room. It already has fans."],["Demand a refund",-10,-4,0,"He paid you back in cafeteria coupons."],["Fine… where is this banana?","In the hallway. The door doesn’t open anymore."],["You’re paying me back for all of it, Enzo","In how many payments? A thousand?"]);
agace('enA5',"I did an interview for you. Don’t worry, I kept it natural.",["Own his words",0,1,-.8,"So “apparently” you’re scared of pigeons. Always have been."],["Deny everything",0,-4,12,"The denial took longer than the interview.",undefined,'L'],["Fine, we’ll say it was me","You’re the best. By the way, you’re scared of pigeons."],["You NEVER speak for me again","They used my photo with your name. It looked sick."]);
/* la démission */
ST('enR','Enzo','#2fa7c4',["So. I text you, I text you, I text you. Zero emoji. NOT EVEN A THUMBS UP. You know what? I’m a GENIUS. Lolo says so too. You want to keep me? It’s {p1}. Otherwise I’m starting my own channel with Lolo."],
 [["Make him stay",0,0,0,''],["Help him get started",-90,8,0,"You gave them a microphone. They named it Gerald."],["Wish him luck",0,-1,20,"He took his stuff. And your mouse. And your chair."]],
 [["HOW MUCH?! Wait, stay, we can work this out",''],["Go for it. Take some gear, you’ll need it","Seriously? You’re not mad? … I’ll tell Lolo to be nice to you. A little."],["Good luck, Enzo","Good luck yourself. The channel’s called Banana Studio. REMEMBER THAT NAME."]],'cousin');
DEEP.enR={0:{r:"That’s what genius costs. Lolo did the math. On his fingers.",o:[
 ["Pay {p1}","Okay, I’ll pay",[-1e9,0,0],'','' ],
 ["Negotiate","Nobody has that kind of money. Work with me here.",{r:"You’re right, that was dumb. Let’s say {p2}. And the big bedroom. And the cat.",o:[
  ["Pay {p2}","Okay to all of it",[-1e10,0,0],'',''],
  ["Tell him it’s impossible","Nobody on Earth has that kind of money, Enzo",[0,1,15],"That’s exactly what Lolo said you’d say.","He took his stuff. And your mouse. And the cat (it came back)."]]}],
 ["Give up","Forget it, I can’t match that",[0,0,15],"I know. I just wanted to say the number out loud.","He took his stuff. And your mouse. And your chair."]]}};
/* le lancement et le dépassement */
/* nom du groupe à chaque étape : ils le renomment sans arrêt */
const GN={enL:"Banana Studio",enO:"We Passed You",enD1:"Side Effects",enD2:"The Official Broom",enD3:"The Tree",enD4:"SOS Surveyor",enF:"The Peace Gratin"};
ST('enL',"Banana Studio",'#d99a00',[G("S:Enzo created the group “Banana Studio”","S:Enzo added you","E:First video is up!","L:I did the editing","E:You can tell","L:Thanks"),G("S:Enzo created the group “Banana Studio”","S:Enzo added you","E:Did you see our logo? It’s a banana","L:Two bananas","E:We said ONE","L:The other one was lonely")],
 [["Cheer them on",0,4,0,"They framed your message. To make fun of it. But they framed it."],["Tease them gently",0,-2,30,"They replied with 14 close-ups of bananas."],["Follow them in secret",0,1,8,"Your secret account was called “NotMe”. They figured it out."]],
 [["Nice one guys, great start",G('R:🍌',"E:Is he being sincere?","L:I think so","L:It’s awkward","E:Lolo, he can see your messages")],["You’ll last two weeks",G("E:Three!","L:We said a month","E:Shh. We’re negotiating.")],["(anonymous follow)",G("E:Some “NotMe” just followed us","L:Who’s NotMe?","E:Not him, anyway","L:Oh. Too bad.")]]);
ST('enO',"Banana Studio",'#d99a00',[G("S:Lolo renamed the group “We Passed You”","E:There. We passed you.","E:We put up a live counter: “Enzo vs Lolo”","L:I’m winning","E:It’s the same channel, Lolo","L:Still winning")],
 [["Well played, congratulations",0,5,-2,"Your congratulations got read on a live, in a squeaky voice."],["Announce your revenge",0,-3,45,"You launched your own counter. It counts backwards."],["Say the counter is rigged",0,-6,75,"They showed the counter. It was run by Lolo, in chalk."]],
 [["Honestly? Well played.",G('E:Oh','L:Oh',"E:We only prepared comebacks for insults","L:So which one do I read?")],["Enjoy it, it won’t last",G("L:What did he say?","E:That it’ll last","L:Nice of him",'R:🍌')],["Your counter is rigged, everyone can see it",G("E:Rigged?","E:RIGGED?","L:Well, a little",'E:LOLO')]]);
/* les piques : toujours les trois mêmes réflexes, mais pas les mêmes conséquences */
const pique=(k,x,rire,rien,r,duel,classe,cm2)=>{ST(k,"Banana Studio",'#d99a00',[x],[["Answer them",0,0,0,''],["Laugh at yourself with them",0,5,-3,rire[2],undefined,'L'],["Say nothing",0,1,-6,rien[1]]],[["Oh yeah? You want to play that game?",''],[rire[0],rire[1]],[null,rien[0]]]);
 DEEP[k]={0:{r,o:[["Start a video battle",duel[0],{p:.5,ok:[[0,-1,120],duel[1],duel[2]],ko:[[0,-3,-8],duel[3],duel[4]]}],["Answer with class",classe[0],[-30,4,20],classe[1],classe[2]],["Dig up their old dirt","I still have all your fifth-grade videos, Enzo",[0,-8,95],cm2,"He sang. He sang a lot.","dug up your cousin’s fifth-grade videos"]]}}};
pique('enD1',G("S:Enzo renamed the group “Side Effects”","E:New video! “We worked for {n}. We have side effects.”","L:I never worked for him","E:You still have side effects","L:My knee does hurt"),
 ["I have side effects too: I worked with Enzo",G('R:😂','L:AH',"L:He got you","E:Cut, Lolo. Cut.","L:It’s a group chat, Enzo. I can’t cut."),"Your comeback got more views than their intro."],
 [G("E:He’s not answering","L:Is he upset?","E:Let’s make another one","S:Lolo pinned “Let’s make another one”"),"“Side effects” is trending with your name."],
 G("E:It’s on. Rule number 1: no rules.","L:That’s a rule","E:Rule number 2: Lolo shuts up"),
 ["See you tonight. Bad-faith duel.",G("E:Ok, that one was good","L:I followed him",'E:LOLO'),"Four hours of bad faith. You won by one argument.",G("L:That’s it?","E:I had sound effects ready","L:Honk"),"They had sound effects. You had a whiteboard."],
 ["I wish them a good therapy session",G("E:That’s very classy","L:We go on Thursdays, actually"),"Very dignified. They added violins to it."],
 G("E:YOU WOULDN’T DARE","L:I’d kinda like to see","E:Lolo leave this group","L:No"));
pique('enD2',G("S:Lolo renamed the group “The Official Broom”","E:Lolo’s doing an impression of you on a live. He’s wearing a wig.","L:It’s not a wig","L:It’s your broom","E:You brought his broom?","L:I borrowed it in 2024"),
 ["The broom looks more like me than I do",G('R:😂',"E:Dang, he’s funny","L:What do I tell the broom?","E:Nothing. It’s live."),"The broom now has an official account."],
 [G("L:He saw it and he’s not answering","E:That’s exactly what the broom would do","L:What if HE’s the broom?"),"People now greet brooms by your name."],
 G("E:He wants an impression duel","L:I’m keeping the broom","E:You’re keeping the broom"),
 ["And I’m going to do Lolo",G("E:This is unsettling","L:That’s not even true","E:That’s EXACTLY it"),"Your “That’s not even true” is now a ringtone.",G("L:Look, I’m doing him doing me","E:My head hurts"),"Lolo did an impression of you doing Lolo. You lost."],
 ["I give the wig a 7 out of 10",G("L:SEVEN","E:He’s proud. He’s never gotten a 7 before."),"Your score was appealed before a jury of bananas."],
 G("E:NO","E:Lolo, turn off the group","L:Where’s the switch?",'R:👀'));
pique('enD3',G("S:Enzo renamed the group “The Tree”","E:Your mom gave us a tape. You, age 9, school play.","L:He’s playing the tree","E:He’s playing it BADLY","S:Lolo added Mom","M:What is this group? Are you boys eating well?"),
 ["I was a very good tree, ask around",G("M:He was an excellent tree","E:Whose side is she on?","L:The tree’s side",'R:🌳'),"The tree is now an official costume."],
 [G("L:He’s not moving","E:He’s a tree, Lolo","M:He was always a calm child"),"The silence of a tree. People noticed."],
 G("E:He’s reacting! We got to the tree","L:Sorry, tree","M:Don’t fight, there’s gratin"),
 ["I’m redoing the tree. Better. Live.",G("L:I cried","E:It’s pollen","M:MY BABY"),"Three hours without moving. Standing ovation. Seated.",G("E:He fell","L:TIMBER","M:Put on a sweater"),"You fell over. As a tree. They yelled “timber”."],
 ["The director praised my presence",G("M:It’s true, he said “present”","E:That was roll call"),"Your old teacher confirmed it: “present”."],
 G("E:NOT IN FRONT OF YOUR MOM","M:Oh yes! The dolphin song!","L:There’s a DOLPHIN song?"));
pique('enD4',G("S:Lolo renamed the group “SOS Surveyor”","E:We sent a land surveyor to measure your ego","E:He’s still at it","L:He’s asking for a tent","E:Lolo gave him yours"),
 ["Tell him the ego has a guest room",G('R:😂',"L:He wants to know if breakfast’s included","E:Stop finding him funny","L:But he is funny"),"The surveyor left five stars."],
 [G("E:No answer","L:Maybe it’s so big the message is still on its way"),"The surveyor was seen with a second tent."],
 G("E:Did he say “play”?","L:He said “play”","E:Get the bananas out","L:They’re already out"),
 ["We compare egos, your place, tonight",G("E:We lost","L:Ours was sticking out of the yard","E:You’re the yard"),"Their ego was sticking out of the yard. You win on modesty.",G("L:His has an elevator","E:And a gift shop"),"Yours is now a national landmark."],
 ["I’ll pay his overtime",G("E:He’s being classy, it’s annoying","L:Can I get paid too?"),"He sent the bill. It’s huge. Like the ego."],
 G("E:YOU WOULDN’T DARE. AGAIN.","L:I’m making popcorn","S:Enzo left the group","S:Lolo added Enzo"));
/* Maman et les retrouvailles */
ST('enM',"Mom",'#c2477f',["Sweetie, are you coming Sunday? Enzo will be there. He’s bringing bananas. A lot.","I’m making gratin again Sunday. Enzo asked if you were coming. He pretended he didn’t."],
 [["On my way",0,4,0,''],["Only if he apologizes",0,0,0,''],["Not this time",0,-2,10,"Mom set a plate for you anyway."]],
 [["On my way. What should I bring?","Your good mood. And bread."],["I’ll come if he apologizes first",''],["Not this time, Mom","Okay. I’ll save you a slice. And a banana."]]);
DEEP.enM={2:{r:"He says you’re the one who should apologize. He’s laughing. I think.",o:[
 ["Fine, I’m coming anyway","Fine… I’m coming anyway",[0,5,0],"Perfect. You two are sitting side by side. I do the seating.",''],
 ["Bring a dessert","Tell him I’m bringing dessert",[-15,7,0],"He wants to know if it’s a banana split.","It was a banana split."]]}};
ST('enF',"Banana Studio",'#d99a00',[G("S:Mom renamed the group “The Peace Gratin”","E:That was a good gratin","E:Lolo cried","L:It was the onion","E:There was no onion","L:So. Do we make a video? The three of us?")],
 [["An honest video, no filter",0,8,0,"The shoot begins. Lolo already spilled something."],["The great banana battle",-40,0,0,"The shoot begins. There are 440 pounds of bananas in the living room."],["At Mom’s, with her",0,4,0,"The shoot begins. Mom has changed sweaters three times."]],
 [["Yes. And we tell each other everything.",G("E:Everything? Even about your mouse?","L:It’s in my bag",'R:🍌')],["Banana battle. The one you wanted.",G("E:YOU REMEMBERED","E:LOLO HE REMEMBERED","L:I’m ordering the bananas","L:I already ordered them")],["We do it at Mom’s, with her in the middle",G("M:Which sweater should I wear?","E:She’s going to steal the video","L:She always steals the video","M:The blue one.")]]);
