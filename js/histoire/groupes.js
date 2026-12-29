/* ========== V15 : groupes de créateurs, quêtes du début, chat, Maman puis Genhar ========== */
/* ---------- qui parle dans les groupes ---------- */
Object.assign(WHO,{P:'Papy Manette',b:'Baby Piscine',D:'Bientôt Daniel',X:'Maxi Concept',l:'Lola Positive',C:'Capitaine Clavier',J:'Jean-Biceps',r:'Léo Résume',F:'Pif et Rigolo',f:'Frérot Tranquille',O:'Presse-Agrume',Z:'Capitaine Zéro',g:'Galva',W:'Docteur W',m:'Mamie',v:'La dame du dessous',p:'M. Prigent',G:'Le gardien'});
const PASS={Mamie:'#8a5fa8','La dame du dessous':'#7a5a8c','M. Prigent':'#6d4a2b','Le gardien':'#3f6b52'};
/* un groupe où tu réponds, et un groupe que tu regardes seulement */
const GQ=(k,id,n,m,x,o,f,o2)=>{const[,xx,oo,say]=DISC(k,x,o);QM(k,n,'#117a46',xx,oo,say,f,o2);GRP[k]={id,n,m}};
const GW=(k,id,n,m,x,cond)=>{QM(k,n,'#117a46',Array.isArray(x)?x:[x],[['·',0,0,0,''],['·',0,0,0,''],['·',0,0,0,'']],[['',''],['',''],['','']],undefined,{w:1});GRP[k]={id,n,m};STORY[k]=[1,()=>!S.lt[k]&&cond()]};
const une=(k,cond,pr=1)=>{STORY[k]=[1,()=>!S.lt[k]&&cond(),pr]};
/* ---------- le chat ---------- */
const CATC=[['#f0963c','#fff'],['#2b2f3a','#fff'],['#b9bcc4','#fff']],CATN=['','Saucisse','Wifi','Monsieur Croquette'];
const chat_=(p=0,c=CATC[(S.cat||1)-1])=>`<path d="M${p?'78 88c26 4 26-30 10-32':'74 84c26 0 20-40 34-42'}" stroke="${c[0]}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 92c0-46 56-46 56 0z" fill="${c[0]}"/><path d="M36 92c0-24 28-24 28 0z" fill="${c[1]}"/><path d="M26 18l4 18 16-8zM74 18l-4 18-16-8z" fill="${c[0]}"/><ellipse cx="50" cy="42" rx="26" ry="22" fill="${c[0]}"/><ellipse cx="50" cy="51" rx="12" ry="9" fill="${c[1]}"/>${p===1?'<path d="M34 42c3 4 8 4 11 0M55 42c3 4 8 4 11 0" stroke="#17181b" stroke-width="3" fill="none"/>':'<ellipse cx="40" cy="41" rx="4.500" ry="6" fill="#ffd23e"/><ellipse cx="60" cy="41" rx="4.500" ry="6" fill="#ffd23e"/><ellipse cx="40" cy="41" rx="1.800" ry="5" fill="#17181b"/><ellipse cx="60" cy="41" rx="1.800" ry="5" fill="#17181b"/>'}<path d="M47 48h6l-3 4z" fill="#e2475b"/><path d="M28 50l-14-3M28 54l-14 3M72 50l14-3M72 54l14 3" stroke="#fff" stroke-width="1.500"/>`;
/* il va et vient : présent deux fois sur trois, il change toutes les 2 minutes */
const catNow=()=>S.cat&&Math.floor(now()/12e4)%3?1:0;
/* sur l'épaule en format vertical, posé à gauche en format large */
const catS=o=>`<g transform="${o.near?'translate(88 238) scale(.62)':o.bare?'translate(34 168) scale(.86)':'translate(18 232) scale(.92)'}">${chat_(Math.floor(now()/12e4)%2)}</g>`;
const CATBG=['#ffd9c2','#cfe3ea','#e6dcf5','#dff1e6'];
const catSc=i=>`<rect width="100" height="100" fill="${CATBG[+i[1]]}"/>${['<circle cx="50" cy="50" r="40" fill="#fff6"/>','<path d="M0 74h100v26H0z" fill="#8a5a2b"/>','<path d="M12 60h76v26H12z" fill="#b98a55"/><path d="M12 60l-8-10h12zM88 60l8-10H84z" fill="#d9ae7a"/>','<rect x="8" y="66" width="84" height="22" rx="4" fill="#3a3f4a"/><path d="M14 71h72M14 77h72M14 83h72" stroke="#6b727e" stroke-width="3" stroke-dasharray="6 2"/>'][+i[1]]}<g transform="translate(25 13) scale(.5)">${chat_(+i[1]%2)}</g>`;
const CATCAP=['Il a choisi l’angle. Et la lumière. Et moi.','Prise 40. Lui, il a réussi à la première.','Il ne regarde pas l’objectif. Il te juge, toi.','Le carton coûtait 0 €. Le jouet, 45.','Il a répondu à mes mails en marchant dessus.','Plus de likes que moi. On n’en parle pas à table.'];
/* ========== LES CINQ GROUPES ========== */
const gCre=['g-cre','Les créateurs (sans Presse-Agrume)'],mCre=['Lola Positive','Capitaine Clavier','Maxi Concept','Jean-Biceps','Bientôt Daniel'];
GQ('gc1',...gCre,mCre,G('S:Lola Positive t’a ajouté au groupe','l:Coucou ! Bienvenue dans le groupe des créateurs ! 🌸','C:c’est qui','X:LE NOUVEAU !!! IL A COMBIEN DE BUDGET ?','J:IL SOULÈVE COMBIEN ?','l:Ne les écoute pas. Dis bonjour !'),[
 ['Dire bonjour à tout le monde','Bonjour tout le monde ! Merci de m’accueillir',G('l:Oh il est POLI','C:méfions-nous','React:❤️'),0,3,0,'Ils t’ont donné un surnom. Tu ne sauras lequel que dans six mois.'],
 ['Envoyer un vocal de 4 minutes','🎤 4:12',G('C:non','X:NON','J:J’AI ÉCOUTÉ EN COURANT. J’AI FINI AVANT LUI.'),0,-1,20,'Ton vocal est devenu une sonnerie.'],
 ['Demander qui paie','C’est quoi le tarif, pour une collab ?',G('l:…','C:ah. il est comme ça.','X:MOI JE PAIE ! EN IDÉES !'),35,-3,0,'Maxi t’a payé en idées. Et un peu en argent.']]);
