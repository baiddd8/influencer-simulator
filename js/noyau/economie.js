/* ========== ÉCONOMIE : tous les réglages du jeu sont ici ========== */
const P={
 gf:{n:'Goldfish',u:0,c:.0006,col:'#ff7a1a'},
 sa:{n:'SkipAd',u:1000,c:.0011,col:'#e6002d'},
 en:{n:'Envy',u:5000,c:.0005,col:'#ff4f6d'},
 ba:{n:'Basement',u:30000,c:.0013,col:'#9a73ff'}};
const PK=Object.keys(P);
/* id, nom, description, réseau, prix de base €, abonnés/s, notoriété requise */
const STAFF=[
 ['cousin','Ton petit cousin','Poste pendant les cours de maths.','gf',15,.12,0],
 ['stage','Stagiaire non payé','« C’est pour la visibilité. »','gf',90,1.3,300],
 ['monteur','Monteur insomniaque','Rajoute des zooms. Beaucoup de zooms.','sa',500,1.4,1000],
 ['photo','Ton ex, photographe','Pro. Mais l’ambiance est lourde.','en',2400,4,5000],
 ['casting','Agent de casting','Trouve des points communs entre un chat et un comptable.','sa',900,0,15000],
 ['mini','Miniaturiste bouche ouverte','Spécialiste de la flèche rouge.','sa',8000,9,30000],
 ['cm','Community manager','Publie. Encore. Et met « force à toi » dessous.','en',14000,12,50000],
 ['modo','Modérateur bénévole','Il a 14 ans et tous les pouvoirs.','ba',22000,2.4,80000],
 ['agent','Agent véreux','Prend 80 %, mais avec le sourire.','ba',180000,9,2e6],
 ['ferme','Ferme à clics','400 téléphones dans un hangar.','gf',2000000,10000,1e7],
 ['algo','Ex-ingénieur de l’algorithme','Il sait des choses.','sa',1.4e6,700,5e7]];
/* ordre d'arrivée des mécaniques : clé, abonnés requis, icône, titre, explication */
const FEAT=[['gh',60,'gh','Ghosted','On t’écrit ! Tes réponses comptent.'],['form',100,'hu','la formation','Forme ton équipe : elle gagne plus et débloque des bonus.'],['ho',150,'ho','Hoarder','Achète un meilleur téléphone.'],['sa',1000,'sa','SkipAd','Des vidéos qui rapportent longtemps.'],['ev',2000,'ev','Oxybed','Quitte la chambre, agrandis l’équipe.'],['va',3500,'va','Vanity','Ta réputation et le classement mondial.'],['en',5000,'en','Envy','De belles photos pour attirer les marques.'],['col',10000,'sa','les créateurs','Tourne avec eux, depuis SkipAd.'],['fire',18000,'hu','les départs','Tu peux te séparer d’un employé.'],['pj',20000,'pj','Bankrupt','Lance ta première boîte. Ta grande aventure commence.'],['ba',30000,'ba','Basement','De l’argent en direct, depuis ton sous-sol.'],['ra',4e4,'ra','Ratio','Tous les dramas. Bientôt les tiens.'],['brand',50000,'sa','le branding','Donne une image à ta chaîne.'],['sc',100000,'va','les scandales des autres','Choisis bien avec qui tu tournes.'],['com',1e6,'va','la pause','Disparais pour mieux revenir.']];
const FK=Object.fromEntries(FEAT.map(f=>[f[0],f]));
/* S.gd : pendant la première partie, c'est Enzo qui fait arriver les applis (voir js/systemes/guide.js). Sinon, le nombre d'abonnés suffit */
const GDF=10,on=k=>!FK[k]||(S.gd?!!S.seen['f'+k]:S.peak>=FK[k][1]||k==='ra'&&!!S.seen.fra);
const SK=Object.fromEntries(STAFF.map(s=>[s[0],s]));
const GEAR={
 phone:{n:'Smartphone',e:'Clics ×1,4, réseau plus rapide',c:[79,249,599,999,1799],t:['Brick 3','Kaboom A1','Kaboom Note (ne pas charger la nuit)','Smug 16','Smug 17 Pro','Smug 17 Ultra Pro Max']},
 cam:{n:'Caméra',p:'sa',e:'Abonnés SkipAd ×1,25',c:[59,449,2200,9500,62000],t:['Aucune','Webcam de 2009','Faceplant Hero','Sorry A7','Cannot Mark V','Caméra de cinéma']},
 light:{n:'Lumière',p:'en',e:'Abonnés Envy ×1,25',c:[120,900,4800,24000,150000],t:['La fenêtre','Lampe de chevet','Anneau Halo','Softbox géante','Golden hour portable','Soleil privé']},
 mic:{n:'Micro',p:'ba',e:'Argent de l’équipe Basement ×1,25',c:[390,2900,16000,85000,480000],t:['Aucun','Micro du casque','Unsure SM7','Bras articulé inutile','Cabine insonorisée','Micro d’un chanteur mort']},
 kit:{n:'Kit de duo',p:'sa',e:'Écarts de style en collab : −8 %',c:[250,3000,40000,600000,8e6],t:['Aucun','Deux tabourets','Fiches « sujets neutres »','Bouclier anti-malaise','Interprète humour-sérieux','Salle de médiation insonorisée']}};
