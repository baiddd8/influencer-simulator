/* ========== GLAUDE : L'IA QUI FAIT TOUT À TA PLACE ==========
   Ça s'achète dans Hoarder, une fois à la fois. Pendant une minute environ, le téléphone bouge tout seul : il ouvre les applis et publie.
   Réglage : il rapporte plus que l'équipe dans le même temps, mais moins qu'un joueur qui tape à fond. Même avec une casserole, on y gagne.
   Une fois sur deux, tout se passe bien. Sinon le téléphone plante, il faut le redémarrer, et un petit drama attend sur Ratio.
   Chaque utilisation ajoute 10 points de risque. Il en perd 10 toutes les 20 minutes de repos.
   R.gl : la session en cours */
const GLR=.5,GLP_=.1,GLREP=12e5,GLMX=.8,GLCD=6e5,GLP=3e4;
const glOn=()=>S.peak>=GLP&&(!S.gd||!!S.seen.gl||on('ba')&&S.lives>0&&S.play>S.gdN),glPrix=()=>Math.max(40,cashR()*180);
/* S.glh : utilisations récentes, S.glT : la dernière fois. Le risque va de 50 à 80%. Le chiffre reste caché : on montre son humeur */
const glChaud=()=>Math.max(0,(S.glh||0)-Math.floor((now()-(S.glT||0))/GLREP)),glRisque=()=>Math.min(GLMX,GLR+GLP_*glChaud());
/* un petit robot à nous, avec ses humeurs : content, occupé, en panne */
const glTete=(m=0)=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8v12" stroke="#17181b" stroke-width="6"/><circle cx="50" cy="8" r="6" fill="${m===2?'#e2475b':'#ffd23e'}" stroke="#17181b" stroke-width="4"/><rect x="14" y="20" width="72" height="62" rx="22" fill="${m===2?'#c9ccd2':'#8f7bff'}" stroke="#17181b" stroke-width="5"/><rect x="24" y="32" width="52" height="32" rx="14" fill="#17181b"/>${m===2?'<path d="M32 40l12 14M44 40L32 54M56 40l12 14M68 40L56 54" stroke="#ff5470" stroke-width="5" stroke-linecap="round"/>':m===1?'<circle cx="38" cy="48" r="6" fill="#7ff0e0"/><circle cx="62" cy="48" r="6" fill="#7ff0e0"/>':'<path d="M31 50q7-11 14 0M55 50q7-11 14 0" stroke="#7ff0e0" stroke-width="5" fill="none" stroke-linecap="round"/>'}<path d="${m===2?'M38 74q12-8 24 0':'M38 71q12 9 24 0'}" stroke="#17181b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 44H6v16h8M86 44h8v16h-8" fill="#5b4bd0" stroke="#17181b" stroke-width="5" stroke-linejoin="round"/></svg>`;
/* [la casserole, qui réagit, sa réaction] : « @toi a … » */
const GLB=[
 ["announced your retirement, then your comeback, within the same minute",18,"It copied me. But in 40 seconds."],
 ["wished 4,000 people a happy birthday, none of whom were born today",5,"It was still sweet 🥺 My birthday is in June."],
 ["rated your mom’s gratin 2 out of 5",'S',"Exclusive: Mom demands an explanation, and a fork."],
 ["offered a collab to an ATM",17,"IT SAID YES. I’M JEALOUS."],
 ["explained that sharks are dolphins who flunked out of school",9,"we didn’t write that one. but we wish we had"],
 ["auctioned off your mom, bundled with a lamp",1,"EXCLUSIVE: the lamp went for €40. 💦"],
 ["answered “not me” to 312 declarations of love",5,"One of them was mine. I’m fine. I’m going for a walk."],
 ["posted the same photo of you 46 times, with 46 different dates",8,"90-second recap: it’s the same photo."],
 ["wrote to the President asking for a like",11,"I’d already tried. Got no like."],
 ["translated all your videos into duck",0,"FINALLY A VIDEO I UNDERSTAND"],
 ["challenged John Biceps to arm wrestling. In your name. For tomorrow",7,"I’M READY. I ATE THE TABLE."],
 ["invented a country, and opened your embassy in it",14,"I just looked it up. It doesn’t exist. And yet I have an account there."],
 ["claimed you invented lukewarm water, with evidence",15,"Can confirm. I’ve been swimming in it since Tuesday."],
 ["sent “we need to break up” to all your sponsors, with a heart",2,"IT DUMPED ME TOO. WE WEREN’T EVEN DATING."]];
