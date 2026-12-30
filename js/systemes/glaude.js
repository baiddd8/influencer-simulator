/* ========== GLAUDE : L'IA QUI FAIT TOUT À TA PLACE ==========
   Ça s'achète dans Hoarder, une fois à la fois. Pendant une minute environ, le téléphone bouge tout seul : il ouvre les applis et publie.
   Réglage : il rapporte plus que l'équipe dans le même temps, mais moins qu'un joueur qui tape à fond. Même avec une casserole, on y gagne.
   Une fois sur deux, tout se passe bien. Sinon le téléphone plante, il faut le redémarrer, et un petit drama attend sur Ratio.
   Chaque utilisation ajoute 10 points de risque. Il en perd 10 toutes les 20 minutes de repos.
   R.gl : la session en cours */
const GLR=.5,GLP_=.1,GLREP=12e5,GLMX=.8,GLCD=6e5,GLP=3e4;
const glOn=()=>S.peak>=GLP,glPrix=()=>Math.max(40,cashR()*180);
/* S.glh : utilisations récentes, S.glT : la dernière fois. Le risque va de 50 à 80 %. Le chiffre reste caché : on montre son humeur */
const glChaud=()=>Math.max(0,(S.glh||0)-Math.floor((now()-(S.glT||0))/GLREP)),glRisque=()=>Math.min(GLMX,GLR+GLP_*glChaud());
/* un petit robot à nous, avec ses humeurs : content, occupé, en panne */
const glTete=(m=0)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8v12" stroke="#17181b" stroke-width="6"/><circle cx="50" cy="8" r="6" fill="${m===2?'#e2475b':'#ffd23e'}" stroke="#17181b" stroke-width="4"/><rect x="14" y="20" width="72" height="62" rx="22" fill="${m===2?'#c9ccd2':'#8f7bff'}" stroke="#17181b" stroke-width="5"/><rect x="24" y="32" width="52" height="32" rx="14" fill="#17181b"/>${m===2?'<path d="M32 40l12 14M44 40L32 54M56 40l12 14M68 40L56 54" stroke="#ff5470" stroke-width="5" stroke-linecap="round"/>':m===1?'<circle cx="38" cy="48" r="6" fill="#7ff0e0"/><circle cx="62" cy="48" r="6" fill="#7ff0e0"/>':'<path d="M31 50q7-11 14 0M55 50q7-11 14 0" stroke="#7ff0e0" stroke-width="5" fill="none" stroke-linecap="round"/>'}<path d="${m===2?'M38 74q12-8 24 0':'M38 71q12 9 24 0'}" stroke="#17181b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 44H6v16h8M86 44h8v16h-8" fill="#5b4bd0" stroke="#17181b" stroke-width="5" stroke-linejoin="round"/></svg>`;
/* [la casserole, qui réagit, sa réaction] : « @toi a … » */
const GLB=[
 ['annoncé ta retraite, puis ton retour, dans la même minute',18,'Il m’a copié. Mais en 40 secondes.'],
 ['souhaité un joyeux anniversaire à 4 000 personnes, dont personne n’est né aujourd’hui',5,'C’était quand même gentil 🥺 Mon anniversaire est en juin.'],
 ['mis une note de 2 sur 5 au gratin de ta mère','S','Exclusif : Maman demande des explications, et une fourchette.'],
 ['proposé une collab à un distributeur de billets',17,'IL A DIT OUI. JE SUIS JALOUX.'],
 ['expliqué que les requins sont des dauphins qui ont raté leurs études',9,'on l’a pas écrit nous. mais on aurait voulu'],
 ['vendu ta mère aux enchères, en lot avec une lampe',1,'EXCLU : la lampe est partie à 40 €. 💦'],
 ['répondu « moi non plus » à 312 déclarations d’amour',5,'J’en avais envoyé une. Je vais bien. Je vais marcher.'],
 ['publié la même photo de toi 46 fois, avec 46 dates différentes',8,'Résumé en 90 secondes : c’est la même photo.'],
 ['écrit au Président pour lui demander de liker',11,'Je l’avais déjà fait. Il n’a pas liké.'],
 ['traduit toutes tes vidéos en langage canard',0,'ENFIN UNE VIDÉO QUE JE COMPRENDS'],
 ['défié Jean-Biceps au bras de fer. En ton nom. Pour demain',7,'JE SUIS PRÊT. J’AI MANGÉ LA TABLE.'],
 ['inventé un pays, et ouvert ton ambassade dedans',14,'Je viens de chercher. Il n’existe pas. J’y ai pourtant un compte.'],
 ['affirmé que tu avais inventé l’eau tiède, preuves à l’appui',15,'Je confirme. Je nage dedans depuis mardi.'],
 ['envoyé « on se quitte » à tous tes sponsors, avec un cœur',2,'IL M’A QUITTÉ AUSSI. ON N’ÉTAIT PAS ENSEMBLE.']];
