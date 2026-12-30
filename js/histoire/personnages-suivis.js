/* ========== TROIS PERSONNAGES QUI TE SUIVENT TOUT LE JEU ========== */
/* vu dans cette partie ou dans une autre */
const vuQ=k=>!!S.lt[k]||dejaVu(k);
const HIST=(n,c,img,l)=>l.forEach(([k,cond,x,o,f],j)=>{const[,xx,oo,say]=DISC(k,x,o);QM(k,n,c,xx,oo,say,f,img);STORY[k]=[1,()=>!S.lt[k]&&!dejaVu(k)&&(!j||k==='vi1'||vuQ(l[j-1][0]))&&cond()]});
HIST(VICO,'#3d4a5c',{av:'agent'},[
 ['vi0',()=>S.peak>=2e6&&!S.staff.agent,'C’est qui qui gère tes contrats ? TA MÈRE ? Non mais putain, à deux millions d’abonnés ? Je suis Agent Genhar. Embauche-moi avant qu’elle accepte un partenariat avec des napperons.',[
  ['Dire que tu vas y réfléchir','Je vais y réfléchir','Réfléchis vite, bordel. Je prends 80 %. C’est amical.',0,0,0,'Agent Genhar t’attend dans Humbled. Les plus gros contrats passent par lui.'],
  ['Défendre Maman','Elle fait ça très bien','J’en doute pas. Elle a signé un contrat avec un cœur à la place du nom.',0,4,0,'Maman a lu le message. Elle l’a trouvé « un peu nerveux ». Genhar t’attend dans Humbled.'],
  ['Le provoquer','Et toi, tu as quels clients ?','Un chien savant. Une star. Il me doit encore 40 balles, ce connard.',0,-1,20,'Le chien n’a pas souhaité commenter. Genhar t’attend dans Humbled.']]],
 ['vi1',()=>S.staff.agent,'Bon. Je suis là. J’ai appelé ta mère, elle m’a filé le dossier et une quiche. Elle est adorable. Maintenant on arrête les conneries : les marques, c’est moi. Quand c’est de la merde, je les envoie chier sans te demander. Ça te va ? Je m’en fous, en fait.',[
  ['Lui faire confiance','Fais comme tu le sens','ENFIN quelqu’un d’intelligent. La quiche était très bonne, d’ailleurs.',0,1,0,'Genhar remplace Maman pour toutes les marques.'],
  ['Lui demander de rester poli','Reste poli avec eux, quand même','Je suis poli. Je dis « monsieur » avant.',0,3,0,'« Monsieur, allez vous faire voir. » C’est vrai. Il est poli.'],
  ['Demander où est la quiche','Il en reste, de la quiche ?','Non.',0,0,12,'Maman en a refait une. Elle a écrit « pas pour Genhar » dessus.']]],
 ['vi2',()=>S.staff.agent&&S.peak>=3e6,'Si quelqu’un te demande, mardi on a bouffé ensemble. De 14 h à 19 h. T’avais pris le poisson. Pose pas de questions, ça me gonfle.',[
  ['Le couvrir','Très bon, ce poisson','T’es un frère. T’avais pris un dessert, aussi.',45,-5,0,'Tu ne sauras jamais ce qu’il a fait mardi. Il t’a payé le poisson.'],
  ['Demander ce qu’il a fait','Tu étais où, mardi ?','…Au spectacle de danse de ma fille. Voilà. T’es content ? Si tu le répètes, je te vends à un cirque.',0,4,0,'Il t’a montré la vidéo. Elle danse bien. Il a surtout filmé ses chaussures, il tremblait.'],
  ['Refuser','Je déteste le poisson','La VIANDE, alors, merde. T’avais pris la viande.',0,2,0,'Il a demandé au chien savant.']]],
 ['vi3',()=>S.staff.agent&&S.peak>=8e6,'On m’a proposé de te vendre. Pas toi en entier : ton nom, ta voix et ton profil gauche. Une somme de malade. J’ai dit que je réfléchissais. J’ai réfléchi. J’ai mal dormi. C’est quoi ce bordel, j’ai jamais mal dormi.',[
  ['Le remercier de l’avoir dit','Merci de me l’avoir dit','Arrête. C’est chaud, à l’intérieur. Ça gratte. C’est dégueulasse.',0,5,0,'Il a déchiré le contrat. Il en avait gardé une copie. Il l’a déchirée aussi.'],
  ['Vendre le profil gauche','Le profil gauche, à la limite','VENDU. Marche en crabe, maintenant.',95,-6,0,'Tu n’as plus le droit de tourner la tête à droite le jeudi.'],
  ['En faire une vidéo','« MON AGENT VOULAIT ME VENDRE », on tourne ?','Je joue mon rôle ? J’ai un costume. J’ai DEUX costumes, putain.',0,-1,32,'Il a été très bon. Trop. On lui propose des films. Il les envoie chier.']]],
 ['vi4',()=>S.staff.agent&&S.peak>=25e6,'Faut que je te dise un truc, et tu fermes ta gueule jusqu’à la fin. Je suis pas agent. De rien. Je vendais des matelas. J’ai vu ta première vidéo un soir de promo, j’ai trouvé ça nul, et j’ai regardé la deuxième. Voilà. Tu me gardes ou pas ?',[
  ['Le garder','Bien sûr que je te garde','…Je t’offre un matelas. Le bon. Celui que je vendais à personne. Et tu dis rien.',0,6,0,'Tu dors mieux. Lui aussi.'],
  ['Le nommer agent pour de vrai','Je te nomme Agent. Officiellement.','DEVANT TÉMOINS ? Maman, viens voir. MAMAN, BORDEL.',0,3,24,'Cérémonie en direct, avec un diplôme en carton. Il l’a fait encadrer.'],
  ['Baisser sa commission','Alors on passe à 60 %','Enfoiré. …C’est mérité. 60.',70,-3,0,'Il a négocié contre lui-même. Il a perdu.']]],
 ['vi5',()=>S.staff.agent&&S.peak>=9e7,'J’ai retrouvé ma première carte de visite. Y avait une faute à ton nom. Je la garde dans mon portefeuille depuis le début, comme un con. Voilà. C’est pas un contrat. C’est juste ça. Raconte-le à personne ou je nie.',[
  ['Garder la carte','Tu me la donnes ?','Je te la PRÊTE. À 80 %.',0,5,0,'Elle est sur ton bureau. La faute est très belle.'],
  ['L’inviter à dîner','Mardi. 14 h à 19 h. Poisson.','(il n’a pas répondu pendant cinq minutes) Je mets une cravate. Fais chier.',-30,7,0,'Cette fois, vous y étiez vraiment. Sa fille a dansé.'],
  ['Raconter ça à tout le monde','Trop tard, je l’ai raconté','…Combien de vues ?',0,2,40,'Internet a adopté Genhar. Il a refusé 14 clients. Très mal.']]]]);
