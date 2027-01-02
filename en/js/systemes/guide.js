/* ========== LE DÉBUT DU JEU, ET ENZO QUI TE GUIDE ==========
   Tout passe par un seul endroit : Ghosted. Enzo t'écrit, et le lien pour installer l'appli est dans sa conversation.
   S.gd : 0 = pas de guide (anciennes parties, et à partir de la partie 2 : les applis arrivent selon les abonnés)
          1 taper · 2 (ancienne étape Vanity : on passe à 3) · 3 être payé, à 2 000 abonnés · 4 la batterie · 5 Maman · 6 le téléphone · 7 embaucher Enzo · 7,3 le regarder poster 10 vidéos tout seul, puis le former · 7,6 (ancienne étape du stagiaire : il vient maintenant bien après, voir GCON) · 8 SkipAd · 9 la caméra · 10 = la suite, Enzo présente chaque nouveauté quand elle arrive
   Une seule quête à la fois : la suivante n'arrive que quand celle d'avant est finie
   S.gdT : moment où l'étape a commencé · S.gdN : prochaine nouveauté possible (les deux en secondes de jeu, comme S.play)
   R.dl : l'appli qui se télécharge · R.pan : la batterie est vide */
const GDL=3500,GDP=120,GDA=75;                    /* durée d'un téléchargement (ms) · calme après une appli, après un conseil (secondes) */
const gdDeb=()=>S.gd>0&&S.gd<GDF;
/* une partie toute neuve : il n'y a que Ghosted et Réglages. Enzo t'écrit, surexcité : il a vu un œuf */
const gNeuf=()=>{S.gd=1;S.seen.fgh=S.seen.gv=1;if(!S.msgs.some(m=>m.k==='gdE')){S.msgs=S.msgs.filter(m=>m.k!=='g_gf');push({k:'gdE',x:0,o:[[0,0],[1,0],[2,0]]},1)}};
/* une partie commencée avec l'ancien début reprend à la première étape pas encore faite */
const gReprise=()=>{if(!gdDeb()||S.seen.gv)return;S.seen.gv=1;S.gd=fans()<GFANS&&!mon('gf')?1:!mon('gf')?3:!S.gear.phone?6:!S.staff.cousin?7:on('sa')?S.vids?9:8:S.staff.stage||S.tr.cousin?8:7.3};
/* plus on a d'abonnés, plus une vidéo en rapporte : on sent la boule de neige jusqu'à 2 000. Ensuite l'équipe prend le relais */
const gEl=()=>S.gd?1+4*Math.min(S.peak/2000,2000/Math.max(1,S.peak)):1;
const gdDep=()=>S.play-S.gdT;
/* Humbled n'a pas de palier d'abonnés : elle arrive avec Enzo */
const gOn=k=>k==='gf'?!S.gd||!!S.name||!!S.seen.fgf:k==='hu'?!S.gd||S.gd>7||!!S.seen.fhu||!!S.staff.cousin:on(k);
const enzLa=()=>!!S.staff.cousin||gdDeb();
/* Enzo ne quitte pas l'équipe avant d'avoir fini de tout montrer */
const partOk=()=>!S.gd||on('ba')&&S.lives>0||S.peak>=3e5;

/* ---------- la toute première conversation : Enzo te parle de l'œuf, puis t'envoie Goldfish ---------- */
const GVER=["DUDE.","Did you SEE this???","ANSWER ME. This is SERIOUS."];
ST('gdE','Enzo','#2fa7c4',[GVER.join('|')],[["See what?",0,0,0,''],["Send him to bed",0,0,0,''],["Get worried",0,0,0,'']],
 [["See what?","AN EGG. A real one. No arms."],["Enzo. Go to bed.","IMPOSSIBLE. There’s an EGG, dude."],["Did something happen to your mom?","Worse. An EGG."]],'cousin');
ST('gdF','Enzo','#2fa7c4',["He’s number 1 in the WORLD on Goldfish!|He does NOTHING. He doesn’t even blink."],[["Be confused",0,0,0,''],["Shrug",0,0,0,''],["Ask how it’s cooked",0,0,0,'']],
 [["What are you even talking about?","The TRUTH. He’s the king of the Internet. An EGG."],["So what?","So if an egg can do it, YOU can. I think."],["Is he hard-boiled or soft-boiled?","Nobody dares to ask him."]],'cousin');
/* tant qu'il n'y a pas de compte : la conversation avance dès qu'on répond */
function gAvant(){if(R.anim||gOn('gf')||R.dl)return;const f=k=>S.msgs.find(m=>m.k===k),dit=k=>{push({k,x:0,o:[[0,0],[1,0],[2,0]]},1);gPrev('Enzo','enzo',MK[k].x[0])};
 if(f('gdE')?.a!=null&&!f('gdF'))dit('gdF');else if(f('gdF')?.a!=null&&!f('g_gf'))dit('g_gf')}
/* ---------- Maman paie le premier téléphone ---------- */
ST('gdP',"Mom",'#c2477f',["Sweetie, the neighbor saw you dancing on the Internet.|That’s not a job. And your phone is always off!|Here, €100 to start your project. And eat something."],
 [["Say thanks",0,0,0,"Mom gave you €100. For your project."],["Defend your job",0,0,0,"Mom gave you €100. For your project."],["Talk about food",0,0,0,"Mom gave you €100. For your project."]],
 [["Thanks Mom","You’re welcome. And wear a sweater in your videos."],["It is a job, Mom","Like the neighbor. She says she’s a spy."],["Food, or the project?","Both. Start with the soup."]],'maman');
/* ---------- Mamie a une chaîne SkipAd avant toi : ça donne envie, et un objectif ---------- */
/* l'objectif pour avoir SkipAd : toujours plus haut que là où on en est quand Enzo en parle */
const gBut=x=>Math.max(1e4,Math.ceil(fans()*x/5e3)*5e3),gSkp=()=>S.gsk||1e4;
/* le premier rival : le dernier du classement, ou le suivant si on l'a déjà dépassé. À 70% de ses abonnés (gPal), Enzo s'emballe et envoie Vanity.
   On voit son rang, on dépasse le rival, et c'est seulement là qu'on parle de Mamie */
