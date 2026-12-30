/* ========== PARTAGE : une image des chiffres du moment, différente à chaque fois ==========
   L'image est dessinée sur le téléphone (1080 × 1350) : rien n'est envoyé nulle part tant que le joueur ne choisit pas une appli. */
const PTI='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7.500 7 12 2.700 16.500 7M8 10.500H6a1.500 1.500 0 0 0-1.500 1.500v7.500A1.500 1.500 0 0 0 6 21h12a1.500 1.500 0 0 0 1.500-1.500V12a1.500 1.500 0 0 0-1.500-1.500h-2"/></svg>';
const RFI='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.300 6.300M20 4.500V11h-6.500"/></svg>';
const ptB=()=>`<button class="ptb" data-a="partage" aria-label="Partager tes chiffres">${PTI}</button>`;
/* l'appli où le joueur a passé le plus de temps */
const favA=()=>Object.entries(S.bil.t).filter(([k,v])=>V[k]&&FK_N[k]&&v>60).sort((a,b)=>b[1]-a[1])[0]?.[0];
const FK_N={gf:'Goldfish',sa:'SkipAd',en:'Envy',ba:'Basement',gh:'Ghosted',ra:'Ratio',hu:'Humbled',ho:'Hoarder',va:'Vanity',ev:'Oxybed',pj:'Bankrupt'};
/* une carte : [condition, fond, tête, grand chiffre, légende, phrases possibles] */
const PTC=[
 ['ab',()=>1,'#ffd23e',6,()=>fmt(fans()),()=>'abonnés',['Je n’en connais aucun. Je les aime tous.','Ma mère compte double.','La plupart sont réels. Je crois.']],
 ['ar',()=>S.earned>=100,'#8fdc9a',5,()=>eur(S.earned),()=>'gagnés en tout',['J’ai tout réinvesti dans des canettes.','Mon banquier m’appelle « chef ».','En parlant tout seul devant un téléphone.']],
 ['fa',()=>!!favA(),'#ff9fc0',1,()=>FK_N[favA()],()=>'mon appli préférée',['J’y vis. J’y paie presque un loyer.','Je dis « cinq minutes ». C’est faux.','On ne se quitte plus, elle et moi.']],
 ['dr',()=>S.dw>=1,'#ff8d7a',4,()=>fmt(S.dw),()=>S.dw>1?'dramas éteints':'drama éteint',['Le prochain est déjà en route.','J’ai dormi pendant deux d’entre eux.','Internet a oublié. Pas ma mère.']],
 ['eq',()=>staffN()>=3,'#a9dcf5',5,()=>fmt(staffN()),()=>'personnes travaillent pour moi',['Personne ne sait ce que fait l’autre.','Le café est froid. L’ambiance aussi.','Ils ont un groupe sans moi. Je le lis.']],
 ['ka',()=>S.answered>=3,'#c9b4ff',()=>S.karma>=50?6:5,()=>Math.round(S.karma)+' / 100',()=>'de karma',()=>S.karma>=75?['Un ange. Un ange monétisé.','Je rends même les stylos.']:S.karma>=50?['Rien à me reprocher. Enfin, rien de prouvé.','Je m’excuse vite. C’est tout un art.']:['Mes excuses sont déjà en montage.','J’ai un dossier. Plusieurs, en fait.']],
 ['tp',()=>S.play>=1800,'#ffb25e',2,()=>dur(S.play),()=>'à jouer à l’influenceur',['J’aurais pu apprendre le piano.','C’est du travail. Arrêtez de rire.','Mes plantes sont mortes. Belle vidéo.']]];
let ptF=null,ptU='';
const ptImg=s=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
/* écrit un texte centré, en réduisant la taille jusqu'à ce qu'il tienne sur `n` lignes */
function ptTxt(g,t,y,taille,poids,n=1,L=940){for(;;taille-=4){g.font=`${poids} ${taille}px ${poids>=900?'Rubik':'Figtree'}, sans-serif`;const l=[''];for(const m of t.split(' ')){const x=(l.at(-1)+' '+m).trim();if(g.measureText(x).width>L&&l.at(-1))l.push(m);else l[l.length-1]=x}
 if(taille<30||l.length<=n&&l.every(x=>g.measureText(x).width<=L)){l.forEach((x,i)=>g.fillText(x,540,y+i*taille*1.18));return y+(l.length-1)*taille*1.18}}}
