/* ========== MONTAGE : une seule file, sur SkipAd ==========
   S.mt contient toutes les vidéos en cours de montage ; une collab (S.collab) et un tournage spécial (S.shoot) comptent aussi.
   Une personne s'occupe d'une vidéo : toi, plus un par monteur. S'il y a plus de vidéos que de personnes, tout ralentit. */
const MTMOI=3,MTEQ=MAXE.monteur;                                      /* vidéos à toi en même temps, vidéos lancées par les monteurs */
const mtMoi=()=>S.mt.filter(p=>!p.au);
const mtNb=()=>S.staff.monteur||0;
const mtMain=()=>1+mtNb();                   /* personnes qui montent. En pause, les monteurs ne lancent plus rien mais montent encore */
const mtN=()=>S.mt.length+(S.collab?1:0)+(S.shoot?1:0);
const mtV=()=>Math.min(1,mtMain()/Math.max(1,mtN()));      /* vitesse de chaque montage */
const mtPlein=()=>mtMoi().length>=MTMOI;
/* la vidéo affichée en grand : celle que tu as touchée, sinon la tienne, sinon la première */
const mtSel=()=>S.mt.find(p=>p.id===R.mv)||mtMoi()[0]||S.mt[0]||null;
function mtAdd(o){const i=o.i??R.fmt,p={id:(S.mtn=(S.mtn||0)+1),q:S.chA,c:0,...o,i,r:FORM[i][1]*vT()};S.mt.push(p);if(!o.au)R.mv=p.id;return p}
/* fait avancer tous les montages de `sec` secondes */
function mtTick(sec,loin){const v=mtV();let fini=0;for(const p of[...S.mt]){p.r-=sec*v;if(p.r<=0){finish(p,loin||p.au&&R.app!=='sa');fini=1}}if(S.collab){S.collab.r-=sec*v;if(S.collab.r<=0)colEnd(loin)}return fini}
/* temps réel restant, en comptant le ralentissement */
const mtR=r=>r/mtV();

/* ---------- l'affichage ---------- */
const mtQui=p=>S.ch.length>1?chName(S.ch[p.q]||S.ch[0]):'Par toi';
function mtHaut(){const p=mtSel(),n=mtN(),c=S.collab,z=S.shoot,v=mtV();if(!n&&!mtNb())return'';
 const grand=p?`<button class="player" data-a="cut" aria-label="Accélérer le montage"><div class="scene">${room(S.home,{mood:'shock',graine:p.t,vb:FACE,duo:p.d,prop:p.th,set:p.st})}</div><span class="tps" data-t="ptps"></span><i class="fil"><i data-w="prod"></i></i></button><div class="tit"><b>${esc(p.t)}</b><p class="note" data-t="prem"></p></div>`:'';
 const li=(img,t,q,tt,ww,a)=>`<${a?`button data-a="${a}"`:'div'} class="mtr"><div class="th">${img}</div><div><b>${esc(t)}</b><span class="note">${q} · <span data-t="${tt}"></span></span><i class="fil"><i data-w="${ww}"></i></i></div></${a?'button':'div'}>`;
 const im=(g,o={})=>mini(S.home,{mood:'shock',graine:g,bare:1,vb:MINI,cat:0,...o});
 const l=[...mtMoi().filter(x=>x!==p).map(x=>li(im(x.t,{duo:x.d,prop:x.th,set:x.st}),x.t,mtQui(x),'mtr:'+x.id,'mtw:'+x.id,'mtsel:'+x.id)),
  ...(c?[li(im(c.t,{duo:c.i}),c.t,'Avec '+CR[c.i].n,'colr','col')]:[]),
  ...(z?[li(im('sp',{duo:z.k==='pa'?11:undefined,set:z.st}),z.k==='q'?z.t:z.k==='pa'?'Tournage chez Presse-Agrume':'La soirée '+SPN[z.k][0],'Vidéo spéciale','shoot','shoot')]:[])];
 return grand+(v<1?`<div class="mtl"><div class="mtv"><p><b>${n} vidéos, ${mtMain()} personne${mtMain()>1?'s':''} pour les monter</b>Tout prend ${fmt(1/v,1)} fois plus de temps.</p>${!plein('monteur')&&S.peak>=SK.monteur[6]?'<button class="btn" data-a="aide">Recruter</button>':''}</div></div>`:'')
  +(l.length?`<div class="mtl"><h3>${p&&!p.au?'Tes autres vidéos':'Tes vidéos'}</h3>${l.join('')}</div>`:'')+mtEq(p,im)}
/* tes monteurs : une case par personne, avec la vidéo qu'elle monte */
function mtEq(p,im){const k=mtNb(),z=S.nomo.monteur;if(!k)return'';const a=S.mt.filter(x=>x.au).slice(0,k),vide=k-a.length;
 return`<div class="mtl mte"><header><h3>${k>1?`Tes ${k} monteurs`:'Ton monteur'}</h3><button data-a="nomo:monteur">${z?'Reprendre':'Pause'}</button></header><div class="mtg">${a.map(x=>`<button data-a="mtsel:${x.id}" class="${x===p?'on':''}" aria-label="${esc(x.t)}"><div class="th">${im(x.t)}</div><i class="fil"><i data-w="mtw:${x.id}"></i></i><span data-t="mtr:${x.id}"></span></button>`).join('')}${`<div class="libre"><div class="th">${visage('monteur')}</div><span>${z?'En pause':'Libre'}</span></div>`.repeat(vide)}</div>${z?`<p class="note">${a.length?'Ils finissent leurs vidéos, puis ils t’aident sur les tiennes.':'Ils ne lancent plus de vidéos, mais ils t’aident sur les tiennes.'}</p>`:''}</div>`}
