/* ========== LES QUÊTES DU DÉBUT ========== */
Object.assign(QST,{
 mam:{n:'L’anniversaire de Mamie',st:[{j:'gf',n:1000,f:()=>S.taps,t:'Filme la fête sur Goldfish : 1 000 vidéos.'},{msg:'mmB'},{fin:1}]},
 cha:{n:'Le chat de l’immeuble',st:[{vid:'AVIS DE RECHERCHE : IL A QUATRE PATTES ET AUCUN REMORDS'},{msg:'chB'},{msg:'chC',if:q=>q.v},{fin:1}]},
 clb:{n:'Le club des petits',st:[{j:'sa',n:2,th:'clb',f:()=>S.mi.clbsa||0,t:'Fais la promo des copains : 2 vidéos sur SkipAd.'},{msg:'clB'},{fin:1}]},
 mai:{n:'La maison des créateurs',st:[{j:'en',n:2,th:'mai',f:()=>S.mi.maien||0,t:'Montre la maison : prends 2 photos sur Envy.'},{msg:'maB'},{j:'sa',n:2,th:'mai',f:()=>S.mi.maisa||0,t:'Tournez à la chaîne : 2 vidéos sur SkipAd.'},{msg:'maC'},{fin:1}]}});
QST.pix.st.unshift({msg:'pxG'});QST.zev.st.unshift({msg:'zvG'});QST.tro.st.splice(1,0,{msg:'tqG'});
Object.assign(MNAME,{clb:'Le club des petits',mai:'La maison'});
Object.assign(MTIT,{clb:['JE TESTE LES JEUX DE PAPY (IL CRIE PENDANT)','CHOUQUETTE FAIT LE SON (MES VOISINS ONT DÉMÉNAGÉ)'],mai:['24 H DANS LA MÊME MAISON (PERSONNE NE PARTAGE LE WIFI)','QUI A FINI LE LAIT ? L’ENQUÊTE EN 11 PARTIES']});
Object.assign(MCAP,{mai:['La maison. Vue du seul angle rangé.','Quatre créateurs, une salle de bain']});
PROPS.mai=()=>'<path d="M50 8 6 46h12v44h64V46h12z" fill="#e8553d"/><path d="M18 46h64v44H18z" fill="#fff3d6"/><path d="M40 62h20v28H40z" fill="#8a5a2b"/><rect x="24" y="54" width="12" height="12" fill="#8fd0ef"/><rect x="64" y="54" width="12" height="12" fill="#8fd0ef"/>';
PROPS.clb=()=>'<path d="M50 88C-10 48 24 4 50 30c26-26 60 18 0 58z" fill="#e2475b"/><text x="50" y="60" font-size="26" font-weight="900" text-anchor="middle" fill="#fff">50k</text>';
Object.assign(QE,{
 mam:()=>['Mamie est virale','Elle a soufflé '+mamieAge()+' bougies et dit : « C’est qui, le monsieur avec la lampe ? » Le monsieur, c’est toi. La vidéo a fait dix fois tes scores habituels.',12,60,3],
 cha:q=>q.v?[`Bienvenue, ${CATN[S.cat]||'le chat'} !`,'Il vit chez toi, maintenant. Il passera dans tes vidéos quand il en aura envie, et parfois sur Envy.',10,60,5]:['Mauvais coupable','Le chat était ailleurs. Il est rentré tout seul, avec une saucisse, et il t’a regardé de haut. Il se perdra sûrement encore.',4,30,0],
 clb:()=>['Le club est né','Trois créateurs, une promesse et 14 autocollants. Ils ont tous parlé de toi.',9,70,3],
 mai:q=>['La maison ferme',['Tout le monde a pleuré. Puis tout le monde a cherché ses chaussettes.','Vous avez rendu les clés. Le propriétaire a demandé ce qu’était « cette odeur ». Personne ne sait.'][q.v?0:1],8,180,3]});
