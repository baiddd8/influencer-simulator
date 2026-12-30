// Joue des parties entières toutes seules, puis écrit un rapport dans rapport/.
// Utilisation : node outils/simulation.js [nombre de parties par profil, 7 par défaut]
// Le hasard et l'horloge sont fixés : deux lancements sur le même jeu donnent le même rapport.
const fs = require('fs'), path = require('path');
const { chargerJeu, html } = require('../tests/charger');
const PALIERS = [1e3, 1e4, 1e5, 1e6, 1e7, 1e8], NOMS = ['1 000', '10 000', '100 000', '1 million', '10 millions', '100 millions'];
const PARTIES = +process.argv[2] || 7, MAX = 30 * 3600, PAS = 5;

// clics par passage, vidéos à soi, part des dons ramassés, secondes entre deux lives, prix obtenu en négociant, embauche jusqu'à
const PROFILS = [
  { nom: 'Joue bien', x: 'Clique, tourne ses vidéos, fait des photos, des lives et de bons contrats', clics: 6, videos: 6, photos: 1, dons: .6, live: 280, prix: 1 },
  { nom: 'Joue moyennement', x: 'Moitié moins de clics, une vidéo à la fois, rate la moitié des dons', clics: 3, videos: 1, photos: 1, dons: .3, live: 420, prix: .8 },
  { nom: 'Gère le minimum', x: 'Laisse le jeu ouvert, achète, et passe trois minutes sur dix', clics: 0, videos: 0, photos: 0, dons: .1, live: 600, prix: .65, loin: 1 },
  { nom: 'Joue mal', x: 'Clique, mais n’embauche plus personne après 5 000 abonnés', clics: 6, videos: 2, photos: 1, dons: .6, live: 280, prix: 1, stop: 5e3 },
];

const PREP = `S=DEF();S.name='t';S.av={...AV0};S.trend={p:'gf',e:0};S.lastPost=now();sheet=()=>{};notify=()=>{};show=()=>{};`;
const ACHAT = `(()=>{const h=S.home<5&&S.peak>=2000?HOME[S.home+1][2]:0;if(h&&S.cash>=h){S.cash-=h;S.home++;return 1}
 const c=conseil();if(h&&staffN()>=HOME[S.home][3]*.8&&Math.random()<.7)return 0;
 if(c&&c.k&&c.c<=S.cash){S.cash-=c.c;if(c.h)S.staff[c.k]=(S.staff[c.k]||0)+1;else S.trn={k:c.k,r:trTime(c.k),t:1};return 1}
 const g=Object.keys(GEAR).filter(k=>S.gear[k]<5&&k!=='kit'&&(k==='phone'||open_(GEAR[k].p))).map(k=>[GEAR[k].c[S.gear[k]],k]).sort((a,b)=>a[0]-b[0])[0];
 if(g&&g[0]<=S.cash*.5){S.cash-=g[0];S.gear[g[1]]++;return 1}return 0})()`;