const gRiv=()=>CR[S.gri]||CR[0],gPal=()=>S.gsm||5e3,
 /* les deux derniers seulement : au-delà, le suivant est à 120 000, bien trop loin. Il est alors déjà dépassé, et on enchaîne */
 gCible=()=>{S.gri=CR[0].f>fans()?0:1;const f=gRiv().f;S.gsm=Math.round(f*.7/100)*100;S.gsk=Math.max(gBut(1.5),Math.ceil(f*1.2/5e3)*5e3)};
ST('gdK','Enzo','#2fa7c4',["Grandma is VIRAL. People want to watch her blow out more candles.|So I opened her a SkipAd channel. REAL videos. Long ones and everything.|She already has more followers than you."],[["Be jealous",0,0,0,''],["Ask for yours",0,0,0,''],["Think of Grandma",0,0,0,'']],
 [["And why don’t I have one?","You’re too SMALL. Keep growing your Goldfish."],["I want one too","When you have more followers. Grandma has experience."],["Can she turn on a phone?","No. But she has more fans than you. Work on your Goldfish."]],'cousin');
/* ---------- l'ancien message de Maman : gardé pour les parties commencées avant ---------- */
ST('gdM',"Mom",'#c2477f',["Sweetie, the neighbor saw you dancing on the internet. Is everything okay?|Listen, Enzo is bored. Can you keep him busy? I’ll give you €15."],
 [["Say yes",0,0,0,"Mom gave you €15. For Enzo."],["Check the price",0,0,0,"Mom gave you €15. For Enzo."],["Hesitate",0,0,0,"Mom gave you €15. For Enzo."]],
 [["Yes Mom, send him over","He’s already downstairs. He brought his pillow."],["€15 FOREVER?","He doesn’t eat much. Well, he eats."],["What can Enzo even do?","Noise. But he’s motivated."]],'maman');

/* ---------- le chapitre 1 ----------
   ins : l'appli à installer · ap : l'appli où ça se passe (Enzo se tait quand on y est) · t : ses phrases, la suivante à chaque relance */
const gVoir=k=>()=>{A.open(k)};
/* un lien d'achat : il ouvre Hoarder sur le bon produit */
const gAch=k=>()=>{R.gpr=k;A.open('ho');view.querySelector('.pd.gpr')?.scrollIntoView({block:'center'})};
/* m : le numéro du message (il ne change jamais, les anciennes parties s'en servent) · pr : le produit montré dans la conversation */
const GPAS={
 /* 2 : plus envoyé, gardé pour les conversations déjà commencées */
 2:{m:7,ins:'va',ap:'va',t:["YO, it’s going UP! At 2,000 followers, they PAY you. Check your stats here, it’s so handy.","Seen your stats? I check them for you. In math class."],b:"See my stats",go(){R.vtab='n';A.open('va')}},
 3:{m:4,si:()=>monOk('gf'),t:["DUDE. You’ve got 2,000 FOLLOWERS.|From 2,000, Goldfish PAYS you. Real money. Not candy.|The button’s pinned at the top of Goldfish. Tap it.","Even Grandma gets paid to watch the cat. Click.","The egg gets paid. It’s an EGG."],b:"Get paid",go(){show('gf',1)}},
 6:{m:6,ins:'ho',ap:'ho',pr:'phone',t:["Dude. Your phone is from Grandma’s time. Here, I found a cheap one.","I called you 14 times. You were off. Get this one."],b:"View",go:gAch('phone')},
 7:{m:3,ins:'hu',ap:'hu',si:()=>gdDep()>25,t:["Dude, I want REAL money. Not pocket money. €15, and I post for you.","Hello? I put on a shirt. I’m ready to work."],b:"Hire Enzo",go:gVoir('hu')},
'7.3':{m:'form',ap:'hu',si:()=>S.gev>=GEV,t:["See that? It goes up even when you do NOTHING. But I only know one face. Pay for my training, and I’ll bring in more people.","My training! I want to learn a SECOND face."],b:"Train Enzo",go(){A.open('hu')}},
 '7.6':{m:'stg',ap:'hu',si:()=>gdDep()>12,t:["We’re swamped. My buddy wants an internship. €45, friend price. Then Goldfish runs by itself.","My buddy is waiting at the door. Since yesterday. Hire him."],b:"Hire him",go:()=>gRec()},
 8:{m:8,ins:'sa',ap:'sa',si:()=>!!S.seen.gmam&&fans()>=gSkp(),t:["DUDE. You’re READY. Your SkipAd channel is here. Pick an idea, tap it to edit, and it goes out by itself.","Grandma already put out three videos. She’s asleep in one. Let’s go, dude."],b:"Shoot a video",go:gVoir('sa')},
 9:{m:9,ap:'ho',pr:'cam',si:()=>gdDep()>6,t:["Dude, your video is all BLURRY. I thought it was my eyes. Buy a camera.","Dude, a camera. My aunt thought you were a ghost."],b:"View",go:gAch('cam')}};
/* SkipAd reste tout simple jusqu'à ta deuxième vidéo : trois titres, et c'est tout */
const gSim=()=>S.gd>0&&S.vids<2&&!S.staff.monteur;
/* Goldfish s'apprend sans un mot : un doigt montre où taper, puis tape plus vite que toi. Tout s'arrête au premier ×2 */
const gApp=()=>S.gd===1&&!S.seen.bz;
const DOIGT='<em class="doi" aria-hidden="true"><svg viewBox="0 0 64 76"><path d="M22 6c5 0 8 3 8 8v20l20 5c6 2 9 6 8 12l-3 14c-1 5-5 8-10 8H27c-4 0-7-2-9-5L5 48c-2-4-1-7 2-9s6-1 9 2l-2-27c0-5 3-8 8-8z" fill="#fff" stroke="#17181b" stroke-width="5" stroke-linejoin="round"/></svg></em>';
function gVite(){const e=view.querySelector('.gf .tdo');if(!e)return;const ap=gApp(),n=now(),v=R.taps.filter(x=>n-x<1000).length,l=R.taps.at(-1)||0;e.classList.toggle('appr',ap&&!(R.buzz>n));if(!ap)return;
 const d=R.buzz>n?0:S.taps<3||n-l>2500?1:v<4&&S.taps>7?2:0;if(e.dataset.d!==String(d))e.dataset.d=d}
const GFANS=100,GCALM=25,GFLOU=240,GPAIE=20,GVID=50;             /* GPAIE : la première paie de Goldfish. De quoi embaucher Enzo */

/* ---------- la suite : une nouveauté à la fois ----------
   [clé dans FEAT, appli, phrase d'Enzo, bouton, action] */
