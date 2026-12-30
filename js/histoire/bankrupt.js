/* ========== BANKRUPT : LA QUÊTE PRINCIPALE, QUATRE PROJETS ==========
 Étapes : o = choix [texte, effets, suite] · p = à payer · j = à faire dans une appli · w = attente en s · m = match · fin = bilan
 Effets : k karma, f % d'abonnés, q qualité, r revenus en plus, c coût, w durée, d casserole */
const PJ=[
{k:'livre',n:'Écrire un livre',s:'Personne ne le lira. Tout le monde l’achètera.',at:25000,st:[
 {t:'Un éditeur t’a repéré : « Vous savez écrire ? Peu importe. » Quel genre de livre ?',o:[
  ['Ton autobiographie, tome 1',{f:1.5,q:1},'Tu as déjà raconté ta vie jusqu’au CE2. Page 340.'],
  ['Un livre de recettes',{r:.02,q:0},'Neuf recettes de pâtes. La dixième est « pâtes, mais froides ».'],
  ['Un cahier à remplir soi-même',{r:.04,k:-3,q:-1},'200 pages blanches. Ton nom sur chacune.']]},
 {t:'Il faut maintenant quelqu’un pour l’écrire.',o:[
  ['L’écrire toi-même',{k:5,q:2,w:2.5},'Tu as écrit « Chapitre 1 ». Tu as fait une pause de neuf jours.'],
  ['Prendre une plume secrète',{q:1,k:-3,w:.5,d:'fait écrire ton livre par quelqu’un d’autre'},'Elle écrit vite et bien. Elle a corrigé ton prénom.'],
  ['Demander à Maman',{f:1.5,q:0},'Elle a ajouté des photos de toi à 4 ans. Dans le bain.']]},
 {w:150,t:'L’écriture avance. On entend des touches, des soupirs, puis un frigo.'},
 {p:700,t:'L’imprimeur veut être payé avant. Il a déjà travaillé avec des influenceurs.'},
 {j:'en',n:4,f:()=>S.pics,t:'Montre la couverture : prends 4 photos sur Envy.'},
 {j:'sa',n:2,f:()=>S.vids,t:'Annonce la sortie : sors 2 vidéos sur SkipAd.'},
 {t:'Séance de dédicaces : 900 personnes, un seul stylo.',o:[
  ['Signer jusqu’au bout',{k:6,q:1},'Tu as signé 900 livres, un bras et un chien. Le chien était d’accord.'],
  ['Utiliser un tampon',{r:.02,k:-3},'Quatre minutes montre en main. Le tampon a sa propre file d’attente.'],
  ['Lire un extrait à voix haute',{f:1.5,q:-1},'Page 12 : « Voilà. » Silence. Puis une ovation.']]},
 {fin:1}],
 end:p=>({r:.05+p.r+Math.max(0,p.q)*.01,f:4+p.q,k:0,h:p.q>=3?'Un vrai succès':'Numéro 1 des ventes, rayon « divers »',x:p.q>=3?'Des gens l’ont lu. Exprès. Une prof l’a mis au programme, puis elle s’est excusée.':'Il cale déjà des tables dans toute la France. Mais il s’est vendu.'})},
{k:'resto',n:'Ouvrir un restaurant',s:'Tout le monde te dit que c’est une mauvaise idée. Tout le monde.',at:5e5,st:[
 {t:'Un associé te jure que « la bouffe, ça marche toujours ». Quel concept ?',o:[
  ['Des burgers à ton nom',{f:1,q:1},'Le « Double Toi » fait 14 étages. Personne n’a la bouche.'],
  ['Des burgers, mais dans le noir',{c:.85,q:0},'Économie de lampes. Les clients mordent les serviettes.'],
  ['Des burgers, mais debout',{c:.75,k:-1,q:-1},'Pas de chaises, moins de frais, beaucoup de crampes.']]},
 {t:'Qui met-on en cuisine ?',o:[
  ['Un vrai chef étoilé',{c:1.4,q:2},'Il a regardé le steak surgelé. Puis il a regardé la mer.'],
  ['Tony Barbecue',{f:1,q:0},'« Tout peut se griller. » Il a commencé par le menu.'],
  ['Ton équipe, à tour de rôle',{c:.8,k:-4,q:-1},'Les monteurs montent les burgers. À l’envers.']]},
 {t:'On l’installe où ?',o:[
  ['Dans une gare',{f:1,q:1},'40 000 passants par jour. Tous en retard.'],
  ['Face à la mer, à Mulhouse',{c:.7,q:0},'L’agence immobilière a beaucoup ri. Puis elle t’a serré la main.'],
  ['Au dernier étage d’un parking',{c:.8,f:.5,q:-1},'La vue est dégagée. L’odeur aussi.']]},
 {p:30000,t:'Travaux, frigos, friteuses et une enseigne plus grande que la salle.'},
 {j:'sa',n:3,f:()=>S.vids,t:'Annonce l’ouverture partout : sors 3 vidéos sur SkipAd.'},
 {j:'ba',n:1,f:()=>S.lives,t:'Filme l’inauguration : lance un live sur Basement.'},
 {w:150,t:'C’est ouvert. La file fait le tour du bâtiment. Dedans, quelqu’un cherche le sel.'},
 {t:p=>'Trois semaines plus tard. '+[['Personne ne peut croquer dans un « Double Toi ». Deux clients se sont coincés la mâchoire.','Dans le noir, 30 personnes sont parties sans payer. Et sans leurs chaussures.','Les clients se sont assis par terre. L’inspecteur aussi.'][p.a[0]],['Le chef étoilé a démissionné par lettre recommandée, à la craie.','Tony a grillé la caisse. Littéralement.','La friteuse a été « exportée en 4K ». Personne ne sait où.'][p.a[1]],['Le train de 18 h 12 est passé. Tous les clients étaient dedans.','La mer n’est jamais venue.','Une voiture s’est garée sur la table 6.'][p.a[2]]].join(' ')+' Il faut fermer. Tu l’annonces comment ?',o:[
  ['« Pourquoi j’ai fermé », en vidéo',{f:6,k:-1},'Ta meilleure vidéo de l’année. Le restaurant aura au moins servi à ça.'],
  ['Rembourser tout le monde',{k:12,f:1,x:.35},'Tu as remboursé jusqu’aux serviettes. Les gens applaudissent dans la rue.'],
  ['Accuser la météo',{f:3,k:-6,d:'accusé la météo pour la fermeture de ton restaurant'},'Météo-France a répondu. Calmement. Avec des graphiques.']]},
 {fin:1}],
 end:p=>p.q>=2?{r:.12+p.q*.02,f:3,k:0,h:'Ton restaurant est ouvert !',x:'Les choix étaient bons, alors il tient. Mais les crises vont arriver : inspecteur, clients malades, chef vexé. À chaque fois, tu auras <b>10 minutes</b> pour payer. Sinon, c’est la faillite. Neuf restaurants sur dix n’y arrivent pas.'}:({r:0,f:0,k:0,h:'Le restaurant a fermé',x:'Trop peu de qualité dès le départ : il n’a pas passé la troisième semaine. Mais tu sais maintenant <b>lire un devis</b> : ta prochaine boîte te coûtera <b>25 % de moins</b>.'})},
{k:'marque',n:'Lancer ta marque',s:'Docteur W connaît un agent. L’agent connaît une usine.',at:8e6,st:[
 {t:'L’agent pose trois échantillons sur la table. Que vends-tu ?',o:[
  ['Une boisson',{r:.08,q:1,z:1},'Goût « succès ». Ça ressemble à de la pêche.'],
  ['Des vêtements',{f:2,q:1},'Un sweat uni. Ton nom est écrit à l’intérieur, pour la modestie.'],
  ['Un déodorant',{k:3,r:.03,q:0},'Il s’appelle « Collab ». Il tient jusqu’à la fin de la vidéo.']]},
 {t:'Et la qualité ?',o:[
  ['Un très bon produit',{c:1.5,q:3,k:4},'L’usine a demandé si c’était une erreur.'],
  ['Un produit correct, un beau pot',{q:1,r:.04},'Le pot a gagné un prix. Le contenu a été cité.'],
  ['Une étiquette, le reste on verra',{c:.6,r:.1,q:-2,k:-6,d:'vendu un produit « de luxe » à 40 centimes'},'Le contenu est décrit comme « présent ».']]},
 {p:4e5,t:p=>'L’usine lance la machine. Un million d’exemplaires, d’un coup.'+(S.pr.lec?' Grâce au restaurant, tu as fait baisser le devis de 25 %.':'')},
 {j:'sa',n:4,f:()=>S.vids,t:'Parles-en, l’air de rien : sors 4 vidéos sur SkipAd.'},
 {j:'en',n:8,f:()=>S.pics,t:'Le produit doit être partout : prends 8 photos sur Envy.'},
 {w:200,t:'Les camions partent. L’un d’eux klaxonne ton générique.'},
 {t:'Rupture de stock en 11 minutes. Les supermarchés appellent, les parents pleurent. Que fais-tu ?',o:[
  ['Relancer la production',{x:.25,r:.1,k:2},'Les rayons sont pleins. Les parents dorment.'],
  ['Laisser monter le manque',{f:5,k:-5},'Une étagère vide a fait 9 millions de vues.'],
  ['Vendre les cartons vides',{r:.14,k:-10,d:'vendu des cartons vides à tes propres fans'},'« Édition air ». Épuisée aussi.']]},
 {fin:1}],
 end:p=>({r:.2+p.r+Math.max(0,p.q)*.02,f:5+p.q,k:0,h:'Ta marque est en rayon',x:'Entre les éponges et les piles, à hauteur de genou. C’est la meilleure place : celle des enfants.'})},
{k:'esport',n:'Monter ton équipe d’e-sport',s:'Capitaine Clavier est prévenu. Il a ri. Longtemps.',at:8e7,st:[
 {t:'Sur quel jeu ton équipe va-t-elle s’entraîner ?',o:[
  ['Cabane Royale',{q:1,r:.05,z:2},'Ton équipe construit une cabane en 0,4 seconde. Elle ne sait pas en sortir.'],
  ['Colline Suprême',{q:2,c:1.1},'Trois joueurs, une colline, beaucoup de psy.'],
  ['Les échecs, mais en criant',{f:3,q:0},'Le roi est couché. Le joueur aussi. Le public est debout.']]},
 {t:'Qui recrutes-tu ?',o:[
  ['Trois stars hors de prix',{c:1.6,q:3},'Elles ont exigé des chaises qui penchent à 11 degrés.'],
  ['Des inconnus trouvés dans un grenier',{c:.7,q:1,k:4},'Ils clignent des yeux à la lumière. Ils sont redoutables.'],
  ['Des abonnés tirés au sort',{c:.5,q:-1,f:4},'L’un d’eux a 71 ans. C’est le plus rapide.']]},
 {t:'Et le coach ?',o:[
  ['Jean-Biceps',{q:1,k:1},'Avant chaque partie : 40 pompes. Les doigts sont énormes.'],
  ['Enzo et Lolo',{f:3,q:0},'La stratégie tient en un mot : « banane ».'],
  ['Maman',{q:1,k:3,c:.95},'Elle éteint la box à 22 h. Le niveau a explosé.']]},
 {p:3.5e6,t:'Salaires, maillots, un bus et une salle avec des lumières bleues. Beaucoup de lumières bleues.'},
 {j:'ba',n:2,f:()=>S.lives,t:'Présente ton équipe au public : fais 2 lives sur Basement.'},
 {w:180,t:'Entraînement intensif. On n’entend que des clics et un micro-ondes.'},
 {m:1},
 {fin:1}],
 end:p=>({r:.35+p.r+Math.max(0,p.q)*.02,f:8,k:3,h:'Champion !',x:'Capitaine Clavier t’a tendu la coupe, puis il l’a reprise, puis il te l’a vraiment donnée. Ton empire est complet : un livre, une marque, une équipe… et un restaurant '+(rsOuvre()?'encore debout.':'fermé.')})}];