function partie(p, graine) {
  const h = { t: 1.8e12, graine }, j = chargerJeu(null, h), temps = [], RANG = [1, 1, 1.25, 1.5, 1.9, 1.9];
  j(PREP);
  let pub = 0, photo = 0;
  for (let t = 0, i = 0; t < MAX && i < PALIERS.length; t += PAS) {
    h.t = 1.8e12 + t * 1e3;
    const la = !p.loin || t % 600 < 180;
    j(`{R.toi=${la ? 'now()' : 0};${p.loin ? '' : 'S.lastPost=now();'}for(const p of PK)if(open_(p)&&!mon(p)&&S.f[p]>=MON[p])S.mon[p]=1;
      step(${PAS});mtTick(${PAS});auHeat(${PAS},now());S.buffs=S.buffs.filter(b=>b.e>now());if(S.trn){S.trn.r-=${PAS};if(S.trn.r<=0){S.tr[S.trn.k]=(S.tr[S.trn.k]||0)+1;S.trn=null}}
      const c=${p.clics}||(S.peak<150||!S.staff.stage?3:0);if(c){gain('gf',tapV()*c);earn(tapC()*c)}
      if(open_('sa')&&S.mt.filter(p=>!p.au).length<(${p.videos}?Math.min(${p.videos},mtMain()):S.staff.monteur?0:1)){ideas(cur());const x=pick(cur().id);mtAdd({i:1,t:x.t,s:x.s})}
      if(${p.photos}&&${t % 40}===0&&open_('en')&&S.film){S.film--;gain('en',picGain(1.8))}
      if(open_('ba')&&${t % p.live}===0)earn(livePool()*${p.dons}+rel('modo'));
      while(GOALS[S.goal]&&S.goal<30&&(GOALS[S.goal][1]()>=1||/Réponds|Tourne|vidéo|photos|live|livre|Donne|image|Irrép|restaurant/.test(GOALS[S.goal][0]))){earn(GOALS[S.goal][2]);S.goal++}
      S.plq=PLQ.filter(p=>S.peak>=p[0]).length;S.collab=null;S.msgs=[]}`);
    const rang = j('tier()');
    if (j('S.peak') > 150) {
      pub += PAS;
      if (pub >= 150 - rang * 15) { pub = 0; j(`earn(fee(50,'sav')*${.57 * (.18 + rang * .09) * [0, .5, .57, .62, .6, .67][rang] * RANG[rang] * p.prix})`); }
      if (rang >= 2 && (photo += PAS) >= 390) { photo = 0; j(`earn(fee(${[0, 42, 42, 55, 70, 70][rang]},'sav')*${RANG[rang] * p.prix})`); }
    }
    if (!(p.stop && j('fans()') > p.stop)) for (let k = 0; k < 6 && j(ACHAT); k++);
    while (i < PALIERS.length && j('fans()') >= PALIERS[i]) { temps[i] = t; i++; }
  }
  return temps;
}