/* 1. Mamie */
const gFam=['g-fam','Famille ❤️ (ne pas quitter)'],mFam=['Maman','Enzo','Mamie'];
GQ('mmA',...gFam,mFam,G('S:Maman t’a ajouté au groupe','M:Coucou mes amours ! Samedi, Mamie a {age} ans ! On lui offre quoi ? 🎂','m:JE SUIS DANS LE GROUPE','M:Oh. Bonjour Maman.','E:UN QUAD','E:mamie tu veux un quad','m:QU’EST CE QU’UN QUAD','M:Mon chéri, tu as une idée ?'),[
 ['Une fête, tous ensemble','On fait une fête. Et je filme un peu.',G('m:JE METS MA ROBE VERTE','M:C’est la meilleure idée du monde 🥰','E:ET LE QUAD ?'),0,2,0,'Rendez-vous sur Goldfish pour filmer la fête.','Q'],
 ['Un smartphone','Un téléphone ! Comme ça elle verra mes vidéos',G('m:J’EN AI UN. JE T’ÉCRIS AVEC.','E:mdr mamie','M:Alors une fête, et tu filmes ? 🎈'),0,0,8,'Rendez-vous sur Goldfish pour filmer la fête.','Q'],
 ['Le quad','Enzo a raison : un quad',G('E:JE LE SAVAIS','m:JE LE PRENDS EN VERT','M:Non. NON. Bon. Et on fait AUSSI une fête.'),0,1,14,'Il y a un quad vert dans le garage. Rendez-vous sur Goldfish pour filmer la fête.','Q']],()=>qStart('mam'));
MK.mmA.o.flat().find(o=>o[0]==='Le quad').eu=500;
GQ('mmB',...gFam,mFam,G('E:MAMIE','E:MAMIE T’ES EN TENDANCE','E:MAMIE T’AS 400 000 VUES','m:C’EST BEAUCOUP ?','M:C’est plus que lui en un mois 🙈','m:DES GENS M’ENVOIENT DES CŒURS. J’EN FAIS QUOI ?'),[
 ['Lui dire d’en profiter','Tu les gardes, Mamie. Ils sont à toi.',G('m:JE LES METS DANS LE TIROIR','M:Je pleure dans le gratin','React:❤️'),0,4,0,'Elle a imprimé 60 cœurs. Le tiroir ne ferme plus.'],
 ['Lui proposer une chaîne','Mamie, tu devrais ouvrir une chaîne !',G('m:JE PRÉFÈRE LA TIENNE. ELLE A BESOIN D’AIDE.','E:OUUUUH','React:😂'),0,1,22,'Internet demande Mamie dans toutes tes vidéos.'],
 ['Être un peu jaloux','400 000 ? Avec une bougie ?',G('m:{age} BOUGIES.','E:elle t’a eu','M:Mon chéri, tu es très bien aussi 💛'),0,-1,12,'Mamie t’a envoyé un cœur. Du tiroir.']],()=>{if(S.q?.k==='mam')qNext()});
/* pendant le guide d'Enzo, c'est lui qui choisit le moment (gSuite, dans guide.js) */
une('mmA',()=>!gdDeb()&&!gMami()&&S.peak>=200&&S.taps>=20&&qNew('mam'));
/* 2. le chat de l'immeuble */
const gImm=['g-imm','Immeuble B, URGENT'],mImm=['La dame du dessous','M. Prigent','Le gardien'];
GQ('chA',...gImm,mImm,G('G:Bonjour. Le chat du hall a disparu.','p:Quel chat ?','G:Celui que tout le monde nourrit en disant « ce n’est pas moi ».','p:Ah. Celui-là.','v:Je n’ai rien vu. Je ne regarde JAMAIS par la fenêtre. Sauf à 14 h, 16 h et 19 h.','G:Le jeune du dessus fait des vidéos, non ?'),[
 ['Tourner un avis de recherche','Je fais une vidéo pour le retrouver',G('G:Merci. Mettez une photo où il a l’air honnête.','v:Il n’en existe pas.'),0,3,0,'La vidéo t’attend sur SkipAd.','Q'],
 ['Promettre une récompense','Une récompense, et on le retrouve ce soir !',G('p:Combien ?','v:M. Prigent, vous n’avez pas honte ?','p:Je demande.'),-15,2,14,'La vidéo t’attend sur SkipAd.','Q'],
 ['Pas maintenant','Je suis en plein tournage, désolé',G('v:On vous ENTEND, qu’il est en plein tournage.','G:Prévenez-nous.'),0,-2,0,'Le chat est toujours dehors.','T']],(m,g)=>{if(g<2)qStart('cha')});
