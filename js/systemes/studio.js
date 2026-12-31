/* ========== LE STUDIO : ce que veulent tes employés ========== */
const OFF={
 desk:{n:'Tables',f:1,t:['Une porte sur deux cartons','Tables pliantes','Vrais bureaux','Tables assis-debout','Tables qui se lèvent toutes seules','Bureaux qui massent']},
 sofa:{n:'Canapés',f:.8,t:['Le sol','Poufs percés','Canapé d’occasion','Canapé neuf','Canapé d’angle géant','Canapé testé par Frérot Tranquille']},
 scr:{n:'Écrans',f:1.2,t:['Un écran pour trois','Écrans de récup','Écrans corrects','Doubles écrans','Écrans incurvés','Mur d’écrans']},
 lap:{n:'Ordinateurs portables',f:1.5,t:['Leur PC de 2009','Portables reconditionnés','Portables corrects','Portables fins','Portables surpuissants','Portables qui travaillent seuls']},
 tel:{n:'Téléphones',f:1.1,t:['Un fixe pour tous','Téléphones à clapet','Kaboom d’occasion','Smug 16 de fonction','Smug 17 Pro','Smug 17 Ultra pour tous']},
 caf:{n:'Café',f:.6,t:['Du café froid','Une cafetière','Machine à dosettes','Machine à grains','Un barista','Un barista qui retient les prénoms']}};