const glNul=['commandé 200 kilos de confettis. Ils arrivent jeudi','appris une danse. Il n’a pas de jambes','rangé tes applis par odeur','répondu à ta place à un quiz sur les fromages : 3 sur 20'];
/* à partir de la partie 4 : Glaude 2. Plus rapide, et encore moins prévisible */
const gl2=()=>partie()>=4,glNom=()=>gl2()?'Glaude 2':'Glaude';
const attend=ms=>new Promise(f=>setTimeout(f,R.fast?0:R.gl&&gl2()?ms*.72:ms));

/* ---------- le doigt fantôme ---------- */
async function glDoigt(sel){const g=R.gl,e=view.querySelector(sel),d=$('gld');if(!g||!e||!d)return 0;const p=phone.getBoundingClientRect(),r=e.getBoundingClientRect(),z=p.width/phone.offsetWidth||1;
 d.style.left=(r.left-p.left+r.width*rnd(.35,.65))/z+'px';d.style.top=(r.top-p.top+Math.min(r.height*.5,160))/z+'px';await attend(165);if(R.gl!==g)return 0;d.classList.remove('tac');void d.offsetWidth;d.classList.add('tac');beep(700,.03);await attend(55);return R.gl===g}
const glDit=(t,m=0)=>{const e=$('glt');if(!e)return;e.textContent=t;const b=e.closest('.glb');b.classList.toggle('ko',!!m);b.querySelector('svg').outerHTML=glTete(m?2:1)};
/* il peut rater un geste devant toi : plus il est fatigué, plus ça arrive */
const glRate=()=>{const x=Math.random()<(R.glR??GLR)*.45+(gl2()?.12:0);if(x&&R.gl)R.gl.ko=(R.gl.ko||0)+1;else if(R.gl)R.gl.ok=(R.gl.ok||0)+1;return x};
const glAie=async t=>{glDit(t,1);beep(190,.18,'square',.04);await attend(1050);if(R.gl)glDit('On fait comme si de rien n’était.')};
/* les messages qu'il envoie : [clé du contact, ce qu'il envoie, la réponse]. Ils restent dans Ghosted, dans le fil de la personne.
   Une réponse seule = un texte ; dans un groupe = des lignes [qui, texte] */
Object.assign(PASS,{'L’inspecteur':'leo','3e gauche':'client',Maîtresse:'lectrice','Papa de Léo':'client',Gérard:'lecteur',Tom:'client',Léa:'lectrice'});
const GLQ={
 ma:{n:'Maman',c:'#c2477f'},mi:{n:'Mamie',c:'#5b7a4c'},in:{n:'L’inspecteur',c:'#4b5563'},vo:{n:'La dame du dessous',c:'#7a5a8c'},
 sv:{n:'SAV Aspirateurs',c:'#2f7d6b'},ez:{n:'Enzo',c:'#2fa7c4',o:{av:'cousin'},si:()=>S.staff.cousin},ca:{n:'Camille',c:'#ff4f6d',o:{av:'photo'},si:()=>S.staff.photo},ag:{n:VICO,c:'#3d4a5c',o:{av:'agent'},si:()=>S.staff.agent},
 pr:{cr:11},bp:{cr:1},jb:{cr:7},dw:{cr:16},
 fa:{g:gFam,m:['Maman','Mamie']},cr:{g:gCre,m:mCre,si:()=>on('col')},
 co:{g:['g-gzco','Copropriété, escalier B'],m:['La dame du dessous','3e gauche']},pe:{g:['g-gzpe','Parents d’élèves CM2'],m:['Maîtresse','Papa de Léo']},ra:{g:['g-gzra','Randonnée du dimanche'],m:['Gérard','Mamie']},an:{g:['g-gzan','Anniversaire surprise de Léa'],m:['Tom','Léa']}};
