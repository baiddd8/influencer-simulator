/* ========== CALQUES : ne redessiner que ce qui bouge ==========
   Un décor est un seul grand dessin. Dès qu'un néon clignotait, le téléphone redessinait toute la pièce, à chaque image.
   Ici, on range les mêmes éléments, dans le même ordre, dans plusieurs calques posés l'un sur l'autre : ce qui ne bouge pas
   est dessiné une seule fois et gardé en mémoire, ce qui bouge a son petit calque à lui. À l'image, rien ne change.
   Quand c'est possible, c'est le calque entier qui bouge : la puce graphique s'en charge, sans réveiller le jeu à chaque image. */
const CQA='.me,.bal,.cligne,.que,.cil,.dod,.bli,.gre,.res,.vag,.ven,.rot,.hel,.tet,.grc,.gr1,.gr2',
 CQD=/^(defs|linearGradient|radialGradient|clipPath|mask|filter|pattern|symbol|style|title)$/,
 CQO=['bli','cligne','gre','res'],CQT={bal:[.5,1],dod:[.5,1],que:[0,1]},      /* ce qui change d'opacité, ce qui tourne ou respire (et autour de quel point) */
 CQMAX=14,CQP=40;            /* nombre de calques maximum, et marge autour d'un élément qui bouge */
/* le calque entier peut-il bouger à la place de l'élément ? Renvoie une clé : deux voisins de même clé partagent un calque */
function cqSeul(e){if(e.classList.contains('me'))return'me';if(e.querySelector(CQA))return'';const k=CQO.find(c=>e.classList.contains(c));if(k)return k+'|'+e.style.cssText;
 const q=Object.keys(CQT).find(c=>e.classList.contains(c)),m=q&&e.parentNode.getCTM?.();if(!m||e.closest('[clip-path]')||Math.abs(m.b)+Math.abs(m.c)>1e-3||Math.abs(m.a)-Math.abs(m.d)>1e-3||m.d<0||m.a<0&&q==='que')return'';return q+'|'+Math.random()}
/* la liste des éléments dans l'ordre du dessin, coupée là où quelque chose bouge */
function cqListe(svg){const L=[];(function va(p){for(const e of[...p.children]){if(CQD.test(e.tagName))continue;const m=e.matches(CQA),h=m?cqSeul(e):'';
  if(!m&&e.querySelector(CQA)&&!e.getAttribute('opacity')&&!e.style.opacity)va(e);else{const d=L[L.length-1],v=m||!!e.querySelector(CQA),o={e,n:e.getElementsByTagName('*').length+1};if(d&&d.v===v&&(d.h||'')===h){d.l.push(o);d.n+=o.n}else L.push({v,h,l:[o],n:o.n})}}})(svg);
 /* un petit bout fixe coincé entre deux bouts qui bougent reste avec eux : moins de calques, moins de mémoire */
 for(;;){let b=-1;for(let i=1;i<L.length-1;i++){const a=L[i-1],c=L[i+1];if(!L[i].v&&a.v&&c.v&&a.h!=='me'&&c.h!=='me'&&(L.length>CQMAX||!a.h&&!c.h)&&(b<0||L[i].n<L[b].n))b=i}if(b<0||L[b].n>25&&L.length<=CQMAX)break;const[a,x,c]=L.splice(b-1,3);L.splice(b-1,0,{v:true,h:'',l:[...a.l,...x.l,...c.l],n:a.n+x.n+c.n})}
 return L}
/* la zone d'écran occupée par un calque, arrondie pour rester pile sur les pixels */
function cqZone(s,W,H){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const{e}of s.l){if(e.matches('.hel,.tet')||e.querySelector('.hel,.tet'))return[0,0,W,H];let b,m;try{b=e.getBBox();m=e.getCTM()}catch{return[0,0,W,H]}if(!m)return[0,0,W,H];
  for(const[x,y]of[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]]){const X=m.a*x+m.c*y+m.e,Y=m.b*x+m.d*y+m.f;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}}
 const mx=CQP+(x1-x0)*.05,my=CQP+(y1-y0)*.05,g=v=>Math.floor(v/8)*8;x0=Math.max(0,g(x0-mx));y0=Math.max(0,g(y0-my));x1=Math.min(W,g(x1+mx)+8);y1=Math.min(H,g(y1+my)+8);return x1>x0&&y1>y0?[x0,y0,x1-x0,y1-y0]:null}
/* passe l'animation de l'élément à son calque, autour du même point */
function cqBouge(c,s,z){const e=s.l[0].e,k=s.h.split('|')[0],t=k==='me'?[.5,1]:CQT[k];if(t){const b=e.getBBox(),m=e.parentNode.getCTM(),x=b.x+b.width*t[0],y=b.y+b.height*(e.classList.contains('haut')?0:t[1]);c.style.transformOrigin=`${m.a*x+m.c*y+m.e-z[0]}px ${m.b*x+m.d*y+m.f-z[1]}px`;
  if(m.a<0&&k==='bal')c.style.animationDelay=(parseFloat(e.style.animationDelay)||0)-3+'s'}
 if(k==='me')return c.classList.add('cqm');c.classList.add('cq-'+k);if(e.style.animationDelay&&!c.style.animationDelay)c.style.animationDelay=e.style.animationDelay;if(e.style.animationDuration)c.style.animationDuration=e.style.animationDuration;
 for(const{e}of s.l){e.style.animation='none';if(t)e.removeAttribute('transform')}}
function calque(svg){const cs=getComputedStyle(svg),W=parseFloat(cs.width),H=parseFloat(cs.height);if(!W||!H||!svg.querySelector(CQA))return;const L=cqListe(svg);if(L.length<2)return;
 const Z=L.map(s=>cqZone(s,W,H)),box=document.createElement('div');box.className='cqs';svg.replaceWith(box);box.append(svg);
 L.forEach((s,i)=>{if(!i&&!s.v)return;                       /* le premier bout fixe reste dans le dessin d'origine */
  const z=Z[i],c=document.createElement('div'),d=svg.cloneNode(false);c.className='cq';
  if(z){c.style.cssText=`left:${z[0]}px;top:${z[1]}px;width:${z[2]}px;height:${z[3]}px`;d.style.width=W+'px';d.style.height=H+'px';d.style.left=-z[0]+'px';d.style.top=-z[1]+'px'}else c.style.display='none';
  if(s.h&&z)cqBouge(c,s,z);
  const G=new Map([[svg,d]]),gr=p=>{let g=G.get(p);if(!g){g=p.cloneNode(false);G.set(p,g);gr(p.parentNode).append(g)}return g};
  for(const{e}of s.l)gr(e.parentNode).append(e);
  c.append(d);box.append(c)})}
const calques=()=>view.querySelectorAll('.scene>svg').forEach(calque);
/* si la taille de l'écran change, les calques reprennent toute la place : le dessin reste juste */
addEventListener('resize',()=>document.querySelectorAll('.cq').forEach(c=>{const o=c.classList.contains('cqm');c.style.cssText='inset:0'+(o?';transform-origin:50% 90%':'');const d=c.firstChild.style;d.width=d.height='100%';d.left=d.top=0}));
