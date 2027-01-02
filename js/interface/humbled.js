/* ========== HUMBLED : UNE LIGNE PAR PERSONNE ==========
   L'essentiel d'un coup d'œil : qui, ce qu'elle fait en ce moment, ce qu'elle rapporte. Le reste est dans sa fiche. */
const EMN={cousin:'Enzo',stage:'Stagiaire',ferme:'Gars aux 400 téléphones',monteur:'Monteur',photo:'Camille',casting:'Agent de casting',mini:'Miniaturiste',modo:'Modérateur',cm:'Community manager',agent:'Agent Genhar',algo:'Numéro 7'};
/* son travail en quelques mots */
const EMT={cousin:'Poste sur Goldfish',stage:'Poste sur Goldfish',ferme:'Clique sur Goldfish',monteur:'Monte les vidéos que tu choisis',photo:'Prend des photos',casting:'Organise des collabs',mini:'Trouve des idées',modo:'Ramasse les dons en live',cm:'Publie sur Envy',agent:'Signe les bons sponsos',algo:'Pousse l’appli en tendance'};
/* ce qu'elle fait maintenant */
function emEtat(k){if(S.trs[k])return enRec(k)?S.staff[k]?'Une recrue arrive':'Arrive bientôt':'En formation';if(S.nomo[k])return'En pause';const m=mtLeurs().length;
 if(k==='monteur')return m?(m>1?`Montent ${Math.min(m,mtNb())} vidéos`:'Monte 1 vidéo'):'Attend une vidéo';
 if(k==='mini')return!S.staff.monteur?'Attend un monteur':mtLibre()>0?'Cherche une idée':'Tous les monteurs sont pris';
 if(k==='photo')return S.film>=FILM()?'Prend une photo':'Attend un stockage plein';
 if(k==='modo')return R.live&&!R.live.sp?'Ramasse les dons':'Attend ton prochain live';
 if(k==='casting')return S.cols.some(c=>c.au)?'Collab en cours':'Cherche un créateur';
 if(k==='agent'&&adsN()>=2)return'Attend, assez de pubs';
 return EMT[k]}
T.eme=emEtat;
/* l'appli où on le voit travailler */
const EMA={agent:'gh',algo:'va'},emApp=k=>EMA[k]||SK[k][3],emNom=k=>({gh:'Ghosted',va:'Vanity'})[emApp(k)]||P[emApp(k)].n;
const emBadge=k=>`<i class="eap">${icon(emApp(k))}</i>`;
const emGain=k=>GESN[k]?gesV(k,tl(k),UNI[k]?1:(S.staff[k]||0)+1)+' '+GESN[k]:'Écart de style −20 %';
/* ---------- pendant les débuts, on suit l'histoire ---------- tout est gris, sauf la personne dont la quête parle.
   Dès que le stagiaire est embauché, tout se débloque et on fait ce qu'on veut */
const huDebut=()=>S.gd>0&&enzLa()&&!(S.gd===GDF&&(S.staff.stage>0||DL.every(k=>k==='ra'||on(k))));
const huPeut=(k,forme)=>{if(k==='cousin'&&gdDeb()&&!mon('gf'))return false;if(!huDebut())return true;const n=S.staff[k]||0;
 if(S.gd<GDF)return k==='cousin'&&(forme?S.gd===7.3&&S.gev>=GEV:!n);
 if(forme)return k==='cousin'&&!tl(k);if(k==='stage')return gSta()||gCur()==='ev'&&!on('ev')&&!S.home&&staffN()<HOME[0][3];
 return!n&&(k==='monteur'&&hdit('g_cmon')||k==='photo'&&hdit('g_ccam'))};
/* un seul bouton par ligne, qui suit les 6 étapes : on recrute, puis on forme */
function emGeste(k){const n=S.staff[k]||0;if(S.trs[k])return'cours';if(S.peak<SK[k][6]&&!n)return'tard';if(!plein(k))return'staff';return on('form')&&tl(k)<TMAX(k)?'train':on('form')?'max':'max0'}
const CADN='<svg class="cad" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/><rect x="4.500" y="10.500" width="15" height="10.500" rx="3" fill="currentColor"/></svg>';
function emBouton(k,g,ok){const n=S.staff[k]||0,d=x=>`<span class="btn buy hb ${x}">`;
 if(g==='cours')return d('co')+`<i data-w="trn:${k}"></i><span>${enRec(k)?'En route':'En formation'}</span><small data-t="trl:${k}"></small></span>`;
 if(g==='max')return d('mx')+'<span>Au maximum</span></span>';if(g==='max0')return d('mx')+'<span>Recruté</span></span>';
 if(g==='tard')return d('gr')+`${CADN}<small>${fmt(SK[k][6])} abonnés</small></span>`;
 if(!ok)return d('gr')+`${CADN}<small>Plus tard</small></span>`;
 return`<button class="btn buy hb" data-a="${g}:${k}" data-can="${g}:${k}"><i data-w="buy:${g}:${k}"></i><span>${g==='staff'?'Recruter':'Former'}<b>${g==='staff'?t('price',k):eur(trCost(k))}</b></span><small data-t="wait:${g}:${k}"></small></button>`}
function emCarte(k){const n=S.staff[k]||0,g=emGeste(k),ok=g==='cours'||g.startsWith('max')||g!=='tard'&&huPeut(k,g==='train');
 return`<div class="emp${ok?'':' gris'}"><button class="efi" data-a="${n?'emp':'fiche'}:${k}" aria-label="En savoir plus : ${EMN[k]}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b>${n||S.trs[k]?`<p data-t="eme:${k}"></p>${on('form')?lvBar(k):''}`:`<p>${EMT[k]}</p>`}<small>${n&&GESN[k]?`${gesV(k)} ${GESN[k]}`:emGain(k)}</small></span></button>${emBouton(k,g,ok)}</div>`}
/* tout le monde sur une seule page, dès le début et toujours dans le même ordre. Un cadenas sur ceux qui viendront plus tard. Seuls ceux qui sont partis pour de bon n'y sont plus */
const emTous=()=>STAFF.map(x=>x[0]).filter(k=>S.staff[k]||!pasLa(k)).map(emCarte).join('');
/* avant de recruter : tout savoir, en touchant la personne */
A.fiche=k=>{const s=SK[k];if(!s)return;sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}</h2><p class="note">${s[2]}</p></div></div><div class="job"><p><b>Son travail</b>${GESL[k]}</p></div><p class="note">${UNI[k]?'Unique : tu le recrutes une fois, puis 5 formations.':'En groupe : 5 personnes, puis une seule formation pour tout le monde.'}</p><div class="effs" style="grid-template-columns:1fr 1fr"><div>Son geste<b>${emGain(k)}</b></div><div>Appli<b>${emNom(k)}</b></div></div><button class="btn big" data-a="shut">Compris</button>`)};