const glNul=["ordered 400 pounds of confetti. It arrives Thursday","learned a dance. It has no legs","sorted your apps by smell","took a cheese quiz for you: 3 out of 20"];
/* à partir de la partie 4 : Glaude 2. Plus rapide, et encore moins prévisible */
const gl2=()=>partie()>=4,glNom=()=>gl2()?'Glaude 2':'Glaude';
const attend=ms=>new Promise(f=>setTimeout(f,R.fast?0:R.gl&&gl2()?ms*.72:ms));

/* ---------- le doigt fantôme ---------- */
async function glDoigt(sel){const g=R.gl,e=view.querySelector(sel),d=$('gld');if(!g||!e||!d)return 0;const p=phone.getBoundingClientRect(),r=e.getBoundingClientRect(),z=p.width/phone.offsetWidth||1;
 d.style.left=(r.left-p.left+r.width*rnd(.35,.65))/z+'px';d.style.top=(r.top-p.top+Math.min(r.height*.5,160))/z+'px';await attend(165);if(R.gl!==g)return 0;d.classList.remove('tac');void d.offsetWidth;d.classList.add('tac');beep(700,.03);await attend(55);return R.gl===g}
const glDit=(t,m=0)=>{const e=$('glt');if(!e)return;e.textContent=t;const b=e.closest('.glb');b.classList.toggle('ko',!!m);b.querySelector('svg').outerHTML=glTete(m?2:1)};
/* il peut rater un geste devant toi : plus il est fatigué, plus ça arrive */
const glRate=()=>{const x=Math.random()<(R.glR??GLR)*.45+(gl2()?.12:0);if(x&&R.gl)R.gl.ko=(R.gl.ko||0)+1;else if(R.gl)R.gl.ok=(R.gl.ok||0)+1;return x};
const glAie=async t=>{glDit(t,1);beep(190,.18,'square',.04);await attend(1050);if(R.gl)glDit("Let’s pretend nothing happened.")};
/* les messages qu'il envoie : [clé du contact, ce qu'il envoie, la réponse]. Ils restent dans Ghosted, dans le fil de la personne.
   Une réponse seule = un texte ; dans un groupe = des lignes [qui, texte] */
Object.assign(PASS,{"The inspector":'leo',"3rd floor":'client',"Teacher":'lectrice',"Leo’s Dad":'client',Gérard:'lecteur',Tom:'client',Léa:'lectrice'});
const GLQ={
 ma:{n:"Mom",c:'#c2477f'},mi:{n:"Grandma",c:'#5b7a4c'},in:{n:"The inspector",c:'#4b5563'},vo:{n:"The lady downstairs",c:'#7a5a8c'},
 sv:{n:"Vacuum Support",c:'#2f7d6b'},ez:{n:'Enzo',c:'#2fa7c4',o:{av:'cousin'},si:()=>S.staff.cousin},ca:{n:'Camille',c:'#ff4f6d',o:{av:'photo'},si:()=>S.staff.photo},ag:{n:VICO,c:'#3d4a5c',o:{av:'agent'},si:()=>S.staff.agent},
 pr:{cr:11},bp:{cr:1},jb:{cr:7},dw:{cr:16},
 fa:{g:gFam,m:["Mom","Grandma"]},cr:{g:gCre,m:mCre,si:()=>on('col')},
 co:{g:['g-gzco',"Condo Board, Stairway B"],m:["The lady downstairs","3rd floor"]},pe:{g:['g-gzpe',"5th Grade Parents"],m:["Teacher","Leo’s Dad"]},ra:{g:['g-gzra',"Sunday Hike"],m:['Gérard',"Grandma"]},an:{g:['g-gzan',"Léa’s Surprise Party"],m:['Tom','Léa']}};
