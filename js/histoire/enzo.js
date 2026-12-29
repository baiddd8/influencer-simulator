/* ========== L'HISTOIRE D'ENZO ==========
 Étapes (S.enz.st) : 0 dans l'équipe · 1 il vient de partir · 2 Banane Studio monte · 3 il t'a dépassé, les piques
 · 4 on attend Maman · 5 retrouvailles acceptées · 6 réconciliés. Tous les textes et réglages sont ici. */
const ENZ={
 /* objectif : combien de fois ta taille ils atteignent · piques : nombre de vidéos sur toi · retour : part des abonnés perdus que tu récupères */
 voies:{vire:{top:1.5,piques:4,retour:1.9},part:{top:1.35,piques:3,retour:1.6},aide:{top:1.2,piques:2,retour:1.4}},
 agace:[5,8],pique:[6,9],lance:2,montee:9};
const B=13;
/* une conversation de groupe, ligne par ligne : E Enzo · L Lolo · M Maman · S info du groupe · R réaction posée sur ta bulle */
const WHO={E:'Enzo',L:'Lolo',M:'Maman',S:'Groupe',R:'React'};
const G=(...l)=>l.map(x=>`<b>${WHO[x[0]]} :</b> ${x.slice(2)}`).join('<br>');
const ST=(k,n,c,x,o,say,av)=>{MK[k]={k,n,c,t:[9,9],x,o:o.map(q=>[q]),av};SAY[k]=say.flatMap(y=>[y,y])};
/* messages d'Enzo quand il est encore là */
const VIR=['Il faut qu’on parle, Enzo',0,0,0,'Tu as ouvert le dossier « Enzo ». Il y a mis des autocollants.'];
const agace=(k,x,a,b,sa,sb)=>ST(k,'Enzo','#2fa7c4',[x],[a,b,VIR],[sa,sb,['Enzo, il faut qu’on parle','Ouh là. La voix sérieuse.']],'cousin');
agace('enA1','J’ai changé ta photo de profil. C’est mon pied. C’est de l’art.',['Laisser son pied',0,2,-.6,'400 personnes ont liké le pied.'],['Remettre ta photo',0,-1,0,'Il a mis l’autre pied à la place.',undefined,'L'],['Ok, c’est de l’art','Je savais que t’étais ouvert d’esprit'],['Je remets la mienne tout de suite','Dommage. Mon pied faisait plus de vues.']);
agace('enA2','Je veux mon nom AVANT le tien dans l’intro. C’est l’ordre alphabétique.',['Accepter',0,3,-.7,'L’intro dure maintenant 48 secondes. Dont 40 de « Enzo ».'],['Refuser',0,-3,0,'Il a dit ton nom à l’envers toute la semaine.',undefined,''],['Si tu veux, mais vite fait','VITE FAIT ? J’ai prévu un orchestre'],['Non. C’est ma chaîne.','« C’est ma chaîne ». Tu t’entends ?']);
agace('enA3','Lolo est au studio. Oui, LE Lolo. Il a encore des idées. Il est dans ton lit.',['Écouter ses idées',0,2,15,'Il y avait 74 idées. Une seule sans explosion.',undefined,'L'],['Le renvoyer chez lui',0,-3,0,'Il est parti avec ton chargeur.'],['Vas-y, je t’écoute','ALORS. Idée numéro 1 : une banane.'],['Lolo rentre chez lui, maintenant','Il dit que t’es pas marrant. Moi j’ai rien dit.']);
agace('enA4','J’ai commandé un truc avec ta carte. Une banane. De 3 mètres. Gonflable.',['La garder',-70,2,20,'Elle prend toute la pièce. Elle a déjà ses fans.'],['Exiger un remboursement',-10,-4,0,'Il a remboursé en tickets de cantine.'],['Bon… elle est où, cette banane ?','Dans l’entrée. On peut plus ouvrir la porte.'],['Tu me rembourses tout, Enzo','En combien de fois ? Mille ?']);
agace('enA5','J’ai répondu à une interview à ta place. T’inquiète, j’ai été naturel.',['Assumer ses propos',0,1,-.8,'Tu as « donc » peur des pigeons. Depuis toujours.'],['Tout démentir',0,-4,12,'Démentir a pris plus de temps que l’interview.',undefined,'L'],['Bon, on dira que c’est moi','T’es le meilleur. Au fait, t’as peur des pigeons.'],['Tu ne parles plus JAMAIS à ma place','Ils ont mis ma photo avec ton nom. C’était stylé.']);
/* la démission */
ST('enR','Enzo','#2fa7c4',['Bon. Je t’écris, je t’écris, je t’écris. Zéro emoji. MÊME PAS UN POUCE. Tu sais quoi ? Je suis un GÉNIE, moi. Lolo le dit aussi. Tu veux me garder ? C’est {p1}. Sinon je monte ma chaîne avec Lolo.'],
 [['Le retenir',0,0,0,''],['L’aider à se lancer',-90,8,0,'Tu leur as offert un micro. Ils l’ont appelé Gérard.'],['Lui souhaiter bon vent',0,-1,20,'Il a pris ses affaires. Et ta souris. Et ta chaise.']],
 [['COMBIEN ?! Attends, reste, on peut s’arranger',''],['Vas-y, lance-toi. Prends du matériel, vous en aurez besoin','Sérieux ? T’es pas fâché ? … Je dirai à Lolo d’être gentil avec toi. Un peu.'],['Bon vent, Enzo','Bon vent toi-même. La chaîne s’appelle Banane Studio. RETIENS CE NOM.']],'cousin');
