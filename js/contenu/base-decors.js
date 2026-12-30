/* ========== LA BASE DES DÉCORS ==========
   Un seul endroit pour savoir où une photo peut être prise. Un lieu :
     n         son nom
     cat       ses catégories ; elles se recoupent (la montagne est de la nature ET du voyage)
     quand     est-il possible en ce moment ? Le seul logement possible est celui où tu habites
     poids     plus c'est grand, plus il sort souvent ; un événement en cours pousse son lieu sans l'imposer
     variantes le même endroit vu autrement : angle, zoom, côté, lumière, petits objets. La n° 0 est la vue de base
   Pour choisir un lieu : tireLieu(). Pour tout vérifier : lieuxListe() et ficheLieu(lieu, variante).
   Un selfie s'écrit « S:lieu:tête:invités:penché:variante » ; sans variante, c'est la vue de base. */

/* ---------- les lumières et les petits objets, dans une case de 600 × 600 ---------- */
const LUMD={
 matin:'<rect width="600" height="600" fill="#fff0b8" opacity=".24"/>',
 soir:'<rect width="600" height="600" fill="#ff7a3d" opacity=".24"/>',
 nuit:'<rect width="600" height="600" fill="#10124a" opacity=".45"/>'};
const OBJ=(()=>{const T='stroke="#111" stroke-width="5"',c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${T}/>`,p=(d,f)=>`<path d="${d}" fill="${f}" ${T}/>`,r=(x,y,w,h,f,q=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${T}/>`,n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');return{
 parasol:()=>p('M500 150l-26 330 12 2L512 152z','#fff')+p('M380 190C400 60 600 50 640 200Q510 150 380 190z','#e8553d')+p('M460 168C468 104 540 90 560 166Q508 154 460 168z','#fff'),
 ballon:()=>c(74,470,52,'#fff')+p('M74 418c-30 30-30 74 0 104 30-30 30-74 0-104z','#e6002d'),
 voilier:()=>p('M90 288h130l-24 34h-86z','#fff')+p('M150 150v130h-62z','#ffb02e')+p('M160 170v110h48z','#e8553d'),
 neige:()=>n(26,i=>`<circle cx="${(i*137)%600}" cy="${(i*83)%430}" r="${5+i%3*3}" fill="#fff"/>`),
 oiseaux:()=>n(4,i=>`<path d="M${70+i*130} ${70+i%2*44}q18-22 34 0 16-22 34 0" fill="none" stroke="#17181b" stroke-width="6"/>`),
 lune:()=>c(500,92,48,'#fff3c4')+'<circle cx="484" cy="80" r="9" fill="#e6d69a"/><circle cx="516" cy="108" r="12" fill="#e6d69a"/>',
 guirlande:()=>'<path d="M-10 40Q150 130 300 60T610 50" fill="none" stroke="#111" stroke-width="6"/>'+n(9,i=>c(30+i*68,[66,88,92,78,70,78,92,88,68][i],14,['#ffd23e','#ff5470','#5fd0e8'][i%3])),
 ballons:()=>n(3,i=>`<path d="M${62+i*52} ${120+i%2*44}Q${80+i*20} 260 96 380" fill="none" stroke="#111" stroke-width="4"/>`+c(62+i*52,100+i%2*44,38,['#ff5470','#ffd23e','#5fb4ff'][i])),
 plante:()=>p('M44 600l-14-120h110l-14 120z','#c96a3d')+n(5,i=>p(`M85 484Q${10+i*36} ${400-i%2*50} ${-10+i*48} ${330+Math.abs(i-2)*34}Q${70+i*10} ${390} 85 484z`,'#3f9142')),
 cartons:()=>r(-10,470,130,140,'#d9a35a')+r(20,370,96,100,'#e4b878')+'<path d="M55 470v140M68 370v100" stroke="#b98a55" stroke-width="12"/>',
 gobelet:()=>p('M40 460h90l-14 150H54z','#fff')+r(32,440,106,24,'#8a5a34',8)+'<path d="M46 510h78l-4 44H50z" fill="#d92c57"/>',
 caddie:()=>p('M-20 440h170l-22 100H6z','#c9ccd2')+'<path d="M10 440l12 100M50 440l6 100M90 440l-2 100M-14 474h156M-8 508h142" stroke="#111" stroke-width="4"/>'+c(30,574,15,'#33363d')+c(104,574,15,'#33363d'),
 confettis:()=>n(30,i=>`<rect x="${(i*149)%600}" y="${(i*71)%420}" width="13" height="20" rx="2" transform="rotate(${i*41} ${(i*149)%600} ${(i*71)%420})" fill="${['#ffd23e','#ff5470','#5fd0e8','#7ddf8a'][i%4]}"/>`),
 pluie:()=>`<path d="${n(26,i=>`M${(i*97)%620} ${(i*61)%420}l-14 44`)}" stroke="#dff1ff" stroke-width="5" opacity=".75"/>`,
 serviette:()=>p('M470 380h100v150q-50 26-100 0z','#fff')+'<path d="M472 420h96M472 494h96" stroke="#2f6fe0" stroke-width="10"/>',
 des:()=>'<path d="M300 78v66" stroke="#111" stroke-width="5"/>'+r(264,140,50,50,'#ff5470',8)+r(306,160,50,50,'#ff8fb0',8)+'<circle cx="289" cy="165" r="6" fill="#fff"/><circle cx="322" cy="176" r="5" fill="#fff"/><circle cx="342" cy="196" r="5" fill="#fff"/>',
 dejeuner:()=>r(-20,476,190,26,'#8a5a34',10)+p('M20 420h70q0 54-35 54t-35-54z','#fff')+c(126,450,26,'#e39a45')}})();

