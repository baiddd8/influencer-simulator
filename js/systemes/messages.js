/* ---------- karma, messages, créateurs, crises ---------- */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* choisit l'élément vu il y a le plus longtemps, avec un peu de hasard : évite les répétitions */
function oldest(keys){const s=shuffle(keys).sort((a,b)=>(S.used[a]||0)-(S.used[b]||0));const k=pick(s.slice(0,Math.max(1,Math.ceil(s.filter(x=>(S.used[x]||0)===(S.used[s[0]]||0)).length>1?s.length/4:s.length/5))));S.used[k]=now();return k}
const freshI=(p,a)=>+oldest(a.map((_,i)=>p+'z'+i)).split('z').pop();
const fresh=(p,a)=>a[freshI(p,a)];
const adsN=()=>S.ads.filter(x=>now()-x<6e5).length;
function karma(d,w){d=kGain(d);const a=lvl(),k=S.karma;S.karma=Math.max(0,Math.min(100,S.karma+d));S.klog.unshift({w,d});S.klog.length=Math.min(8,S.klog.length);const b=lvl();if(a!==b&&on('va'))notify('va','Réputation : '+LV[b].n,LV[b].d)}
function spread(n){const o=PK.filter(open_),t=o.reduce((a,p)=>a+S.f[p]+1,0);o.forEach(p=>gain(p,n*(S.f[p]+1)/t))}
/* vue d'un message */
/* jetons : pseudo du joueur et prix impossibles d'Enzo */
const nmx=x=>jetons(x).replace(/\{ph(\d)\}/g,(_,i)=>spotP(+i)).replaceAll('{sol}',()=>S.pr.sk||3).replaceAll('{ft}',()=>ftL()).replace(/\{fn(\d)\}/g,(_,i)=>S.ft?.l[i]!=null?ftName(S.ft.l[i]):'Maman').replace(/\{fr(\d)\}/g,(_,i)=>ftR(+i)).replaceAll('{n}',esc(S.name)).replaceAll('{p1}',eur(enzP())).replaceAll('{p2}',eur(enzP()*10));
const enzP=()=>S.enz.pr||Math.max(S.cash*60,cashR()*4e6,1e6);
const plain=x=>String(x).replace(/<br>|\s*\|\s*/g,' ').replace(/<[^>]*>/g,'');
const deN=n=>/^[AEIOUYÉÈH]/i.test(n)?'d’'+n:'de '+n;
function mv(m){if(isV(m))return{n:VICO,x:spT(m.c),av:vAv(),o:[]};if(m.k==='spa')return{n:'Enzo',x:spT(m.c),av:`<span class="av" style="overflow:hidden">${mug('cousin')}</span>`,o:[]};if(m.k==='dem')return{n:cName(m.c),cr:m.c,x:'',av:`<span class="av" style="overflow:hidden">${face(m.c)}</span>`,o:[]};if(m.k==='inv'){const c=CR[m.c];return{n:cName(m.c),x:(S.rel[m.c]>0?'On remet ça ? ':'')+INV[m.x],av:`<span class="av" style="overflow:hidden">${face(m.c)}</span>`,o:m.o.map(([g,i])=>INVO[g][i])}}
 const d=MK[m.k];if(vKeys.has(m.k))return{n:maVi(m)?VICO:'Maman',ad:d.ad,ty:d.ty,vi:maVi(m)?1:2,x:fwd(m,relT_(m)),av:maVi(m)?vAv():mAv(),o:m.o.map(([g,i])=>d.o[g][i])};return{n:isG(m)?gInfo(m).n:d.n,ad:d.ad,ty:d.ty,cr:d.cr,x:m.tx||nmx(isG(m)&&STORY[m.k]?bisT(m.k,d.x[m.x]):d.x[m.x]),av:isG(m)?`<span class="gavs">${gFace(gInfo(m).m[0]||'Maman')}${gFace(gInfo(m).m[1]||'Maman')}</span>`:d.img?`<span class="av" style="overflow:hidden">${d.img()}</span>`:d.cr!=null?`<span class="av" style="overflow:hidden">${face(d.cr)}</span>`:PASS[d.n]?`<span class="av" style="overflow:hidden">${visage(PASS[d.n])}</span>`:d.av?`<span class="av" style="overflow:hidden">${mug(d.av)}</span>`:`<span class="av" style="background:${d.c}">${d.n.match(/[a-zA-ZÀ-ÿ]/)[0].toUpperCase()}</span>`,o:m.o.map(([g,i])=>d.o[g][i])}}
