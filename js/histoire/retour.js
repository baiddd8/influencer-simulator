/* ========== LE RETOUR : ce qui n'existe qu'après une pause ==========
   S.ret : l = trois créateurs qui doutent, n = combien sont convaincus. Une vidéo à toi en convainc un. */
const RETP=()=>[2,10,15].filter(i=>CR[i]);
const retOn=()=>S.ret&&S.ret.n<S.ret.l.length;
const RETD=['« ILS REVIENNENT TOUS. PUIS ILS REPARTENT. »','« réveillez-moi quand c’est sûr »','« J’ai parié une fourchette que tu tiens trois jours. »'];
const RETOUI=['OK. LÀ, J’Y CROIS. LES BEAUX GOSSES SONT DE RETOUR !','bon. j’ai ouvert un œil. bienvenue','J’ai perdu ma fourchette. Content de te revoir.'];
/* à appeler quand une vidéo à toi sort */
function retVideo(){if(!retOn())return;const r=S.ret,i=r.l[r.n],t=RETOUI[RETP().indexOf(i)]||RETOUI[0];r.n++;S.rel[i]=(S.rel[i]||0)+1;feed(i,t);
 if(r.n<r.l.length)return notify('ra',CR[i].n+' y croit','Encore '+(r.l.length-r.n)+' à convaincre.');
 spread(Math.max(200,fans()*.2));S.buffs.push({p:'*',m:2,e:now()+3e5});chime();notify('ra','Tout le monde y croit','+20 % d’abonnés, puis ×2 pendant 5 minutes.')}
/* la petite carte sur SkipAd */
const retC=()=>!retOn()?'':`<div class="retc"><div class="retv">${S.ret.l.map((i,j)=>`<span class="${j<S.ret.n?'ok':''}">${face(i)}</span>`).join('')}</div><p><b>${S.ret.l.length-S.ret.n>1?S.ret.l.length-S.ret.n+' créateurs doutent':'Un créateur doute encore'}</b>${RETD[RETP().indexOf(S.ret.l[S.ret.n])]||RETD[0]}<small>Sors une vidéo pour ${S.ret.l.length-S.ret.n>1?'en convaincre un':'le convaincre'}.</small></p></div>`;

/* ---------- l'écran pour recommencer : des icônes, un mot chacune, et le bonus ---------- */
const TEN_='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M20 8L6 18l7 12 6-4v26h22V26l6 4 7-12L40 8c-3 7-17 7-20 0z" fill="#a3a7b0" stroke="#17181b" stroke-width="3" stroke-linejoin="round"/></svg>';
const pauL=(t,c,l)=>`<div class="paul ${c}"><b>${t}</b><div>${l.map(([i,n])=>`<span><i>${i}</i>${n}</span>`).join('')}</div></div>`;
const pauH=()=>`<div class="big pau">${biGris(3)}</div><h2>Tu fais une pause ?</h2>${pauL('Tu perds','moins',[[pic('ab'),'Abonnés'],[pic('ar'),'Argent'],[icon('hu'),'Équipe'],[icon('ev'),'Logement'],[icon('pj'),'Projets']])}${pauL('Tu gardes','plus',[[moi(6),'Toi'],[pic('am'),'Amis'],[TEN_,'Tenues'],[icon('va'),'Bilan']])}<div class="top10"><b>+${(S.com+comGain())*10} %</b><span>sur tous tes gains, pour toujours</span></div><button class="btn big" data-a="leave3">Repartir de zéro</button><button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">J’ai changé d’avis</button>`;

/* ---------- les histoires du retour ---------- */
/* comment ça s'était fini avec Enzo la première fois : 2 = réconciliés, 1 = parti, 0 = resté */
const retE=()=>{const s=S.rec?.enz?.st||0;return s>=6?2:s>=1?1:0};
const RH=(k,n,c,x,o,say,cond,f,o2)=>{QM(k,n,c,x,o,say,f,o2);STORY[k]=[1,()=>S.comN>0&&!S.lt[k]&&cond()]};
const enzoLa=(niv=0)=>{if(!S.staff.cousin&&!S.enz.st){S.staff.cousin=1;S.tr.cousin=niv;notify('hu','Enzo est de retour',niv?'Il revient au niveau '+niv+'. Il a révisé.':'Il a posé son sac. Il est chez lui.')}};
const EZ={av:'cousin'};
RH('rtA','Enzo','#2f7d6b',['Yo. T’es revenu. J’ai gardé Lolo, la caméra, et ton tee-shirt. Je l’ai porté. On reprend ?'],
 [['On reprend, et tu es payé cette fois',0,6,0,'Il a encadré sa fiche de paie. Il a 14 ans.'],['On reprend, comme avant',0,2,0,'Comme avant. Il a déjà perdu le trépied.'],['Pas tout de suite',0,-1,0,'Il a répondu « ok » avec un point. Un point.']],
 [['On reprend. Et cette fois, je te paie.','PAYÉ ??? LOLO ON EST DES PROS'],['Comme avant. Toi, moi, Lolo.','Vas-y. J’ai déjà 11 vidéos dans mon téléphone.'],['Laisse-moi souffler un peu','ok.']],()=>S.peak>=300&&retE()===2&&!S.staff.cousin,m=>{const g=m.o[m.s][0];if(g<2)enzoLa(g?1:3)},EZ);
