/* ========== LA SÉRIE : revenir chaque jour ==========
   Chaque jour où le joueur ouvre le jeu, l'algorithme l'aime un peu plus. Un jour raté retire un cran, jamais tout.
   S.jr : d = numéro du dernier jour de jeu, n = crans */
const SMAX=7,SPAS=.02;                                     /* crans maximum, abonnés en plus par cran */
const serM=()=>1+SPAS*S.jr.n;
const jourN=()=>{const d=new Date(now());return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
/* à appeler souvent : ne fait quelque chose qu'au premier passage de la journée. Renvoie 1 ce jour-là (sauf le tout premier) */
function serTick(){const s=S.jr,j=jourN();if(s.d===j)return 0;const rate_=j-s.d-1,neuf=!s.d||j<s.d;s.d=j;
 s.n=neuf?Math.max(1,s.n):rate_?Math.max(1,s.n-rate_):Math.min(SMAX,s.n+1);s.r=neuf?0:rate_;return neuf?0:1}
const serT=()=>S.jr.r?["The algorithm kinda forgot you",`${S.jr.r>1?S.jr.r+" missed days":"One missed day"}. You still get +${pct(SPAS*S.jr.n)} followers everywhere.`]
 :["You come back every day",`The algorithm loves it: +${pct(SPAS*S.jr.n)} followers everywhere.`];
/* le bloc dans Vanity */
const serC=()=>`<h3>Your streak</h3><div class="ser"><div class="serp" role="img" aria-label="${S.jr.n} out of ${SMAX}">${mk(SMAX,i=>`<i class="${i<S.jr.n?'on':''}"></i>`)}</div><b>+${pct(SPAS*S.jr.n)} followers everywhere</b><p class="note">${S.jr.n<SMAX?`Come back tomorrow: +${pct(SPAS*(S.jr.n+1))}.`:"That’s the max."} Missing a day costs you one notch.</p></div>`;
