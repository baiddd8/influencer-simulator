/* ---------- boucle ---------- */
function trend(){const o=PK.filter(open_);S.trend={p:pick(o.length>1?o.filter(p=>p!==S.trend.p):o),e:now()+15e4}}
function trEnd(q){const k=S.trn.k;S.trn=null;if(!S.staff[k])return;S.tr[k]=(S.tr[k]||0)+1;const p=PERK[k].find(x=>x[0]===S.tr[k]);if(q)return;chime();notify('hu',who(k)+' : niveau '+S.tr[k],p?'Bonus débloqué : '+p[1]:'Plus efficace. Prochaine formation ?');if(R.app==='hu'){show('hu');if($('modal').querySelector('.big-e'))empSheet(k,1)}}
function away(sec){S.lastPic=now();S.conN=Math.max(S.conN||0,now()+9e4);
 /* les vidéos en ligne ont continué de rapporter */
 for(const x of S.tail){const d=Math.max(0,(Math.min(now(),x.e)-(now()-sec*1e3))/1e3);S.tf=(S.tf||0)+x.f*d;S.tc=(S.tc||0)+x.c*d}
 const f0=fans(),c0=S.cash;let v=0;S.buffs=[];if(S.crisis)silence(1);drift(Math.min(300,sec/20|0));ranks(1);
 const d=idle(sec);d.sa+=S.tc||0;
 gain('sa',S.tf||0);earn(S.tc||0,'');delete S.tf;delete S.tc;
 if(S.trn){S.trn.r-=sec;if(S.trn.r<=0)trEnd(1)}
 if(mtTick(sec,1))v=1;
 return{s:sec,f:fans()-f0,c:Math.max(0,S.cash-c0),v,d}}