/* ce qui s'affiche dans la conversation : ton message, sa réponse, puis le contexte hors bulle */
function talk(m){const nl=x=>x&&x.replace(/^\((.*)\)$/,'$1');if(m.k==='inv'){const[g,i]=m.o[m.a],w=INVO[g][i][1];return{me:SAYI[g][i],rep:esc(String(m.out).replace(/^«\s*|\s*»$/g,'')),ctx:m.ctx||''}}
 const[g,i]=m.o[m.a],o=MK[m.k].o[g][i],x=SAY[m.k][g*2+i];return x.length===1?{me:x[0],rep:nl(o[4]),ctx:''}:{me:x[0],rep:x[1],ctx:nl(x[2]||o[4])}}
/* groupe : découpe le texte en lignes [auteur, texte] */
const GM=/ajouté Maman|Maman a renommé/;const isG=m=>/^en[LODF]/.test(m.k)||!!GRP[m.k];
/* qui parle : tous les messages d'une même personne partagent un seul fil */
const who1=m=>m.k==='spa'?(isV(m)?VICO:'Enzo'):m.k==='inv'||m.k==='dem'?cName(m.c):vKeys.has(m.k)?maVi(m)?VICO:'Maman':isG(m)?/^en/.test(m.k)?CR[13].n:gInfo(m).id:MK[m.k].n;
const KEEP=12,KALL=90;                                    /* épisodes gardés par personne, et en tout */
/* message à ouvrir pour ce contact : le plus ancien sans réponse, sinon le dernier */
const headOf=k=>{const l=S.msgs.filter(m=>who1(m)===k);return l.filter(m=>m.a==null).at(-1)||l[0]};
const dayT=t=>{if(!t)return'Plus tôt';const d=new Date(t),n=new Date(now()),h=d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),j=Math.round((new Date(n).setHours(0,0,0,0)-new Date(t).setHours(0,0,0,0))/864e5);return(j<1?'Aujourd’hui':j<2?'Hier':d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}))+', '+h};
const gl=x=>nmx(x||'').split('<br>').map(l=>{const q=l.match(/^<b>([^<]+) :<\/b> ?(.*)$/);return q?[q[1],q[2]]:['Enzo',l]});
const gFace=w=>{const i=w==='Enzo'?-1:CR.findIndex(c=>c.n===w);return`<span class="gav">${i>=0?face(i):PASS[w]?visage(PASS[w]):STK[w]&&w!=='Enzo'?mug(STK[w]):w==='Enzo'?visage('enzo'):bFace(w==='Lolo'?1:0)}</span>`};
/* les deux bananes, une par une */
const bFace=i=>portrait(figure('banane'),'#ff9dbd',i?'262 160 380 380':'-10 110 380 380');
const gTxt=x=>{const l=gl(x).filter(q=>!/^(React|Groupe|Lien)$/.test(q[0])).at(-1);return l?l[0]+' : '+l[1]:''};
/* n lignes visibles, puis « untel écrit » si ty ; nw : la dernière ligne vient d'arriver */
function gHtml(x,n=99,ty,nw){const L=gl(x);let o='',p='';L.slice(0,n).forEach(([w,t],i)=>{const a=nw&&i===n-1?' new':'';if(w==='React')return;if(w==='Lien'){o+=lienH(t);p='';return}if(w==='Groupe'){o+=`<p class="gsys${a}">${t}</p>`;p='';return}const f=w!==p,e=L[i+1]?.[0]!==w||i===n-1;o+=`<div class="grow${a}">${e?gFace(w):'<span class="gav no"></span>'}<div>${f?`<b class="gn ${w}">${w}</b>`:''}<div class="bub">${t}</div></div></div>`;p=w});
 const t=ty&&L[n];if(t&&!/React|Groupe|Lien/.test(t[0]))o+=`<div class="grow new">${gFace(t[0])}<div><b class="gn ${t[0]}">${t[0]} écrit…</b><div class="bub dots"><i></i><i></i><i></i></div></div></div>`;return o}
