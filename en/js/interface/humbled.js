/* ========== HUMBLED : UNE LIGNE PAR PERSONNE ==========
   L'essentiel d'un coup d'œil : qui, ce qu'elle fait en ce moment, ce qu'elle rapporte. Le reste est dans sa fiche. */
const EMN={cousin:'Enzo',stage:"Intern",ferme:"Guy with 400 phones",monteur:"Editor",photo:'Camille',casting:"Casting agent",mini:"Thumbnail artist",modo:"Moderator",cm:'Community manager',agent:'Agent Genhar',algo:"Number 7"};
/* son travail en quelques mots */
const EMT={cousin:"Posts on Goldfish",stage:"Posts on Goldfish",ferme:"Fills your gauge ×2",monteur:"Edits the videos you pick",photo:"Takes photos",casting:"Sets up collabs",mini:"Comes up with ideas",modo:"Collects live donations",cm:"Posts on Envy",agent:"Signs the good sponsors",algo:"Gets the app trending"};
/* ce qu'elle fait maintenant */
function emEtat(k){if(S.trn?.k===k)return"In training, "+dur(S.trn.r);if(S.nomo[k])return"On break";const m=mtLeurs().length;
 if(k==='monteur')return m?(m>1?`Editing ${Math.min(m,mtNb())} videos`:"Editing 1 video"):"Waiting for a video";
 if(k==='mini')return!S.staff.monteur?"Waiting for an editor":mtLibre()>0?"Looking for an idea":"All editors are busy";
 if(k==='photo')return S.film>=FILM()?"Taking a photo":"Waiting for full storage";
 if(k==='modo')return R.live&&!R.live.sp?"Collecting donations":"Waiting for your next live";
 if(k==='casting')return S.collab?"Collab in progress":"Looking for a creator";
 if(k==='agent'&&adsN()>=2)return"Waiting, enough ads";
 return EMT[k]}
T.eme=emEtat;
/* l'appli où on le voit travailler */
const EMA={agent:'gh',algo:'va'},emApp=k=>EMA[k]||SK[k][3],emNom=k=>({gh:'Ghosted',va:'Vanity'})[emApp(k)]||P[emApp(k)].n;
const emBadge=k=>`<i class="eap">${icon(emApp(k))}</i>`;
const emForme=k=>on('form')&&!S.trn&&tl(k)<TMAX(k)&&S.cash>=trCost(k);
function emLigne(k){const n=S.staff[k];
 return`<button class="emp" data-a="emp:${k}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}${n>1?` <em>×${n}</em>`:''}</b><p data-t="eme:${k}"></p>${on('form')?lvBar(k):''}</span><span class="go">${GESN[k]?`<b>${gesV(k)}</b><small>${GESN[k]}</small>`:''}${emForme(k)?"<i class=\"up\">↑ Train</i>":''}</span></button>`}
const emGain=k=>GESN[k]?gesV(k,tl(k),UNI[k]?1:(S.staff[k]||0)+1)+' '+GESN[k]:"Style gap −20%";
/* deux listes séparées : ceux qui travaillent déjà pour toi, et les nouveaux */
const emListe=l=>{const f=(t,x)=>x.length?`<h3>${t}</h3>${x.map(emRecrue).join('')}`:'';return f("New",l.filter(k=>!S.staff[k]))+f("Grow your team",l.filter(k=>S.staff[k]))};
function emRecrue(k){const n=S.staff[k]||0;return`<div class="emp${n?' deja':''}"><button class="efi" data-a="fiche:${k}" aria-label="Learn more: ${EMN[k]}"><span class="ava">${mug(k)}${emBadge(k)}</span><span class="ein"><b>${EMN[k]}</b>${n?`<p class="dje"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>You have ${n}</p>${on('form')?lvBar(k):''}`:`<p>${EMT[k]}</p>`}<small>${emGain(k)}</small></span></button>${cost('staff',k,t('price',k))}</div>`}
/* avant de recruter : tout savoir, en touchant la personne */
A.fiche=k=>{const s=SK[k];if(!s)return;sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}</h2><p class="note">${s[2]}</p></div></div><div class="job"><p><b>The job</b>${GESL[k]}</p></div>${!UNI[k]&&!MAXE[k]?(x=>x?`<p class="note">At ${x}, the whole team earns 35% more.</p>`:'')([10,25,50,75].find(x=>x>(S.staff[k]||0))):''}<div class="effs" style="grid-template-columns:1fr 1fr"><div>The move<b>${emGain(k)}</b></div><div>App<b>${emNom(k)}</b></div></div><button class="btn big" data-a="shut">Got it</button>`)};
