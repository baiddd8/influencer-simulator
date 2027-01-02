/* ========== LES MARQUES : MAMAN, PUIS VICO ========== */
const maVi=m=>m.ag==='V';
const RELA={
 frig:["It’s a box with a carrot in it. ONE carrot, sweetie. They looked so proud. Would you do a little ad for them?","Some clowns selling one carrot in 14 little bags. I swear. ONE carrot. They pay, so whatever."],
 vpn:["Some very worried gentlemen. They say someone’s in your wifi. I looked behind the router, there’s nobody. They’d like you to mention them.","The wifi paranoids. The guy was whispering on the phone. I yelled, he hung up, he called back with more money."],
 form:["A very motivated young man. He teaches people to teach people. I didn’t follow all of it, but he smiled a lot. Maybe too much.","A con man in a suit two sizes too small. He sells hot air, but by the pound. Your call. Me, I need a shower."],
 land:["Very cheap clothes, €1.99. I washed one to see. I never found it again, sweetie. They’d love you to show them off.","Two-buck garbage clothes. I sneezed, the sweater split in half. They want an unboxing."],
 mob:["A little phone game, with dragons. They’d like you to say you play every day. Do you play it? You never tell me anything anymore.","A dumb game. 300 characters, zero gameplay. They want you to lie with a smile. You’ve had practice."],
 card:["A drink that wakes you up. I gave your father one: he repainted the garage. At night. Mind your little heart, okay?","Their juice wakes the dead. I drank one, I saw my grandma. She yelled at me. The check is clean."],
 rug:["A coin that doesn’t exist, but it’s worth a lot. I asked to touch it. There was a silence. I have a funny feeling, sweetheart.","A scam with a rug. The guy said “trust me,” for crying out loud. Nobody’s tried that on me since 1987."],
 casi:["A casino. The man goes by “Uncle,” but he’s not your uncle, I checked. I’d rather you said no. But you’re a big boy.","Uncle’s casino. They’re scum, but they’re punctual scum. Your kids will lose their shirts, I’m warning you."],
 sav:["Oh, I like these ones! They make soap. It washes. The man asked me how I was. Nobody ever asks me.","Some… normal people. They make soap. I looked for the catch for two hours. There isn’t one. It really bummed me out."],
 luxe:["Some very fancy people are lending you a jacket. No sitting, no breathing. Wear a T-shirt under it, it’s chilly.","Snobs with a stick up their nose. They lend you a jacket, you don’t breathe in it. Contempt pays well."],
 ctA:["Candles that don’t give any light. They reminded me of your grandfather. They loved your pretty photos!","Candles that don’t light up. I repeat: candles. That don’t light up. Good grief."],
 ctB:["Super squishy cushions. I hugged one and couldn’t let go. They think you’re very photogenic, and they’re right.","Depressed cushions. That’s their concept. I sat on one and thought about my ex."],
 ctC:["A lovely water bottle! Drink lots of water, sweetie. It’s a bit of a snob, for a bottle, but it keeps things cold.","A water bottle. For 90 bucks. It looked down on me. A WATER BOTTLE."],
 ctD:["They sell socks one at a time. I offered them all the ones you’ve lost. They want a photo of your left foot.","They sell ONE sock. Just one. For the other, you gotta call back. I said words I don’t regret."],
 ctE:["Very beautiful watches, running very late. They meant to write you in March. Poor things. They’re offering you a nice contract.","Watches that don’t tell time. We had a 9 AM meeting. They showed up Thursday, the morons."],
 ctF:["A hotel with no windows. I asked if they had a night-light for you. They said yes, isn’t that sweet.","A hotel with no windows. That’s called a basement, dammit. But a basement at 400 a night."],
 ctG:["A perfume that smells like a hallway. It took me back to your first day of school, when I left you there. They’re looking for a face.","A perfume called “draft.” You pay, you get nothing, it smells like a door. Hats off, boys."],
 ctH:["Suitcases that don’t open. I’d already folded your clothes, so they’re sitting next to it. They’d like some travel photos.","Suitcases that don’t open. I kicked one. My foot hurts. The contract’s good."],
 ctI:["They’re lending you a big boat! It doesn’t move, so I’m not worried. Wear a life jacket anyway.","A yacht that never leaves the dock. Like my brother-in-law. Except he doesn’t pay."],
 ctJ:["A gorgeous villa where everything’s fake. The pool is painted on! I almost dove in, sweetie. They want photos.","A cardboard villa. I put my glass on a painted table. It fell. They apologized by check."],
 ctK:["A 24-pound necklace. Think of your back. They’ve booked a physical therapist, I asked for his name, he sounds nice.","A 24-pound necklace. That’s not jewelry, that’s a punishment. But did you see the number at the bottom?"],
 ctL:["An airplane! It’s broken, which is perfect, you’ll stay on the ground. They’re lending it to you for photos.","A jet that doesn’t fly. So, an RV with wings. Take your photo and scram."],
 npA:["More wifi gentlemen, but polite ones. They said “hello” and “long term.” I made them coffee.","Boreal. The VPN pros. No ski masks, no whispering. Year-long contract. Don’t blow this one."],
 amA:["A pink powder that tastes like “cloud.” I tried it: it’s true, you can’t taste a thing. They want you all year round.","Amen, the powdered drink. 14 flavors, 14 kinds of nothing. They want to sign you for a year, the lunatics."],
 cbA:["The drink from the repainted garage. They say you order a lot of it. Sweetie, are you SLEEPING?","Cardiac. They’ve got your purchase history, the freaks. They want you as an athlete. You. An athlete. I laughed, then I saw the price."],
 rvA:["A game with a hill and screaming. You’d play one evening at their place. Wear your headset, for the neighbors.","Hill Supreme. Three dimwits on a mound. They’re paying a fortune for you to cheat on Shack Royale. It’s dirty. I love it. But if you sign, Shack takes 10% off you. They yelled it at me over the phone."],
 rvB:["A game with soldiers who run funny. I asked if they were hurt somewhere. They want you for a week.","Cringe Zone. A 900 GB update. I could die three times waiting. The check downloads fast, though. But if you sign, Shack takes 10% off you. They already got the saw out."],
 rvC:["A game where people insult each other respectfully. It’s not really my thing, but the man was very polite on the phone.","Moral Valor. 12-year-olds are going to insult your mother. I warned them: that’s MY job. I mean, no. Never mind. But Shack takes 10% off you if you say yes. They cried. Then they threatened."],
 voA:["A bank. Their offer is teeny tiny. I think they’re waiting for you to haggle. Your father did that at the flea market.","U-Turn Phones, the bank. Their first offer is an insult. I answered with another insult. Negotiate, dammit."],
 saA:["Three big video game companies invited you on the same night! Mega Box, Funtime and Superbro. Which shirt are you wearing?","THE BIG FISH. Mega Box, Funtime and Superbro are throwing their parties THE SAME NIGHT, the idiots. Mega Box has the cash, Funtime has the crowd, Superbro has a bit of both. Whoever you pick, you keep: long-term deal. Where are you going?"],
 ctM:["A chair with 14 settings. Sit up straight, sweetie. They say it was made for you.","A gaming chair with 14 settings. I touched one, it ejected me. Do I sue or do you sign?"],
 ctN:["Lovely metal posters. I put one up at home: it’s you at 6, dressed as an astronaut. They’d like to make more.","Scrap metal posters. Held up by magnets and optimism. They pay. I couldn’t care less."],
 ctO:["A program for going on the Internet, and it blinks. I clicked, it sang. I sang too.","A browser that blinks like a Christmas tree. My eyes hurt, my head hurts, and I hurt for them."],
 refu:["The shelter! 34 little dogs, sweetie. They’re cold. They have no money, but I’ve already knitted eleven sweaters. Shall we help?","The mutt shelter. Not a dime in it. …One of them licked my hand. Answer them, dammit."],
 mair:["City hall wants you to come unveil a roundabout. I’ve already told the whole street you’d be there. But no pressure.","Some hick town hall. A traffic circle. They’ve got a traffic circle and they’re HAPPY about it, for Pete’s sake."],
 jour:["A journalist wants to write about you. I told him all about your chickenpox for an hour. Maybe you should be the one to answer.","Some hack reporter. He’s digging for dirt. I told him to get lost, he wrote that I told him to get lost."],
 tele:["TV, sweetie! TV! There’s no toothpaste on their island, so I packed you four tubes.","TV. Has-beens on an island. They want you to eat bugs for a microwave."],
 impo:["The tax people. Stay calm. I’ve kept all your receipts since 2009, in a shoebox.","The tax people. I don’t exist. We’ve never spoken. You don’t know any Genhar."],
 mini:["A government ministry! They want you to protect young people from scams. I’m so proud I called the neighbor.","A government ministry. They can’t send an attachment, but they want to give you a medal."],
 cire:["A museum wants to make your statue. In wax. I asked them to put a sweater on it. It’ll be cold.","A museum wants to dip you in wax. I know people who’d pay for it not to be a statue."]};
