/* ========== LE DÉBUT DU JEU, ET ENZO QUI TE GUIDE ==========
   Tout passe par un seul endroit : Ghosted. Enzo t'écrit, et le lien pour installer l'appli est dans sa conversation.
   S.gd : 0 = pas de guide (anciennes parties, et à partir de la partie 2 : les applis arrivent selon les abonnés)
          1 à 9 = le chapitre 1, une étape à la fois · 10 = la suite, Enzo présente chaque nouveauté quand elle arrive
   S.gdT : moment où l'étape a commencé · S.gdN : prochaine nouveauté possible (les deux en secondes de jeu, comme S.play)
   R.dl : l'appli qui se télécharge · R.pan : la batterie est vide */
const GDL=3500,GDP=120,GDA=75;                    /* durée d'un téléchargement (ms) · calme après une appli, après un conseil (secondes) */
const gdDeb=()=>S.gd>0&&S.gd<GDF;
/* une partie toute neuve : il n'y a que Ghosted et Réglages. Maman a envoyé un lien vers Goldfish */
const gNeuf=()=>{S.gd=1;S.seen.fgh=1;if(!S.msgs.some(m=>m.k==='g_gf'))push({k:'g_gf',x:0,o:[[0,0],[1,0],[2,0]]},1)};
const gdDep=()=>S.play-S.gdT;
/* Humbled n'a pas de palier d'abonnés : elle arrive avec Enzo */
const gOn=k=>k==='gf'?!S.gd||!!S.name||!!S.seen.fgf:k==='hu'?!S.gd||S.gd>3||!!S.seen.fhu:on(k);
const enzLa=()=>!!S.staff.cousin||gdDeb();
/* Enzo ne quitte pas l'équipe avant d'avoir fini de tout montrer */
const partOk=()=>!S.gd||on('ba')&&S.lives>0||S.peak>=3e5;

/* ---------- le message de Maman qui lance tout ---------- */
ST('gdM','Maman','#c2477f',['Mon chéri, la voisine t’a vu danser sur Internet. Tout va bien ?|Dis, Enzo s’ennuie. Tu peux l’occuper ? Je te donne 15 €.'],
 [['Dire oui',0,0,0,'Maman t’a donné 15 €. Pour Enzo.'],['Vérifier le prix',0,0,0,'Maman t’a donné 15 €. Pour Enzo.'],['Hésiter',0,0,0,'Maman t’a donné 15 €. Pour Enzo.']],
 [['Oui maman, qu’il vienne','Il est déjà en bas. Il a son oreiller.'],['15 € pour TOUJOURS ?','Il mange peu. Enfin, il mange.'],['Il sait faire quoi, Enzo ?','Du bruit. Mais il est motivé.']],'maman');

/* ---------- le chapitre 1 ----------
   ins : l'appli à installer · ap : l'appli où ça se passe (Enzo se tait quand on y est) · t : ses phrases, la suivante à chaque relance */
const gVoir=k=>()=>{A.open(k)};
const GPAS={
 3:{ins:'hu',ap:'hu',si:()=>gdDep()>8,t:['YO. Ta mère dit que tu m’embauches. 15 €, tarif famille.','Allô ? J’ai mis une chemise.'],b:'Embaucher Enzo',go:gVoir('hu')},
 4:{si:()=>monOk('gf')&&gdDep()>40,t:['Attends. Tu fais ça GRATUITEMENT ?','Même Mamie est payée pour garder le chat.','L’œuf, lui, il est payé. C’est un ŒUF.'],b:'Être payé',go(){show('gf',1)}},
 6:{ins:'ho',ap:'ho',t:['Mec. Ton téléphone, il date de Mamie. Et Mamie, elle en a un mieux.','Je t’ai appelé 14 fois. T’étais éteint.','Change de téléphone. Je le dis pour toi. Et pour moi.'],b:'En trouver un autre',go:gVoir('ho')},
 7:{ins:'va',ap:'va',si:()=>gdDep()>15,t:['J’ai trouvé le classement mondial. Le premier, il a pas de bras.','Viens voir ta place dans le classement. T’es pas dernier. Presque.'],b:'Voir le classement',go(){R.vtab='c';A.open('va')}},
 8:{ins:'sa',ap:'sa',si:()=>gdDep()>20,t:['L’œuf, il fait de VRAIES vidéos. Longues. Il bouge même pas.','Fais une vraie vidéo. Au pire, on dira que c’est de l’art.'],b:'Tourner une vidéo',go:gVoir('sa')},
 9:{ap:'ho',si:()=>gdDep()>6,t:['50 € pour une vidéo toute FLOUE ! Imagine avec une caméra.','Mec, une caméra. Ma tante a cru que t’étais un fantôme.'],b:'Voir les caméras',go:gVoir('ho')}};
