/* ========== PARTIE 3 : ENZO A PRIS LA GROSSE TÊTE · PARTIE 4 : MAMAN EST UNE STAR, ET LES IA PRENNENT LES BUREAUX ==========
   Tout passe par partie() et selon() (versions.js). La base du jeu ne change pas. */

/* ---------- partie 3 ---------- */
/* il écrivait vingt messages ; maintenant, il répond en trois mots, ou pas du tout */
RH('rtD','Enzo','#2fa7c4',['Salut. T’es revenu. Cool. Suis en réu.'],
 [['Lui rappeler le bon vieux temps',0,3,0,'Vu à 14 h 02.'],['Le féliciter pour ses 200 employés',0,4,0,'Il a mis un pouce. Un seul. Avant, il en mettait quarante.'],['Demander des nouvelles de Lolo',0,2,15,'Lolo a une assistante. Elle va te recontacter.']],
 [['Tu te souviens, quand tu filmais ton pied ?',''],['200 employés ! Bravo, Enzo.','Merci. 214.'],['Et Lolo, il va bien ?','Vois avec son assistante.']],()=>partie()===3&&S.peak>=60,undefined,EZ);
RH('rtG','Enzo','#2fa7c4',['Dispo jeudi. 14 min. Une vidéo ensemble. Ça t’aiderait. Tu veux ?'],
 [['Dire oui',0,2,0,'Son équipe a envoyé un contrat de 40 pages. Page 12, il y a un dessin de banane.'],['Dire que c’est toi le grand',0,1,20,'Il a répondu « ok boomer ». Tu l’as gardé dans tes bras quand il avait deux ans.'],['Lui demander s’il est heureux',0,6,0,'Vu à 23 h 41. Il est resté en ligne longtemps.']],
 [['Oui. Jeudi. 14 minutes.','13. J’ai un appel.'],['Attends. C’est MOI qui t’aide, normalement.','Ok boomer.'],['Et toi, Enzo, ça va ?','']],()=>partie()===3&&S.peak>=1e4&&open_('sa')&&S.lt.rtD&&!colBloc(B),m=>{if(m.o[m.s][0]===0&&!colBloc(B))colPret(B,'humour','ENZO M’ACCORDE 14 MINUTES',undefined,{pt:.12})},EZ);
/* Baby Piscine a gardé un dossier sur ta pause : la partie commence par un petit drama */
function vsDossier(){S.seen.v3d=1;feed(1,'SPOTTED 📸 J’ai passé trois mois devant sa fenêtre. Il faisait une pause, soi-disant. J’AI LE DOSSIER. 💦',{rp:[['S','On publie tout. Sauf les pyjamas.']]});drStart('moi',{w:'passé toute sa pause à noter ses propres vidéos. Cinq étoiles à chaque fois',h:30,mx:30,a:1})}

/* ---------- partie 4 : la chaîne de Maman ---------- */
RH('rtM','Maman','#c2477f',['Mon chéri, j’ai ouvert ma chaîne ! « La cuisine de Maman ». Première vidéo : des pâtes. Mamie fait les bruitages. On a déjà plus d’abonnés que toi, c’est bien ou c’est mal ?'],
 [['L’encourager',0,7,0,'Elle t’a remercié en direct. Avec ton surnom d’enfant.'],['Lui demander de ralentir',0,-4,0,'Elle a dit « bien sûr mon cœur ». Elle a sorti trois vidéos.'],['Lui proposer une vidéo à deux',0,2,35,'Tu as épluché des carottes pendant 40 minutes. Record d’audience.']],
 [['C’est génial, Maman. Je m’abonne.','ABONNE-TOI AUSSI À LA CLOCHE. Mamie dit qu’il y a une cloche.'],['Tu pourrais… ralentir un peu ?','Bien sûr mon cœur. Je sors juste le gratin. Et la tarte.'],['On fait une vidéo ensemble ?','Mets un tablier. Et coiffe-toi.']],()=>partie()>=4&&S.peak>=1500);
RH('rtN','Maman','#c2477f',['Une marque de casseroles m’a proposé un contrat. J’ai demandé si elles étaient à toi, les casseroles. Le monsieur a beaucoup ri. Pourquoi ?'],
 [['Tout lui expliquer',0,5,0,'Elle a lu tout ton dossier sur Ratio. Avec ses lunettes. Et un stylo rouge.'],['Changer de sujet',0,-2,10,'Elle a demandé à Mamie. Mamie savait.'],['Négocier pour elle',15,1,0,'Elle a obtenu 12 casseroles et un égouttoir signé.']],
 [['Une casserole, Maman, c’est quand on a fait une bêtise…','Tu en as COMBIEN ?'],['Euh. Il fait beau, non ?','Il pleut, mon chéri.'],['Laisse-moi négocier, Maman','Demande un égouttoir aussi.']],()=>partie()>=4&&S.peak>=5e4&&S.lt.rtM&&on('ra'));
const mamOn=()=>partie()>=4&&S.mam>0;
/* elle passe devant, tu repasses, elle repasse : elle ne te lâche jamais vraiment */
function mamTick(dt,n){if(partie()<4||!S.lt.rtM)return;const F=fans(),c=F*(1.08+.3*Math.sin(S.play/600));if(!S.mam)S.mam=F*1.3;const a=S.mam>F;S.mam+=(c-S.mam)*Math.min(1,dt*.02);const b=S.mam>F;
 if(a!==b&&n>(S.mamT||0)){S.mamT=n+6e5;notify('va',b?'Maman te repasse devant':'Tu repasses devant Maman',b?'Sa vidéo sur les lentilles a tout cassé.':'Elle est fière. Elle prépare sa revanche.')}}
