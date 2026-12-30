/* ========== GLAUDE : L'IA QUI FAIT TOUT À TA PLACE ==========
   Ça s'achète dans Hoarder, une fois à la fois. Pendant 35 secondes, le téléphone bouge tout seul : il ouvre les applis et publie.
   Une fois sur deux, tout se passe bien. Sinon le téléphone plante, il faut le redémarrer, et un drama attend sur Ratio.
   Chaque utilisation ajoute 12 points de risque. Il en perd 12 toutes les 20 minutes de repos.
   R.gl : la session en cours */
const GLT=35,GLR=.5,GLP_=.12,GLREP=12e5,GLMX=.8,GLCD=6e5,GLP=3e4;
const glOn=()=>S.peak>=GLP,glPrix=()=>Math.max(40,cashR()*200);
/* S.glh : utilisations récentes, S.glT : la dernière fois. Le risque va de 50 à 80 % : il reste toujours un espoir */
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
const attend=ms=>new Promise(f=>setTimeout(f,R.fast?0:ms));

/* ---------- le doigt fantôme ---------- */
async function glDoigt(sel){const g=R.gl,e=view.querySelector(sel),d=$('gld');if(!g||!e||!d)return 0;const p=phone.getBoundingClientRect(),r=e.getBoundingClientRect(),z=p.width/phone.offsetWidth||1;
 d.style.left=(r.left-p.left+r.width*rnd(.35,.65))/z+'px';d.style.top=(r.top-p.top+Math.min(r.height*.5,160))/z+'px';await attend(380);if(R.gl!==g)return 0;d.classList.remove('tac');void d.offsetWidth;d.classList.add('tac');beep(700,.03);await attend(120);return R.gl===g}
const glDit=(t,m=0)=>{const e=$('glt');if(!e)return;e.textContent=t;const b=e.closest('.glb');b.classList.toggle('ko',!!m);b.querySelector('svg').outerHTML=glTete(m?2:1)};
/* il peut rater un geste devant toi : plus il est fatigué, plus ça arrive */
const glRate=()=>{const x=Math.random()<(R.glR??GLR)*.7;if(x&&R.gl)R.gl.ko=(R.gl.ko||0)+1;else if(R.gl)R.gl.ok=(R.gl.ok||0)+1;return x};
const glAie=async t=>{glDit(t,1);beep(190,.18,'square',.04);await attend(1500);if(R.gl)glDit('On fait comme si de rien n’était.')};
/* les messages envoyés à la mauvaise personne : [qui, son visage, ce qu'il envoie, la réponse] */
const GLM=()=>[['Maman','maman','🍆','Une aubergine ? Je préchauffe le four à 180. Tu viens dimanche ?'],['Maman','maman','Résiliez mon abonnement.','Mon chéri, on ne résilie pas une mère 😭'],['M. Prigent','prigent','Tu dors ? 😏','Il est 14 h. Et je suis ton ancien prof de maths.'],['L’inspecteur','leo','miam','Je note l’heure de ce message.'],
 ...(S.staff.cousin?[['Enzo','enzo','Cordialement.','t’es malade ???']]:[]),...(S.staff.photo?[['Camille','photo','Tu me manques, imprimante','…Je vais éteindre mon téléphone.']]:[]),...(S.staff.agent?[['Agent Genhar','agent','❤️❤️❤️','Je prends 80 % de ces cœurs.']]:[])].filter(m=>ART.PERSOS[m[1]]);
