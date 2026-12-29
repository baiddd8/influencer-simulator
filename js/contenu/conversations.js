/* ========== CONVERSATIONS LONGUES ==========
 DEEP[situation][n° de réponse] : la discussion continue. r = ce que répond la personne, o = tes choix suivants
 Choix final  : [bouton, ton message, [argent, karma, abonnés, effets], sa réponse, contexte, casserole]
 Choix risqué : [bouton, ton message, {p: chances, ok: [effets, réponse, contexte], ko: [effets, réponse, contexte, casserole]}]
 Choix ouvert : [bouton, ton message, {r, o}] */
const DEEP={
mumC:{0:{r:'Attends, je baisse la télé. Voilà. Alors, raconte.',o:[
 ['Raconter ta semaine','J’ai tourné 9 vidéos et mangé debout tous les jours',[0,7,0,'L'],'Tu passes dimanche, et tu t’assieds.','1 h 40 au téléphone. Tu te sens mieux.'],
 ['Lui demander des nouvelles','Et vous, ça va ? Papa ?',{r:'Ton père a peint le garage. En orange. On n’en parle pas.',o:[
  ['Passer voir ça','J’arrive samedi, je veux voir ce garage',[-10,10,0,'L'],'Il va faire semblant de ne pas être content.','C’était très orange.'],
  ['En faire une vidéo','Je peux filmer le garage ?',[0,-2,55],'Demande à ton père. Non, ne demande pas.','« LE GARAGE » : 14 minutes, un chef-d’œuvre.']]}],
 ['Écourter','Je te rappelle, j’ai un truc sur le feu',[10,-3,0],'Tu cuisines, maintenant ?','Elle sait.']]}},
cous:{3:{r:'T’es pas ma mère. Mais ok. Et après, je fais quoi ?',o:[
 ['L’aider à réviser','On ouvre ton cahier de maths ensemble',[0,8,0,'L'],'Tu sais même pas faire Pythagore.','Il t’a appris Pythagore.'],
 ['Le payer à la note','2 € par point au-dessus de 10',[-20,1,25],'Et en dessous, je te dois ?','Moyenne : 8 → 14. Il a embauché la première de la classe.'],
 ['Lui confier plus de vidéos','Après, tu prends deux vidéos de plus',[15,-4,20],'OUI. Je préviens le prof.','Le prof n’était pas prévenu.']]}},
vois:{2:{r:'Est-ce que je dois être en colère ? Je le suis déjà.',o:[
 ['Oui, très en colère','Oui ! Comme hier soir, mais avec la lumière',{r:'Comme ça ? « BAISSEZ LE SON » ?',o:[
  ['En faire une série','C’est parfait. On en fait une série ?',[-15,-1,85],'Une série ? Je mets ma cravate.','Épisode 4 : Prigent contre la perceuse.'],
  ['Partager les revenus','Je vous reverse la moitié, c’est normal',[-35,8,30],'Je vais enfin changer la chaudière.','Il te salue dans l’ascenseur, maintenant.'],
  ['Un seul épisode','Parfait, on en garde un seul',[0,2,40],'C’est tout ? J’avais préparé des répliques.','Il les a jouées dans l’escalier.']]}],
 ['Non, restez naturel','Surtout pas, soyez vous-même',[0,3,20],'Alors je vais parler de la chaudière.','Onze minutes sur la chaudière. Étrangement captivant.'],
 ['Finalement, je baisse','Laissez, je baisse le son, c’est plus simple',[0,6,0,'L'],'Merci. J’avais quand même mis ma cravate.','']]}},
ex:{3:{r:'Combien ?',o:[
 ['Proposer 10 %','Dix pour cent, et on n’en parle plus',[-15,2,0],'Marché conclu.','L’amour est mort, vive le contrat.'],
 ['50 % et une vidéo à deux','La moitié, si on tourne une vidéo ensemble',{r:'Toi et moi ? Dans la même pièce ?',o:[
  ['Une vidéo sincère','Oui. On dit tout, calmement.',[-35,7,50],'D’accord. Mais on ne pleure pas.','Vous avez pleuré. Personne n’a zappé.'],
  ['Un règlement de comptes','Oui, et on se dit tout. Vraiment tout.',{p:.5,ok:[[20,-4,120],'J’amène les captures d’écran.','Trois heures. Internet n’a pas dormi.'],ko:[[0,-8,-.8],'J’amène mon avocat.','Son avocat a eu les meilleures répliques.']}],
  ['Laisser tomber la vidéo','Oublie la vidéo, je te verse juste ta part',[-40,6,0],'C’est… correct de ta part.','']]}],
 ['Faire marche arrière','En fait non, je garde tout',[12,-5,0],'Typique.','C’est exactement le titre du chapitre 3.']]}},
refu:{0:{r:'Oh. On est plusieurs à pleurer à l’accueil. Comment vous remercier ?',o:[
 ['Rester discret','Ne dites rien, ça reste entre nous',[-70,13,0],'Promis. Biscotte non plus ne dira rien.','33 chiens adoptés. Le 34e est maintenant ton colocataire.'],
 ['L’annoncer en vidéo','Je peux en parler dans une vidéo ?',[-70,3,65],'Bien sûr. Prenez le meilleur profil de Biscotte.','Belle vidéo. Certains ont trouvé le chèque un peu grand.'],
 ['Proposer un grand live','Et si on faisait un live pour les chiens ?',{r:'Un live ? Avec les 34 ?',o:[
  ['Oui, les 34 en même temps','Les 34. On ouvre toutes les portes.',{p:.65,ok:[[-25,13,80],'On met des barrières. Enfin, on essaie.','6 h de live, 34 adoptions, 1 canapé perdu.'],ko:[[-60,8,0],'ILS SONT SUR LE TOIT','Le live a duré 4 minutes. Les réparations, trois jours.']}],
  ['Un seul chien, un quart d’heure','Juste Biscotte, un quart d’heure',[-25,8,30],'Elle dort 20 heures par jour. Ça ira ?','Elle a dormi. 80 000 personnes ont regardé.']]}]]}},
prof:{0:{r:'Jeudi, 14 h. Vous leur parlerez de quoi ?',o:[
 ['Préparer un vrai cours','Du métier, pour de vrai. J’ai des diapos.',[0,9,0,'L'],'Des diapos. Je rêve.','Un élève t’a demandé si tu connaissais un VRAI influenceur.'],
 ['Improviser','Aucune idée, je verrai sur place',{p:.5,ok:[[0,3,60],'Je retrouve bien l’élève que j’ai connu.','Tu as fini debout sur une table. Standing ovation.'],ko:[[0,-4,-.4],'Je retrouve bien l’élève que j’ai connu.','Quarante minutes de « du coup ».']}],
 ['Filmer la classe','On peut filmer la séance ?',{r:'Il faut l’accord des parents. Des 27.',o:[
  ['Demander les 27 accords','Je m’en occupe, donnez-moi la liste',[0,6,45,'L'],'Bon courage avec la mère de Mathis.','La mère de Mathis a demandé un second rôle.'],
  ['Flouter tout le monde','On floutera tout le monde',[-15,1,35],'Même moi ?','Surtout lui.']]}]]}},
hate:{1:{r:'Asseyez-vous. J’ai des notes. Onze pages.',o:[
 ['Lire les onze pages','Envoyez, je lis tout',{r:'Page 4, j’ai été dure. Page 5 aussi.',o:[
  ['Appliquer ses idées','Vous avez raison sur presque tout. Je change.',[0,7,40,'L'],'« Presque » ?','Deux idées excellentes. La troisième parlait de rideaux.'],
  ['L’embaucher comme critique','Et si je vous payais pour faire ça ?',[-45,5,60],'On me paierait ? Pour me plaindre ?','Sa chronique est la partie préférée de tes abonnés.'],
  ['Dire merci et oublier','Merci, c’est très complet',[0,-3,15],'Vous n’avez pas ouvert le document.','C’est vrai.']]}],
 ['Survoler','Je regarde ça en diagonale',[0,1,12],'La diagonale commence page 6.','']
 ,['Se vexer','Onze pages ? Vous n’avez rien d’autre à faire ?',[0,-6,55],'Si. J’en suis à la douzième.','La douzième est devenue virale.']]}},
plag:{3:{r:'Sérieux ? J’amène le canard. On fait quoi ?',o:[
 ['Le laisser écrire l’idée','C’est toi qui décides, c’est ton univers',[0,7,30,'L'],'Mon univers. Personne n’avait jamais dit ça.','Il était meilleur que toi. Bien joué quand même.'],
 ['Garder la main','J’ai déjà un script, tu joues le canard',[20,-4,45],'Je… joue le canard ?','Très bon canard.'],
 ['Lancer sa chaîne pour de bon','Et si je t’aidais à percer, vraiment ?',{r:'Tu ferais ça ? Pourquoi ?',o:[
  ['Parce qu’il a du talent','Parce que tu es doué, c’est tout',[-35,11,15],'Attends, je relis ton message encore une fois.','Il est passé à 40 000. Il te cite à chaque vidéo.'],
  ['Contre 20 % de ses revenus','On partage : 20 % pour moi',[0,-3,0,'R'],'20 % de 11 €, ça me va.','']]}]]}},
jour:{0:{r:'Tout ? D’habitude, on nous raccroche au nez. Alors : combien gagnez-vous ?',o:[
 ['Donner le vrai chiffre','Je vous envoie mon relevé',{r:'C’est… précis. Et vos abonnés, ils sont tous vrais ?',o:[
  ['Dire la vérité','Non. 40 % de robots, comme tout le monde.',[0,11,-.8],'C’est la première fois qu’on nous répond ça.','Portrait touchant. Ta mère l’a plastifié.'],
  ['Répondre par une blague','Oui, même Olga_8841',[0,-2,45],'Nous avons joint Olga. Elle a dit « belle photo ».','La citation a fait le tour du web.'],
  ['Raccrocher','Allô ? Je vous entends mal',[0,-5,0,'P'],'Nous sommes par écrit.','Le mystère te rend plus cher.']]}],
 ['Rester vague','Suffisamment pour vivre, pas assez pour la piscine',[0,1,15],'Nous avons des photos de la piscine.',''],
 ['Mentir un peu','Le salaire moyen d’un instituteur',{p:.5,ok:[[0,-3,60],'Très humble. Nos lecteurs vont adorer.','L’article est très flatteur. Un peu trop.'],ko:[[0,-10,-1],'Nous avons interrogé un instituteur.','Il a ri. En première page.','menti à un journaliste sur tes revenus']}]]}},
tele:{2:{r:'Un tube. À partager. Autre chose ?',o:[
 ['Demander un vrai cachet','Oui : le cachet. Il est un peu maigre.',{p:.6,ok:[[135,-3,15],'Bon. On enlève le perroquet du budget.','Meilleur cachet de l’île. Le perroquet t’en veut.'],ko:[[30,-1,10],'Ou bien on rappelle Kévin.','Tu as dit oui très vite.']}],
 ['Demander un droit de regard','Je veux voir le montage avant diffusion',[45,4,10],'Personne n’a jamais demandé ça. D’accord.','Tu as fait couper la scène du crabe.'],
 ['Signer comme ça','Non, c’est bon, on y va',[75,-3,0],'Parfait. L’hélicoptère est en bas.','Tu es revenu avec 11 amis et des dents.']]}},
tatt:{2:{r:'Photo envoyée. C’est gonflé, c’est normal.',o:[
 ['Dire la vérité, gentiment','Je crois que le tatoueur a eu un souci avec le nez',[0,6,-.3],'Ah. Moi je l’aime bien, ce nez.','Une aubergine. Une aubergine heureuse.'],
 ['Dire que c’est magnifique','C’est magnifique, on dirait une photo',[0,-2,30],'JE LE SAVAIS','Il a fait l’autre bras.'],
 ['Proposer de payer la retouche','Je te paie une retouche chez un pro ?',{r:'Vous feriez ça ? Et… on pourrait filmer ?',o:[
  ['Filmer la retouche','Oui, on filme tout !',[-40,2,80],'Je mets mon plus beau débardeur.','Cinq heures d’aiguille, un vrai suspense.'],
  ['Y aller sans caméra','Non, ça reste entre nous',[-40,12,0],'D’accord. Merci. Vraiment.','']]}]]}},
impo:{3:{r:'Bien sûr. Vous aviez quoi en tête ?',o:[
 ['Payer en plusieurs fois','Je paie la moitié maintenant, le reste plus tard',[-50,4,0,'N'],'Noté. Nous adorons les échéanciers.',''],
 ['Proposer une vidéo sur les impôts','Et si j’expliquais les impôts à mes abonnés ?',{r:'Une vidéo ? Sur la TVA ?',o:[
  ['Oui, et drôle','Oui, avec le perroquet dans le rôle de la TVA',{p:.55,ok:[[-25,9,70],'L’équipe a ri. C’est consigné au dossier.','La vidéo passe dans les écoles. Pénalités annulées.'],ko:[[-120,3,0],'Le perroquet a donné un taux faux.','Rectificatif, amende, et rectificatif de l’amende.']}],
  ['Oui, très sérieuse','Oui, un documentaire de 40 minutes',[-65,10,10],'Nous en avons les larmes aux yeux.','212 vues, dont 200 depuis leurs bureaux.']]}],
 ['Gagner du temps','Je vous réponds demain sans faute',[0,-3,0,'N'],'C’est ce que vous disiez hier.','']]}},
mini:{3:{r:'Volontiers. Nous avons beaucoup utilisé « kiffer ».',o:[
 ['Tout réécrire','Je peux le réécrire entièrement ?',{r:'Le ministre trouve ça « pas assez stylé ».',o:[
  ['Tenir bon','C’est ça, ou je ne le fais pas',{p:.65,ok:[[40,11,45],'Le ministre s’incline. Il garde sa casquette.','Campagne utile et regardée. Une première.'],ko:[[0,3,0],'Alors nous prendrons Chadwick.','Chadwick a dit « kiffer » 31 fois.']}],
  ['Lui laisser un « kiffer »','D’accord, un seul « kiffer », à la fin',[35,2,30],'Il est ravi. Il l’a dit deux fois.','Il l’a dit deux fois.']]}],
 ['Enlever les « kiffer »','J’en enlève 14, le reste me va',[30,3,0],'Il en restait 14.',''],
 ['Ne rien toucher','Laissez, c’est parfait',[50,-4,15],'Vous kiffez ?','Le mème a dépassé la campagne.']]}}};