const GLM=[
 ['ma','🍆',"An eggplant? I’ll preheat the oven to 350. Are you coming Sunday?"],
 ['ma',"Cancel my subscription.","Sweetie, you can’t cancel a mother 😭"],
 ['ma',"Hello Ma’am. Your child is now available for rent.","I’ll take it. The whole month. The bedroom is ready."],
 ['mi','gg ez',"BLESS YOU."],
 ['in','miam',"I’m writing down the time of this message."],
 ['vo',"Your package was delivered to my place, I ate it","It was a lamp."],
 ['sv',"I love you too.","Your request has been forwarded to our heart department. Wait time: 48 h."],
 ['ez',"Best regards.","are you sick???"],['ca',"I miss you, printer","…I’m going to turn off my phone."],['ag','❤️❤️❤️',"I take 80% of those hearts."],
 ['pr',"How much do I owe you again?","Finally. Will you sit?"],['bp',"Here are all my secrets: 1.","1. WHAT? ONE WHAT???"],['jb',"How do you do eggs","YOU LIFT THEM."],['dw',"My battery hurts","Interesting. Stick out your tongue. The phone’s tongue."],
 ['fa',"I’m leaving this group. And this family. Sale: −20%",[["Mom","−20% on what?"],["Grandma","I’LL TAKE TWO"]]],
 ['co',"Who wants a selfie in the elevator? 😏",[["The lady downstairs","It’s broken. Since YOU."],["3rd floor",'moi']]],
 ['pe',"My son is absent. I don’t have a son.",[["Teacher","…Should I still write that down?"],["Leo’s Dad","Mine didn’t show up either"]]],
 ['ra',"🍆🍆🍆 8 AM",[['Gérard',"Is this a hike or a ratatouille?"],["Grandma","I’LL BRING THE ZUCCHINI"]]],
 ['an',"Hi Léa! Coming to your surprise?",[['Tom',"SHE’S IN THE GROUP?"],['Léa',"she is now"]]],
 ['cr','🍆',[['Maxi Concept',"AT WHAT PRICE"],["John Biceps","IS THAT A DUMBBELL?"],["Captain Keyboard","i’m quitting the internet"]]],
 ['cr',"Good evening mommy, I went pee pee",[['Lola Positive',"Well done!! 🌸"],["Captain Keyboard","i’m keeping the screenshot"]]],
 ['cr',"Which one of you is the worst? Poll:",[['Chouquette',"ME HANDSOME!!!"],["John Biceps","I’M VOTING WITH BOTH ARMS"]]]];
/* un message enregistré par contact, à lire seulement (w) */
for(const[k,q]of Object.entries(GLQ)){const l=GLM.filter(m=>m[0]===k),x=l.map(()=>q.g?"<b>Group:</b> Glaude used your phone":''),V=['·',0,0,0,''];QM('gz'+k,q.g?q.g[1]:q.cr!=null?CR[q.cr].n:q.n,q.c||'#117a46',x,[V,V,V],[['',''],['',''],['','']],undefined,{w:1,...(q.cr!=null?{cr:q.cr}:{}),...(q.o||{})});if(q.g)GRP['gz'+k]={id:q.g[0],n:q.g[1],m:q.m}}
/* il l'envoie pour de vrai, dans la vraie conversation */
function glEnvoie([k,me,re]){const q=GLQ[k],x=GLM.filter(m=>m[0]===k).findIndex(m=>m[1]===me);push({k:'gz'+k,x,o:[[0,0],[1,0],[2,0]]},1);const m=S.msgs[0];m.log=[{me,rep:Array.isArray(re)?re.map(([w,t])=>`<b>${w} :</b> ${t}`).join('<br>'):re}];m.u=0;return m}
/* pas deux fois le même tant qu'il en reste */
const glMsg=()=>{const L=GLM.filter(m=>{const q=GLQ[m[0]];return(!q.si||q.si())&&(q.cr==null||on('col'))}),V=R.glv=R.glv||new Set();let l=L.filter(m=>!V.has(m[0]+m[1]));if(!l.length){V.clear();l=L}const m=pick(l);V.add(m[0]+m[1]);return m};
/* trois doigts qui tapent à toute vitesse sur Goldfish, comme un joueur, mais un peu moins bien */
/* à partir de quel risque il s'attaque à l'équipe, et le temps que tu as pour dire non */
const GLNON=4500,GLCLASH=.7;
/* le raté d'IA : une vidéo sur quatre sort avec une main à six doigts, ou un titre qui avoue tout. Les gens le voient */
const GLIA=.25,IAT=[" [generated by Glaude]"," (co-signed by Glaude)"," [generated version 3 of 3]"],IAC=["six fingers. i counted twice.","the hand has a hand","did the AI write the title, or did the title write the AI?","there’s a thumb on both sides","“generated by”. it forgot to delete that.","even my mom could tell it was an AI"];
function glRateIA(v){if(!v||Math.random()>=GLIA)return;v.ia=Math.random()<.5?1:2;if(v.ia===2)v.t+=pick(IAT);const l=v.ia===1?[0,1,3]:[2,4,5],i=pick(l);
 feed(fanN(),v.ia===1?"Take a good look at the hand on @{n}’s thumbnail. Take your time.":"The title of @{n}’s video: “ "+v.t.slice(-60)+"”. That’s it.",{rp:[[fanN(),IAC[i]],[fanN(),IAC[pick(l.filter(x=>x!==i))]]]});
 if(Math.random()<.5){spread(Math.max(5,v.f*.15))}else karma(-1,"Video made by an AI")}