/* SkipAd reste tout simple jusqu'à ta deuxième vidéo : trois titres, et c'est tout */
const gSim=()=>S.gd>0&&S.vids<2&&!S.staff.monteur;
/* Enzo explique Goldfish dans tes commentaires, en direct : tape, plus tu tapes plus ça monte, puis la jauge */
T.gec=()=>{const n=S.taps;return n<1?'Tape sur le gros bouton. Ça poste une vidéo.':n<7?'T’as vu ? Une vidéo, et hop, des abonnés.':n<25?'Plus tu tapes, plus ça monte. ENCORE.':R.buzz>now()?'×2 ! TAPE TAPE TAPE TAPE':!S.seen.bz?'Tape VITE. Quand la barre en haut est pleine, ça compte double.':'Voilà, t’as tout compris. Au fait, c’est Enzo. Ton cousin.'};
const gCom=()=>S.gd!==1?'':`<div class="gec">${visage('enzo',1)}<p><small>Enzo</small><span data-t="gec"></span></p></div>`;
/* et il dit à quoi sert chaque appli, une seule fois, quand on l'ouvre */
const GEX={hu:'Ici, c’est l’équipe. Chacun poste à ta place, même quand tu dors.',ho:'Ici, tu achètes. Meilleur matos, plus d’abonnés à chaque vidéo.',va:'Dépasse les gens un par un. Tout en haut, y a l’œuf.',sa:'Choisis une idée. Le montage avance tout seul, et plus vite si tu tapes dessus.',ra:'Calme si c’est vrai. Clashe si c’est faux. Vanne si c’est débile.',ev:'Plus c’est grand, plus l’équipe est grande. Et y a peut-être un balcon.',en:'Touche au bon moment pour une belle photo. Belle photo, plus d’abonnés.',pj:'Réponds bien aux questions. À la fin, ça rapporte pour toujours.',ba:'Attrape tout ce qui passe à l’écran. Chaque truc, c’est un don.'};
const gExp=k=>S.gd&&enzLa()?GEX[k]&&`${visage('enzo',1)}<span>${GEX[k]}</span>`:'';
const GFANS=150,GCALM=25,GFLOU=240,GPAIE=75,GVID=50;             /* GPAIE : la première paie de Goldfish, pour que le nouveau téléphone arrive vite */

/* ---------- la suite : une nouveauté à la fois ----------
   [clé dans FEAT, appli, phrase d'Enzo, bouton, action] */
const GSUI=[
 ['form','hu','Je sais faire qu’une seule tête. Paye-moi une formation.','Former Enzo',()=>{A.open('hu');if(S.staff.cousin)empSheet('cousin')}],
 ['ra','ra','Tiens, j’ai croisé ça. Quelqu’un dit du mal de toi. Avec des fautes.','Voir'],
 ['ev','ev','Ta mère veut récupérer ta chambre. Pour son vélo. Faut un appart.','Visiter'],
 ['va'],
 ['en','en','L’œuf, il a posté UNE photo. Une seule. Fais-en deux.','Prendre une photo'],
 ['col','gh','Des créateurs veulent tourner avec toi. Des vrais. Enfin, des petits.','Les voir',()=>A.creators()],
 ['fire'],
 ['pj','pj','T’es connu. Écris un livre. J’ai déjà le titre : « ENZO ».','Écrire un livre'],
 ['ba','ba','J’ai trouvé une cave. On y capte super bien. Fais un live.','Descendre'],
 ['brand','sa','Ta chaîne a zéro logo. J’en ai dessiné un. C’est mon pied.','Voir'],
 ['sc','va','Fais gaffe avec qui tu tournes. Y en a un, il a trois jacuzzis.','D’accord',()=>{}],
 ['com']];
