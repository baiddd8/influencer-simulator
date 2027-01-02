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
  a("S.name='vieux';gain('gf',6000);S.seen.fra=1;save()");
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
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=1;S.tr.cousin=1;S.qd.mam=1;S.peak=S.f.gf=9000;S.seen.fform=S.seen.fgh=S.seen.fsa=S.seen.fho=S.seen.fva=1;S.gear.cam=1;S.seen.ova=1;S.staff.stage=1;R.app='home';show=sheet=notify=()=>{};gLibre=()=>1");
  const tours = n => { for (let i = 0; i < n; i++) jeu('S.play=S.gdN+1;gSuite(now())'); };
  tours(4);
  assert.equal(jeu("!!on('ev')||S.msgs.some(m=>m.k==='g_ev')"), false, 'Oxybed attend Envy');
  assert.ok(jeu("S.msgs.filter(m=>m.k==='g_en').length") >= 2, 'Enzo relance');
  assert.equal(jeu('S.enz.ig||0'), 0, 'sa loyauté ne bouge pas');
  jeu('S.seen.fen=1;S.pics=1;S.gear.light=1'); tours(3);
  assert.equal(jeu("S.msgs.some(m=>m.k==='gdL')"), false, 'Maman attend que la chambre soit pleine');
  jeu('S.staff.stage=3'); tours(3);
  assert.ok(jeu("S.msgs.some(m=>m.k==='gdL')"));
  const avant = jeu('S.cash'); jeu("{const m=S.msgs.find(m=>m.k==='gdL');m.a=m.o.findIndex(o=>o[0]===0)}"); tours(4);
  assert.equal(jeu('S.cash') - avant, 500, 'son aide n’est donnée qu’une fois');
  assert.ok(jeu("S.msgs.some(m=>m.k==='g_ev')"));
  assert.equal(jeu("S.msgs.some(m=>m.k==='g_ra'||m.k==='g_ba')"), false, 'Basement et Ratio viennent bien après');
});

test('la capsule ne demande jamais une chose impossible : l’appli est installée et la fonction ouverte', () => {
  const jeu = chargerJeu();
  const applis = ['ra', 'ev', 'va', 'en', 'col', 'fire', 'pj', 'ba', 'brand'];
  for (let n = 0; n <= applis.length; n++) for (const abonnes of [900, 6e3, 12e3, 26e3, 6e4, 2e6]) for (let but = 0; but < 36; but++) {
    jeu(`S=DEF();S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=1;S.staff.stage=1;S.vids=1;S.gear.phone=1;S.gear.cam=1;S.mon.gf=1;S.peak=S.f.gf=${abonnes};S.goal=${but};S.cash=50;for(const k of ['gh','ho','sa','form',...${JSON.stringify(applis.slice(0, n))}])S.seen['f'+k]=1`);
    const o = JSON.parse(jeu('JSON.stringify(hudO())')), ou = { ghc: 'col', form: 'form', light: 'ho', mic: 'ho', cam: 'ho' }[o.a] || o.a;
    if (/^(ra|ev|en|pj|ba|sa|col|form|ho|gh)$/.test(ou)) assert.ok(jeu(`!!on('${ou}')`), `${o.t} : ${ou} n’est pas ouvert (${n} applis, ${abonnes} abonnés, objectif ${but})`);
  }
});

test('une partie bloquée sur la formation d’Enzo repart, et le début garde sa place après un rechargement', () => {
  const a = chargerJeu(); a("S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=1;S.f.gf=S.peak=9000;S.cash=500;S.goal=3;save()");
  const b = chargerJeu(a('JSON.parse(localStorage.getItem("influsim2"))'));
  b('sheet=show=notify=()=>{};gTick(now())'); assert.ok(b("on('form')&&CAN.train('cousin')"));
  b("A.train('cousin')"); assert.ok(b('S.trs.cousin'));
  a('S.seen.gv=1;S.gd=7.3;S.gsk=15000;save()'); const c = chargerJeu(a('JSON.parse(localStorage.getItem("influsim2"))'));
  assert.equal(c('S.gd'), 7.3); assert.equal(c('S.gsk'), 15000);
});

