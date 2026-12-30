/* ========== LE BILAN : à 1 million d'abonnés, la partie racontée en pages qu'on fait glisser ==========
   Chaque page a son icône de partage. À la fin : le générique, puis continuer ou faire une pause.
   S.bil : t = secondes par appli, C/K/V = [essais, réussites] dans les dramas, P = contrats signés, F = vidéos à soi */
const BILAN=1e6;
const biOk=()=>S.peak>=BILAN;
/* ---------- la personnalité : quatre notes entre 0 et 1, tirées de la façon de jouer ---------- */
function biNotes(){const b=S.bil,n=b.C[0]+b.K[0]+b.V[0],u=x=>Math.max(0,Math.min(1,x)),h=Math.max(.5,S.play/3600);
 return{artiste:u((S.pics*.5+(b.F||S.vids*.4))/h/22)*.85,
  ange:u((S.karma-50)/45)*.75+b.C[0]/(n+3)*.4,
  clash:(b.K[0]*1.3+b.V[0]*.7)/(n+3)+u((45-S.karma)/45)*.6,
  business:u((b.P||0)/14)*.45+u(Object.keys(S.deal).length/2)*.2+(S.code?.15:0)+u(S.pj.i/4)*.2}}
/* la part de chaque personnalité, en pourcentage */
const biPart=()=>{const l=Object.entries(biNotes()).map(([k,v])=>[k,Math.max(.02,v)]).sort((a,b)=>b[1]-a[1]),t=l.reduce((a,x)=>a+x[1],0);return l.map(([k,v])=>[k,Math.round(v/t*100)])};
/* ce qui a compté, avec les vrais chiffres */
const s_=(n,m,p=m+'s')=>fmt(n)+' '+(n>1?p:m);
const biCompte={artiste:()=>`${s_(S.vids,"video")} and ${s_(S.pics,'photo')}`,ange:()=>`${Math.round(S.karma)} karma out of 100, ${s_(S.bil.C[0],"drama calmed","dramas calmed")}`,
 clash:()=>`${s_(S.bil.K[0],'clash')} and ${s_(S.bil.V[0],'vanne')} mid-drama`,business:()=>`${s_(S.bil.P||0,"contract signed","contracts signed")} and ${s_(Math.min(4,S.pj.i),"project finished","projects finished")}`};
/* ---------- revoir le bilan d'avant la pause : on garde juste ce qu'il faut pour le redessiner ---------- */
const biGarde=()=>JSON.parse(JSON.stringify(Object.fromEntries(['name','av','f','peak','staff','quit','play','earned','vids','pics','lives','taps','bil','dw','karma','enz','pj','am','pr','qd','seen','home','resto','deal','code','com','comN','hab','sw','ex'].map(k=>[k,S[k]]))));
/* exécute fn comme si on était encore au moment de ce bilan */
function biAvec(fn){if(!R.biV||!S.rec)return fn();const v=S;S=Object.assign(DEF(),S.rec);try{return fn()}finally{S=v}}
const biQui=()=>Object.entries(biNotes()).sort((a,b)=>b[1]-a[1])[0][0];
const biPq={artiste:()=>`${fmt(S.pics+S.vids)} photos and videos. You create like you breathe: loudly, and right into the mic.`,
 ange:()=>`${Math.round(S.karma)} karma. You apologize even when it’s someone else’s fault.`,
 clash:()=>S.bil.K[0]?`${S.bil.K[0]} clash${S.bil.K[0]>1?'es':''}. You don’t look for trouble. Trouble has your address.`:"You don’t look for trouble. Trouble has your address.",
 business:()=>"You’ve sold water, tea and your first name. In that order."};
