/* ========== CONVERSATIONS LONGUES ==========
 DEEP[situation][n° de réponse] : la discussion continue. r = ce que répond la personne, o = tes choix suivants
 Choix final  : [bouton, ton message, [argent, karma, abonnés, effets], sa réponse, contexte, casserole]
 Choix risqué : [bouton, ton message, {p: chances, ok: [effets, réponse, contexte], ko: [effets, réponse, contexte, casserole]}]
 Choix ouvert : [bouton, ton message, {r, o}] */
const DEEP={
mumC:{0:{r:"Hold on, let me turn the TV down. There. So, tell me everything.",o:[
 ["Tell her about your week","I shot 9 videos and ate standing up every single day",[0,7,0,'L'],"You’re coming Sunday, and you’re sitting down.","1 hr 40 on the phone. You feel better."],
 ["Ask how she’s doing","How are you two? How’s Dad?",{r:"Your father painted the garage. Orange. We don’t talk about it.",o:[
  ["Go see it","I’m coming Saturday, I need to see this garage",[-10,10,0,'L'],"He’s going to pretend he’s not thrilled.","It was very orange."],
  ["Make a video about it","Can I film the garage?",[0,-2,55],"Ask your father. Actually, don’t ask.","“THE GARAGE”: 14 minutes, a masterpiece."]]}],
 ["Cut it short","I’ll call you back, I’ve got something on the stove",[10,-3,0],"You cook now?","She knows."]]}},
cous:{3:{r:"You’re not my mom. But ok. So what do I do now?",o:[
 ["Help him study","Let’s open that math book together",[0,8,0,'L'],"You can’t even do Pythagoras.","He taught you Pythagoras."],
 ["Pay him for good grades","€2 for every point above 10",[-20,1,25],"And below that, I owe you?","Average: 8 → 14. He hired the smartest girl in class."],
 ["Give him more videos","After this, you get two more videos",[15,-4,20],"YES. I’ll tell my teacher.","The teacher was not told."]]}},
vois:{2:{r:"Do I need to be angry? I already am.",o:[
 ["Yes, really angry","Yes! Like last night, but with the lights on",{r:"Like this? “TURN IT DOWN”?",o:[
  ["Make it a series","That’s perfect. Want to make it a series?",[-15,-1,85],"A series? I’ll put on my tie.","Episode 4: Prigent vs. the Power Drill."],
  ["Share the revenue","I’ll give you half, it’s only fair",[-35,8,30],"I can finally replace the boiler.","He says hi to you in the elevator now."],
  ["Just one episode","Perfect, let’s keep it to one",[0,2,40],"That’s it? I had lines prepared.","He performed them in the stairwell."]]}],
 ["No, stay natural","Please don’t, just be yourself",[0,3,20],"Then I’ll talk about the boiler.","Eleven minutes on the boiler. Weirdly gripping."],
 ["Fine, I’ll turn it down","Never mind, I’ll turn it down, it’s easier",[0,6,0,'L'],"Thank you. I did put on my tie, though.",'']]}},
ex:{3:{r:"How much?",o:[
 ["Offer 10%","Ten percent, and we never speak of it again",[-15,2,0],"Deal.","Love is dead, long live the contract."],
 ["50% and a video together","Half, if we shoot a video together",{r:"You and me? In the same room?",o:[
  ["A sincere video","Yes. We say everything, calmly.",[-35,7,50],"Okay. But no crying.","You both cried. Nobody skipped."],
  ["Settle the score","Yes, and we say everything. And I mean everything.",{p:.5,ok:[[20,-4,120],"I’m bringing the screenshots.","Three hours. The internet did not sleep."],ko:[[0,-8,-.8],"I’m bringing my lawyer.","Her lawyer got all the best lines."]}],
  ["Drop the video","Forget the video, I’ll just pay you your share",[-40,6,0],"That’s… decent of you.",'']]}],
 ["Backpedal","Actually no, I’m keeping it all",[12,-5,0],"Typical.","That’s literally the title of chapter 3."]]}},
refu:{0:{r:"Oh. Several of us are crying at the front desk. How can we thank you?",o:[
 ["Keep it quiet","Don’t say anything, this stays between us",[-70,13,0],"Promise. Biscotte won’t talk either.","33 dogs adopted. The 34th is now your roommate."],
 ["Announce it in a video","Can I mention it in a video?",[-70,3,65],"Of course. Please film Biscotte’s good side.","Lovely video. Some people found the check a bit large."],
 ["Suggest a big live","What if we did a live for the dogs?",{r:"A live? With all 34?",o:[
  ["Yes, all 34 at once","All 34. Open every door.",{p:.65,ok:[[-25,13,80],"We’re putting up gates. Well, we’re trying.","6-hour live, 34 adoptions, 1 couch lost."],ko:[[-60,8,0],"THEY’RE ON THE ROOF","The live lasted 4 minutes. The repairs, three days."]}],
  ["One dog, fifteen minutes","Just Biscotte, fifteen minutes",[-25,8,30],"She sleeps 20 hours a day. Will that work?","She slept. 80,000 people watched."]]}]]}},
prof:{0:{r:"Thursday, 2 PM. What will you talk to them about?",o:[
 ["Prepare a real class","The job, for real. I’ve got slides.",[0,9,0,'L'],"Slides. I must be dreaming.","A student asked if you knew a REAL influencer."],
 ["Wing it","No idea, I’ll figure it out there",{p:.5,ok:[[0,3,60],"Ah, there’s the student I remember.","You ended up standing on a desk. Standing ovation."],ko:[[0,-4,-.4],"Ah, there’s the student I remember.","Forty minutes of “so, basically”."]}],
 ["Film the class","Can we film the session?",{r:"You need the parents’ permission. All 27.",o:[
  ["Ask for all 27 permissions","I’m on it, give me the list",[0,6,45,'L'],"Good luck with Mathis’s mother.","Mathis’s mother asked for a supporting role."],
  ["Blur everyone","We’ll blur everyone",[-15,1,35],"Even me?","Especially him."]]}]]}},
hate:{1:{r:"Sit down. I have notes. Eleven pages.",o:[
 ["Read all eleven pages","Send it over, I’ll read everything",{r:"Page 4, I was harsh. Page 5 too.",o:[
  ["Use her ideas","You’re right about almost everything. I’ll change.",[0,7,40,'L'],"“Almost”?","Two excellent ideas. The third was about curtains."],
  ["Hire her as a critic","What if I paid you to do this?",[-45,5,60],"You’d pay me? To complain?","Her column is your followers’ favorite part."],
  ["Say thanks and forget it","Thanks, that’s very thorough",[0,-3,15],"You haven’t opened the document.","True."]]}],
 ["Skim it","I’ll skim through it",[0,1,12],"The skimming section starts on page 6.",'']
 ,["Get offended","Eleven pages? Don’t you have anything better to do?",[0,-6,55],"I do. I’m on page twelve.","Page twelve went viral."]]}},
plag:{3:{r:"Seriously? I’ll bring the duck. What are we doing?",o:[
 ["Let him write the idea","You decide, it’s your universe",[0,7,30,'L'],"My universe. Nobody’s ever said that before.","He was better than you. Still, good move."],
 ["Stay in charge","I already have a script, you play the duck",[20,-4,45],"I… play the duck?","Excellent duck."],
 ["Launch his channel for real","What if I helped you make it big, for real?",{r:"You’d do that? Why?",o:[
  ["Because he has talent","Because you’re good, that’s all",[-35,11,15],"Hang on, I’m rereading your message one more time.","He hit 40,000. He mentions you in every video."],
  ["For 20% of his income","We split it: 20% for me",[0,-3,0,'R'],"20% of €11, works for me.",'']]}]]}},
jour:{0:{r:"Everything? People usually hang up on us. So: how much do you make?",o:[
 ["Give the real number","I’ll send you my bank statement",{r:"That’s… precise. And your followers, are they all real?",o:[
  ["Tell the truth","No. 40% bots, like everybody.",[0,11,-.8],"Nobody has ever given us that answer.","Touching profile. Your mom had it laminated."],
  ["Answer with a joke","Yes, even Olga_8841",[0,-2,45],"We reached Olga. She said “nice photo”.","The quote went all around the internet."],
  ["Hang up","Hello? You’re breaking up",[0,-5,0,'P'],"This is a text chat.","The mystery makes you pricier."]]}],
 ["Stay vague","Enough to live on, not enough for a pool",[0,1,15],"We have photos of the pool.",''],
 ["Lie a little","About what a schoolteacher makes",{p:.5,ok:[[0,-3,60],"Very humble. Our readers will love it.","The article is very flattering. A little too flattering."],ko:[[0,-10,-1],"We interviewed a schoolteacher.","They laughed. On the front page.","lied to a reporter about your income"]}]]}},
tele:{2:{r:"One tube of sunscreen. To share. Anything else?",o:[
 ["Ask for a real paycheck","Yes: the pay. It’s a little skinny.",{p:.6,ok:[[135,-3,15],"Fine. We’ll cut the parrot from the budget.","Best paid on the island. The parrot holds a grudge."],ko:[[30,-1,10],"Or we could call Kevin back.","You said yes very fast."]}],
 ["Ask for final say","I want to see the edit before it airs",[45,4,10],"Nobody has ever asked for that. Okay.","You had the crab scene cut."],
 ["Sign as is","Nah, we’re good, let’s go",[75,-3,0],"Perfect. The helicopter’s downstairs.","You came back with 11 friends and teeth."]]}},
tatt:{2:{r:"Photo sent. It’s swollen, that’s normal.",o:[
 ["Tell the truth, nicely","I think the tattoo artist had some trouble with the nose",[0,6,-.3],"Oh. I kinda like that nose.","An eggplant. A happy eggplant."],
 ["Say it’s gorgeous","It’s gorgeous, looks just like a photo",[0,-2,30],"I KNEW IT","He got the other arm done."],
 ["Offer to pay for a touch-up","Want me to pay for a touch-up by a pro?",{r:"You’d do that? And… could we film it?",o:[
  ["Film the touch-up","Yes, we’re filming everything!",[-40,2,80],"I’ll wear my nicest tank top.","Five hours of needles, pure suspense."],
  ["Go without a camera","No, this stays between us",[-40,12,0],"Okay. Thanks. Really.",'']]}]]}},
impo:{3:{r:"Of course. What did you have in mind?",o:[
 ["Pay in installments","I’ll pay half now, the rest later",[-50,4,0,'N'],"Noted. We adore payment plans.",''],
 ["Pitch a video about taxes","What if I explained taxes to my followers?",{r:"A video? About sales tax?",o:[
  ["Yes, a funny one","Yes, starring the parrot as Sales Tax",{p:.55,ok:[[-25,9,70],"The team laughed. It’s been noted in your file.","They show the video in schools. Penalties waived."],ko:[[-120,3,0],"The parrot quoted the wrong rate.","Correction, fine, and correction of the fine."]}],
  ["Yes, a very serious one","Yes, a 40-minute documentary",[-65,10,10],"We have tears in our eyes.","212 views, 200 of them from their offices."]]}],
 ["Stall","I’ll get back to you tomorrow, without fail",[0,-3,0,'N'],"That’s what you said yesterday.",'']]}},
mini:{3:{r:"Gladly. We used “lit” a lot.",o:[
 ["Rewrite everything","Can I rewrite the whole thing?",{r:"The minister says it’s “not drippy enough”.",o:[
  ["Hold your ground","It’s this or I’m out",{p:.65,ok:[[40,11,45],"The minister gives in. He’s keeping the cap.","A useful campaign people watched. A first."],ko:[[0,3,0],"Then we’ll get Chadwick.","Chadwick said “slay” 31 times."]}],
  ["Let him keep one “slay”","Okay, one single “slay”, at the end",[35,2,30],"He’s thrilled. He said it twice.","He said it twice."]]}],
 ["Cut the “slays”","I’m cutting 14, the rest is fine",[30,3,0],"There were 14 left.",''],
 ["Don’t touch a thing","Leave it, it’s perfect",[50,-4,15],"So it slays?","The meme got bigger than the campaign."]]}}};