/* ---------- comment on regarde un lieu ---------- */
/* z : zoom autour du point p · m : l'image du fond passe de l'autre côté · l : lumière · o : objets ajoutés · cadre : le morceau de pièce qu'on voit */
const VUE_BASE='350 0 900 900';
const vPiece=(objA,objB)=>[
 {n:'Vue de base'},
 {n:'Coin gauche, de près',cadre:'60 90 720 720',l:'matin'},
 {n:'Coin droit, le soir',cadre:'820 90 720 720',l:'soir',...(objA?{o:[objA]}:{})},
 {n:'De l’autre côté',m:1,cadre:'250 0 900 900',...(objB?{o:[objB]}:{})},
 {n:'Très près, la nuit',cadre:'480 130 640 640',l:'nuit'}];
const vFond=(...l)=>[{n:'Vue de base'},...l];

/* ---------- ce qui est en cours, et ce qui a déjà eu lieu ---------- */
const lieuActuel=()=>'h'+S.home;
/* les événements du moment : le projet, la quête, puis la dernière chose vécue (40 minutes) */
const evEnCours=()=>{const l=[];if(S.pj.s>=0&&PJ[S.pj.i])l.push(PJ[S.pj.i].k);if(S.q)l.push(S.q.k);if(S.evm&&now()-S.evm.t<24e5)l.push(S.evm.k);return l.filter(k=>SETS[k])};
const evVecu=k=>S.qd[k]!=null||k==='livre'&&S.pj.i>=1||k==='resto'&&S.pj.i>=2||k==='marque'&&S.pj.i>=3||k==='esport'&&S.pj.i>=4||k==='gra'&&S.enz.st>=6;

const LIEUX={
 plage:{n:'La plage',cat:['nature','voyage','eau'],variantes:vFond({n:'Sous le parasol',o:['parasol']},{n:'Coucher de soleil',m:1,l:'soir',o:['voilier']},{n:'Les pieds dans le sable',z:1.45,p:[180,430],o:['ballon']})},
 montagne:{n:'La montagne',cat:['nature','voyage','sport'],variantes:vFond({n:'Sous la neige',o:['neige']},{n:'Près du sommet',z:1.6,p:[380,140],o:['oiseaux']},{n:'Fin de journée',m:1,l:'soir'})},
 nuit:{n:'La ville, la nuit',cat:['ville','sortie'],variantes:vFond({n:'Pleine lune',m:1,o:['lune']},{n:'Au pied des immeubles',z:1.5,p:[420,520]},{n:'Sous la pluie',o:['pluie']})},
 toit:{n:'Un toit',cat:['ville','sortie'],variantes:vFond({n:'Fête sur le toit',o:['guirlande']},{n:'La nuit',l:'nuit',m:1,o:['lune']},{n:'Penché vers la ville',z:1.4,p:[140,420],o:['oiseaux']})},
 salle:{n:'La salle de sport',cat:['sport','ville'],variantes:vFond({n:'Devant la vitre',z:1.45,p:[120,240]},{n:'Après la séance',m:1,o:['serviette']},{n:'Tôt le matin',l:'matin',z:1.2,p:[480,420]})},
 avion:{n:'L’avion',cat:['voyage','transport'],variantes:vFond({n:'Côté hublot',z:1.55,p:[80,220]},{n:'Vol de nuit',l:'nuit',m:1},{n:'Le café du vol',o:['gobelet']})},
 courses:{n:'Les courses',cat:['ville','quotidien'],variantes:vFond({n:'Avec le caddie',o:['caddie']},{n:'Au bout du rayon',z:1.5,p:[470,330]},{n:'Avant la fermeture',m:1,l:'nuit'})},
 concert:{n:'Un concert',cat:['sortie','ville'],variantes:vFond({n:'Pluie de confettis',o:['confettis']},{n:'Au premier rang',z:1.5,p:[300,200]},{n:'Côté scène',m:1,z:1.25,p:[80,200]})},
 voiture:{n:'La voiture',cat:['transport','voyage','quotidien'],variantes:vFond({n:'Côté passager',m:1,o:['des']},{n:'Sur la route du retour',l:'soir'},{n:'Sous la pluie',z:1.25,p:[420,260],o:['pluie']})},
 lit:{n:'Le lit',cat:['maison','quotidien'],variantes:vFond({n:'Petit déjeuner',l:'matin',o:['dejeuner']},{n:'Réveil en pleine nuit',l:'nuit',m:1},{n:'Le nez dans l’oreiller',z:1.5,p:[430,260]})}};
