/* ========== TEXTES ==========
 Message : k identifiant, n expéditeur, c couleur, t:[notoriété min, max], kr:[karma min, max], ad:1 = sponsor
 x : variantes du message. o : trois familles de réponses, une tirée au hasard dans chacune.
 Réponse : [texte, secondes de revenus (négatif = dépense), karma, abonnés (positif = secondes de croissance, négatif =% perdu), suite, casserole éventuelle] */
const MSG=[
{k:'mumA',n:"Mom",c:'#c2477f',t:[0,1],x:["Sweetie, the neighbor says she saw you dancing on the Internet. Is everything okay?","Your father wants to know if “content creator” comes with a pension.","I saw your video. Why do you yell at the start? We can hear you just fine."],o:[
 [["This is my job now",0,1,0,"Okay. I still printed you a job listing at city hall."],["Tell the neighbor to subscribe",0,1,20,"She subscribed. So did her whole bridge club."]],
 [["Any lasagna left?",15,1,0,"Yes. And some cash under the plate, don’t tell your father."],["Can you lend me a little?",30,-1,0,"This is the last time. (It’s the fourth last time.)"]],
 [["I’m on a call",0,-2,0,"With who? You’re in the next room."],["That wasn’t me",0,-2,0,"You were wearing the sweater I knitted you."]]]},
{k:'mumB',n:"Mom",c:'#c2477f',t:[1,3],x:["I liked all your videos. Twice. The second time, it took the hearts away.","A man commented that you’re “cringe”. Is that a compliment?","I showed your channel to the baker. He said “oh”."],o:[
 [["Thanks Mom",0,3,0,"She replied with eleven hearts and a blurry photo of a roast."],["You’re my first fan",0,3,15,"She printed it and put it on the fridge."]],
 [["I’ll teach you how to use the app",0,2,0,"She went live by accident. 340 viewers. Solid."],["Do a video with me",0,1,40,"“MY MOM GRADES MY VIDEOS”: 4/20, but tons of views."]],
 [["Please stop commenting",0,-3,0,"Seen. (She commented anyway.)"],["I muted you",0,-4,-.3,"Screenshot posted. People are on your mom’s side."]]]},
{k:'mumC',n:"Mom",c:'#c2477f',t:[3,5],x:["You never call anymore. Your agent told me you were “on a call”.","I had to stand in line to see you. At the mall. I’m your mother.","A lady asked for my autograph because I made you. I signed."],o:[
 [["Call her right now",0,5,0,"1 h 40 about the neighbor’s hedge. You feel better."],["Come over Sunday with a cake",-20,6,0,"You did the dishes. Nobody filmed it. Weird feeling."]],
 [["Send her an overpriced gift",-60,2,0,"She put it away “for when we have company”."],["Get her an assistant",-40,0,0,"His name is Bruno. She likes him better than you."]],
 [["Turn it into a storytime",0,-5,70,"“My mom made me cry”: best numbers of the month.","monetized your mom’s tears"],["Forward to the agent",0,-6,-.6,"The agent replied “Best regards”."]]]},
{k:'cous',av:'cousin',n:'Enzo',c:'#2f7d6b',t:[0,2],x:["Yo I posted 14 videos in math class. Can I get paid in real money?","The principal took my phone. What do we do about the 2 p.m. video?","I put a dog filter on your serious video. Is that bad?"],o:[
 [["I’ll pay you, promise",-15,4,20,"He blew it all on trading cards. Team morale is up."],["You’re a genius",0,2,25,"He doubled the pace and flunked his midterms."]],
 [["Ask your mom",0,0,0,"His mom wants 20% of revenue."],["Do your homework first",0,3,0,"GPA: D → C. You’re almost a role model."]],
 [["You’re paid in exposure",0,-3,0,"He learned the expression. He will use it on you."],["You’re fired",0,-3,-.4,"He changed your password on the way out."]]]},
{k:'pote',n:"Someone from high school",c:'#5b6b2f',t:[0,1],x:["Lmao you’re the fridge video?? The whole class saw it","Bro remember me? We talked once in 2011","Still doing your little videos?"],o:[
 [["Yep, and I own it",0,2,20,"Respect. He shared it with his rec league soccer team."],["Then subscribe",0,0,25,"He subscribed. With all three accounts."]],
 [["Who is this?",0,-1,0,"It’s Thomas. It’s always Thomas."],["Wanna grab coffee?",-5,2,0,"He wanted to sell you insurance."]],
 [["At least I made it",0,-4,-.4,"He’s a cardiologist."],["Send autograph pricing",5,-3,0,"He paid €5. Out of pity, but he paid."]]]},
{k:'vois',n:"Mr. Prigent, 2nd floor",c:'#6d4a2b',t:[0,3],x:["It’s 11:40 p.m. and you’ve been yelling “SUBSCRIBE” for an hour.","Your light is flashing into my place. My dog is dancing.","Could you jump somewhere that isn’t above my bedroom?"],o:[
 [["Sorry, I’ll keep it down",0,3,0,"He left a sweet note. You two now trade tomatoes."],["Give him earplugs",-6,3,0,"He even wears them to HOA meetings."]],
 [["Want to be in the video?",0,1,45,"“MY ANGRY NEIGHBOR”: he has a fanbase now."],["It’s art",0,-1,0,"He replied with a power drill. Also art."]],
 [["Film him in secret",0,-6,60,"Very funny. Also very illegal.","filmed your neighbor without permission"],["Yell louder",0,-4,-.3,"The HOA held a meeting. One topic: you."]]]},
{k:'fan1',n:'lune.sombre',c:'#3b3f8f',t:[0,2],x:["Hiii I’ve been a follower since the beginning (yesterday)","Your video made me laugh and I’d had a rotten day. Thank you.","You actually answer messages?? Or is this a bot?"],o:[
 [["Thanks, that means a lot",0,4,20,"She made a video about you replying. It’s snowballing."],["Send her a voice note",0,4,25,"It’s her ringtone now."]],
 [["Reply with a thumbs-up",0,0,0,"She’s been analyzing that thumb for two hours."],["“Stay strong”",0,0,5,"Classic. Effective. Empty."]],
 [["Link to my T-shirts",10,-3,0,"She bought one. It did not survive laundry day."],["BEEP BOOP I AM A ROBOT",0,1,15,"She laughed. Or got scared. Hard to say."]]]},
{k:'tro0',n:'xX_Tartine_Xx',c:'#4b4f59',t:[0,2],x:["who asked","trash. coming back tomorrow to double-check","you talk like a GPS"],o:[
 [["“Turn left in 200 meters”",0,2,35,"Pinned comment, 900 hearts. Tartine is defeated."],["Thanks for your loyalty",0,3,15,"He has no comeback. A first."]],
 [["Ignore him",0,1,0,"He brought it up in therapy."],["Block him",0,0,0,"He’s back: yY_Biscotte_Yy."]],
 [["Insult him in all caps",0,-4,-.5,"He archived everything. He’d been waiting for this for months.","insulted a follower in all caps"],["Sic your followers on him",0,-7,40,"He was 12.","sent your community to harass a kid"]]]},
{k:'ex',av:'photo',n:'Camille',c:'#a3324a',t:[1,3],x:["You talked about us in your video. With a diagram.","You keep popping up in my feed. Every day. Even blocked.","Am I “the toxic person” in chapter 3?"],o:[
 [["I’ll delete it, sorry",0,5,-.2,"A few nosy people let down, one ex relieved. Good trade."],["Can we talk on the phone?",0,3,0,"An adult conversation. Zero views. You grew as a person."]],
 [["That’s a different toxic person",0,-1,0,"Not sure that helped."],["Want a cut of the revenue?",-20,1,0,"Deal. Love is dead, long live the contract."]],
 [["Make a part 2",0,-7,80,"The episode with the screenshots is breaking records.","aired your love life in two parts"],["Sell a “Team Me” T-shirt",45,-5,0,"Sold out. In every sense.","sold T-shirts about your breakup"]]]},
{k:'bot',n:"A very human robot",c:'#3e5c76',t:[0,3],kr:[0,74],x:["Hello dear friend. I sell 100% real followers with landscape photo.","Greetings creator! 5,000 followers for small sum and blind trust.","Olga_8841 loves you. Olga_8842 too. Olga_8843 is on the fence."],o:[
 [["Buy the pack",-60,-6,120,"Thousands of Olgas adore your work.","bought followers named Olga"],["Buy the pack “with comments”",-90,-8,170,"“Beautiful car photo” under your cooking video.","bought fake comments"]],
 [["Are you a robot?",0,1,0,"“No. I own several knees.”"],["Solve his captcha for him",0,-1,10,"He’s very grateful. So are 10 of his friends."]],
 [["Report",0,3,0,"Your report was reviewed by another robot."],["Make a warning video",0,4,30,"“I interviewed a fake follower”: useful and funny."]]]},
{k:'frig',n:"Bye Fridge",c:'#2e7d5b',t:[1,3],ad:1,x:["A meal kit: 1 carrot, 14 packets and a card. Promo code with your name on it?","We need someone to say “it saves me so much time” while peeling for 40 minutes.","Our new recipe: it’s already been eaten. Wanna try?"],o:[
 [["With pleasure",35,-1,0,"Code FUTURESTAR10: 10% off the carrot."],["Yes, and I’ll actually cook",30,1,10,"Honest ad, ruined dish, thrilled community."]],
 [["Let’s negotiate",48,-1,0,"They threw in a second carrot."],["Pay me in vegetables",10,2,0,"You now own 31 kg of parsnips."]],
 [["No thanks",0,2,0,"The carrot is offended."],["Doesn’t fit my image",0,1,0,"Your image: you, eating cereal at 4 p.m."]]]},
{k:'vpn',n:"Paranoia VPN",c:'#2b3a67',t:[1,4],ad:1,x:["60 seconds of you saying SOMEONE is in your wifi. You in?","Our brief: look worried, glance behind you, give the promo code.","We know you’re hesitating. We also know where you log in. Just kidding!"],o:[
 [["Accept",45,-2,0,"Payment received from an island nobody’s heard of."],["Accept, with a conspiracy skit",55,-3,15,"Your uncle took it 100% literally."]],
 [["Double the price",65,-4,0,"Accepted in 4 seconds. Should’ve tripled it."],["Read the script with no emotion",35,-1,0,"“My data is… my data.” Devastating."]],
 [["Politely decline",0,2,0,"We know where you log in. Kidding. (We’re not.)"],["Ask who funds them",0,3,0,"The account got deleted mid-sentence."]]]},
{k:'form',n:"Mindset Max",c:'#0b6e78',t:[1,4],kr:[0,74],ad:1,x:["I’m launching a course on how to sell courses. Will you plug it?","€997 instead of €997. Your followers will love it.","One coach, two coaches, three coaches: it’s not a pyramid, it’s an ambitious triangle."],o:[
 [["I’m all in",85,-8,0,"214 followers broke, 1 motivated.","sold a course on selling courses"],["All in, with a made-up testimonial",110,-11,0,"“I was poor at 2:00, rich by 2:20.”","made up a fake success story"]],
 [["I want 50%",95,-9,0,"He wept with pride: “You get the mindset.”","pocketed 50% of a bogus course"],["Follow him and see",0,0,0,"He’s been sending you lion quotes ever since."]],
 [["Decline",0,3,0,"“That’s your comfort zone talking.”"],["Expose the scam in a video",0,7,50,"He replied in 3 parts. You won in 1."]]]},
{k:'land',n:'Landfill Mode',c:'#33691e',t:[1,4],ad:1,x:["A 200-piece haul at €1.99 each! Some last until the end of the video.","New collection every 11 minutes. Will you present it?","Sweater made of mystery fabric, keep away from candles. Partnership?"],o:[
 [["Unbox all 200",70,-6,0,"The box is now visible from space.","unboxed 200 disposable outfits"],["Try everything on at once",75,-6,20,"You couldn’t bend your arms. Great ratings.","wore 40 disposable sweaters at once"]],
 [["Just a story",30,-3,0,"15 seconds. The sweater fell apart at second 12."],["Only if it’s recycled",20,1,0,"They added a green leaf to the label."]],
 [["Decline",0,3,0,"They sent the package anyway."],["Make a sewing video instead",0,5,20,"You fixed a sock. 1 h 10. Hypnotic."]]]},
{k:'refu',n:"Wet Noses Shelter",c:'#a15c1b',t:[1,5],x:["Hello, we have no ad budget, but we do have 34 dogs. Could you help?","It’s cold and we’re short on blankets. A quick word from you would mean a lot.","Biscotte, 11, is looking for a couch. Do you have a minute for her?"],o:[
 [["Make a big donation",-60,9,15,"33 dogs adopted. The 34th is now your roommate."],["Spend the day there",-20,8,25,"You barely filmed. Word got out, and people loved it."]],
 [["Share in a story",0,3,5,"Four adoptions. Biscotte has a couch."],["Ask for a dog for the thumbnail",0,-3,25,"The dog out-acted you."]],
 [["“I don’t work for exposure”",0,-7,-1.2,"Screenshot posted. Ouch.","told a dog shelter to get lost"],["Send my rate card",0,-8,-1.5,"They framed it at the front desk.","billed a dog shelter"]]]},
{k:'prof',n:"Mr. Lambert, shop teacher",c:'#5b6b2f',t:[2,4],x:["I told you you’d never go anywhere with a phone. Would you come talk to the 8th graders?","The school needs a sponsor for its video club. The budget is €0 and a snack.","A student wrote your name under “career goal”. What do we do?"],o:[
 [["On my way",0,6,25,"A student asked if you knew a REAL influencer."],["Give the club a camera",-45,8,15,"Their first film: 9 minutes of hallway. Promising."]],
 [["Video call only",0,1,0,"You were on mute for 40 minutes."],["I’ll send my little cousin",0,-1,0,"He was already in the class."]],
 [["Send my rates",25,-4,-.3,"Paid in cafeteria tickets and resentment."],["Remind him of my 4 out of 20",0,-2,30,"“REPLYING TO MY TEACHER”: he liked it. Good sport."]]]},
{k:'hate',n:"Brigitte_Truth",c:'#4b4f59',t:[1,5],x:["I’ve followed you for 3 years and it was better before you started.","You said “hello” with more sincerity in March.","I never watch your videos and yesterday’s was the worst one."],o:[
 [["Reply with a joke",0,3,25,"She left a heart. She’s also a paying member."],["Ask her for advice",0,4,15,"11 pages. Two excellent ideas."]],
 [["Don’t reply",0,0,0,"She replied to your lack of reply."],["Pin her comment",0,1,20,"It’s a T-shirt now. She gets a cut."]],
 [["Clash with her in public",0,-6,55,"48 hours of drama. Great numbers, not-so-great vibes.","humiliated Brigitte in public"],["Post her last name",0,-12,-2,"Even your fans thought that was really ugly.","revealed a follower’s identity"]]]},
{k:'mob',n:'Shadow Wallet Legends',c:'#7a2e1f',t:[2,5],ad:1,x:["We’ll pay you to say you play our game “every day, really, even without the ad”.","300 heroes, 0 gameplay. Will you present it?","New character that looks like you: costs €89 and does nothing."],o:[
 [["“It’s FREE”",65,-5,0,"Your community spent 3 months’ rent on gems.","said a gem game was free"],["Actually play it on a live",45,-1,15,"You lost to a bear. In 6 seconds."]],
 [["I want a hotter hero",60,-4,0,"His abs have abs."],["10-second ad, not one more",35,-2,0,"Read so fast that a translator quit."]],
 [["Decline",0,3,0,"Too bad. There was a legendary hero with your name on it."],["Explain gems to your followers",0,6,20,"Parents are thanking you. By mail. The paper kind."]]]},
{k:'card',n:'Cardiac Energy',c:'#c62828',t:[2,4],ad:1,x:["12 cans and a check if you drink one on a live. Our lawyer insists: ONE.","Flavors: “neon”, “tire” or “Monday”. Which one do you want?","We’re sponsoring your next blink. It may take a while."],o:[
 [["Drink one, calmly",45,-1,0,"You cleaned the house. And the neighbor’s."],["Present the “Monday” flavor",50,-2,10,"Nobody liked it. Everybody talked about it."]],
 [["Drink four",65,-5,25,"9 videos edited overnight. None of them have an ending."],["Spill the can",25,0,15,"It burned through the floor."]],
 [["Stick to herbal tea",0,3,0,"Chamomile. Respect."],["Read the ingredients out loud",0,5,25,"41 minutes. Poetry, in a way."]]]},
{k:'plag',n:"Salty Small Creator",c:'#6b4bd8',t:[2,5],x:["Your video “24 hours in my fridge” is mine. Same fridge.","I have 212 followers and you took my idea. Could you at least credit me?","My rubber duck. In YOUR thumbnail. Explain."],o:[
 [["Credit him and apologize",0,6,10,"He hit 40,000. He thanked you while crying on the duck."],["Split the revenue with him",-40,8,0,"He bought a second duck."]],
 [["What a coincidence",0,-3,-.3,"The fridge has the same stain. Nobody’s buying it."],["Wanna do a video together?",0,5,35,"He was better than you. Still, good move."]],
 [["Nobody owns an idea",0,-6,-.8,"Someone made a frame-by-frame comparison.","stole a small creator’s idea"],["Get HIS video taken down",0,-11,-1.5,"He kept the originals. With dates.","took down the video you’d copied"]]]},
{k:'mair',n:"Vergnolles Town Hall",c:'#17294a',t:[2,4],x:["We’re unveiling a roundabout. Your presence would be an honor.","The Turnip Festival needs a face. We thought of yours.","Would you agree to give your name to our bus stop?"],o:[
 [["I’d be delighted",20,3,15,"The mayor cut the ribbon, then his finger. Tasteful video."],["Yes, and I’m filming everything",15,1,40,"The traffic circle now has a fan page."]],
 [["Send a video of support",0,1,5,"They played it upside down. Nobody said a word."],["I’ll come if the buffet’s good",10,0,0,"There was turnip. Only turnip."]],
 [["“Where’s that?”",0,-3,-.3,"It’s where 900 of your followers live. Well, former followers."],["Demand a star’s fee",55,-5,0,"They gave up the traffic circle to pay you.","bankrupted a town of 900 people"]]]},
{k:'rug',n:"RugCoin Foundation",c:'#6b4bd8',t:[2,5],kr:[0,60],ad:1,x:["Become the face of RugCoin! The site goes up tomorrow, then away forever.","Our crypto is backed by a rug. A real one. We pay you in real euros, to be safe.","Your face on a coin. The value of the face may go down."],o:[
 [['To the moon',170,-15,-1,"+4,000%, then −100%. Your followers saw both.","promoted RugCoin"],["Launch MY coin with them",230,-20,-2,"It lasted 38 minutes. An industry record.","launched your own crypto for 38 minutes"]],
 [["A subtle mention",90,-9,0,"“This is not financial advice.” It was financial advice.","slipped shady crypto into a cooking video"],["I want to keep the rug",0,1,10,"It’s gorgeous. The project’s only solid asset."]],
 [["Decline",0,4,0,"The founder now lives on a boat. A moving one."],["Warn my followers",0,9,45,"“How I dodged the trap”: you saved some piggy banks."]]]},
{k:'casi',n:"Uncle Jackpot Casino",c:'#8a1538',t:[2,5],kr:[0,49],ad:1,x:["We lend you fake money, you win on live, your followers bet real money. Simple.","Uncle loves you. Uncle pays well. Uncle leaves no trace.","Our license comes from a country with no letters in its name."],o:[
 [["Uncle, here I come",190,-17,0,"You “won” 9 times in a row. How lucky.","won rigged money on a live"],["Yes, but at 3 a.m.",150,-14,0,"Low-key. 80,000 people were watching.","promoted an online casino at 3 a.m."]],
 [["Will Uncle double it?",230,-20,-1,"Uncle always doubles. Uncle always collects.","got Uncle Jackpot to double the stakes"],["Ask to see Uncle",0,0,0,"There is no Uncle."]],
 [["Decline",0,5,0,"Uncle is disappointed. Uncle doesn’t forget."],["Show the rigged script",0,10,50,"With receipts. Uncle has changed countries."]]]},
{k:'sav',n:"Honest Soap",c:'#5a8f7b',t:[2,5],kr:[50,100],ad:1,x:["We make soap. It washes. We have nothing else to say, and we’d like you to say it.","Small company, 9 employees, zero glitter. A simple partnership?","We tested the product on the boss. He’s fine."],o:[
 [["With pleasure",60,1,10,"“It washes.” Best ad of the year."],["Yes, and I’ll tour the workshop",55,3,20,"The boss cried. He had soap in his eye."]],
 [["Friend discount",35,4,0,"They sent you a soap with your name on it. It washes."],["Can I add glitter?",55,-1,10,"They said no. You added some anyway."]],
 [["Not this time",0,0,0,"They said thanks. Good people."],["Too small for me",0,-4,-.3,"The boss read your message to the whole workshop."]]]},
{k:'jour',n:"The Daily Buzz",c:'#454952',t:[3,5],x:["We’re writing a profile on you. One question: what do you do, exactly?","Our article is titled “Should We Be Worried?” Any comment?","We talked to your old intern. He talked for 4 hours."],o:[
 [["Answer honestly",0,5,30,"Touching profile. Your mom had it laminated."],["Open up my stats",0,6,15,"Total transparency. 40% bots, like everyone."]],
 [["“My team will get back to you”",0,-1,0,"Your team is your little cousin."],["Answer only in quotes",0,-1,20,"“As Einstein said, subscribe.” The headline wrote itself."]],
 [["Pay for a nice article",-90,-8,40,"“A genius, according to the genius”.","paid a newspaper for a nice article"],["Threaten to sue",0,-7,-.8,"They printed the threat. Front page.","threatened a journalist"]]]},
{k:'luxe',n:"House of Snob",c:'#17181b',t:[3,5],kr:[50,100],ad:1,x:["We are lending you a jacket. Do not sit in it. Do not breathe too much.","Our perfume smells of “inheritance”. You would be its face.","Show tomorrow, front row. Kindly do not smile."],o:[
 [["Accept with dignity",90,1,20,"You didn’t smile. Your career is reaching new heights."],["Wear the jacket to the supermarket",80,0,40,"Scandal on the runway, triumph in the yogurt aisle."]],
 [["Do I keep the jacket?",75,0,0,"A man in gloves came to take it back."],["Ask if it’s real",60,-1,10,"The silence lasted eleven seconds."]],
 [["Decline, too pricey for my community",0,5,15,"Your followers love you a bit more. They’re broke too."],["Resell the jacket",140,-10,0,"It had a GPS chip.","resold a jacket on loan from a fashion house"]]]},
{k:'tele',n:'Prime Time TV',c:'#7b1fa2',t:[3,5],x:["Our show: 12 celebrities, 1 island, 0 toothpaste. You in?","We need a judge who can say “I got chills” 40 times a night.","Would you dance with a former minister? He’s very motivated."],o:[
 [["Where do I sign",70,0,50,"Your great-aunt finally knows what you do."],["Yes, if I can be myself",50,3,40,"You said “meh” on live TV. A moment of national grace."]],
 [["I’m negotiating the toothpaste",60,1,30,"You came back with 11 friends and teeth."],["Send a look-alike",40,-4,35,"They dance better than you. People keep asking how they’re doing."]],
 [["TV is dead",0,-2,-.2,"Said to 6 million viewers. On live TV."],["Kindly refuse",0,2,0,"They got Captain Keyboard."]]]},
{k:'tatt',n:"No. 1 Fan (certified)",c:'#ff4f6d',t:[3,5],x:["I got your face tattooed. The tattoo artist was new. Wanna see?","I named my son after your username. Even the dot.","I slept outside your building. It wasn’t yours. I also slept outside yours."],o:[
 [["Thanks, but take care of yourself",0,6,15,"He’s doing better. He took up pottery."],["Invite him to tour the studio",0,4,25,"He corrected three mistakes in your bio."]],
 [["Show me!",0,1,30,"It looks like an eggplant. A happy eggplant."],["Send a signed photo",-5,2,5,"He asked for a bigger one. For the ceiling."]],
 [["Sell him the “Ultimate Fan” membership",40,-7,0,"He picked the “lifetime” option.","sold a lifetime membership to your most fragile fan"],["Make fun of him on a live",0,-10,-1.4,"Silence in the chat. Even Tartine thought it was harsh.","mocked a fan on a live"]]]},
{k:'impo',n:"Tax Office",c:'#2b5a8a',t:[3,5],x:["We watched your videos. All of them. Then your tax return.","You list a pool as “set decoration”. Care to elaborate?","The studio, the car and the parrot are all “work tools”?"],o:[
 [["Pay it all",-110,6,0,"The inspector told you to have a nice day. Extremely rare."],["Ask for help filing",-80,5,0,"She made a spreadsheet. It was beautiful."]],
 [["The parrot really does work",-60,0,25,"He testified. Outstanding video."],["Ask for more time",-90,0,0,"Granted. With a smile that chilled you to the bone."]],
 [["Move to a sunny rock",120,-13,-1,"You now talk to your followers from a sunny parking lot.","moved away to dodge taxes"],["Ignore the letter",0,-7,0,"They liked your latest story. They know.","ignored the tax office"]]]},
{k:'mini',n:"Ministry of Youth",c:'#1463c4',t:[4,5],kr:[60,100],x:["A campaign against online scams. Young people listen to you, we checked twice.","We’d like you to explain what an “algorithm” is to the minister.","Would you accept a medal? It’s small, but sincere."],o:[
 [["Of course",30,7,40,"Useful campaign, lots of views. The minister learned “LOL”."],["Yes, for free",0,9,35,"The medal is small. It is sincere."]],
 [["Can I pick the music?",30,4,30,"The minister danced. The nation held strong."],["Let me read the script first",25,5,15,"You deleted “lit” 14 times."]],
 [["No politics, thanks",0,0,0,"They understand. They got Chadwick."],["Only if I get to be minister",0,-3,20,"They hesitated. For one second. But they hesitated."]]]},
{k:'cire',n:"Wax Museum",c:'#c98a00',t:[4,5],x:["We’d like to dip you. In wax. That came out wrong.","Your statue melted over the summer. Shall we redo the nose?","Would you rather stand near Napoleon or near the restrooms?"],o:[
 [["Near Napoleon",40,1,35,"Visitors keep asking if he’s your agent."],["Near the restrooms, more foot traffic",45,2,45,"The most-seen statue in the museum. You’re a strategist."]],
 [["Touch up the chin a little",30,-1,10,"It looks like your cousin. The hot one."],["Donate my actual sweater",0,3,15,"The statue dresses better than you."]],
 [["Demand an entire wing",80,-6,-.4,"They moved the French Revolution.","had the French Revolution moved for your statue"],["Decline",0,1,0,"They put in a plant instead. It’s a hit."]]]},
{k:'oeuf',n:"An Egg",c:'#c98a00',t:[5,5],x:['…',"(The egg saw your message. You didn’t send one.)","(The egg is typing. It’s been four hours.)"],o:[
 [['« … »',0,3,40,"(The egg approves.)"],["I’m going to pass you",0,0,60,"(The egg isn’t shaking. You are.)"]],
 [["Are you raw or hard-boiled?",0,0,25,"(Nobody had ever dared.)"],["Wanna do a video?",0,1,50,"It came. It said nothing. 90 million views."]],
 [["Threaten it with a frying pan",0,-9,-1,"The entire Internet sided with the egg.","threatened an egg with a frying pan"],["Leave it alone",0,4,0,"(The egg respects that.)"]]]}];