/* une fois adopté, le chat reste, avec son nom, dans toutes les parties : on ne le cherche plus */
STORY.chA=[12,()=>!S.cat&&S.peak>=1500&&open_('sa')&&qNew('cha'),1];
const CHQ=[
 G('G:Votre vidéo a tout réveillé. On a trois témoignages.','G:Moi, j’ai fouillé la cave. Rien, à part trois vélos et un sapin.','v:Chez moi il n’y a que mon poisson. Il va bien. Il est très VIVANT.','p:Moi je n’ai pas de chat. J’ai juste acheté 14 boîtes de sardines. Je déteste le poisson.','v:À vous de dire, jeune homme.'),
 G('G:Votre vidéo a tout réveillé. On a trois témoignages.','p:J’étais à la belote. J’ai perdu, demandez à tout le monde.','v:Je suis allergique. Je pleure rien qu’en voyant votre photo de lui.','G:Moi, je… ces poils sur ma veste ? C’est ma barbe. Elle est rousse. Par endroits. Depuis hier.','p:À vous de dire, jeune homme.'),
 G('G:Votre vidéo a tout réveillé. On a trois témoignages.','G:J’ai fait le tour des étages. J’ai entendu miauler au 3e.','p:Moi je suis au 2e. Et je miaule très mal.','v:C’est ma BOUILLOIRE. Elle fait « miaou » quand elle est prête. C’est un modèle récent.','G:À vous de dire, jeune homme.')];
const CHOK=[G('p:…Il avait froid. Il s’appelle « Ce n’est pas moi ».','G:M. Prigent, il fait 26 degrés.'),G('G:…Il s’est endormi dans ma casquette. Je n’ai pas eu le courage.','v:C’est le premier signe de tendresse de cet immeuble.'),G('v:…Il est entré tout SEUL. Je lui ai seulement ouvert, installé un coussin et cuisiné un poulet.','p:Un POULET ?')];
const CHKO=[G('p:MOI ? Fouillez ! …Vous voyez. Rien. Des sardines et de la dignité.','v:Le voilà qui rentre tout seul, avec une saucisse.'),G('G:Moi ? Après vingt ans de service ? …Tiens, il est sur la boîte aux lettres. Avec une saucisse.','p:Bravo l’enquête.'),G('v:MOI ? Jeune homme, je vais commenter ça. Longuement.','G:Il est revenu. Il a une saucisse. On ne posera pas de question.')];
GQ('chB',...gImm,mImm,CHQ,[
 ['Accuser M. Prigent','C’est vous, monsieur Prigent.','',0,0,0,''],
 ['Accuser le gardien','C’est vous, le gardien.','',0,0,0,''],
 ['Accuser la dame du dessous','C’est vous, madame.','',0,0,0,'']],(m,g)=>{const ok=g===m.x;m.log=[{me:SAY.chB[g*2][0],rep:nmx((ok?CHOK:CHKO)[g])}];m.ctx=ok?'Bien vu ! Le chat est retrouvé.':'Raté. Mais le chat est rentré tout seul.';if(S.q?.k==='cha'){S.q.v=ok?1:0;qNext()}},{rx:1,quiz2:1});
GQ('chC',...gImm,mImm,G('G:On a voté. Il dort chez tout le monde et il ne paie de loyer à personne.','p:Il a choisi votre porte, jeune homme. Il est devant.','v:Donnez-lui un VRAI nom. Pas un nom d’Internet.','G:Il s’appelle comment ?'),[
 ['Saucisse','Saucisse. C’est sa passion.',G('G:Ça lui va.','v:J’ai connu un Saucisse. Un homme très bien.','React:🌭'),0,3,0,'Saucisse est entré, a fait le tour, et a pris ta chaise.'],
 ['Wifi','Wifi. Parce qu’il disparaît tout le temps.',G('p:Et il est lent, le matin.','v:J’avais dit : PAS un nom d’Internet.'),0,3,0,'Wifi capte surtout près du radiateur.'],
 ['Monsieur Croquette','Monsieur Croquette',G('G:Monsieur. Très bien. Il aime qu’on le respecte.','p:Bonjour, Monsieur.'),0,3,0,'Monsieur Croquette t’a serré la patte. Une fois.']],(m,g)=>{S.cat=g+1;if(S.q?.k==='cha')qNext()});