const GSUI=[
 ['en','en',["We’re SO late. Everyone’s on Envy. The egg posted ONE photo, people are crying.","You still haven’t posted a photo. The egg is already on vacation."],"Take a photo"],
 ['ev','ev',["Here, sweetie, the neighbor found hers on this.","Sweetie, did you look at the apartments? I fell asleep at the pool yesterday. In the pool."],"Take a look",0,1],
 ['va'],
 ['col','sa',["If you film with another creator, you BOTH gain followers. It’s win-win. Even in math.","There are creators waiting. You both win, I’m telling you."],"See them",()=>A.creators()],
 ['fire'],
 ['pj','pj',["A man on the bus said, “You need PROJECTS.” I don’t know what that is. But we want some.","What about our PROJECT? The man on the bus has three."],"Start a project"],
 ['ba','ba',["I found a basement. Great signal down there. Do a live.","The basement is still free. There’s just one rat. He’s nice."],"Go down"],
 ['ra','ra',["DUDE. Mister Nice. The kind one, with all his invitations.|The fund for the orphans? It was paying for a HOT TUB.|Everyone’s talking about it on Ratio. Come see.","There’s a hot tub for the DOG too. Come look at Ratio, quick."],"View"],
 ['brand','sa',["Your channel has zero logos. I drew one. It’s my foot."],"View"],
 ['sc','va',["Watch who you film with. The last one had three hot tubs."],"Got it",()=>{}],
 ['com']];
/* une appli est « comprise » quand on a vraiment fait la chose. Tant que ce n'est pas le cas, rien d'autre n'arrive : Enzo relance, sans se vexer */
const GFAIT={col:()=>S.colls>0||!!S.cols.length,ra:()=>!!S.seen.ora&&!!S.seen.gdr&&!S.crisis,ev:()=>!!S.seen.oev,en:()=>S.pics>0&&S.gear.light>0,pj:()=>!!S.seen.opj,ba:()=>S.lives>0&&S.gear.mic>0};
const gFait=(k,i)=>!GFAIT[k]||!enzLa()||GFAIT[k]()||GSUI.slice(i+1).some(x=>x[0]!=='va'&&x[0]!=='col'&&on(x[0]));
/* les conseils : [clé, quand, phrase, bouton, action] */
const gRec=()=>A.open('hu');
const GCON=[
 ['lum',()=>S.pics>0&&!S.gear.light,"Is that you, or is it nighttime? All I see is teeth.","View",gAch('light'),'light'],
 ['mic',()=>S.lives>0&&!S.gear.mic,"Dude, not sure if you noticed, but THEY CAN’T HEAR YOU.","View",gAch('mic'),'mic'],
 ['sta',()=>S.peak>=300&&S.cash>=price('stage')&&!S.staff.stage,"My thumb hurts. My buddy’s looking for an internship. €45, friend price. I’m the boss though, okay.","Hire",gRec],
 ['pub',()=>S.msgs.some(m=>m.ag==='M'&&m.a==null),"A brand wrote to you. Your mom can handle it if you’re busy. She’s feared at yard sales.","Read the offer",()=>{const m=S.msgs.find(m=>m.ag==='M'&&m.a==null);A.open('gh');if(m)A.thread(m.id)}],
 ['mon',()=>S.vids>=2&&S.cash>=price('monteur')&&S.peak>=1000&&!S.staff.monteur,"I know a guy who never sleeps. He’s an editor. Works out great.","Meet him",gRec],
 ['cam',()=>S.pics>=3&&S.cash>=price('photo')*.6&&!S.staff.photo&&!pasLa('photo'),"Ran into your ex, Camille. She’s asking how you are. And if you’re hiring.","Recruit her",gRec]];

/* sans micro, le tchat ne parle que de ça */
const GMUET=["WE CAN’T HEAR YOU","the sound???","we can hear the fridge, but not you","MIC","is this a mime or what","oh it’s a silent movie","SOUUUUND","i’m reading your lips: “sausage”?"],gMuet=()=>S.gd>0&&!S.gear.mic&&Math.random()<.7;

/* ---------- les messages d'Enzo ----------
   Une vraie conversation Ghosted, avec un lien dessous : une appli à installer (Installer, un rond, Ouvrir) ou un bouton */
const GAPP={gf:"Short videos",hu:"Team",ho:'Achats',sa:"Long videos",ra:"Beef",ev:"Housing",va:"Rankings",en:'Photos',pj:"Business",ba:'Lives'};
const P2=k=>FK[k]?.[3]||{gf:'Goldfish',hu:'Humbled'}[k];
const GLIEN={};
const gMsg=(k,t,ins,b,go,ma,pr)=>{const V=['·',0,0,0,''];QM('g_'+k,ma?"Mom":'Enzo',ma?'#c2477f':'#2fa7c4',t,[V,V,V],[['',''],['',''],['','']],undefined,{w:1,av:ma?'maman':'cousin'});GLIEN['g_'+k]={ins,b,go,ma,pr}};
for(const k in GPAS){const g=GPAS[k];gMsg(g.m,g.t,g.ins,g.b,g.go,0,g.pr)}
for(const[k,ap,t,b,go,ma]of GSUI)if(t)gMsg(k,t,DL.includes(k)?k:'',b,go||gVoir(ap),ma);
for(const[k,,t,b,go,pr]of GCON)gMsg('c'+k,[t],'',b,go,0,pr);
gMsg('plein',["There’s not enough of us. More people, more posts. Hire someone else, there’s still room on the floor."],'',"Hire",gRec);
/* la chambre est pleine : Maman n'en peut plus. On prend son aide, ou pas */
ST('gdL',"Mom",'#c2477f',["Sweetie, I support you. But there are four of you in your room, and it’s LOUD.|I have water aerobics at 8 a.m. I need to SLEEP.|Find a place. I can help you with €500."],
 [["Take the €500",0,0,0,"Mom gave you €500. She was saving it for a swimsuit."],["Kindly refuse",0,6,0,"Mom is telling the whole building you’re an angel."],["Promise to be quiet",0,-2,0,"It lasted four minutes."]],
 [["Thanks Mom, I’ll pay you back","Sure, sure. And I’m a water aerobics champion."],["Keep your money, Mom","Oh. You’ve really grown up. Well, a little."],["We’ll whisper, I promise","I can HEAR you whispering."]],'maman');
