/* ---------- rendu ---------- */
/* couleur tout en bas de l'écran ouvert, reprise par la page derrière le jeu */
function fondBas(){const e=view.querySelector('.tray')||view.querySelector('.screen');if(!e)return;const c=getComputedStyle(e),l=(c.backgroundImage||'').match(/rgba?\([^)]*\)/g),b=c.backgroundColor;const f=l?l[l.length-1]:b&&!/, 0\)$|transparent/.test(b)?b:view.querySelector('.wall')?fondE()[4]:'#17181b';document.documentElement.style.setProperty('--fond',f);
 const n=/rgb/.test(f)?f.match(/[\d.]+/g).slice(0,3).map(Number):[0,0,0];phone.style.setProperty('--trait',n[0]*.3+n[1]*.59+n[2]*.11>150?'#17181b':'#fff')}
/* onglets : l'ancien contenu sort d'un côté, le nouveau entre de l'autre, dans le sens où l'on va */
const ongl=()=>{const l=view.querySelector('.tabs');return l?[...l.children].findIndex(b=>b.classList.contains('on')):-1};
function glisse(old,y,sens){const l=view.querySelector('.screen>.list,.screen>.scr');if(!old||!l)return;
 old.querySelectorAll('[id],[data-t],[data-w],[data-a]').forEach(e=>{e.removeAttribute('id');for(const k of['t','w','a'])delete e.dataset[k]});
 old.style.cssText=`position:absolute;left:0;right:0;top:${l.offsetTop}px;height:${l.offsetHeight}px;margin:0;pointer-events:none`;old.setAttribute('aria-hidden','true');old.className=(old.classList.contains('scr')?'scr':'list')+' sort '+(sens>0?'vg':'vd');
 l.after(old);old.scrollTop=y;l.classList.add(sens>0?'ed':'eg');setTimeout(()=>{old.remove();l.classList.remove('ed','eg')},300)}
function show(a,anim){const tab0=anim&&R.app===a?ongl():-1,old=tab0>=0?view.querySelector('.screen>.list:not(.sort),.screen>.scr:not(.sort)'):null,oy=old?.scrollTop||0;R.app=a;hudMaj();if(a==='gh'&&$('notifs').firstChild?.dataset?.a?.startsWith('fil:'))hideN();document.documentElement.dataset.ecran=a;const v=V[a];phone.style.cssText=`--bar:${v.bar};${v.s||''}`;const y=anim?0:view.querySelector('.scr,.list')?.scrollTop||0;view.innerHTML=v.h();const tab1=tab0>=0?ongl():-1;if(tab1>=0){if(tab1!==tab0)glisse(old,oy,tab1-tab0)}else if(anim)view.querySelector('.screen')?.classList.add('in');else{const l=view.querySelector('.scr,.list');if(l)l.scrollTop=y}
 $('homebar').hidden=a==='lock'||a==='setup'||a==='perso'||a==='oeuf';$('crack').hidden=S.gear.phone>0;calques();if(a==='gf')tetesPrep();if(a==='en')sfRolls();{const c=view.querySelector('.conv');if(c)c.scrollTop=c.scrollHeight}
 {if(TIP[a]&&!S.gd&&!S.seen['t'+a]&&!(a==='gh'&&R.thread)){const h=view.querySelector('.head'),w=h.parentElement.classList.contains('screen')?h:h.parentElement;w.insertAdjacentHTML('afterend',`<button class="tip" data-a="tip:${a}"><span>${TIP[a]}</span><b>OK</b></button>`)}}
 fondBas();paint()}