/* ---------- négociation des pubs ---------- */
/* réponse qui ouvre la négociation, et la voix de chaque marque : [ouverture, accepte d'augmenter (×2), dernière offre, s'en va, signe] */
const NEG={frig:2,vpn:2,form:2,land:2,mob:2,card:3,rug:2,casi:2,sav:3,luxe:2};
const VOX={
frig:['On vous écoute. La carotte aussi.','On rogne sur les sachets, et on monte.','D’accord. Le patron va manger des pâtes.','C’est notre dernière offre. Il ne reste que l’épluche-légumes.','Trop cher. On va demander à un vrai cuisinier.','Super ! Le contrat arrive avec une carotte.'],
vpn:['On savait que vous alliez dire ça.','Accordé. Ne demandez pas d’où vient l’argent.','Bien. Mais effacez ce message.','Dernière offre. Quelqu’un écoute.','Cette conversation n’a jamais eu lieu.','Signé. Souriez vers la fenêtre.'],
form:['Négocier, c’est déjà gagner. Leçon 1, 49 €.','Tu demandes, tu reçois. C’est le mindset.','Ok, champion. J’augmente aussi le prix de la formation.','Là, c’est ma zone d’inconfort. Dernière offre.','Tu n’es pas prêt. Reviens quand tu seras un lion.','Bienvenue dans le triangle.'],
land:['On peut parler vite ? La collection change dans 11 minutes.','Va pour plus. On enlève les boutons.','Ok. Tant pis pour les coutures.','Dernière offre. La collection vient de changer.','Trop tard, le style est déjà démodé.','Signé ! 200 colis en route. Ou 2 000.'],
mob:['Tout se négocie. Surtout les gemmes.','D’accord, on augmente. Un héros de plus à vendre.','Accordé. +15 en attaque aussi.','Offre finale. Elle expire dans 23 h 59.','Échec de l’invocation. Réessayez avec un autre studio.','Contrat LÉGENDAIRE obtenu !'],
card:['On est réveillés, allez-y.','OUI. ON DIT OUI. ON DIT OUI VITE.','D’accord, plus une palette de « pneu ».','Dernière offre, notre cœur ne suivra pas.','On va courir un peu. Au revoir.','SIGNÉ. On tremble. C’est normal.'],
rug:['Parfait, c’est juste de l’argent des autres.','Ok ! De toute façon, on n’en aura bientôt plus besoin.','Accordé, mais payé avant vendredi. Surtout avant vendredi.','Dernière offre. Le bateau est prêt.','On quitte le port. Bonne chance.','Signé ! Gardez ce numéro. Il ne marchera plus.'],
casi:['Tonton aime les joueurs.','Tonton monte. Tonton sourit.','Tonton paie. Tonton note ton nom.','Tonton ne sourit plus. Dernière offre.','Tonton se lève. La partie est finie.','Tonton est content. Reste près de Tonton.'],
sav:['On n’a pas l’habitude. On peut s’asseoir ?','D’accord. On vendra quelques savons de plus.','Bon, le patron est d’accord. Il a soupiré.','Là, on ne peut plus. On est neuf.','On comprend. On va faire une affiche nous-mêmes.','Merci ! Tout l’atelier applaudit. Les neuf.'],
luxe:['Nous ne « négocions » pas. Nous écoutons.','Soit. N’en parlez à personne.','C’est inélégant, mais accordé.','Ceci est notre dernier chiffre. Il est définitif, comme un parfum.','Nous allons reprendre notre silence.','Bien. Un homme en gants passera.']};
const NM_={open:['Ça m’intéresse, mais il faut qu’on parle du montant','On peut discuter des conditions ?','Je suis partant, si on revoit le contrat','L’idée me plaît. Le chiffre, moins.'],
 more:['Je pensais à un peu plus que ça','Mes abonnés valent mieux que ça, non ?','Vous pouvez faire un effort ?','Ajoutez un peu et on signe','C’est en dessous de mon tarif habituel'],
 bluff:['Une autre marque m’a proposé le double','J’ai un autre contrat sur la table, là, devant moi','Votre concurrent vient de m’appeler. Encore.','Franchement, on m’offre bien plus ailleurs'],
 free:['D’accord, si je peux dire ce que je pense vraiment','Je veux garder ma liberté de ton','Pas de texte à réciter, je parle avec mes mots'],
 long:['Et si on partait sur plusieurs mois ?','Je préfère un partenariat dans la durée','On fait ça sur l’année ?'],
 true:['Je le fais, mais je dis la vérité sur le produit','Aucun mensonge dans la vidéo, sinon je refuse','Je précise à mes abonnés que c’est une pub, et les défauts'],
 sign:['Marché conclu !','Ça me va, on signe','D’accord, envoyez le contrat','Vendu.'],
 quit:['Finalement, je préfère m’arrêter là','Non merci, on n’est pas alignés','Je passe mon tour, sans rancune']};
