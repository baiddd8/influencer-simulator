/* ========== LE RETOUR : ce qui n'existe qu'après une pause ==========
   Les écarts entre la partie 2, 3, 4… passent par selon(), dans versions.js.
   S.ret : l = trois créateurs qui doutent, n = combien sont convaincus. Une vidéo à toi en convainc un. */
const RETP=()=>[2,10,15].filter(i=>CR[i]);
const retOn=()=>S.ret&&S.ret.n<S.ret.l.length;
const RETD=()=>selon({2:['« ILS REVIENNENT TOUS. PUIS ILS REPARTENT. »','« réveillez-moi quand c’est sûr »','« J’ai parié une fourchette que tu tiens trois jours. »'],3:['« ENCORE ? J’AI DÉJÀ RANGÉ LES CONFETTIS ! »','« deuxième sieste interrompue »','« J’ai perdu ma fourchette la dernière fois. Je parie la cuillère. »'],4:['« JE NE FÊTE PLUS. JE TAMPONNE UNE CARTE DE FIDÉLITÉ. »','« je dors les yeux ouverts, au cas où »','« Je n’ai plus de couverts. »']});
const RETOUI=['OK. LÀ, J’Y CROIS. LES BEAUX GOSSES SONT DE RETOUR !','bon. j’ai ouvert un œil. bienvenue','J’ai perdu ma fourchette. Content de te revoir.'];
/* à appeler quand une vidéo à toi sort */
function retVideo(){if(!retOn())return;const r=S.ret,i=r.l[r.n],t=RETOUI[RETP().indexOf(i)]||RETOUI[0];r.n++;S.rel[i]=(S.rel[i]||0)+1;feed(i,t);
 if(r.n<r.l.length)return notify('ra',CR[i].n+' y croit','Encore '+(r.l.length-r.n)+' à convaincre.');
 spread(Math.max(200,fans()*.2));S.buffs.push({p:'*',m:2,e:now()+3e5});chime();notify('ra','Tout le monde y croit','+20 % d’abonnés, puis ×2 pendant 5 minutes.')}
/* la petite carte sur SkipAd */
const retC=()=>!retOn()?'':`<div class="retc"><div class="retv">${S.ret.l.map((i,j)=>`<span class="${j<S.ret.n?'ok':''}">${face(i)}</span>`).join('')}</div><p><b>${S.ret.l.length-S.ret.n>1?S.ret.l.length-S.ret.n+' créateurs doutent':'Un créateur doute encore'}</b>${RETD()[RETP().indexOf(S.ret.l[S.ret.n])]||RETD()[0]}<small>Sors une vidéo pour ${S.ret.l.length-S.ret.n>1?'en convaincre un':'le convaincre'}.</small></p></div>`;

/* ---------- l'écran pour recommencer : des icônes, un mot chacune, et le bonus ---------- */
const TEN_='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 8L6 18l7 12 6-4v26h22V26l6 4 7-12L40 8c-3 7-17 7-20 0z" fill="#a3a7b0" stroke="#17181b" stroke-width="3" stroke-linejoin="round"/></svg>';
const pauL=(t,c,l)=>`<div class="paul ${c}"><b>${t}</b><div>${l.map(([i,n])=>`<span><i>${i}</i>${n}</span>`).join('')}</div></div>`;
const pauH=()=>`<div class="big pau">${biGris(3)}</div><h2>Tu fais une pause ?</h2>${pauL('Tu perds','moins',[[pic('ab'),'Abonnés'],[pic('ar'),'Argent'],[icon('hu'),'Équipe'],[icon('ev'),'Logement'],[icon('pj'),'Projets']])}${pauL('Tu gardes','plus',[[moi(6),'Toi'],[pic('am'),'Amis'],[TEN_,'Tenues'],[icon('va'),'Bilan']])}<div class="top10"><b>+${(S.com+comGain())*10} %</b><span>sur tous tes gains, pour toujours</span></div><button class="btn big" data-a="leave3">Repartir de zéro</button><button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">J’ai changé d’avis</button>`;

/* ---------- les histoires du retour ---------- */
/* Dès la deuxième partie, quoi qu'il se soit passé, Enzo n'est plus dans l'équipe : il a sa chaîne avec Lolo, et il t'écrit pour te le dire.
   Le ton dépend de la fin de la première partie : 2 = en bons termes (réconciliés, ou lancé grâce à toi), 1 = parti fâché, 0 = il était resté */