const gReact=(x,n=99)=>{const q=gl(x).slice(0,n).find(l=>l[0]==='React');return q?`<i class="grea">${q[1]}</i>`:''};
/* fait arriver les lignes une par une ; renvoie le temps total */
function gPlay(x,go,t){gl(x).forEach(([w,tx],i)=>{const sy=/React|Groupe|Lien/.test(w);setTimeout(()=>go(i,1),t);t+=sy?420:380+Math.min(900,tx.length*16);setTimeout(()=>{if(go(i+1,0)&&!sy)beep(w==='Lolo'?520:620,.05)},t);t+=160});return t}
const turns0=m=>m.log?m.log:m.a!=null?[talk(m)]:[],turns=m=>vKeys.has(m.k)?turns0(m).map((t,j)=>({...t,rep:t.rep&&(t.dit?t.rep:relR(m,t.rep,j))})):turns0(m);
const lastLine=m=>{const l=turns(m).at(-1),c=m.a!=null&&!m.log?talk(m).ctx:m.ctx;return(isG(m)&&l?.rep?gTxt(l.rep):l?.rep)||c||'Vu'};
const say=(k)=>fresh('nm'+k,NM_[k]);
const nodeOf=m=>{let x=DEEP[m.k][m.nd[0]];for(const j of m.nd.slice(1))x=x.o[j][2];return x};
/* négociation : v = offre en secondes de revenus, k = karma, t = tour, last = dernière offre */
const actX=(n,a)=>n.bk&&(a==='more'||a==='bluff')?[ACT[a][0],a==='more'?3:4]:ACT[a];
const negP=(n,a)=>n.bk?[.95,.85,.45][n.t]??.45:Math.max(.15,Math.min(.9,(a==='bluff'?.5:.78)-n.t*.17+(lvl()===3?.08:lvl()===0?-.08:0)+(S.staff.agent?.1:0)+COTN[cLv()]));
function negOps(m){const n=m.n,cl=['free','long',...(n.d?['true','true']:[])].filter(x=>!n.cl.includes(x));if(n.last||n.t>=3)return n.t>=3||n.last>1?['sign','quit']:['sign','bluff','quit'];const a=n.t?pick(['bluff','more']):'more';return[a,pick(cl)||(a==='more'?'bluff':'more'),'sign']}
function negStart(m){const o=MK[m.k].o[0][0];m.log=[{me:say('open'),rep:VOX[m.k][0]}];m.n={bk:m.k==='voA'?1:0,v:o[1],k:o[2],d:o[5]?1:0,x:'',t:0,last:0,cl:[]};m.n.op=negOps(m)}
const riskT=p=>p>=.7?['','peu risqué']:p>=.5?['neg','risqué']:['neg','très risqué'];
/* les choix affichés en bas, à n'importe quel moment de la discussion */
function optsOf(m){if(CTR.has(m.k))return ctrOpts(m);if(m.k==='inv')return mv(m).o.map((o,i)=>({t:o[0],c:chips(effects(m,o)),can:canOpt(m,i)}));
 const pay=(o,c)=>o[1]>-1e9&&optCash(m,o)>=0||o[1]>-1e9&&S.cash>=-optCash(m,o)?{c,can:true}:{c:[['neg','Pas assez d’argent'],...c],can:false};
 if(m.n)return m.n.op.map(a=>{const n=m.n,x=actX(n,a);if(a==='sign')return{t:'Signer pour '+eur(fee(n.v,m.k)),c:tchips(trend3(['',0,n.k,0,'',n.d,n.x])),can:true};if(a==='quit')return{t:x[0],c:tchips([['pos','Karma +'],['neg','pas de contrat']]),can:true};
  const l=[[x[1]>1?'pos':'neg',x[1]>=3?'offre ×'+x[1]:'offre '+(x[1]>1?'+':'−')+Math.round(Math.abs(x[1]-1)*100)+' %']];if(a==='more'||a==='bluff')l.push(riskT(negP(n,a)));if(x[2])l.unshift(['pos','Karma '+'+'.repeat(step3(x[2],3,7))]);if(a==='true')l.unshift(['pos','pas de casserole']);if(x[3])l.unshift(EXT.R);return{t:x[0],c:tchips(l),can:true}});
 if(m.nd)return nodeOf(m).o.map(q=>{const e=q[2];if(e.r)return{t:q[0],c:tchips([['','la discussion continue']]),can:true};if(e.p){const o=['',...e.ok[0].slice(0,3),'',0,e.ok[0][3]||''],w=pay(['',...e.ko[0].slice(0,3)],[...trend3(o),riskT(e.p)]);return{t:q[0],c:tchips(w.c),can:w.can}}const o=['',e[0],e[1],e[2],'',q[5],e[3]||''],w=pay(o,trend3(o));return{t:nmx(q[0]),c:tchips(w.c),can:w.can}});
 return m.o.map(([g,i],j)=>{const o=MK[m.k].o[g][i],z=g*2+i;if(MK[m.k].quiz)return{t:o[0],c:tchips([['','vrai ou faux ?']]),can:true};if(NEG[m.k]===z)return{t:'Négocier le contrat',c:tchips([['','la discussion continue'],['pos','meilleure offre possible']]),can:true};if(DEEP[m.k]?.[z])return{t:o[0],c:tchips([['','la discussion continue']]),can:true};if(MK[m.k].quiz2)return{t:o[0],c:tchips([['','coupable ?']]),can:true};const w=pay(o,trend3(o.eu?[o[0],-30,...o.slice(2)]:o));return{t:o[0],c:tchips(w.c.length?w.c:[['','sans conséquence']]),can:w.can}})}
