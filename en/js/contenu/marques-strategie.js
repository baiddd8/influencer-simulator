/* ========== MARQUES À STRATÉGIE ========== */
const BD=(k,n,c,ty,x,o,say,f)=>{ST(k,n,c,x,o,say);MK[k].ad=1;MK[k].ty=ty;if(f)HK[k]=f};
/* ce que rapportent les contrats longs, en part de tes revenus */
const DEALN={np:"Boreal VPN",am:'Amen',cb:'Cardiac Energy'};
BD('npA',"Boreal VPN",'#2a5fd0','VPN',["Hello, Boreal VPN here. We saw you turned down Paranoia. Twice. That’s exactly what we’re looking for.","Hello, Boreal VPN here. No screaming, no ski mask. Just a clean contract, for a long time."],
 [["Sign long-term",0,1,-.4,"Every video now talks about servers for 45 seconds. Calmly.",undefined,'J'],["Just one video, well paid",110,-2,-.6,"A nice check. They’ll call you back."],["Turn them down too",0,5,0,"You browse unprotected. Proudly."]],
 [["Long-term works for me","Perfect. Here’s your promo code. You’re going to love it. You’re going to say it 900 times."],["One video, that’s it","Understood. We can be reached. From anywhere."],["No thanks, I turn down all VPNs","We respect that. We know where you’re typing from, but we respect it."]],
 (m,g)=>{if(!g)S.deal.np=.12});
BD('amA','Amen','#e0559b',"Drinks",["Hey {n}! Amen, the powder that becomes a drink. Zero sugar, zero remorse, 14 flavors including “cloud”. We want you for the year.","Hi! At Amen we say “flavor”, never “chemical”. Wanna taste? Wanna sign?"],
 [["Sign for a year",0,0,-.3,"Your kitchen is pink. Cardiac Energy unfriended you.",undefined,'JX'],["Try it once, no exclusivity",50,-1,0,"“Cloud” flavor approved. It’s mostly thunderstorm."],["Say you prefer water",0,4,0,"Water thanked you. Water has no budget."]],
 [["Let’s sign for the year","Amen! Your first tub is on its way. It weighs 13 pounds."],["One test video, then we’ll see","Deal! You’ll see, we come back. Like the aftertaste."],["I drink water","Ah. Water. We’re working on it."]],
 (m,g)=>{if(!g)S.deal.am=.1});
BD('cbA','Cardiac Energy','#c62828',"Energy drink",["{n}. Your name is on 4 of our receipts. You drink Cardiac FOR REAL? We want an athlete. You’ll do.","{n}. Customer service says you order too much. Sponsorship says you’re perfect."],
 [["Become an official athlete",0,-3,-.3,"You have a helmet, a jumpsuit and a heart that does drum rolls.",undefined,'JX'],["Do just one jump for them",140,-4,15,"You jumped off a stool. They added outer space behind you."],["Stay loyal to your cardiologist",0,6,0,"Your cardiologist framed the message."]],
 [["I’m signing. I’ve already got a can in my hand.","WELCOME. You’ll never sleep again, but you’ll look amazing."],["One jump, one check","OK. How high is this stool?"],["My cardiologist said no","We can sponsor them too, if you want."]],
 (m,g)=>{if(!g)S.deal.cb=.22});
/* Cabane Royale : le code créateur, le plus gros revenu du jeu */
BD('caA',"Shack Royale",'#6a3fd0',"Video game",["Hey {n}! Shack Royale: 100 players, one hammer, one shack left standing. We’re giving you your own CREATOR CODE. Every purchase with your code, you get a cut.","Hey {n}! Your followers are already building shacks in our game. All they need is your creator code. Want it?"],
 [["Take the creator code",0,0,-.4,"Your code is live. Kids are already typing it in with their dad’s card.",undefined,'J'],["Negotiate your cut",0,0,0,''],["Say no, you don’t build things",0,5,12,"You said no to a shack-shaped mountain of money."]],
 [["I’m in! Is my code my username?","It’s your username. Say it everywhere. Even at dinner."],["How big is my cut?",''],["No thanks, I can’t hammer a nail","You’ll change your mind. There are dancing bananas."]],
 (m,g)=>{if(!g)S.code={l:0,p:0};else if(g===1&&!/declin|refus/i.test(m.cq||'')){S.code={l:/two floors/.test(m.log.at(-1).rep)?2:0,p:0}}});