const retE=()=>{const z=S.rec?.enz||{};return z.st>=6||z.st&&z.way==='aide'?2:z.st?1:0};
const enzSuite=(b,z={})=>{b.staff.cousin=0;b.tr.cousin=0;b.enz={...b.enz,st:6,way:z.way||'part',b:Math.max(2e5,+z.b||0),kept:0};b.cf[13]=b.enz.b;b.seen.egra=1};
const RH=(k,n,c,x,o,say,cond,f,o2)=>{QM(k,n,c,x,o,say,f,o2);STORY[k]=[1,()=>S.comN>0&&!S.lt[k]&&cond()]};
const EZ={av:'cousin'};
RH('rtA','Enzo','#2fa7c4',['YO T’ES REVENU !!! Bon, je peux plus bosser pour toi : on a une nouvelle aventure, Lolo et moi. Des bureaux. Un distributeur. Tout ça grâce à toi.'],
 [['Lui dire que tu es fier',0,5,0,'Il a imprimé ton message. Lolo l’a encadré. À l’envers.'],['Demander une réduction famille',0,1,15,'Il t’a fait −5 %. Sur rien. C’est l’intention.'],['Proposer une vidéo ensemble',0,2,20,'Lolo a déjà 74 idées. Toutes avec une banane.']],
 [['Je suis fier de toi, Enzo. Vraiment.','ARRÊTE. Lolo pleure. Moi j’ai un truc dans l’œil.'],['Des bureaux ? Et ma réduction famille ?','On t’a mis un tabouret à ton nom.'],['On tourne un truc ensemble, un jour ?','UN JOUR ? On est en bas de chez toi.']],()=>partie()===2&&S.peak>=60&&retE()===2,undefined,EZ);
RH('rtB','Enzo','#2fa7c4',['Tiens. Un revenant. Moi j’ai commencé une nouvelle aventure, avec Lolo. On a des bureaux. Et une plante. Elle est vivante, elle. Voilà. C’était pour info.'],
 [['T’excuser pour la dernière fois',0,6,0,'Il a fait une capture d’écran. Il l’a imprimée.'],['Lui souhaiter bonne chance',0,3,10,'Il a répondu avec un pouce. Un vrai. En photo.'],['Demander qui arrose la plante',0,1,20,'C’est Lolo. Elle est en plastique.']],
 [['Désolé pour la dernière fois. T’avais raison.','…Dis-le encore, Lolo filme. Bon. On est quittes.'],['Bonne chance à vous deux','Merci. On n’en a pas besoin. Mais merci.'],['Qui arrose la plante ?','C’est confidentiel.']],()=>partie()===2&&S.peak>=60&&retE()===1,undefined,EZ);
RH('rtC','Enzo','#2fa7c4',['Hé !! Pendant ta pause, je me suis un peu ennuyé. Du coup j’ai commencé une nouvelle aventure avec Lolo : Banane Studio. On filme une banane. Elle a déjà un agent. Tu m’en veux pas ?'],
 [['L’encourager',0,5,0,'Il a posté ton message. La banane a liké.'],['Faire semblant de pleurer',0,2,15,'Il t’a envoyé un mouchoir. Par la poste. Lolo s’en était déjà servi.'],['Demander à parler à la banane',0,1,25,'Elle te rappellera.']],
 [['Fonce, champion. Tu vas tout casser.','ON A DÉJÀ CASSÉ LA CAMÉRA'],['Et moi, je fais quoi sans toi ?','Embauche un stagiaire. C’est comme moi, mais ça dit « bonjour ».'],['Passe-moi la banane','Elle est en réunion.']],()=>partie()===2&&S.peak>=60&&retE()===0,undefined,EZ);
