/* ========== LE FIL DE RATIO : les créateurs écrivent eux-mêmes ==========
 Une ligne = une conversation :  auteur : texte | numéro : réponse | numéro : réponse …
 Drama : la ligne commence par  !victime effet[,autre effet]  (en % d'abonnés). S = Supérette, le média · f = un inconnu.
 Numéros : 0 Papy Manette · 1 Baby Piscine · 2 Chouquette · 3 Monsieur Sympa · 4 Maxi Concept · 5 Lola Positive · 6 Capitaine Clavier · 7 Jean-Biceps
 8 Léo Résume · 9 Pif et Rigolo · 10 Frérot Tranquille · 11 Presse-Agrume · 12 Un œuf · 13 Banane Studio · 14 Capitaine Zéro · 15 Fourchette · 16 Docteur W · 17 Mister Billet · 18 Le Retraité */
const PLOTS=`
!7 -8,9 5|7 : JE NE CITE PERSONNE. MAIS QUELQU’UN DE CETTE APPLI PREND L’ASCENSEUR. POUR UN ÉTAGE.|9 : on portait un canapé|7 : LE CANAPÉ AUSSI AURAIT DÛ MARCHER.|10 : force au canapé
!4 -9,14 4|4 : Mon nouveau concept : 100 personnes dans un phare pendant 100 jours !! 🚨|14 : Tu as demandé au gardien du phare ?|4 : …il y a un GARDIEN ?|14 : Il t’écrit depuis une semaine.
!10 -6,7 4|7 : FRÉROT TRANQUILLE A REFUSÉ MON DÉFI « 1 POMPE ». UNE. SEULE.|10 : j’étais déjà allongé frère, j’avais fait la moitié|7 : C’EST LA MOITIÉ FACILE.
!6 -9,0 5|0 : « Capitaine Clavier » vient de dire que les jeux d’avant étaient « moches ». Je pose ma manette. Je mets mes lunettes. J’ARRIVE.|6 : j’ai dit « carrés »|0 : ON AVAIT QUATRE CARRÉS ET ON ÉTAIT HEUREUX
!2 -5,8 4|8 : Chouquette a dit « salut les beaux gosses » 41 fois en une vidéo. La vidéo dure 40 secondes.|2 : 42 !!! T’as raté celui du début !|8 : Mes oreilles l’ont raté aussi.|2 : JE T’EN REFAIS UN, BEAU GOSSE !
!5 -10,1 6|1 : Lola Positive, « café et bonne humeur » ??? Je l’ai VUE. Mardi. Elle a pris un THÉ. 💦|5 : Il n’y avait plus de café. 🥺|1 : ET ELLE FAISAIT LA TÊTE.|5 : IL N’Y AVAIT PLUS DE CAFÉ.
!9 -8,8 3|9 : Trois anecdotes sur nous : 1. on s’adore 2. on partage tout 3. Pif a vendu mon vélo|8 : Je confirme la 3. J’ai acheté le vélo.|9 : …c’était censé être le mensonge
!15 -9,14 5|15 : Jour 3 de ma traversée de la piscine municipale à la petite cuillère. Je ne lâche rien.|7 : JE SUIS LE MAÎTRE-NAGEUR AUJOURD’HUI. SORS. ON FERME.|15 : Ils l’ont fait aussi à Christophe Colomb.|14 : Non.
!16 -9,11 4|16 : J’ai été REFUSÉ pour jouer le gentil dans le film de Presse-Agrume. REFUSÉ. MOI.|11 : Tu as ri pendant la scène de l’enterrement, W.|16 : C’était un rire TRISTE.|11 : Il a duré quatre minutes.
!17 -8,10 6|17 : I GAVE Frérot Tranquille a suitcase !! He just had to stand up!! 💰|10 : j’ai réfléchi, c’est non merci|17 : IT’S A MILLION|10 : elle est à combien de mètres la valise
!0 -7,13 6|0 : Qui a mis du scotch sur mes cartouches ?|13 : on a cru que c’était des tartines|0 : DES TARTINES ??|13 : Lolo en a goûté une. Il dit que le niveau 3 est bon
!11 -5,4 -6|4 : J’ai loué un avion pour ma vidéo. Et Presse-Agrume avait loué LE MÊME AVION.|11 : On peut partager, il y a 180 places.|4 : JE VOULAIS QU’IL SOIT VIDE.|11 : On va s’asseoir au fond, promis.
!8 -9,16 5|8 : L’actu en 90 secondes : il ne s’est rien passé. À demain.|16 : MA PIÈCE DE THÉÂTRE EST SORTIE HIER.|8 : Je maintiens.|16 : TU ES MON ENNEMI. Le numéro 14. J’ai une liste.
!13 -8,6 5|13 : On a fait une partie avec Capitaine Clavier !! On a perdu. Lolo a pleuré. C’était pas à cause du jeu|6 : vous avez marqué 11 fois contre vous|13 : c’était une stratégie de Lolo|6 : c’est mon équipe que vous aviez
!7 -12|7 : LE SOMMEIL, C’EST DE LA MUSCULATION HORIZONTALE.|10 : enfin quelqu’un qui parle ma langue|8 : J’ai vérifié. Non.|f : j’ai dormi 14 h et je me suis fait un claquage
!14 -6,17 4|14 : Mister Billet a donné une valise à un poisson. En direct. On récoltait pour un hôpital juste à côté.|17 : THE FISH WAS VERY HAPPY|14 : Ce n’est pas la question.|17 : ok I give one to the hospital too|14 : Ah. Merci. Merci beaucoup.
!5 -7,7 3|5 : Petit rappel doux : on peut dire bonjour SANS soulever la personne. 🌸 @JeanBiceps|7 : TU ÉTAIS LÉGÈRE. C’ÉTAIT UN COMPLIMENT.|5 : J’avais une soupe.
!18 -4,2 7|18 : …|2 : IL PRÉPARE QUELQUE CHOSE|8 : Le Retraité a posté trois points. Les experts sont réunis.|18 : Je nettoyais l’écran.
!4 -8,17 5|4 : MA VIDÉO À 1 MILLION D’EUROS EST EN LIGNE !!!|17 : cute 😊 this is my lunch budget|4 : …|5 : Moi je l’ai trouvée très bien, ta vidéo. 🥺
!15 -7,18 5|15 : J’ai gravi le plus haut escalator du pays. À contresens. En chaussons. Je pleure.|18 : Il était en panne. J’étais derrière toi.|15 : …|18 : Avec mes courses.
!11 -8,1 7|1 : EXCLU. Presse-Agrume fait la vaisselle AVANT le lave-vaisselle. Ma source est formelle. 💦|11 : Tout le monde fait ça ?|0 : NON.|10 : c’est quoi « la vaisselle » frère|11 : Je vais publier un communiqué.
!6 -7,14 4|6 : gg. on a gagné la finale|14 : Bravo ! Contre qui ?|6 : contre nous. les autres sont pas venus|0 : DE MON TEMPS ON JOUAIT CONTRE UN MUR ET LE MUR VENAIT
!16 -10,5 6|16 : Lola m’a dit « bonne journée ». Qu’est-ce qu’elle PRÉPARE ?|5 : Rien ! Je te souhaitais une bonne journée ! 😊|16 : C’est EXACTEMENT ce que dirait quelqu’un qui prépare quelque chose.|5 : W., tu veux un gâteau ?|16 : …à quoi ?
!9 -6,4 3|4 : Pif et Rigolo m’ont fait croire pendant 2 h que les pingouins ont des genoux.|9 : c’était la VRAIE des trois|8 : Je confirme. Ils ont des genoux.|4 : JE NE CROIS PLUS EN RIEN
!10 -7,2 5|2 : Frérot Tranquille m’a dit que J’ÉTAIS lent. Lui. À moi.|10 : j’ai mis trois jours à te l’écrire en plus|2 : J’ai mis une semaine à le lire.|8 : Votre dispute est la plus longue de l’histoire. 11 mots.
!13 -7,0 6|0 : Banane Studio a joué à mon jeu préféré. Ils ont mangé la notice.|13 : seulement la page 4|0 : LA PAGE 4 C’EST LES COMMANDES|13 : ah c’est pour ça
!17 -9,8 5|8 : Mister Billet a acheté mon émission en 90 secondes. Je l’ai rachetée en 60.|17 : I forgot to read the contract 😅|8 : Résumé du contrat : tu as perdu une valise.
!2 -6,6 3|6 : chouquette a parlé dans mon micro. j’ai plus de micro|2 : JE T’EN AI ENVOYÉ 12 !!!|6 : …ils sont arrivés. merci|2 : JE PEUX LES TESTER ?
S : On a demandé à 14 personnes si elles préfèrent Jean-Biceps ou un ascenseur. L’ascenseur gagne.|7 : L’ASCENSEUR N’A PAS DE CŒUR.|10 : il a une banquette
S : Voici pourquoi tout le monde parle du bonnet de Papy Manette (et pourquoi vous devriez aussi)|0 : C’EST MON BONNET. IL N’Y A PAS D’HISTOIRE.|S : Le numéro 6 va vous étonner.
!4 -8|S : Le phare de Maxi Concept est à vendre. On l’a visité. Il y a encore 12 candidats dedans.|4 : ILS SONT CENSÉS ÊTRE SORTIS|f : Bonjour, je suis candidat. Quel jour on est ?
!16 -9|S : Docteur W a été vu en train d’AIDER une dame à traverser. Nos équipes sont sous le choc.|16 : MENSONGE. Je la SUIVAIS. Elle marchait juste devant.|5 : C’est très gentil, W. 🌸|16 : ARRÊTE.
!11 5|S : Presse-Agrume a dit bonjour à tout l’immeuble. Même au 4e. Portrait d’un homme simple.|11 : C’était mon immeuble.|13 : nous aussi on dit bonjour et on a pas d’article
!14 8|S : Capitaine Zéro a récolté assez pour un scanner. Il a dormi 40 minutes en 54 heures. On lui a demandé pourquoi.|14 : Parce qu’il fallait un scanner.|7 : RESPECT. JE FAIS 54 POMPES. NON. 540.
1 : J’ai une info. Je ne peux RIEN dire. Mais elle est mouillée. 💦|4 : C’est sur moi ??|1 : Pourquoi tu demandes ça, bébé ?|4 : Pour rien.
1 : Qui a laissé un maillot rose dans la fontaine du studio de Presse-Agrume ? Répondez avant que JE réponde. 💦|11 : Il est à toi. Il y a ton nom.|1 : Oh. OK. Affaire classée.
1 : Ma source me dit qu’un très GRAND créateur mange ses pâtes froides. Au lavabo. Debout.|10 : assis sur le lavabo. nuance|1 : IL AVOUE.
1 : Je ne balance JAMAIS. Je mouille.|8 : Ça ne veut rien dire.|1 : C’est toi qui ne veux rien dire, Léo.
1 : Deux créateurs du top 10 se sont serré la main HIER. Sept secondes. J’ai chronométré. SEPT.|7 : C’ÉTAIT UN CONCOURS.|17 : I WON
1 : On m’a envoyé une photo de Fourchette. Il DORT. Dans un LIT. Sa carrière est FINIE.|15 : C’était un lit à clous.|1 : …t’es pas drôle.
1 : J’ai vu Papy Manette rire. Je répète. RIRE. À 14 h 12. J’ai deux témoins et un pigeon.|0 : Il y avait un pigeon ?|1 : C’est le pigeon qui m’a appelé.
0 : J’ai lu la notice en entier. 94 pages. Il manquait la page « allumer ».
0 : TROIS VIES. ON AVAIT TROIS VIES. Et on rangeait notre chambre avec.|10 : j’en ai une et elle est fatiguée
0 : J’ai soufflé dans la cartouche. Ma femme m’a demandé si ça allait. Ça va TRÈS bien.
2 : SALUT LES BEAUX GOSSES !!!|f : il est 6 h du matin|2 : SALUT LES BEAUX GOSSES DU MATIN !!!
2 : J’ai fini l’intro.|8 : Il a fallu six ans.|2 : Elle est bien, hein.
2 : Fourchette dort dans un arbre. Je lui ai crié bonne nuit. Il est tombé. Il va bien !!!
4 : Est-ce que quelqu’un connaît quelqu’un qui a un sous-marin ? C’est pour demain.|14 : Demain ?|4 : 8 h.
4 : J’ai dépensé 90 000 € dans une vidéo et mon chat a fait plus de vues que moi en éternuant.
5 : Aujourd’hui j’ai souri à une dame. Elle m’a demandé ce que je vendais. 🌸
5 : Rappel : tu as le droit d’être fatigué. Même le café se repose, entre deux cafés.|10 : merci je l’encadre|7 : NON.
6 : j’ai dormi. c’était pas mal. 6/10
6 : mon clavier a perdu sa touche e. jai ptt plus bsoin d’ll|0 : J’EN AI UNE DE 1987 SI TU VEUX
7 : 5 H. JE SUIS DEBOUT. LE SOLEIL, LUI, EST EN RETARD.
7 : J’AI MANGÉ MES ŒUFS. J’AI PORTÉ LE FRIGO. JE L’AI REPOSÉ. JE L’AI REPORTÉ.|12 : .|7 : PARDON.
8 : Résumé de ma journée : j’ai résumé celle des autres.
8 : La minute info : une minute est passée.
9 : L’un de nous deux a mangé tout le fromage. L’autre écrit ce message. Il a du fromage sur le clavier
9 : Vrai ou faux : Rigolo sait nager|1 : JE VIENS VÉRIFIER 💦|9 : faux. FAUX. SORTEZ-LE DE L’EAU
10 : j’ai failli tourner aujourd’hui|7 : FAILLI ?|10 : j’ai vu la caméra. on s’est regardés
10 : 30 millions d’abonnés et toujours personne pour me passer la télécommande
11 : Merci à tous. Je n’ai rien fait de spécial, c’était juste pour dire merci.|16 : SUSPECT.
11 : J’ai goûté un jus d’orange. Ce n’était pas de l’orange. J’ai porté plainte contre personne, mais j’y pense.
12 : .
12 : .|8 : Un œuf s’exprime. On décrypte : c’est un point.
13 : Lolo a acheté des talkies-walkies pour qu’on se parle|13 : on est dans la même pièce|13 : TERMINÉ
13 : on a essayé d’être sérieux pendant une vidéo entière. Elle dure 4 secondes
14 : Merci à tous ceux qui sont restés jusqu’au bout du live. Et pardon à celui qui s’est endormi sur sa touche P. On a lu tous tes P.
14 : 54 h de live. J’ai demandé son prénom à ma chaise. Elle a hésité.|5 : Va dormir. 🌸
15 : Défi du jour : tenir une journée sans défi.|15 : C’est horrible.|15 : J’ai tenu 11 minutes. Je suis sur un toit.
15 : Quelqu’un a déjà traversé un pays à reculons ? Je demande pour hier.
16 : MOUHAHAHA.|5 : Ça va, W. ?|16 : Oui, pardon, j’avais lu une bonne blague.
16 : J’ai joué les 14 personnages de ma dernière vidéo. Le numéro 9 est insupportable sur un tournage.
17 : I GAVE a car to a man who said « hello »!! He already had a car. Now he has TWO hello!!
17 : who wants a suitcase? 💰|13 : NOUS|17 : you must eat it|13 : …la petite ou la grande
18 : J’ai tondu.|2 : Quelle année. Quelle ANNÉE.
18 : Non.|8 : Le Retraité dit non. On ne sait pas à quoi. 9 millions de vues.
3 : Encore une belle journée pour AIDER ! Le lien de la cagnotte est là, et là, et là aussi. 😁|14 : Pour qui, cette fois ?|3 : Pour AIDER ! 😁
3 : J’ai offert un sandwich à un monsieur et je l’ai filmé sous six angles. La bonté, c’est six angles. 😁|5 : …
S : 7 signes que votre plante regarde vos vidéos sans vous
S : On a testé : vivre une journée comme Frérot Tranquille. Notre journaliste n’est jamais revenu.|10 : il est là. il est bien
S : Ce boulanger fait des croissants carrés. La France est coupée en deux. Les croissants aussi.
1 : Quelqu’un du top 5 a peur des canards. Je ne dirai pas qui. Il est grand. Il porte du orange. 💦|11 : C’étaient des OIES.
1 : J’étais caché dans une plante pendant 3 heures. La plante a été arrosée. J’ai TOUT entendu, mais mouillé. 💦|5 : C’était toi, dans mon ficus ??
1 : Docteur W a acheté un poisson rouge. Il l’a appelé « Vengeance ». J’ai le ticket. 💦|16 : C’est son NOM DE FAMILLE.
1 : Je lance un sondage. Qui ment ? A) Pif B) Rigolo C) moi 💦|9 : C|1 : BLOQUÉ.
1 : Capitaine Clavier a souri. En compétition. Le public a cru à une panne. 💦|6 : j’avais une poussière dans l’œil. et dans la bouche
1 : J’ai perdu mes lunettes de piscine. Je ne vois plus la vérité. Quelqu’un ? 💦|0 : Sur ton front.|1 : …publication sponsorisée.
1 : ALERTE COIFFURE chez Mister Billet. Il a changé de côté. De CÔTÉ. J’appelle tout le monde. 💦|17 : I PAID the wind
1 : Le Retraité a allumé la lumière de son garage à 23 h 04. Elle s’est éteinte à 23 h 06. IL REVIENT. 💦|18 : Je cherchais une ampoule.
S : On a rencontré la chaise de Capitaine Zéro. Elle n’a rien dit. Portrait.
S : Pourquoi Chouquette est peut-être le créateur le plus gentil d’Internet (lire en baissant le son)|2 : MERCI LES BEAUX GOSSES !!!
10 : quelqu’un peut liker à ma place|13 : fait|10 : merci je te rends ça un jour
11 : J’ai retrouvé ma première vidéo. On me voit chercher le bouton pendant six minutes.|0 : MOI AUSSI. HIER.
5 : J’ai fait une liste de tout ce qui va bien. Ligne 1 : la liste. 🌸
17 : I tried to buy the moon. They said « which one »|15 : Je peux aller la chercher.|17 : HOW MUCH
`.trim().replace(/\u00a0/g,' ').split('\n').map(l=>{const p=l.split('|').map(x=>x.trim());let v=null,ef=[];if(p[0][0]==='!'){const h=p.shift().slice(1);const m=h.split(',').map(x=>x.trim());v=+m[0].split(' ')[0];ef=m.map(x=>{const y=x.split(' ').map(Number);return y})}
 const t=p.map(x=>{const i=x.indexOf(' : '),a=x.slice(0,i).trim();return[a==='S'?'S':a==='f'?'f':+a,x.slice(i+3).replace(/ ([!?:;%€»])/g,'\u00a0$1')]});return{v:v!=null&&ef[0][1]<0?v:null,ef,t}});
