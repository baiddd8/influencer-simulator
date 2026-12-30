/* ========== LE DÉBUT DU JEU, ET ENZO QUI TE GUIDE ==========
   S.gd : 0 = pas de guide (anciennes parties, et à partir de la partie 2 : les applis arrivent selon les abonnés)
          1 à 8 = le chapitre 1, une étape à la fois · 9 = la suite, Enzo présente chaque nouveauté quand elle arrive
   S.gdT : moment où l'étape a commencé · S.gdN : prochaine nouveauté possible (les deux en secondes de jeu, comme S.play)
   R.gu : ce qu'Enzo dit en ce moment · R.dl : l'appli qui se télécharge · R.pan : la batterie est vide */
const GDL=3500,GDP=120,GDA=75;                    /* durée d'un téléchargement (ms) · calme après une appli, après un conseil (secondes) */
const gdDeb=()=>S.gd>0&&S.gd<GDF;
const gdDep=()=>S.play-S.gdT;
/* Humbled n'a pas de palier d'abonnés : elle arrive avec Enzo */
const gOn=k=>k==='hu'?!S.gd||S.gd>3||!!S.seen.fhu:on(k);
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
 2:{qui:'maman',ins:'gh',t:['Mon chéri, la voisine t’a vu danser sur Internet…','C’est encore maman. J’écris plus fort : MON CHÉRI ?'],b:'Répondre',go(){A.open('gh');const m=S.msgs.find(x=>x.k==='gdM');if(m)A.thread(m.id)},ap:'gh'},
 3:{ins:'hu',ap:'hu',t:['YO. Ta mère dit que tu m’embauches. 15 €, tarif famille.','Allô ? J’ai mis une chemise.'],b:'Embaucher Enzo',go:gVoir('hu')},
 4:{si:()=>monOk('gf'),t:['Attends. Tu fais ça GRATUITEMENT ?','Même Mamie est payée pour garder le chat.','L’œuf, lui, il est payé. C’est un ŒUF.'],b:'Être payé',go(){show('gf',1)}},
 6:{ins:'ho',ap:'ho',t:['Mec. Ton téléphone, il date de Mamie. Et Mamie, elle en a un mieux.','Je t’ai appelé 14 fois. T’étais éteint.','Change de téléphone. Je le dis pour toi. Et pour moi.'],b:'En trouver un autre',go:gVoir('ho')},
 7:{ins:'sa',ap:'sa',si:()=>gdDep()>20,t:['L’œuf, il fait de VRAIES vidéos. Longues. Il bouge même pas.','Fais une vraie vidéo. Au pire, on dira que c’est de l’art.'],b:'Tourner une vidéo',go:gVoir('sa')},
 8:{ap:'ho',si:()=>gdDep()>6,t:['50 € pour une vidéo toute FLOUE ! Imagine avec une caméra.','Mec, une caméra. Ma tante a cru que t’étais un fantôme.'],b:'Voir les caméras',go:gVoir('ho')}};
/* ce qui manque pour passer à la suite, affiché à la place des objectifs : [texte, avancée de 0 à 1, où aller] */
const gdObj=()=>({4:['Fais-toi payer sur Goldfish',S.f.gf/monS('gf')*.99,'gf'],5:['Gagne tes premiers euros',S.cash/GEAR.phone.c[0]*.99,'gf'],6:['Change de téléphone',S.cash/GEAR.phone.c[0]*.99,'ho'],7:['Sors une vraie vidéo sur SkipAd',S.mt[0]?.r>=0?.5:0,'sa'],8:['Achète une caméra',S.cash/GEAR.cam.c[0]*.99,'ho']})[S.gd];
/* SkipAd reste tout simple jusqu'à ta deuxième vidéo : trois titres, et c'est tout */
const gSim=()=>S.gd>0&&S.vids<2&&!S.staff.monteur;
const GTAPS=15,GFLOU=240,GPAIE=75,GVID=50;             /* GPAIE : la première paie de Goldfish, pour que le nouveau téléphone arrive vite */

/* ---------- la suite : une nouveauté à la fois ----------
   [clé dans FEAT, appli, phrase d'Enzo, bouton, action] */