/* nom, description, prix, places dans l'équipe, heures hors ligne */
const HOME=[
 ['Chambre chez maman','Loyer : débarrasser la table.',0,4,1],
 ['Studio de 9 m²','« Cosy, atypique, sans fenêtre de toit. »',1900,12,1.5],
 ['Appart en briques','Les briques sont en papier peint.',32000,20,2],
 ['Loft-studio','Tout est open space. Même les toilettes.',420000,28,3],
 ['Villa à crédit','La piscine sert surtout aux miniatures.',4.5e6,34,4],
 ['Tour de ton empire médiatique','42 étages. Personne ne sait ce que font 38 d’entre eux.',4e7,39,6]];
/* quatre niveaux de karma : g = abonnés, fee = tarif des sponsors, loss = gravité des pertes, risk = scandale, yes = créateurs qui acceptent */
const LV=[
 {n:'Sans scrupule',min:0,g:.7,fee:1.5,loss:1.6,risk:.4,yes:.25,col:'#ff5a4d',d:'Les marques louches t’adorent. Les autres ont changé de numéro.'},
 {n:'Opportuniste',min:25,g:.9,fee:1.2,loss:1.25,risk:.16,yes:.55,col:'#ffa53d',d:'Bien payé, mal vu. Un dossier peut sortir à tout moment.'},
 {n:'Correct',min:50,g:1,fee:1,loss:1,risk:.04,yes:.8,col:'#8fe3e0',d:'Rien à te reprocher. Enfin, rien de prouvé.'},
 {n:'Irréprochable',min:75,g:1.2,fee:1.1,loss:.6,risk:0,yes:.97,col:'#ffd23e',d:'Les grandes marques t’appellent. Ta mère aussi, plus fière.'}];