/* ---------- le match contre Capitaine Clavier : premier à 2 manches ----------
 L'indice annonce leur tactique. Attaquer bat ruser, défendre bat attaquer, ruser bat défendre : jamais de hasard.
 S.pj : win, los = manches · rs = [ma tactique, la leur, 1 gagné / 0 perdu / 2 égalité] · vu = on montre la dernière manche · fi = résultat final */
const TAC=[['Attaquer','bat ceux qui rusent','Ils ont foncé.'],['Défendre','bat ceux qui attaquent','Ils ont défendu.'],['Ruser','bat ceux qui défendent','Ils ont rusé.']];
const TAI=['<path d="M46 8l6 6-26 28-8-8z" fill="#e9ecf1"/><path d="M14 32l16 16-5 3-14-14z" fill="#ffb02e"/><path d="M18 42l-9 9" stroke="#7a4726" stroke-width="7" stroke-linecap="round"/>','<path d="M30 6l22 8v15c0 14-10 22-22 27C18 51 8 43 8 29V14z" fill="#2f6fe0"/><path d="M30 13l15 5v11c0 10-7 16-15 20z" fill="#8fb8ff"/>','<path d="M6 20c16-8 32-8 48 0 0 18-8 30-20 30-3 0-3-6-4-6s-1 6-4 6C14 50 6 38 6 20z" fill="#7b4dff"/><path d="M14 28c5-4 10-3 13 2-4 5-10 4-13-2zM46 28c-5-4-10-3-13 2 4 5 10 4 13-2z" fill="#fff"/>'];
const taI=(i,c='')=>`<span class="tai ${c}"><svg viewBox="0 0 60 60" aria-hidden="true">${TAI[i]}</svg></span>`;
const MAN=['Manche perdue','Manche gagnée !','Égalité'];
/* le tableau des scores : toujours en haut, jamais plus que ça */
const maScore=p=>`<div class="mas"><div>${moi(p.fi?p.win>p.los?1:3:6)}<b>Toi</b></div><p><b>${p.win}</b><i></i><b>${p.los}</b></p><div>${visage('clavier')}<b>Clavier</b></div></div>`;
const maVue=()=>{const p=S.pj,l=p.rs||[],d=l.at(-1);
 if(p.fi){const g=p.win>p.los;return`${maScore(p)}<div class="mar ${g?'g':'b'}" role="status"><b>${g?'Victoire !':'Défaite'}</b><span>${g?'Capitaine Clavier a jeté son clavier. Il en a d’autres.':'Capitaine Clavier fait un tour d’honneur. En trottinette.'}</span></div><div class="mal">${l.filter(x=>x[2]<2).map((x,i)=>`<div><span>Manche ${i+1}</span>${taI(x[0])}<em>contre</em>${taI(x[1])}<b class="${x[2]?'g':'b'}">${x[2]?'Gagnée':'Perdue'}</b></div>`).join('')}</div><button class="btn big" data-a="mafin">${g?'Soulever la coupe':'Retourner s’entraîner'}</button>${g?'':'<p class="pjl">3 minutes d’entraînement, puis la revanche.</p>'}`}
 if(p.vu&&d)return`${maScore(p)}<div class="maf">${taI(d[0],d[2]===1?'g':'')}<em>contre</em>${taI(d[1],d[2]===0?'b':'')}</div><div class="mar ${['b','g','n'][d[2]]}" role="status"><b>${MAN[d[2]]}</b><span>${TAC[d[1]][2]} ${d[2]===2?'Vous aussi. On rejoue la manche.':d[2]?TAC[d[0]][0]+' '+TAC[d[0]][1]+'.':'Il fallait '+TAC[BATS[d[1]]][0].toLowerCase()+'.'}</span></div><button class="btn big" data-a="masuite">${p.win>=2||p.los>=2?'Voir le résultat':d[2]===2?'Rejouer':'Manche suivante'}</button>`;
 return`${maScore(p)}<p class="mai"><small>Manche ${p.win+p.los+1}, un espion te souffle</small>« ${CLU[p.h][p.hi]} »</p><p class="pjk">Ta tactique ?</p>${TAC.map((q,i)=>`<button class="pjo mao" data-a="pjtac:${i}">${taI(i)}<span><b>${q[0]}</b><span class="pjt">${q[1]}</span></span></button>`).join('')}`};