/* les conseils : [clé, quand, phrase, bouton, action] */
const gRec=()=>{R.htab='r';A.open('hu')};
const GCON=[
 ['lum',()=>S.pics>0&&!S.gear.light,'C’est toi, ou c’est la nuit ? On voit que tes dents.','Trouver une lampe',gVoir('ho')],
 ['mic',()=>S.lives>=2&&!S.gear.mic,'Mec, je sais pas si t’as vu, mais ILS T’ENTENDENT PAS.','Trouver un micro',gVoir('ho')],
 ['sta',()=>S.peak>=300&&S.cash>=price('stage')&&!S.staff.stage,'J’ai mal au pouce. Prends un stagiaire. C’est moi le chef, hein.','Recruter',gRec],
 ['pub',()=>S.msgs.some(m=>m.ag==='M'&&m.a==null),'Une marque t’a écrit. Ta mère peut gérer, si t’as pas le temps. Au marché, elle fait peur.','Lire l’offre',()=>{const m=S.msgs.find(m=>m.ag==='M'&&m.a==null);A.open('gh');if(m)A.thread(m.id)}],
 ['mon',()=>S.vids>=2&&S.cash>=price('monteur')&&S.peak>=1000&&!S.staff.monteur,'Je connais un mec qui dort jamais. Il fait du montage. Ça tombe bien.','Le rencontrer',gRec],
 ['cam',()=>S.pics>=3&&S.cash>=price('photo')*.6&&!S.staff.photo&&!pasLa('photo'),'J’ai croisé ton ex, Camille. Elle demande de tes nouvelles. Et du boulot.','La recruter',gRec]];

/* sans micro, le tchat ne parle que de ça */
const GMUET=['ON T’ENTEND PAS','le son ???','on entend le frigo, mais pas toi','MICRO','il mime ou quoi','ah c’est un film muet','LE SOOOON','je lis sur tes lèvres : « saucisse » ?'],gMuet=()=>S.gd>0&&!S.gear.mic&&Math.random()<.7;

/* ---------- les messages d'Enzo ----------
   Une vraie conversation Ghosted, avec un lien dessous : une appli à installer (Installer, un rond, Ouvrir) ou un bouton */
const GAPP={gf:'Vidéos courtes',hu:'Équipe',ho:'Achats',sa:'Vidéos longues',ra:'Embrouilles',ev:'Logements',va:'Classement',en:'Photos',pj:'Affaires',ba:'Lives'};
const P2=k=>FK[k]?.[3]||{gf:'Goldfish',hu:'Humbled'}[k];
const GLIEN={};
const gMsg=(k,t,ins,b,go,ma)=>{const V=['·',0,0,0,''];QM('g_'+k,ma?'Maman':'Enzo',ma?'#c2477f':'#2fa7c4',t,[V,V,V],[['',''],['',''],['','']],undefined,{w:1,av:ma?'maman':'cousin'});GLIEN['g_'+k]={ins,b,go}};
for(const k in GPAS){const g=GPAS[k];gMsg(k,g.t,g.ins,g.b,g.go)}
for(const[k,ap,t,b,go]of GSUI)if(t)gMsg(k,[t],DL.includes(k)?k:'',b,go||gVoir(ap));
for(const[k,,t,b,go]of GCON)gMsg('c'+k,[t],'',b,go);
gMsg('gf',['Mon chéri, la voisine ne dort plus. Elle regarde ÇA toute la nuit.|C’est quoi, ça ? Regarde et dis-moi.'],'gf','Ouvrir',()=>A.open('gf'),1);
gMsg('emb',['Je poste à ta place, tranquille. Surtout pendant les maths.']);
gMsg('fin',['Un vrai téléphone, une vraie équipe. Il reste juste l’œuf.']);
/* Enzo s'en va monter Banane Studio : il dit au revoir, et le guide s'arrête avec lui */
gMsg('part',['Je monte Banane Studio, avec Lolo. Je t’ai tout montré. Le reste, c’est toi.']);
gMsg('aide',['Banane Studio, c’est PARTI ! Merci chef. T’as plus besoin de moi pour guider.']);
gMsg('vire',['Pas grave, j’ai mieux : Banane Studio, avec Lolo. Débrouille-toi sans guide.']);
/* envoie un message, avec une seule notification. Si on lit déjà ce fil, il arrive sous les yeux */
function gDit(k,x=0){k='g_'+k;const T=MK[k].x[x]||MK[k].x[0];if(!on('gh'))return notify('@enzo','Enzo',T,'home');
 push({k,x:MK[k].x[x]?x:0,o:[[0,0],[1,0],[2,0]]},1);gPrev('Enzo','enzo',T)}