une('gc1',()=>S.peak>=6e4&&on('col'));
GW('gc2',...gCre,mCre,G('C:qui a utilisé MA miniature','X:c’est pas moi','C:Maxi. y a mon visage dessus.','X:C’EST UN HOMMAGE','l:Les garçons…','J:BATTEZ-VOUS. EN POMPES.','C:j’ai plus de voix pour me disputer','X:alors j’ai gagné !!!','C:je l’écris en MAJUSCULES : NON','J:142, 143, 144','l:Personne ne t’a demandé de commencer, Jean.'),()=>S.lt.gc1&&S.peak>=9e4);
GW('gc3',...gCre,mCre,G('S:Bientôt Daniel a rejoint le groupe','D:Salut ! J’ai vu l’invitation','l:Daniel ! On t’a invité il y a trois ans !','D:oui je me suis dépêché','C:on parlait de quoi il y a trois ans','D:de la soirée de samedi. J’apporte les chips ?','X:LA SOIRÉE D’IL Y A TROIS ANS ?','D:je suis en bas'),()=>S.lt.gc2&&S.peak>=2e5);
GQ('gc4',...gCre,mCre,G('X:VOTE IMPORTANT','X:qui de nous survivrait le plus longtemps sur une île ?','J:MOI. JE DEVIENS L’ÎLE.','C:moi. si y a du wifi.','D:j’y serais déjà si j’avais trouvé mon maillot','l:Moi j’aurais décoré l’île. 🌺','X:et toi, tu votes qui ?'),[
 ['Voter Lola','Lola. Elle aurait un canapé au bout de deux jours.',G('l:DEUX jours ? Un seul. 💅','J:LE CANAPÉ, JE LE PORTE','React:🌺'),0,3,0,'Lola t’a envoyé un plan de l’île. Il y a un dressing.'],
 ['Voter pour toi','Moi, évidemment',G('C:il a peur des pigeons','X:LA PREUVE EST EN VIDÉO','React:😂'),0,-1,24,'La vidéo du pigeon a repris 2 millions de vues.'],
 ['Proposer de le faire pour de vrai','Et si on le faisait vraiment ?',G('X:J’AI DÉJÀ ACHETÉ L’ÎLE','l:Maxi, NON','X:ELLE FAIT 4 MÈTRES SUR 4. ON EST SERRÉS.'),0,1,30,'Vous avez tenu deux heures. À cause de la marée.']]);