/* n'écrit dans la page que ce qui a changé : sans ça, le téléphone recalcule l'écran pour rien */
const larg=(e,v)=>{if(e._l!==v){e._l=v;e.style.width=v+'%'}},attr=(e,k,v)=>{if(e.getAttribute(k)!==v)e.setAttribute(k,v)};
const mk=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
function txt(e,s){if(e.textContent!==s)e.textContent=s}
function paint(){vaLive();hudMaj();
 if(R.app==='hu'){const c=$('cons'),x=conseil(),K=consK(x);if(c&&c.dataset.k!==K){c.dataset.k=K;c.innerHTML=consH(x)}}
 for(const e of phone.querySelectorAll('[data-t]')){const[k,...a]=e.dataset.t.split(':');txt(e,T[k](...a))}
 for(const e of phone.querySelectorAll('[data-w]'))larg(e,Math.max(0,Math.min(100,(([k,...a])=>W[k](...a))(e.dataset.w.split(':')))));
 for(const e of phone.querySelectorAll('[data-can]')){const[k,a]=e.dataset.can.split(':');attr(e,'aria-disabled',String(!CAN[k](a)))}
 sfRolls();if(R.app==='ho')pvAnneaux();
 if(R.app==='home'){const n={gh:ghN(),ra:S.crisis?1:0,ho:Object.keys(GEAR).filter(k=>S.gear[k]<5&&(!GEAR[k].p||open_(GEAR[k].p))&&(k!=='kit'||on('col'))&&gVend(k)&&CAN.gear(k)).length,hu:STAFF.some(s=>S.peak>=s[6]&&(!gdDeb()||s[0]==='cousin')&&staffN()<HOME[S.home][3]&&S.cash>=price(s[0])&&!(UNI[s[0]]&&S.staff[s[0]])&&!pasLa(s[0])&&!(s[0]==='casting'&&S.staff.casting>=3)||on('form')&&CAN.train(s[0]))?1:0,ev:S.home<5&&CAN.home(S.home+1)?1:0,pj:criEn()||pjA()==='pj'&&pjAct()?1:0,en:open_('en')&&S.film>=FILM()?1:0,ba:open_('ba')&&S.liveCd<=now()&&!R.live||pjEsp()&&pjAct()?1:0,sa:open_('sa')&&!S.mt.length?1:0};
  {for(const k in MON)if(monOk(k))n[k]=1;const o=[S.q&&qs()?qApp():'',...Object.keys(MON).filter(monOk),'pj',vieOk()?'sa':'','ho','ev','hu','sa','ba','en'].filter((k,i,l)=>k&&n[k]&&k!=='gh'&&k!=='ra'&&l.indexOf(k)===i);for(const k of o.slice(3))n[k]=0}
  for(const e of view.querySelectorAll('[data-b]')){const k=e.dataset.b,red=k==='gh'||k==='ra';txt(e,red&&n[k]?(k==='ra'?'!':String(n[k])):'');e.classList.toggle('dotb',!red&&!!n[k])}
  for(const e of view.querySelectorAll('[data-dl]'))e.style.cssText=dlS(dlP(e.dataset.dl));
  const B=busy(),K=B.map(x=>x[0]+x[1]).join(),be=$('busy');if(be.dataset.k!==K){be.dataset.k=K;be.innerHTML=B.map(x=>`<button data-a="to:${x[0]}"><b>${x[1]}</b><span data-t="${x[2]}"></span>${x[3]?`<i data-w="${x[3]}"></i>`:''}</button>`).join('')}}
 if(R.app==='gf'){/* la pastille devient verte quand des abonnés arrivent */{const f=Math.floor(S.f.gf),e=view.querySelector('.gf .abo');if(e&&f>(R.fv??f)){R.fvt=now()+700}R.fv=f;e?.classList.toggle('up',(R.fvt||0)>now())}phone.classList.toggle('jg',!gApp()||R.buzz>now());gVite();const t=tbPh();$('gf').classList.toggle('buzz',t>=0?t>0:R.buzz>now()||R.vir>now());$('gf').classList.toggle('viral',t>=0?t===2:R.vir>now())}}
/* les chiffres qui s'envolent : les mêmes éléments resservent. Un chiffre déjà parti est invisible : on le range en même temps
   que le suivant arrive, pour ne pas réveiller l'écran deux fois par appui */