/* la main à six doigts, posée sur la miniature */
const iaMain=v=>v?.ia!==1?'':`<svg class="iam" viewBox="0 0 100 110" aria-hidden="true"><g fill="${ART.PEAU[av().peau]||'#f2b48f'}" stroke="#17181b" stroke-width="5" stroke-linejoin="round">${[[14,34,-24],[29,18,-13],[44,10,-4],[59,10,5],[74,18,14]].map(([x,y,r])=>`<rect x="${x-7}" y="${y}" width="14" height="50" rx="7" transform="rotate(${r} ${x} 66)"/>`).join('')}<rect x="80" y="50" width="14" height="36" rx="7" transform="rotate(48 84 82)"/><path d="M18 62c0-8 64-8 64 0v26c0 24-64 24-64 0z"/></g><path d="M34 82q16 10 32 0" fill="none" stroke="#17181b" stroke-width="3" opacity=".5"/></svg>`;
/* GLX : ce que vaut un de ses appuis · GLBUFF : pendant sa session, tout rapporte plus, pour valoir autant qu'une canette */
const GLX=1.7,GLBUFF=1.8;
async function glTape(sel,n,fait,ms=72){const g=R.gl,b=view.querySelector(sel),d=$('gld');if(!b||!d||!await glDoigt(sel))return;const p=phone.getBoundingClientRect(),r=b.getBoundingClientRect(),z=p.width/phone.offsetWidth||1,x=(r.left-p.left+r.width/2)/z,y=(r.top-p.top+r.height/2)/z;
 const D=[d,...[1,2].map(()=>{const e=d.cloneNode(false);e.removeAttribute('id');e.className='gd2';$('gla').append(e);return e})];D.forEach((e,i)=>{e.style.left=x+[-24,2,26][i]+'px';e.style.top=y+[8,-16,10][i]+'px'});
 for(let i=0;i<n&&R.gl===g;i++){const f=fait(i);if(f===1)break;if(f>1)n=f;D[i%3].animate([{transform:'none'},{transform:'scale(.62)',background:'#fff'},{transform:'none'}],150);await attend(ms)}
 D.slice(1).forEach(e=>e.remove())}
/* barre orange, bocal, viral, cinq fois, à une vitesse qu'aucun pouce n'atteint */
function glRafale(){const g=R.gl;R.tb=tbNeuf(1);let ph=-1;return glTape('#scene',400,i=>{if(!tbOn())return 1;if(R.tb.ph!==ph){ph=R.tb.ph;glDit(["Orange bar.","The fishbowl is going wild. That’s me.","It’s going viral. Also me."][ph])}
  const x=tbTap(11),v=tapV()*GLX*x,c=tapC()*GLX*x;gain('gf',v);earn(c,'gf');g.f+=v;g.c+=c;S.taps++;if(i%2===0)vuGf(v);paint();if(i%3===0){hop($('scene'));beep(440+x*70+i%9*25,.025)}},34)}
