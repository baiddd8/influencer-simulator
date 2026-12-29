const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { racine, html, scripts } = require('../charger');

const lister = d => fs.readdirSync(path.join(racine, d), { withFileTypes: true })
  .flatMap(e => e.isDirectory() ? lister(`${d}/${e.name}`) : [`${d}/${e.name}`]).sort();

test('chaque fichier js et css est chargé une seule fois par index.html', () => {
  const styles = [...html.matchAll(/href="(css\/[^"?]+)/g)].map(m => m[1]);
  assert.deepEqual([...scripts].sort(), lister('js'));
  assert.deepEqual([...styles].sort(), lister('css'));
});

test('tous les fichiers portent le même numéro de version', () => {
  const versions = [...html.matchAll(/(?:css|js)\/[^"]+\.(?:css|js)(\?v=\d+)?"/g)].map(m => m[1]);
  assert.ok(versions[0], 'numéro ?v= manquant');
  assert.equal(new Set(versions).size, 1);
});

test('les polices et images demandées par le style existent', () => {
  for (const f of lister('css')) {
    const css = fs.readFileSync(path.join(racine, f), 'utf8');
    for (const [, u] of css.matchAll(/url\((\.\.\/assets\/[^)]+)\)/g))
      assert.ok(fs.existsSync(path.join(racine, path.dirname(f), u)), `${f} demande ${u}`);
  }
});

test('le jeu se recolle en un seul fichier, sans dépendance', () => {
  execFileSync('node', [path.join(racine, 'outils/assembler.js')]);
  const seul = fs.readFileSync(path.join(racine, 'dist/influencer-simulator.html'), 'utf8');
  assert.doesNotMatch(seul, /<script src=|<link rel="stylesheet"|url\(\.\./);
});
