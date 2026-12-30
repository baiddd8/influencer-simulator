/* ========== ENVY : UNE PHOTO EN DÉTAIL ==========
   La publication complète : qui, où, la photo, les likes, le nombre de commentaires et la légende.
   Rien n'est tiré au hasard à l'affichage : une même photo garde toujours les mêmes chiffres. */
const PUL={plage:'La plage, 14 degrés',montagne:'Tout en haut',nuit:'En ville, trop tard',toit:'Un toit interdit',salle:'La salle, 4 minutes',avion:'Quelque part au-dessus',courses:'Rayon frais',concert:'Près des toilettes',voiture:'Sur le parking',lit:'Le lit, 14 h 20'};
const puLieu=s=>{const l=String(s).split(':')[1]||'';return PUL[l]||(l[0]==='h'?'À la maison':'En tournage')};
const puH=(p,k=0)=>[...(p.s+(p.c||'')+k)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const puLikes=p=>Math.max(3,Math.round(p.f*(6+puH(p)%7)*(p.q===3?1.5:p.q<1?.4:1)));
const puCom=p=>Math.max(1,Math.round(puLikes(p)*(.01+puH(p,1)%30/1e3)));
const PUI={c:'<path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z"/>',b:'<path d="M4 6h24v17H16l-8 6v-6H4z"/>'};
const puIc=(k,on)=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="${on?'on':''}">${PUI[k]}</svg>`;
const puAge=t=>{const s=(now()-t)/1e3;return s<60?'à l’instant':'il y a '+(s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j')};
function publi(p){const i=S.posts.indexOf(p),g=String(p.s).split(':')[3],m=p.m|0,n=puLikes(p)+(m&1);
 return`<div class="scr pub"><button class="pbk" data-a="photos"><span aria-hidden="true">‹</span> Toutes tes photos</button>
 <header><span class="ava">${avatar()}</span><div><b>@${esc(S.name)}${g?` <i>avec ${g.split(',').map(sfQui).join(' et ')}</i>`:''}</b><p>${puLieu(p.s)}${p.t?' · '+puAge(p.t):''}</p></div></header>
 <div class="gph">${sfPho(p)}</div>
 <div class="pac"><button data-a="plike" aria-pressed="${!!(m&1)}" aria-label="Aimer ta photo">${puIc('c',m&1)}</button><span class="pnb">${puIc('b')}${fmt(puCom(p))}</span><span class="tag">${p.q===3?'★ Selfie parfait':p.q>1?'Selfie correct':'Ratée, mais assumée'} · +${fmt(p.f)} abonnés</span></div>
 <p class="pli">${m&1?'Aimé par <b>toi</b>, évidemment, et':'Aimé par <b>Maman</b> et'} <b>${fmt(Math.max(1,n-1))} autres</b></p>
 <p class="ple"><b>@${esc(S.name)}</b> ${esc(p.c||'Sans légende. Le mystère.')}</p>
 <nav>${i>0?`<button class="btn" data-a="photo:${i-1}">Plus récente</button>`:'<span></span>'}${i>=0&&i<Math.min(29,S.posts.length-1)?`<button class="btn" data-a="photo:${i+1}">Plus ancienne</button>`:''}</nav></div>`}
Object.assign(A,{
 photo(i){const p=S.posts[i];if(!p)return;if(!R.pho)R.phy=view.querySelector('.scr')?.scrollTop||0;R.pho=p;R.etab='o';show('en');const l=view.querySelector('.scr');if(l)l.scrollTop=0;beep(560,.04)},
 photos(){R.pho=null;show('en');const l=view.querySelector('.scr');if(l)l.scrollTop=R.phy||0},
 plike(){const p=R.pho;if(!p)return;p.m=p.m?0:1;beep(p.m?880:440,.05);save();show('en')}});