/* sa barre a sa place au-dessus du bouton rond : les écrans remontent pendant la session */
const glPlace=on_=>{phone.classList.toggle('gl',!!on_);dispatchEvent(new Event('resize'))};
async function glVa(k,t){const g=R.gl;if(R.app!=='home'){show('home',1);await attend(130)}if(R.gl!==g)return 0;glDit(t);if(!await glDoigt(`[data-a="open:${k}"]`))return 0;R.thread=null;if(k==='en')R.etab='p';show(k,1);await attend(210);return R.gl===g}
/* ce qu'il sait faire, appli par appli. Tout compte pour de vrai */
const GLF={
 async gf(){if(!await glVa('gf',"I’m posting. A lot."))return;if(glRate()){for(let i=0;i<5&&R.gl;i++)await glDoigt('.low .qui');await glAie("I liked your own video. Five times.");if(!R.gl)return}await glRafale()},
 async sa(){if(!open_('sa')||!await glVa('sa',"Applying the template "+pick(["Editor 9000","Scissors Pro Max","Cut-It-All 4",'Zoom Zoom Zoom'])+'.'))return;const g=R.gl;
  const f0=fans(),c0=S.cash,fin=[];let nul=0;
  /* rien en montage : il lance des documentaires, avec les idées qui collent le mieux à ta chaîne */
  if(!S.mt.length&&!S.cols.length){const fm=R.fmt;R.stab='';show('sa',1);await glDoigt('[data-a="fmt:2"]');R.fmt=2;show('sa',1);glDit("Nothing to edit? I’ll shoot documentaries.");for(let i=0;i<TBQ&&R.gl===g;i++){const c=cur();if(!c.id.length)ideas(c);const x=[...c.id].sort((a,b)=>vidGain(2,c,b.s).f-vidGain(2,c,a.s).f)[0];await glDoigt(`[data-a="film:${c.id.indexOf(x)}"]`);if(R.gl!==g)break;mtAdd({t:x.t.toUpperCase(),s:x.s,i:2,q:S.chA});ideas(c);R.stab='';show('sa',1)}show('sa',1);R.fmt=fm;if(R.gl!==g)return}
  /* il choisit une vidéo, appuie une fois : elle est finie. Puis la suivante */
  while(R.gl===g&&S.mt.length&&fin.length<TBQ){const p=mtSel();R.mv=p.id;show('sa',1);if(!await glDoigt('.player'))return;if(!nul&&glRate()){nul=1;p.de=(p.de||1)*.4}if(!await mtCoup(p))break;fin.push(S.vlist[0]);show('sa',1);await attend(60)}
  for(const c of[...S.cols])if(R.gl===g&&fin.length<TBQ){colEnd(c,1);fin.push(S.vlist[0])}
  if(fin.length)glRateIA(fin.find(x=>x.d==null)||fin[0]);
  if(R.gl!==g||!fin.length)return;const v=Math.max(0,fans()-f0),a=fin.find(x=>x.ia)||fin.at(-1);g.f+=v;g.c+=Math.max(0,S.cash-c0);show('sa');
  const e=document.createElement('div');e.className='glpub';e.innerHTML=`<div class="th">${mini(a.h??S.home,{mood:'shock',graine:a.t,duo:a.d,bare:1,vb:MINI,cat:0})}${iaMain(a)}</div><b>${esc(a.t)}</b><span>${fin.length>1?fin.length+" videos online":nul?"Online, half ruined":"Online"} · +${fmt(v)} followers</span>`;$('gla').prepend(e);nul?beep(190,.18,'square',.04):chime();glDit(a.ia===1?"Six fingers. That’s one extra. Bonus.":nul?pick(["I edited one upside down. It’s a style.","There’s 3 minutes of black screen. At the start."]):pick(["It’s online. I didn’t watch it.","I cut out all the good parts."]),nul);await attend(1300);e.remove()},
 /* il lance un petit live et attrape les emotes. Ton repos vocal et ton public n'en souffrent pas */
 async ba(){if(!open_('ba')||S.crisis||R.live||!await glVa('ba',"Starting a live. Hello chat."))return;const g=R.gl;await glDoigt('[data-a=golive]');if(R.gl!==g||R.live)return;const p0=livePool(),f0=fans(),c0=S.cash;R.live={tb:1,e:now()+TBLIVE,v:Math.max(3,S.f.ba**.8*.3),f:0,c:0,p0,pool:p0,gm:gameK()||undefined,gl:[S.liveCd,[...S.liveLog]]};chime();show('ba',1);
  /* il n'en rate aucun : le doigt saute de l'un à l'autre. Pendant le Hype Time, un sous-agent part sur chacun */
  let k=0,hy=0;const ici=d=>{const st=$('stage'),p=phone.getBoundingClientRect(),q=st.getBoundingClientRect(),z=p.width/phone.offsetWidth||1;return[(q.left-p.left)/z+parseFloat(d.style.left)/100*st.clientWidth+22,(q.top-p.top)/z+parseFloat(d.style.top)/100*st.clientHeight+22]};
  while(R.gl===g&&!g.stop&&R.live?.gl){const l=[...document.querySelectorAll('#stage .don')],m=$('gld');k++;
   if(hyOn()!==!!hy){hy=hyOn()?1:0;glDit(hy?"Deploying sub-agents.":"Zero fails. Double-checking: zero.");if(hy)chime()}
   if(hy&&l.length){const b=document.createElement('div');b.className='agts';for(const d of l){const[x,y]=ici(d),e=document.createElement('i');e.innerHTML=glTete(1);e.style.left=x+'px';e.style.top=y+'px';if(!calme.matches)e.animate([{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'none'}],{duration:180});b.append(e)}$('gla').prepend(b);await attend(150);if(R.gl!==g||!R.live)break;donTout();setTimeout(()=>b.remove(),230)}
   else for(const d of l){if(R.gl!==g||!R.live)break;if(!d.isConnected||!m)continue;[m.style.left,m.style.top]=ici(d).map(x=>x+'px');await attend(45);if(R.live&&d.isConnected)A.don(d.dataset.v,null,d)}
   await attend(55);if(R.fast&&k>5)endLive()}
  g.f+=Math.max(0,fans()-f0);g.c+=Math.max(0,S.cash-c0);await attend(300)},
 /* toutes les photos de la pellicule, une par une. Une seule peut rater */
 async en(){if(!open_('en'))return;S.film=Math.max(S.film,FILM());if(!await glVa('en',"Emptying the camera roll."))return;const g=R.gl,n=S.film;let nul=0;for(let i=0;i<n&&R.gl===g&&S.film>0;i++){if(!await glDoigt('.obt'))return;const x=!nul&&glRate();if(x)nul=1;fixSc();const q=x?.3:3,v=picGain(q);S.film--;S.lastPic=S.lastPost=now();gain('en',v);g.f+=v;S.pics++;cote(x?-1:1);S.posts.unshift({t:now(),s:R.sc,q,f:v,c:x?"A thumb. Yours, I think.":"Caption written by Glaude: “happy human”",r:x?[1,.1]:[1,1]});S.posts.length=Math.min(120,S.posts.length);$('res').textContent='+'+fmt(v);if(x){const e=$('sfi');if(e)e.style.filter='blur(9px)';await glAie("Blurry. Is a thumb artistic?")}beep(520+i*70,.06);R.sc=null;await attend(60);if(R.gl===g)show('en')}
  if(R.gl===g){glDit(n>1?n+" photos. None left.":"One photo. None left.");await attend(700)}},
 async ra(){if(!await glVa('ra',"I’m giving your opinion. On everything."))return;const g=R.gl,l=view.querySelector('.list,.scr');
  /* il fait défiler le fil, à toute vitesse */
  if(l){const h=Math.min(1500,l.scrollHeight-l.clientHeight);for(let i=1;i<=14&&R.gl===g;i++){l.scrollTop=h*i/14;await attend(28)}for(let i=13;i>=0&&R.gl===g;i--){l.scrollTop=h*i/14;await attend(16)}}if(R.gl!==g)return;
  /* il cherche un vrai bouton « Répondre ». S'il n'y en a pas, un créateur vient de lancer un sujet */
  const vif=()=>S.feed.slice(0,16).find(p=>p.i!=null&&!p.c&&now()-p.at<85e4&&CR[p.i]);let p=vif();
  if(!p){const l=PLOTS.map((_,i)=>i).filter(i=>PLOTS[i].v!=null&&CR[PLOTS[i].v]&&!hot(PLOTS[i].v)&&PLOTS[i].t.every(x=>raOk(x[0])));if(l.length){plotGo(pick(l));p=vif()}show('ra')}
  if(!p){feed('me',pick(["Hello humans. I am me, and I am human.","My opinion on rain: yes."]),{rp:[[fanN(),"is everything ok?"]]});show('ra');return attend(750)}
  const vise=async s=>{view.querySelector(s)?.scrollIntoView({block:'center'});await attend(120);return await glDoigt(s)&&R.gl===g};
  if(!await vise(`[data-a="rry:${p.at}"]`))return;A.rry(p.at);await attend(380);if(R.gl!==g)return;
  /* sept fois sur dix, il clashe */
  const f0=fans(),j=Math.random()<GLCLASH?'K':pick(['C','V']);if(!await vise(`[data-a="ract:${j}-${p.at}"]`))return;A.ract(j+'-'+p.at);view.querySelector(`[data-a="rex:${p.at}"]`)?.closest('.rp')?.scrollIntoView({block:'center'});g.f+=Math.max(0,fans()-f0);if(j==='K')g.ko=(g.ko||0)+1;
  glDit(j==='K'?pick(["I clashed with "+CR[p.i].n+". They started it. I think.","I was honest. Too honest.","Clash started. You’re welcome."]):j==='C'?pick(["I was nice. I don’t know why.","I calmed everyone down. Weird."]):pick(["I made a joke. I give it 9 out of 10.","That was humor. According to my calculations."]),j==='K');await attend(1300);R.rx=0},
 async gh(){if(!await glVa('gh',"Replying to your messages."))return;const g=R.gl,q=glMsg(),m=glEnvoie(q),gr=Array.isArray(q[2]);g.ko=(g.ko||0)+1;R.thread=m.id;playTalk(m);show('gh',1);beep(620,.06);
  for(let t=0;t<9000&&R.gl===g&&R.anim?.id===m.id;t+=100)await attend(100);if(R.gl!==g)return;
  glDit(gr?pick(["Wrong group. Good times.","They’re happy. I think.","I feel included."]):pick(["Wrong person. Great message.","That was meant for someone else.","I think we’re close now."]),1);await attend(1250);R.thread=null},
 /* trop chaud, il se prend pour le DRH : il pousse quelqu'un à la démission, sauf si tu l'arrêtes à temps */
 async hu(){const g=R.gl,ch=R.glR??GLR;if(!on('fire')||g.drh>1)return;const l=STAFF.map(s=>s[0]).filter(k=>S.staff[k]&&k!=='cousin'&&(!UNI[k]||ch>=GLMX));if(!l.length||!await glVa('hu',"Optimizing your team."))return;g.drh=(g.drh||0)+1;
  const k=pick(l),nom=UNI[k]||pick(PRE),qui=UNI[k]?nom:nom+', '+EMN[k].toLowerCase();view.querySelector(`[data-a="emp:${k}"]`)?.scrollIntoView({block:'center'});await attend(200);await glDoigt(`[data-a="emp:${k}"]`);if(R.gl!==g)return;
  const e=document.createElement('div');e.className='gldr';e.innerHTML=`<div>${mug(k)}<h2>Show ${qui} the door?</h2><p>Glaude’s opinion: “${pick(["Breathes too loud in meetings.","Said hello twice on Monday.","I can do the same job. Worse.","That mug is staring at me.","Has never laughed at my jokes."])}”</p><i><u style="animation-duration:${GLNON}ms"></u></i><button class="btn big" data-a="glnon">No, keep ${nom}</button><span class="oui">Yes, out</span></div>`;$('gla').prepend(e);beep(330,.12);glDit("I’m going to click Yes. Soon.",1);g.non=0;
  for(let t=0;t<GLNON&&R.gl===g&&!g.stop&&!g.non;t+=100){if(t===GLNON-700){const d=$('gld'),p=phone.getBoundingClientRect(),r=e.querySelector('.oui').getBoundingClientRect(),z=p.width/phone.offsetWidth||1;d.style.left=(r.left-p.left+r.width/2)/z+'px';d.style.top=(r.top-p.top+r.height/2)/z+'px'}await attend(100)}
  e.remove();if(R.gl!==g||g.stop)return;if(g.non){glDit(pick(["Okay. I just wanted to see your face.","Fine. Noted: we’re keeping everyone.","You’re too nice. I’m putting that in my report."]));return attend(900)}
  R.fx={k,q:1,L:tl(k),t:now(),n:nom,f:Math.max(5,Math.round(fans()*Math.random()**2*.18))};A.fired('dem');g.ko=(g.ko||0)+1;g.vire=nom;g.drh=9;await glAie(nom+" is packing up. You’re welcome.")},
 async ev(){if(!on('ev')||!await glVa('ev',"I’m touring houses. I like walls."))return;await attend(600)}};

