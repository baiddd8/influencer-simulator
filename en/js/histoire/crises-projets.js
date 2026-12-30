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
  ["A typo on the cover","Your name has only one “n”. The book disagrees.","Reprint everything"],
  ["A reader finished the book","They want to speak to the manager. You’re the manager.","Send them volume 2"],
  ["Page 112 is an invoice","The printer’s. Unpaid. 40,000 readers know about it.","Pay page 112"],
  ["A library returned it","With a note: “It’s scaring the other books.”","Send it to therapy"],
  ["Chapter 7 is missing","Nobody had noticed. Not even you.","Write chapter 7"],
  ["A director wants to adapt it","The movie is 11 hours long. You’re played by a chair.","Buy back the rights"]],
 marque:[
  ["A cap opened all by itself","On a plane. During the movie. Everyone smells like peach.","Refund flight 214"],
  ["The factory put the label on upside down","Your product is now Swedish.","Re-stick the labels"],
  ["Juicer launches the same one","But better. And he said hello.","Launch a limited edition"],
  ["A truck got lost","It’s delivering to a village with no store. They love it.","Charter a donkey"],
  ["A cow tried it","She posted a story. She has mixed feelings.","Compensate the cow"],
  ["The logo looks like a foot","Now that someone said it, it’s all you can see.","Redraw the logo"]],
 esport:[
  ["Your star player has an actual cold","He sneezes with every shot. The other team is keeping score.","Buy a pro tissue"],
  ["The team bus broke down","In front of a keyboard store. They all got off.","Pay for the 14 keyboards"],
  ["The wifi left","It packed its bags. It didn’t take the router.","Rent the neighbor’s wifi"],
  ["A parent came to the match","It’s 10 PM, it’s a school night, and the final got unplugged.","Negotiate with the mom"],
  ["The chairs squeak on air","The audience prefers the chairs to the players.","Oil the chairs"],
  ["Keyboard poached your coach","For a mouse pad. A nice mouse pad.","Buy your coach back"]]};
const criPrix=()=>{const v=Math.max(200,cashR()*60*rnd(...CRI_MIN)),p=10**Math.floor(Math.log10(v)-1);return Math.ceil(v/p)*p};
/* ce que rapporte un projet, ralenti compris */
const bizK=k=>(S.biz[k]||0)*(S.cri.pen[k]>0?.5:1);
/* tic-tac : un bip par seconde à la fin, et une vibration à 30 puis à 10 secondes */
function criTic(r){const s=Math.ceil(r);if(s>30||s<1||s===R.criS)return;R.criS=s;beep(s%2?880:660,.05,'square',.03);if(s===30||s===10)vibre(2)}
function criTick(dt){if(dt>90)return;const z=S.cri,c=z.cr;for(const k in z.pen)if((z.pen[k]-=dt)<=0)delete z.pen[k];
 if(c){c.r-=dt;criTic(c.r);if(c.r<=0)criRate();return}
 const l=Object.keys(CRI).filter(k=>S.biz[k]&&!z.pen[k]);if(!l.length||criEn()||!present()||S.crisis||R.live||S.pj.s>=0&&pjs()?.m)return;
 z.nx-=dt;if(z.nx>0)return;const p=pick(l),k=freshI('cr'+p,CRI[p]);z.cr={p,k,r:CRI_T,c:criPrix()};beep(220,.2);notify('pj',PJN[p]+' : '+CRI[p][k][0],"5 minutes to pay "+eur(z.cr.c)+'.');if(R.app==='pj')show('pj')}
function criFin(){S.cri.cr=null;S.cri.nx=900+Math.random()*600;if(R.app==='pj')show('pj');save()}
function criRate(){const p=S.cri.cr.p;S.cri.pen[p]=CRI_PEN;beep(180,.3);notify('pj',PJN[p]+": too late","It earns half as much for 10 minutes.");criFin()}
A.crpay=()=>{const c=S.cri.cr;if(!c)return;if(S.cash<c.c)return no("You’re short "+eur(c.c-S.cash)+'.');S.cash-=c.c;karma(1,PJN[c.p]+": crisis solved");chime();criFin()};
CAN.crpay=()=>!!S.cri.cr&&S.cash>=S.cri.cr.c;
/* le chrono sert à toutes les crises, restaurant compris */
T.rst=()=>{const c=criEn();return c?dur(Math.max(0,c.r)):''};T.rsb=()=>criEn()?T.rst()+" to pay":'';W.rsw=()=>{const c=criEn();return c?c.r/(S.resto?.cr?RS_T:CRI_T)*100:0};
T.rsm=()=>{const c=criEn();return c&&S.cash<c.c?"You’re short "+eur(c.c-S.cash):''};T.pen=k=>dur(Math.max(0,S.cri.pen[k]||0));
const criNom=()=>S.resto?.cr?"Restaurant in crisis":PJN[S.cri.cr.p]+" in crisis";

