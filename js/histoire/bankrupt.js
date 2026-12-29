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
 end:p=>({r:.05+p.r+Math.max(0,p.q)*.01,f:4+p.q,k:0,d:'pj1',h:p.q>=3?'Un vrai succès':'Numéro 1 des ventes, rayon « divers »',x:p.q>=3?'Des gens l’ont lu. Exprès. Une prof l’a mis au programme, puis elle s’est excusée.':'Il cale déjà des tables dans toute la France. Mais il s’est vendu.'})},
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
 end:p=>({r:0,f:0,k:0,d:'pj2',h:'Le restaurant a fermé',x:'Il était condamné depuis le début, comme tous les restaurants d’influenceurs. Mais tu sais maintenant <b>lire un devis</b> : ta prochaine boîte te coûtera <b>25 % de moins</b>.'})},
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
 end:p=>({r:.2+p.r+Math.max(0,p.q)*.02,f:5+p.q,k:0,d:'pj3',h:'Ta marque est en rayon',x:'Entre les éponges et les piles, à hauteur de genou. C’est la meilleure place : celle des enfants.'})},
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
 end:p=>({r:.35+p.r+Math.max(0,p.q)*.02,f:8,k:3,d:'pj4',h:'Champion !',x:'Capitaine Clavier t’a tendu la coupe, puis il l’a reprise, puis il te l’a vraiment donnée. Ton empire est complet : un livre, une marque, une équipe… et un restaurant fermé.'})}];
/* objets gagnés pour ta déco */
DECO.unshift(['pj1','table','enzo','Ton livre','<rect x="6" y="4" width="46" height="52" rx="3" fill="#c4242f"/><path d="M12 4v52" stroke="#0003" stroke-width="4"/><circle cx="32" cy="24" r="10" fill="#ffd23e"/><path d="M20 42h24M24 49h16" stroke="#fff" stroke-width="3"/>'],
['pj2','mur','enzo','Néon « FERMÉ »','<rect y="20" width="80" height="38" rx="8" fill="#17181b"/><rect x="4" y="24" width="72" height="30" rx="5" fill="none" stroke="#ff4f6d" stroke-width="3"/><text x="40" y="46" font-size="18" font-weight="900" text-anchor="middle" fill="#ff8fa3">FERMÉ</text>'],
['pj3','table','enzo','Ton produit','<path d="M16 14h28v38c0 4-28 4-28 0z" fill="#2fbf71"/><rect x="20" y="4" width="20" height="11" rx="2" fill="#17181b"/><rect x="16" y="24" width="28" height="16" fill="#fff"/><path d="M22 32h16" stroke="#2fbf71" stroke-width="4"/>'],
['pj4','table','enzo','Coupe d’e-sport','<path d="M14 6h36v14c0 12-8 18-18 18s-18-6-18-18z" fill="#ffd23e"/><path d="M14 10H5c0 10 4 14 11 15M50 10h9c0 10-4 14-11 15" fill="none" stroke="#ffd23e" stroke-width="4"/><path d="M28 38h8v9h10v8H18v-8h10z" fill="#d99a00"/>']);
for(const d of DECO.slice(0,4))DK[d[0]]=d;
/* les matchs contre Capitaine Clavier : l'indice annonce leur tactique, chaque tactique en bat une */
const TAC=[['Attaquer d’entrée','Vous foncez en hurlant.'],['Défendre et attendre','Vous vous cachez derrière une chaise.'],['Ruser','Vous faites semblant d’avoir perdu la connexion.']];
/* indices : 0 = ils foncent (il faut défendre), 1 = ils attendent (il faut ruser), 2 = ils rusent (il faut attaquer) */
const CLU=[['Ils ont bu quatorze cafés. Chacun.','Leur capitaine a cassé deux souris à l’échauffement.','On les entend crier depuis le parking.'],['Ils ont apporté des coussins et un thermos.','Leur capitaine tricote.','Ils ont demandé si le match pouvait durer longtemps.'],['Ils sourient. Tous. En même temps.','L’un d’eux porte une fausse moustache.','Ils disent partout qu’ils sont « nuls, vraiment nuls ».']];
const BATS=[1,2,0];
const pjc=()=>PJ[S.pj.i],pjs=()=>S.pj.s<0?null:pjc()?.st[S.pj.s];
const pjOpen=()=>!!pjc()&&S.peak>=pjc().at&&(pjc().k!=='marque'||!!S.pr.wb);
const pjCost=()=>Math.round(pjs().p*S.pj.c*(pjc().k==='marque'&&S.pr.lec?.75:1)/50)*50;
const pjN=()=>Math.max(0,Math.min(pjs().n,Math.floor(pjs().f()-S.pj.n0)));
const bizV=()=>Object.values(S.biz).reduce((a,x)=>a+x,0);
function pjInit(){const x=pjs(),p=S.pj;if(!x)return;if(x.j)p.n0=x.f();if(x.w)p.e=now()+x.w*p.w*1e3;if(x.m)Object.assign(p,{win:0,los:0,h:Math.random()*3|0,hi:Math.random()*3|0})}
function pjNext(t){S.pj.s++;S.pj.l=t||'';pjInit();if(R.app==='pj')show('pj')}
/* effets d'un choix, en étiquettes */
function pjChips(e){const r=[];const a=(v,n,s)=>v&&r.push([v>0?'pos':'neg',n+' '+(v>0?'+':'−').repeat(s)]);a(e.r,'Revenus',e.r>.07?3:e.r>.03?2:1);a(e.f,'Abonnés',e.f>=4?3:e.f>=2?2:1);if(e.k){const k=kGain(e.k);a(k,'Karma',step3(Math.abs(k),3,7))}a(e.q,'Qualité',Math.min(3,Math.abs(e.q)));
 if(e.c)r.push(e.c>1?['neg','plus cher']:['pos','moins cher']);if(e.w)r.push(e.w>1?['neg','plus long']:['pos','plus rapide']);if(e.x)r.push(['neg','Argent − −']);if(e.d)r.push(['neg','laisse une casserole']);
 if(e.z===1&&(S.deal.am||S.deal.cb))r.push(['neg','perd ton contrat '+(S.deal.am?'Amen':'Cardiac')]);if(e.z===2&&S.code)r.push(EXT.V);return tchips(r.length?r:[['','sans conséquence']])}
