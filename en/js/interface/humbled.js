/* ========== HUMBLED : UNE LIGNE PAR PERSONNE ==========
   L'essentiel d'un coup d'œil : qui, ce qu'elle fait en ce moment, ce qu'elle rapporte. Le reste est dans sa fiche. */
const EMN={cousin:'Enzo',stage:"Intern",ferme:"Guy with 400 phones",monteur:"Editor",photo:'Camille',casting:"Casting agent",mini:"Thumbnail artist",modo:"Moderator",cm:'Community manager',agent:'Agent Genhar',algo:"Number 7"};
/* son travail en quelques mots */
const EMT={cousin:"Posts on Goldfish",stage:"Posts on Goldfish",ferme:"Clicks on Goldfish",monteur:"Edits the videos you pick",photo:"Takes photos",casting:"Sets up collabs",mini:"Comes up with ideas",modo:"Collects live donations",cm:"Posts on Envy",agent:"Signs the good sponsors",algo:"Gets the app trending"};
/* ce qu'elle fait maintenant */
function emEtat(k){if(S.trs[k])return enRec(k)?S.staff[k]?"New hire on the way":"Arriving soon":"In training";if(S.nomo[k])return"On break";const m=mtLeurs().length;
 if(k==='monteur')return m?(m>1?`Editing ${Math.min(m,mtNb())} videos`:"Editing 1 video"):"Waiting for a video";
 if(k==='mini')return!S.staff.monteur?"Waiting for an editor":mtLibre()>0?"Looking for an idea":"All editors are busy";
 if(k==='photo')return S.film>=FILM()?"Taking a photo":"Waiting for full storage";
 if(k==='modo')return R.live&&!R.live.sp?"Collecting donations":"Waiting for your next live";
 if(k==='casting')return S.cols.some(c=>c.au)?"Collab in progress":"Looking for a creator";
 if(k==='agent'&&adsN()>=2)return"Waiting, enough ads";
 return EMT[k]}
T.eme=emEtat;
/* l'appli où on le voit travailler */
const EMA={agent:'gh',algo:'va'},emApp=k=>EMA[k]||SK[k][3],emNom=k=>({gh:'Ghosted',va:'Vanity'})[emApp(k)]||P[emApp(k)].n;
const emBadge=k=>`<i class="eap">${icon(emApp(k))}</i>`;
const emGain=k=>GESN[k]?gesV(k,tl(k),UNI[k]?1:(S.staff[k]||0)+1)+' '+GESN[k]:"Style gap −20%";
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
 if(g==='cours')return d('co')+`<i data-w="trn:${k}"></i><span>${enRec(k)?"On the way":"In training"}</span><small data-t="trl:${k}"></small></span>`;
 if(g==='max')return d('mx')+"<span>Maxed out</span></span>";if(g==='max0')return d('mx')+"<span>Hired</span></span>";
 if(g==='tard')return d('gr')+`${CADN}<small>${fmt(SK[k][6])} followers</small></span>`;
 if(!ok)return d('gr')+`${CADN}<small>Later</small></span>`;
 return`<button class="btn buy hb" data-a="${g}:${k}" data-can="${g}:${k}"><i data-w="buy:${g}:${k}"></i><span>${g==='staff'?"Hire":"Train"}<b>${g==='staff'?t('price',k):eur(trCost(k))}</b></span><small data-t="wait:${g}:${k}"></small></button>`}
function emCarte(k){const n=S.staff[k]||0,g=emGeste(k),ok=g==='cours'||g.startsWith('max')||g!=='tard'&&huPeut(k,g==='train');
 return`<div class="emp${ok?'':' gris'}"><button class="efi" data-a="${n?'emp':'fiche'}:${k}" aria-label="Find out more: ${EMN[k]}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b>${n||S.trs[k]?`<p data-t="eme:${k}"></p>${on('form')?lvBar(k):''}`:`<p>${EMT[k]}</p>`}<small>${n&&GESN[k]?`${gesV(k)} ${GESN[k]}`:emGain(k)}</small></span></button>${emBouton(k,g,ok)}</div>`}
/* tout le monde sur une seule page, dès le début et toujours dans le même ordre. Un cadenas sur ceux qui viendront plus tard. Seuls ceux qui sont partis pour de bon n'y sont plus */
const emTous=()=>STAFF.map(x=>x[0]).filter(k=>S.staff[k]||!pasLa(k)).map(emCarte).join('');
/* avant de recruter : tout savoir, en touchant la personne */
A.fiche=k=>{const s=SK[k];if(!s)return;sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}</h2><p class="note">${s[2]}</p></div></div><div class="job"><p><b>The job</b>${GESL[k]}</p></div><p class="note">${UNI[k]?"One of a kind: hire once, then 5 trainings.":"A group: 5 people, then one training for everyone."}</p><div class="effs" style="grid-template-columns:1fr 1fr"><div>Each time<b>${emGain(k)}</b></div><div>App<b>${emNom(k)}</b></div></div><button class="btn big" data-a="shut">Got it</button>`)};
