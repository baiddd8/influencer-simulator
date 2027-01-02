/* ========== MARQUES À STRATÉGIE ========== */
const BD=(k,n,c,ty,x,o,say,f)=>{ST(k,n,c,x,o,say);MK[k].ad=1;MK[k].ty=ty;if(f)HK[k]=f};
/* ce que rapportent les contrats longs, en part de tes revenus */
const DEALN={np:'Boréal VPN',am:'Amen',cb:'Cardiac Energy'};
BD('npA','Boréal VPN','#2a5fd0','VPN',['Bonjour, Boréal VPN. On a vu que tu avais refusé Paranoïa. Deux fois. C’est exactement ce qu’on cherche.','Bonjour, Boréal VPN. Pas de cri, pas de cagoule. Juste un contrat propre, et longtemps.'],
 [['Signer sur la durée',0,1,-.4,'Chaque vidéo parle maintenant 45 secondes de serveurs. Calmement.',undefined,'J'],['Une seule vidéo, bien payée',110,-2,-.6,'Un beau chèque. Ils te rappelleront.'],['Refuser aussi',0,5,0,'Tu navigues à découvert. Fièrement.']],
 [['Sur la durée, ça me va','Parfait. Voici ton code promo. Tu vas beaucoup l’aimer. Tu vas le dire 900 fois.'],['Une vidéo, pas plus','Entendu. On reste joignables. De partout.'],['Non merci, je refuse tous les VPN','On respecte ça. On sait d’où tu écris, mais on respecte.']],
 (m,g)=>{if(!g)S.deal.np=.12});
BD('amA','Amen','#e0559b','Boisson',['Salut {n} ! Amen, la poudre qui fait boisson. Zéro sucre, zéro remords, 14 goûts dont « nuage ». On te veut à l’année.','Coucou ! Chez Amen on dit « saveur », jamais « chimique ». Tu goûtes ? Tu signes ?'],
 [['Signer à l’année',0,0,-.3,'Ta cuisine est rose. Cardiac Energy t’a retiré de ses amis.',undefined,'JX'],['Tester une fois, sans exclusivité',50,-1,0,'Goût « nuage » validé. On sent surtout l’orage.'],['Dire que tu préfères l’eau',0,4,0,'L’eau t’a remercié. Elle n’a pas de budget.']],
 [['On signe pour l’année','Amen ! Le premier pot arrive. Il fait 6 kilos.'],['Une vidéo test, et on voit','Ça marche ! Tu verras, on revient. Comme le goût.'],['Moi je bois de l’eau','Ah. L’eau. On travaille dessus.']],
 (m,g)=>{if(!g)S.deal.am=.1});
BD('cbA','Cardiac Energy','#c62828','Boisson énergisante',['{n}. On a ton nom sur 4 tickets de caisse. Tu bois Cardiac POUR DE VRAI ? On veut un athlète. Tu feras l’affaire.','{n}. Le service client dit que tu commandes trop. Le service sponsoring dit que tu es parfait.'],
 [['Devenir athlète officiel',0,-3,-.3,'Tu as un casque, une combinaison et le cœur qui fait des roulements de tambour.',undefined,'JX'],['Faire un seul saut pour eux',140,-4,15,'Tu as sauté d’un tabouret. Ils ont ajouté l’espace derrière.'],['Tenir à ton cardiologue',0,6,0,'Ton cardiologue a encadré le message.']],
 [['Je signe. J’en ai déjà une à la main.','BIENVENUE. Tu ne dormiras plus, mais tu seras magnifique.'],['Un saut, un chèque','OK. Haut, le tabouret ?'],['Mon cardiologue a dit non','On le sponsorise aussi, si tu veux.']],
 (m,g)=>{if(!g)S.deal.cb=.22});