/* ---------- négociation des pubs ---------- */
/* réponse qui ouvre la négociation, et la voix de chaque marque : [ouverture, accepte d'augmenter (×2), dernière offre, s'en va, signe] */
const NEG={frig:2,vpn:2,form:2,land:2,mob:2,card:3,rug:2,casi:2,sav:3,luxe:2};
const VOX={
frig:["We’re listening. So is the carrot.","We’ll skimp on the bags and go higher.","Okay. The boss will be eating ramen.","That’s our last offer. All we have left is the veggie peeler.","Too expensive. We’ll ask an actual cook.","Great! The contract is coming with a carrot."],
vpn:["We knew you were going to say that.","Granted. Don’t ask where the money comes from.","Fine. But delete this message.","Last offer. Someone’s listening.","This conversation never happened.","Signed. Smile at the window."],
form:["Negotiating is already winning. Lesson 1, €49.","You ask, you receive. That’s mindset.","Ok, champ. I’m raising the price of the course too.","Now I’m in my discomfort zone. Last offer.","You’re not ready. Come back when you’re a lion.","Welcome to the triangle."],
land:["Can we talk fast? The collection changes in 11 minutes.","Fine, more. We’ll lose the buttons.","Ok. Who needs seams.","Last offer. The collection just changed.","Too late, the look is already out of style.","Signed! 200 packages on the way. Or 2,000."],
mob:["Everything’s negotiable. Especially the gems.","Okay, we’ll go up. One more hero to sell.","Granted. +15 attack too.","Final offer. Expires in 23 h 59.","Summon failed. Please try again with another studio.","LEGENDARY contract obtained!"],
card:["We’re awake, go ahead.","YES. WE SAY YES. WE SAY YES FAST.","Okay, plus a pallet of “tire” flavor.","Last offer, our hearts can’t take any more.","We’re going for a little run. Goodbye.","SIGNED. We’re shaking. That’s normal."],
rug:["Perfect, it’s only other people’s money.","Ok! We won’t be needing it much longer anyway.","Granted, but paid before Friday. Definitely before Friday.","Last offer. The boat is ready.","We’re leaving port. Good luck.","Signed! Keep this number. It won’t work anymore."],
casi:["Uncle likes players.","Uncle raises. Uncle smiles.","Uncle pays. Uncle writes down your name.","Uncle stopped smiling. Last offer.","Uncle stands up. Game over.","Uncle is happy. Stay close to Uncle."],
sav:["We’re not used to this. Can we sit down?","Okay. We’ll sell a few more soaps.","Well, the boss agreed. He sighed.","That’s all we’ve got. There are nine of us.","We understand. We’ll make a poster ourselves.","Thank you! The whole workshop is clapping. All nine."],
luxe:["We do not “negotiate”. We listen.","Very well. Tell no one.","It’s inelegant, but granted.","This is our final number. It lingers, like a perfume.","We shall return to our silence.","Good. A man in gloves will stop by."]};
const NM_={open:["I’m interested, but we need to talk about the number","Can we discuss the terms?","I’m in, if we rework the contract","I love the idea. The number, less so."],
 more:["I was thinking a bit more than that","My followers deserve better than that, no?","Can you do a little better?","Add a bit and we’ll sign","That’s below my usual rate"],
 bluff:["Another brand offered me double","I’ve got another contract on the table, right here","Your competitor just called me. Again.","Honestly, I’m getting way better offers"],
 free:["Okay, if I can say what I really think","I want to say it my way","No script to recite, I use my own words"],
 long:["What if we did several months?","I’d rather have a long-term partnership","Want to do a full year?"],
 true:["I’ll do it, but I tell the truth about the product","No lies in the video, or I’m out","I tell my followers it’s an ad, flaws included"],
 sign:["Deal!","Works for me, let’s sign","Okay, send the contract","Sold."],
 quit:["Actually, I’d rather stop here","No thanks, we’re not aligned","I’ll pass, no hard feelings"]};