const absT=o=>{const l=PK.filter(p=>o.d?.[p]>=1).sort((a,b)=>o.d[b]-o.d[a]).map(p=>P[p].n+' '+eur(o.d[p]));return(l.join(', ')||'Presque rien. Surprenant.')+(mon('ba')?'. Pas de live, donc rien sur Basement.':'')};
let last=now(),saveT=0,donT=0,chatT=0;
function tick(){const n=now();let dt=(n-last)/1000;last=n;musTick();if(dt<=0||!S.name)return paint();
 if(dt>90){if(R.live)endLive();const o=away(dt);notify('va','Pendant ton absence',`+${fmt(o.f)} abonnés, +${eur(o.c)}`)}else step(dt)
 /* en restant appuyé, la jauge ne redescend plus et le bonus ×2 dure deux fois plus longtemps */
 if(R.hold==='tap'){if(R.buzz>n)R.buzz+=dt*500}else if(!auHeat(dt,n))R.heat=Math.max(0,R.heat-dt*9);S.play+=dt;if(R.app.length===2&&present())S.bil.t[R.app]=(S.bil.t[R.app]||0)+dt;   /* pour le bilan : temps passé sur chaque appli */
S.buffs=S.buffs.filter(b=>b.e>n);
 if(S.trend.e<=n){trend();if(S.peak>=1000&&R.app==='home')notify('va','Nouvelle tendance',P[S.trend.p].n+' ×1,5 pendant 2 min 30.',S.trend.p)}
 if(dt<=90)mtTick(dt)
 for(const p of PK)if(monOk(p)&&!S.seen['m'+p]&&!R.live){S.seen['m'+p]=1;notify(p,P[p].n+' : monétisation disponible','Touche pour l’activer.');if(R.app===p&&!$('modal').innerHTML)show(R.app)}
 for(const f of FEAT)if(!S.seen['f'+f[0]]&&on(f[0])){S.seen['f'+f[0]]=1;chime();notify(f[2],DL.includes(f[0])?f[3]+' est installé':'Nouveau : '+f[3],f[4],f[2]);if(DL.includes(f[0]))R.inst=f[0];if(R.app==='home')show('home')}
 S.ads=S.ads.filter(x=>n-x<6e5);
 {const g=GOALS[S.goal];if(g&&R.gn!==S.goal&&g[1]()>=1){R.gn=S.goal;if(R.app!=='home')notify('va','Objectif : +'+eur(g[2]),'Touche pour encaisser','claim')}}
 while(S.plq<PLQ.length&&S.peak>=PLQ[S.plq][0]){const p=PLQ[S.plq++];chime();if(S.plq>2)S.news=2;if(!R.live)sheet(`<div class="conf">${mk(28,i=>`<i style="left:${i*3.6}%;background:${pick(['#ffd23e','#e8553d','#2fa7c4','#ff4f6d'])};animation-delay:${rnd(0,.9).toFixed(2)}s"></i>`)}</div><h2>${fmt(p[0])} abonnés !</h2><svg class="big-p" viewBox="-1 -1 28 42" aria-hidden="true">${plaque(S.plq-1)}</svg><p><b>${p[1]}</b> est à toi. Tes revenus gagnent 3 %, pour toujours.</p><button class="btn big" data-a="shut">Je la mérite</button>`);else notify('ev',p[1],'Nouvelle récompense : +3 % de revenus, pour toujours.')}
 {const x=S.later.findIndex(q=>q.at<=n);if(x>=0&&!S.crisis){const q=S.later.splice(x,1)[0],w=MK[q.k].n;if(q.t==='R'){if(Math.random()<.75){const v=Math.max(20,cashR()*110);earn(v);chime();notify('gh',w+' s’en souvient','Ils reviennent avec un vrai contrat : +'+eur(v))}else notify('gh',w,'Finalement, ils n’ont pas donné suite.')}else{const v=Math.min(S.cash,Math.max(30,cashR()*170));S.cash-=v;notify('gh',w,'Le délai est passé, avec des intérêts : −'+eur(v))}}}
 if(S.name&&serTick())notify('va',...serT());
 if(S.name&&R.app!=='bi'){biTick();exTick();storyTick(n);pjTick(n);qTick(n);apTick(n);stuTick(n);echTick(n);vqTick(n);ctTick(n);vieTick(n)}if(dt<=90){conTick(n,dt);ignTick(dt)}if(S.name&&n-(R.born||n)>4e3)enzTick(n);if(S.enz.st===2&&CR[B].f>fans()*1.02){S.enz.st=3;enzMsg('enO')}
 if(S.trn&&dt<=90){S.trn.r-=dt;if(S.trn.r<=0)trEnd()}
 if(dt<=90){drTick(dt,n);hzTick(dt)}
 if(!(R.cfT>n)){if(R.cfT){drift();ranks()}else ranks(1);R.cfT=n+2e4}
 if(!(R.snT>n)){R.snT=n+6e4;R.snap=CR.map(c=>c.f)}
 if(!R.born)R.born=n;
 S.quit=S.quit.filter(x=>x.at>n||(notify('hu','Démission effective',kSt(x.k)+' : la place est libre.'),0));
 if(!S.crisis&&!R.live&&n-R.born>15e3){const y=S.leaks.findIndex(q=>q.at<=n);if(y>=0)leakStart(S.leaks.splice(y,1)[0])}
 if(!S.crisis&&!R.live&&n-R.born>15e3){const x=S.sched.findIndex(q=>q.at<=n);if(x>=0){const q=S.sched.splice(x,1)[0];if(S.cg[q.i]>0)fall(q.i,1)}}
 /* de temps en temps, un créateur sans lien avec toi tombe aussi */
 if(!R.wT)R.wT=n+rnd(8,16)*6e4;if(n>R.wT&&on('sc')){R.wT=n+rnd(12,25)*6e4;const F=fans(),l=CR.map((_,i)=>i).filter(i=>CR[i].rk&&(i!==13||S.enz.st>=6)&&!hot(i)&&!(S.cg[i]>0)&&S.collab?.i!==i&&CR[i].f<F*30&&CR[i].f>F/30);let p=Math.random()*l.reduce((a,i)=>a+CR[i].rk,0);const i=l.find(i=>(p-=CR[i].rk)<0);if(i!=null)fall(i,0)}
 if(!S.seen.mum0&&S.peak>60){S.seen.mum0=1;msg(S.comN?'mumR':'mumA')}
 if(n>R.nextEv&&S.peak>150){const ti=tier();R.nextEv=n+rnd(.8,1.25)*(150-ti*15)*1e3;const wait=S.msgs.filter(m=>m.a==null).length,x=Math.random();
  if(x<.13&&on('col')&&wait<3+ti)invMsg();
  else if(x<.7&&wait<3)msg();
  else if(!S.crisis){const p=pick(PK.filter(open_)),up=has('algo',10)||Math.random()<.35+S.karma/200+(has('algo',6)?.15:0);S.buffs.push({p,m:up?2:.6,e:n+(up?45e3:3e4)});notify(p,P[p].n+(up?' ×2 pendant 45 s':' ralentit pendant 30 s'),fresh('n'+(up?1:0),up?NEWS_UP:NEWS_DN))}}
 hyTick(dt);if(R.live?.sp){if(R.app==='ba'&&n>chatT){chatT=n+rnd(500,1300);chatLine(pick(NM),pick(R.live.sp==='zev'?['POUR LA BONNE CAUSE','j’ai donné ma pizza au chien, j’étais trop ému','PALIER PALIER PALIER','je pleure c’est malin','qui a dormi ici ?','mamie regarde avec moi, bonjour mamie','CAPITAAAAINE']:R.live.sp==='race'?['VAS-YYYY','il a mis son clignotant','LA CHÈVRE','penche-toi !!','c’est quoi ce panier','doublé par un monsieur en costume','SONNE']:R.live.sp==='pix'?['EN BAS À GAUCHE','ils sont SOUS LA QUEUE','je repeins depuis mon travail','c’est pas une tortilla ça ???','TENEZ','j’ai cliqué à côté pardon','mon chat défend aussi']:['TIIIIRE','y a hors-jeu ?','c’est qui le gardien','MON GENOU','ALLEZ','arbitre vendu','la mascotte a marqué']))}spTick(R.live,dt,n)}else if(R.live){const l=R.live,g=liveRate()*dt;gain('ba',g);l.f+=g;l.v=Math.max(3,l.v*(1+rnd(-.03,.045)));
  if(R.app==='ba'){if(n>chatT){chatT=n+rnd(350,1000)*(hyOn()?.4:1);Math.random()<(hyOn()?.5:.22)?chatEm(emoP(),1+(Math.random()*3|0)):chatLine(pick(NM),pick(R.live?.gm&&Math.random()<.6?GCH[R.live.gm]:hyOn()?CHY:S.karma<35&&Math.random()<.4?CHBAD:CH))}
   if(n>donT){const pt=mon('ba');donT=n+(pt?rnd(280,600):rnd(700,1500))*(hyOn()?.4:1);for(let z=hyOn()?2:1;z--;){const b=document.createElement('button'),v=pick([.012,.016,.02,.02,.048]);b.dataset.a='don';b.dataset.v=v;emoB(b,emoP());b.style.cssText=dpos();$('stage').append(b);setTimeout(()=>b.remove(),2200)}}}
  if(n>l.e)endLive()}
 if(n>saveT){saveT=n+5000;save()}paint()}
