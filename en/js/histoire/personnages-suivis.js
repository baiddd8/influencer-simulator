/* ========== TROIS PERSONNAGES QUI TE SUIVENT TOUT LE JEU ========== */
/* vu dans cette partie ou dans une autre */
const vuQ=k=>!!S.lt[k]||dejaVu(k);
const HIST=(n,c,img,l)=>l.forEach(([k,cond,x,o,f],j)=>{const[,xx,oo,say]=DISC(k,x,o);QM(k,n,c,xx,oo,say,f,img);STORY[k]=[1,()=>!S.lt[k]&&!dejaVu(k)&&(!j||k==='vi1'||vuQ(l[j-1][0]))&&cond()]});
HIST(VICO,'#3d4a5c',{av:'agent'},[
 ['vi0',()=>S.peak>=2e6&&!S.staff.agent,"Who’s handling your contracts? YOUR MOTHER? Are you kidding me, with two million followers? I’m Agent Genhar. Hire me before she signs you to a doily company.",[
  ["Say you’ll think about it","I’ll think about it","Think fast, dammit. I take 80%. That’s the friend price.",0,0,0,"Agent Genhar is waiting for you in Humbled. The biggest contracts go through him."],
  ["Defend Mom","She’s doing a great job","Oh, I’m sure. She signed a contract with a heart instead of a name.",0,4,0,"Mom read the message. She found it “a little tense.” Genhar is waiting for you in Humbled."],
  ["Provoke him","And who are your clients, exactly?","A trained dog. Huge star. Still owes me 40 bucks, the jerk.",0,-1,20,"The dog declined to comment. Genhar is waiting for you in Humbled."]]],
 ['vi1',()=>S.staff.agent,"Okay. I’m here. I called your mother, she gave me the file and a quiche. She’s adorable. Now, enough of this crap: brands go through me. If it’s garbage, I tell them to get lost without asking you. That work for you? I don’t care, actually.",[
  ["Trust him","Do what feels right","FINALLY, someone with a brain. The quiche was excellent, by the way.",0,1,0,"Genhar replaces Mom for all brands."],
  ["Ask him to stay polite","Just be polite to them, okay?","I am polite. I say “sir” first.",0,3,0,"“Sir, go jump in a lake.” It’s true. He’s polite."],
  ["Ask where the quiche is","Any quiche left?","No.",0,0,12,"Mom made another one. She wrote “not for Genhar” on it."]]],
 ['vi2',()=>S.staff.agent&&S.peak>=3e6,"If anybody asks, you and me had lunch Tuesday. 2 PM to 7 PM. You had the fish. Don’t ask questions, it ticks me off.",[
  ["Cover for him","That fish was delicious","You’re a brother. You had dessert, too.",45,-5,0,"You’ll never know what he did on Tuesday. He paid you back for the fish."],
  ["Ask what he was doing","Where were you on Tuesday?","…At my daughter’s dance recital. There. Happy? Tell anyone and I sell you to a circus.",0,4,0,"He showed you the video. She’s a good dancer. He mostly filmed his shoes, he was shaking."],
  ["Decline","I hate fish","Then the MEAT, dammit. You had the meat.",0,2,0,"He asked the trained dog instead."]]],
 ['vi3',()=>S.staff.agent&&S.peak>=8e6,"Someone offered to buy you. Not all of you: your name, your voice and your left profile. Insane money. I said I’d think about it. I thought about it. I slept badly. What the hell is that, I never sleep badly.",[
  ["Thank him for telling you","Thanks for telling me","Stop it. It’s warm, inside. It itches. It’s disgusting.",0,5,0,"He tore up the contract. He’d kept a copy. He tore that up too."],
  ["Sell the left profile","I mean, the left profile, maybe","SOLD. You walk like a crab now.",95,-6,0,"You’re no longer allowed to turn your head right on Thursdays."],
  ["Make a video about it","“MY AGENT TRIED TO SELL ME,” wanna shoot it?","Do I play myself? I’ve got a suit. I’ve got TWO suits, dammit.",0,-1,32,"He was very good. Too good. He’s getting movie offers. He tells them where to stick them."]]],
 ['vi4',()=>S.staff.agent&&S.peak>=25e6,"I gotta tell you something, and you shut your trap till I’m done. I’m not an agent. Of anything. I sold mattresses. I saw your first video one night during a sale, I thought it stank, and I watched the second one. There. You keeping me or not?",[
  ["Keep him","Of course I’m keeping you","…I’m giving you a mattress. The good one. The one I never sold to anybody. And not a word.",0,6,0,"You sleep better. So does he."],
  ["Make him a real agent","I hereby name you Agent. Officially.","IN FRONT OF WITNESSES? Ma, come look. MA, DAMMIT.",0,3,24,"A live ceremony, with a cardboard diploma. He had it framed."],
  ["Cut his commission","Then we’re going down to 60%","You weasel. …I deserved that. 60.",70,-3,0,"He negotiated against himself. He lost."]]],
 ['vi5',()=>S.staff.agent&&S.peak>=9e7,"Found my first business card. Your name’s misspelled on it. I’ve kept it in my wallet since day one, like an idiot. There. It’s not a contract. It’s just that. Tell anyone and I’ll deny it.",[
  ["Keep the card","Can I have it?","You can BORROW it. At 80%.",0,5,0,"It’s on your desk. It’s a beautiful typo."],
  ["Invite him to dinner","Tuesday. 2 PM to 7 PM. Fish.","(he didn’t reply for five minutes) I’m putting on a tie. Damn you.",-30,7,0,"This time, you were really there. His daughter danced."],
  ["Tell absolutely everyone","Too late, I told everyone","…How many views?",0,2,40,"The internet adopted Genhar. He turned down 14 clients. Very badly."]]]]);
