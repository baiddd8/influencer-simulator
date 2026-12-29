/* ========== LES CRÉATEURS : caractères, vidéos, messages ========== */
[['Ce jeu vidéo m’a volé mon enfance','La manette qui ne marche que le mardi','Je relis la notice en hurlant','Pixel ou moisissure ?'],
['Qui a VRAIMENT supprimé cette vidéo ?','4 h sur un compte à 3 abonnés','Il répondait à ses propres commentaires','J’ai retrouvé le sosie'],
['Bientôt.','Vidéo en cours de montage (2019)','Je reviens. Partie 1.','Excusez le retard, partie 6'],
['Je donne tout (cagnotte en description)','Merci. Juste merci.','Un câlin, 1 €','Visite du siège de l’association (la piscine)'],
['24 h dans une piscine de raclette','J’ai loué un pays (petit)','Le toboggan à 80 000 €','On a reconstruit ma maison en chips'],
['Look du jour : confiance','10 raisons de sourire un lundi','J’ai transformé ma pluie en accessoire','Rangement et rayonnement'],
['On recrute un gaucher rapide','Finale perdue, fête gagnée','300 clics par minute, 0 ami','Le maillot est livré sans manches'],
['Je porte ma voiture au lieu de la conduire','Des squats dans l’avion','Mon petit-déj : 40 œufs et un regret','J’ai fait du sport avec un tracteur'],
['L’actu en 90 secondes, respiration comprise','5 infos, 4 mauvaises','On vous explique ce qu’on n’a pas compris','Le débat dure plus longtemps que la loi'],
['3 anecdotes, 1 mensonge, 0 honte','Le perdant se tatoue le code postal','On échange nos mères 24 h','Gage : dire « pouet » au tribunal'],
['Frère, je réagis à ma propre réaction','Live de 9 h, j’ai dit deux phrases','J’ai trouvé un bouton dans les réglages','Pâtes. Encore.'],
['QUI EST LE VRAI ? (avec 40 facteurs)','Le film qu’on n’aurait pas dû regarder','On chante faux avec un orchestre','J’ai vieilli de 10 ans en une vidéo'],
['…','.','(silence)','Coquille, le film'],null,
['54 h de live pour la bonne cause','Je n’ai pas dormi, vous non plus','Le compteur monte, mes yeux descendent','On a atteint le palier « crête »'],
['Je traverse l’Atlantique en pédalo','La tour Eiffel, à reculons','Le périph en rampant : jour 12','J’ai vécu un mois dans un rond-point'],
['Je joue les 12 rôles, surtout les méchants','Il commandait toujours la même pizza','Le doubleur a démissionné','La mamma contre l’ananas'],
['Le dernier à lâcher le fromage gagne une ville','J’ai offert un avion à un pigeon','1 € contre 1 000 000 € : la chaussette','J’ai enterré un billet, creusez'],
['Une vidéo. Voilà.','Je passais dans le coin','À dans trois ans','J’avais une idée en 2016']].forEach((x,i)=>{if(x)CRV[i]=x});
/* accessoires dessinés par-dessus le visage */
const gls=(c,f='none')=>`<g fill="${f}" stroke="${c}" stroke-width="4"><circle cx="161" cy="197" r="15"/><circle cx="199" cy="197" r="15"/><path d="M176 196h8"/></g>`;
const brd=c=>`<path fill="${c}" fill-rule="evenodd" d="M135 210c0 42 20 56 45 56s45-14 45-56c-8 10-20 4-28 2-10-3-24-3-34 0-8 2-20 8-28-2zM162 222a18 10 0 1 0 36 0a18 10 0 1 0-36 0z"/>`;
const cap=(c,d)=>`<path d="M130 172c0-48 100-48 100 0z" fill="${c}"/><path d="M126 170h112c8 0 8 12 0 12H126z" fill="${d}"/>`;
const hst=c=>`<path d="M129 200c0-88 102-88 102 0" fill="none" stroke="${c}" stroke-width="9"/><rect x="120" y="188" width="17" height="32" rx="8" fill="${c}"/><rect x="223" y="188" width="17" height="32" rx="8" fill="${c}"/>`;
const ACC={0:gls('#5a4632')+brd('#c9ccd2'),1:'<path d="M116 150c26-12 102-12 128 0v13c-26-12-102-12-128 0z" fill="#17181b"/><rect x="132" y="138" width="42" height="28" rx="13" fill="#27c3d9" stroke="#fff" stroke-width="5"/><rect x="186" y="138" width="42" height="28" rx="13" fill="#27c3d9" stroke="#fff" stroke-width="5"/><path d="M140 146l10-3M194 146l10-3" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',2:brd('#3a2a20')+'<path d="M126 176l-14-34 28 10 4-36 24 26 16-34 14 34 26-24 2 36 28-8-16 34c-30-22-82-22-112-4z" fill="#3a2a20"/>',3:'<ellipse cx="180" cy="112" rx="42" ry="10" fill="none" stroke="#ffd23e" stroke-width="7"/>',4:'<path d="M180 88l34 72h-68z" fill="#ff4f6d"/><circle cx="180" cy="88" r="9" fill="#ffd23e"/><path d="M164 126h32M155 144h50" stroke="#fff" stroke-width="5"/>',5:'<g transform="translate(219 152)"><g fill="#fff"><circle cx="0" cy="-13" r="9"/><circle cx="12" cy="-4" r="9"/><circle cx="8" cy="10" r="9"/><circle cx="-8" cy="10" r="9"/><circle cx="-12" cy="-4" r="9"/></g><circle r="7" fill="#ffd23e"/></g>',6:hst('#2f6fe0')+'<path d="M137 204l-2 30 26 4" stroke="#2f6fe0" stroke-width="4" fill="none"/>',7:'<path d="M133 162h94v15h-94z" fill="#e6002d"/><path d="M133 167h94" stroke="#fff" stroke-width="3"/>'+brd('#1c1614'),8:gls('#17181b')+'<path d="M172 288h16l6 60-14 16-14-16z" fill="#c4242f"/>',9:'<circle cx="180" cy="210" r="11" fill="#e6002d"/><path d="M130 168c10-40 90-40 100 0" stroke="#2fa7c4" stroke-width="14" fill="none"/>',10:cap('#17181b','#33363d')+gls('#17181b','#17181b')+brd('#17181b'),11:'<path d="M136 156a44 44 0 0 1 88 0z" fill="#ff9a2e"/><path d="M143 153a37 37 0 0 1 74 0z" fill="#ffd9a3"/><path d="M180 153v-34M180 153l-26-24M180 153l26-24" stroke="#ff9a2e" stroke-width="4"/>',14:'<path d="M128 166c0-14 22-40 52-40s52 26 52 40z" fill="#fff"/><path d="M130 164h100v14H130z" fill="#17294a"/><circle cx="180" cy="150" r="9" fill="#ffd23e"/>'+gls('#17294a'),15:'<path d="M128 172c0-60 104-60 104 0z" fill="#ff5a2a"/><path d="M160 130v40M180 126v44M200 130v40" stroke="#fff" stroke-width="4"/><path d="M132 174l8 66M228 174l-8 66" stroke="#17181b" stroke-width="4"/>',16:'<path d="M140 164c-26-10-14-46 12-40 8-22 48-22 56 0 26-6 38 30 12 40z" fill="#fff"/><path d="M140 162h80v14h-80z" fill="#e6e9ee"/><path d="M160 214c8-9 16-5 20 0 4-5 12-9 20 0-8 5-14 4-20 1-6 3-12 4-20-1z" fill="#17181b"/>',17:'<path d="M144 164V104h72v60z" fill="#1c7a45"/><path d="M126 162h108v11H126z" fill="#145c33"/><path d="M144 146h72v10h-72z" fill="#ffd23e"/><text x="180" y="138" font-size="30" font-weight="900" text-anchor="middle" fill="#ffd23e">€</text>',18:'<path d="M130 172c0-46 70-66 112-22l12 38c-20-18-60-24-124-16z" fill="#5b74c4"/><circle cx="254" cy="192" r="11" fill="#fff"/><path d="M128 170h104v11H128z" fill="#fff"/>'};
/* ---------- règles d'invitation : ouvert = invitable même s'il est plus connu, p = chance d'accepter, x = gain, l = ses refus ---------- */
const CP={
 11:{ouvert:1,no:1,l:['Super idée ! Vraiment. Mais non. Mais vraiment super.','Ton message m’a touché. Je vais refuser avec le sourire.','J’adore ce que tu fais. De loin. Continue.','Mon planning est plein jusqu’à ta retraite. Bisous.']},
 18:{no:1,l:['Je suis à la retraite. Repasse dans trois ans.','J’ai une idée. Elle mûrit depuis 2016.','Une vidéo ? Là ? Avec les mains ?']},
 15:{ouvert:1,p:.5,x:2,cd:3e5,l:['Peux pas. Je traverse l’Atlantique en pédalo.','Là je monte la tour Eiffel à reculons. Étage 1.','Impossible, je fais le tour du périph en rampant. Sortie Bagnolet.','Je vis dans un rond-point jusqu’au mois prochain. Passe klaxonner.','Je descends le Mont-Blanc en trottinette de bureau. Prie pour moi.','Je mange un escabeau. Petit à petit.','Je tiens en équilibre sur un cactus. Jour 4.']},
 10:{p:.65,x:1.4,l:['Frère, j’ai la flemme. Rien de personnel. Une flemme générale.','Demain. Pas demain demain. Un demain.','J’étais en train de m’allonger.']},
 7:{x:1.5},2:{x:2.2}};