function save(){S.t=now();try{localStorage.setItem('influsim2',JSON.stringify(S))}catch{}}
const clean2=x=>x==null?null:String(x).slice(0,900).replaceAll('Bastos','Lolo').replaceAll('BASTOS','LOLO').replace(/<(?!\/?b>|br>)/g,'');
const clean=x=>String(x||'').slice(0,240).replace(/[<>]/g,'');
/* reprend une conversation en cours ; si elle n'est plus valable, elle repart du début */
function deepIn(m){try{if(!Array.isArray(m.log)||!m.log.length||m.k==='inv')return{};const o={s:[0,1,2].includes(m.s)?m.s:0,log:m.log.slice(0,10).map(t=>({me:clean2(t.me),rep:clean2(t.rep),...(t.dit?{dit:1}:{})}))};if(m.a!=null)return o;
 if(m.n&&NEG[m.k]!=null){const n=m.n;o.n={bk:n.bk?1:0,v:DLV[m.k]?Math.min(.5,+n.v||.1):Math.min(2000,+n.v||20),k:Math.max(-30,Math.min(15,+n.k||0)),d:n.d?1:0,x:/^R*$/.test(n.x)?n.x:'',t:+n.t||0,last:+n.last||0,cl:(n.cl||[]).filter(x=>CLR[x]),op:(n.op||[]).filter(x=>ACT[x]).map((x,i,l)=>l.indexOf(x)===i?x:x==='bluff'?'more':'bluff')};if(CTR.has(m.k)){o.n.op=o.n.op.filter(x=>['acc','neg','ref'].includes(x));if(o.n.op.length<2)return{}}return o.n.op.length?o:{}}
 if(Array.isArray(m.nd)){o.nd=m.nd.map(Number);return nodeOf({k:m.k,nd:o.nd}).o?o:{}}}catch{}return{}}
