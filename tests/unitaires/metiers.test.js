const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');
// Fait tourner le jeu `secondes` secondes, comme quand on le laisse ouvert sans rien toucher.
const passer = (jeu, secondes, pas = 1) => jeu(`for(let i=0;i<${secondes / pas};i++){const n=R.toi=now();step(${pas});mtTick(${pas})}`);
const partie = (abo, staff) => `S=DEF();S.name='t';S.av={...AV0};S.trend={p:'gf',e:0};notify=()=>{};gain('gf',${abo});gain('sa',${abo});gain('en',${abo});gain('ba',${abo});for(const p of PK)S.mon[p]=1;S.staff=${JSON.stringify(staff)};`;

test('chaque métier a un geste, une explication et un effet de formation', () => {
  const jeu = chargerJeu();
  jeu(partie(1e6, {}) + 'for(const s of STAFF)S.staff[s[0]]=1');
  assert.ok(jeu("STAFF.every(s=>EMT[s[0]].length>8&&GESL[s[0]]&&GESF[s[0]][1](0)!==GESF[s[0]][1](3))"));
});

test('se former ne baisse jamais le gain d’un geste', () => {
  const jeu = chargerJeu();
  jeu(partie(1e6, {}) + 'for(const s of STAFF)S.staff[s[0]]=3');
  assert.equal(jeu("STAFF.filter(s=>GESN[s[0]]).flatMap(s=>Array.from({length:TMAX(s[0])},(_,L)=>gesG(s[0],L+1)<gesG(s[0],L)*.999&&auT(s[0],L+1)>.71?s[0]+L:'')).filter(Boolean).join()"), '');
});

test('l’équipe rapporte par ses gestes la même chose qu’avant, sans rien perdre', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, { stage: 10 }));
  const avant = jeu('fans()'), prevu = jeu("prodA('stage')") * 600;
  passer(jeu, 600);
  assert.ok(Math.abs((jeu('fans()') - avant) / prevu - 1) < .03);
});

test('les dons du modérateur attendent un live', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, { modo: 5 }));
  passer(jeu, 300);
  const pot = jeu('S.pot.modo'), argent = jeu('S.earned');
  assert.ok(pot > 0);
  jeu("R.live={e:0,v:3,f:0,c:0,p0:10,pool:10};endLive()");
  assert.equal(jeu('S.pot.modo'), 0);
  assert.ok(jeu('S.earned') >= argent + pot * .99);
});

test('un monteur ne prend que tes vidéos, ou celles de la miniaturiste', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, { monteur: 1 }));
  passer(jeu, 60);
  assert.equal(jeu('S.mt.length'), 0, 'sans toi ni miniaturiste, un monteur ne lance rien');
  jeu("mtAdd({i:1,t:'a',s:'humour'});mtAdd({i:1,t:'b',s:'humour'})");
  assert.equal(jeu('S.mt[0].mo'), 1);
  assert.equal(jeu('mtMoi().length'), 1, 'la deuxième est pour toi');
  jeu('finish(S.mt[0],1)');
  passer(jeu, 1);
  assert.equal(jeu('S.mt[0].mo'), 1, 'le monteur libéré prend ta vidéo suivante');
  jeu('finish(S.mt[0],1);S.staff.mini=1');
  passer(jeu, 60);
  assert.equal(jeu('S.mt.length'), 1);
  assert.equal(jeu('S.mt[0].au'), 1);
  assert.equal(jeu('mtPlein()'), false);
});

test('une vidéo à la fois sans monteur, une de plus par monteur, et rien ne ralentit', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, {}) + "mtAdd({i:1,t:'a',s:'humour'})");
  assert.equal(jeu('mtPlein()'), true, 'sans monteur, une seule');
  const r = jeu('S.mt[0].r'); jeu('mtTick(1)'); assert.ok(Math.abs(jeu('S.mt[0].r') - (r - 1)) < 1e-9);
  jeu("S.staff.monteur=2;S.nomo.monteur=0;mtPrend()");
  assert.equal(jeu('mtPlein()'), false);
  jeu("mtAdd({i:1,t:'b',s:'humour'})"); assert.equal(jeu('mtPlein()'), false);
  jeu("mtAdd({i:1,t:'c',s:'humour'})"); assert.equal(jeu('mtPlein()'), true, '2 chez les monteurs, 1 chez toi');
  const q = jeu('S.mt[0].r'); jeu('mtTick(1)'); assert.ok(Math.abs(jeu('S.mt[0].r') - (q - 1)) < 1e-9, 'trois montages, même vitesse');
});

test('à la fin de l’heure, Genhar signe les offres oubliées, jamais les louches', () => {
  const jeu = chargerJeu();
  jeu(partie(3e5, { agent: 1 }) + "S.seen.msI=1;S.cote=50;S.sp=spNeuf([0,1,2]);S.sp.o.forEach(o=>o.l=1);const c0=S.cash,o0=S.sp.o;S.sp.t=now()-SPH-5;globalThis.Z={c0,o0};spTemps(now())");
  assert.ok(jeu('Z.o0[0].s>0&&Z.o0[1].s>0')); assert.equal(jeu('Z.o0[2].s'), 0);
  assert.ok(jeu('S.cash>Z.c0')); assert.equal(jeu('S.sp.v'), 2); assert.equal(jeu('S.sp.h.length'), 0, 'ce qu’il signe ne bloque rien');
});

