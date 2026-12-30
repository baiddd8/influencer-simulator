/* ========== MONTAGE : une seule file, sur SkipAd ==========
   S.mt contient toutes les vidéos en cours de montage ; une collab (S.collab) et un tournage spécial (S.shoot) comptent aussi.
   Une personne s'occupe d'une vidéo : toi, plus un par monteur. S'il y a plus de vidéos que de personnes, tout ralentit. */
const MTMOI=3,MTEQ=MAXE.monteur;                                      /* vidéos à toi en même temps, vidéos lancées par les monteurs */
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
function mtAdd(o){const i=o.i??R.fmt,p={id:(S.mtn=(S.mtn||0)+1),q:0,c:0,h:S.home,...o,i,r:FORM[i][1]*vT()};S.mt.push(p);if(!o.au){R.mv=p.id;mtPrend()}return p}
/* fait avancer tous les montages de `sec` secondes */
function mtTick(sec,loin){const v=mtV()*canX(5);let fini=0;for(const p of[...S.mt]){p.r-=sec*v;if(p.r<=0){finish(p,loin||p.au&&R.app!=='sa');fini=1}}if(S.collab){S.collab.r-=sec*v;if(S.collab.r<=0)colEnd(loin)}return fini}
/* sous canette : un appui fait avancer toutes les vidéos en même temps, et la collab. Une vidéo part en une centaine d'appuis au plus */
const MTTAP=110;
function mtTurbo(ev){const n0=S.mt.length;for(const p of[...S.mt]){p.r-=FORM[p.i][1]*vT()/MTTAP;if(p.r<=0)finish(p,1)}if(S.collab){S.collab.r-=COLT/MTTAP;if(S.collab.r<=0)colEnd(1)}
 beep(600+Math.random()*250,.03);const r=phone.getBoundingClientRect(),z=view.querySelector('.player .scene');float((ev?.clientX||200)-r.left+rnd(-20,20),(ev?.clientY||200)-r.top,'Turbo !','#ffd23e');if(z)hop(z);
 if(S.mt.length<n0){chime();if(!R.auto)R.fin=now()+450;if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}else paint()}
/* temps réel restant, en comptant le ralentissement */
const mtR=r=>r/mtV()/canX(5);

/* ---------- l'affichage ---------- */
const mtQui=()=>'Par toi';
function mtHaut(){const p=mtSel(),n=mtN(),c=S.collab,z=S.shoot,v=mtV(),eq=mtLeurs().slice(0,Math.max(0,mtNb()-(c?.mo?1:0)));if(!n&&!mtNb())return'';
 const grand=p?`<button class="player" data-a="cut" aria-label="Accélérer le montage"><div class="scene">${room(p.h??S.home,{mood:'shock',graine:p.t,vb:FACE,duo:p.d,prop:p.th,set:p.st})}</div><span class="tps" data-t="ptps"></span><i class="fil"><i data-w="prod"></i></i></button><div class="tit"><b>${esc(p.t)}</b><p class="note" data-t="prem"></p></div>`:'';
 const li=(img,t,q,tt,ww,a)=>`<${a?`button data-a="${a}"`:'div'} class="mtr"><div class="th">${img}</div><div><b>${esc(t)}</b><span class="note">${q} · <span data-t="${tt}"></span></span><i class="fil"><i data-w="${ww}"></i></i></div></${a?'button':'div'}>`;
 const im=(g,o={})=>mini(o.h??S.home,{mood:'shock',graine:g,bare:1,vb:MINI,cat:0,...o,h:undefined});
 const l=[...S.mt.filter(x=>x!==p&&!eq.includes(x)).map(x=>li(im(x.t,{h:x.h,duo:x.d,prop:x.th,set:x.st}),x.t,mtQui(x),'mtr:'+x.id,'mtw:'+x.id,'mtsel:'+x.id)),
  ...(c&&!c.mo?[li(im(c.t,{h:c.h,duo:c.i}),c.t,'Avec '+CR[c.i].n,'colr','col')]:[]),
  ...(z?[li(im('sp',{h:z.h,duo:z.k==='pa'?11:undefined,set:z.st}),z.k==='q'?z.t:z.k==='pa'?'Tournage chez Presse-Agrume':'La soirée '+SPN[z.k][0],'Vidéo spéciale','shoot','shoot')]:[])];
 return grand+(v<1?`<div class="mtl"><div class="mtv"><p><b>${n} vidéos, ${mtMain()} personne${mtMain()>1?'s':''} pour les monter</b>Tout prend ${fmt(1/v,1)} fois plus de temps.</p>${!plein('monteur')&&S.peak>=SK.monteur[6]?'<button class="btn" data-a="aide">Recruter</button>':''}</div></div>`:'')
  +(l.length?`<div class="mtl"><h3>${p&&!eq.includes(p)?'Tes autres vidéos':'Tes vidéos'}</h3>${l.join('')}</div>`:'')+mtEq(p,im,eq)}
/* tes monteurs : une case par personne, avec la vidéo qu'elle monte */
function mtEq(p,im,a){const k=mtNb();if(!k)return'';const c=S.collab?.mo?S.collab:null,vide=Math.max(0,k-a.length-(c?1:0));
 return`<div class="mtl mte"><h3>${k>1?`Tes ${k} monteurs`:'Ton monteur'}</h3><div class="mtg">${c?`<div><div class="th">${im(c.t,{h:c.h,duo:c.i})}</div><i class="fil"><i data-w="col"></i></i><span data-t="colr"></span></div>`:''}${a.map(x=>`<button data-a="mtsel:${x.id}" class="${x===p?'on':''}" aria-label="${esc(x.t)}"><div class="th">${im(x.t,{h:x.h})}</div><i class="fil"><i data-w="mtw:${x.id}"></i></i><span data-t="mtr:${x.id}"></span></button>`).join('')}${`<div class="libre"><div class="th">${visage('monteur')}</div><span>Libre</span></div>`.repeat(vide)}</div>${vide>0?`<p class="note">${S.staff.mini?'Choisis une idée : un monteur libre la prend avant celles de ta miniaturiste.':'Choisis une idée : un monteur libre la prend tout de suite.'}</p>`:''}</div>`}