const OK_=Object.keys(OFF),OFP=[1500,18e3,22e4,3e6,4e7],OFS=[40,70,100,140,200];
const offP=k=>Math.ceil(Math.max(OFP[S.off[k]]*OFF[k].f,cashR()*OFS[S.off[k]]*OFF[k].f));
/* le groupe secret de l'équipe n'arrive qu'une fois le restaurant ouvert (ou déjà passé) */
const stuPret=()=>S.pj.i>=2||rsOuvre(),stuOn=()=>stuPret()&&stuW().length>=2;
/* noms affichés dans le groupe, et leur tête */
const STN={cousin:'Enzo',stage:'Le stagiaire',monteur:'Le monteur',photo:'Camille',casting:'Le casting',mini:'La miniaturiste',modo:'Le modo',cm:'Le community manager',agent:'Agent Genhar',ferme:'Le gars des 400 téléphones',algo:'Numéro 7'};
const stuW=()=>Object.keys(STN).filter(k=>S.staff[k]>0);
const STK=Object.fromEntries(Object.entries(STN).map(x=>[x[1],x[0]]));
GRP.stu={id:'g-stu',n:'Le studio (sans le chef)',get m(){return stuW().map(k=>STN[k])}};
QM('stu','Le studio (sans le chef)','#117a46',['·'],[['·',0,0,0,''],['·',0,0,0,''],['·',0,0,0,'']],[['',''],['',''],['','']],undefined,{w:1});
/* A, B et C deviennent trois employés tirés au sort */
function stu(l){const w=shuffle(stuW()).map(k=>STN[k]),m={A:w[0],B:w[1]||w[0],C:w[2]||w[0],S:'Groupe',L:'Lien'};push({k:'stu',x:0,c:now(),tx:l.map(z=>`<b>${m[z[0]]} :</b> ${z.slice(2)}`).join('<br>'),o:[[0,0],[1,0],[2,0]]});save()}
/* une envie = l'objet, et le niveau qu'ils attendent */
const WISH={
 desk:[['A:ma table s’est effondrée','B:c’était un carton','A:un carton qui m’aimait','C:on peut avoir des vraies tables ? même pliantes ?','A:demandez pas au chef, il va dire « bientôt »'],
  ['B:la table s’est repliée','A:sur ?','B:sur moi','C:il nous faut de VRAIS bureaux. avec des tiroirs.','A:un tiroir rien qu’à moi… j’y mettrais mes problèmes'],
  ['C:j’ai mal au dos','A:tu as 24 ans','C:justement','B:faut des tables ASSIS-DEBOUT. on veut grave des tables assis-debout.','A:debout le matin, assis à 9 h 04'],
  ['A:qui a encore baissé la table pendant que je tapais','B:la manivelle a tourné toute seule','C:il existe des tables qui se lèvent TOUTES SEULES','A:le rêve. tu arrives, elle te dit bonjour.'],
  ['B:ma table se lève mais elle me juge','A:chez le concurrent leurs bureaux MASSENT','C:ils massent ?','A:ils massent.','B:…on est des animaux, ici']],
 sofa:[['A:je mange par terre depuis lundi','B:moi j’ai trouvé un angle confortable. c’est le radiateur.','C:juste un pouf. un POUF. on demande pas la lune.'],
  ['B:le pouf s’est vidé','C:y a des billes jusque dans le micro','A:un canapé. même d’occasion. même moche.','B:SURTOUT moche. il aura vécu.'],
  ['A:le canapé d’occasion sent quelqu’un','B:on sait qui ?','A:non. mais il s’appelait Bernard.','C:faudrait un canapé NEUF, là'],
  ['C:à quatre sur le canapé, quelqu’un finit sur l’accoudoir','A:c’est toujours moi','B:un canapé d’ANGLE. géant. on pourrait y vivre.','C:on y vit déjà'],
  ['A:Frérot Tranquille a noté des canapés sur sa chaîne','B:il a mis combien au nôtre ?','A:il a soupiré.','C:je veux celui qu’il a TESTÉ. il s’est endormi pendant le test.']],
 scr:[['B:c’est à moi l’écran, il est 14 h','A:tu avais dit 14 h 10','C:un écran pour trois, on devient fous. n’importe quel écran. même un vieux.'],
  ['A:mon écran est vert','B:genre réglage vert ?','A:genre il est VERT','C:on pourrait avoir des écrans corrects ? avec toutes les couleurs ?'],
  ['C:je monte la vidéo à gauche et je lis les commentaires… nulle part','A:il te faut DEUX écrans','C:deux écrans. (je pleure)','B:deux chacun, hein. pas deux pour nous.'],
  ['B:j’ai tourné mes écrans en arc de cercle','A:avec quoi ?','B:de l’adhésif et de l’espoir','C:ça existe, des écrans INCURVÉS'],
  ['A:imaginez un MUR d’écrans','B:pour quoi faire ?','A:…pour l’avoir','C:ok moi aussi j’en ai besoin']],
 lap:[['C:mon PC a mis 40 minutes à s’allumer','A:moi il fait un bruit d’avion','B:moi il a décollé','C:des portables. même reconditionnés. on pourrait bosser de chez nous.'],
  ['A:mon portable reconditionné a encore les photos de vacances de quelqu’un','B:il est allé où ?','A:Royan','C:bref, il nous faut des portables corrects pour le TÉLÉTRAVAIL'],
  ['B:j’ai porté mon ordi jusqu’au métro. je suis chez le kiné.','C:il existe des portables FINS maintenant','B:fins comment ?','C:fins comme la patience du chef'],
  ['A:j’ai lancé un rendu mardi','B:on est vendredi','A:il est à 12 %','C:faut des portables SURPUISSANTS, là, c’est plus possible'],
  ['C:mon cousin a un ordi qui travaille TOUT SEUL','B:et lui il fait quoi ?','C:il le regarde. il est très fier.','A:je veux ce cousin. enfin cet ordi.']],
 tel:[['A:TÉLÉPHONE !','B:c’est pour qui ?','A:je sais pas, le fil est pas assez long','C:chacun son téléphone, ce serait bien. même à clapet.'],
  ['B:j’ai claqué mon clapet trop fort','C:et ?','B:j’ai deux téléphones, maintenant','A:des smartphones, non ? même d’occasion ?'],
  ['C:mon Kaboom chauffe','A:chaud comment ?','C:j’ai fait un croque-monsieur','B:faut des Smug de FONCTION. avec un étui. et un pare-feu.'],
  ['A:mon téléphone est « correct »','B:le chef a un 17 Pro lui','C:on filme SES vidéos avec NOS téléphones','A:un 17 Pro chacun et j’en parle plus'],
  ['B:neuf objectifs. le téléphone du chef a NEUF objectifs.','A:et nous ?','B:on a des objectifs trimestriels','C:je veux l’ULTRA. pour tous.']],
 caf:[['A:le café est froid','B:il est d’hier','C:il est d’avant moi','A:une cafetière. c’est tout ce que je demande à cette vie.'],
  ['C:la cafetière a dit « erreur »','B:elle a pas d’écran','C:elle l’a dit à VOIX HAUTE','A:une machine à dosettes et on n’en parle plus'],
  ['B:il reste plus que des dosettes « noisette »','A:personne n’a jamais acheté noisette','C:elles se reproduisent','A:une machine à GRAINS. du vrai café. on bosserait deux fois plus vite. enfin une fois.'],
  ['A:j’ai mis 11 minutes à faire un café','B:et ?','A:c’était du thé','C:il nous faudrait un BARISTA. un vrai. avec une moustache.'],
  ['C:le barista m’a appelé « Kévin »','B:tu t’appelles pas Kévin ?','C:ça fait un an qu’on bosse ensemble','A:un barista qui RETIENT LES PRÉNOMS. c’est la base.']]};