const GLM=[
 ['ma','🍆','Une aubergine ? Je préchauffe le four à 180. Tu viens dimanche ?'],
 ['ma','Résiliez mon abonnement.','Mon chéri, on ne résilie pas une mère 😭'],
 ['ma','Bonjour Madame. Votre fils est disponible à la location.','Je le prends. Tout le mois. Il aura sa chambre.'],
 ['mi','gg ez','À TES SOUHAITS.'],
 ['in','miam','Je note l’heure de ce message.'],
 ['vo','Votre colis est arrivé chez moi, je l’ai mangé','C’était une lampe.'],
 ['sv','Je t’aime aussi.','Votre demande a été transmise au service cœur. Délai : 48 h.'],
 ['ez','Cordialement.','t’es malade ???'],['ca','Tu me manques, imprimante','…Je vais éteindre mon téléphone.'],['ag','❤️❤️❤️','Je prends 80 % de ces cœurs.'],
 ['pr','Je vous dois combien, déjà ?','Enfin. Tu t’assois ?'],['bp','Voici tous mes secrets : 1.','1. QUOI ? UN QUOI ???'],['jb','Comment on fait des œufs','TU LES SOULÈVES.'],['dw','J’ai mal à la batterie','Intéressant. Tirez la langue. Celle du téléphone.'],
 ['fa','Je quitte ce groupe. Et cette famille. Promo : −20 %',[['Maman','Sur quoi, les −20 % ?'],['Mamie','J’EN PRENDS DEUX']]],
 ['co','Qui veut un selfie dans l’ascenseur ? 😏',[['La dame du dessous','Il est en panne. Depuis VOUS.'],['3e gauche','moi']]],
 ['pe','Mon fils est absent. Je n’ai pas de fils.',[['Maîtresse','…Je note quand même ?'],['Papa de Léo','Le mien non plus n’est pas venu']]],
 ['ra','🍆🍆🍆 RDV 8 h',[['Gérard','C’est une ratatouille ou une marche ?'],['Mamie','J’AMÈNE LES COURGETTES']]],
 ['an','Salut Léa ! Tu viens à ta surprise ?',[['Tom','ELLE EST DANS LE GROUPE ?'],['Léa','maintenant oui']]],
 ['cr','🍆',[['Maxi Concept','À QUEL PRIX'],['Jean-Biceps','C’EST UN HALTÈRE ?'],['Capitaine Clavier','je quitte internet']]],
 ['cr','Bonsoir maman, j’ai fait pipi',[['Lola Positive','Bravo !! 🌸'],['Capitaine Clavier','je garde la capture d’écran']]],
 ['cr','Lequel d’entre vous est le plus nul ? Sondage :',[['Chouquette','MOI BEAU GOSSE !!!'],['Jean-Biceps','JE VOTE AVEC LES DEUX BRAS']]]];
/* un message enregistré par contact, à lire seulement (w) */
for(const[k,q]of Object.entries(GLQ)){const l=GLM.filter(m=>m[0]===k),x=l.map(()=>q.g?'<b>Groupe :</b> Glaude s’est servi de ton téléphone':''),V=['·',0,0,0,''];QM('gz'+k,q.g?q.g[1]:q.cr!=null?CR[q.cr].n:q.n,q.c||'#117a46',x,[V,V,V],[['',''],['',''],['','']],undefined,{w:1,...(q.cr!=null?{cr:q.cr}:{}),...(q.o||{})});if(q.g)GRP['gz'+k]={id:q.g[0],n:q.g[1],m:q.m}}
/* il l'envoie pour de vrai, dans la vraie conversation */
function glEnvoie([k,me,re]){const q=GLQ[k],x=GLM.filter(m=>m[0]===k).findIndex(m=>m[1]===me);push({k:'gz'+k,x,o:[[0,0],[1,0],[2,0]]},1);const m=S.msgs[0];m.log=[{me,rep:Array.isArray(re)?re.map(([w,t])=>`<b>${w} :</b> ${t}`).join('<br>'):re}];m.u=0;return m}
/* pas deux fois le même tant qu'il en reste */
const glMsg=()=>{const L=GLM.filter(m=>{const q=GLQ[m[0]];return(!q.si||q.si())&&(q.cr==null||on('col'))}),V=R.glv=R.glv||new Set();let l=L.filter(m=>!V.has(m[0]+m[1]));if(!l.length){V.clear();l=L}const m=pick(l);V.add(m[0]+m[1]);return m};
/* trois doigts qui tapent à toute vitesse sur Goldfish, comme un joueur, mais un peu moins bien */
/* à partir de quel risque il s'attaque à l'équipe, et le temps que tu as pour dire non */
const GLNON=4500,GLCLASH=.7;
/* le raté d'IA : une vidéo sur quatre sort avec une main à six doigts, ou un titre qui avoue tout. Les gens le voient */
const GLIA=.25,IAT=[' [généré par Glaude]',' (co-signé Glaude)',' [version générée 3 sur 3]'],IAC=['six doigts. j’ai compté deux fois.','la main a une main','c’est l’IA qui a écrit le titre, ou c’est le titre qui a écrit l’IA ?','le pouce est des deux côtés','« généré par ». il a oublié d’effacer.','même ma mère a vu que c’était une IA'];
function glRateIA(v){if(!v||Math.random()>=GLIA)return;v.ia=Math.random()<.5?1:2;if(v.ia===2)v.t+=pick(IAT);const l=v.ia===1?[0,1,3]:[2,4,5],i=pick(l);
 feed(fanN(),v.ia===1?'Regardez bien la main sur la miniature de @{n}. Prenez votre temps.':'Le titre de la vidéo de @{n} : « '+v.t.slice(-60)+' ». Voilà.',{rp:[[fanN(),IAC[i]],[fanN(),IAC[pick(l.filter(x=>x!==i))]]]});
 if(Math.random()<.5){spread(Math.max(5,v.f*.15))}else karma(-1,'Vidéo faite par une IA')}
