/* ========== ENVY : LES SELFIES ==========
   1) Choisir le selfie : un lieu et sa vue (contenu/base-decors.js), une tête, des invités, un penché.
      Il est rangé sous la forme « S:lieu:tête:invités:penché:variante ».
   2) Le prendre : d'abord le cadre, puis la netteté. Plus tu tapes, plus la photo devient droite, puis nette.
      Tout fini en moins de 6 secondes : parfait. Plus lent, il reste des petits défauts, et la photo part toute seule. */

/* ---------- les ingrédients ---------- */
const sfLieux=lieuxPossibles;
/* qui peut apparaître à côté de toi : seulement des gens que tu connais. Ta famille, ton équipe, et les créateurs devenus tes amis */
const sfGens=()=>['maman','mamie',...(S.staff.cousin||S.enz.st>=6&&!(partie()>1&&avant('enzoFin')===1&&choix('rtB')!==0)?['enzo']:[]),...(S.qd.cha||dejaVu('chA')?['voisine']:[]),...['stage','monteur','photo','casting','mini','modo','cm','agent','ferme','algo'].filter(k=>S.staff[k]),...CRK.filter((k,i)=>ami(i)&&k!=='oeuf'&&k!=='banane'&&k!=='pif')];
/* une photo préparée avec quelqu'un que tu ne connais pas (ou plus) est remplacée avant d'être prise */
const sfInconnu=c=>String(c)[0]==='S'&&(String(c).split(':')[3]||'').split(',').some(k=>k&&!sfGens().includes(k));
const sfQui=k=>ART.PERSOS[k]?.n||'';
const sfOk=c=>{const[,l,t,g,p,v]=String(c).split(':');return!!(Object.hasOwn(LIEUX,l)&&(v==null||/^\d$/.test(v)&&LIEUX[l].variantes[v])&&/^\w{1,12}$/.test(t)&&(!g||g.split(',').every(k=>ART.PERSOS[k]))&&/^[0-2]$/.test(p))};
/* un nouveau selfie, dans un autre lieu que les derniers ; ton logement, lui, revient plus vite */
function selfieN(){const l=S.posts.slice(0,8).map(p=>String(p.s).split(':')[1]).concat(String(R.sc).split(':')[1]),{k,v}=tireLieu({hors:l.filter((x,i)=>x?.[0]!=='h'||i<2||i===l.length-1)}),u=Math.random(),g=shuffle(sfGens()).slice(0,u<.4?0:u<.82?1:2);
 return['S',k,pick(mesTetes()),g.join(','),Math.random()*3|0,v].join(':')}
const sfLeg={plage:['Bureau du jour','L’eau est à 14. Je souris quand même.'],montagne:['Monté en télésiège, raconté à pied','Altitude : beaucoup'],nuit:['La ville dort. Mon wifi, non.','Minuit passé, brushing intact'],toit:['Le propriétaire n’est pas au courant','#nofilter (3 filtres)'],salle:['Venu. Vu. Reparti.','L’haltère est en mousse'],avion:['Je pars. Encore.','Hublot : payé 14 €'],courses:['Petit dej simple, 41 €','Je suis venu pour du pain'],concert:['Premier rang (des toilettes)','J’ai chanté. Pardon.'],voiture:['À l’arrêt, Maman. À L’ARRÊT.','GPS : perdu avec confiance'],lit:['Réveil naturel, 14 h 20','Je me suis levé pour la photo']};
const sfCap=c=>{const[,l,,g]=c.split(':'),k=g?g.split(','):[];if(k.length&&Math.random()<.65){const n=sfQui(k[0]),b=n.replace(/^(Le|La|Un|Une) /,x=>x.toLowerCase());return pick(['Avec '+b+'. Un seul de nous deux était prévenu.',n+' a cligné. On garde.','Photo volée par '+b,n+' a dit « juste une ». C’est la 34e.'])}
 return pick(sfLeg[l]||(l[0]==='h'?['Chez moi, lumière naturelle (ampoule)','Rangé jusqu’au bord du cadre','Ici, tout va bien. Hors champ, non.']:['J’y étais','Souvenir officiel','La preuve en image']))};
const sfDessin=c=>{const[,l,t,g,p,v]=c.split(':'),a=av();
 return selfieS(lieuFond(l,+v||0),joueur(/^\d+$/.test(t)?+t:ART.SIGNE[t]||6),(g?g.split(','):[]).map(k=>figure(k)),+p-1,ART.PEAU[a.peau])};