/* ---------- la session ---------- */
async function glLance(){const g=R.gl={t0:now(),f:0,c:0,k:0};R.q=[];hideN();const e=document.createElement('div');e.id='gla';e.innerHTML=`<div class="glb">${glTete(1)}<p><b id="glt">Let me handle it.</b><i><u id="glu" style="animation:none;width:0;transition:width .8s"></u></i></p><button data-a="glstop">Stop</button></div><div id="gld"></div>`;phone.append(e);glPlace(1);chime();await attend(900);
 /* d'abord le travail, dans l'ordre. Entre deux, de temps en temps, une bêtise sur Ratio ou Ghosted. Et sans chance, il passe par Humbled */
 S.buffs.push({k:'gl',p:'*',m:GLBUFF,e:now()+12e4});
 const be=()=>Math.random()<.65?[pick(['ra','gh'])]:[],ch=R.glR??GLR,l=['gf','sa',...be(),'en','ba',pick(['ra','gh']),...((R.glH??Math.random())<.04+(ch-GLR)*.6?['hu']:[])];
 for(let i=0;i<l.length&&R.gl===g&&!g.stop;i++){const u=$('glu');if(u)u.style.width=(i+.6)/l.length*100+'%';await GLF[l[i]]();await attend(60)}
 if(R.gl===g)glPlante()}