DEEP.enR={0:{r:'C’est le prix d’un génie. Lolo a fait le calcul. Sur ses doigts.',o:[
 ['Payer {p1}','D’accord, je paie',[-1e9,0,0],'','' ],
 ['Négocier','Personne n’a cette somme. Fais un effort.',{r:'T’as raison, j’ai été bête. Disons {p2}. Et la grande chambre. Et le chat.',o:[
  ['Payer {p2}','D’accord pour tout',[-1e10,0,0],'',''],
  ['Lui dire que c’est impossible','Personne sur Terre n’a cette somme, Enzo',[0,1,15],'C’est exactement ce que Lolo a dit que tu dirais.','Il a pris ses affaires. Et ta souris. Et le chat (il est revenu).']]}],
 ['Laisser tomber','Laisse, je ne peux pas suivre',[0,0,15],'Je sais. C’était pour le plaisir de dire le chiffre.','Il a pris ses affaires. Et ta souris. Et ta chaise.']]}};
/* le lancement et le dépassement */
/* nom du groupe à chaque étape : ils le renomment sans arrêt */
const GN={enL:'Banane Studio',enO:'On t’a dépassé',enD1:'Les Séquelles',enD2:'Le Balai Officiel',enD3:'L’Arbre',enD4:'SOS Géomètre',enF:'Le Gratin de la Paix'};
ST('enL','Banane Studio','#d99a00',[G('S:Enzo a créé le groupe « Banane Studio »','S:Enzo t’a ajouté','E:Première vidéo en ligne !','L:C’est moi qui ai fait le montage','E:Ça se voit','L:Merci'),G('S:Enzo a créé le groupe « Banane Studio »','S:Enzo t’a ajouté','E:T’as vu notre logo ? C’est une banane','L:Deux bananes','E:On avait dit UNE','L:L’autre s’ennuyait')],
 [['Les encourager',0,4,0,'Ils ont encadré ton message. Pour se moquer. Mais ils l’ont encadré.'],['Se moquer gentiment',0,-2,30,'Ils ont répondu avec 14 bananes en gros plan.'],['T’abonner en secret',0,1,8,'Ton compte secret s’appelait « PasMoi ». Ils ont compris.']],
 [['Bravo les gars, ça commence bien',G('R:🍌','E:Il est sincère, là ?','L:Je crois','L:C’est gênant','E:Lolo, il voit tes messages')],['Vous tiendrez deux semaines',G('E:Trois !','L:On avait dit un mois','E:Chut. On négocie.')],['(abonnement anonyme)',G('E:Y a un « PasMoi » qui s’est abonné','L:C’est qui PasMoi ?','E:Pas lui, en tout cas','L:Ah. Dommage.')]]);