/* ce que chaque créateur répond : [te soutient, se moque, te remercie, t'en veut] */
const VOIX={
 0:['Laissez-le tranquille. Il est jeune. Il a jamais connu la défaite sans sauvegarde.','GAME OVER. Et y a pas de « continuer ».','Merci petit. Je te prêterai une cartouche. La mauvaise.','Je note ton pseudo. Dans la notice. Page 94.'],
 1:['Moi je le crois. J’ai fouillé ses poubelles, il est clean, bébé. 💦','PLOUF. Je sors les serviettes. 💦','T’es un cœur. Je supprime une photo de toi. UNE.','Oh. OK. J’ai 340 photos de toi. Bonne nuit. 💦'],
 2:['TOUCHEZ PAS À MON BEAU GOSSE !!!','J’ai fait une vidéo pour toi. Je crie dedans. C’est de l’amour.','MERCI ! T’ES LE PLUS BEAU DES GOSSES !','Je suis triste. Je le dis fort, mais je suis triste.'],
 3:['Je lance une cagnotte pour lui ! 😁','Je lance une cagnotte contre lui ! 😁','Merci ! Tu veux donner aussi ? 😁','Je te pardonne. Devant six caméras. 😁'],
 4:['Je vous parie 100 000 € qu’il est innocent !!','J’en fais une série en 12 épisodes. BUDGET ILLIMITÉ.','MERCI !! Je t’envoie un hélicoptère !!','Tu es exclu de mon île. Elle arrive jeudi.'],
 5:['On a tous des jours sans. Courage. 🌸','Je suis très déçue. Mais avec le sourire. 🌸','Tu es une belle personne. Je t’envoie un café. 🌸','Ce n’était pas nécessaire. Je te souhaite quand même une journée. 🌸'],
 6:['il a rien fait. laissez-le jouer','gg wp. il est mort','merci. t’es dans l’équipe. remplaçant','signalé'],
 7:['IL TIENT DEBOUT. C’EST LE PRINCIPAL.','IL S’EST FAIT MAL TOUT SEUL. PAS ASSEZ D’ÉCHAUFFEMENT.','MERCI. VIENS. ON PORTE QUELQUE CHOSE.','TU ME DOIS 200 POMPES.'],
 8:['J’ai vérifié : c’est exagéré. En 90 secondes.','Résumé : c’est mal parti.','Merci. C’est noté, sourcé, daté.','Résumé de ta réponse : aïe.'],
 9:['deux vérités, un mensonge : il est sympa, il est innocent, il a de bonnes chaussures','on a trois anecdotes sur lui. LES TROIS SONT VRAIES','on t’aime. et ça c’est pas le mensonge','c’est qui déjà ? ah oui. le mensonge'],
 10:['laissez-le frère. ça passe tout seul. comme la vaisselle','aïe. moi je me rendors','merci frère. je me lève presque','j’allais te répondre mais flemme'],
 11:['Je le connais, il est très bien. On se calme.','C’est dommage. Vraiment. Bon courage à lui.','Merci, c’est vraiment gentil. Je n’oublie pas.','C’est ton avis, et je le respecte. Moins toi, mais je le respecte.'],
 13:['IL A RIEN FAIT|enfin si mais c’était drôle','on en fait une vidéo ? on en fait une vidéo','MERCI|Lolo te fait un cœur avec une banane','ok|Lolo dessine ta tête sur un œuf|ça va mal finir'],
 14:['On respire. On vérifie. Et on dort un peu, tous.','Il va falloir s’expliquer. Calmement. J’ai 54 heures.','Merci. Vraiment. Viens à notre prochain live.','C’était petit. On vaut mieux que ça.'],
 15:['J’ai fait pire. J’étais sur un âne.','Je relève le défi : survivre à ce drama à sa place.','Merci. Je grave ton nom sur une montagne. Petite.','On règle ça au sommet. J’ai déjà mon sac.'],
 16:['Il est INNOCENT. Je le sais. C’était MOI. MOUHAHA. …non mais il est innocent.','ENFIN un autre méchant. Bienvenue.','Merci. Dis-le à personne.','LISTE DES ENNEMIS. Numéro 15. Félicitations.'],
 17:['I LIKE HIM. here is a suitcase 💰','1 MILLION if he deletes his channel!!','THANK YOU!! you want a car?','no suitcase for you 😐'],
 18:['Il est bien, ce petit.','J’ai vu.','Merci.','Ah.']};
