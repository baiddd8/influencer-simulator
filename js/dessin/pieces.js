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
const prof=(a,b)=>DI-CA*a-CB*b,P3=(a,b,h)=>{const d=Math.max(.12,prof(a,b)),k=F_M.f/d;return[+(F_M.cx+(CA*b-CB*a)*k).toFixed(1),+(F_M.hz-(h-OE)*k).toFixed(1)]};
const pol=(l)=>'M'+l.map(p=>P3(...p).join(' ')).join('L')+'Z';
/* une ligne 3D, coupée avant de passer derrière la caméra */
const lig=(p,q)=>{let r=q;for(let t=1;t>0&&prof(r[0],r[1])<.3;t-=.02)r=p.map((v,i)=>v+(q[i]-v)*t);return`M${P3(...p).join(' ')}L${P3(...r).join(' ')}`};
/* dessin en centimètres posé sur un mur : A = gauche, B = droite */
const surA=d=>d.replace(PT,(_,x,y)=>P3(x/100,0,y/100).join(' ')),surB=d=>d.replace(PT,(_,x,y)=>P3(0,x/100,y/100).join(' '));
const re_=(x,y,w,h)=>`M${x} ${y}L${x+w} ${y}L${x+w} ${y+h}L${x} ${y+h}Z`,cer=(x,y,r,q=r)=>`M${x-r} ${y}C${x-r} ${y+q*.55} ${x-r*.55} ${y+q} ${x} ${y+q}C${x+r*.55} ${y+q} ${x+r} ${y+q*.55} ${x+r} ${y}C${x+r} ${y-q*.55} ${x+r*.55} ${y-q} ${x} ${y-q}C${x-r*.55} ${y-q} ${x-r} ${y-q*.55} ${x-r} ${y}Z`;
/* un pavé posé dans la pièce */
const pave=(a0,a1,b0,b1,h0,h1,c,e=1)=>f(pol([[a1,b0,h0],[a1,b1,h0],[a1,b1,h1],[a1,b0,h1]]),c,.72*e)+f(pol([[a0,b1,h0],[a1,b1,h0],[a1,b1,h1],[a0,b1,h1]]),c,.96*e)+(h1<OE?f(pol([[a0,b0,h1],[a1,b0,h1],[a1,b1,h1],[a0,b1,h1]]),c,1.12*e):'');
const FA=4.4,FB=3.05;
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
 return v_(ov(0,0,96,14),'#070613',.4)+`<g class="que">`+T('M44 -14C120 -4 140 -50 116 -84',22)+'</g>'+O('M-70 -4C-92 -70 -58 -150 0 -154C58 -150 92 -70 70 -4C40 8 -40 8 -70 -4Z',c,6)+R('M0 -140V-112M-22 -122L-18 -98M22 -122L18 -98M0 -92V-70')+tete(-194,1);
};
const poseChat=(pose,a,b,h,k=1)=>{const[x,y]=P3(a,b,h);return`<g class="chat">`+gp(x,y,ech(a,b)/430*k,chat(pose))+'</g>'};
let AVEC=0,RANG=0;                                                       /* le chat est-il là ? */
const siChat=(...x)=>AVEC?poseChat(...x):'';
const LIEUX=[
/* 1. la chambre : LED, affiche scotchée, fenêtre, et un lit pas fait du tout */
{n:'Chambre chez maman',d:'Loyer : débarrasser la table.',f:()=>{const x=V(62,30),y=V(206,132);const et=(cx,cy,r)=>'M'+Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return`${(cx+q*Math.cos(a)).toFixed(1)} ${(cy+q*Math.sin(a)).toFixed(1)}`}).join('L')+'Z',wy=V(188,140),wh=V(92,92);
 const [mx,my]=P3(0,.62,V(2.58,2.1));
 return boite('#9cc0e2','#c98e54')+haloA(110,F_M.ht*100-20,520,.6)+haloB(80,F_M.ht*100-20,420,.45)
 /* affiches */
 +f(surA(re_(x,y,V(60,64),84)),'#ffffff')+a_(surA(re_(x+5,y+5,V(50,54),74)),'#ffd23e',.95)+q_(surA(et(x+V(30,32),y+46,23)),'#ff5a4a',.5)+a_(surA(re_(x+12,y+11,V(36,40),6)),'#ff8f74')+[[x-4,y+78],[x+V(50,54),y+78]].map(([a,b])=>v_(surA(re_(a,b,14,8)),'#fff',.6)).join('')
 +(F_M.k!=='gf'?'':f(surA(re_(x+V(70,76),y+26,34,46)),'#ff8fb0')+a_(surA(cer(x+V(87,93),y+52,10)),'#ffffff')+a_(surA(re_(x+V(76,82),y+33,22,5)),'#ffffff')+v_(surA(re_(x+V(82,88),y+68,10,7)),'#fff',.6))
 /* fenêtre, lune, rideau */
 +vitre(surB(re_(26,wy,62,wh)))+v_(ov(mx,my,V(24,20)),'#fff6cf')+[[.36,.2],[.44,.6],[.8,.25]].map(([b,h],i)=>{const[p,q]=P3(0,b,wy/100+h);return`<path class="bli" style="animation-delay:-${i}s" d="${etoile(p,q,6)}" fill="#fff"/>`}).join('')+n_(surB(re_(26,wy,62,wh)),17)+n_(surB(re_(26,wy,62,wh)),8,lit('#ffffff'))+n_(surB(`M57 ${wy}L57 ${wy+wh}`),6,lit('#ffffff'))
 +f(surB(`M18 ${wy+wh+7}L46 ${wy+wh+7}C44 ${wy+60} 38 ${wy+34} 26 ${wy-12}L18 ${wy-12}Z`),'#ff8f74')+n_(surB(`M26 ${wy+wh+4}C27 ${wy+50} 25 ${wy+20} 22 ${wy-8}M35 ${wy+wh+4}C35 ${wy+64} 31 ${wy+36} 27 ${wy+4}`),4)+n_(surB(`M12 ${wy+wh+9}L104 ${wy+wh+9}`),12)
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
/* 2. le studio : le kebab qui tourne en face, et un frigo qui a vécu */
{n:'Studio de 9 m²',d:'Le néon du kebab d’en face est offert.',f:()=>{const x=V(50,60),y=V(190,134),w=V(88,66),h=V(100,90),X0=x+w/2,Y0=y+h/2;
 /* la broche ne bouge pas : ce sont les tubes qui clignotent */
 const qs=V(1,.8),K=[[20,23],[10,20],[0,16.5],[-10,12.5],[-19,9]].map(([v,q0],n)=>{const q=q0*qs,o=n%2?1.2:-1.2,y1=Y0+v*.96+4,h1=8.2;return surA(`M${X0-q} ${y1+o}C${X0-q-3} ${y1+o} ${X0-q-3} ${y1-h1+o} ${X0-q} ${y1-h1+o}L${X0+q} ${y1-h1-o}C${X0+q+3} ${y1-h1-o} ${X0+q+3} ${y1-o} ${X0+q} ${y1-o}Z`)}).join(''),TG=surA(`M${X0} ${Y0-25}L${X0} ${Y0-36}M${X0} ${Y0+26}L${X0} ${Y0+37}M${X0-20*qs} ${Y0-36}L${X0+20*qs} ${Y0-36}M${X0-29*qs} ${Y0+20}L${X0-23*qs} ${Y0-10}M${X0-29*qs} ${Y0+20}L${X0-32*qs} ${Y0+32}`);
 const [bx,by]=P3(.5,1.0,F_M.ht),F1=surP(1.02),fh=V(1.86,1.78),lig2=fh*100*.66;
 return boite('#e9c86a','#a8743f')+haloA(X0,Y0,420,.85)
 +a_(surA(re_(x,y,w,h)),'#3a3050',.55)+n_(Array.from({length:9},(_,i)=>surA(`M${x} ${y+i*h/9}L${x+w} ${y+i*h/9}`)+[0,1,2,3].map(k=>surA(`M${x+(k+.5+(i%2)*.5)*w/4.5} ${y+i*h/9}L${x+(k+.5+(i%2)*.5)*w/4.5} ${y+(i+1)*h/9}`)).join('')).join(''),3,lit('#241c36',.7))+haloA(X0,Y0,150,1)
 +n_(K+TG,6,mel(LUM,.62,[20,16,40]))+`<g class="cligne">`+haloA(X0,Y0,170,.8)+neon(K,5.5)+neon(TG,6.5)+'</g>'
 +n_(surA(re_(x,y,w,h)),24)+n_(surA(re_(x,y,w,h)),13,lit('#ffffff'))+f(pol([[(x-6)/100,0,y/100],[(x+w+6)/100,0,y/100],[(x+w+6)/100,.12,y/100-.04],[(x-6)/100,.12,y/100-.04]]),'#ffffff')
 +(()=>{const[p,q]=P3((x+18)/100,.08,y/100-.02),k=ech(.7,.08)/420;return gp(p,q,k,q_('M-26 0L-20 -44H20L26 0Z','#ff7a5a',.45)+q_('M-4 -44C-14 -70 -34 -76 -42 -92C-18 -96 -2 -80 2 -60C6 -88 22 -100 40 -100C38 -78 20 -66 8 -44Z','#3fae62',.4))})()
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
 +[0,1,2].map(i=>pave(V(1.5,1.02)-i*.02,V(1.94,1.4)-i*.03,V(.36,.12)+i*.03,V(.8,.5)+i*.02,i*.055,.055+i*.055,'#e9c690',1.15)).join('')+(()=>{const[p,q]=P3(V(1.7,1.19),V(.6,.33),.17),k=ech(V(1.7,1.19),V(.6,.33))/430;return gp(p,q,k,q_(ov(0,0,52,18),'#ff5a4a',.4,4)+p_(ov(-16,-4,9,4)+ov(14,3,9,4)+ov(4,-9,7,3),'#ffd23e',.5))})()
 +`<g class="bal haut">`+n_(`M${bx} ${by-240}V${by+V(200,150)}`,6)+q_(B(bx-17,by+V(180,130),34,26,5),'#c9ccd2',.3)+halo(bx,by+V(238,188),130,.5)+q_(ov(bx,by+V(238,188),36,40),'#fff3c4',.5)+l_(`M${bx-12} ${by+V(216,166)}C${bx-14} ${by+V(250,200)} ${bx+14} ${by+V(250,200)} ${bx+12} ${by+V(216,166)}`,'#ffb02e',4,.8)+'</g>'+refl(.4)}},
/* 3. l'appart : briques nuancées, papier peint qui se décolle, néon, monstera dans un pot en terre */
{n:'Appart en briques',d:'Les briques sont en papier peint.',f:()=>{const H=F_M.ht*100,br=(s,max)=>Array.from({length:Math.ceil(H/20)},(_,i)=>{const y=i*20;return s(`M0 ${y}L${max} ${y}`)+Array.from({length:Math.ceil(max/42)},(_,k)=>s(`M${k*42+(i%2)*21} ${y}L${k*42+(i%2)*21} ${Math.min(H,y+20)}`)).join('')}).join('');
 const ton=(s,max,e)=>{const g=[[],[],[]];for(let i=0;i<H/20;i++)for(let k=0;k<max/42;k++){const z=(i*7+k*11+i*k*3)%11;if(z<3)g[z].push(s(re_(k*42+(i%2)*21,i*20,42,Math.min(20,H-i*20))))}return a_(g[0].join(''),'#e07a5c',e)+a_(g[1].join(''),'#a34430',e)+a_(g[2].join(''),'#d99a7a',e*.95)};
 const X0=V(86,73),Y0=V(256,180),k=V(1,.86),N=l=>l.map(([a,b])=>`${X0+a*k} ${Y0+b*k}`).join('L');
 const pa=V(1.62,2.72),pb=V(.26,.36),p=P3(pa,pb,0),z=ech(pa,pb)/430;
 return boite('#c4573d','#7a5442',{murA:ton(surA,400,.6)+n_(br(surA,400),5,lit('#f0b49c',.62)),murB:ton(surB,250,.4)+n_(br(surB,250),5,lit('#f0b49c',.42)),eB:.4,plaf:.22})
 +haloA(X0,Y0,430,.95)+`<g class="gre">`+neon(surA('M'+N([[-40,30],[40,30]])+`C${X0+48*k} ${Y0+30*k} ${X0+48*k} ${Y0+30*k} ${X0+48*k} ${Y0+22*k}L${X0+48*k} ${Y0-22*k}C${X0+48*k} ${Y0-30*k} ${X0+48*k} ${Y0-30*k} ${X0+40*k} ${Y0-30*k}L${X0-40*k} ${Y0-30*k}C${X0-48*k} ${Y0-30*k} ${X0-48*k} ${Y0-30*k} ${X0-48*k} ${Y0-22*k}L${X0-48*k} ${Y0+22*k}C${X0-48*k} ${Y0+30*k} ${X0-48*k} ${Y0+30*k} ${X0-40*k} ${Y0+30*k}Z`),13)+neon(surA('M'+N([[13,17],[-16,0],[13,-17]])+'Z'),12)+'</g>'+n_(surA(`M${X0-30*k} ${Y0+30*k}L${X0-30*k} ${H}M${X0+30*k} ${Y0+30*k}L${X0+30*k} ${H}`),4)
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
 +(RANG?'':gp(p[0],p[1],z,v_(ov(10,2,130,20),'#070613',.45)+q_(ov(0,-6,96,16),'#a8543a',.42)
  +q_('M-78 -150L-60 -14C-40 -2 40 -2 60 -14L78 -150Z','#cf6f4a',.42)+l_('M-73 -112L-50 -92L-27 -112L-4 -92L19 -112L42 -92L70 -112','#ffe3c4',8,.4)+l_('M-68 -72C-30 -62 30 -62 68 -72M-65 -56C-30 -46 30 -46 65 -56','#a8543a',5,.4)+[[-40,-36],[-10,-28],[22,-38],[44,-30],[-54,-84],[52,-86],[4,-76],[-24,-128],[30,-126]].map(([x,y])=>p_(ov(x,y,3.5,2.5),'#8f4630',.4)).join('')+q_('M-88 -182H88L82 -146C40 -134 -40 -134 -82 -146Z','#dc7d55',.42)+p_(ov(0,-180,78,11),'#4a2f20',.3)
  +`<g class="bal">`+l_('M-8 -180C-30 -250 -70 -290 -116 -306M6 -180C10 -270 0 -340 -14 -396M14 -180C40 -250 84 -300 130 -330M0 -180C-20 -230 -60 -250 -110 -236M12 -180C40 -220 90 -236 132 -214','#2f7d4a',9,.3)
  +feuille(-110,-300,.82,-58,'#2f9a56',.85)+feuille(126,-324,.86,48,'#2f9a56',.85)+feuille(-14,-386,1.02,-6,'#45b56a')+feuille(-104,-236,.66,-96,'#45b56a',.95)+feuille(128,-216,.7,84,'#45b56a',.95)+feuille(38,-290,.74,24,'#57c47a')+feuille(-46,-282,.7,-28,'#57c47a')+'</g>'))+refl(.42)}},
/* 4. le loft : quatre gros projecteurs, une caméra sur pied */
{n:'Loft-studio',d:'Tout est open space. Même les voisins.',f:()=>{const H=F_M.ht,hr=H-V(.4,.2);
 const spots=[.32,1.02,1.72].map((a,i)=>{const[x,y]=P3(a,.42,hr),z=ech(a,.42)/330,[px,py]=P3(a+.06,0,1.35),R=ech(a,0);
  return{c:`<g class="res" style="animation-delay:-${i*1.3}s">`+cone(`M${x-46*z} ${y+118*z}L${px-R*.42} ${py}C${px-R*.42} ${py+R*.7} ${px+R*.42} ${py+R*.7} ${px+R*.42} ${py}L${x+46*z} ${y+118*z}Z`,.2)+v_(ov(px,py,R*.42,R*.62),LUM,.22)+v_(ov(px,py,R*.28,R*.44),'#fff',.1)+'</g>',
  s:halo(x,y+126*z,190*z,.95)+n_(`M${x} ${y-6*z}V${y+22*z}`,10)+f(`M${x-30*z} ${y+18*z}H${x+30*z}L${x+38*z} ${y+72*z}H${x-38*z}Z`,'#4a4f5c',1.1)+n_(`M${x-26*z} ${y+34*z}H${x+26*z}M${x-29*z} ${y+48*z}H${x+29*z}`,4)+f(`M${x-40*z} ${y+70*z}H${x+40*z}L${x+58*z} ${y+122*z}H${x-58*z}Z`,'#33363d',1.1)+f(`M${x-58*z} ${y+120*z}L${x-92*z} ${y+96*z}L${x-84*z} ${y+86*z}L${x-46*z} ${y+100*z}Z`,'#22252b',1,5)+f(`M${x+58*z} ${y+120*z}L${x+92*z} ${y+96*z}L${x+84*z} ${y+86*z}L${x+46*z} ${y+100*z}Z`,'#22252b',1,5)+v_(ov(x,y+122*z,56*z,14*z),'#fff')+n_(ov(x,y+122*z,56*z,14*z),5)}});
 const rail=[.42].map(b=>n_(lig([0,b,hr],[FA,b,hr]),24)+n_(lig([0,b,hr],[FA,b,hr]),12,lit('#6b7180'))).join('');
 const ca=V(.05,.8),cb=V(1.02,.36),p=P3(ca,cb,0),z=ech(ca,cb)/430,da=V(.46,.4),db=V(1.34,1.08),dp=P3(da,db,0),dz=ech(da,db)/430*V(.84,.9);
 return boite('#3a8088','#d6ae88',{eA:.5})+haloA(100,170,520,.6)+spots.map(q=>q.c).join('')+rail+spots.map(q=>q.s).join('')
 /* la caméra, juste à côté de la chaise */
 +gp(p[0],p[1],z,`<g>`+v_(ov(0,2,170,22),'#070613',.45)+n_('M0 -330L-104 0M0 -330L104 0M0 -330V-40M-62 -132H62',20)+l_('M0 -330L-104 0M0 -330L104 0M0 -330V-40','#6b7180',9,.2)+q_('M-34 -360H34L26 -318H-26Z','#4a4f5c',.2)
  +q_(B(-96,-486,176,128,14),'#4a4f5c',.25)+q_(B(-80,-470,64,48,6),'#22252b',.2,4)+p_(re(-74,-464,52,36),'#8fd0ef',.4)+q_(B(-4,-412,66,30,6),'#33363d',.2,4)+[[8,-398],[26,-398],[44,-398]].map(([x,y])=>p_(ov(x,y,5),'#c9ccd2',.3)).join('')
  +q_('M-96 -462L-128 -478V-374L-96 -392Z','#33363d',.2)+q_(B(-196,-474,70,104,10),'#5a6070',.25)+q_(ov(-194,-422,20,52),'#1a1c22',.2)+p_(ov(-196,-422,12,36),'#7fc4ff',.5)+v_(ov(-199,-438,5,10),'#fff',.9)
  +q_(B(-70,-522,120,20,8),'#33363d',.2,4)+n_('M-52 -486V-504M32 -486V-504',9)+q_(B(-150,-548,120,26,13),'#5a6070',.2,4)+l_('M-134 -548V-522M-118 -548V-522M-102 -548V-522M-86 -548V-522','#22252b',4,.2)+`<path class="bli" d="${ov(58,-468,9)}" fill="#ff2a3d"/>`+'</g>')
 /* la chaise de réalisateur */
 +gp(dp[0],dp[1],dz,v_(ov(0,2,150,20),'#070613',.45)+n_('M-104 0L104 -214M104 0L-104 -214',21)+l_('M-104 0L104 -214M104 0L-104 -214','#d6a468',11,.35)+q_(B(-122,-8,244,14,6),'#c98e54',.35)+q_(B(-112,-430,18,216,6),'#d6a468',.35)+q_(B(94,-430,18,216,6),'#d6a468',.35)+q_('M-110 -422C-50 -410 50 -410 110 -422V-326C50 -314 -50 -314 -110 -326Z','#e8483a',.45)+l_('M-96 -408C-40 -398 40 -398 96 -408M-96 -340C-40 -328 40 -328 96 -340','#ffffff',4,.3)+q_('M-112 -230C-50 -214 50 -214 112 -230L106 -196C50 -182 -50 -182 -106 -196Z','#e8483a',.45)+q_(B(-134,-300,52,16,8),'#d6a468',.35)+q_(B(82,-300,52,16,8),'#d6a468',.35)+(AVEC?`<g class="chat" transform="translate(0 -214) scale(.84)">`+chat('boule')+'</g>':''))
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
 +v_(surA('M0 16L444 16L444 40L0 40Z'),LUM)+v_(surA('M0 34L444 34L444 40L0 40Z'),'#fff',.45)+[[.3,.3],[.8,.24],[1.3,.31],[1.8,.25]].map(([a,h],q)=>{const p=P3(a,0,h);return`<path class="vag" style="animation-delay:-${q}s" d="M${p[0]} ${p[1]}q${-20*u} ${-8*u} ${-40*u} 0t${-40*u} 0" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="${6*u}"/>`}).join('')+haloA(120,30,520,.7)+'</g>'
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
/* 6. la tour : une vraie ville, un hélico, et le setup du futur */
{n:'Tour de ton empire',d:'42 étages. Personne ne sait ce que font 38 d’entre eux.',cam:{gf:{hz:398,ht:2.8},sa:{cx:1492},ba:{cx:1500}},f:()=>{const H=F_M.ht*100,A=surA(re_(0,0,440,H)),B_=surB(re_(0,0,300,H)),i='zt'+(++nd),u=F_M.f/900;
 const m=P3(V(1.6,1.2),0,V(2.12,2.32)),R=62*u+8,bas=F_M.hz+300*u;
 const T=['antenne','gradins','','dome','fleche','citerne','biseau'],C=['#3a4488','#4a55a0','#2f3870','#574a9c'];
 const loin=Array.from({length:38},(_,k)=>re(F_M.cx-2100*u+k*86*u,bas-(210+(k*97)%190)*u,70*u,900)).join('');
 const vil=[[-1900,520,140],[-1740,430,130],[-1590,600,140],[-1440,540,130],[-1290,470,130],[-1140,590,150],[-970,430,120],[-830,650,140],[-670,500,130],[-520,610,120],[-380,450,130],[-230,560,140],[-70,420,110],[60,600,130],[210,470,140],[370,560,150]];
 /* setup : plateau, deux écrans, tour */
 const g=F_M.k==='gf',E=surP(.34),D0=.1,D1=V(1.76,1.66),hs=.98,ey=hs*100;
 const ecran=(a,w,s)=>{const h=V(42,34);return f(pol([[(a+w*.3)/100,.2,.76],[(a+w*.7)/100,.2,.76],[(a+w*.7)/100,.48,.76],[(a+w*.3)/100,.48,.76]]),'#33363d')+n_(`M${P3((a+w/2)/100,.34,hs).join(' ')}L${P3((a+w/2)/100,.34,.77).join(' ')}`,18)+n_(`M${P3((a+w/2)/100,.34,hs).join(' ')}L${P3((a+w/2)/100,.34,.77).join(' ')}`,8,lit('#6b7180'))+haloE(a+w/2,ey+h/2)+q_(E(rr(a-2,ey-2,w+4,h+4,4)),'#22252b',.2,6)+v_(E(rr(a,ey,w,h,3)),'#0d0b1c')+s(a,ey,w,h)};
 const haloE=(x,y)=>{const[p,q]=P3(x/100,.34,y/100);return halo(p,q,ech(x/100,.34)*.62,.6)};
 const montage=(a,y,w,h)=>v_(E(re_(a+w*.42,y+h*.42,w*.52,h*.5)),'#2b4a8a')+v_(E(`M${a+w*.42} ${y+h*.42}L${a+w*.6} ${y+h*.7}L${a+w*.7} ${y+h*.56}L${a+w*.82} ${y+h*.78}L${a+w*.94} ${y+h*.42}Z`),'#6fb1ff')+v_(E(cer(a+w*.56,y+h*.8,w*.04)),'#fff6cf')+[[.06,.3,.3,'#ff5a8a'],[.4,.24,.5,'#ffd23e'],[.68,.26,.3,'#5fd38a'],[.1,.42,.18,'#ffd23e'],[.56,.36,.18,'#ff5a8a'],[.06,.2,.06,'#7b5cff'],[.3,.5,.06,'#5fd38a']].map(([x,l,v,c])=>v_(E(re_(a+w*x,y+h*(v>.25?.24:v>.1?.14:.04),w*l,h*.075)),c)).join('')+[.86,.76,.66,.56].map(v=>v_(E(re_(a+w*.06,y+h*v,w*.28,h*.05)),'#ffffff',.3)).join('')+`<g class="tet"><path d="${E(`M${a+w*.9} ${y+h*.02}L${a+w*.9} ${y+h*.36}`)}" stroke="#fff" stroke-width="5" fill="none"/></g>`;
 const stats=(a,y,w,h)=>v_(E(`M${a} ${y}`+[[1,.2],[.86,.34],[.7,.3],[.52,.56],[.34,.5],[.16,.78],[0,.88]].reverse().map(([x,v])=>`L${a+w*x} ${y+h*v}`).join('')+`L${a+w} ${y}Z`),LUM,.45)+`<path d="${E('M'+[[1,.2],[.86,.34],[.7,.3],[.52,.56],[.34,.5],[.16,.78],[0,.88]].map(([x,v])=>`${a+w*x} ${y+h*v}`).join('L'))}" fill="none" stroke="#fff" stroke-width="6"/>`+[.25,.5,.75].map(v=>`<path d="${E(`M${a} ${y+h*v}L${a+w} ${y+h*v}`)}" stroke="#fff" stroke-opacity=".16" stroke-width="3"/>`).join('')+`<path class="bli" d="${(()=>{const[p,q]=P3((a+w*.16)/100,.34,(y+h*.78)/100);return ov(p,q,8)})()}" fill="#ffd23e"/>`;
 const ta=V(1.52,1.12),tb=.4,th=0,tp=P3(ta,tb,th),tk=ech(ta,tb)/430;
 const vent=(y,c,d)=>q_(ov(0,y,50),'#14161c',.2,5)+`<path d="${ov(0,y,43)}" fill="none" stroke="${c}" stroke-width="8"/><path d="${ov(0,y,43)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.500"/><g class="ven" style="animation-delay:-${d}s">`+v_(ov(0,y,38),'#fff',.02)+[0,60,120,180,240,300].map(r=>`<path transform="rotate(${r} 0 ${y})" d="M0 ${y}C6 ${y-14} 22 ${y-26} 14 ${y-36}C4 ${y-34} -6 ${y-18} 0 ${y}Z" fill="${c}" fill-opacity=".8"/>`).join('')+'</g>'+v_(ov(0,y,8),'#e6e9f2');
 return boite('#1f2850','#3a3560',{plinthes:'',lames:0,plaf:.3})+`<clipPath id="${i}"><path d="${A}"/><path d="${B_}"/></clipPath><g clip-path="url(#${i})">`+vitre(`M-3000 -200H4000V${bas+60*u}H-3000Z`,'#14163a','#7a6fd0')+halo(F_M.cx-300*u,bas-120*u,1000*u,.85,420*u)+v_(ov(m[0],m[1],R),'#fff6cf')+v_(ov(m[0]-R*.3,m[1]-R*.2,R*.2)+ov(m[0]+R*.25,m[1]+R*.25,R*.26),'#ecd9a0')
 +a_(loin,'#5a60b8',.6)+HELICO(F_M.cx-V(330,150),V(120,110),V(.62,.6))+vil.map(([x,h,w],k)=>`<g transform="translate(${F_M.cx} ${bas}) scale(${u})">`+immeuble(x,-h,w,h+700,C[k%4],T[(k*3+1)%7],k,u)+'</g>').join('')+'</g>'
 +`<path d="${B_}" fill="#070613" fill-opacity=".22"/>`+v_(surA(`M150 0L196 0L150 ${H}L104 ${H}Z`),'#fff',.05)+v_(surA(`M60 0L74 0L28 ${H}L14 ${H}Z`),'#fff',.05)
 +[[surA,[110,220,330]],[surB,[90,180]]].map(([s,l])=>l.map(x=>n_(s(`M${x} 0L${x} ${H}`),16)+n_(s(`M${x} 0L${x} ${H}`),7,lit('#8b93c8'))).join('')).join('')+n_(surA(`M0 0L0 ${H}`),18)+n_(surA(`M0 0L0 ${H}`),8,lit('#8b93c8'))
 +neon(lig([0,0,.04],[FA,0,.04])+lig([0,0,.04],[0,FB,.04]),10)+refl(.6)
 /* la tour PC */
 +gp(tp[0],tp[1],tk*V(.66,.66),halo(0,-190,300,.8)+v_(ov(10,2,130,18),'#070613',.5)+q_('M78 -392L122 -420V-34L78 -6Z','#3a3d4e',.2)+q_('M-78 -392L-36 -420H122L78 -392Z','#5a5f78',.2)+q_(B(-80,-392,160,388,16),'#2a2c3a',.2,6)+q_(B(-64,-376,128,348,12),'#12131c',.15,5)
  +vent(-318,'#ff4f8f',0)+vent(-206,'#7b5cff',.5)+vent(-94,LUM,1)+`<path d="M58 -372V-34" stroke="${LUM}" stroke-width="8" fill="none"/><path d="M58 -372V-34" stroke="#fff" stroke-width="3" fill="none"/>`+v_('M-64 -376H-10L-64 -230Z','#fff',.1)+`<path class="bli" d="${ov(-52,-16,5)}" fill="#5fe04f"/>`+n_('M98 -372V-60M110 -380V-68',4)+n_('M-60 -2V6M60 -2V6',10))
 /* le bureau */
 +pave(D0+.04,D0+.1,.12,.6,0,.7,'#33304a')+pave(D1-.1,D1-.04,.12,.6,0,.7,'#33304a')+pave(D0,D1,.08,.66,.7,.76,'#5a5478',1.1)+neon(lig([D0+.03,.665,.69],[D1-.03,.665,.69]),6)
 +ecran(V(104,84),V(66,56),montage)+ecran(V(32,22),V(66,56),stats)
 +(()=>{const k0=V(.78,.5),k1=V(1.3,1.0);return f(pol([[k0,.46,.765],[k1,.46,.765],[k1,.62,.765],[k0,.62,.765]]),'#22252b')+[0,1,2].map(q=>`<path d="${lig([k0+.03,.49+q*.05,.77],[k1-.03,.49+q*.05,.77])}" stroke="${['#ff5a8a','#ffd23e',LUM][q]}" stroke-width="6" stroke-dasharray="9 5" stroke-linecap="butt"/>`).join('')+(()=>{const[p,q]=P3(k0-.12,.54,.77);return q_(ov(p,q,15,9),'#33363d',.2,4)+v_(ov(p,q-3,4,3),LUM)})()})()+siChat('boule',V(.19,.16),.42,.77,V(.8,.8))
}}];
/* les animations (plante, vagues, hélico, chat…) sont dans css/dessin.css */
/* ===== LE MATÉRIEL ET LA DÉCO GAGNÉE : une étagère sur pieds, au fond à gauche ===== */
/* couche un petit dessin plat (en unités) sur un plan b = constante : coin haut gauche en (a,h), s = mètres par unité */
const plat=(a,b,h,s,d)=>{const o=P3(a,b,h),x=P3(a-s*70,b,h),y=P3(a,b,h-s*70),r=v=>v.toFixed(4);
 return`<g transform="matrix(${r((x[0]-o[0])/70)} ${r((x[1]-o[1])/70)} ${r((y[0]-o[0])/70)} ${r((y[1]-o[1])/70)} ${o[0]} ${o[1]})">${d}</g>`};
/* anciens dessins à plat : un trait noir autour, et la lumière de la pièce */
const cerne=(d,w=4,k=.55)=>`<g stroke="${X}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke">${k?d.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi,h=>h===X?h:mi(h.length<5?'#'+[...h.slice(1)].map(q=>q+q).join(''):h,k)):d}</g>`;
/* mur, table : [dessin, vient d'arriver] ou rien ; plaques : dessins de 26 × 40 */
const etagere=({mur=[],table=[],plaques=[]})=>{if(!mur.some(Boolean)&&!table.some(Boolean)&&!plaques.length)return'';
 const a1=V(1.9,3.0),L_=V(.62,.94),a0=a1-L_,b0=.03,b1=.3,hs=V([.93,1.42,1.92],[.86,1.36,1.86]),m=(d,x,b,h,s)=>d?plat(x,b,h,s,`<g class="${d[1]?'nw':''}">${cerne(d[0])}</g>`):'',mt=(x,y)=>n_(lig([x,y,0],[x,y,hs[2]+.02]),15)+n_(lig([x,y,0],[x,y,hs[2]+.02]),6,lit('#8b93a8'));
 const pas=L_/2,sm=(pas-.05)/76,st=(pas-.06)/64,n=plaques.length,sp=Math.min(.0068,(L_-.04)/(n*31));
 const pl=h=>pave(a0-.02,a1+.02,b0,b1,h-.045,h,'#b98a55',1.15);
 return mt(a0,b0)+mt(a1,b0)+pl(hs[0])+[0,1].map(i=>m(table[i],a1-i*pas-.02,.16,hs[0]+st*56,st)).join('')+pl(hs[1])+[0,1].map(i=>m(mur[i],a1-i*pas-.02,.16,hs[1]+sm*84,sm)).join('')+pl(hs[2])+plaques.map((d,i)=>plat(a1-.03-i*31*sp,.16,hs[2]+sp*40,sp,cerne(d,3))).join('')+mt(a0,b1)+mt(a1,b1)};
/* lampe en anneau, caméra et micro, selon le matériel acheté */
const lampe=(x,y,r,b)=>n_(`M${x} ${y+r}V${b}`,20)+l_(`M${x} ${y+r}V${b}`,'#6b7180',9,.2)+`<circle cx="${x}" cy="${y}" r="${r*2.1}" fill="#fff" fill-opacity=".09"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${X}" stroke-width="${r*.5+11}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${mi('#ffffff',.75)}" stroke-width="${r*.5}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="${r*.2}"/>`+q_(re(x-r*.17,y-r*.34,r*.34,r*.68),'#22252b',.3,5);
const camera=(x,y,k)=>gp(x,y,k,n_('M0 -170L-84 60M0 -170L84 60M0 -170V60',20)+l_('M0 -170L-84 60M0 -170L84 60M0 -170V60','#6b7180',9,.2)+q_(B(-88,-300,170,122,14),'#4a4f5c',.25,6)+q_(B(-70,-330,96,30,10),'#33363d',.2,5)+q_(ov(6,-238,50),'#22252b',.2,6)+q_(ov(6,-238,34),'#2f6fb0',.4,5)+v_(ov(-6,-252,9),'#fff',.9)+`<path class="bli" d="${ov(62,-280,8)}" fill="#ff2a3d"/>`);
const micro=(x,y,k)=>gp(x,y,k,n_('M0 0V-150L-40 -214',19)+l_('M0 0V-150L-40 -214','#6b7180',8,.2)+gp(-62,-250,1,`<g transform="rotate(-32)">`+q_(B(-30,-60,60,100,28),'#4a4f5c',.3,6)+n_('M-28 -30H28M-28 -10H28M-28 10H28',5)+'</g>'));
const materiel=({light,cam,mic},i)=>F_M.k==='gf'?(light?lampe(96,1010,66,1700):'')+(mic?micro(800,1600,1.25):''):(light?lampe(1150,430,58,860):'')+(cam&&i!==3?camera(140,870,1):'')+(mic?micro(1120,930,1):'');
/* ===== UNE VUE COMPLÈTE : le lieu, les invités, le perso ===== */
const interieur=s=>s.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const teinte=(s,k=.14)=>s.replace(/#[0-9a-f]{6}\b/gi,x=>x==='#111111'?x:mel(x,k,rgb(lit(x,1.1))));
const pose=(s,x,y,k,cl)=>`<ellipse cx="${x}" cy="${y+692*k}" rx="${320*k}" ry="${34*k}" fill="#070613" fill-opacity=".5"/><g class="${cl}"><g transform="translate(${(x-300*k).toFixed(1)} ${(y-200*k).toFixed(1)}) scale(${k})">${s}</g></g>`;
/* o : options du perso · invites : dessins déjà faits (repère d'un perso) · duo : l'invité est au premier plan, à côté */
function vue(L,i,c,{o,bouche=0,fmt='gf',at='',minou=0,invites=[],duo=0,deco,gear,devant='',cadre}={}){AVEC=minou;CHAT=minou||ROUX;RANG=deco?1:0;LUM=L.neon||NEON[c]||c;F_M={...FMT[fmt],...(L.cam?.[fmt]||{})};nd++;const{w,h,p:[px,py,pk]}=F_M,g=fmt==='gf';
 let x=px+300*pk,y=py+200*pk,k=pk;if(duo&&!g){x=w*.31;y=520;k=1.16}
 const P=duo&&!g?[[w*.69,520,1.16]]:g?[[158,560,.62],[742,560,.62],[610,410,.5],[300,400,.5]]:[[222,600,.86],[1378,600,.86],[1126,370,.8],[474,370,.8]];
 const inv=invites.map((s,q)=>P[q]?pose(teinte(s),...P[q],'inv'):'').reverse().join('');
 const moi=o?halo(x,y+60*k,440*k,.34)+pose(teinte(interieur(dessin({...o,coul:o.coul??c},{fond:0,bouche}))),x,y,k,'me'):'',v='zv'+(++nd);
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cadre||`0 0 ${w} ${h}`}" preserveAspectRatio="xMidYMid slice" ${at} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="--h1:${i===5?V(150,150):0}px;--h2:${i===5?V(70,60):0}px;--tx:${V(232,150,163)}px;--ty:-4px">${L.f()}${deco&&!(g&&i===5)?etagere(deco):''}<radialGradient id="${v}" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#070613" stop-opacity="0"/><stop offset="1" stop-color="#070613" stop-opacity=".5"/></radialGradient><rect width="${w}" height="${h}" fill="url(#${v})"/>${gear?materiel(gear,i):''}${inv}${moi}${typeof devant==='function'?devant():devant}${L.d2?L.d2():''}</svg>`}
/* photo carrée de 600 × 600, sans perso obligatoire */
const photoS=(c,d,w=600)=>{LUM=NEON[c]||c;nd++;return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${w}" preserveAspectRatio="xMidYMid slice" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d()}</svg>`};
const lieu=(i,c,x)=>vue(LIEUX[i],i,c,x);
/* la même teinte, pour redessiner seulement le perso sans refaire la pièce */
const moiSeul=(c,o,bouche)=>{LUM=NEON[c]||c;return teinte(interieur(dessin({...o,coul:o.coul??c},{fond:0,bouche})))};
return{lieu,vue,photoS,LIEUX,NEON,moiSeul,interieur,cerne,X,P3,f,a_,n_,v_,l_,p_,q_,B,neon,halo,cone,pol,lig,surA,surB,surP,re_,cer,pave,boite,refl,bande,haloA,haloB,V,vitre,mi,lit,gp,rr,ech,palmier,immeuble,chat,poseChat,plat,etagere,FA,FB,cadre:()=>F_M}})());
