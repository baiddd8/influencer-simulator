// Recolle tous les fichiers en un seul HTML, pratique pour l'envoyer à un testeur.
// Utilisation, depuis le dossier du jeu : node outils/assembler.js
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..');
const lire = (p, enc) => fs.readFileSync(path.join(racine, p.split('?')[0]), enc);
const b64 = p => lire(p).toString('base64');

let css = '', js = '';
let html = lire('index.html', 'utf8')
  .replace('<script src="/ga.js" defer></script>\n', '')
  .replace(/<link rel="stylesheet" href="([^"]+)">\n/g, (_, p) => { css += lire(p, 'utf8'); return ''; })
  .replace(/<script src="([^"]+)"><\/script>\n/g, (_, p) => { js += lire(p, 'utf8'); return ''; });

css = css.replace(/url\(\.\.\/(assets\/fonts\/[^)]+)\)/g, (_, p) => `url(data:font/woff2;base64,${b64(p)})`);
html = html
  .replace('href="assets/icon.png"', () => `href="data:image/png;base64,${b64('assets/icon.png')}"`)
  .replace('</head>', () => `<style>\n${css}</style>\n</head>`)
  .replace('</body>', () => `<script>\n${js}</script>\n</body>`);

const sortie = path.join(racine, 'dist', 'influencer-simulator.html');
fs.mkdirSync(path.dirname(sortie), { recursive: true });
fs.writeFileSync(sortie, html);
console.log('Fichier créé :', sortie);
