/* ---------- valeurs affichées ---------- */
const T={
 cash:()=>eur(S.cash),boost:()=>{if(S.crisis)return'DRAMA';const b=S.buffs.find(b=>b.e>now()&&b.m>1);return b?'×'+b.m:''},
 fans:()=>fmt(fans()),far:()=>fmt(rateAll(),1),f:p=>fmt(S.f[p]),r:p=>fmt(rate(p),1),inc:()=>eur(cashR()),
 fmin:()=>'+'+fmt(rateAll()*60,1)+" per minute",cmin:()=>'+'+eur(cashR()*60)+" per minute",
 pf:p=>fmt(S.f[p])+" followers",nf:p=>fmt(S.f[p]),pr:p=>'+'+fmt(rate(p),1)+'/s'+(buff(p)!==1?' (×'+fmt(buff(p),1)+')':''),
 gz:()=>S.defi?"Challenge: don’t tap! "+dur(Math.max(0,(S.defi.e-now())/1e3)):tbOn()?tbTxt():R.vir>now()?"VIRAL! Tap like crazy, ×5 · "+Math.ceil((R.vir-now())/1000)+' s':R.hold==='tap'&&R.buzz<=now()&&R.rest<=now()?`Max pace: 2 videos per second`:R.buzz>now()?"THE FISHBOWL’S GOING NUTS ×2 · "+Math.ceil((R.buzz-now())/1000)+' s':R.rest>now()?"The algorithm is digesting… "+Math.ceil((R.rest-now())/1000)+' s':"Tap fast, or hold down to keep going",
 views:()=>fmt(S.taps*37+S.f.gf*8),com:()=>fmt(S.f.gf*.4+S.taps*2),
 price:k=>eur(price(k,hq(k))),tcost:k=>eur(trCost(k)),trl:k=>S.trs[k]?dur(S.trs[k].r):'',gprice:k=>eur(GEAR[k].c[S.gear[k]]),
 vg:i=>{const g=vidGain(+i);return `${dur(FORM[i][1])} · +${fmt(g.f)} follower${g.c?' · +'+eur(g.c):''}`},
 stop:()=>mtFin()?"Nothing left to cut":'',ptps:()=>mtSel()?mss(mtSel().r):'',prem:()=>mtSel()&&canOn()&&(R.tbN||0)<TBQ?`One tap and it’s done. Boost: ${R.tbN||0} of ${TBQ}`:mtSel()?((mtSel().c||0)>=FORM[mtSel().i][1]*.4?"The editing finishes by itself.":mtSel().au?(mtSel().de?"The AI wandered off. Oh well. ":iaMini()?"AI’s idea, ":"Your thumbnail artist’s idea, ")+pct(auV()*auB())+" of the earnings. Tap to speed up.":mtSel().mo?"An editor’s on it. Tap to speed up.":"Editing. Tap the video to go faster."):'',
 stock:()=>S.film?S.film+(S.film>1?' photos':' photo'):"Full",stoc2:()=>S.film?S.film>=FILM()?"ready":"+1 in "+Math.max(1,Math.ceil(FILMT()-S.filmT))+' s':"back in "+Math.max(1,Math.ceil(FILMT()-S.filmT))+' s',picg:()=>'+'+fmt(picGain(3)),
 pic:()=>S.film?"Shoot · up to +"+fmt(picGain(3)):"Storage full · space frees up in "+Math.ceil(FILMT()-S.filmT)+' s',
 lcd:()=>S.liveCd>now()?`Vocal rest: ${dur((S.liveCd-now())/1000)}`:mon('ba')?`Start a live · up to ${eur(livePool()+(S.pot.modo||0))}`:"Start a live to get known",
 lv:()=>R.live?"LIVE · "+fmt(R.live.v)+" viewers · "+Math.max(0,Math.ceil((R.live.e-now())/1000))+' s':"OFFLINE",
 purse:()=>R.live?.sp==='zev'?eur(R.live.cag)+(R.live.pal<5?" · tier "+(R.live.pal+1)+' à '+eur(R.live.goal*PAL[R.live.pal]/100):" · all milestones!"):R.live?.sp==='race'?"Finish in "+Math.max(0,Math.ceil((R.live.e-now())/1e3))+' s':R.live?.sp==='pix'?"Drawing saved: "+pxScore(R.live)+'%':R.live?.sp==='foot'?"Match ends in "+Math.max(0,Math.ceil((R.live.e-now())/1e3))+' s':!mon('ba')?"Donations off: not monetized yet":R.live?"Chat’s wallet: "+eur(R.live.pool):tired()<1?`Tired audience: donations at ${Math.round(tired()*100)}%`:"Fresh audience: donations at 100%",
 colr:i=>{const c=S.cols.find(c=>c.i===+i);return c?mss(Math.max(0,c.r)):''},lvn:()=>LV[lvl()].n+' · '+Math.round(S.karma)+' / 100',
 debt:()=>eur(S.debt),loan:()=>eur(Math.max(60,cashR()*150)),card:()=>eur(cardP()),slots:()=>`${staffN()} / ${HOME[S.home][3]} spots`,
 trend:()=>`${P[S.trend.p].n} · ${dur(Math.max(0,(S.trend.e-now())/1000))} left`,karma:()=>Math.round(S.karma)+' / 100',cg:()=>'+'+comGain()*10+'%'};