une('gc4',()=>S.lt.gc3&&S.peak>=5e5);
GW('gc5',...gCre,mCre,G('X:vous avez vu pour son restaurant','C:chut il est dans le groupe','X:QUEL RESTAURANT','l:On pense à toi 💛','J:J’AVAIS PRIS L’ABONNEMENT BURGER À L’ANNÉE','C:ça existait ?','J:NON. J’AI JUSTE DONNÉ L’ARGENT.','D:il ouvre quand ? j’ai réservé'),()=>S.lt.gc1&&S.pj.i>=2);
GW('gc6',...gCre,mCre,G('S:Lola Positive a renommé le groupe « FAN CLUB DU CHAT »','l:JE L’AI VU DANS LE DÉCOR. IL EST PARFAIT.','C:il a mieux cadré que nous tous','X:il est dispo pour une collab ?','J:COMBIEN IL SOULÈVE','l:Des cœurs, Jean. Des cœurs.','S:Capitaine Clavier a renommé le groupe « Les créateurs (sans Presse-Agrume) »'),()=>S.lt.gc1&&!!S.cat);
GQ('gc7',...gCre,[...mCre,'Frérot Tranquille'],G('S:Frérot Tranquille a rejoint le groupe','f:salut','f:je voulais quitter le groupe mais le bouton est en haut','C:tu viens d’arriver','f:justement','l:Il faut juste lever le pouce ! 👍','f:lequel'),[
 ['Le retirer pour l’aider','Je te retire, bouge pas',G('S:Tu as retiré Frérot Tranquille','S:Frérot Tranquille a rejoint le groupe','f:oh non j’ai cliqué'),0,2,14,'Il fait maintenant partie du groupe pour toujours.'],
 ['Le convaincre de rester','Reste, tu peux ne rien dire',G('f:ah. ok. ça je sais faire.','React:👍','l:Trois mots de suite ! 🥹'),0,4,0,'Il n’a rien écrit pendant onze jours. Il a tout lu.'],
 ['Lancer un pari','Je parie qu’il n’arrive pas à partir',G('C:20 € sur lui','X:200 SUR LE BOUTON','f:je suis avec le bouton'),40,-2,0,'Le bouton a gagné. Toi aussi.']]);
une('gc7',()=>S.lt.gc4&&S.peak>=3e6);
GQ('gc8',...gCre,[...mCre,'Presse-Agrume'],G('S:Bientôt Daniel a ajouté Presse-Agrume','C:DANIEL','X:DANIEL','l:Daniel, le groupe s’appelle « SANS PRESSE-AGRUME »','D:ah. je me suis trompé de Daniel','O:Bonjour à tous ! Quel joli nom de groupe. Je ne le prends pas mal. Pas du tout. 🍊','J:…'),[
 ['Dire la vérité','Désolé. On avait un peu peur de toi.',G('O:De MOI ? Je collectionne des cuillères.','l:Des cuillères ?! Montre !','React:🥄'),0,5,0,'340 photos de cuillères. Le groupe n’a jamais été aussi heureux.'],
 ['Inventer une excuse','« Sans Presse-Agrume », c’est une recette de cocktail.',G('O:Bien sûr. Et il est bon, ce cocktail, sans moi ?','C:il est foutu','O:J’apporte une tarte.'),0,-2,26,'Il a apporté une tarte. Écrit dessus : « Sans rancune (un peu) ».'],
 ['Renommer le groupe','(tu renommes le groupe)',G('S:Tu as renommé le groupe « Avec Presse-Agrume »','O:Merci. Vraiment. J’ai la larme à l’œil et le zeste au cœur.','S:Capitaine Clavier a renommé le groupe « Les créateurs (sans Presse-Agrume) »'),0,2,16,'Il a trouvé ça très drôle. Poliment.']]);
