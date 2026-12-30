/* ========== VIBRATIONS ==========
   Jamais sur les gestes répétés (publier, attraper les emotes, couper un montage) : seulement quand quelque chose compte. */
const vibOk='vibrate'in navigator||'switch'in HTMLInputElement.prototype;
/* Safari sur iPhone n'a pas de vibration web, mais son interrupteur en donne une petite quand on le bascule */
function tic(){if('vibrate'in navigator){navigator.vibrate(12);return}const l=document.createElement('label'),x=document.createElement('input');l.style.display='none';l.setAttribute('aria-hidden','true');x.type='checkbox';x.setAttribute('switch','');l.append(x);document.head.append(l);l.click();l.remove()}
function vibre(n=1){if(!S.vib||!vibOk)return;const T0=now();if(T0-(R.vT||0)<300)return;R.vT=T0;R.vN=(R.vN||0)+n;try{for(let i=0;i<n;i++)i?setTimeout(tic,i*95):tic()}catch{}}
/* 1 = un choix, 2 = un achat ou une vidéo lancée, 3 = une récompense */
const VIB={answer:1,dre:1,ract:1,aveu:1,rea:1,pjpick:1,gear:2,off:2,card:2,move:2,hire:2,staff:2,train:2,qbuy:2,brok:2,pjpay:2,pjstart:2,film:2,filmV:2,filmM:2,qvid:2,special:2,shootc:2,golive:2,qlive:2,ftok:2,goal:3,claim:3,mond:3};
function vibA(k){if(R.koT===R.kN){R.koT=-1;return vibre(1)}if(k==='shoot')return S.posts[0]?.q===3?vibre(1):0;if(VIB[k])vibre(VIB[k])}