/* ---------- les moments clés : seulement ce qui est vraiment arrivé ---------- */
function biMom(){const am=CR.map((_,i)=>i).filter(ami).sort((a,b)=>S.am[b]-S.am[a])[0],v=k=>visage(k),/* toi, dans le lieu du projet ; un restaurant fermé est éteint */
  pj=(k,m=6,eteint=0)=>`<span class="bio${eteint?' et':''}">${vignette('bi'+JSON.stringify([k,m,av(),S.pj.a]),()=>setRoom(k,{mood:m,vb:'photo',cadre:'400 60 800 800'}))}</span>`,l=[];
 if(S.comN&&S.enz.st>=6)l.push([v('enzo'),"Enzo has his own channel",selon({2:"With Lolo. And a banana that has an agent.",3:"214 employees. He replies in three words.",4:"And Lolo is Secretary of Fruit."})]);else if(S.enz.st>=6)l.push([v('enzo'),"Enzo came back","You two made up over a gratin."]);else if(S.enz.st>=1)l.push([v('enzo'),"Enzo is gone","He kept your charger."]);else if(S.staff.cousin)l.push([v('enzo'),"Enzo, first employee","Paid in snacks."]);
 if(S.pj.i>=2){const r=S.resto,c=r?s_(r.n,'crise'):'';l.push([pj('resto',r?.st===3?1:r?.st===1?6:3,r?.st!==1&&r?.st!==3),...(r?.st===3?["Restaurant saved: top 10%",dur(r.d)+" in business and "+c+". It’s still there."]:r?.st===1?["Your restaurant is holding on","Open for "+dur(r.d)+', '+c+(r.n>1?" solved.":" solved.")]:r?.st===2?["Restaurant bankruptcy","It lasted "+dur(r.d)+" and "+c+'.']:["The restaurant closed","Right from the start. As everyone predicted."])])}
 if(am!=null)l.push([visage(CRK[am]),CR[am].n+", your friend","A real one. No contract."]);
 if(S.pr.fall)l.push([visage('sympa'),"The fall of Mister Nice","The hot tub is doing fine, though."]);
 if(S.pj.i>=4)l.push([pj('esport',1),'Champions',"Captain Keyboard took the trophy back twice."]);
 if(S.pj.i>=3)l.push([pj('marque'),"Your brand on shelves","Between the sponges and the batteries."]);
 if(S.qd.mam)l.push([v('mamie'),"Turning "+mamieAge()+": Grandma’s birthday","She’s more famous than you."]);
 if(S.qd.zev)l.push([visage('zero'),"54 hours live","Slept on a cable."]);
 if(S.pj.i>=1)l.push([pj('livre'),"Wrote a book","People read it. On purpose."]);
 if(S.seen.crisis1||S.dw)l.push([moi(4),"Your first drama","The internet forgot. You didn’t."]);
 l.push([moi(1),"The first million","There was screaming. The neighbors joined in."]);if(S.home)l.push([moi(6),"Moved out of the bedroom","Mom kept the posters."]);
 return l.slice(0,4)}
