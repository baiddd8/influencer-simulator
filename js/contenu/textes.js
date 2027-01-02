/* ========== TEXTES ==========
 Message : k identifiant, n expéditeur, c couleur, t:[notoriété min, max], kr:[karma min, max], ad:1 = sponsor
 x : variantes du message. o : trois familles de réponses, une tirée au hasard dans chacune.
 Réponse : [texte, secondes de revenus (négatif = dépense), karma, abonnés (positif = secondes de croissance, négatif = % perdu), suite, casserole éventuelle] */
const MSG=[
{k:'mumA',n:'Maman',c:'#c2477f',t:[0,1],x:['Mon chéri, la voisine m’a dit qu’elle t’avait vu danser sur l’Internet. Tout va bien ?','Ton père demande si « créateur de contenu » ça donne droit à la retraite.','J’ai vu ta vidéo. Pourquoi tu cries au début ? On t’entend très bien.'],o:[
 [['C’est mon métier maintenant',0,1,0,'D’accord. Je t’ai quand même imprimé une offre à la mairie.'],['Dis à la voisine de s’abonner',0,1,20,'Elle s’est abonnée. Son club de belote aussi.']],
 [['Il reste du gratin ?',15,1,0,'Oui. Et 1 billet sous l’assiette, ne dis rien à ton père.'],['Tu peux me prêter un peu ?',30,-1,0,'C’est la dernière fois. (C’est la quatrième dernière fois.)']],
 [['Je suis en call',0,-2,0,'Avec qui ? Tu es dans la chambre d’à côté.'],['C’était pas moi',0,-2,0,'Tu portais le pull que je t’ai tricoté.']]]},
{k:'mumB',n:'Maman',c:'#c2477f',t:[1,3],x:['J’ai liké toutes tes vidéos. Deux fois. La deuxième fois, ça a enlevé les cœurs.','Un monsieur commente que tu es « cringe ». C’est un compliment ?','J’ai montré ta chaîne au boulanger. Il a dit « ah ».'],o:[
 [['Merci maman',0,3,0,'Elle a répondu onze cœurs, et une photo floue d’un rôti.'],['Tu es ma première fan',0,3,15,'Elle l’a imprimé et mis sur le frigo.']],
 [['Je t’apprends à te servir de l’appli',0,2,0,'Elle a lancé un live par erreur. 340 spectateurs. Bon score.'],['Fais une vidéo avec moi',0,1,40,'« MA MÈRE NOTE MES VIDÉOS » : 4/20, mais très regardée.']],
 [['Arrête de commenter stp',0,-3,0,'Vu. (Elle a quand même commenté.)'],['Je t’ai mise en sourdine',0,-4,-.3,'Capture d’écran publiée. Les gens sont du côté de ta mère.']]]},
{k:'mumC',n:'Maman',c:'#c2477f',t:[3,5],x:['Tu ne m’appelles plus. Ton agent m’a répondu que tu étais « en call ».','J’ai dû faire la queue pour te voir. Au centre commercial. Je suis ta mère.','Une dame m’a demandé un autographe parce que je t’ai fait. J’ai signé.'],o:[
 [['L’appeler tout de suite',0,5,0,'1 h 40 sur la haie du voisin. Tu te sens mieux.'],['Passer dimanche avec un gâteau',-20,6,0,'Tu as fait la vaisselle. Personne n’a filmé. Étrange sensation.']],
 [['Lui envoyer un cadeau hors de prix',-60,2,0,'Elle l’a rangé « pour quand il y aura du monde ».'],['Lui prendre un assistant',-40,0,0,'Il s’appelle Bruno. Elle le préfère à toi.']],
 [['En faire un storytime',0,-5,70,'« Ma mère m’a fait pleurer » : meilleure audience du mois.','monétisé les larmes de ta mère'],['Transférer à l’agent',0,-6,-.6,'L’agent lui a répondu « Bien cordialement ».']]]},
{k:'cous',av:'cousin',n:'Enzo',c:'#2f7d6b',t:[0,2],x:['Yo j’ai posté 14 vidéos en cours de maths. Je peux être payé en vrai argent ?','Le CPE a confisqué le téléphone. On fait quoi pour la vidéo de 14 h ?','J’ai mis un filtre chien sur ta vidéo sérieuse. C’est grave ?'],o:[
 [['Je te paie, promis',-15,4,20,'Il a tout dépensé en cartes à collectionner. Équipe motivée.'],['T’es un génie',0,2,25,'Il a doublé la cadence et raté son brevet blanc.']],
 [['Demande à ta mère',0,0,0,'Sa mère demande 20 % du chiffre.'],['Fais tes devoirs d’abord',0,3,0,'Moyenne : 8 → 11. Tu es presque un modèle.']],
 [['Tu es payé en visibilité',0,-3,0,'Il a appris l’expression. Il te la ressortira.'],['T’es viré',0,-3,-.4,'Il a changé ton mot de passe avant de partir.']]]},
{k:'pote',n:'Un ancien du lycée',c:'#5b6b2f',t:[0,1],x:['Mdr c’est toi la vidéo du frigo ?? Toute la classe a vu','Frérot tu te souviens de moi ? On s’est parlé une fois en 2011','Tu fais toujours tes petites vidéos ?'],o:[
 [['Oui et j’assume',0,2,20,'Respect. Il a partagé à son groupe de foot en salle.'],['Abonne-toi alors',0,0,25,'Il s’est abonné. Avec ses trois comptes.']],
 [['C’est qui ?',0,-1,0,'C’est Thomas. C’est toujours Thomas.'],['On se fait un café ?',-5,2,0,'Il voulait te vendre une assurance.']],
 [['Tu n’as pas réussi, toi',0,-4,-.4,'Il est cardiologue.'],['Envoyer un tarif de dédicace',5,-3,0,'Il a payé 5 €. Par pitié, mais il a payé.']]]},
{k:'vois',n:'M. Prigent, 2e étage',c:'#6d4a2b',t:[0,3],x:['Il est 23 h 40 et vous criez « ABONNE-TOI » depuis une heure.','Votre lumière clignote chez moi. Mon chien danse.','Pourriez-vous sauter ailleurs qu’au-dessus de ma chambre ?'],o:[
 [['Pardon, je baisse',0,3,0,'Il a laissé un mot gentil. Vous échangez désormais des tomates.'],['Offrir des bouchons d’oreilles',-6,3,0,'Il les porte même en réunion de copropriété.']],
 [['Vous voulez être dans la vidéo ?',0,1,45,'« MON VOISIN EN COLÈRE » : il a une fanbase, maintenant.'],['C’est de l’art',0,-1,0,'Il a répondu avec une perceuse. C’est aussi de l’art.']],
 [['Le filmer en cachette',0,-6,60,'Très drôle. Très illégal aussi.','filmé ton voisin sans son accord'],['Crier plus fort',0,-4,-.3,'La copropriété s’est réunie. Sujet unique : toi.']]]},
{k:'fan1',n:'lune.sombre',c:'#3b3f8f',t:[0,2],x:['Coucou je suis abonnée depuis le début (hier)','Ta vidéo m’a fait rire et j’avais passé une sale journée. Merci.','Tu réponds vraiment aux messages ?? Ou c’est un robot ?'],o:[
 [['Merci, ça me touche',0,4,20,'Elle a fait une vidéo pour dire que tu répondais. Effet boule de neige.'],['Lui envoyer un vocal',0,4,25,'Elle l’a mis en sonnerie.']],
 [['Réponse avec un pouce',0,0,0,'Elle analyse ce pouce depuis deux heures.'],['« Force à toi »',0,0,5,'Classique. Efficace. Vide.']],
 [['Lien vers mes t-shirts',10,-3,0,'Elle en a pris un. Le lavage ne lui a pas survécu.'],['BIP BOUP JE SUIS UN ROBOT',0,1,15,'Elle a ri. Ou elle a eu peur. Dur à dire.']]]},
{k:'tro0',n:'xX_Tartine_Xx',c:'#4b4f59',t:[0,2],x:['qui a demandé','nul. je reviens demain pour vérifier','tu parles comme un GPS'],o:[
 [['« Tournez à gauche dans 200 mètres »',0,2,35,'Commentaire épinglé, 900 cœurs. Tartine est vaincu.'],['Merci pour ta fidélité',0,3,15,'Il ne sait plus quoi répondre. Première fois.']],
 [['L’ignorer',0,1,0,'Il en a parlé à son psy.'],['Le bloquer',0,0,0,'Il est revenu : yY_Biscotte_Yy.']],
 [['L’insulter en majuscules',0,-4,-.5,'Il a tout archivé. Il attendait ça depuis des mois.','insulté un abonné en majuscules'],['Lancer tes abonnés sur lui',0,-7,40,'Il avait 12 ans.','envoyé ta communauté harceler un ado']]]},
{k:'ex',av:'photo',n:'Camille',c:'#a3324a',t:[1,3],x:['Tu as parlé de nous dans ta vidéo. Avec un schéma.','Je tombe sur toi dans mon fil. Tous les jours. Même bloqué.','C’est moi « la personne toxique » du chapitre 3 ?'],o:[
 [['Je supprime, désolé',0,5,-.2,'Quelques curieux déçus, une ex soulagée. Bon échange.'],['On en parle au téléphone ?',0,3,0,'Conversation adulte. Zéro vue. Tu en ressors grandi.']],
 [['C’est une autre personne toxique',0,-1,0,'Pas sûr que ça l’ait rassurée.'],['Tu veux une part des revenus ?',-20,1,0,'Marché conclu. L’amour est mort, vive le contrat.']],
 [['Faire une partie 2',0,-7,80,'L’épisode avec les captures d’écran fait exploser les compteurs.','étalé ta vie de couple en deux parties'],['Vendre un t-shirt « Team Moi »',45,-5,0,'Rupture de stock. Rupture tout court.','vendu des t-shirts sur ta rupture']]]},
{k:'bot',n:'Un robot très humain',c:'#3e5c76',t:[0,3],kr:[0,74],x:['Bonjour cher ami. Je vends 100 % vrais abonnés avec photo de paysage.','Salutations créateur ! 5 000 followers contre petite somme et une confiance aveugle.','Olga_8841 vous aime. Olga_8842 aussi. Olga_8843 hésite.'],o:[
 [['Acheter le pack',-60,-6,120,'Des milliers d’Olga adorent ton travail.','acheté des abonnés prénommés Olga'],['Acheter le pack « avec commentaires »',-90,-8,170,'« Belle photo de voiture » sous ta vidéo de cuisine.','acheté de faux commentaires']],
 [['Tu es un robot ?',0,1,0,'« Non. Je possède plusieurs genoux. »'],['Résoudre son captcha pour lui',0,-1,10,'Il t’est très reconnaissant. 10 de ses amis aussi.']],
 [['Signaler',0,3,0,'Votre signalement a été examiné par un autre robot.'],['En faire une vidéo d’alerte',0,4,30,'« J’ai interviewé un faux abonné » : utile et drôle.']]]},
{k:'frig',n:'Adieu Frigo',c:'#2e7d5b',t:[1,3],ad:1,x:['Une box repas : 1 carotte, 14 sachets et une fiche. Code promo à ton nom ?','On cherche quelqu’un pour dire « je gagne un temps fou » en épluchant 40 minutes.','Notre nouvelle recette : tout est déjà mangé. Tu testes ?'],o:[
 [['Avec plaisir',35,-1,0,'Code FUTURSTAR10 : −10 % sur la carotte.'],['Oui, et je cuisine vraiment',30,1,10,'Pub honnête, plat raté, communauté ravie.']],
 [['Je négocie',48,-1,0,'Ils ont ajouté une deuxième carotte.'],['Payez-moi en légumes',10,2,0,'Tu possèdes désormais 31 kg de panais.']],
 [['Non merci',0,2,0,'La carotte est vexée.'],['Pas compatible avec mon image',0,1,0,'Ton image : toi, mangeant des céréales à 16 h.']]]},
{k:'vpn',n:'Paranoïa VPN',c:'#2b3a67',t:[1,4],ad:1,x:['60 secondes de pub où tu dis que QUELQU’UN est dans ton wifi. Tu marches ?','Notre brief : avoir l’air inquiet, regarder derrière soi, donner le code promo.','On sait que tu hésites. On sait aussi où tu te connectes. Humour !'],o:[
 [['Accepter',45,-2,0,'Virement reçu d’une île que personne ne connaît.'],['Accepter avec sketch complotiste',55,-3,15,'Ton oncle a tout pris au premier degré.']],
 [['Doubler le tarif',65,-4,0,'Accepté en 4 secondes. Tu aurais dû tripler.'],['Lire le texte sans émotion',35,-1,0,'« Mes données sont… mes données. » Bouleversant.']],
 [['Refuser poliment',0,2,0,'On sait où tu te connectes. Je plaisante. (Non.)'],['Demander qui les finance',0,3,0,'Le compte a été supprimé pendant ta phrase.']]]},
{k:'form',n:'Mindset Maxime',c:'#0b6e78',t:[1,4],kr:[0,74],ad:1,x:['Je lance une formation pour apprendre à vendre des formations. Tu fais la pub ?','997 € au lieu de 997 €. Tes abonnés vont adorer.','Un coach, deux coachs, trois coachs : c’est pas une pyramide, c’est un triangle ambitieux.'],o:[
 [['Je fonce',85,-8,0,'214 abonnés ruinés, 1 motivé.','vendu une formation pour vendre des formations'],['Je fonce, avec témoignage inventé',110,-11,0,'« J’étais pauvre à 14 h, riche à 14 h 20. »','inventé un faux témoignage de réussite']],
 [['Je veux 50 %',95,-9,0,'Il a pleuré de fierté : « Tu as compris le mindset ».','touché 50 % sur une formation bidon'],['Le suivre pour voir',0,0,0,'Il t’envoie des citations de lions depuis.']],
 [['Refuser',0,3,0,'« C’est ta zone de confort qui parle. »'],['Démonter l’arnaque en vidéo',0,7,50,'Il a répondu en 3 parties. Tu as gagné en 1.']]]},
{k:'land',n:'Landfill Mode',c:'#33691e',t:[1,4],ad:1,x:['Haul de 200 vêtements à 1,99 € ! Ils tiennent parfois jusqu’à la fin de la vidéo.','Nouvelle collection toutes les 11 minutes. Tu la présentes ?','Pull en matière mystère, ne pas approcher d’une bougie. Partenariat ?'],o:[
 [['Déballer les 200',70,-6,0,'Le carton est désormais visible depuis l’espace.','déballé 200 vêtements jetables'],['Tout essayer d’un coup',75,-6,20,'Tu ne pouvais plus plier les bras. Très bon audimat.','porté 40 pulls jetables à la fois']],
 [['Juste une story',30,-3,0,'15 secondes. Le pull s’est défait à la 12e.'],['Seulement si c’est recyclé',20,1,0,'Ils ont ajouté une feuille verte sur l’étiquette.']],
 [['Refuser',0,3,0,'Ils ont envoyé le colis quand même.'],['Faire une vidéo couture à la place',0,5,20,'Tu as réparé une chaussette. 1 h 10. Hypnotique.']]]},
{k:'refu',n:'Refuge Les Truffes',c:'#a15c1b',t:[1,5],x:['Bonjour, nous n’avons pas de budget pub mais 34 chiens. Vous pourriez nous aider ?','Il fait froid et il nous manque des couvertures. Un petit mot de vous ferait beaucoup.','Biscotte, 11 ans, cherche un canapé. Vous auriez une minute pour elle ?'],o:[
 [['Faire un gros don',-60,9,15,'33 chiens adoptés. Le 34e est maintenant ton colocataire.'],['Y passer la journée',-20,8,25,'Tu n’as presque pas filmé. Ça s’est su, et ça a plu.']],
 [['Partager en story',0,3,5,'Quatre adoptions. Biscotte a un canapé.'],['Demander un chien pour la miniature',0,-3,25,'Le chien a mieux joué que toi.']],
 [['« Je ne travaille pas pour la visibilité »',0,-7,-1.2,'Capture d’écran publiée. Aïe.','envoyé promener un refuge pour chiens'],['Envoyer ma grille tarifaire',0,-8,-1.5,'Ils l’ont encadrée à l’accueil.','facturé un refuge pour chiens']]]},
{k:'prof',n:'M. Lambert, prof de techno',c:'#5b6b2f',t:[2,4],x:['Je vous avais dit que vous ne feriez rien avec un téléphone. Vous viendriez parler aux 3e B ?','Le collège cherche un parrain pour le club vidéo. Le budget est de 0 € et un goûter.','Un élève a mis votre nom dans la case « métier ». On fait quoi ?'],o:[
 [['J’arrive',0,6,25,'Un élève t’a demandé si tu connaissais un VRAI influenceur.'],['Offrir une caméra au club',-45,8,15,'Leur premier film : 9 minutes de couloir. Prometteur.']],
 [['En visio seulement',0,1,0,'Tu étais en muet pendant 40 minutes.'],['J’envoie mon petit cousin',0,-1,0,'Il était déjà dans la classe.']],
 [['Envoyer mon tarif',25,-4,-.3,'Payé en tickets de cantine et rancœur.'],['Lui rappeler mon 4 sur 20',0,-2,30,'« RÉPONSE À MON PROF » : il a liké. Fair-play.']]]},
{k:'hate',n:'Brigitte_Vérité',c:'#4b4f59',t:[1,5],x:['Je vous suis depuis 3 ans et c’était mieux avant que vous commenciez.','Vous aviez dit « bonjour » plus sincèrement en mars.','Je ne regarde jamais vos vidéos et celle d’hier était la pire.'],o:[
 [['Répondre avec humour',0,3,25,'Elle a mis un cœur. Elle est aussi membre payante.'],['Lui demander conseil',0,4,15,'11 pages. Deux idées excellentes.']],
 [['Ne pas répondre',0,0,0,'Elle a répondu à ton absence de réponse.'],['Épingler son commentaire',0,1,20,'C’est devenu un t-shirt. Elle touche un pourcentage.']],
 [['La clasher en public',0,-6,55,'48 h de drame. Chiffres excellents, ambiance moins.','humilié Brigitte en public'],['Publier son nom de famille',0,-12,-2,'Même tes fans ont trouvé ça très moche.','révélé l’identité d’une abonnée']]]},
{k:'mob',n:'Shadow Wallet Legends',c:'#7a2e1f',t:[2,5],ad:1,x:['On te paie pour dire que tu joues à notre jeu « tous les jours, vraiment, même sans la pub ».','300 héros, 0 gameplay. Tu fais la présentation ?','Nouveau personnage à ton effigie : il coûte 89 € et ne sert à rien.'],o:[
 [['« C’est GRATUIT »',65,-5,0,'Ta communauté a dépensé 3 loyers en gemmes.','dit qu’un jeu à gemmes était gratuit'],['Y jouer en vrai pendant un live',45,-1,15,'Tu as perdu contre un ours. En 6 secondes.']],
 [['Je veux un héros plus beau',60,-4,0,'Il a des abdos sur les abdos.'],['Pub de 10 secondes, pas plus',35,-2,0,'Lue si vite qu’un traducteur a démissionné.']],
 [['Refuser',0,3,0,'Dommage. Il restait un héros légendaire à ton nom.'],['Expliquer les gemmes à tes abonnés',0,6,20,'Des parents te remercient. Par courrier. Papier.']]]},
{k:'card',n:'Cardiac Energy',c:'#c62828',t:[2,4],ad:1,x:['12 canettes et un chèque si tu en bois une en live. Notre avocat précise : UNE.','Goût « néon », « pneu » ou « lundi ». Tu présentes lequel ?','On sponsorise ton prochain clignement d’œil. Il pourrait tarder.'],o:[
 [['En boire une, calmement',45,-1,0,'Tu as rangé la maison. Et celle du voisin.'],['Présenter le goût « lundi »',50,-2,10,'Personne n’a aimé. Tout le monde en a parlé.']],
 [['En boire quatre',65,-5,25,'9 vidéos montées cette nuit. Aucune n’a de fin.'],['Renverser la canette',25,0,15,'Elle a percé le parquet.']],
 [['Rester à la tisane',0,3,0,'Verveine. Respect.'],['Lire la composition à voix haute',0,5,25,'41 minutes. Une forme de poésie.']]]},
{k:'plag',n:'Petit Créateur Vexé',c:'#6b4bd8',t:[2,5],x:['Ta vidéo « 24 h dans mon frigo », c’est la mienne. Même frigo.','J’ai 212 abonnés et tu m’as pris mon idée. Tu pourrais au moins me citer ?','Mon canard en plastique. Dans TA miniature. Explique.'],o:[
 [['Le citer et m’excuser',0,6,10,'Il est passé à 40 000. Il t’a remercié en pleurant sur le canard.'],['Partager les revenus avec lui',-40,8,0,'Il a acheté un deuxième canard.']],
 [['Le hasard fait bien les choses',0,-3,-.3,'Le frigo a la même tache. Personne n’est dupe.'],['On fait une vidéo ensemble ?',0,5,35,'Il était meilleur que toi. Bien joué quand même.']],
 [['Une idée, ça n’appartient à personne',0,-6,-.8,'Quelqu’un a fait un comparatif image par image.','volé l’idée d’un petit créateur'],['Faire supprimer SA vidéo',0,-11,-1.5,'Il a gardé les originaux. Datés.','fait supprimer la vidéo que tu avais copiée']]]},
{k:'mair',n:'Mairie de Vergnolles',c:'#17294a',t:[2,4],x:['Nous inaugurons un rond-point. Votre présence serait un honneur.','La fête du navet cherche son visage. Nous avons pensé à vous.','Accepteriez-vous de donner votre nom à notre arrêt de bus ?'],o:[
 [['Avec joie',20,3,15,'Le maire a coupé le ruban, puis son doigt. Vidéo sobre.'],['Oui, et je filme tout',15,1,40,'Le rond-point a désormais une page fan.']],
 [['Envoyer une vidéo de soutien',0,1,5,'Diffusée à l’envers. Personne n’a rien dit.'],['Je viens si le buffet est bon',10,0,0,'Il y avait du navet. Seulement du navet.']],
 [['« C’est où ? »',0,-3,-.3,'C’est là où habitent 900 de tes abonnés. Enfin, habitaient.'],['Demander un cachet de star',55,-5,0,'Ils ont renoncé au rond-point pour te payer.','ruiné une commune de 900 habitants']]]},
{k:'rug',n:'RugCoin Fondation',c:'#6b4bd8',t:[2,5],kr:[0,60],ad:1,x:['Deviens l’ambassadeur du RugCoin ! Le site sera en ligne demain, puis plus du tout.','Notre crypto est adossée à un tapis. Un vrai. On te paie en vrais euros, par prudence.','Ton visage sur une pièce. La valeur du visage, elle, peut baisser.'],o:[
 [['To the moon',170,-15,-1,'+4 000 %, puis −100 %. Tes abonnés ont vu les deux.','promu le RugCoin'],['Lancer MON coin avec eux',230,-20,-2,'Il a existé 38 minutes. Un record dans le secteur.','lancé ta propre crypto pendant 38 minutes']],
 [['Une mention discrète',90,-9,0,'« Ceci n’est pas un conseil. » C’était un conseil.','glissé une crypto douteuse dans une vidéo cuisine'],['Je veux garder le tapis',0,1,10,'Il est magnifique. Le seul actif solide du projet.']],
 [['Refuser',0,4,0,'Le fondateur vit désormais sur un bateau. En marche.'],['Alerter mes abonnés',0,9,45,'« Comment j’ai évité le piège » : tu as sauvé des livrets A.']]]},
{k:'casi',n:'Casino Tonton Jackpot',c:'#8a1538',t:[2,5],kr:[0,49],ad:1,x:['On te prête de l’argent faux, tu gagnes en direct, tes abonnés jouent du vrai. Simple.','Tonton t’aime. Tonton paie bien. Tonton ne laisse pas de traces.','Notre licence vient d’un pays qui n’a pas de lettres dans son nom.'],o:[
 [['Tonton, me voilà',190,-17,0,'Tu as « gagné » 9 fois de suite. Quelle chance.','fait gagner de l’argent truqué en direct'],['Oui, mais à 3 h du matin',150,-14,0,'Discret. Il y avait 80 000 personnes.','promu un casino en ligne à 3 h du matin']],
 [['Tonton double la mise ?',230,-20,-1,'Tonton double toujours. Tonton récupère toujours.','fait doubler la mise à Tonton Jackpot'],['Demander à voir Tonton',0,0,0,'Il n’y a pas de Tonton.']],
 [['Refuser',0,5,0,'Tonton est déçu. Tonton n’oublie pas.'],['Montrer le script truqué',0,10,50,'Preuves à l’appui. Tonton a changé de pays.']]]},
{k:'sav',n:'Savon Honnête',c:'#5a8f7b',t:[2,5],kr:[50,100],ad:1,x:['On fait du savon. Il lave. On n’a rien d’autre à dire, et on aimerait que tu le dises.','Petite entreprise, 9 salariés, zéro paillette. Un partenariat simple ?','On a testé le produit sur le patron. Il va bien.'],o:[
 [['Avec plaisir',60,1,10,'« Il lave. » Meilleure pub de l’année.'],['Oui, je visite l’atelier',55,3,20,'Le patron a pleuré. Il avait du savon dans l’œil.']],
 [['Tarif d’ami',35,4,0,'Ils t’ont envoyé un savon à ton nom. Il lave.'],['Je peux ajouter des paillettes ?',55,-1,10,'Ils ont dit non. Tu en as mis quand même.']],
 [['Pas cette fois',0,0,0,'Ils ont dit merci. Des gens bien.'],['Trop petit pour moi',0,-4,-.3,'Le patron a lu ton message à l’atelier.']]]},
{k:'jour',n:'Le Quotidien du Buzz',c:'#454952',t:[3,5],x:['On prépare un portrait. Une question : tu fais quoi, exactement ?','Notre article s’intitule « Faut-il s’inquiéter ? ». Une réaction ?','On a parlé à ton ancien stagiaire. Il a parlé 4 heures.'],o:[
 [['Répondre franchement',0,5,30,'Portrait touchant. Ta mère l’a plastifié.'],['Ouvrir mes statistiques',0,6,15,'Transparence totale. 40 % de robots, comme tout le monde.']],
 [['« Mon équipe vous recontactera »',0,-1,0,'Ton équipe, c’est le petit cousin.'],['Répondre uniquement en citations',0,-1,20,'« Selon Einstein, abonnez-vous. » Le titre était tout trouvé.']],
 [['Payer pour un article gentil',-90,-8,40,'« Un génie, selon lui ».','payé un journal pour un article gentil'],['Menacer d’un procès',0,-7,-.8,'Ils ont publié la menace. En une.','menacé une journaliste']]]},
{k:'luxe',n:'Maison Hautain',c:'#17181b',t:[3,5],kr:[50,100],ad:1,x:['Nous vous prêtons une veste. Ne vous asseyez pas avec. Ne respirez pas trop.','Notre parfum sent « l’héritage ». Vous seriez son visage.','Défilé demain, premier rang. Merci de ne pas sourire.'],o:[
 [['Accepter avec dignité',90,1,20,'Tu n’as pas souri. Ta carrière prend de la hauteur.'],['Porter la veste au supermarché',80,0,40,'Scandale rue du Faubourg, triomphe rayon yaourts.']],
 [['Je garde la veste ?',75,0,0,'Un homme en gants est venu la reprendre.'],['Demander si c’est du vrai',60,-1,10,'Le silence a duré onze secondes.']],
 [['Refuser, trop cher pour ma communauté',0,5,15,'Tes abonnés t’aiment un peu plus. Eux aussi sont fauchés.'],['Revendre la veste',140,-10,0,'Elle avait une puce GPS.','revendu une veste prêtée par une grande maison']]]},
{k:'tele',n:'Prime Time TV',c:'#7b1fa2',t:[3,5],x:['Notre émission : 12 célébrités, 1 île, 0 dentifrice. Partant ?','On cherche un juré qui dit « j’ai eu des frissons » 40 fois par soir.','Vous danseriez avec un ancien ministre ? Il est très motivé.'],o:[
 [['Je signe',70,0,50,'Ta grand-tante sait enfin ce que tu fais.'],['Oui, si je reste moi-même',50,3,40,'Tu as dit « bof » en direct. Moment de grâce nationale.']],
 [['Je négocie le dentifrice',60,1,30,'Tu es revenu avec 11 amis et des dents.'],['Envoyer un sosie',40,-4,35,'Il est meilleur danseur. On te demande des nouvelles de lui.']],
 [['La télé, c’est mort',0,-2,-.2,'Dit à 6 millions de téléspectateurs. En direct.'],['Refuser gentiment',0,2,0,'Ils ont pris Capitaine Clavier.']]]},
{k:'tatt',n:'Fan n° 1 (certifié)',c:'#ff4f6d',t:[3,5],x:['Je me suis fait tatouer ton visage. Le tatoueur débutait. Tu veux voir ?','J’ai appelé mon fils comme ton pseudo. Même le point.','J’ai dormi devant ton immeuble. C’était pas le tien. J’ai aussi dormi devant le tien.'],o:[
 [['Merci, mais prends soin de toi',0,6,15,'Il va mieux. Il s’est mis à la poterie.'],['L’inviter à visiter le studio',0,4,25,'Il a corrigé trois erreurs dans ta biographie.']],
 [['Montre !',0,1,30,'Ça ressemble à une aubergine. Une aubergine heureuse.'],['Envoyer une photo dédicacée',-5,2,5,'Il a demandé la même en plus grand. Pour le plafond.']],
 [['Lui vendre l’adhésion « Fan Ultime »',40,-7,0,'Il a pris l’option « à vie ».','vendu un abonnement à vie à ton fan le plus fragile'],['Se moquer de lui en live',0,-10,-1.4,'Silence dans le chat. Même Tartine a trouvé ça dur.','moqué un fan en direct']]]},
{k:'impo',n:'Service des Impôts',c:'#2b5a8a',t:[3,5],x:['Nous avons regardé vos vidéos. Toutes. Puis votre déclaration.','Vous déclarez une piscine comme « décor ». Pourriez-vous préciser ?','Le studio, la voiture et le perroquet seraient des « outils de travail » ?'],o:[
 [['Tout régler',-110,6,0,'L’inspectrice t’a souhaité une bonne journée. Rarissime.'],['Demander de l’aide pour déclarer',-80,5,0,'Elle a fait un tableau. Il était beau.']],
 [['Le perroquet travaille vraiment',-60,0,25,'Il a témoigné. Vidéo exceptionnelle.'],['Demander un délai',-90,0,0,'Accordé. Avec un sourire qui t’a glacé.']],
 [['Déménager sur un rocher ensoleillé',120,-13,-1,'Tu parles désormais à tes abonnés depuis un parking au soleil.','déménagé pour ne pas payer d’impôts'],['Ignorer le courrier',0,-7,0,'Ils ont aimé ta dernière story. Ils savent.','ignoré les impôts']]]},
{k:'mini',n:'Ministère de la Jeunesse',c:'#1463c4',t:[4,5],kr:[60,100],x:['Une campagne contre l’arnaque en ligne. Les jeunes vous écoutent, nous avons vérifié deux fois.','Nous aimerions que vous expliquiez ce qu’est un « algorithme » au ministre.','Accepteriez-vous une médaille ? Elle est petite, mais sincère.'],o:[
 [['Bien sûr',30,7,40,'Campagne utile et regardée. Le ministre a appris « LOL ».'],['Oui, gratuitement',0,9,35,'La médaille est petite. Elle est sincère.']],
 [['Je peux choisir la musique ?',30,4,30,'Le ministre a dansé. Le pays a tenu bon.'],['Je relis le script d’abord',25,5,15,'Tu as enlevé « kiffer » 14 fois.']],
 [['Pas de politique, merci',0,0,0,'Ils comprennent. Ils ont pris Chadwick.'],['Seulement si je suis ministre',0,-3,20,'Ils ont hésité. Une seconde. Mais ils ont hésité.']]]},
{k:'cire',n:'Musée de Cire',c:'#c98a00',t:[4,5],x:['Nous voulons vous couler. Dans la cire. Mauvaise formulation.','Votre statue a fondu pendant l’été. On refait le nez ?','Souhaitez-vous être placé près de Napoléon ou près des toilettes ?'],o:[
 [['Près de Napoléon',40,1,35,'Les visiteurs lui demandent si c’est ton agent.'],['Près des toilettes, plus de passage',45,2,45,'La statue la plus vue du musée. Tu es un stratège.']],
 [['Retoucher un peu le menton',30,-1,10,'On dirait ton cousin. Le beau.'],['Offrir mon vrai pull',0,3,15,'La statue est mieux habillée que toi.']],
 [['Exiger une aile entière',80,-6,-.4,'Ils ont déplacé la Révolution française.','fait déplacer la Révolution française pour ta statue'],['Refuser',0,1,0,'Ils ont mis une plante. Elle a du succès.']]]},
{k:'oeuf',n:'Un œuf',c:'#c98a00',t:[5,5],x:['…','(L’œuf a vu ton message. Tu n’en avais pas envoyé.)','(L’œuf est en train d’écrire. Depuis quatre heures.)'],o:[
 [['« … »',0,3,40,'(L’œuf approuve.)'],['Je vais te dépasser',0,0,60,'(L’œuf ne tremble pas. Toi, si.)']],
 [['Tu es cru ou dur ?',0,0,25,'(Personne n’avait jamais osé.)'],['On fait une vidéo ?',0,1,50,'Il est venu. Il n’a rien dit. 90 millions de vues.']],
 [['Le menacer avec une poêle',0,-9,-1,'Internet entier a pris la défense de l’œuf.','menacé un œuf avec une poêle'],['Le laisser tranquille',0,4,0,'(L’œuf respecte.)']]]}];
