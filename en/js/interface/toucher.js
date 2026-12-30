/* ---------- toucher : quitter une appli et appuyer à plusieurs doigts ----------
 Quand deux doigts touchent l'écran, l'iPhone n'envoie pas de « clic ». En tapotant vite sur Goldfish,
 on ne pouvait donc plus ni quitter ni activer la monétisation. Ici, on suit chaque doigt nous-mêmes. */
const DOIGTS=new Map();
let clicFait=0;
addEventListener('pointerdown',e=>{R.toi=now();
 const bar=e.target.closest?.('#homebar'),b=bar||e.target.closest?.('#phone [data-a]');
 DOIGTS.set(e.pointerId,{b,a:b?.dataset.a,bar:!!bar,x:e.clientX,y:e.clientY,t:now(),multi:false});
 if(DOIGTS.size>1)for(const d of DOIGTS.values())d.multi=true;
},true);
addEventListener('pointerup',e=>{
 const d=DOIGTS.get(e.pointerId);DOIGTS.delete(e.pointerId);
 if(!d?.b)return;
 const dx=Math.abs(e.clientX-d.x),dy=e.clientY-d.y;
 /* l'écran s'est redessiné pendant l'appui : on retrouve le même bouton au même endroit */
 if(!d.b.isConnected){if(dx>14||Math.abs(dy)>14||now()-d.t>800)return;
  const n=[...phone.querySelectorAll('[data-a]')].find(x=>{if(x.dataset.a!==d.a)return false;const r=x.getBoundingClientRect();return d.x>=r.left&&d.x<=r.right&&d.y>=r.top&&d.y<=r.bottom});
  if(!n||n.matches('.don,[data-a=cut],[data-tap],.shade')||$('modal').innerHTML&&!n.closest('#modal'))return;d.b=n;d.multi=true}
 /* le bouton rond : un simple appui */
 if(d.bar){if(dx<30&&Math.abs(dy)<30)valider(d.b);return}
 if(d.multi&&dx<14&&Math.abs(dy)<14&&!d.b.matches('.don,[data-a=cut],[data-tap],.shade'))valider(d.b);
},true);
addEventListener('pointercancel',e=>DOIGTS.delete(e.pointerId),true);
addEventListener('blur',()=>DOIGTS.clear());
function valider(b){release();clicFait=0;b.click();clicFait=now()}
/* le clic que l'iPhone envoie parfois juste après ne doit pas compter une deuxième fois */
addEventListener('click',e=>{if(e.detail!==0&&now()-clicFait<450){e.stopPropagation();e.preventDefault()}},true);

/* lancé depuis l'écran d'accueil : voir « plein » dans css/base.css */
if(navigator.standalone||matchMedia('(display-mode: standalone)').matches)document.documentElement.classList.add('plein');