const biTps=()=>Object.entries(S.bil.t).filter(([k,v])=>FK_N[k]&&v>=60).sort((a,b)=>b[1]-a[1]);
/* le personnage en pull gris, pour la pause */
const biGris=(e=0)=>{const c=[...ART.COUL[clr()]];c[0]='#2f3138';c[1]='#a3a7b0';c[2]='#5b5f69';return ART.dessin({...av(),tenue:ART.HABITS.gris[1],coul:c,soleil:0},{bouche:e,vb:'-150 -170 900 760'})};
/* ---------- les pages : [clé, fond, contenu, image à partager] ---------- */
function biPages(){const T=biTps(),b=S.bil,n=b.C[0]+b.K[0]+b.V[0],q=biQui(),p=ART.PROFILS[q],m=biMom(),h=Math.max(1,S.play),
  li=(a,v,x)=>`<div><span>${a}<small>${x}</small></span><b>${v}</b></div>`,tous=k=>S[k]?"one every "+dur(h/S[k]).replace(/ (\d\d)$/,''):"none, for now",l=[];
 /* la personnalité d'abord, puis pourquoi, puis chaque chiffre expliqué */
 l.push(['pe',p.f,`<p class="bis">@${esc(S.name)}, ${fmt(S.peak)} followers. Deep down, you are</p><h2>${p.n}</h2><div class="bif gr">${ART.profil(av(),q,{fond:0,vb:'-150 -240 900 1180'})}</div><p class="bit">${biPq[q]()}</p>`]);
 l.push(['pq','#fff1d6',`<h2>Why ${p.n.replace(/^The /,'the ')}?</h2><p class="bit">It’s what you did the most.</p><div class="biq">${biPart().map(([k,v])=>`<div><p><b>${ART.PROFILS[k].n}</b><b>${v}%</b></p><i><u style="width:${v}%;background:${ART.PROFILS[k].f}"></u></i><small>${biCompte[k]()}</small></div>`).join('')}</div>`]);
 l.push(['ar','#8fdc9a',`<h2>Your big numbers</h2><div class="bil">${li("Play time",dur(S.play),"with the game open in front of you")}${li("Money earned",eur(S.earned),"about "+eur(S.earned/h*60)+" per minute")}${li("SkipAd videos",fmt(S.vids),tous('vids'))}${li('Photos',fmt(S.pics),tous('pics'))}${li('Lives',fmt(S.lives),"live from the basement")}${li("Goldfish taps",fmt(S.taps),"by hand, one by one")}</div>`]);
 l.push(T.length?['fa','#ff9fc0',`<p class="bis">Your favorite app</p><div class="biA">${icon(T[0][0])}</div><h2>${FK_N[T[0][0]]}</h2><p class="bit">${dur(T[0][1])} open in front of you, that’s ${Math.round(T[0][1]/T.reduce((a,x)=>a+x[1],0)*100)}% of your app time.</p><div class="bib">${T.slice(1,5).map(([k,v])=>`<div>${icon(k)}<i><u style="width:${Math.max(4,v/T[0][1]*100)}%"></u></i><b>${dur(v).replace(/ min.*/,' min')}</b></div>`).join('')}</div>`]:['fa','#ff9fc0',`<p class="bis">Your favorite app</p><h2>Mystery</h2><p class="bit">The game only just started counting. Come back in a few minutes.</p>`]);
 l.push([S.dw?'dr':'ka','#ff8d7a',`<h2>${S.dw?s_(S.dw,"drama put out","dramas put out"):"No drama. Suspicious."}</h2>${n?`<p class="bit">An answer works when the drama calms down.</p><div class="bil">${[['C',"Calm","you apologize"],['K',"Clash","you attack"],['V',"Joke","you laugh it off"]].map(([k,w,x])=>li(w,b[k][0]+" times",x+(b[k][0]?', '+s_(b[k][1],"worked"):''))).join('')}</div>`:''}<div class="bik"><b>${Math.round(S.karma)}</b><span>karma out of 100<br><small>${S.karma>=50?"Above 50, the good brands love you.":"Below 50, only the shady brands love you."}</small></span></div>`]);
 l.push(['mo','#a9dcf5',`<h2>Your key moments</h2><div class="bim">${m.map(x=>`<div>${x[0]}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`]);
 l.push(['ge','#17181b',biGen()]);
 l.push(['fi','#22242b',R.biV?`<div class="big">${biGris(6)}</div><h2>That was before the break</h2><p class="bit">Your next recap awaits at 1 million followers. With a new personality, who knows.</p><button class="btn big" data-a="home">Back to the game</button>`:`<div class="big">${biGris()}</div><h2>Now what?</h2><button class="btn big" data-a="leave">Take a break<small>and come back with +${comGain()*10}% earnings</small></button><button class="btn big sec" data-a="home">Keep going</button>`]);
 return l}
/* le générique : tout le monde défile */
const biGen=()=>`<div class="big2"><div class="bir"><h2>Influencer Simulator</h2><p>Starring, as themselves</p>${portrait(joueur(6),ART.COUL[clr()][0])}<b>@${esc(S.name)}</b>
 ${['maman','enzo',...ART.ORDRE.filter(k=>!['maman','enzo'].includes(k)),'stage','monteur','photo','casting','mini','modo','cm','agent','ferme','algo','mamie','voisine','lune'].map(k=>`<div>${visage(k)}<span>${ART.PERSOS[k].n}</span></div>`).join('')}
 <p>No interns were paid during this shoot.</p><p>Agent Genhar took 80% of these credits.</p><p>The cat did not wish to be credited.</p><h2>Developers</h2><p class="dev"><b>baiddd8</b><b>Stiflex</b></p><h2>Special thanks</h2><p class="dev"><b>Claude</b></p><p>Claude is an AI. It can make mistakes. So can the other two.</p><h2>Thanks for liking.</h2></div></div>`;
V.bi={bar:'#17181b',s:'--b:#17181b;--i:#17181b;--a:#17181b;--ai:#fff',h(){if(!R.biV)S.seen.bi=1;const l=biAvec(biPages),i=Math.min(l.length-1,R.bip||0);
 return`<section class="screen bi"><div class="bid${i>5?' cl':''}" aria-hidden="true">${l.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div><div class="bis_" id="bis">${l.map(([k,c,x],j)=>`<article class="bip p-${k}" style="background:${c}" aria-label="Page ${j+1} of ${l.length}"><div class="bic">${x}</div>${PTB[k]?`<button class="bish" data-a="bipart:${j}" aria-label="Share this page">${PTI}</button>`:''}</article>`).join('')}</div></section>`}};
/* l'image à partager pour chaque page. Seule la dernière n'en a pas : c'est un choix, pas un résultat */
const PTB={pe:1,pq:1,ar:1,fa:1,dr:1,ka:1,mo:1,ge:1};
function biCarte(k){if(k==='pq'){const[[a,v],[b,w]]=biPart(),p=ART.PROFILS[a],n=ART.PROFILS[b].n;return['pq',0,p.f,1,()=>v+'%',()=>p.n.replace(/^(Le |La |L’)/,'').toLowerCase(),["And "+w+'% '+n.replace(/^(Le |La |L’)/,'').toLowerCase()+". The rest is coffee."],()=>ART.profil(av(),a,{fond:0,vb:'-150 -190 900 1050',at:'width="900" height="1050"'})]}
 if(k==='fa'&&!favA())return['fm',0,'#ff9fc0',1,()=>"Mystery",()=>"my favorite app",["I can’t choose. I open them all."]];
 if(k==='ge')return['ge',0,'#c9b4ff',6,()=>'@'+S.name,()=>"as themselves",["No interns were paid during this shoot.","Any resemblance to a real job is purely coincidental.","Thanks to Mom, who liked every scene."]];
 if(k==='pe'){const q=biQui(),p=ART.PROFILS[q];return['pe',0,p.f,0,()=>p.n,()=>"that’s my personality",[biPq[q]().replaceAll("You create","I create").replaceAll("you breathe","I breathe").replaceAll("You apologize","I apologize").replaceAll("You don’t look","I don’t look").replaceAll("your address","my address").replaceAll("You’ve sold","I’ve sold").replaceAll("your first name","my first name")],()=>ART.profil(av(),q,{fond:0,vb:'-150 -190 900 1050',at:'width="900" height="1050"'})]}
 if(k==='mo'){const m=biMom()[0];return['mo',0,'#a9dcf5',2,()=>m[1],()=>"my favorite moment",[m[2].replace(/\bton\b/g,'mon').replace("more famous than you","more famous than me").replace("You’ve","I’ve").replace("You didn’t","I didn’t").replace("You two made up","We made up")]]}
 return PTC.find(c=>c[0]===k)||PTC[0]}
Object.assign(A,{bilan(){if(!biOk())return;closeS();R.biV=0;R.bip=0;show('bi',1)},
 /* le bilan d'avant la dernière pause */
 bilan2(){if(!S.rec)return;closeS();R.biV=1;R.bip=0;show('bi',1)},
 biN(){const e=$('bis');e?.scrollTo({left:e.clientWidth*(Math.round(e.scrollLeft/e.clientWidth)+1),behavior:'smooth'})},
 bipart(i){R.bip=+i;biAvec(()=>ptOuvre(biCarte(biPages()[i][0])))}});
/* la barre du haut suit la page */
document.addEventListener('scroll',e=>{if(e.target.id!=='bis')return;const i=Math.round(e.target.scrollLeft/e.target.clientWidth);if(i===R.bip)return;R.bip=i;view.querySelectorAll('.bid i').forEach((x,j)=>x.classList.toggle('on',j<=i));view.querySelector('.bid').classList.toggle('cl',i>5);beep(560+i*40,.04)},true);
/* prévient une seule fois, quand le joueur est tranquille */
function biTick(){if(!biOk()||S.seen.biN||S.crisis||R.live||$('modal').innerHTML||R.app==='lock')return;S.seen.biN=1;notify('va',"Your recap is ready","And your influencer personality. Tap to open.",'bi')}

/* ---------- le retour : tout le monde en parle ---------- */
QM('mumR',"Mom",'#c2477f',["Sweetie, you’re BACK 😭 Three months in a gray sweater. I washed the sweater. It’s pink now.","Another break? 😭 I washed the pink sweater again, with your socks. It’s gray again. It’s a sign.","I don’t even worry anymore. Your sweater has its own spot in the washer. We’ve grown close, him and me."],
 [["I’m back for good",0,3,0,"She told the neighbor, the baker and the mailman."],["I really missed you",0,5,0,"She made this message her wallpaper."],["The sweater? Perfect for my video",0,1,30,"The sweater already has its own fans."]],
 [["I’m here, Mom. For good this time.","GREAT. There’s gratin left. It’s from September."],["I missed you. The wifi too. But mostly you.","Oh my heart 😭 I’m rereading it to your father."],["Keep the sweater, I’m filming with it tomorrow!","See, I do help you with your work!"]]);
function retour(){const t=pick(selon({2:["I’M BACK (AND I CHANGED SWEATERS)","WHY I DISAPPEARED. THE WHOLE TRUTH. ALMOST.","3 MONTHS WITHOUT INTERNET: I’M A NEW PERSON (I’M NOT)"],3:["I’M BACK. AGAIN. FOR REAL THIS TIME, I SWEAR.","2 BREAKS, 1 SWEATER: MY STORY"],4:["MY COMEBACK (EPISODE "+S.comN+')',"I HAVE A SUBSCRIPTION TO BREAKS. I’M CANCELING IT."]}));
 S.sj={t,s:'sérieux',e:now()+72e5};S.buffs.push({p:'*',m:RETX,e:now()+RETT});
 feed('S',selon({2:"@{n} is back after a long break. Three months according to family, one weekend according to the fridge.",3:"@{n} is back. Again. Our newsroom dug up the same article and changed the date.",4:"@{n} is back. This is comeback number "+S.comN+". We have a button for that now."}),{rp:[[2,"YOU’RE BAAAACK! WHEN’S OUR NEXT VIDEO?"],[8,"90-second recap of the absence: nothing. Thank you."],[10,"i took a break too. i’m still on it"]]});
 feed(7,selon({2:"@{n} IS BACK. I CRIED. MY TEARS DID 20 PUSH-UPS.",3:"@{n} IS BACK. MY TEARS KNOW THE WORKOUT BY NOW.",4:"@{n} IS BACK. I DON’T CRY ANYMORE. I DO TEAR DRILLS."}))}
/* l'annonce, en pull gris, puis l'écran noir */
Object.assign(A,{leave(){if(!CAN.com())return no("To be missed, you need 1M followers.");R.pauT=now();sheet(pauH())},
 leave3(){if(!CAN.com()||now()-(R.pauT||0)<700)return;   /* jamais sur un double toucher */
  closeS();const e=document.createElement('div');e.className='noir';e.innerHTML="<p>Three months later…</p>";phone.append(e);setTimeout(()=>{A.leave2()},R.fast?0:2200);setTimeout(()=>e.classList.add('fin'),R.fast?0:2600);setTimeout(()=>e.remove(),R.fast?0:3400)}});
