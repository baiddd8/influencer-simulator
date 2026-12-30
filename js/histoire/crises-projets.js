/* ========== LES CRISES DES PROJETS, ET LES CARTES EN BAS DE BANKRUPT ==========
   Le restaurant garde ses crises à lui, très dures (resto.js). Ici, celles du livre, de la marque et de l'équipe d'e-sport :
   rares, abordables, jamais mortelles. Si on ne paie pas à temps, le projet rapporte deux fois moins pendant 10 minutes.
   Une seule crise de projet à la fois, restaurant compris.
   S.cri : nx = secondes avant la prochaine · cr = la crise en cours { p projet, k laquelle, r secondes restantes, c prix } · pen = secondes au ralenti par projet */
const CRI_T=300,CRI_PEN=600,CRI_MIN=[1,3];                 /* temps pour payer, durée du ralenti, prix en minutes de revenus */
const criEn=()=>S.resto?.cr||S.cri.cr;
/* [titre, ce qui se passe, le bouton pour payer] */
const CRI={
 livre:[
  ['Une faute en couverture','Ton nom s’écrit avec un seul « n ». Le livre n’est pas d’accord.','Tout réimprimer'],
  ['Un lecteur a fini le livre','Il veut parler au responsable. C’est toi, le responsable.','Lui offrir le tome 2'],
  ['La page 112 est une facture','Celle de l’imprimeur. Non payée. 40 000 lecteurs sont au courant.','Payer la page 112'],
  ['Une bibliothèque l’a rendu','Avec un mot : « Il fait peur aux autres livres. »','L’envoyer en thérapie'],
  ['Le chapitre 7 a disparu','Personne ne l’avait remarqué. Même toi.','Écrire le chapitre 7'],
  ['Un cinéaste veut l’adapter','Le film dure 11 heures. Tu es joué par une chaise.','Racheter les droits']],
 marque:[
  ['Un bouchon s’est ouvert tout seul','Dans un avion. Pendant le film. Tout le monde sent la pêche.','Rembourser le vol 214'],
  ['L’usine a mis l’étiquette à l’envers','Ton produit est maintenant suédois.','Recoller les étiquettes'],
  ['Presse-Agrume sort le même','En mieux. Et il a dit bonjour.','Lancer une édition limitée'],
  ['Un camion s’est perdu','Il livre un village qui n’a pas de magasin. Ils adorent.','Affréter un âne'],
  ['Une vache a goûté','Elle a fait une story. Elle est mitigée.','Dédommager la vache'],
  ['Le logo fait penser à un pied','Maintenant que c’est dit, on ne voit plus que ça.','Redessiner le logo']],
 esport:[
  ['Ton joueur vedette a un vrai rhume','Il éternue à chaque tir. L’équipe adverse compte les points.','Payer un mouchoir pro'],
  ['Le bus de l’équipe est en panne','Devant un magasin de claviers. Ils sont tous descendus.','Payer les 14 claviers'],
  ['Le wifi est parti','Il a pris ses affaires. Il a laissé la box.','Louer le wifi du voisin'],
  ['Un parent est venu au match','Il est 22 h, il y a école, et il a débranché la finale.','Négocier avec la maman'],
  ['Les chaises grincent en direct','Le public préfère les chaises aux joueurs.','Huiler les chaises'],
  ['Clavier a débauché ton coach','Contre un tapis de souris. Un beau tapis.','Racheter ton coach']]};
const criPrix=()=>{const v=Math.max(200,cashR()*60*rnd(...CRI_MIN)),p=10**Math.floor(Math.log10(v)-1);return Math.ceil(v/p)*p};
/* ce que rapporte un projet, ralenti compris */
const bizK=k=>(S.biz[k]||0)*(S.cri.pen[k]>0?.5:1);
/* tic-tac : un bip par seconde à la fin, et une vibration à 30 puis à 10 secondes */
function criTic(r){const s=Math.ceil(r);if(s>30||s<1||s===R.criS)return;R.criS=s;beep(s%2?880:660,.05,'square',.03);if(s===30||s===10)vibre(2)}
function criTick(dt){if(dt>90)return;const z=S.cri,c=z.cr;for(const k in z.pen)if((z.pen[k]-=dt)<=0)delete z.pen[k];
 if(c){c.r-=dt;criTic(c.r);if(c.r<=0)criRate();return}
 const l=Object.keys(CRI).filter(k=>S.biz[k]&&!z.pen[k]);if(!l.length||criEn()||!present()||S.crisis||R.live||S.pj.s>=0&&pjs()?.m)return;
 z.nx-=dt;if(z.nx>0)return;const p=pick(l),k=freshI('cr'+p,CRI[p]);z.cr={p,k,r:CRI_T,c:criPrix()};beep(220,.2);notify('pj',PJN[p]+' : '+CRI[p][k][0],'5 minutes pour payer '+eur(z.cr.c)+'.');if(R.app==='pj')show('pj')}
