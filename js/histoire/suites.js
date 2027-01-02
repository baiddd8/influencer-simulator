/* ========== LES SUITES : ce que tes choix d'avant changent ==========
   Camille sur quatre parties, et ce que deviennent ceux qui t'ont déjà raconté leur histoire. Tout lit la mémoire (memoire.js). */
const SU=(k,n,c,x,o,say,cond,f,o2)=>{QM(k,n,c,x,o,say,f,o2);STORY[k]=[1,()=>!S.lt[k]&&!dejaVu(k)&&cond()]};
const KM={av:'photo'},KC='#d9486e';
/* ---------- Camille, partie 1 : l'ambiance est glaciale ---------- */
SU('km1','Camille',KC,['J’ai trié les photos. Sur 43, tu fermes les yeux sur 41. Comme quand je te parlais.'],
 [['T’excuser pour de vrai',0,7,0,'Elle a baissé son appareil. Elle a dit « noté ». Avec Camille, c’est énorme.'],['Demander une retouche',0,-2,18,'Elle t’a ouvert les yeux au montage. Trop. Tu fais peur.'],['Mettre fin au contrat',0,-9,25,'Elle a rendu son badge. Elle a gardé les 43 photos.']],
 [['Tu as raison. Je n’écoutais pas. Je suis désolé.','…Tiens-toi droit. On la refait.'],['Tu peux m’ouvrir les yeux au montage ?','Personne n’a jamais réussi.'],['Je crois qu’on devrait arrêter là, Camille','Encore ? Bon. Cette fois, je garde le chargeur.']],()=>S.staff.photo&&S.peak>=9e3,m=>{if(m.o[m.s][0]===2)camPart('message')},KM);
SU('km2','Camille',KC,['Question de boulot. Je peux garder une photo de nous deux ? C’est pour un truc à moi. Pas pour pleurer. Enfin, pas que.'],
 [['Lui donner la photo',0,6,0,'Elle l’a rangée dans une boîte marquée « impôts ». Personne n’ouvre jamais les impôts.'],['Demander quel truc',0,1,14,'Elle a parlé de lumière pendant une heure. Tu as compris « lumière ».'],['Lui vendre la photo',30,-5,0,'Elle a payé en pièces de 5 centimes. Une par une.']],
 [['Garde-la. Tu l’as mieux réussie que moi, cette histoire.','Arrête, tu vas fermer les yeux.'],['C’est quoi, ton truc ?','Une expo. Peut-être. Un jour. Tais-toi.'],['Vingt euros et elle est à toi','Tu n’as VRAIMENT pas changé.']],()=>S.staff.photo&&S.peak>=1.2e5&&vuQ('km1'),undefined,KM);
/* elle s'en va, et la mémoire le garde pour toutes les parties */
function camPart(w){if(!S.staff.photo)return;S.staff.photo=0;S.tr.photo=0;S.ts.photo=0;delete S.trs.photo;retient('renvoi_photo',w);notify('hu','Camille est partie','Elle ne reviendra pas. Elle l’a écrit. En gras.')}
/* ---------- partie 2 ---------- */
SU('km3','Camille',KC,['Re. J’expose nos vieilles photos dans un bar. Titre : « Il va liker ». Tu passes ? Et je cherche du boulot, au fait. Du vrai.'],
 [['Venir au vernissage',0,6,12,'Tu as serré 40 mains devant ta propre photo de dos. Camille t’attend dans Humbled.'],['Lui proposer du travail',0,3,0,'Elle t’attend dans Humbled. Elle a déjà choisi sa chaise.'],['Demander un pourcentage',35,-4,0,'Tu touches 4 % sur ta propre tête. Camille t’attend quand même dans Humbled.']],
 [['J’arrive. Je mets une chemise ?','Mets celle de la photo 12. Pour la blague.'],['Reviens bosser avec moi','Même salaire, mais plus de respect. Et une lampe.'],['Je touche combien sur les ventes ?','4 %. Et un verre d’eau.']],()=>partie()===2&&!camViree()&&!S.staff.photo&&S.peak>=6e3,undefined,KM);
