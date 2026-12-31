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

test('la monétisation attend qu’on ait compris Goldfish', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};gNeuf();S.f.gf=S.peak=5000;show=sheet=notify=()=>{}");
  jeu("S.gd=1;A.monet('gf')"); assert.equal(jeu("monOk('gf')||mon('gf')"), false);
  jeu("S.gd=3;A.monet('gf')");
  assert.equal(jeu("mon('gf')"), true);
});

test('une appli n’arrive que quand la précédente est comprise, et Enzo relance sans se vexer', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=1;S.tr.cousin=1;S.peak=S.f.gf=9000;S.seen.fform=S.seen.fgh=S.seen.fra=S.seen.fsa=S.seen.fho=S.seen.fva=1;S.gear.cam=1;R.app='home';show=sheet=notify=()=>{};gLibre=()=>1");
  const tours = n => { for (let i = 0; i < n; i++) jeu('S.play=S.gdN+1;gSuite(now())'); };
  tours(4);
  assert.equal(jeu("!!on('ev')||S.msgs.some(m=>m.k==='g_ev')"), false, 'Oxybed attend le premier drama');
  assert.ok(jeu("S.msgs.filter(m=>m.k==='g_ra').length") >= 2, 'Enzo relance');
  assert.equal(jeu('S.enz.ig||0'), 0, 'sa loyauté ne bouge pas');
  jeu('S.seen.ora=1'); tours(3);
  assert.equal(jeu("S.msgs.some(m=>m.k==='gdL')"), false, 'Maman attend que la chambre soit pleine');
  jeu('S.staff.stage=3'); tours(3);
  assert.ok(jeu("S.msgs.some(m=>m.k==='gdL')"));
  const avant = jeu('S.cash'); jeu("{const m=S.msgs.find(m=>m.k==='gdL');m.a=m.o.findIndex(o=>o[0]===0)}"); tours(4);
  assert.equal(jeu('S.cash') - avant, 500, 'son aide n’est donnée qu’une fois');
  assert.ok(jeu("S.msgs.some(m=>m.k==='g_ev')"));
  assert.equal(jeu("S.msgs.some(m=>m.k==='g_en')"), false, 'Envy attend Oxybed');
});