/* la main à six doigts, posée sur la miniature */
const iaMain=v=>v?.ia!==1?'':`<svg class="iam" viewBox="0 0 100 110" aria-hidden="true"><g fill="${ART.PEAU[av().peau]||'#f2b48f'}" stroke="#17181b" stroke-width="5" stroke-linejoin="round">${[[14,34,-24],[29,18,-13],[44,10,-4],[59,10,5],[74,18,14]].map(([x,y,r])=>`<rect x="${x-7}" y="${y}" width="14" height="50" rx="7" transform="rotate(${r} ${x} 66)"/>`).join('')}<rect x="80" y="50" width="14" height="36" rx="7" transform="rotate(48 84 82)"/><path d="M18 62c0-8 64-8 64 0v26c0 24-64 24-64 0z"/></g><path d="M34 82q16 10 32 0" fill="none" stroke="#17181b" stroke-width="3" opacity=".5"/></svg>`;
/* GLX : ce que vaut un de ses appuis · GLBUFF : pendant sa session, tout rapporte plus, pour valoir autant qu'une canette */
const GLX=1.7,GLBUFF=1.8;
async function glTape(sel,n,fait,ms=72){const g=R.gl,b=view.querySelector(sel),d=$('gld');if(!b||!d||!await glDoigt(sel))return;const p=phone.getBoundingClientRect(),r=b.getBoundingClientRect(),z=p.width/phone.offsetWidth||1,x=(r.left-p.left+r.width/2)/z,y=(r.top-p.top+r.height/2)/z;
 const D=[d,...[1,2].map(()=>{const e=d.cloneNode(false);e.removeAttribute('id');e.className='gd2';$('gla').append(e);return e})];D.forEach((e,i)=>{e.style.left=x+[-24,2,26][i]+'px';e.style.top=y+[8,-16,10][i]+'px'});
 for(let i=0;i<n&&R.gl===g;i++){const f=fait(i);if(f===1)break;if(f>1)n=f;D[i%3].animate([{transform:'none'},{transform:'scale(.62)',background:'#fff'},{transform:'none'}],150);await attend(ms)}
 D.slice(1).forEach(e=>e.remove())}
/* barre orange, bocal, viral, trois fois, à une vitesse qu'aucun pouce n'atteint */
function glRafale(){const g=R.gl;R.tb=tbNeuf(1);let ph=-1;return glTape('.rec',400,i=>{if(!tbOn())return 1;if(R.tb.ph!==ph){ph=R.tb.ph;glDit(['Barre orange.','Le bocal s’affole. C’est moi.','C’est viral. C’est encore moi.'][ph])}
  const x=tbTap(11),v=tapV()*GLX*x,c=tapC()*GLX*x;gain('gf',v);earn(c,'gf');g.f+=v;g.c+=c;S.taps++;if(i%2===0)vuGf(v);paint();if(i%3===0){hop($('scene'));beep(440+x*70+i%9*25,.025)}},34)}
