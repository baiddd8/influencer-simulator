/* ========== HUMBLED : UNE LIGNE PAR PERSONNE ==========
   L'essentiel d'un coup d'œil : qui, ce qu'elle fait en ce moment, ce qu'elle rapporte. Le reste est dans sa fiche.
   L'anneau autour de sa tête tourne quand elle travaille toute seule, et s'arrête quand elle attend. */
const EMN={cousin:'Enzo',stage:'Stagiaire',ferme:'Gars aux 400 téléphones',monteur:'Monteur',photo:'Camille',casting:'Agent de casting',mini:'Miniaturiste',modo:'Modérateur',cm:'Community manager',agent:'Agent Genhar',algo:'Numéro 7'};
/* son travail en quelques mots */
const EMT={cousin:'Poste sur Goldfish',stage:'Poste sur Goldfish',ferme:'Remplit ta jauge ×2',monteur:'Monte les vidéos que tu choisis',photo:'Prend des photos',casting:'Organise des collabs',mini:'Trouve des idées',modo:'Ramasse les dons en live',cm:'Répond aux messages',agent:'Signe les bons sponsos',algo:'Pousse l’appli en tendance'};
/* ce qu'elle fait maintenant : [au travail ?, le texte] */
function emEtat(k){if(S.trn?.k===k)return[0,'En formation, '+dur(S.trn.r)];if(S.nomo[k])return[0,'En pause'];const m=mtLeurs().length;
 if(k==='monteur')return m?[1,m>1?`Montent ${Math.min(m,mtNb())} vidéos`:'Monte 1 vidéo']:[0,'Attend une vidéo'];
 if(k==='mini')return!S.staff.monteur?[0,'Attend un monteur']:mtLibre()>0?[1,'Cherche une idée']:[0,'Tous les monteurs sont pris'];
 if(k==='photo')return S.film>=FILM()?[1,'Prend une photo']:[0,'Attend un stockage plein'];
 if(k==='modo')return R.live&&!R.live.sp?[1,'Ramasse les dons']:[0,'Attend ton prochain live'];
 if(k==='casting')return S.collab?[0,'Collab en cours']:[1,'Cherche un créateur'];
 if(k==='agent'&&adsN()>=2)return[0,'Attend, assez de pubs'];
 return[1,EMT[k]]}
T.eme=k=>emEtat(k)[1];
const emBadge=k=>`<i class="eap">${icon(SK[k][3])}</i>`;
const emForme=k=>on('form')&&!S.trn&&tl(k)<TMAX(k)&&S.cash>=trCost(k);
function emLigne(k){const n=S.staff[k],L=tl(k);
 return`<button class="emp" data-a="emp:${k}"><span class="ava" data-em="${k}" style="--v:${Math.max(1.1,Math.min(4,AU[k]?auT(k):2)).toFixed(1)}s">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b><p data-t="eme:${k}"></p></span><span class="go">${k==='casting'?'':`<b>${prodK(k)}</b>`}${on('form')?`<small class="${emForme(k)?'up':''}">${emForme(k)?'<i aria-label="Formation possible">↑</i> ':''}${L>=TMAX(k)?'Au max':'Niv. '+L}</small>`:''}</span></button>`}
/* l'anneau suit ce que la personne fait, sans redessiner la page */
function emAnneaux(){for(const e of view.querySelectorAll('[data-em]')){const k=e.dataset.em;e.classList.toggle('act',!!emEtat(k)[0]);e.classList.toggle('frm',S.trn?.k===k)}}
const emGain=k=>{const s=SK[k],n=S.staff[k]||0;return k==='casting'?'Écart de style −20 %':'+'+fmt(s[5]*trM(k)*(UNI[k]?1:mile(n))*gearM(s[3])*(s[3]==='ba'?1:glob()),1)+(s[3]==='ba'?' €/s':' abo/s')};
function emRecrue(k){const n=S.staff[k]||0;return`<div class="emp"><button class="efi" data-a="fiche:${k}" aria-label="En savoir plus : ${EMN[k]}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b><p>${EMT[k]}</p><small>${emGain(k)}</small></span></button>${cost('staff',k,t('price',k))}</div>`}
/* avant de recruter : tout savoir, en touchant la personne */
A.fiche=k=>{const s=SK[k];if(!s)return;sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}</h2><p class="note">${s[2]}</p></div></div><div class="job"><p><b>Son travail</b>${GESL[k]}</p></div><div class="effs" style="grid-template-columns:1fr 1fr"><div>En moyenne<b>${emGain(k)}</b></div><div>Appli<b>${P[s[3]].n}</b></div></div><button class="btn big" data-a="shut">Compris</button>`)};