/* sorties de vidéo : ce que chacun laisse derrière lui */
const AFT={15:()=>{S.mood.L=now()+18e4;notify('gh','Galva t’a épuisé','Vidéo énorme, mais tu ne sens plus tes jambes : croissance ralentie 3 min.')},
 7:()=>{S.mood.L=now()+18e4;const v=fee(45);earn(v);notify('gh','Toute l’équipe a des courbatures','La marque de protéines paie +'+eur(v)+'. Croissance ralentie 3 min.')},
 5:()=>{if(open_('en'))cote(12);karma(2,'Vidéo avec Lola Positive')}};
/* nouveaux effets affichés sur les choix */
Object.assign(EXT,{Z:['pos','Abonnés ++++'],B:['neg','SkipAd bloqué 4 min'],J:['pos','argent en continu'],X:['neg','ferme la porte au rival'],C:['pos','cote Envy +'],W:['pos','efface tes casseroles'],V:['pos','Cabane paiera plus'],Y:['neg','Cabane paiera moins'],a:['pos','vidéo qui paie énormément'],b:['pos','vidéo pleine d’abonnés'],c:['pos','un peu des deux'],g:['neg','à tourner avant 15 min'],h:['neg','Goldfish interdit 3 min'],H:['neg','Goldfish interdit 6 min'],q:['pos','lives plus remplis'],t:['pos','tes vidéos rapportent plus longtemps']});
/* ce que chaque réponse déclenche : (message, numéro du choix, argent reçu, réponse) */
const HK={};
const PS=(k,i,x,o,say,f)=>{ST(k,CR[i].n,CR[i].h,x,o,say);MK[k].cr=i;if(f)HK[k]=f};
/* Presse-Agrume : le patron. On ne l'invite pas, il invite. */
PS('paA',11,['Salut {n} ! Je tourne un truc avec 40 facteurs et un faux. Il me manque quelqu’un. Tu viens ?','J’ai une vidéo sur trois jours, un bus et zéro scénario. J’ai pensé à toi.','On fait un cache-cache dans un aéroport. L’aéroport n’est pas au courant. Partant ?'],
 [['Accepter le tournage',0,0,0,'Quatre minutes de tournage. SkipAd attendra.',undefined,'ZB'],['Lui proposer une idée à toi',0,3,20,'Il a écouté jusqu’au bout. Il a même noté. Sur une serviette.'],['Refuser, tu as trop de travail',0,-1,0,'Refuser le patron ? Les marques trouvent ça très chic.',undefined,'P']],
 [['J’arrive. Je prends quoi ?','Un pull, une gourde et aucun ego. Ça paie zéro, je te préviens.'],['Et si on faisait plutôt mon idée ?','Pas mal ! Je la garde. Enfin, je te la garde.'],['Impossible, j’ai trop de boulot','Respect. Personne ne m’avait dit non depuis 2014.']],
 (m,g)=>{if(!g)S.shoot={e:now()+24e4,f:Math.max(fans()*.07,rateAll(0)*160),k:'pa'}});