const W={trn:k=>S.trs[k]?100-S.trs[k].r/S.trs[k].t*100:0,pl:()=>staffP()/HOME[S.home][3]*100,col:i=>{const c=S.cols.find(c=>c.i===+i);return c?100-c.r/COLT*100:0},purse:()=>R.live?.sp==='zev'?R.live.cag/R.live.goal*100:R.live?.sp==='race'?(R.live.e-now())/700:R.live?.sp==='pix'?pxScore(R.live):R.live?.sp==='foot'?(R.live.e-now())/650:!mon('ba')?0:R.live?R.live.pool/R.live.p0*100:tired()*100,gauge:()=>tbOn()?R.tb.v:R.vir>now()?(R.vir-now())/70:R.buzz>now()?(R.buzz-now())/90:R.heat,prod:()=>mtSel()?100-mtSel().r/FORM[mtSel().i][1]*100:0,nxt:()=>{const p=nxtP();return p?100-p.r/(p.i==null||S.cols.includes(p)?COLT:FORM[p.i][1])*100:0}};
const hq=()=>1;
const CAN={off:k=>S.off[k]<5&&S.cash>=offP(k),staff:k=>!S.trs[k]&&S.cash>=price(k,hq(k))&&staffP()+hq(k)<=HOME[S.home][3]&&!(UNI[k]&&S.staff[k])&&!pasLa(k)&&!plein(k),train:k=>S.staff[k]>0&&plein(k)&&!S.trs[k]&&tl(k)<TMAX(k)&&S.cash>=trCost(k),gear:k=>S.cash>=GEAR[k].c[S.gear[k]],home:i=>S.cash>=HOME[i][2]&&S.home==i-1,card:()=>S.cash>=cardP()&&S.cardCd<=now(),loan:()=>S.debt<=0,live:()=>S.liveCd<=now()&&!S.crisis,film:()=>S.film>0,com:()=>fans()>=1e6,ans:i=>{const m=S.msgs.find(x=>x.id===R.thread);return!m||m.a!=null||!!optsOf(m)[+i]?.can}};
const t=(k,a='')=>`<span data-t="${k}${a!==''?':'+a:''}"></span>`;
const cost=(k,a,txt,act)=>`<button class="btn buy" data-a="${act||k}:${a}" data-can="${k}:${a}"><i data-w="buy:${k}:${a}"></i><span>${txt}</span><small data-t="wait:${k}:${a}"></small></button>`;
/* prix d'un achat, et temps d'attente avant de pouvoir le payer */
const need=(k,a)=>k==='train'?trCost(a):k==='staff'?price(a,hq(a)):k==='gear'?GEAR[a].c[S.gear[a]]:k==='home'?HOME[a][2]:k==='card'?cardP():k==='off'?offP(a):k==='pjpay'&&pjs()?.p?pjCost():0;
W.buy=(k,a)=>k==='card'&&S.cardCd>now()?100-(S.cardCd-now())/6e3:need(k,a)?S.cash/need(k,a)*100:0;
T.wait=(k,a)=>{if(k==='card'&&S.cardCd>now())return dur((S.cardCd-now())/1000);if(k==='train'&&S.trs[a])return"in progress";if(k==='staff'&&staffP()+hq(a)>HOME[S.home][3])return"no more room";const m=need(k,a)-S.cash;if(m<=0)return'';const w=m/(cashR()*(S.debt>0?.5:1));return w<1800?"in "+dur(w).replace(/(min) .*/,'$1'):''};
W.un=p=>S.peak/P[p].u*100;
T.back=()=>eur(Math.max(60,cashR()*150)*1.4);
T.tail=()=>{const x=tailR();return '+'+fmt(x.f*60)+" followers and +"+eur(x.c*60)+" per minute."};T.cotn=()=>Math.round(S.cote)+' / 100';W.cote=()=>S.cote;
T.tailc=()=>'+'+eur(tailR().c);
const chip=x=>picT(x)||`<i class="chip ${/^−|slowed|mad|pay for it|to pay|high|frowned|overdose|vanish/.test(x)?'neg':/^\+|clout rises|may pay off/.test(x)?'pos':''}">${x}</i>`,chips=l=>`<span class="chips">${l.map(chip).join('')}</span>`;
/* les deux widgets de l'accueil : tes abonnés, et ta banque. La banque arrive avec tes premiers euros */
const widgets=()=>{const w=(k,go,n,v,m,x)=>`<button class="wid w${k}" data-a="wid:${go}"><small>${n}</small><b data-t="${v}"></b><span ${x?`data-t="${m}"`:''}>${x?'':"Tap on Goldfish"}</span></button>`;
 return`<div class="wids">${w('f','n',"Followers",'fans','fmin',!S.gd||S.gd>7||S.staff.cousin)}${!S.gd||S.gd>3?w('b','a',"Bank",'cash','cmin',1):''}</div>`};
