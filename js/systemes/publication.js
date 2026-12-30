/* ========== ENVY : UNE PHOTO EN DÉTAIL ==========
   La publication complète : qui, où, la photo, les likes, la légende et les commentaires.
   Rien n'est tiré au hasard à l'affichage : une même photo garde toujours les mêmes likes et les mêmes commentaires. */
const PUL={plage:'La plage, 14 degrés',montagne:'Tout en haut',nuit:'En ville, trop tard',toit:'Un toit interdit',salle:'La salle, 4 minutes',avion:'Quelque part au-dessus',courses:'Rayon frais',concert:'Près des toilettes',voiture:'Sur le parking',lit:'Le lit, 14 h 20'};
const puLieu=s=>{const l=String(s).split(':')[1]||'';return PUL[l]||(l[0]==='h'?'À la maison':'En tournage')};
const puH=(p,k=0)=>[...(p.s+(p.c||'')+k)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const puLikes=p=>Math.max(3,Math.round(p.f*(6+puH(p)%7)*(p.q===3?1.5:p.q<1?.4:1)));
/* ce que les gens écrivent, selon la photo : {qui: [phrases]}. « x » veut dire n'importe qui */
const PUC={
 maman:{ok:['Magnifique mon cœur. Tu as mangé ?','Je l’ai imprimée. En format poster.','Quelle star, sur mon petit téléphone 😍'],ko:['Je ne vois rien mais bravo','C’est toi, à gauche ? À droite ?','Superbe ! C’est un coucher de soleil ?']},
 mamie:{ok:['Bonjour, je cherche la météo','Très joli. Comment on éteint ?'],ko:['Mes lunettes ou ta photo ?','Je vois flou aussi, c’est l’âge']},
 lecteur:{ok:['Je l’ai mise en fond d’écran au travail','Premier !! (je suis 4 000e)'],ko:['L’art moderne me dépasse','J’ai liké par politesse']},
 lectrice:{ok:['La lumière. LA LUMIÈRE.','Je zoome depuis dix minutes'],ko:['Mon chien prend de meilleures photos','C’est voulu ? Dis que c’est voulu']},
 client:{ok:['Sympa. Vous livrez ?','Je voulais un kebab, je reste'],ko:['Remboursez','Une étoile. Le cadre était en retard.']},
 voisine:{ok:['Belle photo. Baisse la musique.','C’est mon balcon derrière ?'],ko:['J’entends que tu l’as ratée d’ici','Même flou, je te reconnais. La poubelle, c’est jeudi.']},
 x:{ok:['On fait la même demain ?','Tu m’as piqué ma pose','Je like, par pure jalousie','Validé par mon équipe de moi-même','J’en ai fait 200, tu en postes une. Respect.'],ko:['Je t’offre un trépied','Mon stagiaire pleure','C’est une énigme ?','On a tous eu un pouce, courage','Supprime. Non, garde. Non, supprime.']}};
const PUA=['On avait dit pas de photo','J’avais les yeux fermés, merci','Merci de m’avoir coupé une oreille','Trop bien, on remet ça !','Je veux 10 % des likes'];
/* quatre commentaires : la personne sur la photo, puis Maman, puis des gens qui passaient par là */
function puComs(p){const g=String(p.s).split(':')[3],av_=g?g.split(','):[],ko=p.q<1?'ko':'ok',L=[],vus=new Set();
 const met=(k,l,i)=>{if(!k||vus.has(k)||!l||!ART.PERSOS[k])return;vus.add(k);L.push({k,t:l[puH(p,i)%l.length],n:Math.max(1,Math.round(puLikes(p)*(.02+puH(p,i+9)%40/1e3)/(L.length+1)))})};
 av_.forEach((k,i)=>met(k,k==='maman'||k==='mamie'?PUC[k][ko]:PUA,i));met('maman',PUC.maman[ko],3);
 const cr=CRK.filter(k=>!['oeuf','banane','pif'].includes(k)),l=['mamie','lecteur','lectrice','client','voisine',...cr];
 for(let i=0;i<9&&L.length<4;i++){const k=l[(puH(p,i+20))%l.length];met(k,(PUC[k]||PUC.x)[ko],i+30)}
 return L.sort((a,b)=>b.n-a.n)}
const PUI={c:'<path d="M16 28C-6 14 8-2 16 9c8-11 22 5 0 19z"/>',b:'<path d="M4 6h24v17H16l-8 6v-6H4z"/>'};
const puIc=(k,on)=>`<svg viewBox="0 0 32 32" aria-hidden="true" class="${on?'on':''}">${PUI[k]}</svg>`;
const puAge=t=>{const s=(now()-t)/1e3;return s<60?'à l’instant':'il y a '+(s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+' j')};
function publi(p){const i=S.posts.indexOf(p),C=puComs(p),g=String(p.s).split(':')[3],m=p.m|0,n=puLikes(p)+(m&1);
 return`<div class="scr pub"><button class="pbk" data-a="photos"><span aria-hidden="true">‹</span> Toutes tes photos</button>
 <header><span class="ava">${avatar()}</span><div><b>@${esc(S.name)}${g?` <i>avec ${g.split(',').map(sfQui).join(' et ')}</i>`:''}</b><p>${puLieu(p.s)}${p.t?' · '+puAge(p.t):''}</p></div></header>
 <div class="gph">${sfPho(p)}</div>
 <div class="pac"><button data-a="plike:0" aria-pressed="${!!(m&1)}" aria-label="Aimer ta photo">${puIc('c',m&1)}</button><button data-a="pcom" aria-label="Voir les commentaires">${puIc('b')}</button><span class="tag">${p.q===3?'★ Selfie parfait':p.q>1?'Selfie correct':'Ratée, mais assumée'} · +${fmt(p.f)} abonnés</span></div>
 <p class="pli">${m&1?'Aimé par <b>toi</b>, évidemment, et':'Aimé par <b>Maman</b> et'} <b>${fmt(Math.max(1,n-1))} autres</b></p>
 <p class="ple"><b>@${esc(S.name)}</b> ${esc(p.c||'Sans légende. Le mystère.')}</p>
 <h3 id="pcm">Commentaires les plus aimés</h3>
 ${C.map((c,q)=>{const o=m>>(q+1)&1;return`<div class="pco"><span class="ava">${visage(c.k)}</span><div><b>${sfQui(c.k)}</b><p>${c.t}</p></div><button data-a="plike:${q+1}" aria-pressed="${!!o}" aria-label="Aimer ce commentaire">${puIc('c',o)}<small>${fmt(c.n+o)}</small></button></div>`}).join('')}
 <nav>${i>0?`<button class="btn" data-a="photo:${i-1}">Plus récente</button>`:'<span></span>'}${i>=0&&i<Math.min(29,S.posts.length-1)?`<button class="btn" data-a="photo:${i+1}">Plus ancienne</button>`:''}</nav></div>`}
Object.assign(A,{
 photo(i){const p=S.posts[i];if(!p)return;if(!R.pho)R.phy=view.querySelector('.scr')?.scrollTop||0;R.pho=p;R.etab='o';show('en');const l=view.querySelector('.scr');if(l)l.scrollTop=0;beep(560,.04)},
 photos(){R.pho=null;show('en');const l=view.querySelector('.scr');if(l)l.scrollTop=R.phy||0},
 plike(b){const p=R.pho;if(!p)return;p.m=(p.m|0)^(1<<+b);beep(p.m>>+b&1?880:440,.05);save();show('en')},
 pcom(){$('pcm')?.scrollIntoView({behavior:calme.matches?'auto':'smooth',block:'start'})}});