const DMOI={C:['Franchement, il n’a rien fait de mal','On a tous fait pire. Moi, mardi','Laissez-le respirer, il va s’expliquer','Je le connais, c’est quelqu’un de bien','On peut se calmer deux minutes ?','Moi, je l’aime bien. Voilà. C’est dit','Buvez un verre d’eau et relisez son message','Il a fait une erreur. Il a aussi fait 400 vidéos'],K:['Ça ne m’étonne pas DU TOUT','Quelqu’un a une capture ? Pour un ami','J’ai toujours su. Toujours','Et dire que je lui avais prêté un micro','C’est la goutte d’eau. J’avais déjà un seau','Allez, au suivant','Je dis ça, je dis rien. Mais je dis ça','Il me doit encore 12 €, au passage'],V:['Et sinon, vous avez mangé quoi ?','Je suis venu pour les commentaires','Moi je dis : égalité','Quelqu’un veut mon avis ? Non ? D’accord','J’ai lancé le pop-corn, vous m’attendez ?','Mon horoscope m’avait prévenu pour vous deux','Je propose un combat de polochons','Arbitre ! ARBITRE !']};
/* Baby Piscine est le seul à pouvoir poster des photos, et il le fait rarement */
const BIMG=[
 ['J’AI LA PHOTO. Frérot Tranquille. DEBOUT. Zoomez.',10,'<rect width="100" height="62" fill="#243250"/><path d="M8 40h50v14H8z" fill="#7a8a5a"/><path d="M8 28h10v26H8z" fill="#6a794c"/><path d="M70 22h12v34H70z" fill="#7a8a5a"/><circle cx="76" cy="15" r="7" fill="#c98a62"/><path d="M69 13c1-9 13-9 14 0z" fill="#17181b"/>',76,28,20,[[10,'j’allais m’asseoir'],[7,'PREMIÈRE FOIS. JE PLEURE.']]],
 ['PHOTO EXCLUSIVE. Un pigeon a volé les frites de Jean-Biceps. Il a COURU. Le pigeon a GAGNÉ.',7,'<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 46h100v16H0z" fill="#c9c2b0"/><ellipse cx="66" cy="22" rx="12" ry="7" fill="#8a8f98"/><path d="M60 18c-8-12 6-14 10-2z" fill="#6d727c"/><circle cx="78" cy="17" r="5" fill="#6d727c"/><path d="M83 17l6 2-6 2z" fill="#ffb02e"/><path d="M86 20h9l-2 10h-5z" fill="#e6002d"/><path d="M87 20v-6M90 20v-8M93 20v-6" stroke="#ffd23e" stroke-width="2"/><path d="M14 54c0-22 26-22 26 0z" fill="#ffb02e"/><circle cx="27" cy="30" r="8" fill="#e0a37c"/>',78,20,18,[[7,'IL AVAIT DES AILES. C’EST DU DOPAGE.'],[14,'Est-ce que le pigeon va bien ?']]],
 ['J’AI UNE PHOTO DE CHOUQUETTE LA BOUCHE FERMÉE. ELLE EXISTE.',2,'<rect width="100" height="62" fill="#2f6fe0"/><path d="M0 44h100v18H0z" fill="#17294a"/>'+enPied(figure('chouquette',0),50,112,112),50,45,13,[[2,'JE RESPIRAIS !!!'],[8,'Quatre secondes. Record battu.'],[2,'CINQ !!!']]],
 ['Voilà ce que j’ai trouvé garé devant chez Banane Studio. Je n’ai PAS de question. Enfin si. 40.',13,'<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 48h100v14H0z" fill="#8a8f98"/><path d="M18 38h64l-6-12H34z" fill="#e8553d"/><rect x="14" y="36" width="72" height="12" rx="4" fill="#e8553d"/><circle cx="30" cy="49" r="6" fill="#17181b"/><circle cx="70" cy="49" r="6" fill="#17181b"/><path d="M22 20c14 12 42 12 56-4l4 4C70 36 34 36 18 24z" fill="#ffd23e"/>',50,22,24,[[13,'c’est notre voiture de fonction'],[13,'Lolo conduit la banane'],[0,'EN MARCHE ARRIÈRE ?']]],
 ['PHOTO. Presse-Agrume. Au supermarché. Il fait la QUEUE. Comme un HUMAIN.',11,'<rect width="100" height="62" fill="#eceef1"/><path d="M0 48h100v14H0z" fill="#c9c2b0"/><g><path d="M14 56c0-20 18-20 18 0z" fill="#5b74c4"/><circle cx="23" cy="32" r="7" fill="#f0c3a4"/></g><g><path d="M42 56c0-20 18-20 18 0z" fill="#ff9a2e"/><circle cx="51" cy="32" r="7" fill="#f7cdb0"/><path d="M44 30c0-9 14-9 14 0z" fill="#6b4226"/></g><path d="M74 40h24v16H74z" fill="#6d727c"/>',51,40,18,[[11,'J’avais trois articles.'],[17,'you can BUY the store??'],[11,'Je voulais juste du beurre.']]]];