const GSUI=[
 ['form','hu','Je sais faire qu’une seule tête. Paye-moi une formation.','Former Enzo',()=>{A.open('hu');if(S.staff.cousin)empSheet('cousin')}],
 ['ra','ra','Tiens, j’ai croisé ça. Quelqu’un dit du mal de toi. Avec des fautes.','Voir'],
 ['ev','ev','Ta mère veut récupérer ta chambre. Pour son vélo. Faut un appart.','Visiter'],
 ['va','va','J’ai trouvé le classement mondial. Le premier, il a pas de bras.','Voir le classement',()=>{R.vtab='c';A.open('va')}],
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

/* ---------- la bulle ---------- */
function gDit(o){R.gu=o;R.guK='';gBulle()}
function gFin(){R.gu=null;gBulle()}
/* elle se cache quand autre chose occupe l'écran, puis revient */
const gLibre=()=>!['lock','bi','perso','setup','oeuf'].includes(R.app)&&!R.live&&!R.gl&&!R.pan&&!R.tf&&!R.pv&&!R.sf?.run&&!canOn()&&!$('modal').innerHTML&&!$('glx');
const gLit=()=>{const m=R.app==='gh'&&R.thread&&S.msgs.find(x=>x.id===R.thread);return!!R.anim||!!m&&m.a==null};
function gBulle(){const g=R.gu,ok=!!g&&gLibre()&&!gLit()&&!R.dl&&!(g.ap&&g.ap===R.app);let e=$('gui');
 if(!ok){if(e?.isConnected&&R.guV){R.guV=0;e.remove();phone.classList.remove('gui');dispatchEvent(new Event('resize'))}return}
 if(!R.guV){R.guV=1;R.guK='';e=document.createElement('div');e.id='gui';e.setAttribute('role','status');phone.append(e);phone.classList.add('gui')}
 const lib=g.ins&&!gOn(g.ins)?'Installer '+P2(g.ins):g.b,K=g.t+lib;
 if(R.guK!==K){R.guK=K;e.innerHTML=`<span class="gqui">${visage(g.qui||'enzo',g.qui?undefined:pick([1,5,6]))}</span><p>${g.t}</p><button class="gux" data-a="gux" aria-label="Fermer">×</button><button class="btn" data-a="gugo">${lib}</button>`;phone.style.setProperty('--gui',e.offsetHeight+'px');dispatchEvent(new Event('resize'))}}
const P2=k=>FK[k]?.[3]||'Humbled';

/* ---------- les téléchargements ---------- */
function gCharge(k){if(gOn(k)||R.dl?.k===k)return;R.dl={k,t:now()};if(R.app==='home')show('home')}
function gCharge2(n){const d=R.dl;if(!d||n-d.t<GDL)return;R.dl=null;S.seen['f'+d.k]=1;R.inst=d.k;chime();save();if(R.app==='home')show('home');R.inst=null}

/* ---------- la batterie ---------- */
/* elle tombe, le téléphone s'éteint, et il faut taper pour le recharger. On n'y perd que du temps */
function panBas(){if(R.pan)return;R.pan={s:'bas',v:9};const e=document.createElement('div');e.id='bat';e.innerHTML=batS(9)+'<b>9 %</b>';phone.append(e);beep(300,.2);
 const h=setInterval(()=>{const p=R.pan;if(!p||p.s!=='bas'){clearInterval(h);return}p.v=Math.max(0,p.v-(p.v>4?2:1));if(p.v>0){beep(240,.12);e.innerHTML=batS(p.v)+`<b>${p.v} %</b>`;return}clearInterval(h);e.remove();panNoir()},R.fast?5:900)}
const batS=v=>`<svg viewBox="0 0 60 30" aria-hidden="true"><rect x="2" y="2" width="50" height="26" rx="7" fill="none" stroke="currentColor" stroke-width="4"/><path d="M56 10v10" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="7" y="7" width="${40*v/100}" height="16" rx="3" fill="${v<20?'#ff5a4d':'#59d08a'}"/></svg>`;
function panNoir(){release();closeS();hideN();R.pan={s:'noir',v:0};let e=$('pan');if(e?.isConnected)e.remove();e=document.createElement('div');e.id='pan';e.innerHTML=`<div class="pab">${batS(0)}</div><b>Plus de batterie</b><button data-pan><span>Recharger</span><small>Tape, tape, tape !</small></button>`;phone.append(e);beep(120,.4)}
function panTape(){const p=R.pan;if(p?.s!=='noir')return;p.v=Math.min(100,p.v+6);const e=$('pan');e.querySelector('.pab').innerHTML=batS(p.v);txt(e.querySelector('b'),p.v+' %');beep(300+p.v*5,.05);vibre?.(1);
 if(p.v>=100){p.s='boot';chime();e.innerHTML=`<div class="pam"><b>${GEAR.phone.t[0]}</b><small>Un téléphone. À peu près.</small><i><u></u></i></div>`;setTimeout(()=>{e.remove();R.pan=null;S.gdT=S.play;if(S.gd===5)gPas(6);else{const g=GPAS[6];R.gn6=(R.gn6||0)+1;gDit({...g,t:g.t[R.gn6%g.t.length],re:1})}},R.fast?5:1900)}}

/* ---------- le moteur ---------- */
function gPas(s){S.gd=s;S.gdT=S.play;R.gx=0;R.gz=0;R.gu=null;phone.dataset.gd=s;gBulle();save();if(R.app==='home'||R.app==='gf'||R.app==='sa')show(R.app)}
function gTick(n){if(!S.gd){if(R.gu)gBulle();if(phone.dataset.gd){delete phone.dataset.gd;phone.classList.remove('flou','sombre')}return}if(phone.dataset.gd!==String(S.gd))phone.dataset.gd=S.gd;gCharge2(n);
 phone.classList.toggle('flou',!S.gear.cam);phone.classList.toggle('sombre',!S.gear.light);
 if(gdDeb())gChap1(n);else gSuite(n);gBulle()}
function gChap1(n){const s=S.gd,g=GPAS[s];
 if(s===1){if(S.taps>=GTAPS)gPas(2);return}
 if(s===2){if(!S.msgs.some(m=>m.k==='gdM'))push({k:'gdM',x:0,o:shuffle([[0,0],[1,0],[2,0]])},1);if(S.msgs.some(m=>m.k==='gdM'&&m.a!=null)&&!R.anim){S.cash+=15;return gPas(3)}}
 if(s===3){if(S.staff.cousin){gPas(4);return gDit({t:'Je poste à ta place, tranquille. Surtout pendant les maths.',b:'Parfait'})}S.cash=Math.max(S.cash,15)}
 if(s===4&&mon('gf'))return gPas(5);
 /* la batterie lâche quand on a presque de quoi acheter le téléphone */
 if(s===5){if(!R.pan&&gdDep()>25&&(S.cash>=GEAR.phone.c[0]*.7||gdDep()>100)&&gLibre()&&['gf','home'].includes(R.app))panBas();return}
 if(s===6){if(S.gear.phone)return gPas(7);if(!R.pan&&!R.gu&&gdDep()>150&&gLibre()&&['gf','home'].includes(R.app))return panBas()}
 if(s===7&&S.vids){S.cash+=GVID;return gPas(8)}
 if(s===8&&(S.gear.cam||gdDep()>GFLOU)){S.gdN=S.play+GDA;gPas(GDF);return gDit({t:'Un vrai téléphone, une vraie équipe. Il reste juste l’œuf.',b:'On y va'})}
 if(!g||g.si&&!g.si()||R.gu||R.pan)return;
 /* fermé sans agir : il revient un peu plus tard, avec une autre phrase */
 if(S.play<(R.gx||0))return;const i=R.gz||0;R.gz=i+1;gDit({...g,t:g.t[i%g.t.length],re:1})}
/* la bonne nouveauté au bon moment : jamais deux à la suite, et pas avant d'avoir ouvert la dernière appli */
function gSuite(n){if(R.gu||R.dl||S.play<S.gdN||S.crisis||!gLibre()||gLit())return;
 if(S.play<S.gdN+180&&DL.some(k=>S.seen['f'+k]&&!S.seen['o'+k]))return;
 const f=GSUI.find(x=>!on(x[0])),pret=f&&S.peak>=FK[f[0]][1],c=GCON.find(x=>!S.seen['g'+x[0]]&&enzLa()&&x[1]());
 if(c&&(!pret||!R.gc)){R.gc=1;S.seen['g'+c[0]]=1;S.gdN=S.play+GDA;return gDit({t:c[2],b:c[3],go:c[4]})}
 if(!pret)return;R.gc=0;const[k,ap,t,b,go]=f,app=DL.includes(k);S.gdN=S.play+(app?GDP:GDA);
 if(!t||!enzLa()){S.seen['f'+k]=1;chime();if(R.app==='home')show('home');return notify(FK[k][2],app?FK[k][3]+' est installé':'Nouveau : '+FK[k][3],FK[k][4],FK[k][2])}
 if(k==='ra')feed('kev.du.73','@{n} il fait des vidéo nul. Je les ai toute regardé.',{rp:[['pas.connu','toutes ?'],['kev.du.73','oui.']]});
 if(!app)S.seen['f'+k]=1;gDit({t,b,go:go||gVoir(ap),ins:app?k:'',ap:app?ap:''})}
/* Enzo s'en va monter Banane Studio : il dit au revoir, et le guide s'arrête avec lui */
const GADI={part:'Je monte Banane Studio, avec Lolo. Je t’ai tout montré. Le reste, c’est toi.',aide:'Banane Studio, c’est PARTI ! Merci chef. T’as plus besoin de moi pour guider.',vire:'Pas grave, j’ai mieux : Banane Studio, avec Lolo. Débrouille-toi sans guide.'};
function gAdieu(w){R.dl=null;gDit({t:GADI[w]||GADI.part,b:w==='vire'?'Bon vent':'Force à vous deux'})}
Object.assign(A,{
 gux(){if(R.gu?.re)R.gx=S.play+45;gFin()},
 /* « Installer » : on passe sur l'accueil, l'icône se remplit, puis garde une pastille bleue tant qu'on ne l'a pas ouverte */
 gugo(){const g=R.gu;if(!g)return;if(g.ins&&!gOn(g.ins)){if(g.re)R.gx=S.play+45;R.gu=null;if(g.ins==='va')R.vtab='c';beep(620,.06);show('home',1);gBulle();return gCharge(g.ins)}if(g.re)R.gx=S.play+45;R.gu=null;gBulle();beep(620,.06);g.go?.()},
 /* le tout premier écran : le n° 1 mondial est un œuf */
 mieux(){chime();show('perso',1)}});
phone.addEventListener('pointerdown',e=>{if(e.target.closest('[data-pan]'))panTape()});
/* le choix de la langue viendra ici, avant l'œuf. Tant qu'il n'y a que le français, il ne s'affiche rien :
   le jour où on en ajoute une, il suffira de compléter cette liste et de dessiner l'écran V.langue */
const LANGUES=['fr'];
/* une vidéo du fil, comme les autres : sauf que c'est un œuf */
V.oeuf={bar:'#fff',s:'--b:#7a4d00;--i:#fff',h:()=>`<section class="screen gf oeu"><div class="oef">${portrait(figure('oeuf'),'none','-60 -160 720 1080')}</div>
 <div class="rail"><svg viewBox="0 0 32 32"><path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z" fill="#ff4f3d"/></svg>trop<svg viewBox="0 0 32 32"><path d="M3 5h26v18H15l-8 7v-7H3z" fill="#fff"/></svg>plein<svg viewBox="0 0 32 32"><path d="M18 5v7C6 12 3 20 3 28c4-7 8-8 15-8v7l11-11z" fill="#fff"/></svg>Partage</div>
 <div class="low"><div class="qui"><b>@un.oeuf</b><em class="oec"><svg viewBox="0 0 40 28" aria-hidden="true"><path d="M3 26 0 5l10 8L20 0l10 13 10-8-3 21z" fill="#ffd23e"/></svg>N° 1 mondial</em></div><p>…</p><p class="oes">♪ Son original : le silence</p><div class="oep"><i></i></div><button class="btn big" data-a="mieux">Je peux faire mieux</button></div></section>`};
