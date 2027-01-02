/* ---------- la capsule du haut ---------- l'objectif en cours : qui le donne, quoi faire, et à droite l'avancée. Ce n'est qu'un indicateur : on n'appuie jamais dessus.
   Le bout droit change de forme. f : p anneau en % · x anneau avec un compte · e anneau en morceaux, un par chose à faire (jusqu'à 10) · t temps restant · j jauge d'argent · c case
   Une quête : k (étape), g (la quête entière), w (les têtes), t et s (les deux lignes), v sur n, a (l'appli où ça se passe), lg (place dans la frise)
   Quand une notification arrive, la même capsule s'étire pour la montrer, puis reprend sa forme : là, on peut toucher */
const H={k:'',o:null,blue:0};
const hab=(t,v,n,a='gf')=>({f:'p',t,s:fmt(Math.min(v,n))+' sur '+fmt(n)+' abonnés',v,n,a}),
 hnb=(t,v,n,s,a)=>({f:n===1?'c':n>10?'x':'e',t,s,v:Math.min(n,Math.floor(v)),n,a}),
 hun=(t,s,a)=>({f:'c',t,s,a,v:0,n:1}),
 hou={ho:'Hoarder',light:'Hoarder',mic:'Hoarder',cam:'Hoarder',hu:'Humbled',stage:'Humbled',form:'Humbled',ev:'Oxybed',pj:'Bankrupt'},
 hach=(t,p,a)=>({f:'j',t,s:S.cash>=p?'Tu as assez ! Sur '+hou[a]:'Prix : '+eur(p),v:Math.max(0,S.cash),n:p,a}),
 hpay=p=>monOk(p)?hun('Fais-toi payer',R.app===p?'Touche « Activer »':'Sur '+P[p].n,p):hab('Fais-toi payer',S.f[p],monS(p),p),
 hlog=(i,t)=>S.home+1>=i?hach(t,HOME[i][2],'ev'):hnb(t,S.home,i,'Un logement à la fois','ev');
/* un projet pas encore commencé, ou qui attend quelque chose */
const HPJ=['Écris un livre','Ouvre un restaurant','Lance ta marque','Monte ton équipe'],HPF=['Ton livre','Ton restaurant','Ta marque','Ton équipe'];
function hpj(){const i=S.pj.i,x=pjs();if(!pjc())return null;if(x?.w)return{...hpS(),f:'t',v:x.w*S.pj.w-(S.pj.e-now())/1e3,n:x.w*S.pj.w};
 return pjOpen()&&on('pj')?hun(HPJ[i],'Sur Bankrupt','pj'):S.peak>=pjc().at?hun(HPJ[i],'Quelqu’un va t’écrire','gh'):hab(HPJ[i],S.peak,pjc().at)}
/* les étapes de chaque projet, dans l'ordre de PJ */
const HPE=[[['Choisis ton livre','Un éditeur insiste'],['Trouve qui écrit','Pas toi, si possible'],['Le livre s’écrit','On entend un frigo'],['Paie l’imprimeur','Il te connaît'],['Prends 4 photos','Montre la couverture'],['Sors 2 vidéos','Annonce la sortie'],['Signe tes livres','900 fans, un stylo']],
 [['Choisis le concept','Ton associé insiste'],['Choisis le chef','Il sait cuisiner. Peut-être'],['Choisis le lieu','Avec des murs'],['Paie les travaux','L’enseigne est énorme'],['Sors 3 vidéos','Annonce l’ouverture'],['Fais un live','Filme l’inauguration'],['La file s’allonge','On cherche le sel'],['Décide vite','Trois semaines plus tard']],
 [['Choisis un produit','Trois échantillons'],['Choisis la qualité','Ou pas'],['Paie l’usine','Un million d’un coup'],['Sors 4 vidéos','L’air de rien'],['Prends 8 photos','Avec le produit'],['Les camions partent','Ils klaxonnent'],['Plus de stock','Décide vite']],
 [['Choisis le jeu','Pour t’entraîner'],['Choisis l’équipe','Ils ne dorment pas'],['Choisis le coach','Il crie fort'],['Paie la salle','Lumières bleues'],['Fais 2 lives','Présente l’équipe'],['L’équipe s’entraîne','Clic clic clic'],['Joue la finale','Contre Clavier']]];
