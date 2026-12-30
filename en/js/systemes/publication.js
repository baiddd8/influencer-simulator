/* ========== ENVY : LE FIL DE TES PHOTOS ==========
   On touche une photo du profil, et on fait défiler toutes les autres. Chaque publication montre qui, où, la photo, les likes, le nombre de commentaires et la légende.
   Rien n'est tiré au hasard à l'affichage : une même photo garde toujours les mêmes chiffres. */
const PUL={plage:"The beach, freezing",montagne:"All the way up",nuit:"Downtown, too late",toit:"A forbidden rooftop",salle:"The gym, 4 minutes",avion:"Somewhere up above",courses:"Dairy aisle",concert:"Near the restrooms",voiture:"In the parking lot",lit:"Bed, 2:20 PM"};
const puLieu=s=>{const l=String(s).split(':')[1]||'';return PUL[l]||(l[0]==='h'?"At home":LIEUX[l]?.n||"On a shoot")};
const puH=(p,k=0)=>[...(p.s+(p.c||'')+k)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const puLikes=p=>Math.max(3,Math.round(p.f*(6+puH(p)%7)*(p.q===3?1.5:p.q<1?.4:1)));
const puCom=p=>Math.max(1,Math.round(puLikes(p)*(.01+puH(p,1)%30/1e3)));
const PUI={c:'<path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z"/>',b:'<path d="M4 6h24v17H16l-8 6v-6H4z"/>'};
const puIc=(k,on)=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="${on?'on':''}">${PUI[k]}</svg>`;
const puAge=t=>{const s=(now()-t)/1e3;return s<60?"just now":"last "+(s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j')};
/* en haut de la photo : toi, et l'autre influenceur si c'est une collab, avec les deux pastilles */
function puTete(p){const g=String(p.s).split(':')[3],l=g?g.split(','):[],co=l.filter(k=>CRK.includes(k)),av_=l.filter(k=>!CRK.includes(k)),et=l=>l.map(sfQui).join(" and ");
 return`<header><span class="pas2">${[avatar(),...co.map(k=>visage(k))].map(x=>`<i>${x}</i>`).join('')}</span><div><b>@${esc(S.name)}${co.length>1?', '+co.slice(0,-1).map(sfQui).join(', '):''}${co.length?" and "+sfQui(co.at(-1)):''}${av_.length?` <em>with ${et(av_)}</em>`:''}</b><p>${puLieu(p.s)}${p.t?' · '+puAge(p.t):''}</p></div></header>`}
function puArt(p,i){const m=p.m|0,n=puLikes(p)+(m&1);
 return`<article data-i="${i}">${puTete(p)}<div class="gph">${sfPho(p)}</div>
 <div class="pac"><button data-a="plike:${i}" aria-pressed="${!!(m&1)}" aria-label="Like your photo">${puIc('c',m&1)}</button><span class="pnb">${puIc('b')}${fmt(puCom(p))}</span><span class="tag">${p.q===3?"★ Perfect selfie":p.q>1?"Decent selfie":"Bad, but proud of it"} · +${fmt(p.f)} followers</span></div>
 <p class="pli">${m&1?"Liked by <b>you</b>, obviously, and":"Liked by <b>Mom</b> and"} <b>${fmt(Math.max(1,n-1))} others</b></p>
 <p class="ple"><b>@${esc(S.name)}</b> ${esc(p.c||"No caption. Mysterious.")}</p></article>`}
const publi=()=>`<button class="pbk" data-a="photos"><span aria-hidden="true">‹</span> Your profile</button><div class="scr pub">${R.pho.map(puArt).join('')}</div>`;
Object.assign(A,{
 /* la liste est figée à l'ouverture : une photo de Camille ne décale pas ce que tu regardes */
 photo(i){if(!S.posts[i])return;R.phy=view.querySelector('.scr')?.scrollTop||0;R.pho=S.posts.slice(0,30);R.etab='o';show('en');const l=view.querySelector('.scr'),a=l?.querySelector(`[data-i="${i}"]`);if(a)l.scrollTop=a.offsetTop;beep(560,.04)},
 photos(){R.pho=null;show('en');const l=view.querySelector('.scr');if(l)l.scrollTop=R.phy||0},
 plike(i){const p=R.pho?.[i],a=view.querySelector(`.pub [data-i="${i}"]`);if(!p||!a)return;p.m=p.m?0:1;beep(p.m?880:440,.05);a.outerHTML=puArt(p,i);save()}});
