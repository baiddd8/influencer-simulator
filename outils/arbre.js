// Fabrique l'arbre des choix, partie par partie, à partir du vrai jeu.
// Utilisation, depuis le dossier du jeu : node outils/arbre.js  →  rapport/arbre.html
const fs = require('fs'), path = require('path');
const { chargerJeu } = require('../tests/charger');
const jeu = chargerJeu();
const L = JSON.parse(jeu(`(()=>{hideN=show=notify=sheet=()=>{};S.name='toi';
const net=x=>plain(nmx(x||'')).replace(/\\{[^}]*\\}/g,'…').trim(),PAL=[60,300,1e3,2500,5e3,1e4,3e4,6e4,1e5,3e5,1e6,3e6,1e7,3e7,1e8,1e9],K=Object.keys(STORY).filter(k=>MK[k]),tous=Object.fromEntries(Object.keys(MK).map(k=>[k,1]));
const Q={},vus=(n,peak,k,v)=>{S=DEF();S.name='toi';S.comN=n-1;S.com=2*(n-1);S.peak=peak;for(const p of PK){S.f[p]=peak/4;S.mon[p]=1}S.play=9e4;S.cash=1e9;S.karma=v.karma||60;S.home=3;S.cans=5;S.vno=3;S.news=1;S.taps=500;S.cat=v.chat?1:0;S.enz.st=n>1?6:v.enz;S.cf[13]=peak*.9;
 S.staff=Object.fromEntries(STAFF.map(s=>[s[0],s[0]==='cousin'&&n>1||s[0]==='photo'&&(n>2||v.vire||v.sansC)?0:2]));S.dirt=[{w:'a',t:0},{w:'b',t:0}];S.tail=[1,2,3].map(()=>({f:1,c:1,e:now()+1e6}));S.pr={...v.pr};S.pj.i=v.pj;S.pj.s=v.pjs??-1;if(v.code)S.code={l:2,p:0};S.am=Object.fromEntries(CR.map((_,i)=>[i,2]));
 for(const q of K)if(q!==k)S.lt[q]=1;S.tours={};for(let i=1;i<n;i++)S.tours[i]={c:{...tous,renvoi_photo:v.vire?'sec':undefined,km1:v.vire?1:0,km2:1,lu3:0},v:{enzoFin:v.fin,mamieFete:1,equipe:5}};for(let i=1;i<n;i++){const c=S.tours[i].c;for(const q in c)if(c[q]===undefined)delete c[q];if(!Q[k]?.[i-1])delete c[k]}
 if(v.qd)for(const q in QST)S.qd[q]=1;S.rec={pj:{i:4},enz:{st:6}};S.goal=99};
const V=[{},{vire:1,fin:1},{fin:2,sansC:1,pj:1,pjs:2},{pr:{ft:1,fb:1,pa:3},pj:2,fin:0,code:1},{pj:4,qd:1,chat:1,pr:{fl:1}},{enz:3,pj:3,karma:20,chat:1}].map(v=>({pj:0,enz:0,fin:0,...v}));
const quand=(k,n)=>{for(const p of PAL)for(const v of V){vus(n,p,k,v);try{if(STORY[k][1]())return p}catch{}}return null};
const eff=o=>{const r=[],a=(t,c)=>r.push([t,c]);if(o[2])a((o[2]>0?'+':'−')+Math.abs(o[2])+' karma',o[2]>0);if(o[1]>0)a('+ argent',1);if(o[1]<0)a('− argent',0);if(o[3]>0)a('+ abonnés',1);if(o[3]<0)a('− abonnés',0);if(o[5])a('casserole',0);for(const x of o[6]||''){if(x==='f')a('+ amitié',1);if(x==='e')a('− amitié',0)}return r};
const fiche=k=>{const m=MK[k],w=m.w,O=m.o.map((g,i)=>{const o=g[0],s=SAY[k]?.[i*2],d=DEEP[k]?.[i*2]||DEEP[k]?.[i];return{t:net(o[0]),m:net(s?.[0]),r:net(s?.[1]),e:eff(o),x:net(o[4]),s:d?.o?d.o.map(q=>net(q[0])):null}});return{k,n:GRP[k]?.n||m.n,cr:m.cr!=null?1:0,g:GRP[k]?1:0,x:net(m.x[0]).slice(0,260),w:w?1:0,o:w?[]:O}};
const out=[];for(const k of K){vus(1,1e6,k,V[0]);const f=fiche(k);Q[k]=[];for(const n of[1,2,3,4])Q[k].push(quand(k,n));f.q=Q[k];out.push(f)}
const pj=PJ.map(P=>({n:P.n,at:P.at,st:P.st.filter(s=>s.o).map(s=>({t:net(typeof s.t==='function'?'':s.t)||'La fin approche. Tu l’annonces comment ?',o:s.o.map(o=>[net(o[0]),(o[1].q>0?'+ qualité':o[1].q<0?'− qualité':''),net(o[2])])}))}));
const pers=Object.keys(VAR).map(k=>[k,VAR[k][0]]);
return JSON.stringify({out,pj,pers})})()`));