function hpS(){const i=S.pj.i,s=S.pj.s,x=pjs(),n=pjc().st.length-1,[t,p]=x.fin?['Regarde le bilan','C’est fini']:HPE[i][s];return{k:'p'+i+'.'+s,g:'p'+i,w:[],t,s:p,a:'pj',lg:s?x.fin?'fin':'mil':'deb'}}
function hudPj(){const x=on('pj')&&pjc()?pjs():null;if(!x||x.w)return null;const o=hpS();
 return x.p?{...hach(o.t,pjCost(),'pj'),...o}:x.j?{...hnb('',pjN(),x.n,'',x.j),...o,a:x.j}:{...hun('','','pj'),...o}}
/* les missions avec d'autres : les têtes concernées, puis une phrase par étape */
const HQ={pix:[['clavier','papy','fourchette'],['Réponds au groupe','Guerre des pixels'],['Sauve le dessin','Guerre des pixels']],tub:[['titouan'],['Tourne le clip','Budget : 14 €'],['Le titre grimpe','Titouan joue du triangle']],foo:[['frerot','biceps','leo'],['Trouve 4 joueurs','Le match de foot'],['Parle à l’équipe','Le match de foot'],['Gagne le match','Avec les pieds']],rac:[['presse'],['Sors 3 vidéos','La course au n° 1']],
 zev:[['zero','lola','chouquette'],['Réponds au groupe','Le Grand Direct'],['Fais le live','Pour la bonne cause'],['Tiens tes promesses','Tu as promis']],tro:[['presse','maxi','fourchette','enzo'],['Ta trottinette','Choisis-la bien'],['Réponds au groupe','Règle : rester poli'],['Tombe 40 fois','Devant la caméra'],['Réponds à Pif','Une info est fausse','pif'],['Fais-toi porter','Jean-Biceps t’entraîne','biceps'],['Passe les essais','Avec un panier'],['Gagne la course','60 000 places'],['Lis ton message','C’est le PDG']],
 mam:[['maman','enzo','mamie'],['Filme la fête','Sur Goldfish'],['Réponds au groupe','Mamie est en tendance']],cha:[['voisine','gardien'],['Cherche le chat','Une vidéo à tourner'],['Lis le message','On l’a vu passer'],['Réponds vite','Il aime la saucisse']],clb:[['papy','piscine','chouquette'],['Aide les copains','2 vidéos sur SkipAd'],['Réponds au groupe','Ils pleurent de joie']],mai:[['lola','clavier','maxi'],['Montre la maison','2 photos sur Envy'],['Réponds au groupe','La vaisselle, encore'],['Tournez ensemble','2 vidéos sur SkipAd'],['Réponds au groupe','Qui a fini le lait ?']]};
function hudQ(){const q=S.q,x=qs();if(!x||!HQ[q.k])return null;if(x.fin)return H.o?.g==='q'+q.k?{...H.o,wait:1}:null;
 const h=HQ[q.k],[t,s,w]=h[q.s+1]||[QST[q.k].n,''],b={k:'q'+q.k+q.s,g:'q'+q.k,w:w?[w]:q.k==='rac'&&q.c===7?['biceps']:h[0],t,s,a:qApp()},l=R.live;
 if(x.live&&l?.sp===x.live)return x.live==='pix'||x.live==='zev'?{...b,f:'p',v:W.purse(),n:100}:{...b,f:'t',v:(x.live==='race'?70:65)-(l.e-now())/1e3,n:x.live==='race'?70:65};
 if(x.j)return{...hnb('',qN(),x.n,'',x.j),...b,...(x.n>=1e3?{f:'p',s:fmt(qN())+' sur '+x.n.toLocaleString('fr-FR')+' vidéos'}:{}),...(q.e?{s:'Encore '+dur(Math.max(0,(q.e-now())/1e3))}:{})};
 if(x.w)return{...b,f:'t',v:x.w-(q.e-now())/1e3,n:x.w};
 if(x.prom)return{...hnb('',(q.pr||[]).filter(z=>z===2).length,(q.pr||[1]).length,'',''),...b};
 if(x.vid){const p=S.mt.find(p=>p.qv&&p.qv.sp==null);if(p)return{...b,s:'En montage',f:'p',v:FORM[p.i][1]-p.r,n:FORM[p.i][1]};if(mtPlein())return{...hun('','',''),...b,s:'Attends une place libre'}}
 return{...hun('','',''),...b}}