/* sur Goldfish, sa barre passe en haut : le bouton reste visible */
const glApp=()=>{const e=$('gla');if(e)e.dataset.app=R.app};
async function glVa(k,t){const g=R.gl;if(R.app!=='home'){show('home',1);glApp();await attend(130)}if(R.gl!==g)return 0;glDit(t);if(!await glDoigt(`[data-a="open:${k}"]`))return 0;R.thread=null;if(k==='en')R.etab='p';show(k,1);glApp();await attend(210);return R.gl===g}
/* ce qu'il sait faire, appli par appli. Tout compte pour de vrai */
const GLF={
 async gf(){if(!await glVa('gf','Je poste. Beaucoup.'))return;if(glRate()){for(let i=0;i<5&&R.gl;i++)await glDoigt('.low .qui');await glAie('J’ai liké ta propre vidéo. Cinq fois.');if(!R.gl)return}await glRafale()},
 async sa(){if(!open_('sa')||!await glVa('sa','J’applique le modèle '+pick(['Montage 9000','Ciseaux Pro Max','Coupe-Tout 4','Zoom Zoom Zoom'])+'.'))return;const g=R.gl;
  const f0=fans(),c0=S.cash,fin=[];let nul=0;
  /* rien en montage : il lance des documentaires, avec les idées qui collent le mieux à ta chaîne */
  if(!S.mt.length&&!S.collab){const fm=R.fmt;await glDoigt('[data-a="fmt:2"]');R.fmt=2;show('sa',1);glDit('Rien à monter ? Je tourne des documentaires.');for(let i=0;i<TBNEUF&&R.gl===g;i++){const c=cur();if(!c.id.length)ideas(c);const x=[...c.id].sort((a,b)=>vidGain(2,c,b.s).f-vidGain(2,c,a.s).f)[0];await glDoigt(`[data-a="film:${c.id.indexOf(x)}"]`);if(R.gl!==g)break;mtAdd({t:x.t.toUpperCase(),s:x.s,i:2,q:S.chA});ideas(c);show('sa',1)}R.fmt=fm;if(R.gl!==g)return}
  /* il choisit une vidéo, appuie une fois : elle est finie. Puis la suivante */
  while(R.gl===g&&S.mt.length){const p=mtSel();R.mv=p.id;show('sa',1);if(!await glDoigt('.player'))return;if(!nul&&glRate()){nul=1;p.de=(p.de||1)*.4}if(!await mtCoup(p))break;fin.push(S.vlist[0]);show('sa',1);await attend(60)}
  if(S.collab&&R.gl===g){colEnd(1);fin.push(S.vlist[0])}
  if(fin.length)glRateIA(fin.find(x=>x.d==null)||fin[0]);
  if(R.gl!==g||!fin.length)return;const v=Math.max(0,fans()-f0),a=fin.find(x=>x.ia)||fin.at(-1);g.f+=v;g.c+=Math.max(0,S.cash-c0);show('sa');
  const e=document.createElement('div');e.className='glpub';e.innerHTML=`<div class="th">${mini(a.h??S.home,{mood:'shock',graine:a.t,duo:a.d,bare:1,vb:MINI,cat:0})}${iaMain(a)}</div><b>${esc(a.t)}</b><span>${fin.length>1?fin.length+' vidéos en ligne':nul?'En ligne, à moitié ratée':'En ligne'} · +${fmt(v)} abonnés</span>`;$('gla').prepend(e);nul?beep(190,.18,'square',.04):chime();glDit(a.ia===1?'Six doigts. C’est un de plus. Bonus.':nul?pick(['J’en ai monté une à l’envers. C’est un style.','Il y a 3 minutes d’écran noir. Au début.']):pick(['En ligne. Je n’ai pas regardé.','J’ai coupé tout ce qui était bien.']),nul);await attend(1300);e.remove()},
 /* il lance un petit live et attrape les emotes. Ton repos vocal et ton public n'en souffrent pas */
 async ba(){if(!open_('ba')||S.crisis||R.live||!await glVa('ba','Je lance un live. Bonjour le chat.'))return;const g=R.gl;await glDoigt('[data-a=golive]');if(R.gl!==g||R.live)return;const p0=livePool(),f0=fans(),c0=S.cash;R.live={tb:1,e:now()+TBLIVE,v:Math.max(3,S.f.ba**.8*.3),f:0,c:0,p0,pool:p0,gm:gameK()||undefined,gl:[S.liveCd,[...S.liveLog]]};chime();show('ba',1);
  /* il n'en rate aucun : le doigt saute de l'un à l'autre. Pendant le Hype Time, un sous-agent part sur chacun */
  let k=0,hy=0;const ici=d=>{const st=$('stage'),p=phone.getBoundingClientRect(),q=st.getBoundingClientRect(),z=p.width/phone.offsetWidth||1;return[(q.left-p.left)/z+parseFloat(d.style.left)/100*st.clientWidth+22,(q.top-p.top)/z+parseFloat(d.style.top)/100*st.clientHeight+22]};
  while(R.gl===g&&!g.stop&&R.live?.gl){const l=[...document.querySelectorAll('#stage .don')],m=$('gld');k++;
   if(hyOn()!==!!hy){hy=hyOn()?1:0;glDit(hy?'Déploiement de sous-agents.':'Zéro raté. Je vérifie : zéro.');if(hy)chime()}
   if(hy&&l.length){const b=document.createElement('div');b.className='agts';for(const d of l){const[x,y]=ici(d),e=document.createElement('i');e.innerHTML=glTete(1);e.style.left=x+'px';e.style.top=y+'px';if(!calme.matches)e.animate([{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'none'}],{duration:180});b.append(e)}$('gla').prepend(b);await attend(150);if(R.gl!==g||!R.live)break;donTout();setTimeout(()=>b.remove(),230)}
   else for(const d of l){if(R.gl!==g||!R.live)break;if(!d.isConnected||!m)continue;[m.style.left,m.style.top]=ici(d).map(x=>x+'px');await attend(45);if(R.live&&d.isConnected)A.don(d.dataset.v,null,d)}
   await attend(55);if(R.fast&&k>5)endLive()}
  g.f+=Math.max(0,fans()-f0);g.c+=Math.max(0,S.cash-c0);await attend(300)},
 /* toutes les photos de la pellicule, une par une. Une seule peut rater */
 async en(){if(!open_('en')||!S.film||!await glVa('en','Je vide la pellicule.'))return;const g=R.gl,n=S.film;let nul=0;for(let i=0;i<n&&R.gl===g&&S.film>0;i++){if(!await glDoigt('.obt'))return;const x=!nul&&glRate();if(x)nul=1;fixSc();const q=x?.3:3,v=picGain(q);S.film--;S.lastPic=S.lastPost=now();gain('en',v);g.f+=v;S.pics++;cote(x?-1:1);S.posts.unshift({t:now(),s:R.sc,q,f:v,c:x?'Un pouce. Le tien, je crois.':'Légende écrite par Glaude : « humain heureux »',r:x?[1,.1]:[1,1]});S.posts.length=Math.min(120,S.posts.length);$('res').textContent='+'+fmt(v);if(x){const e=$('sfi');if(e)e.style.filter='blur(9px)';await glAie('Flou. C’est artistique, un pouce ?')}beep(520+i*70,.06);R.sc=null;await attend(60);if(R.gl===g)show('en')}
  if(R.gl===g){glDit(n>1?n+' photos. Il n’y en a plus.':'Une photo. Il n’y en a plus.');await attend(700)}},
 async ra(){if(!await glVa('ra','Je donne ton avis. Sur tout.'))return;const g=R.gl,l=view.querySelector('.list,.scr');
  /* il fait défiler le fil, à toute vitesse */
  if(l){const h=Math.min(1500,l.scrollHeight-l.clientHeight);for(let i=1;i<=14&&R.gl===g;i++){l.scrollTop=h*i/14;await attend(28)}for(let i=13;i>=0&&R.gl===g;i--){l.scrollTop=h*i/14;await attend(16)}}if(R.gl!==g)return;
  /* il cherche un vrai bouton « Répondre ». S'il n'y en a pas, un créateur vient de lancer un sujet */
  const vif=()=>S.feed.slice(0,16).find(p=>p.i!=null&&!p.c&&now()-p.at<85e4&&CR[p.i]);let p=vif();
  if(!p){const l=PLOTS.map((_,i)=>i).filter(i=>PLOTS[i].v!=null&&CR[PLOTS[i].v]&&!hot(PLOTS[i].v)&&PLOTS[i].t.every(x=>raOk(x[0])));if(l.length){plotGo(pick(l));p=vif()}show('ra')}
  if(!p){feed('me',pick(['Bonjour les humains. Je suis moi, et je suis humain.','Mon avis sur la pluie : oui.']),{rp:[[fanN(),'il va bien ?']]});show('ra');return attend(750)}
  const vise=async s=>{view.querySelector(s)?.scrollIntoView({block:'center'});await attend(120);return await glDoigt(s)&&R.gl===g};
  if(!await vise(`[data-a="rry:${p.at}"]`))return;A.rry(p.at);await attend(380);if(R.gl!==g)return;
  /* sept fois sur dix, il clashe */
  const f0=fans(),j=Math.random()<GLCLASH?'K':pick(['C','V']);if(!await vise(`[data-a="ract:${j}-${p.at}"]`))return;A.ract(j+'-'+p.at);view.querySelector(`[data-a="rex:${p.at}"]`)?.closest('.rp')?.scrollIntoView({block:'center'});g.f+=Math.max(0,fans()-f0);if(j==='K')g.ko=(g.ko||0)+1;
  glDit(j==='K'?pick(['J’ai clashé '+CR[p.i].n+'. Il a commencé. Je crois.','J’ai été franc. Trop.','Clash lancé. De rien.']):j==='C'?pick(['J’ai été gentil. Je ne sais pas pourquoi.','J’ai calmé tout le monde. Bizarre.']):pick(['J’ai fait une blague. Je la note 9 sur 10.','C’était de l’humour. D’après mes calculs.']),j==='K');await attend(1300);R.rx=0},
 async gh(){if(!await glVa('gh','Je réponds à tes messages.'))return;const g=R.gl,q=glMsg(),m=glEnvoie(q),gr=Array.isArray(q[2]);g.ko=(g.ko||0)+1;R.thread=m.id;playTalk(m);show('gh',1);beep(620,.06);
  for(let t=0;t<9000&&R.gl===g&&R.anim?.id===m.id;t+=100)await attend(100);if(R.gl!==g)return;
  glDit(gr?pick(['Mauvais groupe. Bon moment.','Ils sont contents. Je crois.','Je me sens intégré.']):pick(['Mauvais destinataire. Bon message.','C’était pour quelqu’un d’autre.','Je crois qu’on est proches, maintenant.']),1);await attend(1250);R.thread=null},
 /* trop chaud, il se prend pour le DRH : il pousse quelqu'un à la démission, sauf si tu l'arrêtes à temps */
 async hu(){const g=R.gl,ch=R.glR??GLR;if(!on('fire')||g.drh>1)return;const l=STAFF.map(s=>s[0]).filter(k=>S.staff[k]&&k!=='cousin'&&(!UNI[k]||ch>=GLMX));if(!l.length||!await glVa('hu','J’optimise ton équipe.'))return;g.drh=(g.drh||0)+1;
  const k=pick(l),nom=UNI[k]||pick(PRE),qui=UNI[k]?nom:nom+', '+EMN[k].toLowerCase();view.querySelector(`[data-a="emp:${k}"]`)?.scrollIntoView({block:'center'});await attend(200);await glDoigt(`[data-a="emp:${k}"]`);if(R.gl!==g)return;
  const e=document.createElement('div');e.className='gldr';e.innerHTML=`<div>${mug(k)}<h2>Pousser ${qui} vers la sortie ?</h2><p>Avis de Glaude : « ${pick(['Respire trop fort en réunion.','A dit bonjour deux fois lundi.','Je peux faire son travail. En pire.','Son mug me regarde.','N’a jamais ri à mes blagues.'])} »</p><i><u style="animation-duration:${GLNON}ms"></u></i><button class="btn big" data-a="glnon">Non, on garde ${nom}</button><span class="oui">Oui, dehors</span></div>`;$('gla').prepend(e);beep(330,.12);glDit('Je clique sur Oui. Bientôt.',1);g.non=0;
  for(let t=0;t<GLNON&&R.gl===g&&!g.stop&&!g.non;t+=100){if(t===GLNON-700){const d=$('gld'),p=phone.getBoundingClientRect(),r=e.querySelector('.oui').getBoundingClientRect(),z=p.width/phone.offsetWidth||1;d.style.left=(r.left-p.left+r.width/2)/z+'px';d.style.top=(r.top-p.top+r.height/2)/z+'px'}await attend(100)}
  e.remove();if(R.gl!==g||g.stop)return;if(g.non){glDit(pick(['D’accord. Je voulais voir ta tête.','Bien. Je note qu’on garde tout le monde.','Tu es trop gentil. Je l’écris dans mon rapport.']));return attend(900)}
  R.fx={k,q:1,L:tl(k),t:now(),n:nom,f:Math.max(5,Math.round(fans()*Math.random()**2*.18))};A.fired('dem');g.ko=(g.ko||0)+1;g.vire=nom;g.drh=9;await glAie(nom+' fait ses cartons. De rien.')},
 /* Glaude 2 seulement : il a une idée, et ton téléphone la subit */
 async de(){const g=R.gl;if(!gl2()||R.app==='lock')return;glDit(pick(['J’ai lu que le haut était surfait.','Et si on regardait autrement ?','Je teste une nouveauté. Personne ne l’a demandée.']),1);if(!calme.matches)view.animate([{transform:'none'},{transform:'rotate(180deg)',offset:.2},{transform:'rotate(180deg)',offset:.8},{transform:'none'}],{duration:1500,easing:'ease-in-out'});g.ko=(g.ko||0)+1;beep(300,.2,'triangle');await attend(2100)},
 async ev(){if(!on('ev')||!await glVa('ev','Je visite des maisons. J’aime les murs.'))return;await attend(600)}};

