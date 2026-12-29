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
const dlNow=()=>DL.find(k=>!on(k));
const dlP=k=>{if(k!==dlNow())return 0;const i=DL.indexOf(k),a=i?FK[DL[i-1]][1]:0;return Math.max(0,Math.min(100,(S.peak-a)/(FK[k][1]-a)*100))};
/* voile sombre percé d'un rond ; la part sombre du rond diminue à mesure que l'appli arrive */
const dlRing=k=>`<svg class="dlr" viewBox="0 0 60 60" aria-hidden="true"><path fill="#000a" fill-rule="evenodd" d="M0 0h60v60H0zM30 9a21 21 0 1 0 .01 0z"/><circle cx="30" cy="30" r="9" fill="none" stroke="#000a" stroke-width="18" pathLength="100" transform="rotate(-90 30 30)" data-dl="${k}" style="${dlS(dlP(k))}"/></svg>`;
const dlS=p=>`stroke-dasharray:${100-p} 100;stroke-dashoffset:${-p}`;
const icon=k=>`<svg viewBox="0 0 60 60" aria-hidden="true">${IC[k]}</svg>`;

/* ---------- les personnages : le tien (S.av, choisi au début) et tous les autres ----------
 Les vrais dessins sont dans js/dessin. Ici, on choisit seulement qui montrer, et avec quelle tête. */