/* combien de vidéos du même genre comptent déjà, sur 3 : on regarde combien il en manque */
const styN=()=>{const c=S.ch[0],x={...c.x},k=lean(c).k;for(let m=0;m<3;m++){if(cat({x}))return 3-m;for(const s in x)x[s]*=.85;x[k]++}return 0};
/* une recrue est en route : l'anneau suit son arrivée */
const hRec=(k,t)=>enRec(k)?{f:'t',t,s:'En route',v:S.trs[k].t-S.trs[k].r,n:S.trs[k].t}:null;
const hform=()=>S.trs.cousin&&!enRec('cousin')?{f:'t',t:'Forme Enzo',s:'En formation',v:S.trs.cousin.t-S.trs.cousin.r,n:S.trs.cousin.t,a:'form'}:hach('Forme Enzo',trCost('cousin'),'form');
/* une appli qui arrive par un message : on lit le message, on l'installe, on fait la chose. Trois arcs, un par geste */
const hdit=k=>S.msgs.some(m=>m.k===k),hlu=k=>S.msgs.some(m=>m.k===k&&!m.u);
const hlien=(g,app,msg,fin,qui='Enzo')=>({g,...(gOn(app)?{k:g+'.2',v:2,n:3,f:'e',...fin}:hdit(msg)&&hlu(msg)?{k:g+'.1',v:1,n:3,f:'e',t:'Installe '+P2(app),s:R.dl?.k===app?'Ça télécharge…':'Le lien est sous son message'}:{k:g+'.0',v:0,n:3,f:'e',t:qui+' t’a écrit',s:'Va voir sur Ghosted'})});
/* pendant le début guidé, l'objectif suit ce qui est vraiment fait, pas l'étape du guide : dès que c'est fait, on passe à la suite */
const hForme=()=>!!S.trs.cousin&&!enRec('cousin')||S.tr.cousin>0;
function hudG(){const s=S.gd,f=fans(),o=(g,x)=>({k:'d'+g,g:'d'+g,w:['enzo'],...x}),l=(g,...x)=>({w:['enzo'],...hlien('d'+g,...x)});
 if(!mon('gf'))return s===1&&f<GFANS?o(1,hab('Tes 100 premiers',f,GFANS)):o(3,hpay('gf'));
 if(!S.gear.phone){if(s<5)return o(4,{f:'p',t:'Poste encore',s:'Maintenant, ça paie',v:s===4?Math.min(25,gdDep()):0,n:25,a:'gf'});
  return s===5&&S.msgs.find(m=>m.k==='gdP')?.a==null?{...o(5,hun('Maman t’a écrit','Réponds-lui sur Ghosted')),w:['maman']}:l(6,'ho','g_6',{t:'Achète le téléphone',s:'Sur Hoarder, '+eur(GEAR.phone.c[0])})}
 if(!S.staff.cousin)return gOn('hu')||hdit('g_3')?l(7,'hu','g_3',hRec('cousin','Embauche Enzo')||{t:'Embauche Enzo',s:'Sur Humbled, 15 €'}):o('7a',{f:'p',t:'Poste encore',s:'Avec ton nouveau téléphone',v:s===7?Math.min(25,gdDep()):0,n:25});
 if(!hForme())return S.gev<GEV?o('7b',{...hnb('Enzo poste pour toi',S.gev,GEV,R.app==='gf'?'Regarde, sans rien taper':'Va voir sur Goldfish')}):o(7.3,hun('Forme Enzo','Sur Humbled, '+eur(trCost('cousin'))));
 if(!S.vids&&s<9){if(on('sa')||S.seen.gmam&&f>=gSkp())return l(9,'sa','g_8',S.mt.length?{f:'p',t:'Ta première vidéo',s:'En montage',v:FORM[S.mt[0].i][1]-S.mt[0].r,n:FORM[S.mt[0].i][1]}:{t:'Ta première vidéo',s:'Sur SkipAd'});
  if(!S.seen.gmam&&!hdit('gdK')){const q=hudQ();if(q)return q;if(gInv('mmA'))return{k:'smam',g:'smam',w:['maman'],...hun('Réponds au groupe','L’anniversaire de Mamie','filG')}}
  return S.seen.gmam?o(8,hab('Ta chaîne SkipAd',f,gSkp())):hdit('gdK')?o('8b',hun('Enzo t’a écrit','Réponds-lui sur Ghosted')):S.seen.ova?o('8r',hab('Dépasse '+gRiv().n,f,Math.ceil(gRiv().f))):f<gPal()?o('8a',hab('Fais grimper Goldfish',f,gPal())):l('8v','va','g_va',{t:'Regarde ton rang',s:'Sur Vanity'})}
 return o(10,hach('Une caméra',GEAR.cam.c[0],'cam'))}