const CLR={free:["Your words? As long as they rhyme with our name.","Granted. Our copywriters are in tears.","Okay, but smile."],long:["Several months? We’ll ask accounting. She says yes.","A lasting relationship. That’s new for us.","Good idea. We’ll spread out the payments."],true:["The truth? The whole truth? …Fine.","Our lawyer just had to sit down. But okay.","It’s risky, but nobody ever reads the flaws."]};
/* libellé, effet sur l'offre, karma, effets */
const ACT={more:["Ask for more",1.35],bluff:["Bluff: I’ve got better offers",1.7],free:["Keep your freedom of speech",.9,3],long:["Suggest a long contract",.85,0,'R'],true:["Tell the truth about the product",.75,5],sign:["Sign"],quit:["Refuse and leave",0,3]};
/* actualités */
const NEWS_UP=["A celebrity clicked on your video by accident.","A cat walked behind you. The internet is on fire.","Your sneeze became a viral sound.","The algorithm loves you. Nobody knows why.","A fifth-grade class did a presentation on you.","Your thumbnail was shown in a train station by mistake.","A country you’ve never been to learned your dance.","A very popular plumber said nice things about you."];
const NEWS_DN=["The algorithm changed. Like every Tuesday.","You said “digital native” unironically.","Your latest thumbnail looks like a mattress ad.","It’s sunny: people are outside. Disgusting.","A baby panda was born. Everyone’s looking elsewhere.","Global outage. People read a book.","Your favorite sound got bought by a bank."];
const CRV=[["A 36-foot scarf","Mr. Prigent parked his car AGAIN","I’m knitting my neighbor a sweater (revenge)","Garter stitch and old gossip"],["I invest €12 and explain life to you","Why I live with my dad (strategy)","Your bank is lying to you, so is my dad","I LOST EVERYTHING: A POSITIVE RECAP"],["I GRILL A FRIDGE","Barbecue in the rain, 9 AM","Can you grill soup?","ONE GRILL. ONE LAKE. ZERO PLANS."],["Crane no. 4,812","I fold an electric bill","Silence, part 6","Paper airplane: the autopsy"],["CONTOURING WITH ASHES","I left the convent for a makeup brush","Mother Superior rates my complexion","Nuns and nail polish"],["I’M SPILLING EVERYTHING (volume 31)","He said “hello” to me. An analysis.","My apologies to those I’m about to name","DONATIEN’S LITTLE BLACK BOOK"],["WE SHOOT AT OUR OWN TRUCK","My brother doesn’t know yet","10,000 MARBLES, 1 LIVING ROOM","He said no. We did it."],["40 EGGS STANDING UP","I BENCH-PRESS MY GRANDMA","My protein talks","Arms on Monday, arms on Tuesday"],["The Universe in 9 minutes","You are a speck of dust, here’s why","What if the Moon just left?","Black hole: no, he’s not mean"],["OPENS A BOX","OPENS A BOX INSIDE A BOX","Likes the box more than the toy","CRIES (12M VIEWS)"],["ENEMY NO. 43","I respond to her response","SHE LIKED IT. I STRIKE BACK.","Sponsored reconciliation"],["FALLS OFF A SHELF","FALLS OFF ANOTHER SHELF","Looks at the shelf","DOES NOT FALL (experimental)"],['…',"Still an egg","9-hour live: nothing","(rolls slightly)"],["WE WORKED FOR A STAR (side effects)","Lolo cleans his room, part 41","ENZO VS LOLO: THE COUNTER","We test a 10-foot banana"]];
const WHY=["sold “handmade” candles made by a factory","had a body double for the workout videos","stole a garden gnome on a live","had apologies written in advance, in packs of ten","promised a car giveaway: it was a toy car","insulted fans from a second account","wore a wig named Gerald, credited nowhere","made up that accent","resold gifts from followers","ate off camera during a fasting challenge","copied 212 videos from a retiree in Vermont","rented a perfect family by the hour","lied about their age, height and first name","hid a private jet under a tarp"];
const BYE=["took the office plant on the way out.","posted “open to work” on Humbled. 4,000 hearts.","changed the wifi password.","shook your hand for a very long time.","asked for a reference letter. You sent a voice memo.","threw a going-away party. You weren’t invited.","already got hired by Captain Keyboard.","left a note: “good luck with the printer”."];