/* un drama : Enzo envoie le lien, il n'y a rien sur l'accueil */
gMsg('dr',["Dude. I saw this on Ratio. You got CLASHED.","Your name is all over Ratio. And it’s not for your birthday.","Someone’s trashing you on Ratio. I replied “no.” Do better."],'',"View",()=>A.crisis());
gMsg('oe',["Dude. The EGG. They’re going after the EGG now.|It followed Mister Nice. It did nothing. It’s an egg. Go defend it."],'',"Defend him",()=>A.crisis());
gMsg('gf',["Honestly? We could be kings SO easily.|Install it. Quick. Before he posts again."],'gf',"Open",()=>A.open('gf'));
gMsg('va',["You’re BLOWING UP! You’re about to pass Grandpa Gamepad!|He’s last in the ranking. But STILL.","You’re BLOWING UP! You’re about to pass Baby Pool!|Go, while there’s still splashing.","Go check the RANKING! You’re right behind. They can feel your breath.","The egg’s at the very top of the ranking. You’re at the very bottom. But you’re CLIMBING."],'va',"See the ranking",()=>A.open('va'));
gMsg('emb',["I’ll post for you, no stress. Mostly during math class."]);
gMsg('auto',["See that? It goes up even when you do nothing. We’re a COMPANY."]);
/* les autres applis qui paient */
gMsg('psa',["SkipAd wants to PAY you. For LONG videos. I’ve never finished one.|The button’s pinned at the top of SkipAd. Tap it before they think about it."],'',"Get paid",()=>A.open('sa'));
gMsg('pba',["People want to give you money. LIVE. In a BASEMENT.|The button’s pinned at the top of Basement. Tap it."],'',"Get paid",()=>A.open('ba'));
gMsg('fin',["A real phone, a real team. Only the egg left to beat."]);
/* Enzo s'en va monter Banane Studio : il dit au revoir, et le guide s'arrête avec lui */
gMsg('part',["I’m starting Banana Studio, with Lolo. I’ve taught you everything. The rest is up to you."]);
gMsg('aide',["Banana Studio is a GO! Thanks boss. You don’t need me to guide you anymore."]);
gMsg('vire',["Whatever, I’ve got something better: Banana Studio, with Lolo. Good luck without a guide."]);
/* envoie un message, avec une seule notification. Si on lit déjà ce fil, il arrive sous les yeux */
function gDit(k,x=0){k='g_'+k;const T=MK[k].x[x]||MK[k].x[0];if(!on('gh'))return notify('@enzo','Enzo',T,'home');
 push({k,x:MK[k].x[x]?x:0,o:[[0,0],[1,0],[2,0]]},1);GLIEN[k]?.ma?gPrev("Mom",'maman',T):gPrev('Enzo','enzo',T)}
function gPrev(nom,tete,T){T=T.replaceAll('|',' ');const m=S.msgs[0],cu=S.msgs.find(z=>z.id===R.thread);if(R.app==='gh'&&!R.anim&&(!cu||who1(cu)===nom)){if(cu){R.thread=m.id;m.u=0}beep(760,.06);return show('gh')}notify('@'+tete,nom,T,'fil:'+nom)}
/* le lien sous le message */
function gCarte(m){const l=GLIEN[m.k];if(!l||!l.b)return'';if(l.pr&&(!l.ins||gOn(l.ins))){const G=GEAR[l.pr],eu=S.gear[l.pr]>0;return`<div class="gua gup"><span>${px3(PROD[l.pr][0])}</span><div><b>${G.t[1]}</b><small>${eu?"Delivered":eur(G.c[0])}</small></div>${eu?'':`<button class="gub" data-a="glien:${m.k}">See</button>`}</div>`}
 if(!l.ins)return S.msgs.find(z=>GLIEN[z.k])===m?`<button class="gub" data-a="glien:${m.k}">${l.b}</button>`:'';
 const et=gOn(l.ins)?2:R.dl?.k===l.ins?1:0;return`<div class="gua">${icon(l.ins)}<div><b>${P2(l.ins)}</b><small>${GAPP[l.ins]}</small></div>${et===1?`<span class="gur" role="progressbar" aria-label="Downloading" style="--p:${dlP(l.ins)}%"></span>`:`<button class="gub" data-a="glien:${m.k}">${et?"Open":"Get"}</button>`}</div>`}
function gLibre(){return !['lock','bi','perso','setup','oeuf'].includes(R.app)&&!R.live&&!R.gl&&!R.pan&&!R.tf&&!R.pv&&!R.sf?.run&&!canOn()&&!$('modal').innerHTML&&!$('glx')}
const gLit=()=>{const m=R.app==='gh'&&R.thread&&S.msgs.find(x=>x.id===R.thread);return!!R.anim||!!m&&m.a==null};

/* ---------- les téléchargements ---------- */
const gVue=()=>{if(R.app==='home'||R.app==='gh'&&R.thread&&!R.anim)show(R.app)};
function gCharge(k){if(gOn(k)||R.dl?.k===k)return;R.dl={k,t:now()};gVue()}
function gCharge2(n){const d=R.dl;if(!d)return;if(n-d.t<GDL){view.querySelector('.gur')?.style.setProperty('--p',dlP(d.k)+'%');return}R.dl=null;S.seen['f'+d.k]=1;R.inst=d.k;chime();save();gVue();R.inst=null}

/* ---------- la batterie ---------- */
/* elle tombe, le téléphone s'éteint, et il faut taper pour le recharger. On n'y perd que du temps */
function panBas(){if(R.pan)return;R.pan={s:'bas',v:9};const e=document.createElement('div');e.id='bat';e.innerHTML=batS(9)+'<b>9%</b>';phone.append(e);beep(300,.2);
 const h=setInterval(()=>{const p=R.pan;if(!p||p.s!=='bas'){clearInterval(h);return}p.v=Math.max(0,p.v-(p.v>4?2:1));if(p.v>0){beep(240,.12);e.innerHTML=batS(p.v)+`<b>${p.v}%</b>`;return}clearInterval(h);e.remove();panNoir()},R.fast?5:900)}
