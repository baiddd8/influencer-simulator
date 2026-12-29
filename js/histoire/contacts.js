/* ========== MOINS DE CONTACTS, PLUS DE VIE ========== */
/* les passants disparaissent ; toutes les marques passent par Agent Genhar */
for(const k of['pote','vois','tro0','ex','bot','prof','plag','tatt']){const i=MSG.findIndex(m=>m.k===k);if(i>=0)MSG.splice(i,1);delete MK[k]}
MK.fan1.t=[0,5];
const VICO='Agent Genhar',vKeys=new Set(Object.keys(MK).filter(k=>(MK[k].ad||MK[k].ct)&&!/^ca[AB]$/.test(k)).concat(['refu','mair','jour','tele','impo','mini','cire'].filter(k=>MK[k])));
const vPre=m=>{const l=maVi(m)?OUVV:OUVM;return l[hsh(m)%l.length]};
const fwd=(m,t,p)=>`<small class="fwd">${MK[m.k].n}${MK[m.k].ty?' · '+MK[m.k].ty:''}</small> ${t}`;
const vAv=()=>`<span class="av" style="overflow:hidden">${mug('agent')}</span>`;
/* visages des deux abonnées qui comptent */
const bust=(b,o)=>`<svg viewBox="104 104 152 152" style="background:${b}" aria-hidden="true">${person(o)}</svg>`;
const LUNE=()=>bust('#c9cdf0',{h:'#3b3f8f',hr:'#22304f',sk:'#f2d0b8',m:'smile',hat:'<path d="M220 128a17 17 0 1 0 15 25 14 14 0 0 1-15-25z" fill="#ffd23e"/><path d="M122 200c-6 30-4 60 2 84M238 200c6 30 4 60-2 84" stroke="#22304f" stroke-width="18" stroke-linecap="round" fill="none"/>'});
const BRIG=()=>bust('#e4d8ea',{h:'#7a5a8c',hr:'#b9bcc4',sk:'#f0c6a8',m:'duck',hat:'<circle cx="180" cy="112" r="20" fill="#b9bcc4"/><g fill="none" stroke="#7a1f2b" stroke-width="5"><circle cx="158" cy="186" r="17"/><circle cx="202" cy="186" r="17"/><path d="M175 186h10"/></g>'});
MK.fan1.img=LUNE;MK.hate.img=BRIG;
/* ---------- amitié avec les créateurs ---------- */
Object.assign(EXT,{f:['pos','Amitié +'],e:['neg','Amitié −']});
const ami=i=>(S.am[i]||0)>=2;
/* une discussion = [texte de départ (vide : c'est toi qui écris), trois choix]
   un choix = [bouton, ton message, sa réponse, argent, karma, abonnés %/s, ce qui se passe, effets] */
const DISC=(k,x,o,f)=>[k,Array.isArray(x)?x:[x],o.map(q=>[q[0],q[3],q[4],q[5],q[6],undefined,q[7]||'']),o.map(q=>[q[1],q[2]]),f];
const AP=(i,l)=>l.forEach((c,j)=>{const[k,x,o,say]=DISC('ap'+i+'n'+j,c[0],c[1]);PS(k,i,x,o,say,(m,g)=>{const fl=o[g][6];m.fx=m.fx.replace('Amitié +','+ amitié').replace('Amitié −','− amitié');if(fl.includes('f'))S.am[i]=(S.am[i]||0)+1;if(fl.includes('e'))S.am[i]=Math.max(0,(S.am[i]||0)-1);if(S.am[i]===2&&fl.includes('f'))m.fx+=' · '+CR[i].n+' est maintenant ton ami : il accepte presque toujours, et vos vidéos rapportent 20 % de plus'})});
AP(0,[
 ['J’AI REGARDÉ NOTRE VIDÉO. ON EST TRÈS BIEN. PAR CONTRE IL Y A DES GENS QUI ÉCRIVENT EN DESSOUS. ILS SONT CHEZ TOI ?',[
  ['Lui expliquer les commentaires','Non Papy, ils sont chez eux. Ils t’adorent !','CHEZ EUX ? ALORS JE LEUR RÉPONDS PAR COURRIER.',0,3,0,'Il a acheté 400 timbres. Onze personnes ont reçu une lettre.','f'],
  ['Le laisser répondre à tout le monde','Réponds-leur, ils attendent !','BONJOUR MONSIEUR XX_DARK_XX. MANGEZ DES LÉGUMES.',0,0,26,'Ses réponses ont fait plus de vues que la vidéo.'],
  ['Lui dire que oui, ils sont chez moi','Oui. Ils sont 40 000. Dans la cuisine.','JE METS DE L’EAU À CHAUFFER.',0,-3,14,'Il est arrivé avec 12 paquets de pâtes. Il était inquiet.','e']]],
 ['',[
  ['Demander comment il a commencé','Au fait, pourquoi les vieux jeux ?','C’ÉTAIT LA CONSOLE DE MON PETIT-FILS. IL A GRANDI. PAS LA CONSOLE.',0,3,0,'Vous avez parlé une heure. Il n’a crié que quarante minutes.','f'],
  ['Lui envoyer les chiffres','On a cartonné ! Regarde les chiffres','C’EST MON NUMÉRO DE SÉCU ?',0,0,16,'Il les a joués au loto. Il a gagné 9 €.'],
  ['Lui proposer de vendre ses jeux','Tes vieux jeux valent une fortune, tu sais ?','ILS VALENT SURTOUT DES DIMANCHES.',45,-4,0,'Il t’en a vendu un. Puis il a regardé l’étagère longtemps.','e']]],
 ['JE SUIS BLOQUÉ AU DERNIER BOSS DEPUIS 1994. MON PETIT-FILS DISAIT QU’IL FAUT ÊTRE DEUX. TU TIENS L’AUTRE MANETTE ?',[
  ['Venir, sans caméra','J’arrive. Pas de caméra.','ON L’A EU ! ON L’A EU ! …ATTENDS, J’APPELLE MON PETIT-FILS.',0,5,0,'Trente-deux ans. Le petit-fils a pleuré au téléphone. Papy aussi, très fort.','f'],
  ['Venir et filmer','J’arrive, et je filme tout !','ALORS JE METS MA CRAVATE DE BOSS.',0,1,34,'« IL ATTENDAIT DEPUIS 1994 » : Internet a mouchoirisé.','f'],
  ['Lui donner un code de triche','Haut, haut, bas, bas, et tu as gagné','ON NE TRICHE PAS AVEC UN DIMANCHE.',0,-4,10,'Il a rangé la notice. Il n’a pas crié.','e']]]]);
