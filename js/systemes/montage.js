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
function mtTick(sec,loin){if(R.mtA&&!loin)return 0;const v=mtV()*canX(5);let fini=0;for(const p of[...S.mt]){p.r-=sec*v;if(p.r<=0){finish(p,loin||p.au&&R.app!=='sa');fini=1}}if(S.collab){S.collab.r-=sec*v;if(S.collab.r<=0)colEnd(loin)}return fini}
/* les petits agents : un seul appui, et une copie part sur chaque vidéo en attente. Toutes les barres filent ensemble, et tout est fini en même temps.
   tete : le visage des agents (toi avec la canette, Glaude avec Glaude) · fini(p) : ce qu'on fait de chaque vidéo terminée */
const MTAG=2100;
function mtAgents(tete,fini){return new Promise(ok=>{const se=mtSel(),J=S.mt.map(p=>({p,r:p.r,w:p===se?'prod':'mtw:'+p.id}));if(S.collab)J.push({p:S.collab,r:S.collab.r,w:'col',c:1});if(!J.length||R.mtA)return ok(0);R.mtA=1;
 const P=phone.getBoundingClientRect(),z=P.width/phone.offsetWidth||1,pos=e=>{const r=e.getBoundingClientRect();return[(r.left-P.left+r.width/2)/z,(r.top-P.top+r.height/2)/z]},pl=view.querySelector('.player'),o=pl?pos(pl):[phone.clientWidth/2,phone.clientHeight/2],b=document.createElement('div');b.className='agts';
 J.forEach((x,i)=>{const e=view.querySelector(`[data-w="${x.w}"]`),t=e?.closest('.player')||e?.closest('.mtr,.mtg>*')?.querySelector('.th');if(!t)return;const[a,c]=pos(t),d=document.createElement('i');d.innerHTML=tete;d.style.left=a+'px';d.style.top=c+'px';b.append(d);
  if(calme.matches)return;d.animate([{transform:`translate(${o[0]-a}px,${o[1]-c}px) scale(.2)`},{transform:'none'}],{duration:380,delay:i*40,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'});d.firstElementChild.animate([{transform:'none'},{transform:'translateY(7px) scale(1.06,.9)'},{transform:'none'}],{duration:190,delay:420+i*37,iterations:Infinity})});
 phone.append(b);chime();const t0=performance.now(),D=R.fast?200:MTAG;let n=0;
 const pas=()=>{const k=Math.min(1,Math.max(0,(performance.now()-t0-(R.fast?0:350))/D));for(const x of J)x.p.r=Math.max(.01,x.r*(1-k));if(++n%2)beep(520+k*500,.025);paint();if(k<1)return setTimeout(pas,70);
  R.mtA=0;b.remove();for(const x of J){if(x.c){if(S.collab===x.p)colEnd(1)}else if(S.mt.includes(x.p)){fini?.(x.p);finish(x.p,1)}}save();ok(J.length)};pas()})}
/* avec la canette, c'est toi qui les envoies */
async function mtTurbo(){if(R.mtA)return;const f0=fans(),n=await mtAgents(moi(6));if(!n)return;chime();if(!R.auto)R.fin=now()+450;notify('sa',n>1?n+' vidéos finies d’un coup':'Vidéo finie d’un coup','+'+fmt(Math.max(0,fans()-f0))+' abonnés');if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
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
