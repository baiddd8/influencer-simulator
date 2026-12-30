/* ========== LE RETOUR : ce qui n'existe qu'après une pause ==========
   Les écarts entre la partie 2, 3, 4… passent par selon(), dans versions.js.
   S.ret : l = trois créateurs qui doutent, n = combien sont convaincus. Une vidéo à toi en convainc un. */
const RETP=()=>[2,10,15].filter(i=>CR[i]);
const retOn=()=>S.ret&&S.ret.n<S.ret.l.length;
const RETD=()=>selon({2:["“THEY ALL COME BACK. THEN THEY LEAVE AGAIN.”","“wake me up when it’s official”","“I bet a fork you’ll last three days.”"],3:["“AGAIN? I ALREADY PUT THE CONFETTI AWAY!”","“second nap interrupted”","“I lost my fork last time. I’m betting the spoon.”"],4:["“I DON’T CELEBRATE ANYMORE. I STAMP A LOYALTY CARD.”","“i sleep with my eyes open, just in case”","“I’m out of silverware.”"]});
const RETOUI=["OK. NOW I BELIEVE IT. THE HANDSOME ONES ARE BACK!","fine. i opened one eye. welcome","I lost my fork. Good to see you again."];
/* à appeler quand une vidéo à toi sort */
function retVideo(){if(!retOn())return;const r=S.ret,i=r.l[r.n],t=RETOUI[RETP().indexOf(i)]||RETOUI[0];r.n++;S.rel[i]=(S.rel[i]||0)+1;feed(i,t);
 if(r.n<r.l.length)return notify('ra',CR[i].n+' y croit',"Left: "+(r.l.length-r.n)+" left to convince.");
 spread(Math.max(200,fans()*.2));S.buffs.push({p:'*',m:2,e:now()+3e5});chime();notify('ra',"Everyone believes in you","+20% followers, then ×2 for 5 minutes.")}
/* la petite carte sur SkipAd */
const retC=()=>!retOn()?'':`<div class="retc"><div class="retv">${S.ret.l.map((i,j)=>`<span class="${j<S.ret.n?'ok':''}">${face(i)}</span>`).join('')}</div><p><b>${S.ret.l.length-S.ret.n>1?S.ret.l.length-S.ret.n+" creators have doubts":"One creator still has doubts"}</b>${RETD()[RETP().indexOf(S.ret.l[S.ret.n])]||RETD()[0]}<small>Drop a video to ${S.ret.l.length-S.ret.n>1?"convince one":"convince them"}.</small></p></div>`;

/* ---------- l'écran pour recommencer : des icônes, un mot chacune, et le bonus ---------- */
const TEN_='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 8L6 18l7 12 6-4v26h22V26l6 4 7-12L40 8c-3 7-17 7-20 0z" fill="#a3a7b0" stroke="#17181b" stroke-width="3" stroke-linejoin="round"/></svg>';
const pauL=(t,c,l)=>`<div class="paul ${c}"><b>${t}</b><div>${l.map(([i,n])=>`<span><i>${i}</i>${n}</span>`).join('')}</div></div>`;
const pauH=()=>`<div class="big pau">${biGris(3)}</div><h2>Taking a break?</h2>${pauL("You lose",'moins',[[pic('ab'),"Followers"],[pic('ar'),"Money"],[icon('hu'),"Team"],[icon('ev'),"Home"],[icon('pj'),"Projects"]])}${pauL("You keep",'plus',[[moi(6),"You"],[pic('am'),"Friends"],[TEN_,"Outfits"],[icon('va'),"Recap"]])}<div class="top10"><b>+${(S.com+comGain())*10}%</b><span>on all your earnings, forever. And +${Math.round((RETX-1)*100)}% followers for 5 minutes.</span></div><button class="btn big" data-a="leave3">Start from scratch</button><button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">I changed my mind</button>`;

/* ---------- les histoires du retour ---------- */
/* Dès la deuxième partie, quoi qu'il se soit passé, Enzo n'est plus dans l'équipe : il a sa chaîne avec Lolo, et il t'écrit pour te le dire.
   Le ton dépend de la fin de la première partie : 2 = en bons termes (réconciliés, ou lancé grâce à toi), 1 = parti fâché, 0 = il était resté */
const retE=()=>avant('enzoFin')||0;
const enzSuite=(b,z={})=>{b.staff.cousin=0;b.tr.cousin=0;b.enz={...b.enz,st:6,way:z.way||'part',b:Math.max(b.comN>=3?2e8:b.comN===2?8e7:2e5,+z.b||0),kept:0};b.cf[13]=b.enz.b;b.seen.egra=1};
const RH=(k,n,c,x,o,say,cond,f,o2)=>{QM(k,n,c,x,o,say,f,o2);STORY[k]=[1,()=>S.comN>0&&!S.lt[k]&&cond()]};
const EZ={av:'cousin'};
RH('rtA','Enzo','#2fa7c4',["YO YOU’RE BACK!!! So, I can’t work for you anymore: we’re on a new adventure, me and Lolo. An office. A vending machine. All thanks to you."],
 [["Say you’re proud of him",0,5,0,"He printed your message. Lolo framed it. Upside down."],["Ask for a family discount",0,1,15,"He gave you 5% off. Off nothing. It’s the thought that counts."],["Pitch a video together",0,2,20,"Lolo already has 74 ideas. All with a banana."]],
 [["I’m proud of you, Enzo. Really.","STOP. Lolo is crying. I’ve just got something in my eye."],["An office? What about my family discount?","We got you a stool with your name on it."],["Wanna shoot something together one day?","ONE DAY? We’re outside your building."]],()=>partie()===2&&S.peak>=60&&retE()===2,undefined,EZ);