async function glVa(k,t){const g=R.gl;if(R.app!=='home'){show('home',1);await attend(350)}if(R.gl!==g)return 0;glDit(t);if(!await glDoigt(`[data-a="open:${k}"]`))return 0;R.thread=null;if(k==='en')R.etab='p';show(k,1);await attend(450);return R.gl===g}
/* ce qu'il sait faire, appli par appli. Tout compte pour de vrai */
const GLF={
 async gf(){if(!await glVa('gf','Je poste. Beaucoup.'))return;if(glRate()){for(let i=0;i<5&&R.gl;i++)await glDoigt('.low .qui');return glAie('J’ai liké ta propre vidéo. Cinq fois.')}for(let i=0;i<14&&R.gl;i++){if(!await glDoigt('.rec'))return;const v=tapV()*8;gain('gf',v);R.gl.f+=v;S.taps++;vuGf(v);await attend(60)}},
 async sa(){if(!open_('sa')||!await glVa('sa','Je tourne une vidéo. Elle est déjà finie.'))return;await glDoigt('.idee');if(!R.gl)return;const c=cur();if(!c.id.length)ideas(c);const x=pick(c.id),f0=fans(),c0=S.cash,g=vidGain(1,c,x.s),nul=glRate();if(nul){g.f*=.2;g.c*=.2}gain('sa',g.f);earn(g.c,'sa');R.gl.f+=fans()-f0;R.gl.c+=Math.max(0,S.cash-c0);S.vlist.unshift({t:nul?'SANS TITRE (2) FINAL VRAIMENT FINAL':x.t.toUpperCase()+' (PAR GLAUDE)',f:g.f,c:g.c,h:S.home,m:'shock',q:S.chA});S.vlist.length=Math.min(16,S.vlist.length);if(nul){show('sa');return glAie('J’ai publié 3 minutes d’écran noir.')}chime();show('sa');glDit('En ligne. Je n’ai pas regardé.');await attend(1300)},
 async en(){if(!open_('en')||!await glVa('en','Un selfie. Puis un autre.'))return;for(let i=0;i<2&&R.gl;i++){if(!await glDoigt('#vf'))return;const nul=glRate(),q=nul?.3:1.5,s=selfieN(),v=picGain(q);gain('en',v);R.gl.f+=v;S.pics++;S.posts.unshift({t:now(),s,q,f:v,c:nul?'Un pouce. Le tien, je crois.':'Légende écrite par Glaude : « humain heureux »'});S.posts.length=Math.min(120,S.posts.length);$('vf')?.classList.add('flash');if(nul){const e=$('sfi');if(e)e.style.filter='blur(9px)';await glAie('Flou. C’est artistique, un pouce ?')}R.sc=null;await attend(300);if(R.gl)show('en');await attend(500)}},
 async ra(){if(!await glVa('ra','Je donne ton avis. Sur tout.'))return;feed('me',pick(['Bonjour les humains. Je suis moi, et je suis humain.','Mon avis sur la pluie : oui.','En tant que personne avec des coudes, je dis bravo.','Merci à mes abonnés, ces 100 % de gens.']),{rp:[[fanN(),'il va bien ?'],[fanN(),'il a écrit « coudes »']]});show('ra');await attend(1500)},
 async gh(){if(!await glVa('gh','Je réponds à tes messages.'))return;const g=R.gl,m=pick(GLM()),e=document.createElement('div');e.className='glm';e.innerHTML=`<header>${visage(m[1])}<b>${m[0]}</b></header><div class="conv"><div></div></div>`;$('gla').prepend(e);const c=e.querySelector('.conv>div');g.ko=(g.ko||0)+1;await attend(700);if(R.gl!==g)return;c.innerHTML=`<div class="bub me new">${m[2]}</div>`;beep(620,.06);await attend(1300);if(R.gl!==g)return;c.innerHTML+=`<div class="bub new">${m[3]}</div>`;beep(520,.06);glDit(pick(['Mauvais destinataire. Bon message.','C’était pour quelqu’un d’autre.','Elle est gentille, cette personne.']),1);await attend(2300);e.remove()},
 async ev(){if(!on('ev')||!await glVa('ev','Je visite des maisons. J’aime les murs.'))return;await attend(1100)}};

/* ---------- la session ---------- */
async function glLance(){const g=R.gl={t0:now(),f:0,c:0,k:0};R.q=[];hideN();const e=document.createElement('div');e.id='gla';e.innerHTML=`<div class="glb">${glTete(1)}<p><b id="glt">Laisse-moi faire.</b><i><u style="animation-duration:${GLT}s"></u></i></p><button data-a="glstop">Stop</button></div><div id="gld"></div>`;phone.append(e);chime();await attend(900);
 const l=['gf','sa','gh','en','ra','gf','sa','ev','gf','en'];let i=0;
 while(R.gl===g&&!g.stop&&now()-g.t0<GLT*1e3){const k=l[i++%l.length];if(i>l.length&&R.fast)break;await GLF[k]();await attend(150)}
 if(R.gl===g)glPlante()}
async function glPlante(){const g=R.gl;g.fin=1;R.gl=null;$('gla')?.remove();
 const n=fresh('gln',glNul),bilan=[['pos','+'+fmt(g.f)+' abonnés'],...(g.c>=1?[['pos','+'+eur(g.c)]]:[]),...(g.ko?[['neg',g.ko+' raté'+(g.ko>1?'s':'')]]:[])];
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
 glaude(){if(!CAN.glaude())return no(S.crisis?'Pas en plein drama. Même Glaude refuse.':R.live?'Finis ton live d’abord.':'');S.cash-=glPrix();R.glR=glRisque();S.glh=glChaud()+1;S.glT=now();S.glCd=now()+GLCD;closeS();R.sf=R.tf=null;glLance()},
 glstop(){if(R.gl){R.gl.stop=1;const g=R.gl;setTimeout(()=>{if(R.gl===g)glPlante()},R.fast?0:500)}},
 glboot(){glBoot()},
 glok(){closeS();if(R.glb&&!S.crisis&&S.peak>=DRA.min)drStart('moi',{w:R.glb});R.glb=S.glx='';show('ra');save()}});
CAN.glaude=()=>S.cash>=glPrix()&&!(S.glCd>now())&&!S.crisis&&!R.live&&!R.gl;
T.glrq=()=>pct(glRisque());W.glrq=()=>glRisque()*100;T.glaude=()=>S.glCd>now()?'Il redémarre · '+dur((S.glCd-now())/1e3):eur(glPrix());W.glaude=()=>Math.min(100,S.cash/glPrix()*100);
/* la carte dans Hoarder, sous la canette */
const glC=()=>!glOn()?'':`<article class="pd large can" id="o-glaude"><div class="pi gl">${glTete()}</div><div><b>Glaude, l’IA qui fait tout</b><p class="pt">Il prend ton téléphone 35 s et publie partout à ta place.</p><p class="glw"><span>Risque de casserole</span><b data-t="glrq"></b><i><u data-w="glrq"></u></i></p><button class="btn buy" data-a="glaude" data-can="glaude"><i data-w="glaude"></i><span data-t="glaude"></span></button></div></article>`;
function glTick(){if(S.glx&&!$('modal').innerHTML&&!R.gl&&!R.live){if(R.glb)return A.glok();R.glb=S.glx;return glPanne()}if(glOn()&&!S.seen.gl){S.seen.gl=1;notify('ho','Nouveau : Glaude, l’IA qui fait tout','Elle est rapide. Elle est sûre d’elle. C’est le problème.')}}
