/* ========== MÉTIERS : chaque employé fait un geste du jeu à ta place ==========
   Ce que produit une personne n'arrive plus tout seul : ça s'accumule (S.pot), et c'est son geste qui le rapporte.
   Recruter = le geste revient plus souvent. Former = il est plus rapide et plus réussi.
   Le geste fait par le joueur rapporte toujours plus que le même geste fait par l'équipe. */

/* [secondes entre deux gestes au début, minimum possible] */
const AU={cousin:[3.2,.8],stage:[5,.7],ferme:[6,2],cm:[20,5],agent:[40,10],algo:[10,4],modo:[4,.8],monteur:[40,5],photo:[30,8],casting:[480,150]};
const AUL={stage:.92,ferme:.92,cm:.92};                    /* à chaque niveau : geste un peu plus rapide, et jamais moins rentable */
const auT=(k,L=tl(k),n=S.staff[k]||1)=>{const[b,m]=AU[k];return Math.max(m,b*(AUL[k]||.88)**ef(k,L)/(1+.12*(n-1)))};
const POT=1800;                                            /* au-delà de 30 min sans geste, le surplus est perdu */
/* réglages qui dépendent du niveau */
const auV=(L=tl('monteur'))=>.5+.06*ef('monteur',L),                     /* part rapportée par une vidéo lancée par le monteur */
 auI=(L=tl('mini'))=>.5+.1*ef('mini',L),                              /* chance que le miniaturiste choisisse la meilleure idée */
 auP=(L=tl('photo'))=>.1+.05*ef('photo',L),                            /* chance d'une photo parfaite de Camille */
 auR=(L=tl('photo'))=>Math.max(.05,.5-.045*ef('photo',L)),             /* chance qu'elle la rate : une sur deux au début, une sur vingt à la fin */
 AUPV=.75,                                                 /* ses photos rapportent moins que les tiennes, même parfaites */
 auA=(L=tl('agent'))=>.6+.03*ef('agent',L),auAt=(L=tl('agent'))=>Math.max(60,300*.85**ef('agent',L)), /* part du prix, secondes avant de signer */
 auB=(L=tl('mini'))=>L>=1?1.2:1;                    /* ce que ses idées rapportent en plus */

/* Numéro 7 travaille pour l'appli en tendance ; les autres pour la leur */
const netK=k=>k==='algo'&&S.trend.e>now()&&S.trend.p!=='ba'&&open_(S.trend.p)?S.trend.p:SK[k][3];
/* production d'un métier, par seconde : des abonnés, ou des euros pour Basement */
const prodA=k=>{const s=SK[k],n=S.staff[k]||0,p=netK(k),v=force(k)*s[5]*trM(k)*(1+(S.offb||0))*gearM(p);return p==='ba'?mon('ba')||k==='agent'?v*baB()*(1+dealV()+codeV()):0:v*glob()*buff(p)};
/* la part des revenus qui attend un geste de l'équipe de Basement */
const teamA=()=>mon('ba')?teamC()*(1+dealV()+codeV()):0;
/* l'équipe a besoin d'un patron : si tu ne touches à rien pendant 3 minutes, elle travaille moitié moins */
const PATRON=18e4,present=()=>now()-(R.toi||0)<PATRON;
function pots(dt){if(!present())dt/=2;for(const s of STAFF){const k=s[0];if(!S.staff[k]){delete S.pot[k];continue}const v=prodA(k);if(v)S.pot[k]=Math.min((S.pot[k]||0)+v*dt,v*POT)}}
/* vide ce qu'un métier a accumulé, et le rapporte */
function rel(k,part=1,x=1){const v=(S.pot[k]||0)*part;if(!v)return 0;S.pot[k]-=v;if(SK[k][3]==='ba')earn(v*x,k==='modo'?'ba':'pub');else gain(netK(k),v*x);return v*x}