ST('enO','Banane Studio','#d99a00',[G('S:Lolo a renommé le groupe « On t’a dépassé »','E:Voilà. On t’a dépassé.','E:On a mis un compteur en direct : « Enzo vs Lolo »','L:Je mène','E:C’est la même chaîne, Lolo','L:Je mène quand même')],
 [['Bien joué, les félicitations',0,5,-2,'Ton message de félicitations a été lu en direct, avec une voix aiguë.'],['Annoncer ta revanche',0,-3,45,'Tu as lancé ton propre compteur. Il compte à l’envers.'],['Dire que le compteur est truqué',0,-6,75,'Ils ont montré le compteur. Il était tenu par Lolo, à la craie.']],
 [['Franchement ? Bien joué.',G('E:Oh','L:Oh','E:On avait préparé des réponses que pour les insultes','L:Du coup je lis laquelle ?')],['Profitez-en, ça ne va pas durer',G('L:Il a dit quoi ?','E:Que ça va durer','L:Sympa','R:🍌')],['Votre compteur est truqué, tout le monde le voit',G('E:Truqué ?','E:TRUQUÉ ?','L:Bon, un peu','E:LOLO')]]);
/* les piques : toujours les trois mêmes réflexes, mais pas les mêmes conséquences */
const pique=(k,x,rire,rien,r,duel,classe,cm2)=>{ST(k,'Banane Studio','#d99a00',[x],[['Leur répondre',0,0,0,''],['Rire de toi avec eux',0,5,-3,rire[2],undefined,'L'],['Ne rien dire',0,1,-6,rien[1]]],[['Ah oui ? Vous voulez jouer à ça ?',''],[rire[0],rire[1]],[null,rien[0]]]);
 DEEP[k]={0:{r,o:[['Lancer une battle vidéo',duel[0],{p:.5,ok:[[0,-1,120],duel[1],duel[2]],ko:[[0,-3,-8],duel[3],duel[4]]}],['Répondre avec classe',classe[0],[-30,4,20],classe[1],classe[2]],['Ressortir leurs vieux dossiers','J’ai encore toutes tes vidéos de CM2, Enzo',[0,-8,95],cm2,'Il chantait. Il chantait beaucoup.','ressorti les vidéos de CM2 de ton cousin']]}}};
pique('enD1',G('S:Enzo a renommé le groupe « Les Séquelles »','E:Nouvelle vidéo ! « On a travaillé pour {n}. On a des séquelles. »','L:Moi j’ai jamais travaillé pour lui','E:T’as quand même des séquelles','L:C’est vrai que j’ai mal au genou'),
 ['J’ai mes séquelles aussi : j’ai travaillé avec Enzo',G('R:😂','L:AH','L:Il t’a eu','E:Coupe, Lolo. Coupe.','L:C’est un groupe, Enzo. Je peux pas couper.'),'Ta réponse a fait plus de vues que leur intro.'],
 [G('E:Il répond pas','L:Il est vexé ?','E:On en refait une','S:Lolo a épinglé « On en refait une »'),'Le mot « séquelles » est en tendance avec ton nom.'],
 G('E:On joue. Règle numéro 1 : pas de règles.','L:C’est une règle, ça','E:Règle numéro 2 : Lolo se tait'),
 ['Rendez-vous ce soir. Duel de mauvaise foi.',G('E:Ok, celle-là elle était bonne','L:Je me suis abonné chez lui','E:LOLO'),'Quatre heures de mauvaise foi. Tu as gagné d’un argument.',G('L:C’est tout ?','E:J’avais préparé des bruitages, moi','L:Pouet'),'Ils avaient des bruitages. Toi, tu avais un tableau.'],
 ['Je leur souhaite une bonne thérapie',G('E:C’est très classe','L:On y va le jeudi, d’ailleurs'),'Très digne. Ils ont ajouté des violons dessus.'],
 G('E:TU N’OSERAIS PAS','L:Moi je veux bien voir','E:Lolo quitte ce groupe','L:Non'));