/* tâches en cours, affichées sur l'accueil */
function busy(){const l=[];if(criEn())l.push(['pj',criNom(),'rsb','rsw']);if(biOk()&&!S.seen.bi)l.push(['bi',"Your recap",'bilb','']);if(S.q&&qs())l.push([qApp()==='home'?'va':qApp(),QST[S.q.k].n,'qb',qs().j?'qn':'']);if(on('pj')&&pjc()&&(S.pj.s>=0||pjOpen()))l.push([pjA(),pjc().n,'pjb',pjs()?.j?'pjn':pjs()?.w?'pjw':'']);if(S.defi)l.push(['ho',"Don’t touch Goldfish",'defi','']);if(S.shoot)l.push(['sa',S.shoot.k==='pa'?"At Juicer’s place":"Special video",'shoot','']);else if(S.spec)l.push(['sa',"Promised video",'spec','']);if(open_('sa')){const n=S.mt.length+S.cols.length;if(!n){if(!S.shoot)l.push(['sa',"SkipAd is waiting",'bidle',''])}else l.push(['sa',n>1?n+" edits":"Video edit",'bprod','nxt'])}{const f=Object.keys(S.trs).sort((a,b)=>S.trs[a].r-S.trs[b].r);if(f.length)l.push(['hu',f.length>1?f.length+" in progress":(enRec(f[0])?"On the way: ":"Training: ")+(UNI[f[0]]||EMN[f[0]]),'trl:'+f[0],'trn:'+f[0]])}if(open_('ba')&&S.liveCd>now())l.push(['ba',"Vocal rest",'bcd','bcd']);return l.slice(0,4)}
T.nxf=()=>{const f=FEAT.find(f=>!on(f[0]));return f?"At "+fmt(f[1])+" followers":''};W.nxf=()=>{const f=FEAT.find(f=>!on(f[0]));return f?S.peak/f[1]*100:0};
const nxtP=()=>[...S.mt,...S.cols].sort((a,b)=>a.r-b.r)[0];T.bprod=()=>nxtP()?dur(Math.max(0,nxtP().r)):'';T.bilb=()=>"Worth a look";T.bidle=()=>"Start a video";T.bcd=()=>S.liveCd>now()?dur((S.liveCd-now())/1000):'';W.bcd=()=>100-(S.liveCd-now())/LIVE_CD/10;
/* une astuce par appli, à la première visite seulement */
const TIP={ra:"Drama about you. Calm, clash or joke: read the room.",sa:"SkipAd is the long game: every video keeps earning long after it’s out.",en:"Great photos raise your clout. The higher it is, the more brands pay in Ghosted.",ba:"Basement is the money: tap the emotes before they vanish.",ho:"The phone boosts your clicks. Everything else boosts just one app.",hu:"Each employee does one thing for you. If you don’t touch anything for 3 minutes, they slow down.",gh:"The labels give you a hint. Almost every choice has a price.",va:"Your reputation speeds up or slows down all your growth.",ev:"A bigger place means more room for your team."};
const head=(k,n,r='')=>`<header class="head">${icon(k)}<h2>${n}</h2><span>${r}</span></header>`;
/* épinglé en haut de l'appli : ce qu'il manque pour être payé, puis le bouton. Au début, il arrive avec la quête « Fais-toi payer » */
const monC=p=>mon(p)||gdDeb()&&(p!=='gf'||S.gd<3)?'':monOk(p)?`<div class="mon ok"><div><b>Monetization available</b><p>${MONT[p]}</p></div><button class="btn" data-a="monet:${p}">Turn on</button></div>`:`<div class="mon"><div><b>Not monetized yet</b><span data-t="mon:${p}"></span></div><i class="mbar"><i data-w="mon:${p}"></i></i></div>`;
const MONT={gf:"Your videos will finally earn money. Not much, but finally.",sa:"Time for ads. Everyone will skip them.",en:"Brands can pay you. Smile.",ba:"Your audience can give you money. Were they waiting for this?"};
const MOND={gf:"Every video earns a little money.",sa:"Your videos earn money, for a long time.",en:"Your clout raises your Ghosted contracts.",ba:"Catch donations during your lives."};
T.drh=()=>{const e=$('thi');if(e&&S.crisis)e.style.height=S.crisis.h+'%';return S.crisis?Math.round(S.crisis.h)+'°':''};W.drh=()=>S.crisis?S.crisis.h:0;T.kar=()=>String(Math.round(S.karma));T.drw=()=>S.crisis?"The internet is reading your reply… "+Math.max(1,Math.ceil((S.crisis.rd-now())/1e3))+' s':'';T.drn=()=>S.crisis?S.crisis.z?'':"At 100°, you’re canceled.":'';
T.pjn=()=>{const x=pjs();return x?.j?pjN()+' / '+x.n:''};T.pjw=()=>{const x=pjs();return x?.w?dur(Math.max(0,(S.pj.e-now())/1e3)):''};W.pjn=()=>{const x=pjs();return x?.j?pjN()/x.n*100:0};W.pjw=()=>{const x=pjs();return x?.w?100-(S.pj.e-now())/(x.w*S.pj.w*10):0};
T.pjb=()=>{const x=pjs();if(!x)return"Ready to launch";return x.j?pjN()+' / '+x.n+" of "+P[x.j].n:x.w?T.pjw():x.p?eur(pjCost())+" to pay":x.m?"Match in progress":x.fin?"Your recap is ready":"A decision to make"};
T.biz=k=>'+'+eur(cashB()*bizK(k));
CAN.pjpay=()=>!!pjs()?.p&&S.cash>=pjCost();
T.fsc=()=>!R.live?'':R.live.sp==='race'?(R.live.pos===1?'1er':R.live.pos+'e'):`${R.live.a} – ${R.live.b}`;T.qb=()=>qLab();T.qe=()=>S.q?.e?dur(Math.max(0,(S.q.e-now())/1e3)):'';W.qn=()=>{const x=qs();return x?.j?qN()/x.n*100:0};
T.pjo=()=>{const P=pjc();return P?fmt(Math.min(S.peak,P.at))+' / '+fmt(P.at)+" followers":''};W.pjo=()=>{const P=pjc();return P?S.peak/P.at*100:0};
T.qgf=()=>qs()?.j==='gf'?"🎂 Film Grandma’s party: "+qN()+' / '+qs().n:'';
T.oprice=k=>S.off[k]<5?eur(offP(k)):'';
T.vie=()=>S.sj?mss(Math.max(0,(S.sj.e-now())/1e3)):'';
T.hyp=()=>{const l=R.live;return!l?'':hyOn()?"HYPE TIME level "+l.hn+' · '+Math.ceil((l.hy-now())/1e3)+' s':l.hn?"Next Hype Time: level "+(l.hn+1):"Tap emotes: Hype Time!"};W.hyp=()=>{const l=R.live;return!l?0:hyOn()?(l.hy-now())/HYS*100:l.hg||0};
T.shoot=()=>S.shoot?dur(Math.max(0,(S.shoot.e-now())/1e3)):'';T.spec=()=>S.spec?dur(Math.max(0,(S.spec.e-now())/1e3)):'';T.defi=()=>S.defi?"Left: "+dur(Math.max(0,(S.defi.e-now())/1e3)):'';T.codc=()=>'+'+eur(cashB()*codeV());T.deal=k=>'+'+eur(cashB()*S.deal[k]);
T.mon=p=>fmt(S.f[p])+' / '+fmt(monS(p))+" followers";W.mon=p=>S.f[p]/monS(p)*100;
/* à droite du nom de l'appli, là où on dépense : l'argent disponible */
const sous=()=>`<em class="pas">${t('cash')}</em>`;
const phd=p=>head(p,P[p].n,`<i class="po pos abo">${t('nf',p)}${pic('ab')}</i>`);
/* la file de montage de SkipAd */
const mtI=id=>S.mt.find(p=>p.id===+id);
T.mtr=id=>{const p=mtI(id);return p?mss(Math.max(0,p.r)):''};W.mtw=id=>{const p=mtI(id);return p?100-p.r/FORM[p.i][1]*100:0};
W.shoot=()=>S.shoot?Math.max(0,Math.min(100,100-(S.shoot.e-now())/600)):0;
/* sur Goldfish, la carte de monétisation tombe toute seule dès que c'est possible, sans redessiner l'écran */
function monVient(){if(R.app!=='gf'||!monOk('gf')||view.querySelector('.gf .mon.ok'))return;const t=view.querySelector('.gf .top');if(!t)return;R.moT=now();t.querySelector('.mon')?.remove();t.insertAdjacentHTML('beforeend',monC('gf'));t.lastElementChild.classList.add('tombe');chime()}
/* la première fois, pas de fenêtre : la carte s'envole avec la paie, et la capsule se coche */
function monPart(paie){const c=view.querySelector('.gf .mon');if(!c)return;const a=c.getBoundingClientRect(),r=phone.getBoundingClientRect();c.classList.add('part');setTimeout(()=>c.remove(),400);if(paie)float(a.left+a.width/2-r.left-30,a.bottom-r.top,'+'+eur(paie),'#ffd23e')}
