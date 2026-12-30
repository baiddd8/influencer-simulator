/* ========== LE MODE BÊTA : pour tester sans tout rejouer ==========
   Réglages, 5 appuis sur « version », puis le mot de passe. Il travaille sur une copie de la partie (influsim-beta).
   Pour l'enlever du jeu : supprimer ce fichier, sa ligne dans index.html, et l'appel à betaInit() dans boucle.js. */
const BTM=3716720028,btH=x=>[...x.trim().toLowerCase()].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);
function betaInit(){try{if(localStorage.getItem('influsim-beta-on')!=='1')return;R.beta=1;decal=+localStorage.getItem('influsim-beta-d')||0}catch{}}
/* un badge toujours visible : on sait qu'on n'est pas dans sa vraie partie */
function betaBadge(){let e=$('btb');if(!R.beta)return;if(!e?.isConnected){e=document.createElement('button');e.id='btb';e.dataset.a='open:be';phone.append(e)}e.textContent='BÊTA'+(R.vit>1?' ×'+R.vit:'')}
const BTV=[1,5,20,60];
/* ---------- l'atelier : une image au hasard, son texte, et le moment où elle sort ---------- */
const ATL={
 en(){const[k,v]=pick(lieuxListe()),f=ficheLieu(k,v);return{ap:'Envy',n:f.n+' · vue '+f.variante,img:f.image(),x:f.texte,q:f.moment,p:f.possible?'Possible dans ta partie en ce moment':'Pas possible en ce moment',c:f.code,cat:f.cat}},
 sa(){const s=pick(Object.keys(MOOD)),x=pick(CON[s]).replace('{c}','un créateur'),d=Math.random()<.3?pick(CR.map((_,i)=>i)):undefined;return{ap:'SkipAd',n:'Vidéo « '+STY[s]+' »'+(d!=null?' avec '+CR[d].n:''),img:room(S.home,{mood:MOOD[s],graine:x+Math.random(),vb:WIDE,duo:d}),x,q:'Dans tes idées de vidéo. Le décor est ton logement au moment du montage : '+HOME[S.home][0]+'.',p:'Possible dès que SkipAd est ouvert (1 000 abonnés)',c:s}},
 ev(){const k=pick(Object.keys(SETS)),t=ECH[k]?.vid?.map(v=>v[1])||MTIT[k]||[],n=QST[k]?.n||PJ.find(P=>P.k===k)?.n||MNAME[k]||k;return{ap:'Événement',n,img:setRoom(k,{mood:pick(['smile','shock','duck']),graine:k+Math.random(),vb:WIDE}),x:t.length?pick(t):'(pas de vidéo liée)',q:'Pendant ou juste après : '+n+'.',p:S.qd[k]||S.biz[k]?'Déjà vécu dans ta partie':'Pas encore vécu dans ta partie',c:k}}};
const atCarte=()=>{const a=R.at;return a?`<article class="atc"><div class="ati">${a.img}</div><small>${a.ap} · ${esc(a.n)}</small><b>${a.x}</b><p><i>Quand ?</i> ${a.q}</p><p><i>Maintenant ?</i> ${a.p}</p><p class="note">${esc(a.c)}${a.cat?' · '+a.cat.join(', '):''}</p></article>`:''};
/* ---------- les variables, partie par partie ---------- */
const btVal=v=>v==null?'—':Array.isArray(v)?v.join(', ')||'personne':typeof v==='number'&&v>9999?fmt(v):esc(String(v));
const btVars=()=>{const p=partie(),L=[];for(let i=1;i<=Math.max(p,2);i++)L.push(i);return`<div class="btt"><table><tr><th>Variable</th>${L.map(i=>`<th>R${i}${i===p?' (ici)':''}</th>`).join('')}</tr>${Object.keys(VAR).map(k=>`<tr><td><b>${k}</b><small>${VAR[k][0]}</small></td>${L.map(i=>`<td>${btVal(i===p?etat(k):S.tours[i]?.v?.[k])}</td>`).join('')}</tr>`).join('')}</table></div><p class="note">Tes réponses notées : ${L.map(i=>'R'+i+' = '+Object.keys(S.tours[i]?.c||{}).length).join(' · ')}</p>`};
const btMsg=()=>Object.keys(STORY).filter(k=>MK[k]).map(k=>[k,(GRP[k]?.n||MK[k].n)+' : '+plain(nmx(MK[k].x[0]||'')).slice(0,46)]).sort((a,b)=>a[1].localeCompare(b[1]));
V.be={bar:'#fff',s:'--b:#f2f0ff;--i:#1d1838;--a:#5b3fd6;--ai:#fff',h:()=>`<section class="screen">${head('se','Mode bêta')}<div class="list bt"><p class="note">Copie de ta partie. La vraie n’est pas touchée.</p>
 <h3>Vitesse du temps</h3><div class="btr">${BTV.map(v=>`<button class="btn ${(R.vit||1)===v?'':'sec'}" data-a="btvit:${v}">×${v}</button>`).join('')}</div>
 <h3>Aller à la partie</h3><div class="btr">${[1,2,3,4].map(n=>`<button class="btn ${partie()===n?'':'sec'}" data-a="btpart:${n}" aria-disabled="${n<partie()}">${n}</button>`).join('')}</div>
 <h3>Abonnés et argent</h3><div class="btr">${[1e4,1e6,1e7,1e8].map(n=>`<button class="btn sec" data-a="btab:${n}">${fmt(n)}</button>`).join('')}</div><div class="btr"><button class="btn sec" data-a="btarg">+ 1 h d’argent</button><button class="btn sec" data-a="btcd">Tout recharger</button></div>
 <h3>Déclencher</h3><div class="btr"><button class="btn sec" data-a="btdra">Un drama</button><button class="btn sec" data-a="btmsgr">Un message</button></div><select id="btm" aria-label="Choisir un message"><option value="">Choisir un message…</option>${btMsg().map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</select>
 <h3>Une image au hasard</h3><div class="btr">${[['en','Envy'],['sa','SkipAd'],['ev','Événement']].map(([k,n])=>`<button class="btn" data-a="btat:${k}">${n}</button>`).join('')}</div>${atCarte()}
 <h3>Les variables</h3>${btVars()}
 <button class="btn big" style="--a:#c4242f" data-a="btoff">Quitter le mode bêta</button></div></section>`};