function pjEnd(){evt(pjc().k);const P=pjc(),p=S.pj,e=P.end(p),f=fans()*e.f/100;if(e.r)S.biz[P.k]=Math.min(1,e.r);if(P.k==='resto')S.pr.lec=1;if(f>0)spread(f);if(e.k)karma(e.k,P.n);if(!S.own.includes(e.d)){S.own.push(e.d);place(e.d)}chime();
 S.pj={i:p.i+1,s:-1,a:[],q:0,r:0,c:1,w:1,n0:0,e:0,l:''};show('pj');sheet(`<div class="conf">${mk(28,i=>`<i style="left:${i*3.6}%;background:${pick(['#ffd23e','#c8f04b','#e8553d'])};animation-delay:${rnd(0,.9).toFixed(2)}s"></i>`)}</div><h2>${e.h}</h2><p>${e.x}</p><div>${e.r?`<div class="stat"><span>Revenus, pour toujours</span><b>+${Math.round(S.biz[P.k]*100)} %</b></div>`:''}${f>0?`<div class="stat"><span>Abonnés</span><b>+${fmt(f)}</b></div>`:''}<div class="stat"><span>Dans ta déco</span><b>${DK[e.d][3]}</b></div></div><button class="btn big" data-a="shut">${P.k==='resto'?'Plus jamais':'Au projet suivant'}</button>`);save()}
function pjTick(n){const p=S.pj,P=pjc();if(!P||!on('pj'))return;
 if(p.s<0){if(pjOpen()&&!S.seen['p'+p.i]){S.seen['p'+p.i]=1;if(p.i)notify('pj','Nouveau projet : '+P.n,P.s);if(R.app==='pj')show('pj')}return}
 const x=pjs();if(x.j&&x.f()-p.n0>=x.n){notify('pj',P.n,'Étape terminée. La suite t’attend.');pjNext()}else if(x.w&&n>=p.e){notify('pj',P.n,'C’est prêt. La suite t’attend.');pjNext()}}
