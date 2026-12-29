/* ========== EMOTES ET HYPE TIME ========== */
const moi=(m,b='#ffd23e',x='')=>`<svg viewBox="104 104 152 152" style="background:${b}" aria-hidden="true">${person({h:HOOD[S.home],m})}${x}</svg>`;
const bx=(b,x)=>`<svg viewBox="0 0 100 100" style="background:${b}" aria-hidden="true">${x}</svg>`;
/* [nom, quand on l'a, dessin] : elles viennent de ce que tu as vécu */
const EMO={
 rire:['ta tête qui rit',()=>1,()=>moi('smile')],
 choc:['ta tête choquée',()=>1,()=>moi('shock','#ff8ab0')],
 bisou:['ta tête qui fait un bisou',()=>1,()=>moi('duck','#b9a2ff')],
 pleure:['ta tête qui pleure',()=>1,()=>moi('shock','#8fd0ef','<path d="M150 200c-10 18-10 34 0 40 10-6 10-22 0-40zM210 200c-10 18-10 34 0 40 10-6 10-22 0-40z" fill="#2f8fe0" stroke="#fff" stroke-width="3"/>')],
 star:['ta tête avec des lunettes',()=>S.plq>=2,()=>moi('smile','#ffb02e','<path d="M130 176h100v8c0 26-40 26-44 2h-12c-4 24-44 24-44-2z" fill="#17181b"/><path d="M142 182l12 14M196 182l12 14" stroke="#fff" stroke-width="4"/>')],
 lampe:['la lampe du début',()=>1,()=>bx('#fff3c4',PROD.light[0])],
 mum:['Maman',()=>1,()=>`<svg viewBox="104 104 152 152" style="background:#ffc9dd" aria-hidden="true">${person({h:'#c2477f',hr:'#7a4a1d',sk:'#f2b48f',m:'smile',hat:'<g fill="none" stroke="#17181b" stroke-width="5"><circle cx="158" cy="186" r="16"/><circle cx="202" cy="186" r="16"/></g>'})}</svg>`],
 enzo:['Enzo',()=>!!S.staff.cousin||S.enz.st>0,()=>mug('cousin')],
 mamie:['Mamie',()=>!!S.qd.mam,()=>`<svg viewBox="104 104 152 152" style="background:#d9f0c9" aria-hidden="true">${person({h:'#2f8f6b',hr:'#e6e8ec',sk:'#f0c6a8',m:'smile',hat:'<circle cx="180" cy="112" r="20" fill="#e6e8ec"/>'})}</svg>`],
 genhar:['Agent Genhar',()=>!!S.staff.agent,()=>mug('agent')],
 chat:['ton chat',()=>!!S.cat,()=>bx('#ffd9c2',chat_(0))],
 dodo:['ton chat qui dort',()=>!!S.cat,()=>bx('#cfe3ea',chat_(1))],
 livre:['ton livre',()=>S.pj.i>=1,()=>bx('#f3d9c5',`<g transform="translate(10 10) scale(.8)">${PROPS.livre()}</g>`)],
 ferme:['le restaurant fermé',()=>S.pj.i>=2,()=>bx('#17202b','<rect x="6" y="28" width="88" height="44" rx="8" fill="none" stroke="#ff3b5c" stroke-width="5"/><text x="50" y="58" font-family="Rubik,sans-serif" font-size="21" font-weight="900" text-anchor="middle" fill="#ff3b5c">FERMÉ</text><path d="M30 28L44 8M70 28L56 8" stroke="#8b929c" stroke-width="3"/>')],
 burger:['le burger',()=>S.pj.i>=2,()=>bx('#ffe0c2',`<g transform="translate(9 12) scale(.82)">${PROPS.resto()}</g>`)],
 marque:['ton produit',()=>S.pj.i>=3,()=>bx('#dff1e6',`<g transform="translate(8 6) scale(.84)">${PROPS.marque(S.biz.v||0)}</g>`)],
 coupe:['la coupe',()=>S.pj.i>=4,()=>bx('#1b2750',PROPS.rac())],
 banane:['la banane',()=>S.enz.st>=1,()=>bx('#ffb3c4','<path d="M22 20c4 40 26 58 62 54l4 8C44 94 12 70 12 24z" fill="#ffd23e"/><path d="M12 16h10v10H12zM82 74h8v10h-8z" fill="#7a4a1d"/>')],
 plouf:['Baby Piscine',()=>!!S.lt.bpS,()=>face(1)],
 poubelle:['la poubelle',()=>!!S.lt.bpT,()=>bx('#39496b','<path d="M28 30h44l-4 56H32z" fill="#117a46"/><path d="M22 20h56v11H22z" fill="#0f6b3e"/><path d="M40 40v36M50 40v36M60 40v36" stroke="#0f6b3e" stroke-width="4"/>')],
 plaque:['ta plaque',()=>S.plq>=3,()=>bx('#322b42','<rect x="20" y="8" width="60" height="84" rx="5" fill="#ffd23e"/><rect x="28" y="16" width="44" height="68" fill="#fff3c4"/><path d="M42 36l22 14-22 14z" fill="#e6002d"/>')]};
