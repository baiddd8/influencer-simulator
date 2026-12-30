/* ========== LE BILAN : à 1 million d'abonnés, la partie racontée en pages qu'on fait glisser ==========
   Chaque page a son icône de partage. À la fin : le générique, puis continuer ou faire une pause.
   S.bil : t = secondes par appli, C/K/V = [essais, réussites] dans les dramas, P = contrats signés, F = vidéos à soi */
const BILAN=1e6;
const biOk=()=>S.peak>=BILAN;
/* ---------- la personnalité : quatre notes entre 0 et 1, tirées de la façon de jouer ---------- */
function biNotes(){const b=S.bil,n=b.C[0]+b.K[0]+b.V[0],u=x=>Math.max(0,Math.min(1,x)),h=Math.max(.5,S.play/3600);
 return{artiste:u((S.pics*.5+(b.F||S.vids*.4))/h/22)*.85,
  ange:u((S.karma-50)/45)*.75+b.C[0]/(n+3)*.4,
  clash:(b.K[0]*1.3+b.V[0]*.7)/(n+3)+u((45-S.karma)/45)*.6,
  business:u((b.P||0)/14)*.45+u(Object.keys(S.deal).length/2)*.2+(S.code?.15:0)+u(S.pj.i/4)*.2}}
const biQui=()=>Object.entries(biNotes()).sort((a,b)=>b[1]-a[1])[0][0];
const biPq={artiste:()=>`${fmt(S.pics+S.vids)} photos et vidéos. Tu crées comme tu respires : fort, et près du micro.`,
 ange:()=>`${Math.round(S.karma)} de karma. Tu t’excuses même quand c’est la faute des autres.`,
 clash:()=>S.bil.K[0]?`${S.bil.K[0]} clash${S.bil.K[0]>1?'s':''}. Tu ne cherches pas les problèmes. Ils ont ton adresse.`:'Tu ne cherches pas les problèmes. Ils ont ton adresse.',
 business:()=>'Tu as vendu de l’eau, du thé et ton prénom. Dans cet ordre.'};
/* ---------- les moments clés : seulement ce qui est vraiment arrivé ---------- */
function biMom(){const am=CR.map((_,i)=>i).filter(ami).sort((a,b)=>S.am[b]-S.am[a])[0],v=k=>visage(k),pj=k=>`<span class="bio">${px3(PJI[k])}</span>`,l=[];
 if(S.enz.st>=6)l.push([v('enzo'),'Enzo est revenu','Vous vous êtes réconciliés devant un gratin.']);else if(S.enz.st>=1)l.push([v('enzo'),'Enzo est parti','Il a gardé ton chargeur.']);else if(S.staff.cousin)l.push([v('enzo'),'Enzo, premier employé','Payé en goûters.']);
 if(S.pj.i>=2)l.push([pj('resto'),'Le restaurant a fermé','Comme prévu par tout le monde.']);
 if(am!=null)l.push([visage(CRK[am]),CR[am].n+', ton ami','Un vrai. Sans contrat.']);
 if(S.pr.fall)l.push([visage('sympa'),'La chute de Monsieur Sympa','Le jacuzzi, lui, va bien.']);
 if(S.pj.i>=4)l.push([pj('esport'),'Champions','Capitaine Clavier a repris la coupe deux fois.']);
 if(S.pj.i>=3)l.push([pj('marque'),'Ta marque en rayon','Entre les éponges et les piles.']);
 if(S.qd.mam)l.push([v('mamie'),'Les 82 ans de Mamie','Elle est plus connue que toi.']);
 if(S.qd.zev)l.push([visage('zero'),'54 heures de direct','Tu as dormi sur un câble.']);
 if(S.pj.i>=1)l.push([pj('livre'),'Tu as écrit un livre','Des gens l’ont lu. Exprès.']);
 if(S.seen.crisis1||S.dw)l.push([moi(4),'Ton premier drama','Internet a oublié. Pas toi.']);
 l.push([moi(1),'Le premier million','Tu as crié. Les voisins aussi.']);if(S.home)l.push([moi(6),'Tu as quitté la chambre','Maman a gardé tes posters.']);
 return l.slice(0,4)}