function criFin(){S.cri.cr=null;S.cri.nx=900+Math.random()*600;if(R.app==='pj')show('pj');save()}
function criRate(){const p=S.cri.cr.p;S.cri.pen[p]=CRI_PEN;beep(180,.3);notify('pj',PJN[p]+' : trop tard','Il rapporte deux fois moins pendant 10 minutes.');criFin()}
A.crpay=()=>{const c=S.cri.cr;if(!c)return;if(S.cash<c.c)return no('Il te manque '+eur(c.c-S.cash)+'.');S.cash-=c.c;karma(1,PJN[c.p]+' : crise réglée');chime();criFin()};
CAN.crpay=()=>!!S.cri.cr&&S.cash>=S.cri.cr.c;
/* le chrono sert à toutes les crises, restaurant compris */
T.rst=()=>{const c=criEn();return c?dur(Math.max(0,c.r)):''};T.rsb=()=>criEn()?T.rst()+' pour payer':'';W.rsw=()=>{const c=criEn();return c?c.r/(S.resto?.cr?RS_T:CRI_T)*100:0};
T.rsm=()=>{const c=criEn();return c&&S.cash<c.c?'Il te manque '+eur(c.c-S.cash):''};T.pen=k=>dur(Math.max(0,S.cri.pen[k]||0));
const criNom=()=>S.resto?.cr?'Resto en crise':PJN[S.cri.cr.p]+' en crise';

/* ---------- la crise en cours : un prix, un chrono ---------- */
const criVue=(p,l,c,act,plus='')=>`<div class="pjc rsx"><div class="pjh">${px3(PJI[p])}<div><h3>${l[0]}</h3><p>${l[1]}</p></div></div><div class="pjb"><i data-w="rsw"></i><span data-t="rst"></span></div><button class="btn big" data-a="${act}" data-can="${act}">${l[2]} · ${eur(c.c)}</button><p class="pjl" data-t="rsm"></p>${plus}</div>`;
const criCarte=()=>{const r=S.resto?.cr,c=S.cri.cr;return r?criVue('resto',RSC[r.k],r,'rspay',r.h?'':`<button class="btn big sec" data-a="rshush" data-can="rshush">Étouffer l’affaire · ${eur(r.c/2)}<small>Une chance sur deux que ça se sache</small></button>`):c?criVue(c.p,CRI[c.p][c.k],c,'crpay'):''};

/* ---------- en bas : une carte par projet terminé ---------- */
const PJE={livre:'Il cale des tables dans tout le pays.',marque:'En rayon, entre les éponges et les piles.',esport:'Ils gagnent. Ils ne dorment plus.',resto:()=>S.resto?.st===3?'Plus rien ne lui fait peur.':rsOuvre()?'Il tient. Pour l’instant.':'Fermé. Le néon « OUVERT » clignote encore.'};
const pjCartes=()=>{const l=PJ.slice(0,S.pj.i);return l.length?`<h3>Tes projets</h3><div class="prl">${l.map(({k})=>{const g=S.biz[k],m=S.cri.pen[k]>0,x=PJE[k];return`<article class="prj ${g?'':'off'}${m?' len':''}">${px3(PJI[k])}<div><b>${PJN[k]}</b><p>${m?`Au ralenti encore ${t('pen',k)}`:typeof x==='function'?x():x}</p></div>${g?`<strong><span data-t="biz:${k}"></span>/s</strong>`:''}</article>`}).join('')}</div>`:''};

/* ---------- l'équipe d'e-sport se gère dans Basement ---------- */
const pjEsp=()=>pjc()?.k==='esport'&&(S.pj.s>=0||pjOpen())&&open_('ba');
/* l'appli où se joue le projet en cours */
const pjA=()=>pjEsp()?'ba':'pj';
const pjShow=f=>{if(f||['pj','ba'].includes(R.app))show(['pj','ba'].includes(R.app)&&!f?R.app:pjA())};
const baOng=()=>!pjEsp()||R.live?'l':R.btab||(pjAct()&&!qCard('ba')?'e':'l');
const baTabs=()=>!pjEsp()||R.live?'':`<div class="tabs">${[['l','Live'],['e','Mon équipe']].map(([k,n])=>`<button data-a="btab:${k}" class="${baOng()===k?'on':''}" aria-pressed="${baOng()===k}">${n}${k==='e'&&baOng()!=='e'&&pjAct()?'<i class="bpt" aria-label="Quelque chose t’attend"></i>':''}</button>`).join('')}</div>`;
const baEquipe=()=>`<section class="screen">${phd('ba')}${baTabs()}<div class="list bae"><div class="pjc">${pjCard()}</div></div></section>`;
Object.assign(A,{btab(k){R.btab=k;show('ba',1)},baeq(){R.btab='e';show('ba',1)}});
/* dans Bankrupt, il ne reste qu'un résumé et la porte de Basement */
const espResume=()=>`<div class="pjh">${px3(PJI.esport)}<div><h3>Ton équipe d’e-sport</h3><p>Tout se joue sur Basement.</p></div></div><p class="pjq" data-t="pjb"></p><button class="btn big" data-a="baeq">Ouvrir Basement</button>`;
