/* ========== LA MÉMOIRE DES PARTIES ==========
   Tout ce que tu choisis est rangé dans S.tours, un tiroir par partie :
     S.tours = { 1: { c: { mmB: 1, renvoi_photo: 'sec' }, v: { mamieAge: 82, enzo: 'banane', … } }, 2: { … } }
   c : les choix (la réponse 0, 1 ou 2 à chaque message, les renvois). v : l'état des personnages quand la partie s'est terminée.
   Une partie pas encore jouée n'a pas de tiroir : on lit null.
   Le reste du jeu ne devine rien : il lit une variable d'ici.
     retient('clé', valeur)   note un choix dans la partie en cours
     choix('clé')             le choix de cette partie · choix('clé', 1) celui de la partie d'avant · null s'il n'existe pas
     dejaVu('clé')            ce message a-t-il déjà eu sa réponse dans une partie d'avant ?
     avant('mamieAge')        l'état à la fin de la partie d'avant · avant('mamieAge', 2) celle d'encore avant
     etat('enzo')             l'état en ce moment */
const tourDe=(n=0)=>S.tours?.[partie()-n]||null;
const retient=(k,v)=>{const p=partie();S.tours=S.tours||{};(S.tours[p]=S.tours[p]||{c:{},v:null}).c[k]=v};
const choix=(k,n=0)=>tourDe(n)?.c?.[k]??null;
const avant=(k,n=1)=>tourDe(n)?.v?.[k]??null;
const toursAvant=()=>Object.entries(S.tours||{}).filter(([n])=>+n<partie()).map(x=>x[1]);
const dejaVu=k=>toursAvant().some(t=>t.c?.[k]!=null);
/* dans n'importe quelle partie, celle-ci comprise */
const jamaisOuv=(k,f)=>Object.values(S.tours||{}).some(t=>t.c?.[k]!=null&&f(t.c[k]));

/* ---------- les variables : [ce qu'elle raconte, sa valeur en ce moment] ---------- */
const VAR={
 enzo:["Where’s Enzo",()=>S.staff.cousin?'equipe':!enzPas()?'dispo':dash()?'banane':'parti'],
 enzoFin:["How you parted: 0 together, 1 mad, 2 on good terms",()=>{const z=S.enz;return z.st>=6||z.st&&z.way==='aide'?2:z.st?1:0}],
 camille:["Where’s Camille",()=>S.staff.photo?'equipe':camViree()?'renvoyee':partie()>=3?'celebre':'dispo'],
 camilleAmie:["Camille forgave you",()=>camAmie()?1:0],
 mamieAge:["Grandma’s age",()=>mamieAge()],
 mamieFete:["Grandma had her birthday",()=>S.qd.mam?1:0],
 mamieChaine:["Grandma has her own channel",()=>mamieChaine()?1:0],
 mamanChaine:["Mom has her own channel",()=>mamOn()?1:0],
 chat:["The cat",()=>CATN[S.cat]||"not yet"],
 logement:["Your place, and the backdrop of your photos",()=>HOME[S.home][0]],
 equipe:["People on the team",()=>staffN()],
 renvois:["People fired",()=>Object.keys(tourDe()?.c||{}).filter(k=>k.startsWith('renvoi_')).length],
 livre:["The book",()=>S.pj.i>0?'sorti':'non'],
 resto:["The restaurant",()=>S.pj.i<2?'non':["closed",'ouvert',"bankrupt","saved"][S.resto?.st||0]],
 marque:["The brand",()=>S.pj.i>2?"launched":'non'],
 esport:["The esports team",()=>S.pj.i>3?'championne':'non'],
 amis:["Creator friends (kept from run to run)",()=>CR.map((c,i)=>S.am[i]>=2?c.n:'').filter(Boolean)],
 karma:["Karma (resets to 50 every run)",()=>Math.round(S.karma)],
 pic:["Follower record",()=>Math.round(S.peak)]};
const etat=k=>{try{return VAR[k][1]()}catch{return null}};
const photoEtat=()=>Object.fromEntries(Object.keys(VAR).map(k=>[k,etat(k)]));
/* à la fin d'une partie, on ferme son tiroir */
function fermeTour(){const p=partie();S.tours=S.tours||{};const t=S.tours[p]=S.tours[p]||{c:{},v:null};t.v=photoEtat();return S.tours}

/* ---------- les personnages, calculés avec les variables ---------- */
/* Mamie a 82 ans dans la première partie, et un an de plus à chaque nouvelle partie */
const mamieAge=()=>81+partie();
/* elle ouvre sa chaîne si tu le lui proposes. Et si elle a fait sa fête dans une partie d'avant, elle l'a ouverte pendant ta pause */
const mamieChaine=()=>jamaisOuv('Emama',v=>v===0)||toursAvant().some(t=>t.v?.mamieFete);
const mamieF=()=>Math.max(4e5,Math.min(9e6,fans()*.45));
/* Camille : renvoyée une fois, elle ne revient plus jamais. À partir de la partie 3, elle est trop connue pour toi */
const camViree=()=>jamaisOuv('renvoi_photo',()=>true);
const camAmie=()=>!camViree()&&(jamaisOuv('km1',v=>v===0)||jamaisOuv('km2',v=>v===0));
/* ceux qu'on ne peut pas (ou plus) embaucher */
const pasLa=k=>k==='cousin'?enzPas():k==='photo'?camViree()||partie()>=3:false;
/* ta nouvelle équipe a-t-elle rattrapé celle d'avant ? Son matériel est resté au studio : avant ça, personne ne réclame rien */
const eqRattrape=()=>staffN()>=Math.min(30,avant('equipe')||0);
const jetons=x=>String(x??'').replaceAll('{age}',()=>mamieAge()).replaceAll('{mam}',()=>fmt(mamieF()));

/* une sauvegarde : seulement des clés simples et des valeurs courtes */
function toursOk(t){const o={},v1=x=>typeof x==='number'?(isFinite(x)?x:0):typeof x==='string'?x.slice(0,40).replace(/[<>&]/g,''):Array.isArray(x)?x.slice(0,20).map(v1):null;
 for(const[n,d]of Object.entries(t&&typeof t==='object'?t:{}).slice(0,60))if(/^\d{1,3}$/.test(n)&&d){const f=(z,m)=>Object.fromEntries(Object.entries(z||{}).filter(([k])=>/^\w{1,24}$/.test(k)).slice(0,m).map(([k,x])=>[k,v1(x)]));o[n]={c:f(d.c,600),v:d.v?f(d.v,60):null}}return o}
/* partie commencée avant la mémoire : on retrouve la partie d'avant grâce à son bilan. Celles d'encore avant n'ont jamais été gardées */
function toursAnciens(){if(!S.comN||S.tours[S.comN]||!S.rec)return;const v=S,n=S.comN;let p=null;S=Object.assign(DEF(),v.rec,{comN:n-1,am:v.am,cat:v.cat,tours:{}});try{p=photoEtat()}finally{S=v}S.tours[n]={c:{},v:p}}
