/* ========== ENVY : LES SELFIES ==========
   1) Choisir le selfie : un lieu, une tête, des invités, un penché. Il est rangé sous la forme « S:lieu:tête:invités:penché ».
   2) Le prendre : on tapote au bon rythme pour tenir le trait dans la zone verte. D'abord le cadre, puis la netteté.
      Ensuite on publie, ou on tente le zoom : plus de gains si ça tient, une photo ratée sinon. */

/* ---------- les ingrédients ---------- */
const sfEv=()=>Object.keys(SETS).filter(k=>S.qd[k]!=null||k==='livre'&&S.pj.i>=1||k==='resto'&&S.pj.i>=2||k==='marque'&&S.pj.i>=3||k==='esport'&&S.pj.i>=4||k==='gra'&&S.enz.st>=6);
const sfLieux=()=>[...Object.keys(SFD),...Array.from({length:S.home+1},(_,i)=>'h'+i),...sfEv().map(k=>'e'+k)];
/* qui peut apparaître à côté de toi : tes proches, ton équipe, les créateurs que tu connais, et des abonnés */
const sfGens=()=>['maman','mamie','lecteur','lectrice','client','voisine',...(S.staff.cousin||S.enz.st>=6?['enzo']:[]),...['stage','monteur','photo','casting','mini','modo','cm','agent','ferme','algo'].filter(k=>S.staff[k]),...CRK.filter((k,i)=>(S.rel[i]>0||(S.am[i]||0)>0)&&k!=='oeuf'&&k!=='banane'&&k!=='pif')];
const sfQui=k=>ART.PERSOS[k]?.n||'';
const sfOk=c=>{const[,l,t,g,p]=String(c).split(':');return!!(l&&(SFD[l]||/^h[0-5]$/.test(l)||l[0]==='e'&&SETS[l.slice(1)])&&/^\w{1,12}$/.test(t)&&(!g||g.split(',').every(k=>ART.PERSOS[k]))&&/^[0-2]$/.test(p))};
/* un nouveau selfie, dans un autre lieu que les derniers */
function selfieN(){const vus=S.posts.slice(0,8).map(p=>String(p.s).split(':')[1]).concat(String(R.sc).split(':')[1]),L=sfLieux(),l=L.filter(k=>!vus.includes(k)),u=Math.random(),g=shuffle(sfGens()).slice(0,u<.4?0:u<.82?1:2);
 return['S',pick(l.length?l:L),pick(mesTetes()),g.join(','),Math.random()*3|0].join(':')}
const sfLeg={plage:['Bureau du jour','L’eau est à 14. Je souris quand même.'],montagne:['Monté en télésiège, raconté à pied','Altitude : beaucoup'],nuit:['La ville dort. Mon wifi, non.','Minuit passé, brushing intact'],toit:['Le propriétaire n’est pas au courant','#nofilter (3 filtres)'],salle:['Venu. Vu. Reparti.','L’haltère est en mousse'],avion:['Je pars. Encore.','Hublot : payé 14 €'],courses:['Petit dej simple, 41 €','Je suis venu pour du pain'],concert:['Premier rang (des toilettes)','J’ai chanté. Pardon.'],voiture:['À l’arrêt, Maman. À L’ARRÊT.','GPS : perdu avec confiance'],lit:['Réveil naturel, 14 h 20','Je me suis levé pour la photo']};
const sfCap=c=>{const[,l,,g]=c.split(':'),k=g?g.split(','):[];if(k.length&&Math.random()<.65){const n=sfQui(k[0]),b=n.replace(/^(Le|La|Un|Une) /,x=>x.toLowerCase());return pick(['Avec '+b+'. Un seul de nous deux était prévenu.',n+' a cligné. On garde.','Photo volée par '+b,n+' a dit « juste une ». C’est la 34e.'])}
 return pick(sfLeg[l]||(l[0]==='h'?['Chez moi, lumière naturelle (ampoule)','Rangé jusqu’au bord du cadre','Ici, tout va bien. Hors champ, non.']:['J’y étais','Souvenir officiel','La preuve en image']))};
