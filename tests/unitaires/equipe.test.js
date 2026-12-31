const test = require('node:test');
const assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

test('le style de la chaîne avance vidéo par vidéo, sur 3', () => {
  const jeu = chargerJeu();
  assert.equal(jeu('styN()'), 0);
  jeu("learn(S.ch[0],'humour')"); assert.equal(jeu('styN()'), 1);
  jeu("learn(S.ch[0],'humour')"); assert.equal(jeu('styN()'), 2);
  jeu("learn(S.ch[0],'humour')"); assert.equal(jeu('styN()'), 3);
});

test('recruter prend du temps, et plusieurs personnes peuvent se former en même temps', () => {
  const jeu = chargerJeu();
  jeu("S.home=5;S.cash=1e9;S.peak=1e6;show=sheet=notify=()=>{};A.staff('stage')");
  assert.equal(jeu('S.staff.stage||0'), 0);
  jeu("reEnd('stage');S.trs={};S.staff.monteur=5;S.staff.photo=1;A.train('monteur');A.train('photo')");
  assert.equal(jeu('S.staff.stage'), 1);
  assert.equal(jeu('Object.keys(S.trs).length'), 2);
});

test('le groupe secret du studio attend l’ouverture du restaurant', () => {
  const jeu = chargerJeu();
  jeu("S.peak=9e5;S.staff={cousin:1,stage:3};S.pj.i=1");
  assert.equal(jeu('stuOn()'), false);
  jeu('S.pj.i=2'); assert.equal(jeu('stuOn()'), true);
});
