/* ---------- la barre du haut ---------- abonnés, argent, karma, et l'objectif en cours. Elle reste sur tous les écrans, dès qu'on a un compte.
   Tout se lit ici : les applis ne répètent ni l'argent ni l'objectif */
/* les objectifs en quelques mots, dans le même ordre que GOALS */
const GCOURT=["Post 15 videos","Hire Enzo","Reply to a message","Train Enzo","Get a new phone","Get paid on Goldfish","Get SkipAd","Release a video","3 videos of the same kind","Get Envy","Take 8 photos","Leave the bedroom","10,000 followers","Film with someone","Get Basement","Go live","Publish your book","Get paid on Basement","Your channel’s image","Silver plaque","A team of 20","Reach 75 karma","The brick apartment","Gold plaque","Open a restaurant",'',"Film with 6 creators","The studio loft","Diamond plaque","Launch your brand","Pass Chill Bro","Ruby plaque","The esports team","Pass Juicer","Move into your tower","Beat the egg"];
/* pendant le début guidé, l'objectif suit l'étape. fil : le lien est dans la conversation d'Enzo */
const hudG=()=>{const s=S.gd,f=fans(),x=(n,p,a)=>({n,p:Math.min(1,p),a});
 return s===1?x("Your first 100 followers",f/GFANS,'gf'):s<4?x("Get paid",f/monS('gf'),'gf'):s<7?x("A real phone",S.cash/GEAR.phone.c[0],on('ho')?'ho':'fil'):s===7?x("Hire Enzo",S.cash/15,on('hu')?'hu':'fil'):s===8?on('sa')?x("Your first video",S.mt.length?1-S.mt[0].r/FORM[S.mt[0].i][1]:0,'sa'):x("Your SkipAd channel",f/GSKIP,f<GSKIP?'gf':'fil'):x("A camera",S.cash/GEAR.cam.c[0],'ho')};
/* n : le texte · p : l'avancée, de 0 à 1 · a : où aller · ok : réussi, à encaisser */
function hudO(){if(gdDeb())return hudG();const g=goalVu();if(!g)return{n:"World no. 1. Even the egg follows you",p:1,a:''};
 return g[4]?{n:g[5].length>1?g[5].length+" goals completed":GCOURT[g[5][0]],p:1,ok:g[2]}:{n:GCOURT[S.goal],p:Math.min(1,g[1]),a:g[3]}}
T.hun=()=>hudO().n;T.hup=()=>{const o=hudO();return o.ok?"Collect "+eur(o.ok):Math.floor(o.p*100)+'%'};W.hup=()=>hudO().p*100;T.huk=()=>String(Math.round(S.karma));
$('hud').innerHTML=`<div>${[['ab','fans','n',"Followers"],['ar','cash','a',"Money"],['ka','huk','k','Karma']].map(([i,v,a,n])=>`<button class="h${i}" data-a="hud:${a}" aria-label="${n}">${pic(i)}<b data-t="${v}"></b></button>`).join('')}</div><button class="huo" data-a="hud:o"><i data-w="hup"></i><span data-t="hun"></span><b data-t="hup"></b></button>`;
function hudMaj(){const v=!!S.name;$('hud').hidden=!v;phone.classList.toggle('hud',v);if(v)$('hud').classList.toggle('ok',!gdDeb()&&!!goalVu()?.[4])}
/* la barre se lit partout, mais elle ne coupe jamais un live, une fenêtre ou une scène */
const hudLibre=()=>!R.live&&!R.gl&&!R.pan&&!$('modal').innerHTML&&!['lock','perso','setup'].includes(R.app);
Object.assign(A,{hud(k){if(!hudLibre())return;if(k==='n'||k==='a')return A.wid(k);if(k==='k')return on('ra')?A.open('ra'):beep(500,.05);
 const o=hudO();if(o.ok)return A.claim();if(!o.a)return;beep(620,.05);o.a==='fil'?A.fil('Enzo'):A.to(o.a)}});
