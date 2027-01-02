/* ========== MONTAGE : une seule file, sur SkipAd ==========
   S.mt contient toutes les vidéos en cours de montage ; les collabs (S.cols) et un tournage spécial (S.shoot) comptent aussi.
   Une personne s'occupe d'une vidéo : toi, plus un par monteur. On ne peut pas en lancer plus, et rien ne ralentit jamais. */
const MTMOI=1,MTEQ=GRP5;                                      /* vidéo à toi en même temps, vidéos lancées par les monteurs */
/* p.mo : un monteur s'en occupe · p.au : l'idée vient de la miniaturiste, pas de toi */
const mtMoi=()=>S.mt.filter(p=>!p.mo&&!p.au);                         /* celles que tu montes toi-même */
const mtLeurs=()=>S.mt.filter(p=>p.mo||p.au);
const mtLibre=()=>Math.min(MTEQ,mtNb())-mtLeurs().length-S.cols.filter(c=>c.mo).length;           /* monteurs qui n'ont rien à faire */
const colMoi=()=>S.cols.filter(c=>!c.mo);                              /* collabs dont aucun monteur ne s'occupe */
/* un monteur ne choisit jamais : il prend d'abord une vidéo que tu as choisie */
const mtAttend=()=>mtMoi().length||colMoi().length;       /* une vidéo ou une collab attend un monteur */
function mtPrend(){let n=mtLibre();if(n<=0)return;for(const p of[...colMoi(),...mtMoi()])if(n-->0)p.mo=1;else break}
/* une vidéo de quête (p.qv) prend une place et se coupe comme les autres ; elle rapporte au moins ce que rapporte une vidéo normale */
const qvOn=()=>S.mt.some(p=>p.qv&&p.qv.sp==null&&p.qv.pi==null)||S.shoot?.k==='q';
const qvG=()=>{const g=shootG(),v=vidGain(R.fmt,cur(),'humour');return{f:Math.max(g.f,v.f),c:Math.max(g.c,v.c)}};
/* la vidéo d'une soirée de marque (p.qv.sp : laquelle) */
const speG=t=>{const g=specG(t),v=vidGain(R.fmt,cur(),'humour');return{f:Math.max(g.f,v.f),c:Math.max(g.c,v.c)}};
const mtNb=()=>S.staff.monteur||0;
const mtMain=()=>1+mtNb();                   /* personnes qui montent, donc vidéos en même temps */
const mtN=()=>S.mt.length+S.cols.length+(S.shoot?1:0);
const mtPlein=()=>mtMoi().length+colMoi().length>=MTMOI&&mtLibre()<=0;
/* la vidéo affichée en grand : celle que tu as touchée, sinon la tienne, sinon la première */
const mtSel=()=>S.mt.find(p=>p.id===R.mv)||mtMoi()[0]||S.mt[0]||null;
function mtAdd(o){const i=o.i??R.fmt,p={id:(S.mtn=(S.mtn||0)+1),q:0,c:0,h:S.home,...o,i,r:FORM[i][1]*vT()};S.mt.push(p);if(!o.au){R.stab='';R.mv=p.id;mtPrend()}return p}
/* fait avancer tous les montages de `sec` secondes */
function mtTick(sec,loin){if(R.mtA&&!loin)return 0;let fini=0;for(const p of[...S.mt]){p.r-=sec;if(p.r<=0){finish(p,loin||p.au&&R.app!=='sa');fini=1}}for(const c of[...S.cols]){c.r-=sec;if(c.r<=0)colEnd(c,loin)}return fini}
/* ce qu'on regarde en grand : une vidéo, la collab ou le tournage spécial */
const colSel=()=>S.cols.find(c=>'c'+c.i===R.mv)||S.cols[0]||null;
const mtVu=()=>S.cols.some(c=>'c'+c.i===R.mv)?'col':R.mv==='shoot'&&S.shoot?'shoot':mtSel()?'mt':S.cols.length?'col':S.shoot?'shoot':'';