async function glPlante(){const g=R.gl;g.fin=1;R.gl=null;R.tb=null;S.buffs=S.buffs.filter(b=>b.k!=='gl');$('gla')?.remove();glPlace(0);if(R.live?.gl)endLive();
 const n=fresh('gln',glNul),bilan=[['pos','+'+fmt(g.f)+" followers"],...(g.c>=1?[['pos','+'+eur(g.c)]]:[]),...(g.ko?[['neg',g.ko+" fail"+(g.ko>1?'s':'')]]:[]),...(g.vire?[['neg',g.vire+" is leaving"]]:[])];
 if(Math.random()>=(R.glR??GLR)){show('home',1);chime();sheet(`<div class="glr">${glTete()}<div><h2>All done!</h2><p>No mistakes. Well, it ${n}.</p></div></div>${tchips(bilan)}<button class="btn big" data-a="shut">Take my phone back</button>`);return save()}
 /* la casserole est choisie tout de suite : fermer le jeu ne l'efface pas */
 const b=GLB[freshI('glb',GLB)];if(!S.dirt.some(d=>d.w===b[0])){S.dirt.unshift({w:b[0],t:now()});S.dirt.length=Math.min(6,S.dirt.length)}
 feed(b[1],b[2],{rp:[['me',"That wasn’t me. That was Glaude."],[fanN(),"who’s Glaude?"]]});R.glb=S.glx=b[0];R.gln=bilan;save();glPanne()}
