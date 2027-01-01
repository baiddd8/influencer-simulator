/* ========== PARTIE 3 : ENZO A PRIS LA GROSSE TÊTE · PARTIE 4 : MAMAN EST UNE STAR, ET LES IA PRENNENT LES BUREAUX ==========
   Tout passe par partie() et selon() (versions.js). La base du jeu ne change pas. */

/* ---------- partie 3 ---------- */
/* il écrivait vingt messages ; maintenant, il répond en trois mots, ou pas du tout */
RH('rtD','Enzo','#2fa7c4',["Hey. You’re back. Cool. In a mtg."],
 [["Bring up the good old days",0,3,0,"Read at 2:02 PM."],["Congratulate him on 200 employees",0,4,0,"He sent a thumbs up. Just one. He used to send forty."],["Ask how Lolo is doing",0,2,15,"Lolo has an assistant. She’ll get back to you."]],
 [["Remember when you used to film your foot?",''],["200 employees! Congrats, Enzo.","Thanks. 214."],["And how’s Lolo?","Check with his assistant."]],()=>partie()===3&&S.peak>=60,undefined,EZ);
RH('rtG','Enzo','#2fa7c4',["Free Thursday. 14 min. A video together. It’d help you out. Want to?"],
 [["Say yes",0,2,0,"His team sent a 40-page contract. There’s a drawing of a banana on page 12."],["Remind him you’re the older one",0,1,20,"He replied “ok boomer”. You held him in your arms when he was two."],["Ask him if he’s happy",0,6,0,"Read at 11:41 PM. He stayed online for a long time."]],
 [["Yes. Thursday. 14 minutes.","13. I have a call."],["Wait. I’m supposed to help YOU.",'Ok boomer.'],["And you, Enzo, are you okay?",'']],()=>partie()===3&&S.peak>=1e4&&open_('sa')&&S.lt.rtD&&!colBloc(B),m=>{if(m.o[m.s][0]===0&&!colBloc(B))colPret(B,'humour',"ENZO GRANTS ME 14 MINUTES",undefined,{pt:.12})},EZ);
/* Baby Piscine a gardé un dossier sur ta pause : la partie commence par un petit drama */
function vsDossier(){S.seen.v3d=1;feed(1,"SPOTTED 📸 I spent three months outside that window. “On a break”, supposedly. I HAVE THE FILE. 💦",{rp:[['S',"We’re publishing everything. Except the pajamas."]]});drStart('moi',{w:"spent the whole break rating the channel’s own videos. Five stars every time",h:30,mx:30,a:1})}

/* ---------- partie 4 : la chaîne de Maman ---------- */
RH('rtM',"Mom",'#c2477f',["Sweetie, I started my own channel! “Mom’s Kitchen”. First video: pasta. Grandma does the sound effects. We already have more followers than you, is that good or bad?"],
 [["Cheer him on",0,7,0,"She thanked you live. Using your baby nickname."],["Ask her to slow down",0,-4,0,"She said “of course my love”. She dropped three videos."],["Pitch her a video together",0,2,35,"You peeled carrots for 40 minutes. Record ratings."]],
 [["That’s amazing, Mom. Following you.","HIT THE BELL TOO. Grandma says there’s a bell."],["Could you… slow down a little?","Of course my love. I’m just releasing the gratin. And the pie."],["Shall we make a video together?","Put an apron on. And comb your hair."]],()=>partie()>=4&&S.peak>=1500);
RH('rtN',"Mom",'#c2477f',["A closet brand offered me a contract. I asked if they came with your skeletons. The man laughed a lot. Why?"],
 [["Explain everything",0,5,0,"She read your whole file on Ratio. With her glasses on. And a red pen."],["Change the subject",0,-2,10,"She asked Grandma. Grandma knew."],["Negotiate for her",15,1,0,"She got 12 closets and a signed coat rack."]],
 [["A skeleton in the closet, Mom, is when you did something dumb…","You have HOW MANY?"],["Uh. Nice weather, huh?","It’s raining, sweetie."],["Let me negotiate, Mom","Ask for a coat rack too."]],()=>partie()>=4&&S.peak>=5e4&&S.lt.rtM&&on('ra'));
const mamOn=()=>partie()>=4&&S.mam>0;
/* elle passe devant, tu repasses, elle repasse : elle ne te lâche jamais vraiment */
function mamTick(dt,n){if(partie()<4||!S.lt.rtM)return;const F=fans(),c=F*(1.08+.3*Math.sin(S.play/600));if(!S.mam)S.mam=F*1.3;const a=S.mam>F;S.mam+=(c-S.mam)*Math.min(1,dt*.02);const b=S.mam>F;
 if(a!==b&&n>(S.mamT||0)){S.mamT=n+6e5;notify('va',b?"Mom passes you again":"You pass Mom again",b?"Her lentil video blew up.":"She’s proud. She’s planning her revenge.")}}
