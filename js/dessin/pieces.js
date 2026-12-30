/* ================= LES 6 LOGEMENTS : UN COIN DE PIÈCE, UN NÉON =================
 Vraie perspective : a = mètres le long du mur de gauche, b = le long du mur de droite, h = hauteur ; le coin est à 0.
 Chaque couleur passe par lit() : c'est la lumière qui la change, pas un filtre posé dessus. */
Object.assign(ART,(()=>{const{PT,M,D,ov,pt,LU,re,etoile,mel,dessin,COUL}=ART;

const NEON=['#2f9bff','#ff3d8b','#5fe04f','#8d5cff'];
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
let LUM=NEON[0],nd=0;
/* e : force de la lumière reçue */
const lit=(c,e=1)=>{const L=rgb(LUM);return hex(rgb(c).map((v,i)=>v*(.2+.8*L[i]/255)*e*.92+L[i]*.05))};
const X='#14121c',LG_=6;
const f=(d,c,e=1,w=LG_)=>{const i='zd'+(++nd);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><path d="${d}" fill="${lit(c,e*.66)}"/><path d="${d}" fill="${lit(c,e)}" transform="translate(-12 -10)"/></g>`+(w?`<path d="${d}" fill="none" stroke="${X}" stroke-width="${w}"/>`:'')};
const a_=(d,c,e=1)=>`<path d="${d}" fill="${lit(c,e)}"/>`,n_=(d,w=4,c=X)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,v_=(d,c,o=1)=>`<path d="${d}" fill="${c}" fill-opacity="${o}"/>`;
const B=(x,y,w,h,r=0)=>r?`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`:`M${x} ${y}H${x+w}V${y+h}H${x}Z`;
const tx=(t,x,y,s,c=X,r=0,e='')=>`<text x="${x}" y="${y}" font-family="system-ui,-apple-system,sans-serif" font-weight="900" font-size="${s}" text-anchor="middle" fill="${c}" ${r?`transform="rotate(${r} ${x} ${y})"`:''} ${e}>${t}</text>`;
/* tube néon et halo */
const neon=(d,w=12)=>[[w*5,.13],[w*3,.22],[w*1.9,.45]].map(([k,o])=>`<path d="${d}" fill="none" stroke="${LUM}" stroke-width="${k}" stroke-opacity="${o}"/>`).join('')+`<path d="${d}" fill="none" stroke="${LUM}" stroke-width="${w}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w*.45}"/>`;
const halo=(x,y,r,o=.6,ry=r)=>{const i='zh'+(++nd);return`<radialGradient id="${i}"><stop offset="0" stop-color="${LUM}" stop-opacity="${o}"/><stop offset=".5" stop-color="${LUM}" stop-opacity="${o*.38}"/><stop offset="1" stop-color="${LUM}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="url(#${i})"/>`};
const cone=(d,o=.2)=>v_(d,LUM,o);

/* --- la caméra : une par appli --- */
const FMT={
 gf:{n:'Goldfish',w:900,h:1600,f:900,cx:640,hz:690,ht:3.2,p:[126,618,1.08]},
 sa:{n:'SkipAd',w:1600,h:900,f:700,cx:1400,hz:450,ht:2.75,p:[386,276,1.38]},
 ba:{n:'Basement',w:1600,h:900,f:760,cx:1420,hz:470,ht:2.75,p:[350,308,1.5]}};
for(const k in FMT)FMT[k].k=k;
let F_M=FMT.gf;const CA=.5,CB=.866,DI=3.2,OE=1.25;
const prof=(a,b)=>(F_M.di||DI)-CA*a-CB*b,P3=(a,b,h)=>{const d=Math.max(.12,prof(a,b)),k=F_M.f/d;return[+(F_M.cx+(CA*b-CB*a)*k).toFixed(1),+(F_M.hz-(h-OE)*k).toFixed(1)]};
const pol=(l)=>'M'+l.map(p=>P3(...p).join(' ')).join('L')+'Z';
/* une ligne 3D, coupée avant de passer derrière la caméra */
const lig=(p,q)=>{let r=q;for(let t=1;t>0&&prof(r[0],r[1])<.3;t-=.02)r=p.map((v,i)=>v+(q[i]-v)*t);return`M${P3(...p).join(' ')}L${P3(...r).join(' ')}`};
/* dessin en centimètres posé sur un mur : A = gauche, B = droite */
const surA=d=>d.replace(PT,(_,x,y)=>P3(x/100,0,y/100).join(' ')),surB=d=>d.replace(PT,(_,x,y)=>P3(0,x/100,y/100).join(' '));
const re_=(x,y,w,h)=>`M${x} ${y}L${x+w} ${y}L${x+w} ${y+h}L${x} ${y+h}Z`,cer=(x,y,r,q=r)=>`M${x-r} ${y}C${x-r} ${y+q*.55} ${x-r*.55} ${y+q} ${x} ${y+q}C${x+r*.55} ${y+q} ${x+r} ${y+q*.55} ${x+r} ${y}C${x+r} ${y-q*.55} ${x+r*.55} ${y-q} ${x} ${y-q}C${x-r*.55} ${y-q} ${x-r} ${y-q*.55} ${x-r} ${y}Z`;
/* un pavé posé dans la pièce */
const pave=(a0,a1,b0,b1,h0,h1,c,e=1)=>f(pol([[a1,b0,h0],[a1,b1,h0],[a1,b1,h1],[a1,b0,h1]]),c,.72*e)+f(pol([[a0,b1,h0],[a1,b1,h0],[a1,b1,h1],[a0,b1,h1]]),c,.96*e)+(h1<OE?f(pol([[a0,b0,h1],[a1,b0,h1],[a1,b1,h1],[a0,b1,h1]]),c,1.12*e):'');
let FA=4.4,FB=3.05;
/* la boîte : plafond, deux murs, sol, et les ombres dans le coin */
const boite=(c,s,{pl=c,lames=.34,plinthes='#ffffff',murA='',murB='',eA=.6,eB=.42,plaf=.26}={})=>{const H=F_M.ht,g=(x1,x2,o)=>{const i='zg'+(++nd);return[`<linearGradient id="${i}" gradientUnits="userSpaceOnUse" x1="${x1}" x2="${x2}" y1="0" y2="0"><stop offset="0" stop-color="#070613" stop-opacity="${o}"/><stop offset="1" stop-color="#070613" stop-opacity="0"/></linearGradient>`,`url(#${i})`]};
 const A=pol([[0,0,0],[FA,0,0],[FA,0,H],[0,0,H]]),B_=pol([[0,0,0],[0,FB,0],[0,FB,H],[0,0,H]]),[x0,y0]=P3(0,0,0),l=P3(FA,0,0),r=P3(0,FB,0),S=`M${l.join(' ')}L${x0} ${y0}L${r.join(' ')}L${r[0]} 4000L${l[0]} 4000Z`,i='zs'+(++nd),ga=g(x0,x0-F_M.f*.42,.5),gb=g(x0,x0+F_M.f*.3,.45);
 return`<rect x="-3000" y="-3000" width="8000" height="8000" fill="${lit(pl,plaf)}"/>`+a_(A,c,eA)+(murA||'')+a_(B_,c,eB)+(murB||'')+ga[0]+gb[0]+`<path d="${A}" fill="${ga[1]}"/><path d="${B_}" fill="${gb[1]}"/>`
 +(plinthes?a_(pol([[0,0,0],[FA,0,0],[FA,0,.12],[0,0,.12]]),plinthes,.62)+a_(pol([[0,0,0],[0,FB,0],[0,FB,.12],[0,0,.12]]),plinthes,.44)+n_(lig([0,0,.12],[FA,0,.12])+lig([0,0,.12],[0,FB,.12]),4):'')
 +`<clipPath id="${i}"><path d="${S}"/></clipPath><path d="${S}" fill="${lit(s,.5)}"/><g clip-path="url(#${i})">${lames?n_(Array.from({length:12},(_,k)=>lig([0,k*.3+.3,0],[5,k*.3+.3,0])).join(''),4,lit(s,lames)):''}</g>`
 +n_(lig([0,0,0],[FA,0,0])+lig([0,0,0],[0,FB,0])+lig([0,0,H],[FA,0,H])+lig([0,0,H],[0,FB,H])+`M${x0} ${y0}L${P3(0,0,H).join(' ')}`,LG_)};
/* reflet du néon sur le sol, et bande lumineuse le long du plafond */
const refl=(o=.5)=>{const[x,y]=P3(.9,.7,0);return halo(x,y,F_M.f*.75,o,F_M.f*.2)};
const bande=(h=F_M.ht-.1,w=11)=>neon(lig([0,0,h],[FA,0,h])+lig([0,0,h],[0,FB,h]),w);
const haloA=(x,y,r,o)=>{const[p,q]=P3(x/100,0,y/100);return halo(p,q,r*F_M.f/300,o)},haloB=(x,y,r,o)=>{const[p,q]=P3(0,x/100,y/100);return halo(p,q,r*F_M.f/300,o)};
const V=(g,s,b=s)=>F_M.k==='gf'?g:F_M.k==='sa'?s:b;               /* une valeur par appli */
const vitre=(a,c1='#1a1c3c',c2='#5a5f9c')=>{const i='zn'+(++nd);return`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lit(c1,.8)}"/><stop offset="1" stop-color="${lit(c2,.95)}"/></linearGradient><path d="${a}" fill="url(#${i})"/>`};
/* couleurs « à moitié » éclairées : pour les objets qu'on doit reconnaître du premier coup */
const mi=(c,k=.42,e=1)=>mel(lit(c,1.12*e),k,rgb(c).map(v=>v*e));
const q_=(d,c,k=.42,w=5,e=1)=>{const i='zq'+(++nd);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><path d="${d}" fill="${mi(c,k,.68*e)}"/><path d="${d}" fill="${mi(c,k,e)}" transform="translate(-7 -6)"/></g>`+(w?`<path d="${d}" fill="none" stroke="${X}" stroke-width="${w}"/>`:'')};
const p_=(d,c,k=.42,e=1)=>`<path d="${d}" fill="${mi(c,k,e)}"/>`,l_=(d,c,w=4,k=.42,e=1)=>`<path d="${d}" fill="none" stroke="${mi(c,k,e)}" stroke-width="${w}"/>`;
const gp=(x,y,k,s,cl='')=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${k.toFixed(3)})">${cl?`<g class="${cl}">${s}</g>`:s}</g>`;
/* rectangle arrondi en couples de points, pour pouvoir le coucher sur n'importe quel plan */
const rr=(x,y,w,h,r)=>`M${x+r} ${y}L${x+w-r} ${y}C${x+w} ${y} ${x+w} ${y} ${x+w} ${y+r}L${x+w} ${y+h-r}C${x+w} ${y+h} ${x+w} ${y+h} ${x+w-r} ${y+h}L${x+r} ${y+h}C${x} ${y+h} ${x} ${y+h} ${x} ${y+h-r}L${x} ${y+r}C${x} ${y} ${x} ${y} ${x+r} ${y}Z`;
const surP=b=>d=>d.replace(PT,(_,x,y)=>P3(x/100,b,y/100).join(' '));
/* contour souple passant par des points 3D (tissus) */
const doux=l=>{const p=l.map(q=>P3(...q)),n=p.length;return`M${p[0].join(' ')}`+p.map((_,i)=>{const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];return`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(d[0]-b[0])/6).toFixed(1)} ${(c[1]-(d[1]-b[1])/6).toFixed(1)} ${c[0]} ${c[1]}`}).join('')+'Z'};
const pli=(...l)=>{const p=l.map(q=>P3(...q));return`M${p[0].join(' ')}Q${p[1].join(' ')} ${p[2].join(' ')}`};
const ech=(a,b)=>F_M.f/prof(a,b);                                  /* pixels par mètre à cet endroit */
/* feuille de monstera, tige en bas */
const FEU='M0 0C-30 -4 -64 -20 -74 -52L-38 -52L-80 -72C-84 -92 -78 -112 -68 -126L-33 -98L-56 -138C-38 -158 -14 -166 0 -174C14 -166 38 -158 56 -138L33 -98L68 -126C78 -112 84 -92 80 -72L38 -52L74 -52C64 -20 30 -4 0 0Z';
const feuille=(x,y,k,r,c,e=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">`+q_(FEU,c,.4,5/k,e)+l_('M0 -4L0 -158M0 -40L-44 -36M0 -40L44 -36M0 -72L-52 -84M0 -72L52 -84M0 -108L-34 -128M0 -108L34 -128','#bff0c4',3.5,.3,e*.9)+'</g>';
const palmier=(x,y,k,o=1,d=0)=>gp(x,y,k,q_('M-20 0C6 -150 0 -330 -34 -476L2 -488C40 -330 46 -150 26 0Z','#a86f3b',.2,5,o)+l_('M-6 -70L28 -74M0 -140L34 -146M0 -210L32 -218M-6 -280L24 -290M-14 -350L14 -360M-24 -416L4 -426','#6b4423',5,.2,o)
 +`<g class="bal" style="animation-delay:-${d}s;transform-origin:50% 60%">`+[['M-14 -482C-74 -470 -130 -420 -150 -340C-128 -356 -118 -366 -110 -380C-108 -362 -104 -356 -100 -350C-84 -400 -52 -440 -14 -482Z'],['M-14 -482C-80 -560 -176 -560 -232 -486C-206 -494 -190 -496 -176 -494C-184 -484 -188 -476 -190 -466C-140 -500 -76 -500 -14 -482Z'],['M-14 -482C-40 -590 -120 -644 -206 -624C-184 -614 -172 -606 -164 -596C-176 -594 -184 -590 -192 -584C-120 -580 -62 -548 -14 -482Z'],['M-14 -482C0 -596 72 -660 162 -644C142 -634 130 -624 122 -612C134 -612 142 -610 152 -606C84 -594 28 -556 -14 -482Z'],['M-14 -482C54 -556 150 -546 200 -466C176 -476 160 -478 146 -476C154 -466 158 -458 160 -448C112 -488 48 -494 -14 -482Z'],['M-14 -482C46 -466 96 -410 108 -332C90 -350 80 -362 74 -376C70 -360 66 -352 60 -344C48 -400 20 -440 -14 -482Z']].map(([d],i)=>q_(d,i%2?'#3fae62':'#2f9a56',.22,5,o)).join('')+q_(ov(-24,-470,15),'#8a5a34',.3,4,o)+q_(ov(4,-466,15),'#8a5a34',.3,4,o)+'</g>');
/* un immeuble : volume, étages, fenêtres et un toit différent à chaque fois */
const immeuble=(x,y,w,h,c,toit,g,u)=>{const L=[[],[]],cols=Math.max(2,Math.round(w/30)),lw=(w-16)/cols,lg=Math.floor((h-24)/30),sd=w*.2;
 for(let r=0;r<lg;r++)for(let q=0;q<cols;q++){const z=(r*13+q*7+g*5+((r*q)%3))%7;if(z<4)L[z===1?1:0].push(re(+(x+9+q*lw).toFixed(1),y+18+r*30,+(lw-6).toFixed(1),17))}
 const m=x+w/2;
 return(toit==='antenne'?n_(`M${m} ${y}V${y-86}M${m-14} ${y-30}H${m+14}M${m-9} ${y-52}H${m+9}`,6)+`<path class="bli" d="${ov(m,y-90,7)}" fill="#ff2a3d"/>`:toit==='fleche'?f(`M${x+w*.2} ${y}L${m} ${y-110}L${x+w*.8} ${y}Z`,c,.9,5):toit==='gradins'?f(re(x+w*.14,y-34,w*.72,36),c,.85,5)+f(re(x+w*.3,y-64,w*.4,32),c,.9,5)+n_(`M${m} ${y-64}V${y-100}`,5):toit==='dome'?f(`M${x+w*.12} ${y}C${x+w*.12} ${y-74} ${x+w*.88} ${y-74} ${x+w*.88} ${y}Z`,c,1,5):toit==='citerne'?n_(`M${m-18} ${y}V${y-24}M${m+18} ${y}V${y-24}`,6)+f(re(m-26,y-58,52,36),c,1.1,5)+f(`M${m-32} ${y-56}L${m} ${y-82}L${m+32} ${y-56}Z`,c,.8,5):toit==='biseau'?f(`M${x} ${y+4}L${x+w} ${y-60}V${y+4}Z`,c,1,5):'')
 +`<path d="${re(x,y,w,h)}" fill="${lit(c,.86)}"/><path d="${re(x+w-sd,y,sd,h)}" fill="${lit(c,.52)}"/>`+v_(L[0].join(''),'#ffd98a',.95)+v_(L[1].join(''),LUM,.95)+n_(re(x,y,w,h),5)+a_(re(x-5,y-7,w+10,13),c,1.1)+n_(re(x-5,y-7,w+10,13),4)};
const HELICO=(x,y,k)=>`<g class="hel" transform="translate(${x} ${y}) scale(${k})">`+v_('M40 40L-90 360H170Z','#fff6cf',.16)+q_('M-150 -6L-40 -16V14Z','#ff5a4a',.5,5)+q_('M-162 -40L-138 -40L-130 6L-152 6Z','#ff5a4a',.5,5)+q_('M-54 -4C-50 -46 0 -56 40 -48C76 -40 92 -10 84 14C78 36 30 40 -4 36C-36 34 -56 20 -54 -4Z','#ff5a4a',.5,5)+q_('M34 -40C66 -36 80 -14 80 4H34Z','#bfe6ff',.6,5)+n_('M-20 38V56M46 38V56M-44 58H78',7)+n_('M10 -52V-70',8)+`<path class="rot" d="M-110 -72H130" stroke="#e6e9f2" stroke-opacity=".85" stroke-width="9" fill="none"/>`+`<path class="bli" d="${ov(-150,-46,7)}" fill="#ff2a3d"/>`+'</g>';
/* ===== LE CHAT : assis de face, assis de dos, ou en boule. Origine : le point où il est posé ===== */
let CHAT=['#f2963a','#fff0d8','#c96a1e'];const ROUX=CHAT;
const chat=(pose,[c,b,z]=CHAT)=>{const T=(d,w)=>`<path d="${d}" fill="none" stroke="${X}" stroke-width="${w+11}"/><path d="${d}" fill="none" stroke="${mi(c,.62)}" stroke-width="${w}"/>`,O=(d,cc,w=5)=>q_(d,cc,.62,w),R=(d,w=6)=>l_(d,z,w,.62);
 const tete=(y,dos)=>O(`M-58 ${y-14}L-66 ${y-78}L-22 ${y-50}ZM58 ${y-14}L66 ${y-78}L22 ${y-50}Z`,c)+(dos?'':p_(`M-52 ${y-32}L-56 ${y-60}L-34 ${y-46}ZM52 ${y-32}L56 ${y-60}L34 ${y-46}Z`,'#ff9fb0',.62))+O(`M0 ${y-60}C46 ${y-60} 76 ${y-34} 76 ${y}C76 ${y+34} 42 ${y+50} 0 ${y+50}C-42 ${y+50} -76 ${y+34} -76 ${y}C-76 ${y-34} -46 ${y-60} 0 ${y-60}Z`,c)+R(`M0 ${y-56}V${y-32}M-18 ${y-52}L-15 ${y-34}M18 ${y-52}L15 ${y-34}`);
 const face=(y,dort)=>p_(ov(0,y+24,34,22),b,.62)+n_(`M-44 ${y+2}C-38 ${y+12} -24 ${y+12} -18 ${y+2}M18 ${y+2}C24 ${y+12} 38 ${y+12} 44 ${y+2}`,6)+v_(`M-9 ${y+14}H9L0 ${y+23}Z`,'#ff6f8d')+n_(`M0 ${y+22}V${y+28}C-4 ${y+36} -14 ${y+36} -17 ${y+30}M0 ${y+28}C4 ${y+36} 14 ${y+36} 17 ${y+30}`,4)+n_(`M-48 ${y+20}L-92 ${y+12}M-48 ${y+28}L-90 ${y+34}M48 ${y+20}L92 ${y+12}M48 ${y+28}L90 ${y+34}`,3,'#ffffffb0');
 if(pose==='bouleD')return'<g transform="scale(-1 1)">'+chat('boule',[c,b,z])+'</g>';if(pose==='boule')return v_(ov(0,0,128,16),'#070613',.4)+`<g class="dod">`+O('M-118 -14C-132 -84 -60 -122 20 -116C96 -112 134 -66 122 -18C112 4 -104 6 -118 -14Z',c,6)+R('M40 -112L46 -88M72 -100L72 -76M100 -80L92 -60')+'</g>'+T('M108 -22C70 10 -10 6 -66 -4',24)+`<g transform="translate(-56 -52) scale(.86) rotate(-8)">`+tete(0)+face(0,1)+'</g>';
 if(pose==='griffe')return v_(ov(6,0,92,14),'#070613',.4)+'<g class="grc"><g class="que">'+T('M40 -16C96 4 138 -30 122 -78C116 -96 128 -108 140 -104',21)+'</g>'
  +'<g class="gr1">'+T('M-40 -160C-84 -182 -106 -226 -108 -284',30)+n_('M-119 -300V-286M-108 -304V-289M-97 -300V-286',4.5)+'</g><g class="gr2">'+T('M6 -190C-24 -236 -44 -284 -56 -340',30)+n_('M-68 -354V-341M-57 -359V-345M-46 -355V-342',4.5)+'</g>'
  +O(ov(-36,-10,36,17)+ov(36,-10,36,17),b)+O('M-62 -14C-86 -74 -62 -176 0 -200C62 -176 86 -74 62 -14C34 -2 -34 -2 -62 -14Z',c,6)+R('M0 -150V-122M-24 -130L-19 -106M24 -130L19 -106M0 -100V-78M-20 -84L-16 -62M20 -84L16 -62')+'<g transform="translate(12 -204) rotate(9) scale(.9)">'+tete(0,1)+'</g></g>';
 return v_(ov(0,0,96,14),'#070613',.4)+`<g class="que">`+T('M44 -14C120 -4 140 -50 116 -84',22)+'</g>'+O('M-70 -4C-92 -70 -58 -150 0 -154C58 -150 92 -70 70 -4C40 8 -40 8 -70 -4Z',c,6)+R('M0 -140V-112M-22 -122L-18 -98M22 -122L18 -98M0 -92V-70')+tete(-194,1);
};
const poseChat=(pose,a,b,h,k=1)=>{const[x,y]=P3(a,b,h);return`<g class="chat">`+gp(x,y,ech(a,b)/430*k,chat(pose))+'</g>'};
/* ===== LES GROS MEUBLES DU CÔTÉ GAUCHE (l'appareil est en face de a = 1,6) ===== */
/* un volume vu de face : devant, le côté qu'on voit, et le dessus s'il est sous les yeux */
const cube=(a0,a1,b0,b1,h0,h1,c,k=.42,w=5)=>{const g=(l,e)=>p_(pol(l),c,k,e)+n_(pol(l),w),ca=(F_M.di||DI)*CA,x=a0>ca?a0:a1<ca?a1:null;
 return(h0>OE?g([[a0,b0,h0],[a1,b0,h0],[a1,b1,h0],[a0,b1,h0]],.5):'')+(x===null?'':g([[x,b0,h0],[x,b1,h0],[x,b1,h1],[x,b0,h1]],.7))+(h1<OE?g([[a0,b0,h1],[a1,b0,h1],[a1,b1,h1],[a0,b1,h1]],1.12):'')+g([[a0,b1,h0],[a1,b1,h0],[a1,b1,h1],[a0,b1,h1]],.95)};
/* objet dessiné à plat (430 unités par mètre), posé en (a,b,h) */
const pose3=(a,b,h,d,k=1)=>{const[x,y]=P3(a,b,h);return gp(x,y,ech(a,b)/430*k,d)};
/* le vieil ordinateur, dessiné bien de face : écran à tube carré sur son boîtier, clavier, souris à fil */
const vieilOrdi=()=>{const bh=V(.84,.7),d0=V(1.2,2.36),d1=V(2.08,3.6),c='#e6dcc0',px=(l,k)=>v_(l.map(([x,y,w=1,h=1])=>re(-66+x*6,-232+y*6,w*6,h*6)).join(''),k);
 return cube(d0,d1,0,.6,bh-.05,bh,'#b98a55')+cube(d0+.02,d0+.08,.04,.56,0,bh-.05,'#a8743f')+cube(V(1.98,3.34),d1,.02,.56,0,bh-.05,'#a8743f')
 +pose3(V(1.69,2.95),.34,bh,v_(ov(6,4,168,14),'#070613',.4)
  /* boîtier */
  +q_(rr(-136,-58,272,56,10),c,.55,6)+q_(rr(26,-44,88,14,5),'#cfc4a4',.5,4)+n_('M38 -37H102',4)+n_('M-116 -42H-52M-116 -32H-52M-116 -22H-52',4,mi('#9a9078',.45))+q_(rr(-34,-42,26,24,6),'#cfc4a4',.5,4)+`<path class="bli" d="${ov(104,-18,5)}" fill="#5fe04f"/>`
  /* écran */
  +q_('M-70 -70H70L58 -56H-58Z','#b3a888',.5,5)+q_(rr(-114,-286,228,220,20),c,.56,7)+v_(rr(-102,-278,204,7,3),'#fff',.4)+q_(rr(-90,-264,180,156,20),'#b3a888',.45,5)+v_(rr(-78,-252,156,132,16),'#10231c')+halo(0,-186,120,.5)
  +px([1,8,15].flatMap(q=>[[q+1,1,3],[q,2,5],[q,3],[q+2,3],[q+4,3],[q+1,4],[q+3,4]]),'#7dff9a')+px([[8,16,5],[9,15,3],[10,14]],'#ffffff')+px([[10,10,1,2]],'#ffd23e')+px([[3,8],[17,9],[14,6],[6,12]],'#cfffe0')
  +v_('M-66 -244H-30L-58 -132H-70V-238Z','#fff',.13)+q_(ov(56,-88,9),'#8b8268',.5,4)+q_(ov(84,-88,9),'#8b8268',.5,4)+l_('M-88 -94H-30M-88 -84H-30','#9a9078',4,.45)
  /* clavier et souris */
  +n_('M150 8C186 -6 176 -40 138 -34',4)+q_(rr(-122,4,214,34,9),c,.58,6)+`<path d="M-108 14H80M-108 22H80M-86 30H56" stroke="${mi('#8b8268',.5)}" stroke-width="6" stroke-dasharray="9 5" stroke-linecap="butt" fill="none"/>`+q_(rr(124,2,42,34,14),c,.58,5)+n_('M145 4V18M126 18H164',3),V(.84,1.12))};
/* la cuisine : placards fermés, carrelage, et un grand évier où la vaisselle attend */
const cuisine=()=>{const g0=V(1.46,2.56),g1=V(1.96,3.0),k0=V(.98,1.95),k1=V(2.7,3.85),bf=V(.52,.56),F=surP(bf),m=(g0+g1)/2,W='#8fd0c0',N=(a0,a1,n)=>Array.from({length:n},(_,i)=>[a0*100+i*(a1-a0)*100/n,(a1-a0)*100/n]);
 const porte=(f_,x,w,y,h,g,haut)=>q_(f_(rr(x+1,y,w-2,h,1.5)),W,.45,4.5)+l_(f_(rr(x+w*.16,y+h*.1,w*.68,h*.8,1)),'#d9f5ec',3.5,.45)+q_(f_(rr(g?x+w*.86:x+w*.06,haut?y+4:y+h-18,w*.07,13,.8)),'#f7f3ea',.55,3);
 return a_(surA(re_(k0*100,91,(k1-k0)*100,64)),'#ffffff',.74)+n_([0,1,2,3,4].map(i=>surA(`M${k0*100} ${91+i*16}L${k1*100} ${91+i*16}`)).join('')+Array.from({length:Math.round((k1-k0)/.16)+1},(_,i)=>surA(`M${k0*100+i*16} 91L${k0*100+i*16} 155`)).join(''),3,lit('#9fb8b4',.7))
 +[[1,2],[3,0],[4,3],[6,1],[7,3],[9,0],[10,2]].filter(([i])=>k0+i*.16+.16<k1).map(([i,j])=>p_(surA(re_(k0*100+i*16+.8,91+j*16+.8,14.4,14.4)),'#ff8f74',.4,.85)).join('')
 /* les placards du haut */
 +cube(g0-V(0,.06),k1,0,.34,1.55,V(2.25,2.35),W)+N(g0-V(0,.06),k1,V(4,5)).map(([x,w],i)=>porte(surP(.34),x,w,158,V(64,74),i%2,1)).join('')
 /* les placards du bas et le plan de travail */
 +cube(k0,k1,0,bf,0,.86,W)+N(k0,g0,2).map(([x,w],i)=>porte(F,x,w,10,72,!(i%2))).join('')+N(g0,g1,2).map(([x,w],i)=>porte(F,x,w,10,50,!(i%2))).join('')+N(g1,k1,3).map(([x,w],i)=>porte(F,x,w,10,72,i%2)).join('')
 +cube(k0-.02,k1,0,bf+.03,.86,.91,'#c98e54')
 /* l'évier en céramique : la cuve, puis son grand devant blanc */
 +(()=>{const B0=.12,B1=bf+.05,r=[[g0,B0,.93],[g1,B0,.93],[g1,B1,.93],[g0,B1,.93]],c=[[g0+.04,B0+.05,.93],[g1-.04,B0+.05,.93],[g1-.04,B1-.05,.93],[g0+.04,B1-.05,.93]];
  return p_(pol([[g0,B1,.64],[g0,B1,.93],[g0,B0,.93],[g0,B0,.64]]),'#ffffff',.5,.7)+p_(pol(r),'#ffffff',.55,1.1)+n_(pol(r),5)+p_(pol(c),'#7f98a0',.45,.7)+n_(pol(c),4)
  /* le robinet en col de cygne et ses deux poignées */
  +pose3(V(m,g1-.09),.1,.93,`<g transform="scale(${V(1,-1)} 1)">`+(d=>n_(d,27)+l_(d,'#c9cdd5',16,.5)+l_(d.replace(/^M0 0/,'M-3 -4'),'#ffffff',4,.8))('M0 0V-128C0 -196 92 -196 92 -132V-112')+[-46,46].map(x=>q_(re(x-9,-26,18,26),'#c9cdd5',.5,4)+q_(ov(x,-32,19,9),x<0?'#ff6a5a':'#5aa9ff',.6,4)).join('')+`<path class="bli" d="M92 -92C84 -78 84 -70 92 -68C100 -70 100 -78 92 -92Z" fill="#cfefff"/></g>`,V(.86,1.05))
  /* la vaisselle qui dépasse, et la mousse */
  +pose3(m-(g1-g0)*.2,B1-.12,.93,[0,1,2,3].map(q=>q_(ov((q%2)*8-4,-8-q*17,68,15),['#ffffff','#ffd9a8','#ffffff','#8fd0ef'][q],.6,4.5)).join('')+p_(ov(-4,-60,42,7),'#d9e4ea',.5),V(.72,.72))
  +pose3(m+(g1-g0)*.12,B1-.1,.93,[[-44,-6,20],[-14,-14,26],[20,-8,22],[46,-2,16]].map(([x,y,r])=>q_(ov(x,y,r),'#ffffff',.72,4)).join('')+v_(ov(-20,-22,6)+ov(16,-15,5),'#fff'),V(.72,.72))
  +(d=>p_(d,'#ffffff',.5,.98)+n_(d,5))(pol([[g0,B1,.64],[g1,B1,.64],[g1,B1,.93],[g0,B1,.93]]))+n_(lig([g0,B1,.895],[g1,B1,.895]),3.5,mi('#aebcc2',.5))+v_(surP(B1)(rr(g0*100+4,68,2.4,18,1)),'#fff',.8)})()
 /* le liquide vaisselle et son éponge */
 +pose3(g0-.1,.3,.91,q_('M-24 0V-66C-24 -84 -10 -86 -9 -96H9C10 -86 24 -84 24 -66V0Z','#ffd23e',.6,5)+q_(re(-10,-114,20,18),'#ff5a4a',.6,4)+q_(ov(0,-38,13),'#ffffff',.6,3),V(.9,.95))};
/* escalier en colimaçon : marches en bois autour d'un poteau, rampe en métal */
const colimacon=()=>{const a=V(1.64,2.84),b=V(.5,.44),r=V(.44,.42),n=V(16,14),dh=.2,t0=V(3.3,3.5),dt=Math.PI/6,S=[],P=(t,h,q=r)=>[a+q*Math.cos(t),b+q*Math.sin(t),h],bois='#d6a468';
 for(let i=0;i<n;i++){const t=t0+i*dt,h=(i+1)*dh,m=t+dt/2,A=[0,.36,.72,1.08].map(q=>t+q*dt),z=prof(a+r*.6*Math.cos(m),b+r*.6*Math.sin(m)),
   face=[P(A[0],h,.03),...A.map(q=>P(q,h)),P(A[3],h,.03)],bord=[...A.map(q=>P(q,h)),...A.slice().reverse().map(q=>P(q,h-.06))],cote=q=>[P(q,h,.03),P(q,h),P(q,h-.06),P(q,h-.06,.03)],
   dess=h<OE?p_(pol(face),bois,.42,1.08)+n_(pol(face),5):p_(pol(face.map(([x,y])=>[x,y,h-.06])),bois,.38,.55)+n_(pol(face.map(([x,y])=>[x,y,h-.06])),5),
   tr=(l,e)=>p_(pol(l),bois,.42,e)+n_(pol(l),5),bs=prof(...P(m,0))<prof(a,b)?tr(bord,.86):'',B1=P(m,h),B2=P(m,h+.86),R1=P(t-.02,h+.76),R2=P(m,h+.86),R3=P(t+dt+.02,h+.96);
  const tige=`M${P3(...B1).join(' ')}L${P3(...B2).join(' ')}`,main=`M${P3(...R1).join(' ')}Q${P3(...R2).join(' ')} ${P3(...R3).join(' ')}`;
  S.push([z,tr(cote(A[0]),.7)+tr(cote(A[3]),.8)+(h<OE?bs+dess:dess+bs)],[prof(B1[0],B1[1])-.01,n_(tige,12)+l_(tige,'#8b93a8',5,.35)],[prof(B1[0],B1[1])-.02,n_(main,19)+l_(main,'#c9cdd5',10,.4)])}
 const po=`M${P3(a,b,0).join(' ')}L${P3(a,b,F_M.ht).join(' ')}`,[px,py]=P3(a,b,0),e=ech(a,b);
 S.push([prof(a,b),n_(po,e*.1+9)+l_(po,'#5a6070',e*.1,.35)+l_(po,'#9aa3b5',e*.025,.4)]);
 return v_(ov(px,py,e*r*1.05,e*r*.3),'#070613',.4)+S.sort((x,y)=>y[0]-x[0]).map(x=>x[1]).join('')};
/* le fauteuil du loft : bas, incliné, coussins de cuir sombre dans un cadre en bois à barreaux ; le repose-pied va avec */
const CUIR='#5a3a30',BOIS='#e0a060';
const mou=(l,r=16)=>'M'+l.map((p,i)=>{const n=l.length,a=l[(i+n-1)%n],b=l[(i+1)%n],v=(q,d=Math.hypot(q[0]-p[0],q[1]-p[1]))=>[p[0]+(q[0]-p[0])*r/d,p[1]+(q[1]-p[1])*r/d].map(x=>x.toFixed(1)).join(' ');return`${v(a)}Q${p.join(' ')} ${v(b)}`}).join('L')+'Z';
const bout=(d,w=17)=>n_(d,w+11)+l_(d,BOIS,w,.5)+l_(d,'#ffd9a0',w*.22,.55);
const fauteuil=()=>v_(ov(24,-4,236,34),'#070613',.45)+'<g transform="translate(0 -66)">'
 /* côté du fond, puis les pieds */
 +bout('M-168 -196L-190 36M-176 -204L-20 -262M6 -262L60 -8')
 /* le dossier : tranche, face, coutures, et le petit traversin */
 +q_(mou([[150,-120],[206,-140],[272,-404],[222,-400]]),CUIR,.5,6,.7)+q_(mou([[-32,-168],[166,-114],[238,-398],[34,-452]],26),CUIR,.5,7)+n_('M-14 -238C44 -214 118 -194 180 -182M4 -308C62 -286 136 -266 198 -252',4.5)+l_('M-10 -246C48 -224 120 -204 180 -192M8 -316C66 -296 140 -276 200 -262','#a87058',4,.5)
 +q_(mou([[28,-466],[240,-410],[226,-346],[14,-402]],30),CUIR,.5,6,1.14)+l_('M46 -450C104 -434 170 -416 222 -404','#c08a70',5,.5)
 /* l'assise */
 +q_(mou([[-164,-124],[20,-76],[20,-26],[-164,-74]],18),CUIR,.5,6,.92)+q_(mou([[20,-76],[168,-128],[168,-80],[20,-26]],16),CUIR,.5,6,.66)+q_(mou([[-24,-182],[172,-130],[22,-72],[-172,-124]],24),CUIR,.5,6,1.12)+n_('M-116 -148C-52 -132 24 -112 80 -96',4.5)+l_('M-110 -156C-48 -140 28 -120 86 -104','#c08a70',4,.5)
 /* côté proche : pieds, traverse, barreaux, accoudoir */
 +bout('M24 -160L6 84M206 -214L246 22')+bout('M14 -8L222 -84')+bout('M66 -168L58 -28M112 -184L108 -46M158 -198L160 -64',9)
 +q_(mou([[-10,-176],[10,-196],[226,-240],[234,-216],[22,-160],[-2,-158]],9),BOIS,.5,6,1.06)+l_('M10 -182L216 -226','#ffe3b8',4,.5)+'</g>';
const pouf=()=>v_(ov(4,-2,150,22),'#070613',.45)+'<g transform="translate(0 -20)">'+bout('M-10 -120L-6 -40M-106 -92L-116 -6M112 -92L124 -2M16 -58L10 22',15)
 +q_(mou([[-118,-134],[16,-96],[16,-56],[-118,-94]],14),CUIR,.5,6,.92)+q_(mou([[16,-96],[126,-136],[126,-98],[16,-56]],14),CUIR,.5,6,.66)+bout('M-112 -84L16 -46L120 -86',11)
 +q_(mou([[-8,-178],[132,-138],[18,-92],[-126,-134]],22),CUIR,.5,6,1.12)+l_('M-88 -136C-54 -126 -20 -118 12 -108','#c08a70',4,.5)
 +(AVEC?`<g class="chat" transform="translate(2 -122) scale(.8)">`+chat('boule')+'</g>':'')+'</g>';
/* le gros 4x4 de surfeur, bien de face, deux planches debout derrière. Base au sol en (0,0), 400 de large */
const quatre=(x,y,k)=>{const C='#2fbfc4',G=f_=>f_(-1)+f_(1),pl=(a,r,c,d)=>`<g transform="translate(${a} -400) rotate(${r})">`+q_('M-46 0C-60 -90 -44 -196 0 -250C44 -196 60 -90 46 0Z',c,.65,6)+l_('M0 -236V0',d,10,.75)+l_('M-46 -92C-20 -78 20 -78 46 -92',d,10,.75)+v_('M-34 -60C-40 -120 -30 -170 -12 -204C-24 -160 -28 -110 -24 -60Z','#fff',.4)+'</g>';
 return gp(x,y,k,v_(ov(0,2,250,22),'#070613',.45)+pl(-62,-7,'#ff7a5a','#fff3d9')+pl(62,7,'#ffd23e','#ff5a8a')
 +G(d=>q_(rr(d*146-40,-112,80,116,18),'#2a2c33',.35,6)+n_([-88,-64,-40,-16].map(q=>`M${d*146-34} ${q}H${d*146+34}`).join(''),4))
 +v_(re(-108,-92,216,34),'#101218')
 /* cabine et pare-brise */
 +q_('M-152 -300L-128 -432H128L152 -300Z','#ffffff',.55,6)+q_('M-130 -304L-110 -412H110L130 -304Z','#2c4a5c',.42,5)+v_('M-92 -312L-62 -406H-20L-54 -312ZM-34 -312L-2 -406H14L-18 -312Z','#fff',.3)+n_('M-84 -306L-30 -342M24 -306L78 -342',5)
 +G(d=>n_(`M${d*150} -314L${d*190} -322`,8)+q_(rr(d*204-20,-352,40,50,10),'#22252b',.35,5)+v_(rr(d*204-13,-345,26,34,6),'#bfe6ff',.55))
 /* capot, calandre, phares */
 +q_('M-176 -250L-154 -306H154L176 -250Z',C,.55,6,1.12)+n_('M-64 -254L-56 -302M64 -254L56 -302',4)+G(d=>q_(rr(d*182-24,-208,48,112,14),C,.55,6,.78))+q_(rr(-184,-258,368,166,24),C,.55,6)+v_(rr(-166,-250,332,9,4),'#fff',.45)
 +q_(rr(-86,-226,172,82,16),'#1c1f27',.3,5)+l_('M-70 -204H70M-70 -185H70M-70 -166H70','#d9dde4',8,.55)
 +G(d=>q_(ov(d*132,-186,37),'#d9dde4',.5,5)+v_(ov(d*132,-186,27),'#fff6cf')+n_(ov(d*132,-186,27),3)+v_(ov(d*132-9,-196,8),'#fff')+q_(rr(d*132-20,-246,40,14,6),'#ffb02e',.7,4))
 /* pare-chocs et galerie */
 +q_(rr(-206,-124,412,50,16),'#c9cdd5',.45,6)+v_(rr(-190,-117,380,8,4),'#fff',.4)+G(d=>q_(ov(d*96,-99,18),'#fff6cf',.8,4)+q_(rr(d*156-9,-84,18,28,7),'#ff5a4a',.6,4))+q_(rr(-46,-112,92,26,5),'#ffffff',.6,4)
 +q_(rr(-142,-446,284,22,10),'#ffffff',.55,5)+n_('M-122 -446V-468H122V-446',13)+l_('M-122 -446V-468H122V-446','#5a6070',5,.4)+[-84,-28,28,84].map(a=>q_(ov(a,-466,22),'#d9dde4',.5,4)+v_(ov(a,-466,14),'#fff6cf')).join(''))};
/* le grand salon de la tour : canapé d'angle, table basse ronde, bonsaï au sol, que le chat griffe */
const coussin=(a,b,h,c,r,k=1)=>pose3(a,b,h,`<g transform="rotate(${r})">`+q_('M-58 -104C-20 -96 20 -96 58 -104C50 -70 50 -34 58 0C20 -8 -20 -8 -58 0C-50 -34 -50 -70 -58 -104Z',c,.6,8)+'</g>',k);
const canape=()=>{const A=V(2.35,2.35),Bb=V(2.75,2.75),c='#f1e4d2',n=V(2,2),m=V(2,2),sa=(A-1.35)/n,sb=(Bb-1.35)/m,K=(...x)=>cube(...x,.5,4.5);
 return v_(pol([[.2,.2,0],[A+.35,.2,0],[A+.35,1.55,0],[1.55,1.55,0],[1.55,Bb+.35,0],[.2,Bb+.35,0]]),'#070613',.4)
 +K(.35,A,.35,.6,0,.78,c)+K(.35,.6,.6,Bb,0,.78,c)+K(.6,A,.6,1.33,.06,.32,c)+K(.6,1.33,1.33,Bb,.06,.32,c)
 +K(.6,1.35,.6,1.35,.32,.48,c)+Array.from({length:n},(_,i)=>K(1.35+i*sa,1.35+(i+1)*sa,.6,1.35,.32,.48,c)).join('')+Array.from({length:m},(_,i)=>K(.6,1.35,1.35+i*sb,1.35+(i+1)*sb,.32,.48,c)).join('')
 +K(A,A+.24,.35,1.35,0,.6,c)+K(.35,1.35,Bb,Bb+.24,0,.6,c)
 +coussin(.95,.72,.5,'#ff8f74',-8,.9)+coussin(1.75,.72,.5,'#ffd23e',7,.9)+coussin(.74,1.75,.5,'#8f7bff',9,.9)};
const rond=(a,b,h,r)=>pol(Array.from({length:28},(_,i)=>[a+r*Math.cos(i*Math.PI/14),b+r*Math.sin(i*Math.PI/14),h]));
const tableBasse=(a,b,r)=>{const T=rond(a,b,.36,r),[x,y]=P3(a,b,.31),[x0,y0]=P3(a,b,0),e=ech(a,b);
 return v_(rond(a,b,0,r*1.12),'#070613',.45)+q_(`M${x-e*r*.42} ${y}L${x0-e*r*.5} ${y0}C${x0-e*r*.5} ${y0+e*r*.2} ${x0+e*r*.5} ${y0+e*r*.2} ${x0+e*r*.5} ${y0}L${x+e*r*.42} ${y}Z`,'#a8743f',.45,5)
 +p_(rond(a,b,.3,r),'#c98e54',.45,.7)+n_(rond(a,b,.3,r),6)+q_(T,'#e8b37a',.5,5,1.08)+l_(rond(a,b,.362,r*.8),'#ffdcae',3,.5)
 +pose3(a+r*.3,b-r*.1,.36,q_(re(-62,-20,124,20),'#5b74c4',.55,5)+q_(re(-50,-38,108,18),'#ff8f74',.6,5)+q_('M-18 -38C-22 -64 22 -64 18 -38Z','#ffffff',.6,5),.95)
 +pose3(a-r*.35,b+r*.2,.36,q_('M-58 -40H58C54 -10 34 0 0 0C-34 0 -54 -10 -58 -40Z','#ffffff',.6,5)+q_(ov(-24,-46,20),'#ff5a4a',.65,4)+q_(ov(20,-46,20),'#ffb02e',.65,4)+q_(ov(-2,-58,20),'#7fc46a',.6,4)+p_('M-58 -40H58L56 -30H-56Z','#ffffff',.6),.85)};
const nuage=(x,y,k,c='#3fa860')=>{const B_=[[-78,6,40],[-36,-18,48],[16,-26,52],[62,-8,44],[92,12,30],[0,14,46],[44,18,38],[-44,18,38]].map(([a,b,r])=>ov(a,b,r,r*.8)).join('');
 return gp(x,y,k,`<path d="${B_}" fill="${X}" stroke="${X}" stroke-width="${13/k}"/><path d="${B_}" fill="${mi(c,.45,.74)}"/>`+p_([[-44,-24,34],[8,-34,40],[56,-18,30],[-78,-2,24]].map(([a,b,r])=>ov(a,b,r,r*.7)).join(''),c,.45,1.1)+l_('M-70 14C-62 22 -52 22 -46 14M-14 6C-6 14 6 14 12 6M40 10C48 18 58 18 64 10',mel(c,.35,[255,255,255]),5,.5))};
const bonsai=(a,b,k,d=1)=>pose3(a,b,0,v_(ov(8,2,196,20),'#070613',.5)+q_(re(-104,-14,34,14),'#4a5a8a',.5,5)+q_(re(70,-14,34,14),'#4a5a8a',.5,5)+q_('M-146 -76H146L122 -12H-122Z','#5b74c4',.55,6)+q_(rr(-156,-90,312,22,8),'#7d93dc',.55,5)+p_('M-136 -90C-90 -122 -30 -126 10 -120C60 -128 110 -112 136 -90Z','#4f8a4a',.45)+n_('M-136 -90C-90 -122 -30 -126 10 -120C60 -128 110 -112 136 -90Z',4.5)
  +nuage(-150,-250,.78,'#2f8f50')+q_('M-52 -108C-30 -124 -26 -150 -40 -184C-56 -226 -40 -262 6 -286C46 -308 52 -344 30 -392L64 -398C96 -340 88 -290 42 -258C10 -236 6 -212 22 -178C38 -146 52 -126 74 -108Z','#8a5a34',.45,6)+q_('M-30 -218C-64 -214 -96 -218 -128 -238L-122 -256C-92 -242 -62 -240 -26 -248Z','#8a5a34',.45,5)+q_('M52 -272C96 -270 128 -284 152 -312L164 -300C146 -262 104 -240 48 -246Z','#8a5a34',.45,5)
  +l_('M-22 -122C-4 -150 -18 -186 -24 -208M14 -270C46 -284 62 -316 56 -352M24 -132C10 -152 4 -172 2 -190','#c98e54',5,.4)+`<g class="bal">`+nuage(-168,-268,.86)+nuage(176,-326,.9)+nuage(34,-428,1.15,'#4cb96c')+nuage(-62,-352,.72)+'</g>'+q_(ov(98,-104,20,13),'#b9bdc6',.5,4)+q_(ov(-96,-102,15,10),'#b9bdc6',.5,4)
  +l_('M-20 -226L-12 -190M-6 -232L2 -194M8 -228L16 -192','#f0d2a0',5,.7)+(AVEC?`<g class="chat" transform="translate(${d*62} 26) scale(${d*.82} .82)">`+chat('griffe')+'</g>':''),k);
let AVEC=0;                                                      /* le chat est-il là ? */
const siChat=(...x)=>AVEC?poseChat(...x):'';
const LIEUX=[
/* 1. la chambre : LED, affiche scotchée, fenêtre, et un lit pas fait du tout */
{n:'Chambre chez maman',d:'Loyer : débarrasser la table.',f:()=>{const x=V(62,30),y=V(206,132);const et=(cx,cy,r)=>'M'+Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return`${(cx+q*Math.cos(a)).toFixed(1)} ${(cy+q*Math.sin(a)).toFixed(1)}`}).join('L')+'Z',wy=V(160,112),wh=V(126,128);
 const [mx,my]=P3(0,.98,V(2.56,2.1));
 return boite('#9cc0e2','#c98e54')+haloA(110,F_M.ht*100-20,520,.6)+haloB(80,F_M.ht*100-20,420,.45)
 /* affiches */
 +f(surA(re_(x,y,V(60,64),84)),'#ffffff')+a_(surA(re_(x+5,y+5,V(50,54),74)),'#ffd23e',.95)+q_(surA(et(x+V(30,32),y+46,23)),'#ff5a4a',.5)+a_(surA(re_(x+12,y+11,V(36,40),6)),'#ff8f74')+[[x-4,y+78],[x+V(50,54),y+78]].map(([a,b])=>v_(surA(re_(a,b,14,8)),'#fff',.6)).join('')
 +(F_M.k!=='gf'?'':f(surA(re_(x+V(70,76),y+26,34,46)),'#ff8fb0')+a_(surA(cer(x+V(87,93),y+52,10)),'#ffffff')+a_(surA(re_(x+V(76,82),y+33,22,5)),'#ffffff')+v_(surA(re_(x+V(82,88),y+68,10,7)),'#fff',.6))
 /* fenêtre, lune, rideau */
 +vitre(surB(re_(44,wy,84,wh)))+v_(ov(mx,my,V(24,20)),'#fff6cf')+[[.72,.9],[.78,.3],[1.1,.25]].map(([b,h],i)=>{const[p,q]=P3(0,b,wy/100+h);return`<path class="bli" style="animation-delay:-${i}s" d="${etoile(p,q,6)}" fill="#fff"/>`}).join('')+n_(surB(re_(44,wy,84,wh)),17)+n_(surB(re_(44,wy,84,wh)),8,lit('#ffffff'))+n_(surB(`M86 ${wy}L86 ${wy+wh}M44 ${wy+wh*.5}L128 ${wy+wh*.5}`),6,lit('#ffffff'))
 +f(surB(`M35 ${wy+wh+7}L66 ${wy+wh+7}C64 ${wy+70} 58 ${wy+40} 45 ${wy-12}L35 ${wy-12}Z`),'#ff8f74')+n_(surB(`M44 ${wy+wh+4}C45 ${wy+60} 43 ${wy+24} 40 ${wy-8}M54 ${wy+wh+4}C54 ${wy+74} 50 ${wy+42} 45 ${wy+4}`),4)+n_(surB(`M28 ${wy+wh+9}L142 ${wy+wh+9}`),12)
 /* le vieil ordinateur */
 +vieilOrdi()
 /* le lit */
 +pave(0,1,.1,2.2,.08,.32,'#8a5a34')+pave(0,1.05,.12,2.2,.32,.54,'#ffffff')
 +q_(doux([[.08,.2,.6],[.12,.6,.62],[.5,.66,.66],[.56,.24,.72]]),'#ffffff',.15)+n_(pli([.2,.3,.64],[.3,.42,.68],[.26,.56,.64]),4)+q_(doux([[.5,.22,.62],[.52,.62,.64],[.92,.7,.62],[.98,.3,.7]]),'#ffffff',.2)+n_(pli([.66,.34,.66],[.76,.46,.7],[.7,.6,.65]),4)
 +q_(doux([[.04,.9,.6],[.4,.78,.74],[.76,.92,.7],[1.02,.82,.66],[1.12,1.0,.42],[1.1,1.2,.2],[1.14,1.42,.34],[1.1,1.66,.12],[1.12,2.2,.3],[.5,2.3,.7],[0,2.2,.62]]),'#8f7bff',.3,6)
 +q_(doux([[.04,.88,.61],[.4,.76,.75],[.76,.9,.71],[1.03,.8,.67],[1.1,.94,.5],[1.04,1.04,.62],[.74,1.08,.74],[.4,.96,.76],[.04,1.06,.64]]),'#d9d0ff',.25,5)+[[[.2,1.2,.66],[.5,1.34,.76],[.86,1.2,.7]],[[.3,1.3,.66],[.66,1.2,.78],[1.02,1.32,.6]],[[1.04,1.0,.6],[1.1,1.12,.42],[1.08,1.18,.28]],[[1.08,1.46,.56],[1.12,1.52,.38],[1.1,1.6,.22]],[[.24,1.62,.66],[.6,1.5,.76],[.92,1.66,.68]],[[.4,1.8,.7],[.76,1.7,.78],[1.08,1.86,.5]],[[1.1,1.72,.5],[1.13,1.8,.36],[1.11,1.9,.24]],[[.5,2.0,.7],[.8,1.9,.76],[1.04,2.04,.6]]].map(l=>n_(pli(...l),4)).join('')
 +[[.36,1.2,.72],[.7,1.3,.74],[.94,1.18,.68],[.52,1.5,.74],[.88,1.56,.7],[1.11,1.3,.3],[.66,1.74,.74],[1.12,1.76,.42],[.94,1.92,.66]].map(([a,b,h])=>{const[p,q]=P3(a,b,h);return p_(etoile(p,q,ech(a,b)*.035),'#ffd23e',.45)}).join('')
 /* sweat jeté dessus, chaussette et jean par terre */
 +(()=>{const[p,q]=P3(.86,.86,.74),k=ech(.86,.86)/430,[p2,q2]=P3(V(1.42,1.16),V(.52,.3),.02),k2=ech(V(1.42,1.16),V(.52,.3))/430;return gp(p2,q2,k2,q_('M-96 6C-110 -22 -70 -44 -30 -38C10 -56 70 -44 92 -20C116 -6 96 18 60 16C20 28 -60 26 -96 6Z','#5d8fd0',.3)+n_('M-66 -14C-40 -26 -20 -10 6 -18M20 -34C34 -20 60 -22 74 -10M-30 10C-10 0 20 4 36 6',4)+q_('M100 -4C130 -18 160 -8 176 8C186 22 170 32 152 24C136 18 118 18 104 14Z','#ffffff',.3))
 +gp(p,q,k,q_('M-120 -16C-90 -66 -30 -74 20 -62C70 -74 118 -44 128 -8C150 30 176 70 160 104C146 118 122 108 118 90C112 60 96 40 74 32C30 46 -60 44 -96 30C-128 26 -136 6 -120 -16Z','#ff5a4a',.45)+n_('M-60 -52C-30 -30 10 -34 34 -56M74 32C60 12 62 -6 74 -22M-84 10C-50 20 -20 12 0 0M122 86C134 82 148 86 158 94',4)+l_('M-22 -40C-26 -20 -20 -8 -28 6M10 -42C10 -22 18 -12 12 4','#ffffff',6,.4))})()
 +siChat(V('bouleD','boule'),V(.72,.74),V(1.62,1.38),.72,V(.68,.8))+refl(.35)+bande()}},
/* 2. le studio : le kebab qui tourne en face, la cuisine, et un frigo qui a vécu */
{n:'Studio de 9 m²',d:'Le néon du kebab d’en face est offert.',f:()=>{const x=V(74,75),y=V(204,146),w=V(58,48),h=V(78,68),X0=x+w/2,Y0=y+h/2,rz=V(.76,.74);
 /* la broche ne bouge pas : ce sont les tubes qui clignotent */
 const qs=V(.72,.62),K=[[20,23],[10,20],[0,16.5],[-10,12.5],[-19,9]].map(([v,q0],n)=>{const q=q0*qs,o=n%2?1.2:-1.2,y1=Y0+(v*.96+4)*rz,h1=8.2*rz;return surA(`M${X0-q} ${y1+o}C${X0-q-3} ${y1+o} ${X0-q-3} ${y1-h1+o} ${X0-q} ${y1-h1+o}L${X0+q} ${y1-h1-o}C${X0+q+3} ${y1-h1-o} ${X0+q+3} ${y1-o} ${X0+q} ${y1-o}Z`)}).join(''),TG=surA(`M${X0} ${Y0-25*rz}L${X0} ${Y0-36*rz}M${X0} ${Y0+26*rz}L${X0} ${Y0+37*rz}M${X0-20*qs} ${Y0-36*rz}L${X0+20*qs} ${Y0-36*rz}M${X0-29*qs} ${Y0+20*rz}L${X0-23*qs} ${Y0-10*rz}M${X0-29*qs} ${Y0+20*rz}L${X0-32*qs} ${Y0+32*rz}`);
 const [bx,by]=P3(.5,1.0,F_M.ht),F1=surP(1.02),fh=V(1.86,1.78),lig2=fh*100*.66;
 return boite('#e9c86a','#a8743f')+haloA(X0,Y0,420,.85)
 +a_(surA(re_(x,y,w,h)),'#3a3050',.55)+n_(Array.from({length:9},(_,i)=>surA(`M${x} ${y+i*h/9}L${x+w} ${y+i*h/9}`)+[0,1,2,3].map(k=>surA(`M${x+(k+.5+(i%2)*.5)*w/4.5} ${y+i*h/9}L${x+(k+.5+(i%2)*.5)*w/4.5} ${y+(i+1)*h/9}`)).join('')).join(''),3,lit('#241c36',.7))+haloA(X0,Y0,150,1)
 +n_(K+TG,6,mel(LUM,.62,[20,16,40]))+`<g class="cligne">`+haloA(X0,Y0,170,.8)+neon(K,5.5)+neon(TG,6.5)+'</g>'
 +n_(surA(re_(x,y,w,h)),24)+n_(surA(re_(x,y,w,h)),13,lit('#ffffff'))+f(pol([[(x-6)/100,0,y/100],[(x+w+6)/100,0,y/100],[(x+w+6)/100,.12,y/100-.04],[(x-6)/100,.12,y/100-.04]]),'#ffffff')
 +(()=>{const[p,q]=P3((x+8)/100,.08,y/100-.02),k=ech(.7,.08)/600;return gp(p,q,k,q_('M-26 0L-20 -44H20L26 0Z','#ff7a5a',.45)+q_('M-4 -44C-14 -70 -34 -76 -42 -92C-18 -96 -2 -80 2 -60C6 -88 22 -100 40 -100C38 -78 20 -66 8 -44Z','#3fae62',.4))})()
 +cuisine()
 /* le chat, puis le frigo devant lui */
 +siChat('boule',V(.25,.27),V(.8,.78),fh+V(.075,.085),.86)
 +pave(0,.66,.3,1.02,.05,fh,'#f7f3ea',1.02)+f(F1(rr(3,8,60,lig2-12,4)),'#ffffff',1.04)+f(F1(rr(3,lig2,60,fh*100-lig2-3,4)),'#ffffff',1.04)+q_(F1(rr(54,lig2-46,4,36,2)),'#8b909b',.3)+q_(F1(rr(54,lig2+6,4,22,2)),'#8b909b',.3)
 +(()=>{const M_=(a,h,s,r=0)=>{const[p,q]=P3(a/100,1.02,h/100);return`<g transform="translate(${p} ${q}) rotate(${r}) scale(${(ech(a/100,1.02)/430).toFixed(3)})">${s}</g>`},T=lig2;
  return M_(20,T+34,q_(re(-28,-34,56,68),'#ffffff',.55,4)+p_(re(-21,-27,42,40),'#8fd0ef',.5)+p_(ov(0,-6,11),'#f2b48f',.6)+p_('M-18 13C-14 0 14 0 18 13Z','#ff5a4a',.6)+q_(ov(0,-36,8),'#ff5a4a',.7,3),-7)
  +M_(42,T+22,q_('M-20 -14C-14 12 8 22 24 14C22 22 6 28 -6 22C-20 16 -26 0 -26 -14Z','#ffd23e',.7,4),0)
  +M_(20,T-26,q_(re(-34,-40,68,80),'#ffe9a8',.5,4)+l_('M-22 -20H20M-22 -4H12M-22 12H18M-22 28H4','#8b7a4a',4,.3)+q_(ov(0,-42,8),'#3fae62',.7,3),5)
  +M_(41,T-20,q_('M0 18C-26 0 -16 -20 0 -10C16 -20 26 0 0 18Z','#ff4f7d',.75,4),-10)
  +M_(36,T-52,q_(re(-30,-26,60,52),'#ffffff',.5,4)+l_('M-14 14V-2M-14 -2L-22 6M-14 -2L-6 6M12 14V-2M12 -2L4 6M12 -2L20 6','#e6002d',4,.6)+p_(ov(-14,-9,6)+ov(12,-9,6),'#ffb02e',.6)+q_(ov(0,-28,7),'#7b5cff',.7,3),-4)
  +M_(14,T-64,q_(etoile(0,0,18),'#ffd23e',.7,4),12)+M_(15,T-92,q_('M-20 14L0 -20L20 14Z','#ffb02e',.7,4)+p_(ov(-4,2,4)+ov(6,6,4),'#e6002d',.7),20)
  +M_(56,T-46,q_('M-16 0H16L20 74C8 80 -10 80 -20 74Z','#ff8fb0',.45,4)+l_('M-17 22H18M-18 40H19','#ffffff',6,.4))})()

 /* cartons de pizza et une chaussette */
 +(F_M.k==='gf'?'':[0,1,2].map(i=>pave(V(1.5,1.02)-i*.02,V(1.94,1.4)-i*.03,V(.36,.12)+i*.03,V(.8,.5)+i*.02,i*.055,.055+i*.055,'#e9c690',1.15)).join('')+(()=>{const[p,q]=P3(V(1.7,1.19),V(.6,.33),.17),k=ech(V(1.7,1.19),V(.6,.33))/430;return gp(p,q,k,q_(ov(0,0,52,18),'#ff5a4a',.4,4)+p_(ov(-16,-4,9,4)+ov(14,3,9,4)+ov(4,-9,7,3),'#ffd23e',.5))})())
 +`<g class="bal haut">`+n_(`M${bx} ${by-240}V${by+V(200,150)}`,6)+q_(B(bx-17,by+V(180,130),34,26,5),'#c9ccd2',.3)+halo(bx,by+V(238,188),130,.5)+q_(ov(bx,by+V(238,188),36,40),'#fff3c4',.5)+l_(`M${bx-12} ${by+V(216,166)}C${bx-14} ${by+V(250,200)} ${bx+14} ${by+V(250,200)} ${bx+12} ${by+V(216,166)}`,'#ffb02e',4,.8)+'</g>'+refl(.4)}},
/* 3. l'appart : briques nuancées, papier peint qui se décolle, néon, monstera dans un pot en terre */
{n:'Appart en briques',d:'Les briques sont en papier peint.',f:()=>{const H=F_M.ht*100,br=(s,max)=>Array.from({length:Math.ceil(H/20)},(_,i)=>{const y=i*20;return s(`M0 ${y}L${max} ${y}`)+Array.from({length:Math.ceil(max/42)},(_,k)=>s(`M${k*42+(i%2)*21} ${y}L${k*42+(i%2)*21} ${Math.min(H,y+20)}`)).join('')}).join('');
 const ton=(s,max,e)=>{const g=[[],[],[]];for(let i=0;i<H/20;i++)for(let k=0;k<max/42;k++){const z=(i*7+k*11+i*k*3)%11;if(z<3)g[z].push(s(re_(k*42+(i%2)*21,i*20,42,Math.min(20,H-i*20))))}return a_(g[0].join(''),'#e07a5c',e)+a_(g[1].join(''),'#a34430',e)+a_(g[2].join(''),'#d99a7a',e*.95)};
 const X0=V(86,73),Y0=V(256,180),k=V(1,.86),N=l=>l.map(([a,b])=>`${X0+a*k} ${Y0+b*k}`).join('L');
 const pa=V(1.62,2.72),pb=V(.26,.36),p=P3(pa,pb,0),z=ech(pa,pb)/430;
 return boite('#c4573d','#7a5442',{murA:ton(surA,400,.6)+n_(br(surA,400),5,lit('#f0b49c',.62)),murB:ton(surB,250,.4)+n_(br(surB,250),5,lit('#f0b49c',.42)),eB:.4,plaf:.22})
 +haloA(X0,Y0,430,.95)+`<g class="gre">`+neon(surA('M'+N([[-40,30],[40,30]])+`C${X0+48*k} ${Y0+30*k} ${X0+48*k} ${Y0+30*k} ${X0+48*k} ${Y0+22*k}L${X0+48*k} ${Y0-22*k}C${X0+48*k} ${Y0-30*k} ${X0+48*k} ${Y0-30*k} ${X0+40*k} ${Y0-30*k}L${X0-40*k} ${Y0-30*k}C${X0-48*k} ${Y0-30*k} ${X0-48*k} ${Y0-30*k} ${X0-48*k} ${Y0-22*k}L${X0-48*k} ${Y0+22*k}C${X0-48*k} ${Y0+30*k} ${X0-48*k} ${Y0+30*k} ${X0-40*k} ${Y0+30*k}Z`),13)+neon(surA([[[25,17],[2,0],[25,-17]],[[2,17],[-20,0],[2,-17]],[[-24,17],[-24,-17]]].map(l=>'M'+N(l)+'Z').join('')),10)+'</g>'+n_(surA(`M${X0-30*k} ${Y0+30*k}L${X0-30*k} ${H}M${X0+30*k} ${Y0+30*k}L${X0+30*k} ${H}`),4)
 /* le canapé, le plaid et les coussins */
 +(()=>{const Q=a=>d=>d.replace(PT,(_,x,y)=>P3(a,x/100,y/100).join(' ')),c='#3f8f86',k=.3,F=(d,e=1)=>q_(d,c,k,5,e);
  return v_(pol([[0,.3,0],[1.06,.3,0],[1.06,2.3,0],[0,2.3,0]]),'#070613',.35)
  +F(pol([[.3,.3,.12],[.3,2.2,.12],[.3,2.2,.9],[.3,.3,.9]]))+F(pol([[0,.3,.9],[.3,.3,.9],[.3,2.2,.9],[0,2.2,.9]]),1.16)+n_(lig([.3,1.2,.46],[.3,1.2,.9]),5)
  +F(Q(.9)('M46 10L215 10L215 34L46 34Z'),.8)+F(pol([[.3,.46,.46],[.92,.46,.46],[.92,1.2,.46],[.3,1.2,.46]]),1.16)+F(pol([[.3,1.2,.46],[.92,1.2,.46],[.92,2.1,.46],[.3,2.1,.46]]),1.16)+F(Q(.92)(rr(46,30,74,17,6)),.95)+F(Q(.92)(rr(120,30,92,17,6)),.95)
  +F(pol([[.92,.26,.08],[.92,.5,.08],[.92,.5,.62],[.92,.26,.62]]).replace('Z','Z'),.92)+F(pol([[0,.26,.62],[.94,.26,.62],[.94,.5,.62],[0,.5,.62]]),1.2)+F(pol([[0,.5,.46],[.92,.5,.46],[.92,.5,.62],[0,.5,.62]]),.62)
  +n_(lig([.86,.32,0],[.86,.32,.08])+lig([.86,2,0],[.86,2,.08]),12)
  +(()=>{const[p,q]=P3(.4,.72,.5),z=ech(.4,.72)/430;return gp(p,q,z,q_('M-70 -4C-84 -50 -78 -110 -58 -138C-20 -126 30 -132 66 -148C84 -104 82 -44 68 -6C24 -14 -30 -10 -70 -4Z','#ffb02e',.45)+l_('M-52 -112L58 -122M-64 -76L70 -84M-66 -40L70 -48','#ffffff',7,.35))})()
  +q_(doux([[.02,1.62,.92],[.3,1.6,.93],[.34,1.62,.62],[.62,1.6,.48],[.94,1.58,.46],[.96,1.64,.2],[.96,1.86,.16],[.95,1.94,.44],[.6,1.96,.5],[.34,1.98,.66],[.3,1.96,.93],[.02,1.94,.93]]),'#ff7a5a',.4)+l_(lig([.95,1.66,.3],[.95,1.92,.26])+pli([.3,1.7,.93],[.4,1.72,.5],[.94,1.7,.47])+pli([.3,1.86,.93],[.4,1.88,.5],[.94,1.86,.47]),'#ffe3c4',6,.35)})()+siChat('boule',V(.64,.68),V(1.5,1.14),.47,V(.8,.86))
 /* la plante */
 +gp(p[0],p[1],z,v_(ov(10,2,130,20),'#070613',.45)+q_(ov(0,-6,96,16),'#a8543a',.42)
  +q_('M-78 -150L-60 -14C-40 -2 40 -2 60 -14L78 -150Z','#cf6f4a',.42)+l_('M-73 -112L-50 -92L-27 -112L-4 -92L19 -112L42 -92L70 -112','#ffe3c4',8,.4)+l_('M-68 -72C-30 -62 30 -62 68 -72M-65 -56C-30 -46 30 -46 65 -56','#a8543a',5,.4)+[[-40,-36],[-10,-28],[22,-38],[44,-30],[-54,-84],[52,-86],[4,-76],[-24,-128],[30,-126]].map(([x,y])=>p_(ov(x,y,3.5,2.5),'#8f4630',.4)).join('')+q_('M-88 -182H88L82 -146C40 -134 -40 -134 -82 -146Z','#dc7d55',.42)+p_(ov(0,-180,78,11),'#4a2f20',.3)
  +`<g class="bal">`+l_('M-8 -180C-30 -250 -70 -290 -116 -306M6 -180C10 -270 0 -340 -14 -396M14 -180C40 -250 84 -300 130 -330M0 -180C-20 -230 -60 -250 -110 -236M12 -180C40 -220 90 -236 132 -214','#2f7d4a',9,.3)
  +feuille(-110,-300,.82,-58,'#2f9a56',.85)+feuille(126,-324,.86,48,'#2f9a56',.85)+feuille(-14,-386,1.02,-6,'#45b56a')+feuille(-104,-236,.66,-96,'#45b56a',.95)+feuille(128,-216,.7,84,'#45b56a',.95)+feuille(38,-290,.74,24,'#57c47a')+feuille(-46,-282,.7,-28,'#57c47a')+'</g>')+refl(.42)}},
/* 4. le loft : les projecteurs, un escalier en colimaçon et un bon fauteuil */
{n:'Loft-studio',d:'Tout est open space. Même les voisins.',f:()=>{const H=F_M.ht,hr=H-V(.4,.2);
 const spots=V([.32,1.02],[.32,1.02,1.72]).map((a,i)=>{const[x,y]=P3(a,.42,hr),z=ech(a,.42)/330,[px,py]=P3(a+.06,0,1.35),R=ech(a,0);
  return{c:`<g class="res" style="animation-delay:-${i*1.3}s">`+cone(`M${x-46*z} ${y+118*z}L${px-R*.42} ${py}C${px-R*.42} ${py+R*.7} ${px+R*.42} ${py+R*.7} ${px+R*.42} ${py}L${x+46*z} ${y+118*z}Z`,.2)+v_(ov(px,py,R*.42,R*.62),LUM,.22)+v_(ov(px,py,R*.28,R*.44),'#fff',.1)+'</g>',
  s:halo(x,y+126*z,190*z,.95)+n_(`M${x} ${y-6*z}V${y+22*z}`,10)+f(`M${x-30*z} ${y+18*z}H${x+30*z}L${x+38*z} ${y+72*z}H${x-38*z}Z`,'#4a4f5c',1.1)+n_(`M${x-26*z} ${y+34*z}H${x+26*z}M${x-29*z} ${y+48*z}H${x+29*z}`,4)+f(`M${x-40*z} ${y+70*z}H${x+40*z}L${x+58*z} ${y+122*z}H${x-58*z}Z`,'#33363d',1.1)+f(`M${x-58*z} ${y+120*z}L${x-92*z} ${y+96*z}L${x-84*z} ${y+86*z}L${x-46*z} ${y+100*z}Z`,'#22252b',1,5)+f(`M${x+58*z} ${y+120*z}L${x+92*z} ${y+96*z}L${x+84*z} ${y+86*z}L${x+46*z} ${y+100*z}Z`,'#22252b',1,5)+v_(ov(x,y+122*z,56*z,14*z),'#fff')+n_(ov(x,y+122*z,56*z,14*z),5)}});
 const rail=[.42].map(b=>n_(lig([0,b,hr],[V(1.3,FA),b,hr]),24)+n_(lig([0,b,hr],[V(1.3,FA),b,hr]),12,lit('#6b7180'))).join('');
 
 return boite('#3a8088','#d6ae88',{eA:.5})+haloA(100,170,520,.6)+spots.map(q=>q.c).join('')+rail+spots.map(q=>q.s).join('')
 +colimacon()
 +pose3(V(.3,.42),V(1.12,.86),0,fauteuil(),V(.86,.9))+pose3(V(.66,.9),V(1.46,1.1),0,pouf(),V(.8,.84))
 +refl(.45)}},
/* 5. la villa : grande lune, plusieurs palmiers, vagues, et un vrai flamant gonflable */
{n:'Villa à crédit',d:'La piscine sert surtout aux miniatures.',f:()=>{const H=F_M.ht*100-28,S=surA(re_(14,16,430,H-16)),i='zb'+(++nd),u=F_M.f/900;
 const m=P3(V(.72,.62),0,V(2.42,1.95)),hy=P3(1,0,.98)[1],R=V(104,96);
 const pal=(a,h,k,o,d)=>{const[x,y]=P3(a,0,h);return palmier(x,y,k*u,o,d)};
 const vag=(y,n,w,o,d)=>`<path class="vag" style="animation-delay:-${d}s" d="${Array.from({length:14},(_,q)=>`M${-500+q*n*2.4+(d*37)%90} ${y}q${n*.25} ${-w} ${n*.5} 0t${n*.5} 0`).join('')}" fill="none" stroke="#fff" stroke-opacity="${o}" stroke-width="${5*u+1}"/>`;
 const fa=V(.66,.7),b=V(1.0,.9,.86),fp=P3(fa,b,0),fk=ech(fa,b)/430;
 return boite('#ffd3ba','#e9e2d6',{plinthes:'',lames:.38,eB:.46})
 +`<clipPath id="${i}"><path d="${S}"/></clipPath>`+vitre(S,'#15173a','#6b6fc0')+`<g clip-path="url(#${i})">`+[[.2,2.9],[1.3,2.75],[1.7,2.9],[1.55,2.2],[.24,2.0],[1.15,2.95]].map(([a,h],q)=>{const[p,r]=P3(a,0,V(h,h-.42));return`<path class="bli" style="animation-delay:-${q*.7}s" d="${etoile(p,r,8)}" fill="#fff"/>`}).join('')
 +(()=>{const g='zl'+(++nd);return`<radialGradient id="${g}"><stop offset=".3" stop-color="#fff6cf" stop-opacity=".55"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></radialGradient><circle cx="${m[0]}" cy="${m[1]}" r="${R*2.1}" fill="url(#${g})"/>`})()+v_(ov(m[0],m[1],R),'#fff6cf')+v_(`M${m[0]+R*.3} ${m[1]-R*.95}C${m[0]+R*1.3} ${m[1]-R*.6} ${m[0]+R*1.3} ${m[1]+R*.7} ${m[0]+R*.1} ${m[1]+R}C${m[0]+R*.9} ${m[1]+R*.5} ${m[0]+R*.9} ${m[1]-R*.4} ${m[0]+R*.3} ${m[1]-R*.95}Z`,'#e9d596')+[[-.4,-.35,.2],[.15,.1,.26],[-.35,.4,.15],[.3,-.5,.13],[-.65,.05,.1]].map(([x,y,r])=>v_(ov(m[0]+x*R,m[1]+y*R,r*R),'#ecd9a0')+`<path d="M${m[0]+(x-r)*R} ${m[1]+y*R}a${r*R},${r*R},0,0,1,${2*r*R},0" fill="none" stroke="#d3bd7c" stroke-width="4"/>`).join('')
 /* mer */
 +a_(`M-900 ${hy}H2400V${hy+900}H-900Z`,'#3f7fd0',.62)+n_(`M-900 ${hy}H2400`,5)+[0,1,2,3,4].map(q=>`<path class="vag" style="animation-delay:-${q*.9}s" d="M${m[0]-R*(.75-q*.09)} ${hy+(16+q*20)*u}H${m[0]+R*(.75-q*.12)}" fill="none" stroke="#fff6cf" stroke-opacity="${.9-q*.13}" stroke-width="${9*u}"/>`).join('')+vag(hy+22*u,90*u,8*u,.4,0)+vag(hy+52*u,120*u,11*u,.55,1.4)+vag(hy+88*u,150*u,14*u,.7,2.6)
 +a_(surA('M0 46C60 58 120 44 180 56C260 70 340 52 444 62L444 0L0 0Z'),'#e8cf9a',.66)
 +pal(1.62,.5,V(.62,.62),.62,1)+pal(.2,.5,V(.6,.55),.62,2.2)+pal(1.24,.42,V(.86,.86),.85,.4)+pal(.42,.4,V(.78,.7),.85,3)+pal(V(1.86,1.8),.36,V(1.12,1.1),1.05,1.7)
 /* piscine */
 +v_(surA('M0 16L444 16L444 40L0 40Z'),LUM)+v_(surA('M0 34L444 34L444 40L0 40Z'),'#fff',.45)+[[.3,.3],[.8,.24],[1.3,.31],[1.8,.25]].map(([a,h],q)=>{const p=P3(a,0,h);return`<path class="vag" style="animation-delay:-${q}s" d="M${p[0]} ${p[1]}q${-20*u} ${-8*u} ${-40*u} 0t${-40*u} 0" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${6*u}"/>`}).join('')+haloA(120,30,520,.7)
 /* le 4x4, garé sur la plage */
 +(()=>{const[x,y]=P3(V(1.6,3.15),0,V(.5,.46));return quatre(x,y,V(.68,.92))})()+'</g>'
 +[14,150,290].map(x=>n_(surA(`M${x} 16L${x} ${H}`),18)+n_(surA(`M${x} 16L${x} ${H}`),8,lit('#ffffff'))).join('')+n_(S,20)+n_(S,9,lit('#ffffff'))
 +a_(surA(re_(14,16,430,H-16)).replace('Z','Z'),'#ffffff',0).replace(/fill="[^"]*"/,'fill="none"')
 /* le flamant */
 +siChat('dos',V(1.66,.93,.9),V(.24,.14),0,V(1,1.15))+gp(fp[0],fp[1],fk,v_(ov(0,-4,196,34),'#070613',.45)
+(()=>{const ro='#ff8fc0',C=mi(ro,.5),CO='M112 -78C176 -96 172 -160 134 -198C100 -232 104 -292 152 -300',AN=ov(0,-66,180,64),QU='M-150 -92C-206 -116 -216 -152 -192 -166C-170 -168 -150 -142 -130 -108Z',TE=ov(158,-304,42,38);
  /* d'abord toute la silhouette en noir, ensuite toute la couleur : aucun trait entre la tête, le cou et l'anneau */
  return`<path d="${AN+QU+TE}" fill="${X}" stroke="${X}" stroke-width="13"/><path d="${CO}" fill="none" stroke="${X}" stroke-width="67"/>`
  +q_('M186 -326C222 -330 244 -304 238 -268C236 -254 226 -250 220 -262C212 -276 200 -280 182 -278Z','#ffffff',.5)+q_('M240 -290C246 -268 238 -244 226 -248C220 -254 220 -264 220 -270Z','#22252b',.2,4)
  +`<path d="${AN+QU+TE}" fill="${C}"/><path d="${CO}" fill="none" stroke="${C}" stroke-width="54"/>`
  +(()=>{const i='zz'+(++nd);return`<clipPath id="${i}"><path d="${AN}"/></clipPath><path clip-path="url(#${i})" d="M-190 -60C-120 6 120 6 190 -60V20H-190Z" fill="${mi('#e0609c',.5,.9)}"/>`})()
  +`<path d="M136 -90C184 -112 178 -166 150 -194" fill="none" stroke="${mi('#e0609c',.5,.9)}" stroke-width="13"/>`
  +p_(ov(-8,-88,100,27),'#8a3a72',.35)+p_('M-104 -80C-66 -58 50 -58 88 -80C64 -100 -78 -100 -104 -80Z','#5a2a5c',.3)+n_(ov(-8,-88,100,27),5)
  +v_('M-152 -84C-142 -106 -122 -116 -100 -120C-118 -104 -128 -92 -134 -76C-138 -66 -156 -70 -152 -84Z','#fff',.75)+`<path d="M98 -236C96 -262 108 -286 130 -296" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="9"/>`
  +l_('M-70 -40C-56 -22 -20 -16 14 -24M-58 -50C-40 -36 -14 -32 16 -38','#d64f90',7,.5)
  +v_(ov(168,-308,12),'#fff')+n_(ov(168,-308,12),4)+v_(ov(172,-304,5),X)+n_('M152 -318C160 -324 174 -324 184 -316',7)})())

 +refl(.5)+bande(F_M.ht-.08,10)}},
/* 6. la tour : un immense salon vitré au-dessus de la ville */
{n:'Tour de ton empire',d:'42 étages. Personne ne sait ce que font 38 d’entre eux.',cam:{gf:{f:1000,cx:720,hz:350,ht:3.4,di:6.5,fa:9,fb:5},sa:{f:1000,cx:1340,hz:330,ht:3.4,di:6.3,fa:9,fb:5},ba:{f:1040,cx:1350,hz:345,ht:3.4,di:6.3,fa:9,fb:5}},f:()=>{const H=F_M.ht*100,A=surA(re_(0,0,FA*100,H)),B_=surB(re_(0,0,FB*100,H)),i='zt'+(++nd),u=V(.8,.7);
 const m=V([360,120],[1240,96]),R=V(62,56),bas=F_M.hz+V(210,215),C=['#3a4488','#4a55a0','#2f3870','#574a9c'],T=['antenne','gradins','','dome','fleche','citerne','biseau'];
 const loin=Array.from({length:42},(_,k)=>re(F_M.cx-2100*u+k*86*u,bas-(210+(k*97)%190)*u,70*u,900)).join('');
 const vil=[[-1980,470,140],[-1830,400,130],[-1680,520,140],[-1530,430,130],[-1380,380,130],[-1230,500,150],[-1060,360,120],[-920,540,140],[-760,420,130],[-610,500,120],[-470,380,130],[-320,460,140],[-160,350,110],[-30,490,130],[120,390,140],[280,460,150],[450,340,130],[600,500,140],[760,400,150]];
 return boite('#1f2850','#4a4570',{plinthes:'',lames:0,plaf:.34})+`<clipPath id="${i}"><path d="${A}"/><path d="${B_}"/></clipPath><g clip-path="url(#${i})">`+vitre(`M-3000 -300H4000V${bas+60*u}H-3000Z`,'#14163a','#7a6fd0')+halo(F_M.cx-300*u,bas-60*u,1100*u,.85,360*u)+v_(ov(m[0],m[1],R),'#fff6cf')+v_(ov(m[0]-R*.3,m[1]-R*.2,R*.2)+ov(m[0]+R*.25,m[1]+R*.25,R*.26),'#ecd9a0')
 +a_(loin,'#5a60b8',.6)+HELICO(V(250,250),V(130,120),V(.6,.6))+vil.map(([x,h,w],k)=>`<g transform="translate(${F_M.cx} ${bas}) scale(${u})">`+immeuble(x,-h,w,h+900,C[k%4],T[(k*3+1)%7],k,u)+'</g>').join('')+'</g>'
 +`<path d="${B_}" fill="#070613" fill-opacity=".2"/>`
 /* les montants de la vitre, de plus en plus serrés : c'est eux qui donnent la taille de la pièce */
 +[[surA,[130,260,390,520,650,780]],[surB,[130,260,390]]].map(([f_,l])=>l.map(x=>n_(f_(`M${x} 0L${x} ${H}`),13)+n_(f_(`M${x} 0L${x} ${H}`),6,lit('#8b93c8'))).join('')).join('')+n_(surA(`M0 0L0 ${H}`),15)+n_(surA(`M0 0L0 ${H}`),7,lit('#8b93c8'))
 /* grandes dalles au sol, et la ville qui s'y reflète */
 +l_(Array.from({length:5},(_,k)=>lig([0,(k+1)*1,0],[FA,(k+1)*1,0])).join('')+Array.from({length:8},(_,k)=>lig([(k+1)*1,0,0],[(k+1)*1,FB,0])).join(''),'#8b86c0',3,.12)+(([x,y])=>halo(x,y,F_M.f*1.1,.42,F_M.f*.26))(P3(2.4,1.6,0))
 +neon(lig([0,0,.04],[FA,0,.04])+lig([0,0,.04],[0,FB,.04]),8)+neon(lig([0,0,F_M.ht-.06],[FA,0,F_M.ht-.06])+lig([0,0,F_M.ht-.06],[0,FB,F_M.ht-.06]),7)
 +canape()+tableBasse(V(1.9,1.98),V(2.82,2.5),.5)+bonsai(V(3.29,4.72,4.4),V(1.2,.7),V(1.5,1.32),V(-1,1))
}}];
/* les animations (plante, vagues, hélico, chat…) sont dans css/dessin.css */
/* anciens dessins à plat : un trait noir autour, et la lumière de la pièce */
const cerne=(d,w=4,k=.55)=>`<g stroke="${X}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke">${k?d.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi,h=>h===X?h:mi(h.length<5?'#'+[...h.slice(1)].map(q=>q+q).join(''):h,k)):d}</g>`;
/* ===== UNE VUE COMPLÈTE : le lieu, les invités, le perso ===== */
const interieur=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const teinte=(s,k=.14)=>s.replace(/#[0-9a-f]{6}\b/gi,x=>x==='#111111'?x:mel(x,k,rgb(lit(x,1.1))));
const pose=(s,x,y,k,cl)=>`<ellipse cx="${x}" cy="${y+692*k}" rx="${320*k}" ry="${34*k}" fill="#070613" fill-opacity=".5"/><g class="${cl}"><g transform="translate(${(x-300*k).toFixed(1)} ${(y-200*k).toFixed(1)}) scale(${k})">${s}</g></g>`;
/* o : options du perso · invites : dessins déjà faits (repère d'un perso) · duo : l'invité est au premier plan, à côté */
function vue(L,i,c,{o,bouche=0,fmt='gf',at='',minou=0,invites=[],duo=0,devant='',cadre}={}){AVEC=minou;CHAT=minou||ROUX;LUM=L.neon||NEON[c]||c;F_M={...FMT[fmt],...(L.cam?.[fmt]||{})};FA=F_M.fa||4.4;FB=F_M.fb||3.05;nd++;const{w,h,p:[px,py,pk]}=F_M,g=fmt==='gf';
 let x=px+300*pk,y=py+200*pk,k=pk;if(duo&&!g){x=w*.31;y=520;k=1.16}
 const P=duo&&!g?[[w*.69,520,1.16]]:g?[[134,1010,.74],[766,1010,.74]]:[[222,600,.86],[1378,600,.86],[1126,370,.8],[474,370,.8]];
 const inv=invites.map((s,q)=>P[q]?pose(teinte(s),...P[q],'inv'):'').reverse().join('');
 const moi=o?halo(x,y+60*k,440*k,.34)+pose(teinte(interieur(dessin({...o,coul:o.coul??c},{fond:0,bouche}))),x,y,k,'me'):'',v='zv'+(++nd);
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cadre||`0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice" ${at} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="--h1:${i===5?V(150,150):0}px;--h2:${i===5?V(70,60):0}px;--tx:${V(232,150,163)}px;--ty:-4px">${L.f()}<radialGradient id="${v}" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#070613" stop-opacity="0"/><stop offset="1" stop-color="#070613" stop-opacity=".5"/></radialGradient><rect width="${w}" height="${h}" fill="url(#${v})"/>${inv}${moi}${typeof devant==='function'?devant():devant}${L.d2?L.d2():''}</svg>`}
/* photo carrée de 600 × 600, sans perso obligatoire */
const photoS=(c,d,w=600)=>{LUM=NEON[c]||c;nd++;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${w}" preserveAspectRatio="xMidYMid slice" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d()}</svg>`};
const lieu=(i,c,x)=>vue(LIEUX[i],i,c,x);
/* la même teinte, pour redessiner seulement le perso sans refaire la pièce */
const moiSeul=(c,o,bouche)=>{LUM=NEON[c]||c;return teinte(interieur(dessin({...o,coul:o.coul??c},{fond:0,bouche})))};
return{lieu,vue,photoS,LIEUX,NEON,moiSeul,interieur,cerne,X,P3,f,a_,n_,v_,l_,p_,q_,B,neon,halo,cone,pol,lig,surA,surB,surP,re_,cer,pave,boite,refl,bande,haloA,haloB,V,vitre,mi,lit,gp,rr,ech,palmier,immeuble,chat,poseChat,FA,FB,cadre:()=>F_M}})());