/* ---------- le mini-jeu ---------- */
/* SFB : le temps pour tout réussir · SFM : une étape s'arrête d'elle-même · SFP : ce qu'ajoute un appui · SFD_ : ce qui redescend par seconde */
const SFB=6,SFM=5.5,SFP=.1,SFD_=.15,SFN=['Cadre','Netteté','Zoom'];
const sfOn=()=>!!R.sf&&R.sf.run;
function sfPhase(ph){const f=R.sf;Object.assign(f,{ph,run:1,t:0,x:0});R.sfL=performance.now();if(!R.sfR)R.sfR=requestAnimationFrame(sfBoucle)}
/* chaque appui pousse la jauge ; un bon appareil aide un peu */
function sfTap(){const f=R.sf;if(!sfOn())return;f.x=Math.min(1,f.x+SFP*(S.gear.cam>2?1.12:1));f.n=(f.n||0)+1;beep(480+f.x*460,.03)}
/* avance l'étape de dt secondes ; vrai quand elle est finie */
function sfPas(dt){const f=R.sf;f.t+=dt;if(f.x<1)f.x=Math.max(0,f.x-SFD_*dt);return f.x>=1||f.t>=SFM}
/* la note des deux étapes. Une étape ≥ 0,5 n'a aucun défaut. Trop lent au total : le défaut va à l'étape la plus lente */
function sfNote(e){const r=e.map(([x,t])=>x>=1?1:x*.45),d=e.reduce((a,b)=>a+b[1],0)-SFB;if(e.length>1&&d>0&&r.every(x=>x===1))r[e[0][1]>e[1][1]?0:1]=Math.max(0,.48-.1*d);return r}
function sfBoucle(t){R.sfR=0;const f=R.sf,im=$('sfi');if(!f||R.app!=='en'||!im){R.sf=null;return}if(!f.run)return;
 const dt=Math.min(.05,(t-R.sfL)/1e3),fin=sfPas(dt);R.sfL=t;if(!$('vf').classList.contains('joue'))sfUI();sfVue(1-f.x);
 const k=$('sfk'),q=$('sfz');if(k){k.style.bottom=f.x*100+'%';q.style.bottom=0;q.style.height=f.x*100+'%';q.classList.toggle('in',f.x>.6)}
 const b=document.querySelector(`#sfs i:nth-child(${f.ph+1}) u`);if(b)b.style.width=f.x*100+'%';
 if(fin){f.run=0;f.et=[...(f.et||[]),[f.x,f.t]];f.res=sfNote(f.et);return sfApres()}
 R.sfR=requestAnimationFrame(sfBoucle)}
/* le défaut d'une photo, gardé avec elle : r = [cadre, netteté, zoom]. Le profil et la photo en grand montrent le même raté */
const sfTr=(x,ang,zo,flou)=>`transform:translateX(${x.toFixed(1)}%) rotate(${ang.toFixed(1)}deg) scale(${zo.toFixed(3)});${flou>.15?`filter:blur(${flou.toFixed(1)}px)`:''}`;
const sfSg=c=>String(c).endsWith(':0')?-1:1;                    /* le raté penche du même côté que le selfie, sinon il ne se voit pas */
const sfR=p=>p.r||(p.q<1?[(p.s.length*7+String(p.c).length)%5/10,.05]:[1,1]);
/* une étape réussie (affichée en vert) ne laisse aucun défaut ; une étape ratée se voit toujours */
const sfDf=x=>x==null||x>=.5?0:.3+.7*(.5-x)/.5;
const sfPho=(p,k=1)=>{const r=sfR(p),a=sfDf(r[0]),g=sfSg(p.s),ang=a*13;return`<div class="pho" style="${sfTr(a*3.5*g,ang*g,(r[2]==null?1.06:r[2]>=.5?1.32:1.75)+ang*.024,sfDf(r[1])*5*k)}">${scene(p.s)}</div>`};
/* l'image montre le réglage en direct : penchée et floue au début, puis droite, puis nette. m = ce qu'il manque à l'étape, de 1 à 0 */
function sfVue(m=0){const f=R.sf,im=$('sfi');if(!im)return;const r=f?.res||[],sg=sfSg(R.sc),ph=f?.run?f.ph:-1,a=ph===0?m:sfDf(r[0]),ang=a*(ph===0?15:13)*sg,flou=ph===0?4+(1-m)*2:ph===1?m*6:r[1]==null&&f?6:sfDf(r[1])*5;
 im.style.transform=`translateX(${(a*14*sg).toFixed(1)}px) rotate(${ang.toFixed(1)}deg) scale(${(1.06+Math.abs(ang)*.024).toFixed(3)})`;im.style.filter=flou>.15?`blur(${flou.toFixed(1)}px)`:''}