const FEL=['Je n’ai rien fait. Et si je l’ai fait, c’était l’année dernière.','Je prépare une vidéo d’explications. Elle durera 3 h. Elle n’expliquera rien.','(a changé sa photo de profil pour un carré gris)','Ce n’est pas moi, c’est mon équipe. Je n’ai pas d’équipe.'];
const cara=()=>Math.min(10,S.dw);
const drM=()=>(S.crisis?1-S.crisis.h*.006:1)*(1+.02*cara());
/* ---------- trois boutons, toujours les mêmes : Calmer, Clasher, Vanner ----------
 La bonne réponse dépend de la nature du drama : V c'est vrai · F c'est faux · R c'est ridicule · C un partenaire a mal agi */
const B3=[['C','Calmer'],['K','Clasher'],['V','Vanner']];
/* chances qu'un premier message suffise, avant l'effet du karma */
const DRB={V:{C:.95,K:.25,V:.55},F:{C:.3,K:.95,V:.6},R:{C:.55,K:.25,V:.95},C:{C:.95,K:.5,V:.25}};
/* [ton message, réaction si ça passe, réaction si ça rate] */
const DRT={
 V:{C:[['Oui, je l’ai fait. C’était nul. Pardon.','Bon. Au moins il assume.','Il a dit pardon en lisant. On voit ses yeux bouger.'],['Je répare. Pour tous ceux que ça a touchés.','Il a remboursé ma tante. Je sais plus quoi dire.','Il répare avec du scotch. On le voit, le scotch.'],['Pardon. C’est tout. Pas de « mais ».','Des excuses SANS le mot « mais » ? C’est légal ?','J’attendais le « mais ». Je l’attends encore.'],['Posez tout. Je réponds à tout, même à Kev1n.','Il a répondu à Kev1n. Pendant 40 minutes. Respect.','Il a répondu à tout, sauf à la question.']],
  K:[['C’est FAUX. Qui raconte ça ? Qu’il se montre.','Il avait l’air sûr de lui. Bon.','Une preuve est sortie 11 minutes plus tard.'],['Vous êtes jaloux. Tous. Même toi, Josiane.','Josiane se tait. C’est un signe.','Josiane a le dossier complet. Avec des onglets.'],['Mon compte a été piraté. En 2019. Et hier.','Moi aussi j’ai été piraté une fois. Force.','Le pirate a la même écharpe que toi.'],['C’est le stagiaire. Il s’appelle Théo. Voyez avec Théo.','Pauvre Théo. Enfin, méchant Théo.','THÉO N’EXISTE PAS.']],
  V:[['J’ai fait pire. Vous n’êtes pas prêts.','J’ai ri. Je suis encore fâché, mais j’ai ri.','Il rigole. IL RIGOLE. Mon pouce tremble.'],['Ma défense : j’avais faim.','C’est la seule excuse que j’accepte.','C’est ça, sa défense ? Un sandwich ?'],['Je quitte Internet. Je reviens dans 4 minutes.','4 minutes pile. Il a tenu parole.','C’est pas le moment de rire. (412 000 personnes)'],['Nouveau t-shirt : « OUI, C’ÉTAIT MOI ».','J’en ai pris deux. Je suis contre, mais deux.','Attends. Il VEND quelque chose, là ?']]},
 F:{C:[['Pardon si ça a blessé quelqu’un. Même si c’est faux.','Il s’excuse pour rien. Quelle classe.','S’il s’excuse, c’est que c’est vrai. LOGIQUE.'],['Je comprends votre colère. Moi aussi, je suis perdu.','Bon. Il a l’air perdu. On le laisse.','« Je comprends ». Donc il AVOUE.'],['Je vais réfléchir à ce que je n’ai pas fait.','C’est profond. Je crois.','Réfléchir ? Un innocent ne réfléchit pas !'],['Excuses officielles, au cas où.','Au cas où. C’est poli.','AU CAS OÙ ? Donc il y a un CAS.']],
  K:[['C’est faux. Voilà la preuve, en grand, pas floue.','Ah oui. En grand, c’est pas pareil.','Ta preuve est à l’envers.'],['Ta source, c’est ton cousin. Et ton cousin ment.','LE COUSIN A SUPPRIMÉ SON COMPTE.','Le cousin répond. Il a un classeur.'],['Dis-le en face. Je suis en direct dans 2 minutes.','Il est venu. L’autre non. Affaire classée.','L’autre est venu. Avec un micro. Et un chien.'],['Montre la vidéo. Allez. On attend. On a pris des chaises.','Toujours pas de vidéo. J’ai usé ma chaise.','Quelqu’un a fait une fausse vidéo. Elle est très bien faite.']],
  V:[['Exact. Et je suis aussi trois ratons laveurs.','Team ratons laveurs.','Il ne NIE PAS les ratons laveurs.'],['Vous avez oublié le pire : je mets le lait avant les céréales.','OK, LÀ c’est grave. Le reste, on s’en fiche.','Il détourne l’attention. Avec du LAIT.'],['Je confirme tout. Surtout ce qui est faux.','Bien envoyé. Je range ma fourche.','Il CONFIRME. Captures faites.'],['Mon avocat est un canard. Il dit « coin ».','Le canard a gagné.','LE CANARD NE RÉPOND PAS À LA QUESTION.']]},
 R:{C:[['Je ne voulais blesser personne. Vraiment personne.','Bon. C’est mignon. On range les fourches.','Il s’excuse POUR ÇA ? C’est donc grave ?'],['J’ai consulté des experts. Je vais faire mieux.','Des experts ! Pour ça ! Respect.','Quels experts ? ON VEUT LES NOMS.'],['Vidéo d’excuses en ligne. 22 minutes. Pull gris.','J’ai pleuré à 14 min 30.','22 minutes. Pour ÇA. Je suis encore plus fâché.'],['Je vous ai entendus. Je grandis.','Il grandit. C’est beau.','« Je grandis ». Avec un piano derrière. Au secours.']],
  K:[['Vous n’avez rien d’autre à faire ? Sérieusement ?','…non. J’avoue. Rien d’autre.','SI. MAIS ON A CHOISI ÇA.'],['Le premier qui commente est bloqué.','J’ai rien commenté. Je respire à peine.','Il a bloqué sa propre mère.'],['Je porte plainte contre Internet.','Internet a eu peur. Un peu.','Internet a pris un meilleur avocat.'],['C’est vous, le problème. Vous, là. Au fond.','Je suis au fond. Il a raison.','LE FOND S’ORGANISE.']],
  V:[['Conférence de presse à 18 h. Venez avec un goûter.','J’ai apporté des madeleines. Je suis plus fâché.','Il n’y avait PAS de goûter.'],['C’était un test. Vous avez tous échoué.','J’ai ri. Affaire classée.','UN TEST ? On est des hamsters ?'],['Prochain scandale : je respire par le nez.','PAR LE NEZ ??? Je m’abonne.','Ça, on le savait. On a un fil dessus.'],['Votez. Option 1 : la prison. Option 2 : une pizza.','La pizza gagne à 94 %.','La prison gagne. De peu, mais elle gagne.']]},
 C:{C:[['Je ne savais pas. Je retire nos vidéos.','Il a tout retiré. Même les miniatures. Propre.','Il en a oublié une. Celle avec le câlin.'],['Je pense à ceux que ça a blessés. Et je leur envoie des sous.','Il a vraiment envoyé l’argent. J’ai vérifié.','Il a envoyé 4 €. J’ai vérifié aussi.'],['J’aurais dû vérifier. Je vérifierai.','Bon, il pouvait pas deviner. Enfin, un peu.','Vérifier quoi ? Tout le monde le SAVAIT.'],['Je savais qu’il était bizarre. Pas à ce point.','Merci. Quelqu’un parle normalement.','DONC TU SAVAIS.']],
  K:[['C’est lui, le problème. Moi, je tenais la caméra.','J’avoue. Il tenait juste la caméra.','On te voit DANS la vidéo. Qui tenait la caméra ?'],['Qui ? Jamais vu. Joli prénom, sinon.','Moi aussi j’oublie les gens.','Vous avez 4 heures de vidéo ensemble. 4 HEURES.'],['Je l’ai toujours trouvé nul. TOUJOURS.','Enfin quelqu’un qui le dit.','« Mon frère de cœur », tu disais. En mars.'],['Rends-moi mon pull, et ne m’appelle plus.','L’histoire du pull m’a convaincu.','Il a répondu. Il porte le pull.']],
  V:[['J’ai mis un rond flou sur ma tête. Problème réglé.','C’est tellement mal fait que je pardonne.','On te reconnaît à la voix. Et au prénom, en gros.'],['Quelqu’un cherche un partenaire ? J’ai une place libre.','La place est partie en 4 secondes. On a ri.','Des gens sont tristes, et lui, il recrute.'],['Je le connaissais peu. Surtout depuis ce matin.','« Depuis ce matin ». Bien joué.','Trop tôt. Beaucoup trop tôt.'],['Je mets sa chaussette aux enchères. Mise à prix : 90 €.','91.','Il VEND une chaussette. Pendant le drama.']]}};
