/* ---------- la barre du haut ---------- abonnés, argent, karma, et l'objectif en cours. Elle reste sur tous les écrans, dès qu'on a un compte.
   Tout se lit ici : les applis ne répètent ni l'argent ni l'objectif */
/* les objectifs en quelques mots, dans le même ordre que GOALS */
const GCOURT=['Poster 15 vidéos','Recruter Enzo','Répondre à un message','Former Enzo','Changer de téléphone','Être payé sur Goldfish','Avoir SkipAd','Sortir une vidéo','3 vidéos du même genre','Avoir Envy','Prendre 8 photos','Quitter la chambre','10 000 abonnés','Tourner à deux','Avoir Basement','Faire un live','Publier ton livre','Être payé sur Basement','L’image de ta chaîne','Plaque d’argent','Une équipe de 20','Atteindre 75 de karma','L’appart en briques','Plaque d’or','Ouvrir un restaurant','','Tourner avec 6 créateurs','Le loft-studio','Plaque de diamant','Lancer ta marque','Dépasser Frérot Tranquille','Plaque de rubis','L’équipe d’e-sport','Dépasser Presse-Agrume','Emménager dans ta tour','Battre l’œuf'];
/* pendant le début guidé, l'objectif suit l'étape. fil : le lien est dans la conversation d'Enzo */
const hudG=()=>{const s=S.gd,f=fans(),x=(n,p,a)=>({n,p:Math.min(1,p),a});
 return s===1?x('Tes 100 premiers abonnés',f/GFANS,'gf'):s<4?x('Être payé',f/monS('gf'),'gf'):s<7?x('Un vrai téléphone',S.cash/GEAR.phone.c[0],on('ho')?'ho':'fil'):s===7?x('Embaucher Enzo',S.cash/15,on('hu')?'hu':'fil'):s===8?on('sa')?x('Ta première vidéo',S.mt.length?1-S.mt[0].r/FORM[S.mt[0].i][1]:0,'sa'):x('Ta chaîne SkipAd',f/GSKIP,f<GSKIP?'gf':'fil'):x('Une caméra',S.cash/GEAR.cam.c[0],'ho')};
/* n : le texte · p : l'avancée, de 0 à 1 · a : où aller · ok : réussi, à encaisser */
function hudO(){if(gdDeb())return hudG();const g=goalVu();if(!g)return{n:'N° 1 mondial. Même l’œuf te suit',p:1,a:''};
 return g[4]?{n:g[5].length>1?g[5].length+' objectifs réussis':GCOURT[g[5][0]],p:1,ok:g[2]}:{n:GCOURT[S.goal],p:Math.min(1,g[1]),a:g[3]}}
T.hun=()=>hudO().n;T.hup=()=>{const o=hudO();return o.ok?'Encaisser '+eur(o.ok):Math.floor(o.p*100)+' %'};W.hup=()=>hudO().p*100;T.huk=()=>String(Math.round(S.karma));
$('hud').innerHTML=`<div>${[['ab','fans','n','Abonnés'],['ar','cash','a','Argent'],['ka','huk','k','Karma']].map(([i,v,a,n])=>`<button class="h${i}" data-a="hud:${a}" aria-label="${n}">${pic(i)}<b data-t="${v}"></b></button>`).join('')}</div><button class="huo" data-a="hud:o"><i data-w="hup"></i><span data-t="hun"></span><b data-t="hup"></b></button>`;
function hudMaj(){const v=!!S.name;$('hud').hidden=!v;phone.classList.toggle('hud',v);if(v)$('hud').classList.toggle('ok',!gdDeb()&&!!goalVu()?.[4])}
/* la barre se lit partout, mais elle ne coupe jamais un live, une fenêtre ou une scène */
const hudLibre=()=>!R.live&&!R.gl&&!R.pan&&!$('modal').innerHTML&&!['lock','perso','setup'].includes(R.app);
Object.assign(A,{hud(k){if(!hudLibre())return;if(k==='n'||k==='a')return A.wid(k);if(k==='k')return on('ra')?A.open('ra'):beep(500,.05);
 const o=hudO();if(o.ok)return A.claim();if(!o.a)return;beep(620,.05);o.a==='fil'?A.fil('Enzo'):A.to(o.a)}});