const TIER=[['Inconnu',0],['Petit compte',1000],['Créateur',10000],['Star du web',100000],['Célébrité',1e6],['Phénomène mondial',3e7]];
const DEF=()=>({v:2,tours:{},mt:[],mtn:0,cola:[],pot:{},nomo:{},jr:{d:0,n:0,r:0},der:{},bil:{t:{},C:[0,0],K:[0,0],V:[0,0],P:0,F:0},hab:[],sw:'',rec:null,resto:null,cri:{nx:1200,cr:null,pen:{}},ret:null,glh:0,glT:0,glCd:0,glx:'',pbC:0,pbG:0,mam:0,mamT:0,av:null,ex:[],t:Date.now(),name:'',cash:0,f:{gf:0,sa:0,en:0,ba:0},peak:0,staff:{},gear:{phone:0,cam:0,light:0,mic:0,kit:0},home:0,karma:50,klog:[],dirt:[],crisis:null,taps:0,vids:0,pics:0,lives:0,colls:0,earned:0,goal:0,msgs:[],used:{},seen:{},buffs:[],trend:{p:'gf',e:0},com:0,comN:0,debt:0,snd:1,posts:[],vlist:[],prod:null,liveCd:0,liveLog:[],film:8,filmT:0,cardCd:0,lastPost:0,answered:0,plq:0,rel:{},ccd:{},cols:[],sp:null,ch:[newCh()],chA:0,cf:{},cg:{},hot:{},ab:{},sched:[],assoc:null,mood:{L:0,F:0,P:0},later:[],quit:[],leaks:[],leak:null,tail:[],mon:{},pr:{},deal:{},code:null,cans:0,vno:0,shoot:null,spec:null,defi:null,retard:[],hz:{a:[],b:[],ta:0,tb:0,ib:10},src:[],ech:[],vq:[],evm:null,game:null,ctm:{},riv:null,feed:[],dw:0,dl:0,vib:1,wp:0,mus:1,volM:.7,volS:.7,sj:null,sjT:0,off:{desk:0,sofa:0,scr:0,lap:0,tel:0,caf:0},offb:0,offn:0,wish:null,wl:'',stT:0,bvT:0,cat:0,vx:15,am:{},chap:{},apq:[],mi:{},ev:{},q:null,qd:{},qw:0,ft:null,lt:{},biz:{},pj:{i:0,s:-1,a:[],q:0,r:0,c:1,w:1,n0:0,e:0,l:''},stL:0,news:0,v7:1,cote:0,rl:1,enz:{ig:0,st:0,way:'',t0:0,next:0,a:0,d:0,lost:0,kept:0,res:0,b:0,f:0,no:0,pr:0},gv:5,gd:0,gdT:0,gsk:0,gsm:0,gri:0,gev:0,gdN:0,gok:{},capN:Math.random()*400|0,lastPic:0,cons:0,tr:{},ts:{},trs:{},nv:8,play:0});
let S;
/* le mode bêta accélère le temps : il ajoute un décalage à l'heure */
let decal=0;
const now=()=>Date.now()+decal;
const fans=()=>PK.reduce((a,k)=>a+S.f[k],0);
const open_=p=>S.gd?p==='gf'||on(p):S.peak>=P[p].u;
const lvl=()=>S.karma>=75?3:S.karma>=50?2:S.karma>=25?1:0;
const tier=(f=fans())=>{let i=0;while(TIER[i+1]&&f>=TIER[i+1][1])i++;return i};
const staffN=()=>STAFF.reduce((a,s)=>a+(S.staff[s[0]]||0),0)+S.quit.reduce((a,x)=>a+x.q,0);   /* une démission en cours occupe encore sa place */
/* personnes qui n'existent qu'en un seul exemplaire, et leur prénom */
/* certains métiers ont un nombre maximum. Mesuré par simulation : au-delà de 5 monteurs, on ne gagne presque plus de temps */
/* chaque ligne de Humbled a 6 étapes. Un groupe : 5 recrutements, puis une seule formation pour tout le monde. Une personne unique : 1 recrutement, puis 5 formations */
const GRP5=5,plein=k=>(S.staff[k]||0)>=(UNI[k]?1:GRP5);
/* pour un groupe, à chaque recrutement : prix (× le prix de départ) et force (en nombre de débutants) ; puis le prix et la force de la formation */
const GPX=[1, 1.5, 3, 20, 200],PALF=4000,FOR=[0, 1, 2.4, 5.5, 16, 45],FORF=3.5;
const force=(k,n=S.staff[k]||0)=>UNI[k]?n:FOR[Math.min(GRP5,n)];
/* Enzo ne s'achète qu'à la toute première partie. Une fois parti, ou après une pause, il a sa propre chaîne */
const enzPas=()=>!!S.enz.st||S.comN>0;
const UNI={cousin:'Enzo',photo:'Camille',agent:'Agent Genhar',algo:'Numéro 7'};
const TMAX=k=>UNI[k]?5:1;                                 /* formations possibles */
/* les réglages fins (vitesse, chances…) vont de 0 à 10 pour une personne unique, de 0 à 5 pour un groupe */
const ef=(k,L=tl(k))=>L*(UNI[k]?2:5);
const tl=k=>S.staff[k]?S.tr[k]||0:0;
/* une personne unique remplace toute une équipe : elle part plus haut et progresse plus fort */
const trM=(k,L=tl(k))=>(UNI[k]?2.4*1.36**ef(k,L)*perM(k,L):L?FORF:1)*(S.trs[k]&&!enRec(k)?.5:1);
const trCost=(k,L=tl(k))=>Math.ceil(SK[k][4]*(UNI[k]?.9*4.55**L:PALF));
const trTime=(k,L=tl(k))=>UNI[k]?20+50*L:120;             /* secondes */
/* recruter prend du temps aussi : S.trs[k].h. La personne garde sa place, mais ne travaille qu'à son arrivée */
const reTime=k=>k==='cousin'?5:UNI[k]?60:10*2**Math.min(GRP5-1,S.staff[k]||0),enRec=k=>!!S.trs[k]?.h,staffP=()=>staffN()+Object.values(S.trs).filter(x=>x.h).length;
/* ce que la formation débloque : [formation, bonus] */
/* un bonus améliore toujours le geste de la personne elle-même, jamais le tien */
const PERK={
 cousin:[[2,'Ses vidéos rapportent 25 % de plus'],[3,'Ses vidéos rapportent 50 % de plus'],[5,'Ses vidéos rapportent le double']],
 stage:[[1,'Leurs vidéos rapportent beaucoup plus']],
 monteur:[[1,'Montages 30 % plus courts']],
 photo:[[2,'2 photos de plus dans le stockage'],[3,'Ses photos rapportent 30 % de plus'],[5,'Le stockage se remplit en 20 s au lieu de 30']],
 casting:[[1,'Les créateurs acceptent plus souvent, et un scandale sur quatre est évité']],
 mini:[[1,'Leurs idées rapportent 20 % de plus']],
 modo:[[1,'Dons des lives 15 % plus gros']],
 cm:[[1,'Leurs photos rapportent beaucoup plus']],
 agent:[[2,'Sponsors payés 15 % de plus'],[3,'Sponsors payés 30 % de plus'],[5,'Les sponsors font perdre 2 fois moins d’abonnés']],
 ferme:[[1,'Leurs clics rapportent beaucoup plus']],
 algo:[[2,'Tendances ×1,7 au lieu de ×1,5'],[3,'L’algorithme te favorise plus souvent'],[5,'Plus aucun ralentissement surprise']]};