/* indices : 0 = ils foncent (il faut défendre), 1 = ils attendent (il faut ruser), 2 = ils rusent (il faut attaquer) */
const CLU=[['Ils ont bu quatorze cafés. Chacun.','Leur capitaine a cassé deux souris à l’échauffement.','On les entend crier depuis le parking.'],['Ils ont apporté des coussins et un thermos.','Leur capitaine tricote.','Ils ont demandé si le match pouvait durer longtemps.'],['Ils sourient. Tous. En même temps.','L’un d’eux porte une fausse moustache.','Ils disent partout qu’ils sont « nuls, vraiment nuls ».']];
const BATS=[1,2,0];
const pjc=()=>PJ[S.pj.i],pjs=()=>S.pj.s<0?null:pjc()?.st[S.pj.s];
const pjOpen=()=>!!pjc()&&S.peak>=pjc().at&&(pjc().k!=='marque'||!!S.pr.wb);
const pjCost=()=>Math.round(pjs().p*S.pj.c*(pjc().k==='marque'&&S.pr.lec?.75:1)/50)*50;
const pjN=()=>Math.max(0,Math.min(pjs().n,Math.floor(pjs().f()-S.pj.n0)));
const bizV=()=>Object.values(S.biz).reduce((a,x)=>a+x,0);
function pjInit(){const x=pjs(),p=S.pj;if(!x)return;if(x.j)p.n0=x.f();if(x.w)p.e=now()+x.w*p.w*1e3;if(x.m)Object.assign(p,{win:0,los:0,rs:[],vu:0,fi:0,h:Math.random()*3|0,hi:Math.random()*3|0})}
function pjNext(t,lc){S.pj.lc=lc||null;S.pj.s++;
 /* un restaurant de qualité saute l'étape de la fermeture */
 if(pjc()?.k==='resto'&&S.pj.s===PJ[1].st.length-2&&S.pj.q>=RS_Q)S.pj.s++;S.pj.l=t||'';pjInit();if(R.app==='pj')show('pj')}