// Ce qu'un choix change plus tard : [message, réponse] → la variable, et ce qu'elle déclenche.
const SUITE = {
  km1: { 0: 'camilleAmie = 1 → partie 3 : elle t’invite à son vernissage', 2: 'camille = renvoyée → partie 2 : elle travaille pour Baby Piscine · partie 3 : le tableau « Mon ex, flou »' },
  km2: { 0: 'camilleAmie = 1 → partie 3 : elle t’invite à son vernissage' },
  lu3: { 2: 'lu3 = 2 → partie 2 : elle a remboursé ta formation, et te le dit' },
  bg4: { 0: 'bg4 noté → partie 2 : elle t’écrit depuis la mer', 1: 'bg4 noté → partie 2 : elle t’écrit depuis la mer', 2: 'bg4 noté → partie 2 : elle t’écrit depuis la mer' },
  rtO: { 0: 'pr.vd = 1 → l’IA dérive deux fois moins souvent' },
  rtG: { 0: 'Lance le tournage avec Enzo : +12 % d’abonnés' },
  rtI: { 0: 'pr.ic = 1 → la première crise du restaurant arrive plus tard' },
  mmA: { 0: 'Lance la fête → mamieFete = 1 → partie 2 : Mamie a sa chaîne', 1: 'Lance la fête → mamieFete = 1 → partie 2 : Mamie a sa chaîne', 2: 'Lance la fête → mamieFete = 1 → partie 2 : Mamie a sa chaîne' },
  chA: { 0: 'Lance la quête → si tu trouves le coupable : chat = adopté, pour toutes les parties', 1: 'Lance la quête → si tu trouves le coupable : chat = adopté, pour toutes les parties' },
  ftD: { 0: 'Frérot te pardonne → la suite de son histoire s’ouvre', 1: 'Frérot refuse les collabs un moment', 2: 'Frérot refuse les collabs un moment' },
};
const PARC = [
  ['enzo', 'Dans l’équipe, ou parti fonder Banane Studio', 'Banane Studio, toujours. Il t’écrit selon votre fin', 'Grosse tête : trois mots par message', 'Lolo est ministre des Fruits'],
  ['camille', 'Dans l’équipe. Tu t’excuses, tu la gardes ou tu la renvoies', 'Amie : elle expose et peut revenir. Renvoyée : chez Baby Piscine', 'Célèbre. Vernissage, ou « Mon ex, flou »', 'Elle se marie, tu fais les photos'],
  ['mamie', '82 ans, et sa fête', '83 ans, et sa chaîne si tu as fait la fête', '84 ans', '85 ans'],
  ['maman', 'Elle s’inquiète', 'Elle a lavé le pull', 'Elle s’habitue', 'Elle a sa chaîne et te concurrence'],
  ['chat', 'À adopter', 'Gardé', 'Gardé', 'Gardé'],
  ['amis', 'Tu te fais des amis', 'Gardés', 'Gardés', 'Gardés'],
  ['matériel du studio', 'Tu l’achètes', 'Gardé, personne ne réclame avant que l’équipe soit revenue', 'Pareil', 'Pareil'],
  ['karma', '50 au départ', 'Repart à 50', 'Repart à 50', 'Repart à 50'],
  ['bonus permanent', '0 %', '+20 %', '+40 %', '+60 %'],
  ['miniaturiste', 'Une personne', 'Une personne', 'Une personne', 'Une IA, qui dérive parfois'],
];
const e = x => String(x ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const nb = n => n >= 1e9 ? n / 1e9 + ' Md' : n >= 1e6 ? n / 1e6 + ' M' : n >= 1e3 ? String(n / 1e3).replace('.', ',') + ' k' : n;
const noeud = (f, n) => `<article class="no"><header><em>${f.rare ? 'cas rare, selon ton équipe et tes amis' : `dès ${nb(f.q[n - 1])} abonnés`}</em><code>${f.k}</code></header><p class="ms">« ${e(f.x)} »</p>${f.w ? '<p class="li">Tu lis seulement.</p>' : `<ul>${f.o.map((o, i) => `<li><b>${e(o.t)}</b>${o.s ? `<span class="di">la discussion continue : ${o.s.map(e).join(' / ')}</span>` : ''}<span class="ef">${o.e.map(([t, c]) => `<i class="${c ? 'p' : 'm'}">${t}</i>`).join('') || (o.s ? '' : '<i>rien de visible</i>')}</span>${o.x ? `<small>${e(o.x)}</small>` : ''}${SUITE[f.k]?.[i] ? `<strong>${e(SUITE[f.k][i])}</strong>` : ''}</li>`).join('')}</ul>`}</article>`;
for (const f of L.out) if (f.q.every(x => x == null)) { f.q[0] = Infinity; f.rare = 1; }
const TITRE = { 1: 'Tout commence', 2: 'Enzo est parti', 3: 'Enzo a la grosse tête', 4: 'Maman est une star' };
const partie = n => {
  const neuf = f => f.q[n - 1] != null && (n === 1 || f.q[0] == null), l = L.out.filter(neuf), P = {};
  for (const f of l) (P[f.n] ??= []).push(f);
  const g = Object.entries(P).map(([nom, x]) => [nom, x.sort((a, b) => a.q[n - 1] - b.q[n - 1])]).sort((a, b) => a[1][0].q[n - 1] - b[1][0].q[n - 1]);
  const rev = n > 1 ? L.out.filter(f => f.q[0] != null && f.q[n - 1] != null).map(f => f.n) : [], fini = n > 1 ? L.out.filter(f => f.q[0] != null && f.q[n - 1] == null).map(f => f.n) : [];
  const cpt = a => Object.entries(a.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {})).map(([k, v]) => e(k) + (v > 1 ? ' ×' + v : '')).join(', ');
  return `<section id="r${n}" class="pa" ${n > 1 ? 'hidden' : ''}><h2>Partie ${n}${n === 4 ? ' et suivantes' : ''} : ${TITRE[n]}</h2><p class="in">${n === 1 ? `${l.length} conversations, dans l’ordre où elles peuvent arriver.` : `${l.length} conversations n’existaient pas dans la première partie.`}</p>${g.map(([nom, x], i) => `<details ${n > 1 || i < 2 ? 'open' : ''}><summary><b>${e(nom)}</b><span>${x.length} message${x.length > 1 ? 's' : ''}</span></summary><div class="br">${x.map(f => noeud(f, n)).join('')}</div></details>`).join('')}${n === 1 ? `<h3>Les quatre projets de Bankrupt</h3>${L.pj.map(p => `<details><summary><b>${e(p.n)}</b><span>dès ${nb(p.at)} abonnés</span></summary><div class="br">${p.st.map(s => `<article class="no"><p class="ms">${e(s.t)}</p><ul>${s.o.map(o => `<li><b>${e(o[0])}</b><span class="ef">${o[1] ? `<i class="${o[1][0] === '+' ? 'p' : 'm'}">${o[1]}</i>` : ''}</span><small>${e(o[2])}</small></li>`).join('')}</ul></article>`).join('')}</div></details>`).join('')}` : `<h3>Ce qui revient</h3><p class="in">${cpt(rev) || 'Rien.'}</p><h3>Ce qui ne revient pas, parce que tu l’as déjà vécu</h3><p class="in">${cpt(fini) || 'Rien.'}</p>`}</section>`;
};
const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Influencer Simulator, l’arbre des choix</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700;800&family=Rubik:wght@700;900&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#16131f);--ink:light-dark(#1b1726,#f3efff);--so:light-dark(#5d5670,#b9b0d0);--bo:light-dark(#f4f1fb,#221d30);--li:light-dark(#cfc6e6,#473d61);--ac:light-dark(#5b3fd6,#b7a5ff);--ok:light-dark(#0c5c34,#8ff0b5);--okb:light-dark(#d3f3df,#173b28);--no:light-dark(#96141d,#ffb0ab);--nob:light-dark(#ffdcdc,#4a1b1d)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Figtree,system-ui,sans-serif;overflow-wrap:anywhere}
.w{max-width:1000px;margin:auto;padding:0 18px 60px}h1,h2,h3{font-family:Rubik,sans-serif;font-weight:900;line-height:1.05;letter-spacing:-.02em;text-wrap:balance}h1{font-size:clamp(34px,7vw,60px);margin:36px 0 10px}h2{font-size:clamp(25px,4.5vw,36px);margin:34px 0 6px}h3{font-size:21px;margin:30px 0 8px}
.in{color:var(--so);max-width:65ch;margin:0 0 14px}
.tb{overflow-x:auto;border:1px solid var(--li);border-radius:18px;margin-top:20px}table{border-collapse:collapse;width:100%;min-width:760px;font-size:15px}th,td{text-align:left;vertical-align:top;padding:11px 13px;border-bottom:1px solid var(--li)}tr:last-child td{border:0}th{background:var(--bo)}td:first-child{font-weight:800;min-width:130px}
nav{position:sticky;top:0;z-index:2;background:var(--bg);padding:12px 0;margin-top:30px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}nav button{min-height:48px;border:0;border-radius:14px;background:var(--bo);color:var(--ink);font:800 16px Figtree,sans-serif;cursor:pointer}nav [aria-pressed=true]{background:#5b3fd6;color:#fff}button:focus-visible,summary:focus-visible{outline:3px solid var(--ac);outline-offset:2px}
details{border-left:4px solid var(--ac);margin:12px 0;padding-left:14px}summary{cursor:pointer;display:flex;justify-content:space-between;gap:12px;min-height:44px;align-items:center;font-size:18px}summary span{color:var(--so);font-size:15px;white-space:nowrap}
.br{display:grid;gap:12px;padding:6px 0 14px}.no{background:var(--bo);border-radius:18px;padding:14px 16px}.no header{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--so)}.no em{font-style:normal;font-weight:700}.ms{margin:4px 0 10px;max-width:70ch}
ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}li{background:var(--bg);border-radius:14px;padding:11px 12px;display:grid;gap:5px;align-content:start}li small{color:var(--so);font-size:14px;line-height:1.4}.di{font-size:14px;color:var(--so)}li strong{font-size:14px;line-height:1.35;color:var(--ac);border-top:1px solid var(--li);padding-top:6px}
.ef{display:flex;flex-wrap:wrap;gap:5px}i{font-style:normal;font-weight:700;font-size:13px;border-radius:8px;padding:2px 8px;background:var(--bo)}i.p{background:var(--okb);color:var(--ok)}i.m{background:var(--nob);color:var(--no)}.li{color:var(--so);margin:0}
@media(max-width:760px){ul{grid-template-columns:1fr}}
</style></head><body><main class="w"><h1>L’arbre des choix</h1><p class="in">Fabriqué à partir du code du jeu : chaque conversation, ses réponses, ce qu’elles rapportent. En violet, ce qu’un choix change plus tard.</p>
<h2>Ce qui te suit d’une partie à l’autre</h2><div class="tb"><table><tr><th>Variable</th>${[1, 2, 3, 4].map(n => `<th>Partie ${n}</th>`).join('')}</tr>${PARC.map(r => `<tr>${r.map(x => `<td>${e(x)}</td>`).join('')}</tr>`).join('')}</table></div>
<nav aria-label="Choisir une partie">${[1, 2, 3, 4].map(n => `<button data-r="${n}" aria-pressed="${n === 1}">Partie ${n}</button>`).join('')}</nav>${[1, 2, 3, 4].map(partie).join('')}</main>
<script>document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('nav button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.pa').forEach(s=>s.hidden=s.id!=='r'+b.dataset.r);document.querySelector('nav').scrollIntoView()})</script></body></html>`;
fs.mkdirSync(path.join(__dirname, '../rapport'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '../rapport/arbre.html'), html);
console.log([1, 2, 3, 4].map(n => L.out.filter(f => f.q[n - 1] != null).length), 'jamais :', L.out.filter(f => f.q.every(x => x == null)).map(f => f.k).join(' '));
console.log('neufs', [2, 3, 4].map(n => L.out.filter(f => f.q[n - 1] != null && f.q[0] == null).map(f => f.k).join(' ')));
