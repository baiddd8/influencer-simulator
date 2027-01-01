/* ---------- dessins ---------- */
const IC={
 pj:'<rect width="60" height="60" fill="#17261c"/><path d="M10 50V26l12-7v7l12-7v7l14-8v32z" fill="#c8f04b"/><path d="M16 34h7v7h-7zM28 34h7v7h-7zM40 34h5v7h-5z" fill="#17261c"/><path d="M8 12l14 6 10-7 18 9" fill="none" stroke="#ff6a5a" stroke-width="4" stroke-linejoin="round"/><path d="M51 12v10H41z" fill="#ff6a5a"/>',
 gf:'<rect width="60" height="60" fill="#111214"/><path d="M40 30c8-9 13-9 15-8-4 5-4 12 0 17-3 1-8 0-15-7z" fill="#ff9d3b"/><path d="M6 31c5-13 27-16 37-1-10 15-32 13-37 1z" fill="#ff7a1a"/><path d="M22 19c4-6 10-6 13-5l-1 8z" fill="#ff9d3b"/><circle cx="17" cy="28" r="6" fill="#fff"/><circle cx="16" cy="28" r="2.8" fill="#111"/><circle cx="9" cy="14" r="3" fill="none" stroke="#7fe9ff" stroke-width="2"/><circle cx="16" cy="8" r="2" fill="#7fe9ff"/>',
 sa:'<rect width="60" height="60" fill="#e6002d"/><path d="M10 16v28l17-14zM27 16v28l17-14z" fill="#fff"/><rect x="45" y="16" width="6" height="28" fill="#fff"/>',
 en:'<rect width="60" height="60" fill="#ff4f6d"/><path d="M0 60 60 0v60z" fill="#ff9a3d"/><ellipse cx="31" cy="23" rx="14" ry="16" fill="#ffe9d6" stroke="#fff" stroke-width="4"/><path d="M31 41v13" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="m24 26 11-13M30 30l8-10" stroke="#ff9a8a" stroke-width="3" stroke-linecap="round"/>',
 ba:'<rect width="60" height="60" fill="#7b4dff"/><path d="M8 18h12v10h11v10h11v10h12" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M42 0v11" stroke="#fff" stroke-width="2"/><circle cx="42" cy="17" r="6.5" fill="#ffd23e"/>',
 ho:'<rect width="60" height="60" fill="#ffb02e"/><rect x="11" y="37" width="38" height="15" fill="#7a4a1d"/><rect x="15" y="22" width="28" height="15" fill="#a5662c"/><rect x="22" y="9" width="20" height="13" fill="#7a4a1d" transform="rotate(9 32 15)"/><path d="M27 37h7v6h-7zM26 22h6v5h-6z" fill="#ffe1a8"/>',
 hu:'<rect width="60" height="60" fill="#1463c4"/><circle cx="17" cy="29" r="7" fill="#fff"/><path d="M24 24c14-5 20 2 20 12v14" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M28 27 24 43" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
 gh:'<rect width="60" height="60" fill="#117a46"/><path d="M12 48V28a18 18 0 0 1 36 0v20l-6-5-6 5-6-5-6 5-6-5z" fill="#fff"/><circle cx="24" cy="28" r="3.4" fill="#117a46"/><circle cx="36" cy="28" r="3.4" fill="#117a46"/>',
 va:'<rect width="60" height="60" fill="#0b6e78"/><rect x="11" y="35" width="10" height="15" fill="#8fe3e0"/><rect x="25" y="25" width="10" height="25" fill="#fff"/><rect x="39" y="31" width="10" height="19" fill="#8fe3e0"/><path d="m21 20-1-11 6 5 4-7 4 7 6-5-1 11z" fill="#ffd23e"/>',
 ra:'<rect width="60" height="60" fill="#0f1115"/><path d="M9 13h42v28H32L20 52V41H9z" fill="#fff"/><path d="M17 20l10 5M43 20l-10 5" stroke="#e8352b" stroke-width="4.500" stroke-linecap="round"/><circle cx="23" cy="28" r="2.600" fill="#0f1115"/><circle cx="37" cy="28" r="2.600" fill="#0f1115"/><path d="M23 36q7-5 14 0" fill="none" stroke="#0f1115" stroke-width="3.500" stroke-linecap="round"/>',
 ev:'<rect width="60" height="60" fill="#e5484d"/><path d="M9 30 30 11l21 19v20H9z" fill="#fff"/><path d="M20 28h20v16H20z" fill="#ffd23e" transform="rotate(-6 30 36)"/><path d="M24 34h12M24 39h8" stroke="#8a5b00" stroke-width="2.4" transform="rotate(-6 30 36)"/>',
 se:'<rect width="60" height="60" fill="#7d848f"/><circle cx="30" cy="30" r="13" fill="none" stroke="#fff" stroke-width="7"/><path d="M30 8v8M30 44v8M8 30h8M44 30h8M14.500 14.500l5.500 5.500M40 40l5.500 5.500M45.500 14.500 40 20M20 40l-5.500 5.500" stroke="#fff" stroke-width="6"/>'};