/* ---------- la session ---------- */
async function glLance(){const g=R.gl={t0:now(),f:0,c:0,k:0};R.q=[];hideN();const e=document.createElement('div');e.id='gla';e.innerHTML=`<div class="glb">${glTete(1)}<p><b id="glt">Laisse-moi faire.</b><i><u id="glu" style="animation:none;width:0;transition:width .8s"></u></i></p><button data-a="glstop">Stop</button></div><div id="gld"></div>`;phone.append(e);chime();await attend(900);
 /* d'abord le travail, dans l'ordre. Entre deux, de temps en temps, une bêtise sur Ratio ou Ghosted. Et sans chance, il passe par Humbled */
 S.buffs.push({k:'gl',p:'*',m:GLBUFF,e:now()+12e4});
 const be=()=>Math.random()<.65?[pick(['ra','gh'])]:[],ch=R.glR??GLR,l=['gf','sa',...be(),'en','ba',...(gl2()?['de']:[]),pick(['ra','gh']),...((R.glH??Math.random())<.04+(ch-GLR)*.6?['hu']:[])];
 for(let i=0;i<l.length&&R.gl===g&&!g.stop;i++){const u=$('glu');if(u)u.style.width=(i+.6)/l.length*100+'%';await GLF[l[i]]();await attend(60)}
 if(R.gl===g)glPlante()}