SU('km4','Camille',KC,['Salut. Je bosse pour Baby Piscine maintenant. Il m’a donné un téléobjectif ÉNORME. Lève la tête. Voilà. Merci.'],
 [['Faire coucou à l’objectif',0,3,22,'La photo est très belle. Tu es très petit dessus.'],['T’excuser pour le renvoi',0,7,0,'Elle a baissé le téléobjectif. Trois secondes. C’est son record.'],['Fermer les rideaux',0,-2,8,'La photo des rideaux a fait la une.']],
 [['👋 C’est mon bon profil ?','Tu n’en as pas. Mais c’est touchant.'],['Je n’aurais pas dû te virer comme ça','…Un peu à gauche. La lumière est meilleure pour les excuses.'],['Je ferme les rideaux !','Ils sont transparents.']],()=>partie()===2&&camViree()&&S.peak>=6e3,undefined,KM);
/* ---------- partie 3 : elle est célèbre ---------- */
SU('km5','Camille',KC,['Le musée m’a prise. Trois salles. Tu es dans la première, à côté des toilettes. C’est la salle la plus visitée. Tu viens au vernissage ?'],
 [['Venir, et se taire',0,8,0,'Tu n’as rien dit pendant deux heures. Elle t’a remercié deux fois.'],['Venir, et filmer',0,-1,38,'Le musée a demandé de couper le flash. Et toi.'],['Demander à changer de salle',0,1,12,'Tu es maintenant dans l’ascenseur. Tu montes, tu descends. C’est plus vivant.']],
 [['Je viens. Je ne dirai rien. Promis.','Alors c’est vraiment un événement.'],['J’arrive avec trois caméras !','Avec zéro. Tu arrives avec zéro caméra.'],['À côté des toilettes ? Vraiment ?','C’est la meilleure lumière du bâtiment.']],()=>partie()===3&&camAmie()&&S.peak>=1e4,undefined,KM);
SU('km6','Camille',KC,['Bonjour. C’est le musée. L’œuvre « Mon ex, flou » vous représente. Trois mètres sur deux. Nous avons besoin d’une signature. — Camille (oui, c’est moi)'],
 [['Signer',0,4,18,'Les enfants pointent du doigt. Ils disent « le flou ». C’est toi, le flou.'],['Demander à être net',0,-1,10,'Elle a répondu : « Moi aussi, j’aurais aimé ».'],['Racheter le tableau',-60,2,0,'Il ne rentre pas dans l’ascenseur. Il vit dans le hall. Le gardien lui parle.']],
 [['Je signe. C’est mérité.','C’est la chose la plus nette que tu aies faite.'],['On peut me rendre net ?','On a essayé pendant deux ans.'],['Je l’achète','Il coûte cher. Tu coûtais cher aussi.']],()=>partie()===3&&!camAmie()&&S.peak>=1e4,undefined,KM);
/* ---------- partie 4 : le mariage ---------- */
SU('km7','Camille',KC,['Je me marie samedi. Avec quelqu’un qui garde les yeux ouverts. Il me manque un photographe. Ne ris pas. Je te le demande sérieusement.'],
 [['Dire oui',0,9,0,'Tu as pris 43 photos. Elle a les yeux fermés sur 41. Vous avez ri comme avant.'],['Dire oui, mais en direct',0,-6,45,'2 millions de personnes ont jeté du riz sur leur écran.'],['Envoyer un stagiaire',0,-2,10,'Il a cadré le gâteau. Seulement le gâteau. Il est magnifique.']],
 [['Je serai là. Sans filtre.','Un peu à gauche. Oui. Là. Merci d’être venu.'],['On le passe en live ?','Je savais que j’aurais dû demander à Baby Piscine.'],['Je t’envoie mon meilleur élément','C’est un stagiaire, c’est ça ?']],()=>partie()>=4&&S.peak>=2e4,undefined,KM);