test('au début, une seule quête à la fois : Mamie attend le palier de Goldfish, puis la caméra, et Enzo attend la fin de la mission', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.seen.gv=1;S.staff.cousin=1;S.tr.cousin=1;S.gear.phone=1;S.mon.gf=1;S.gd=7.3;S.seen.fgh=1;S.gdT=S.play=100;S.f.gf=S.peak=3000;R.app='home';show=sheet=notify=()=>{};gLibre=()=>1;gChap1(now());S.play+=300;gChap1(now())");
  assert.equal(jeu('hudG().k'), 'd8a');
  assert.equal(jeu("S.msgs.some(m=>m.k==='gdK')"), false, 'le palier n’est pas atteint : Enzo ne parle pas de Mamie');
  jeu('S.f.gf=S.peak=gPal();S.play+=10;gChap1(now())');
  assert.equal(jeu("S.msgs.filter(m=>m.k==='g_va').length"), 1, 'on approche du dernier du classement : Enzo envoie Vanity');
  assert.equal(jeu('hudG().g'), 'd8v');
  jeu("S.seen.fva=1;A.open('va');R.app='home';S.play+=300;gChap1(now())"); assert.equal(jeu('R.vtab'), 'c');
  assert.equal(jeu('hudG().t'), 'Dépasse Papy Manette');
  assert.equal(jeu("S.msgs.some(m=>m.k==='gdK')"), false, 'pas de Mamie avant de l’avoir dépassé');
  jeu('S.f.gf=S.peak=gRiv().f+1;gChap1(now())');
  assert.equal(jeu("S.msgs.some(m=>m.k==='gdK')"), false, 'la fête d’abord, la chaîne de Mamie après');
  assert.equal(jeu('hudG().k'), 'smam');
  jeu("S.msgs.find(m=>m.k==='mmA').a=0;qStart('mam')"); assert.equal(jeu('hudG().g'), 'qmam');
  jeu("S.play+=300;gChap1(now())"); assert.equal(jeu("S.msgs.some(m=>m.k==='gdK')"), false);
  jeu("S.q=null;S.qd.mam=1;gChap1(now())");
  assert.equal(jeu('hudG().k'), 'd8b');
  jeu("S.msgs.find(m=>m.k==='gdK').a=0;gChap1(now())");
  assert.equal(jeu('hudG().k'), 'd8'); assert.ok(jeu('gSkp()>fans()'), 'le but suivant est plus haut');
  jeu("for(const k of ['gh','sa','ho','va','form'])S.seen['f'+k]=1;S.vids=1;S.gear.cam=1;S.f.gf=S.peak=2e4;S.gd=8;S.gdT=0");
  assert.equal(jeu("ripe('mmA')"), false, 'pas de mission pendant le premier chapitre');
  assert.equal(jeu("ripe('clA')||ripe('chA')"), false, 'le club et le chat attendent Mamie');
  const tours = n => { for (let i = 0; i < n; i++) jeu('S.play=S.gdN+1;gSuite(now())'); };
  jeu("S.gd=10;S.qd={};delete S.lt.mmA;S.msgs=S.msgs.filter(m=>m.k!=='mmA')"); tours(3); /* une partie commencée avant : la fête arrive encore après la caméra */
  assert.equal(jeu("S.msgs.filter(m=>m.k==='mmA').length"), 1);
  assert.equal(jeu('hudS().k'), 'smam');
  assert.equal(jeu("S.msgs.some(m=>m.k==='g_en')"), false, 'Envy attend la fin de la mission');
  jeu("S.msgs.find(m=>m.k==='mmA').a=0;qStart('mam')"); tours(3);
  assert.equal(jeu("S.msgs.some(m=>m.k==='g_en')"), false);
  jeu("S.q=null;S.qd.mam=1;S.qw=0;S.cash=20"); tours(1);
  assert.ok(jeu("S.msgs.some(m=>m.k==='g_en')"));
  assert.equal(jeu("qNew('cha')"), false, 'le chat attend la première photo');
  jeu('S.seen.fen=S.seen.fev=S.seen.oev=S.pics=S.gear.light=1;S.staff.stage=1;S.peak=S.f.gf=1000;S.home=1');
  assert.equal(jeu("!!hudS()||qNew('cha')"), true);
});