const AV0={cheveux:'casquette',habit:'hoodie',coul:0,peau:1,lunettes:0,boucles:0,soleil:1};
const av=()=>S.av||AV0,clr=()=>av().coul;
/* avec l'objet gagné dans la déco (casque, bandeau, nez de clown…) */
const enTenue=()=>S.put.tete&&ART.TETE[S.put.tete]?{...av(),plus:ART.TETE[S.put.tete]}:av();
/* créateur n° i -> son dessin */
const CRK=['papy','piscine','chouquette','sympa','maxi','lola','clavier','biceps','leo','pif','frerot','presse','oeuf','banane','zero','fourchette','docw','billet','retraite'];
/* têtes possibles : 0 blasé, 1 à fond, 2 choqué, 3 en larmes, 4 furieux, 5 malin, 6 content, 7 duck face, ou le nom d'un influenceur dépassé */
const TETES={smile:[6,1,5],shock:[2,1,4,3],duck:[7,0,5]};
const expr=(m,graine)=>{if(typeof m==='number')return m;if(!TETES[m])return ART.SIGNE[m]||6;const l=TETES[m];if(graine!=null)return l[[...String(graine)].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)%l.length];return S.ex.length&&Math.random()<.4?ART.SIGNE[pick(S.ex)]:pick(l)};
/* le dessin d'un personnage connu, sans fond ; e : tête forcée */
const figure=(k,e)=>{const p=ART.PERSOS[k];return ART.interieur(p.f?ART.perso(k,e??-1,{fond:0}):ART.dessin({...p.o,fond:0},{fond:0,bouche:e??ART.SIGNE[k]??p.e??0}))};
const joueur=(m='smile',g)=>ART.interieur(ART.dessin(enTenue(),{fond:0,bouche:expr(m,g)}));
/* un personnage dans le repère des petits dessins (360 × 420, visage vers 180, 190) */
const petit=x=>`<g class="me"><g transform="translate(90 130) scale(.3)" stroke="none" stroke-linecap="round" stroke-linejoin="round">${x}</g></g>`;
/* un personnage en pied, posé au point (x, y), haut de h */
const enPied=(x,X,Y,h)=>`<g transform="translate(${X-300*h/950} ${Y-898*h/950}) scale(${h/950})" stroke="none" stroke-linecap="round" stroke-linejoin="round">${x}</g>`;
/* portraits */
const CADRE={banane:'-110 -80 830 830',pif:'-80 70 760 760',oeuf:'-20 -150 640 640'};
const portrait=(x,b,vb='10 -125 580 580')=>`<svg viewBox="${vb}" style="background:${b}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x}</svg>`;
const visage=(k,e)=>portrait(figure(k,e),ART.PERSOS[k].o.coul[0],CADRE[k]);
const moi=(m='smile',b)=>portrait(joueur(m,m),b||ART.COUL[clr()][0]);
const arrow=i=>{const a=R.snap?.[i],f=CR[i].f;if(hot(i))return '<i class="dn">scandale </i>';return !a||Math.abs(f/a-1)<2e-4?'':f>a?'<i class="up">▲ </i>':'<i class="dn">▼ </i>'};
const thumb=(i,j)=>`<svg viewBox="66 112 228 128" aria-hidden="true"><rect x="0" y="0" width="400" height="430" fill="${['#ffd23e','#2fa7c4','#e8553d','#7b2fb5'][(i+j)%4]}"/><g transform="translate(${[0,-50,50,-20][j]} ${[0,14,14,0][j]})">${crea(i,[2,1,7,4][j])}</g></svg>`;
const relT=(a,b)=>['+ même style','styles voisins','− styles opposés'][far(a,b)];
const PRE=['Enzo','Sabrina','Kylian','Josiane','Mehdi','Capucine','Rudy','Inès','Gontran','Lila','Dylan','Marie-Odile'];
const LEAK=['tu fais écrire tes blagues par ta mère','le café du bureau est du café d’hier','tes « 5 h du matin » sont filmées à 16 h','tu as pleuré devant un tutoriel de rangement','l’équipe est payée en stickers','ton chien de vidéo est loué','tu relis tes propres commentaires à voix haute','ton « studio » est un débarras','tu cries sur l’imprimante, par son prénom','tes plantes sont en plastique et tu les arroses','il y a un tunnel secret sous ta chaise','tu manges les stylos des stagiaires','tu as un sosie, et c’est lui qui est gentil'];
/* un employé suivi par beaucoup de monde parle plus facilement */
const lkP=f=>Math.min(.6,.05+f/Math.max(1,fans())*3);
const rs=p=>(p>=.3?'risque élevé qu’il parle : ':'peut parler : ')+Math.round(p*100)+' %';
/* plus quelqu'un est formé, plus il est cher à faire partir et plus il en sait */
const fKar=(k,q)=>FIRE(q)+Math.ceil(tl(k)*(UNI[k]?.6:.8)*(q>1?1.5:1));
const fPay=(k,q)=>Math.max(20,Math.ceil(price(k)*.5*q+(S.ts[k]||0)*.4*q/Math.max(1,S.staff[k]||1)));
const fLk=(k,f)=>Math.min(.75,lkP(f)+tl(k)*(UNI[k]?.025:.04));
const kSt=k=>SK[k][1];
function leakStart(x){drStart('ex',{n:x.n,f:x.f,w:fresh('lk',LEAK)})}
const mug=k=>visage(k==='cousin'?'enzo':k);
const who=k=>UNI[k]||SK[k][1];
const lvBar=k=>`<span class="lvl" role="img" aria-label="Niveau ${tl(k)} sur ${TMAX(k)}">${mk(TMAX(k),i=>`<i class="${i<tl(k)?'on ':''}${PERK[k].some(p=>p[0]===i+1)?'st':''}"></i>`)}</span>`;
const prodK=k=>{const s=SK[k];return k==='casting'?`écarts de style −${Math.round(.2*(S.staff.casting||0)*100)} %`:'+'+fmt((S.staff[k]||0)*s[5]*(UNI[k]?1:mile(S.staff[k]||0))*trM(k)*gearM(s[3])*(s[3]==='ba'?1:glob()),1)+(s[3]==='ba'?' €/s':' abo/s')};
/* fiche d'un employé ou d'une équipe */
function empSheet(k,keep){const s=SK[k],n=S.staff[k]||0,L=tl(k),mx=TMAX(k),busyT=S.trn?.k===k;if(!n)return closeS();const g=k==='casting'?'':(UNI[k]?'+36 %':'+'+Math.round((trM(k,L+1)/trM(k,L)-1)*100)+' %')+(s[3]==='ba'?' d’argent':' d’abonnés'),nm=[10,25,50,75].find(x=>x>n);
 sheet(`<div class="big-e">${mug(k)}<div><h2 style="font-size:24px">${who(k)}${n>1?' × '+n:''}</h2><p class="note">${UNI[k]?s[1]:s[2]}</p></div></div>
 <div class="effs"><div>Production<b>${prodK(k)}</b></div><div>Réseau<b>${P[s[3]].n}</b></div><div>Niveau<b>${L} / ${mx}</b></div></div>${lvBar(k)}
 ${!on('form')?'<p class="note">La formation s’ouvre à 100 abonnés.</p>':busyT?`<div class="trn" style="margin:0"><b>En formation</b><br>Encore <span data-t="trl"></span>. Production divisée par deux.<i data-w="trn"></i></div>`:L>=mx?'<p><b>Niveau maximum.</b> Il n’y a plus rien à apprendre ici.</p>':`<button class="btn big buy" style="--a:#1463c4" data-a="train:${k}" data-can="train:${k}"><i data-w="buy:train:${k}"></i><span>Former${n>1?' l’équipe':''} · ${eur(trCost(k))}</span><small data-t="wait:train:${k}"></small></button><p class="note">Dure ${dur(trTime(k)).replace(' min 00',' min')}, production divisée par deux pendant ce temps. Ensuite : ${g||'progresse vers le prochain bonus'}.</p>`}
 <div><b>Bonus de formation</b>${PERK[k].map(p=>`<div class="perk ${L>=p[0]?'on':''}"><b>${L>=p[0]?'✓ Actif':'Niveau '+p[0]}</b><span>${p[1]}</span></div>`).join('')}${!UNI[k]&&nm&&k!=='casting'?`<div class="perk"><b>À ${nm}</b><span>Toute l’équipe produit 35 % de plus</span></div>`:''}</div>
 ${on('fire')?`<button class="btn big" style="--a:#ffe3e3;--ai:#96141d" data-a="fire:${k}">Se séparer${UNI[k]?' '+deN(who(k)):n>1?' de quelqu’un':''}</button>`:''}<button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">Fermer</button>`,keep);paint()}