const auto=k=>S.staff[k]&&!S.nomo[k];
const PAUSE=new Set(['photo','casting','cm','agent']);   /* ceux qu'on peut mettre en pause */
const libreE=()=>!$('modal').innerHTML;

/* ---------- Goldfish : ce que l'équipe rapporte, en bleu ---------- */
function vuGf(v){if(R.app==='gf'&&v)flGf(v,'#bfe3ff')}
/* la jauge du bocal ne dépend que des doigts du joueur : même difficulté du début à la fin, quelle que soit l'équipe.
   HTAP : ce qu'un appui ajoute, en % · HBAS : ce qu'elle perd par seconde */
const HTAP=2.5,HBAS=5;

/* ---------- SkipAd ---------- */
function auVid(){const c=cur();if(!c.id.length)ideas(c);let l=c.id.filter(x=>x.s!=='drama'||cat(c)==='drama');if(!l.length)l=c.id;
 const g=x=>vidGain(1,c,x.s).f,best=[...l].sort((a,b)=>g(b)-g(a))[0],ia=iaMini(),x=ia||S.staff.mini&&Math.random()<auI()?best:pick(l),de=ia&&Math.random()<iaDerive();
 mtAdd({i:R.fmt===2?2:1,t:de?IADER[freshI('iad',IADER)]:x.t,s:x.s,au:1,...(de?{de:Math.random()<.5?.4:1.8}:{})});ideas(c);if(R.app==='sa'&&libreE())show('sa')}
/* ---------- Envy ---------- */
function auPhoto(){const L=tl('photo'),r=Math.random(),q=r<auP()?3:r<1-auR()?1.5:.3,s=selfieN(),f=picGain(q)*AUPV;S.film--;S.pics++;gain('en',f);const v=f+rel('photo');S.lastPic=now();
 if(q>1&&S.cote<15+3.5*L)cote(q===3?3:1.2);S.posts.unshift({t:now(),s,q,f:v,c:picn(s)});S.posts.length=Math.min(120,S.posts.length);
 if(R.app==='en'&&$('res')&&!R.sf)auMontre(S.posts[0],who('photo')+' : '+(q===3?'photo parfaite':q>1?'jolie photo':'photo ratée')+' +'+fmt(v))}
/* sur Envy, on la voit travailler : flash, sa photo, sa tête dans le coin, puis ton prochain selfie revient */
/* le community manager : une photo à chaque geste. Ton profil n'en garde qu'une par minute, pour ne pas noyer les tiennes */
function cmPhoto(v,n){if(!v||!open_('en'))return;const s=selfieN(),p={t:n,s,q:1.5,f:v,c:'« Force à toi. » (écrit par ton community manager)'};if(!(R.cmP>n)){R.cmP=n+6e4;S.posts.unshift(p);S.posts.length=Math.min(120,S.posts.length)}
 if(R.app==='en'&&$('res')&&!R.sf&&!canOn()&&libreE()&&!(R.cmV>n)){R.cmV=n+8e3;auMontre(p,'Ton community manager : +'+fmt(v),'cm')}}
function auMontre(p,t,q='photo'){const i=$('sfi'),v=$('vf');if(!i||!v)return;const x=i.innerHTML,c=$('res').textContent;i.innerHTML=sfPho(p);v.classList.remove('flash');void v.offsetWidth;v.classList.add('flash');$('res').textContent=t;const m=document.createElement('span');m.className='aut';m.innerHTML=visage(q);v.append(m);beep(900,.05);
 setTimeout(()=>{m.remove();if($('sfi')!==i||R.sf)return;i.innerHTML=x;$('res').textContent=c},2200)}
/* ---------- Basement ---------- */
function auDon(){const l=R.live,e=view.querySelector('#stage .don'),h=mon('ba');let v;if(h){v=l.pool*.02*(.5+.08*ef('modo'));l.pool-=v;earn(v,'ba');v+=rel('modo',.12);l.c+=v}else{v=Math.max(1,liveRate());gain('ba',v);l.f+=v}
 if(R.app==='ba'&&e){float(parseFloat(e.style.left)/100*$('stage').clientWidth,parseFloat(e.style.top)/100*$('stage').clientHeight,'+'+(h?eur(v):fmt(v)),'#bfe3ff');e.remove()}}