const LEC={V:'c’était vrai, il fallait calmer',F:'c’était faux, il fallait clasher',R:'c’était ridicule, il fallait vanner',C:'c’était grave, il fallait calmer'};
const BEST={V:'C',F:'K',R:'V',C:'C'},VB={C:'calmé',K:'clashé',V:'vanné'};
const BZN='RRRRRRRRRRVRRRRRVVVVVVFFFFFFF',LKN='RRVRVRRVRRFFF';
const nat=c=>c.k==='moi'?'V':c.k==='col'?'C':c.k==='oeuf'?'R':c.k==='buzz'?BZN[c.b]||'R':LKN[LEAK.indexOf(c.w)]||'R';
const drP=t=>S.crisis?.log.length?1:Math.max(.08,Math.min(.98,DRB[nat(S.crisis)][t]+(S.karma-50)*.005));
const drCost=()=>Math.min(S.cash,Math.max(5,cashR()*45)),drSell=()=>Math.max(25,cashR()*110);
const tri=(f)=>`<div class="tri">${B3.map(([k,n])=>`<button class="t${k}" data-a="${f(k)}">${n}</button>`).join('')}</div>`;
const tagN=()=>String(S.name).replace(/[^\p{L}\p{N}]/gu,'')||'Toi';
const dg=x=>(x<0?'−':'+')+Math.max(1,Math.round(Math.abs(x)))+'°';
const kSg=k=>(k>0?'+':'−')+Math.abs(k).toLocaleString('fr-FR',{maximumFractionDigits:1})+' karma';
/* ---------- le fil ---------- */
function feed(a,x,o={}){S.feed.unshift({a,x,at:now(),e:'',...o});S.feed.length=Math.min(DRA.feed,S.feed.length);if(R.app==='ra'&&!$('modal').innerHTML&&R.rtab!=='d')show('ra')}
const raAlive=(but=[])=>CR.map((_,i)=>i).filter(i=>i!==12&&!but.includes(i)&&!(i===3&&S.pr.fall)&&(i!==13||S.enz.st>=2)&&!hot(i));
/* ---------- publier ---------- */
const raOk=i=>i==='S'||i==='f'||(i===13?S.enz.st>=2:i!==3||!S.pr.fall);
const fanN=()=>pick(NM);
const bigs=()=>raAlive([1]).filter(i=>VOIX[i]);
const vx=(i,k)=>String(VOIX[i][k]).replaceAll('|',' ');
/* une conversation écrite d'avance entre créateurs, avec ses effets sur le classement */
function plotGo(i){const q=PLOTS[i],e=[];for(const [c,p] of q.ef){if(!raOk(c))continue;if(c!==13)S.cf[c]=CR[c].f*(1+p/100);e.push(CR[c].n+' '+(p>0?'+':'−')+Math.abs(p)+' %')}
 feed(q.t[0][0]==='f'?fanN():q.t[0][0],q.t[0][1],{i:q.v??undefined,e:e.length?'Abonnés : '+e.join(', '):'',rp:q.t.slice(1).map(([a,x])=>[a==='f'?fanN():a,x])});if(q.ef.length)ranks(1)}