const batS=v=>`<svg viewBox="0 0 60 30" aria-hidden="true"><rect x="2" y="2" width="50" height="26" rx="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M56 10v10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="7" y="7" width="${40*v/100}" height="16" rx="3" fill="${v<20?'#ff5a4d':'#59d08a'}"/></svg>`;
function panNoir(){release();closeS();hideN();R.pan={s:'noir',v:0};let e=$('pan');if(e?.isConnected)e.remove();e=document.createElement('div');e.id='pan';e.innerHTML=`<div class="pab">${batS(0)}</div><b>Out of battery</b><button data-pan><span>Recharge</span>${DOIGT}</button>`;phone.append(e);beep(120,.4)}
function panTape(){const p=R.pan;if(p?.s!=='noir')return;p.v=Math.min(100,p.v+6);const e=$('pan');e.querySelector('.pab').innerHTML=batS(p.v);txt(e.querySelector('b'),p.v+'%');beep(300+p.v*5,.05);vibre?.(1);
 if(p.v>=100){p.s='boot';chime();e.innerHTML=`<div class="pam"><b>${GEAR.phone.t[0]}</b><small>A phone. More or less.</small><i><u></u></i></div>`;setTimeout(()=>{e.remove();R.pan=null;S.gdT=S.play;if(S.gd===4)gPas(5);else{R.gn6=(R.gn6||0)+1;gDit(6,R.gn6%GPAS[6].t.length)}},R.fast?5:1900)}}

/* ---------- le moteur ---------- */
function gPas(s){S.gd=s;S.gdT=S.play;R.gx=0;R.gz=0;phone.dataset.gd=s;save();if(['home','gf','sa'].includes(R.app))show(R.app)}
function gTick(n){if(S.gd&&S.staff.cousin)S.seen.fform=1;if(!S.gd){if(phone.dataset.gd){delete phone.dataset.gd;phone.classList.remove('flou','sombre')}return}if(phone.dataset.gd!==String(S.gd))phone.dataset.gd=S.gd;gCharge2(n);
 phone.classList.toggle('flou',!S.gear.cam);phone.classList.toggle('sombre',!S.gear.light);
 /* le club des petits est fini (ou on a dit non) : les créateurs s'ouvrent tout seuls */
 if(S.gd===GDF&&!on('col')&&clubFini()&&!$('modal').innerHTML){S.seen.fcol=1;chime();notify('gh',"The creators are here","Invite someone to film with you.",'ghc');if(R.app==='gh'&&!R.thread)show('gh')}
 /* première visite de Ratio : l'affaire Monsieur Sympa, et rien d'autre. Dix minutes plus tard, l'œuf se fait attaquer et on s'entraîne sur lui (S.pr.oe : l'heure où ça arrive) */
 if(R.app==='ra'&&on('ra')&&!S.seen.gdr&&!S.crisis&&!$('modal').innerHTML){S.seen.gdr=1;if(S.pr.sy&&!S.pr.fall){S.feed=[];sympaFall();S.pr.oe=S.play+600;S.gdN=S.play+180;S.stL=n+18e4;show('ra')}else if(S.peak<DRA.min)oeDrama()}
 if(S.pr.oe&&S.play>S.pr.oe&&!S.crisis&&!S.q&&gLibre()&&!gLit()){S.pr.oe=0;oeDrama();gDit('oe')}gDoigt(n);if(gdDeb())gChap1(n);else gSuite(n)}
function gChap1(n){const s=S.gd,g=GPAS[s];
 /* d'abord, comprendre Goldfish : on tape, les abonnés montent. Personne n'écrit avant */
 if(s===1){if(!S.gdT)S.gdT=S.play||.1;if(R.buzz>n)S.seen.bz=1;if(fans()>=GFANS&&gdDep()>GCALM&&!(R.buzz>n)&&(S.seen.bz||gdDep()>75))gPas(3);return}
 if(s===2)return gPas(3);
 if(s===3&&mon('gf'))return gPas(4);
 /* pas d'embauche avant d'être payé */
 if(s>3&&!mon('gf'))return gPas(3);
 /* la batterie lâche, une fois qu'on a compris que ça paie */
 if(s===4){if(S.gear.phone)return gPas(7);if(!R.pan&&gdDep()>25&&gLibre()&&['gf','home'].includes(R.app))panBas();return}
 /* Maman donne de quoi acheter le téléphone, et embaucher Enzo avec le reste */
 if(s===5){if(S.gear.phone)return gPas(7);const m=S.msgs.find(m=>m.k==='gdP');if(!m){if(gLibre()&&!gLit()){push({k:'gdP',x:0,o:shuffle([[0,0],[1,0],[2,0]])},1);gPrev("Mom",'maman',GMAM)}}else if(m.a!=null&&!R.anim){S.cash+=100;gPas(6)}else if(m.a==null&&gdDep()>30&&R.app!=='gh'){S.gdT=S.play;notify('@maman',"Mom",GMAM,"fil:Mom")}return}
 if(s===6){if(S.gear.phone)return gPas(7);if(!R.pan&&gdDep()>150&&gLibre()&&['gf','home'].includes(R.app))return panBas()}
 /* on a assez tapé tout seul : Enzo propose de poster à ta place */
 if(s===7){if(S.staff.cousin){gPas(7.3);return gDit('emb')}if(!S.trs.cousin)S.cash=Math.max(S.cash,15)}
 /* Goldfish d'abord : on regarde Enzo poster à notre place, puis on le forme. Le stagiaire, c'est pour bien plus tard */
 if(s===7.3||s===7.6){if(S.trs.cousin&&!enRec('cousin')||S.tr.cousin){gCible();return gPas(8)}if(S.gev>=GEV)S.cash=Math.max(S.cash,trCost('cousin'))}
 /* on approche du premier rival : Vanity. Le rival est dépassé : Enzo parle de Mamie, on répond, et le but suivant apparaît */
 if(s===8&&!S.seen.gmam&&!on('sa')){const m=S.msgs.find(m=>m.k==='gdK');if(!m){if(fans()<gPal()&&!S.seen.ova)return;const ok=gdDep()>6&&gLibre()&&!gLit()&&!R.dl&&R.app!=='va';
  if(!S.seen.ova){if(ok&&S.play>=(R.gx||0)){R.gx=S.play+GRE;const i=R.gz||0;R.gz=i+1;gDit('va',fans()>gRiv().f?3:i?2+i%2:S.gri?1:0)}return}
  /* la fête d'abord : le groupe de la famille, mille vidéos sur Goldfish, et Mamie qui devient virale */
  if(!S.qd.mam){if(fans()>gRiv().f||S.lt.mmA){const g=gInv('mmA');if(g){if(n-g.at>6e4&&gdDep()>60&&R.app!=='gh'){S.gdT=S.play;notify('@maman',MK.mmA.n,"Sweetie, any ideas?",'filG:1')}}else if(!S.q&&ok){S.gdT=S.play;S.stL=n;storyGo('mmA')}}return}
  if(fans()>gRiv().f&&ok){S.gsk=Math.max(S.gsk,gBut(1.15));S.gdT=S.play;push({k:'gdK',x:0,o:shuffle([[0,0],[1,0],[2,0]])},1);gPrev('Enzo','enzo',MK.gdK.x[0].replace('|',' '))}}else if(m.a!=null&&!R.anim){S.seen.gmam=1;R.gx=R.gz=0;save()}else if(m.a==null&&gdDep()>125&&R.app!=='gh'){S.gdT=S.play-26;notify('@enzo','Enzo',"Hey. About Grandma’s channel, you never answered.",'fil:Enzo')}return}
 if(s===8&&S.vids){S.cash+=GVID;return gPas(9)}
 if(s===9&&(S.gear.cam||gdDep()>GFLOU)){S.gdN=S.play+GDA;gPas(GDF);return gDit('fin')}
 /* pas encore fait : il réécrit de temps en temps, avec une autre phrase */
 if(!g||g.si&&!g.si()||R.pan||R.dl||S.play<(R.gx||0)||g.ap&&g.ap===R.app||gLit()||!gLibre())return;
 R.gx=S.play+GRE;const i=R.gz||0;R.gz=i+1;gDit(g.m,i%g.t.length)}