HIST('lune.sombre','#3b3f8f',{img:LUNE},[
 ['lu1',()=>S.peak>=1200,"Hiii, it’s me again! I drew you. You have six fingers on one hand, but it’s my favorite hand. I’m Inès, by the way.",[
  ["Hang up the drawing","It’s on my wall now","ON YOUR WALL??? I’M ON A WALL???",0,4,0,"You can see it in the back of your videos. People count the fingers."],
  ["Post it","I’m showing it to everyone","My parents saw it. My teacher too. He said “six?”",0,1,20,"She got three commissions. All with six fingers."],
  ["Make it a T-shirt","Wanna make it a T-shirt? You get a cut","A CUT? OF A T-SHIRT?",35,0,0,"The right sleeve is a bit wider. Because of the finger."]]],
 ['lu2',()=>S.peak>=6e4,"Can I tell you something? Kids at school make fun of me for watching you. I don’t care. Well, I do. But I still watch.",[
  ["Really talk to her","They made fun of me in middle school too. I was a bad dancer. I still am.","…You really are a terrible dancer. Thank you. That helps a lot.",0,6,0,"She danced in the schoolyard. Badly. Five people joined in."],
  ["Mention it in a video, no names","I’ll talk about it in my next video, without saying your name","The whole school watched it. Nobody knows it’s me. I know.",0,3,22,"Hundreds of messages: “me too.” You read a lot of them."],
  ["Make a joke","Tell them I’m worse in person","Ha ha. Yeah. Have a good night!",0,-3,8,"You reread your message that night. It felt a little short."]]],
 ['lu3',()=>S.peak>=1.5e6,"I started my own channel! It’s about stars. I have 14 followers. Two are my grandmas, and 12 are people I don’t know. TWELVE.",[
  ["Follow her","Fifteen.","FIFTEEN. WAIT. IS THAT YOU?! I’M SCREAMING.",0,5,0,"You watch her videos at night. You now know four stars."],
  ["Shout out her channel","I’ll shout you out in my next video","40,000! One of my grandmas fainted. She’s fine. She followed again.",0,3,18,"Her video on black holes is the kindest thing on the internet."],
  ["Sell her your advice","I sell a course, friend price","Oh. How much is “friend”?",30,-7,0,"She paid with her savings. Even Genhar thought that was cold."]]],
 ['lu4',()=>S.peak>=3e7,"An interviewer asked me: “Who inspired you?” I said: “Someone who danced badly and answered messages.” That’s it. I wanted you to know before the article came out.",[
  ["Suggest a video together","Wanna make a video? You, me, the stars.","I brought the first drawing. It still has six fingers.",0,3,45,"The calmest video on your channel. And one of the most watched."],
  ["Just reply to her","You did all of it. I just wrote back.","That’s the part you don’t get. Nobody writes back.",0,8,0,"You answered 300 messages that night."],
  ["Ask her to plug your brand","Could you mention my product in the article?","…I’ll ask if there’s room.",90,-9,0,"There was room. She didn’t send another heart."]]]]);