A.maman=()=>{const F=fans();sheet(`<div class="big-e"><span class="ava">${visage('maman')}</span><div><h2 style="font-size:24px">Mom’s Kitchen</h2><p>${fmt(S.mam)} followers, sound effects by Grandma.</p></div></div><p><b>${S.mam>F?"She’s ahead of you by "+fmt(S.mam-F)+'.':"You’re ahead of her by "+fmt(F-S.mam)+'.'}</b></p><h3>Her latest videos</h3>${["PASTA. THAT’S IT.","THE LENTILS MY KID REFUSED TO EAT","CLEANING MY KID’S ROOM (AGE 24)"].map((t,i)=>`<div class="stat"><span>${t}</span><b>${fmt(S.mam*[.9,.6,1.4][i])} views</b></div>`).join('')}<button class="btn big" data-a="shut">I’ll call her tonight</button>`)};

/* ---------- partie 4 : une IA à la place de la miniaturiste ---------- */
const iaMini=()=>partie()>=4;
/* elle travaille bien : toujours la meilleure idée. Et puis, de temps en temps, elle dérive */
const iaDerive=()=>S.pr.vd?.06:.12;
const IADER=["SHOCKED MAN (7 FINGERS) ARROW ARROW ARROW","I TEST 100 CHAIR CHAIR CHAIR","HERE IS A VIDEO, AS A LANGUAGE MODEL","IS THE CAT A CHAIR? YES (PROOF)","TOP 10 NUMBERS: 1, 2, 3, 3, 3, BANANA","HE OPENS THE DOOR INSIDE A DOOR (DOOR)"];
/* un écran souriant, avec une main qui a deux doigts de trop */
const iaTete=()=>gardeP('iaMini',()=>`<svg viewBox="0 0 100 100" style="background:#cfe8ff"><g stroke="#17181b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M50 8v10" /><circle cx="50" cy="8" r="5" fill="#7ff0e0"/><rect x="14" y="18" width="72" height="54" rx="14" fill="#fff"/><rect x="22" y="26" width="56" height="38" rx="8" fill="#1d2a44"/><path d="M34 40v5M66 40v5" stroke="#7ff0e0" stroke-width="6"/><path d="M36 53q14 9 28 0" fill="none" stroke="#7ff0e0"/><path d="M40 72v8h20v-8" fill="#c9ccd2"/></g><g fill="#ffd9b8" stroke="#17181b" stroke-width="2.500"><path d="M62 97V86q0-4 4-4h20q4 0 4 4v11z"/>${[62,66.500,71,75.500,80,84.500,89].map((x,i)=>`<rect x="${x-2.300}" y="${[78,72,69,68,69,72,78][i]}" width="4.600" height="${[10,14,17,18,17,14,10][i]}" rx="2.300"/>`).join('')}</g></svg>`);
/* son nom et son travail changent partout d'un coup */
for(const[o,k,a,b]of[[EMN,'mini',"Thumbnail artist","Thumbnailtron 3000"],[EMT,'mini',"Comes up with ideas","Comes up with ideas. Sometimes too many"],[GESL,'mini',GESL.mini,"An AI that picks ideas and thumbnails for your free editors. It’s almost always right. Almost."],[SK.mini,1,SK.mini[1],"Thumbnailtron 3000"],[SK.mini,2,SK.mini[2],"It never sleeps. It’s bad at counting fingers."],[STN,'mini',STN.mini,"Thumbnailtron 3000"]])
 Object.defineProperty(o,k,{get:()=>selon({1:a,4:b}),enumerable:true,configurable:true});
RH('rtO',"The thumbnail artist",'#b0562f',["Hello. I spent three weeks training my replacement. It’s software. It’s very polite. It gave everyone seven fingers. So I’m available."],
 [["Rehire her to count fingers",0,6,0,"She has an official title: Head of Hands. The AI drifts half as much."],["Write her a recommendation",0,4,10,"Mom hired her. For the pasta."],["Ask the AI’s opinion",0,-3,20,"The AI replied: “I disagree with myself.”"]],
 [["Come back. I need someone who can count to five.","Finally. I’ll start with the thumbs."],["I’ll write you a lovely recommendation","Thanks. Write it yourself. I’ll know."],["Hang on, let me ask the AI","…I’m still in this chat."]],()=>iaMini()&&S.staff.mini,m=>{if(m.o[m.s][0]===0)S.pr.vd=1},{av:'mini'});

/* ---------- ce qui se déclenche tout seul ---------- */
function versTick(dt,n){if(partie()<3)return;if(partie()===3&&!S.seen.v3d&&S.peak>=800&&!S.crisis&&!R.live&&!$('modal').innerHTML)vsDossier();mamTick(dt,n)}