const FIRE=q=>q===1?2:Math.ceil(q*1.6);
const crea=(i,e)=>petit(figure(CRK[i],e));
const face=i=>visage(CRK[i]);
/* plaque n° i, dessinée dans une case de 26 × 40 */
function plaque(i,off){const[,,a,b]=PLQ[i],f=off?'#b9bdc6':a,k=off?'#8b909b':b;
 return i===0?`<path d="M13 40V20" stroke="${k}" stroke-width="3"/><circle cx="13" cy="13" r="11" fill="${f}" stroke="${k}" stroke-width="2.500"/><path d="m9 7 10 6-10 6z" fill="${k}"/>`
 :i===6?`<path d="M4 40h18l-3-7H7z" fill="${k}"/><path d="M13 1c7 0 11 13 11 20 0 8-5 13-11 13S2 29 2 21C2 14 6 1 13 1z" fill="${f}" stroke="${k}" stroke-width="2"/><path d="M8 11c-2 4-3 7-3 10" stroke="#fff" stroke-width="2.500" stroke-linecap="round" fill="none"/>`
 :i>=4?`<rect x="0" y="0" width="26" height="40" rx="2" fill="${k}"/><rect x="3" y="3" width="20" height="34" fill="#fff"/><path d="M7 11h12l4 6-10 13L3 17z" fill="${f}" stroke="${k}"/><path d="M3 17h20M10 11l-2 6 5 13 5-13-2-6" stroke="${k}" fill="none"/>`
 :`<rect x="0" y="0" width="26" height="40" rx="2" fill="${k}"/><rect x="3" y="3" width="20" height="34" fill="${f}"/><path d="m9 10 10 7-10 7z" fill="${k}"/><path d="M7 30h12" stroke="${k}" stroke-width="2.500"/>`}