const DL=FEAT.filter(f=>['gh','ho','ra','sa','ev','va','en','pj','ba'].includes(f[0])).map(f=>f[0]);
const dlNow=()=>S.gd?R.dl?.k:DL.find(k=>!on(k));
const dlP=k=>{if(k!==dlNow())return 0;if(S.gd)return Math.min(100,(now()-R.dl.t)/GDL*100);const i=DL.indexOf(k),a=i?FK[DL[i-1]][1]:0;return Math.max(0,Math.min(100,(S.peak-a)/(FK[k][1]-a)*100))};
/* voile sombre percé d'un rond ; la part sombre du rond diminue à mesure que l'appli arrive */
const dlRing=k=>`<svg class="dlr" viewBox="0 0 60 60" aria-hidden="true"><path fill="#000a" fill-rule="evenodd" d="M0 0h60v60H0zM30 9a21 21 0 1 0 .01 0z"/><circle cx="30" cy="30" r="9" fill="none" stroke="#000a" stroke-width="18" pathLength="100" transform="rotate(-90 30 30)" data-dl="${k}" style="${dlS(dlP(k))}"/></svg>`;
const dlS=p=>`stroke-dasharray:${100-p} 100;stroke-dashoffset:${-p}`;
const icon=k=>`<svg viewBox="0 0 60 60" aria-hidden="true">${IC[k]}</svg>`;

/* ---------- les personnages : le tien (S.av, choisi au début) et tous les autres ----------
 Les vrais dessins sont dans js/dessin. Ici, on choisit seulement qui montrer, et avec quelle tête. */