/* Cabane Royale : le code créateur, le plus gros revenu du jeu */
BD('caA','Cabane Royale','#6a3fd0','Jeu vidéo',['Hey {n} ! Cabane Royale : 100 joueurs, un marteau, une seule cabane debout à la fin. On t’offre ton CODE CRÉATEUR. À chaque achat avec ton code, tu touches ta part.','Hey {n} ! Tes abonnés construisent déjà des cabanes chez nous. Il leur manque ton code créateur. Tu le veux ?'],
 [['Prendre le code créateur',0,0,-.4,'Ton code est en ligne. Des enfants le tapent déjà avec la carte de leur père.',undefined,'J'],['Négocier ta part',0,0,0,''],['Refuser, tu ne construis rien',0,5,12,'Tu as dit non à une montagne d’argent en forme de cabane.']],
 [['Je prends ! Mon code, c’est mon pseudo ?','C’est ton pseudo. Répète-le partout. Même à table.'],['Ma part, elle fait combien ?',''],['Sans façon, je sais pas planter un clou','Tu changeras d’avis. Il y a des bananes qui dansent.']],
 (m,g)=>{if(!g)S.code={l:0,p:0};else if(g===1&&!/refuser/i.test(m.cq||'')){S.code={l:/deux étages/.test(m.log.at(-1).rep)?2:0,p:0}}});
DEEP.caA={2:{r:'Ta part ? Une planche sur vingt. C’est notre plus belle planche.',o:[
 ['Demander deux étages de plus','Je veux deux étages de plus, ou rien',{p:.55,ok:[[0,0,-.4,'J'],'D’accord, deux étages. Tu es dur en affaires, et en cabane.','Ton code démarre avec un meilleur taux. Les bananes dansent.'],ko:[[0,-2,-.4,'J'],'Non. Mais le code reste à toi, rez-de-chaussée.','Tu as ton code, au taux de base. Le toit fuit.']}],
 ['Accepter la planche','Une planche, ça me va',[0,2,-.3,'J'],'Magnifique. On cloue ça.','Ton code est en ligne, au taux de base.'],
 ['Partager ta part avec une asso','J’en donne la moitié à une asso',[-30,9,0,'J'],'Oh. On a un service pour ça. Il est ému.','Ton code est en ligne. Un refuge a maintenant un toit.']]}};
BD('caB','Cabane Royale','#6a3fd0','Jeu vidéo',['Nouvelle saison ! La cabane est sous l’eau. On fait quoi avec toi ?','Nouvelle saison ! Il y a un concert, un requin et une promo. Tu te mets où ?','Nouvelle saison ! La carte est la même, mais violette. Tu nous aides à dire que c’est neuf ?'],
 [['Une vidéo sponsorisée',75,-2,-.4,'Tu as terminé 98e sur 100. Le montage dit 1er.'],['Un tournoi avec tes abonnés',0,3,26,'Un enfant de 9 ans t’a éliminé 14 fois. Il s’est abonné.'],['Demander ta propre tenue',0,0,0,'']],
 [['Je fais la vidéo','Super ! Dis « immersif » au moins deux fois.'],['Je monte un tournoi','Excellent. Prévois des mouchoirs, pour toi.'],['Et ma tenue dans le jeu, elle arrive quand ?','']],
 (m,g)=>{if(g===2&&/tu danses/.test(m.log?.at(-1).rep||''))codeUp(1)});
DEEP.caB={4:{r:'Ta tenue ? Il nous faut une pose, une danse et une bonne raison.',o:[
 ['Danser devant eux','Regardez. (danse 40 secondes)',{p:.5,ok:[[0,0,30,'V'],'On prend tout : tu danses dans le jeu dès demain !','Ta tenue coûte 19 €. Ta danse, c’est ta danse, malheureusement.'],ko:[[0,-2,-.4],'On a montré la vidéo au bureau. On a fermé le bureau.','La danse a fuité. Sans la tenue.']}],
 ['Proposer une tenue de cabane','Moi, déguisé en cabane',[0,2,18],'Une cabane dans une cabane. On note, c’est profond.','Un joueur s’est caché dans quelqu’un d’autre.'],
 ['Attendre la prochaine saison','On en reparle à la saison 48',[0,1,0,'P'],'La 48 est jeudi.','Ta patience impressionne les autres marques.']]}};