DEEP.caA={2:{r:"Your cut? One plank in twenty. It’s our nicest plank.",o:[
 ["Ask for two more floors","I want two more floors, or nothing",{p:.55,ok:[[0,0,-.4,'J'],"Fine, two floors. You drive a hard bargain, and a hard shack.","Your code starts at a better rate. The bananas are dancing."],ko:[[0,-2,-.4,'J'],"No. But you keep the code, ground floor.","You’ve got your code, at the basic rate. The roof leaks."]}],
 ["Accept the plank","A plank works for me",[0,2,-.3,'J'],"Beautiful. Let’s nail it.","Your code is live, at the basic rate."],
 ["Share your cut with a charity","I’m giving half to charity",[-30,9,0,'J'],"Oh. We have a department for that. He’s very moved.","Your code is live. An animal shelter now has a roof."]]}};
BD('caB',"Shack Royale",'#6a3fd0',"Video game",["New season! The shack is underwater. What do we do with you?","New season! There’s a concert, a shark and a sale. Where do you fit in?","New season! Same map, but purple. Will you help us say it’s new?"],
 [["A sponsored video",75,-2,-.4,"You finished 98th out of 100. The edit says 1st."],["A tournament with your followers",0,3,26,"A 9-year-old eliminated you 14 times. Then they followed you."],["Ask for your own skin",0,0,0,'']],
 [["I’ll do the video","Great! Say “immersive” at least twice."],["I’m hosting a tournament","Excellent. Bring tissues. For you."],["So when do I get my skin in the game?",'']],
 (m,g)=>{if(g===2&&/you’re dancing/.test(m.log?.at(-1).rep||''))codeUp(1)});
DEEP.caB={4:{r:"Your skin? We need a pose, a dance and a good reason.",o:[
 ["Dance for them","Watch this. (dances for 40 seconds)",{p:.5,ok:[[0,0,30,'V'],"We’ll take it all: you’re dancing in the game tomorrow!","Your skin costs €19. Your dance is your actual dance, sadly."],ko:[[0,-2,-.4],"We showed the video to the office. We closed the office.","The dance leaked. Without the skin."]}],
 ["Pitch a shack costume","Me, dressed as a shack",[0,2,18],"A shack inside a shack. Noted, that’s deep.","One player hid inside another player."],
 ["Wait for next season","Let’s talk again in season 48",[0,1,0,'P'],"Season 48 is Thursday.","Your patience impresses the other brands."]]}};
/* jeux rivaux : gros chèque tout de suite, ou un meilleur code chez Cabane */
[['rvA',"Supreme Hill",'#c2502b',["Supreme Hill. Three friends, one hill, lots of screaming. We’ll pay you a fortune to leave your shack for one night.","Supreme Hill. This season is “brutal”. So is the check. One video?"]],
['rvB',"Cringe Zone",'#4d5a3a',["Cringe Zone. Our soldiers run funny but they pay well. A week with us?","Cringe Zone. The update is 900 GB. So is our offer."]],
['rvC',"Moral Valor",'#d13b4c',["Moral Valor. Five versus five, and everyone insults each other respectfully. We’re offering you a pile of gold.","Moral Valor. Our game takes talent. We’ll pay you anyway."]]].forEach(([k,n,c,x])=>BD(k,n,c,"Rival video game",x,
 [["Take their big check",230,-2,-.4,"Shack Royale found out. A plank has been removed from your shack.",undefined,'Y'],["Say no and tip off Shack",0,1,-.2,"Shack Royale appreciated it. One more floor for your code.",undefined,'V'],["Play for free, for fun",0,5,16,"Nobody understood. It was suspicious, but sweet."]],
 [["Sold. Where do I sign?","Here. And don’t say “shack” during the video."],["No, I’m loyal to my shack","A shack. Made of wood. Over a pile of gold. Okay."],["I’ll play, but no contract","No… contract? We need to call someone."]],
 (m,g)=>{if(!g)codeUp(-1);else if(g===1)codeUp(1)}));
