/* ---------- cote Envy ---------- */
function cote(d){const a=cLv();if(d>0)d*=2.5*(1-S.cote/140);/* une belle photo : environ +0,1 de boost */S.cote=Math.max(0,Math.min(100,S.cote+d));if(cLv()>a)notify('en','Boost Envy : '+fois(S.cote),'Tes sponsors paient plus.')}
function conTick(n,dt){if(!open_('en'))return;if(n-S.lastPic>18e4&&S.cote>cMin())S.cote=Math.max(cMin(),S.cote-dt/45);}
const cx=x=>'×'+String(x).replace('.',',');

/* ---------- profil Envy : photo, chiffres, bio, et tout ce qui a été publié ---------- */
const avatar=()=>moi('smile');
const nbA=n=>n>1?'s':'';
function profil(){if(R.pho)return publi();const n=cRaw(),ab=1+Object.keys(S.rel).length;
 return `<div class="scr"><div class="pro"><div class="pav">${avatar()}</div><div class="pst"><div><b>${fmt(S.pics)}</b>photo${nbA(S.pics)}</div><div><b>${fmt(S.f.en)}</b>abonné${nbA(S.f.en)}</div><div><b>${ab}</b>suivi${nbA(ab)}</div></div></div>
 <div class="bio"><b>@${esc(S.name)}</b><p>${TIER[tier()][0]} · ${HOME[S.home][0]}</p><p>${ab>1?`Suivi par Maman et ${ab-1} créateur${nbA(ab-1)}`:'Suivi de près par Maman'}</p><span class="tag">${COTE[n][1]}${n?' · sponsors '+fois(S.cote):''}</span></div>
 ${S.posts.length?`<div class="pics">${S.posts.slice(0,30).map((p,i)=>`<button data-a="photo:${i}" aria-label="Voir la photo">${sfPho(p,.4)}${p.q===3?'<span>★</span>':''}</button>`).join('')}</div>`:'<div class="vide"><b>Aucune photo pour l’instant</b><p>Ton profil est très épuré. Un peu trop.</p><button class="btn" data-a="etab:p">Prendre une photo</button></div>'}</div>`}