const AV0={cheveux:'casquette',habit:'hoodie',coul:0,peau:1,lunettes:0,boucles:0,soleil:1};
/* le sweat de marque prend la couleur et le logo du premier sponsor */
let swK='',swV=null;const swT=()=>{if(swK!==S.sw)swV=ART.sweatMarque(swK=S.sw);return swV};
const av=()=>S.av?.habit==='marque'&&S.sw?{...S.av,tenue:swT()}:S.av||AV0,clr=()=>av().coul;
/* créateur n° i -> son dessin */
const CRK=['papy','piscine','chouquette','sympa','maxi','lola','clavier','biceps','leo','pif','frerot','presse','oeuf','banane','zero','fourchette','docw','billet','retraite'];
/* têtes possibles : 0 blasé, 1 à fond, 2 choqué, 3 en larmes, 4 furieux, 5 malin, 6 content, 7 duck face, ou le nom d'un influenceur dépassé */
const TETES={smile:[6,1,5],shock:[2,1,4,3],duck:[7,0,5]};
const expr=(m,graine)=>{if(typeof m==='number')return m;if(!TETES[m])return ART.SIGNE[m]||6;const l=TETES[m];if(graine!=null)return l[[...String(graine)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%l.length];return S.ex.length&&Math.random()<.4?ART.SIGNE[pick(S.ex)]:pick(l)};
/* le dessin d'un personnage connu, sans fond ; e : tête forcée */
const figure=(k,e)=>{const p=ART.PERSOS[k];return ART.interieur(p.f?ART.perso(k,e??-1,{fond:0}):ART.dessin({...p.o,fond:0},{fond:0,bouche:e??ART.SIGNE[k]??p.e??0}))};
const joueur=(m='smile',g)=>ART.interieur(ART.dessin(av(),{fond:0,bouche:expr(m,g)}));
/* un personnage dans le repère des petits dessins (360 × 420, visage vers 180, 190) */
const petit=x=>`<g class="me"><g transform="translate(90 130) scale(.3)" stroke="none" stroke-linecap="round" stroke-linejoin="round">${x}</g></g>`;
/* un personnage en pied, posé au point (x, y), haut de h */
const enPied=(x,X,Y,h)=>`<g transform="translate(${X-300*h/950} ${Y-898*h/950}) scale(${h/950})" stroke="none" stroke-linecap="round" stroke-linejoin="round">${x}</g>`;
/* portraits */
const CADRE={banane:'-110 -80 830 830',pif:'-80 70 760 760',oeuf:'-20 -150 640 640'};
const portrait=(x,b,vb='10 -125 580 580')=>`<svg viewBox="${vb}" style="background:${b}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x}</svg>`;
/* un portrait est dessiné une fois, puis gardé comme image : une page avec dix visages passe de milliers de tracés à dix images.
   Le dessin est exactement le même. Les plus anciens sont oubliés au-delà de 120 */
const PVS=new Map();
/* certains aperçus (l'appli Claude, par exemple) interdisent les images gardées en mémoire : on essaie une fois, et sinon on dessine directement */
let blobOk=typeof Blob!=='undefined'&&!!URL.createObjectURL;
if(blobOk&&typeof Image==='function'){const e=new Image(),u=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'],{type:'image/svg+xml'}));e.onload=()=>URL.revokeObjectURL(u);e.onerror=()=>{blobOk=false;if(R.app&&S?.name!==undefined&&!$('modal').innerHTML)show(R.app)};e.src=u}
function gardeP(cle,f){if(!blobOk)return f();let u=PVS.get(cle);if(u)PVS.delete(cle);else u=URL.createObjectURL(new Blob([f().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')],{type:'image/svg+xml'}));
 PVS.set(cle,u);if(PVS.size>120){const[k,v]=PVS.entries().next().value;PVS.delete(k);URL.revokeObjectURL(v)}return`<img class="pv" src="${u}" alt="" decoding="sync" draggable="false">`}
/* sans tête demandée, chacun a la sienne (ART.SIGNE, ou e dans sa fiche). Enzo, lui, est toujours à fond */
const teteDe=(k,e)=>e??(k==='enzo'?1:undefined);
const visageD=(k,e)=>portrait(figure(k,teteDe(k,e)),ART.PERSOS[k].o.coul[0],CADRE[k]);
const visage=(k,e)=>gardeP(k+'|'+(e??''),()=>visageD(k,e));
const moi=(m='smile',b)=>{const x=expr(m,m);return gardeP('moi'+JSON.stringify([av(),x,b||clr()]),()=>portrait(joueur(x),b||ART.COUL[clr()][0]))};
const arrow=i=>{const a=R.snap?.[i],f=CR[i].f;if(hot(i))return '<i class="dn">scandale </i>';return !a||Math.abs(f/a-1)<2e-4?'':f>a?'<i class="up">▲ </i>':'<i class="dn">▼ </i>'};
const thumb=(i,j)=>`<svg viewBox="66 112 228 128" aria-hidden="true"><rect x="0" y="0" width="400" height="430" fill="${['#ffd23e','#2fa7c4','#e8553d','#7b2fb5'][(i+j)%4]}"/><g transform="translate(${[0,-50,50,-20][j]} ${[0,14,14,0][j]})">${crea(i,[2,1,7,4][j])}</g></svg>`;
const relT=(a,b)=>['+ même style','styles voisins','− styles opposés'][far(a,b)];
const PRE=['Enzo','Sabrina','Kylian','Josiane','Mehdi','Capucine','Rudy','Inès','Gontran','Lila','Dylan','Marie-Odile'];
const LEAK=['tu fais écrire tes blagues par ta mère','le café du bureau est du café d’hier','tes « 5 h du matin » sont filmées à 16 h','tu as pleuré devant un tutoriel de rangement','l’équipe est payée en stickers','ton chien de vidéo est loué','tu relis tes propres commentaires à voix haute','ton « studio » est un débarras','tu cries sur l’imprimante, par son prénom','tes plantes sont en plastique et tu les arroses','il y a un tunnel secret sous ta chaise','tu manges les stylos des stagiaires','tu as un sosie, et c’est lui qui est gentil'];
/* un employé suivi par beaucoup de monde parle plus facilement */
const lkP=f=>Math.min(.6,.05+f/Math.max(1,fans())*3);
const rs=p=>(p>=.3?'risque élevé qu’il parle : ':'peut parler : ')+Math.round(p*100)+' %';
/* plus quelqu'un est formé, plus il est cher à faire partir et plus il en sait */
/* Enzo et Camille font le même travail que les autres, mais ils comptent plus : les renvoyer coûte trois fois plus de karma */
const COEUR=new Set(['cousin','photo']),fKar=(k,q)=>FIRE(q)*(COEUR.has(k)?3:1)+Math.ceil(ef(k)*(UNI[k]?.6:.8)*(q>1?1.5:1));
const fPay=(k,q)=>Math.max(20,Math.ceil(SK[k][4]*(UNI[k]?1:GPX[Math.min(GRP5,S.staff[k]||1)-1])*.5*q+(S.ts[k]||0)*.4*q/Math.max(1,S.staff[k]||1)));
const fLk=(k,f)=>Math.min(.75,lkP(f)+ef(k)*(UNI[k]?.025:.04));
const kSt=k=>SK[k][1];
function leakStart(x){drStart('ex',{n:x.n,f:x.f,w:fresh('lk',LEAK)})}
const mug=(k,e)=>k==='mini'&&iaMini()?iaTete():visage(k==='cousin'?'enzo':k,e);
const who=k=>UNI[k]||SK[k][1];
/* les 6 étapes : recrutements puis formations. Le contour doré marque un bonus */
const lvBar=k=>{const u=UNI[k]?1:GRP5,x=(S.staff[k]||0)+tl(k);return`<span class="lvl" role="img" aria-label="Étape ${x} sur 6">${mk(6,i=>`<i class="${i<x?'on ':''}${PERK[k].some(p=>p[0]===i+1-u)?'st':''}"></i>`)}</span>`};
/* le conseil : le meilleur achat pour l'équipe (les petits achats comptent moins quand on est riche), en favorisant l'appli la moins bien servie */
const TEW={gf:3,sa:4,en:.4,ba:1.2};
function conseil(){const pl=staffP()<HOME[S.home][3],L=[];
 /* les montages s'entassent : un monteur d'abord */
 if(pl&&mtPlein()&&!S.trs.monteur&&!plein('monteur')&&S.peak>=SK.monteur[6]&&S.cash>=price('monteur'))return{p:'sa',k:'monteur',h:1,c:price('monteur'),v:1};
 for(const s of STAFF){const k=s[0],n=S.staff[k]||0;if(S.peak<s[6]||!open_(s[3]))continue;
  if(pl&&!S.trs[k]&&k!=='casting'&&!plein(k)&&!(UNI[k]&&n)&&!pasLa(k))L.push({p:s[3],k,h:1,c:price(k),g:(force(k,n+1)-force(k,n))/(price(k)+S.cash*.1)});
  if(n&&on('form')&&!S.trs[k]&&plein(k)&&tl(k)<TMAX(k))L.push({p:s[3],k,h:0,c:trCost(k),g:(UNI[k]?.8:(FORF-1)*force(k))/(trCost(k)+S.cash*.1)})}
 const w=p=>STAFF.reduce((a,s)=>s[3]===p?a+teP(s[0]):a,0)/TEW[p],v=x=>x.g/(.5+w(x.p)),o=L.filter(x=>x.c<=S.cash).sort((a,b)=>v(b)-v(a))[0];
 return o||(!pl&&S.home<5&&!L.length?{ev:1}:L.sort((a,b)=>a.c-b.c)[0]||(Object.keys(S.trs).length?{f:1}:null))}
const consK=x=>x?[x.k,x.h,x.ev,x.f,x.c<=S.cash].join():'';
const consH=x=>!x?'':x.f?'':x.ev?`<span class="ava">${icon('ev')}</span><p><b>Plus de place</b>Il te faut un logement plus grand.</p><button class="btn" data-a="to:ev">Voir</button>`
 :`<span class="ava">${mug(x.k)}</span><p><b>${x.h?'Recrute':'Forme'} : ${EMN[x.k]}</b>${x.v?'Tes montages s’entassent':emNom(x.k)+' en a besoin'}</p>${x.h?cost('staff',x.k,t('price',x.k)):`<button class="btn" data-a="emp:${x.k}">Former</button>`}`;
/* ce que la prochaine formation va changer */
const apresF=k=>{const L=tl(k),r=(t,x,y)=>`<div><span>${t}</span><b>${x} <i>→</i> <em>${y}</em></b></div>`;
 return`<div class="apf"><h3>Après la formation</h3>${GESF[k]?r(GESF[k][0],GESF[k][1](L),GESF[k][1](L+1)):''}${GESN[k]?r('Gain '+GESN[k],gesV(k,L),gesV(k,L+1)):''}${(b=>!b?'':`<p class="pkb ${b[0]===L+1?'':'no'}"><i></i><span>${b[0]===L+1?'':`Formation ${b[0]} : `}${b[0]===L+1?b[1]:b[1][0].toLowerCase()+b[1].slice(1)}</span></p>`)(PERK[k].find(p=>p[0]>L))}</div>`};
/* fiche d'un employé ou d'une équipe */
function empSheet(k,keep){const s=SK[k],n=S.staff[k]||0,L=tl(k),mx=TMAX(k),busyT=!!S.trs[k];if(!n)return closeS();
 sheet(`<div class="big-e"><span class="ava">${mug(k)}${emBadge(k)}</span><div><h2 style="font-size:24px">${who(k)}${n>1?' ×\u00a0'+n:''}</h2><p>${GESL[k]}</p></div></div>${on('form')?lvBar(k):''}
 ${!on('form')?'<p class="note">La formation s’ouvre à 100 abonnés, toutes applis comprises.</p>':busyT?`<div class="trn" style="margin:0"><b>${enRec(k)?'Une recrue arrive':'En formation'}</b><br>Encore <span data-t="trl:${k}"></span>${enRec(k)?'':', à mi-temps'}.<i data-w="trn:${k}"></i></div>`:L>=mx?`<p><b>Au maximum.</b>${GESN[k]?` ${gesV(k)} ${GESN[k]}.`:''}</p>`:!plein(k)?`<p class="note">La formation s’ouvre quand vous êtes ${GRP5} dans le groupe. Une seule formation, et tout le monde progresse.</p>`:`${apresF(k)}<button class="btn big buy" style="--a:#1463c4" data-a="train:${k}" data-can="train:${k}"><i data-w="buy:train:${k}"></i><span>Former${n>1?' l’équipe':''} · ${eur(trCost(k))}</span><small data-t="wait:train:${k}"></small></button><p class="note" style="text-align:center">${dur(trTime(k)).replace(' min 00',' min')} de formation, à mi-temps.</p>`}
 ${PAUSE.has(k)?`<button class="btn big" style="--a:#e8effa;--ai:#1463c4" data-a="nomo:${k}" aria-pressed="${!!S.nomo[k]}">${S.nomo[k]?'Reprendre le travail':'Mettre en pause'}</button>`:''}<button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">Fermer</button>${on('fire')?`<button class="lirg" style="color:#96141d" data-a="fire:${k}">Se séparer${UNI[k]?' '+deN(who(k)):n>1?' de quelqu’un':''}</button>`:''}`,keep);paint()}
const FIRE=q=>q===1?2:Math.ceil(q*1.6);
const crea=(i,e)=>petit(figure(CRK[i],e));
const face=(i,e)=>visage(CRK[i],e);
/* plaque n° i, dessinée dans une case de 26 × 40 */
function plaque(i,off){const[,,a,b]=PLQ[i],f=off?'#b9bdc6':a,k=off?'#8b909b':b;
 return i===0?`<path d="M13 40V20" stroke="${k}" stroke-width="3"/><circle cx="13" cy="13" r="11" fill="${f}" stroke="${k}" stroke-width="2.500"/><path d="m9 7 10 6-10 6z" fill="${k}"/>`
 :i===6?`<path d="M4 40h18l-3-7H7z" fill="${k}"/><path d="M13 1c7 0 11 13 11 20 0 8-5 13-11 13S2 29 2 21C2 14 6 1 13 1z" fill="${f}" stroke="${k}" stroke-width="2"/><path d="M8 11c-2 4-3 7-3 10" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none"/>`
 :i>=4?`<rect x="0" y="0" width="26" height="40" rx="2" fill="${k}"/><rect x="3" y="3" width="20" height="34" fill="#fff"/><path d="M7 11h12l4 6-10 13L3 17z" fill="${f}" stroke="${k}"/><path d="M3 17h20M10 11l-2 6 5 13 5-13-2-6" stroke="${k}" fill="none"/>`
 :`<rect x="0" y="0" width="26" height="40" rx="2" fill="${k}"/><rect x="3" y="3" width="20" height="34" fill="${f}"/><path d="m9 10 10 7-10 7z" fill="${k}"/><path d="M7 30h12" stroke="${k}" stroke-width="2.500"/>`}
const WIDE='0 44 360 202.5',FACE='20 76 320 180',MINI='100 108 260 146.25',PLEIN='0 60 360 202.5';
/* cadrage d'une appli : vertical (Goldfish), direct (Basement) ou large (SkipAd et le reste) */
const formatDe=vb=>!vb?'gf':/^0 (46|20) 360 270$/.test(vb)?'ba':'sa';
const CHATS=[['#f2963a','#fff0d8','#c96a1e'],['#3a3f50','#fff','#5a6076'],['#b9bcc4','#fff','#8b909b']];
/* la pièce n° l, avec toi dedans. o.mood tête · o.duo créateur invité · o.set ou o.prop événement · o.bare sans les contrats */
function room(l,o={}){{const k=o.set||String(o.prop||'').split(':')[0];if(k&&SETS[k])return setRoom(k,o);if(o.duo===11)return setRoom('rac',o)}
 return ART.lieu(l,clr(),{o:av(),bouche:expr(o.mood||'smile',o.graine),fmt:formatDe(o.vb),cadre:o.vb==='86 92 190 170'?'390 250 820 732':'',
  duo:o.duo!=null?1:0,invites:o.duo!=null?[figure(CRK[o.duo])]:[],
  minou:S.cat&&(o.cat??catNow())?CHATS[S.cat-1]:0,devant:!o.bare&&o.vb&&l===S.home&&(S.deal.cb||S.deal.am)?`<g transform="translate(270 -500) scale(4.2)">${ART.cerne(deskS(),3)}</g>`:''})}
/* les miniatures : la même image, mais figée et gardée en mémoire, pour ne pas ralentir les listes */
const IMGS=new Map();
function vignette(cle,f){if(!blobOk)return f();let u=IMGS.get(cle);if(!u){u=URL.createObjectURL(new Blob([f()],{type:'image/svg+xml'}));IMGS.set(cle,u);if(IMGS.size>60){const[k,v]=IMGS.entries().next().value;IMGS.delete(k);URL.revokeObjectURL(v)}}return`<img class="im" src="${u}" alt="" decoding="sync" draggable="false">`}
const mini=(l,o)=>vignette(JSON.stringify([S.pr.px,l,o,av(),S.cat,S.q?.c,S.ft?.l]),()=>room(l,o));

/* photos Envy : 0 à 5, sinon C (le chat) ou M (la mission en cours) */
const SC=[0,1,2,3,4,5];
const scene=i=>vignette(JSON.stringify([S.pr.px,i,av(),S.cat,S.ft?.l]),()=>typeof i==='number'?ART.photo(i,clr(),joueur(7)):scX(i));
const PICN=['#nofilter (3 filtres)','Petit dej simple, 41 €','Bureau du jour','Je pars. Encore.','Pause bien méritée','Il a son propre agent'];
const SKY=[['#ff9d73','#ffd9a0','#2f7d86','#1d5560'],['#ffc04d','#ffe7a8','#c65f3d','#8d3f2b'],['#5fb0c9','#d8f0ea','#c65f3d','#74352a'],['#f2738c','#ffc9a3','#1f6a70','#123f4b'],['#2fa7c4','#ffe9b8','#ff9a6b','#c25344'],['#16204a','#e8795a','#24346d','#0d1431']];
/* fonds d'écran : [nom, ciel, soleil, colline du fond, bas de l'écran, motif]. Les six premiers suivent les logements */
const mot=(n,f)=>Array.from({length:n},(_,i)=>f(i%6*78+(i/6|0)%2*39-20,(i/6|0)*84+20,i)).join('');
const FONDS=[...['Couchant','Studio doré','Briques','Néon rose','Piscine','Nuit en ville'].map((n,i)=>[n,...SKY[i]]),
 ['Goldfish','#0f3b46','#15505e','#7fe0f5','#0b2b34',c=>mot(72,(x,y,i)=>i%5===2?`<g transform="translate(${x} ${y})"><path d="M34 14 50 4v20z" fill="#ff9a3d"/><ellipse cx="20" cy="14" rx="20" ry="12" fill="#ff7a1a"/><circle cx="10" cy="11" r="3" fill="#111"/></g>`:`<circle cx="${x+20}" cy="${y+14}" r="${5+i%3*4}" fill="none" stroke="#7fe0f5" stroke-width="3" opacity=".45"/>`)],
 ['Bananes','#8a5200','#a86a00','#ffe04d','#6b3f00',c=>mot(72,(x,y,i)=>`<path transform="translate(${x} ${y}) rotate(${i%4*40-50} 22 18)" d="M4 6c2 20 18 32 40 26l-2-6C26 28 14 20 12 4z" fill="${i%2?'#ffcf2e':'#e0a800'}" opacity=".7"/>`)],
 ['Étoiles','#1b1440','#2a1f63','#ffd98a','#120c2e',c=>mot(72,(x,y,i)=>i%4===1?`<path transform="translate(${x} ${y}) scale(${.7+i%3*.25})" d="M20 0l5 14h15l-12 9 5 15-13-9-13 9 5-15L0 14h15z" fill="#ffd98a"/>`:`<circle cx="${x+20}" cy="${y+18}" r="${2+i%3}" fill="#fff" opacity=".7"/>`)],
 ['Rayures','#c2305a','#d6446c','#a3204a','#8d1b40',c=>Array.from({length:16},(_,i)=>`<path d="M${i*78-420} 844 ${i*78+424} 0h39L${i*78-381} 844z" fill="#d6446c"/>`).join('')]];
const fondE=()=>FONDS[S.wp?S.wp-1:S.home]||FONDS[0];
const fondS=f=>{const c=f.slice(1);return `<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${f[5]?`<rect width="390" height="844" fill="${c[0]}"/>${f[5](c)}<rect y="640" width="390" height="204" fill="${c[3]}" opacity=".55"/>`:`<rect width="390" height="844" fill="${c[0]}"/><circle cx="286" cy="330" r="190" fill="${c[1]}" opacity=".35"/><circle cx="286" cy="330" r="112" fill="${c[1]}"/><path d="M0 470c70-60 120-50 180-10s130 10 210-40v424H0z" fill="${c[2]}"/><path d="M0 600c90-70 150-30 220-16s110-10 170-60v320H0z" fill="${c[3]}"/><path d="M52 600V470h34v110M96 590V510h26v76M258 584V486h20v-26h14v26h12v90M320 562v-70h30v48" fill="${c[3]}"/>`}</svg>`};
const wall=()=>`<div class="wall">${fondS(fondE())}</div>`;