/* effets d'un choix, en étiquettes */
function pjChips(e){const r=[];const a=(v,n,s)=>v&&r.push([v>0?'pos':'neg',n+' '+(v>0?'+':'−').repeat(s)]);a(e.r,'Revenus',e.r>.07?3:e.r>.03?2:1);a(e.f,'Abonnés',e.f>=4?3:e.f>=2?2:1);if(e.k){const k=kGain(e.k);a(k,'Karma',step3(Math.abs(k),3,7))}a(e.q,'Qualité',Math.min(3,Math.abs(e.q)));
 if(e.c)r.push(e.c>1?['neg','plus cher']:['pos','moins cher']);if(e.w)r.push(e.w>1?['neg','plus long']:['pos','plus rapide']);if(e.x)r.push(['neg','Argent − −']);if(e.d)r.push(['neg','laisse une casserole']);
 if(e.z===1&&(S.deal.am||S.deal.cb))r.push(['neg','perd ton contrat '+(S.deal.am?'Amen':'Cardiac')]);if(e.z===2&&S.code)r.push(EXT.V);return`<span class="chips">${(r.length?r:[['','sans conséquence']]).map(x=>`<i class="chip ${x[0]}">${x[1]}</i>`).join('')}</span>`}
function pjEnd(){const P=pjc(),p=S.pj,tient=P.k==='resto'&&p.q>=RS_Q;if(!tient)evt(P.k);if(P.k==='resto'){rsDebut(p.q);if(tient)feed('S','@{n} a ouvert un restaurant. Il est toujours ouvert. Nous vérifions toutes les heures.')}const e=P.end(p),f=fans()*e.f/100;if(e.r)S.biz[P.k]=Math.min(1,e.r);if(P.k==='resto'&&!tient)S.pr.lec=1;if(f>0)spread(f);if(e.k)karma(e.k,P.n);chime();
 S.pj={i:p.i+1,s:-1,a:[],q:0,r:0,c:1,w:1,n0:0,e:0,l:''};show('pj');sheet(`<div class="conf">${mk(28,i=>`<i style="left:${i*3.6}%;background:${pick(['#ffd23e','#c8f04b','#e8553d'])};animation-delay:${rnd(0,.9).toFixed(2)}s"></i>`)}</div><h2>${e.h}</h2><p>${e.x}</p><div>${e.r?`<div class="stat"><span>Revenus, pour toujours</span><b>+${Math.round(S.biz[P.k]*100)} %</b></div>`:''}${f>0?`<div class="stat"><span>Abonnés</span><b>+${fmt(f)}</b></div>`:''}</div><button class="btn big" data-a="shut">${tient?'Je file en cuisine':P.k==='resto'?'Plus jamais':'Au projet suivant'}</button>`);save()}