test('si Papy Manette est déjà dépassé, le premier rival est le suivant, et SkipAd vient toujours après lui', () => {
  const jeu = chargerJeu();
  for (const [abo, nom] of [[3000, 'Papy Manette'], [9500, 'Baby Piscine']]) {
    jeu(`S=DEF();S.name='t';S.f.gf=S.peak=${abo};gCible()`);
    assert.equal(jeu('gRiv().n'), nom); assert.ok(jeu('gPal()<gRiv().f&&gSkp()>gRiv().f*1.05'));
  }
  jeu("S=DEF();S.f.gf=S.peak=30000;gCible()"); assert.ok(jeu('fans()>gRiv().f&&gSkp()<=5e4'), 'très en avance : pas de rival à 120 000');
});

test('après l’embauche, on regarde Enzo poster tout seul, puis on le forme ; le stagiaire vient après la fête de Mamie', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.seen.gv=S.seen.fgh=S.seen.fhu=1;S.gear.phone=1;S.mon.gf=1;S.gd=7;S.gdT=S.play=100;S.f.gf=S.peak=2500;S.cash=40;show=sheet=notify=()=>{};gLibre=()=>1;R.app='gf';A.staff('cousin');if(S.staff.cousin)throw 1;reEnd('cousin');delete S.trs.cousin;gChap1(now())");
  assert.equal(jeu('S.staff.cousin'), 1); assert.equal(jeu('hudG().k'), 'd7b');
  jeu('S.play+=200;gChap1(now())'); assert.equal(jeu("S.msgs.some(m=>m.k==='g_form')"), false, 'pas de formation avant de l’avoir vu poster');
  jeu("for(let i=0;i<60;i++){S.pot.cousin=1;autoTick(1,now()+i)}"); assert.ok(jeu('S.gev>=GEV')); assert.equal(jeu('hudG().k'), 'd7.3');
  jeu('R.app="home";S.play+=20;gChap1(now())'); assert.ok(jeu("S.msgs.some(m=>m.k==='g_form')"));
  jeu("S.tr.cousin=1;gChap1(now())"); assert.equal(jeu('S.gd'), 8, 'on enchaîne sans demander de stagiaire');
  jeu("S.gd=10;S.vids=1;S.gear.cam=1;S.qd.mam=1;S.f.gf=S.peak=2e4;S.cash=300;for(const k of ['sa','ho','va','form'])S.seen['f'+k]=1;S.play=S.gdN+1;gSuite(now())");
  assert.ok(jeu("S.msgs.some(m=>m.k==='g_csta')")); assert.equal(jeu('hudS().k'), 'ssta'); assert.equal(jeu("price('stage')"), 45);
  jeu('S.play=S.gdN+1;gSuite(now())'); assert.equal(jeu("S.msgs.some(m=>m.k==='g_en')"), false, 'Envy attend le stagiaire');
  jeu('S.staff.stage=1;S.play=S.gdN+1;gSuite(now());S.play=S.gdN+1;gSuite(now())'); assert.ok(jeu("S.msgs.some(m=>m.k==='g_en')"));
});