une('gc8',()=>S.lt.gc7&&S.peak>=2e7);
GW('gc9',...gCre,mCre,G('l:On ne savait pas. Pour Monsieur Sympa. Personne ne savait.','C:il m’avait offert une montre','X:MOI AUSSI','J:MOI AUSSI. ELLE RETARDE.','D:elles retardent toutes','l:On en vend combien, si on donne tout au vrai refuge ?','C:onze montres.','X:DOUZE. J’EN AVAIS DEUX.'),()=>S.lt.gc1&&!!S.pr.fall);
GW('gc10',...gCre,[...mCre,'Enzo'],G('S:Maxi Concept a ajouté Enzo','E:YOOOOO','E:C’EST LE GROUPE DES CÉLÈBRES','E:JE SUIS DANS LE GROUPE DES CÉLÈBRES','C:qui l’a ajouté','E:TROP BIEN','E:je peux inviter lolo','l:Il est chou 🥺','C:il a envoyé 41 messages','E:42','S:Capitaine Clavier a mis le groupe en silencieux'),()=>S.lt.gc4&&S.enz.st>=3);
GQ('gc11',...gCre,mCre,G('l:Question sérieuse. Tu es énorme, maintenant.','C:genre vraiment énorme','X:PLUS GROS QUE MON BUDGET','l:Tu vas rester dans le groupe ?','D:il est encore là ? j’allais lui dire au revoir'),[
 ['Rester, évidemment','C’est ici que je lis en premier, le matin',G('l:💛💛💛','J:JE PLEURE. C’EST DU CARDIO.','React:❤️'),0,7,0,'Ils ont retrouvé ton premier vocal. 4 min 12. Ils l’ont tous réécouté.'],
 ['Rester, et filmer','Je reste. Et on en fait une vidéo, tous ensemble.',G('X:LE PLUS GROS CONCEPT DU MONDE','C:c’est juste nous sur un canapé','X:OUI'),0,3,42,'Une heure sur un canapé. Personne ne voulait que ça s’arrête.'],
 ['Vendre l’accès au groupe','Vous savez combien les gens paieraient pour lire ça ?',G('C:…','S:Lola Positive a supprimé 4 000 messages','l:Voilà.'),95,-9,0,'Tu as vendu les captures. Le groupe est resté silencieux un moment.']]);
une('gc11',()=>S.lt.gc7&&S.peak>=1.2e8);
/* ---------- on ne dit rien à Baby ---------- */
const gBab=['g-bab','On ne dit rien à Baby'],mBab=['Lola Positive','Maxi Concept','Capitaine Clavier'];
GQ('bb1',...gBab,mBab,G('S:Maxi Concept a créé le groupe','X:RÈGLE N° 1 : on ne dit RIEN à Baby Piscine','C:il a publié mes chaussons','l:Il a publié mon petit-déjeuner. À 6 h. J’étais au 4e étage.','X:donc on parle ICI. En sécurité.','l:Tu as un secret, toi ? Ici ça ne sort pas. 🤫'),[
 ['Raconter un vrai secret','Je dors encore avec mon doudou',G('l:Oh 🥹','C:respect','X:il a un nom ?'),0,3,0,'Le lendemain, Baby Piscine a publié : « SPOTTED : le doudou ». Bizarre.','L'],
 ['Raconter n’importe quoi','Je suis allergique au mercredi',G('X:C’EST GRAVE ?','C:ça se soigne le jeudi','React:😂'),0,0,22,'Le lendemain, Baby Piscine a titré : « IL SOUFFRE LE MERCREDI ». Bizarre.'],
 ['Se méfier','Il y a combien de personnes, dans ce groupe ?',G('X:4 !','C:je compte 5','X:c’est moi, je compte double'),0,4,0,'Ils n’ont pas cherché plus loin. Toi, si.']]);