const sfDessin=c=>{const[,l,t,g,p]=c.split(':'),fond=SFD[l]?SFD[l]():(s=>s.replace(/^<svg([^>]*)>/,(_,a)=>`<svg x="0" y="0" width="600" height="600"${a.replace(/ style="[^"]*"/,'')}>`))(l[0]==='h'?ART.lieu(+l.slice(1),clr(),{fmt:'sa',cadre:'350 0 900 900',minou:+l.slice(1)===S.home&&S.cat?CHATS[S.cat-1]:0}):ART.scene(l.slice(1),clr(),{arg:argDe(l.slice(1),{}),fmt:'sa',cadre:'350 0 900 900'}));
 const a=av();return selfieS(fond,joueur(/^\d+$/.test(t)?+t:ART.SIGNE[t]||6),(g?g.split(','):[]).map(k=>figure(k)),+p-1,ART.PEAU[a.peau])};

/* ---------- le mini-jeu ---------- */
const SFT=3.2,SFN=['Cadre','Netteté','Zoom'];
const sfW=()=>S.gear.cam>2?.18:.155;                       /* demi-largeur de la zone verte : un bon appareil aide */
const sfOn=()=>!!R.sf&&R.sf.run;
function sfPhase(ph){const f=R.sf;Object.assign(f,{ph,run:1,t:0,ok:0,x:.32,v:0,g:Math.random()*6});R.sfL=performance.now();if(!R.sfR)R.sfR=requestAnimationFrame(sfBoucle)}
const sfZone=f=>.52+.25*Math.sin(f.t*1.15+f.g)+.05*Math.sin(f.t*3.1);
/* chaque appui donne un petit coup vers le haut, et tout redescend tout seul */
function sfTap(){const f=R.sf;if(!sfOn())return;f.v=Math.min(.85,Math.max(0,f.v)+.52);f.n=(f.n||0)+1;beep(520+f.x*420,.03)}
function sfBoucle(t){R.sfR=0;const f=R.sf,im=$('sfi');if(!f||R.app!=='en'||!im){R.sf=null;return}if(!f.run)return;
 const dt=Math.min(.05,(t-R.sfL)/1e3);R.sfL=t;f.t+=dt;f.v-=1.95*dt;f.x+=f.v*dt;if(f.x<0){f.x=0;f.v=0}if(f.x>1){f.x=1;f.v=0}
 const z=sfZone(f),w=sfW(),d=f.x-z,a=Math.abs(d);if(f.t>.5)f.ok+=dt*(a<=w?1:a<=w*1.7?.35:0);
 sfVue(d,Math.max(0,a-w));const k=$('sfk'),q=$('sfz');if(k){k.style.bottom=f.x*100+'%';q.style.bottom=(z-w)*100+'%';q.style.height=w*200+'%';q.classList.toggle('in',a<=w)}
 const b=document.querySelector(`#sfs i:nth-child(${f.ph+1}) u`);if(b)b.style.width=Math.min(100,f.t/SFT*100)+'%';
 if(f.t>=SFT){f.run=0;f.res[f.ph]=Math.min(1,f.ok/(SFT-.5));return sfApres()}
 R.sfR=requestAnimationFrame(sfBoucle)}