HIST('lune.sombre','#3b3f8f',{img:LUNE},[
 ['lu1',()=>S.peak>=1200,'Coucou, c’est encore moi ! J’ai fait un dessin de toi. Tu as six doigts sur une main, mais c’est la main que je préfère. Je m’appelle Inès, au fait.',[
  ['Afficher le dessin','Il est maintenant sur mon mur','SUR TON MUR ??? JE SUIS SUR UN MUR ???',0,4,0,'On le voit au fond de tes vidéos. Les gens comptent les doigts.'],
  ['Le poster','Je le montre à tout le monde','Mes parents l’ont vu. Mon prof aussi. Il a dit « six ? ».',0,1,20,'Elle a reçu trois commandes. Toutes avec six doigts.'],
  ['En faire un t-shirt','On en fait un t-shirt ? Je te donne une part','UNE PART ? DE T-SHIRT ?',35,0,0,'La manche droite est un peu plus large. À cause du doigt.']]],
 ['lu2',()=>S.peak>=6e4,'Je peux te dire un truc ? Au lycée on se moque de moi parce que je te regarde. Je m’en fiche. Enfin, non. Mais je regarde quand même.',[
  ['Lui parler vraiment','Au collège, on se moquait de moi aussi. Je dansais mal. Je danse toujours mal.','…C’est vrai que tu danses très mal. Merci. Ça m’aide beaucoup.',0,6,0,'Elle a dansé dans la cour. Mal. Cinq personnes l’ont rejointe.'],
  ['En parler dans une vidéo, sans la nommer','J’en parle dans ma prochaine vidéo, sans dire ton nom','Tout le lycée l’a regardée. Personne ne sait que c’est moi. Moi, je sais.',0,3,22,'Des centaines de messages : « moi aussi ». Tu en as lu beaucoup.'],
  ['Faire une blague','Dis-leur que je suis pire en vrai','Ha ha. Oui. Bonne soirée !',0,-3,8,'Tu as relu ton message le soir. Tu l’as trouvé un peu court.']]],
 ['lu3',()=>S.peak>=1.5e6,'J’ai ouvert ma chaîne ! On y parle d’étoiles. J’ai 14 abonnés. Il y a mes deux grands-mères, et 12 personnes que je ne connais pas. DOUZE.',[
  ['T’abonner','Quinze.','QUINZE. ATTENDS. C’EST TOI ?! JE HURLE.',0,5,0,'Tu regardes ses vidéos le soir. Tu connais maintenant quatre étoiles.'],
  ['Parler de sa chaîne','J’en parle dans ma prochaine vidéo','40 000 ! Une grand-mère s’est évanouie. Elle va bien. Elle s’est réabonnée.',0,3,18,'Son explication des trous noirs est la vidéo la plus gentille d’Internet.'],
  ['Lui donner tes conseils payants','Je vends une formation, prix d’ami','Ah. C’est combien, « ami » ?',30,-7,0,'Elle a payé avec ses économies. Genhar lui-même a trouvé ça dur.']]],
 ['lu4',()=>S.peak>=3e7,'On me demande dans une interview : « Qui t’a donné envie ? » J’ai répondu : « Quelqu’un qui dansait mal et qui répondait aux messages. » Voilà. Je voulais que tu le saches avant l’article.',[
  ['Lui proposer une vidéo ensemble','On fait une vidéo ? Toi, moi, les étoiles.','J’ai apporté le premier dessin. Il a toujours six doigts.',0,3,45,'La vidéo la plus calme de ta chaîne. Et l’une des plus vues.'],
  ['Juste lui répondre','C’est toi qui as tout fait. Moi, j’ai juste répondu.','C’est ça que tu ne comprends pas. Personne ne répond.',0,8,0,'Tu as répondu à 300 messages, cette nuit-là.'],
  ['Lui demander de citer ta marque','Tu peux citer mon produit, dans l’article ?','…Je leur demande s’il y a de la place.',90,-9,0,'Il y avait de la place. Elle n’a pas remis de cœur.']]]]);
