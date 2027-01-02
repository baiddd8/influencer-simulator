const test = require('node:test');
const assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');
const DEB = "S=DEF();S.name='t';S.av={...AV0};S.f.gf=S.peak=6e5;S.mon.gf=S.mon.sa=1;S.seen.msI=1;S.cote=40;S.staff={cousin:1,stage:3};show=sheet=notify=()=>{};";
const neuf = () => { const jeu = chargerJeu(); jeu(DEB); return jeu; };

test('sponsors : trois offres par heure, payées tout de suite, et une seule fournée après une absence', () => {
  const jeu = neuf(); jeu('spTemps(now())'); assert.equal(jeu('S.sp.o.length'), 3);
  jeu("S.sp=spNeuf([2,1,3]);S.sp.o.forEach(o=>o.l=0)"); const c = jeu('S.cash'), f = jeu('fans()');
  const g = jeu('spSigne(S.sp.o[0]).c'); assert.ok(Math.abs(jeu('S.cash') - c - g) < 1); assert.ok(jeu('fans()') < f, 'un louche fait perdre des abonnés');
  jeu("S.sp.t-=8*36e5;spTemps(now())"); assert.equal(jeu('S.sp.v'), 2); assert.ok(jeu('now()-S.sp.t') < 36e5);
});

test('louche et sérieux se bloquent, cette heure et la suivante ; Envy ouvre ses exclusivités', () => {
  const jeu = neuf(); jeu("S.sp=spNeuf([0,2,3]);S.sp.o.forEach(o=>o.l=1);spSigne(S.sp.o[1])");
  assert.match(jeu('spVerrou(S.sp.o[0])[1]'), /Landfill/); jeu('S.sp.v++'); assert.ok(jeu('spVerrou(S.sp.o[0])')); jeu('S.sp.v++'); assert.equal(jeu('spVerrou(S.sp.o[0])'), null);
  assert.equal(jeu('spVerrou(S.sp.o[2])'), null); jeu('S.cote=10'); assert.match(jeu('spVerrou(S.sp.o[2])[1]'), /Envy/);
});

test('les VPN : Boréal paie le double de Paranoïa, et signer l’un ferme l’autre', () => {
  const jeu = neuf(); const r = jeu("spGain(0,4).c/spGain(2,4).c"); assert.ok(Math.abs(r - 2) < .01);
  jeu("S.sp=spNeuf([2,0,1]);S.sp.o[0].l=4;S.sp.o[1].l=4;spSigne(S.sp.o[0]);S.sp.h=[]");
  assert.match(jeu('spVerrou(S.sp.o[1])[1]'), /^Bloqué par Parano/);
  assert.equal(jeu("(()=>{S.sp.vu=1;for(let i=0;i<300;i++)if(spTire([0])[0].l===4)return 1;return 0})()"), 0);
});

test('les contrats longue durée passent par Genhar ; un jeu rival fait perdre 10 % à Cabane', () => {
  const jeu = neuf(); jeu("S.f.gf=S.peak=3e6;S.cans=9");
  const mur = () => jeu("['caA','amA','cbA','saA'].filter(k=>STORY[k][1]()).join()");
  assert.equal(mur(), ''); jeu('S.staff.agent=1'); assert.equal(mur(), 'caA,amA,cbA,saA');
  jeu('S.pr.bo=1'); assert.equal(mur(), 'caA,saA', 'avec sa propre boisson, les autres n’écrivent plus');
  jeu('S.code={l:1,p:0};codeUp(-1)'); assert.ok(Math.abs(jeu('codeV()') - .3) < 1e-9);
  jeu("HK.saA({},0)"); assert.equal(jeu('S.deal.co'), .18); assert.ok(jeu('!!S.spec')); assert.equal(jeu("STORY.saA[1]()"), false);
  assert.deepEqual(jeu("[0,2,4,6].map(n=>{S.game=null;S.lives=n;return gameK()}).join()"), 'ca,ca,co0,ca');
});

test('la vidéo d’une soirée de marque passe par une place de montage, et survit au rechargement', () => {
  const jeu = neuf(); jeu("S.f.sa=2000;S.vids=5;S.spec={t:1,e:now()+9e5};A.haut=()=>{};A.special()");
  assert.equal(jeu('S.mt.length'), 1); assert.equal(jeu('S.spec'), null); jeu('adopt(JSON.parse(JSON.stringify(S)))');
  jeu('finish(S.mt[0])'); assert.equal(jeu('S.mt.length'), 0); assert.match(jeu('S.vlist[0].t'), /FUNTIME/);
});

test('les sponsors survivent au rechargement, et une ancienne partie garde ses contrats', () => {
  const jeu = neuf(); jeu("S.sp=spNeuf([2,0,1]);spSigne(S.sp.o[0]);S.code={l:-1,p:0};S.deal={am:.1,co:.18};S.pr.cons=0");
  const a = jeu('JSON.stringify(S.sp)'); jeu('adopt(JSON.parse(JSON.stringify(S)))'); assert.equal(jeu('JSON.stringify(S.sp)'), a);
  assert.equal(jeu('S.code.l'), -1); assert.equal(jeu('spLongs().map(x=>x[0]).join()'), 'Cabane Royale,Amen,Mega Box');
  jeu("{const d=JSON.parse(JSON.stringify(S));delete d.sp;d.deal={np:.12};adopt(d)}spTemps(now())");
  assert.equal(jeu('S.sp.vpn'), 'npA'); assert.ok(jeu("spLongs().some(x=>x[0]==='Boréal VPN')"));
});

test('les sponsors s’ouvrent à 20 000 abonnés : le message de Maman suffit, même sans réponse ni déménagement', () => {
  const jeu = neuf(); jeu("S.seen={};S.staff={cousin:1};S.home=0;S.f.gf=S.peak=19999;S.msgs=[1,2,3,4].map(i=>({id:'x'+i,k:'fan1',a:null,x:0,o:[[0,0]],at:0}));spTemps(now())");
  assert.equal(jeu('spOn()'), false); assert.equal(jeu("S.msgs.some(m=>m.k==='msI')"), false);
  jeu('S.f.gf=S.peak=2e4;spTemps(now())'); assert.equal(jeu('S.msgs[0].k+S.msgs[0].x+S.msgs[0].a'), 'msI1null'); assert.equal(jeu('S.sp'), null, 'un petit temps avant les offres');
  jeu('S.lt.msI-=26e3;spTemps(now())'); assert.equal(jeu('S.sp.o.length'), 3);
  jeu('S.gd=10'); assert.ok(jeu("(()=>{for(let i=0;i<200;i++)if(spTire().some(o=>o.b===3))return 0;return 1})()"), 'pas d’exclusivité Envy sans Envy');
});