/* ---------- ceux dont l'histoire est déjà racontée ---------- */
/* lune.sombre : amie d'enfance d'Internet, ou élève déçue si tu lui as vendu ta formation */
SU('rtLu','lune.sombre','#3b3f8f',['Ma chaîne d’étoiles marche bien ! J’ai une fusée. En carton. Un monsieur de la vraie agence spatiale a dit « jolie ». Je t’en garde une place ?','J’ai fini de rembourser ta formation. Leçon 1 : « souris ». Leçon 2 : « souris plus ». Je l’ai transformée en vidéo gratuite. Elle marche très bien.'],
 [['Dire que tu es fier d’elle',0,6,0,'Elle a envoyé un cœur. Un vrai, choisi. Pas un groupé.'],['Partager sa chaîne',0,4,20,'Elle a gagné 9 000 abonnés. Dont une baleine, mais c’est un pseudo.'],['Demander à être dans la vidéo',0,-3,26,'Tu as parlé onze minutes. Les étoiles ont attendu.']],
 [['Je suis fier de toi, Inès. Vraiment.','Tu te souviens de mon prénom.'],['J’en parle à tout le monde ce soir','Prépare-les. On parle de trous noirs.'],['Je peux être dans ta prochaine vidéo ?','…On te mettra à la place de Pluton.']],()=>dejaVu('lu3')&&S.peak>=3e4,undefined,{img:LUNE});
XS.rtLu=()=>jamaisOuv('lu3',v=>v===2)?1:0;
/* Brigitte : au bord de la mer, ou toujours en dessous */
SU('rtBr','Brigitte_Vérité','#7a5a8c',['Monsieur. Le silence, en dessous de chez vous, était insupportable. J’ai failli me plaindre. Il n’y avait personne à qui me plaindre. Bon retour.','Bon retour, voisin. On capte très mal, au bord de la mer. J’ai donc loué un bateau. Pour vos vidéos. Ne le dites à personne.'],
 [['Taper deux coups au sol',0,6,0,'Quelqu’un a répondu. Tu n’as pas cherché à comprendre.'],['Lui dédier la prochaine vidéo',0,3,20,'Elle a mis 11 sur 20. Elle a écrit « en progrès ».'],['Dire que c’est elle qui t’a manqué',0,5,8,'Elle a corrigé une faute dans ta phrase. Il n’y en avait pas.']],
 [['Toc toc.','Toc toc. …Il est 23 h, monsieur.'],['La prochaine est pour vous, Brigitte','Alors soignez le cadrage.'],['Vous m’avez manqué, vous savez','C’est bien écrit. C’est suspect.']],()=>dejaVu('bg2')&&S.peak>=1.5e4,undefined,{img:BRIG});
XS.rtBr=()=>dejaVu('bg4')?1:0;
/* Mamie : elle écrit en majuscules, et maintenant elle a une chaîne */
SU('rtMa','Mamie','#4f8f6a',['MON PETIT. J’AI {mam} ABONNÉS. ILS VEULENT MA RECETTE DE SOUPE. C’EST DE L’EAU. JE LEUR DIS ?'],
 [['Dire la vérité',0,5,0,'« C’est de l’eau. » 6 millions de vues. Une marque d’eau a écrit.'],['Garder le mystère',0,1,24,'Des chefs étoilés ont essayé. Ils ont tous mis du sel. Raté.'],['Lui demander un coup de pouce',0,-2,30,'Elle a dit ton prénom en direct. Puis celui de ton cousin. Puis celui du chien.']],
 [['Dis-leur la vérité, Mamie','D’ACCORD. MAIS JE GARDE LE NAVET POUR MOI.'],['Ne dis RIEN. C’est ton secret.','MÊME À TA MÈRE ?'],['Tu peux parler de moi, dans ta vidéo ?','TU ES LEQUEL, DÉJÀ ? JE PLAISANTE. MANGE.']],()=>partie()>=2&&mamieChaine()&&S.peak>=4e3,undefined,{img:()=>visage('mamie')});