/* les bonus qui augmentent ce que rapporte le geste : [formation, multiplicateur] */
const PERM={cousin:[[2,1.25],[3,1.5],[5,2]],photo:[[3,1.3]]};
const perM=(k,L)=>(PERM[k]||[]).reduce((a,[n,m])=>L>=n?m:a,1);
const has=(k,L)=>tl(k)>=L;
const lossM=()=>(S.pr.ft?.8:1)*LV[lvl()].loss*.9;
const yesP=()=>Math.min(.99,LV[lvl()].yes+(has('casting',1)?.1:0));
const regul=()=>now()-S.lastPost<3e5?1.2:1;            /* publier souvent accélère la croissance */
/* le poids d'un métier dans l'équipe : une personne = 1, chaque niveau de formation ajoute un quart */
const teP=k=>(S.staff[k]||0)*(1+.25*ef(k));
const glob=()=>1.12**S.home*(1+.1*S.com)*LV[lvl()].g*regul()*serM()*drM()*(S.mood.L>now()?.7:1);
const gearM=p=>{const k=Object.keys(GEAR).find(k=>GEAR[k].p===p);return k?1.25**S.gear[k]:1};
/* la canette de Cardiac : pendant 45 secondes, tout accélère à vue d'œil. canX(5) vaut 5 pendant la canette, 1 sinon */
const CANT=45e3,canOn=()=>S.buffs.some(b=>b.k==='card'&&b.e>now()),canX=x=>canOn()?x:1;
const buff=p=>Math.min(3,S.buffs.reduce((m,b)=>b.e>now()&&(b.p==='*'||b.p===p)?m*b.m:m,1)*(S.trend.p===p&&S.trend.e>now()?(has('algo',2)?1.7:1.5):1));
const raw=p=>STAFF.reduce((a,s)=>s[3]===p?a+force(s[0])*s[5]*trM(s[0]):a,0)*(1+(S.offb||0));
const rate=(p,b=1)=>p==='ba'?0:raw(p)*gearM(p)*glob()*(b?buff(p):1);
const rateAll=(b=1)=>PK.reduce((a,p)=>a+rate(p,b),0);
/* les revenus montent moins vite que les abonnés : 10× plus d'abonnés = environ 4,5× plus d'argent */
/* l'équipe de Basement ne rapporte pas d'abonnés : elle rapporte de l'argent */
const teamC=()=>baB()*raw('ba')*gearM('ba');
/* abonnés à avoir SUR l'appli pour pouvoir activer sa monétisation */
const MON={gf:500,sa:1000,en:2000,ba:200};
/* Envy n'a rien à activer : ce sont les marques qui paient, dès que l'appli est installée */
const mon=p=>p==='en'?open_('en'):!!S.mon[p],monS=p=>p==='gf'&&S.gd?2000:MON[p],/* au tout début, il faut d'abord comprendre Goldfish : c'est Enzo qui en parle */
monOk=p=>open_(p)&&!mon(p)&&!(S.gd>0&&S.gd<3&&p==='gf')&&S.f[p]>=monS(p);
const baseCash=p=>(p==='ba'?open_('ba')?fans():0:S.f[p])**.66*P[p].c*1.7*1.06**S.home*(1+.1*S.com)*(1+.03*S.plq);
const cashP=p=>mon(p)?baseCash(p)+(p==='ba'?teamC():0):0;
/* contrats longs et code créateur : une part en plus de tout ce que rapportent les applis */
const codeV=()=>S.code?(.3+.1*S.code.l)*(S.code.p>now()?.4:1):0;
const dealV0=()=>Object.values(S.deal).reduce((a,x)=>a+x,0);
const dealV=()=>dealV0()+bizV();
const cashB=()=>PK.reduce((a,p)=>a+cashP(p),0);
const cashR=()=>cashB()*(1+dealV()+codeV());
const tapV=()=>(1+.05*(S.enz.kept||0))*(.5*gEl()*1.4**S.gear.phone*glob()*buff('gf')+rateAll()*.12);
const tapC=()=>!mon('gf')?0:.012+cashR()*.003;
/* le premier stagiaire est un pote d'Enzo : prix d'ami */
const price=(k,n=1)=>k==='stage'&&S.gd>0&&!S.staff.stage&&n===1?45:UNI[k]?SK[k][4]:Math.ceil(SK[k][4]*GPX[Math.min(GRP5-1,S.staff[k]||0)]);
/* format, durée s, abonnés mini, € mini */
const FORM=[['Vlog filmé debout',30,8,2],['Défi 24 heures',180,55,10],['Documentaire de 4 h',1200,400,55]];
/* ta chaîne SkipAd (S.ch[0]) */
const newCh=(k=null,n='')=>({k,n,co:0,lg:0,br:0,bv:0,x:{'humour':0,'défi':0,'sérieux':0,'drama':0},f:0,p:null,id:[]});
const cur=()=>S.ch[0];
const lean=c=>{const e=Object.entries(c.x).sort((a,b)=>b[1]-a[1]),t=e.reduce((a,x)=>a+x[1],0);return{k:e[0][0],p:t?e[0][1]/t:0,t}};
/* catégorie : dessinée par les dernières vidéos */
const cat=c=>{if(c.k)return c.k;const l=lean(c);return l.t>=2.2&&l.p>=.5?l.k:null};
/* les styles forment un cercle : humour, défi, drama, sérieux. Distance 0 = même style, 1 = voisin, 2 = opposé */
const RING=['humour','défi','drama','sérieux'];
const far=(a,b)=>{const d=Math.abs(RING.indexOf(a)-RING.indexOf(b));return Math.min(d,4-d)};
/* le gain se dégrade avec la distance ; l'effet est plus doux tant que le style n'est pas affirmé */
const fit=(c,s)=>{const k=cat(c),l=lean(c);return k?[1.3,1,.7][far(k,s)]:l.t?[1.12,1,.88][far(l.k,s)]:1};
/* casting et kit de tournage réduisent les écarts de style dans les collabs */
const mit=()=>Math.min(.9,.12*(S.staff.casting||0)+.08*(S.gear.kit||0));
const FAR=[1.4,1,.6],FARK=[0,.03,.08];
const colM=(a,b)=>{const d=far(a,b);return d?FAR[d]+(1.2-FAR[d])*mit():FAR[0]};
const BRV=12;                                              /* une image de marque reste fraîche 12 vidéos */
const COL=[['Jaune','#ffd23e',['humour']],['Orange','#ff8a3d',['humour','défi']],['Rouge','#e6002d',['défi','drama']],['Violet','#7b2fb5',['drama']],['Bleu','#1463c4',['sérieux']],['Vert','#117a46',['sérieux']]];
const brs=(c,d=c)=>{const k=cat(c);return[d.br&&k&&COL[d.co][2].includes(k)?1:0,d.br&&k&&LOGO[d.lg][1]===k?1:0,d.br&&d.bv<BRV?1:0]};
const brand=c=>1+.1*brs(c).reduce((a,x)=>a+x,0);
const brP=()=>Math.max(15,cashR()*60);
const vidGain=(i,ch=cur(),s=null)=>{const m=brand(ch)*(s?fit(ch,s):1);return{f:Math.max(FORM[i][2]*gearM('sa')*glob(),rate('sa',0)*FORM[i][1]*.13)*buff('sa')*m*(s==='drama'?1.2:1)*1.08,c:!mon('sa')?0:Math.max(FORM[i][3],cashR()*FORM[i][1]*.03)*m*(s==='sérieux'?1.2:1)}};
/* une vidéo SkipAd paie un tiers à la sortie, le reste petit à petit */
const NOW_=.35,LAST=[360,1200,3600];                      /* durée de vie d'une vidéo : 6 min, 20 min, 1 h */
const tailR=()=>S.tail.reduce((a,x)=>x.e>now()?{f:a.f+x.f,c:a.c+x.c}:a,{f:0,c:0});
/* la cote Envy : 0 à 100. Elle monte avec les bonnes photos et décide de la taille des contrats */
const COTE=[[0,'Inconnue au bataillon'],[20,'Repérée'],[45,'Convoitée'],[75,'Icône']];
const cLv=()=>mon('en')?cRaw():0;
const cRaw=()=>S.cote>=75?3:S.cote>=45?2:S.cote>=20?1:0;
const cMin=()=>S.staff.photo?10+ef('photo')*4:0;          /* ta photographe entretient ta cote */
/* ce que la cote change : prix de tous les contrats, et chances en négociation */
const COTM=[1,1.25,1.5,1.9],COTN=[0,.06,.12,.18],CV=[0,42,55,70]; /* CV : offre de départ des marques Envy, en secondes de revenus */
const FILM=()=>3+S.gear.phone+(has('photo',2)?2:0),FILMT=()=>has('photo',5)?20:30;                                     /* stockage : 3 photos au début, 8 avec le meilleur téléphone, 1 place libérée toutes les 30 s */
const picGain=q=>Math.max(20*gearM('en')*glob()*buff('en'),rate('en')*3)*q;
const LIVE_S=40,LIVE_CD=240;
const tired=()=>Math.max(.25,(.78)**S.liveLog.filter(t=>now()-t<18e5).length);   /* chaque live récent rapporte 25 % de moins */
const livePool=()=>!mon('ba')?0:Math.max(45,cashR()*90)*baB()*buff('ba')*tired()*(has('modo',1)?1.15:1);        /* plafond de dons d'un live */
const liveRate=()=>baB()*Math.max(3*glob(),rateAll(0)*.05)*tired();
const cardP=()=>Math.max(12,cashR()*100);
/* les bonnes marques paient mieux quand on est connu (un prix par rang de notoriété) ; les louches gardent leur prix */
const SPM=[1,1,1.4,1.9,2.5,3.2],LOUCHE=new Set(['form','land','mob','rug','casi']);
const fee=(s,k)=>(k&&!LOUCHE.has(k)?SPM[tier()]:1)*Math.max(6,cashR()*s)*COTM[cLv()]*LV[lvl()].fee*(has('agent',3)?1.3:has('agent',2)?1.15:1)*(S.mood.F>now()?.6:1)*(S.mood.P>now()?1.35:1);
/* chaque retour ajoute 20 % de gains, pour toujours. Le reste est un coup de fouet de 5 minutes (RETX) */
const comGain=()=>2,RETX=2.4,RETT=3e5;
function earn(c,k='pub'){if(k)src(k,c);S.earned+=c;if(S.debt>0){const r=Math.min(S.debt,c/2);S.debt-=r;c-=r}S.cash+=c}
function gain(p,n){S.f[p]+=n;const t=fans();if(t>S.peak)S.peak=t}
function lose(pct){let n=0;for(const p of PK){const x=S.f[p]*Math.min(.5,pct/100);S.f[p]-=x;n+=x}for(const c of S.ch)c.f*=1-Math.min(.5,pct/100);return n}
/* quand le jeu est fermé, chaque appli vit à son rythme : [force au départ, durée de vie en heures].
   Goldfish retombe en deux ou trois heures, Envy en une demi-journée, SkipAd baisse très lentement.
   Basement, c'est du direct : sans live, rien. Le logement fixe le nombre d'heures payées,
   et une absence ne rapporte jamais plus de 20 % d'abonnés (la moitié du temps = la moitié du plafond) */