/* le message part, la personne écrit, elle répond, puis on apprend la suite ou on continue */
function playTalk(m){const id=m.id,A0=R.anim={id,s:1,g:0},ok=()=>R.anim===A0&&R.app==='gh'&&R.thread===id,go=(s,g=0,ty=0)=>{if(!ok()){if(R.anim===A0)R.anim=null;return 0}A0.s=s;A0.g=g;A0.ty=ty;if(s===4){R.anim=null;if(R.enFire){R.enFire=0;show('gh');setTimeout(()=>{if(S.staff.cousin&&!$('modal').innerHTML)A.fire('cousin')},700);return 1}}show('gh');return 1},c=turns(m).at(-1),end=m.a!=null;A0.end=()=>go(4);
 if(isG(m)&&c.rep){const t=gPlay(c.rep,(g,ty)=>go(2,g,ty),500);setTimeout(()=>go(4),t+(end?600:200));return}
 const w=c.rep?600+Math.min(800,c.rep.length*13):0;
 setTimeout(()=>go(2),400);setTimeout(()=>{if(ok()&&c.rep)beep(620,.06);go(3)},400+w+(c.rep?0:350));setTimeout(()=>go(4),400+w+(end?(c.rep?750:900):350))}
/* première ouverture d'un message du groupe : les lignes arrivent en direct */
function playOpen(m){const id=m.id,A0=R.anim={id,s:5,g:0,ty:0},go=(g,ty,f)=>{if(R.anim!==A0)return 0;if(f||R.app!=='gh'||R.thread!==id){R.anim=null;if(R.app==='gh'&&R.thread===id)show('gh');return 0}A0.g=g;A0.ty=ty;show('gh');return 1};A0.end=()=>go(0,0,1);const t=gPlay(mv(m).x,go,150);setTimeout(()=>go(0,0,1),t)}
/* fin de la discussion : on applique les effets */
function finishTalk(m,o,ctx){retient(m.k,m.o[m.s][0]);const F0=fans(),ad=MK[m.k].ad,n=MK[m.k].n,fx=effects(m,o),c=optCash(m,o);m.a=m.s;S.answered++;if(c>0)earn(c);else S.cash=Math.max(0,S.cash+c);
 if(o[3]>0)spread(optFans(o));else if(o[3]<0)lose(-o[3]*lossM());
 const lost=Math.max(0,F0-fans());
 if(o[2])karma(o[2],'« '+o[0]+' » à '+n);
 if(o[5]&&!S.dirt.some(x=>x.w===o[5])){S.dirt.unshift({w:o[5],t:now()});S.dirt.length=Math.min(6,S.dirt.length)}
 for(const x of o[6]||''){if(x==='L')S.mood.L=now()+18e4;if(x==='F'){S.mood.F=now()+6e5;S.mood.P=0}if(x==='P'){S.mood.P=now()+6e5;S.mood.F=0}if(x==='R'||x==='N')S.later.push({k:m.k,t:x,at:now()+rnd(5,9)*6e4});if(x==='C'&&open_('en'))cote(12);EXT[x]&&fx.push(EXT[x][1])}
 if(c>0&&!S.sw)S.sw=swDe(m.k);if(ad&&c>0){S.bil.P++;S.ads.push(now());if(adsN()>=(has('agent',5)?4:3)){const z=lose(.5*lossM());karma(-3,'Overdose de pubs');fx.push('overdose de pubs : −'+fmt(z)+' abonnés, −3 karma')}}
 if(m.log)m.ctx=ctx||'';m.fx=fx.join(' · ');if(/^en[A-Z]/.test(m.k))enzHook(m,lost);if(m.k==='vpn')S.vno=c>0?0:S.vno+1;HK[m.k]?.(m,m.o[m.s][0],c)}
