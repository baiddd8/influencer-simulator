/* ========== LE RESTAURANT : le tenir ouvert, crise après crise ==========
   Trois bons choix au départ (qualité 2 ou plus) : il ouvre pour de vrai. Sinon il ferme tout de suite, comme avant.
   Ensuite, des crises arrivent. Il faut payer en 10 minutes de jeu, sinon c'est la faillite.
   Huit crises passées, et il est sauvé pour toujours. Réglé par simulation pour qu'environ un joueur sur dix y arrive (outils/simulation.js le vérifie).
   S.resto : st 0 = fermé dès le début, 1 = ouvert, 2 = faillite, 3 = sauvé · d = secondes tenues · n = crises passées · nx = secondes avant la prochaine */
const RS_Q=2,RS_T=600;
/* prix de chaque crise, en minutes de tes revenus : au-delà de 10, il faut avoir mis de côté avant */
const RS_MIN=[4,6,8,10,12,15,19,22];
const rsOuvre=()=>S.resto?.st===1||S.resto?.st===3,rF=()=>S.pj.i>=2&&!rsOuvre();
/* [titre, ce qui se passe, le bouton pour payer] */
const RSC=[
 ['Contrôle sanitaire','L’inspecteur a ouvert le frigo. Le frigo a soupiré.','Tout désinfecter'],
 ['Quatorze clients aux toilettes','Il y a deux toilettes. Le « Double Toi » a parlé, et il a parlé fort.','Rembourser, et livrer du riz'],
 ['Un rat a sa propre story','Il s’appelle Gérard. Il a plus de vues que le menu.','Reloger Gérard'],
 ['Le chef est parti','Il a laissé un mot en cuisine. Le mot est « non ».','Doubler son salaire'],
 ['Une dent dans un burger','Personne ne la réclame. Personne.','Payer un avocat et un dentiste'],
 ['La friteuse fume','Elle avait pourtant arrêté deux fois.','Changer la cuisine'],
 ['Frérot Tranquille a testé','« Le pain est correct. Pour le reste, j’ai préféré dormir. »','Refaire toute la carte'],
 ['Baby Piscine a filmé la cuisine','Gros plan sur la mayonnaise. Elle a bougé.','Faire retirer la vidéo'],
 ['Le loyer a triplé','Le propriétaire a vu tes stories. Toutes.','Payer le loyer'],
 ['Un mariage est malade','Cent vingt invités, un seul poisson. Il était « du jour ». Lequel, on ne sait pas.','Rembourser le mariage']];
const rsPrix=n=>{const v=Math.max(500,cashR()*60*RS_MIN[Math.min(n,RS_MIN.length-1)]),p=10**Math.floor(Math.log10(v)-1);return Math.ceil(v/p)*p};
function rsDebut(q){S.resto=q>=RS_Q?{st:1,d:0,n:0,q,nx:400,cr:null}:{st:0,d:0,n:0,q,nx:0,cr:null}}
function rsTick(dt){const r=S.resto;if(!rsOuvre()||dt>90)return;r.d+=dt;if(r.st===3)return;
 if(r.cr){r.cr.r-=dt;if(r.cr.r<120&&!r.cr.al){r.cr.al=1;notify('pj','Restaurant : 2 minutes','Il reste '+eur(r.cr.c)+' à payer, ou c’est la faillite.')}if(r.cr.r<=0)rsFin();return}
 if(!present()||S.crisis||R.live||S.pj.s>=0&&pjs()?.m)return;r.nx-=dt;if(r.nx>0)return;
 const k=freshI('rsc',RSC);r.cr={k,r:RS_T,c:rsPrix(r.n),al:0};beep(220,.2);notify('pj','Restaurant : '+RSC[k][0],'10 minutes pour payer '+eur(r.cr.c)+'.');if(R.app==='pj')show('pj')}
/* une crise réglée : le calme dure un peu plus longtemps quand le restaurant est de qualité */
function rsOk(){const r=S.resto;r.cr=null;r.n++;if(r.n>=RS_MIN.length)return rsSauve();r.nx=480+60*Math.min(5,r.q)+Math.random()*300;chime();if(R.app==='pj')show('pj');save()}
/* la dernière crise est passée */
function rsSauve(){const r=S.resto;r.st=3;S.biz.resto=(S.biz.resto||0)+.15;karma(5,'Restaurant sauvé');chime();feed('S','Le restaurant de @{n} a survécu à huit crises. Les spécialistes parlent d’un miracle. L’inspecteur y a ses habitudes.',{rp:[[4,'ET MOI QUI EN AI OUVERT TROIS'],[7,'LE PAIN EST TOUJOURS SEC. BRAVO.']]});
 sheet(`<div class="pjh">${px3(PJI.resto)}<div><h2>Restaurant sauvé !</h2><p>Huit crises, et le néon « OUVERT » brille encore.</p></div></div><div class="top10"><b>Top 10 %</b><span>Neuf restaurants d’influenceurs sur dix ferment avant.</span></div><div><div class="stat"><span>Tenu pendant</span><b>${dur(r.d)}</b></div><div class="stat"><span>Revenus du restaurant, pour toujours</span><b>+${Math.round(S.biz.resto*100)} %</b></div></div><button class="btn big" data-a="shut">Je paie ma tournée</button>`);if(R.app==='pj')show('pj');save()}
