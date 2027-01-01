/* ========== MONTAGE : une seule file, sur SkipAd ==========
   S.mt contient toutes les vidéos en cours de montage ; une collab (S.collab) et un tournage spécial (S.shoot) comptent aussi.
   Une personne s'occupe d'une vidéo : toi, plus un par monteur. S'il y a plus de vidéos que de personnes, tout ralentit. */
const MTMOI=3,MTEQ=GRP5;                                      /* vidéos à toi en même temps, vidéos lancées par les monteurs */
/* p.mo : un monteur s'en occupe · p.au : l'idée vient de la miniaturiste, pas de toi */
const mtMoi=()=>S.mt.filter(p=>!p.mo&&!p.au);                         /* celles que tu montes toi-même */
const mtLeurs=()=>S.mt.filter(p=>p.mo||p.au);
const mtLibre=()=>Math.min(MTEQ,mtNb())-mtLeurs().length-(S.collab?.mo?1:0);           /* monteurs qui n'ont rien à faire */
/* un monteur ne choisit jamais : il prend d'abord une vidéo que tu as choisie */
const mtAttend=()=>mtMoi().length||S.collab&&!S.collab.mo;       /* une vidéo ou une collab attend un monteur */
function mtPrend(){let n=mtLibre();if(n<=0)return;if(S.collab&&!S.collab.mo){S.collab.mo=1;n--}for(const p of mtMoi())if(n-->0)p.mo=1;else break}
const mtNb=()=>S.staff.monteur||0;
const mtMain=()=>1+mtNb();                   /* personnes qui montent */
const mtN=()=>S.mt.length+(S.collab?1:0)+(S.shoot?1:0);
const mtV=()=>Math.min(1,mtMain()/Math.max(1,mtN()));      /* vitesse de chaque montage */
const mtPlein=()=>mtMoi().length>=MTMOI&&mtLibre()<=0;
/* la vidéo affichée en grand : celle que tu as touchée, sinon la tienne, sinon la première */
const mtSel=()=>S.mt.find(p=>p.id===R.mv)||mtMoi()[0]||S.mt[0]||null;
function mtAdd(o){const i=o.i??R.fmt,p={id:(S.mtn=(S.mtn||0)+1),q:0,c:0,h:S.home,...o,i,r:FORM[i][1]*vT()};S.mt.push(p);if(!o.au){R.stab='';R.mv=p.id;mtPrend()}return p}
/* fait avancer tous les montages de `sec` secondes */
function mtTick(sec,loin){if(R.mtA&&!loin)return 0;const v=mtV();let fini=0;for(const p of[...S.mt]){p.r-=sec*v;if(p.r<=0){finish(p,loin||p.au&&R.app!=='sa');fini=1}}if(S.collab){S.collab.r-=sec*v;if(S.collab.r<=0)colEnd(loin)}return fini}
/* temps réel restant, en comptant le ralentissement */
const mtR=r=>r/mtV();

/* ---------- l'affichage ---------- */
function mtHaut(){const p=mtSel(),n=mtN(),v=mtV();if(!n&&!mtNb())return'';
 const grand=p?`<button class="player" data-a="cut" aria-label="Accélérer le montage"><div class="scene">${room(p.h??S.home,{mood:'shock',graine:p.t,vb:FACE,duo:p.d,prop:p.th,set:p.st})}</div><span class="stop" data-t="stop"></span><span class="moins" aria-hidden="true"></span><span class="tps" data-t="ptps"></span><i class="fil"><i data-w="prod"></i></i></button><div class="tit"><b>${esc(p.t)}</b><p class="note" data-t="prem"></p></div>`:'';
 const im=(g,o={})=>mini(o.h??S.home,{mood:'shock',graine:g,bare:1,vb:MINI,cat:0,...o,h:undefined});
 return grand+(v<1?`<div class="mtl"><div class="mtv"><p><b>${n} vidéos, ${mtMain()} personne${mtMain()>1?'s':''} pour les monter</b>Tout prend ${fmt(1/v,1)} fois plus de temps.</p>${!plein('monteur')&&S.peak>=SK.monteur[6]?'<button class="btn" data-a="aide">Recruter</button>':''}</div></div>`:'')
  +mtEq(p,im)}
/* tout ce qui se monte, au même endroit : la collab, le tournage spécial, puis tes vidéos et celles de l'équipe. Un rond en pointillé par monteur libre */
function mtEq(p,im){const k=mtNb(),c=S.collab,z=S.shoot,n=mtN();if(!k&&n<2&&!c&&!z)return'';
 const vide=Math.max(0,mtLibre()),ca=(img,w,t_,nom,a,on)=>`<${a?`button data-a="${a}"`:'div'} class="${on?'on':''}" aria-label="${esc(nom)}"><div class="th">${img}</div><i class="fil"><i data-w="${w}"></i></i><span data-t="${t_}"></span></${a?'button':'div'}>`;
 return`<div class="mtl mte"><h3>Vidéos en cours de montage</h3><div class="mtg">${c?ca(im(c.t,{h:c.h,duo:c.i}),'col','colr',c.t):''}${z?ca(im('sp',{h:z.h,duo:z.k==='pa'?11:undefined,set:z.st}),'shoot','shoot',z.t||'Vidéo spéciale'):''}${S.mt.map(x=>ca(im(x.t,{h:x.h,duo:x.d,prop:x.th,set:x.st}),'mtw:'+x.id,'mtr:'+x.id,x.t,'mtsel:'+x.id,x===p)).join('')}${`<button class="libre" data-a="mtplus" aria-label="Ajouter une vidéo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>`.repeat(vide)}</div>${vide>0?`<p class="note">${S.staff.mini?'Choisis une idée : un monteur libre la prend avant celles de ta miniaturiste.':'Choisis une idée : un monteur libre la prend tout de suite.'}</p>`:''}</div>`}
/* chaque coupe : un petit « −0,3 s » monte au-dessus du temps, toujours dans la même colonne */
function mtMoins(){const e=view.querySelector('.player .moins');if(!e)return;if(e.childElementCount>7)e.firstChild.remove();const b=document.createElement('b');b.textContent='−'+fmt(.3,1)+' s';e.append(b);setTimeout(()=>b.remove(),800)}
const mtFin=()=>{const p=mtSel();return!!p&&(p.c||0)>=FORM[p.i][1]*.4&&!(canOn()&&(R.tbN||0)<TBQ)};
