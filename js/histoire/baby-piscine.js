/* ========== BABY PISCINE : spotted, photos volées et gros PLOUF ========== */
/* les photos volées : floues, avec un cercle rouge autour de ce qu'il faut voir */
const tete=(x,y,h='#3a221b',c='#2fa7c4',k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-12 30c0-20 24-20 24 0z" fill="${c}"/><circle r="9" fill="#f2b48f"/><path d="M-10 1c-2-17 22-17 20 0-5-7-15-7-20 0z" fill="${h}"/></g>`;
const nuit='<rect width="100" height="62" fill="#243250"/><path d="M0 44h100v18H0z" fill="#39496b"/>',jour='<rect width="100" height="62" fill="#a9d5e8"/><path d="M0 44h100v18H0z" fill="#c9c2b0"/>';
const SPOT=[
 [nuit+'<path d="M20 8h60v6H20z" fill="#ffb02e"/><path d="M24 14h52v22H24z" fill="#ffcf7a" opacity=".5"/>'+tete(38,26,'#3a221b','#e8553d')+tete(64,26,'#a8532c','#e0559b')+'<path d="M40 46h22v3H40zM50 49h3v12h-3z" fill="#fff"/><path d="M49 34h5v12h-5z" fill="#ff8a3d"/><path d="M50 34l-5-7M53 34l5-7" stroke="#fff" stroke-width="1.500"/>',51,34,15],
 [jour+'<path d="M60 4h40v40H60z" fill="#7a8a5a"/><path d="M66 12h28v8H66z" fill="#fff"/>'+'<path d="M29 32h6v15h-6zM38 32h6v15h-6z" fill="#33363d"/>'+tete(36,12,'#3a221b','#e8553d',.75)+'<path d="M28 43h7v6h-7zM38 43h7v6h-7z" fill="#fff"/><path d="M24 50h12M37 50h12" stroke="#2f6fe0" stroke-width="4"/>',36,47,13],
 [nuit+'<path d="M42 16h16v36H42z" fill="#117a46"/><path d="M39 12h22v6H39z" fill="#0f6b3e"/><circle cx="46" cy="55" r="3.500" fill="#111"/><circle cx="55" cy="55" r="3.500" fill="#111"/>',50,32,25],
 [jour+'<path d="M8 10h84l-6 12H14z" fill="#e6002d"/><path d="M22 10h12l-2 12H20zM50 10h12l1 12H50zM78 10h10l-4 12H76z" fill="#fff"/><path d="M50 38h42v14H50z" fill="#a86a1a"/><g fill="#e8553d"><circle cx="58" cy="36" r="4"/><circle cx="67" cy="36" r="4"/><circle cx="76" cy="36" r="4"/><circle cx="85" cy="36" r="4"/></g>'+tete(30,30,'#8a8f98','#c2477f'),30,30,15],
 [nuit+'<path d="M10 8h80v36H10z" fill="#e6002d"/><path d="M18 14h64v6H18z" fill="#ffd23e"/>'+tete(44,30,'#3a221b','#e8553d')+'<path d="M58 34c0-9 16-9 16 0z" fill="#d98a3a"/><path d="M57 35h18v3H57z" fill="#7cc04b"/><path d="M58 38h16v5H58z" fill="#d98a3a"/>',66,36,13],
 [jour+'<path d="M58 14h34v40H58z" fill="#fff"/><path d="M62 18h26v14H62z" fill="#8fd0ef"/>'+tete(30,28,'#3a221b','#e8553d')+'<g fill="#b98a55"><path d="M40 40h16v14H40zM42 28h12v12H42z"/></g><path d="M46 28v26" stroke="#e6d2b0" stroke-width="3"/>',48,41,17],
 [nuit+'<path d="M0 0h20v62H0zM80 0h20v62H80z" fill="#117a46"/><path d="M14 6c8 6 8 12 0 18 8 6 8 12 0 18 8 6 8 12 0 18zM86 6c-8 6-8 12 0 18-8 6-8 12 0 18-8 6-8 12 0 18z" fill="#117a46"/>'+tete(50,28,'#2f7d6b','#ffd23e')+'<rect x="57" y="34" width="9" height="15" rx="2" fill="#111"/><rect x="59" y="36" width="5" height="9" fill="#8fd0ef"/>',61,41,12]];
const spotP=i=>{const p=SPOT[i];return`<span class="spot"><svg viewBox="0 0 100 62" aria-label="Photo volée, très floue"><g class="flou">${p[0]}</g><circle cx="${p[1]}" cy="${p[2]}" r="${p[3]}" fill="none" stroke="#ff1f3d" stroke-width="2.500"/></svg></span>`};
const BP=(k,x,o,say,f)=>PS(k,1,x,o,say,f);
/* 1. vu avec une fille */
BP('bpG',['SPOTTED 📸 {ph0}TOI. Une fille. Deux pailles, UN SEUL verre. J’ai 47 personnes qui me demandent qui c’est. Moi je dis rien. Mais je poste.'],
 [['Dire que c’est une amie',0,4,0,'« JUSTE UNE AMIE », avec 14 points d’interrogation. Ça s’est calmé en une heure.'],['Jouer le mystère',0,0,0,''],['T’énerver en story',0,-6,-1.5,'Ta story a fait deux fois plus de bruit que la photo.']],
 [['C’est une amie, et le deuxième verre était en train d’arriver','Le verre ARRIVAIT. J’adore. Je mets « affaire à suivre » quand même.'],['Peut-être. Peut-être pas.',''],['Tu n’as pas le droit de me prendre en photo !','Bébé, tu cries. Je mets le son ?']]);
DEEP.bpG={2:{r:'« Peut-être » ?! Bébé, tu viens de m’offrir ma semaine. Un indice. UN.',o:[
 ['Donner un faux indice','Elle est très connue. Au Luxembourg.',{p:.6,ok:[[0,-1,38],'LE LUXEMBOURG. J’appelle le Luxembourg.','Tout Internet cherche. Le Luxembourg aussi, il est flatté.'],ko:[[0,-4,-1],'J’ai appelé. Personne n’est connu, là-bas.','« IL A MENTI SUR LE LUXEMBOURG » : une journée difficile.']}],
 ['Tout arrêter là','Non, sérieusement : on boit un verre, c’est tout.',[0,3,6],'Bon. T’es moins drôle, mais t’es correct.','Il a flouté son visage à elle. Pour une fois.'],
 ['Annoncer une révélation','Réponse ce soir, sur ma chaîne',[45,-5,14],'UN RENDEZ-VOUS. Je prépare le popcorn et le sondage.','La révélation : c’est une amie. Beaucoup de vues, et beaucoup de soupirs.']]}};
/* 2. les claquettes */
BP('bpS',['SPOTTED 📸 {ph1}Claquettes. CHAUSSETTES. En pleine rue. J’ai envoyé la photo à trois stylistes, il y en a un qui s’est assis. Une réaction ?'],
 [['Assumer à fond',0,4,0,'Les claquettes-chaussettes sont en rupture de stock dans deux villes.'],['Dire que c’est une collab',40,-4,0,'Une marque de chaussettes t’a payé pour que ce soit vrai.'],['Dire que c’est ton sosie',0,-2,8,'Ton sosie a été interviewé. Il s’appelle Bernard. Il a très bien parlé.']],
 [['Oui. Et demain je mets des sandales.','DES SANDALES. Je préviens les autorités.'],['C’est un partenariat, voyons','Une MARQUE ? Pour ÇA ? Laquelle, que je la spotte.'],['Ce n’est pas moi, c’est mon sosie','Tu as un SOSIE ? Il est où ? Il mange quoi ?']]);
/* 3. ce n'est pas toi */
BP('bpT',['SPOTTED 📸 {ph2}Toi, hier soir, seul, immobile, sous la pluie, pendant QUATRE HEURES. Mes abonnés sont très inquiets. Ça va, bébé ?'],
 [['Dire que c’est une poubelle',0,4,0,'Il a publié un démenti. La poubelle a maintenant un compte.'],['Dire que tout va bien',0,-2,16,'Tu as reçu 900 messages de soutien. La poubelle, aucun.'],['Demander qui a gagné la photo',0,0,12,'Il a organisé un vote : toi ou la poubelle. Tu as perdu de peu.']],
 [['Baby. C’est une poubelle.','…Je zoome. …Oh. Elle a tes épaules.'],['Ça va mieux, merci','Tu es si FORT. Quatre heures sans bouger.'],['Sur la photo, je suis bien ?','Bébé, c’est ta meilleure. Tu ne parles pas.']]);
/* 4. ta mère */
BP('bpM',['SPOTTED 📸 {ph3}TA MÈRE. Au marché. Je l’ai suivie pendant deux heures. Elle m’a vu tout de suite, elle m’a donné une tomate et elle m’a dit que j’étais trop maigre.'],
 [['Lui demander de laisser Maman tranquille',0,4,0,'Il a effacé la photo. Il a gardé la tomate.'],['Les inviter tous les deux en vidéo',0,0,18,'Maman a posé les questions. Il a répondu à TOUTES. Il a pleuré.'],['Lui faire dire du bien de toi',0,-3,30,'« SA MÈRE BALANCE : il range sa chambre. » Personne n’y a cru.']],
 [['Ma mère, c’est non.','Compris. Elle aussi m’a dit non. Avec le doigt.'],['Et si on tournait à trois ?','Elle me fait peur. J’arrive.'],['Demande-lui comment j’étais, petit','Elle a dit « propre ». C’est tout. J’en fais quoi, moi, de « propre » ?']]);
/* 5. sa source, c'est Enzo */
BP('bpE',['PLOUF 💦 Je ne révèle JAMAIS mes sources. Mais ma source écrit en majuscules, poste pendant les maths et vient de me vendre ta liste de courses contre un kebab.'],
 [['Pardonner à Enzo',0,4,0,'Enzo t’a donné la moitié du kebab. La moitié sans viande.'],['Lui souffler de fausses infos',0,-3,18,'« IL DORT DANS UNE BAIGNOIRE DE RIZ » : Enzo a eu un deuxième kebab.'],['Acheter ta propre liste',-25,2,8,'Tu l’as récupérée. Il y avait écrit « jambon ».']],
 [['C’est mon cousin. Laisse-le, il a bon fond.','Il a surtout FAIM, bébé.'],['Bonne source ! Il sait aussi que je dors dans du riz.','DU RIZ. PLOUF. Je poste.'],['Combien pour que tu oublies ?','Un kebab. C’est le tarif. Ta source est très mal payée.']]);
/* 6. la fausse photo volée */
BP('bpF',['Bébé, c’est calme cette semaine. Personne ne pleure, personne ne déménage. On fait une fausse photo volée ? Tu fais semblant de ne pas me voir. Je fais semblant d’être discret.'],
 [['Accepter',0,0,0,''],['Refuser',0,4,0,'Il a photographié un pigeon. Le pigeon a refusé aussi.'],['Lui proposer de faire l’inverse',0,1,12,'Tu l’as spotté dans son buisson. Il était en pyjama. Magnifique.']],
 [['D’accord. On la fait où ?',''],['Non, je préfère rester naturel','« Naturel ». Personne n’a cliqué sur ce mot depuis 2014.'],['Et si c’était MOI qui te prenais en photo ?','Moi ? Mais je suis… je suis le buisson, moi.']]);
DEEP.bpF={0:{r:'J’AI TROIS IDÉES. Choisis vite, le soleil baisse et mon buisson ferme à 19 h.',o:[
 ['Devant un jet privé','À l’aéroport, lunettes noires, l’air pressé.',{p:.45,ok:[[0,-4,60],'SUBLIME. On dirait que tu vas quelque part.','« OÙ VA-T-IL ? » Nulle part. Le jet était en carton.'],ko:[[0,-9,-2],'Bébé… on voit le carton. On voit ÉCRIT « carton ».','« LE JET EN CARTON » : le dossier préféré d’Internet cette semaine.']}],
 ['À la boulangerie','À la boulangerie, avec une baguette, tout simple.',[0,2,14],'Simple. Humain. Chaud. J’ai mangé la moitié du décor.','Les gens t’ont trouvé « accessible ». La baguette aussi.'],
 ['En train d’aider une dame','J’aide une dame à traverser. Au ralenti.',{p:.6,ok:[[0,5,24],'J’ai PLEURÉ. La dame aussi. Elle ne voulait pas traverser.','Magnifique. La dame est maintenant du mauvais côté de la rue.'],ko:[[0,-7,-1],'Elle a tout raconté. Elle a un blog, bébé.','« IL M’A FAIT TRAVERSER SIX FOIS. »']}]]}};
/* 7 et 8. il réagit à ce que tu fais */
BP('bpR',['SPOTTED 📸 {ph4}Ton restaurant ferme, et je te trouve OÙ ? Chez le concurrent. Avec un menu MAXI. Il était bon, au moins ?'],
 [['Avouer qu’il était très bon',0,3,8,'Le concurrent t’a offert une carte de fidélité. Ça fait mal, mais c’est pratique.'],['Dire que tu espionnais',0,-3,20,'« IL INFILTRE LA CONCURRENCE » : tu as commandé trois desserts, pour l’enquête.'],['Critiquer le burger',35,-6,0,'Un autre concurrent t’a payé pour en dire encore plus.']],
 [['Il était meilleur que le mien','Oh bébé. Je te laisse finir tes frites. Je poste après.'],['J’étais en mission','Avec de la sauce sur le menton. Quel professionnel.'],['Franchement ? Trop cuit.','Tu en as pris DEUX. J’ai la photo du deuxième.']]);
BP('bpD',['SPOTTED 📸 {ph5}Tu DÉMÉNAGES ? J’ai compté : 14 cartons, une lampe et un poster que tu essayais de cacher. C’est QUI sur le poster ?'],
 [['Montrer le poster',0,4,0,'C’était toi. En plus grand. Personne n’a rien dit pendant un moment.'],['Garder le secret',0,-1,16,'Internet pense que c’est un cheval. Laisse-les penser.'],['Lui faire porter un carton',20,-2,0,'Il l’a porté jusqu’au troisième. Il a tout photographié à l’intérieur.']],
 [['Regarde. C’est moi. En grand.','Ah. …D’accord. C’est cohérent.'],['Tu ne sauras jamais','C’est un cheval. Je dis que c’est un cheval.'],['Puisque tu es là, prends la lampe','Moi, je REGARDE les gens porter, bébé. C’est mon métier.']]);
/* 9. à son tour */
BP('bpZ',['Bébé, c’est la CATASTROPHE. Quelqu’un M’A spotté. {ph6}Dans MON buisson. Avec MES lunettes de piscine. Il n’y avait pas de piscine. Je fais quoi ??'],
 [['Le défendre',0,6,0,'Il t’a promis de ne plus jamais te spotter. Ça a tenu jusqu’au déjeuner.'],['Avouer que c’est toi',0,-1,30,'Il a crié PLOUF pendant onze secondes. Puis il a demandé la photo en HD.'],['Lui donner ses propres conseils',0,2,14,'Il a nié, puis avoué, puis fait un sondage. Il va beaucoup mieux.']],
 [['Je leur dis que tu cherchais ton chat','J’ai pas de chat. …J’AI UN CHAT, MAINTENANT. Merci bébé.'],['SPOTTED 📸 C’était moi.','TOI ?! …Je suis tellement fier.'],['Respire. Tu réagis, ou je poste ?','Oh. OH. C’est ÇA que ça fait ?!']]);
/* chaque histoire n'arrive qu'une fois */
const bp1=(k,c)=>()=>!S.lt[k]&&!hot(1)&&c();
Object.assign(STORY,{bpS:[1,bp1('bpS',()=>S.peak>=6e3)],bpT:[1,bp1('bpT',()=>S.peak>=2e4&&S.lt.bpS)],bpG:[1,bp1('bpG',()=>S.peak>=5e4&&S.lt.bpS),1],bpE:[1,bp1('bpE',()=>esp()&&S.peak>=3e4&&S.lt.bpS)],bpM:[1,bp1('bpM',()=>S.peak>=15e4)],bpF:[1,bp1('bpF',()=>S.peak>=4e5&&S.lt.bpG)],bpD:[1,bp1('bpD',()=>S.home>=2&&S.lt.bpS)],bpR:[1,bp1('bpR',()=>S.pj.i>=2),1],bpZ:[1,bp1('bpZ',()=>S.peak>=4e6&&S.lt.bpF)]});
/* tourner avec lui a un prix : il raconte tout */
AFT[1]=()=>{const f=fans()*.012;spread(f);karma(-2,'Coulisses racontées par Baby Piscine');notify('gh','Baby Piscine a tout raconté','PLOUF. +'+fmt(f)+' curieux, −2 karma, et une photo de tes chaussettes.')};