une('bb1',()=>S.lt.gc1&&S.peak>=1.5e5&&!!S.lt.bpS);
GW('bb2',...gBab,mBab,G('C:il a encore tout publié. COMMENT il fait.','X:on a un micro chez nous ?','l:J’ai changé mes serrures.','C:j’ai démonté mon clavier','X:J’AI DÉMÉNAGÉ','b:oh là là, c’est vraiment incroyable, on se demande qui ça peut être 💦','l:Oui, hein.','C:bizarre','X:trop bizarre'),()=>S.lt.bb1&&S.peak>=3e5);
GQ('bb3',...gBab,[...mBab,'Baby Piscine'],G('C:attendez','C:qui a dit « 💦 » hier','l:…','X:…','b:personne 💦','C:BABY ?!','b:je suis là depuis le début. C’est MOI qui ai proposé le nom du groupe.','l:C’est vrai que c’était un bon nom.'),[
 ['L’exclure','Baby, dehors',G('S:Tu as retiré Baby Piscine','S:Un compte nommé « Pas Baby » a rejoint le groupe','X:Bienvenue !!!'),0,-2,22,'« Pas Baby » est très apprécié. Il apporte des croissants.'],
 ['Le garder','Reste. Mais tu ne publies rien.',G('b:…RIEN rien ?','l:Rien.','b:Personne ne m’a jamais gardé dans un groupe. (je pleure, je ne poste pas)'),0,6,0,'Il n’a rien publié pendant trois jours. Il a failli exploser.','L'],
 ['L’utiliser','Et si on lui donnait que des fausses infos ?',G('b:je vous LIS','X:ON LANCE LA RUMEUR DU DRAGON','b:quel dragon 👀'),0,-1,38,'« ILS ONT UN DRAGON » : semaine historique pour tout le monde.']]);
une('bb3',()=>S.lt.bb2&&S.peak>=8e5);
GW('bb4',...gBab,[...mBab,'Baby Piscine'],G('S:Maxi Concept a créé le groupe « On ne dit rien à Baby 2 »','X:cette fois on est tranquilles','C:enfin','l:Ouf.','b:ouf','X:…','C:…','b:oups 💦'),()=>S.lt.bb3&&S.peak>=5e6);
/* ---------- pixels, on dort pas ---------- */
const gPix=['g-pix','Pixels, on dort pas'],mPix=['Capitaine Clavier','Papy Manette','Galva'];
GQ('pxG',...gPix,mPix,G('S:Capitaine Clavier a créé le groupe','C:ok l’équipe. on défend. personne ne dort.','P:C’EST QUOI UN PIXEL. ÇA SE MANGE ?','g:FRÈRE j’arrive à la nage, je suis là dans 40 minutes','C:c’est sur internet','g:je nage quand même','C:toi, tu fais quoi ?'),[
 ['Prendre la nuit','Je prends la nuit. Tout seul.',G('C:un HÉROS','P:JE T’APPORTE UNE TISANE PAR FAX','React:☕'),0,3,14,'Tu as compté 4 000 pixels. Le 2 317 te regardait.'],
 ['Former Papy','Papy, clique sur la case rouge',G('P:LAQUELLE. IL Y A MON REFLET.','C:il a peint son écran','P:C’EST TRÈS JOLI'),0,5,0,'Il a tout peint au vernis à ongles. Son écran est magnifique.'],
 ['Envoyer Galva en espion','Galva, infiltre la Team Tortilla',G('g:DÉJÀ FAIT. ils sont hyper sympas','C:galva NON','g:ils ont fait une tortilla'),0,-1,26,'Il est revenu avec leur plan, et une part pour chacun.']],()=>{if(S.q?.k==='pix')qNext()});
