/* ========== IDÉES DU MOMENT : ta vie dans le jeu devient une vidéo à fort potentiel ========== */
/* [clé, quand, style, titres] : chacune n'arrive qu'une fois */
const VIE=[
 ...[['h1','défi',['JE QUITTE LA CHAMBRE DE MA MÈRE (ELLE PLEURE, JE PLEURE)','MA PREMIÈRE NUIT DANS 9 M²']],['h2','humour',['MON NOUVEL APPART A DES BRIQUES. EN PAPIER.','JE DÉMÉNAGE AVEC 14 CARTONS ET UN POSTER DE MOI']],['h3','défi',['HOUSE TOUR DU LOFT (MÊME LES TOILETTES SONT OUVERTES)','JE VIS DANS UN OPEN SPACE TOUT SEUL']],['h4','sérieux',['J’AI UNE VILLA. À CRÉDIT. SUR 90 ANS.','JE VISITE MA PISCINE POUR LA PREMIÈRE FOIS']],['h5','défi',['JE ME PERDS DANS MA PROPRE TOUR (42 ÉTAGES)','QUE FONT LES GENS DU 38E ? ON VA VOIR.']]].map(([k,s,t],i)=>[k,()=>S.home>=i+1,s,t]),
 ['e1',()=>!!S.staff.cousin,'humour',['MON COUSIN GÈRE MA CHAÎNE PENDANT 24 H','J’AI EMBAUCHÉ UN COLLÉGIEN (C’EST LE MEILLEUR)']],
 ['e2',()=>!!S.staff.photo,'drama',['J’AI EMBAUCHÉ MON EX. OUI. JE SAIS.','MON EX ME PHOTOGRAPHIE : L’AMBIANCE EST GLACIALE']],
 ['e3',()=>!!S.staff.agent,'drama',['MON AGENT INSULTE TOUT LE MONDE (COMPILATION)','J’AI SUIVI AGENT GENHAR PENDANT UNE JOURNÉE']],
 ['e4',()=>!!S.staff.algo,'sérieux',['IL A CRÉÉ L’ALGORITHME. IL REGRETTE.','L’INGÉNIEUR QUI SAIT TOUT NE VEUT RIEN DIRE']],
 ['e5',()=>staffN()>=10,'défi',['JE PASSE UNE JOURNÉE À LA PLACE DE CHAQUE EMPLOYÉ','MES EMPLOYÉS DÉCIDENT DE MA VIE PENDANT 24 H']],
 ['m1',()=>S.seen.mum0&&S.peak>=1500,'humour',['MA MÈRE RÉAGIT À MES VIDÉOS (ELLE CORRIGE MES FAUTES)','JE LIS LES MESSAGES DE MA MÈRE À VOIX HAUTE']],
 ['p3',()=>S.plq>=3,'défi',['J’AI REÇU LA PLAQUE D’ARGENT (ELLE EST TOMBÉE)']],
 ['p4',()=>S.plq>=4,'sérieux',['LA PLAQUE D’OR : CE QU’IL Y A VRAIMENT DEDANS']],
 ['g1',()=>S.gear.phone>=5,'humour',['CE TÉLÉPHONE A 9 OBJECTIFS. J’AI PRIS UN SELFIE FLOU.']],
 ['g2',()=>S.gear.cam>=4,'sérieux',['J’AI ACHETÉ UNE CAMÉRA PLUS CHÈRE QUE MA VOITURE']],
 ['g3',()=>S.gear.light>=5,'humour',['J’AI ACHETÉ UN SOLEIL (IL FAIT CHAUD)']],
 ['ca',()=>!!S.cat,'humour',['J’AI ADOPTÉ {chat} ET IL A PRIS LE POUVOIR','{chat} CHOISIT MES REPAS PENDANT 24 H']],
 ['ma',()=>!!S.qd.mam,'humour',['MAMIE EST PLUS CONNUE QUE MOI','MAMIE NOTE MES VIDÉOS (ELLE EST SÉVÈRE)']],
 ['cl',()=>!!S.qd.clb,'sérieux',['LE PACTE : TROIS CRÉATEURS, UN FRIGO, UNE PROMESSE']],
 ['mc',()=>!!S.qd.mai,'drama',['POURQUOI ON A QUITTÉ LA MAISON (LA VÉRITÉ SUR LE LAIT)']],
 ['px',()=>S.qd.pix!=null,'défi',['ON A DÉFENDU 24 CASES CONTRE UNE TORTILLA']],
 ['tu',()=>!!S.qd.tub,'humour',['MON TUBE PASSE AU RAYON SURGELÉS (J’Y SUIS ALLÉ)']],
 ['fo',()=>!!S.qd.foo,'défi',['J’AI JOUÉ UN MATCH AVEC MA MÈRE ET UN CHAMPION']],
 ['ze',()=>!!S.qd.zev,'sérieux',['54 HEURES DE DIRECT : CE QUE VOUS N’AVEZ PAS VU']],
 ['tt',()=>!!S.qd.tro,'défi',['60 000 PERSONNES M’ONT VU EN TROTTINETTE']],
 ['l1',()=>S.pj.i>=1,'sérieux',['J’AI ÉCRIT UN LIVRE ET DES GENS L’ONT LU','JE VAIS EN LIBRAIRIE VÉRIFIER QUE MON LIVRE EXISTE']],
 ['l5',()=>rsOuvre()&&S.resto.n>=1,'humour',['MON RESTAURANT TIENT (JE NE DORS PLUS)','JE MANGE DANS MON PROPRE RESTAURANT, EN DIRECT DES URGENCES']],
 ['l2',()=>rF(),'drama',['POURQUOI MON RESTAURANT A FERMÉ (TOUT)','JE MANGE LES 4 000 DERNIERS BURGERS']],
 ['l3',()=>S.pj.i>=3,'défi',['JE TROUVE MON PRODUIT EN MAGASIN SANS ME FAIRE VOIR','MA MARQUE EST EN RAYON : JE ME CACHE DERRIÈRE']],
 ['l4',()=>S.pj.i>=4,'défi',['MON ÉQUIPE A GAGNÉ (JE N’AI RIEN FAIT)']],
 ['n1',()=>S.enz.st>=1,'drama',['MON COUSIN EST PARTI. ON EN PARLE.','ENZO A OUVERT SA CHAÎNE. JE VAIS BIEN.']],
 ['n2',()=>S.enz.st>=6&&!S.comN,'humour',['ON S’EST RÉCONCILIÉS DEVANT UN GRATIN']],
 ['sy',()=>!!S.pr.fall,'drama',['MONSIEUR SYMPA : CE QUE JE SAVAIS (RIEN)']],
 ['cr',()=>!!S.seen.crisis1,'sérieux',['J’AI SURVÉCU À UN SCANDALE. VOICI COMMENT.','JE LIS LES PIRES COMMENTAIRES SUR MOI']],
 ['st',()=>S.offn>=4,'humour',['STUDIO TOUR : MES EMPLOYÉS ONT MAINTENANT DES CHAISES']],
 ['ba',()=>!!S.lt.bpG,'drama',['JE RÉPONDS À BABY PISCINE (IL FILME, LÀ)']],
 ['br',()=>!!S.lt.bg2,'humour',['MA HATEUSE HABITE EN DESSOUS DE CHEZ MOI']],
 ['co',()=>!!S.code,'défi',['JE CONSTRUIS UNE VRAIE CABANE DANS MON SALON']],
 ['am',()=>Object.values(S.am).some(v=>v>=2),'humour',['JE TESTE MES AMIS CRÉATEURS SANS LEUR DIRE']],
 ...[[1e5,'100 000'],[1e6,'UN MILLION D’'],[1e7,'DIX MILLIONS D’'],[1e8,'CENT MILLIONS D’']].map(([n,t],i)=>['k'+i,()=>S.peak>=n,'sérieux',[t+(i?'':' ')+'ABONNÉS : MERCI (JE PLEURE UN PEU)']])];