AP(1,[
 ['PLOUF 💦 Notre vidéo est sortie et j’ai DÉJÀ une rumeur dessus. C’est moi qui l’ai lancée. Tu veux savoir ce qu’on dit sur nous ?',[
  ['Vouloir savoir','Vas-y, dis-moi tout','Que tu portes des talonnettes. J’ai mis « source proche ». Je suis TRÈS proche.',0,0,20,'Tu as grandi de 4 centimètres dans l’esprit des gens.'],
  ['Lui demander de la retirer','Enlève ça, s’il te plaît','…Bon. Je mets « démenti ». Ça fait deux articles, merci bébé.',0,3,0,'Le démenti a été lu par six personnes. C’est déjà ça.','f'],
  ['Lancer une rumeur sur lui','On dit que tu ne sais pas nager','QUI T’A DIT ÇA ?!',0,-4,30,'C’était une blague. C’était aussi vrai.','e']]],
 ['',[
  ['Demander s’il sait nager','Sérieusement : les lunettes de piscine, tu nages ?','Non. J’ai peur de l’eau. Tu le postes, je meurs.',0,4,0,'Tu n’as rien posté. Il attend toujours que tu le fasses.','f'],
  ['Demander d’où vient sa première photo','C’était quoi, ta première photo volée ?','Mon père. À la plage. Il souriait, il ne savait pas. C’est la seule que je n’ai pas publiée.',0,2,0,'Il a changé de sujet en six secondes. Par un PLOUF.','f'],
  ['Lui vendre une exclu','J’ai une exclu sur moi. Combien ?','40 000 likes et un sandwich.',55,-3,0,'Tu lui as vendu ta pointure. Il était ravi.']]],
 ['Bébé, j’ai une photo ÉNORME. Un créateur, en larmes, sur un parking. Tout le monde cliquerait. Et moi, pour une fois, je n’ai pas envie. C’est normal ?',[
  ['L’encourager à la supprimer','Supprime-la. Et va lui demander si ça va.','C’est Lola. Elle avait perdu son chat. ON L’A RETROUVÉ, BÉBÉ.',0,6,0,'Il a posté le chat à la place. Son meilleur score de l’année.','f'],
  ['Lui dire de flouter','Floute son visage, au moins','Flouté. On dirait toi, du coup.',0,-2,24,'Tout le monde a cru que c’était toi. Tu as reçu des fleurs.'],
  ['Lui racheter la photo','Je te la rachète, et on n’en parle plus','Vendu. Tu es bizarre, mais t’es un ange.',-50,5,0,'Tu l’as effacée. Il a demandé à te suivre « en ami ».','f']]]]);
AP(2,[
 ['ELLE EST SORTIE ! Notre vidéo ! Tu te rends compte ? J’ai sorti une vidéo ! …C’était la première depuis 2019. Je fais quoi, maintenant ?',[
  ['En prévoir une deuxième','On prépare la prochaine ?','Oui ! Bientôt. …Tu vois, c’est revenu tout seul.',0,2,0,'Il a ouvert un dossier « Vidéo 2 ». Il est vide. Mais il est ouvert.','f'],
  ['Fêter ça en live','On fête ça en direct ! Un gâteau !','Un gâteau ! Je le fais ! Il sera prêt bientôt.',0,0,24,'Le live a duré 6 heures. Le gâteau est toujours « bientôt ».'],
  ['Le charrier','Rendez-vous en 2033, alors','Ha. Oui. Sûrement. (il a noté la date)',0,-3,16,'Il a vraiment noté la date.','e']]],
 ['',[
  ['Demander ce qui bloque','Pourquoi « bientôt », en vrai ?','Parce que tant qu’elle n’est pas sortie, elle est parfaite.',0,4,0,'Vous n’avez rien dit pendant une minute. Une vraie minute.','f'],
  ['Proposer de monter à sa place','Envoie-moi tes rushs, je les monte','Il y a 4 000 heures. Je t’ai mis un petit mot dans chaque dossier.',0,1,18,'Tu en as sauvé 40 secondes. Elles sont superbes.','f'],
  ['Lui louer son matériel','Si tu ne tournes pas, tu me loues ta caméra ?','Elle est encore dans la boîte. Je la gardais pour la bonne vidéo.',40,-4,0,'Tu as cassé le scellé. Il a regardé ailleurs.','e']]],
 ['J’ai une date. Une vraie. Je sors LE film demain à 18 h. J’ai peur. Tu peux être là ?',[
  ['Être à côté de lui à 18 h','Je serai là à 17 h 30','18 h 04. Elle est en ligne. J’ai cliqué MOI-MÊME.',0,5,0,'C’était un film de 11 minutes sur son grand-père. Tu n’as pas fait de blague.','f'],
  ['L’annoncer partout','Je préviens tout Internet','TOUT Internet ? À 18 h ? D’accord. …19 h ?',0,2,36,'Sorti à 23 h 58. Le bon jour. Un exploit national.','f'],
  ['Parier qu’il ne le fera pas','J’ai parié 50 € que tu ne le feras pas','…Je la sors MAINTENANT.',30,-3,12,'Il l’a sortie à 9 h du matin, par colère. Tu as perdu le pari. Tu l’avais placé des deux côtés.']]]]);