const pjAct=()=>{if(!on('pj')||!pjc())return 0;if(S.pj.s<0)return pjOpen()?1:0;const x=pjs();return x.o||x.m||x.fin||x.p&&S.cash>=pjCost()?1:0};
const pjCard=()=>{const P=pjc(),p=S.pj,x=pjs(),n=P.st.length;
 if(p.s<0)return pjOpen()?`<p>${P.s}</p>${tchips([['','coûte environ '+eur(P.st.find(x=>x.p).p)],P.k==='resto'?['','rapporte… on verra']:['pos','revenus à vie']])}<button class="btn big" data-a="pjstart">Se lancer</button>`:(()=>{const ok=S.peak>=P.at;return`<p>${P.s}</p><p class="pjq" style="margin-top:12px">${ok?'Encore une étape avant de commencer':'Débloqué à '+fmt(P.at)+' abonnés'}</p><div class="pjb"><i data-w="pjo"></i><span data-t="pjo"></span></div>${P.k==='marque'?`<p class="pjl">${S.pr.wb?'✓':'○'} Un message de Docteur W, dans Ghosted${ok&&!S.pr.wb?' : il arrive bientôt':''}</p>`:''}<p class="pjl">${ok?'':'Gagne des abonnés sur Goldfish et SkipAd pour avancer.'}</p>`})();
 const t=typeof x.t==='function'?x.t(p):x.t;
 return`<div class="pjs" aria-label="Étape ${p.s+1} sur ${n}">${mk(n,i=>`<i class="${i<p.s?'on':i===p.s?'cur':''}"></i>`)}</div>${p.l?`<p class="pjr">${p.l}</p>`:''}${
 x.o?`<p class="pjq">${t}</p>${x.o.map((o,i)=>`<button class="pjo" data-a="pjpick:${i}"><b>${o[0]}</b>${pjChips(o[1])}</button>`).join('')}`:
 x.p?`<p class="pjq">${t}</p><button class="btn big buy" data-a="pjpay" data-can="pjpay"><i data-w="buy:pjpay"></i><span>Payer ${eur(pjCost())}</span><small data-t="wait:pjpay"></small></button>`:
 x.j?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjn"></i><span data-t="pjn"></span></div><button class="btn big" data-a="open:${x.j}">Ouvrir ${PN[x.j]}</button>`:
 x.w?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjw"></i><span data-t="pjw"></span></div><p class="pjl">Tu peux faire autre chose en attendant.</p>`:
 x.m?`<div class="pjm"><span>Ton équipe</span><b>${p.win} – ${p.los}</b><span>Capitaine Clavier</span></div><p class="pjq">Premier à 2 victoires. Un espion te glisse : « ${CLU[p.h][p.hi]} » Ta tactique ?</p>${TAC.map((q,i)=>`<button class="pjo" data-a="pjtac:${i}"><b>${q[0]}</b></button>`).join('')}<p class="pjl">Attaquer bat les rusés. Défendre bat ceux qui foncent. Ruser bat ceux qui attendent.</p>`:
 `<button class="btn big" data-a="pjfin">Voir le bilan</button>`}`};
const PN={sa:'SkipAd',en:'Envy',ba:'Basement'};
/* Docteur W présente son agent */
PS('dwB',16,['Ascolta, {n}. J’ai appris pour le restaurant. On est tous passés par là. J’ai un agent, un vrai, qui peut mettre ton nom sur un produit. Je te le présente ?'],
 [['Oui, tout de suite',0,2,0,'L’agent est arrivé avec trois échantillons et un contrat de 80 pages.'],['Oui, mais tu manges avec nous',0,4,12,'Il a cuisiné. L’agent a signé la nappe par erreur.'],['Oui, si je garde le contrôle',0,0,0,'L’agent a hoché la tête. Il hoche toujours la tête.',undefined,'P']],
 [['Présente-le-moi !','Bravissimo. Il est déjà en bas. Il attend depuis mardi.'],['D’accord, mais tu fais les pâtes','Ma certo ! Al dente ou rien.'],['D’accord, mais c’est moi qui décide','Tu décides. Lui, il facture. C’est l’équilibre.']],()=>{S.pr.wb=1;if(R.app==='pj')show('pj')});
STORY.dwB=[4,()=>S.pj.i===2&&S.peak>=PJ[2].at&&!S.pr.wb,1];