/* 3. le club des petits */
const gClb=['g-clb','Moins de 50k, gros cœur'],mClb=['Papy Manette','Baby Piscine','Chouquette'];
GQ('clA',...gClb,mClb,G('S:Papy Manette a créé le groupe','P:ON EST TOUS PETITS. ENSEMBLE ON EST UN MOYEN.','b:Parle pour toi mon chou, je suis en pleine ascension 💦','D:SALUT LES BEAUX GOSSES !!!','b:…Il a 10 millions d’abonnés, lui.','P:IL A DIT BONJOUR. IL RESTE.','P:JE PROPOSE UN PACTE. MÊME CÉLÈBRES, ON RESTE COPAINS. QUI SIGNE ?'),[
 ['Promettre pour de vrai','Je signe. Même à un milliard.',G('P:JE LE NOTE SUR LE FRIGO','D:JE SIGNE AUSSI ! JE SIGNE DEUX FOIS !','React:🤝'),0,4,0,'Le papier est sur le frigo de Papy. Il y restera longtemps.','Q'],
 ['Signer en croisant les doigts','Je signe ! (à peu près)',G('b:J’AI VU TES DOIGTS. PLOUF.','P:QUELS DOIGTS'),0,-3,16,'Baby a la photo de tes doigts croisés. Il la garde.','Q'],
 ['Demander ce que ça rapporte','Et on gagne quoi, avec ce pacte ?',G('P:DES COPAINS.','D:ET DES AUTOCOLLANTS ! J’en ai 11 000 !'),20,-1,0,'Il y a vraiment eu des autocollants. Tu as vendu les tiens.','Q']],(m,g)=>{S.pr.clb=[3,1,2][g];qStart('clb')});
GQ('clB',...gClb,mClb,G('P:J’AI GAGNÉ 11 ABONNÉS. J’AI APPELÉ LES 11.','b:Moi 200. J’ai dit que tu pleurais en vidéo. Ça a aidé.','D:MOI 90 000 DEPUIS CE MATIN ! C’est bien ou pas ?','P:ON FÊTE ÇA ? J’AI DU CIDRE DE 1998'),[
 ['Venir boire le cidre','J’apporte les verres',G('P:ET UNE PERCEUSE. LE BOUCHON RÉSISTE.','D:J’ARRIVE LES BEAUX GOSSES !','React:🥂'),0,4,0,'Chouquette est venu avec 40 chouquettes. Il en a mangé 38. Il a pleuré pour les 2 autres.'],
 ['Fêter ça en vidéo','On ouvre le cidre en direct',G('b:Je filme le plafond, au cas où.','P:RECULEZ'),0,1,24,'Le bouchon n’est jamais redescendu.'],
 ['Vendre le cidre','1998 ? C’est une bouteille de collection',G('P:C’EST UNE BOUTEILLE DE JUS OUBLIÉE, MON GRAND.','b:PLOUF.'),30,-3,0,'Quelqu’un l’a achetée. On ne l’a pas revu.']],()=>{if(S.q?.k==='clb')qNext()});
STORY.clA=[12,()=>S.peak>=6e3&&open_('sa')&&qNew('clb'),1];
/* des heures plus tard, la promesse revient */
GQ('clC',...gClb,mClb,G('S:Papy Manette a épinglé un message','P:J’AI RANGÉ MON FRIGO. J’AI RETROUVÉ LE PAPIER.','D:LE PAPIER AVEC UN CŒUR ? C’EST MOI LE CŒUR !','P:« MÊME CÉLÈBRES, ON RESTE COPAINS. » IL Y A TA SIGNATURE.','b:Il a des millions d’abonnés, Papy. Il ne répond plus aux petits.','P:MOI JE PENSE QU’IL VA RÉPONDRE.'),[
 ['Tenir ta promesse','Je suis là. Samedi, chez Papy. Je ramène tout.',G('P:JE LE SAVAIS. BABY, TU ME DOIS 5 €.','b:…Je pleure. Ne le dites à personne. Je m’en charge.','D:SAMEDI !!! J’APPORTE FOURCHETTE ! IL DESCEND D’UN PYLÔNE !'),-40,9,0,'Le cidre de 1998 était encore meilleur. Même le jus.'],
 ['Les inviter dans une énorme vidéo','Samedi, on tourne. Tous les quatre. Sur ma chaîne.',G('P:DEVANT TOUS CES GENS ? JE METS LA CRAVATE DE BOSS.','b:PLOUF. PLOUF PLOUF PLOUF.'),0,4,45,'« ON S’ÉTAIT PROMIS » : ta vidéo la plus partagée de l’année.'],
 ['Répondre par ton assistant','Bonjour, ceci est une réponse automatique',G('P:…BONJOUR, RÉPONSE AUTOMATIQUE.','S:Papy Manette a retiré le message épinglé'),60,-10,0,'Le papier n’est plus sur le frigo.']],(m,g)=>{for(const i of[0,1,2])S.am[i]=g===2?0:Math.max(2,S.am[i]||0);m.fx=[m.fx,g===2?'− amitié avec les trois':'+ amitié : les trois sont tes amis'].filter(Boolean).join(' · ')});