function feud(){const ok=PLOTS.map((q,i)=>i).filter(i=>PLOTS[i].t.every(x=>raOk(x[0]))&&!(PLOTS[i].v!=null&&hot(PLOTS[i].v))),la=S.feed.slice(0,3).map(p=>p.a);
 /* Baby Piscine publie plus que les autres, Supérette de temps en temps, et une photo presque jamais */
 const u=Math.random(),W=l=>l.filter(i=>!la.includes(PLOTS[i].t[0][0])||PLOTS[i].t[0][0]===1);
 if(u<.018){const l=BIMG.map((_,i)=>i).filter(i=>raOk(BIMG[i][1])&&!S.seen['bi'+i]);if(l.length){const i=pick(l),b=BIMG[i];S.seen['bi'+i]=1;return feed(1,b[0],{im:i,rp:b[6]})}}
 const sel=u<.19?ok.filter(i=>PLOTS[i].t[0][0]===1):u<.27?ok.filter(i=>PLOTS[i].t[0][0]==='S'):u<.66?ok.filter(i=>PLOTS[i].ef.length&&PLOTS[i].t[0][0]!=='S'):ok.filter(i=>!PLOTS[i].ef.length&&typeof PLOTS[i].t[0][0]==='number');
 const l=W(sel).length?W(sel):sel;if(l.length)plotGo(+oldest(l.map(i=>'plz'+i)).split('z').pop())}
/* des créateurs réagissent à ton drama : plus ton karma est bon, plus ils te soutiennent */
function reacs(n,but=[],good=S.karma/100){return shuffle(bigs().filter(i=>!but.includes(i))).slice(0,n).map(i=>[i,vx(i,Math.random()<good?0:1)])}

/* ---------- un drama commence ---------- */
function drStart(k,o={}){if(S.crisis)return;S.news=k==='moi'?1:k==='ex'?3:S.news;if(k!=='oeuf')S.seen.crisis1=1;const h=Math.max(24,Math.min(86,46+(50-S.karma)*.35+S.dirt.length*(k==='moi'?4:1)-cara()*2+rnd(-5,8)+(k==='buzz'?-6:0)));
 S.crisis={k,w:'',h,mx:h,t:now(),r:0,rd:0,c:{C:0,K:0,V:0},s:{f:0,k:0,e:0},g:freshI('tg',TEND),log:[],...o};if(k!=='oeuf'){const c=S.crisis,l=bigs();c.a=k==='ex'?'x':k==='col'?'S':Math.random()<.35?1:Math.random()<.2?'S':pick(l.length?l:[1]);if(S.riv!=null&&(k==='moi'||k==='buzz')){if(raAlive().includes(S.riv)&&VOIX[S.riv]){c.a=S.riv;c.rv=1}S.riv=null}c.rp=reacs(c.rv?2:3,[c.a,c.i]);if(c.rv)c.rp.unshift([c.a,vx(c.a,3)])};beep(180,.4,'square',.04);if(k!=='oeuf'){if(enzLa()&&on('gh')&&!R.live&&!R.gl)gDit('dr',Math.random()*3|0);else notify('ra',plain(crWho())+' parle de toi',plain(crTitle()))}if(['home','ra'].includes(R.app))show(R.app)}