pique('enD2',G('S:Lolo a renommé le groupe « Le Balai Officiel »','E:Lolo t’imite en direct. Il a mis une perruque.','L:C’est pas une perruque','L:C’est ton balai','E:Il est venu avec ton balai ?','L:Je l’ai emprunté en 2024'),
 ['Le balai me ressemble plus que moi',G('R:😂','E:Mince, il est drôle','L:Je dis quoi au balai ?','E:Rien. Il est en direct.'),'Le balai a maintenant un compte officiel.'],
 [G('L:Il a vu et il répond pas','E:C’est exactement ce que ferait le balai','L:Et si c’était LUI le balai ?'),'Les gens saluent désormais les balais avec ton prénom.'],
 G('E:Il veut un duel d’imitations','L:Je garde le balai','E:Tu gardes le balai'),
 ['Moi, je vais imiter Lolo',G('E:C’est troublant','L:C’est même pas vrai','E:C’est EXACTEMENT ça'),'Ton « C’est même pas vrai » est devenu une sonnerie.',G('L:Regarde, je l’imite en train de m’imiter','E:J’ai mal à la tête'),'Lolo t’a imité en train d’imiter Lolo. Tu as perdu.'],
 ['Je note 7 sur 10 pour la perruque',G('L:SEPT','E:Il est fier. Il n’avait jamais eu 7.'),'Ta note a été contestée devant un jury de bananes.'],
 G('E:NON','E:Lolo, éteins le groupe','L:On éteint où ?','R:👀'));
pique('enD3',G('S:Enzo a renommé le groupe « L’Arbre »','E:Ta mère nous a donné une cassette. Toi, 9 ans, spectacle de fin d’année.','L:Il fait l’arbre','E:Il le fait MAL','S:Lolo a ajouté Maman','M:C’est quoi ce groupe ? Vous mangez bien ?'),
 ['J’étais un très bon arbre, renseignez-vous',G('M:C’était un excellent arbre','E:Elle est de quel côté ?','L:Du côté de l’arbre','R:🌳'),'L’arbre est devenu un déguisement officiel.'],
 [G('L:Il bouge pas','E:C’est un arbre, Lolo','M:Il a toujours été calme'),'Le silence d’un arbre. Ça a été remarqué.'],
 G('E:Il réagit ! On a touché l’arbre','L:Pardon, l’arbre','M:Ne vous battez pas, il y a du gratin'),
 ['Je refais l’arbre. En mieux. En direct.',G('L:J’ai pleuré','E:C’est du pollen','M:MON BÉBÉ'),'Trois heures sans bouger. Standing ovation. Assise.',G('E:Il est tombé','L:BOIS MORT','M:Mets un gilet'),'Tu es tombé. En arbre. Ils ont crié « bois mort ».'],
 ['Le metteur en scène a salué ma présence',G('M:C’est vrai, il a dit « présent »','E:C’était l’appel'),'La maîtresse de l’époque a confirmé : « présent ».'],
 G('E:PAS DEVANT MAMAN','M:Oh oui ! La chanson du dauphin !','L:Y a une chanson du DAUPHIN ?'));