/* parties 3 et suivantes : Banane Studio a sa propre vie, et elle avance d'une partie à l'autre */
RH('rtD','Enzo','#2fa7c4',['Encore toi ! Nous on a grandi : Banane Studio a 14 employés. Lolo a un bureau avec une porte. La banane a pris sa retraite, on a embauché une mangue. Ça va, toi ?'],
 [['Le féliciter',0,4,0,'Il a envoyé ton message à toute l’équipe. La mangue a applaudi.'],['Demander un stage',0,2,25,'Ton entretien est jeudi. Avec Lolo. Il a préparé une question.'],['Pleurer la banane',0,3,10,'Minute de silence en direct. 4 millions de vues.']],
 [['14 employés ? Bravo, patron.','PATRON. Il m’a appelé PATRON. Lolo, note.'],['Vous prenez des stagiaires ?','C’est pas payé. C’est pour la visibilité.'],['Je peux dire au revoir à la banane ?','Elle est dans un gâteau. Elle est heureuse.']],()=>partie()===3&&S.peak>=60,undefined,EZ);
RH('rtF','Enzo','#2fa7c4',['Tu reviens tellement souvent qu’on a mis une plaque « place réservée » sur le parking. Lolo est ministre des Fruits. C’est un vrai titre. Il l’a imprimé.'],
 [['Demander une médaille',0,1,25,'Elle est en chocolat. Tu l’as mangée pendant la cérémonie.'],['Lui dire qu’il te manque',0,5,0,'Il a répondu « nous aussi ». Puis « supprime ce message ».'],['Inaugurer la place de parking',0,3,15,'Ruban, ciseaux, discours. Tu n’as pas de voiture.']],
 [['Et moi, j’ai droit à une médaille ?','Lolo réfléchit. Il a mis son écharpe.'],['Vous me manquez, tous les deux','…Nous aussi. Supprime ce message.'],['J’arrive pour la place de parking','PRENDS DES CISEAUX']],()=>partie()>=4&&S.peak>=60,undefined,EZ);
RH('rtL','lune.sombre','#3b3f8f',['94 jours. J’ai compté. J’ai relu tes vieilles vidéos, même celle du lit. Tu vas bien, en vrai ?'],
 [['Dire la vérité',0,7,10,'Elle a répondu en trois lignes. Tu les as relues quatre fois.'],['Faire une blague',0,2,20,'Elle a ri. Puis elle a demandé encore.'],['Envoyer un cœur à tout le monde',0,-3,40,'C’était un message groupé. Elle l’a vu.']],
 [['Pas toujours. Mais ça va mieux, là. Merci d’avoir compté.','Ok. Alors prends ton temps. On est là.'],['Je vais bien, j’ai juste changé de pull 47 fois','Haha. Et en vrai ?'],['❤️','…C’est le même cœur que tout le monde, ça.']],()=>S.peak>=2500);
RH('rtP','Baby Piscine','#ff5fa2',['SPOTTED. Un pull gris, au supermarché, rayon pâtes. À 23 h. C’ÉTAIT TOI PENDANT TA PAUSE. Je publie ?'],
 [['Publie, j’assume',0,4,30,'Le pull gris est en rupture de stock partout en France.'],['Combien pour l’oublier ?',-40,-3,0,'Il a oublié. Il a aussi oublié où il a mis la photo.'],['Ce n’était pas moi',0,-5,20,'Il a zoomé. On lit ton prénom sur le pull.']],
 [['Publie. J’avais faim, et alors ?','T’ES UNE LÉGENDE. DES COQUILLETTES EN PLUS. 💦'],['Combien pour que tu oublies ?','Oublier quoi ? Tu vois, ça marche déjà. 💦'],['C’était pas moi','T’AS SIGNÉ TON PULL. 💦']],()=>S.peak>=2e4,undefined,{cr:1});
RH('rtI','L’inspecteur','#4b5563',['Bonjour. On me dit que vous rouvrez un restaurant. J’ai gardé mes gants de la dernière fois. Et le thermomètre.'],
 [['L’inviter à visiter',0,4,0,'Il a tout noté. Il a même souri. Il l’a noté aussi. Ta première crise arrivera plus tard.'],['Lui offrir un burger',0,-4,0,'Il l’a mis dans un sachet. Avec une étiquette.'],['Ne pas répondre',0,0,0,'Il a mis « vu ». Puis il a mis une cravate.']],
 [['Venez quand vous voulez. Tout est ouvert.','Personne ne m’a jamais dit ça. Je suis ému. Je mesure.'],['Un petit burger, inspecteur ?','Ceci est une pièce à conviction.'],['']],()=>S.pj.i===1&&S.pj.s>=1&&S.rec?.pj?.i>=2,m=>{if(m.o[m.s][0]===0)S.pr.ic=1});