function negStep(m,a){const n=m.n,V=VOX[m.k],o0=MK[m.k].o[0][0],x=actX(n,a),T=(rep)=>m.log.push({me:say(a),rep});n.t++;
 if(a==='sign'){T(V[5]);return finishTalk(m,['Contrat signé',n.v,n.k,0,'',n.d?o0[5]:undefined,n.x],o0[4])}
 if(a==='quit'){T(n.last?V[4]:'Dommage. On aurait fait de belles choses.');return finishTalk(m,['Contrat refusé',0,3,0,'',undefined,''],'Pas de contrat, mais la tête haute.')}
 if(a==='more'||a==='bluff'){const p=negP({...n,t:n.t-1},a);if(Math.random()<p){n.v*=x[1];T(V[n.t%2?1:2])}else if(Math.random()<.55+COTN[cLv()]){n.last=1;T(V[3])}else{T(V[4]);return finishTalk(m,['Négociation ratée',0,a==='bluff'?-3:0,0,'',undefined,''],a==='bluff'?'Ils ont appelé l’autre marque. Elle n’existe pas.':'Tu as trop tiré sur la corde.')}}
 else{n.cl.push(a);n.v*=x[1];n.k+=x[2]||0;if(a==='true')n.d=0;if(x[3])n.x+=x[3];T(fresh('cl'+a,CLR[a]))}
 if(n.t>=3&&!n.last)n.last=2;m.n.op=negOps(m)}