AP(3,[
 ['Merci pour cette vidéo, vraiment. J’ai reçu tellement d’amour. Et tellement de dons. Surtout des dons. Tu veux un sourire ?',[
  ['Demander où vont les dons','C’est super ! Ils vont où, les dons ?','À la cause. …La cause est très contente.',0,3,0,'Il a souri plus longtemps que nécessaire. Tu l’as remarqué.'],
  ['Le remercier','Merci à toi, tu es la gentillesse','C’est ce que dit ma plaque. Je l’ai fait graver.',0,0,20,'La plaque est en marbre. Un marbre très cher.','f'],
  ['Accepter un petit cadeau','Un sourire, et c’est tout ?','Et une montre. Ne demande pas.',60,-3,0,'Tu n’as pas demandé. Elle retarde.','f']]],
 ['',[
  ['Demander à voir l’orphelinat','On pourrait filmer à l’orphelinat ?','Il est… en travaux. Depuis toujours.',0,4,0,'Sur sa photo, l’orphelinat a un jacuzzi. Bizarre, pour des travaux.'],
  ['Lui proposer une deuxième cagnotte','On en fait une autre, tous les deux ?','Tu as un cœur ÉNORME. Et un compte bancaire ?',70,-7,0,'Beaucoup d’argent est passé. Tu ne sais pas trop où.','f'],
  ['Parler d’autre chose','Tu fais quoi ce week-end ?','Je me baigne. Enfin, je me RECUEILLE.',0,0,12,'Le lapsus a fait une petite vidéo.']]],
 ['Dis, si quelqu’un te pose des questions sur moi… tu dirais que je suis gentil ? C’est juste pour savoir. Aucune raison. Beau temps, non ?',[
  ['Dire que tu diras la vérité','Je dirai ce que je sais','Ha ha. Bien sûr. …Et tu sais quoi, exactement ?',0,5,0,'Il n’a plus jamais mis de point d’exclamation.','e'],
  ['Le rassurer','Évidemment, tu es Monsieur Sympa !','Je savais que je pouvais compter sur toi. Compter, c’est important.',0,-3,18,'Il a cité ton nom partout. Ça va peut-être revenir.','f'],
  ['Demander combien ça vaut','Gentil comment ? À quel prix ?','…Tu apprends vite.',80,-8,0,'Une enveloppe est arrivée. Elle sentait le chlore.','f']]]]);
AP(4,[
 ['ON A FAIT EXPLOSER LES COMPTEURS ! J’ai déjà le concept suivant : on construit une montagne russe. Dans ton salon. J’ai commandé les rails. Ils arrivent chez toi.',[
  ['Dire oui','Je pousse le canapé !','JE T’AIME. Il y a 400 mètres de rails. Tu as une fenêtre ?',-40,1,34,'Elle passe par la salle de bain. Le voisin a pris un abonnement.','f'],
  ['Proposer une version petite','Et si on la faisait… en petit ?','PETIT ? …Pour des hamsters ? ATTENDS. POUR DES HAMSTERS.',0,2,14,'Quatre hamsters ont crié de joie. Ou de peur. C’est pareil, en petit.','f'],
  ['Revendre les rails','Pas chez moi, désolé','Garde les rails, j’en ai d’autres. J’en ai toujours d’autres.',45,-2,0,'Une mairie te les a rachetés. Personne n’a posé de question.','e']]],
 ['',[
  ['Demander qui paie tout ça','Au fait, qui paie tes concepts ?','Moi. Avec le concept d’après. Ne calcule pas, j’ai essayé.',0,3,0,'Vous avez calculé quand même. Vous avez arrêté à la deuxième ligne.','f'],
  ['Lui lancer un défi','Chiche : une vidéo à 0 €','ZÉRO ? Mais… avec quoi je fais les flammes ?',0,1,26,'Il a filmé une chaise. C’est sa vidéo préférée.','f'],
  ['Lui vendre une idée','J’ai une idée : un manège à requins','COMBIEN ? Je prends. Et les requins ?',60,-4,0,'Les requins sont en mousse. Il est déçu, mais il a payé.']]],
 ['J’ai plus un rond. Tout est parti dans une catapulte à pizzas. Elle est magnifique. Elle ne marche pas. C’est la première fois que je n’ai pas d’idée suivante.',[
  ['Venir réparer la catapulte','J’arrive avec un tournevis','TU AS UN TOURNEVIS ? Je pensais que c’était une légende.',0,3,18,'Une reine a volé sur 200 mètres. Un inconnu l’a rattrapée. Avec la bouche.','f'],
  ['Lui prêter de l’argent','Je t’avance de quoi repartir','Je te rembourse avec le prochain concept. C’est un remboursement GÉANT.',-60,6,0,'Tu as reçu un chèque de 3 mètres. Il n’entre pas dans la banque.','f'],
  ['Racheter la catapulte','Je te la rachète, pas cher','…D’accord. Prends-en soin. Elle aime le basilic.',50,-5,8,'Tu l’as revendue à une pizzeria en guerre.','e']]]]);
AP(5,[
 ['Coucou ! Notre vidéo m’a mise de bonne humeur pour trois jours. Il y a une dame qui l’a regardée à l’hôpital, elle nous dit merci. Je te lis son message ?',[
  ['Lui répondre ensemble','Oui ! On lui répond tous les deux ?','Elle a demandé si tes cheveux sont vrais. J’ai dit « à 80 % ».',0,5,0,'La dame est sortie de l’hôpital. Elle vous a envoyé des biscuits.','f'],
  ['En faire une vidéo','On devrait lire ça en vidéo','On lui demande d’abord ? …Elle dit oui, si on montre son chat.',0,1,22,'Le chat a volé la vidéo. Littéralement : il est parti avec le micro.'],
  ['Parler des chiffres','Super. Et on a fait combien de vues ?','…Beaucoup. Bonne journée !',0,-3,12,'Elle a mis un point d’exclamation. Un petit.','e']]],
 ['',[
  ['Demander comment elle reste positive','Tu es toujours de bonne humeur, comment tu fais ?','Je ne le suis pas toujours. Je poste les bons jours. Les autres, je bois mon café froid.',0,4,0,'Elle t’a appelé un mauvais jour. C’était un bel appel.','f'],
  ['Lui proposer un vide-dressing','On vend nos vieux habits, à deux ?','OH OUI. J’ai un manteau qui m’a menti pendant quatre ans.',50,1,0,'Tout est parti. Même la veste que tu portais.','f'],
  ['Lui demander de poser pour Envy','Une photo tous les deux, pour Envy ?','Le café à gauche, toi à droite, et on respire.',0,0,8,'Le café a eu plus de likes que toi. Il est très photogénique.','C']]],
 ['Aujourd’hui c’est un jour de café froid. Mon chat Biscotte est introuvable depuis hier. Je n’ai rien posté. Tu es le premier à qui j’écris.',[
  ['Partir le chercher','J’arrive. On prend quelle rue ?','Prends les croquettes. Et ta voix de vidéo, il l’aime bien.',0,6,0,'Il dormait dans ta poubelle, à toi. Depuis hier. Très heureux.','f'],
  ['Lancer un appel à tes abonnés','Je mets toute ma communauté dessus','300 personnes cherchent MON chat. Je pleure. Du bon côté.',0,3,24,'On a retrouvé Biscotte, 11 autres chats et un lama.','f'],
  ['Lui conseiller d’en faire du contenu','Filme tes recherches, ça va cartonner','Je crois que je vais juste chercher mon chat.',0,-6,20,'Elle l’a retrouvé sans toi. Elle ne l’a pas dit.','e']]]]);