/* ---------- l'affichage ---------- */
function mtHaut(){const q=mtVu(),p=q==='mt'?mtSel():null,n=mtN(),c=colSel(),z=S.shoot;
 const autre=(o,w,t_,nom,x)=>`<div class="player"><div class="scene">${room(o.h??S.home,{mood:'shock',graine:nom,vb:FACE,...x})}</div><span class="tps" data-t="${t_}"></span><i class="fil"><i data-w="${w}"></i></i></div><div class="tit"><b>${esc(nom)}</b><p class="note">${w.startsWith('col')?'Ta vidéo à deux. Elle sort toute seule.':'Tournage en cours. Elle sort toute seule.'}</p></div>`;
 const grand=p?`<button class="player" data-a="cut" aria-label="Accélérer le montage"><div class="scene">${room(p.h??S.home,{mood:'shock',graine:p.t,vb:FACE,duo:p.d,prop:p.th,set:p.st})}</div><span class="stop" data-t="stop"></span><span class="moins" aria-hidden="true"></span><span class="tps" data-t="ptps"></span><i class="fil"><i data-w="prod"></i></i></button><div class="tit"><b>${esc(p.t)}</b><p class="note" data-t="prem"></p></div>`:q==='col'?autre(c,'col:'+c.i,'colr:'+c.i,c.t,{duo:c.i}):q==='shoot'?autre(z,'shoot','shoot',z.t||'Vidéo spéciale',{duo:z.k==='pa'?11:undefined,set:z.st}):'';
 const im=(g,o={})=>mini(o.h??S.home,{mood:'shock',graine:g,bare:1,vb:MINI,cat:0,...o,h:undefined});
 return grand+mtEq(q,p,im)}
/* tout ce qui se monte, au même endroit : la collab, le tournage spécial, puis tes vidéos et celles de l'équipe. Un rond en pointillé par place libre, un cadenas par monteur qu'on n'a pas encore */
function mtEq(q,p,im){const k=mtNb(),c=colSel(),z=S.shoot;
 const vide=Math.max(0,mtLibre())+Math.max(0,MTMOI-mtMoi().length-colMoi().length),ca=(img,w,t_,nom,a,on)=>`<${a?`button data-a="${a}"`:'div'} class="${on?'on':''}" aria-label="${esc(nom)}"><div class="th">${img}</div><i class="fil"><i data-w="${w}"></i></i><span data-t="${t_}"></span></${a?'button':'div'}>`;
 return`<div class="mtl mte"><h3>Vidéos en cours de montage</h3><div class="mtg">${S.cols.map(x=>ca(im(x.t,{h:x.h,duo:x.i}),'col:'+x.i,'colr:'+x.i,x.t,'mtsel:c'+x.i,q==='col'&&x===c)).join('')}${z?ca(im('sp',{h:z.h,duo:z.k==='pa'?11:undefined,set:z.st}),'shoot','shoot',z.t||'Vidéo spéciale','mtsel:shoot',q==='shoot'):''}${S.mt.map(x=>ca(im(x.t,{h:x.h,duo:x.d,prop:x.th,set:x.st}),'mtw:'+x.id,'mtr:'+x.id,x.t,'mtsel:'+x.id,x===p)).join('')}${`<button class="libre" data-a="mtplus" aria-label="Ajouter une vidéo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>`.repeat(vide)}${`<button class="libre ferm" data-a="mtferm" aria-label="Place fermée : il faut un monteur de plus">${CADN}</button>`.repeat(Math.max(0,MTEQ-k))}</div>${vide>0?'<p class="note">Choisis une idée pour remplir une place.</p>':''}</div>`}
/* chaque coupe : un petit « −0,3 s » monte au-dessus du temps, toujours dans la même colonne */
function mtMoins(){const e=view.querySelector('.player .moins');if(!e)return;if(e.childElementCount>7)e.firstChild.remove();const b=document.createElement('b');b.textContent='−'+fmt(.3,1)+' s';e.append(b);setTimeout(()=>b.remove(),800)}
const mtFin=()=>{const p=mtSel();return!!p&&(p.c||0)>=FORM[p.i][1]*.4&&!(canOn()&&(R.tbN||0)<TBQ)};