/* les objectifs de la partie, dans le même ordre que GOALS */
const HG=[()=>hnb('Poste 15 vidéos',S.taps,15,'Sur Goldfish','gf'),()=>hach('Embauche Enzo',price('cousin',1),'hu'),()=>hun('Réponds à quelqu’un','Sur Ghosted','gh'),()=>hform(),()=>hach('Un vrai téléphone',GEAR.phone.c[0],'ho'),
 ()=>hpay('gf'),()=>hab('Ta chaîne SkipAd',S.peak,1000),()=>hun('Sors une vidéo','Sur SkipAd','sa'),()=>hnb('Trouve ton style',styN(),3,'3 vidéos du même genre','sa'),()=>S.peak<5e3?hab('Installe Envy',S.peak,5e3):hun('Installe Envy','Enzo va t’écrire','gh'),()=>hnb('Prends 8 photos',S.pics,8,'Sur Envy','en'),()=>hlog(1,'Quitte la chambre'),
 ()=>hab('10 000 abonnés',S.peak,1e4),()=>S.cols.length?{f:'t',t:'Tournez à deux',s:'Tournage en cours',v:COLT-S.cols[0].r,n:COLT,a:'ghc'}:S.cola.length?hun('Tourne à deux','La vidéo t’attend sur SkipAd','sa'):hun('Tourne à deux','Avec un créateur','ghc'),()=>hab('Installe Basement',S.peak,3e4),()=>hun('Fais un live','Sur Basement','ba'),()=>hpj(),()=>hpay('ba'),
 ()=>S.peak>=5e4?hun('L’image de ta chaîne','Sur SkipAd','sa'):hab('L’image de ta chaîne',S.peak,5e4),()=>hab('La plaque d’argent',S.peak,1e5),()=>hnb('Une équipe de 12',staffN(),12,'Sur Humbled','hu'),()=>hnb('75 de karma',S.karma,75,'Deviens irréprochable','ra'),()=>hlog(2,'L’appart en briques'),()=>hab('La plaque d’or',S.peak,1e6),()=>hpj(),()=>null,
 ()=>hnb('Tourne avec 6 stars',Object.keys(S.rel).length,6,'6 créateurs différents','ghc'),()=>hlog(3,'Le loft-studio'),()=>hab('La plaque de diamant',S.peak,1e7),()=>hpj(),()=>hab('Dépasse '+CR[10].n,fans(),CR[10].f),()=>hab('La plaque de rubis',S.peak,1e8),()=>hpj(),()=>hab('Dépasse '+CR[11].n,fans(),CR[11].f),()=>hlog(5,'Ta tour'),()=>hab('Détrône l’œuf',fans(),CR[12].f)];