/* fin d'une étape : la suite s'enchaîne, puis la photo est publiée. Si tu as quitté Envy, on laisse tomber sans rien bloquer */
function sfApres(){const f=R.sf,s=f.res[f.ph];beep(s>=.5?880:s>=.25?560:220,.1);sfVue();sfUI();setTimeout(()=>{if(R.sf!==f)return;if(R.app!=='en'){R.sf=null;return}if(f.ph===0){sfPhase(1);sfUI()}else sfFini()},f.ph?320:260)}
const sfQ=()=>{const r=R.sf.res;return r.every(x=>x>=.5)?3:(r[0]+r[1])/2>=.3?1.5:.3};
/* la photo part sur le profil */
function sfFini(){const f=R.sf;if(!f||f.fin)return;if(!S.film){R.sf=null;return sfUI()}f.fin=1;const q=sfQ();
 const c=R.scC;S.film--;S.lastPost=now();let v=picGain(q);S.pics++;gain('en',v);v+=rel('photo');S.lastPic=now();cote(q===3?6:q>1?2.5:-2.5);S.posts.unshift({t:now(),s:R.sc,q,f:v,c,r:f.res.map(x=>+x.toFixed(2))});S.posts.length=Math.min(120,S.posts.length);
 {const m=misOf('en');if(m)misHit(m.x.th,'en')}q===3?chime():beep(q>1?500:180,.1);
 $('vf')?.classList.add('flash');f.msg=(q===3?'Selfie parfait':q>1?'Pas mal, on retouchera':'Flou artistique')+' +'+fmt(v);sfUI();
 setTimeout(()=>{if(R.sf===f)R.sf=null;R.sc=null;if(R.app==='en'&&R.etab!=='o'&&!$('modal').innerHTML)show('en')},1500);save()}

/* sous canette : ni cadre ni netteté, un appui = un selfie parfait publié, et le suivant est déjà là */
function sfVite(){const n=now();if(!S.film||n-(R.sfV||0)<230)return;R.sfV=n;S.film--;S.lastPost=n;const v=picGain(3);S.pics++;gain('en',v);S.lastPic=n;cote(1);S.posts.unshift({t:n,s:R.sc,q:3,f:v,c:R.scC,r:[1,1]});S.posts.length=Math.min(120,S.posts.length);
 {const m=misOf('en');if(m)misHit(m.x.th,'en')}R.sfN=(R.sfN||0)+1;beep(520+R.sfN%8*70,.06);float(phone.clientWidth/2+rnd(-90,90),rnd(230,330),'+'+fmt(v),'#ffd23e');
 R.sc=null;fixSc();const i=$('sfi');if(i)i.innerHTML=scene(R.sc);$('res').textContent=R.scC;if(i&&!calme.matches)i.animate([{transform:'scale(1.12)',filter:'brightness(1.5)'},{transform:'none',filter:'none'}],{duration:170,easing:'ease-out'});paint()}

/* ---------- l'écran ---------- */
/* les photos qui restent : une petite carte par photo, la suivante se remplit sous tes yeux */
function sfRolls(){const e=$('rolls');if(!e)return;const n=FILM(),k=n+'/'+S.film;if(e.dataset.k!==k){e.dataset.k=k;e.setAttribute('aria-label',S.film+' photo'+(S.film>1?'s':'')+' sur '+n);e.innerHTML=mk(n,i=>`<i class="${i<S.film?'on':''}"><u></u></i>`)}
 const u=e.children[S.film]?.firstChild;if(u)u.style.height=Math.min(100,S.filmT/FILMT()*100)+'%'}
/* boutons et consigne : selon l'étape, une seule chose à faire */
const sfBas=()=>{const f=R.sf;if(f?.fin)return'';
 return`<button class="obt" data-a="shoot" data-sf data-can="film" aria-label="${f?'Tapoter':'Prendre un selfie'}"><i></i></button><p class="sfa">${f?f.ph?'Tape vite pour la rendre nette':'Tape vite pour la redresser':canOn()?'Publie ! Publie ! Publie !':S.film?'Touche pour commencer':'Une photo revient bientôt'}</p>`};
function sfUI(){const e=$('sfb');if(!e)return;e.innerHTML=sfBas();$('vf').classList.toggle('joue',sfOn());$('sfs').classList.toggle('vu',!!R.sf&&!R.sf.fin);$('sfs').innerHTML=SFN.map((n,i)=>`<i class="${R.sf&&(R.sf.res[i]!=null)?R.sf.res[i]>=.5?'ok':'ko':''}"><b>${n}</b><u></u></i>`).slice(0,2).join('');if(R.sf?.msg)$('res').textContent=R.sf.msg;$('res').hidden=!!R.sf&&!R.sf.msg;paint()}
const sfEcran=()=>`<div class="view en-view" id="vf" data-a="shoot" data-sf><div id="sfi">${scene(R.sc)}</div><div id="sfs" class="sfs"></div><div class="sfm" aria-hidden="true"><i id="sfz"></i><b id="sfk"></b></div><output id="res">${esc(R.scC)}</output></div><div class="rolls" id="rolls" role="img"></div><div class="sfb" id="sfb">${sfBas()}</div>`;
Object.assign(A,{
 shoot(_,ev){if(sfOn()){if(ev&&ev.detail===0)sfTap();return}if(R.sf||stuck())return;if(canOn())return sfVite();if(!S.film)return no();R.sf={res:[],ph:0};sfPhase(0);sfUI();beep(740,.05)}});
/* on tapote sur la photo ou sur le bouton : c'est le doigt posé qui compte, pas le doigt levé */
phone.addEventListener('pointerdown',e=>{if(sfOn()&&e.target.closest('[data-sf]')){e.preventDefault();sfTap()}});