AP(6,[
 ['GG. Belle vidéo. (je chuchote, j’ai plus de voix) Mon équipe l’a regardée pendant l’échauffement. On a perdu juste après. Aucun rapport. Sûrement.',[
  ['Lui envoyer du miel','Je t’envoie du miel pour ta voix','Tu es le premier qui pense à ma voix. (il a pleuré en silence, obligé)',-10,4,0,'Il a retrouvé trois lettres : A, G et G.','f'],
  ['Proposer de coacher','Je viens motiver ton équipe !','Ok. Mais crie à ma place, moi je mime.',0,0,24,'Tu as crié 4 heures. Vous n’avez plus de voix, tous les deux.','f'],
  ['Parier contre son équipe','La prochaine, je parie contre vous','…J’ai entendu. J’ai plus de voix, j’ai pas plus d’oreilles.',50,-5,0,'Tu as gagné ton pari. Il t’a regardé en silence.','e']]],
 ['',[
  ['Demander quand il dort','Tu dors, des fois ?','Entre deux manches. 40 secondes. Je rêve très vite.',0,3,0,'Tu lui as fait promettre 6 heures. Il en a fait 5. Record.','f'],
  ['Demander son meilleur souvenir','Ton plus beau match ?','Une finale perdue. Le petit nouveau m’a dit « on revient l’an prochain ? ». On est revenus.',0,2,12,'Vous avez regardé la finale ensemble. Vous connaissiez la fin. Vous y avez cru quand même.','f'],
  ['Lui vendre un clavier','J’ai un clavier « de champion » à vendre','Il manque la touche entrée.',35,-3,0,'Il l’a acheté quand même. Il collectionne.']]],
 ['Mon meilleur joueur veut partir. Une équipe lui offre dix fois plus. Je lui ai dit « vas-y, fonce ». Et depuis je fixe sa chaise. Dis-moi un truc.',[
  ['Le rassurer','Tu as bien fait. C’est ça, un bon capitaine.','(message vocal de 12 secondes. On n’entend rien. C’était un merci.)',0,5,0,'Le joueur est revenu trois jours après. « Là-bas, personne ne chuchote. »','f'],
  ['Organiser un live d’adieu','On lui fait une fête en direct','OUI. Avec des larmes et des pizzas.',0,2,28,'Il est parti, il a pleuré, il est revenu chercher son chargeur. Il est resté.','f'],
  ['Prendre la place libre','Et si je jouais à sa place ?','…Tu as déjà touché une manette ?',0,-2,20,'0 victoire, 9 défaites, un poignet foulé. Le public a adoré.']]]]);
AP(7,[
 ['ALORS CHAMPION ! Notre vidéo a fait plus de vues que mes abdos ont de carrés ! Et j’en ai BEAUCOUP ! Tu as des courbatures ?',[
  ['Avouer que oui, partout','Je ne peux plus lever les bras','C’EST LE CORPS QUI DIT MERCI ! Lève le petit doigt. Voilà. SÉANCE TERMINÉE.',0,2,0,'Il t’a apporté de la soupe. En courant. Il en restait un peu.','f'],
  ['Mentir','Aucune ! On recommence demain ?','LÀ TU ME PARLES. 5 H DU MATIN. AMÈNE UN PNEU.',0,-1,26,'Tu es venu. Tu as amené le pneu. Tu es reparti dedans.'],
  ['Vendre ton programme','Je vends « Mon mois avec Jean-Biceps »','TU VENDS MES SQUATS ? …ILS SONT À TOUT LE MONDE. MAIS QUAND MÊME.',60,-5,0,'Le programme contient surtout des photos de chaises.','e']]],
 ['',[
  ['Demander s’il se repose parfois','Tu t’arrêtes quand ?','Le dimanche, je fais du tricot. C’est du cardio pour les doigts.',0,4,0,'Il t’a tricoté un bandeau. Il est immense. Il est très doux.','f'],
  ['Lui lancer un défi d’immobilité','Défi : 10 minutes sans bouger','SANS… BOUGER ? (il transpire déjà)',0,1,28,'Il a tenu 4 minutes. Il a appelé ça « le pire entraînement de ma vie ».','f'],
  ['Demander s’il a une marque à placer','Ta marque de protéines cherche quelqu’un ?','TOUJOURS ! Ça a un goût de craie et de VICTOIRE.',55,-3,0,'Surtout de craie.']]],
 ['Je te dis un truc, mais tu ne le répètes pas. Je me suis blessé au genou. Le médecin dit six semaines SANS SPORT. Je sais pas qui je suis, sans sport.',[
  ['Passer du temps avec lui','Je viens. On tricote.','…Tu viendrais ? Pour TRICOTER ? AMÈNE TES AIGUILLES CHAMPION.',0,6,0,'Six semaines, onze écharpes. Il dit que c’étaient de bonnes semaines.','f'],
  ['Lui proposer de coacher assis','Coache les gens depuis ton canapé','LE SPORT ASSIS. POUR CEUX QUI NE PEUVENT PAS SE LEVER. C’EST BEAU.',0,3,26,'Des milliers de gens s’y sont mis. Dont ta mère.','f'],
  ['L’annoncer à tout le monde','Tout Internet va te soutenir, je poste !','J’avais dit de ne pas le répéter.',0,-8,30,'Il a reçu 80 000 messages. Il a fermé son téléphone.','e']]]]);