const crTitle=()=>{const c=S.crisis;return(c.k==='moi'?(c.a===1?'J’AI UN DOSSIER. @{n} a ':'Petit rappel : @{n} a ')+c.w:c.k==='oeuf'?'Un ŒUF, n° 1 mondial ? Il ne sait même pas lire !':c.k==='buzz'?BUZZ[c.b]:c.k==='col'?CR[c.i].n+' '+c.w+'. Et @{n} a tourné avec lui':'J’ai travaillé pour @{n}. Je raconte tout : '+c.w).replaceAll('{n}',esc(S.name))};
const crWho=()=>S.crisis.a==='x'?S.crisis.n:raN(S.crisis.a);
const crStart=()=>{const d=pick(S.dirt);if(d)drStart('moi',{w:d.w})};
function silence(q){const c=S.crisis;if(!c)return;drClose();const l=lose(4*lossM());karma(-3,'Parti en plein drama');feed('S','@{n} a disparu en plein drama. On a demandé à 14 personnes de finir ses phrases',{rp:reacs(2,[],.3),e:'−'+fmt(l)+' abonnés · −3 karma'});R.crCd=now()+48e4;if(!q&&['home','ra'].includes(R.app))show(R.app)}
/* ce qui est réglé ne ressort plus */
function drClose(){const c=S.crisis;S.crisis=null;R.drT=0;if(c.k==='moi')S.dirt=S.dirt.filter(d=>d.w!==c.w);if(c.k==='col'){S.cg[c.i]=0;if(c.c.C)S.vlist=S.vlist.filter(v=>v.d!==c.i)}}
function drEnd(ok){const c=S.crisis,T0=plain(crTitle()),n=c.log.length;drClose();closeS();let h;const dit=c.log.length?`<div class="rrs">${raR([['me',c.log.at(-1).me],[c.log.at(-1).a,c.log.at(-1).re]])}</div>`:'';
 if(ok){const n1=n===1,b0=c.log[0]?.b,N=nat(c),L=cara(),k0=S.karma,F=fans(),f=F*((.008+.03*c.mx/100)*(n1?1:.2)*(c.c.K?1.5:c.c.V?1.2:1)-c.s.f),e=c.s.e;
  f>=0?spread(f):lose(-f/F*100);if(c.s.k)karma(c.s.k,'Drama '+(VB[c.log.at(-1)?.b]||'géré'));if(e>0)earn(e);else if(e<0)S.cash=Math.max(0,S.cash+e);S.dw++;const up=cara()>L,dk=Math.round((S.karma-k0)*10)/10;
  if(c.c.K&&typeof c.a==='number'&&c.a!==1&&VOIX[c.a])S.riv=c.a;
  const bil=[(f<0?'−':'+')+fmt(Math.abs(f))+' abonnés',...(dk?[kSg(dk)]:[]),...(Math.abs(e)>=1?[(e<0?'−':'+')+eur(Math.abs(e))]:[])];
  feed('me',c.log.at(-1)?.me||'Voilà. On passe à autre chose.',{rp:reacs(3,[],n1?.95:.6),e:bil.join(' · ')});chime();
  h=`<h2>${n1?'Drama éteint':'Drama éteint, mais ça a chauffé'}</h2><p>${b0===BEST[N]?'Tu as '+VB[b0]+' au bon moment.':n1?'Tu as '+VB[b0]+', et c’est passé. De justesse.':'Tu as '+(VB[b0]||'attendu')+', mais '+LEC[N]+'.'}${c.s.m?' Ta vanne est devenue un t-shirt. Il se vend.':''}${S.riv!=null?' '+raN(S.riv)+' n’a pas aimé. Il s’en souviendra.':''}</p>${raC(bil.join(' · ')+' · '+(up?'+1 carapace':''))}${dit}${up?'<p class="note">Une carapace plus solide, c’est +2 % de croissance pour toujours.</p>':''}<button class="btn big" data-a="shut">Reprendre</button>`}
 else{const l=lose(DRA.annule*lossM());karma(-8,'Annulé par Internet');S.dl++;S.mood.L=now()+3e5;feed(1,'C’est officiel : @{n} est ANNULÉ. Jusqu’à jeudi. J’ai vu ses valises. Elles pleuraient. 💦',{rp:reacs(3,[1],.12),e:'−'+fmt(l)+' abonnés · −8 karma'});beep(140,.5,'square',.05);
  h=`<h2>Tu es annulé</h2><p>${n?'Tu t’es arrêté en plein milieu.':'Tu n’as rien dit. Internet a parlé pour toi.'} Le drama est monté à 100°.</p>${raC('−'+fmt(l)+' abonnés · −8 karma · −30 % de croissance pendant 5 min')}<p class="note">Plus ton karma est haut, moins un drama démarre fort, et plus on te croit.</p><button class="btn big" data-a="shut">Jeudi, ça ira mieux</button>`}
 R.crCd=now()+6e4;save();if(R.live)return;if(R.app==='ra'||R.app==='home')show(R.app);if(R.app==='ra')sheet(h);else notify('ra',ok?'Drama éteint':'Tu es annulé',ok?'Les curieux sont restés.':'−8 karma, et la croissance ralentit 5 minutes.')}
function drTick(dt,n){if(!on('ra'))return;const c=S.crisis;
 if(c){if(R.live)return;const w=c.rd>n-dt*1e3-400&&c.rd<=n;c.h=Math.min(100,c.h+DRA.monte*dt);c.mx=Math.max(c.mx,c.h);if(c.h>80&&!c.w8){c.w8=1;if(R.app!=='ra')notify('ra','Ton drama chauffe','Réponds sur Ratio, avant que ça déborde.')}if(c.h>=100)return drEnd(0);if(c.z&&n>c.z)return drEnd(1);if(w&&R.app==='ra'&&!c.z&&!$('modal').innerHTML)show('ra');return}
 S.karma>50&&(S.karma-=(S.karma-50)*25e-5*dt);           /* Internet oublie vite le bien que tu fais */
 if(!S.feed.length)for(let i=0;i<5;i++){feud();if(S.feed[0])S.feed[0].at-=(5-i)*14e4}
 if(!R.fdT)R.fdT=n+rnd(1,2)*6e4;if(n>R.fdT&&!R.live){R.fdT=n+rnd(...DRA.feu)*6e4;feud()}
 if(R.live||S.peak<DRA.min||$('modal').innerHTML||R.anim||S.q&&qs()?.live)return;
 if(S.glx||R.gl)return;                               /* un drama ne coupe pas Glaude */
 if(!S.seen.dr1){S.seen.dr1=1;return drStart('buzz',{b:0,h:38,mx:38})}
 if(S.pr.oe)return;                                      /* on laisse respirer après Monsieur Sympa */
 if(!R.drT)R.drT=Math.max(R.crCd||0,n)+rnd(...DRA.base)*6e4*Math.max(.6,Math.min(1.8,S.karma/50));
 if(n>R.drT){R.drT=0;S.dirt.length&&Math.random()<.35+S.dirt.length*.1?crStart():drStart('buzz',{b:freshI('bz',BUZZ)})}}
