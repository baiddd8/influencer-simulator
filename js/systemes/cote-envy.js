/* ---------- cote Envy ---------- */
function cote(d){const a=cLv();if(d>0)d*=1-S.cote/140;S.cote=Math.max(0,Math.min(100,S.cote+d));if(cLv()>a)notify('en','Ta cote : '+COTE[cLv()][1],'Les marques paient ×'+String(COTM[cLv()]).replace('.',',')+' dans Ghosted.')}
function conTick(n,dt){if(!open_('en'))return;if(n-S.lastPic>18e4&&S.cote>cMin())S.cote=Math.max(cMin(),S.cote-dt/45);
 /* une marque de ton niveau de cote t'écrit toutes les 5 à 8 minutes */
 if(cLv()&&on('gh')&&n>(S.conN||0)&&!S.crisis){if(S.msgs.some(m=>MK[m.k]?.ct&&m.a==null)){S.conN=n+6e4;return}S.conN=n+rnd(5,8)*6e4;push({k:oldest(CT[cLv()]),x:0,o:shuffle([[0,0],[1,0],[2,0]])})}}
const cx=x=>'×'+String(x).replace('.',',');

/* ---------- profil Envy : photo, chiffres, bio, et tout ce qui a été publié ---------- */
const avatar=()=>`<svg viewBox="104 104 152 152" style="background:#ffd23e" aria-hidden="true">${person({h:HOOD[S.home],m:'smile',hat:HAT({},S.home)})}</svg>`;
const nbA=n=>n>1?'s':'';
function profil(){const n=cRaw(),ab=1+Object.keys(S.rel).length;
 return `<div class="scr"><div class="pro"><div class="pav">${avatar()}</div><div class="pst"><div><b>${fmt(S.pics)}</b>photo${nbA(S.pics)}</div><div><b>${fmt(S.f.en)}</b>abonné${nbA(S.f.en)}</div><div><b>${ab}</b>suivi${nbA(ab)}</div></div></div>
 <div class="bio"><b>@${esc(S.name)}</b><p>${TIER[tier()][0]} · ${HOME[S.home][0]}</p><p>${ab>1?`Suivi par Maman et ${ab-1} créateur${nbA(ab-1)}`:'Suivi de près par Maman'}</p><span class="tag">${COTE[n][1]}${n?' · pubs '+cx(COTM[n]):''}</span></div>
 ${S.posts.length?`<div class="pics">${S.posts.map((p,i)=>`<button data-a="photo:${i}" class="${p.q<1?'blur':''}" aria-label="Voir la photo">${scene(p.s)}${p.q===3?'<span>★</span>':''}</button>`).join('')}</div>`:'<div class="vide"><b>Aucune photo pour l’instant</b><p>Ton profil est très épuré. Un peu trop.</p><button class="btn" data-a="etab:p">Prendre une photo</button></div>'}</div>`}