une('clC',()=>S.qd.clb&&S.peak>=6e6);
/* 4. la maison des créateurs */
const gMai=['g-mai','La coloc (qui a fini le lait)'],mMai=['Lola Positive','Capitaine Clavier','Maxi Concept'];
GQ('maA',...gMai,mMai,G('X:J’AI LOUÉ UNE MAISON','l:Il a loué une maison.','X:ON Y VIT TOUS. ON TOURNE TOUT LE TEMPS. C’EST LE CONCEPT.','C:y a la fibre ?','X:Y A UNE PISCINE','C:c’est pas ma question','l:Il reste une chambre. Enfin, un placard. Tu viens ? 🏡'),[
 ['Prendre le placard','Je prends le placard. J’ai l’habitude.',G('l:Je te fais des rideaux !','X:BIENVENUE CHEZ NOUS !!!','React:🏡'),0,2,10,'Tu dors avec l’aspirateur. Il s’appelle Bruno.','Q'],
 ['Négocier la grande chambre','Je viens si j’ai la grande chambre',G('C:c’est la mienne','X:OK PRENDS LA MIENNE, JE DORS DANS LA PISCINE'),0,-2,20,'Maxi dort sur un matelas gonflable. Dans la piscine.','Q'],
 ['Pas maintenant','Je préfère mon chez-moi',G('l:On garde le placard au chaud 💛'),0,2,0,'Le placard t’attend.','T']],(m,g)=>{if(g<2)qStart('mai')});
STORY.maA=[14,()=>S.peak>=1.2e5&&open_('en')&&S.lt.gc1&&qNew('mai'),1];
GQ('maB',...gMai,mMai,G('l:On doit parler de la vaisselle.','C:c’est pas la mienne','X:c’est pas la mienne','l:Il y a une assiette avec écrit « MAXI » dessus.','X:c’est un AUTRE Maxi','C:qui a fini le lait','l:Et qui a mis le lait VIDE au frigo ?'),[
 ['Faire la vaisselle','C’est bon, je m’en occupe',G('l:Tu es un ange.','C:il est suspect','React:🧽'),0,4,0,'211 assiettes. Vous êtes quatre.'],
 ['Organiser un procès filmé','Procès ce soir, en direct. Je suis le juge.',G('X:JE PLAIDE COUPABLE MAIS AVEC DES EFFETS SPÉCIAUX','C:j’ai des preuves. et plus de voix.'),0,1,30,'Verdict : c’était le chat. Il n’y a pas de chat.'],
 ['Avouer pour le lait','…Le lait, c’est moi.',G('l:…','C:…','X:LE TRAÎTRE DORT DANS LE PLACARD'),0,2,12,'Tu as racheté douze bouteilles. Elles sont déjà vides.']],()=>{if(S.q?.k==='mai')qNext()});
GQ('maC',...gMai,mMai,G('l:Bon. Le propriétaire a vu la vidéo de la catapulte.','X:laquelle','l:On doit rendre la maison. Ou alors l’un de nous part, et on garde le bail.','C:qui part ?','l:On te laisse décider. Tu es le seul à avoir lavé une assiette.'),[
 ['On part tous ensemble','Personne ne part tout seul. On rend les clés.',G('X:JE PLEURE DANS LA PISCINE','C:elle est vide depuis mardi','l:💛'),0,6,0,'Dernière photo devant la maison. Il manque un mur, mais on ne le voit pas.'],
 ['Un grand final en vidéo','On fait nos adieux en vidéo. Énorme.',G('X:ON FAIT EXPL… d’accord, on ne fait pas exploser.','l:Merci.'),0,2,34,'Adieux de deux heures. Le propriétaire a pleuré. De colère, au début.'],
 ['Garder le bail pour toi','Je garde la maison. Tout seul.',G('C:ah','X:ah','l:…On prend nos affaires.'),110,-8,0,'Tu as sous-loué les chambres. C’est très silencieux.']],(m,g)=>{if(S.q?.k==='mai'){S.q.v=g===2?0:1;qNext()}});