GW('pxW',...gPix,mPix,G('C:c’est fini. on peut dormir.','P:DORMIR ? JE VIENS DE COMPRENDRE COMMENT ON CLIQUE','g:j’arrive !!! je suis là !!! c’est où ?','C:c’était hier','g:TROP BIEN on refait quand','P:J’AI ACHETÉ 11 VERNIS'),()=>S.qd.pix!=null&&S.q?.k!=='pix');
/* ---------- live caritatif ---------- */
const gZev=['g-zev','Live caritatif, qui ramène les câbles ?'],mZev=['Capitaine Zéro','Lola Positive','Bientôt Daniel'];
GQ('zvG',...gZev,mZev,G('Z:Bonjour l’équipe ! 54 heures. Une cape chacun. Qui ramène les câbles ?','l:Moi, j’ai les gâteaux et les guirlandes ! 🧁','D:les câbles c’est moi. je pars là.','Z:Daniel, c’est dans deux jours, c’est parfait','l:On devrait prévoir d’autres câbles.','Z:Et toi, tu ramènes quoi ?'),[
 ['Des câbles, au cas où','Des câbles. Je connais Daniel.',G('l:Merci 🙏','Z:Un homme prévoyant. Tu auras la grande cape.','D:ça va, j’ai dit que j’arrivais'),-20,5,0,'Daniel est arrivé à la fin. Avec UN câble. Pas le bon.'],
 ['Maman','Ma mère. Elle a fait 60 crêpes.',G('Z:SOIXANTE ?','l:Je l’aime déjà','React:🥞'),0,4,18,'Maman a tenu 54 heures. Personne n’a osé dormir devant elle.'],
 ['Des idées de promesses','J’ai des idées de promesses. Des mauvaises.',G('Z:Plus c’est mauvais, plus ils donnent.','l:Je ne me rase PAS la tête.','Z:Moi si. C’est fait.'),0,1,28,'Il s’était rasé avant même le début.']],()=>{if(S.q?.k==='zev')qNext()});
GW('zvW',...gZev,mZev,G('Z:On l’a fait. Je dors. Merci. Zzz','l:Il dort en écrivant ?','Z:zzzzzz oui','D:j’ai trouvé les câbles !!!','l:C’est fini, Daniel.','D:pour l’année prochaine alors','Z:zzz merci Daniel zzz'),()=>S.qd.zev&&S.q?.k!=='zev');
/* ---------- trottinettes, c'est du sérieux ---------- */
const gTro=['g-tro','Trottinettes, c’est du sérieux'],mTro=['Presse-Agrume','Galva','Maxi Concept','Enzo'];
GQ('tqG',...gTro,mTro,G('O:Bonjour à tous. Règle unique : on reste polis en doublant.','X:J’AI MIS UN MOTEUR DE FUSÉE','O:Alors une deuxième règle : pas de fusée.','g:moi je viens en trottinette depuis Lisbonne, je m’échauffe','E:MOI J’AI MIS DES AUTOCOLLANTS FLAMMES','E:ça va plus vite avec des flammes','O:C’est… scientifiquement charmant. Et toi, ta tactique ?'),[
 ['Demander des autocollants à Enzo','Enzo, il t’en reste, des flammes ?',G('E:OUI !!! J’EN AI 200 !!!','X:MOI AUSSI J’EN VEUX','O:…Une petite, pour moi. Discrète.'),0,4,10,'Tout le monde a des flammes. Presse-Agrume en a une, sous la semelle.'],
 ['Provoquer tout le monde','Je vous attends à l’arrivée. Avec un café.',G('g:OHHHHH','X:JE REMETS LA FUSÉE','O:Je relève le défi. Avec beaucoup de respect. Et de vitesse.'),0,-1,32,'Presse-Agrume s’entraîne la nuit, maintenant. Poliment.'],
 ['Étudier le circuit','Le virage 3 est piégeux. Je vous envoie un plan.',G('O:Tu aides tes adversaires ? Quelle classe.','X:il a dit PLAN ? je construis le virage 3 dans mon jardin'),0,3,0,'Ton équipe a pris de l’avance. Maxi a perdu son jardin.']],(m,g)=>{if(S.q?.k==='tro'){S.q.v+=[1,0,2][g];qNext()}});
GW('tqW',...gTro,mTro,G('O:Félicitations à tous. J’ai adoré chaque mètre.','X:ma fusée est partie sans moi','E:J’AI DOUBLÉ UN MONSIEUR','g:je viens d’arriver à Bordeaux ! ça a commencé ?','O:C’est terminé, mon ami.','g:je fais demi-tour alors','E:c’était le PLUS BEAU JOUR DE MA VIE','E:après mon anniversaire','E:non avant'),()=>S.qd.tro&&S.q?.k!=='tro');