/* ---------- la crise en cours : un prix, un chrono ---------- */
const criVue=(p,l,c,act,plus='')=>`<div class="pjc rsx"><div class="pjh">${px3(PJI[p])}<div><h3>${l[0]}</h3><p>${l[1]}</p></div></div><div class="pjb"><i data-w="rsw"></i><span data-t="rst"></span></div><button class="btn big" data-a="${act}" data-can="${act}">${l[2]} · ${eur(c.c)}</button><p class="pjl" data-t="rsm"></p>${plus}</div>`;
const criCarte=()=>{const r=S.resto?.cr,c=S.cri.cr;return r?criVue('resto',RSC[r.k],r,'rspay',r.h?'':`<button class="btn big sec" data-a="rshush" data-can="rshush">Hush it up · ${eur(r.c/2)}<small>50/50 chance word gets out</small></button>`):c?criVue(c.p,CRI[c.p][c.k],c,'crpay'):''};

/* ---------- en bas : une carte par projet terminé ---------- */
const PJE={livre:"It’s propping up wobbly tables nationwide.",marque:"In stores, between the sponges and the batteries.",esport:"They win. They no longer sleep.",resto:()=>S.resto?.st===3?"Nothing scares it anymore.":rsOuvre()?"It’s holding on. For now.":"Closed. The “OPEN” neon sign is still flickering."};
const pjCartes=()=>{const l=PJ.slice(0,S.pj.i);return l.length?`<h3>Your projects</h3><div class="prl">${l.map(({k})=>{const g=S.biz[k],m=S.cri.pen[k]>0,x=PJE[k];return`<article class="prj ${g?'':'off'}${m?' len':''}">${px3(PJI[k])}<div><b>${PJN[k]}</b><p>${m?`Slowed down for another ${t('pen',k)}`:typeof x==='function'?x():x}</p></div>${g?`<strong><span data-t="biz:${k}"></span>/s</strong>`:''}</article>`}).join('')}</div>`:''};

/* ---------- l'équipe d'e-sport se gère dans Basement ---------- */
const pjEsp=()=>pjc()?.k==='esport'&&(S.pj.s>=0||pjOpen())&&open_('ba');
/* l'appli où se joue le projet en cours */
const pjA=()=>pjEsp()?'ba':'pj';
const pjShow=f=>{if(f||['pj','ba'].includes(R.app))show(['pj','ba'].includes(R.app)&&!f?R.app:pjA())};
const baOng=()=>!pjEsp()||R.live?'l':R.btab||(pjAct()&&!qCard('ba')?'e':'l');
const baTabs=()=>!pjEsp()||R.live?'':`<div class="tabs">${[['l','Live'],['e',"My team"]].map(([k,n])=>`<button data-a="btab:${k}" class="${baOng()===k?'on':''}" aria-pressed="${baOng()===k}">${n}${k==='e'&&baOng()!=='e'&&pjAct()?"<i class=\"bpt\" aria-label=\"Something is waiting for you\"></i>":''}</button>`).join('')}</div>`;
const baEquipe=()=>`<section class="screen">${phd('ba')}${baTabs()}<div class="list bae"><div class="pjc">${pjCard()}</div></div></section>`;
Object.assign(A,{btab(k){R.btab=k;show('ba',1)},baeq(){R.btab='e';show('ba',1)}});
/* dans Bankrupt, il ne reste qu'un résumé et la porte de Basement */
const espResume=()=>`<div class="pjh">${px3(PJI.esport)}<div><h3>Your esports team</h3><p>It all happens on Basement.</p></div></div><p class="pjq" data-t="pjb"></p><button class="btn big" data-a="baeq">Open Basement</button>`;