AP(8,[
 ['Notre vidéo, résumée : deux personnes, une idée, zéro plan. Durée utile : 14 secondes. Je dis ça avec affection. 90 secondes d’affection.',[
  ['Demander un vrai avis','Et en plus de 90 secondes, tu en penses quoi ?','…Personne ne m’a jamais laissé dépasser. Assieds-toi.',0,4,0,'Il a parlé 3 heures. C’était passionnant. Il a pleuré à « en conclusion ».','f'],
  ['Lui demander un résumé flatteur','Tu nous fais un résumé sympa, dans ton journal ?','« Ils existent, et c’est bien. » Voilà. C’est le mieux que je puisse faire.',0,-1,26,'4 millions de gens savent que tu existes, et que c’est bien.'],
  ['Résumer sa vie en retour','Toi : une cravate, un chrono, pas de pantalon','…On ne voit PAS le pantalon. On a dit qu’on n’en parlait pas.',0,-3,20,'Tout le monde demande maintenant à voir le pantalon.','e']]],
 ['',[
  ['Demander qui il a choisi de ne pas citer','Il y a des infos que tu gardes pour toi ?','Une par jour. Une bonne nouvelle. Je l’envoie à ma grand-mère.',0,4,0,'Il t’a ajouté à la liste. Aujourd’hui : un canard a traversé une autoroute. Vivant.','f'],
  ['Lui donner une info','J’ai une info pour toi : je prépare du lourd','« Du lourd ». Source : lui-même. Fiabilité : faible. Je publie.',0,-2,24,'Tout le monde attend « du lourd ». Toi aussi, du coup.'],
  ['Acheter une bonne place','Combien pour ouvrir ton journal ?','L’info ne s’achète pas. La météo, par contre…',-35,0,34,'Tu es apparu sur la carte, entre une averse et Clermont-Ferrand.']]],
 ['J’ai fait une erreur. J’ai résumé trop vite, et j’ai accusé quelqu’un à tort. Un boulanger. Je peux corriger en 2 secondes, à la fin. Ou faire ça bien.',[
  ['Lui dire de faire ça bien','Prends tout le journal. Il le mérite.','90 secondes, rien que des excuses. Je n’ai pas regardé le chrono.',0,6,0,'Le boulanger lui a offert un pain. Il l’a mangé hors antenne.','f'],
  ['L’accompagner chez le boulanger','On y va ensemble, et on filme','Il nous a servi deux croissants et une leçon.',0,3,24,'La leçon durait 40 minutes. Personne ne l’a résumée.','f'],
  ['Lui dire que tout le monde oubliera','Laisse, demain c’est oublié','C’est exactement ce qui me fait peur.',0,-6,12,'Le boulanger, lui, n’a pas oublié.','e']]]]);
AP(9,[
 ['ÉNORME, la vidéo ! Pif dit qu’elle est meilleure que d’habitude. Rigolo dit qu’elle est pareille. Il y en a UN qui ment. Devine !',[
  ['Accuser Pif','C’est Pif qui ment !','OUI ! Il ment même quand il éternue !',0,1,18,'Pif a boudé. Rigolo a boudé par solidarité.','f'],
  ['Accuser Rigolo','C’est Rigolo','PERDU ! Gage : tu dis « bonsoir » à tout le monde, ce matin.',0,0,22,'Le boulanger t’a répondu « bonne nuit ».'],
  ['Refuser de jouer','Je n’ai pas le temps, là','Oh. …Il n’a pas le temps. C’est lequel qui l’a vexé ?',0,-3,0,'Ils ont passé la soirée à chercher lequel.','e']]],
 ['',[
  ['Demander comment ils se sont connus','Vous vous êtes rencontrés où ?','À l’école. Il m’a menti. J’ai ri. On n’a jamais arrêté.',0,4,0,'C’était vrai. Tu as vérifié. Trois fois.','f'],
  ['Leur mentir à votre tour','J’ai arrêté les vidéos hier','QUOI ?! …NON. …SI ? RIGOLO, IL EST FORT.',0,-1,26,'Ils t’ont cru onze minutes. Tu as une plaque « Menteur de l’année ».','f'],
  ['Leur vendre une anecdote','J’ai une anecdote en or. 50 €.','On prend ! Elle est vraie ?',45,-3,0,'Elle était fausse. Ils sont ravis : ils cherchaient le mensonge.']]],
 ['C’est Rigolo, tout seul. Pif ne répond plus depuis deux jours. On s’est disputés pour de vrai. Personne ne me croit, ils pensent que c’est un jeu.',[
  ['Le croire','Je te crois. Raconte.','…Merci. C’est bête. J’ai dit que sa blague était moyenne.',0,5,0,'Tu les as mis dans la même pièce. Pif a dit : « elle ÉTAIT moyenne ». Fin de la guerre.','f'],
  ['Écrire à Pif','J’écris à Pif, bouge pas','Dis-lui… dis-lui un mensonge gentil.',0,3,16,'Tu as dit à Pif que Rigolo pleurait. C’était vrai. Il est arrivé en chaussons.','f'],
  ['Crier « C’est le mensonge ! »','AH ! C’est ça, le mensonge !','…Non.',0,-7,22,'Le public a ri. Rigolo a éteint. Ils se sont réconciliés sans toi.','e']]]]);
AP(10,[
 ['Mec. La vidéo. J’ai bougé DEUX fois dedans. Ma mère m’a appelé, elle pensait que j’étais malade.',[
  ['Le féliciter','Tu étais incroyable. Surtout la deuxième fois.','Je me suis levé pour l’eau. C’était personnel.',0,3,0,'Il a imprimé ton message. Il l’a mis à portée de main. De canapé.','f'],
  ['Monter une version « sport »','Je fais un montage de tes meilleurs mouvements','Ça va durer quoi, 4 secondes ?',0,0,28,'3 secondes. 40 millions de vues.'],
  ['Lui envoyer une facture de fatigue','Je t’ai fait bouger, ça mérite un billet','Prends. Le portefeuille est loin, mais prends.',60,-4,0,'Tu as pris. Il n’a pas compté. Il n’a jamais compté.','e']]],
 ['',[
  ['Demander pourquoi il ne sort pas','T’as pas envie de sortir, des fois ?','Dehors les gens crient mon nom. Dedans, c’est moi qui crie le nom des gens. Je préfère.',0,4,0,'Tu es venu regarder un film. Vous avez dormi au générique. Du début.','f'],
  ['Lui proposer une balade filmée','Et si on marchait ? 100 mètres.','CENT ? …J’appelle un ami pour qu’il marche avec moi. Ah, c’est toi.',0,1,30,'62 mètres. La foule a applaudi à chaque pas.','f'],
  ['Louer une place sur son canapé','Je loue la place à côté de toi','Elle est pas à louer. Mais ton argent est bizarre, donc ok.',-30,0,34,'Une heure à l’écran, à côté de lui. Tu as juste mangé des chips.']]],
 ['Mec, truc sérieux. J’ai changé de canapé. Le nouveau est mieux. Et je dors plus. L’ancien, j’y avais tout fait : ma première vidéo, mon premier million, mes meilleures siestes.',[
  ['Retrouver l’ancien canapé','Il est où ? On va le chercher.','À la déchetterie. T’irais ? POUR UN CANAPÉ ?',-25,6,0,'Vous l’avez porté à deux. Il s’est levé pour ça. Personne ne l’a filmé.','f'],
  ['Lancer un avis de recherche','Avis de recherche national','Écris qu’il a une tache en forme de Belgique.',0,2,34,'11 000 canapés signalés. Un seul avec la Belgique.','f'],
  ['Lui en vendre un « pareil »','J’en ai un tout pareil à te vendre','La tache est au feutre, mec.',70,-6,0,'Il l’a gardé quand même. Il a dit « c’est l’intention ». Tu as eu honte.','e']]]]);