function gPrev(nom,tete,T){const m=S.msgs[0],cu=S.msgs.find(z=>z.id===R.thread);if(R.app==='gh'&&!R.anim&&(!cu||who1(cu)===nom)){if(cu){R.thread=m.id;m.u=0}beep(760,.06);return show('gh')}notify('@'+tete,nom,T,'fil:'+nom)}
/* le lien sous le message */
function gCarte(m){const l=GLIEN[m.k];if(!l||!l.b)return'';if(!l.ins)return S.msgs.find(z=>GLIEN[z.k])===m?`<button class="gub" data-a="glien:${m.k}">${l.b}</button>`:'';
 const et=gOn(l.ins)?2:R.dl?.k===l.ins?1:0;return`<div class="gua">${icon(l.ins)}<div><b>${P2(l.ins)}</b><small>${GAPP[l.ins]}</small></div>${et===1?`<span class="gur" role="progressbar" aria-label="Téléchargement" style="--p:${dlP(l.ins)}%"></span>`:`<button class="gub" data-a="glien:${m.k}">${et?'Ouvrir':'Installer'}</button>`}</div>`}
const gLibre=()=>!['lock','bi','perso','setup','oeuf','langue'].includes(R.app)&&!R.live&&!R.gl&&!R.pan&&!R.tf&&!R.pv&&!R.sf?.run&&!canOn()&&!$('modal').innerHTML&&!$('glx');
const gLit=()=>{const m=R.app==='gh'&&R.thread&&S.msgs.find(x=>x.id===R.thread);return!!R.anim||!!m&&m.a==null};

/* ---------- les téléchargements ---------- */
const gVue=()=>{if(R.app==='home'||R.app==='gh'&&R.thread&&!R.anim)show(R.app)};
function gCharge(k){if(gOn(k)||R.dl?.k===k)return;R.dl={k,t:now()};gVue()}
function gCharge2(n){const d=R.dl;if(!d)return;if(n-d.t<GDL){view.querySelector('.gur')?.style.setProperty('--p',dlP(d.k)+'%');return}R.dl=null;S.seen['f'+d.k]=1;R.inst=d.k;chime();save();gVue();R.inst=null}

/* ---------- la batterie ---------- */
/* elle tombe, le téléphone s'éteint, et il faut taper pour le recharger. On n'y perd que du temps */
function panBas(){if(R.pan)return;R.pan={s:'bas',v:9};const e=document.createElement('div');e.id='bat';e.innerHTML=batS(9)+'<b>9 %</b>';phone.append(e);beep(300,.2);
 const h=setInterval(()=>{const p=R.pan;if(!p||p.s!=='bas'){clearInterval(h);return}p.v=Math.max(0,p.v-(p.v>4?2:1));if(p.v>0){beep(240,.12);e.innerHTML=batS(p.v)+`<b>${p.v} %</b>`;return}clearInterval(h);e.remove();panNoir()},R.fast?5:900)}