const emoL=()=>Object.keys(EMO).filter(k=>EMO[k][1]());
/* ta tête revient plus souvent ; jamais deux fois la même à la suite */
function emoP(){const l=emoL().filter(k=>k!==R.emk),k=pick(Math.random()<.3?l.filter(k=>['rire','choc','bisou','pleure','star'].includes(k)):l);R.emk=k;return k}
const ZEM={coeur:()=>bx('#ffd0dc','<path d="M50 88C-10 48 24 4 50 30c26-26 60 18 0 58z" fill="#e2475b"/>'),cape:()=>face(14),crepe:()=>bx('#fff3c4','<ellipse cx="50" cy="56" rx="40" ry="26" fill="#d9a35a"/><ellipse cx="50" cy="50" rx="40" ry="26" fill="#f0c98a"/><path d="M30 44c10-8 30 8 40 0" stroke="#7a3a1d" stroke-width="7" fill="none" stroke-linecap="round"/>')};
const ZEN={coeur:'un cœur',cape:'Capitaine Zéro',crepe:'une crêpe'};
const emoB=(b,k,z)=>{b.dataset.k=k;b.className='don em';b.setAttribute('aria-label',z?ZEN[k]:EMO[k][0]);b.innerHTML=z?ZEM[k]():EMO[k][2]()};
/* le chat répond en emotes */
function chatEm(k,n=1){const h=$('chat');if(!h||!EMO[k])return;chatLine(pick(NM),'');const d=h.lastChild;for(let i=0;i<n;i++){const s=document.createElement('span');s.className='cem';s.innerHTML=EMO[k][2]();d.append(s)}}
/* ---------- Hype Time : une jauge à remplir, puis 9 secondes de folie ---------- */
const HYS=9e3,HYG=6,HYD=2.2,HYB=.12;
const hyOn=()=>R.live&&R.live.hy>now();
function hyAdd(){const l=R.live;if(!l||l.sp||hyOn())return;l.hg=Math.min(100,(l.hg||0)+HYG);if(l.hg<100)return;l.hg=0;l.hn=(l.hn||0)+1;l.hy=Math.min(l.e,now()+HYS);l.pool+=l.p0*HYB;chime();if(R.app==='ba'&&$('stage')){const t=document.createElement('div');t.className='train';t.innerHTML=trainS();$('stage').append(t);setTimeout(()=>t.remove(),3200);$('stage').classList.add('hyped');chatLine('Basement','HYPE TIME, NIVEAU '+l.hn+' !','#ffd23e')}}
function hyTick(dt){const l=R.live;if(!l||l.sp)return;if(l.hy&&!hyOn()){l.hy=0;$('stage')?.classList.remove('hyped')}if(!hyOn())l.hg=Math.max(0,(l.hg||0)-HYD*dt)}
const wag=(x,c,s)=>`<g transform="translate(${x} 0)"><rect x="4" y="14" width="66" height="44" rx="8" fill="${c}"/><circle cx="20" cy="62" r="9" fill="#17131f"/><circle cx="54" cy="62" r="9" fill="#17131f"/><path d="M-6 48h12" stroke="#17131f" stroke-width="5"/><svg x="19" y="18" width="36" height="36" viewBox="104 104 152 152">${s}</svg></g>`;
const trainS=()=>{const f=m=>person({h:HOOD[S.home],m});return`<svg viewBox="0 0 330 74" aria-hidden="true">${wag(4,'#ff4f9a',f('shock'))}${wag(80,'#2fa7c4',f('duck'))}${wag(156,'#7b4dff',f('smile'))}<g transform="translate(234 0)"><path d="M0 8h36v50H0z" fill="#ffb02e"/><path d="M36 26h42c12 0 14 32 14 32H36z" fill="#ffd23e"/><rect x="8" y="14" width="20" height="16" fill="#8fd0ef"/><path d="M58 26V10h14v16z" fill="#17131f"/><circle cx="18" cy="62" r="10" fill="#17131f"/><circle cx="54" cy="62" r="10" fill="#17131f"/><circle cx="78" cy="62" r="8" fill="#17131f"/><path d="M66 6c-8-10 10-12 2-22" stroke="#fff" stroke-width="5" fill="none"/></g></svg>`};
const CHY=['HYPE','HYPE HYPE HYPE','TCHOU TCHOU','LE TRAIN EST LÀ','MONTEZ TOUS','NIVEAU SUPÉRIEUR !!!','je touche tout','mon écran transpire','J’AI RENVERSÉ MON BOL','ON LÂCHE RIEN'];