async function ptFaire(c){const v=x=>typeof x==='function'?x():x,[,,fond,tete,gros,leg,mots,dessin]=c,D={gros:v(gros),leg:v(leg),mot:fresh('pt'+c[0],v(mots)),nom:'@'+S.name,svg:dessin?dessin():ART.dessin(av(),{fond:0,bouche:v(tete),vb:'-150 -150 900 1050',at:'width="900" height="1050"'}),bas:[[fmt(fans()),'abonnés'],[eur(S.earned),'gagnés'],[TIER[tier()][0],'notoriété']]};
 await Promise.all(['900 200px Rubik','700 50px Figtree'].map(f=>document.fonts?.load(f)));
 const k=document.createElement('canvas');k.width=1080;k.height=1350;const g=k.getContext('2d');g.fillStyle=fond;g.fillRect(0,0,1080,1350);
 g.fillStyle='#ffffff38';for(let a=0;a<18;a+=2){g.beginPath();g.moveTo(540,900);for(const z of[a,a+1])g.lineTo(540+1600*Math.cos(z*Math.PI/9+.17),900+1600*Math.sin(z*Math.PI/9+.17));g.fill()}
 g.fillStyle='#17181b';g.textAlign='center';g.textBaseline='alphabetic';
 g.font='800 46px Figtree, sans-serif';g.fillText(D.nom,540,92);
 ptTxt(g,D.gros,290,220,900);let y=ptTxt(g,D.leg,394,62,800);ptTxt(g,D.mot,y+72,46,600,2,900);
 const im=await ptImg(D.svg);g.drawImage(im,130,500,820,957);
 /* le bandeau du bas : trois chiffres, toujours à jour */
 g.fillStyle='#17181b';g.beginPath();g.moveTo(0,1180);g.lineTo(1080,1180);g.lineTo(1080,1350);g.lineTo(0,1350);g.fill();g.fillStyle='#fff';
 D.bas.forEach(([a,b],i)=>{const x=190+i*350;g.font='900 50px Rubik, sans-serif';let t=50;while(g.measureText(a).width>325&&t>24)g.font=`900 ${t-=2}px Rubik, sans-serif`;g.fillText(a,x,1244);g.font='600 32px Figtree, sans-serif';g.fillText(b,x,1286)});
 g.font='600 27px Figtree, sans-serif';g.fillStyle='#ffffffb8';g.fillText('Influencer Simulator',540,1330);
 return new Promise(ok=>k.toBlob(ok,'image/png'))}
/* prépare une nouvelle carte, jamais la même que la précédente, puis la montre avant de partager */
async function ptOuvre(une){const l=PTC.filter(c=>c[1]()&&c[0]!==R.ptd),c=une||pick(l.length?l:PTC.slice(0,1));R.ptd=c[0];
 try{const b=await ptFaire(c);if(!b)throw 0;ptF=new File([b],'influencer-simulator.png',{type:'image/png'});if(ptU)URL.revokeObjectURL(ptU);ptU=URL.createObjectURL(b);
  sheet(`<img class="pti" src="${ptU}" alt="Tes chiffres du moment, en image"><div class="ptr"${une?' style="grid-template-columns:1fr"':''}>${une?'':`<button class="btn" data-a="partage" aria-label="Une autre image">${RFI}</button>`}<button class="btn go" data-a="ptgo" aria-label="Partager">${PTI}</button></div><button class="lirg" data-a="shut">Fermer</button>`)}catch{no('Image impossible à créer sur ce téléphone.')}}
Object.assign(A,{partage(){ptOuvre()},
 async ptgo(){if(!ptF)return;if(navigator.canShare?.({files:[ptF]})){try{await navigator.share({files:[ptF]})}catch{}return}
  /* pas de menu de partage (ordinateur) : l'image est enregistrée */
  const a=document.createElement('a');a.href=ptU;a.download=ptF.name;a.click()}});