const batS=v=>`<svg viewBox="0 0 60 30" aria-hidden="true"><rect x="2" y="2" width="50" height="26" rx="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M56 10v10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="7" y="7" width="${40*v/100}" height="16" rx="3" fill="${v<20?'#ff5a4d':'#59d08a'}"/></svg>`;
function panNoir(){release();closeS();hideN();R.pan={s:'noir',v:0};let e=$('pan');if(e?.isConnected)e.remove();e=document.createElement('div');e.id='pan';e.innerHTML=`<div class="pab">${batS(0)}</div><b>Plus de batterie</b><button data-pan><span>Recharger</span><small>Tape, tape, tape !</small></button>`;phone.append(e);beep(120,.4)}
function panTape(){const p=R.pan;if(p?.s!=='noir')return;p.v=Math.min(100,p.v+6);const e=$('pan');e.querySelector('.pab').innerHTML=batS(p.v);txt(e.querySelector('b'),p.v+' %');beep(300+p.v*5,.05);vibre?.(1);
 if(p.v>=100){p.s='boot';chime();e.innerHTML=`<div class="pam"><b>${GEAR.phone.t[0]}</b><small>Un téléphone. À peu près.</small><i><u></u></i></div>`;setTimeout(()=>{e.remove();R.pan=null;S.gdT=S.play;if(S.gd===5)gPas(6);else{R.gn6=(R.gn6||0)+1;gDit(6,R.gn6%GPAS[6].t.length)}},R.fast?5:1900)}}

/* ---------- le moteur ---------- */
function gPas(s){S.gd=s;S.gdT=S.play;R.gx=0;R.gz=0;phone.dataset.gd=s;save();if(['home','gf','sa'].includes(R.app))show(R.app)}
function gTick(n){if(!S.gd){if(phone.dataset.gd){delete phone.dataset.gd;phone.classList.remove('flou','sombre')}return}if(phone.dataset.gd!==String(S.gd))phone.dataset.gd=S.gd;gCharge2(n);
 phone.classList.toggle('flou',!S.gear.cam);phone.classList.toggle('sombre',!S.gear.light);
 if(gdDeb())gChap1(n);else gSuite(n)}
function gChap1(n){const s=S.gd,g=GPAS[s];
 /* d'abord, comprendre Goldfish : on tape, les abonnés montent. Personne n'écrit avant */
 if(s===1){if(!S.gdT)S.gdT=S.play||.1;if(R.buzz>n)S.seen.bz=1;if(fans()>=GFANS&&gdDep()>GCALM&&!(R.buzz>n)&&(S.seen.bz||gdDep()>75))gPas(2);return}
 if(s===2){const m=S.msgs.find(m=>m.k==='gdM');if(!m){push({k:'gdM',x:0,o:shuffle([[0,0],[1,0],[2,0]])},1);gPrev('Maman','maman',GMAM)}else if(m.a!=null&&!R.anim){S.cash+=15;gPas(3)}else if(m.a==null&&gdDep()>30&&R.app!=='gh'){S.gdT=S.play;notify('@maman','Maman',GMAM,'fil:Maman')}return}
 if(s===3){if(S.staff.cousin){gPas(4);return gDit('emb')}S.cash=Math.max(S.cash,15)}
 if(s===4&&mon('gf'))return gPas(5);
 /* la batterie lâche quand on a presque de quoi acheter le téléphone */
 if(s===5){if(!R.pan&&gdDep()>25&&(S.cash>=GEAR.phone.c[0]*.7||gdDep()>100)&&gLibre()&&['gf','home'].includes(R.app))panBas();return}
 if(s===6){if(S.gear.phone)return gPas(7);if(!R.pan&&gdDep()>150&&gLibre()&&['gf','home'].includes(R.app))return panBas()}
 if(s===7&&S.seen.ova)return R.app==='va'?0:gPas(8);
 if(s===8&&S.vids){S.cash+=GVID;return gPas(9)}
 if(s===9&&(S.gear.cam||gdDep()>GFLOU)){S.gdN=S.play+GDA;gPas(GDF);return gDit('fin')}
 /* pas encore fait : il réécrit de temps en temps, avec une autre phrase */
 if(!g||g.si&&!g.si()||R.pan||R.dl||S.play<(R.gx||0)||g.ap&&g.ap===R.app||gLit()||!gLibre())return;
 R.gx=S.play+GRE;const i=R.gz||0;R.gz=i+1;gDit(s,i%g.t.length)}