/* Frérot Tranquille : 30 millions d'abonnés, jamais touché au bouton */
PS('ftA',10,['Mec. Question bête. SkipAd, ça rapporte de l’argent en fait ?','Frérot, y a des gens qui sont PAYÉS sur SkipAd ? Genre en vrai ?'],
 [['Lui demander pourquoi',0,0,0,''],['Lui répondre que non',0,-5,12,'Il t’a remercié. C’est ça le pire.'],['Lui envoyer un vocal de 9 minutes',0,2,-.3,'Il a écouté en accéléré. Il a tout raté.']],
 [['Euh oui. Pourquoi ?',''],['Non non. On fait ça pour le plaisir.','Ah ok je me disais aussi. Merci mec, t’es un vrai.'],['(vocal de 9 min 12)','J’ai mis pause pour manger. Tu disais ?']],
 (m,g)=>{if(m.nd?.length>1&&/bouton|filmer/i.test(m.log.at(-1).me)){S.pr.ft=1;S.cf[10]=CR[10].f*1.35}else if(g===1||m.nd?.length>1){S.pr.fl=1;S.lt.ftD=now()}});
DEEP.ftA={0:{r:'Parce que j’ai 30 millions d’abonnés et je mange des pâtes depuis quatre ans.',o:[
 ['Lui parler de la monétisation','Tu as appuyé sur « Activer la monétisation » ?',{r:'C’est quoi « activer » ?',o:[['Lui montrer le bouton','C’est le gros bouton jaune. Appuie dessus.',[0,8,0],'MEC. MEC. MEC. Ça fait PLING et ça s’arrête pas.','Il a acheté son immeuble. Par erreur, il voulait un sandwich.'],['Filmer sa découverte','Bouge pas, j’arrive filmer ça',[0,1,60],'Ça marche mais je mets quoi comme pantalon','« IL DÉCOUVRE L’ARGENT EN DIRECT » : 11 millions de vues.'],['Changer de sujet','Laisse tomber. Sinon, tu manges quoi ?',[0,-4,0,'P'],'Des pâtes. Je te l’ai dit, mec.','Les marques gardent leur argent pour toi. Lui garde ses pâtes.']]}],
 ['Lui prêter 20 €','Tiens, 20 €, achète-toi une sauce',[-4,4,0],'T’es un frère. Je te rembourse avec mes abonnés.','Il a acheté une sauce. Une très bonne sauce.'],
 ['Raconter ça en vidéo','Je peux en parler sur ma chaîne ?',[0,-3,40],'Vas-y, moi j’oublie toujours de poster','Tout Internet lui a envoyé des pâtes.']]}};
