// Charge le jeu dans Node, sans navigateur, avec une fausse page vide.
// `jeu('expression')` évalue une expression avec les vraies variables du jeu.
const fs = require('fs'), path = require('path'), vm = require('vm');
const racine = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="(js\/[^"?]+)/g)].map(m => m[1]);

// Un élément de page qui accepte tout et ne fait rien.
function fauxElement() {
  const cible = function () {};
  return new Proxy(cible, {
    get(t, k) {
      if (k === Symbol.toPrimitive) return () => '';
      if (k === Symbol.iterator) return [][Symbol.iterator].bind([]);
      if (k in t && k !== 'name' && k !== 'length') return t[k];
      if (k === 'innerHTML' || k === 'textContent' || k === 'value' || k === 'className') return '';
      if (k === 'length') return 0;
      if (k === 'lastChild') return null;
      if (k === 'querySelector' || k === 'closest') return () => null;
      if (k === 'querySelectorAll') return () => [];
      if (typeof k === 'string' && /^(style|dataset|classList|children|parentNode)$/.test(k)) return (t[k] = fauxElement());
      return () => fauxElement();
    },
    set(t, k, v) { try { t[k] = v; } catch {} return true; },
  });
}

// horloge (facultatif) : { t: heure en ms, graine } fixe l'heure et le hasard, pour rejouer deux fois la même partie
function regler(h) {
  let g = h.graine >>> 0;
  const M = Object.defineProperties({}, Object.getOwnPropertyDescriptors(Math));
  M.random = () => { g = (g + 0x6D2B79F5) >>> 0; let x = Math.imul(g ^ (g >>> 15), 1 | g); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  return { Math: M, Date: class extends Date { constructor(...a) { a.length ? super(...a) : super(h.t); } static now() { return h.t; } } };
}

function chargerJeu(sauvegarde, horloge, langue = '') {
  const memoire = new Map(sauvegarde ? [['influsim2', JSON.stringify(sauvegarde)]] : []);
  const elements = {};
  const page = {
    hidden: false, body: fauxElement(), documentElement: fauxElement(),
    getElementById: id => (elements[id] ??= fauxElement()),
    querySelector: () => null, querySelectorAll: () => [],
    createElement: fauxElement, addEventListener() {},
  };
  const monde = {
    console, Math, JSON, Date, ...(horloge ? regler(horloge) : {}), URL, TextEncoder, TextDecoder, btoa, atob,
    document: page, navigator: {}, location: { hash: '', search: '', href: '' },
    localStorage: { getItem: k => memoire.get(k) ?? null, setItem: (k, v) => memoire.set(k, String(v)), removeItem: k => memoire.delete(k) },
    addEventListener() {}, removeEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
    // Rien ne tourne tout seul : chaque test décide de ce qui se passe.
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0,
    HTMLInputElement: function () {}, HTMLElement: function () {},
    innerWidth: 390, innerHeight: 844,
  };
  monde.window = monde.self = monde;
  vm.createContext(monde);
  for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(racine, langue, f), 'utf8'), monde, { filename: f });
  const jeu = code => vm.runInContext(code, monde);
  // les tests partent d'une partie sans guide : les applis s'ouvrent selon les abonnés. Le guide a ses propres tests
  if (!sauvegarde) jeu('S.gd=0;S.msgs=[];S.seen={}');
  jeu.memoire = memoire;
  return jeu;
}
module.exports = { chargerJeu, scripts, racine, html };