A.maman=()=>{const F=fans();sheet(`<div class="big-e"><span class="ava">${visage('maman')}</span><div><h2 style="font-size:24px">La cuisine de Maman</h2><p>${fmt(S.mam)} abonnés, avec Mamie aux bruitages.</p></div></div><p><b>${S.mam>F?'Elle est devant toi de '+fmt(S.mam-F)+'.':'Tu la devances de '+fmt(F-S.mam)+'.'}</b></p><h3>Ses dernières vidéos</h3>${['DES PÂTES. C’EST TOUT.','LES LENTILLES DONT IL NE VOULAIT PAS','JE RANGE SA CHAMBRE (IL A 24 ANS)'].map((t,i)=>`<div class="stat"><span>${t}</span><b>${fmt(S.mam*[.9,.6,1.4][i])} vues</b></div>`).join('')}<button class="btn big" data-a="shut">Je l’appelle ce soir</button>`)};

/* ---------- partie 4 : une IA à la place de la miniaturiste ---------- */
const iaMini=()=>partie()>=4;
/* elle travaille bien : toujours la meilleure idée. Et puis, de temps en temps, elle dérive */
const iaDerive=()=>S.pr.vd?.06:.12;
const IADER=['HOMME SURPRIS (7 DOIGTS) FLÈCHE FLÈCHE FLÈCHE','JE TESTE 100 CHAISE CHAISE CHAISE','VOICI UNE VIDÉO, EN TANT QUE MODÈLE DE LANGAGE','LE CHAT EST UNE CHAISE ? OUI (PREUVES)','TOP 10 DES NOMBRES : 1, 2, 3, 3, 3, BANANE','IL OUVRE LA PORTE DANS UNE PORTE (PORTE)'];
/* un écran souriant, avec une main qui a deux doigts de trop */
const iaTete=()=>gardeP('iaMini',()=>`<svg viewBox="0 0 100 100" style="background:#cfe8ff"><g stroke="#17181b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M50 8v10" /><circle cx="50" cy="8" r="5" fill="#7ff0e0"/><rect x="14" y="18" width="72" height="54" rx="14" fill="#fff"/><rect x="22" y="26" width="56" height="38" rx="8" fill="#1d2a44"/><path d="M34 40v5M66 40v5" stroke="#7ff0e0" stroke-width="6"/><path d="M36 53q14 9 28 0" fill="none" stroke="#7ff0e0"/><path d="M40 72v8h20v-8" fill="#c9ccd2"/></g><g fill="#ffd9b8" stroke="#17181b" stroke-width="2.500"><path d="M62 97V86q0-4 4-4h20q4 0 4 4v11z"/>${[62,66.500,71,75.500,80,84.500,89].map((x,i)=>`<rect x="${x-2.300}" y="${[78,72,69,68,69,72,78][i]}" width="4.600" height="${[10,14,17,18,17,14,10][i]}" rx="2.300"/>`).join('')}</g></svg>`);
/* son nom et son travail changent partout d'un coup */
for(const[o,k,a,b]of[[EMN,'mini','Miniaturiste','Miniatron 3000'],[EMT,'mini','Trouve des idées','Trouve des idées. Parfois trop'],[GESL,'mini',GESL.mini,'Une IA qui choisit idées et miniatures pour tes monteurs libres. Elle tombe presque toujours juste. Presque.'],[SK.mini,1,SK.mini[1],'Miniatron 3000'],[SK.mini,2,SK.mini[2],'Elle ne dort jamais. Elle compte mal les doigts.'],[STN,'mini',STN.mini,'Miniatron 3000']])
 Object.defineProperty(o,k,{get:()=>selon({1:a,4:b}),enumerable:true,configurable:true});
RH('rtO','La miniaturiste','#b0562f',['Bonjour. J’ai formé mon remplaçant pendant trois semaines. C’est un logiciel. Il est très poli. Il a mis sept doigts à tout le monde. Je suis libre, du coup.'],
 [['La reprendre pour compter les doigts',0,6,0,'Elle a un titre officiel : responsable des mains. L’IA dérive deux fois moins.'],['Lui écrire une recommandation',0,4,10,'Elle a été embauchée par Maman. Pour les pâtes.'],['Demander l’avis de l’IA',0,-3,20,'L’IA a répondu : « Je ne suis pas d’accord avec moi-même. »']],
 [['Revenez. J’ai besoin de quelqu’un qui sait compter jusqu’à cinq.','Enfin. Je commence par les pouces.'],['Je vous écris une belle recommandation','Merci. Écrivez-la vous-même. Je saurai.'],['Attendez, je demande à l’IA','…Je suis encore dans la conversation.']],()=>iaMini()&&S.staff.mini,m=>{if(m.o[m.s][0]===0)S.pr.vd=1},{av:'mini'});

/* ---------- ce qui se déclenche tout seul ---------- */
function versTick(dt,n){if(partie()<3)return;if(partie()===3&&!S.seen.v3d&&S.peak>=800&&!S.crisis&&!R.live&&!$('modal').innerHTML)vsDossier();mamTick(dt,n)}