/* le défaut d'une photo, gardé avec elle : r = [cadre, netteté, zoom]. Le profil et la photo en grand montrent le même raté */
const sfTr=(x,ang,zo,flou)=>`transform:translateX(${x.toFixed(1)}%) rotate(${ang.toFixed(1)}deg) scale(${zo.toFixed(3)});${flou>.15?`filter:blur(${flou.toFixed(1)}px)`:''}`;
const sfSg=c=>String(c).endsWith(':0')?-1:1;                    /* le raté penche du même côté que le selfie, sinon il ne se voit pas */
const sfR=p=>p.r||(p.q<1?[(p.s.length*7+String(p.c).length)%5/10,.05]:[1,1]);
/* une étape réussie (affichée en vert) ne laisse aucun défaut ; une étape ratée se voit toujours */
const sfDf=x=>x==null||x>=.5?0:.3+.7*(.5-x)/.5;
const sfPho=(p,k=1)=>{const r=sfR(p),a=sfDf(r[0]),g=sfSg(p.s),ang=a*13;return`<div class="pho" style="${sfTr(a*3.5*g,ang*g,(r[2]==null?1.06:r[2]>=.5?1.32:1.75)+ang*.024,sfDf(r[1])*5*k)}">${scene(p.s)}</div>`};
/* l'image montre le réglage en direct : penchée, floue ou mal zoomée tant que le trait est hors de la zone */
function sfVue(d=0,e=0){const f=R.sf,im=$('sfi');if(!im)return;const r=f?.res||[],raté=i=>sfDf(r[i]),ph=f?.run?f.ph:-1,
 ang=ph===0?d*32:raté(0)*13*sfSg(R.sc),flou=ph===1?e*26:ph===0?0:raté(1)*5,zo=ph===2?1.32+d*.9:r[2]==null?1.06:r[2]>=.5?1.32:1.75;
 im.style.transform=`translateX(${(ph===0?d*40:raté(0)*12*sfSg(R.sc)).toFixed(1)}px) rotate(${ang.toFixed(1)}deg) scale(${(zo+Math.abs(ang)*.024+(ph===0?Math.abs(d)*.25:0)).toFixed(3)})`;im.style.filter=flou>.15?`blur(${flou.toFixed(1)}px)`:''}
function sfApres(){const f=R.sf,s=f.res[f.ph];beep(s>=.65?880:s>=.4?560:220,.1);sfVue();
 if(f.ph===0)return setTimeout(()=>{if(R.sf===f&&R.app==='en'){sfPhase(1);sfUI()}},260);
 if(f.ph===1){f.choix=1;return sfUI()}sfFini()}
const sfQ=()=>{const r=R.sf.res,m=(r[0]+r[1])/2;return m>=.66?3:m>=.36?1.5:.3};
/* la photo part sur le profil */
function sfFini(){const f=R.sf;if(!f||f.fin||!S.film)return;f.fin=1;f.choix=0;let q=sfQ(),x=1;if(f.res[2]!=null){if(f.res[2]>=.5)x=1.6;else{q=q===3?1.5:.3;x=.8}}
 const c=R.scC;S.film--;S.lastPost=now();let v=picGain(q)*x;S.pics++;gain('en',v);v+=rel('photo');S.lastPic=now();cote((q===3?6:q>1?2.5:-2.5)*(x>1?1.4:1));S.posts.unshift({t:now(),s:R.sc,q,f:v,c,r:f.res.map(x=>+x.toFixed(2))});S.posts.length=Math.min(120,S.posts.length);
 {const m=misOf('en');if(m)misHit(m.x.th,'en')}q===3?chime():beep(q>1?500:180,.1);
 $('vf')?.classList.add('flash');f.msg=(q===3?x>1?'Chef-d’œuvre':'Selfie parfait':q>1?'Pas mal, on retouchera':'Flou artistique')+' +'+fmt(v);sfUI();
 setTimeout(()=>{if(R.sf===f)R.sf=null;R.sc=null;if(R.app==='en'&&R.etab!=='o'&&!$('modal').innerHTML)show('en')},1500);save()}