const GRE=100,GMAM='Mon chéri, la voisine t’a vu danser sur Internet…';
/* la bonne nouveauté au bon moment : jamais deux à la suite, et pas avant d'avoir ouvert la dernière appli */
function gSuite(n){if(R.dl||S.play<S.gdN||S.crisis||!gLibre()||gLit())return;
 if(S.play<S.gdN+180&&DL.some(k=>S.seen['f'+k]&&!S.seen['o'+k]))return;
 const f=GSUI.find(x=>!on(x[0])),pret=f&&S.peak>=FK[f[0]][1],c=GCON.find(x=>!S.seen['g'+x[0]]&&enzLa()&&x[1]());
 if(c&&(!pret||!R.gc)){R.gc=1;S.seen['g'+c[0]]=1;S.gdN=S.play+GDA;return gDit('c'+c[0])}
 if(!pret)return;R.gc=0;const[k,,t]=f,app=DL.includes(k);S.gdN=S.play+(app?GDP:GDA);
 if(!t||!enzLa()){S.seen['f'+k]=1;chime();if(R.app==='home')show('home');return notify(FK[k][2],app?FK[k][3]+' est installé':'Nouveau : '+FK[k][3],FK[k][4],FK[k][2])}
 if(!app)S.seen['f'+k]=1;
 /* deux messages sans réponse : l'appli s'installe quand même, pour ne jamais bloquer la suite */
 else if(S.seen['v'+k])gCharge(k);else if(S.seen['w'+k+'_'])S.seen['v'+k]=1;else S.seen['w'+k+'_']=1;
 if(k==='ra'&&!S.feed.length)feed('kev.du.73','@{n} il fait des vidéo nul. Je les ai toute regardé.',{rp:[['pas.connu','toutes ?'],['kev.du.73','oui.']]});
 gDit(k)}
const gAdieu=w=>gDit(['aide','vire'].includes(w)?w:'part');
Object.assign(A,{
 /* une notification ouvre directement la bonne conversation */
 fil(nom){hideN();const m=headOf(nom);A.open('gh');if(m)A.thread(m.id)},
 glien(k){const l=GLIEN[k];if(!l)return;hideN();beep(620,.06);if(l.ins&&!gOn(l.ins))return gCharge(l.ins);R.gx=S.play+GRE;l.go?.()},
 /* le fil, avant d'avoir un compte : on peut aimer, et commenter */
 oelike(){const l=R.oel=R.oel||[],v=R.oev||0;l[v]=!l[v];beep(l[v]?760:420,.06);show('oeuf')},
 oecom(){R.oe=R.oe?0:1;R.oed=0;beep(620,.05);show('oeuf')},
 oeecrit(){R.oe=2;beep(700,.06);show('oeuf')},
 oecompte(){chime();R.oed=0;show('perso',1)},
 oefilme(){R.oe=0;chime();show('gf',1)}});
phone.addEventListener('pointerdown',e=>{if(e.target.closest('[data-pan]'))panTape()});
/* ---------- la langue ----------
   Le jeu en français est ici, l'anglais est dans en/ (fabriqué par outils/traduire.js). La partie est la même dans les deux.
   JEU_SEUL : dans la version en un seul fichier, les deux langues sont dedans */