const med = l => [...l].sort((a, b) => a - b)[l.length >> 1];
const duree = s => s == null || s === Infinity ? 'pas en 30 h' : s < 3600 ? Math.round(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + String(Math.round(s % 3600 / 60) % 60).padStart(2, '0');
const res = PROFILS.map(p => {
  const l = Array.from({ length: PARTIES }, (_, i) => partie(p, 1000 + i));
  return { ...p, t: PALIERS.map((_, i) => { const x = l.map(q => q[i] ?? Infinity); return { med: med(x), min: Math.min(...x), max: Math.max(...x) }; }) };
});
// une nuit de 8 h, jeu fermé
const nuits = [[1e3, 0, 'stage:2'], [15e3, 1, 'stage:5,monteur:1,photo:1'], [1e5, 2, 'stage:15,monteur:3,photo:1,mini:3,modo:1'], [1e6, 3, 'stage:20,monteur:5,mini:8,modo:4,photo:1']].map(([n, home, st]) => {
  const j = chargerJeu(null, { t: 1.8e12, graine: 1 });
  return [n, ...j(`S=DEF();{const l=PK.filter(p=>${n}>=P[p].u);for(const p of l){S.f[p]=${n}/l.length;S.mon[p]=1}}S.peak=${n};S.home=${home};S.staff={${st}};var o=away(8*3600);[fmt(o.f),eur(o.c)]`)];
});

// le restaurant : 4 000 joueurs différents. Chacun choisit plus ou moins bien au départ, puis met plus ou moins d'argent de côté.
const resto = (() => {
  const j = chargerJeu(null, { t: 1.8e12, graine: 7 });
  return j(`(()=>{S=DEF();S.name='t';sheet=()=>{};notify=()=>{};show=()=>{};save=()=>{};evt=()=>{};feed=()=>{};S.peak=1e6;S.f.gf=1e6;S.mon.gf=1;S.pj.i=2;
    const X=PJ[1].st.filter(x=>x.o).slice(0,3).map(x=>x.o.map(o=>o[1].q||0)),N=4000,R_=cashR(),o={ouvre:0,sauve:0,n:N,duree:[]};R.toi=now();
    for(let i=0;i<N;i++){const vise=Math.random()*.4;let q=0;for(const l of X)q+=Math.random()<vise?Math.max(...l):pick(l);
      delete S.biz.resto;S.karma=50;rsDebut(q);S.cri.nx=1e9;if(S.resto.st!==1)continue;o.ouvre++;
      const garde=Math.random(),crise=.4+Math.random()*.6;S.cash=R_*60*Math.random()*8;let vu=0;
      while(S.resto.st===1){rsTick(10);const c=S.resto.cr;S.cash+=R_*10*(c?crise:garde);if(!c){vu=0;continue}
        if(!vu){vu=1;S.cash*=.93}if(S.cash>=c.c)A.rspay();else if(c.r<150&&!c.h&&S.cash>=c.c/2)A.rshush()}
      if(S.resto.st===3)o.sauve++;else o.duree.push(S.resto.d)}
    o.duree=o.duree.sort((a,b)=>a-b)[o.duree.length>>1];return o})()`);
})();
const tenu = resto.sauve / resto.n * 100;

// les limites que l'équilibre du jeu ne doit pas dépasser
const M = i => res[i].t[3].med, regles = [
  ['En jouant bien, 1 million arrive entre 2 h 30 et 5 h 30', M(0) >= 9000 && M(0) <= 19800, duree(M(0))],
  ['Bien jouer va plus vite que jouer moyennement', M(0) < M(1), duree(M(0)) + ' contre ' + duree(M(1))],
  ['Jouer moyennement va plus vite que le minimum', M(1) < M(2), duree(M(1)) + ' contre ' + duree(M(2))],
  ['Entre 10 et 15 joueurs sur cent sauvent leur restaurant', tenu >= 10 && tenu <= 15, tenu.toFixed(1).replace('.', ',') + ' %'],
  ['Ne plus embaucher bloque la partie', M(3) > M(0) * 2, duree(M(3))],
];
const ok = regles.every(r => r[1]), version = (html.match(/\?v=(\d+)/) || [])[1];

// ce que disent les autres tests, quand GitHub les a lancés juste avant
const dossier = path.join(__dirname, '..', 'rapport');
fs.mkdirSync(dossier, { recursive: true });
const tests = [['Tests des règles du jeu', 'unitaires.txt'], ['Le jeu dans un vrai navigateur', 'navigateur.txt']].map(([n, f]) => {
  const p = path.join(dossier, f); if (!fs.existsSync(p)) return null;
  const x = fs.readFileSync(p, 'utf8'), c = k => +(x.match(new RegExp(`^(?:#|ℹ) ${k} (\\d+)`, 'm')) || [, 0])[1];
  return [n, c('pass'), c('fail'), [...x.matchAll(/^(?:not ok \d+ - |✖ )(.+)$/gm)].map(m => m[1])];
}).filter(Boolean);

const rates = tests.reduce((n, t) => n + t[2], 0), verdict = !ok ? 'Une limite d’équilibre est dépassée.' : rates ? `Le jeu est bien équilibré, mais ${rates} test${rates > 1 ? 's ont' : ' a'} raté.` : 'Tout va bien : le jeu est équilibré et tous les tests passent.', vert = ok && !rates;
const md = `# Bilan de test, version ${version}

${vert ? '✅' : '❌'} ${verdict}

## Combien de temps pour atteindre chaque palier

| Façon de jouer | ${NOMS.join(' | ')} |
|---|${NOMS.map(() => '---:').join('|')}|
${res.map(r => `| **${r.nom}**<br>${r.x} | ${r.t.map(x => duree(x.med)).join(' | ')} |`).join('\n')}

Temps médian sur ${PARTIES} parties simulées par façon de jouer.

## Limites à respecter

${regles.map(r => `- ${r[1] ? '✅' : '❌'} ${r[0]} (${r[2]})`).join('\n')}

## Le restaurant

Sur ${resto.n.toLocaleString('fr-FR')} joueurs simulés, ${Math.round(resto.ouvre / resto.n * 100)} % réussissent à l’ouvrir et ${tenu.toFixed(1).replace('.', ',')} % le sauvent. Les autres faillites arrivent après ${duree(resto.duree)} en général.

## Une nuit de 8 heures, jeu fermé

| Taille du compte | Abonnés en plus | Argent |
|---:|---:|---:|
${nuits.map(n => `| ${n[0].toLocaleString('fr-FR')} | +${n[1]} | +${n[2]} |`).join('\n')}
${tests.length ? `\n## Autres tests\n\n${tests.map(t => `- ${t[2] ? '❌' : '✅'} ${t[0]} : ${t[1]} réussis, ${t[2]} ratés${t[3].map(x => `\n  - ${x}`).join('')}`).join('\n')}\n` : ''}`;
fs.writeFileSync(path.join(dossier, 'bilan.md'), md);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md);