const OFFA={gf:[.2,1],sa:[.15,12],en:[.12,3],ba:[0,1]},OFF_MAX=.2;
const offW=(p,h)=>OFFA[p][0]*OFFA[p][1]*(1-Math.exp(-h/OFFA[p][1]));   /* heures de travail normal que vaut l'absence */
function idle(sec){const H=HOME[S.home][4],h=Math.min(sec/3600,H),b=1,x=1+dealV()+codeV(),d={};
 const g=PK.map(p=>[p,rate(p,0)*3600*offW(p,h)*b]),k=Math.min(1,Math.max(20,fans()*OFF_MAX)*b*h/H/Math.max(1e-9,g.reduce((a,q)=>a+q[1],0)));
 for(const p of PK)d[p]=cashP(p)*x*3600*offW(p,h)*b;for(const[p,v]of g)gain(p,v*k);for(const p of PK)earn(d[p],'');
 S.filmT+=sec;while(S.filmT>=FILMT()&&S.film<FILM()){S.filmT-=FILMT();S.film++}if(S.film>=FILM())S.filmT=0;return d}
/* les abonnés et l'argent de l'équipe attendent un geste : voir systemes/metiers.js */
function step(dt,b=1){if(b){pots(dt);autoTick(dt*canX(3))}else for(const p of PK)gain(p,rate(p,b)*dt);if(b&&dt<=90){for(const p of PK)src(p,(cashP(p)-(p==='ba'&&mon('ba')?teamC():0))*dt);const B=cashB()-(mon('ba')?teamC():0),z=bizV();src('pj',B*z*dt);src('pub',(cashR()-teamA()-B*(1+z))*dt)}earn((cashR()-(b?teamA():0))*dt,'');if(b){const x=tailR();gain('sa',x.f*dt);earn(x.c*dt,'sa')}
 if(S.crisis&&b)lose(S.crisis.h*DRA.perte*dt);                                 /* un drama à 50° coûte environ 0,9 % par minute */
 if(S.film>FILM())S.film=FILM();if(S.film<FILM()){S.filmT+=dt;while(S.filmT>=FILMT()&&S.film<FILM()){S.filmT-=FILMT();S.film++}}}