const biTps=()=>Object.entries(S.bil.t).filter(([k,v])=>FK_N[k]&&v>=60).sort((a,b)=>b[1]-a[1]);
/* le personnage en pull gris, pour la pause */
const biGris=(e=0)=>{const c=[...ART.COUL[clr()]];c[0]='#2f3138';c[1]='#a3a7b0';c[2]='#5b5f69';return ART.dessin({...av(),tenue:ART.PERSOS.client.o.tenue,coul:c,soleil:0},{bouche:e,vb:'-150 -170 900 760'})};
/* ---------- les pages : [clé, fond, contenu, image à partager] ---------- */
function biPages(){const T=biTps(),b=S.bil,n=b.C[0]+b.K[0]+b.V[0],q=biQui(),p=ART.PROFILS[q],m=biMom(),fig=(e,o)=>`<div class="bif">${o||ART.dessin(av(),{fond:0,bouche:e,vb:'-150 -150 900 900'})}</div>`,
  li=(a,v)=>`<div><span>${a}</span><b>${v}</b></div>`,l=[];
 l.push(['ab','#ffd23e',`<p class="bis">@${esc(S.name)}</p><h2>${fmt(S.peak)} d’abonnés</h2><p class="bit">Regarde ce que tu as fait. Tout seul. Avec ${Math.max(1,staffN())} personne${staffN()>1?'s':''}.</p>${fig(1)}<button class="btn big" data-a="biN">Voir mon bilan</button>`]);
 l.push(['ar','#8fdc9a',`<h2>Tes gros chiffres</h2><div class="bil">${li('Temps de jeu',dur(S.play).replace(/ (\d\d)$/,' $1'))}${li('Argent gagné',eur(S.earned))}${li('Vidéos SkipAd',fmt(S.vids))}${li('Photos',fmt(S.pics))}${li('Lives',fmt(S.lives))}${li('Clics sur Goldfish',fmt(S.taps))}</div><p class="bit">Tu aurais pu apprendre le piano.</p>`]);
 l.push(T.length?['fa','#ff9fc0',`<p class="bis">Ton appli préférée</p><div class="biA">${icon(T[0][0])}</div><h2>${FK_N[T[0][0]]}</h2><p class="bit">${dur(T[0][1])} ensemble. C’est presque une relation.</p><div class="bib">${T.slice(1,5).map(([k,v])=>`<div>${icon(k)}<i><u style="width:${Math.max(4,v/T[0][1]*100)}%"></u></i><b>${dur(v).replace(/ min.*/,' min')}</b></div>`).join('')}</div>`]:['fa','#ff9fc0',`<p class="bis">Ton appli préférée</p><h2>Mystère</h2><p class="bit">Le jeu vient juste de commencer à compter. Reviens dans quelques minutes.</p>${fig(5)}`]);
 l.push([n||S.dw?'dr':'ka','#ff8d7a',`<h2>${S.dw?fmt(S.dw)+' drama'+(S.dw>1?'s':'')+' éteint'+(S.dw>1?'s':''):'Aucun drama. Suspect.'}</h2>${n?`<div class="bil">${[['C','Calmé'],['K','Clashé'],['V','Vanné']].map(([k,w])=>li(w,b[k][0]+' fois'+(b[k][0]?`<small>${b[k][1]} réussie${b[k][1]>1?'s':''}</small>`:''))).join('')}</div>`:''}<div class="bik"><b>${Math.round(S.karma)}</b><span>de karma<br>${LV[lvl()].n}</span></div>${n?'':fig(4)}`]);
 l.push(['mo','#a9dcf5',`<h2>Tes moments clés</h2><div class="bim">${m.map(x=>`<div>${x[0]}<b>${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div>`]);
 l.push(['pe',p.f,`<p class="bis">Au fond, tu es</p><h2>${p.n}</h2><div class="bif gr">${ART.profil(av(),q,{fond:0,vb:'-150 -240 900 1180'})}</div><p class="bit">${biPq[q]()}</p>`]);
 l.push(['ge','#17181b',biGen()]);
 l.push(['fi','#22242b',`<div class="big">${biGris()}</div><h2>Et maintenant ?</h2><p class="bit">Tu peux rester au sommet. Ou faire une pause en pull gris, repartir de zéro, et revenir plus fort : +${comGain()*10} % sur tous tes gains, pour toujours.</p><button class="btn big" data-a="leave">Faire une pause</button><button class="btn big sec" data-a="home">Continuer</button>`]);
 return l}
/* le générique : tout le monde défile */
const biGen=()=>`<div class="big2"><div class="bir"><h2>Influencer Simulator</h2><p>Avec, dans son propre rôle</p>${portrait(joueur(6),ART.COUL[clr()][0])}<b>@${esc(S.name)}</b>
 ${['maman','enzo',...ART.ORDRE.filter(k=>!['maman','enzo'].includes(k)),'stage','monteur','photo','casting','mini','modo','cm','agent','ferme','algo','mamie','voisine','lune'].map(k=>`<div>${visage(k)}<span>${ART.PERSOS[k].n}</span></div>`).join('')}
 <p>Aucun stagiaire n’a été payé pendant ce tournage.</p><p>Agent Genhar a pris 80 % de ce générique.</p><p>Le chat n’a pas souhaité être crédité.</p><h2>Merci d’avoir liké.</h2></div></div>`;
V.bi={bar:'#17181b',s:'--b:#17181b;--i:#17181b;--a:#17181b;--ai:#fff',h(){S.seen.bi=1;const l=biPages(),i=Math.min(l.length-1,R.bip||0);
 return`<section class="screen bi"><div class="bid${i>5?' cl':''}" aria-hidden="true">${l.map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div><div class="bis_" id="bis">${l.map(([k,c,x],j)=>`<article class="bip p-${k}" style="background:${c}" aria-label="Page ${j+1} sur ${l.length}"><div class="bic">${x}</div>${PTB[k]?`<button class="bish" data-a="bipart:${j}" aria-label="Partager cette page">${PTI}</button>`:''}</article>`).join('')}</div></section>`}};
/* l'image à partager pour chaque page */
const PTB={ab:1,ar:1,fa:1,dr:1,ka:1,mo:1,pe:1};
function biCarte(k){if(k==='pe'){const q=biQui(),p=ART.PROFILS[q];return['pe',0,p.f,0,()=>p.n,()=>'c’est ma personnalité',[biPq[q]().replaceAll('Tu crées','Je crée').replaceAll('tu respires','je respire').replaceAll('Tu t’excuses','Je m’excuse').replaceAll('Tu ne cherches','Je ne cherche').replaceAll('ton adresse','mon adresse').replaceAll('Tu as vendu','J’ai vendu').replaceAll('ton prénom','mon prénom')],()=>ART.profil(av(),q,{fond:0,vb:'-150 -190 900 1050',at:'width="900" height="1050"'})]}
 if(k==='mo'){const m=biMom()[0];return['mo',0,'#a9dcf5',2,()=>m[1],()=>'mon moment préféré',[m[2].replace(/\bton\b/g,'mon').replace('plus connue que toi','plus connue que moi').replace('Tu as','J’ai').replace('Pas toi','Pas moi').replace('Vous vous êtes réconciliés','On s’est réconciliés')]]}
 return PTC.find(c=>c[0]===k)||PTC[0]}
Object.assign(A,{bilan(){if(!biOk())return;closeS();R.bip=0;show('bi',1)},
 biN(){const e=$('bis');e?.scrollTo({left:e.clientWidth*(Math.round(e.scrollLeft/e.clientWidth)+1),behavior:'smooth'})},
 bipart(i){R.bip=+i;ptOuvre(biCarte(biPages()[i][0]))}});
/* la barre du haut suit la page */
document.addEventListener('scroll',e=>{if(e.target.id!=='bis')return;const i=Math.round(e.target.scrollLeft/e.target.clientWidth);if(i===R.bip)return;R.bip=i;view.querySelectorAll('.bid i').forEach((x,j)=>x.classList.toggle('on',j<=i));view.querySelector('.bid').classList.toggle('cl',i>5);beep(560+i*40,.04)},true);
/* prévient une seule fois, quand le joueur est tranquille */
function biTick(){if(!biOk()||S.seen.biN||S.crisis||R.live||$('modal').innerHTML||R.app==='lock')return;S.seen.biN=1;notify('va','Ton bilan est prêt','Toute ta carrière en huit pages. Touche pour ouvrir.','bi')}

/* ---------- le retour : tout le monde en parle ---------- */
QM('mumR','Maman','#c2477f',['Mon chéri, tu es REVENU 😭 Trois mois en pull gris. J’ai lavé le pull. Il est rose maintenant.'],
 [['Je suis revenu pour de bon',0,3,0,'Elle a prévenu la voisine, la boulangère et le facteur.'],['Tu m’as vraiment manqué',0,5,0,'Elle a mis ce message en fond d’écran.'],['Rose ? C’est parfait pour ma vidéo',0,1,30,'Le pull rose a déjà ses propres fans.']],
 [['Je suis là, Maman. Pour de bon, cette fois.','TANT MIEUX. Il reste du gratin. Il est de septembre.'],['Tu m’as manqué. Le wifi aussi. Mais surtout toi.','Oh mon cœur 😭 Je le relis à ton père.'],['Rose ? Garde-le, je tourne avec demain !','Tu vois que je t’aide, pour ton travail !']]);
function retour(){const t=pick(['JE SUIS DE RETOUR (ET J’AI CHANGÉ DE PULL)','POURQUOI J’AI DISPARU. TOUTE LA VÉRITÉ. PRESQUE.','3 MOIS SANS INTERNET : JE SUIS DEVENU QUELQU’UN D’AUTRE (NON)']);
 S.sj={t,s:'sérieux',e:now()+72e5};S.buffs.push({p:'*',m:2,e:now()+3e5});
 feed('S','@{n} est de retour après une longue pause. Trois mois selon ses proches, un week-end selon son frigo.',{rp:[[2,'IL EST REVENUUUU ! ON REFAIT UNE VIDÉO QUAND ?'],[8,'Résumé de son absence en 90 secondes : rien. Merci.'],[10,'moi aussi j’ai fait une pause. je suis toujours dedans']]});
 feed(7,'@{n} EST REVENU. J’AI PLEURÉ. MES LARMES ONT FAIT 20 POMPES.')}
/* l'annonce, en pull gris, puis l'écran noir */
Object.assign(A,{leave(){if(!CAN.com())return no('Pour manquer à quelqu’un, il faut 1 M d’abonnés.');sheet(`<div class="big pau">${biGris(3)}</div><h2>« Je fais une pause. »</h2><p>Tu repars de zéro : abonnés, argent, équipe, matériel et logement. Tu gardes tes projets, tes amis, et +${(S.com+comGain())*10} % sur tous tes gains, pour toujours.</p><button class="btn big" data-a="leave3">Poster et disparaître</button><button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">Finalement, je reste</button>`)},
 leave3(){if(!CAN.com())return;closeS();const e=document.createElement('div');e.className='noir';e.innerHTML='<p>Trois mois plus tard…</p>';phone.append(e);setTimeout(()=>{A.leave2()},R.fast?0:2200);setTimeout(()=>e.classList.add('fin'),R.fast?0:2600);setTimeout(()=>e.remove(),R.fast?0:3400)}});