HIST('Brigitte_Vérité','#7a5a8c',{img:BRIG},[
 ['bg1',()=>S.peak>=2.5e4,'Votre vidéo d’hier était trop longue, trop forte et mal cadrée. Je l’ai regardée quatre fois pour en être certaine.',[
  ['Demander son moment préféré','Et à la quatrième, vous avez aimé quoi ?','La fin. Parce que c’était fini. …Et la blague du frigo.',0,4,0,'Elle a aimé la blague du frigo. C’est noté dans l’Histoire.'],
  ['Corriger une de ses fautes','Il y a une faute dans votre message','OÙ ?! …Monsieur. Il n’y en a pas. J’ai relu huit fois.',0,-2,20,'Il n’y en avait pas. Elle a gagné. Elle a gardé la capture.'],
  ['L’inviter à commenter en direct','Venez me critiquer en live','À quelle heure ? Je mets un chemisier.',0,0,28,'Elle a critiqué ton live, ton pull et ta lampe. Record d’audience.']]],
 ['bg2',()=>S.peak>=2.5e5,'Vous avez une fuite d’eau. Je ne l’ai pas vue dans la vidéo. Je l’ai vue sur MON PLAFOND. Bonjour. J’habite en dessous.',[
  ['Descendre réparer','…J’arrive avec une serpillière','La porte est ouverte. J’ai fait un cake. Ce n’est pas un cadeau, il était en trop.',-15,5,0,'Le cake était excellent. Il n’était pas en trop du tout.'],
  ['Demander si elle entendait tout','Donc vous entendez… tout ?','Depuis TROIS ANS. Je connais vos titres avant leur sortie.',0,1,26,'« MA HATEUSE HABITE EN DESSOUS » : elle a exigé de relire le titre.'],
  ['Demander pourquoi elle regarde','Vous m’entendez déjà, pourquoi regarder en plus ?','Pour vérifier. Et parce que c’est très silencieux, quand vous n’êtes pas là.',0,6,0,'Tu tapes maintenant deux coups au sol en rentrant. Elle répond.']]],
 ['bg3',()=>S.peak>=3e6,'Des gens disent du mal de vous dans vos commentaires. C’est MON travail. J’ai supprimé 400 messages d’amateurs. Ils ne savent même pas critiquer.',[
  ['L’engager comme modératrice','Brigitte, je vous engage','J’accepte. Première décision : plus de majuscules avant midi.',-35,3,18,'Ton chat est devenu l’endroit le plus poli d’Internet. Les gens ont peur.'],
  ['La remercier','Merci, Brigitte. Vraiment.','Ne dites pas « vraiment ». Ça affaiblit la phrase. …De rien.',0,6,0,'Elle a mis un cœur. Puis elle l’a retiré. Puis elle l’a remis.'],
  ['Lui demander un cours de critique','Apprenez-leur, en vidéo','« Bien détester, en dix leçons. » J’ai déjà le plan.',0,1,34,'Leçon 1 : « On dit bonjour d’abord. »']]],
 ['bg4',()=>S.peak>=4e7,'Je déménage chez ma sœur. À la mer. J’ai compté : j’ai vu 1 204 de vos vidéos. Il y en a trois de bonnes. Je ne vous dirai pas lesquelles. Bonne continuation, voisin.',[
  ['L’aider à déménager','Je porte les cartons. Tous.','Attention, celui-là est fragile. Ce sont vos vidéos. Je les ai mises sur cassettes.',0,8,0,'Elle avait écrit une note sur chaque cassette. Tu as vu un 14 sur 20.'],
  ['Demander lesquelles','LESQUELLES, Brigitte ?','La blague du frigo. Celle de la fuite. Et celle où vous avez répondu à la petite.',0,4,30,'Tu les as épinglées. Elle a commenté : « Mal rangé. »'],
  ['Lui dédier une vidéo','La prochaine est pour vous','Faites-la courte.',0,3,42,'Elle dure 2 minutes. C’est la quatrième bonne. Elle te l’a écrit, avec une carte postale.']]]]);