/* créateurs : nom, abonnés, style préféré, phrase, couleur du pull, cheveux, peau */
/* probabilité qu'une vidéo avec ce créateur te retombe dessus plus tard (même ordre que la liste) */
const RK=[.03,.05,.08,0,.18,.03,.12,.14,.02,.1,.06,.03,0,.06,.04,.1,.03,.12,.01];
const DRAMA_RK=.1,HOT=18e5;                                /* une vidéo drama ajoute 10 points de risque ; un scandale dure 30 min */
const CR=[
 ['Papy Manette',8000,'humour','Teste de vieux jeux en hurlant sur la notice.','#4b6a8c','#c9ccd2','#f0c3a4'],
 ['Baby Piscine',14000,'drama','Photos volées, ragots et gros PLOUF. Ses sources : un mec.','#ff5fa2','#f2d16b','#f2b48f'],
 ['Chouquette',1e7,'humour','« SALUT LES BEAUX GOSSES ! » Énervant pendant deux minutes. Adorable après.','#33363d','#3a2a20','#f0c9a6'],
 ['Monsieur Sympa',400000,'sérieux','Le sourire le plus gentil d’Internet. Trop, peut-être.','#fff','#c98a4e','#f7cdb0'],
 ['Maxi Concept',120000,'défi','Ses idées coûtent une fortune. Surtout aux autres.','#ff8a3d','#5a3a22','#f2b48f'],
 ['Lola Positive',350000,'sérieux','Mode, café et bonne humeur contagieuse.','#ff8fb0','#4a2a1c','#c98a62'],
 ['Capitaine Clavier',800000,'défi','A une équipe d’e-sport et plus de voix.','#2f6fe0','#17181b','#d99a6c'],
 ['Jean-Biceps',1.9e6,'défi','Transforme tout en séance de sport. Même la sieste.','#ffb02e','#1c1614','#e0a37c'],
 ['Léo Résume',4.5e6,'sérieux','L’actu en 90 secondes. La tienne aussi.','#2b3a67','#5a3a22','#f7cdb0'],
 ['Pif et Rigolo',9e6,'humour','Trois anecdotes, un mensonge, un gage.','#2fa7c4','#a8532c','#f0c3a4'],
 ['Frérot Tranquille',3e7,'humour','Énorme sans se lever du canapé.','#7a8a5a','#17181b','#c98a62'],
 ['Presse-Agrume',1.9e8,'humour','Le patron. On ne l’invite pas, il invite.','#ff9a2e','#6b4226','#f7cdb0'],
 ['Un œuf',1e9,'sérieux','N’a jamais rien dit. C’est sa force.','#fff','#fff','#f3e3cd'],
 ['Banane Studio',1,'humour','Enzo, Lolo, deux voix et zéro visage.','#ffd23e','#7a4a1d','#ffd23e'],
 ['Capitaine Zéro',1.3e6,'sérieux','Des lives de 54 heures pour la bonne cause.','#17294a','#3a221b','#f0c9a6'],
 ['Fourchette',1.5e7,'défi','Une vidéo avec lui, puis il part faire un truc absurde.','#2f7d6b','#e9bd4a','#f2b48f'],
 ['Docteur W',5.5e7,'drama','L’ancien. Joue tous les rôles, surtout les méchants.','#fff','#17181b','#c98a62'],
 ['Mister Billet',4.5e8,'défi','Donne des valises de billets pour des bêtises.','#4fb3e8','#6b4226','#f7cdb0'],
 ['Le Retraité',9e7,'sérieux','Une vidéo tous les trois ans. Tout s’arrête.','#5b74c4','#8a8f98','#f0c3a4']].map((c,i)=>({n:c[0],get b(){return i===3&&S.pr.fall?200:i===7&&S.pr.r7?(S.pr.r7===1?2.1e8:1.75e8):i===13?S.enz.b||1:+c[1]},get f(){return i===3&&S.pr.fall?200:S.cf[i]||+c[1]},rk:RK[i],s:c[2],d:c[3],h:c[4],hr:c[5],sk:c[6]}));
