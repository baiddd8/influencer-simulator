const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

test('une nouvelle partie commence à zéro, avec un karma de 50', () => {
  const jeu = chargerJeu();
  assert.equal(jeu('fans()'), 0);
  assert.equal(jeu('S.cash'), 0);
  assert.equal(jeu('S.karma'), 50);
});

test('chaque employé du même poste coûte 20 % de plus', () => {
  const jeu = chargerJeu();
  assert.equal(jeu("price('stage')"), 90);
  jeu("S.staff.stage=1");
  assert.equal(jeu("price('stage')"), 108);
});

test('les applis et les logements arrivent dans un ordre croissant', () => {
  const jeu = chargerJeu();
  for (const liste of ['FEAT.map(f=>f[1])', 'HOME.map(h=>h[2])', 'HOME.map(h=>h[3])', 'PLQ.map(p=>p[0])', 'TIER.map(t=>t[1])', ...['phone', 'cam', 'light', 'mic', 'kit'].map(g => `GEAR.${g}.c`)]) {
    const v = [...jeu(liste)];
    assert.deepEqual(v, [...v].sort((a, b) => a - b), liste);
  }
});

test('les quatre niveaux de karma changent à 25, 50 et 75', () => {
  const jeu = chargerJeu();
  const niveau = k => jeu(`S.karma=${k};lvl()`);
  assert.deepEqual([0, 24, 25, 49, 50, 74, 75, 100].map(niveau), [0, 0, 1, 1, 2, 2, 3, 3]);
});

test('le karma reste entre 0 et 100', () => {
  const jeu = chargerJeu();
  assert.equal(jeu("karma(-500,'test');S.karma"), 0);
  assert.equal(jeu("for(let i=0;i<200;i++)karma(50,'test');S.karma"), 100);
});

test('Goldfish ne se monétise qu’à partir de 500 abonnés', () => {
  const jeu = chargerJeu();
  assert.equal(jeu("gain('gf',499);monOk('gf')"), false);
  assert.equal(jeu("gain('gf',1);monOk('gf')"), true);
});

test('le record d’abonnés ne baisse jamais', () => {
  const jeu = chargerJeu();
  assert.equal(jeu("gain('gf',1000);gain('gf',-600);S.peak"), 1000);
  assert.equal(jeu('fans()'), 400);
});

test('l’équipe fait monter les abonnés avec le temps', () => {
  const jeu = chargerJeu();
  jeu("gain('gf',500);S.staff.stage=5");
  const avant = jeu('fans()');
  jeu('step(60)');
  assert.ok(jeu('fans()') > avant);
});

test('dix heures de jeu ne produisent jamais de nombre cassé', () => {
  const jeu = chargerJeu();
  jeu("gain('gf',1e6);gain('sa',1e6);gain('en',1e6);gain('ba',1e6);for(const s of STAFF)S.staff[s[0]]=UNI[s[0]]?1:10;for(const p of PK)S.mon[p]=1;for(let i=0;i<600;i++)step(60)");
  for (const x of ['fans()', 'S.cash', 'S.earned', 'S.peak', 'rateAll()', 'cashR()'])
    assert.ok(Number.isFinite(jeu(x)) && jeu(x) >= 0, `${x} = ${jeu(x)}`);
});

test('une absence rapporte un petit bonus, jamais plus de 20 % d’abonnés', () => {
  const jeu = chargerJeu();
  const partie = "S=DEF();gain('gf',1e5);S.staff.stage=30;S.mon.gf=1;";
  const absence = h => jeu(`${partie}away(${h}*3600).f`);
  assert.ok(absence(48) > 0 && absence(48) <= 20001);
  assert.equal(Math.round(absence(48)), Math.round(absence(1)));
  assert.ok(absence(.5) <= 10001);
});

test('jouer rapporte toujours plus que s’absenter', () => {
  const jeu = chargerJeu();
  const partie = "S=DEF();gain('gf',1e5);S.staff.stage=30;S.mon.gf=1;var c=S.cash,f=fans();";
  const [fa, ca] = jeu(`${partie}away(1800);[fans()-f,S.cash-c]`);
  const [fj, cj] = jeu(`${partie}for(let i=0;i<30;i++)step(60);[fans()-f,S.cash-c]`);
  assert.ok(fj > fa * 5 && cj > ca * 5);
});

test('la jauge d’équipe : débordée, ça tient, au top', () => {
  const jeu = chargerJeu();
  const gains = n => jeu(`S=DEF();gain('gf',1e5);S.staff.stage=${n};S.teT=1;for(let i=0;i<900;i++)teTick(1,now());S.tm`);
  assert.equal(Math.round(gains(0) * 100), 40);
  assert.equal(gains(17), 1);
  assert.equal(gains(40), 1.15);
  assert.ok(gains(11) > .4 && gains(11) < 1);
});

test('la jauge ne freine jamais avant 1 000 abonnés, et prévient dix minutes avant', () => {
  const jeu = chargerJeu();
  assert.equal(jeu("gain('gf',999);teTick(60,now());S.tm"), 1);
  assert.equal(jeu("gain('gf',1e5);for(let i=0;i<9;i++)teTick(60,now()+i*6e4);S.tm"), 1);
  assert.ok(jeu("teTick(60,now()+11*6e4);S.tm") < 1);
});

test('à chaque étape du jeu, une équipe bien formée peut tenir et même être au top', () => {
  const jeu = chargerJeu();
  const max = l => jeu(`(()=>{let p=HOME[${l}][3],f=0;for(const s of STAFF)if(UNI[s[0]]){f+=3.5;p--}return f+p*2.25})()`);
  for (const [abo, logement] of [[1e4, 0], [3e4, 0], [1e5, 1], [1e6, 2], [1e7, 3], [1e8, 4], [1e9, 5], [1e12, 5]])
    assert.ok(max(logement) >= jeu(`teN(${abo})*TE_TOP`), `${abo} abonnés, logement ${logement}`);
});


test('la limite annoncée par la jauge est la bonne', () => {
  const jeu = chargerJeu();
  for (const f of [2e3, 5e4, 7e5, 4e7]) assert.ok(Math.abs(jeu(`teMax(teN(${f}))`) / f - 1) < 1e-6);
});

test('les bonnes marques paient mieux avec la notoriété, les louches non', () => {
  const jeu = chargerJeu();
  const prix = (f, k) => jeu(`S=DEF();gain('gf',${f});S.mon.gf=1;S.cote=0;fee(100,'${k}')/fee(100)`);
  assert.deepEqual([5e3, 5e4, 5e5, 5e6, 5e7].map(f => +prix(f, 'sav').toFixed(2)), [1, 1.4, 1.9, 2.5, 3.2]);
  for (const k of ['form', 'land', 'mob', 'rug', 'casi']) assert.equal(prix(5e7, k), 1, k);
  assert.ok(jeu("['form','land','mob','rug','casi'].every(k=>MK[k])"));
});