RH('rtB','Enzo','#2fa7c4',["Oh look. A ghost. I started a new adventure, with Lolo. We have an office. And a plant. The plant is alive, at least. Anyway. Just FYI."],
 [["Apologize for last time",0,6,0,"He took a screenshot. He printed it."],["Wish him good luck",0,3,10,"He replied with a thumb. A real one. In a photo."],["Ask who waters the plant",0,1,20,"Lolo does. It’s plastic."]],
 [["Sorry about last time. You were right.","…Say it again, Lolo’s filming. Fine. We’re even."],["Good luck to you both","Thanks. We don’t need it. But thanks."],["Who waters the plant?","That’s confidential."]],()=>partie()===2&&S.peak>=60&&retE()===1,undefined,EZ);
RH('rtC','Enzo','#2fa7c4',["Hey!! I got kinda bored during your break. So I started a new adventure with Lolo: Banana Studio. We film a banana. It already has an agent. You’re not mad, right?"],
 [["Cheer him on",0,5,0,"He posted your message. The banana liked it."],["Pretend to cry",0,2,15,"He sent you a tissue. By mail. Lolo had already used it."],["Ask to speak to the banana",0,1,25,"It’ll call you back."]],
 [["Go for it, champ. You’re gonna smash it.","WE ALREADY SMASHED THE CAMERA"],["What am I supposed to do without you?","Hire an intern. It’s like me, but it says “good morning”."],["Put the banana on","It’s in a meeting."]],()=>partie()===2&&S.peak>=60&&retE()===0,undefined,EZ);
/* partie 4 et suivantes (la partie 3 est dans parties-3-et-4.js) */
RH('rtF','Enzo','#2fa7c4',["Hey again. We saved you a parking spot. Lolo is Secretary of Fruit. No time to explain."],
 [["Ask for a medal",0,1,25,"It’s chocolate. You ate it during the ceremony."],["Say you miss him",0,5,0,"He replied “us too”. Then “delete this message”."],["Unveil the parking spot",0,3,15,"Ribbon, scissors, speech. You don’t own a car."]],
 [["So do I get a medal?","Lolo is thinking. He put his sash on."],["I miss you two","…Us too. Delete this message."],["On my way for the parking spot","BRING SCISSORS"]],()=>partie()>=4&&S.peak>=60,undefined,EZ);
RH('rtL','lune.sombre','#3b3f8f',["94 days. I counted. I rewatched your old videos, even the bed one. Are you okay, for real?"],
 [["Tell the truth",0,7,10,"Three lines back from her. You reread them four times."],["Make a joke",0,2,20,"She laughed. Then she asked again."],["Send everyone a heart",0,-3,40,"It was a group message. She noticed."]],
 [["Not always. But I’m better now. Thanks for counting.","Ok. Then take your time. We’re here."],["I’m fine, I just changed sweaters 47 times","Haha. And for real?"],['❤️',"…That’s the same heart everyone got."]],()=>S.peak>=2500);
RH('rtP',"Baby Pool",'#ff5fa2',["SPOTTED. A gray sweater, at the supermarket, pasta aisle. At 11 PM. THAT WAS YOU ON YOUR BREAK. Do I post it?"],
 [["Post it, no shame",0,4,30,"The gray sweater is sold out nationwide."],["How much to forget it?",-40,-3,0,"He forgot. He also forgot where he put the photo."],["That wasn’t me",0,-5,20,"He zoomed in. Your name is on the sweater."]],
 [["Post it. I was hungry, so what?","YOU’RE A LEGEND. AND IT WAS KIDS’ MAC AND CHEESE. 💦"],["How much for you to forget?","Forget what? See, it’s already working. 💦"],["That wasn’t me","YOU SIGNED YOUR SWEATER. 💦"]],()=>S.peak>=2e4,undefined,{cr:1});
RH('rtI',"The inspector",'#4b5563',["Hello. I hear you’re reopening a restaurant. I kept my gloves from last time. And the thermometer."],
 [["Invite her to visit",0,4,0,"He wrote everything down. He even smiled. He wrote that down too. Your first crisis will come later."],["Offer him a burger",0,-4,0,"He put it in a bag. With a label."],["Don’t reply",0,0,0,"He left you on read. Then he put on a tie."]],
 [["Come whenever you like. It’s all open.","Nobody has ever said that to me. I’m moved. I’m measuring it."],["A little burger, inspector?","This is evidence."],['']],()=>S.pj.i===1&&S.pj.s>=1&&S.rec?.pj?.i>=2,m=>{if(m.o[m.s][0]===0)S.pr.ic=1});