/* jeux rivaux : gros chèque tout de suite, ou un meilleur code chez Cabane */
[['rvA','Colline Suprême','#c2502b',['Colline Suprême. Trois amis, une colline, beaucoup de cris. On te paie très cher pour quitter ta cabane un soir.','Colline Suprême. La saison est « brutale ». Le chèque aussi. Une vidéo ?']],
['rvB','Zone de Gêne','#4d5a3a',['Zone de Gêne. Nos soldats courent bizarrement mais ils paient bien. Une semaine chez nous ?','Zone de Gêne. La mise à jour pèse 900 Go. Notre offre aussi.']],
['rvC','Valeur Morale','#d13b4c',['Valeur Morale. Cinq contre cinq, et tout le monde s’insulte avec respect. On t’offre un pont d’or.','Valeur Morale. Notre jeu demande du talent. On te paie quand même.']]].forEach(([k,n,c,x])=>BD(k,n,c,'Jeu vidéo rival',x,
 [['Accepter leur gros chèque',230,-2,-.4,'Cabane Royale l’a appris. Une planche a été retirée de ta cabane.',undefined,'Y'],['Refuser et prévenir Cabane',0,1,-.2,'Cabane Royale a apprécié. Un étage de plus pour ton code.',undefined,'V'],['Jouer gratuitement, pour le plaisir',0,5,16,'Personne n’a compris. C’était suspect, mais joli.']],
 [['Vendu. Où est-ce qu’on signe ?','Ici. Et ne dis pas « cabane » pendant la vidéo.'],['Non, je suis fidèle à ma cabane','Une cabane. En bois. Contre un pont d’or. D’accord.'],['Je joue, mais sans contrat','Sans… contrat ? On doit appeler quelqu’un.']],
 (m,g)=>{if(!g)codeUp(-1);else if(g===1)codeUp(1)}));
/* Volte-Face : la banque qui paie au lance-pierre… au premier message */
BD('voA','Volte-Face','#101418','Banque en ligne',['Hello ! Volte-Face, la banque qui change d’avis. Notre offre est ridicule, mais elle existe. Partant ?','Hello ! Une carte en métal, une appli en néon, et ce tout petit chèque. On signe ?'],
 [['Accepter tout de suite',10,-1,-.3,'Ils ont fêté ça. Longtemps. Tu aurais dû négocier.'],['Négocier',0,0,0,''],['Refuser gentiment',0,4,0,'Ton argent dort sous ton matelas. Il fait des cauchemars, mais il dort.']],
 [['Ça me va','Vraiment ? …Vraiment. Super ! (il court prévenir son chef)'],['',''],['Non merci, j’ai déjà une banque','Elle aussi, elle change d’avis ?']]);
NEG.voA=2;VOX.voA=['Négocier ? Attends… on peut faire beaucoup mieux, en fait.','On avait de la marge. On a TOUJOURS de la marge.','Tu vois, il suffisait de demander.','Bon, là c’est le vrai plafond. Celui en béton.','Trop, c’est trop. La carte en métal s’est pliée.','Signé ! Entre nous, au premier prix, on rigolait.'];
/* Le Salon du Pixel : trois consoles, une seule soirée */
BD('saA','Salon du Pixel','#1b7f86','Consoles',['Trois fabricants de consoles organisent leur soirée LE MÊME SOIR. Ils te veulent tous. Tu vas chez qui ?','Le Salon du Pixel ouvre. Trois badges à ton nom, trois soirées, un seul toi. Laquelle ?'],
 [['Mega Box',0,0,0,'Buffet énorme, chèque énorme. Il reste la vidéo à tourner sur SkipAd.',undefined,'ag'],['Funtime',0,0,0,'Tapis rouge et effets de fumée. Il reste la vidéo à tourner sur SkipAd.',undefined,'bg'],['Superbro',0,0,0,'On t’a offert un chapeau. Tu ne l’enlèves plus. Il reste la vidéo à tourner sur SkipAd.',undefined,'cg']],
 [['Je vais chez Mega Box','Ils t’envoient une voiture. Verte. Avec un abonnement mensuel.'],['Je vais chez Funtime','Très bien. Prévoyez d’être ému par un père barbu.'],['Je vais chez Superbro','Hourra ! La soirée finit à 21 h et il y a du jus.']],
 (m,g)=>{S.spec={t:g,e:now()+9e5};gameOn('co'+g)});