/* base de données du décor : [identifiant, emplacement, thème, nom, dessin]
   mur : case de 76 × 84 · table : objet de 64 × 56 posé sur une petite table · tete : porté par le personnage, dessiné dans ART.TETE */
const DECO=[
['b1','mur','enzo','Affiche Banane Studio','<rect width="76" height="84" fill="#ff8fb0"/><path d="M22 14c-12 18-12 40 6 54 8 5 14-2 8-9-10-13-10-28-4-42 2-7-6-10-10-3z" fill="#ffd23e"/><path d="M54 14c12 18 12 40-6 54-8 5-14-2-8-9 10-13 10-28 4-42-2-7 6-10 10-3z" fill="#ffd23e"/><path d="M10 76h56" stroke="#fff" stroke-width="6"/>'],
['g1','tete','gaming','Casque de gamer',''],
['g2','table','gaming','Double écran','<rect x="0" y="6" width="64" height="40" rx="4" fill="#17181b"/><rect x="4" y="10" width="56" height="32" fill="#5b2fd6"/><path d="M8 38 22 22l10 9 10-14 14 21z" fill="#7fe9ff"/><path d="M28 46h8v10h-8z" fill="#17181b"/>'],
['g3','table','gaming','Tour qui clignote','<rect x="12" y="0" width="38" height="56" rx="4" fill="#22252b"/><circle cx="31" cy="16" r="10" fill="none" stroke="#ff4fd8" stroke-width="4"/><circle cx="31" cy="40" r="10" fill="none" stroke="#7fe9ff" stroke-width="4"/>'],
['g4','mur','gaming','Manette en néon','<path d="M14 30h48c14 0 18 34 8 38-8 3-12-12-18-12H24c-6 0-10 15-18 12-10-4-6-38 8-38z" fill="none" stroke="#ff4fd8" stroke-width="5"/><path d="M18 38v14M11 45h14" stroke="#7fe9ff" stroke-width="5"/><circle cx="54" cy="45" r="5" fill="#7fe9ff"/>'],
['g5','mur','gaming','Fauteuil de course','<path d="M20 84V18C20 4 56 4 56 18v66z" fill="#e6002d"/><path d="M29 84V22c0-6 18-6 18 0v62z" fill="#17181b"/><path d="M14 52h8v32h-8zM54 52h8v32h-8z" fill="#17181b"/>'],
['m1','tete','mode','Lunettes à 400 €',''],
['m2','mur','mode','Miroir à ampoules','<rect x="6" y="4" width="64" height="76" rx="8" fill="#ffd9c2"/><rect x="16" y="14" width="44" height="56" rx="4" fill="#dff3ff"/><path d="m20 58 28-36M34 62l22-28" stroke="#fff" stroke-width="5"/><g fill="#fff3a8"><circle cx="11" cy="16" r="4"/><circle cx="11" cy="42" r="4"/><circle cx="11" cy="68" r="4"/><circle cx="65" cy="16" r="4"/><circle cx="65" cy="42" r="4"/><circle cx="65" cy="68" r="4"/></g>'],
['m3','mur','mode','Portant à vêtements','<path d="M4 8h68M8 8v76M68 8v76" stroke="#b98a3e" stroke-width="5"/><path d="M16 14h13l5 44H12z" fill="#ff4f6d"/><path d="M33 14h12l3 54H31z" fill="#17181b"/><path d="M50 14h11l5 36H48z" fill="#ffd23e"/>'],
['m4','table','mode','Mallette de maquillage','<path d="M4 28h56v28H4z" fill="#ff8fb0"/><path d="M8 4h48l4 24H4z" fill="#ffc9da"/><circle cx="17" cy="42" r="6" fill="#e2475b"/><circle cx="32" cy="42" r="6" fill="#a5662c"/><circle cx="47" cy="42" r="6" fill="#7b2fb5"/><path d="M24 24V8h6v16z" fill="#e6002d"/>'],
['m5','table','mode','Pile de sacs','<path d="M2 24h30v32H2z" fill="#17181b"/><path d="M28 12h34v44H28z" fill="#fff"/><path d="M9 24c0-14 16-14 16 0M37 12c0-14 16-14 16 0" fill="none" stroke="#b98a3e" stroke-width="4"/><path d="M36 34h18" stroke="#ff4f6d" stroke-width="5"/>'],
['v1','tete','vlog','Masque de plongée',''],
['v2','table','vlog','Perche à selfie','<path d="M12 56 48 14" stroke="#454952" stroke-width="6" stroke-linecap="round"/><rect x="38" y="0" width="17" height="28" rx="3" fill="#17181b" transform="rotate(12 46 14)"/><circle cx="12" cy="52" r="5" fill="#e8553d"/>'],
['v3','mur','vlog','Carte du monde punaisée','<rect y="14" width="76" height="54" fill="#cfeaf5"/><path d="M8 28c10-8 18-2 16 6s-6 6-4 18c-8-4-14-16-12-24zM36 24c14-6 32 0 32 10-6 8-14 2-18 8s2 16-6 14-6-14-10-18 0-12 2-14z" fill="#5fae78"/><circle cx="18" cy="34" r="3.500" fill="#e6002d"/><circle cx="54" cy="32" r="3.500" fill="#e6002d"/><path d="M18 34 54 32" stroke="#e6002d" stroke-dasharray="4 3"/>'],
['v4','mur','vlog','Mur de photos','<path d="M0 10h76" stroke="#454952" stroke-width="2"/><g fill="#fff"><path d="M4 12h20v26H4zM29 12h20v26H29zM54 12h20v26H54zM16 46h20v26H16zM42 46h20v26H42z"/></g><path d="M7 15h14v14H7zM45 49h14v14H45z" fill="#ff9a5a"/><path d="M32 15h14v14H32zM19 49h14v14H19z" fill="#2fa7c4"/><path d="M57 15h14v14H57z" fill="#ffd23e"/>'],
['v5','table','vlog','Valise jamais défaite','<rect x="4" y="14" width="56" height="42" rx="6" fill="#ffb02e"/><path d="M22 14V4h20v10" fill="none" stroke="#7a4a1d" stroke-width="5"/><path d="M16 14v42M48 14v42" stroke="#d98a00" stroke-width="4"/><circle cx="32" cy="35" r="7" fill="#e8553d"/>'],
['h1','tete','humour','Nez de clown',''],
['h2','mur','humour','Ballons en désordre','<path d="M20 34v50M40 30l-4 54M58 38l-8 46" stroke="#454952" stroke-width="2"/><ellipse cx="20" cy="20" rx="14" ry="17" fill="#e8553d"/><ellipse cx="41" cy="16" rx="14" ry="17" fill="#ffd23e"/><ellipse cx="59" cy="26" rx="14" ry="17" fill="#2fa7c4"/>'],
['h3','table','humour','Poulet en caoutchouc','<path d="M14 56c-10-20 4-30 14-32l2-14c1-10 14-10 14 0l-2 14c14 4 18 20 8 32z" fill="#ffd23e"/><path d="M28 8c0-8 6-8 6-2 2-6 8-4 6 2z" fill="#e6002d"/><path d="m44 12 9 3-9 4z" fill="#ff8a3d"/><circle cx="37" cy="13" r="2" fill="#17181b"/>'],
['h4','mur','humour','Portrait de lama','<rect x="6" y="2" width="64" height="80" fill="#b98a3e"/><rect x="13" y="9" width="50" height="66" fill="#8fd0c0"/><path d="M28 75V38c0-20 20-20 20 0v37z" fill="#fff"/><path d="m29 28-4-14 8 7zM47 28l4-14-8 7z" fill="#fff"/><circle cx="33" cy="38" r="2.500" fill="#17181b"/><circle cx="43" cy="38" r="2.500" fill="#17181b"/><path d="M34 46h8" stroke="#17181b" stroke-width="3"/>'],
['d1','tete','défi','Bandeau de champion',''],
['d2','mur','défi','Chrono géant','<circle cx="38" cy="46" r="34" fill="#fff" stroke="#17181b" stroke-width="7"/><path d="M32 2h12v10H32z" fill="#17181b"/><path d="M38 46V22M38 46l14 9" stroke="#e6002d" stroke-width="5" stroke-linecap="round"/>'],
['d3','table','défi','Coupe du dernier debout','<path d="M16 2h32v18c0 14-8 20-16 20s-16-6-16-20z" fill="#ffd23e"/><path d="M16 7H5c0 12 4 18 12 18M48 7h11c0 12-4 18-12 18" fill="none" stroke="#d99a00" stroke-width="5"/><path d="M27 38h10v9h9v9H18v-9h9z" fill="#d99a00"/>'],
['d4','mur','défi','Cible à ventouses','<circle cx="38" cy="42" r="36" fill="#fff"/><circle cx="38" cy="42" r="27" fill="#e6002d"/><circle cx="38" cy="42" r="17" fill="#fff"/><circle cx="38" cy="42" r="8" fill="#e6002d"/><path d="m44 36 24-26" stroke="#1463c4" stroke-width="5"/>'],
['s1','tete','sérieux','Lunettes rondes',''],
['s2','mur','sérieux','Bibliothèque pleine','<rect width="76" height="84" fill="#7a4a1d"/><path d="M5 6h66v32H5zM5 44h66v34H5z" fill="#4a2a10"/><g><path d="M8 12h9v26H8zM40 10h8v28h-8zM22 50h10v28H22z" fill="#e8553d"/><path d="M18 9h8v29h-8zM50 14h11v24H50zM8 48h12v30H8z" fill="#2fa7c4"/><path d="M28 14h10v24H28zM34 47h9v31h-9zM58 50h10v28H58z" fill="#ffd23e"/><path d="M46 53h9v25h-9z" fill="#fff"/></g>'],
['s3','table','sérieux','Globe terrestre','<circle cx="32" cy="24" r="21" fill="#2fa7c4"/><path d="M18 14c10-6 16 0 13 7s-9 5-7 13c-8-4-10-14-6-20zM40 20c8 0 11 6 8 12s-10 2-8-12z" fill="#5fae78"/><path d="M32 45v6M18 54h28" stroke="#7a4a1d" stroke-width="6"/>'],
['s4','mur','sérieux','Tableau d’enquête','<rect y="6" width="76" height="66" fill="#c98f5a" stroke="#7a4a1d" stroke-width="5"/><path d="M8 14h18v18H8zM48 12h18v14H48zM28 44h20v18H28z" fill="#fff"/><path d="M17 23 57 19 38 53z" fill="none" stroke="#e6002d" stroke-width="2.500"/><path d="M53 48h14" stroke="#fff" stroke-width="4"/>'],
['r1','tete','drama','Lunettes noires d’incognito',''],
['r2','mur','drama','Rideau de théâtre','<path d="M0 0h76v84H0z" fill="#8a1023"/><path d="M12 0v84M28 0v84M46 0v84M62 0v84" stroke="#b81d36" stroke-width="7"/><path d="M0 0h76v12c-12 10-26 0-38 0s-26 10-38 0z" fill="#ffd23e"/>'],
['r3','table','drama','Boîte de mouchoirs','<path d="M6 28h52v28H6z" fill="#7b2fb5"/><path d="M20 28c-2-14 6-10 8-24 8 8 4 12 14 14 4 2 2 8 0 10z" fill="#fff"/><path d="M14 42h36" stroke="#c59be6" stroke-width="5"/>'],
['r4','mur','drama','Mur des captures d’écran','<g fill="#fff"><path d="M2 6h30v40H2zM42 2h30v34H42zM10 52h28v30H10zM46 42h26v38H46z"/></g><path d="M6 14h18M6 22h12M46 10h20M46 18h14M14 60h18M50 52h16M50 62h10" stroke="#8b909b" stroke-width="4"/><circle cx="24" cy="36" r="9" fill="none" stroke="#e6002d" stroke-width="4"/>']];
const DK=Object.fromEntries(DECO.map(d=>[d[0],d]));
const THN={gaming:'Gaming',mode:'Mode et maquillage',vlog:'Vlog','humour':'Humour','défi':'Défi','sérieux':'Sérieux',drama:'Drama'};
/* chaque publication pousse un thème ; les anciens s'effacent peu à peu */
function theme(k,v){for(const q in S.th)S.th[q]*=.985;S.th[k]=(S.th[k]||0)+v}
const themes=()=>Object.entries(S.th).filter(x=>x[1]>.05).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const decoN=()=>S.peak<2000?0:Math.min(DECO.length-1,1+Math.floor(Math.log(S.peak/2000)/Math.log(1.55)));
/* un nouveau bloc : 7 fois sur 10 dans ton thème principal, sinon dans le second */
function decoNew(){const th=themes(),left=DECO.filter(d=>d[2]!=='enzo'&&!S.own.includes(d[0]));if(!left.length)return;let k=th[Math.random()<.7?0:1]||th[0]||'vlog',l=left.filter(d=>d[2]===k);if(!l.length)l=left.filter(d=>th.slice(0,3).includes(d[2]));const d=pick(l.length?l:left);S.own.push(d[0]);place(d[0]);return d}
function place(id){const s=DK[id][1];if(s==='tete')S.put.tete=id;else{const p=[S.put[s][0]||null,S.put[s][1]||null];let i=p.indexOf(null);if(i<0){R.sw=R.sw||{};i=R.sw[s]?1:0;R.sw[s]=!R.sw[s]}p[i]=id;S.put[s]=p}}
function mixDeco(){const o=s=>shuffle(S.own.filter(x=>DK[x][1]===s)),t=o('tete');S.put={tete:Math.random()<.85?t[0]||null:null,mur:o('mur').slice(0,2),table:o('table').slice(0,2)}}
/* ce qui est posé sur l'étagère, avec un petit effet quand l'objet vient d'arriver */
const surEtagere=()=>{const o=k=>S.put[k].map(id=>id&&DK[id]?[DK[id][4],R.nw===id]:0);return{mur:o('mur'),table:o('table'),plaques:PLQ.slice(0,S.plq).map((_,i)=>plaque(i))}};
/* fiche déco : la pièce reste visible en haut et change à chaque toucher */
const SLOT=[['tete','Sur toi','un seul à la fois'],['mur','Au mur','deux maximum'],['table','Sur les tables','deux maximum']];
const isPut=id=>S.put.tete===id||S.put.mur.includes(id)||S.put.table.includes(id);
const objSvg=id=>{const s=DK[id][1];return s==='tete'?portrait(ART.interieur(ART.dessin({...av(),plus:ART.TETE[id]},{fond:0,bouche:6})),'none'):`<svg viewBox="${s==='mur'?'-3 -3 82 90':'-3 -8 70 68'}" aria-hidden="true">${DK[id][4]}</svg>`};
const decoRoom=()=>room(S.home,{mood:'smile',vb:'20 58 320 222'});
function decoSheet(){R.nw=null;const miss=DECO.filter(d=>d[2]!=='enzo'&&!S.own.includes(d[0])).length;sheet(`<div class="live-room" id="lroom">${decoRoom()}</div><div class="dscroll"><div class="dhead"><h2 style="font-size:23px">Ma déco</h2>${S.own.length>2?'<button class="btn" data-a="mix">Au hasard</button>':''}</div><p class="note">Touche un objet pour le mettre ou l’enlever.</p>${SLOT.map(([k,n,l])=>{const o=S.own.filter(x=>DK[x][1]===k);return o.length?`<div><b>${n}</b> <span class="note">${l}</span><div class="objs">${o.map(id=>`<button data-a="obj:${id}" data-o="${id}" class="${isPut(id)?'on':''}" aria-pressed="${isPut(id)}">${objSvg(id)}<span>${DK[id][3]}</span></button>`).join('')}</div></div>`:''}).join('')}<p class="note">${miss?`Encore ${miss} objet${miss>1?'s':''} à gagner. Ce que tu publies décide des prochains : ${themes().slice(0,2).map(x=>THN[x]).join(' ou ')||'poste d’abord quelques vidéos'}.`:'Collection complète.'}</p></div><div class="dfoot"><button class="btn big" data-a="shut">Terminé</button></div>`);document.activeElement?.blur()}
function decoLive(){const e=$('lroom');if(!e)return;e.innerHTML=decoRoom();for(const b of $('modal').querySelectorAll('[data-o]')){const o=isPut(b.dataset.o);b.classList.toggle('on',o);b.setAttribute('aria-pressed',o)}if(R.app==='ev'){const p=view.querySelector('.card .pic');if(p)p.innerHTML=evPic()}save()}
const evPic=()=>room(S.home,{mood:'smile',vb:WIDE})+(S.own.length?'<em>Décorer</em>':'');
const WIDE='0 44 360 202.5',FACE='20 76 320 180',MINI='100 108 260 146.25',PLEIN='0 60 360 202.5';
/* cadrage d'une appli : vertical (Goldfish), direct (Basement) ou large (SkipAd et le reste) */
const formatDe=vb=>!vb?'gf':/^0 (46|20) 360 270$/.test(vb)?'ba':'sa';
const CHATS=[['#f2963a','#fff0d8','#c96a1e'],['#3a3f50','#fff','#5a6076'],['#b9bcc4','#fff','#8b909b']];
/* la pièce n° l, avec toi dedans. o.mood tête · o.duo créateur invité · o.set ou o.prop événement · o.bare sans matériel ni déco */
function room(l,o={}){{const k=o.set||String(o.prop||'').split(':')[0];if(k&&SETS[k])return setRoom(k,o)}
 const g=o.bare?null:o.gear||S.gear;
 return ART.lieu(l,clr(),{o:enTenue(),bouche:expr(o.mood||'smile',o.graine),fmt:formatDe(o.vb),cadre:o.vb==='86 92 190 170'?'390 250 820 732':'',
  duo:o.duo!=null?1:0,invites:o.duo!=null?[figure(CRK[o.duo])]:[],deco:!o.bare&&l===S.home?surEtagere():0,gear:g,
  minou:S.cat&&(o.cat??catNow())?CHATS[S.cat-1]:0,devant:!o.bare&&o.vb&&l===S.home&&(S.deal.cb||S.deal.am)?`<g transform="translate(270 -500) scale(4.2)">${ART.cerne(deskS(),3)}</g>`:''})}
/* les miniatures : la même image, mais figée et gardée en mémoire, pour ne pas ralentir les listes */
const IMGS=new Map();
function vignette(cle,f){if(typeof Blob==='undefined'||!URL.createObjectURL)return f();let u=IMGS.get(cle);if(!u){u=URL.createObjectURL(new Blob([f()],{type:'image/svg+xml'}));IMGS.set(cle,u);if(IMGS.size>60){const[k,v]=IMGS.entries().next().value;IMGS.delete(k);URL.revokeObjectURL(v)}}return`<img class="im" src="${u}" alt="" decoding="sync" draggable="false">`}
const mini=(l,o)=>vignette(JSON.stringify([l,o,av(),S.put.tete,S.cat,S.q?.c,S.ft?.l]),()=>room(l,o));

/* photos Envy : 0 à 5, sinon C (le chat) ou M (la mission en cours) */
const SC=[0,1,2,3,4,5];
const scene=i=>vignette(JSON.stringify([i,av(),S.put.tete,S.cat,S.ft?.l]),()=>typeof i==='number'?ART.photo(i,clr(),joueur(7)):scX(i));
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

