// Le début guidé par Enzo, et les objectifs qui ne se bloquent plus.
const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

test('un objectif déjà réussi est passé en silence, sans argent, et celui qu’on voit attend d’être fêté', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.taps=20;S.gear.phone=1;R.hk='';show=notify=()=>{}");
  const avant = jeu('S.cash');
  jeu('goalSuit()'); assert.equal(jeu('S.goal'), 1, 'les 15 vidéos sont faites, il faut embaucher Enzo');
  jeu("R.hk='g1';S.staff.cousin=1;goalSuit()"); assert.equal(jeu('S.goal'), 1, 'la capsule le fête d’abord');
  jeu("R.hk='';S.answered=1;S.tr.cousin=1;goalSuit()"); assert.equal(jeu('S.goal'), 5);
  assert.equal(jeu('S.cash'), avant, 'les objectifs ne donnent plus d’argent');
});

test('la capsule du haut sait quoi montrer pour chaque objectif, mission et étape de projet', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=0;S.staff.cousin=1;S.peak=S.f.gf=9e7;S.cash=5e3;show=notify=sheet=push=()=>{}");
  assert.equal(jeu('HG.length'), jeu('GOALS.length'));
  assert.equal(jeu('QST&&Object.keys(QST).every(k=>HQ[k]&&HQ[k].length===QST[k].st.length)'), true, 'une phrase par étape de mission');
  assert.equal(jeu('PJ.every((p,i)=>HPE[i].length===p.st.length-1)'), true, 'une phrase par étape de projet');
  const bon = o => { assert.ok(o.t && o.s != null && 'pxetjcb'.includes(o.f), JSON.stringify(o)); assert.ok(o.f !== 'b' || o.l, 'bouton vide : ' + o.t); assert.ok(o.f === 'b' || o.n > 0, 'rien à compter : ' + o.t); };
  for (let i = 0; i < jeu('GOALS.length'); i++) { jeu(`S.goal=${i}`); if (i !== 25) bon(JSON.parse(jeu('JSON.stringify(hudO())'))); }
  for (const [i, n] of jeu('PJ.map((p,i)=>[i,p.st.length])')) for (let s = 0; s < n; s++) { jeu(`S.pj.i=${i};S.pj.s=${s};pjInit();S.goal=20`); const o = JSON.parse(jeu('JSON.stringify(hudO())')); bon(o); assert.equal(o.w.length === 0, !jeu('!!pjs().w'), 'un projet n’a pas de tête'); }
  jeu('S.pj.s=-1');
  for (const k of jeu('Object.keys(QST)')) for (let s = 0; s < jeu(`QST.${k}.st.length-1`); s++) { jeu(`S.q={k:'${k}',s:${s},n0:0,e:now()+9e4}`); const o = JSON.parse(jeu('JSON.stringify(hudO())')); bon(o); assert.ok(o.w.length, k); }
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