/* Volte-Face : la banque qui paie au lance-pierre… au premier message */
BD('voA',"U-Turn Phones",'#101418',"Online bank",["Hello! U-Turn, the bank that changes its mind. Our offer is ridiculous, but it exists. You in?","Hello! A metal card, a neon app, and this teeny tiny check. Shall we sign?"],
 [["Accept right away",10,-1,-.3,"They celebrated. For a long time. You should have negotiated."],["Negotiate",0,0,0,''],["Kindly refuse",0,4,0,"Your money sleeps under your mattress. It has nightmares, but it sleeps."]],
 [["Works for me","Really? …Really. Great! (runs off to tell the boss)"],['',''],["No thanks, I already have a bank","Does yours change its mind too?"]]);
NEG.voA=2;VOX.voA=["Negotiate? Hold on… we can actually do way better.","We had some wiggle room. We ALWAYS have wiggle room.","See, all you had to do was ask.","Okay, this is the real ceiling. The concrete one.","Too much is too much. The metal card bent.","Signed! Between us, we were giggling at the first price."];
/* Le Salon du Pixel : trois consoles, une seule soirée */
BD('saA',"Pixel Expo",'#1b7f86','Consoles',["Three console makers are throwing their party ON THE SAME NIGHT. They all want you. Whose do you pick?","Pixel Expo is open. Three badges with your name, three parties, only one you. Which one?"],
 [['Mega Box',0,0,0,"Huge buffet, huge check. Now you just have to shoot the video on SkipAd.",undefined,'ag'],['Funtime',0,0,0,"Red carpet and smoke machines. Now you just have to shoot the video on SkipAd.",undefined,'bg'],['Superbro',0,0,0,"They gave you a hat. You never take it off. Now you just have to shoot the video on SkipAd.",undefined,'cg']],
 [["I’m going to Mega Box","They’re sending you a car. Green. With a monthly subscription."],["I’m going to Funtime","Very good. Prepare to be moved by a bearded dad."],["I’m going to Superbro","Hooray! The party ends at 9 and there’s juice."]],
 (m,g)=>{S.spec={t:g,e:now()+9e5};gameOn('co'+g)});