function nodeStep(m,j){const q=nodeOf(m).o[j],e=q[2];if(e.r){m.log.push({me:nmx(q[1]),rep:nmx(e.r)});m.nd.push(j);return}
 let f=e,rep=q[3],ctx=q[4],d=q[5];if(e.p){const w=Math.random()<e.p?e.ok:e.ko;[f,rep,ctx,d]=w}m.log.push({me:nmx(q[1]),rep});finishTalk(m,[q[0],f[0],f[1],f[2],'',d,f[3]||''],ctx)}
/* o.eu : un vrai prix en euros, toujours le même */
const optCash=(m,o)=>o.eu?-o.eu:o[1]<=-1e9?-enzP()*(o[1]<=-1e10?10:1):o[1]>0?(MK[m.k].ad?fee(o[1],m.k):Math.max(5,cashR()*o[1])):o[1]<0?-Math.max(5,-cashR()*o[1]):0;
const optFans=o=>Math.max(5+S.peak*.002,rateAll(0)*o[3]);
function canOpt(m,i){const o=mv(m).o[i];if(!o)return false;if(m.k==='inv')return!(colBloc(m.c)&&o[1]!=='no'&&o[1]!=='rude');return optCash(m,o)>=0||S.cash>=-optCash(m,o)}
function effects(m,o){if(m.k==='inv')return({go:['Abonnés +','2 min 30 de tournage',...(on('sc')?['scandale : '+rkT(CR[m.c].rk)]:[])],pay:['Argent +','Abonnés +','− une chance sur deux de refus'],no:['− pas de vidéo ensemble'],rude:['Karma −']})[o[1]];
 const r=[],c=optCash(m,o);if(c)r.push((c<0?'−':'+')+eur(Math.abs(c)));if(o[3]>0)r.push('+'+fmt(optFans(o))+' abonnés');if(o[3]<0){const n=fans()*-o[3]/100*lossM();r.push(n<1?'mal vu':'−'+fmt(n)+' abonnés')}if(o[2])r.push((o[2]>0?'+':'−')+Math.abs(kGain(o[2])).toLocaleString('fr-FR',{maximumFractionDigits:1})+' karma');if(o[5])r.push('compromettant');return r}
function push(m,quiet){S.msgs.unshift({id:'m'+now()+m.k,a:null,out:'',fx:'',...m});{const N=S.msgs[0],kn=who1(N);N.at=now();if(vKeys.has(N.k))N.ag=S.staff.agent?'V':'M';if(MK[N.k]?.w)Object.assign(N,{a:0,s:0,log:[],u:1});let c={},t=0;
 /* une phrase déjà dite par la même personne sort de l'historique, pour ne jamais se lire deux fois */
 S.msgs=S.msgs.filter((x,i)=>{if(!i||x.a==null)return true;const w=who1(x)+(x.k==='spa'?'*':'');if(who1(x)===kn&&x.k===N.k&&x.x===N.x&&x.c===N.c)return false;c[w]=(c[w]||0)+1;return c[w]<=KEEP&&++t<=KALL})}if(quiet)return;const d=mv(S.msgs[0]);if(/^(bp[A-Z]|en[OD])/.test(m.k)&&on('ra'))feed(m.k[0]==='b'?1:13,m.k[0]==='b'?'SPOTTED : @{n}. J’ai une photo. J’ai une question. J’attends une réponse 💦':['On a parlé de @{n} dans la nouvelle vidéo. Avec amour. Et une banane','Nouvelle vidéo : on refait @{n} de mémoire. C’est très ressemblant et très faux','Lolo a une théorie sur @{n}. Elle dure 48 minutes'][freshI('bn',[0,1,2])],{m:S.msgs[0].id,ph:m.k[0]==='b'?(/[{]ph([0-9])[}]/.exec(MK[m.k].x[m.x||0])||[])[1]:undefined,rp:reacs(2,[1,13],.5)});notify(d.av,isG(S.msgs[0])?(S.msgs[0].k[0]==='e'?CR[13].n:d.n):d.n,isG(S.msgs[0])?gTxt(d.x):plain(d.x||T0M),'gh');if(R.app!=='gh')return;if(!R.thread)return show('gh');
 /* tu lis déjà ce fil et tu avais répondu : le message arrive sous tes yeux */
 const cu=S.msgs.find(x=>x.id===R.thread);if(cu&&cu.a!=null&&!R.anim&&who1(cu)===who1(S.msgs[0]))openT(S.msgs[0])}
