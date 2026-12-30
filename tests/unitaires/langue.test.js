// L'anglais est fabriqué à partir du français : il doit être complet, à jour, et marcher pareil.
const test = require('node:test'), assert = require('node:assert/strict');
const { execFileSync } = require('child_process'), path = require('path');
const { chargerJeu } = require('../charger');

test('la version anglaise est complète et à jour', () => {
  const o = execFileSync('node', [path.join(__dirname, '../../outils/traduire.js'), '--verifier'], { encoding: 'utf8' });
  assert.equal(o, '', o);
});

test('le jeu anglais démarre et parle anglais', () => {
  const jeu = chargerJeu(null, null, 'en');
  assert.equal(jeu('ICI'), 'en');
  assert.equal(jeu('eur(1234)'), '€1.23K');
  assert.equal(jeu('MK.mumA.n'), 'Mom');
  assert.match(jeu("picT('+12 followers')"), /class="po pos"/);
  assert.match(jeu("picT('−€40')"), /class="po neg"/);
  assert.match(jeu("picT('+ friendship')"), /class="po pos"/);
});

test('une partie passe d’une langue à l’autre sans rien perdre', () => {
  const fr = chargerJeu();
  fr("S.name='t';gain('gf',5e5);gain('sa',2e5);S.staff={stage:4};learn(S.ch[0],'défi');msg('mumA');save()");
  const d = JSON.parse(fr.memoire.get('influsim2')), en = chargerJeu(d, null, 'en');
  assert.equal(en('fans()'), fr('fans()'));
  assert.equal(en('JSON.stringify(S.ch[0].x)'), fr('JSON.stringify(S.ch[0].x)'));
  assert.equal(en('S.msgs.length'), 1);
});
