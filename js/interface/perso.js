/* ========== TON PERSONNAGE ==========
 L'éditeur s'ouvre au tout début, puis depuis les Réglages. Le résultat est dans S.av et sert partout. */
const PEK={cheveux:Object.keys(ART.CHEVEUX).slice(0,3),habit:Object.keys(ART.HABITS).slice(0,3)},HABX={survet:[()=>S.peak>=1e4,'10 k abonnés'],marque:[()=>!!S.sw,'Premier sponso'],costume:[()=>S.peak>=1e6,'1 M abonnés'],gris:[()=>S.comN>0,'Première pause'],dore:[()=>S.peak>=1e7,'10 M abonnés']},PEA=['lunettes','boucles','soleil'];
const PEN={casquette:'Casquette',couettes:'Couettes',bonnet:'Bonnet',hoodie:'Sweat à capuche',pull:'Pull et jupe',tee:'T-shirt et jean',survet:'Survêtement',marque:'Sweat de ta marque',costume:'Costume',gris:'Pull gris',dore:'Costume doré',lunettes:'Lunettes',boucles:'Boucles d’oreilles',soleil:'Lunettes de soleil'};
/* vérifie un personnage venu d'une sauvegarde */
const avOk=a=>a&&typeof a==='object'?{cheveux:PEK.cheveux.includes(a.cheveux)?a.cheveux:'casquette',habit:PEK.habit.includes(a.habit)||HABX[a.habit]?a.habit:'hoodie',coul:[0,1,2,3].includes(+a.coul)?+a.coul:0,peau:[0,1,2,3].includes(+a.peau)?+a.peau:1,lunettes:a.lunettes?1:0,boucles:a.boucles?1:0,soleil:a.soleil?1:0}:null;
/* les tenues se débloquent en jouant, et restent après une pause */
function habTick(){if(!S.sw){const m=[...S.msgs].reverse().find(m=>swDe(m.k)&&m.a!=null&&/\+[^·]*€/.test(m.fx||''));S.sw=m?swDe(m.k):S.deal.cb?'card':S.deal.am?'am':S.deal.np?'vpn':''}
 for(const k in HABX)if(!S.hab.includes(k)&&HABX[k][0]()){S.hab.push(k);notify('se','Nouvelle tenue : '+PEN[k],k==='marque'?'Aux couleurs de ton premier sponso. Dans Réglages.':'À enfiler dans Réglages, « Ton personnage ».')}}
/* le message d'une marque -> son logo */
const swDe=k=>{const x=/^am/.test(k)?'am':/^cb/.test(k)?'card':/^np/.test(k)?'vpn':k;return ART.LOGOS[x]?x:''};
/* toutes les têtes que ton personnage sait faire : 8 au début, puis celles des influenceurs dépassés */
const mesTetes=()=>[...ART.EMO.slice(0,8).map((_,i)=>i),...S.ex],teteN=t=>typeof t==='number'?ART.EMO[t].n:ART.SIGNE[t].n+' (comme '+ART.PERSOS[t==='rigolo'?'pif':t].n+')';
const peS=()=>ART.dessin(av(),{bouche:expr(R.peT??6),vb:'-80 -120 760 1040'});
const peB=()=>{const p=(k,i,st,on,n)=>`<button data-a="pe:${k}-${i}" class="${on?'on':''}" aria-pressed="${on}" aria-label="${n} ${i+1}"><i style="background:${st}"></i></button>`,a=av();
 return`<div>${ART.PEAU.map((x,i)=>p('peau',i,x,a.peau===i,'Peau')).join('')}</div><div>${ART.COUL.map((x,i)=>p('coul',i,`linear-gradient(135deg,${x[1]} 0 50%,${x[0]} 50%)`,a.coul===i,'Couleurs')).join('')}</div>`};
const peG=()=>{const a=av(),v=(k,x,on,o,vb)=>`<button data-a="pe:${k}-${x}" class="${on?'on':''}" aria-pressed="${!!on}" aria-label="${PEN[x]}">${ART.dessin({...a,boucles:0,lunettes:0,soleil:0,...o},{vb,fond:0,bouche:6,at:'preserveAspectRatio="xMidYMid slice"'})}</button>`;
 return PEK.cheveux.map(x=>v('cheveux',x,a.cheveux===x,{cheveux:x},'-34 -104 668 470')).join('')+PEK.habit.map(x=>v('habit',x,a.habit===x,{habit:x,tenue:undefined},'-20 300 640 610')).join('')+PEA.map(x=>v(x,x,a[x],{[x]:1},x==='soleil'?'-34 -124 668 470':'-34 -90 668 470')).join('')+(S.name&&!R.pe1?Object.keys(HABX):[]).map(x=>{const o={habit:x,tenue:x==='marque'&&S.sw?swT():undefined},lib=S.hab.includes(x);return lib?v('habit',x,a.habit===x,o,'-20 262 640 440'):`<button class="verr" data-a="peX:${x}" aria-label="${PEN[x]}, à débloquer : ${HABX[x][1]}">${ART.dessin({...a,boucles:0,lunettes:0,soleil:0,...o},{vb:'-20 262 640 440',fond:0,bouche:6,at:'preserveAspectRatio="xMidYMid slice"'})}<span>${HABX[x][1]}</span></button>`}).join('')};