/* ---------- collabs ---------- */
function auCol(){const l=CR.map((_,i)=>i).filter(i=>libre(i)&&!CP[i]?.no&&!CP[i]?.p&&i!==13&&!(i===3&&S.pr.fall)&&!(S.ccd[i]>now())&&!hot(i)&&CR[i].rk<=.06),v=i=>colF(i,CR[i].s,S.ch[bestCh(CR[i].s)]);if(!l.length)return;
 const i=pick(l.sort((a,b)=>v(b)-v(a)).slice(0,3)),s=CR[i].s;if(Math.random()>yesP()){S.ccd[i]=now()+3e5;return}
 startCol(i,s,pick(CON[s]).replace('{c}',CR[i].n));S.cols.at(-1).au=1;notify('sa','Tournage avec '+CR[i].n,'Ton agent de casting a tout organisé.')}
/* ---------- Ghosted ---------- */
const lu=m=>R.app==='gh'&&R.thread===m.id;
const optL=m=>m.o.map(([g,z],i)=>({i,o:MK[m.k].o[g][z]}));
function auRep(m,x,o,ctx){m.s=x.i;m.a=x.i;const t=talk(m);m.a=null;m.log=[{me:t.me,rep:t.rep}];finishTalk(m,o,ctx)}
function auAg(m){const c0=S.earned;if(CTR.has(m.k)){m.n=negNew(m);m.n.v*=auA();ctrStep(m,0)}else{const x=optL(m).filter(x=>x.o[1]>0&&x.o[2]>=-3&&!(x.o[3]<0)&&!x.o[5]).sort((a,b)=>b.o[1]-a.o[1])[0];if(!x)return m.cm0=1;const o=[...x.o];o[1]*=auA();auRep(m,x,o,'')}
 m.ctx='Signé par Agent Genhar. Il a gardé sa part.';notify('@agent',MK[m.k].n+' : Genhar a signé','+'+eur(Math.max(0,S.earned-c0))+'. En négociant toi-même, tu aurais eu plus.','gh')}
const bonAd=m=>MK[m.k]?.ad&&m.a==null&&!m.n&&!m.nd&&!m.cm0&&!LOUCHE.has(m.k)&&!DLV[m.k]&&!/^(rv|vo|sa[A-Z]|ca[A-Z]|cb[A-Z])/.test(m.k);

/* ---------- la boucle des gestes ---------- */
function autoTick(dt,n=now()){const T=R.au=R.au||{},due=k=>{if(!auto(k)){T[k]=undefined;return 0}T[k]=(T[k]??auT(k))-dt;if(T[k]>0)return 0;T[k]=auT(k);return 1};
 /* quand le joueur a rempli la jauge, l'équipe en profite aussi */const B=R.buzz>n?1.5:1;let v=0;for(const k of['cousin','stage','ferme'])if(due(k)){v+=rel(k,1,B);if(k==='cousin'&&R.app==='gf'&&S.gev<99)S.gev++}vuGf(v);
 if(due('cm'))cmPhoto(rel('cm'),n);if(due('algo'))rel('algo');if(due('agent'))rel('agent');
 if(R.live&&!R.live.sp&&due('modo'))auDon();
 /* les monteurs libres prennent tes vidéos d'abord. S'il en reste, la miniaturiste leur choisit une idée */
 if(!R.mtA&&open_('sa')&&mtAttend()&&mtLibre()>0){mtPrend();if(R.app==='sa'&&libreE())show('sa')}
 if(!R.mtA&&open_('sa')&&R.live?.sp!=='zev'&&S.staff.mini&&mtLibre()>0&&due('monteur'))auVid();
 if(auto('photo')&&open_('en')&&S.film>=FILM()&&!R.sf&&due('photo'))auPhoto();
 if(on('col')&&!S.cols.some(c=>c.au)&&!S.crisis&&due('casting'))auCol();
 if(!R.anim&&!S.crisis&&!R.live&&!(T.gh>n)){T.gh=n+2e3;
  if(auto('agent')&&adsN()<2){const m=S.msgs.find(m=>bonAd(m)&&n-m.at>auAt()*1e3&&!lu(m));if(m)auAg(m)}}}

