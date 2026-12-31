/* ========== HUMBLED : UNE LIGNE PAR PERSONNE ==========
   L'essentiel d'un coup d'œil : qui, ce qu'elle fait en ce moment, ce qu'elle rapporte. Le reste est dans sa fiche. */
const EMN={cousin:'Enzo',stage:'Stagiaire',ferme:'Gars aux 400 téléphones',monteur:'Monteur',photo:'Camille',casting:'Agent de casting',mini:'Miniaturiste',modo:'Modérateur',cm:'Community manager',agent:'Agent Genhar',algo:'Numéro 7'};
/* son travail en quelques mots */
const EMT={cousin:'Poste sur Goldfish',stage:'Poste sur Goldfish',ferme:'Clique sur Goldfish',monteur:'Monte les vidéos que tu choisis',photo:'Prend des photos',casting:'Organise des collabs',mini:'Trouve des idées',modo:'Ramasse les dons en live',cm:'Publie sur Envy',agent:'Signe les bons sponsos',algo:'Pousse l’appli en tendance'};
/* ce qu'elle fait maintenant */
function emEtat(k){if(S.trn?.k===k)return'En formation, '+dur(S.trn.r);if(S.nomo[k])return'En pause';const m=mtLeurs().length;
 if(k==='monteur')return m?(m>1?`Montent ${Math.min(m,mtNb())} vidéos`:'Monte 1 vidéo'):'Attend une vidéo';
 if(k==='mini')return!S.staff.monteur?'Attend un monteur':mtLibre()>0?'Cherche une idée':'Tous les monteurs sont pris';
 if(k==='photo')return S.film>=FILM()?'Prend une photo':'Attend un stockage plein';
 if(k==='modo')return R.live&&!R.live.sp?'Ramasse les dons':'Attend ton prochain live';
 if(k==='casting')return S.collab?'Collab en cours':'Cherche un créateur';
 if(k==='agent'&&adsN()>=2)return'Attend, assez de pubs';
 return EMT[k]}
T.eme=emEtat;
/* l'appli où on le voit travailler */
const EMA={agent:'gh',algo:'va'},emApp=k=>EMA[k]||SK[k][3],emNom=k=>({gh:'Ghosted',va:'Vanity'})[emApp(k)]||P[emApp(k)].n;
const emBadge=k=>`<i class="eap">${icon(emApp(k))}</i>`;
const emForme=k=>on('form')&&!S.trn&&tl(k)<TMAX(k)&&S.cash>=trCost(k);
function emLigne(k){const n=S.staff[k];
 return`<button class="emp" data-a="emp:${k}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b><p data-t="eme:${k}"></p>${on('form')?lvBar(k):''}</span><span class="go">${GESN[k]?`<b>${gesV(k)}</b><small>${GESN[k]}</small>`:''}${emForme(k)?'<i class="up">↑ Former</i>':''}</span></button>`}
const emGain=k=>GESN[k]?gesV(k,tl(k),UNI[k]?1:(S.staff[k]||0)+1)+' '+GESN[k]:'Écart de style −20 %';
/* deux listes séparées : ceux qui travaillent déjà pour toi, et les nouveaux */
const emListe=l=>{const f=(t,x)=>x.length?`<h3>${t}</h3>${x.map(emRecrue).join('')}`:'';return f('Nouveaux',l.filter(k=>!S.staff[k]))+f('Agrandir ton équipe',l.filter(k=>S.staff[k]))};
function emRecrue(k){const n=S.staff[k]||0;return`<div class="emp${n?' deja':''}"><button class="efi" data-a="fiche:${k}" aria-label="En savoir plus : ${EMN[k]}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}</b>${n?`<p class="dje"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>Tu en as ${n}</p>${on('form')?lvBar(k):''}`:`<p>${EMT[k]}</p>`}<small>${emGain(k)}</small></span></button>${cost('staff',k,t('price',k))}</div>`}
/* avant de recruter : tout savoir, en touchant la personne */
A.fiche=k=>{const s=SK[k];if(!s)return;sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}</h2><p class="note">${s[2]}</p></div></div><div class="job"><p><b>Son travail</b>${GESL[k]}</p></div>${!UNI[k]&&!MAXE[k]?(x=>x?`<p class="note">À ${x}, toute l’équipe rapporte 35 % de plus.</p>`:'')([10,25,50,75].find(x=>x>(S.staff[k]||0))):''}<div class="effs" style="grid-template-columns:1fr 1fr"><div>Son geste<b>${emGain(k)}</b></div><div>Appli<b>${emNom(k)}</b></div></div><button class="btn big" data-a="shut">Compris</button>`)};