function pjTick(n){const p=S.pj,P=pjc();if(!P||!on('pj'))return;
 if(p.s<0){if(pjOpen()&&!S.seen['p'+p.i]){S.seen['p'+p.i]=1;if(p.i)notify('pj','Nouveau projet : '+P.n,P.s);if(R.app==='pj')show('pj')}return}
 const x=pjs();if(x.j&&x.f()-p.n0>=x.n){notify('pj',P.n,'Étape terminée. La suite t’attend.');pjNext()}else if(x.w&&n>=p.e){notify('pj',P.n,'C’est prêt. La suite t’attend.');pjNext()}}
const pjAct=()=>{if(S.resto?.cr)return 1;if(!on('pj')||!pjc())return 0;if(S.pj.s<0)return pjOpen()?1:0;const x=pjs();return x.o||x.m||x.fin||x.p&&S.cash>=pjCost()?1:0};
const PJI={
 livre:'<path d="M14 20c14-6 26-4 36 4 10-8 22-10 36-4v58c-14-6-26-4-36 4-10-8-22-10-36-4z" fill="#e8553d"/><path d="M20 24c11-4 21-2 28 4v48c-8-6-18-8-28-4zM80 24c-11-4-21-2-28 4v48c8-6 18-8 28-4z" fill="#fff6e4"/><path d="M26 36c6-1 11 0 16 3M26 46c6-1 11 0 16 3M58 39c5-3 10-4 16-3M58 49c5-3 10-4 16-3" stroke="#c9b48c" stroke-width="3.500" fill="none" stroke-linecap="round"/>',
 resto:'<path d="M16 46c0-34 68-34 68 0z" fill="#e39a45"/><path d="M34 30l4 3M50 25v5M64 31l-4 3" stroke="#fff3d6" stroke-width="4" stroke-linecap="round"/><path d="M12 50c8-6 12 4 19 0s12 4 19 0 12 4 19 0 12 4 19 0v8H12z" fill="#6fbf4a"/><path d="M14 58h72v11H14z" fill="#7a3d22"/><path d="M16 69h68c0 10-6 15-14 15H30c-8 0-14-5-14-15z" fill="#e39a45"/>',
 marque:'<path d="M16 34l34-16 34 16v36L50 88 16 70z" fill="#d9a35a"/><path d="M16 34l34 16 34-16-34-16z" fill="#f0c98a"/><path d="M50 50v38L16 70V34z" fill="#c08a42"/><path d="M33 26l34 16v13l-9 4V46L24 30z" fill="#7b4dff"/>',
 esport:'<path d="M28 14h44v22c0 18-10 27-22 27S28 54 28 36z" fill="#ffd23e"/><path d="M28 20H14c0 16 6 23 17 24M72 20h14c0 16-6 23-17 24" fill="none" stroke="#e0a800" stroke-width="6"/><path d="M45 62h10v12H45z" fill="#e0a800"/><path d="M30 74h40v12H30z" fill="#5a4632"/><path d="M38 20v16c0 8 3 13 6 16" stroke="#fff6c9" stroke-width="5" fill="none" stroke-linecap="round"/>'};
