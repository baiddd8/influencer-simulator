// Le début guidé par Enzo, et les objectifs qui ne se bloquent plus.
const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

test('un objectif oublié ne bloque plus les suivants, et ils s’encaissent ensemble', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.taps=20;S.answered=1;S.gear.phone=1;show=notify=()=>{}");
  assert.equal(jeu('goalOk().join()'), '0,2,4', 'recruter et former Enzo manquent');
  const avant = jeu('S.cash'), prix = jeu('GOALS[0][2]+GOALS[2][2]+GOALS[4][2]');
  jeu('pay()');
  assert.equal(jeu('S.cash') - avant, prix);
  assert.equal(jeu('S.goal'), 1);
  assert.equal(jeu('goalOk().length'), 0);
  jeu('S.staff.cousin=1;pay()');
  assert.equal(jeu('S.goal'), 3, 'le n° 2 était déjà payé');
});

test('une ancienne partie garde ses applis, et n’a pas de guide', () => {
  const a = chargerJeu();
  a("S.name='vieux';gain('gf',6000);save()");
  const d = JSON.parse(a.memoire.get('influsim2')); delete d.gd; delete d.gok;
  const jeu = chargerJeu(d);
  assert.equal(jeu('S.gd'), 0);
  assert.equal(jeu("on('en')&&on('ra')&&open_('sa')"), true);
});

test('Enzo reste jusqu’à la fin du chapitre 3', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.gd=10;S.staff.cousin=1;S.peak=5e4;sheet=notify=()=>{};for(const f of FEAT)if(f[0]!=='ba')S.seen['f'+f[0]]=1");
  assert.equal(jeu('partOk()'), false);
  jeu('S.seen.fba=1;S.lives=1');
  assert.equal(jeu('partOk()'), true);
});

test('ignorer Maman n’ouvre pas la monétisation : il faut d’abord embaucher Enzo', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};gNeuf();S.f.gf=S.peak=5000;show=sheet=notify=()=>{}");
  for (const etape of [1, 2, 3]) { jeu(`S.gd=${etape};A.monet('gf')`); assert.equal(jeu("monOk('gf')||mon('gf')"), false, 'étape ' + etape); }
  jeu("S.gd=4;A.monet('gf')");
  assert.equal(jeu("mon('gf')"), true);
});