PS('ftB',10,['Mec. J’ai reçu le virement. J’ai cru que c’était mon numéro de téléphone. Tu veux quoi en cadeau ?'],
 [['Un peu d’argent',160,0,0,'Il a envoyé la somme trois fois. Et il te défend maintenant pendant tes crises : 20 % de pertes en moins.'],['Une vidéo ensemble',0,1,60,'Des pâtes en or, en direct. Et il te défend maintenant pendant tes crises : 20 % de pertes en moins.'],['Rien, c’est cadeau',0,9,0,'Il a pleuré, puis il s’est endormi. Il te défend maintenant pendant tes crises : 20 % de pertes en moins.']],
 [['Une petite part, si ça te va','Une PART ? Prends, j’ai pas de poche assez grande.'],['On tourne un truc tous les deux','Oui. Assis. J’insiste sur assis.'],['Rien du tout, profite','T’es trop pur. J’appelle mon fils comme toi.']],()=>{S.pr.fb=1});
/* Docteur W : l'ancien, imperturbable, et un peu de sauce tomate */
PS('dwA',16,['Ma che bella chaîne ! Docteur W à l’appareil. Tu connais la pizza de ma mamma surgelée ?','Ascolta. J’ai une pizza, une moustache et un peu de temps. On s’amuse ?'],
 [['Goûter en vidéo',45,0,-.5,'Tu as dit « mamma mia » 14 fois. C’était dans le contrat.'],['Proposer une version à l’ananas',0,-5,50,'La mamma a vu la vidéo. Il ne peut plus rentrer chez lui.'],['Lui demander un conseil',0,4,0,'« Ne regarde jamais le compteur. Regarde la cuisson. »']],
 [['Envoie la pizza, j’allume la caméra','Bravissimo ! Laisse-la décongeler, elle aussi elle a son rythme.'],['Et avec de l’ananas ?','…','' ],['Comment tu fais pour rester aussi calme ?','Je monte pas, je descends pas. Comme une bonne pâte.']]);