const MK=Object.fromEntries(MSG.map(m=>[m.k,m]));
/* invitations de créateurs */
const INV=["Hey! New follower here, and I have a video idea. Wanna film?","I’ve got a free slot, a camera and no ideas. Fill in the blank?","Our communities are fighting in the comments. Might as well film it.","My editor says your face does well in thumbnails. You in?","I heard you always say yes. Is that true?","I was supposed to film with someone else, but they got stuck in a fridge. You free?"];
const INVO=[[["Let’s film!",'go'],["Say when, I’m there",'go'],["Yes, but I pick the thumbnail",'go']],[["How much are you paying?",'pay'],["My agent will send you a quote",'pay']],[["Not right now, sorry",'no'],["I’m on a creative break",'no'],["Your channel’s too small for me",'rude']]];
const REFUS=["“My agent says your reputation stains.”","“I have water polo. With ponies. All year.”","Seen. Nothing. Seen again.","“Maybe. (That’s a no.)”","“I’m already filming with someone a bit more… clean.”"];
const STY={'humour':"Comedy",'défi':"Challenge",'sérieux':"Serious",'drama':'Drama'};
const CON={
 'humour':["We swap moms for 24 hours","{c} reads my worst comments","First to laugh pays the rent","We reenact our roommate fights","{c} reacts to my 2014 photos"],
 'défi':["Last one standing in the ball pit with {c}","Crossing the city without saying “um”","100 pancakes, 2 people, 0 regrets","{c} puts me through their workout","Living in a (parked) car for 24 hours"],
 'sérieux':["{c} explains their job for real","We answer your letters","Why we’re all so tired","Behind the scenes with {c}","We fix a toaster. Slowly."],
 'drama':["I tell {c} some hard truths","{c}: we settle the score","The day {c} let me down","We read our contracts LIVE","Lie detector with {c}"]};
const COLF=["The thumbnail has two open mouths. That’s twice as good.","You ended up at a kebab shop at 4 a.m. Off camera, sadly.","The comments want you two to get married.","The mic was off for 20 minutes. Nobody noticed.","Your handshake is already a meme."];