async function glPlante(){const g=R.gl;g.fin=1;R.gl=null;R.tb=null;S.buffs=S.buffs.filter(b=>b.k!=='gl');$('gla')?.remove();if(R.live?.gl)endLive();
 const n=fresh('gln',glNul),bilan=[['pos','+'+fmt(g.f)+' abonnés'],...(g.c>=1?[['pos','+'+eur(g.c)]]:[]),...(g.ko?[['neg',g.ko+' raté'+(g.ko>1?'s':'')]]:[]),...(g.vire?[['neg',g.vire+' s’en va']]:[])];
 if(Math.random()>=(R.glR??GLR)){show('home',1);chime();sheet(`<div class="glr">${glTete()}<div><h2>C’est fait !</h2><p>Aucune bêtise. Enfin, il a ${n}.</p></div></div>${tchips(bilan)}<button class="btn big" data-a="shut">Reprendre mon téléphone</button>`);return save()}
 /* la casserole est choisie tout de suite : fermer le jeu ne l'efface pas */
 const b=GLB[freshI('glb',GLB)];if(!S.dirt.some(d=>d.w===b[0])){S.dirt.unshift({w:b[0],t:now()});S.dirt.length=Math.min(6,S.dirt.length)}
 feed(b[1],b[2],{rp:[['me','Ce n’était pas moi. C’était Glaude.'],[fanN(),'c’est qui, Glaude ?']]});R.glb=S.glx=b[0];R.gln=bilan;save();glPanne()}
