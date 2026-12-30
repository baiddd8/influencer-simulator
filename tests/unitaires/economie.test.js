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

test('les bonnes marques paient mieux avec la notoriété, les louches non', () => {
  const jeu = chargerJeu();
  const prix = (f, k) => jeu(`S=DEF();gain('gf',${f});S.mon.gf=1;S.cote=0;fee(100,'${k}')/fee(100)`);
  assert.deepEqual([5e3, 5e4, 5e5, 5e6, 5e7].map(f => +prix(f, 'sav').toFixed(2)), [1, 1.4, 1.9, 2.5, 3.2]);
  for (const k of ['form', 'land', 'mob', 'rug', 'casi']) assert.equal(prix(5e7, k), 1, k);
  assert.ok(jeu("['form','land','mob','rug','casi'].every(k=>MK[k])"));
});

test('absence : SkipAd dure, Goldfish retombe vite, Basement ne rapporte rien', () => {
  const jeu = chargerJeu();
  const heures = (p, a, b) => jeu(`offW('${p}',${b})-offW('${p}',${a})`);
  assert.ok(heures('gf', 5, 6) < heures('gf', 0, 1) * .02);
  assert.ok(heures('sa', 5, 6) > heures('sa', 0, 1) * .6);
  assert.equal(heures('ba', 0, 6), 0);
  assert.equal(jeu("S=DEF();S.home=5;for(const p of PK){gain(p,1e5);S.mon[p]=1}S.staff.modo=5;idle(36e3).ba"), 0);
});

test('la série monte chaque jour, un jour raté retire un cran', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();serTick()");
  const jour = saut => jeu(`S.jr.d=jourN()-${saut};serTick();S.jr.n`);
  assert.deepEqual([jour(1), jour(1), jour(1), jour(2), jour(1)], [2, 3, 4, 3, 4]);
  assert.equal(jour(40), 1);
  assert.equal(jeu('serTick()'), 0);
});

test('le bilan : la personnalité suit la façon de jouer, et la pause repart de zéro avec un bonus', () => {
  const jeu = chargerJeu();
  const qui = etat => jeu(`S=DEF();S.name='t';S.av={...AV0};S.play=20000;S.f.gf=2e6;S.peak=2e6;${etat};biQui()`);
  assert.equal(qui('S.karma=20;S.bil.K=[12,6]'), 'clash');
  assert.equal(qui('S.karma=95;S.bil.C=[9,7]'), 'ange');
  assert.equal(qui('S.bil.P=20;S.pj.i=4;S.deal={cb:.1,am:.1}'), 'business');
  assert.equal(qui('S.pics=200;S.vids=80;S.bil.F=80'), 'artiste');
  assert.equal(jeu('biPages().length'), 8);
  jeu('hideN=show=notify=()=>{};A.leave2()');
  assert.equal(jeu('fans()'), 0);
  assert.ok(jeu('S.com') >= 1 && jeu('S.av.cheveux') && jeu('S.sj.t'));
  assert.equal(jeu('S.feed.length'), 2);
});

test('restaurant : de mauvais choix le ferment tout de suite, sinon il faut payer chaque crise à temps', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.peak=1e6;S.f.gf=1e6;S.mon.gf=1;S.pj.i=2;notify=show=sheet=()=>{};R.toi=now();rsDebut(1)");
  assert.equal(jeu('rsOuvre()'), false);
  jeu('rsDebut(3);S.biz.resto=.15;S.cash=1e12;for(let i=0;i<500;i++)rsTick(1)');
  assert.ok(jeu('S.resto.cr.c') > 0);
  jeu('A.rspay()');
  assert.equal(jeu('S.resto.n'), 1);
  jeu('S.resto.nx=1;S.cash=0;for(let i=0;i<610;i++)rsTick(1)');
  assert.deepEqual([...jeu('[S.resto.st,rF(),S.biz.resto==null]')], [2, true, true]);
  jeu('rsDebut(3);S.cash=1e15;for(let i=0;i<20000&&S.resto.st===1;i++){rsTick(1);if(S.resto.cr)A.rspay()}');
  assert.equal(jeu('S.resto.st'), 3);
});