const PJN={livre:'Livre',resto:'Restaurant',marque:'Marque',esport:'E-sport'};
/* le chemin des quatre projets, toujours visible en haut */
const pjRoad=()=>`<ol class="pjw">${PJ.map((P,i)=>`<li class="${i<S.pj.i?'ok':i===S.pj.i?'cur':''}"><span>${px3(PJI[P.k])}</span>${PJN[P.k]}<small>${i<S.pj.i?(P.k==='resto'?rsOuvre()?S.resto.cr?'En crise':S.resto.st===3?'Sauvé':'Ouvert':'Fermé':'Réussi'):i===S.pj.i?S.pj.s>=0?'En cours':pjOpen()?'À lancer':'Bientôt':fmt(P.at)+' ab.'}</small></li>`).join('')}</ol>`;
const pjQuoi=x=>x.o?'À toi de choisir':x.p?'À payer':x.j?'À faire sur '+PN[x.j]:x.w?'Ça avance tout seul':x.m?'Premier à 2 manches':'Terminé';
/* un projet = une carte, une étape à la fois, une seule chose à faire */
const pjCard=()=>{const P=pjc(),p=S.pj,x=pjs(),n=P.st.length,tete=s=>`<div class="pjh">${px3(PJI[P.k])}<div><h3>${P.n.replace('d’e-sport','<span style="white-space:nowrap">d’e-sport</span>')}</h3><p>${s}</p></div></div>`;
 if(p.s<0){if(pjOpen())return`${tete(P.s)}<div class="pjf"><div><span>Coût</span><b>environ ${eur(P.st.find(x=>x.p).p)}</b></div><div><span>Gain</span><b>${P.k==='resto'?'on verra bien':'des revenus à vie'}</b></div></div><button class="btn big" data-a="pjstart">Se lancer</button>`;
  const ok=S.peak>=P.at;return`${tete(P.s)}<p class="pjq">${ok?'Docteur W doit t’écrire dans Ghosted.':'Il te faut '+fmt(P.at)+' abonnés.'}</p>${ok?`<p class="pjl">${S.pr.wb?'':'Son message arrive bientôt.'}</p>`:`<div class="pjb"><i data-w="pjo"></i><span data-t="pjo"></span></div><button class="btn big sec" data-a="open:gf">Gagner des abonnés</button>`}`}
 const t=typeof x.t==='function'?x.t(p):x.t;
 return`${tete(`Étape ${p.s+1} sur ${n}`)}<div class="pjs" aria-hidden="true">${mk(n,i=>`<i class="${i<p.s?'on':i===p.s?'cur':''}"></i>`)}</div>${p.l?`<div class="pjr">${p.l}${p.lc?.length&&P.st[p.lc[0]]?.o?.[p.lc[1]]?pjChips(P.st[p.lc[0]].o[p.lc[1]][1]):''}</div>`:''}<p class="pjk">${pjQuoi(x)}</p>${
 x.o?`<p class="pjq">${t}</p>${x.o.map((o,i)=>`<button class="pjo" data-a="pjpick:${i}"><b>${o[0]}</b></button>`).join('')}<p class="pjl">Tu verras les conséquences après.</p>`:
 x.p?`<p class="pjq">${t}</p><button class="btn big buy" data-a="pjpay" data-can="pjpay"><i data-w="buy:pjpay"></i><span>Payer ${eur(pjCost())}</span><small data-t="wait:pjpay"></small></button>`:
 x.j?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjn"></i><span data-t="pjn"></span></div><button class="btn big" data-a="open:${x.j}">Ouvrir ${PN[x.j]}</button>`:
 x.w?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjw"></i><span data-t="pjw"></span></div><p class="pjl">Tu peux faire autre chose en attendant.</p>`:
 x.m?maVue():
 `<button class="btn big" data-a="pjfin">Voir le bilan</button>`}`};
/* ce que les projets terminés rapportent */
const pjGain=()=>{const l=PJ.filter(P=>S.biz[P.k]);return l.length?`<h3>Ce que tes projets rapportent</h3>${l.map(P=>`<div class="stat"><span>${PJN[P.k]}</span><b><span data-t="biz:${P.k}"></span> par seconde</b></div>`).join('')}`:''};
const pjVue=()=>pjRoad()+(S.resto?.cr?rsCarte():'')+(S.pj.i>=PJ.length?'<div class="pjc"><h3>Ton empire est complet</h3><p>'+(rsOuvre()?'Quatre projets, et même le restaurant tient encore.':'Quatre projets, trois réussites, un néon « FERMÉ ».')+' Il ne te reste qu’à détrôner l’œuf.</p></div>':`<div class="pjc">${pjCard()}</div>`)+(S.resto?.cr?'':rsCarte())+pjGain();
const PN={sa:'SkipAd',en:'Envy',ba:'Basement'};
/* Docteur W présente son agent */
PS('dwB',16,['Ascolta, {n}. J’ai appris pour le restaurant. On est tous passés par là. J’ai un agent, un vrai, qui peut mettre ton nom sur un produit. Je te le présente ?'],
 [['Oui, tout de suite',0,2,0,'L’agent est arrivé avec trois échantillons et un contrat de 80 pages.'],['Oui, mais tu manges avec nous',0,4,12,'Il a cuisiné. L’agent a signé la nappe par erreur.'],['Oui, si je garde le contrôle',0,0,0,'L’agent a hoché la tête. Il hoche toujours la tête.',undefined,'P']],
 [['Présente-le-moi !','Bravissimo. Il est déjà en bas. Il attend depuis mardi.'],['D’accord, mais tu fais les pâtes','Ma certo ! Al dente ou rien.'],['D’accord, mais c’est moi qui décide','Tu décides. Lui, il facture. C’est l’équilibre.']],()=>{S.pr.wb=1;if(R.app==='pj')show('pj')});
STORY.dwB=[4,()=>S.pj.i===2&&S.peak>=PJ[2].at&&!S.pr.wb,1];