/* après le premier chapitre, la capsule suit ce qu'Enzo est en train de présenter. Rien tant qu'il n'a pas écrit */
function hudS(){if(S.gd!==GDF||!enzLa())return null;const k=gCur(),o=(g,x,w='enzo')=>({k:'s'+g,g:'s'+g,w:[w],...x}),dit=k=>S.msgs.some(m=>m.k===k);if(S.crisis?.k==='oeuf')return o('oe',hun('Défends l’œuf','Sur Ratio','ra'));if(gInv('mmA'))return o('mam',hun('Réponds au groupe','L’anniversaire de Mamie','filG'),'maman');if(gSta())return o('sta',hRec('stage','Un stagiaire')||hach('Un stagiaire',price('stage'),'stage'));if(!k)return null;
 if(k==='ev'){if(on('ev'))return o('ev',hun('Visite un logement','Sur Oxybed','ev'),'maman');if(dit('g_ev'))return{w:['maman'],...hlien('sev','ev','g_ev',{},'Maman')};const m=S.msgs.find(m=>m.k==='gdL');return m?m.a==null?o('gdL',hun('Maman t’a écrit','Réponds-lui sur Ghosted'),'maman'):null:o('pl',hnb('Agrandis l’équipe',staffN(),HOME[0][3],'Sur Humbled','rec'))}
 if(k==='col')return dit('g_col')?o(k,S.cola.length?hun('Tourne à deux','La vidéo t’attend sur SkipAd','sa'):hun('Tourne à deux','Vous gagnez tous les deux','ghc')):null;if(!DL.includes(k)||!on(k)&&!dit('g_'+k))return null;
 if(!on(k))return{w:['enzo'],...hlien('s'+k,k,'g_'+k,{})};
 return k==='ra'?o(k,hun('Regarde Ratio','Monsieur Sympa a des ennuis','ra')):k==='pj'?o(k,hun('Découvre Bankrupt','Il faut un projet','pj')):k==='en'?S.pics?o('lum',{...hach('Une lampe',GEAR.light.c[0],'ho'),a:'light'}):o(k,hun('Prends une photo','Sur Envy','en')):S.lives?o('mic',{...hach('Un micro',GEAR.mic.c[0],'ho'),a:'mic'}):o(k,hun('Fais un live','Sur Basement','ba'))}
const HSF={oe:()=>!S.crisis,sta:()=>S.staff.stage>0,mam:()=>!gInv('mmA'),ev:()=>!!S.seen.oev,gdL:()=>S.msgs.find(m=>m.k==='gdL')?.a!=null,pl:()=>staffN()>=HOME[0][3],col:()=>S.colls>0||!!S.cols.length,ra:()=>GFAIT.ra(),pj:()=>GFAIT.pj(),en:()=>S.pics>0,lum:()=>S.gear.light>0,ba:()=>S.lives>0,mic:()=>S.gear.mic>0};
/* un objectif n'apparaît que s'il est faisable tout de suite : l'appli est là, et la fonction est ouverte */
const HAP={2:'gh',3:'form',4:'ho',7:'sa',8:'sa',10:'en',11:'ev',13:'col',15:'ba',17:'ba',21:'ra',22:'ev',26:'col',27:'ev',34:'ev'},hOk=i=>i===25?0:HAP[i]&&!on(HAP[i])?0:GOALS[i][2]==='pj'?pjc()?S.peak<pjc().at||on('pj')&&(S.pj.s>=0||pjOpen()):0:i===9?1:i===14?on('en')&&S.peak<3e4:i===18?S.peak<5e4||on('brand'):1;
/* une seule quête à la fois : d'abord ce qui presse, puis la mission, puis le projet, puis l'objectif. Un projet qui attend laisse sa place */
function hudO(){if(gdDeb())return hudG();
 if(S.defi)return{k:'defi',g:'defi',w:['billet'],t:'Zéro Goldfish',s:'N’y touche surtout pas',f:'t',v:0,n:Math.max(1,(S.defi.e-now())/1e3),a:''};
 if(on('pj')&&criEn())return{k:'cri',g:'cri',w:[],...hun(criNom(),'Ça chauffe','pj')};
 const o=hudQ()||hudPj()||hudS();if(o)return o;let i=S.goal;while(i<GOALS.length&&(GOALS[i][1]()>=1||!hOk(i)))i++;if(i>=GOALS.length&&S.goal<GOALS.length){const f=FEAT.find(f=>f[1]>S.peak);return{k:'suite',g:'suite',w:[enzLa()?'enzo':'maman'],...hab('Gagne des abonnés',S.peak,f?f[1]:CR[12].f)}}const x=HG[i]?.();
 return x?{k:'g'+i,g:'g'+i,w:x.k?[]:[enzLa()&&!enzPas()?'enzo':'maman'],...x,...(x.k?{k:'g'+i,g:'g'+i}:{})}:{k:'fin',g:'fin',w:['oeuf'],t:'N° 1 mondial',s:'Même l’œuf te suit',f:'c',v:1,n:1,a:''}}