const SPN=[['Mega Box','J’AI PASSÉ LA NUIT CHEZ MEGA BOX',.15,1],['Funtime','LA SOIRÉE LA PLUS SECRÈTE DE FUNTIME',1,.15],['Superbro','ON M’A DONNÉ UN CHAPEAU ET JE PLEURE',.6,.6]];
const specG=t=>({f:Math.max(fans()*.055,rateAll(0)*120)*SPN[t][2],c:Math.max(80,cashR()*420)*SPN[t][3]});
/* trois marques de plus attirées par ta cote */
MQ('ctM',1,'Trône de Bureau','#a3262f','Notre chaise a 14 réglages, 3 coussins et un nom de voiture. Ton dos nous a écrit.','Elle arrive demain. Prévois six heures et un ami.','Tu l’as montée à l’envers. Elle est plus confortable.','m','J’ai le dos plus droit sur un tabouret','Le tabouret ne clignote pas, lui.','Ton tabouret a maintenant une page de fans.',['Asseyons-nous. C’est le principe.','Accordé. On incline un peu le budget.','D’accord, avec l’accoudoir gauche.','Dernière offre. Le vérin fatigue.','On se lève et on s’en va.','Signé. Recule doucement.']);
MQ('ctN',1,'Tôles Murales','#4b6a8c','Des affiches, mais en métal, avec des aimants. Le mur ne le sait pas encore. Partenariat ?','Super ! On t’en envoie 40. Le mur a été prévenu.','Le mur a tenu. L’étagère, non.','r','Mes murs sont déjà pleins de regrets','On fait aussi des regrets, en format A2.','Ils t’ont envoyé une tôle vierge. Elle est très toi.',['Accrochons-nous à cette idée.','Accordé. Un aimant de moins.','D’accord, mais sans le tournevis.','Dernière offre. Ça commence à pencher.','On décroche.','Signé. Attention aux doigts.']);
MQ('ctO',2,'Navigateur Fluo','#7a2bd6','Notre navigateur Internet clignote, chante et mange moins de mémoire que toi. Une vidéo ?','Génial ! Il s’est déjà installé. Partout.','Ton écran brille la nuit. Les voisins aussi.','m','J’ai 90 onglets et aucun ne clignote','On peut les faire clignoter. Tous. Maintenant.','Tes 90 onglets ont fait 3 millions de vues.',['On ouvre un onglet pour en parler.','Accordé. On baisse la luminosité du comptable.','D’accord, sans la musique.','Dernière offre. Rechargez la page.','Onglet fermé.','Signé. Accepter tous les cookies.']);
/* type de marque, affiché dans la liste et en haut de la conversation */
Object.entries({frig:'Box repas',vpn:'VPN',form:'Formation en ligne',land:'Vêtements',mob:'Jeu mobile',card:'Boisson énergisante',rug:'Cryptomonnaie',casi:'Casino en ligne',sav:'Savon',luxe:'Mode de luxe',ctA:'Bougies',ctB:'Déco',ctC:'Gourdes',ctD:'Chaussettes',ctE:'Montres',ctF:'Hôtel',ctG:'Parfum',ctH:'Bagages',ctI:'Yachts',ctJ:'Villas',ctK:'Bijoux',ctL:'Jets privés',ctM:'Chaise de joueur',ctN:'Affiches en métal',ctO:'Navigateur Internet'}).forEach(([k,v])=>{if(MK[k])MK[k].ty=v});
/* ---------- calendrier : qui peut t'écrire, et tous les combien de minutes ---------- */
const STORY={
 npA:[12,()=>S.vno>=2&&!S.deal.np,1],cbA:[10,()=>S.cans>=4&&!S.deal.am&&!S.deal.cb,1],caA:[12,()=>S.peak>=1e5&&!S.code,1],lrA:[9,()=>S.news&&S.peak>=3500,1],eqA:[14,()=>S.dirt.length>=2&&on('va'),1],ftB:[99,()=>S.pr.ft===1&&!S.pr.fb,1],
 msA:[14,()=>S.peak>=1e4&&!S.pr.fall],pmA:[18,()=>S.tail.filter(x=>x.e>now()).length>=2],amA:[20,()=>S.peak>=8e3&&!S.deal.am&&!S.deal.cb],voA:[17,()=>S.peak>=15e3],pr0:[60,()=>S.peak>=PIFS],pr1:[60,()=>S.peak>=2e6],pr2:[60,()=>S.peak>=4e6],pr3:[60,()=>S.peak>=8e6],
 lpA:[15,()=>open_('en')],ccA:[15,()=>S.peak>=3e4],mcA:[16,()=>S.peak>=4e4],ftA:[20,()=>S.peak>=5e4&&mon('sa')&&!S.pr.ft],czA:[15,()=>open_('ba')&&S.peak>=6e4],saA:[32,()=>S.staff.agent&&S.peak>=15e4&&!S.spec&&!S.shoot],paA:[18,()=>S.peak>=2e5&&!S.shoot],mbA:[20,()=>S.peak>=3e5&&!S.defi],caB:[14,()=>S.code],rvA:[24,()=>S.code],rvB:[24,()=>S.code],rvC:[24,()=>S.code],dwA:[25,()=>S.peak>=2e6]};
