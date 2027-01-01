/* ========== OXYBED ========== une annonce à la fois, avec une seule photo : la pièce, puis la caméra zoome sur trois détails.
   x, y : le détail dans une pièce de 1600 × 900 · z : le zoom */
const OXD=[
 [[230,545,2.3,'L’ordinateur. Il date.'],[1266,325,3,'L’affiche. Elle cache un trou.'],[1370,660,2.4,'Le lit. Jamais fait.']],
 [[350,540,2.3,'Le robinet. Il goutte en rythme.'],[1465,560,2.2,'Le frigo. Plus décoré que rempli.'],[1140,790,3,'Les cartons à pizza. Compris.']],
 [[1237,310,2.6,'L’enseigne. Impossible à éteindre.'],[405,620,1.9,'La plante. Elle était là avant.'],[1390,640,2.3,'Le canapé. Une place sur trois est confortable.']],
 [[1150,200,2,'Les spots. Même au petit-déjeuner.'],[330,470,1.9,'L’escalier. Il ne mène nulle part.'],[1430,680,2.2,'Le fauteuil. On ne s’en relève pas.']],
 [[230,540,2,'Le van. Les clés sont en option.'],[1365,720,2.6,'Le flamant. Il reste.'],[1200,330,2.1,'La lune. À crédit, elle aussi.']],
 [[270,480,2,'Le bonsaï. Plus vieux que le notaire.'],[850,330,2.4,'Les voisins. Ils ne dorment pas non plus.'],[1190,640,2.3,'La table basse. Prix haut.']]];
/* le cadre de la caméra : l'image dépasse un peu de chaque côté, et on ne sort jamais du décor */
function oxVue(i,p){if(!p)return'none';const[x,y,z]=OXD[i][p-1],b=(v,a,c)=>Math.max(a,Math.min(c,v));return`translate(${(b(.5-x/1600*z,.95-z,.05)*100).toFixed(2)}%,${(b(.5-y/900*z,1-z,0)*100).toFixed(2)}%) scale(${z})`}
const oxP=i=>(R.ox||{})[i]||0;
const oxPho=i=>{const p=oxP(i);return`<div class="oxg" data-ox="${i}"><button data-a="oxn:${i}" aria-label="Photo suivante"><span class="oxi" style="transform:${oxVue(i,p)}">${ART.lieu(i,clr(),{fmt:'sa'})}</span></button><p class="oxc" aria-live="polite">${p?OXD[i][p-1][3]:''}</p><span class="oxd" aria-hidden="true">${mk(4,k=>`<i class="${k===p?'on':''}"></i>`)}</span></div>`};
/* change de photo sans rien redessiner : la caméra glisse et zoome */
function oxVa(i,d){R.ox=R.ox||{};const p=R.ox[i]=(oxP(i)+d+4)%4;for(const g of phone.querySelectorAll(`.oxg[data-ox="${i}"]`)){g.querySelector('.oxi').style.transform=oxVue(i,p);txt(g.querySelector('.oxc'),p?OXD[i][p-1][3]:'');[...g.querySelectorAll('.oxd i')].forEach((e,k)=>e.classList.toggle('on',k===p))}beep(p?660:520,.05)}
Object.assign(A,{oxn(i,e,b){if(now()-(R.oxS||0)<400)return;const r=b?.getBoundingClientRect?.();oxVa(+i,e?.detail&&r&&e.clientX<r.left+r.width*.3?-1:1)},oxv(i){sheet(`<div class="oxs">${oxPho(+i)}<h2>${HOME[i][0]}</h2><p class="note">${HOME[i][1]}</p>${oxPil(+i)}${+i>S.home+1?`<p class="oxk">${CADN}<span>D’abord : ${HOME[i-1][0]}</span></p>`:''}</div><button class="btn big" data-a="shut">Fermer</button>`)}});
/* glisser le doigt sur la photo, comme dans une galerie */
addEventListener('pointerdown',e=>{const g=e.target.closest?.('.oxg');R.oxT=g?{i:+g.dataset.ox,x:e.clientX,y:e.clientY}:null},true);
addEventListener('pointerup',e=>{const t=R.oxT;R.oxT=null;if(!t)return;const dx=e.clientX-t.x;if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(e.clientY-t.y)){R.oxS=now();oxVa(t.i,dx<0?1:-1)}},true);
const oxH=h=>Math.floor(h)+' h'+(h%1?' 30':'');
const oxPil=(i,neuf)=>`<div class="oxp"><i class="po">${HOME[i][3]} places${pic('eq')}</i><i class="po">${oxH(HOME[i][4])} hors ligne${pic('ho')}</i>${neuf?`<u></u><i class="po pos">+12 %${pic('ab')}</i><i class="po pos">+6 %${pic('ar')}</i>`:''}</div>`;
/* les logements suivants : on peut les visiter, mais un cadenas reste dessus tant qu'on n'a pas celui d'avant */
const oxLig=i=>`<button class="oxm non" data-a="oxv:${i}"><span class="oxt">${ART.lieu(i,clr(),{fmt:'sa'})}<i>${CADN}</i></span><span><b>${HOME[i][0]}</b><small>${eur(HOME[i][2])}</small><span class="oxp"><i class="po">${HOME[i][3]} places${pic('eq')}</i></span></span></button>`;
function oxyV(){const n=S.home+1,h=HOME[n],ici=HOME[S.home],q=HOME.length-1-n;
 const chez=h?`<h3>Chez toi</h3><button class="oxm" data-a="oxv:${S.home}"><span class="oxt">${ART.lieu(S.home,clr(),{fmt:'sa'})}</span><span><b>${ici[0]}</b>${oxPil(S.home)}</span></button>`
  :`<article class="oxa">${oxPho(S.home)}<div class="oxl"><h3>${ici[0]}</h3><p class="note">${ici[1]}</p>${oxPil(S.home)}<p class="oxu">Tu habites ici</p></div></article>`;
 return`<section class="screen">${head('ev','Oxybed',sous())}<div class="list oxy">${h?`<article class="oxa">${oxPho(n)}<div class="oxl"><h3>${h[0]}</h3><p class="note">${h[1]}</p>${oxPil(n,1)}<div class="oxb"><p><b>${eur(h[2])}</b><small data-t="wait:home:${n}"></small></p><button class="btn buy" data-a="move:${n}" data-can="home:${n}"><i data-w="buy:home:${n}"></i><span>Emménager</span></button></div></div></article>`:''}${chez}${q>0?`<h3>Plus tard</h3><div class="oxn">${HOME.slice(n+1).map((x,k)=>oxLig(n+1+k)).join('')}</div>`:''}<h3>Tes récompenses</h3><p class="note oxr">Chaque plaque ajoute <i class="po pos">+3 %${pic('ar')}</i> pour toujours.</p><div class="case">${PLQ.map((p,i)=>`<div class="${i<S.plq?'':'non'}"><svg viewBox="-1 -1 28 42" aria-hidden="true">${plaque(i,i>=S.plq)}</svg>${i<S.plq?p[1]:'À '+fmt(p[0])}</div>`).join('')}</div></div></section>`}