const SPN=[['Mega Box',"I SPENT THE NIGHT AT MEGA BOX",.15,1],['Funtime',"FUNTIME’S MOST SECRET PARTY EVER",1,.15],['Superbro',"THEY GAVE ME A HAT AND I’M CRYING",.6,.6]];
const specG=t=>({f:Math.max(fans()*.055,rateAll(0)*120)*SPN[t][2],c:Math.max(80,cashR()*420)*SPN[t][3]});
/* trois marques de plus attirées par ta cote */
MQ('ctM',1,"Office Throne",'#a3262f',"Our chair has 14 settings, 3 cushions and a name like a car. Your back wrote to us.","It arrives tomorrow. Set aside six hours and a friend.","You built it upside down. It’s comfier.",'m',"My back’s straighter on a stool","Yeah, but the stool doesn’t light up.","Your stool now has a fan page.",["Let’s sit down. That’s the whole idea.","Granted. We’ll recline the budget a little.","Okay, with the left armrest.","Final offer. The gas lift is getting tired.","We’re standing up and leaving.","Signed. Roll back slowly."]);
MQ('ctN',1,"Heavy Metal Posters",'#4b6a8c',"Posters, but metal, with magnets. The wall doesn’t know yet. Partnership?","Great! We’re sending you 40. The wall has been notified.","The wall held. The shelf didn’t.",'r',"My walls are already covered in regrets","We also do regrets, in poster size.","They sent you a blank sheet of metal. It’s very you.",["Let’s hang on to this idea.","Granted. One less magnet.","Okay, but no screwdriver.","Final offer. It’s starting to tilt.","We’re off the hook.","Signed. Watch your fingers."]);
MQ('ctO',2,"Neon Browser",'#7a2bd6',"Our web browser flashes, sings and uses less memory than you do. One video?","Awesome! It already installed itself. Everywhere.","Your screen glows at night. So do the neighbors.",'m',"I have 90 tabs and none of them flash","We can make them flash. All of them. Now.","Your 90 tabs got 3 million views.",["Let’s open a tab to discuss.","Granted. We’re dimming the accountant.","Okay, without the music.","Final offer. Refresh the page.","Tab closed.","Signed. Accept all cookies."]);
/* type de marque, affiché dans la liste et en haut de la conversation */
Object.entries({frig:"Meal kits",vpn:'VPN',form:"Online course",land:"Clothing",mob:"Mobile game",card:"Energy drink",rug:"Crypto",casi:"Online casino",sav:"Soap",luxe:"Luxury fashion",ctA:"Candles",ctB:"Home decor",ctC:"Water bottles",ctD:"Socks",ctE:"Watches",ctF:"Hotel",ctG:"Perfume",ctH:"Luggage",ctI:'Yachts',ctJ:"Mansions",ctK:"Jewelry",ctL:"Private jets",ctM:"Gaming chair",ctN:"Metal posters",ctO:"Web browser"}).forEach(([k,v])=>{if(MK[k])MK[k].ty=v});
/* ---------- calendrier : qui peut t'écrire, et tous les combien de minutes ---------- */
const STORY={
 npA:[12,()=>S.vno>=2&&!S.deal.np,1],cbA:[10,()=>S.cans>=4&&!S.deal.am&&!S.deal.cb,1],caA:[12,()=>S.peak>=1e5&&!S.code,1],lrA:[9,()=>S.news&&S.peak>=3500,1],eqA:[14,()=>S.dirt.length>=2&&on('va'),1],ftB:[99,()=>S.pr.ft===1&&!S.pr.fb,1],
 msA:[14,()=>S.peak>=1e4&&!S.pr.fall],pmA:[18,()=>S.tail.filter(x=>x.e>now()).length>=2],amA:[20,()=>S.peak>=8e3&&!S.deal.am&&!S.deal.cb],voA:[17,()=>S.peak>=15e3],pr0:[60,()=>S.peak>=PIFS],pr1:[60,()=>S.peak>=2e6],pr2:[60,()=>S.peak>=4e6],pr3:[60,()=>S.peak>=8e6],
 lpA:[15,()=>open_('en')],ccA:[15,()=>S.peak>=3e4],mcA:[16,()=>S.peak>=4e4],ftA:[20,()=>S.peak>=5e4&&mon('sa')&&!S.pr.ft],czA:[15,()=>open_('ba')&&S.peak>=6e4],saA:[32,()=>S.staff.agent&&S.peak>=15e4&&!S.spec&&!S.shoot],paA:[18,()=>S.peak>=2e5&&!S.shoot],mbA:[20,()=>S.peak>=3e5&&!S.defi],caB:[14,()=>S.code],rvA:[24,()=>S.code],rvB:[24,()=>S.code],rvC:[24,()=>S.code],dwA:[25,()=>S.peak>=2e6]};
