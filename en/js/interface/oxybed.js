/* ========== OXYBED ========== une annonce à la fois, avec une seule photo : la pièce, puis la caméra zoome sur trois détails.
   x, y : le détail dans une pièce de 1600 × 900 · z : le zoom */
const OXD=[
 [[230,545,2.3,"The computer. It’s seen things."],[1266,325,3,"The poster. It’s hiding a hole."],[1370,660,2.4,"The bed. Never made."]],
 [[350,540,2.3,"The tap. It drips in rhythm."],[1465,560,2.2,"The fridge. More decorated than full."],[1140,790,3,"The pizza boxes. Included."]],
 [[1237,310,2.6,"The neon sign. Impossible to turn off."],[405,620,1.9,"The plant. It was here first."],[1390,640,2.3,"The sofa. One seat in three is comfortable."]],
 [[1150,200,2,"The spotlights. Even at breakfast."],[330,470,1.9,"The stairs. They lead nowhere."],[1430,680,2.2,"The armchair. Nobody gets back up."]],
 [[230,540,2,"The van. Keys are optional."],[1365,720,2.6,"The flamingo. It’s staying."],[1200,330,2.1,"The moon. Also on credit."]],
 [[270,480,2,"The bonsai. Older than the lawyer."],[850,330,2.4,"The neighbors. They don’t sleep either."],[1190,640,2.3,"The low table. High price."]]];
/* le cadre de la caméra : l'image dépasse un peu de chaque côté, et on ne sort jamais du décor */
function oxVue(i,p){if(!p)return'none';const[x,y,z]=OXD[i][p-1],b=(v,a,c)=>Math.max(a,Math.min(c,v));return`translate(${(b(.5-x/1600*z,.95-z,.05)*100).toFixed(2)}%,${(b(.5-y/900*z,1-z,0)*100).toFixed(2)}%) scale(${z})`}
const oxP=i=>(R.ox||{})[i]||0;
const oxPho=i=>{const p=oxP(i);return`<div class="oxg" data-ox="${i}"><button data-a="oxn:${i}" aria-label="Next photo"><span class="oxi" style="transform:${oxVue(i,p)}">${ART.lieu(i,clr(),{fmt:'sa'})}</span></button><p class="oxc" aria-live="polite">${p?OXD[i][p-1][3]:''}</p><span class="oxd" aria-hidden="true">${mk(4,k=>`<i class="${k===p?'on':''}"></i>`)}</span></div>`};
/* change de photo sans rien redessiner : la caméra glisse et zoome */
function oxVa(i,d){R.ox=R.ox||{};const p=R.ox[i]=(oxP(i)+d+4)%4;for(const g of phone.querySelectorAll(`.oxg[data-ox="${i}"]`)){g.querySelector('.oxi').style.transform=oxVue(i,p);txt(g.querySelector('.oxc'),p?OXD[i][p-1][3]:'');[...g.querySelectorAll('.oxd i')].forEach((e,k)=>e.classList.toggle('on',k===p))}beep(p?660:520,.05)}
Object.assign(A,{oxn(i,e,b){if(now()-(R.oxS||0)<400)return;const r=b?.getBoundingClientRect?.();oxVa(+i,e?.detail&&r&&e.clientX<r.left+r.width*.3?-1:1)},oxv(i){sheet(`<div class="oxs">${oxPho(+i)}<h2>${HOME[i][0]}</h2><p class="note">${HOME[i][1]}</p>${oxPil(+i)}${+i>S.home+1?`<p class="oxk">${CADN}<span>First: ${HOME[i-1][0]}</span></p>`:''}</div><button class="btn big" data-a="shut">Close</button>`)}});
/* glisser le doigt sur la photo, comme dans une galerie */
addEventListener('pointerdown',e=>{const g=e.target.closest?.('.oxg');R.oxT=g?{i:+g.dataset.ox,x:e.clientX,y:e.clientY}:null},true);
addEventListener('pointerup',e=>{const t=R.oxT;R.oxT=null;if(!t)return;const dx=e.clientX-t.x;if(Math.abs(dx)>28&&Math.abs(dx)>Math.abs(e.clientY-t.y)){R.oxS=now();oxVa(t.i,dx<0?1:-1)}},true);
const oxH=h=>Math.floor(h)+' h'+(h%1?' 30':'');
const oxPil=(i,neuf)=>`<div class="oxp"><i class="po">${HOME[i][3]} spots${pic('eq')}</i><i class="po">${oxH(HOME[i][4])} offline${pic('ho')}</i>${neuf?`<u></u><i class="po pos">+12%${pic('ab')}</i><i class="po pos">+6%${pic('ar')}</i>`:''}</div>`;
/* les logements suivants : on peut les visiter, mais un cadenas reste dessus tant qu'on n'a pas celui d'avant */
const oxLig=i=>`<button class="oxm non" data-a="oxv:${i}"><span class="oxt">${ART.lieu(i,clr(),{fmt:'sa'})}<i>${CADN}</i></span><span><b>${HOME[i][0]}</b><small>${eur(HOME[i][2])}</small><span class="oxp"><i class="po">${HOME[i][3]} spots${pic('eq')}</i></span></span></button>`;
function oxyV(){const n=S.home+1,h=HOME[n],ici=HOME[S.home],q=HOME.length-1-n;
 const chez=h?`<h3>Your place</h3><button class="oxm" data-a="oxv:${S.home}"><span class="oxt">${ART.lieu(S.home,clr(),{fmt:'sa'})}</span><span><b>${ici[0]}</b>${oxPil(S.home)}</span></button>`
  :`<article class="oxa">${oxPho(S.home)}<div class="oxl"><h3>${ici[0]}</h3><p class="note">${ici[1]}</p>${oxPil(S.home)}<p class="oxu">You live here</p></div></article>`;
 return`<section class="screen">${head('ev','Oxybed',sous())}<div class="list oxy">${h?`<article class="oxa">${oxPho(n)}<div class="oxl"><h3>${h[0]}</h3><p class="note">${h[1]}</p>${oxPil(n,1)}<div class="oxb"><p><b>${eur(h[2])}</b><small data-t="wait:home:${n}"></small></p><button class="btn buy" data-a="move:${n}" data-can="home:${n}"><i data-w="buy:home:${n}"></i><span>Move in</span></button></div></div></article>`:''}${chez}${q>0?`<h3>Later</h3><div class="oxn">${HOME.slice(n+1).map((x,k)=>oxLig(n+1+k)).join('')}</div>`:''}<h3>Your awards</h3><p class="note oxr">Each plaque adds <i class="po pos">+3%${pic('ar')}</i> forever.</p><div class="case">${PLQ.map((p,i)=>`<div class="${i<S.plq?'':'non'}"><svg viewBox="-1 -1 28 42" aria-hidden="true">${plaque(i,i>=S.plq)}</svg>${i<S.plq?p[1]:"At "+fmt(p[0])}</div>`).join('')}</div></div></section>`}