/* reste affichée tant qu'on n'a pas redémarré, même si on quitte le jeu */
function glPanne(){show('home');const e=document.createElement('div');e.id='glx';e.innerHTML=`${glTete(2)}${"<b>ERROR</b>".repeat(3)}<span>Glaude touched everything. Then everything else.</span><button data-a="glboot">Restart the phone</button>`;phone.append(e);for(const h of[180,140,110])setTimeout(()=>beep(h,.35,'square',.05),(180-h)*9)}
/* le téléphone redémarre, puis on découvre les dégâts */
async function glBoot(){const e=$('glx');if(!e||e.dataset.b)return;e.dataset.b=1;e.className='boot';e.innerHTML=`${glTete(2)}<i><u></u></i><span>Uninstalling Glaude…</span>`;await attend(1700);e.remove();const w=R.glb;show('ra',1);
 sheet(`<div class="glr">${glTete(2)}<div><h2>Meanwhile…</h2></div></div><div class="glk"><small>Glaude</small><b>${w}.</b></div>${tchips(R.gln||[])}<button class="btn big" data-a="glok">${S.peak>=DRA.min&&!S.crisis?"See the drama":"Oh no"}</button>`)}
Object.assign(A,{
 glaude(f){if(f!==1){if(!CAN.glaude())return no(S.crisis?"Not mid-drama. Even Glaude says no.":R.live?"Finish your live first.":'');S.cash-=glPrix()}R.glR=glRisque();S.glh=glChaud()+1;S.glT=now();S.glCd=now()+GLCD;closeS();R.sf=R.tf=null;glLance()},
 glstop(){if(R.gl){R.gl.stop=1;const g=R.gl;setTimeout(()=>{if(R.gl===g)glPlante()},R.fast?0:500)}},
 glboot(){glBoot()},
 glnon(){if(R.gl){R.gl.non=1;beep(880,.08)}},
 glok(){closeS();if(R.glb&&!S.crisis&&S.peak>=DRA.min)drStart('moi',{w:R.glb,h:34,mx:34});R.glb=S.glx='';show('ra');save()}});
CAN.glaude=()=>S.cash>=glPrix()&&!(S.glCd>now())&&!S.crisis&&!R.live&&!R.gl;
/* son humeur, de reposé à surchauffe : c'est le risque, dit avec des mots */
const GLHU=["In great shape","A little tired","Tired, and getting weird","Overheating"],glHum=()=>Math.min(3,Math.round((glRisque()-GLR)/GLP_));
T.glrq=()=>GLHU[glHum()];T.glaude=()=>S.glCd>now()?"Rebooting · "+dur((S.glCd-now())/1e3):eur(glPrix());W.glaude=()=>Math.min(100,S.cash/glPrix()*100);
/* la carte dans Hoarder, sous la canette */
const glC=()=>!glOn()?'':`<article class="pd large can" id="o-glaude"><div class="pi gl">${glTete(glHum()>2?2:glHum()>1?1:0)}</div><div><b>${glNom()}, the AI that does it all</b><p class="pt">${gl2()?"It plays for you. Even faster. Tested by nobody.":"It plays for you, at full speed, without missing a thing. Almost."}</p><p class="glw h${glHum()}"><span>${[0,1,2,3].map(i=>`<i class="${i<=glHum()?'on':''}"></i>`).join('')}</span><b data-t="glrq"></b></p>${pvDuo(`<button class="btn buy" data-a="glaude" data-can="glaude"><i data-w="glaude"></i><span data-t="glaude"></span></button>`,'gl')}<small class="gle">${glNom()} is an AI. It can do dumb things. Keep an eye on it.</small></div></article>`;
function glTick(){if(S.glx&&!$('modal').innerHTML&&!R.gl&&!R.live){if(R.glb)return A.glok();R.glb=S.glx;return glPanne()}if(glOn()&&!S.seen.gl){S.seen.gl=1;notify('ho',"New: "+glNom()+", the AI that does it all","It’s fast. It’s confident. That’s the problem.")}}