/* ils râlent si ça traîne, ils fondent quand ça arrive */
const GRUM={desk:['A:toujours pas de table','B:j’écris sur le dos du stagiaire','C:il est très stable'],sofa:['B:mes fesses ont démissionné','A:moi je dors debout','C:comme un cheval. un cheval triste.'],scr:['A:j’ai dessiné un écran au mur','B:il marche mieux que l’ancien','C:il marche toujours mieux'],lap:['C:mon ordi a demandé un arrêt maladie','A:accordé ?','C:il l’a imprimé tout seul'],tel:['B:j’ai répondu à un appel avec une banane','A:c’était qui ?','B:la banque. ils ont trouvé ça clair.'],caf:['A:j’ai mangé le café en poudre','B:à la cuillère ?','A:on n’a pas de cuillère. on avait dit une chose à la fois.']};
const YES={desk:['A:LES GARS','A:Y A DES TABLES','B:JE PLEURE SUR LA MIENNE','C:pas trop, elle est neuve','A:il est pas si nul, le chef'],sofa:['C:LE CANAPÉ EST LÀ','A:personne ne parle','A:on est BIEN','B:qui bosse ?','C:…demain'],scr:['B:JE VOIS LES COULEURS','A:je vois mes erreurs','C:je vois LES TIENNES','B:merci chef (il lira jamais ça)'],lap:['A:je travaille depuis mon lit','B:moi depuis ma baignoire','C:t’es fou','B:elle est vide','A:vive le chef'],tel:['C:ALLÔ ?','A:ALLÔ !','B:on est dans la même pièce','C:ALLÔ C’EST MAGNIFIQUE'],caf:['A:j’ai bu un VRAI café','B:t’as les yeux ouverts, c’est bizarre','C:il a rangé le studio. en quatre minutes.','A:JE VOIS LE TEMPS']};
const NOPE=['A:le chef a acheté : {x}','B:c’est gentil','C:on avait dit : {y}','A:chut. c’est gentil quand même.'];
/* bavardages : une fois chacun, quand l'occasion se présente */
const BAV=[
 ['b1',()=>1,['A:vous pensez que le chef sait qu’on a ce groupe ?','B:non, il lit jamais rien','C:il a mis un pouce hier','B:un pouce à quoi ?','C:…à rien. juste un pouce.']],
 ['b2',()=>S.home>=2,['A:nouveaux locaux !!!','B:y a une FENÊTRE','C:elle donne sur un mur','B:mais c’est une FENÊTRE']],
 ['b3',()=>!!S.cat,['A:le chat a pris ma chaise','B:il a pris mon poste','C:il a signé un contrat avant moi']],
 ['b4',()=>S.dirt.length>=2,['B:vous avez vu ce qu’on dit sur le chef ?','A:on dit rien. on a un loyer.','C:moi j’ai répondu « no comment » à ma mère']],
 ['b5',()=>rF(),['C:il reste 4 000 burgers du restaurant','A:c’est notre prime ?','C:c’est notre prime.']],
 ['b6',()=>!!S.staff.agent,['A:Agent Genhar m’a traité de « clafoutis »','B:c’est affectueux','C:moi il m’a appelé « machin ». j’ai pleuré de joie.']],
 ['b7',()=>S.peak>=1e6,['A:UN MILLION','B:on a une augmentation ?','C:on a un ballon. il est écrit « 1 ».','A:il est très beau, le ballon']],
 ['b8',()=>S.offn>=8,['B:en vrai on est bien, ici','A:dis pas ça, il pourrait lire','C:il lit pas','B:bon alors on est TRÈS bien, ici']],
 ['b9',()=>S.peak>=5e7,['C:ma mère m’a demandé avec qui je bosse','A:t’as dit quoi ?','C:j’ai dit « avec des copains »','B:…','A:j’ai un truc dans l’œil. un clavier.']]];