function openT(m){R.thread=m.id;if(isG(m)&&m.a==null&&!m.log&&!(R.rd=R.rd||{})[m.id]){R.rd[m.id]=1;playOpen(m)}show('gh')}
function msg(k){const ti=tier();if(!k){const ok=MSG.filter(m=>!inconnu(m.k)&&!(m.k==='vpn'&&S.deal.np)&&!(m.k==='cous'&&!S.staff.cousin)&&!(m.k==='card'&&(S.cans<4||S.deal.am))&&ti>=m.t[0]&&ti<=m.t[1]&&(!m.kr||S.karma>=m.kr[0]&&S.karma<=m.kr[1])&&!S.msgs.filter(x=>x.k!=='spa').some((x,i)=>x.k===m.k&&(x.a==null||i<14))),ads=ok.filter(m=>m.ad),oth=ok.filter(m=>!m.ad);
  /* plus on est connu, plus les marques écrivent */
  const pool=ads.length&&(Math.random()<.18+ti*.09||!oth.length)?ads:oth;if(!pool.length)return;k=oldest(pool.map(m=>m.k));if(S.staff.agent&&VNO[k]&&Math.random()<(k==='sav'||k==='luxe'?.12:.45))return vnoGo(k)}
 const d=MK[k];push({k,x:freshI(k+'x',d.x),o:shuffle(d.o.map((g,i)=>[i,i===1&&NEG[k]!=null&&Math.random()<.7?NEG[k]-2:freshI(k+i,g)]))})}
/* un créateur ne repropose rien pendant votre tournage, ni juste après : 45 minutes de pause, et seulement une fois la discussion d'après vidéo terminée */
const relance=i=>!enCol(i)&&!S.cola.some(c=>c.i===i)&&!(now()-(S.der[i]||0)<COLCD)&&!S.apq.some(q=>MK[q.k]?.cr===i)&&!S.msgs.some(m=>m.a==null&&(m.k==='inv'?m.c===i:MK[m.k]?.cr===i));
function invMsg(){const F=fans(),l=CR.map((_,i)=>i).filter(i=>!CP[i]?.no&&!(i===3&&S.pr.fall)&&(CR[i].f<F*3||CP[i]?.ouvert)&&CR[i].f>F*.004&&(i!==13||S.enz.st>=6)&&!(S.ccd[i]>now())&&!hot(i)&&relance(i));if(!l.length)return msg();if(Math.random()>yesP())return msg();push({k:'inv',c:pick(l),x:freshI('inv',INV),o:INVO.map((g,i)=>[i,freshI('io'+i,g)])})}
function invAnswer(m,w){const c=CR[m.c];if(w==='no'){S.ccd[m.c]=now()+3e5;return'« Pas de souci, une prochaine fois ! »'}if(w==='rude'){karma(-4,'Méprisé '+c.n);S.ccd[m.c]=now()+COLCD;return'« Capture d’écran enregistrée. »'}
 if(w==='pay'){if(Math.random()<.5){S.ccd[m.c]=now()+9e5;return'« Ah. Je pensais que c’était pour s’amuser. »'}const f=fee(40);earn(f);colPret(m.c,c.s,pick(CON[c.s]).replace('{c}',c.n));return'« OK pour '+eur(f)+'. Mais c’est toi qui apportes les chips. »'}
 colPret(m.c,c.s,pick(CON[c.s]).replace('{c}',c.n));return'« Génial, je suis déjà en bas de chez toi. »'}