for(const k in LIEUX)Object.assign(LIEUX[k],{moment:'À tout moment',quand:()=>true,poids:()=>1});
/* les logements : seulement celui où tu habites aujourd'hui */
HOME.forEach((h,i)=>{LIEUX['h'+i]={n:h[0],cat:['maison','quotidien'],moment:'Tant que tu habites ici',quand:()=>S.home===i,poids:()=>4,variantes:vPiece(['cartons','plante','guirlande','plante','ballons','plante'][i],['guirlande','cartons','plante','ballons','plante','guirlande'][i])}});
/* les lieux d'événement : pendant qu'il a lieu, ou en souvenir */
const LEV={zev:['Le Grand Direct',['studio','sortie']],foo:['Le stade',['sport','sortie']],pix:['La fresque de pixels',['studio']],tub:['Le studio du tube',['studio','sortie']],mam:['La fête de Mamie',['maison','famille','sortie']],gra:['Le gratin du dimanche',['maison','famille']],cha:['Le hall de l’immeuble',['ville','quotidien']],clb:['Le club des petits',['studio','amis']],mai:['La maison des créateurs',['maison','amis']],livre:['La librairie',['ville','travail']],resto:['Ton restaurant',['ville','travail','sortie']],marque:['Ta marque en rayon',['ville','travail','quotidien']],esport:['La scène d’e-sport',['studio','travail','sortie']],tro:['Le Grand Prix',['sport','transport','sortie']],rac:['La course au n° 1',['studio']],cin:['L’avant-première',['sortie','ville']],co0:['La soirée Mega Box',['sortie','travail']],co1:['La soirée Funtime',['sortie','travail']],co2:['La soirée Superbro',['sortie','travail']]};
for(const k in SETS){const[n,cat]=LEV[k]||[k,['sortie']];LIEUX['e'+k]={n,cat,ev:k,moment:'Pendant l’événement, puis en souvenir',quand:()=>evVecu(k)||evEnCours().includes(k),poids:()=>evEnCours().includes(k)?7:1,variantes:vPiece()}}

/* ---------- s'en servir ---------- */
const lieuxPossibles=()=>Object.keys(LIEUX).filter(k=>LIEUX[k].quand());
/* un lieu au hasard selon son poids, et une de ses vues. Les derniers lieux vus passent leur tour ; `cat` réserve le tirage à une catégorie */
function tireLieu({hors=[],cat}={}){let L=lieuxPossibles().filter(k=>!cat||LIEUX[k].cat.includes(cat));if(!L.length)L=[lieuActuel()];const l=L.filter(k=>!hors.includes(k));if(l.length)L=l;
 let u=Math.random()*L.reduce((a,k)=>a+LIEUX[k].poids(),0);const k=L.find(k=>(u-=LIEUX[k].poids())<0)||L.at(-1);return{k,v:Math.random()*LIEUX[k].variantes.length|0}}
/* le dessin du fond, sans personne. ev : pour un événement, on garde ton produit, le camp de la course… */
function lieuFond(k,v=0){const L=LIEUX[k],q=L.variantes[v]||L.variantes[0],brut=SFD[k]?SFD[k]():(s=>s.replace(/^<svg([^>]*)>/,(_,a)=>`<svg x="0" y="0" width="600" height="600"${a.replace(/ style="[^"]*"/,'')}>`))(L.ev?ART.scene(L.ev,clr(),{arg:argDe(L.ev,{}),fmt:'sa',cadre:q.cadre||VUE_BASE}):ART.lieu(+k.slice(1),clr(),{fmt:'sa',cadre:q.cadre||VUE_BASE,minou:+k.slice(1)===S.home&&S.cat?CHATS[S.cat-1]:0}));
 const z=q.z||1,[x,y]=q.p||[300,300],bord=a=>Math.max(600-600*z,Math.min(0,300-a*z)),t=[q.m?'translate(600 0) scale(-1 1)':'',z>1?`translate(${bord(x)} ${bord(y)}) scale(${z})`:''].join(' ').trim();
 return(t?`<g transform="${t}">${brut}</g>`:brut)+(q.l?LUMD[q.l]:'')+(q.o||[]).map(o=>OBJ[o]()).join('')}
/* pour la page de vérification : tout ce qu'on sait d'une vue, et l'image avec toi dedans */
function ficheLieu(k,v=0,tete=6,qui=''){const L=LIEUX[k];if(!L?.variantes[v])return null;const code=['S',k,tete,qui,1,v].join(':');return{k,v,n:L.n,cat:L.cat,variante:L.variantes[v].n,moment:L.moment,possible:!!L.quand(),poids:L.poids(),code,texte:sfCap(code),image:()=>sfDessin(code)}}
const lieuxListe=()=>Object.keys(LIEUX).flatMap(k=>LIEUX[k].variantes.map((_,v)=>[k,v]));