/* Enzo a proposé un stagiaire : on finit ça avant de passer à autre chose */
const clubFini=()=>!!S.qd.clb||!!S.lt.clA&&S.q?.k!=='clb'&&!gInv('clA');
const gSta=()=>S.gd===GDF&&enzLa()&&!S.staff.stage&&staffN()<HOME[S.home][3]&&S.msgs.some(m=>m.k==='g_csta');
const GEV=10,GRE=100,GMAM="Sweetie, the neighbor saw you dancing on the internet…";
/* la bonne nouveauté au bon moment : jamais deux à la suite, et pas avant d'avoir ouvert la dernière appli */
/* la prochaine appli qu'Enzo doit nous faire comprendre. La capsule du haut lit la même chose : elle ne demande jamais autre chose que lui */
const gCur=()=>{const i=GSUI.findIndex((x,i)=>!on(x[0])||!gFait(x[0],i));return GSUI[i]&&S.peak>=FK[GSUI[i][0]][1]?GSUI[i][0]:''};
/* une quête à la fois. Une mission (un groupe qui propose quelque chose) attend que la quête d'Enzo soit finie, et Enzo attend la fin de la mission.
   La toute première mission, l'anniversaire de Mamie, a sa place : juste après la caméra */
const GMIS=['mmA','chA','clA','maA','pxA','zeA','tuA','fuA','trA','raP'],gInv=k=>S.msgs.find(m=>m.a==null&&(k?m.k===k:GMIS.includes(m.k))),
 gPris=()=>S.gd===GDF&&enzLa()&&!!hudS(),gMami=()=>S.gd===GDF&&enzLa()&&!S.qd.mam&&!S.lt.mmA&&!S.q;
function gSuite(n){if(R.dl||S.play<S.gdN||S.crisis||!gLibre()||gLit())return;
 if(S.q)return;{const m=gInv();if(m&&(m.k==='mmA'||n-m.at<3e5)){S.gdN=S.play+GRE;return m.k==='mmA'&&n-m.at>6e4?notify('@maman',MK.mmA.n,"Sweetie, any ideas?",'filG:1'):0}}
 if(gSta()){S.gdN=S.play+GRE;if(S.trs.stage)return;return gDit('csta')}
 if(gMami()){if(gPris())return;S.gdN=S.play+GDA;S.stL=n;return storyGo('mmA')}
 const i=GSUI.findIndex((x,i)=>!on(x[0])||!gFait(x[0],i)),f=GSUI[i],k=f?.[0],la=enzLa(),pret=f&&S.peak>=FK[k][1],c=la&&GCON.find(x=>!S.seen['g'+x[0]]&&x[1]());
 /* ce qu'Enzo vient d'annoncer doit être fini avant qu'il parle d'autre chose */
 const dit=k&&S.msgs.some(m=>m.k==='g_'+k||k==='ev'&&(m.k==='gdL'||m.k==='g_plein'));
 if(c&&!dit&&(!pret||!R.gc)){R.gc=1;S.seen['g'+c[0]]=1;S.gdN=S.play+GDA;return gDit('c'+c[0])}
 if(!pret)return;R.gc=0;const t=f[2],app=DL.includes(k);
 if(!t||!la){S.gdN=S.play+(app?GDP:GDA);S.seen['f'+k]=1;chime();if(R.app==='home')show('home');return notify(FK[k][2],app?FK[k][3]+" is installed":"New: "+FK[k][3],FK[k][4],FK[k][2])}
 /* les collabs : le club des petits d'abord, et elles s'ouvrent à la fin (gTick) */
 if(k==='col'&&!on('col')){if(!S.lt.clA&&!S.qd.clb){S.gdN=S.play+GDA;S.stL=n;return storyGo('clA')}return}
 if(!app)S.seen['f'+k]=1;
 /* Ratio : Monsieur Sympa nous a d'abord invités deux fois, et on a eu le temps de répondre */
 if(k==='ra'&&!on('ra')&&!S.pr.fall){const m=S.msgs.find(m=>m.k==='msA'&&m.a==null);if(m&&n-m.at<3e5){S.gdN=S.play+20;return}
  if((S.pr.sy||0)<2){S.gdN=S.play+GDA;return storyGo('msA')}}
 /* Oxybed : il faut d'abord que la chambre soit pleine. Alors Maman craque, propose son aide, puis envoie le lien */
 if(k==='ev'&&!on('ev')&&!S.home){const m=S.msgs.find(m=>m.k==='gdL');
  if(!m){if(staffP()<HOME[0][3]){S.gdN=S.play+GRE;return S.cash>=price('stage')?gDit('plein'):0}S.gdN=S.play+6;push({k:'gdL',x:0,o:shuffle([[0,0],[1,0],[2,0]])},1);return gPrev("Mom",'maman',MK.gdL.x[0])}
  if(m.a==null){S.gdN=S.play+GRE;return notify('@maman',"Mom","I need to SLEEP.","fil:Mom")}
  if(!S.seen.gdL){S.seen.gdL=1;if(m.o[m.a][0]===0)S.cash+=500;S.gdN=S.play+4;return}}
 S.gdN=S.play+GRE;if(R.app===k)return;
 if(k==='en'&&S.pics>0){S.seen.glum=1;return gDit('clum')}
 if(k==='ba'&&S.lives>0){S.seen.gmic=1;return gDit('cmic')}
 const j=R.gn=(R.gn||0)+(R.gk===k?1:0);R.gk=k;gDit(k,j%t.length)}