/* ---------- l'écran ---------- */
const raAv=a=>typeof a==='number'?`<span class="av">${face(a)}</span>`:a==='me'?`<span class="av">${moi('duck')}</span>`:a==='S'?`<span class="av" style="background:#e8553d"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M12 26h36l-5 22H17z" fill="#fff"/><path d="M20 26 28 12M40 26 32 12" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><path d="M24 32v10M30 32v10M36 32v10" stroke="#e8553d" stroke-width="3.500" stroke-linecap="round"/></svg></span>`:`<span class="av" style="background:${['#5b74c4','#2f7d6b','#a8532c','#7b4dff'][String(a).length%4]}">${esc(String(a)[0].toUpperCase())}</span>`;
const raN=a=>typeof a==='number'?CR[a].n:a==='me'?'@'+esc(S.name):a==='S'?'Supérette':esc(a);
const ago=t=>{const s=(now()-t)/1e3;return s<60?'à l’instant':s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j'};
const cnt=(p,k)=>fmt(Math.max(3,((Math.floor(p.at/10)*k)%97+10)*Math.min(400,3+(now()-p.at)/4e3)));
const nm_=x=>esc(jetons(x)).replaceAll('{n}',esc(S.name));
const raR=(l)=>l.map(([a,x])=>`<div class="rr">${raAv(a)}<p><b>${raN(a)}</b> ${nm_(x)}</p></div>`).join('');
/* les conséquences, comme à la fin d'une conversation Ghosted : une phrase, puis des pastilles.
 Marche aussi avec les anciens textes gardés dans la sauvegarde (« Bilan : +3 k abonnés, −4 karma, … ») */
const raC=(...t)=>{const mots=[],ch=[];for(const x of t.filter(Boolean)){const ab=/^Abonnés\s*:/.test(x);for(const q of x.replace(/^(Bilan|Abonnés)\s*:\s*/,'').split(/, | · /)){if(!q)continue;const g=q.match(/([+−])\s?\d/);g?ch.push([g[1]==='+'?'pos':'neg',esc(q)+(ab?' d’abonnés':'')]):mots.push(q)}}
 return mots.length||ch.length?`<div class="ctx rac">${mots.map(q=>`<span>${esc(q[0].toUpperCase()+q.slice(1))}.</span>`).join(' ')}${ch.length?tchips(ch):''}</div>`:''};
const raP=p=>{const live=p.i!=null&&!p.c&&now()-p.at<9e5&&CR[p.i],m=p.m&&S.msgs.find(z=>z.id===p.m&&z.a==null),l=p.rp||[],op=R.rx===p.at,im=p.im!=null?BIMG[p.im]:null;
 return `<article class="rp">${raAv(p.a)}<div><p class="rh"><b>${raN(p.a)}</b> · ${ago(p.at)}</p><p>${nm_(p.x)}</p>${im?`<svg class="rim" viewBox="0 0 100 62" role="img" aria-label="Photo volée">${im[2]}<circle cx="${im[3]}" cy="${im[4]}" r="${im[5]}" fill="none" stroke="#ff1f3d" stroke-width="2.500"/></svg>`:p.ph!=null?spotP(p.ph):''}${raC(p.e)}
 ${p.v?`<div class="drr ${p.v}" role="status"><b>${p.vt}</b>${raC(p.b)}</div>`:''}${op?`<div class="rrs">${raR(l)}</div>`:p.v?`<div class="rrs">${raR(l.slice(Math.max(0,l.map(q=>q[0]).lastIndexOf('me'))))}</div>`:''}${p.v?'':raC(p.b)}${live&&R.ry===p.at?tri(k=>'ract:'+k+'-'+p.at):''}
 <div class="ra">${l.length?`<button data-a="rex:${p.at}" aria-expanded="${op}">${op?'Masquer les réponses':'Lire '+(l.length>1?'les '+l.length+' réponses':'la réponse')}</button>`:''}${m?`<button class="k" data-a="rarep:${p.m}">Répondre</button>`:live&&R.ry!==p.at?`<button class="k" data-a="rry:${p.at}">Répondre</button>`:''}<span aria-hidden="true">♥ ${cnt(p,13)}</span></div></div></article>`};
function drCard(){const c=S.crisis;if(!c)return'';const w=c.rd>now();
 return `<section class="dra"><small>Tendance n° 1 · ${c.k==='oeuf'?'#UnŒufSérieux':TEND[c.g].replace('{n}',esc(tagN()))}</small><div class="drt"><div class="thm" role="img" aria-label="Température du drama"><div class="tub"><i id="thi" style="height:${c.h}%"></i></div><div class="bul"><b data-t="drh"></b></div></div><div><div class="rr big">${raAv(c.a==='x'?c.n:c.a)}<p><b>${crWho()}</b> ${crTitle()}</p></div></div></div>
 ${c.log.slice(-1).map(l=>`<div class="drr ${l.d<0?'g':'b'}" role="status"><b>${l.d<0?'Ça passe !':'Raté, ça chauffe'}</b><em>${l.d<0?'Drama éteint':'+'+Math.round(l.d)+'°'}</em>${l.fx?raC(l.fx):''}</div><div class="rrs">${raR([['me',l.me],[l.a,l.re]])}</div>`).join('')}
 <button class="rmo" data-a="rex:1" aria-expanded="${R.rx===1}">${R.rx===1?'Masquer les réponses':'Lire les '+(c.rp.length+c.log.length*2)+' réponses'}</button>
 ${R.rx===1?`<div class="rrs">${raR(c.rp)}${raR(c.log.slice(0,-1).flatMap(l=>[['me',l.me],[l.a,l.re]]))}</div>`:''}
 ${c.z?'<p class="wt">Internet passe à autre chose…</p>':w?'<p class="wt" data-t="drw"></p>':tri(k=>'dre:'+k)}</section>`}
const freqT=()=>{const m=1+17*Math.max(.6,Math.min(1.8,S.karma/50));return'environ toutes les '+Math.round(m)+' min'};
function dossier(){const L=lvl(),k=LV[L],pc=x=>x===1?'normal':(x>1?'+':'−')+Math.round(Math.abs(x-1)*100)+' %',b=S.karma-50;
 return `<h3>${k.n}, karma ${Math.round(S.karma)} sur 100</h3><div class="kbar">${LV.map((l,i)=>`<i class="${i===L?'on':''}" style="background:${l.col}"></i>`).join('')}<b style="left:${S.karma}%;border-top-color:#0f1115"></b></div><p>${k.d}</p>
 <h3>Ce que ton karma change</h3><div class="tiles"><div>Un drama<b>${S.peak<DRA.min?'à partir de '+fmt(DRA.min)+' abonnés':freqT()}</b></div><div>On te croit<b>${S.karma>=75?'presque toujours':S.karma>=50?'souvent':S.karma>=25?'parfois':'rarement'}</b></div><div>Abonnés perdus<b>${pc(k.loss)}</b></div><div>Croissance<b>${pc(k.g)}</b></div><div>Tarif des pubs<b>${pc(k.fee)}</b></div></div>
 <p class="note" style="margin-top:8px">Au-dessus de 50, ton karma redescend doucement : Internet oublie vite le bien.</p>
 <h3>Tes casseroles</h3>${S.dirt.length?`<p class="note">Un jour, quelqu’un ressortira que tu as :</p>${S.dirt.map((d,i)=>`<div class="row" style="grid-template-columns:1fr auto"><p style="color:inherit;font-weight:600">${esc(d.w)}</p><button class="btn" data-a="aveu:${i}">Avouer</button></div>`).join('')}<p class="note" style="margin-top:8px">Avouer coûte ${fmt(fans()*.012)} abonnés, et l’affaire ne pourra plus jamais ressortir.</p>`:'<p class="note">Aucune. Il te reste les bad buzz pour rien, et les créateurs avec qui tu as tourné.</p>'}
 <h3>Carapace : niveau ${cara()} sur 10</h3><p class="note">Un niveau par drama géré : croissance +2 % pour toujours. Gérés : ${S.dw}. Annulé : ${S.dl} fois.</p>
 <h3>Derniers changements</h3>${S.klog.length?S.klog.map(x=>`<div class="stat"><span>${esc(x.w)}</span><b style="color:${x.d>0?'#0c5c34':'#96141d'}">${kSg(x.d).replace(' karma','')}</b></div>`).join(''):'<p class="note">Rien pour l’instant.</p>'}<p class="note" style="margin-top:8px">Pubs acceptées ces 10 dernières minutes : ${adsN()}. À partir de la 3e, tu perds du karma et des abonnés.</p>`}