A.mamie=()=>sheet(`<div class="big-e"><span class="ava">${visage('mamie')}</span><div><h2 style="font-size:24px">Mamie, sauf le jeudi</h2><p>${mamieAge()} ans, ${fmt(mamieF())} abonnés. Le jeudi, il y a belote.</p></div></div><h3>Ses dernières vidéos</h3>${['JE TROUVE LE MICRO','LA SOUPE (C’EST DE L’EAU)','JE NOTE LES VIDÉOS DE MON PETIT-FILS'].map((t,i)=>`<div class="stat"><span>${t}</span><b>${fmt(mamieF()*[.8,2.1,.5][i])} vues</b></div>`).join('')}<button class="btn big" data-a="shut">Je l’appelle ce soir</button>`);
/* la fête de Mamie, quand elle a déjà sa chaîne : même groupe, autre conversation */
MK.mmA.x.push(G('S:Maman t’a rajouté au groupe','M:Mes amours ! Samedi, Mamie a {age} ans ! 🎂','m:JE SUIS EN DIRECT. DITES BONJOUR AUX {mam}.','E:MAMIE JE SUIS EN PYJAMA','m:ILS ONT MIS DES CŒURS','E:et le quad ?','m:J’AI DEUX OFFRES DE MARQUES DE QUAD','M:Mon chéri, tu as une idée ? Vite, elle filme.'));
XS.mmA=()=>mamieChaine()?1:0;
{const e=QST.mam.st.find(x=>x.msg==='mmB');e.if=()=>!mamieChaine()}
/* une quête déjà vécue : le groupe s'en souvient aussi */
const BIS=['S:Encore ? Encore.','S:Édition {ed}. Tout le monde a signé une décharge.','S:Comme l’an dernier, mais avec un extincteur.'];
const bisT=(k,x)=>{const n=toursAvant().filter(t=>t.c?.[k]!=null).length;return n&&GRP[k]&&k!=='mmA'?G(BIS[(n+k.length)%BIS.length].replace('{ed}',n+1))+'<br>'+x:x};
/* ---------- Maman s'occupe de tes mails : son message ouvre les sponsors, à 20 000 abonnés ---------- */
SU('msI','Maman','#c2477f',['Coucou mon chéri. Ta chambre est bien calme. J’y mets le linge, et je parle un peu à ton lit.|Dis, je sais que tu ne lis jamais tes mails. Ce n’est pas grave, tu as tellement de travail.|Mais maintenant, des gens appellent À LA MAISON pour te parler. Je crois qu’ils veulent vendre des trucs.|Si tu veux, je lis tout pour toi. Je t’envoie juste l’important, et tu me dis oui ou non.','Mon chéri, je t’écris depuis la cuisine, pour ne pas te déranger. Je t’entends parler à ton téléphone à travers la porte.|Dis, je sais que tu ne lis jamais tes mails. Ce n’est pas grave, tu as tellement de travail.|Mais maintenant, des gens appellent À LA MAISON pour te parler. Je crois qu’ils veulent vendre des trucs.|Je note tout dans un cahier, et je te garde les meilleurs. Et sors de ta chambre, il y a du gratin.'],
 [['Dire oui',0,3,0,'Maman a acheté un cahier. Elle a écrit « Travail » dessus, avec un cœur.'],['Jurer que tu lis tes mails',0,0,0,'Tu avais 4 812 mails non lus. Maman a commencé par les plus tristes.'],['Lui dire de se reposer',0,5,0,'Elle s’est reposée onze minutes.']],
 [['Oh oui maman, tu me sauves','Tu vois ! Je mets mes lunettes et je m’en occupe. Et mange quelque chose de vert.'],['Mais si, je lis mes mails !','Mon cœur. Je t’ai écrit en mars. Tu m’as répondu « stop pub ». Allez, je m’en occupe.'],['Repose-toi, je vais me débrouiller','Ça me fait plaisir, tu sais. Comme ça, je t’appelle pour quelque chose. Je m’en occupe.']],
 ()=>S.peak>=SPMIN&&!S.staff.agent,()=>{S.seen.msI=1});