AP(11,[
 ['Notre vidéo est sortie ! Merci infiniment. Vraiment. Je t’ai fait livrer un panier d’oranges. Et une lettre. Et une lettre pour expliquer la lettre.',[
  ['Le remercier par écrit','Je t’écris une lettre aussi','Oh. Une LETTRE. Je vais devoir te remercier de ta lettre.',0,4,0,'Vous en êtes à 14 lettres. Personne n’ose arrêter.','f'],
  ['Poster les oranges','Je poste ton panier, merci !','Très bonne idée. Mets la clémentine devant, elle est timide.',0,0,30,'Les oranges ont un compte. Il est certifié.'],
  ['Demander quand on recommence','On en refait une quand ?','Avec une joie immense, je vais te dire non. Pour l’instant. Merci.',0,1,8,'Jamais un non ne t’a fait autant plaisir.']]],
 ['',[
  ['Demander comment il reste poli','Comment tu fais pour rester aussi poli ?','Je me fâche une fois par an. Seul. Dans une forêt. C’est prévu en avril.',0,4,0,'Il t’a envoyé une carte postale de la forêt. Un arbre avait l’air secoué.','f'],
  ['Demander un conseil','Un seul conseil, pour devenir numéro 1 ?','Garde un ami qui te connaissait avant. Et réponds-lui.',0,3,18,'Tu as appelé Enzo. Il a crié pendant deux minutes.','f'],
  ['Demander combien il gagne','Tu gagnes combien, au juste ?','Quelle question directe ! Je l’admire. Je ne répondrai pas. Tiens, une pomme.',30,-3,0,'La pomme était en or. Tu n’as pas osé la rendre.']]],
 ['Je peux être franc ? Poliment franc ? Je suis fatigué. Être le premier, c’est regarder tout le monde de dos. Ça te dirait, un jour, de prendre ma place ?',[
  ['Lui dire de se reposer','Prends des vacances. On t’attendra.','…On m’attendra ? Personne ne m’avait dit cette phrase.',0,6,0,'Il est parti dix jours. Il est revenu bronzé et en retard. Une première.','f'],
  ['Accepter le duel','Je vais la prendre, ta place. Dans les règles.','MERCI. Enfin quelqu’un. Que le meilleur gagne, et que l’autre apporte les jus.',0,2,34,'Le duel est annoncé. Vous vous êtes serré la main pendant six minutes.','f'],
  ['En faire un titre','« LE N° 1 EST FATIGUÉ », je peux ?','Tu peux. Je t’en veux. Poliment.',0,-7,40,'Tout Internet s’est inquiété. Lui t’a envoyé un citron.','e']]]]);
AP(13,[
 ['C’est nous. Enzo dit que la vidéo est géniale. Lolo dit qu’elle est géniale aussi, mais avec une tête de Lolo. On t’a gardé une banane.',[
  ['Dire que tu es fier d’eux','Je suis fier de vous. Vraiment.','Attends, Enzo est parti dans l’autre pièce. Il dit qu’il a un truc dans l’œil. Une banane.',0,5,0,'Il a renommé la vidéo « avec mon cousin ».','f'],
  ['Demander la moitié de la banane','La moitié de la banane, et on est quittes','LA MOITIÉ ?! Lolo, sors le contrat.',0,0,26,'Négociation filmée : 2 heures. Tu as eu 40 % de la banane.'],
  ['Demander une part des revenus','Et ma part des revenus ?','…Il parle comme Agent Genhar. Il se transforme. Lolo, l’ail !',60,-5,0,'Ils t’ont payé en pièces de 2 centimes. Toutes.','e']]],
 ['',[
  ['Prendre des nouvelles d’Enzo','Enzo, ça va, toi ? Pour de vrai ?','Ouais ! …Des fois ça fait peur, tout ce monde. Mais Lolo ronfle, ça rassure.',0,5,0,'Il est passé dimanche. Il a mangé le gratin. Tout le gratin.','f'],
  ['Prendre des nouvelles de Lolo','Et Lolo, il va bien ?','C’EST LA PREMIÈRE FOIS QU’ON DEMANDE. IL VA BIEN. IL PLEURE.',0,3,14,'Lolo t’a offert son meilleur stylo. Il ne marche pas. C’est le geste.','f'],
  ['Leur proposer un défi','Défi : une vidéo entière sans crier','Facile. (on les entend crier depuis la rue)',0,0,28,'Ils ont tenu 9 secondes. À deux. En se relayant.']]],
 ['On a retrouvé ta toute première vidéo. Celle avec la lampe. Et on entend quelqu’un rigoler derrière. C’est moi. C’est Enzo. J’étais déjà là.',[
  ['La reposter ensemble','On la reposte, tous les trois ?','Avec un titre : « AU DÉBUT, ON ÉTAIT NULS ». Lolo dit « on ». Il était même pas là.',0,2,38,'La lampe est devenue célèbre. Maman veut la récupérer.','f'],
  ['La garder pour vous','On la garde pour nous, celle-là','…Ouais. Celle-là, elle est à nous.',0,6,0,'Vous l’avez regardée onze fois. C’est vraiment très mauvais.','f'],
  ['La vendre à une chaîne télé','Une chaîne télé paierait cher','T’es sérieux ? …Non mais t’es sérieux ?',80,-9,0,'Elle est passée entre deux pubs. Enzo n’a pas regardé.','e']]]]);