/* avant 150 000 abonnés, personne ne te connaît : aucune marque n'écrit, et Baby Piscine ne te prend pas en photo */
/* Pif et Rigolo ont 9 millions d'abonnés : ils ne nous écrivent pas avant notre premier million */
const PIFS=1e6;
const CELEB=15e4,maOk=()=>!!S.staff.agent||!!S.seen.msI||S.home>=1&&dejaVu('msI'),
 /* les sponsors passent par Maman : elle le propose elle-même, une fois que tu as quitté sa maison */
 inconnu=k=>S.peak<CELEB&&(!!MK[k]?.ad||/^bp[A-Z]/.test(k))||(!!MK[k]?.ad||vKeys.has(k))&&!maOk();
const ripe=k=>!inconnu(k)&&STORY[k][1]()&&now()-(S.lt[k]||0)>STORY[k][0]*6e4&&!S.msgs.some(m=>m.k===k&&m.a==null);
function storyGo(k){S.lt[k]=now();if(k==='msA')S.pr.sy=(S.pr.sy||0)+1;if(MK[k].w)retient(k,0);push({k,x:k==='lrA'?S.news-1:XS[k]?.()??(k==='paA'?Math.random()*3|0:freshI(k+'x',MK[k].x)),o:shuffle([[0,0],[1,0],[2,0]])});if(k==='raP')push({k:'raB',x:0,o:shuffle([[0,0],[1,0],[2,0]])})}
function codeUp(d){const c=S.code;if(!c)return;c.l=Math.max(0,Math.min(5,c.l+d));if(d<0)c.p=now()+3e5}
/* un tournage qui occupe SkipAd se termine */
/* h : le tournage spécial en cours, ou une vidéo de quête qui sort du montage (h.qk : sa quête, h.pi : sa promesse) */
function shootEnd(h=S.shoot){const F=fans();if(h===S.shoot)S.shoot=null;const sa=!h.qk||h.qk===S.q?.k;gain('sa',h.f);if(typeof h.k==='number')evt('co'+h.k);S.ch[0].f+=h.f;/* une vidéo de quête ne paie que si SkipAd est monétisé ; une marque paie toujours */if(h.k==='q'&&!mon('sa'))h.c=0;if(h.c)earn(h.c,'sa');S.lastPost=now();chime();const qv=h.k==='q',pa=h.k==='pa',t=qv?h.t:pa?"WHO’S THE FAKE? (with {n})".replace('{n}',S.name):SPN[h.k][1];
 S.vlist.unshift({t,f:h.f,c:h.c||0,h:S.home,m:'shock',d:pa?11:undefined,st:h.st,q:0});S.vlist.length=Math.min(60,S.vlist.length);if(pa){S.pr.pa=(S.pr.pa||0)+1;S.rel[11]=(S.rel[11]||0)+1;apres(11,t)}
 notify('sa',qv?'« '+h.t+' » : +'+fmt(h.f):pa?"Video with Juicer: +"+fmt(h.f):"Party: "+SPN[h.k][0]+' : +'+fmt(h.f),pa?"Zero euros, but the whole Internet knows your face.":h.c?"And +"+eur(h.c)+" from the brand.":"The video is everywhere.");if(qv&&sa){const i=h.pi??S.q?.cur;if(qs()?.prom&&S.q.pr?.[i]===1)S.q.pr[i]=2;if(qs()?.vid===h.t)qNext()}if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
/* la chute de Monsieur Sympa */
function sympaFall(){feed('S',"Mister Nice’s fundraiser paid for a hot tub. And a hot tub for the dog. Here’s the dog.",{e:"Mister Nice vanishes from the rankings",rp:[[5,"I gave him my coffee savings. 🥺"],[14,"We’re paying people back. We’ll figure it out."],[1,"I TOLD YOU SO. Okay. No. But I THOUGHT it. 💦"]]});const n=(S.pr.ms||0)+(S.rel[3]||0);S.pr.fall=1;S.ab[3]=0;delete S.ccd[3];if(S.collab?.i===3)S.collab=null;S.cola=S.cola.filter(c=>c.i!==3);S.msgs=S.msgs.filter(m=>!(m.a==null&&(m.k==='msA'||m.k==='inv'&&m.c===3)));
 const l=n?lose(Math.min(12,3+n*2)*lossM()):0,k=n?-Math.min(18,4+n*3):0;if(n){karma(k,"Videos with Mister Nice");S.vlist=S.vlist.filter(v=>v.d!==3);S.dirt.unshift({w:"took money from Mister Nice’s fake fundraiser",t:now()});S.dirt.length=Math.min(6,S.dirt.length)}
 beep(180,.4,'square',.04);if(R.live||$('modal').innerHTML)return notify('ra',"Mister Nice is finished",n?"You shot with him: −"+fmt(l)+" followers.":"His fundraiser paid for his hot tub. You had nothing to do with it.");
 sheet(`<div class="pair">${face(8)}<h2 style="font-size:23px">Leo Recaps: “Hot Tub Gate”</h2></div><p>The fundraiser for orphans by <b>Mister Nice</b> paid for a hot tub, a second hot tub and a hot tub for the dog. He vanishes from the rankings.</p>${n?`<p>You appear in <b>${n} of his videos</b>.</p><div><div class="stat"><span>Followers lost</span><b>−${fmt(l)}</b></div><div class="stat"><span>Karma</span><b>−${Math.abs(k)}</b></div></div><p class="note">This will follow you: one more skeleton.</p>`:"<p>You never said yes to his videos. <b>Good call.</b></p>"}<button class="btn big" data-a="shut">${n?"I didn’t know, I swear":"I had a feeling"}</button>`)}
function storyTick(n){
 if(S.shoot&&n>=S.shoot.e)shootEnd();
 if(S.spec&&n>S.spec.e){const w="partied with "+SPN[S.spec.t][0]+" and never released the video";S.spec=null;karma(-5,"Video promised, never released");if(!S.dirt.some(d=>d.w===w)){S.dirt.unshift({w,t:n});S.dirt.length=Math.min(6,S.dirt.length)}notify('sa',"Video promised, never released","−5 karma, and one more skeleton.");if(R.app==='sa')show('sa')}
 if(S.defi&&n>=S.defi.e){const v=Math.max(150,cashR()*S.defi.v);S.defi=null;earn(v,'pj');chime();notify('@billet',"Challenge complete: +"+eur(v),"Mister Cash is crying tears of joy. Goldfish is allowed again.",'gh')}
 const x=S.retard.findIndex(r=>r.at<=n);if(x>=0&&!S.crisis){const r=S.retard.splice(x,1)[0],k=S.collab;S.collab={...r,ok:1,r:0,dl:1};colEnd();S.collab=k}
 if(!S.pr.fall&&S.peak>=1e6&&!S.crisis&&!R.live)sympaFall();
 /* Le Retraité publie : une minute de silence pour tout le monde */
 if(S.peak>=3e5){if(!R.rtT)R.rtT=n+rnd(12,25)*6e4;if(n>R.rtT){R.rtT=n+rnd(25,40)*6e4;S.buffs.push({k:'rt',p:'*',m:.5,e:n+6e4});notify('va',"The Retiree posted a video","The first in three years. Nobody watches anything else for 1 min.")}}
 if(!R.stT)R.stT=n+4e4;if(n<R.stT||S.peak<60||S.crisis||R.live)return;R.stT=n+15e3;if(S.msgs.filter(m=>m.a==null).length>=4||!R.maP&&n-(S.stL||0)<15e4)return;
 if(R.maP&&n>R.maP){R.maP=0;const q=MSG.filter(m=>m.ad&&!LOUCHE.has(m.k)&&!inconnu(m.k)&&tier()>=m.t[0]&&tier()<=m.t[1]);if(q.length)return msg(pick(q).k)}
 const l=Object.keys(STORY).filter(ripe);if(!l.length)return;const p=l.filter(k=>STORY[k][2]);S.stL=n;storyGo(l.includes('msI')?'msI':oldest(p.length?p:l))}