test('le community manager publie sur Envy, et ne répond à personne', () => {
  const jeu = chargerJeu();
  jeu("S.name='t';S.peak=2e6;for(const p of PK)S.f[p]=5e5;S.staff={cm:2};S.msgs=[];msg('fan1');S.msgs[0].at=now()-9e6;R.au={};R.toi=now();");
  const avant = jeu('S.f.en');
  jeu("for(let i=0;i<60;i++){pots(1);autoTick(1)}");
  assert.ok(jeu('S.f.en') > avant);
  assert.ok(jeu('S.posts.length') >= 1);
  assert.equal(jeu('S.msgs.find(m=>m.k==="fan1").a'), null);
});

test('une ancienne partie garde ses vidéos en cours', () => {
  const jeu = chargerJeu();
  jeu("S.name='t';S.av={...AV0};gain('sa',2e6);const d=JSON.parse(JSON.stringify(S));delete d.mt;d.ch=[{...newCh(),p:{i:1,r:80,t:'vieille',s:'humour',c:0}}];adopt(d)");
  assert.equal(jeu('S.mt.length'), 1);
  assert.equal(jeu('S.mt[0].t'), 'vieille');
});

test('sans patron pendant 3 minutes, l’équipe travaille moitié moins', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, { modo: 5 }));
  jeu('R.toi=now();pots(10)');
  const avec = jeu('S.pot.modo');
  jeu('S.pot={};R.toi=now()-4*6e4;pots(10)');
  assert.ok(Math.abs(jeu('S.pot.modo') / avec - .5) < .01);
});

test('jamais plus de cinq monteurs, et les parties qui en avaient plus sont remboursées', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.home=5;S.cash=1e9;S.peak=1e6;S.staff.monteur=5");
  assert.equal(jeu("CAN.staff('monteur')"), false);
  const vieux = chargerJeu({ ...JSON.parse(jeu('JSON.stringify(DEF())')), name: 't', staff: { monteur: 12 }, cash: 0, t: Date.now() });
  assert.equal(vieux('S.staff.monteur'), 5);
  assert.ok(vieux('S.cash') > 0);
});

test('le lien collé dans le groupe ouvre le produit demandé', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.pj.i=2;S.name='t';S.peak=5e5;S.staff={stage:3,monteur:1,photo:1};S.wish={k:'caf',at:0,g:0};stu([...WISH.caf[0],lienS('caf')])");
  assert.match(jeu('gHtml(S.msgs[0].tx)'), /data-a="voir:caf"/);
  assert.match(jeu('demC()'), /id="o-caf"/);
  assert.doesNotMatch(jeu('gTxt(S.msgs[0].tx)'), /caf:/);
  jeu('S.off.caf=1');
  assert.match(jeu('gHtml(S.msgs[0].tx)'), /Livré/);
});

test('un créateur ne repropose pas de collab pendant ni juste après la vôtre', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';gain('gf',1e6);startCol(4,'défi','x')");
  assert.equal(jeu('relance(4)'), false);
  jeu('colEnd(S.cols[0],1);S.apq=[];S.msgs=[]');
  assert.equal(jeu('relance(4)'), false);
  jeu('S.der[4]=now()-COLCD-1');
  assert.equal(jeu('relance(4)'), true);
  jeu("S.apq=[{k:Object.keys(MK).find(k=>MK[k].cr===4),at:0}]");
  assert.equal(jeu('relance(4)'), false);
});

test('les quatre profils du bilan se dessinent avec toutes les coupes', () => {
  const jeu = chargerJeu();
  for (const c of ['casquette', 'couettes', 'bonnet'])
    for (const k of jeu('Object.keys(ART.PROFILS)'))
      assert.doesNotMatch(jeu(`ART.profil({...AV0,cheveux:'${c}'},'${k}')`), /undefined|NaN/);
});

test('un déménagement ne change pas le décor des vidéos déjà tournées', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, {}) + "S.home=1;mtAdd({i:1,t:'a',s:'humour'});startCol(0,'humour','c');S.home=3");
  assert.equal(jeu('S.mt[0].h'), 1);
  assert.equal(jeu('S.cols[0].h'), 1);
  jeu('adopt(JSON.parse(JSON.stringify(S)))');
  assert.equal(jeu('S.mt[0].h'), 1);
  assert.equal(jeu('S.cols[0].h'), 1);
  jeu('finish(S.mt[0],1)');
  assert.equal(jeu('S.vlist[0].h'), 1);
});

test('une collab passe aussi par un monteur libre, avant tes autres vidéos', () => {
  const jeu = chargerJeu();
  jeu(partie(1e5, { monteur: 1 }) + "startCol(0,'humour','c');mtAdd({i:1,t:'a',s:'humour'})");
  assert.equal(jeu('S.cols[0].mo'), 1);
  assert.equal(jeu('mtMoi().length'), 1);
  assert.equal(jeu('mtLibre()'), 0);
  jeu('colEnd(S.cols[0],1)');
  passer(jeu, 1);
  assert.equal(jeu('S.mt[0].mo'), 1);
});