test('avant 150 000 abonnés, ni marque ni photo volée de Baby Piscine ; après, elles arrivent', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.karma=50;S.staff.cousin=1;S.home=2;S.lt.bpS=1;S.mon.gf=S.mon.sa=S.mon.en=1;show=sheet=notify=()=>{}");
  const essai = n => { jeu(`S.peak=S.f.gf=${n};S.msgs=[];S.used={}`); return jeu("(()=>{const v=new Set;for(let i=0;i<400;i++){S.msgs=[];msg();for(const m of S.msgs)v.add(m.k)}for(const k in STORY){S.msgs=[];if(ripe(k))v.add(k)}return [...v].filter(k=>MK[k].ad||/^bp[A-Z]/.test(k)).length})()"); };
  for (const n of [500, 6000, 50000, 149000]) assert.equal(essai(n), 0, n + ' abonnés');
  assert.equal(jeu("S.peak=16e4;S.msgs=[];S.home=0;ripe('msI')"), false, 'Maman attend le déménagement'); assert.equal(jeu("S.home=1;ripe('msI')"), true);
  assert.equal(jeu("[...vKeys].some(k=>!inconnu(k))"), false, 'pas de sponsor avant la proposition de Maman');
  jeu("push({k:'msI',x:0,o:[[0,0],[1,0],[2,0]]},1);HK.msI();S.home=2");
  assert.equal(essai(160000) > 0, true, 'Baby Piscine');
  assert.equal(jeu("(()=>{S.peak=S.f.gf=3e6;for(let i=0;i<400;i++){S.msgs=[];msg();if(S.msgs.some(m=>MK[m.k].ad))return 1}return 0})()"), 0, 'plus de pub dans les messages');
  jeu("S.peak=S.f.gf=9000;S.msgs=[];push({k:MSG.find(m=>m.ad).k,x:0,o:[[0,0],[1,0],[2,0]]},1);save()");
  assert.equal(chargerJeu(jeu('JSON.parse(localStorage.getItem("influsim2"))'))('S.msgs.length'), 0, 'une offre trop tôt disparaît au chargement');
});

test('Ratio arrive après Basement : Monsieur Sympa invite deux fois, puis son scandale éclate', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=S.staff.stage=S.tr.cousin=1;S.vids=S.pics=S.lives=S.colls=S.home=1;S.gear.cam=S.gear.light=S.gear.mic=S.gear.phone=1;S.qd.mam=1;S.peak=S.f.gf=45000;for(const k of ['form','gh','ho','sa','va','en','ev','col','fire','pj','ba'])S.seen['f'+k]=S.seen['o'+k]=1;for(const c of GCON)S.seen['g'+c[0]]=1;R.app='home';show=sheet=notify=()=>{};gLibre=()=>1");
  const tour = () => jeu('S.play=S.gdN+1;gSuite(now())');
  tour(); assert.equal(jeu("S.msgs[0].k"), 'msA');
  tour(); assert.equal(jeu("S.msgs.some(m=>m.k==='g_ra')"), false, 'on répond d’abord');
  jeu('S.msgs[0].a=2'); tour(); assert.equal(jeu("S.msgs[0].k+S.pr.sy"), 'msA2');
  jeu('S.msgs[0].a=2'); tour(); assert.ok(jeu("S.msgs.some(m=>m.k==='g_ra')"));
  assert.equal(jeu('enzBav()'), false, 'Enzo ne bavarde pas avant la dernière appli');
  jeu("S.seen.fra=S.seen.ora=1;R.app='ra';gTick(now())"); assert.equal(jeu('S.pr.fall'), 1);
  jeu('gTick(now())'); assert.equal(jeu('!!S.crisis'), false, 'on laisse respirer'); assert.equal(jeu('S.feed.length'), 1, 'un seul sujet sur Ratio');
  assert.equal(jeu('enzBav()'), false);
  jeu("R.app='home';S.play+=601;gTick(now())"); assert.ok(jeu('!!S.crisis'), 'bien plus tard, on défend l’œuf');
  assert.equal(jeu('S.msgs[0].k+hudS().k'), 'g_oesoe'); assert.equal(jeu('enzBav()'), true);
});