/* le début : chaque quête est réussie dès que la chose est faite */
const HDF={1:()=>fans()>=GFANS,3:()=>mon('gf'),4:()=>S.gd>4,5:()=>S.gd>5||S.msgs.find(m=>m.k==='gdP')?.a!=null,6:()=>S.gear.phone>0,'7a':()=>hdit('g_3')||gOn('hu'),7:()=>S.staff.cousin>0,'7b':()=>S.gev>=GEV||hForme(),7.3:hForme,'8a':()=>fans()>=gPal()||!!S.seen.ova,'8v':()=>!!S.seen.ova,'8r':()=>fans()>gRiv().f||!!S.seen.gmam,'8b':()=>!!S.seen.gmam||S.msgs.find(m=>m.k==='gdK')?.a!=null,8:()=>on('sa')||fans()>=gSkp(),9:()=>S.vids>0,10:()=>S.gear.cam>0};
/* la quête affichée est-elle réussie ? Une mission abandonnée ou un restaurant fermé s'en vont sans bleu */
function hudFini(){const o=H.o,g=o?.g||'';if(!o||o.k==='fin')return 0;if(g==='defi'||g==='cri'||g==='suite')return 0;if(g[0]==='s')return!!HSF[g.slice(1)]();if(g[0]==='d')return HDF[g.slice(1)]();
 if(g[0]==='g')return GOALS[+g.slice(1)][1]()>=1;if(g[0]==='q')return!S.q&&S.qd[g.slice(1)]===1;if(g[0]==='p')return S.pj.i>+g.slice(1)&&(g!=='p1'||!!rsOuvre());return 0}
const hArc=n=>{const C=125.66,l=n>1?C/n-8:C;return mk(n,i=>`<circle class="s" cx="23" cy="23" r="20" stroke-dasharray="${l.toFixed(1)} 200" transform="rotate(${(-90+360/n*(i+.5)-l/C*180).toFixed(1)} 23 23)"/>`)},HAN='<circle cx="23" cy="23" r="20"/><circle class="v" cx="23" cy="23" r="20" pathLength="100" transform="rotate(-90 23 23)"/>';
$('hud').innerHTML=`<div class="ob" id="hob"><i class="bl"></i><div class="ql"><span class="qo" id="huq"></span><span class="dr" id="hud1"><span class="an"><svg viewBox="0 0 46 46" id="hua"></svg><i id="hu1"></i></span><span class="ja"><svg class="g" viewBox="0 0 50 50"><circle cx="25" cy="25" r="21" pathLength="100" transform="rotate(150 25 25)"/><circle class="v" cx="25" cy="25" r="21" pathLength="100" transform="rotate(150 25 25)"/></svg><span class="eu">${pic('ar')}</span><i id="hu2"></i></span><span class="ca"><u><svg viewBox="0 0 26 26"><path d="M6 14l5 5 9-11"/></svg></u></span></span></div><div class="nz" id="notifs" aria-live="polite"></div></div>`;
/* une grosse somme s'écrit court : 12 k €, 934 k € */
const hSou=v=>v>=1e4&&v<1e6?Math.floor(v/1e3)+' k €':eur(v);
/* le bout droit et le texte, à jour. z : l'avancée à montrer (0 au départ, pour que l'anneau se remplisse) */
function hudVal(o,z){const d=$('hud1'),p=Math.max(0,Math.min(1,(z?0:o.v)/o.n||0)),q=$('huq').lastChild;if(!q)return;txt(q.querySelector('b'),o.t);txt(q.querySelector('small'),H.blue>1?'C’est fait !':o.s);if(H.blue>1){d.className='dr t-ca coche';return}
 d.style.setProperty('--p',(p*100).toFixed(1));const F={p:'an',x:'an',e:'an',t:'an',j:'ja',c:'ca'}[o.f];const c='dr t-'+F+(o.f==='c'&&o.v>=o.n?' coche':'');if(d.className!==c)d.className=c;
 if(F==='an'){const m=o.f==='e'?'e'+o.n:'r',a=$('hua');if(a._m!==m){a._m=m;a.innerHTML=o.f==='e'?hArc(o.n):HAN}const v=z?0:o.v;if(o.f==='e')[...a.children].forEach((e,i)=>e.classList.toggle('f',i<v));const s=o.f==='p'?Math.floor(p*100)+'%':o.f==='t'?mss(Math.max(0,o.n-o.v)):v+'/'+o.n;txt($('hu1'),s);$('hu1').className=s.length>4?'pt':''}
 if(F==='ja')txt($('hu2'),hSou(z?0:o.v));}