const MK=Object.fromEntries(MSG.map(m=>[m.k,m]));
/* invitations de créateurs */
const INV=['Salut ! Je te suis depuis peu et j’ai une idée de vidéo. On tourne ?','J’ai un créneau, une caméra et aucune idée. Tu complètes ?','Nos communautés se disputent dans les commentaires. Autant en faire une vidéo.','Mon monteur dit que ta tête marche bien en miniature. Partant ?','On m’a dit que tu disais toujours oui. C’est vrai ?','Je devais tourner avec quelqu’un d’autre, il s’est coincé dans un frigo. Tu es libre ?'];
const INVO=[[['On tourne !','go'],['Quand tu veux, j’arrive','go'],['Oui, mais c’est moi qui choisis la miniature','go']],[['Combien tu paies ?','pay'],['Mon agent t’envoie un devis','pay']],[['Pas en ce moment, désolé','no'],['Je suis en pause créative','no'],['Ta chaîne est trop petite pour moi','rude']]];
const REFUS=['« Mon agent dit que ta réputation tache. »','« J’ai aquaponey. Toute l’année. »','Vu. Rien. Encore vu.','« Peut-être. (C’est non.) »','« Je tourne déjà avec quelqu’un d’un peu plus… propre. »'];
const STY={'humour':'Humour','défi':'Défi','sérieux':'Sérieux','drama':'Drama'};
const CON={
 'humour':['On échange nos mères pendant 24 h','{c} lit mes pires commentaires','Le premier qui rit paie le loyer','On joue nos disputes de colocs','{c} commente mes photos de 2014'],
 'défi':['Dernier debout dans la piscine à balles avec {c}','On traverse la ville sans dire « euh »','100 crêpes, 2 personnes, 0 regret','{c} me fait faire son entraînement','On vit dans une voiture (garée) 24 h'],
 'sérieux':['{c} m’explique son métier pour de vrai','On répond à vos lettres','Pourquoi on est tous fatigués','Dans les coulisses de {c}','On répare un grille-pain. Lentement.'],
 'drama':['Je dis ses quatre vérités à {c}','{c} : on règle nos comptes','Le jour où {c} m’a déçu','On lit nos contrats EN DIRECT','Détecteur de mensonges avec {c}']};
const COLF=['La miniature a deux bouches ouvertes. C’est deux fois mieux.','Vous avez fini chez le kebab à 4 h. Hors caméra, dommage.','Les commentaires veulent que vous vous mariiez.','Le micro était coupé 20 minutes. Personne n’a remarqué.','Votre poignée de main est déjà un mème.'];