const btRe=()=>{const y=view.querySelector('.list')?.scrollTop||0;show('be',1);const l=view.querySelector('.list');if(l)l.scrollTop=y;betaBadge()};
Object.assign(A,{
 ver(){if(R.beta)return show('be');const n=now();R.vrL=(R.vrL||[]).filter(x=>n-x<3e3).concat(n);if(R.vrL.length<5)return;R.vrL=[];sheet('<h2>Mot de passe</h2><input id="btp" type="password" autocomplete="off" aria-label="Mot de passe"><p id="btq" class="note" role="status"></p><button class="btn big" data-a="bton">Ouvrir le mode bêta</button><button class="btn big" style="--a:#e3e5e9;--ai:#17181b" data-a="shut">Annuler</button>');$('btp')?.focus()},
 bton(){if(btH($('btp').value)!==BTM){$('btq').textContent='Ce n’est pas ça.';return beep(200,.2)}save();try{localStorage.setItem('influsim-beta-on','1');localStorage.setItem('influsim-beta-d','0')}catch{}R.beta=1;closeS();save();show('be',1);betaBadge()},
 btoff(){try{localStorage.removeItem('influsim-beta-on');localStorage.removeItem('influsim-beta');localStorage.removeItem('influsim-beta-d')}catch{}R.beta=0;S={...DEF(),name:''};location.reload()},
 btvit(v){if(!R.beta)return;R.vit=+v;R.vitR=Date.now();btRe()},
 btpart(n){if(!R.beta||n<=partie())return;S.gd=0;while(partie()<n){S.f.gf=Math.max(S.f.gf,2e6);S.peak=Math.max(S.peak,2e6);S.crisis=null;const p=partie();A.leave2();if(partie()===p)break}btRe()},
 btab(n){if(!R.beta)return;S.gd=0;for(const p of PK)S.f[p]=n*{gf:.45,sa:.35,en:.12,ba:.08}[p];S.peak=Math.max(S.peak,+n);btRe()},
 btarg(){if(!R.beta)return;S.cash+=Math.max(1e4,cashR()*3600);btRe()},
 btcd(){if(!R.beta)return;S.liveCd=S.cardCd=S.glCd=S.pbC=S.pbG=0;S.film=FILM();S.ccd={};S.qw=0;S.stL=0;chime();btRe()},
 btdra(){if(!R.beta)return;S.crisis=null;drStart('moi',{w:'testé un drama. Volontairement. En mode bêta',h:40,mx:40})},
 btmsgr(){if(!R.beta)return;storyGo(pick(btMsg())[0])},
 btat(k){R.at=ATL[k]();btRe();view.querySelector('.atc')?.scrollIntoView({block:'center'})}});
phone.addEventListener('change',e=>{if(e.target.id==='btm'&&e.target.value){storyGo(e.target.value);e.target.value='';beep(700,.06)}});