/* ---------- ce que Humbled raconte ---------- */
const sec=s=>s<10?fmt(s,1)+' s':dur(s).replace(' min 00',' min'),pct=x=>Math.round(x*100)+'\u00a0%';
/* un métier = un geste = un gain. Ce que rapporte chaque geste : [son nom, les secondes entre deux] */
const GESN={cousin:'par vidéo',stage:'par vidéo',ferme:'par clic',monteur:'par vidéo',mini:'par vidéo',photo:'par photo',modo:'par don',cm:'par photo',agent:'par appel',algo:'par coup'};
const gesT=(k,L)=>k==='photo'?Math.max(FILMT(),auT(k,L)):k==='monteur'||k==='mini'?FORM[1][1]*vT()/Math.max(1,Math.min(MTEQ,mtNb())):auT(k,L);
const gesG=(k,L=tl(k),n=S.staff[k]||1)=>{const s=SK[k],v=force(k,n)*s[5]*trM(k,L)*gearM(s[3])*(s[3]==='ba'?1:glob())*gesT(k,L);return k==='modo'?Math.max(v,livePool()*.02*(.5+.08*ef(k,L))):v};
const gesV=(k,L,n)=>'+'+(SK[k][3]==='ba'?eur(gesG(k,L,n)):(v=>fmt(v,v<20?1:0))(gesG(k,L,n)));
/* l'explication complète, sur sa fiche et au recrutement */
const GESL={
 cousin:'Poste sur Goldfish à ta place.',
 stage:'Poste sur Goldfish à ta place.',
 monteur:'Monte les vidéos SkipAd que tu choisis, sinon celles de ta miniaturiste. 5 monteurs maximum.',
 photo:'Prend une photo sur Envy quand ton stockage est plein. Les tiennes rapportent plus.',
 casting:'Invite un créateur et organise la collab. Évite les créateurs risqués.',
 mini:'Choisit une idée et sa miniature pour tes monteurs libres. Tes choix rapportent plus.',
 modo:'Ramasse les dons pendant tes lives. Sans live, ses dons t’attendent.',
 cm:'Publie des photos de toi sur Envy, même quand tu dors.',
 agent:'Signe les bons sponsos de Ghosted si tu ne réponds pas. Jamais les louches.',
 ferme:'400 téléphones qui cliquent sur tes vidéos Goldfish.',
 algo:'Pousse l’appli qui est en tendance.'};
/* ce qu'une formation change dans le geste : [nom, valeur selon le niveau] */
const GESF={
 cousin:['Une vidéo toutes les',L=>sec(auT('cousin',L))],stage:['Une vidéo toutes les',L=>sec(auT('stage',L))],
 monteur:['Une idée de ta miniaturiste rapporte',L=>pct(auV(L))+(L===tl('monteur')?'':' des tiennes')],photo:['Photos réussies',L=>pct(1-auR(L))],casting:['Une collab toutes les',L=>sec(auT('casting',L))],
 mini:['Bonne idée',L=>pct(auI(L))],modo:['Un don toutes les',L=>sec(auT('modo',L))],cm:['Une photo toutes les',L=>sec(auT('cm',L))],agent:['Part du prix obtenue',L=>pct(auA(L))],
 ferme:['Un clic toutes les',L=>sec(auT('ferme',L))],algo:['Un coup de pouce toutes les',L=>sec(auT('algo',L))]};