/* un employé colle un lien : « objet:niveau ». Le toucher ouvre le produit dans Hoarder */
const lienS=k=>'L:'+k+':'+(S.off[k]+1);
const lienH=t=>{const[k,l]=t.split(':');if(!OFF[k]||!OFF[k].t[+l])return'';const ok=S.off[k]>=+l,b=`<span class="glp">${px3(ODR[k](+l))}</span><span><b>${OFF[k].t[+l]}</b><small>${ok?'Livré':'Hoarder · '+eur(offP(k))}</small></span>`;return ok?`<div class="glien">${b}</div>`:`<button class="glien" data-a="voir:${k}">${b}<em>Voir</em></button>`};
const offTot=()=>OK_.reduce((a,k)=>a+S.off[k],0);
function stuTick(n){if(!on('gh')||!stuOn()||S.crisis||R.live||R.anim||S.q&&qs()?.live)return;const w=S.wish;
 if(!S.seen.stu0){S.seen.stu0=1;S.stT=n+7e4;return stu(['S:{0} a créé le groupe'.replace('{0}',STN[stuW()[0]]),'S:{0} a ajouté tout le monde. Même toi, sans faire exprès.'.replace('{0}',STN[stuW()[0]]),'A:ici on peut tout dire, le chef n’est pas là','B:enfin un endroit pour se plaindre','C:je commence : j’ai faim'])}
 if(S.wish&&!eqRattrape())S.wish=null;
 if(n<S.stT)return;
 if(w){if(!w.g&&n>w.at+72e4){w.g=1;S.stT=n+12e4;return stu([...GRUM[w.k],lienS(w.k)])}}
 else if(eqRattrape()){const l=OK_.filter(k=>S.off[k]<5),mn=Math.min(...l.map(k=>S.off[k])),c=l.filter(k=>S.off[k]<=mn+1&&k!==S.wl);if(l.length){const k=pick(c.length?c:l);S.wish={k,at:n,g:0};S.wl=k;S.stT=n+15e4;return stu([...WISH[k][S.off[k]],lienS(k)])}}
 const b=BAV.find(z=>!S.seen['q'+z[0]]&&z[1]());if(b&&n>(S.bvT||0)){S.seen['q'+b[0]]=1;S.bvT=n+42e4;S.stT=n+9e4;return stu(b[2])}
 S.stT=n+3e4}