const OUVM=["Sweetie, someone called for you. I got a pen.","Hi sweetheart. Have you eaten? Good. I have a little offer.","Me again. Am I bothering you? I wrote up a nice neat summary.","Hello, my big boy. I listened carefully, and I said thank you four times.","We got a very nice message. Well, I thought it was nice.","Don’t worry, nothing serious! It’s for work."];
const OUVV=["Yeah, it’s me. Read it and zip it.","I got something. It’s not the deal of the century.","You awake? Don’t care. Listen.","More clowns. Here.","I’ve got twelve seconds. Eleven. Okay.","Damn phone, it never stops.","I’ll sum it up, because their email is three pages of garbage."];
const REPM=[["I told them, very gently. They said: "," That’s good, right?"],["I passed it on, with a little heart. Their answer: "," Wear a jacket."],["They say: "," I told them thank you from you."],["Hold on, let me reread it: "," There. I’m proud of you either way."]];
const REPV=[["They said: "," There. Riveting."],["I’ll read you their nonsense: "," I hung up halfway through."],["So they say, get this: "," I’ll spare you the rest."],["Their big boss said: "," I told him to calm down."]];
const hsh=(m,q=0)=>{let h=q*7+(+m.x||0)*13+(m.o?.[0]?.[0]||0)*5;for(const c of m.k)h=(h*31+c.charCodeAt(0))%99991;return h};
const relT_=m=>RELA[m.k]?.[maVi(m)?1:0]||MK[m.k].x[m.x];
const relR=(m,t,j)=>{const l=maVi(m)?REPV:REPM,q=l[(hsh(m)+j)%l.length];return`${q[0]}«${'\u00a0'}${t}${'\u00a0'}»${q[1]}`};
const mAv=()=>`<span class="av" style="overflow:hidden">${visage('maman')}</span>`;
/* Genhar envoie balader les marques nulles sans demander */
const VNO={
 rug:["RugCoin called back|i said “take a hike”|they said “how much?”|i said “how far”|anyway it’s handled"],
 casi:["Uncle Jackpot wanted to talk to you|i sang him a song|a very rude song|i think he cried|you’re welcome"],
 form:["that other con man, the €997 one|he asked me for my “why”|i showed him the door|that was my “why”"],
 land:["Landfill sent you a sweater|i opened it|it vanished in my hands|i said no for both of us"],
 mob:["Shadow Wallet Whatever|they wanted your face on an orc|i said the orc deserved better|no wait|i said YOU deserved better|anyway they’re gone"],
 vpn:["the wifi paranoids|they said “we know where you are”|i said “come on over, morons”|they did not come over"],
 frig:["the carrot box people|i mailed them back the carrot|with a note|i won’t repeat the note"],
 sav:["i told a soap brand to get lost|very loudly|then i read their email|they were good people|crap|i called back to apologize|they were nice about it|that’s worse"],
 luxe:["the snobs with the jacket|they said you were “almost” good enough|ALMOST|i’ve got no voice left"]};
const isV=m=>m.k==='spa'&&String(m.c)[0]==='V';
const REACV=[["You’re right to thank me.|80%.","Yeah yeah.|Back to work."],["Go ahead, laugh.|I’m all out of vocal cords.","At least someone’s having fun here."],["What?|I was polite.|I said “goodbye.”","You like your mother better, is that it?|…|Me too, a little. She makes quiche."]];
function vnoGo(k){push({k:'spa',c:'V'+k,x:0,o:[[0,0],[1,0],[2,0]],a:0,s:0,log:[],ctx:"Offer declined: "+MK[k].n+'.',fx:'+1 karma',u:1},1);karma(1,"Genhar turned down "+MK[k].n);if(k==='vpn')S.vno++;const l=spT('V'+k).split('|');notify('gh',VICO,l.at(-1));if(R.app==='gh'&&!R.thread)show('gh')}
MK.bg2.x=[MK.bg2.x[0]+" (Yes. The lady downstairs, in the building’s group chat. That was me.)"];
