/* ========== LE TURBO : ce que font la canette et Glaude, appli par appli ==========
   Même mécanisme pour les deux. Avec la canette, c'est toi qui appuies. Avec Glaude, c'est lui.
   Goldfish : barre orange, puis bocal (×2), puis viral (×5), cinq fois de suite.
   SkipAd   : un appui, et la vidéo est finie. Puis la suivante. Cinq en tout.
   Envy     : la pellicule se remplit, puis un appui publie une photo, jusqu'à la dernière.
   Basement : un appui ramasse tout ce qui est à l'écran. Le live est plus court et plus rapide.
   Les quotas demandent plus de temps que n'en donne la canette : c'est voulu, il faut choisir. */
const TBN=5,TBX=[1,2,5],TBV=6.6,          /* tours complets, gain de chaque barre, ce qu'ajoute un appui (3 fois plus que d'habitude) */
 TBQ=5,                                 /* vidéos qu'on peut finir d'un coup, déjà en montage ou nouvelles */
 TBLIVE=16e3;                              /* durée d'un live en turbo */

/* ---------- Goldfish ---------- */
const tbNeuf=gl=>({n:0,ph:0,v:0,gl:gl?1:0});
const tbOn=()=>{if(!R.tb)return false;if(R.tb.gl?!R.gl:!canOn())R.tb=null;return!!R.tb};
const tbPh=()=>tbOn()?R.tb.ph:-1;
/* un appui : rend ce qu'il multiplie, et fait avancer la barre. Barre pleine = barre suivante */
function tbTap(pas=TBV){const t=R.tb,x=TBX[t.ph];t.v+=pas;if(t.v<100)return x;t.v=0;t.ph++;chime();if(t.ph>2){t.ph=0;t.n++;if(t.n>=TBN){R.tb=null;R.heat=0;R.buzz=0;R.rest=now()+(canOn()?0:3e4)}}return x}
const tbTxt=()=>{const t=R.tb,k=' · '+(t.n+1)+" of "+TBN;return["Turbo: tap!","THE FISHBOWL’S GOING NUTS ×2",'VIRAL ×5'][t.ph]+k};

/* ---------- SkipAd ---------- */
/* la barre file jusqu'au bout, et la vidéo sort */
function mtCoup(p){return new Promise(ok=>{if(!p||R.mtA||!S.mt.includes(p))return ok(0);R.mtA=1;const r0=p.r,t0=performance.now();beep(420,.05);
 const pas=()=>{const k=Math.min(1,(performance.now()-t0)/210);p.r=Math.max(.01,r0*(1-k));paint();if(k<1)return requestAnimationFrame(pas);R.mtA=0;if(S.mt.includes(p))finish(p,1);beep(180,.14,'square',.05);const z=view.querySelector('.player .scene');if(z)hop(z);ok(1)};pas()})}
/* avec la canette : rend 0 si cette vidéo ne peut pas être finie d'un coup */
async function mtTurbo(p){if(R.mtA)return 1;if((R.tbN||0)>=TBQ)return 0;R.tbN=(R.tbN||0)+1;const f0=fans();mtCoup(p).then(n=>{if(!n)return;if(!S.mt.length)R.fin=now()+450;if(R.app==='sa'&&!$('modal').innerHTML)show('sa');float(phone.clientWidth/2,240,'+'+fmt(Math.max(0,fans()-f0)),'#ffd23e')});return 1}

/* ---------- Basement ---------- */
const lvTurbo=()=>!!R.live&&!R.live.sp&&(!!R.live.gl||canOn());
/* ramasse tout ce qui est à l'écran */
function donTout(){const l=[...document.querySelectorAll('#stage .don')];for(const d of l)if(R.live)A.don(d.dataset.v,null,d);return l.length}
/* un live commencé en turbo, ou une canette bue pendant un live */
function lvCourt(){const l=R.live;if(!l||l.sp||l.tb)return;l.tb=1;l.e=Math.min(l.e,now()+TBLIVE)}

/* ---------- le temps qu'il reste ---------- */
/* une barre tout en bas, comme celle de Glaude. Elle a sa place à elle : les écrans et le bouton rond remontent, rien n'est caché */
function canBarre(){const b=S.buffs.find(x=>x.k==='card'),r=b?b.e-now():0,ok=r>0&&!['lock','bi','perso','setup'].includes(R.app);let e=$('canb');
 if(!ok){if(R.cb){R.cb=0;e?.remove();phone.classList.remove('can');dispatchEvent(new Event('resize'))}return}
 if(!R.cb){R.cb=1;e=document.createElement('div');e.id='canb';e.innerHTML=`<svg viewBox="26 8 48 86" aria-hidden="true">${CAN_}</svg><p><b>Can effect</b><i><u></u></i></p><span></span>`;phone.append(e);phone.classList.add('can');dispatchEvent(new Event('resize'))}
 const u=e.querySelector('u');u.style.width=Math.min(100,r/CANT*100)+'%';e.classList.toggle('fin',r<1e4);txt(e.querySelector('span'),mss(r/1e3))}