/* une nouvelle quête prend la place de l'ancienne */
function hudVa(o,net){const b=$('huq'),vx=b.lastChild,n=document.createElement('span'),pt=phone.clientWidth<372,W_=o.w,m=pt?2:3,K=W_.join(),fixe=!net&&vx?.dataset.k===K&&(!!o.lg===!!H.o?.lg)&&(!o.lg||o.g===H.o.g);
 $('hud').classList.toggle('pt',pt);n.dataset.k=K;const t=W_.length>m?[...W_.slice(0,m-1).map(k=>`<span class="av">${visageD(k)}</span>`),`<span class="av pl">+${W_.length-m+1}</span>`]:W_.map(k=>`<span class="av">${visageD(k)}</span>`);
 n.innerHTML=(o.lg?`<i class="fz ${o.lg}"></i>`:t.length?`<span class="te${t.length>1?' gr':''}">${t.join('')}</span>`:'')+'<span><b></b><small></small></span>';if(!o.lg&&!t.length)n.style.cssText='grid-template-columns:1fr;padding-left:14px';
 for(const x of[...b.children].slice(0,-1))x.remove();const c=(fixe?' fixe':'')+(o.lg?' fr':'');
 if(vx&&!net){vx.className='part'+(fixe?' fixe':'')+(H.o?.lg?' fr':'');n.className='vient'+c;setTimeout(()=>vx.remove(),570)}else{vx?.remove();n.className=c}
 b.append(n);H.k=o.k;H.o=o;R.hk=o.k;hudVal(o,!net);if(!net){H.z=1;clearTimeout(H.t);H.t=setTimeout(()=>{H.z=0;hudVal(H.o)},420)}}
/* réussi : le bleu se répand et la coche se dessine à l'instant même, puis la suite arrive */
function hudBleu(){const o=H.o;H.blue=2;H.z=0;clearTimeout(H.t);if(H.no){hudDoux();notCoupe()}if(o.g[0]==='p')o.t=HPF[+o.g[1]];if(o.g[0]==='q')o.t=QST[o.g.slice(1)].n;$('hud').classList.add('ok');hudVal(o);chime();
 setTimeout(()=>{R.hk='';goalSuit();
  /* une notification attend : la capsule bleue s'étire et blanchit d'un seul geste. La quête suivante change dessous, sans se montrer */
  if(R.q.length&&!notMuet()){hudDoux();$('hud').classList.remove('ok');notOuvre();setTimeout(()=>{H.blue=0;if(S.name)hudVa(hudO(),1)},220);return}
  H.blue=0;$('hud').classList.remove('ok');if(S.name)hudVa(hudO());if(R.showing&&!H.no)R.nt=setTimeout(nextN,700)},1500)}