function rsFin(){const r=S.resto,k=r.cr?.k??0;r.st=2;r.cr=null;delete S.biz.resto;S.pr.lec=1;evt('resto');
 feed('S','Le restaurant de @{n} fait faillite après '+dur(r.d)+'. Le néon « OUVERT » refuse de s’éteindre.');
 sheet(`<div class="pjh">${px3(PJI.resto)}<div><h2>Faillite</h2><p>« ${RSC[k][0]} » a été la crise de trop.</p></div></div><div><div class="stat"><span>Tu as tenu</span><b>${dur(r.d)}</b></div><div class="stat"><span>Crises réglées</span><b>${r.n} sur ${RS_MIN.length}</b></div></div><p>Tu sais maintenant <b>lire un devis</b> : ta prochaine boîte te coûtera 25 % de moins.</p><button class="btn big" data-a="shut">Je rends le tablier</button>`);if(R.app==='pj')show('pj');save()}
Object.assign(A,{
 rspay(){const c=S.resto?.cr;if(!c)return;if(S.cash<c.c)return no('Il te manque '+eur(c.c-S.cash)+'.');S.cash-=c.c;karma(1,'Restaurant : crise réglée');rsOk()},
 /* moitié prix, une chance sur deux : sinon ça se sait, et il reste deux fois moins de temps */
 rshush(){const c=S.resto?.cr,p=c&&Math.ceil(c.c/2);if(!c||c.h)return;if(S.cash<p)return no('Il te manque '+eur(p-S.cash)+'.');S.cash-=p;if(Math.random()<.5){notify('pj','Affaire étouffée','Personne n’a rien vu. Sauf Gérard.');return rsOk()}
  c.h=1;c.r/=2;karma(-4,'Restaurant : affaire étouffée, et ratée');beep(200,.2);notify('pj','Ça s’est su','L’argent est perdu, et il te reste deux fois moins de temps.');if(R.app==='pj')show('pj');save()}});
CAN.rspay=()=>!!S.resto?.cr&&S.cash>=S.resto.cr.c;CAN.rshush=()=>!!S.resto?.cr&&S.cash>=S.resto.cr.c/2;
T.rst=()=>S.resto?.cr?dur(Math.max(0,S.resto.cr.r)):'';T.rsb=()=>S.resto?.cr?T.rst()+' pour payer':'';W.rsw=()=>S.resto?.cr?S.resto.cr.r/RS_T*100:0;T.rsd=()=>dur(S.resto?.d||0);
T.rsm=()=>{const c=S.resto?.cr;return c&&S.cash<c.c?'Il te manque '+eur(c.c-S.cash):''};
/* la carte dans Bankrupt */
const rsCarte=()=>{const r=S.resto,c=r?.cr;if(!rsOuvre())return'';const tete=x=>`<div class="pjh">${px3(PJI.resto)}<div><h3>${c?RSC[c.k][0]:r.st===3?'Restaurant sauvé':'Ton restaurant tient'}</h3><p>${x}</p></div></div>`;
 return c?`<div class="pjc rsx">${tete(RSC[c.k][1])}<div class="pjb"><i data-w="rsw"></i><span data-t="rst"></span></div><p class="pjl">Si tu n’as pas payé avant la fin, le restaurant fait faillite.</p><button class="btn big" data-a="rspay" data-can="rspay">${RSC[c.k][2]} · ${eur(c.c)}</button><p class="pjl" data-t="rsm"></p>${c.h?'':`<button class="btn big sec" data-a="rshush" data-can="rshush">Étouffer l’affaire · ${eur(c.c/2)}<small>Une chance sur deux que ça se sache</small></button>`}</div>`
 :r.st===3?`<div class="pjc">${tete('Plus aucune crise ne lui fait peur.')}<div class="top10"><b>Top 10 %</b><span>Ouvert depuis <span data-t="rsd"></span></span></div></div>`
 :`<div class="pjc">${tete('Pour l’instant.')}<div class="pjf"><div><span>Ouvert depuis</span><b data-t="rsd"></b></div><div><span>Crises réglées</span><b>${r.n} sur ${RS_MIN.length}</b></div></div><p class="pjl">Mets de l’argent de côté : chaque crise coûte plus cher, et tu n’as que 10 minutes pour payer.</p></div>`};
