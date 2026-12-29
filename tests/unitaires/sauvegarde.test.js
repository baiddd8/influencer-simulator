const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

test('une partie enregistrée se retrouve à l’identique', () => {
  const a = chargerJeu();
  a("S.name='testeur';gain('gf',12345);S.cash=678;S.karma=61;S.staff={cousin:1,stage:4};S.home=1;save()");
  const b = chargerJeu(JSON.parse(a.memoire.get('influsim2')));
  assert.equal(b('S.name'), 'testeur');
  assert.equal(Math.floor(b('S.f.gf')), 12345);
  assert.equal(Math.floor(b('S.cash')), 678);
  assert.equal(b('S.karma'), 61);
  assert.equal(b('S.staff.stage'), 4);
  assert.equal(b('S.home'), 1);
});

test('une sauvegarde abîmée ne casse pas le jeu', () => {
  for (const mauvaise of [
    { v: 2 },
    { v: 2, name: 'x', cash: 'beaucoup', karma: -4, f: null, staff: 'non', msgs: [{ k: 'inconnu' }] },
    { v: 2, name: 'x', karma: 9999, home: 88, gear: { phone: 70 }, f: { gf: null, sa: 'a' } },
  ]) {
    const jeu = chargerJeu(mauvaise);
    assert.ok(Number.isFinite(jeu('fans()')) && Number.isFinite(jeu('S.cash')));
    assert.ok(jeu('S.karma') >= 0 && jeu('S.karma') <= 100);
    assert.ok(jeu('S.home') <= 5 && jeu('S.gear.phone') <= 5);
  }
});