AP(14,[
 ['54 heures de live, et j’ai quand même vu notre vidéo. Au réveil. Je crois que c’était un rêve. On portait bien des capes ?',[
  ['Dire que oui','Oui, des capes. Magnifiques.','JE LE SAVAIS. Je garde la mienne. C’est un drap. C’est ma cape.',0,1,18,'Il a fait ses courses avec le drap. Avec dignité.'],
  ['Lui dire d’aller dormir','Capitaine, au lit. C’est un ordre.','Personne ne donne d’ordre au Capit… (il s’est endormi)',0,4,0,'Il a dormi 19 heures. Il t’a remercié en ronflant.','f'],
  ['Lui proposer une boisson','Un partenaire vend une boisson qui réveille','Ça réveille les morts ? Parce que là…',45,-4,0,'Il voit désormais les notifications avant qu’elles arrivent.','e']]],
 ['',[
  ['Demander pourquoi il fait tout ça','Pourquoi la bonne cause, toi ?','Un jour, des inconnus ont payé mon train pour rentrer voir ma mère. Je rembourse.',0,4,0,'Tu as payé un train, toi aussi. Tu ne l’as dit à personne. Sauf à lui.','f'],
  ['Donner à sa prochaine collecte','Mets-moi sur ta prochaine liste','Une case à ton nom ! À côté de « Mamie de Brest, 5 € ». C’est la meilleure case.',-40,7,0,'Mamie de Brest t’a écrit. Elle veut te nourrir.','f'],
  ['Proposer un défi en direct','Et si tu te rasais la tête pour 1 million ?','Pour 1 million ? Pour 100 €, je le fais.',0,1,28,'Il l’a fait pour 60 €. Il a froid. La cape sert de bonnet.']]],
 ['On m’a proposé de faire de la pub pendant le live caritatif. Beaucoup d’argent. Pour la cause. Mais c’est Casino Tonton Jackpot. Tu ferais quoi ?',[
  ['Refuser avec lui','Pas eux. On trouvera autrement.','Voilà. C’est ce que je voulais entendre. On trouve comment ?',0,6,0,'Vous avez vendu 9 000 crêpes. Tu sens encore la crêpe.','f'],
  ['Trouver une autre marque','Je leur trouve un remplaçant plus propre','Savon Honnête ? C’est… très propre, en effet.',0,4,20,'Le savon a tout sauvé. Les gens aussi étaient propres.','f'],
  ['Prendre l’argent','L’argent n’a pas d’odeur','Si. Ça sent la moquette de casino.',70,-8,0,'La cause a eu son argent. Le chat a eu un doute.','e']]]]);
AP(15,[
 ['FRÈRE, la vidéo ! On a sauté d’un pont en chantant et j’ai DÉJÀ oublié ! Là, je pars traverser un lac à dos de vache. Je te raconte ?',[
  ['Demander des nouvelles de la vache','La vache est d’accord ?','Elle s’appelle Sylvie. Elle est plus motivée que moi.',0,3,0,'Sylvie a fini première. Galva dort encore sur la rive.','f'],
  ['Demander des images','Envoie des images, je poste !','Tiens ! Désolé, il y a surtout mon pouce et Sylvie.',0,0,26,'Le pouce a sa page de fans. Sylvie aussi, plus grande.'],
  ['Parier sur son échec','20 € que tu tombes au milieu','TENU ! …C’est froid, un lac.',35,-3,0,'Il est tombé. Sylvie est venue le chercher. Tu as gagné 20 €, sans gloire.','e']]],
 ['',[
  ['Demander de quoi il a peur','Il y a un truc qui te fait peur ?','Le mardi. Quand il n’y a rien de prévu.',0,4,0,'Tu l’as appelé mardi. Vous avez plié du linge. Il a dit : « intense ».','f'],
  ['Lui proposer un défi tout bête','Défi : une journée normale','NORMALE ? …Attends, faut que je m’entraîne.',0,1,30,'Il a tenu jusqu’à 11 h. Puis il a escaladé la boulangerie.','f'],
  ['Lui vendre une assurance','Tu as une assurance ? J’en vends une','Tu couvres « vache » ?',50,-4,0,'Elle ne couvre pas « vache ». Il a signé quand même.']]],
 ['Mec, je suis en haut du truc. Le sommet que je préparais depuis deux ans. Et je pensais que je serais content. C’est très beau. C’est très haut. Et y a personne.',[
  ['Rester au téléphone','Raconte-moi ce que tu vois','Un nuage qui ressemble à ta tête. En mieux coiffé.',0,6,0,'Quatre heures d’appel, à 8 % de batterie. Il est redescendu en parlant.','f'],
  ['Faire monter tes abonnés avec lui','Bouge pas, on est 200 000 avec toi en live','DEUX CENT… COUCOU ! Y A DE L’ÉCHO ! C’EST VOUS, L’ÉCHO ?',0,3,38,'200 000 personnes ont crié à leur fenêtre. Il a juré avoir entendu.','f'],
  ['Demander s’il a mis le logo du partenaire','T’as pensé à planter le drapeau du sponsor ?','…Ouais. Il est là. Il flotte bien.',75,-7,0,'Le sponsor est ravi. Galva a coupé le téléphone, et regardé tout seul.','e']]]]);
AP(16,[
 ['MOUHAHA. Notre œuvre est en ligne. Le docteur est satisfait. Le docteur a aussi joué la voisine, le chien et la porte. Qui as-tu préféré ?',[
  ['La porte','La porte. Une performance bouleversante.','Enfin quelqu’un qui COMPREND. J’ai grincé avec le ventre.',0,3,0,'Il t’a envoyé la porte. Dédicacée. Des deux côtés.','f'],
  ['Le chien','Le chien, sans hésiter','OUAF. Il te remercie. Il a un agent, attention.',0,0,28,'Le chien a reçu trois offres de films. Le docteur est jaloux.'],
  ['Ton propre rôle','Moi. J’étais le meilleur.','Ha. HA. MOUHAHAHA. …Ah, tu étais sérieux.',0,-3,16,'Il t’a rajouté une moustache au montage.','e']]],
 ['',[
  ['Demander qui il est sans costume','Et sans les costumes, tu es qui ?','Un monsieur qui aime bien les costumes. C’est déjà beaucoup, non ?',0,5,0,'Vous avez bu un thé. Il a joué la théière, mais discrètement.','f'],
  ['Demander un rôle','Tu me donnes un rôle de méchant ?','Tu as une tête de comptable. C’est PIRE. Tu es pris.',0,1,30,'« LE COMPTABLE DE L’OMBRE » : tu fais peur à des gens qui n’ont rien fait.','f'],
  ['Louer ses costumes','Tu loues tes capes ?','Une cape se MÉRITE. Mais bon. 40 €.',-25,0,32,'Tu as tourné une semaine en cape. Tes vues volent.']]],
 ['On me demande d’arrêter les personnages. « Sois toi-même, c’est plus moderne. » J’ai essayé ce matin. J’ai dit bonjour. Personne n’a ri. Est-ce que je suis dépassé ?',[
  ['Défendre les personnages','Reste docteur. Le monde a assez de gens normaux.','…MOUHAHA. (c’était un petit. le grand arrive.)',0,6,0,'Il est revenu avec onze nouveaux rôles. Dont toi. Tu es très ressemblant.','f'],
  ['Tourner une vidéo sans costume','On en fait une sans costume. Juste une.','Sans filet. Sans moustache. J’ai peur. ALLONS-Y.',0,3,38,'Il a raconté sa première scène, dans un garage. Personne n’a bougé.','f'],
  ['Lui conseiller de vendre son nom','Vends la marque « Docteur W » et repose-toi','Vendre le docteur ? Et qui ferait la porte ?',90,-8,0,'Un parc d’attractions a signé. La porte y est jouée par une vraie porte.','e']]]]);