pique('enD4',G('S:Lolo a renommé le groupe « SOS Géomètre »','E:On a envoyé un géomètre mesurer ton ego','E:Il est encore dessus','L:Il demande une tente','E:Lolo lui a donné la tienne'),
 ['Dites-lui que l’ego a une chambre d’amis',G('R:😂','L:Il demande si y a le petit déjeuner','E:Arrête de le trouver drôle','L:Mais il est drôle'),'Le géomètre a mis cinq étoiles.'],
 [G('E:Pas de réponse','L:C’est peut-être trop grand, le message a pas fini d’arriver'),'Le géomètre a été vu avec une deuxième tente.'],
 G('E:Il a dit « jouer » ?','L:Il a dit « jouer »','E:Sors les bananes','L:Elles sont déjà sorties'),
 ['On compare les egos, chez vous, ce soir',G('E:On a perdu','L:Le nôtre dépassait du jardin','E:C’est toi, le jardin'),'Leur ego dépassait du jardin. Tu gagnes par modestie.',G('L:Le sien a un ascenseur','E:Et une boutique de souvenirs'),'Le tien a été classé monument historique.'],
 ['Je paierai ses heures supplémentaires',G('E:Il est élégant, c’est énervant','L:Je peux être payé aussi ?'),'Il a envoyé la facture. Elle est longue. Comme l’ego.'],
 G('E:TU N’OSERAIS PAS. ENCORE.','L:Je fais du pop-corn','S:Enzo a quitté le groupe','S:Lolo a ajouté Enzo'));
/* Maman et les retrouvailles */
ST('enM','Maman','#c2477f',['Mon chéri, tu viens dimanche ? Enzo sera là. Il ramène des bananes. Beaucoup.','Je refais un gratin dimanche. Enzo a demandé si tu venais. Il a fait semblant que non.'],
 [['J’arrive',0,4,0,''],['Seulement s’il s’excuse',0,0,0,''],['Pas cette fois',0,-2,10,'Maman a mis ton assiette quand même.']],
 [['J’arrive. Je prends quoi ?','Ta bonne humeur. Et du pain.'],['Je viens s’il s’excuse d’abord',''],['Pas cette fois, maman','D’accord. Je te garde une part. Et une banane.']]);
DEEP.enM={2:{r:'Il dit que c’est à toi de t’excuser. Il rit, hein. Enfin je crois.',o:[
 ['Bon, j’arrive quand même','Bon… j’arrive quand même',[0,5,0],'Parfait. Vous vous assiérez côte à côte. C’est moi qui fais les places.',''],
 ['Venir avec un dessert','Dis-lui que j’amène le dessert',[-15,7,0],'Il demande si c’est un banana split.','C’était un banana split.']]}};
ST('enF','Banane Studio','#d99a00',[G('S:Maman a renommé le groupe « Le Gratin de la Paix »','E:Il était bon, ce gratin','E:Lolo a pleuré','L:C’était l’oignon','E:Y avait pas d’oignon','L:Bon. On fait une vidéo ? Tous les trois ?')],
 [['Une vidéo vérité, sans filtre',0,8,0,'Le tournage commence. Lolo a déjà renversé quelque chose.'],['La grande battle de bananes',-40,0,0,'Le tournage commence. Il y a 200 kg de bananes dans le salon.'],['Chez Maman, avec elle',0,4,0,'Le tournage commence. Maman a changé de pull trois fois.']],
 [['Oui. Et on se dit tout.',G('E:Tout ? Même pour ta souris ?','L:Elle est dans mon sac','R:🍌')],['Battle de bananes. Celle que tu voulais.',G('E:TU T’EN SOUVIENS','E:LOLO IL S’EN SOUVIENT','L:Je commande les bananes','L:Je les ai déjà commandées')],['On la fait chez Maman, avec elle au milieu',G('M:Je mets quel pull ?','E:Elle va voler la vidéo','L:Elle vole toujours la vidéo','M:Le bleu.')]]);