test('le dernier bilan se revoit après une pause', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.f.gf=3e6;S.peak=3e6;S.play=9000;hideN=show=notify=()=>{};A.leave2();R.biV=1");
  assert.match(jeu('biAvec(biPages)[0][2]'), /3\sM/);
  assert.equal(jeu('fans()'), 0);
});

test('chaque marque a son sweat, et les tenues se débloquent', () => {
  const jeu = chargerJeu();
  for (const k of jeu('Object.keys(ART.LOGOS)')) assert.doesNotMatch(jeu(`S.av={...AV0,habit:'marque'};S.sw='${k}';ART.dessin(av(),{})`), /undefined|NaN/);
  jeu("S=DEF();S.name='t';S.peak=2e6;S.comN=1;notify=()=>{};habTick()");
  assert.deepEqual([...jeu('S.hab')].sort(), ['costume', 'gris', 'survet']);
});

test('après une pause : projets à zéro, sceptiques à convaincre et histoires du retour', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.f.gf=3e6;S.peak=3e6;S.pj.i=3;S.enz.st=6;hideN=show=notify=()=>{};A.leave2()");
  assert.deepEqual([...jeu('[S.pj.i,S.resto,S.goal,S.ret.n]')], [0, null, 0, 0]);
  jeu("S.f.sa=5000;S.peak=5000;for(let i=0;i<3;i++){mtAdd({i:0,t:'x',s:'humour'});finish(S.mt.at(-1),1)}");
  assert.equal(jeu('retOn()'), false);
  assert.equal(jeu('STORY.rtA[1]()'), true);
  assert.equal(jeu('STORY.rtB[1]()'), false);
});

test('bras de fer : il faut taper vite, et c’est plus dur après une pause', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.peak=1e8;S.pj.i=3;S.pj.s=PJ[3].st.findIndex(x=>x.m);show=notify=()=>{};pjInit();S.pj.q=2;var M=S.pj.s");
  // joue une manche à `v` appuis par seconde
  const manche = v => jeu(`R.tf={x:.5,t:0,n:0,run:1};for(let i=0,a=0;R.tf&&i<700;i++){a+=${v}/60;while(a>=1&&R.tf){a--;tfTap()}if(R.tf)tfPas(1/60)}A.masuite();[S.pj.win,S.pj.los,S.pj.fi]`);
  const match = v => { jeu('S.pj.s=M;pjInit();S.pj.q=2'); let r; do r = [...manche(v)]; while (!r[2]); return r[0] > r[1]; };
  assert.equal(match(3), false);
  assert.equal(match(5.5), true);
  assert.match(jeu('maVue()'), /Victoire/);
  jeu('A.mafin()');
  assert.equal(jeu('S.pj.s===M+1'), true);
  jeu('S.comN=1');
  assert.equal(match(4.6), false);
  assert.equal(match(7), true);
});

test('Glaude : une casserole sur deux au début, le risque monte si on insiste et redescend au repos', () => {
  const jeu = chargerJeu(null, { t: 1.8e12, graine: 3 });
  jeu("S=DEF();S.name='t';S.peak=1e6;S.f.gf=1e6;S.mon.gf=1;S.cash=1e9;notify=show=()=>{}");
  assert.equal(jeu('glRisque()'), .5);
  jeu('glLance=()=>{};A.glaude()');
  assert.equal(jeu('CAN.glaude()'), false);
  assert.ok(jeu('glRisque()') > .55);
  jeu('for(let i=0;i<9;i++){S.glCd=0;A.glaude()}');
  assert.equal(jeu('glRisque()'), .8);
  assert.equal(jeu('glHum()'), 3);
  jeu('S.glT-=20*GLREP');
  assert.equal(jeu('glRisque()'), .5);
  assert.ok(jeu('S.cash') < 1e9);
});