AP(17,[
 ['TROP BIEN la vidéo ! J’ai offert une maison au cadreur, une île au stagiaire et un poney à l’île ! Il me reste 11 millions. TU VEUX QUOI ?',[
  ['Rien du tout','Rien, garde ton argent !','RIEN ?! Personne n’a JAMAIS dit ça. C’est un DÉFI ?',0,6,0,'Il t’a offert « rien », dans une boîte de 4 mètres. Elle est très belle.','f'],
  ['Que ça aille à des gens','Donne-le aux gens qui t’écrivent','JE RÉPONDS À TOUT LE MONDE. EN BILLETS.',0,4,20,'400 loyers payés. Et un poney de plus, il a craqué.','f'],
  ['La valise','La valise, là, derrière toi','LA VALISE ! ATTRAPE ! …Aïe. Pardon.',110,-3,0,'Une valise dans la figure. Pleine. Tu as signé le plâtre toi-même.']]],
 ['',[
  ['Demander ce qu’on lui offre, à lui','Et toi, on t’offre quoi ?','…Moi ? Des lettres. Surtout des lettres pour demander.',0,5,0,'Tu lui as envoyé une paire de chaussettes. Il les porte dans toutes ses vidéos.','f'],
  ['Lui proposer un défi à 1 €','Chiche : une vidéo avec 1 € de budget','UN EURO ? Un euro DE MILLION ?',0,1,34,'Il a acheté un chewing-gum. 90 millions de vues. Le chewing-gum a vieilli.','f'],
  ['Lui demander une avance','Tu pourrais me dépanner ?','BIEN SÛR ! Saute dans la piscine de gelée d’abord !',85,-4,0,'Tu as sauté. C’était du parfum « ananas ». Ça l’est encore.','e']]],
 ['Dis, si demain je n’avais plus d’argent du tout, tu crois que les gens regarderaient encore ? C’est pas pour une vidéo, cette question.',[
  ['Répondre franchement','Moi, oui. Je crois que tu es drôle, en plus.','EN PLUS ? …Il a dit que j’étais drôle. ARRÊTEZ LES CONFETTIS, IL L’A DIT.',0,6,0,'Il a gardé le message. Il y a un cadre. Le cadre coûte 2 €.','f'],
  ['Faire le test','On teste : une vidéo sans un centime','Sans confettis ? Sans poney ? …On y va. J’ai les mains qui tremblent.',0,3,42,'Deux personnes qui parlent sur un banc. Record battu. Il a pleuré, gratuitement.','f'],
  ['Lui conseiller de ne jamais arrêter','Alors n’arrête surtout pas de payer','…Ok. Tiens, une valise.',120,-9,0,'La valise était lourde. Lui aussi, en partant.','e']]]]);
/* après les trois chapitres : des petits mots, plus courts */
CR.forEach((c,i)=>{if(i===12||i===18)return;const G1=[['Le remercier','Merci pour tout, c’était super','Quand tu veux. Enfin, pas demain.',0,2,0,'Un petit mot gentil. Ça ne coûte rien, et ça se voit.','f'],['Partager les coulisses','Je poste les coulisses, tiens-toi bien','Pas celle où je tombe ! …Bon, celle où je tombe.',0,-1,22,'C’est évidemment celle où il y a une chute.'],['Parler d’argent','On se partage les revenus comment ?','Moitié-moitié, et tu paies les pizzas.',35,-2,0,'Il y avait onze pizzas.']];
 AP(i,[]);const[k,x,o,say]=DISC('ap'+i+'g',['Encore une qui marche ! On devient bons, à force. C’est inquiétant.','Vidéo en ligne ! Les gens demandent déjà la suite. On leur dit quoi ?','J’ai lu les commentaires. Ils pensent qu’on est de la même famille.','Bon. On ne va pas se mentir : c’était notre meilleure. Jusqu’à la prochaine.',''],G1);PS(k,i,x,o,say,(m,g)=>{m.fx=m.fx.replace('Amitié +','+ amitié');if(!g)S.am[i]=(S.am[i]||0)+1})});
/* la vidéo sort : la discussion arrive quelques secondes après */
function apres(i,t){const j=S.chap[i]||0,k=MK['ap'+i+'n'+j]?'ap'+i+'n'+j:'ap'+i+'g';if(!MK[k]||i===3&&S.pr.fall||S.msgs.some(m=>/^ap\d/.test(m.k)&&MK[m.k].cr===i&&m.a==null))return;if(k.at(-1)==='g'&&Math.random()<.4)return;S.chap[i]=j+1;S.apq.push({k,v:String(t||'').slice(0,90),at:now()+5e3})}
function apTick(n){if(!S.apq.length||S.crisis||R.live||R.anim||S.apq[0].at>n)return;const q=S.apq.shift();push({k:q.k,v:q.v,x:q.k.at(-1)==='g'?freshI(q.k+'x',MK[q.k].x):0,o:shuffle([[0,0],[1,0],[2,0]])})}
/* ce qui s'affiche au-dessus du premier message */
const preM=m=>/^ap\d/.test(m.k)?`<p class="ctx">${m.v?'« '+esc(m.v)+' » vient de sortir.':'Votre vidéo vient de sortir.'}${MK[m.k].x[m.x]?'':' À toi d’écrire en premier.'}</p>`:vKeys.has(m.k)?`<div class="bub">${vPre(m)}</div>`:'';
const T0M='Votre vidéo est sortie. Tu lui écris ?';
