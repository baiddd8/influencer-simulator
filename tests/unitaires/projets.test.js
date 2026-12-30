const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');
const pret = () => { const j = chargerJeu(); j("S.name='t';S.peak=1e8;for(const p of PK){S.f[p]=1e7;S.mon[p]=1}S.staff={stage:9};S.seen={};S.pj.i=3;S.biz={livre:.1,marque:.3};R.toi=now();sheet=show=notify=()=>{}"); return j; };

test('crises des projets : une à la fois, abordables, et au pire deux fois moins de revenus pendant 10 minutes', () => {
  const j = pret();
  j('S.cri.nx=1;S.cash=0;criTick(1)');
  assert.ok(j('!!S.cri.cr'));
  assert.ok(j('S.cri.cr.c') <= j('cashR()*60*3.2'));
  const p = j('S.cri.cr.p'), avant = j('bizV()');
  j('S.resto={st:1,d:0,n:0,q:3,nx:1,cr:null};rsTick(5)');
  assert.equal(j('S.resto.cr'), null, 'deux crises à la fois');
  j('for(let i=0;i<310;i++)criTick(1)');
  assert.ok(j(`!S.cri.cr&&S.cri.pen['${p}']>0`));
  assert.ok(j('bizV()') < avant);
  j('for(let i=0;i<620;i++)criTick(1)');
  assert.equal(j('bizV()'), avant);
  j('S.cri.nx=1;S.cash=1e15;criTick(1);A.crpay()');
  assert.ok(j('!S.cri.cr&&bizV()') === avant);
});

test('l’équipe d’e-sport se gère dans Basement, les autres projets dans Bankrupt', () => {
  const j = pret();
  assert.equal(j('pjA()'), 'ba');
  assert.match(j('pjVue()'), /Ouvrir Basement/);
  assert.match(j("R.btab='e';V.ba.h()"), /Se lancer/);
  j('S.pj.i=0;S.pj.s=0');
  assert.equal(j('pjA()'), 'pj');
  assert.doesNotMatch(j('S.pj.i=2;S.resto={st:1,d:99,n:3,q:3,nx:9,cr:null};pjVue()'), /Crises réglées|Ouvert depuis|crises/);
});