/* Capitaine Zéro */
PS('czA',14,['Capitaine Zéro au micro. Je finis mon live dans 2 minutes et j’ai 40 000 personnes à déposer quelque part. Chez toi ?','Mon public est chaud, ma chaise est fatiguée. Je t’envoie tout le monde ?'],
 [['Accueillir tout son public',0,0,0,'Ils sont arrivés d’un coup. Ils ont tout commenté, même la lampe.',undefined,'q'],['Faire un live ensemble',0,4,24,'Six heures d’affilée. Vous avez fini par parler de fromage.',undefined,'L'],['Lui dire de les garder',0,2,-.2,'Il a relancé un jeu de 2009. Tout le monde était ravi.',undefined,'P']],
 [['Envoie-les ! Je range en vitesse.','Ouverture des portes. Ils sont gentils mais ils sont BEAUCOUP.'],['Reste, on fait ça à deux','Allez. Cinq minutes. (il est resté jusqu’au matin)'],['Garde-les, ils sont bien chez toi','C’est mignon. Je leur dis.']],
 (m,g)=>{if(!g){const v=Math.max(60,fans()*.015);gain('ba',v);S.liveCd=0;S.liveLog=[]}});
/* Monsieur Sympa : trop beau pour être vrai */
PS('msA',3,['Coucou {n} ! Je fais une grande vidéo pour les orphelins. Tu viens ? C’est très bien payé. Pour les orphelins, hein.','Salut toi ! Nouvelle cagnotte, nouveau sourire. Ta tête à côté de la mienne, ça ferait du bien au monde.','J’organise un gala. Entrée gratuite, champagne gratuit, chèque pour toi. Tout ça grâce aux dons !'],
 [['Tourner avec lui',90,0,30,'Il a souri pendant 6 heures. Sans cligner.'],['Demander où va l’argent',0,4,-.3,'« Dans une très belle eau chaude, avec des bulles. » Puis il a changé de sujet.'],['Refuser gentiment',0,1,0,'Il t’a envoyé un cœur. Puis un devis pour le cœur.',undefined,'P']],
 [['Avec plaisir, c’est pour la bonne cause','Tu es un ange. Signe ici. Et ici. Ne lis pas là.'],['Il va où, l’argent, exactement ?','Haha ! Tu es drôle. Il est drôle ! Bisous.'],['C’est gentil, mais pas cette fois','Aucun souci ! Je note ton nom. Pour rien.']],
 (m,g)=>{if(!g)S.pr.ms=(S.pr.ms||0)+1});