const CLR={free:['Vos mots ? Tant qu’ils riment avec notre nom.','Accordé. Notre service texte est en larmes.','D’accord, mais souriez.'],long:['Plusieurs mois ? On en parle à la comptable. Elle dit oui.','Une relation durable. C’est nouveau pour nous.','Bonne idée. On étale le paiement.'],true:['La vérité ? Toute la vérité ? …Bon.','Notre avocat vient de s’asseoir. Mais d’accord.','C’est risqué, mais personne ne lit jamais les défauts.']};
/* libellé, effet sur l'offre, karma, effets */
const ACT={more:['Demander plus',1.35],bluff:['Bluffer : on m’offre plus ailleurs',1.7],free:['Garder ta liberté de ton',.9,3],long:['Proposer un contrat long',.85,0,'R'],true:['Dire la vérité sur le produit',.75,5],sign:['Signer'],quit:['Refuser et partir',0,3]};
/* actualités */
const NEWS_UP=['Une célébrité a cliqué par erreur sur ta vidéo.','Un chat est passé derrière toi. Internet s’embrase.','Ton éternuement est devenu un son viral.','L’algorithme t’aime. Personne ne sait pourquoi.','Une classe de CM2 a fait un exposé sur toi.','Ta miniature a été affichée par erreur dans une gare.','Un pays où tu n’es jamais allé a appris ta danse.','Un plombier très suivi a dit du bien de toi.'];
const NEWS_DN=['L’algorithme a changé. Comme chaque mardi.','Tu as dit « digital native » sans ironie.','Ta dernière miniature ressemble à une publicité pour matelas.','Il fait beau : les gens sont dehors. Quelle horreur.','Un bébé panda est né. Tout le monde regarde ailleurs.','Panne mondiale. Les gens ont lu un livre.','Ton son préféré a été racheté par une banque.'];
const CRV=[['Une écharpe de 11 mètres','M. Prigent a ENCORE garé sa voiture','Je tricote un pull à mon voisin (vengeance)','Point mousse et vieux dossiers'],['J’investis 12 € et je t’explique la vie','Pourquoi je vis chez mon père (stratégie)','Ta banque te ment, mon père aussi','J’ai tout perdu : BILAN POSITIF'],['JE GRILLE UN FRIGO','Barbecue sous la pluie, 9 h','Peut-on griller de la soupe ?','UN GRIL. UN LAC. AUCUN PLAN.'],['Grue n° 4 812','Je plie une facture d’électricité','Le silence, partie 6','Avion en papier : l’autopsie'],['CONTOURING AVEC DE LA CENDRE','J’ai quitté le couvent pour un pinceau','Mère supérieure note mon teint','Vêpres et vernis'],['JE BALANCE TOUT (volume 31)','Il m’a dit « bonjour ». Analyse.','Mes excuses à ceux que je vais citer','LE CARNET NOIR DE DONATIEN'],['ON TIRE SUR NOTRE CAMION','Mon frère n’est pas au courant','10 000 BILLES, 1 SALON','Il a dit non. On l’a fait.'],['40 ŒUFS DEBOUT','JE SOULÈVE MA GRAND-MÈRE','Ma protéine parle','Bras le lundi, bras le mardi'],['L’Univers en 9 minutes','Tu es une poussière, voici pourquoi','Et si la Lune partait ?','Trou noir : non, il n’est pas méchant'],['OUVRE UN CARTON','OUVRE UN CARTON DANS UN CARTON','Préfère le carton au jouet','PLEURE (12 M DE VUES)'],['ENNEMIE N° 43','Je réponds à sa réponse','ELLE A LIKÉ. JE RIPOSTE.','Réconciliation sponsorisée'],['TOMBE D’UNE ÉTAGÈRE','TOMBE D’UNE AUTRE ÉTAGÈRE','Regarde l’étagère','NE TOMBE PAS (expérimental)'],['…','Toujours un œuf','Live de 9 h : rien','(roule légèrement)'],['ON A TRAVAILLÉ POUR UNE STAR (séquelles)','Lolo range sa chambre, partie 41','ENZO VS LOLO : LE COMPTEUR','On teste une banane de 3 mètres']];
const WHY=['vendait des bougies « faites main » par une usine','avait un sosie pour ses vidéos de sport','a volé un nain de jardin en direct','faisait écrire ses excuses à l’avance, par lots de dix','a promis une voiture en cadeau : c’était une petite voiture','insultait ses fans depuis un second compte','portait une perruque nommée Gérard, créditée nulle part','avait inventé son accent','a revendu les cadeaux de ses abonnés','mangeait hors caméra pendant son défi de jeûne','a copié 212 vidéos d’un retraité breton','louait sa famille parfaite à l’heure','a menti sur son âge, sa taille et son prénom','cachait un jet privé derrière une bâche'];
const BYE=['a pris la plante verte en partant.','a mis « libre de suite » sur Humbled. 4 000 cœurs.','a changé le mot de passe du wifi.','t’a serré la main très longtemps.','a demandé une lettre. Tu as fait un vocal.','a fait un pot de départ. Tu n’étais pas invité.','est déjà embauché par Capitaine Clavier.','a laissé un mot : « bon courage avec l’imprimante ».'];