const FLR=[];let flT=0;
const flRange=(f,n)=>{for(const b of[...f.children])if(n-b._n>=850){b.remove();if(FLR.length<25)FLR.push(b)}};
function float(x,y,s,c='#fff'){const f=$('fx');if(!f)return;const n=performance.now();flRange(f,n);if(f.childElementCount>24)return;const b=FLR.pop()||document.createElement('b');b.textContent=s;b.style.cssText=`left:${x}px;top:${y}px;color:${c}`;b._n=n;f.append(b);clearTimeout(flT);flT=setTimeout(()=>flRange(f,1/0),900)}
/* Goldfish : les abonnés gagnés montent en une seule colonne, en petit, au-dessus de leur compteur : le + tombe pile sur son premier chiffre.
   Deux gains à moins de 170 ms s'additionnent : les chiffres gardent leur écart et ne se touchent jamais */
const FLG={t:0,v:0,m:0,b:null};
function flGf(v,c='#fff'){const e=view.querySelector('.gf .abo [data-t]');if(!e)return;const n=performance.now(),F=FLG;
 if(F.b?.isConnected&&n-F.t<170){F.v+=v;F.b.textContent='+'+fmt(F.v,1);if(v>F.m){F.m=v;F.b.style.color=c}return}
 const r=phone.getBoundingClientRect(),q=e.getBoundingClientRect();F.t=n;F.v=F.m=v;float(q.left-r.left-phone.clientLeft,q.top-r.top-phone.clientTop-11,'+'+fmt(v,1),c);F.b=$('fx')?.lastElementChild}
/* le petit rebond du perso, sans forcer le téléphone à tout remesurer */
const calme=matchMedia('(prefers-reduced-motion:reduce)');
function hop(s){const m=s?.querySelector('.cqm')||s?.querySelector('.me');if(!m||calme.matches)return;m._h?.cancel();m._h=m.animate([{transform:'none',easing:'ease'},{transform:'scale(1.05,.95)',easing:'ease'},{transform:'none'}],180)}
/* tant que Vanity n'est pas installée, ses nouvelles arrivent au nom de Goldfish */
function notify(k,a,b,go=k){if(S.gd&&!on('va')){if(k==='va')k='gf';if(go==='va')go='home'}R.q.push([k,a,b,go]);if(R.q.length>3)R.q=R.q.slice(-3);if(!R.showing)nextN()}
function nextN(){clearTimeout(R.nt);const n=R.q.shift();if(!n||R.app==='lock'||R.app==='setup'||R.app==='perso'||R.app==='oeuf'){R.showing=0;if(n)R.q=[];return}R.showing=1;const e=document.createElement('button');e.className='ntf';e.dataset.a=n[3].includes(':')?n[3]:'open:'+n[3];e.innerHTML=`${n[0][0]==='@'?visage(n[0].slice(1),1):ART.SIGNE[n[0]]?moi(n[0]):icon(n[0])}<span><b>${esc(n[1])}</b><p>${esc(n[2])}</p></span>`;$('notifs').replaceChildren(e);beep(880,.12,'sine');R.nt=setTimeout(hideN,n[0][0]==='@'?7000:R.q.length?1900:3200)}
function hideN(){clearTimeout(R.nt);const e=$('notifs').firstChild;if(!e)return nextN();e.classList.add('bye');setTimeout(()=>{if(e.isConnected)e.remove();nextN()},240)}
$('notifs').addEventListener('pointerdown',e=>{R.ny=e.clientY});$('notifs').addEventListener('pointermove',e=>{if(R.ny!=null&&R.ny-e.clientY>14){R.ny=null;hideN()}});addEventListener('pointerup',()=>{R.ny=null});
function sheet(h,keep){const o=keep&&$('modal').querySelector('.sheet');if(o){const y=o.scrollTop;o.classList.add('keep');o.innerHTML=h;o.scrollTop=y;return}$('modal').innerHTML=`<div class="shade" data-a="shade"><div class="sheet" role="dialog" aria-modal="true">${h}</div></div>`;$('modal').querySelector('button,textarea')?.focus({preventScroll:true})}
const closeS=()=>$('modal').innerHTML='';
const no=m=>{R.koT=R.kN;beep(150,.12,'square',.03);if(m)notify('se','Doucement',m,R.app)};