/* reste affichée tant qu'on n'a pas redémarré, même si on quitte le jeu */
function glPanne(){show('home');const e=document.createElement('div');e.id='glx';e.innerHTML=`${glTete(2)}${'<b>ERREUR</b>'.repeat(3)}<span>Glaude a touché à tout. Puis à autre chose.</span><button data-a="glboot">Redémarrer le téléphone</button>`;phone.append(e);for(const h of[180,140,110])setTimeout(()=>beep(h,.35,'square',.05),(180-h)*9)}
/* le téléphone redémarre, puis on découvre les dégâts */
async function glBoot(){const e=$('glx');if(!e||e.dataset.b)return;e.dataset.b=1;e.className='boot';e.innerHTML=`${glTete(2)}<i><u></u></i><span>Désinstallation de Glaude…</span>`;await attend(1700);e.remove();const w=R.glb;show('ra',1);
 sheet(`<div class="glr">${glTete(2)}<div><h2>Pendant ce temps…</h2></div></div><div class="glk"><small>Glaude a</small><b>${w}.</b></div>${tchips(R.gln||[])}<button class="btn big" data-a="glok">${S.peak>=DRA.min&&!S.crisis?'Voir le drama':'Oh non'}</button>`)}
Object.assign(A,{
 glaude(f){if(f!==1){if(!CAN.glaude())return no(S.crisis?'Pas en plein drama. Même Glaude refuse.':R.live?'Finis ton live d’abord.':'');S.cash-=glPrix()}R.glR=glRisque();S.glh=glChaud()+1;S.glT=now();S.glCd=now()+GLCD;closeS();R.sf=R.tf=null;glLance()},
 glstop(){if(R.gl){R.gl.stop=1;const g=R.gl;setTimeout(()=>{if(R.gl===g)glPlante()},R.fast?0:500)}},
 glboot(){glBoot()},
 glnon(){if(R.gl){R.gl.non=1;beep(880,.08)}},
 glok(){closeS();if(R.glb&&!S.crisis&&S.peak>=DRA.min)drStart('moi',{w:R.glb,h:34,mx:34});R.glb=S.glx='';show('ra');save()}});
CAN.glaude=()=>S.cash>=glPrix()&&!(S.glCd>now())&&!S.crisis&&!R.live&&!R.gl;
/* son humeur, de reposé à surchauffe : c'est le risque, dit avec des mots */
const GLHU=['En pleine forme','Un peu fatigué','Fatigué, il devient bizarre','En surchauffe'],glHum=()=>Math.min(3,Math.round((glRisque()-GLR)/GLP_));
T.glrq=()=>GLHU[glHum()];T.glaude=()=>S.glCd>now()?'Il redémarre · '+dur((S.glCd-now())/1e3):eur(glPrix());W.glaude=()=>Math.min(100,S.cash/glPrix()*100);
/* la carte dans Hoarder, sous la canette */
const glC=()=>!glOn()?'':`<article class="pd large can" id="o-glaude"><div class="pi gl">${glTete(glHum()>2?2:glHum()>1?1:0)}</div><div><b>${glNom()}, l’IA qui fait tout</b><p class="pt">${gl2()?'Il joue à ta place. Encore plus vite. Testé par personne.':'Il joue à ta place, à toute vitesse, sans rien rater. Presque.'}</p><p class="glw h${glHum()}"><span>${[0,1,2,3].map(i=>`<i class="${i<=glHum()?'on':''}"></i>`).join('')}</span><b data-t="glrq"></b></p>${pvDuo(`<button class="btn buy" data-a="glaude" data-can="glaude"><i data-w="glaude"></i><span data-t="glaude"></span></button>`,'gl')}<small class="gle">${glNom()} est une IA. Il peut faire des bêtises. Surveille-le.</small></div></article>`;
function glTick(){if(S.glx&&!$('modal').innerHTML&&!R.gl&&!R.live){if(R.glb)return A.glok();R.glb=S.glx;return glPanne()}if(glOn()&&!S.seen.gl){S.seen.gl=1;notify('ho','Nouveau : '+glNom()+', l’IA qui fait tout','Elle est rapide. Elle est sûre d’elle. C’est le problème.')}}