/* sous canette : ni cadre ni netteté, un appui = un selfie parfait publié, et le suivant est déjà là */
function sfVite(){const n=now();if(!S.film||n-(R.sfV||0)<230)return;R.sfV=n;S.film--;S.lastPost=n;const v=picGain(3)*.5;S.pics++;gain('en',v);S.lastPic=n;cote(1);S.posts.unshift({t:n,s:R.sc,q:3,f:v,c:R.scC,r:[1,1]});S.posts.length=Math.min(120,S.posts.length);
 {const m=misOf('en');if(m)misHit(m.x.th,'en')}R.sfN=(R.sfN||0)+1;beep(520+R.sfN%8*70,.06);float(phone.clientWidth/2+rnd(-90,90),rnd(230,330),'+'+fmt(v),'#ffd23e');
 R.sc=null;fixSc();const i=$('sfi');if(i)i.innerHTML=scene(R.sc);$('res').textContent=R.scC;if(i&&!calme.matches)i.animate([{transform:'scale(1.12)',filter:'brightness(1.5)'},{transform:'none',filter:'none'}],{duration:170,easing:'ease-out'});paint()}

/* ---------- l'écran ---------- */
/* les photos qui restent : une petite carte par photo, la suivante se remplit sous tes yeux */
function sfRolls(){const e=$('rolls');if(!e)return;const n=FILM(),k=n+'/'+S.film;if(e.dataset.k!==k){e.dataset.k=k;e.setAttribute('aria-label',S.film+' photo'+(S.film>1?'s':'')+' sur '+n);e.innerHTML=mk(n,i=>`<i class="${i<S.film?'on':''}"><u></u></i>`)}
 const u=e.children[S.film]?.firstChild;if(u)u.style.height=Math.min(100,S.filmT/FILMT()*100)+'%'}
/* boutons et consigne : selon l'étape, une seule chose à faire */
const sfBas=()=>{const f=R.sf;if(f?.fin)return'';if(f?.choix)return`<div class="sfc"><button class="btn big" data-a="sfpub">Publier</button><button class="btn big sec" data-a="sfzoom">Zoomer<small>×1,6 ou raté</small></button></div>`;
 return`<button class="obt" data-a="shoot" data-sf data-can="film" aria-label="${f?'Tapoter':'Prendre un selfie'}"><i></i></button><p class="sfa">${f?'Tapote pour rester dans le vert':canOn()?'Publie ! Publie ! Publie !':S.film?'Touche pour commencer':'Une photo revient bientôt'}</p>`};
function sfUI(){const e=$('sfb');if(!e)return;e.innerHTML=sfBas();$('vf').classList.toggle('joue',sfOn());$('sfs').classList.toggle('vu',!!R.sf&&!R.sf.fin);$('sfs').innerHTML=SFN.map((n,i)=>`<i class="${R.sf&&(R.sf.res[i]!=null)?R.sf.res[i]>=.5?'ok':'ko':''}"><b>${n}</b><u></u></i>`).slice(0,R.sf?.ph===2||R.sf?.res[2]!=null?3:2).join('');if(R.sf?.msg)$('res').textContent=R.sf.msg;$('res').hidden=!!R.sf&&!R.sf.msg;paint()}
const sfEcran=()=>`<div class="view en-view" id="vf" data-a="shoot" data-sf><div id="sfi">${scene(R.sc)}</div><div id="sfs" class="sfs"></div><div class="sfm" aria-hidden="true"><i id="sfz"></i><b id="sfk"></b></div><output id="res">${esc(R.scC)}</output></div><div class="rolls" id="rolls" role="img"></div><div class="sfb" id="sfb">${sfBas()}</div>`;
Object.assign(A,{
 shoot(_,ev){if(sfOn()){if(ev&&ev.detail===0)sfTap();return}if(R.sf||stuck())return;if(canOn())return sfVite();if(!S.film)return no();R.sf={res:[],ph:0};sfPhase(0);sfUI();beep(740,.05)},
 sfpub(){if(R.sf?.choix)sfFini()},
 sfzoom(){if(!R.sf?.choix)return;R.sf.choix=0;sfPhase(2);sfUI()}});
/* on tapote sur la photo ou sur le bouton : c'est le doigt posé qui compte, pas le doigt levé */
phone.addEventListener('pointerdown',e=>{if(sfOn()&&e.target.closest('[data-sf]')){e.preventDefault();sfTap()}});