/* avant 150 000 abonnés, personne ne te connaît : aucune marque n'écrit, et Baby Piscine ne te prend pas en photo */
/* Pif et Rigolo ont 9 millions d'abonnés : ils ne nous écrivent pas avant notre premier million */
const PIFS=1e6;
const CELEB=15e4,maOk=()=>!!S.staff.agent||!!S.seen.msI||S.home>=1&&dejaVu('msI'),
 /* les sponsors passent par Maman : elle le propose elle-même, une fois que tu as quitté sa maison */
 inconnu=k=>S.peak<CELEB&&(!!MK[k]?.ad||/^bp[A-Z]/.test(k))||(!!MK[k]?.ad||vKeys.has(k))&&!maOk();
const ripe=k=>!inconnu(k)&&STORY[k][1]()&&now()-(S.lt[k]||0)>STORY[k][0]*6e4&&!S.msgs.some(m=>m.k===k&&m.a==null);
function storyGo(k){S.lt[k]=now();if(k==='msA')S.pr.sy=(S.pr.sy||0)+1;if(MK[k].w)retient(k,0);push({k,x:k==='lrA'?S.news-1:XS[k]?.()??(k==='paA'?Math.random()*3|0:freshI(k+'x',MK[k].x)),o:shuffle([[0,0],[1,0],[2,0]])});if(k==='raP')push({k:'raB',x:0,o:shuffle([[0,0],[1,0],[2,0]])})}
function codeUp(d){const c=S.code;if(!c)return;c.l=Math.max(0,Math.min(5,c.l+d));if(d<0)c.p=now()+3e5}
/* un tournage qui occupe SkipAd se termine */
/* h : le tournage spécial en cours, ou une vidéo de quête qui sort du montage (h.qk : sa quête, h.pi : sa promesse) */
function shootEnd(h=S.shoot){const F=fans();if(h===S.shoot)S.shoot=null;const sa=!h.qk||h.qk===S.q?.k;gain('sa',h.f);if(typeof h.k==='number')evt('co'+h.k);S.ch[0].f+=h.f;/* une vidéo de quête ne paie que si SkipAd est monétisé ; une marque paie toujours */if(h.k==='q'&&!mon('sa'))h.c=0;if(h.c)earn(h.c,'sa');S.lastPost=now();chime();const qv=h.k==='q',pa=h.k==='pa',t=qv?h.t:pa?'QUI EST LE FAUX ? (avec {n})'.replace('{n}',S.name):SPN[h.k][1];
 S.vlist.unshift({t,f:h.f,c:h.c||0,h:S.home,m:'shock',d:pa?11:undefined,st:h.st,q:0});S.vlist.length=Math.min(60,S.vlist.length);if(pa){S.pr.pa=(S.pr.pa||0)+1;S.rel[11]=(S.rel[11]||0)+1;apres(11,t)}
 notify('sa',qv?'« '+h.t+' » : +'+fmt(h.f):pa?'Vidéo chez Presse-Agrume : +'+fmt(h.f):'Soirée '+SPN[h.k][0]+' : +'+fmt(h.f),pa?'Zéro euro, mais tout Internet connaît ta tête.':h.c?'Et +'+eur(h.c)+' de la marque.':'La vidéo tourne partout.');if(qv&&sa){const i=h.pi??S.q?.cur;if(qs()?.prom&&S.q.pr?.[i]===1)S.q.pr[i]=2;if(qs()?.vid===h.t)qNext()}if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
/* la chute de Monsieur Sympa */
function sympaFall(){feed('S','La cagnotte de Monsieur Sympa payait un jacuzzi. Et un jacuzzi pour le chien. Voici le chien.',{e:'Monsieur Sympa disparaît du classement',rp:[[5,'Je lui avais donné mes économies de café. 🥺'],[14,'On va rembourser les gens. On se débrouille.'],[1,'JE L’AVAIS DIT. Bon. Non. Mais je l’avais PENSÉ. 💦']]});const n=(S.pr.ms||0)+(S.rel[3]||0);S.pr.fall=1;S.ab[3]=0;delete S.ccd[3];if(S.collab?.i===3)S.collab=null;S.cola=S.cola.filter(c=>c.i!==3);S.msgs=S.msgs.filter(m=>!(m.a==null&&(m.k==='msA'||m.k==='inv'&&m.c===3)));
 const l=n?lose(Math.min(12,3+n*2)*lossM()):0,k=n?-Math.min(18,4+n*3):0;if(n){karma(k,'Vidéos avec Monsieur Sympa');S.vlist=S.vlist.filter(v=>v.d!==3);S.dirt.unshift({w:'touché l’argent de la fausse cagnotte de Monsieur Sympa',t:now()});S.dirt.length=Math.min(6,S.dirt.length)}
 beep(180,.4,'square',.04);if(R.live||$('modal').innerHTML)return notify('ra','Monsieur Sympa est tombé',n?'Tu as tourné avec lui : −'+fmt(l)+' abonnés.':'Sa cagnotte payait son jacuzzi. Tu n’y es pour rien.');
 sheet(`<div class="pair">${face(8)}<h2 style="font-size:23px">Léo Résume : « L’affaire du jacuzzi »</h2></div><p>La cagnotte pour les orphelins de <b>Monsieur Sympa</b> payait un jacuzzi, un second jacuzzi et un jacuzzi pour le chien. Il disparaît du classement.</p>${n?`<p>Tu apparais dans <b>${n} de ses vidéos</b>.</p><div><div class="stat"><span>Abonnés perdus</span><b>−${fmt(l)}</b></div><div class="stat"><span>Karma</span><b>−${Math.abs(k)}</b></div></div><p class="note">Ça te suivra : une casserole de plus.</p>`:'<p>Tu n’as jamais accepté ses vidéos. <b>Bien vu.</b></p>'}<button class="btn big" data-a="shut">${n?'Je savais pas, promis':'Je le sentais'}</button>`)}
function storyTick(n){
 if(S.shoot&&n>=S.shoot.e)shootEnd();
 if(S.spec&&n>S.spec.e){const w='accepté la soirée de '+SPN[S.spec.t][0]+' sans jamais sortir la vidéo';S.spec=null;karma(-5,'Vidéo promise, jamais sortie');if(!S.dirt.some(d=>d.w===w)){S.dirt.unshift({w,t:n});S.dirt.length=Math.min(6,S.dirt.length)}notify('sa','Vidéo promise, jamais sortie','−5 karma, et une casserole de plus.');if(R.app==='sa')show('sa')}
 if(S.defi&&n>=S.defi.e){const v=Math.max(150,cashR()*S.defi.v);S.defi=null;earn(v,'pj');chime();notify('@billet','Défi réussi : +'+eur(v),'Mister Billet pleure de joie. Goldfish est de nouveau autorisé.','gh')}
 const x=S.retard.findIndex(r=>r.at<=n);if(x>=0&&!S.crisis){const r=S.retard.splice(x,1)[0],k=S.collab;S.collab={...r,ok:1,r:0,dl:1};colEnd();S.collab=k}
 if(!S.pr.fall&&S.peak>=1e6&&!S.crisis&&!R.live)sympaFall();
 /* Le Retraité publie : une minute de silence pour tout le monde */
 if(S.peak>=3e5){if(!R.rtT)R.rtT=n+rnd(12,25)*6e4;if(n>R.rtT){R.rtT=n+rnd(25,40)*6e4;S.buffs.push({k:'rt',p:'*',m:.5,e:n+6e4});notify('va','Le Retraité a publié une vidéo','La première depuis trois ans. Personne ne regarde rien d’autre pendant 1 min.')}}
 if(!R.stT)R.stT=n+4e4;if(n<R.stT||S.peak<60||S.crisis||R.live)return;R.stT=n+15e3;if(S.msgs.filter(m=>m.a==null).length>=4||!R.maP&&n-(S.stL||0)<15e4)return;
 if(R.maP&&n>R.maP){R.maP=0;const q=MSG.filter(m=>m.ad&&!LOUCHE.has(m.k)&&!inconnu(m.k)&&tier()>=m.t[0]&&tier()<=m.t[1]);if(q.length)return msg(pick(q).k)}
 const l=Object.keys(STORY).filter(ripe);if(!l.length)return;const p=l.filter(k=>STORY[k][2]);S.stL=n;storyGo(l.includes('msI')?'msI':oldest(p.length?p:l))}