RH('rtB','Enzo','#2f7d6b',['Tiens. Un revenant. La dernière fois, c’est moi qui suis parti. J’avais raison ou pas ?'],
 [['Tu avais raison',0,8,0,'Il a fait une capture d’écran. Il l’a imprimée.'],['On avait tort tous les deux',0,4,0,'Lolo a pleuré. Les bananes pleurent, en fait.'],['C’est toi qui m’as lâché',0,-5,20,'Il a posté ta réponse. Avec une musique triste.']],
 [['Tu avais raison. J’aurais dû t’écouter.','…Dis-le encore. Lolo filme. Bon, je reviens.'],['On a eu tort tous les deux','Ouais. Surtout toi. Mais ouais. J’arrive.'],['C’est toi qui m’as lâché, Enzo','Wow. Ok. Trois mois de pause pour ça.']],()=>S.peak>=300&&retE()===1&&!S.staff.cousin,m=>{const g=m.o[m.s][0];if(g<2)enzoLa(g?1:3)},EZ);
RH('rtC','Enzo','#2f7d6b',['T’ES REVENU !!! J’ai attendu devant ta porte. Enfin, ta mère m’a dit de rentrer. J’ai attendu chez moi.'],
 [['Tu reprends ton poste',0,3,0,'Il était déjà en train de poster.'],['Tu as fait tes devoirs ?',0,5,0,'Il a répondu une photo de ses devoirs. Ceux de quelqu’un d’autre.'],['Trouve-toi des copains',0,-4,0,'Il a trouvé Lolo. C’est une banane.']],
 [['Reprends ton poste, champion','JE L’AI JAMAIS QUITTÉ'],['Tu as fait tes devoirs, au moins ?','j’ai fait 14 vidéos. c’est des devoirs filmés'],['Va te faire des copains, Enzo','t’es mon copain toi']],()=>S.peak>=300&&retE()===0&&!S.staff.cousin,m=>{const g=m.o[m.s][0];if(g<2)enzoLa(1)},EZ);
RH('rtL','lune.sombre','#3b3f8f',['94 jours. J’ai compté. J’ai relu tes vieilles vidéos, même celle du lit. Tu vas bien, en vrai ?'],
 [['Dire la vérité',0,7,10,'Elle a répondu en trois lignes. Tu les as relues quatre fois.'],['Faire une blague',0,2,20,'Elle a ri. Puis elle a demandé encore.'],['Envoyer un cœur à tout le monde',0,-3,40,'C’était un message groupé. Elle l’a vu.']],
 [['Pas toujours. Mais ça va mieux, là. Merci d’avoir compté.','Ok. Alors prends ton temps. On est là.'],['Je vais bien, j’ai juste changé de pull 47 fois','Haha. Et en vrai ?'],['❤️','…C’est le même cœur que tout le monde, ça.']],()=>S.peak>=2500);
RH('rtP','Baby Piscine','#ff5fa2',['SPOTTED. Un pull gris, au supermarché, rayon pâtes. À 23 h. C’ÉTAIT TOI PENDANT TA PAUSE. Je publie ?'],
 [['Publie, j’assume',0,4,30,'Le pull gris est en rupture de stock partout en France.'],['Combien pour l’oublier ?',-40,-3,0,'Il a oublié. Il a aussi oublié où il a mis la photo.'],['Ce n’était pas moi',0,-5,20,'Il a zoomé. On lit ton prénom sur le pull.']],
 [['Publie. J’avais faim, et alors ?','T’ES UNE LÉGENDE. DES COQUILLETTES EN PLUS. 💦'],['Combien pour que tu oublies ?','Oublier quoi ? Tu vois, ça marche déjà. 💦'],['C’était pas moi','T’AS SIGNÉ TON PULL. 💦']],()=>S.peak>=2e4,undefined,{cr:1});
RH('rtI','L’inspecteur','#4b5563',['Bonjour. On me dit que vous rouvrez un restaurant. J’ai gardé mes gants de la dernière fois. Et le thermomètre.'],
 [['L’inviter à visiter',0,4,0,'Il a tout noté. Il a même souri. Il l’a noté aussi. Ta première crise arrivera plus tard.'],['Lui offrir un burger',0,-4,0,'Il l’a mis dans un sachet. Avec une étiquette.'],['Ne pas répondre',0,0,0,'Il a mis « vu ». Puis il a mis une cravate.']],
 [['Venez quand vous voulez. Tout est ouvert.','Personne ne m’a jamais dit ça. Je suis ému. Je mesure.'],['Un petit burger, inspecteur ?','Ceci est une pièce à conviction.'],['']],()=>S.pj.i===1&&S.pj.s>=1&&S.rec?.pj?.i>=2,m=>{if(m.o[m.s][0]===0)S.pr.ic=1});