/* ---------- le doigt : il montre le seul geste utile, la première fois, si on hésite. Jamais de texte ---------- */
const GDOI={sa:[()=>S.mt.length?'.player':'.idee',()=>!S.vids],hu:[()=>gSta()?'[data-a="staff:stage"]':S.gd===7.3?'[data-a="train:cousin"]':'[data-a="staff:cousin"]',()=>!S.staff.cousin||S.gd===7.3&&S.gev>=GEV||gSta()],ho:[()=>'.pd.gpr [data-a^="gear:"]',()=>!!R.gpr],en:[()=>'.obt',()=>!S.pics&&!R.sf],ba:[()=>'[data-a=golive]',()=>!S.lives&&!R.live]};
function gDoigt(n){let e=$('dgt');const d=GDOI[R.app],t=S.gd&&d&&d[1]()&&!$('modal').innerHTML&&!R.pan&&n-(R.pdT||0)>1600&&view.querySelector(d[0]());if(!t){e?.remove();return}
 const r=t.getBoundingClientRect(),p=phone.getBoundingClientRect(),y=r.top+r.height*(r.height>120?.55:.7)-p.top;if(y>p.height-40||y<60){e?.remove();return}
 if(!e){e=document.createElement('div');e.id='dgt';e.innerHTML=DOIGT;phone.append(e)}e.classList.toggle('vite',R.app==='sa'&&!!S.mt.length);e.style.left=r.left-p.left+r.width*(r.width>200?.72:.6)+'px';e.style.top=y+'px'}
phone.addEventListener('pointerdown',()=>{R.pdT=now();$('dgt')?.remove()});
/* Envy, les premières photos : celle de l'œuf, puis les commentaires sur la tienne tant qu'elle est sombre */
const enFil=()=>!S.gd||S.pics>3&&S.gear.light||S.pics>12?'':S.pics&&S.gear.light?'':`<div class="enf"><div class="enp">${S.pics?moi('duck'):visage('oeuf')}</div><div><b>${S.pics?'@'+esc(S.name):'@un.oeuf'} <small>♥ ${S.pics?fmt(3+S.pics):"41M"}</small></b>${(S.pics?["Is this a night photo?","We can only see your teeth.","Did someone steal the lamp?"]:["I’m crying.","That light. Those eyes.","He looks like my dad."]).map(x=>`<p>${x}</p>`).join('')}</div></div>`;
/* ---------- SkipAd : les deux onglets ---------- */
Object.assign(A,{stab(k){R.stab=k;R.svn=12;beep(620,.06);show('sa',1)},svn(){R.svn=(R.svn||12)+12;show('sa',1)}});
/* le premier drama n'est pas le tien : on s'en prend à l'œuf, tu t'entraînes */
const OEDR={C:[["Leave him alone. He’s fragile.","True. He has a shell.","Since when do you talk to eggs?"]],K:[["And what are you number 1 at?","Ouch. He deleted his account.","In my building. At least."]],V:[["He can’t read, but he never says anything dumb.","OK, the egg won. Again.","I didn’t get it. Neither did the egg."]]};
const oeDrama=()=>drStart('oeuf',{a:'kev.du.73',h:30,mx:30,rp:[['Josiane',"It followed Mister Nice. So it KNEW."],['roi.du.wifi','premier'],['pas.connu',"Who’s the egg?"]]});
const gAdieu=w=>gDit(['aide','vire'].includes(w)?w:'part');
Object.assign(A,{
 /* une notification ouvre directement la bonne conversation */
 filG(){const m=S.msgs.find(m=>m.k==='mmA');A.open('gh');if(m)A.thread(m.id)},
 fil(nom){const m=headOf(nom);A.open('gh');if(m)A.thread(m.id)},
 glien(k){const l=GLIEN[k];if(!l)return;hideN();beep(620,.06);if(l.ins&&!gOn(l.ins))return gCharge(l.ins);R.gx=S.play+GRE;l.go?.()},
 /* le fil, avant d'avoir un compte : on peut aimer, et commenter */
 oelike(){const l=R.oel=R.oel||[],v=R.oev||0;l[v]=!l[v];beep(l[v]?760:420,.06);show('oeuf')},
 oecom(){R.oe=R.oe?0:1;R.oed=0;beep(620,.05);show('oeuf')},
 oeecrit(){R.oe=2;beep(700,.06);show('oeuf')},
 oecompte(){chime();R.oed=0;show('perso',1)},
 oefilme(){R.oe=0;chime();show('gf',1)}});
phone.addEventListener('pointerdown',e=>{if(e.target.closest('[data-pan]'))panTape()});
/* ---------- la langue ----------
   Au départ, c'est celle du téléphone (index.html). Elle se change dans Réglages.
   Le jeu en français est ici, l'anglais est dans en/ (fabriqué par outils/traduire.js). La partie est la même dans les deux.
   JEU_SEUL : dans la version en un seul fichier, les deux langues sont dedans */