/* le bleu en fondu, quand la capsule change de taille en même temps : le disque, lui, ne va bien qu'à une capsule immobile */
let hdx=0;function hudDoux(){$('hud').classList.add('doux');clearTimeout(hdx);hdx=setTimeout(()=>$('hud').classList.remove('doux'),H.blue&&!$('hud').classList.contains('ok')?1300:420)}
function hudMaj(){const v=!!S.name;$('hud').hidden=!v&&!H.no;$('hud').classList.toggle('seul',!v);phone.classList.toggle('hud',v);if(!v){H.k=R.hk='';H.o=null;return}if(H.blue)return;
 if(!H.k){goalSuit();return hudVa(hudO(),1)}if(hudFini())return hudBleu();const o=hudO();if(o.wait)return;if(o.k!==H.k)return hudVa(o);H.o=o;if(!H.z)hudVal(o)}

/* ---------- les notifications ---------- la capsule s'étire : l'objectif s'efface, la notification prend sa place, puis tout revient.
   R.q : celles qui attendent · H.no : celle qu'on voit. Une quête réussie passe toujours devant */
const notMuet=()=>['lock','setup','perso','oeuf'].includes(R.app);
function notForme(e){const b=$('hob'),L=$('hud').clientWidth;if(!e){b.style.width=b.style.height='';$('hud').classList.remove('no');return}
 const l=Math.min(L,372);e.style.width=l+'px';const h=Math.max(64,e.offsetHeight);b.style.width=l+'px';b.style.height=h+'px';$('hud').classList.add('no')}
function nextN(){clearTimeout(R.nt);if(H.blue){R.showing=1;return}notOuvre()}
function notOuvre(){clearTimeout(R.nt);const n=R.q.shift();if(!n||notMuet()){R.showing=0;if(n)R.q=[];if(H.no)notFin();return}
 R.showing=1;const old=H.no?.e,e=document.createElement('button');e.className='ntf'+(n[0][0]==='<'?' vam':n[0][0]==='@'||ART.SIGNE[n[0]]?' vis':'');e.dataset.a=n[3].includes(':')?n[3]:'open:'+n[3];
 /* '<' : la tête de la personne, ou celles du groupe, telles qu'on les voit dans Ghosted */
 e.innerHTML=`${n[0][0]==='<'?n[0]:n[0][0]==='@'?visageD(n[0].slice(1)):ART.SIGNE[n[0]]?moi(n[0]):icon(n[0])}<span><b>${esc(n[1])}</b><p>${esc(n[2])}</p></span>`;
 H.no={n,e,t:now()};$('hud').hidden=false;$('hud').classList.toggle('seul',!S.name);if(old){old.classList.add('bye');setTimeout(()=>old.remove(),220)}$('notifs').append(e);$('hob').offsetWidth;notForme(e);beep(880,.12,'sine');
 R.nt=setTimeout(hideN,n[0][0]==='@'?6000:R.q.length?2200:3200)}
/* la capsule reprend sa forme. S'il en reste, elle passe directement à la suivante */
function notFin(){const x=H.no;if(!x)return;H.no=null;x.e.classList.add('bye');notForme(null);setTimeout(()=>{x.e.remove();if(!S.name&&!H.no)$('hud').hidden=true},420)}
function hideN(){clearTimeout(R.nt);if(!H.no)return nextN();if(R.q.length&&!notMuet())return nextN();notFin();R.nt=setTimeout(nextN,520)}
/* une quête vient d'être réussie pendant une notification : on la range, et elle revient si on n'a pas eu le temps de la lire */
function notCoupe(){const x=H.no;if(!x)return;clearTimeout(R.nt);if(now()-x.t<1800)R.q.unshift(x.n);notFin();R.showing=R.q.length?1:0}
$('hud').addEventListener('pointerdown',e=>{R.ny=e.clientY});$('hud').addEventListener('pointermove',e=>{if(R.ny!=null&&R.ny-e.clientY>12){R.ny=null;if(H.no)hideN()}});addEventListener('pointerup',()=>{R.ny=null});
$('hud').addEventListener('click',()=>{if(H.no)setTimeout(()=>{if(H.no&&now()-H.no.t>250)hideN()},0)});
