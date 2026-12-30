/* ========== LE RESTAURANT : le tenir ouvert, crise après crise ==========
   Trois bons choix au départ (qualité 2 ou plus) : il ouvre pour de vrai. Sinon il ferme tout de suite, comme avant.
   Ensuite, des crises arrivent. Il faut payer en 10 minutes de jeu, sinon c'est la faillite.
   Huit crises passées, et il est sauvé pour toujours. Réglé par simulation pour qu'environ un joueur sur dix y arrive (outils/simulation.js le vérifie).
   S.resto : st 0 = fermé dès le début, 1 = ouvert, 2 = faillite, 3 = sauvé · d = secondes tenues · n = crises passées · nx = secondes avant la prochaine */
const RS_Q=2,RS_T=600;
/* prix de chaque crise, en minutes de tes revenus : au-delà de 10, il faut avoir mis de côté avant */
const RS_MIN=[4,6,8,10,12,14,16,19];
const rsOuvre=()=>S.resto?.st===1||S.resto?.st===3,rF=()=>S.pj.i>=2&&!rsOuvre();
/* [titre, ce qui se passe, le bouton pour payer] */
const RSC=[
 ["Health inspection","The inspector opened the fridge. The fridge sighed.","Disinfect everything"],
 ["Fourteen customers in the bathroom","There are two toilets. The “Double You” has spoken, and it spoke loudly.","Refund them, and deliver rice"],
 ["A rat has its own story","His name is Gérard. He gets more views than the menu.","Rehome Gérard"],
 ["The chef is gone","He left a word in the kitchen. The word is “no”.","Double his salary"],
 ["A tooth in a burger","Nobody has claimed it. Nobody.","Pay a lawyer and a dentist"],
 ["The fryer is smoking","And it had already quit twice.","Replace the kitchen"],
 ["Chill Bro did a review","“The bread is decent. As for the rest, I took a nap instead.”","Redo the whole menu"],
 ["Baby Pool filmed the kitchen","Close-up on the mayo. It moved.","Get the video taken down"],
 ["The rent has tripled","The landlord saw your stories. All of them.","Pay the rent"],
 ["A wedding got sick","A hundred and twenty guests, one fish. It was the “catch of the day”. Which day, nobody knows.","Refund the wedding"]];
const rsPrix=n=>{const v=Math.max(500,cashR()*60*RS_MIN[Math.min(n,RS_MIN.length-1)]),p=10**Math.floor(Math.log10(v)-1);return Math.ceil(v/p)*p};
function rsDebut(q){S.resto=q>=RS_Q?{st:1,d:0,n:0,q,nx:S.pr.ic?900:400,cr:null}:{st:0,d:0,n:0,q,nx:0,cr:null}}
function rsTick(dt){const r=S.resto;if(!rsOuvre()||dt>90)return;r.d+=dt;if(r.st===3)return;
 if(r.cr){r.cr.r-=dt;criTic(r.cr.r);if(r.cr.r<120&&!r.cr.al){r.cr.al=1;notify('pj',"Restaurant: 2 minutes","You still have "+eur(r.cr.c)+" to pay, or it’s bankruptcy.")}if(r.cr.r<=0)rsFin();return}
 if(S.cri.cr||!present()||S.crisis||R.live||S.pj.s>=0&&pjs()?.m)return;r.nx-=dt;if(r.nx>0)return;
 const k=freshI('rsc',RSC);r.cr={k,r:RS_T,c:rsPrix(r.n),al:0};beep(220,.2);notify('pj',"Restaurant: "+RSC[k][0],"10 minutes to pay "+eur(r.cr.c)+'.');if(R.app==='pj')show('pj')}
/* une crise réglée : le calme dure un peu plus longtemps quand le restaurant est de qualité */
function rsOk(){const r=S.resto;r.cr=null;r.n++;if(r.n>=RS_MIN.length)return rsSauve();r.nx=480+60*Math.min(5,r.q)+Math.random()*300;chime();if(R.app==='pj')show('pj');save()}
/* la dernière crise est passée */
function rsSauve(){const r=S.resto;r.st=3;S.biz.resto=(S.biz.resto||0)+.15;karma(5,"Restaurant saved");chime();feed('S',"@{n}’s restaurant has survived everything. Experts are calling it a miracle. The inspector is a regular.",{rp:[[4,"AND I OPENED THREE OF THEM"],[7,"THE BREAD IS STILL DRY. WELL DONE."]]});
 sheet(`<div class="pjh">${px3(PJI.resto)}<div><h2>Restaurant saved!</h2><p>After all that, the “OPEN” neon sign still shines.</p></div></div><div class="top10"><b>Top 10%</b><span>Nine out of ten influencer restaurants close before this.</span></div><div><div class="stat"><span>Restaurant income, forever</span><b>+${Math.round(S.biz.resto*100)}%</b></div></div><button class="btn big" data-a="shut">This round’s on me</button>`);if(R.app==='pj')show('pj');save()}
function rsFin(){const r=S.resto,k=r.cr?.k??0;r.st=2;r.cr=null;delete S.biz.resto;S.pr.lec=1;evt('resto');
 feed('S',"@{n}’s restaurant goes bankrupt. The “OPEN” neon sign refuses to turn off.");
 sheet(`<div class="pjh">${px3(PJI.resto)}<div><h2>Bankruptcy</h2><p>“${RSC[k][0]}” was one crisis too many.</p></div></div><p>You now know how to <b>read a quote</b>: your next business will cost you 25% less.</p><button class="btn big" data-a="shut">I’ll hang up the apron</button>`);if(R.app==='pj')show('pj');save()}
Object.assign(A,{
 rspay(){const c=S.resto?.cr;if(!c)return;if(S.cash<c.c)return no("You’re short "+eur(c.c-S.cash)+'.');S.cash-=c.c;karma(1,"Restaurant: crisis solved");rsOk()},
 /* moitié prix, une chance sur deux : sinon ça se sait, et il reste deux fois moins de temps */
 rshush(){const c=S.resto?.cr,p=c&&Math.ceil(c.c/2);if(!c||c.h)return;if(S.cash<p)return no("You’re short "+eur(p-S.cash)+'.');S.cash-=p;if(Math.random()<.5){notify('pj',"All hushed up","Nobody saw a thing. Except Gérard.");return rsOk()}
  c.h=1;c.r/=2;karma(-4,"Restaurant: hushed up, badly");beep(200,.2);notify('pj',"Word got out","The money is gone, and you have half as much time left.");if(R.app==='pj')show('pj');save()}});
CAN.rspay=()=>!!S.resto?.cr&&S.cash>=S.resto.cr.c;CAN.rshush=()=>!!S.resto?.cr&&S.cash>=S.resto.cr.c/2;
/* les cartes de Bankrupt et le chrono sont dans crises-projets.js */