const COLT=150,COLCD=2700e3;                               /* tournage 2 min 30, 45 min entre deux vidéos avec le même créateur */
const colGain=(i,ok)=>Math.min(CR[i].f*.05,Math.max(60,fans()*.04))*ok*(CP[i]?.x||1)*(1+.1*Math.min(5,S.rel[i]||0))*(ami(i)?1.2:1)*Math.min(1.5,buff('sa'));
/* récompenses de paliers */
const LOGO=[['Sourire','humour','<circle cx="30" cy="30" r="19" fill="#fff"/><circle cx="23" cy="26" r="3" fill="#17181b"/><circle cx="37" cy="26" r="3" fill="#17181b"/><path d="M20 34c4 10 16 10 20 0z" fill="#17181b"/>'],['Banane','humour','<path d="M16 16c2 22 16 32 32 26-2 6-10 9-18 7C18 46 10 32 12 18z" fill="#fff"/><path d="M11 13h7v6h-7z" fill="#17181b"/>'],['Éclair','défi','<path d="M35 6 14 34h13l-4 20 23-30H32z" fill="#fff"/>'],['Coupe','défi','<path d="M18 12h24v12c0 9-6 14-12 14s-12-5-12-14z" fill="#fff"/><path d="M18 16h-7c0 8 3 12 9 12M42 16h7c0 8-3 12-9 12" fill="none" stroke="#fff" stroke-width="4"/><path d="M27 36h6v8h7v5H20v-5h7z" fill="#fff"/>'],['Livre','sérieux','<path d="M30 18c-6-5-13-6-19-5v31c6-1 13 0 19 5 6-5 13-6 19-5V13c-6-1-13 0-19 5z" fill="#fff"/><path d="M30 18v31" stroke="#17181b" stroke-width="2.500"/>'],['Loupe','sérieux','<circle cx="26" cy="26" r="13" fill="none" stroke="#fff" stroke-width="6"/><path d="m36 36 13 13" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'],['Flamme','drama','<path d="M31 6c3 10 15 15 15 29 0 11-7 18-16 18s-16-7-16-17c0-8 5-12 7-18 3 3 5 6 5 9 4-5 6-12 5-21z" fill="#fff"/>'],['Larme','drama','<path d="M30 8c7 13 14 20 14 29 0 9-6 15-14 15s-14-6-14-15c0-9 7-16 14-29z" fill="#fff"/><path d="M23 38c0 5 3 8 7 8" stroke="#17181b" stroke-width="3" fill="none" stroke-linecap="round"/>']];
S=DEF();
const PLQ=[[1e3,'Punaise en liège','#c98f5a','#8a5a34'],[1e4,'Plaque de carton','#c9a16b','#7a5230'],[1e5,'Plaque d’argent','#dfe5ec','#8d98a6'],[1e6,'Plaque d’or','#ffd23e','#b07d00'],[1e7,'Plaque de diamant','#9be7ff','#2b8fb3'],[1e8,'Plaque de rubis','#ff5470','#8f0f2b'],[1e9,'Œuf d’or massif','#ffe58a','#c98a00']];