/* Léo Résume : il parle de ce que TU viens de faire */
PS('lrA',8,['Bonjour {n}, Léo Résume. On parle de ta crise dans 90 secondes de vidéo. Ta version tient en combien ?','Bonjour {n}, Léo Résume. Félicitations pour ta nouvelle récompense. Une réaction, en restant assis ?','Bonjour {n}, Léo Résume. Un proche te met en cause. On publie dans une heure. Tu veux répondre ?'],
 [['Donner ta version calmement',0,6,-.4,'90 secondes, 3 sources, 0 cri. Ça repose tout le monde.'],['Pleurer face caméra',0,-5,55,'L’extrait dure 4 secondes. Il est partout.'],['Refuser de commenter',0,0,0,'« Contacté, son entourage n’a pas souhaité répondre. » C’est devenu un pull.',undefined,'P']],
 [['Je réponds à tout, dans l’ordre','Parfait. Respire, on tourne.'],['(renifle) C’est… très dur…','On garde. Le micro a pris l’eau, mais on garde.'],['Pas de commentaire','C’est noté. C’est même en titre.']],()=>{S.news=0});
/* Mister Billet : le défi */
PS('mbA',17,['HELLO {n} ! Une valise de billets si tu ne touches PAS à Goldfish pendant 3 minutes. Top chrono ?','J’ai trop d’argent et tu as trop de pouces. Pas de Goldfish pendant 3 minutes, et la valise est à toi.'],
 [['Relever le défi',0,0,0,'Le chrono tourne. Si tu tapes sur Goldfish, la valise repart.',undefined,'h'],['Doubler : 6 minutes, 2 valises',0,0,0,'Six minutes. Tes pouces tremblent déjà.',undefined,'H'],['Refuser, tu as ta dignité',0,5,0,'Il a offert la valise à un pigeon. Le pigeon a 2 millions d’abonnés.']],
 [['Facile. Lance le chrono.','LET’S GO ! 40 caméras te regardent. Ne regarde pas Goldfish.'],['Double la mise, double le temps','OH ! J’adore. On ajoute un feu d’artifice et un notaire.'],['Garde ta valise, je garde mes pouces','Respect. Je vais la jeter dans la mer pour la vidéo.']],
 (m,g)=>{if(g<2)S.defi={e:now()+(g?36e4:18e4),v:g?520:220}});
/* Pif et Rigolo : trois anecdotes, une fausse (toujours écrite en premier ici, mélangée à l'écran) */
[['On te lit trois histoires. UNE est fausse. Si tu te trompes, tu as un gage. Laquelle est fausse ?','Pif a gagné un concours de cris de mouette','Rigolo a dîné avec un ministre en peignoir','Pif s’est coincé la tête dans un pupitre d’école'],
['Nouvelle partie ! Trois histoires, un mensonge. Laquelle est inventée ?','Rigolo a élevé un homard dans sa baignoire','Pif a raté son permis à cause d’un canard','Rigolo a chanté à l’enterrement du mauvais monsieur'],
['Attention, celles-là sont solides. Laquelle est fausse ?','Pif a joué une chaise dans un film','Rigolo a envoyé « je t’aime » à son garagiste','Pif a dormi dans un magasin de meubles, enfermé'],
['La revanche ! Trouve le mensonge.','Rigolo a été champion de France de sieste','Pif a perdu une chaussure en direct à la télé','Rigolo a confondu un maire avec un serveur']].forEach((q,j)=>{const k='pr'+j;
 PS(k,9,[q[0]],[[q[1],0,1,45,'Bravo ! C’était bien le mensonge. Ils te détestent, donc ils t’adorent.'],[q[2],0,0,-.4,'Raté, c’est arrivé pour de vrai. Gage : une photo de poney en profil pendant 3 minutes.',undefined,'L'],[q[3],0,0,-.4,'Raté, il y a même une vidéo. Gage : tu réponds « pouet » à tout pendant 3 minutes.',undefined,'L']],
 [['Celle-là. Vous mentez comme des enfants.','OH NON. IL A VU MON SOURCIL.'],['Celle-là, impossible','C’EST VRAI ! On a la photo. GAGE !'],['Celle-là sent le faux','PERDU ! On pleure de rire. GAGE !']]);MK[k].quiz=1});
