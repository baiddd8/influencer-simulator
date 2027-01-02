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

test('le quad de Mamie coûte 500 €, et il faut les avoir', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.gd=10;S.cash=300;show=sheet=notify=()=>{};push({k:'mmA',x:0,o:[[0,0],[1,0],[2,0]]},1)");
  const i = jeu("mv(S.msgs[0]).o.findIndex(o=>o[0]==='Le quad')");
  assert.equal(jeu(`canOpt(S.msgs[0],${i})`), false); assert.equal(jeu(`optsOf(S.msgs[0])[${i}].can`), false);
  jeu('S.cash=600'); assert.equal(jeu(`canOpt(S.msgs[0],${i})`), true);
  assert.equal(jeu(`optCash(S.msgs[0],mv(S.msgs[0]).o[${i}])`), -500);
});

test('tout Humbled se débloque avec le stagiaire', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.gd=10;S.mon.gf=1;S.staff.cousin=1;S.peak=9000");
  assert.equal(jeu("huPeut('monteur')"), false);
  jeu('S.staff.stage=1'); assert.equal(jeu("huPeut('monteur')&&huPeut('stage',1)"), true);
});

test('les collabs s’ouvrent toutes seules après le club des petits', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.gd=10;S.staff.cousin=1;S.peak=S.f.gf=20000;S.qd.mam=1;S.lt.clA=5;S.q={k:'clb',s:0,n0:0};R.app='home';show=sheet=notify=()=>{};gTick(now())");
  assert.equal(jeu("on('col')"), false);
  jeu("S.q=null;S.qd.clb=1;gTick(now())"); assert.equal(jeu("on('col')"), true);
});

test('Pif et Rigolo n’écrivent pas avant le premier million', () => {
  const jeu = chargerJeu();
  jeu("S.peak=9e5"); assert.equal(jeu("['pr0','pr1','pr2','pr3'].some(k=>STORY[k][1]())"), false);
  jeu("S.peak=1e6"); assert.equal(jeu("STORY.pr0[1]()"), true);
});

test('une collab acceptée attend sur SkipAd, on la lance quand on veut, et elle survit au rechargement', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';gain('gf',1e6);S.peak=1e6;colPret(5,'humour','À DEUX');save()");
  assert.equal(jeu('S.cols.length'), 0); assert.equal(jeu('colBloc(5)'), true); assert.equal(jeu('colBloc(0)'), false);
  const b = chargerJeu(JSON.parse(jeu('localStorage.getItem("influsim2")')));
  assert.equal(b('S.cola[0].i'), 5);
  b("show=()=>{};A.haut=()=>{};A.colgo(0)");
  assert.equal(b('S.cols[0].i'), 5); assert.equal(b('S.cola.length'), 0);
  assert.equal(b('mtPlein()'), true, 'elle prend une place de montage');
});

test('plusieurs collabs se tournent en même temps, une par place de montage', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';gain('gf',1e6);S.peak=1e6;S.staff.monteur=1;show=notify=()=>{};A.haut=()=>{};colPret(5,'humour','UN');colPret(0,'humour','DEUX');colPret(2,'humour','TROIS');A.colgo(0);A.colgo(0);A.colgo(0)");
  assert.equal(jeu('S.cols.map(c=>c.i).join()'), '5,0'); assert.equal(jeu('S.cola.length'), 1, 'plus de place : la troisième attend');
  jeu('S.cols[0].r=50;mtTick(60)');
  assert.equal(jeu('S.cols.map(c=>c.i).join()'), '0'); assert.equal(jeu('S.vlist[0].t'), 'UN'); assert.equal(jeu('S.colls'), 1);
  jeu('A.colgo(0);adopt(JSON.parse(JSON.stringify(S)))'); assert.equal(jeu('S.cols.length'), 2);
  /* une sauvegarde d'avant n'a qu'une collab, dans S.collab */
  jeu("{const d=JSON.parse(JSON.stringify(S));d.collab=d.cols[0];delete d.cols;adopt(d)}"); assert.equal(jeu('S.cols.length'), 1);
});