HIST("Brigitte_Truth",'#7a5a8c',{img:BRIG},[
 ['bg1',()=>S.peak>=2.5e4,"Your video yesterday was too long, too loud and badly framed. I watched it four times to be sure.",[
  ["Ask for her favorite part","And on the fourth time, what did you like?","The end. Because it was over. …And the fridge joke.",0,4,0,"She liked the fridge joke. This is now a historic date."],
  ["Correct one of her typos","There’s a typo in your message","WHERE?! …Sir. There is none. I proofread it eight times.",0,-2,20,"There was none. She won. She kept the screenshot."],
  ["Invite her to comment live","Come roast me on a live","What time? I’ll put on a blouse.",0,0,28,"She roasted your live, your sweater and your lamp. Record audience."]]],
 ['bg2',()=>S.peak>=2.5e5,"You have a water leak. I did not see it in the video. I saw it on MY CEILING. Hello. I live downstairs.",[
  ["Go down and fix it","…On my way with a mop","The door is open. I made a cake. It is not a gift, it was extra.",-15,5,0,"The cake was excellent. It was not extra at all."],
  ["Ask if she heard everything","So you can hear… everything?","For THREE YEARS. I know your titles before they come out.",0,1,26,"“MY HATER LIVES DOWNSTAIRS”: she insisted on proofreading the title."],
  ["Ask why she watches","You can already hear me, so why watch too?","To check. And because it’s very quiet when you’re not home.",0,6,0,"Now you knock twice on the floor when you get home. She knocks back."]]],
 ['bg3',()=>S.peak>=3e6,"People are being nasty in your comments. That is MY job. I deleted 400 messages from amateurs. They can’t even criticize properly.",[
  ["Hire her as moderator","Brigitte, you’re hired","I accept. First order of business: no capital letters before noon.",-35,3,18,"Your chat is now the most polite place on the internet. People are scared."],
  ["Thank her","Thank you, Brigitte. Really.","Don’t say “really.” It weakens the sentence. …You’re welcome.",0,6,0,"She sent a heart. Then took it back. Then sent it again."],
  ["Ask her to teach criticism","Teach them, on video","“Proper Hating, in Ten Lessons.” I already have an outline.",0,1,34,"Lesson 1: “First, we say hello.”"]]],
 ['bg4',()=>S.peak>=4e7,"I’m moving in with my sister. By the sea. I counted: I have seen 1,204 of your videos. Three of them are good. I won’t say which. All the best, neighbor.",[
  ["Help her move","I’ll carry the boxes. All of them.","Careful, that one’s fragile. It’s your videos. I put them on VHS.",0,8,0,"She’d graded every single tape. You spotted a B+."],
  ["Ask which ones","WHICH ONES, Brigitte?","The fridge joke. The one with the leak. And the one where you wrote back to that girl.",0,4,30,"You pinned them. She commented: “Poorly organized.”"],
  ["Dedicate a video to her","The next one’s for you","Keep it short.",0,3,42,"It’s 2 minutes long. It’s the fourth good one. She wrote to tell you, on a postcard."]]]]);