/* Lola Positive */
PS('lpA',5,['Coucou toi ! Je passe à la Fashion Week, j’ai un siège à côté de moi et un trop-plein de bonne humeur. Tu viens ?','Hello {n} ! Je lance un défi « une tenue, un sourire ». Tu l’ouvres avec moi ?'],
 [['Y aller et poster les photos',0,1,-.3,'Tes photos sont divines. Tu as dit « sublime » 200 fois.',undefined,'C'],['Y aller en pyjama',0,-3,38,'Le pyjama est maintenant en vitrine. Tu n’as rien touché.'],['Lui offrir ta place',0,7,0,'Elle y a emmené sa grand-mère. La grand-mère a été repérée.']],
 [['J’arrive, je sors ma plus belle veste','TROP bien ! On va briller. Même assis.'],['J’arrive, je me change pas','J’ADORE. C’est très « demain matin ».'],['Prends quelqu’un qui le mérite','Tu es un rayon de soleil avec un téléphone.']]);
/* Papy Manette */
PS('pmA',0,['BON. J’ai retrouvé tes anciennes vidéos. C’est MAL CADRÉ. J’en fais une émission. D’accord ou pas ?','Dis donc, gamin. J’ai regardé ta chaîne sur ma vieille télé. La télé a refusé. Je peux en parler ?'],
 [['Le laisser s’énerver',0,2,-.5,'Il a hurlé 40 minutes. Tout le monde est allé voir tes vieilles vidéos.',undefined,'t'],['Lui répondre en criant aussi',0,-4,42,'Vous avez crié en canon. C’était presque beau.'],['Lui offrir une manette neuve',-25,6,0,'Il l’a branchée à l’envers. Il est très heureux.']],
 [['Vas-y, lâche-toi','JE ME LÂCHE TOUJOURS, GAMIN.'],['TES CASSETTES AUSSI SONT MAL CADRÉES','AH ! ENFIN QUELQU’UN QUI RÉPOND !'],['Tiens, une manette. Neuve.','Elle a pas de fil ! ON M’A VOLÉ LE FIL !']],
 (m,g)=>{if(!g)for(const x of S.tail)if(x.e>now())x.e+=6e5});
/* Maxi Concept */
PS('mcA',4,['J’ai une idée géniale : une piscine de raclette. Il me manque la moitié du budget. Et le fromage. Tu suis ?','On construit un château gonflable de 9 étages. Le vent est prévu demain. On partage les frais ?'],
 [['Payer la moitié',0,0,0,''],['Venir, mais sans payer',0,-3,22,'Il t’a filmé en train de ne pas payer. C’est devenu le sujet.'],['Lui conseiller une idée gratuite',0,4,0,'Il a tourné « 24 h dans un placard ». Il cherche encore la sortie.']],
 [['Je suis. Montre-moi le devis.',''],['J’apporte ma bonne humeur, c’est tout','Et une petite cuillère ? Apporte une cuillère.'],['Et un placard ? C’est gratuit, un placard.','Oh. OH. J’appelle mon menuisier.']]);
DEEP.mcA={0:{r:'Le devis fait 14 pages. La page 9 est mangée. On y va comment ?',o:[
 ['Tout miser sur la version géante','La plus grande possible',{p:.55,ok:[[-60,1,130],'ÇA TIENT ! ÇA TIENT ET ÇA FOND !','Record du monde. Le notaire a repris deux fois du fromage.'],ko:[[-60,-1,6],'Bon. Ça a débordé chez le voisin.','Il ne reste rien. Une odeur, peut-être.']}],
 ['Prendre la version prudente','La petite version, avec des bords',[-25,1,38],'Des bords. Quelle idée. J’adore.','C’était petit, propre, et presque vrai.'],
 ['Tout annuler','Finalement, j’annule',[-6,3,0,'P'],'Dommage, le camion de fromage est déjà parti.','Tu as gardé 4 kilos d’acompte.']]}};
/* Capitaine Clavier */
PS('ccA',6,['Grand match ce soir, chez Capitaine Clavier. Le perdant porte le maillot de l’autre. Tu soutiens qui ?','Finale régionale dans mon garage. Il me faut un parrain célèbre. Tu paries sur qui ?'],
 [['Choisir ton camp',0,0,0,''],['Commenter le match sans choisir',0,3,14,'Tu as dit « quelle action » pendant la pub.'],['Te moquer des deux équipes',0,-5,36,'Les deux équipes t’ont unfollow. En même temps. Belle coordination.']],
 [['Je choisis un camp. Montre-moi les équipes.',''],['Je commente, je suis neutre','Neutre ! Comme mon frigo. Installe-toi.'],['Elles jouent avec les pieds ?','Je transmets. Ils pleurent, mais je transmets.']]);