const ICI='fr',LANGUES=[['fr','Français'],['en','English']];
V.langue={bar:'#17181b',s:'--b:#117a46;--i:#fff',h:()=>`<section class="screen lng">${icon('gh')}${LANGUES.map(([k,n])=>`<button class="btn big" data-a="langue:${k}" lang="${k}">${n}</button>`).join('')}</section>`};
function langueVa(l,ou){try{localStorage.setItem('influsim-langue',l)}catch{}save();const h='#'+l+'-'+ou;if(window.JEU_SEUL){location.hash=h;location.reload()}else location.href=(l==='en'?'en/':'../')+h}
Object.assign(A,{langue(l){beep(620,.08);if(l===ICI){try{localStorage.setItem('influsim-langue',l)}catch{}if(R.app!=='langue')return 0;S.seen.lng=1;save();return A.fil('Maman')}if(R.app==='langue')S.seen.lng=1;langueVa(l,R.app==='langue'?'gh':'se')}});
/* on arrive de l'autre langue : on reprend au même endroit */
function langueArrive(){const m=/^#(fr|en)-(gh|se)$/.exec(location.hash||'');if(!m)return 0;try{history.replaceState(null,'',location.pathname)}catch{}if(m[2]==='gh'){S.seen.lng=1;A.fil('Maman')}else show('se');return 1}
/* une vidéo du fil, comme les autres : sauf que c'est un œuf.
   R.oe : 0 la vidéo · 1 les commentaires · 2 « il faut un compte » · 3 le compte est créé, ton commentaire est posté */
const OEC=[['Josiane','14 h qu’il n’a pas cligné. Quel pro.'],['kev.du.73','premier'],['roi.du.wifi','je suis en larmes'],['Son attaché de presse','Merci pour votre soutien. Il est touché. Je crois.']],OEM='Je peux faire mieux';
const oeL=(q,t,x='')=>`<div class="oel ${x}"><span>${q==='me'?moi(6):q==='oeuf'?visage('oeuf'):`<i style="background:${['#7a5a8c','#2f8f6b','#c0476b','#2b5fa7'][q.length%4]}">${esc(q[0].toUpperCase())}</i>`}</span><p><small>${q==='me'?'@'+esc(S.name):q==='oeuf'?'@un.oeuf':q}</small>${t}</p></div>`;
const oeCom=()=>`<div class="oex" data-a="oecom"></div><div class="oek">${R.oed?'<b class="oeh">Il en a encore 4 000 comme ça</b>':'<b class="oeh">Commentaires</b>'}<button class="gux" data-a="oecom" aria-label="Fermer">×</button>${R.oe===3?oeL('me',OEM,'neuf')+oeL('oeuf','…','rep')+oeL('presque.viral','chiche. montre','rep'):''}${(R.oed?[]:OEC.slice(0,R.oe===3?2:4)).map(x=>oeL(...x)).join('')}${R.oe===3?'<button class="btn big" data-a="oefilme">Filmer ma première vidéo</button>'
 :R.oe===2?`<div class="oea"><b>${R.oed?'Crée ton compte pour continuer à défiler':'Crée ton compte pour commenter'}</b><button class="btn big" data-a="oecompte">Créer mon compte</button></div>`
 :`<button class="oei" data-a="oeecrit"><span>${OEM}</span><i aria-label="Envoyer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500 21 3l-6 18-4-7z" fill="#fff"/></svg></i></button>`}</div>`;
/* ses vidéos : [décor derrière, ce qu'on pose sur lui, légende]. Il est de plus en plus gros, et de plus en plus n° 1 */
const OEV=[
 ['<rect width="720" height="1500" fill="#ffc21f"/><circle cx="360" cy="560" r="520" fill="#ffd45c"/>','','…'],
 ['<rect width="720" height="1500" fill="#7fd3ef"/><circle cx="600" cy="170" r="80" fill="#fff3b0"/><path d="M0 640q90-40 180 0t180 0 180 0 180 0v300H0z" fill="#2f9fc4"/><path d="M0 860q360-110 720 0v640H0z" fill="#f2cf85"/><path d="M96 900 150 330" stroke="#8a5a2b" stroke-width="16" stroke-linecap="round"/><path d="M-60 400C10 210 260 190 370 372z" fill="#e8553d"/><path d="M60 380C90 250 170 240 230 366z" fill="#fff"/>','<path transform="translate(0 76)" d="M212 208h176l-8 46q-12 26-40 26t-36-34q-8 34-36 34t-44-26z" fill="#17181b"/><path transform="translate(0 76)" d="M228 222h28l-16 34zM324 222h26l-16 34z" fill="#fff" opacity=".35"/>','En vacances. On ne voit pas la différence.'],
 ['<rect width="720" height="1500" fill="#1b1440"/><path d="M360-60 20 1500h260zM360-60 700 1500H440z" fill="#ffd98a" opacity=".16"/><path d="M0-60 250 1500h210zM720-60 470 1500H260z" fill="#fff" opacity=".09"/><path d="M130 1110h460v390H130z" fill="#ffd23e"/><path d="M130 1110h460v46H130z" fill="#fff0b0"/><text x="360" y="1330" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="900" font-size="170" fill="#8a5a00">1</text>','<path d="m190-70 34-116 52 62 24-92 26 92 52-62 32 116z" fill="#ffd23e" stroke="#17181b" stroke-width="10" stroke-linejoin="round"/>','Il a gagné un prix. Il ne sait pas lequel.']];
const oeVa=n=>{const v=R.oev||0;if(n>2){R.oe=2;R.oed=1;beep(300,.1);return show('oeuf')}if(n<0||n===v)return;R.oev=n;R.oes=n>v?'monte':'baisse';beep(520,.05);show('oeuf')};
/* glisser vers le haut : la vidéo suivante, comme sur un vrai fil */
{let y=null;phone.addEventListener('pointerdown',e=>{y=R.app==='oeuf'&&!R.oe?e.clientY:null});addEventListener('pointerup',e=>{if(y==null)return;const d=e.clientY-y;y=null;if(R.app==='oeuf'&&!R.oe&&Math.abs(d)>36)oeVa((R.oev||0)+(d<0?1:-1))});
 phone.addEventListener('wheel',e=>{if(R.app!=='oeuf'||R.oe||now()-(R.oew||0)<600||Math.abs(e.deltaY)<8)return;R.oew=now();oeVa((R.oev||0)+(e.deltaY>0?1:-1))},{passive:true})}
Object.assign(A,{oesuit(){oeVa((R.oev||0)+1)}});
V.oeuf={bar:'#fff',s:'--b:#7a4d00;--i:#fff',h(){const v=R.oev||0,o=OEV[v],a=R.oel?.[v],an=R.oes||'';R.oes='';return`<section class="screen gf oeu v${v}"><div class="oef ${an}"><svg viewBox="0 0 720 1500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o[0]}<g transform="translate(${[60,60,60][v]} ${[250,250,290][v]}) translate(300 380) scale(${[.92,.96,1][v]}) translate(-300 -380)" stroke-linecap="round" stroke-linejoin="round">${figure('oeuf')}${o[1]}</g></svg></div>
 <div class="rail"><button data-a="oelike" aria-label="J’aime" aria-pressed="${!!a}"><svg viewBox="0 0 32 32"><path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z" fill="${a?'#ff4f3d':'#fff'}"/></svg>${['trop','trop trop','tout le monde'][v]}</button><button data-a="oecom" class="${R.oe?'':'vise'}" aria-label="Commenter"><svg viewBox="0 0 32 32"><path d="M3 5h26v18H15l-8 7v-7H3z" fill="#fff"/></svg>Commenter</button></div>
 <div class="low"><em class="oec">${COUR}N° 1 mondial</em><b>@un.oeuf</b><p>${o[2]}</p></div>${R.oe?oeCom():`<button class="oen" data-a="oesuit" aria-label="Vidéo suivante"><svg viewBox="0 0 24 14" aria-hidden="true"><path d="m3 11 9-8 9 8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`}</section>`}};
const COUR='<svg viewBox="0 0 40 28" aria-hidden="true"><path d="M3 26 0 5l10 8L20 0l10 13 10-8-3 21z" fill="#ffd23e"/></svg>';