test('Enzo ne change pas de sujet tant que ce qu’il vient d’annoncer n’est pas fait', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=10;S.staff.cousin=S.tr.cousin=1;S.vids=1;S.gear.cam=S.gear.phone=1;S.qd.mam=1;S.peak=S.f.gf=9000;S.cash=10;for(const k of ['form','gh','ho','sa','va'])S.seen['f'+k]=1;R.app='home';show=sheet=notify=()=>{};gLibre=()=>1");
  const tour = () => jeu('S.play=S.gdN+1;gSuite(now())');
  tour(); assert.equal(jeu('S.msgs[0].k'), 'g_en'); jeu('S.cash=900'); tour(); tour();
  assert.equal(jeu("S.msgs.some(m=>m.k==='g_csta')"), false);
});

test('une vidéo de quête est une vidéo comme une autre : elle prend une place, se coupe, et fait avancer la quête', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.gd=0;S.f.gf=S.peak=3e4;S.f.sa=2000;S.mon.gf=S.mon.sa=1;S.vids=5;S.cash=100;R.app='sa';show=sheet=notify=()=>{};A.haut=()=>{};gDit=()=>{};R.fmt=1;ideas(cur());qStart('tub')");
  jeu("mtAdd({t:'UNE',s:'humour'});A.qvid()");
  assert.equal(jeu('S.mt.length'), 1, 'pas de place : la quête attend');
  assert.equal(jeu('hudQ().s'), 'Attends une place libre');
  jeu('S.mt=[];A.qvid();A.qvid()'); assert.equal(jeu('S.mt.length'), 1); assert.equal(jeu('S.mt[0].qv.k'), 'tub'); assert.equal(jeu('mtPlein()'), true);
  const r = jeu('S.mt[0].r'); jeu('A.cut()'); assert.ok(jeu('S.mt[0].r') < r, 'un appui l’accélère');
  const f = jeu('fans()'); jeu('finish(S.mt[0])');
  assert.equal(jeu('S.mt.length'), 0); assert.equal(jeu('S.q.s'), 1, 'la quête avance'); assert.ok(jeu('fans()') > f);
  /* la quête a changé entre-temps : la vidéo sort, sans faire avancer une autre quête */
  jeu("S.q=null;qStart('tub');A.qvid();S.q=null;qStart('cha');finish(S.mt[0])"); assert.equal(jeu('S.q.s'), 0);
});

test('le quad de Mamie : le prix n’est pas annoncé', () => {
  const jeu = chargerJeu();
  const t = jeu("S=DEF();S.name='t';S.av={...AV0};S.cash=800;push=(m)=>S.msgs.unshift({id:1,at:0,...m});push({k:'mmA',x:0,o:[[0,0],[1,0],[2,0]]});JSON.stringify(optsOf(S.msgs[0]))");
  assert.doesNotMatch(t, /500\s*€/); assert.match(t, /−/);
  assert.equal(jeu('optsOf(S.msgs[0]).filter(o=>!o.can).length'), 0);
  assert.equal(jeu('S.cash=100;optsOf(S.msgs[0]).filter(o=>!o.can).length'), 1);
});

test('SkipAd montre toutes les places de montage dès le début, avec un cadenas par monteur qui manque', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0}");
  const n = (c) => jeu('mtHaut()').split(c).length - 1;
  assert.equal(n('data-a="mtplus"'), 1); assert.equal(n('data-a="mtferm"'), 5);
  jeu('S.staff.monteur=2'); assert.equal(n('data-a="mtplus"'), 3); assert.equal(n('data-a="mtferm"'), 3);
  jeu('S.staff.monteur=5'); assert.equal(n('data-a="mtferm"'), 0);
});