const libre=i=>CR[i].f<fans()||!!CP[i]?.ouvert;
const dit=i=>'« '+fresh('cp'+i,CP[i].l)+' »';
/* une collab acceptée attend sur SkipAd, avec les autres vidéos à faire : on la lance quand on veut. Trois en attente au maximum, une seule par créateur ; on peut en tourner plusieurs en même temps */
const COLX=3,/* ce créateur tourne déjà avec toi */enCol=i=>S.cols.some(c=>c.i===i),colBloc=i=>S.cola.length>=COLX||enCol(i)||S.cola.some(c=>c.i===i);
function colPret(i,s,t,ch=bestCh(s),plus){S.cola.push({i,s,t,ch,...plus});S.der[i]=now();S.msgs=S.msgs.filter(m=>!(m.k==='inv'&&m.c===i&&m.a==null&&m.id!==R.thread));chime()}
const colLieu=ch=>'Votre vidéo est prête à tourner sur SkipAd. Lance-la quand tu veux, elle sortira sur '+chName(S.ch[ch]||S.ch[0])+'.';
function startCol(i,s,t,ch=bestCh(s)){R.mv='c'+i;S.cols.push({i,s,t,ch,h:S.home,ok:s===CR[i].s?1:0,r:COLT});mtPrend();S.der[i]=now();S.msgs=S.msgs.filter(m=>!(m.k==='inv'&&m.c===i&&m.a==null&&m.id!==R.thread));S.lastPost=now();chime()}
function colEnd(c,q){const x=CR[c.i];
 const hc=S.ch[c.ch]||S.ch[0];let f=colF(c.i,c.s,hc);S.cols=S.cols.filter(z=>z!==c);if(c.z){const z=S.enz;f=Math.max(z.lost*enzV().retour,fans()*.12)*c.z;z.st=6;z.b=Math.max(1,CR[B].f);z.lost=0}if(c.pt)f=fans()*c.pt;if(c.au)f*=.7+.05*ef('casting');gain('sa',f);hc.f+=f;learn(hc,c.s);S.cg[c.i]=(S.cg[c.i]||0)+f;if(!c.z&&on('sc')&&Math.random()<rkOf(c.i,c.s))S.sched.push({i:c.i,at:now()+rnd(6,25)*6e4});S.rel[c.i]=(S.rel[c.i]||0)+1;S.ccd[c.i]=now()+COLCD;S.der[c.i]=now();S.colls++;S.lastPost=now();S.vlist.unshift({t:c.t,f,c:0,h:c.h??S.home,m:'shock',d:c.i,q:S.ch.indexOf(hc)});S.vlist.length=Math.min(60,S.vlist.length);
 if(c.s==='drama')karma(-4,'Vidéo clash avec '+x.n);if(c.s==='sérieux')karma(2,'Vidéo sérieuse avec '+x.n);AFT[c.i]?.();if(!c.z)apres(c.i,c.t);if(q)return;chime();notify('sa',`Vidéo avec ${x.n} : +${fmt(f)}`,(c.ok?'':'Ce n’était pas trop son style. ')+pick(COLF));if(c.z&&!R.live)sheet(`<div class="conf">${mk(28,i=>`<i style="left:${i*3.6}%;background:${pick(['#ffd23e','#f2b705','#e8553d'])};animation-delay:${rnd(0,.9).toFixed(2)}s"></i>`)}</div><h2>Banane Studio et toi, enfin réunis</h2><div style="border-radius:18px;overflow:hidden;aspect-ratio:16/9">${room(S.home,{mood:'smile',duo:13,vb:WIDE})}</div><p>« ${c.t} » : <b>+${fmt(f)} abonnés</b>. Plus que tout ce que leurs piques t’avaient coûté.</p><p class="note">Tu peux maintenant les inviter comme les autres créateurs.</p><button class="btn big" data-a="shut">Banane.</button>`);if(R.app==='sa'||R.app==='gh'&&!R.thread&&!$('modal').innerHTML)show(R.app)}
