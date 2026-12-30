/* ========== UNE VIDÉO CONTRE UN CADEAU ==========
   À côté du prix, un bouton rond : une vidéo à regarder, et la canette ou Glaude est gratuit. L'anneau montre quand c'est de nouveau possible.
   Aujourd'hui, la vidéo est une fausse pub du jeu : elle ne rapporte rien. Pour en mettre une vraie, il suffit de donner à PUBV.reseau
   une fonction qui montre la pub et renvoie true si elle a été regardée jusqu'au bout. Rien d'autre ne change. */
const PUBV={reseau:null,duree:12e3,attente:{can:20*6e4,gl:45*6e4}};
const pvCle={can:'pbC',gl:'pbG'};
const pvReste=k=>Math.max(0,Math.max(S[pvCle[k]]||0,k==='can'?S.cardCd||0:S.glCd||0)-now());
const pvPret=k=>!pvReste(k)&&!R.pv&&!R.gl&&(k==='can'||!S.crisis&&!R.live);
const pvPlein=k=>100-Math.min(100,pvReste(k)/PUBV.attente[k]*100);
const pvBtn=k=>`<button class="pvb" data-a="pubv:${k}" data-pv="${k}" aria-label="Gratuit en regardant une vidéo"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle class="rp" cx="30" cy="30" r="27" pathLength="100"/><path d="M24 19.500v21l17-10.500z"/></svg></button>`;
const pvDuo=(b,k)=>`<div class="pvd">${b}${pvBtn(k)}</div>`;
function pvAnneaux(){for(const e of view.querySelectorAll('[data-pv]')){const k=e.dataset.pv;e.querySelector('.rp').style.strokeDashoffset=100-pvPlein(k);attr(e,'aria-disabled',String(!pvPret(k)))}}
/* les fausses pubs : [fond, qui, marque, trois phrases] */
const PVS_=[
 ['#ffd23e','client','Savon Honnête',['Il lave.','On nous a demandé de faire plus.','On a dit non.']],
 ['#a9dcf5','lecteur','Eau Plate','Sans bulles.|Sans goût.|Sans projet.'.split('|')],
 ['#ff9fc0','lectrice','Respire, l’appli',['Vous respirez ?','Sans nous, vous le faites mal.','9,99 € par mois. Puis par souffle.']],
 ['#8fdc9a','voisine','Chaise',['Vous êtes debout.','Nous avons une solution.','Chaise.']],
 ['#c9b4ff','mamie','Télécommande Géante',['Je l’ai perdue quand même.','Elle fait deux mètres.','Elle était sous le plaid.']],
 ['#ffb25e','biceps','Protéine Goût Eau',['ÇA A LE GOÛT D’EAU.','C’EST NORMAL.','C’EST DE L’EAU.']]];
/* montre la vidéo ; répond true si on est allé jusqu'au bout */
function pvFausse(){return new Promise(fin=>{const[f,q,m,l]=PVS_[freshI('pvz',PVS_)],e=document.createElement('div'),t0=now(),D=R.fast?300:PUBV.duree;e.id='pubv';e.style.background=f;
 e.innerHTML=`<button class="pvx" data-a="pvnon" aria-label="Quitter sans le cadeau">×</button><svg class="pvr" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26"/><circle class="rp" cx="30" cy="30" r="26" pathLength="100" style="animation-duration:${D}ms"/></svg><div class="pvq">${visage(q)}</div><h2></h2><p>${m}</p><small>Publicité (fausse)</small>`;
 phone.append(e);const h=e.querySelector('h2');let n=-1;R.pvNon=0;const pas=()=>{if(!e.isConnected)return;if(R.pvNon){e.remove();return fin(false)}const p=(now()-t0)/D;if(p>=1){e.remove();return fin(true)}const i=Math.min(2,Math.floor(p*3));if(i!==n){n=i;h.textContent=l[i];if(!calme.matches)h.animate([{transform:'scale(.7)',opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'});beep(440+i*120,.07)}setTimeout(pas,100)};pas()})}
Object.assign(A,{
 async pubv(k){if(!pvCle[k])return;if(!pvPret(k))return no(pvReste(k)?'Prochaine vidéo dans '+dur(pvReste(k)/1e3)+'.':'Pas maintenant.');R.pv=1;let ok=false;try{ok=await(PUBV.reseau||pvFausse)()}catch{}R.pv=0;if(!ok)return beep(220,.12);
  S[pvCle[k]]=now()+PUBV.attente[k];chime();if(k==='can')A.card(1);else A.glaude(1);save()},
 pvnon(){R.pvNon=1}});