test('à la deuxième partie, Enzo a sa chaîne : on ne peut plus l’embaucher, et il écrit', () => {
  for (const [enz, msg] of [["{st:0}", 'rtC'], ["{st:3,way:'aide'}", 'rtA'], ["{st:3,way:'vire'}", 'rtB'], ["{st:6}", 'rtA']]) {
    const jeu = chargerJeu(null, { t: 1.8e12, graine: 5 });
    jeu(`S=DEF();S.name='t';S.av={...AV0};S.peak=2e6;S.f.gf=2e6;S.staff.cousin=1;Object.assign(S.enz,${enz});hideN=show=notify=()=>{};A.leave2();S.cash=1e4`);
    assert.equal(jeu('S.comN'), 1);
    assert.equal(jeu("CAN.staff('cousin')"), false);
    jeu('S.peak=100');
    assert.equal(jeu("['rtA','rtB','rtC'].filter(ripe).join()"), msg);
    for (const g of [1, 3, 25]) assert.ok(jeu(`S.goal=${g};goalSuit();S.goal`) > g, 'objectif dépassé encore affiché');
    assert.ok(jeu('CR[B].f') >= 2e5, 'Banane Studio manque au classement');
  }
  const vieux = chargerJeu(null, { t: 1.8e12, graine: 5 });
  vieux("S=DEF();S.name='t';S.av={...AV0};S.comN=1;S.staff.cousin=1;S.cash=0;const d=JSON.parse(JSON.stringify(S));adopt(d)");
  assert.equal(vieux('S.staff.cousin'), 0);
  assert.equal(vieux('S.cash'), 15);
});

test('les versions : une base commune, puis des écarts à partir de la partie N', () => {
  const jeu = chargerJeu();
  const lu = n => jeu(`S=DEF();S.comN=${n - 1};selon({1:'a',2:'b',4:'d'})`);
  assert.equal([1, 2, 3, 4, 9].map(lu).join(''), 'abbdd');
  jeu("S=DEF();S.peak=100;S.lt={}");
  for (const [n, m] of [[1, ''], [2, 'rtC'], [3, 'rtD'], [4, 'rtF'], [7, 'rtF']])
    assert.equal(jeu(`S.comN=${n - 1};['rtA','rtB','rtC','rtD','rtF'].filter(ripe).join()`), m);
  assert.equal(jeu("S.comN=2;retour();S.feed.length>1&&RETD().length"), 3);
});

test('partie 3 et 4 : dossier de Baby Piscine, chaîne de Maman, IA qui dérive parfois', () => {
  const jeu = chargerJeu(null, { t: 1.8e12, graine: 9 });
  jeu("S=DEF();S.name='t';S.av={...AV0};S.f.gf=1e5;S.peak=1e5;show=notify=()=>{};S.comN=2;versTick(1,now())");
  assert.equal(jeu('S.crisis.k'), 'moi');
  assert.equal(jeu('mamOn()'), false);
  jeu("S.crisis=null;S.comN=3;S.lt.rtM=1;let v=0,d=0;for(let i=0;i<4000;i++){S.play+=1;const a=S.mam>fans();mamTick(1,now());if(a!==(S.mam>fans()))v++};R.v=v");
  assert.ok(jeu('mamOn()') && jeu('R.v') >= 2, 'Maman et toi ne vous doublez jamais');
  assert.equal(jeu("who('mini')"), 'Miniatron 3000');
  const part = jeu("S.staff.mini=1;S.f.sa=1;R.v=0;for(let i=0;i<2000;i++){S.mt=[];auVid();if(S.mt[0].de)R.v++}R.v/2000");
  assert.ok(part > .08 && part < .16, 'dérive ' + part);
  jeu('S.comN=0');
  assert.equal(jeu("who('mini')"), 'Miniaturiste bouche ouverte');
});