V.perso={bar:'#17181b',h(){if(!S.av)S.av={...AV0};const f=ART.COUL[S.av.coul][0];phone.style.setProperty('--b',f);
 return`<section class="screen perso" style="--f:${f};--b:${f}"><h2>${S.name&&!R.pe1?'Ton personnage':'Voici toi'}</h2><button class="pes" id="pes" data-a="peT" aria-label="Voir une autre tête">${peS()}</button><p class="pet" id="pet">${R.peT==null?'Touche ton personnage : il change de tête':teteN(R.peT)}</p><div class="pec" id="pec">${peB()}</div><div class="peg" id="peg">${peG()}</div><div class="pef"><button class="btn big" style="--a:#fff;--ai:#17181b" data-a="peH">Au hasard</button><button class="btn big" style="--a:#17181b" data-a="peO">C’est moi</button></div></section>`}};
/* on ne redessine que ce qui change, sans relancer l'écran */
function peMaj(){const f=ART.COUL[S.av.coul][0],e=view.querySelector('.perso');if(!e)return;e.style.setProperty('--f',f);e.style.setProperty('--b',f);$('pes').innerHTML=peS();$('pec').innerHTML=peB();$('peg').innerHTML=peG();pePop();fondBas();save()}
function pePop(){const s=$('pes');s.classList.remove('pop');void s.offsetWidth;s.classList.add('pop')}
Object.assign(A,{
 peX(k){no('« '+PEN[k]+' » : '+({marque:'signe ton premier sponso',gris:'fais ta première pause'}[k]||'atteins '+HABX[k][1])+'.')},
 pe(q){const[k,x]=q.split("-");S.av=avOk({...av(),[k]:k==='peau'||k==='coul'?+x:PEA.includes(k)?(av()[k]?0:1):x});beep(520,.05);peMaj()},
 peT(){const l=mesTetes();R.peT=l[(l.indexOf(R.peT??6)+1)%l.length];$('pes').innerHTML=peS();txt($('pet'),teteN(R.peT));pePop();beep(600,.05)},
 peH(){const p=()=>Math.random()<.4?1:0,o=JSON.stringify(av());do S.av={cheveux:pick(PEK.cheveux),habit:pick([...PEK.habit,...S.hab]),coul:Math.random()*4|0,peau:Math.random()*4|0,lunettes:p(),boucles:p(),soleil:p()};while(JSON.stringify(S.av)===o);beep(700,.06);peMaj()},
 peO(){S.av=avOk(av());R.peT=null;chime();save();show(S.name?R.peR||'home':'setup',1);R.peR=null;R.pe1=0},
 monPerso(){R.peR='se';R.peT=null;show('perso',1)}});
/* ---------- dépasser quelqu'un, c'est apprendre sa tête ---------- */
function exTick(){const F=fans(),l=[];const ok=(k,c)=>{if(ART.SIGNE[k]&&!S.ex.includes(k)&&c){S.ex.push(k);l.push(k)}};
 CRK.forEach((k,i)=>{const c=F>CR[i].f&&!(i===13&&S.enz.st<6);ok(k,c);if(k==='pif')ok('rigolo',c)});ok('enzo',S.enz.st>=6);ok('maman',S.plq>0);if(!l.length)return;
 const k=l.at(-1),n=l.filter(x=>x!=='rigolo').length;if(n>1)notify(k,n+' nouvelles têtes','Tu fais maintenant les mêmes que ceux que tu as dépassés.','va');
 else if(k==='maman')notify(k,'Maman est trop fière','Ton visage aussi : tu as une nouvelle tête.','va');else if(k==='enzo')notify(k,'Enzo t’a appris une bêtise','Ton visage a une nouvelle tête.','va');
 else notify(k,'Tu as dépassé '+ART.PERSOS[k==='rigolo'?'pif':k].n,'Tu sais maintenant faire la même tête.','va')}
