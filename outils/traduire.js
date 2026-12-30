// Fabrique la version anglaise du jeu dans en/, à partir du français et de langue/en.json.
// Utilisation, depuis le dossier du jeu : node outils/traduire.js
// Le français reste la seule source : on n'écrit jamais dans en/ à la main.
const fs = require('fs'), path = require('path');
const { textes, cle, serre, parcours, acorn, racine, fichiers } = require('./textes');

const lire = f => JSON.parse(fs.readFileSync(path.join(racine, f), 'utf8'));
const DICO = lire('langue/en.json'), CODE = lire('langue/en-code.json');
const ech = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

// remet les vraies balises à la place des ⟨n⟩
function traduit(k) {
  const { s, t } = serre(k), e = DICO[s];
  return e == null ? null : e.replace(/⟨(\d+)⟩/g, (_, i) => t[i]);
}

function fichier(src) {
  const remp = [];
  parcours(acorn.parse(src, { ecmaVersion: 'latest' }), (n, p, champ) => {
    if (n.type === 'Property' && !n.computed && !n.shorthand && n.key.type === 'Identifier' && /^[A-ZÀ-Ý]|[à-ÿ]/.test(n.key.name)) {
      const e = traduit(n.key.name); if (e && e !== n.key.name) remp.push([n.key.start, n.key.end, () => JSON.stringify(e)]);
    }
    if (n.type === 'Literal' && typeof n.value === 'string') { const e = traduit(n.value); if (e != null && e !== n.value) remp.push([n.start, n.end, () => JSON.stringify(e).replace(/\u2028|\u2029/g, '')]); }
    if (n.type === 'TemplateLiteral') {
      const e = traduit(cle(n)); if (e == null) return;
      remp.push([n.start, n.end, () => '`' + e.split(/(‹\d+›)/).map(x => { const m = x.match(/^‹(\d+)›$/); return m ? '${' + rendu(n.expressions[m[1]].start, n.expressions[m[1]].end) + '}' : ech(x); }).join('') + '`']);
    }
  });
  remp.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  // le code entre a et b, avec les morceaux traduits qu'il contient
  function rendu(a, b) {
    let o = '', i = a;
    for (const [x, y, f] of remp) if (x >= i && y <= b && !(x === a && y === b && rendu.pile?.includes(x + ':' + y))) {
      (rendu.pile ||= []).push(x + ':' + y); o += src.slice(i, x) + f(); rendu.pile.pop(); i = y;
    }
    return o + src.slice(i, b);
  }
  return rendu(0, src.length);
}

const sorties = {};
for (const f of fichiers) {
  let s = fichier(fs.readFileSync(path.join(racine, f), 'utf8'));
  for (const [ou, a, b] of CODE) if (ou === '*' || ou === f) {
    // une espace dans la règle vaut aussi pour une espace insécable
    const r = new RegExp(a.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&').replace(/ /g, '[ \\u00a0\\u202f]'), 'g');
    if (!r.test(s)) { if (ou === '*') continue; throw new Error(`${f} : introuvable, à corriger dans langue/en-code.json : ${a}`); }
    r.lastIndex = 0; s = s.replace(r, () => b);
  }
  acorn.parse(s, { ecmaVersion: 'latest' });
  sorties['en/' + f] = s;
}
sorties['en/index.html'] = fs.readFileSync(path.join(racine, 'index.html'), 'utf8')
  .replace('<html lang="fr">', '<html lang="en">').replace("const ICI='fr'", "const ICI='en'")
  .replace(/(href|src)="(css|assets|manifest)/g, '$1="../$2').replace("Retour à l'accueil", 'Back to the home screen');

const verif = process.argv.includes('--verifier'), faux = [];
for (const [f, s] of Object.entries(sorties)) {
  const p = path.join(racine, f);
  if (verif) { if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== s) faux.push(f); continue; }
  fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s);
}
const manque = textes().filter(k => DICO[serre(k).s] == null);
if (manque.length) console.log(manque.length + ' textes pas encore traduits :\n' + manque.slice(0, 20).map(k => ' · ' + serre(k).s.slice(0, 110)).join('\n'));
if (verif && faux.length) { console.log('À refaire avec node outils/traduire.js : ' + faux.join(', ')); process.exit(1); }
if (!verif) console.log(Object.keys(sorties).length + ' fichiers écrits dans en/');