const ICI='en',LANGUES=[['fr','Français'],['en','English']];
function langueVa(l,ou){try{localStorage.setItem('influsim-langue',l)}catch{}save();const h='#'+l+'-'+ou;if(window.JEU_SEUL){location.hash=h;location.reload()}else location.href=(l==='en'?'en/':'../')+h}
Object.assign(A,{langue(l){beep(620,.08);if(l!==ICI)return langueVa(l,'se');try{localStorage.setItem('influsim-langue',l)}catch{}}});
/* on arrive de l'autre langue : on reprend au même endroit */
function langueArrive(){const m=/^#(fr|en)-se$/.exec(location.hash||'');if(!m)return 0;try{history.replaceState(null,'',location.pathname)}catch{}show('se');return 1}
/* une vidéo du fil, comme les autres : sauf que c'est un œuf.
   R.oe : 0 la vidéo · 1 les commentaires · 2 « il faut un compte » · 3 le compte est créé, ton commentaire est posté */
const OEC=[['Josiane',"14 hours without blinking. What a pro."],['kev.du.73','premier'],['roi.du.wifi',"i’m sobbing"],["His publicist","Thank you for your support. He’s moved. I think."]],OEM="I can do better";
const oeL=(q,t,x='')=>`<div class="oel ${x}"><span>${q==='me'?moi(6):q==='oeuf'?visage('oeuf'):`<i style="background:${['#7a5a8c','#2f8f6b','#c0476b','#2b5fa7'][q.length%4]}">${esc(q[0].toUpperCase())}</i>`}</span><p><small>${q==='me'?'@'+esc(S.name):q==='oeuf'?'@un.oeuf':q}</small>${t}</p></div>`;
const oeCom=()=>`<div class="oex" data-a="oecom"></div><div class="oek">${R.oed?"<b class=\"oeh\">He’s got 4,000 more like this</b>":"<b class=\"oeh\">Comments</b>"}<button class="gux" data-a="oecom" aria-label="Close">×</button>${R.oe===3?oeL('me',OEM,'neuf')+oeL('oeuf','…','rep')+oeL('presque.viral',"bet. show us",'rep'):''}${(R.oed?[]:OEC.slice(0,R.oe===3?2:4)).map(x=>oeL(...x)).join('')}${R.oe===3?"<button class=\"btn big\" data-a=\"oefilme\">Film my first video</button>"
 :R.oe===2?`<div class="oea"><b>${R.oed?"Create your account to keep scrolling":"Create your account to comment"}</b><button class="btn big" data-a="oecompte">Create my account</button></div>`
 :`<button class="oei" data-a="oeecrit"><span>${OEM}</span><i aria-label="Send"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500 21 3l-6 18-4-7z" fill="#fff"/></svg></i></button>`}</div>`;
/* ses vidéos : [décor derrière, ce qu'on pose sur lui, légende]. Il est de plus en plus gros, et de plus en plus n° 1 */
const OEV=[
 ['<rect width="720" height="1500" fill="#ffc21f"/><circle cx="360" cy="560" r="520" fill="#ffd45c"/>','','…'],
 ['<rect width="720" height="1500" fill="#7fd3ef"/><circle cx="600" cy="170" r="80" fill="#fff3b0"/><path d="M0 640q90-40 180 0t180 0 180 0 180 0v300H0z" fill="#2f9fc4"/><path d="M0 860q360-110 720 0v640H0z" fill="#f2cf85"/><path d="M96 900 150 330" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/><path d="M-60 400C10 210 260 190 370 372z" fill="#e8553d"/><path d="M60 380C90 250 170 240 230 366z" fill="#fff"/>','<path transform="translate(0 76)" d="M212 208h176l-8 46q-12 26-40 26t-36-34q-8 34-36 34t-44-26z" fill="#17181b"/><path transform="translate(0 76)" d="M228 222h28l-16 34zM324 222h26l-16 34z" fill="#fff" opacity=".35"/>',"On vacation. You can’t tell."],
 ['<rect width="720" height="1500" fill="#1b1440"/><path d="M360-60 20 1500h260zM360-60 700 1500H440z" fill="#ffd98a" opacity=".16"/><path d="M0-60 250 1500h210zM720-60 470 1500H260z" fill="#fff" opacity=".09"/><path d="M130 1110h460v390H130z" fill="#ffd23e"/><path d="M130 1110h460v46H130z" fill="#fff0b0"/><text x="360" y="1330" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="170" fill="#8a5a00">1</text>','<path d="m190-70 34-116 52 62 24-92 26 92 52-62 32 116z" fill="#ffd23e" stroke="#17181b" stroke-width="10" stroke-linejoin="round"/>',"He won an award. He doesn’t know which one."]];
const oeVa=n=>{const v=R.oev||0;if(n>2){R.oe=2;R.oed=1;beep(300,.1);return show('oeuf')}if(n<0||n===v)return;R.oev=n;R.oes=n>v?'monte':'baisse';beep(520,.05);show('oeuf')};
/* glisser vers le haut : la vidéo suivante, comme sur un vrai fil */
{let y=null;phone.addEventListener('pointerdown',e=>{y=R.app==='oeuf'&&!R.oe?e.clientY:null});addEventListener('pointerup',e=>{if(y==null)return;const d=e.clientY-y;y=null;if(R.app==='oeuf'&&!R.oe&&Math.abs(d)>36)oeVa((R.oev||0)+(d<0?1:-1))});
 phone.addEventListener('wheel',e=>{if(R.app!=='oeuf'||R.oe||now()-(R.oew||0)<600||Math.abs(e.deltaY)<8)return;R.oew=now();oeVa((R.oev||0)+(e.deltaY>0?1:-1))},{passive:true})}
Object.assign(A,{oesuit(){oeVa((R.oev||0)+1)}});
V.oeuf={bar:'#fff',s:'--b:#7a4d00;--i:#fff',h(){const v=R.oev||0,o=OEV[v],a=R.oel?.[v],an=R.oes||'';R.oes='';return`<section class="screen gf oeu v${v}"><div class="oef ${an}"><svg viewBox="0 0 720 1500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o[0]}<g transform="translate(${[60,60,60][v]} ${[250,250,290][v]}) translate(300 380) scale(${[.92,.96,1][v]}) translate(-300 -380)" stroke-linecap="round" stroke-linejoin="round">${figure('oeuf')}${o[1]}</g></svg></div>
 <div class="rail"><button data-a="oelike" aria-label="Like" aria-pressed="${!!a}"><svg viewBox="0 0 32 32"><path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z" fill="${a?'#ff4f3d':'#fff'}"/></svg>${["so many","so so many","everyone"][v]}</button><button data-a="oecom" class="${R.oe?'':'vise'}" aria-label="Comment"><svg viewBox="0 0 32 32"><path d="M3 5h26v18H15l-8 7v-7H3z" fill="#fff"/></svg>Comment</button></div>
 <div class="low"><em class="oec">${COUR}World’s #1</em><b>@an.egg</b><p>${o[2]}</p></div>${R.oe?oeCom():`<button class="oen" data-a="oesuit" aria-label="Next video"><svg viewBox="0 0 24 14" aria-hidden="true"><path d="m3 11 9-8 9 8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`}</section>`}};
const COUR='<svg viewBox="0 0 40 28" aria-hidden="true"><path d="M3 26 0 5l10 8L20 0l10 13 10-8-3 21z" fill="#ffd23e"/></svg>';