function adopt(d){
 /* anciennes parties : les créateurs ont changé, on garde seulement Banane Studio */
 if(d&&!d.v7&&d.gv){d={...d};for(const q of['cf','cg','hot','ab','ccd'])d[q]=d[q]?.[13]!=null?{13:d[q][13]}:{};d.sched=[];d.assoc=null;if(d.collab&&+d.collab.i!==13)d.collab=null;d.msgs=(d.msgs||[]).filter(m=>m.k!=='inv'||+m.c===13);d.vlist=(d.vlist||[]).map(v=>+v.d===13?v:{...v,d:undefined});d.lt={}}
const b=DEF(),num=(x,y)=>Number.isFinite(+x)&&+x>=0?+x:y;for(const k in b){if(typeof b[k]==='number')b[k]=num(d[k],b[k])}
 b.av=avOk(d.av);b.ex=[...new Set(Array.isArray(d.ex)?d.ex:[])].filter(k=>ART.SIGNE[k]);b.name=String(d.name||'').slice(0,18);for(const k of['f','gear'])for(const q in b[k])b[k][q]=num(d[k]?.[q],0);for(const s of STAFF)if(num(d.staff?.[s[0]],0))b.staff[s[0]]=Math.floor(num(d.staff[s[0]],0));
 for(const q in b.gear)b.gear[q]=Math.min(5,Math.floor(b.gear[q]));b.home=Math.min(5,Math.floor(b.home));b.karma=Math.min(100,b.karma);for(const s of STAFF){const k=s[0];if(num(d.pot?.[k],0))b.pot[k]=num(d.pot[k],0);if(d.nomo?.[k])b.nomo[k]=1}
 const has=a=>MSG.some(m=>m.o.some(g=>g.some(o=>o[5]===a)));
 b.dirt=(d.dirt||[]).filter(x=>has(x.w)).map(x=>({w:x.w,t:num(x.t,0)})).slice(0,6);
 b.klog=(d.klog||[]).map(x=>({w:String(x.w).slice(0,90),d:Math.round(+x.d*10)/10||0})).slice(0,8);
 b.ads=(d.ads||[]).map(x=>num(x,0)).slice(-12);b.liveLog=(d.liveLog||[]).map(x=>num(x,0)).slice(-12);
 for(const q of['cf','cg','hot','ab'])for(const k in d[q]||{})if(CR[k])b[q][k]=num(d[q][k],0);
 /* Chouquette a pris la place d'un tout petit créateur : son ancien nombre d'abonnés ne compte plus */
 if(b.cf[2]<1e6)delete b.cf[2];
 const em=x=>SK[x.k]?{n:String(x.n||'').slice(0,20).replace(/[<>&]/g,''),k:x.k,f:num(x.f,0),at:num(x.at,0),q:num(x.q,1)}:null;b.quit=(d.quit||[]).map(em).filter(Boolean).slice(0,20);b.leaks=(d.leaks||[]).map(em).filter(Boolean).slice(0,20);
 for(const x of STAFF){const k=x[0],n=b.staff[k]||0;b.tr[k]=n?Math.min(TMAX(k),Math.floor(num(d.tr?.[k],0))):0;b.ts[k]=n?num(d.ts?.[k],0):0;
  /* anciennes parties : les doublons d'une personne unique deviennent des niveaux de formation */
  if(UNI[k]&&n>1){if(!d.tr)b.tr[k]=Math.min(10,Math.round((n-1)*.7));b.staff[k]=1}
  /* anciennes parties : les employés en trop sont remboursés */
  if(n>(MAXE[k]||n)){if(k==='monteur')for(let i=MAXE[k];i<Math.min(n,80);i++)R.remb=(R.remb||0)+x[4]*1.2**i;b.staff[k]=MAXE[k]}}
 if(R.remb)b.cash+=R.remb;for(const k in d.der||{})if(CR[k])b.der[k]=num(d.der[k],0);for(const k in d.bil?.t||{})if(/^[a-z]{2}$/.test(k))b.bil.t[k]=num(d.bil.t[k],0);for(const k of'CKV')b.bil[k]=[0,1].map(i=>num(d.bil?.[k]?.[i],0));for(const k of'PF')b.bil[k]=num(d.bil?.[k],0);b.jr={d:num(d.jr?.d,0),n:Math.min(SMAX,Math.floor(num(d.jr?.n,0))),r:num(d.jr?.r,0)};
 if(d.trn&&b.staff[d.trn.k])b.trn={k:d.trn.k,r:num(d.trn.r,1),t:num(d.trn.t,60)||60};
 for(const k in b.mood)b.mood[k]=num(d.mood?.[k],0);b.later=(d.later||[]).filter(x=>MK[x.k]&&/^[RN]$/.test(x.t)).map(x=>({k:x.k,t:x.t,at:num(x.at,0)})).slice(0,20);
 for(const k in b.enz)b.enz[k]=k==='way'?(ENZ.voies[d.enz?.way]?d.enz.way:''):num(d.enz?.[k],0);b.enz.st=Math.min(6,b.enz.st|0);
 b.tail=(d.tail||[]).map(x=>({f:num(x.f,0),c:num(x.c,0),e:num(x.e,0)})).slice(-60);for(const k in d.mi||{})if(/^[a-z]{3,8}$/.test(k))b.mi[k]=Math.round(num(d.mi[k],0));for(const k of'HLRME')if(d.ev?.[k])b.ev[k]=num(d.ev[k],0);for(const q of['am','chap'])for(const k in d[q]||{})if(CR[k])b[q][k]=Math.max(0,num(d[q][k],0)|0);b.apq=(d.apq||[]).filter(q=>MK[q.k]).map(q=>({k:q.k,v:clean(q.v).slice(0,90),at:num(q.at,0)})).slice(0,4);b.cat=CATN[d.cat]?+d.cat:0;if(d.q&&d.vx!==15){const q=d.q,z=num(q.s,0);if(q.k==='pix'||q.k==='zev'||q.k==='tro'&&z>=1)q.s=z+1}for(const k of OK_)b.off[k]=Math.max(0,Math.min(5,num(d.off?.[k],0)|0));b.offb=Math.max(0,Math.min(1.3,num(d.offb,0)));for(const k of['offn','stT','bvT'])b[k]=num(d[k],0);b.wl=OFF[d.wl]?d.wl:'';if(OFF[d.wish?.k]&&b.off[d.wish.k]<5)b.wish={k:d.wish.k,at:num(d.wish.at,0),g:d.wish.g?1:0};b.sjT=num(d.sjT,0);if(d.sj&&STY[d.sj.s]&&d.sj.t)b.sj={t:clean(d.sj.t).slice(0,90),s:d.sj.s,e:num(d.sj.e,0),ev:SETS[d.sj.ev]?d.sj.ev:undefined};b.mus=d.mus===0?0:1;b.vib=d.vib===0?0:1;for(const k of['volM','volS'])b[k]=Math.max(0,Math.min(1,num(d[k],.7)));b.cote=Math.min(100,num(d.cote,0));
 if(d.q&&QST[d.q.k]){const q=d.q;b.q={k:q.k,s:Math.max(0,Math.min(QST[q.k].st.length-1,num(q.s,0)|0)),v:num(q.v,0),n0:num(q.n0,0),e:num(q.e,0),d:Math.min(2,num(q.d,0)|0),c:q.c===7?7:11,ta:num(q.ta,0),td:num(q.td,0),pos:num(q.pos,0),cag:num(q.cag,0),pc:String(q.pc||'').replace(/\D/g,'').slice(0,3),pal:num(q.pal,0),c2:Math.min(2,num(q.c2,0)|0),cur:num(q.cur,0),lost:num(q.lost,0),pr:(q.pr||[]).slice(0,5).map(z=>z===2?2:z===1&&d.shoot?1:0),sc:clean(q.sc),win:q.win?1:0,wait:QST[q.k].st[num(q.s,0)]?.fin?1:0}}
 for(const k in d.qd||{})if(/^[a-z0-9]{3}$/.test(k))b.qd[k]=d.qd[k]?1:0;b.qw=num(d.qw,0);if(Array.isArray(d.ft?.l)){const l=d.ft.l.filter(i=>FT[i]).slice(0,4);if(l.length===4)b.ft={n:clean(d.ft.n).slice(0,22),l}}
 for(const P of PJ)if(d.biz?.[P.k])b.biz[P.k]=Math.min(1,num(d.biz[P.k],0));if(d.pj){const p=d.pj,i=Math.max(0,Math.min(PJ.length,num(p.i,0)|0)),m=PJ[i]?.st.length||0;b.pj={i,s:Math.max(-1,Math.min(m-1,num(p.s,-1)|0)),a:(p.a||[]).map(x=>Math.min(2,Math.max(0,+x||0))).slice(0,6),q:num(p.q,0),r:Math.min(.5,num(p.r,0)),c:Math.min(4,num(p.c,1)),w:Math.min(5,num(p.w,1)),n0:num(p.n0,0),e:num(p.e,0),l:clean2(p.l)||'',win:num(p.win,0),los:num(p.los,0),h:Math.min(2,num(p.h,0)|0),hi:Math.min(2,num(p.hi,0)|0)}}
 for(const k of['cans','vno','stL','news'])b[k]=num(d[k],0);for(const k in d.pr||{})if(/^[a-z]{2,4}$/.test(k))b.pr[k]=num(d.pr[k],0);for(const k in DEALN)if(d.deal?.[k])b.deal[k]=Math.min(.25,num(d.deal[k],0));for(const k in d.lt||{})if(STORY[k])b.lt[k]=num(d.lt[k],0);
 if(d.code)b.code={l:Math.min(5,Math.max(0,num(d.code.l,0)|0)),p:num(d.code.p,0)};if(d.shoot&&(['pa','q'].includes(d.shoot.k)||SPN[d.shoot.k]))b.shoot={st:SETS[d.shoot.st]?d.shoot.st:undefined,t:clean(d.shoot.t),k:['pa','q'].includes(d.shoot.k)?d.shoot.k:+d.shoot.k,e:num(d.shoot.e,0),f:num(d.shoot.f,0),c:num(d.shoot.c,0)};if(d.spec&&SPN[d.spec.t])b.spec={t:+d.spec.t,e:num(d.spec.e,0)};if(d.defi)b.defi={e:num(d.defi.e,0),v:Math.min(520,num(d.defi.v,0)),w:d.defi.w?1:0};
 b.sched=(d.sched||[]).filter(x=>CR[x.i]).map(x=>({i:+x.i,at:num(x.at,0)})).slice(0,20);
 for(const k in d.rel||{})if(CR[k])b.rel[k]=num(d.rel[k],0);for(const k in d.ccd||{})if(CR[k])b.ccd[k]=num(d.ccd[k],0);
 for(const k in d.used||{})if(/^[a-zA-Z0-9]{1,12}$/.test(k))b.used[k]=num(d.used[k],0);
 b.film=Math.min(10,Math.floor(b.film));b.plq=Math.min(PLQ.length,Math.floor(b.plq));b.goal=Math.floor(b.goal);const pjG=()=>{if(!d.pj){const o=GOALS.filter(g=>g[3]!=='pj'),g=o[b.goal];b.goal=g?GOALS.indexOf(g):GOALS.length}};if(d.mon)for(const p of PK)b.mon[p]=d.mon[p]?1:0;else{for(const p of PK)b.mon[p]=b.peak>=P[p].u&&(p!=='gf'||b.f.gf>=MON.gf)?1:0;if(b.goal>=5)b.goal++;if(b.goal>=15)b.goal++}pjG();
 if(d.collab&&CR[d.collab.i])b.collab={i:+d.collab.i,r:num(d.collab.r,1),ok:d.collab.ok?1:0,s:CON[d.collab.s]?d.collab.s:'humour',t:String(d.collab.t).slice(0,90),ch:num(d.collab.ch,0),z:Math.min(1.25,num(d.collab.z,0)),au:d.collab.au?1:0};
 if(d.game&&GAM[d.game.k])b.game={k:d.game.k,e:num(d.game.e,0)};for(const k in CTI)if(d.ctm?.[k])b.ctm[k]={t:num(d.ctm[k].t,0),n:num(d.ctm[k].n,0)|0};b.ech=(Array.isArray(d.ech)?d.ech:[]).filter(x=>x&&ECH[x.k]).map(x=>({k:x.k,t:num(x.t,0),s:Math.min(7,num(x.s,0)|0),w:x.w?1:0})).slice(-8);b.vq=(Array.isArray(d.vq)?d.vq:[]).filter(x=>x&&ECH[x.k]?.vid?.[x.i]).map(x=>({k:x.k,i:+x.i})).slice(-4);if(d.evm&&ECH[d.evm.k])b.evm={k:d.evm.k,t:num(d.evm.t,0)};{const z=d.hz||{},C=l=>(Array.isArray(l)?l:[]).filter(x=>Array.isArray(x)&&x.length===4).map(x=>x.map(v=>num(v,0)));b.hz={a:C(z.a).slice(-61),b:C(z.b).slice(-81),ta:num(z.ta,0),tb:num(z.tb,0),ib:Math.max(10,num(z.ib,10))};b.src=(Array.isArray(d.src)?d.src:[]).slice(0,10).map(x=>{const o={m:num(x.m,0)};for(const k of SK6)if(x[k]>0)o[k]=num(x[k],0);return o})}b.riv=CR[d.riv]?+d.riv:null;const rpIn=l=>(l||[]).filter(x=>x&&x[1]).map(x=>[typeof x[0]==='number'&&CR[x[0]]?x[0]:String(x[0]).slice(0,24),String(x[1]).slice(0,240)]).slice(0,9);b.dw=num(d.dw,0);b.dl=num(d.dl,0);b.feed=(d.feed||[]).filter(x=>x&&x.x).map(x=>({a:typeof x.a==='number'&&CR[x.a]?x.a:String(x.a).slice(0,24),x:String(x.x).slice(0,300),at:num(x.at,0),e:String(x.e||'').slice(0,160),b:String(x.b||'').slice(0,160),i:CR[x.i]?+x.i:undefined,c:num(x.c,0),m:undefined,im:BIMG[x.im]?+x.im:undefined,ph:x.ph!=null&&x.ph>=0&&x.ph<7?+x.ph:undefined,rp:rpIn(x.rp)})).slice(0,DRA.feed);
 {const c=d.crisis;if(c&&['moi','buzz','col','ex'].includes(c.k)&&(c.k!=='buzz'||BUZZ[c.b])&&(c.k!=='col'||CR[c.i])){b.crisis={k:c.k,w:esc(clean(c.w||'')).slice(0,200),b:num(c.b,0),i:c.i==null?undefined:+c.i,n:String(c.n||'').slice(0,20).replace(/[<>&]/g,''),f:num(c.f,0),a:c.a==='x'||c.a==='S'||CR[c.a]?c.a:1,rp:rpIn(c.rp),h:Math.min(99,num(c.h,50)),mx:Math.min(100,num(c.mx,50)),t:num(c.t,0),rd:num(c.rd,0),z:c.z?num(c.z,0):undefined,g:TEND[c.g]?+c.g:0,c:{C:num(c.c?.C,0),K:num(c.c?.K,0),V:num(c.c?.V,0)},s:{f:num(c.s?.f,0),k:+c.s?.k||0,e:+c.s?.e||0,m:c.s?.m?1:0},log:(c.log||[]).slice(-3).map(l=>({me:clean(l.me),re:clean(l.re),d:+l.d||0,b:B3.some(x=>x[0]===l.b)?l.b:'C',a:String(l.a||'Kev1n').slice(0,24)}))}}}
 b.msgs=(d.msgs||[]).filter(m=>m.k==='spa'?spT(m.c):m.k==='inv'||m.k==='dem'?CR[m.c]:MK[m.k]).map((m,i)=>{if(m.k==='spa')return{id:'m'+i+'spa',k:'spa',c:typeof m.c==='string'?m.c:+m.c,x:0,o:[[0,0],[1,0],[2,0]],a:0,s:0,out:'',ctx:'',fx:'',log:REAC[m.r]?[{me:REAC[m.r][0],rep:clean2(m.log?.[0]?.rep)||REAC[m.r][1][0]}]:[],...(String(m.c)[0]==='V'&&REAC[m.r]==null?{ctx:clean(m.ctx),fx:'+1 karma'}:{}),r:REAC[m.r]?+m.r:undefined,u:m.u?1:0,w:num(m.w,0),ig:m.ig||m.w==null?1:0,at:num(m.at,0)};if(m.k==='dem')return{id:'m'+i+'dem',k:'dem',c:+m.c,x:num(m.x,0),o:[[0,0],[1,0],[2,0]],a:0,out:'',ctx:clean(m.ctx),...deepIn(m),fx:'',at:num(m.at,0)};const X=m.k==='inv'?{x:INV,o:INVO}:MK[m.k];return{id:'m'+i+m.k,k:m.k,c:m.k==='inv'?+m.c:undefined,tx:/^(stu|npP|amP|cbP|caP)$/.test(m.k)?clean2(m.tx):undefined,x:X.x[m.x]?+m.x:0,o:(m.o||[]).filter(q=>X.o[q[0]]?.[q[1]]).map(q=>[+q[0],+q[1]]),...(vKeys.has(m.k)?{ag:m.ag||(d.staff?.agent?'V':'M')}:{}),...(MK[m.k]?.w?{log:[],s:0,u:m.u?1:0}:{}),v:m.v?clean(m.v).slice(0,90):undefined,a:m.a==null?null:+m.a,out:String(m.out||'').slice(0,200),ctx:clean(m.ctx),...deepIn(m),fx:String(m.fx||''),at:num(m.at,0)}}).filter(m=>m.o.length===3&&(m.a==null||m.o[m.a])).slice(0,130);
 for(const k in d.seen||{})b.seen[k]=1;b.posts=(d.posts||[]).filter(p=>scOk(p.s)).map(p=>({s:p.s,q:num(p.q,1),f:num(p.f,0),c:String(p.c||'').slice(0,80)})).slice(0,120);b.wp=Math.min(FONDS.length,b.wp|0);
 b.vlist=(d.vlist||[]).map(v=>({t:String(v.t),f:num(v.f,0),c:num(v.c,0),k:v.k?1:0,vh:v.vh===2?2:0,d:CR[v.d]?+v.d:undefined,th:scOk('M:'+v.th)?v.th:undefined,st:SETS[v.st]?v.st:undefined,q:num(v.q,0),e:num(v.e,0),h:Math.min(5,num(v.h,0)|0),m:['shock','duck','smile'].includes(v.m)?v.m:'smile'})).slice(0,6);
 const ST=x=>STY[x]?x:null,gp=(p,s0)=>p&&FORM[p.i]?{i:+p.i,r:num(p.r,1),c:num(p.c,0),t:String(p.t).slice(0,90),s:ST(p.s)||s0,au:p.au?1:undefined,vr:p.vr?1:undefined,st:SETS[p.st]?p.st:undefined,th:p.th&&scOk('M:'+p.th)?p.th:undefined,d:CR[p.d]?+p.d:undefined}:null;
 if(Array.isArray(d.ch)&&d.ch.length)b.ch=d.ch.slice(0,3).map((c,i)=>{const n=newCh(i?ST(c.k)||'humour':null,String(c.n||'').slice(0,18));n.co=COL[c.co]?+c.co:0;n.lg=LOGO[c.lg]?+c.lg:0;n.br=c.br?1:0;n.bv=num(c.bv,0);n.f=num(c.f,0);for(const k in n.x)n.x[k]=num(c.x?.[k],0);return n});
 const mt=Array.isArray(d.mt)?d.mt:[...(d.ch||[]).map((c,q)=>c?.p&&{...c.p,q}),d.prod&&{...d.prod,q:0}].filter(Boolean);   /* anciennes parties : une vidéo par chaîne */
 b.mt=mt.slice(0,MTMOI+MTEQ).map((p,i)=>{const x=gp(p,'humour');return x&&{...x,id:i+1,q:b.ch[p.q|0]?p.q|0:0}}).filter(Boolean);b.mtn=b.mt.length;
 b.chA=b.ch[b.chA|0]?b.chA|0:0;if(P[d.trend?.p])b.trend={p:d.trend.p,e:num(d.trend.e,0)};
 S=b;last=now();/* partie d'avant la mémoire : rien d'ancien ne remonte, et la mission en cours garde son avancée */if(!d.ev){for(const k in EVW)if(EVW[k]())S.ev[k]=2;}if(d.sjT===undefined)for(const v of VIE)if(v[1]())S.seen['w'+v[0]]=1;if(!d.mi){const o={sa:S.vids,en:S.pics,ba:S.lives},mg=(x,q)=>{if(!x?.j)return;const c=d.ev?num(d.th?.[x.th+x.j],0):o[x.j];S.mi[x.th+x.j]=Math.max(0,Math.min(x.n,Math.ceil(c-q.n0-.02)));q.n0=0};mg(pjs(),S.pj);mg(qs(),S.q)}if(!d.rl){for(const k of['sa','en','ba'])delete S.seen['t'+k];if(open_('en')&&!d.cote)S.cote=Math.min(40,S.pics*2+(S.staff.photo?15:0))}for(const f of FEAT)if(on(f[0])){S.seen['f'+f[0]]=1;if(d.gv!==5)S.seen['o'+f[0]]=1}
 if(d.gv!==5){S.gv=5;const x=GOALS.findIndex(g=>g[1]()<1);S.goal=x<0?GOALS.length:x}}
function start(h){let d=null;try{d=JSON.parse(localStorage.getItem('influsim2'))}catch{}if(h?.S&&(!d||h.S.t>=d.t))d=h.S;
 if(d?.v===2)adopt(d);else try{R.old=String(JSON.parse(localStorage.getItem('influsim1'))?.name||'').slice(0,18)}catch{}
 if(!S.trend.e)trend();
 const s=(now()-S.t)/1000;if(S.name){R.ser=serTick();if(s>60)R.off=away(s);if(R.remb)notify('hu','Monteurs : 5 maximum','Les autres sont remboursés : +'+eur(R.remb))}
 if(h?.app&&V[h.app]&&S.name){R.app=h.app;show(h.app)}else show('lock');last=now();save();setInterval(tick,200)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.name)save()});addEventListener('pagehide',()=>{if(S.name)save()});
start({});
/* iOS : le son ne démarre qu'après un vrai toucher ; pas de zoom à deux doigts pendant le jeu */
for(const ev of['touchend','click'])addEventListener(ev,()=>{if(ac&&ac.state!=='running')ac.resume?.().catch(()=>{})},{passive:true});
document.addEventListener('gesturestart',e=>e.preventDefault());