function offBuy(k){if(!CAN.off(k))return no();S.cash-=offP(k);S.off[k]++;S.offn++;const ok=S.wish?.k===k,y=S.wish&&OFF[S.wish.k].n.toLowerCase();S.offb+=ok?.04:.015;R.bought=k;R.boT=now();chime();notify('ho',OFF[k].t[S.off[k]]+' : livré',ok?'C’est exactement ce qu’ils voulaient ! Équipe +4 %.':'Équipe +1,5 %.'+(y?' Mais ce n’est pas ce qu’ils attendaient.':''));if(ok){karma(2,'Équipe écoutée');S.wish=null;S.stT=now()+24e4;setTimeout(()=>stu(YES[k]),R.fast?0:2500)}else if(y){const x=OFF[k].n.toLowerCase();setTimeout(()=>stu(NOPE.map(z=>z.replace('{x}',x).replace('{y}',y))),R.fast?0:2500)}show('ho')}
/* dessins : chaque niveau ajoute quelque chose */
const OCOL=['#b98a55','#c9ccd2','#8a5a2b','#2fa7c4','#7b4dff','#ffb02e'];
const ODR={
 desk:l=>`<rect x="10" y="${l>2?36:48}" width="80" height="8" rx="3" fill="${OCOL[l]}"/>${l>2?'<path d="M26 44v42M74 44v42" stroke="#5c606b" stroke-width="8"/><path d="M14 88h24M62 88h24" stroke="#17202b" stroke-width="6"/>':l===2?'<path d="M16 56h22v32H16zM62 56h22v32H62z" fill="#6d4a2b"/><path d="M22 66h10M22 78h10M68 66h10M68 78h10" stroke="#ffd23e" stroke-width="3"/>':'<path d="M22 56 76 90M78 56 24 90" stroke="#8b929c" stroke-width="5"/>'}<rect x="36" y="${l>2?14:26}" width="28" height="19" rx="3" fill="#17202b"/><rect x="39" y="${l>2?17:29}" width="22" height="13" fill="#8fd0ef"/>${l>3?'<path d="M50 84V54M42 62l8-9 8 9" stroke="#117a46" stroke-width="5" fill="none"/>':''}${l>4?'<path d="M8 20c6-6 6-10 0-16M92 20c-6-6-6-10 0-16" stroke="#e2475b" stroke-width="4" fill="none"/>':''}`,
 sofa:l=>l===1?'<path d="M14 80c0-50 72-50 72 0 0 12-72 12-72 0z" fill="#e8553d"/><path d="M60 60l10 6-8 6" stroke="#17202b" stroke-width="3" fill="none"/><g fill="#fff"><circle cx="78" cy="84" r="3"/><circle cx="88" cy="88" r="3"/><circle cx="84" cy="78" r="2.500"/></g>':`<path d="M16 34h68v30H16z" fill="${OCOL[l]}"/><path d="M6 50h16v34H6zM78 50h16v34H78z" fill="${OCOL[l]}"/><path d="M20 58h60v24H20z" fill="${l===2?'#a87545':'#fff5'}"/><path d="M50 58v24" stroke="#0003" stroke-width="3"/><path d="M12 84v8M88 84v8" stroke="#17202b" stroke-width="5"/>${l===2?'<path d="M28 40h12v10H28z" fill="#59a05a"/>':''}${l>3?'<rect x="24" y="44" width="16" height="16" rx="3" fill="#ffd23e"/><rect x="60" y="44" width="16" height="16" rx="3" fill="#ff4f9a"/>':''}${l>4?'<text x="66" y="26" font-size="22" font-weight="900" fill="#2b3a67">Zzz</text>':''}`,
 scr:l=>{const m=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#17202b"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" fill="${c}"/>`;return l===5?[0,1,2].flatMap(i=>[0,1,2].map(j=>m(8+i*29,14+j*24,27,22,['#8fd0ef','#ffb02e','#ff4f9a','#59d08a'][(i+j*2)%4]))).join(''):(l>2?m(4,26,44,36,'#8fd0ef')+m(52,26,44,36,'#ffb02e'):m(18,18,64,48,l===1?'#59d08a':'#8fd0ef'))+(l===4?'<path d="M4 22q46 14 92 0" stroke="#7b4dff" stroke-width="4" fill="none"/>':'')+(l===1?'<path d="M60 24l-8 12 8 6-6 12" stroke="#17202b" stroke-width="2" fill="none"/>':'')+'<path d="M50 62v18M32 84h36" stroke="#5c606b" stroke-width="7"/>'},
 lap:l=>`<path d="M22 22h56v40H22z" fill="${OCOL[l]}"/><path d="M27 27h46v30H27z" fill="${l>3?'#17202b':'#8fd0ef'}"/><path d="M${l>2?'10 66h80l-4 6H14z':'8 62h84v14H8z'}" fill="${l>2?'#5c606b':'#8b929c'}"/>${l===1?'<path d="M60 30h9v9h-9z" fill="#ffd23e"/><path d="M30 60l10-6" stroke="#e6002d" stroke-width="4"/>':''}${l>3?'<path d="M52 30l-12 14h9l-3 11 13-15h-9z" fill="#ffd23e"/>':''}${l>4?'<path d="M10 50l12 8M90 50l-12 8" stroke="#f2b48f" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="18" r="3" fill="#59d08a"/>':''}`,
 tel:l=>l===1?'<rect x="30" y="8" width="40" height="38" rx="6" fill="#5c606b"/><rect x="36" y="14" width="28" height="24" fill="#8fd0ef"/><rect x="30" y="50" width="40" height="42" rx="6" fill="#3a3f4a"/><g fill="#fff">'+[0,1,2].flatMap(i=>[0,1,2].map(j=>`<rect x="${37+i*10}" y="${56+j*11}" width="6" height="6" rx="1"/>`)).join('')+'</g>':tel(OCOL[l],30+l*3,58+l*5,[0,0,2,3,5,9][l]),
 caf:l=>l<4?`<path d="M${l===1?'24 20h44v14H24z':'18 14h58v18H18z'}" fill="${OCOL[l]}"/><path d="M${l===1?'26 34h8v44h-8z':'18 32h14v50H18z'}" fill="${OCOL[l]}"/><path d="M16 80h64v10H16z" fill="#17202b"/><path d="M40 52h28v26H40z" fill="${l===1?'#8fd0ef88':'#fff'}"/><path d="M40 62h28v16H40z" fill="#5a3418"/><path d="M68 56c12 0 12 16 0 16" stroke="${l===1?'#8fd0ef':'#fff'}" stroke-width="4" fill="none"/>${l===3?'<path d="M34 2h26v12H34z" fill="#8fd0ef"/><circle cx="42" cy="9" r="3" fill="#5a3418"/><circle cx="51" cy="8" r="3" fill="#5a3418"/>':''}<path d="M48 46c-4-5 4-7 0-12M59 46c-4-5 4-7 0-12" stroke="#c9ccd2" stroke-width="3" fill="none"/>`:`<path d="M20 96c0-34 60-34 60 0z" fill="${l===5?'#117a46':'#8a5a2b'}"/><path d="M38 66h24v30H38z" fill="#fff"/><circle cx="50" cy="40" r="21" fill="#f2b48f"/><path d="M29 38c-2-30 44-30 42 0-10-12-32-12-42 0z" fill="#3a221b"/><path d="M36 50c6-6 10-4 14 0 4-4 8-6 14 0-6 5-10 4-14 1-4 3-8 4-14-1z" fill="#3a221b"/><circle cx="43" cy="41" r="2.500" fill="#17202b"/><circle cx="57" cy="41" r="2.500" fill="#17202b"/>${l===5?'<rect x="42" y="74" width="18" height="10" rx="2" fill="#ffd23e"/><path d="M45 79h12" stroke="#17202b" stroke-width="2"/>':''}`};
const offC=k=>{const l=S.off[k],mx=l>=5,nw=R.bought===k&&now()-R.boT<2500,n=mx?5:l+1;return`<article class="pd" id="o-${k}"><div class="pi ${nw?'neuf':''}">${px3(ODR[k](nw?l:n))}${nw?'<em>Livré !</em>':''}</div><p class="pt">${OFF[k].n}</p><b>${OFF[k].t[n]}</b><span class="pips" aria-label="Niveau ${l} sur 5">${[1,2,3,4,5].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span><p class="pt">${mx?'Il n’existe rien de mieux.':'Ils ont : '+OFF[k].t[l]}</p>${mx?'<span class="pmax">Au maximum</span>':cost('off',k,t('oprice',k))}</article>`};
/* en haut de Hoarder : ce que l'équipe réclame en ce moment. Trop cher ? La demande reste là jusqu'à l'achat */
const demC=()=>{const k=stuOn()&&S.wish?.k;if(!k)return'';const l=S.off[k];return`<h3>Ton équipe demande</h3><article class="pd large dem" id="o-${k}"><div class="pi">${px3(ODR[k](l+1))}</div><div><b>${OFF[k].t[l+1]}</b><p class="pt">Ils ont : ${OFF[k].t[l]}</p><p class="pg">Toute l’équipe +4 %</p>${cost('off',k,t('oprice',k))}<button class="lirg" data-a="stuopen">Lire leur groupe</button></div></article>`};
const offL=()=>{if(!stuOn())return'';const w=S.wish?.k;return`<h3>Pour ton équipe</h3>${eqRattrape()?'':'<p class="note pn">Le matériel d’avant ta pause est toujours là. Ta nouvelle équipe n’a besoin de rien pour l’instant.</p>'}<p class="note pn">Équipe : +${fmt(S.offb*100,1)} % pour l’instant. Un achat ajoute 1,5 %, ou 4 % s’ils l’ont demandé.</p><div class="pgrid">${OK_.filter(k=>k!==w).map(offC).join('')}</div>${w?'':'<button class="lirg" data-a="stuopen">Lire leur groupe</button>'}`};