const mx = Math.max(...res.flatMap(r => r.t.slice(0, 5).map(x => x.med)).filter(isFinite)), e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const barre = x => `<td><b>${duree(x.med)}</b>${isFinite(x.max) && x.max - x.min > 300 ? `<small>de ${duree(x.min)} à ${duree(x.max)}</small>` : ''}</td>`;
fs.writeFileSync(path.join(dossier, 'bilan.html'), `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Bilan de test v${version}</title>
<style>body{font:16px/1.45 system-ui,sans-serif;color:#17181b;background:#fff;max-width:960px;margin:0 auto;padding:28px 18px 60px}h1{font-size:28px;margin:0 0 6px}h2{font-size:20px;margin:36px 0 10px}.v{font-size:18px;font-weight:700;color:${vert ? '#0f6b3e' : '#a01620'}}table{border-collapse:collapse;width:100%}.def{overflow-x:auto}th,td{padding:9px 10px;border-bottom:1px solid #e1e5ea;text-align:right;white-space:nowrap}th:first-child,td:first-child{text-align:left;white-space:normal;min-width:190px}small{display:block;color:#5c606b;font-weight:400;font-size:13px}.bar{display:grid;grid-template-columns:150px 1fr;gap:10px;align-items:center;margin:7px 0}.bar i{display:block;height:22px;border-radius:0 4px 4px 0;background:#2a6fdb;min-width:3px}.bar div{display:flex;gap:8px;align-items:center;font-weight:700}li{margin:5px 0}</style>
<h1>Bilan de test</h1><p>Version ${version}, ${PARTIES} parties simulées par façon de jouer.</p><p class="v">${verdict}</p>
<h2>Temps pour atteindre 1 million d’abonnés</h2>${res.map(r => { const v = r.t[3].med, t = Math.max(...res.map(q => q.t[3].med).filter(isFinite)); return `<div class="bar"><span>${r.nom}</span><div>${isFinite(v) ? `<i style="width:${v / t * 75}%"></i>` : ''}${duree(v)}</div></div>`; }).join('')}
<h2>Tous les paliers</h2><div class="def"><table><tr><th>Façon de jouer</th>${NOMS.map(n => `<th>${n}</th>`).join('')}</tr>${res.map(r => `<tr><td><b>${r.nom}</b><small>${r.x}</small></td>${r.t.map(barre).join('')}</tr>`).join('')}</table></div>
<h2>Limites à respecter</h2><ul>${regles.map(r => `<li>${r[1] ? '✅' : '❌'} ${r[0]} <small>${r[2]}</small></li>`).join('')}</ul>
<h2>Le restaurant</h2><p>Sur ${resto.n.toLocaleString('fr-FR')} joueurs simulés, ${Math.round(resto.ouvre / resto.n * 100)} % réussissent à l’ouvrir et <b>${tenu.toFixed(1).replace('.', ',')} % le sauvent</b>. Les autres faillites arrivent après ${duree(resto.duree)} en général.</p>
<h2>Une nuit de 8 heures, jeu fermé</h2><div class="def"><table><tr><th>Taille du compte</th><th>Abonnés en plus</th><th>Argent</th></tr>${nuits.map(n => `<tr><td>${n[0].toLocaleString('fr-FR')} abonnés</td><td>+${n[1]}</td><td>+${n[2]}</td></tr>`).join('')}</table></div>
${tests.length ? `<h2>Autres tests</h2><ul>${tests.map(t => `<li>${t[2] ? '❌' : '✅'} ${t[0]} <small>${t[1]} réussis, ${t[2]} ratés</small>${t[3].map(x => `<small>${e(x)}</small>`).join('')}</li>`).join('')}</ul>` : ''}</html>`);
console.log(md);
process.exitCode = ok ? 0 : 1;