const vieT=t=>t.replaceAll('{chat}',(CATN[S.cat]||'MON CHAT').toUpperCase());
const VMX=3,VMI=1.4,VPR=.6;                     /* 60 % de chances de faire ×3, sinon ×1,4 */
const vieOk=()=>S.sj&&S.sj.e>now()?S.sj:null;
/* une idée à la fois, valable 12 minutes, puis une petite pause */
function vieTick(n){if(!open_('sa')||S.crisis)return;if(S.sj&&S.sj.e<=n){S.sj=null;S.sjT=n+15e4;if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
 if(S.sj||n<(S.sjT||0))return;const l=VIE.filter(v=>!S.seen['w'+v[0]]&&v[1]());if(!l.length)return;const v=l.at(-1);S.seen['w'+v[0]]=1;S.sj={t:vieT(pick(v[3])),s:v[2],e:n+72e4};if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
const upI='<svg class="upv" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 10h-5.500v8h-7v-8H3z" fill="currentColor"/></svg>';
/* une idée de vidéo : miniature avec sa durée, titre, puis ce qu'elle rapporte. Toute la ligne se touche */
const MOOD={humour:'smile','défi':'shock',drama:'shock','sérieux':'duck'};
/* x.set, x.prop, x.duo : le décor de la vidéo, quand ce n'est pas chez toi · x.q : une vidéo demandée par une quête */
const ideeV=(a,x,g,plus,vir)=>`<button class="idee${vir?' vir':x.q?' que':''}" data-a="${a}"><div class="th">${mini(S.home,{mood:MOOD[x.s],graine:x.t,bare:1,vb:MINI,cat:0,set:x.set,prop:x.prop,duo:x.duo})}<span class="tps">${mss(x.sec||FORM[R.fmt][1]*vT())}</span></div><div>${vir?`<span class="pot">${upI}Virale ? Souvent ×3</span>`:x.q?`<span class="pot">${quI}${x.lab||'Quête à faire'}${x.n?' · '+x.n:''}</span>`:''}<b>${x.t}</b><span class="gain">${vir?'jusqu’à ':''}+${fmt(g.f)} abonnés${g.c?' · +'+eur(g.c):''}</span><span class="sty" ${x.s?`style="--c:${SCOL[x.s]}"`:'hidden'}>${STY[x.s]||''}${x.s==='drama'?'<em class="ko">−1 karma</em>':''}${plus}</span></div></button>`;
function vieRow(c){const v=vieOk();if(!v)return'';const g=vidGain(R.fmt,c,v.s);return ideeV('filmV',{...v,set:v.ev},{f:g.f*VMX,c:g.c*VMX},'<em class="ok">idée valable <span class="cpt" data-t="vie"></span></em>',1)}
/* les vidéos demandées par une quête sont dans la même liste que les autres, en premier. Pendant le montage, elles sont en haut de la page */
const quI='<svg class="upv" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3h12l-2 4.500 2 4.500H8v10z" fill="currentColor"/></svg>';
function queRow(c){let h='';const x=qs();
 if(S.spec&&!mtPlein()){const t=S.spec.t;h+=ideeV('special',{t:SPN[t][1],s:'humour',q:1,lab:'Soirée '+SPN[t][0],set:'co'+t},speG(t),'<em class="ok">encore <span class="cpt" data-t="spec"></span></em>')}
 if(x?.vid&&qApp()==='sa'&&!qvOn()&&!mtPlein()){const g=qvG();h+=ideeV('qvid',{t:x.vid,q:1,set:SETS[S.q.k]?S.q.k:undefined},{f:g.f,c:mon('sa')?g.c:0},'')}
 if(!mtPlein())for(const{x,q,n}of misAll('sa')){const v=misV(x);if(!S.mt.some(p=>p.th===v.th))h+=ideeV('filmM:'+q,{t:v.t,s:v.s,q:1,n:n+' / '+x.n,prop:v.th,duo:v.d},vidGain(R.fmt,c,v.s),'')}
 if(!mtPlein())S.cola.forEach((x,j)=>{h+=ideeV('colgo:'+j,{t:esc(x.t),s:x.s,q:1,lab:'Collab avec '+CR[x.i].n,sec:COLT,duo:x.i},{f:x.pt?fans()*x.pt:colF(x.i,x.s,S.ch[x.ch]||S.ch[0]),c:0},'')});
 return h}