DEEP.ccA={0:{r:'À gauche : Les Doigts Rapides, favoris. À droite : Les Pouces Mouillés, jamais gagné.',o:[
 ['Soutenir les favoris','Les Doigts Rapides, évidemment',{p:.7,ok:[[0,0,30],'VICTOIRE ! Prévue, mais VICTOIRE !','Tu as levé une coupe en plastique. Elle est chez toi.'],ko:[[0,0,-.6],'Ils ont perdu. Contre un clavier débranché.','Tu portes le maillot de l’autre équipe. Il gratte.']}],
 ['Soutenir les perdants','Les Pouces Mouillés. Par principe.',{p:.35,ok:[[0,3,110],'ILS ONT GAGNÉ ? ILS ONT GAGNÉ ! QUELQU’UN A FILMÉ ?','Un film est en préparation. Tu joues ton propre rôle, mal.'],ko:[[0,1,-.6],'Perdu. Mais avec le sourire et zéro point.','Ils t’ont remercié en pleurant. Zéro point quand même.']}],
 ['Demander à jouer toi-même','Laisse-moi jouer',[0,-2,20,'L'],'Tu tiens la souris à l’envers. PARFAIT.','Tu as éliminé ton propre camp en 11 secondes.']]}};
/* Baby Piscine : il sort un dossier quand tes casseroles s'accumulent */
PS('eqA',1,['PLOUF 💦 Mon bébé, j’ai un DOSSIER sur toi. 14 captures, un vocal et une photo de ton pouce. Je poste à 18 h. Un petit mot pour mes abonnés ?','PLOUF 💦 Quelqu’un m’a TOUT raconté sur toi. Je ne dirai pas qui. C’est tout le monde. Tu veux réagir avant que ça parte en story ?'],
 [['Tout avouer',0,5,-3,'Il n’a plus rien à révéler. Il a posté une photo de son goûter à la place.',undefined,'W'],['Nier en bloc',0,0,0,''],['Lui parler d’un autre créateur',0,-8,10,'La story parle de quelqu’un d’autre, maintenant. Avec une piscine en fond.']],
 [['D’accord, je te raconte tout','Attends, j’enregistre. Euh. Je veux dire : je t’écoute, mon cœur.'],['C’est faux',''],['Moi ? Regarde plutôt ce qu’il a fait, LUI','OH. Attends. Je supprime ta story et je fais la sienne.']],
 (m,g)=>{if(!g)S.dirt=[];if(g===2){const l=[0,2,4,6,7,9].filter(i=>!hot(i)&&!(S.cg[i]>0));if(l.length)fall(pick(l),0)}});
DEEP.eqA={2:{r:'Faux ? Bébé, j’ai la capture. Elle est floue, mais elle est SÛRE d’elle.',o:[
 ['Tenir bon','Montre la photo entière, alors.',{p:.5,ok:[[0,0,18],'Ah. En entier, on voit que c’est un poteau.','Il a posté « DÉMENTI ». Le poteau a gagné 3 000 abonnés.'],ko:[[0,-8,-1.5],'EN ENTIER C’EST PIRE. Merci bébé.','Douze stories, un sondage et une musique triste.']}],
 ['Lui donner une meilleure exclu','Laisse tomber ça, j’ai mieux : je change de coupe.',[-50,-4,0],'UNE COUPE ? Annulez tout. ANNULEZ TOUT.','Il a oublié le dossier. Tu as dû vraiment te couper les cheveux.',undefined],
 ['Le devancer en story','Je poste ma version dans cinq minutes',[0,3,-1],'Tu me voles MA story sur TOI ? …Respect.','Ta version dure 20 secondes. Tout le monde est passé à autre chose.']]}};
