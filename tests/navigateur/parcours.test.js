// Ouvre le vrai jeu sur un écran de téléphone et vérifie les gestes essentiels.
const test = require('node:test'), assert = require('node:assert/strict');
const fs = require('fs'), http = require('http'), path = require('path'), { chromium } = require('playwright');
const { chargerJeu } = require('../charger');
const racine = path.join(__dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
let adresse, serveur;

let nav;
test.before(async () => {
  // Un petit serveur, comme sur GitHub Pages : en ouvrant le fichier directement, la sauvegarde du navigateur est moins fiable.
  serveur = http.createServer((q, r) => {
    const f = path.join(racine, path.normalize(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
    if (!f.startsWith(racine) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    r.end(fs.readFileSync(f));
  });
  await new Promise(ok => serveur.listen(0, '127.0.0.1', ok));
  adresse = `http://127.0.0.1:${serveur.address().port}/`;
  nav = await chromium.launch();
});
test.after(async () => { await nav?.close(); serveur?.closeAllConnections(); serveur?.close(); });

async function ouvrir(partie) {
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'fr-FR' });
  const page = await ctx.newPage(), erreurs = [];
  page.on('pageerror', e => erreurs.push(e.message));
  if (partie) await page.addInitScript(p => { if (!localStorage.influsim2) localStorage.influsim2 = p; }, JSON.stringify(partie));
  await page.goto(adresse);
  return { page, erreurs, clic: s => page.evaluate(s => document.querySelector(s).click(), s) };
}
function partieAvancee() {
  const jeu = chargerJeu();
  jeu("S.name='testeur';gain('gf',5e5);gain('sa',7e5);gain('en',3e5);gain('ba',1e5);S.cash=9e4;S.staff={cousin:1,stage:9,monteur:9};S.home=2;S.plq=4;S.goal=9;S.pr.fall=1;S.av={...AV0};save()");
  return JSON.parse(jeu.memoire.get('influsim2'));
}

// le tout début : Enzo parle de l'œuf, puis envoie le lien de Goldfish
async function goldfish(page, clic) {
  await clic('.app[data-a="open:gh"]');
  if (await page.locator('[data-a^="thread:"]').count()) await clic('[data-a^="thread:"]');
  for (const k of ['gdE', 'gdF']) {
    await page.waitForFunction(`!R.anim&&S.msgs.find(m=>m.id===R.thread)?.k==='${k}'&&!!document.querySelector('[data-a="answer:0"]')`, null, { timeout: 15000 });
    await clic('[data-a="answer:0"]');
  }
  await page.waitForSelector('[data-a="glien:g_gf"]', { timeout: 15000 });
  await clic('[data-a="glien:g_gf"]');
  await page.waitForFunction("gOn('gf')", null, { timeout: 9000 });
  await clic('[data-a="glien:g_gf"]');
  assert.equal(await page.evaluate('R.app'), 'oeuf');
}

test('une nouvelle partie démarre et Goldfish fait gagner des abonnés', async () => {
  const { page, erreurs, clic } = await ouvrir();
  await clic('[data-a=unlock]');
  assert.equal(await page.locator('.home .app').count(), 2, 'Ghosted et Réglages au début');
  await goldfish(page, clic);
  await clic('[data-a=oelike]');
  await clic('.rail [data-a=oecom]');
  await clic('[data-a=oeecrit]');
  await clic('[data-a=oecompte]');
  await clic('.perso [data-a="peH"]');
  await clic('.perso [data-a="peO"]');
  await clic('.setup .btn.big');
  await clic('[data-a=oefilme]');
  assert.equal(await page.evaluate('R.app'), 'gf');
  const abonnes = () => page.evaluate('S.f.gf');
  const avant = await abonnes();
  const zone = await page.locator('[data-tap]').first().boundingBox();
  for (let i = 0; i < 5; i++) { await page.touchscreen.tap(zone.x + zone.width / 2, zone.y + zone.height / 2); await page.waitForTimeout(80); }
  assert.ok(await abonnes() > avant, 'les appuis ne rapportent rien');
  assert.deepEqual(erreurs, []);
});

test('le premier chapitre avance étape par étape, avec un seul endroit pour tout : Ghosted', async () => {
  const { page, erreurs, clic } = await ouvrir();
  const lien = async k => { await page.waitForFunction(`S.msgs.some(m=>m.k==='g_${k}')`, null, { timeout: 9000 }); await page.evaluate("A.fil('Enzo');0"); await page.waitForSelector(`[data-a="glien:g_${k}"]`); await clic(`[data-a="glien:g_${k}"]`); };
  const installer = async (e, k) => { await lien(e); await page.waitForFunction(`gOn('${k}')&&!!document.querySelector('[data-a="glien:g_${e}"]')`, null, { timeout: 9000 }); await clic(`[data-a="glien:g_${e}"]`); assert.equal(await page.evaluate('R.app'), k); };
  await page.evaluate("R.fast=1;S.msgs[0].a=0;S.name='lea';S.av={...AV0};S.taps=20;S.f.gf=S.peak=600;S.play=60;S.gdT=1;show('gf');0");
  await page.waitForFunction('S.gd===3');
  await page.waitForFunction("/Fais-toi payer/.test(document.getElementById('hud').innerText)", null, { timeout: 9000 }); /* l'objectif est dans la capsule du haut */
  assert.equal(await page.evaluate("!!on('va')||S.msgs.some(m=>m.k==='g_7')"), false, 'Vanity arrive bien plus tard');
  assert.equal(await page.evaluate("monOk('gf')"), false);
  await page.evaluate("S.f.gf=S.peak=2100;0");
  await page.waitForSelector('.gf .mon.ok.tombe'); await page.waitForTimeout(700); await clic('[data-a="monet:gf"]'); /* la carte tombe toute seule */
  assert.equal(await page.locator('#modal .sheet').count(), 0);
  await page.evaluate('closeS();0'); await page.waitForFunction('S.gd===4');
  await page.evaluate('S.play+=60;0');
  await page.waitForSelector('[data-pan]');
  const z = await page.locator('[data-pan]').boundingBox();
  for (let i = 0; i < 17; i++) await page.touchscreen.tap(z.x + z.width / 2, z.y + z.height / 2);
  await page.waitForSelector('.ntf[data-a="fil:Maman"]', { timeout: 9000 }); await clic('.ntf[data-a="fil:Maman"]');
  await page.waitForSelector('[data-a="answer:0"]', { timeout: 12000 }); await clic('[data-a="answer:0"]');
  await page.waitForFunction('S.gd===6&&S.cash>=100', null, { timeout: 12000 });
  await installer(6, 'ho'); assert.equal(await page.locator('.pd.gpr [data-a="gear:phone"]').count(), 1); await clic('[data-a="gear:phone"]');
  await page.waitForFunction('S.gd===7'); await clic('#homebar'); await page.evaluate('S.play+=30;0');
  await installer(3, 'hu'); await clic('[data-a="staff:cousin"]');
  // on regarde d'abord Enzo poster tout seul, puis on le forme. Le stagiaire et SkipAd ne sont pas encore là
  await page.waitForFunction('S.gd===7.3'); assert.equal(await page.evaluate("huPeut('stage')"), false);
  await page.evaluate("closeS();show('gf');0"); await page.waitForFunction("H.k==='d7b'", null, { timeout: 9000 });
  const vus = await page.evaluate('S.gev'); await page.waitForFunction(v => S.gev > v, vus, { timeout: 9000 });
  await page.evaluate('S.gev=GEV;0'); await page.waitForFunction("H.k==='d7.3'", null, { timeout: 9000 }); await page.waitForTimeout(700);
  assert.match(await page.innerText('#huq'), /Forme Enzo/); await page.evaluate("S.play+=30;A.glien('g_form');0");
  await clic('[data-a="train:cousin"]'); await page.waitForFunction('S.gd===8'); assert.equal(await page.evaluate("gOn('sa')"), false);
  await page.waitForFunction('S.gd===8'); await page.evaluate('closeS();0'); await clic('#homebar'); await page.evaluate('S.play+=60;0');
  assert.equal(await page.evaluate('hudG().k'), 'd8a'); await page.evaluate('S.play+=10;S.f.gf=S.peak=gPal();0'); await installer('va', 'va');
  assert.equal(await page.evaluate("R.vtab+hudG().k"), 'cd8r'); await clic('#homebar'); await page.evaluate('S.play+=10;S.f.gf=S.peak=gRiv().f+1;0');
  /* la fête de Mamie : le groupe, mille vidéos, puis elle devient virale */
  await page.waitForFunction("S.msgs.some(m=>m.k==='mmA')"); await page.evaluate("A.filG();0");
  await page.waitForSelector('[data-a="answer:0"]', { timeout: 20000 }); await clic('[data-a="answer:0"]');
  await page.waitForFunction("S.q?.k==='mam'", null, { timeout: 12000 }); await page.evaluate("show('gf');0");
  await page.waitForFunction("/Filme la fête/.test(document.getElementById('hud').innerText)", null, { timeout: 9000 });
  await page.evaluate('S.taps+=1000;0'); await page.waitForFunction("S.msgs.some(m=>m.k==='mmB')", null, { timeout: 9000 });
  await page.evaluate("show('gh');A.thread(S.msgs.find(m=>m.k==='mmB').id);0"); await page.waitForSelector('[data-a="answer:0"]', { timeout: 20000 }); await clic('[data-a="answer:0"]');
  await page.waitForFunction('S.qd.mam===1', null, { timeout: 15000 }); await page.evaluate("closeS();show('home');S.play+=10;0");
  await page.waitForFunction("S.msgs.some(m=>m.k==='gdK')", null, { timeout: 9000 }); await page.evaluate("A.fil('Enzo');0");
  await page.waitForSelector('[data-a="answer:0"]', { timeout: 12000 }); await clic('[data-a="answer:0"]');
  await page.waitForFunction('!!S.seen.gmam', null, { timeout: 12000 });
  await page.evaluate("show('gf');0"); await page.waitForFunction("/SkipAd/.test(document.getElementById('hud').innerText)", null, { timeout: 9000 }); /* la quête d'avant est fêtée, puis l'objectif SkipAd arrive */
  assert.equal(await page.evaluate("S.msgs.some(m=>m.k==='g_8')"), false);
  await page.evaluate('S.f.gf=S.peak=gSkp()+100;S.play+=30;0');
  await installer(8, 'sa'); await clic('[data-a^="film:"]');
  assert.equal(await page.locator('.player').count(), 1, 'après le choix, on revient au fil avec le montage');
  await page.evaluate('finish(S.mt[0]);0'); await page.waitForFunction('S.gd===9');
  await clic('#homebar'); await page.evaluate('S.play+=300;0'); await page.waitForFunction('S.gd===10');
  assert.deepEqual(erreurs, []);
});

test('le premier drama est celui de l’œuf, et les tiens arrivent par un message d’Enzo', async () => {
  const { page, erreurs, clic } = await ouvrir();
  await page.evaluate("storyTick=()=>{};S.name='lea';S.av={...AV0};S.gd=10;S.seen.gv=1;S.staff.cousin=1;S.f.gf=S.peak=4200;for(const k of ['gh','sa','ho','va','form','ra'])S.seen['f'+k]=1;S.gdN=S.play+999;S.plq=9;A.open('ra');0");
  await page.waitForFunction("S.crisis?.k==='oeuf'");
  assert.match(await page.locator('.dra').innerText(), /ŒUF/);
  await page.evaluate('Math.random=()=>.5;0'); await clic('[data-a="dre:V"]');
  await page.waitForFunction('!S.crisis', null, { timeout: 12000 });
  await page.evaluate("closeS();show('home');drStart('buzz',{b:0});0");
  assert.equal(await page.locator('.goal.bad').count(), 0, 'plus de carte de drama sur l’accueil');
  assert.equal(await page.evaluate("S.msgs[0].k"), 'g_dr');
  await page.evaluate("A.fil('Enzo');0"); await clic('[data-a="glien:g_dr"]');
  assert.equal(await page.evaluate('R.app'), 'ra');
  assert.deepEqual(erreurs, []);
});

test('tout effacer relance le début guidé', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate('A.wipe2();0');
  assert.equal(await page.locator('.home .app').count(), 2);
  await page.reload();
  assert.deepEqual(await page.evaluate('[S.gd,S.name]'), [1, '']);
  await clic('[data-a=unlock]'); await clic('.app[data-a="open:gh"]');
  assert.equal(await page.evaluate("S.msgs[0].k"), 'gdE');
  assert.deepEqual(erreurs, []);
});

test('toutes les applis s’ouvrent sans erreur et tiennent dans l’écran', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await clic('[data-a=unlock]');
  for (const app of ['gf', 'sa', 'en', 'ba', 'hu', 'ho', 'gh', 'ra', 'va', 'ev', 'pj', 'se']) {
    await clic('#homebar');
    await clic(`.app[data-a="open:${app}"]`);
    await page.waitForTimeout(400);
    assert.equal(await page.evaluate('R.app'), app);
    assert.notEqual(await page.evaluate('getComputedStyle(document.body).backgroundColor'), 'rgb(232, 85, 61)', `${app} laisse une bande orange en bas`);
    assert.ok(await page.evaluate('document.documentElement.scrollWidth') <= 390, `${app} dépasse de l'écran`);
  }
  assert.deepEqual(erreurs, []);
});

test('la partie est toujours là après avoir fermé et rouvert', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("S.cash=123456;save()");
  await page.reload();
  assert.equal(await page.evaluate('S.name'), 'testeur');
  assert.ok(await page.evaluate('S.cash') >= 123456);
  assert.deepEqual(erreurs, []);
});

test('la capsule du haut reste sur tous les écrans, sans cacher les titres, et passe toute seule au bleu puis à la suite', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';S.crisis=null;S.q=null;S.gd=0;storyTick=()=>{};notify=()=>{};R.q=[];hideN();0"); await page.waitForTimeout(700);
  for (const app of ['home', 'gf', 'sa', 'en', 'ba', 'hu', 'ho', 'gh', 'ra', 'va', 'ev', 'pj', 'se', 'lock']) {
    const r = await page.evaluate(a => { document.getElementById('modal').innerHTML = ''; show(a); const h = document.querySelector('#hud .ob').getBoundingClientRect(), t = document.querySelector('#view .head'); return { haut: h.height, dessus: !document.getElementById('hud').hidden && getComputedStyle(document.getElementById('hud')).pointerEvents === 'none', titre: t ? t.getBoundingClientRect().top - h.bottom : 0 }; }, app);
    assert.ok(r.haut >= 50 && r.dessus, app + ' : capsule absente'); assert.ok(r.titre >= 0, app + ' : titre caché');
  }
  await page.evaluate("show('ho');S.goal=10;S.pics=6;H.blue=0;paint();0");
  await page.waitForFunction("H.k==='g10'"); await page.waitForTimeout(700);
  assert.match(await page.innerText('#hud'), /Prends 8 photos/); assert.match(await page.innerText('#hud'), /6\/8/);
  await page.evaluate('S.pics=8;S.cash=1e4;0');
  await page.waitForSelector('#hud.ok'); assert.match(await page.innerText('#hud'), /C’est fait/);
  await page.waitForSelector('#hud:not(.ok)'); await page.waitForTimeout(700);
  assert.ok(await page.evaluate('S.goal') > 10); assert.equal(await page.locator('#huq>span').count(), 1, 'l’ancienne quête est restée');
  await page.evaluate("S.goal=11;S.home=0;S.q=null;S.pj.s=-1;S.defi=null;0"); await page.waitForFunction("H.k==='g11'"); await page.waitForTimeout(700);
  assert.equal(await page.locator('#hud .ob button:not(.ntf)').count(), 0, 'la capsule n’a pas de bouton');
  /* une notification étire la capsule, puis elle reprend sa forme */
  const haut = () => page.evaluate("document.getElementById('hob').offsetHeight"); const h0 = await haut();
  await page.evaluate("R.q=[['@enzo','Enzo','Une notification assez longue pour prendre deux lignes dans la capsule du haut.','ev']];nextN()"); await page.waitForTimeout(800);
  assert.ok(await haut() > h0 + 10); assert.equal(await page.evaluate("getComputedStyle(document.querySelector('#hud .ntf>:first-child')).borderRadius"), '50%');
  await clic('#hud .ntf'); assert.equal(await page.evaluate('R.app'), 'ev'); await page.waitForFunction(h => document.getElementById('hob').offsetHeight === h, h0, { timeout: 4000 });
  assert.deepEqual(erreurs, []);
});

test('dans Goldfish, une notification ne cache pas « Activer la monétisation »', async () => {
  const { page } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('gf');notify('gh','Maman','Tu dors ?')");
  await page.waitForTimeout(500);
  const dessus = await page.evaluate(() => {
    const r = document.querySelector('.mon.ok .btn').getBoundingClientRect();
    return !!document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2).closest('.mon');
  });
  assert.ok(dessus);
});

test('on peut quitter et activer la monétisation avec un doigt encore posé sur Goldfish', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('gf')");
  const cdp = await page.context().newCDPSession(page);
  const milieu = async s => { let b = null; for (let i = 0; !b && i < 20; i++) { b = await page.locator(s).first().boundingBox(); if (!b) await page.waitForTimeout(50); } /* l'écran peut se redessiner juste à cet instant */ return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
  const deuxiemeDoigt = async cible => {
    const a = { x: 195, y: 400, id: 1 }, b = { ...(await milieu(cible)), id: 2 };
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [a] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [a, b] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [a] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(500);
  };
  await deuxiemeDoigt('.mon.ok .btn');
  assert.equal(await page.evaluate('S.mon.gf'), 1);
  await page.evaluate("document.getElementById('modal').innerHTML='';show('gf')");
  await deuxiemeDoigt('#homebar');
  assert.equal(await page.evaluate('R.app'), 'home');
  assert.deepEqual(erreurs, []);
});

test('sur un iPhone à encoche, le haut coloré descend jusque sous le titre', async () => {
  const { page } = await ouvrir(partieAvancee());
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, bottom: 34 } });
  for (const [app, fond] of [['gh', 127], ['ho', 127], ['hu', 169]]) {
    await page.evaluate(a => show(a), app);
    const [bas, image] = await page.evaluate(() => [document.querySelector('.head').getBoundingClientRect().bottom, getComputedStyle(document.querySelector('.screen')).backgroundImage]);
    assert.match(image, new RegExp(`${fond + 59}px`), app);
    assert.ok(bas <= fond + 59, `${app} : le titre dépasse`);
  }
});

test('sur SkipAd, on tourne une vidéo et on voit le temps restant comme sur un lecteur', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('sa')");
  await clic('.idee[data-a^="film:"]');
  await page.waitForTimeout(500);
  assert.match(await page.locator('.player .tps').innerText(), /^\d+:\d\d$/);
  const avant = await page.evaluate('mtSel().r');
  await page.locator('.player').tap();
  assert.ok(await page.evaluate('mtSel().r') < avant - 0.2, 'taper ne raccourcit pas le montage');
  assert.deepEqual(erreurs, []);
});

test('les créateurs s’invitent depuis SkipAd, une fois la fonction ouverte', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';S.peak=6000;S.f={gf:6000,sa:1500,en:0,ba:0};show('sa')");
  assert.equal(await page.locator('[data-a="creators"]').count(), 0);
  await page.evaluate("S.peak=10000;show('sa')");
  await clic('[data-a="creators"]');
  assert.ok(await page.locator('[data-a^="invite:"]').count() > 0);
  await page.evaluate("colPret(0,'humour','A DEUX');demande(0,'A DEUX','D’ACCORD.')");
  assert.ok(await page.locator('[data-a="colgo:0"]').count() === 1, 'la vidéo attend dans la liste');
  assert.deepEqual(erreurs, []);
});

test('sponsors : verrouillés, puis trois offres de la même taille, signées ou bloquées', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';S.peak=6000;S.staff.agent=0;S.sp=null;storyTick=drTick=()=>{};show('gh')");
  await clic('[data-a="gtab:s"]');
  assert.equal(await page.locator('.spo').count(), 0); assert.doesNotMatch(await page.locator('.verrou').innerText(), /\d/);
  await page.evaluate("S.peak=S.f.gf=6e5;S.seen.msI=1;S.cote=42;S.sp=spNeuf([0,2,3]);S.sp.o.forEach(o=>o.l=1);show('gh')");
  const hauts = () => page.evaluate("[...new Set([...document.querySelectorAll('.spo')].map(e=>e.offsetHeight))].join()");
  assert.equal(await page.locator('.spo').count(), 3); assert.equal(await hauts(), '212');
  const avant = await page.evaluate('S.cash');
  await clic('[data-a="spS:1"]');
  assert.ok(await page.evaluate('S.cash') > avant); assert.equal(await page.locator('.sig').count(), 1);
  assert.match(await page.locator('.fer').innerText(), /Incompatible avec Landfill Mode/); assert.equal(await hauts(), '212');
  /* aucune marque ne dépasse de sa carte, même sur un petit téléphone */
  await page.setViewportSize({ width: 360, height: 760 });
  const trop = await page.evaluate("(()=>{const r=[];S.code={l:5,p:0};for(const f of[16e4,3e9]){S.peak=S.f.gf=f;for(let b=0;b<4;b++)for(let l=0;l<SPB[b].m.length;l++)for(const h of[[],[{b:0,l:2,v:1},{b:2,l:3,v:1}]]){S.sp=spNeuf([b]);S.sp.o[0].l=l;S.sp.h=h;show('gh');const e=document.querySelector('.spo'),q=e.querySelector('p').getBoundingClientRect(),z=e.querySelector('.spb').getBoundingClientRect();if(z.top<q.bottom-1||e.offsetHeight!==212||e.scrollHeight>212)r.push(spK(b,l)+Math.round(z.top-q.bottom))}}return r})()");
  assert.deepEqual(trop, []);
  assert.deepEqual(erreurs, []);
});

test('les onglets glissent dans le sens où l’on va, sans rejouer l’ouverture de l’appli', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('va')");
  const vers = async o => { await clic(`[data-a="vtab:${o}"]`); return page.evaluate("[document.querySelector('.screen>.list').className, !!document.querySelector('.screen.in')]"); };
  await vers('n'); await page.waitForTimeout(350);
  assert.deepEqual(await vers('c'), ['list ed', false]);
  await page.waitForTimeout(350);
  assert.deepEqual(await vers('a'), ['list eg', false]);
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.screen>.list').count(), 1);
  assert.deepEqual(erreurs, []);
});

test('sur Envy, rien à activer : on prend une photo et elle rejoint la grille', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('en')");
  assert.equal(await page.locator('.mon').count(), 0);
  const avant = await page.evaluate('S.pics');
  await page.locator('.obt').tap();
  /* plus on tape, plus c'est net : la photo part toute seule à la fin */
  for (let i = 0; i < 90 && !await page.evaluate('!!R.sf?.fin'); i++) { await page.locator('.obt').tap({ timeout: 1000 }).catch(() => {}); await page.waitForTimeout(60); }
  assert.ok(await page.evaluate('R.sf.n') > 3, 'les appuis ne comptent pas');
  await page.waitForTimeout(1700);
  assert.equal(await page.evaluate('S.pics'), avant + 1);
  await page.evaluate("document.getElementById('modal').innerHTML='';A.etab('o')");
  assert.equal(await page.locator('.scr:not(.sort) .pics>button').count(), 1);
  assert.ok(await page.evaluate("cashP('en')") > 0, 'Envy ne rapporte rien');
  assert.deepEqual(erreurs, []);
});

test('un appui compte même si l’écran se redessine pendant que le doigt est posé', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('sa')");
  await page.waitForTimeout(1200); // les annonces du début redessinent l'écran
  const cdp = await page.context().newCDPSession(page);
  const r = await page.locator('.mon.ok .btn').first().boundingBox(), p = { x: r.x + 20, y: r.y + 20, id: 1 };
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] });
  await page.evaluate("show('sa')");
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate('S.mon.sa'), 1);
  assert.deepEqual(erreurs, []);
});

test('le fond d’écran choisi est gardé après avoir rouvert le jeu', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';show('se')");
  await clic('[data-a=fonds]');
  await clic('[data-a="fond:7"]');
  await page.reload();
  assert.equal(await page.evaluate('fondE()[0]'), 'Goldfish');
  assert.deepEqual(erreurs, []);
});

test('on crée son personnage, et il est gardé après avoir rouvert', async () => {
  const { page, erreurs, clic } = await ouvrir();
  await clic('[data-a=unlock]');
  await goldfish(page, clic);
  await clic('[data-a=oelike]');
  await clic('.rail [data-a=oecom]');
  await clic('[data-a=oeecrit]');
  await clic('[data-a=oecompte]');
  await clic('[data-a="pe:cheveux-couettes"]');
  await clic('[data-a="pe:coul-2"]');
  await clic('[data-a="peT"]');
  await clic('.perso [data-a="peO"]');
  await page.fill('#pseudo', 'moi');
  await clic('.setup .btn.big');
  await page.reload();
  await clic('[data-a=unlock]');
  assert.deepEqual(await page.evaluate(() => [S.av.cheveux, S.av.coul, R.app]), ['couettes', 2, 'home']);
  assert.deepEqual(erreurs, []);
});

test('chaque lieu d’événement et chaque visage se dessinent sans erreur', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  const casse = await page.evaluate(() => {
    const l = [];
    const voir = (n, s) => { if (!s || /NaN|undefined/.test(s)) l.push(n); };
    for (const k in ART.EV) for (const vb of [undefined, WIDE, '0 46 360 270']) voir(k, room(0, { set: k, vb, mood: 'smile' }));
    for (let h = 0; h < 6; h++) for (const vb of [undefined, WIDE, '0 46 360 270']) voir('logement ' + h, room(h, { vb, mood: 'duck', duo: 2 }));
    for (const k in ART.PERSOS) voir(k, visage(k));
    for (const k in EMO) voir(k, EMO[k][2]());
    for (const k in GSC) voir(k, gameS(k));
    return l;
  });
  assert.deepEqual(casse, []);
  assert.deepEqual(erreurs, []);
});

test('l’équipe travaille toute seule dans chaque appli, et on peut monter plusieurs vidéos', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';for(const s of STAFF)S.staff[s[0]]=UNI[s[0]]||s[0]==='casting'?1:3;S.home=5;for(const p of PK)S.mon[p]=1;S.crisis=null;R.au={monteur:.1,photo:.1,casting:.1};S.film=99;show('sa')");
  await page.waitForTimeout(700);
  assert.ok(await page.evaluate('S.mt.some(p=>p.au)'), 'le monteur ne lance rien');
  assert.ok(await page.evaluate('S.pics') > 0, 'Camille ne prend pas de photo');
  for (let i = 0; i < 8 && await page.locator('.idee[data-a^="film:"]').count(); i++) { await clic('.idee[data-a^="film:"]'); await page.waitForTimeout(120); }
  assert.equal(await page.evaluate('mtMoi().length'), 1);
  await clic('[data-a^="mtsel:"]');
  await clic('[data-a^="mtsel:"]');
  for (const app of ['gf', 'en', 'ba', 'hu', 'gh', 'sa', 'home']) { await page.evaluate(a => { document.getElementById('modal').innerHTML = ''; show(a); }, app); await page.waitForTimeout(900); }
  await page.evaluate("document.getElementById('modal').innerHTML='';show('ba');S.liveCd=0;S.crisis=null;A.golive();R.au.modo=.1");
  await page.waitForTimeout(1500);
  assert.ok(await page.evaluate('R.live&&R.live.c') > 0, 'le modérateur ne ramasse rien');
  assert.deepEqual(erreurs, []);
});

test('Glaude prend le téléphone, publie, plante et rend la main', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';S.crisis=null;storyTick=()=>{};S.cash=1e9;show('ho');A.glaude();R.glR=0");
  await page.waitForTimeout(6000);
  assert.ok(await page.locator('#gla').count() === 1, 'Glaude ne tient pas le téléphone');
  assert.ok(await page.evaluate('R.gl.f') > 0, 'Glaude ne publie rien');
  await page.evaluate('R.glR=1');
  await page.locator('[data-a=glstop]').tap();
  await page.waitForSelector('#glx', { timeout: 9000 });
  await page.reload();
  await page.waitForSelector('#glx', { timeout: 9000 });
  await page.locator('[data-a=glboot]').tap({ timeout: 9000 });
  await page.locator('[data-a=glok]').tap({ timeout: 9000 });
  assert.ok(await page.evaluate('!!S.crisis'), 'pas de drama après la panne');
  assert.equal(await page.locator('#gla').count(), 0);
  assert.deepEqual(erreurs, []);
});

test('une photo ratée reste ratée quand on l’ouvre', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=()=>{};S.posts.unshift({s:'S:plage:6::1',q:.3,f:1,c:'x',r:[.1,.1]});save()");
  await page.reload();
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=()=>{};R.etab='o';show('en')");
  const style = s => page.locator(s).first().getAttribute('style');
  assert.match(await style('.pics .pho'), /rotate\(11\.2deg\).*blur/);
  assert.doesNotMatch(await page.evaluate("sfPho({s:S.posts[0].s,q:1.5,r:[.6,.55]})"), /blur|rotate\(-?[1-9]/, 'une étape en vert doit s’afficher nette');
  await page.evaluate('A.photo(0)');
  assert.match(await style('.pub [data-i="0"] .pho'), /rotate\(11\.2deg\).*blur\(4\.3px\)/);
  const avant = await page.locator('.pub').innerText();
  await page.evaluate("show('en')");
  assert.equal(await page.locator('.pub').innerText(), avant, 'les chiffres changent tout seuls');
  await page.locator('[data-a="plike:0"]').tap();
  assert.equal(await page.locator('[data-a="plike:0"]').getAttribute('aria-pressed'), 'true');
  await page.evaluate("S.posts=['S:plage:6:piscine:1','S:toit:6::1','S:lit:1:maman:0'].map(s=>({s,q:3,f:9,c:'x',r:[1,1],t:now()}));A.photo(2)");
  assert.equal(await page.locator('.pub article').count(), 3, 'on ne peut pas faire défiler toutes les photos');
  assert.equal(await page.locator('.pub [data-i="0"] .pas2 i').count(), 2, 'il manque une pastille de collab');
  const haut = await page.evaluate("view.querySelector('.pub [data-i=\"1\"]').getBoundingClientRect().bottom-view.querySelector('.pub').getBoundingClientRect().top");
  assert.ok(haut < 2, 'la photo touchée n’est pas en haut');
  await page.locator('[data-a=photos]').tap();
  assert.equal(await page.locator('.pub').count(), 0);
  assert.deepEqual(erreurs, []);
});

test('les calques gardent tout le décor, et le visage change quand on tape', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  const r = await page.evaluate(async () => {
    document.getElementById('modal').innerHTML = ''; storyTick = () => {}; const o = [];
    for (let h = 0; h < 6; h++) {
      S.home = h; const vrai = calque; let n = 0;
      calque = s => { n = s.querySelectorAll('path,ellipse,rect,circle').length; vrai(s); };
      show('gf'); calque = vrai;
      o.push([n, view.querySelectorAll('#scene :is(path,ellipse,rect,circle)').length, view.querySelectorAll('.cq').length]);
    }
    const m = () => view.querySelector('.me>g').firstChild, a = m();
    for (let i = 0; i < 12 && m() === a; i++) { tap({}); await new Promise(k => setTimeout(k, 90)); }
    return { o, change: m() !== a };
  });
  for (const [avant, apres, calques] of r.o) { assert.equal(apres, avant); assert.ok(calques > 1 && calques <= 14); }
  assert.ok(r.change);
  assert.deepEqual(erreurs, []);
});

test('Humbled : des lignes courtes, et le détail quand on touche', async () => {
  const { page, erreurs, clic } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=()=>{};S.crisis=null;for(const s of STAFF)S.staff[s[0]]=1;show('hu')");
  for (const l of await page.locator('.emp').all()) assert.ok((await l.boundingBox()).height < 118, 'une ligne trop haute');
  assert.equal(await page.locator('.emp').count(), 11, 'tout le monde est affiché');
  await page.evaluate("S.staff.stage=0;show('hu')"); await clic('[data-a^="fiche:"]');
  assert.ok(await page.locator('#modal .job').count());
  assert.deepEqual(erreurs, []);
});

test('Glaude trop chaud veut virer quelqu’un, et on peut dire non', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=drTick=()=>{};S.crisis=null;S.staff={stage:3};for(const k in GLF)if(k!=='hu')GLF[k]=async()=>attend(300);R.glR=.7;R.glH=0;glLance();0");
  await page.locator('[data-a=glnon]').tap({ timeout: 8000 });
  await page.waitForTimeout(400);
  assert.equal(await page.evaluate('S.staff.stage'), 3, 'viré malgré le non');
  /* deuxième session, sans l'arrêter cette fois */
  await page.waitForFunction('!R.gl', null, { timeout: 12000 });
  await page.evaluate("document.getElementById('modal').innerHTML='';document.getElementById('glx')?.remove();glLance();0");
  await page.waitForSelector('.gldr', { timeout: 12000 });
  await page.waitForFunction('S.staff.stage===2', null, { timeout: 9000 });
  assert.equal(await page.evaluate('S.quit.length'), 1);
  assert.deepEqual(erreurs, []);
});

test('chaque page du bilan se partage, sauf le choix final', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  const r = await page.evaluate(async () => {
    document.getElementById('modal').innerHTML = ''; storyTick = () => {}; S.peak = 2e6; A.bilan();
    const n = view.querySelectorAll('.bip').length, b = [...view.querySelectorAll('.bish')], o = [];
    for (const x of b) { const c = biCarte(biPages()[+x.dataset.a.split(':')[1]][0]); o.push(!!(await ptFaire(c))); }
    return { n, o };
  });
  assert.equal(r.o.length, r.n - 1);
  assert.ok(r.o.every(Boolean));
  assert.deepEqual(erreurs, []);
});

test('une vidéo contre une canette : gratuite si on regarde tout, rien si on quitte, puis il faut attendre', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=drTick=()=>{};S.crisis=null;S.cash=0;PUBV.duree=1500;show('ho')");
  await page.locator('[data-a="pubv:can"]').tap();
  await page.locator('[data-a=pvnon]').tap();
  await page.waitForSelector('#pubv', { state: 'detached' });
  assert.equal(await page.evaluate('S.cans'), 0);
  await page.locator('[data-a="pubv:can"]').tap();
  await page.waitForFunction('S.cans===1', null, { timeout: 6000 });
  await page.waitForTimeout(400);
  assert.equal(await page.locator('[data-a="pubv:can"]').getAttribute('aria-disabled'), 'true');
  await page.evaluate("A.pubv('can')");
  assert.equal(await page.locator('#pubv').count(), 0);
  assert.deepEqual(erreurs, []);
});

test('Glaude fait s’affoler le bocal, publie une vidéo, et la canette accélère tout', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=drTick=()=>{};S.crisis=null;S.peak=1e6;R.glR=0;glLance();0");
  await page.waitForFunction('R.tb&&R.tb.ph===2', null, { timeout: 15000 });
  /* canette : trois barres, cinq fois de suite, puis Goldfish redevient normal */
  const h = await page.evaluate("(()=>{R.gl=null;$('gla')?.remove();R.app='gf';A.card(1);const v=[];let n=0;while(R.tb&&n<400){R.taps=[];const p=R.tb.ph;if(v.at(-1)!==p)v.push(p);tap({});n++}return[v.join(''),n]})()");
  assert.equal(h[0], '012'.repeat(5));
  assert.ok(h[1] > 200 && h[1] < 290, String(h));
  /* SkipAd : un appui, une vidéo finie */
  await page.evaluate("S.buffs=[];S.staff={};S.mt=[];S.cols=[];mtAdd({t:'A',s:'humour',i:2});mtAdd({t:'B',s:'humour',i:2});A.card(1);show('sa')");
  await page.locator('.player').click(); await page.waitForFunction('S.mt.length===1', null, { timeout: 3000 });
  await page.waitForTimeout(150);
  await page.locator('.player').click(); await page.waitForFunction('S.mt.length===0', null, { timeout: 3000 });
  /* Basement : un appui ramasse tout, et le live est raccourci */
  await page.evaluate("S.liveCd=0;S.crisis=null;show('ba');A.golive()");
  assert.ok(await page.evaluate('R.live.e-now()') <= 16000);
  await page.waitForFunction("document.querySelectorAll('#stage .don').length>2", null, { timeout: 6000 });
  assert.equal(await page.evaluate("donTout()>2&&document.querySelectorAll('#stage .don').length"), 0);
  await page.evaluate('endLive()');
  /* la barre du temps qui reste, sans cacher le bouton rond */
  await page.waitForSelector('#canb', { timeout: 3000 });
  assert.match(await page.textContent('#canb span'), /^0:4\d$/);
  const [bh, bc] = [await page.locator('#homebar').boundingBox(), await page.locator('#canb').boundingBox()];
  assert.ok(bc.y + bc.height <= bh.y + 1, 'la barre n’est pas au-dessus du bouton rond');
  /* Envy sous canette : un appui = une photo publiée */
  const n = await page.evaluate("(()=>{R.gl=null;document.getElementById('gla')?.remove();R.sf=null;S.film=3;R.etab='p';show('en');return S.posts.length})()");
  await page.locator('.obt').tap(); await page.waitForTimeout(260); await page.locator('.obt').tap();
  assert.equal(await page.evaluate('S.posts.length'), n + 2);
  /* une vidéo en montage est publiée par Glaude */
  await page.evaluate("S.buffs=[];S.mt=[];S.cols=[];S.staff={};mtAdd({t:'AUTRE',s:'humour',i:1});mtAdd({t:'MA VIDÉO',s:'humour',i:2});R.gl={t0:now(),f:0,c:0,k:0};(()=>{const e=document.createElement('div');e.id='gla';e.innerHTML='<div class=glb><svg></svg><b id=glt></b></div><div id=gld></div>';phone.append(e)})();R.glR=0;GLF.sa();0");
  await page.waitForSelector('.glpub', { timeout: 12000 });
  assert.equal(await page.evaluate("S.mt.length+' '+S.vlist.slice(0,2).some(v=>v.t.startsWith('MA VIDÉO'))"), '0 true');
  /* ses messages restent dans Ghosted après un rechargement, et sur Ratio il répond avec le vrai bouton */
  assert.equal(await page.evaluate("(()=>{const m=glEnvoie(GLM[0]),d=JSON.parse(JSON.stringify(S));adopt(d);const x=S.msgs.find(z=>z.k==='gzma');return who1(x)+'|'+x.log[0].me+'|'+x.a})()"), 'Maman|🍆|0');
  await page.evaluate("S.feed=[];R.gl={t0:now(),f:0,c:0,k:0};GLF.ra();0");
  await page.waitForFunction("S.feed.some(p=>p.c)", null, { timeout: 12000 });
  assert.deepEqual(erreurs, []);
});

test('la musique accélère avec une canette et passe en électronique avec Glaude, sans changer de palier', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  const n = await page.evaluate(async () => {
    const compte = async () => { let k = 0; const o = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { k++; return o.call(this); }; await new Promise(f => setTimeout(f, 2600)); AudioContext.prototype.createOscillator = o; return k; };
    S.mus = 1; S.volM = .5; R.arm = 1; musTick(); const p = GameMusic.state().wanted, a = await compte();
    A.card(1); musTick(); const b = await compte();
    S.buffs = []; R.gl = {}; musTick(); const c = await compte(); R.gl = null;
    return { a, b, c, palier: GameMusic.state().wanted === p };
  });
  assert.ok(n.b > n.a * 1.15 && n.c > n.a && n.palier, JSON.stringify(n));
  assert.deepEqual(erreurs, []);
});

test('e-sport : la manche se joue dans Basement', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("document.getElementById('modal').innerHTML='';storyTick=drTick=()=>{};S.crisis=null;S.peak=1e8;S.plq=PLQ.length;S.pj={...S.pj,i:3,s:PJ[3].st.findIndex(x=>x.m),q:6};pjInit();show('pj')");
  await page.locator('[data-a=baeq]').tap();
  await page.locator('[data-a=tfgo]').tap();
  await page.waitForSelector('.tfb.go', { timeout: 5000 });
  await page.evaluate('for(let i=0;i<30;i++)tfTap()');
  await page.waitForSelector('[data-a=masuite]');
  assert.equal(await page.evaluate("R.app+S.pj.win"), 'ba1');
  assert.deepEqual(erreurs, []);
});

test('choisir l’anglais ouvre le jeu anglais, puis on revient au français avec la même partie', async () => {
  const { page, erreurs, clic } = await ouvrir();
  await clic('[data-a=unlock]'); await clic('.app[data-a="open:se"]');
  await Promise.all([page.waitForURL('**/en/**'), clic('[data-a="langue:en"]')]);
  await page.waitForFunction("R.app==='se'"); await page.evaluate("A.fil('Enzo');0");
  assert.match(await page.innerText('.conv'), /DUDE/);
  await page.evaluate("S.name='lea';S.av={...AV0};S.f.gf=S.peak=321;save();show('se');0");
  await Promise.all([page.waitForURL(u => !/\/en\//.test(u.href)), clic('[data-a="langue:fr"]')]);
  await page.waitForFunction("R.app==='se'");
  assert.deepEqual(await page.evaluate('[S.name,S.f.gf,ICI]'), ['lea', 321, 'fr']);
  assert.deepEqual(erreurs, []);
});

test('la version en un seul fichier contient les deux langues', async () => {
  require('child_process').execFileSync('node', [path.join(racine, 'outils/assembler.js')]);
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'fr-FR' });
  const page = await ctx.newPage(), erreurs = []; page.on('pageerror', e => erreurs.push(e.message));
  await page.goto(adresse + 'dist/influencer-simulator.html');
  await page.evaluate("document.querySelector('[data-a=unlock]').click();document.querySelector('.app[data-a=\"open:se\"]').click();0");
  await page.evaluate("document.querySelector('[data-a=\"langue:en\"]').click();0");
  await page.waitForFunction("typeof ICI!=='undefined'&&ICI==='en'&&R.app==='se'", null, { timeout: 9000 });
  assert.deepEqual(erreurs, []);
});

test('Oxybed : la photo zoome sur les détails, sans personnage, et le bouton fait emménager', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("storyTick=drTick=notify=()=>{};document.getElementById('modal').innerHTML='';S.home=1;S.cash=1e6;R.ox={};show('ev')");
  assert.equal(await page.locator('.oxg').count(), 1);
  assert.equal(await page.locator('.oxm.non').count(), 3, 'les logements suivants sont là, avec un cadenas');
  assert.equal(await page.locator('[data-a^="move:"]').count(), 1, 'on ne peut acheter que le prochain');
  await page.evaluate("view.querySelector('.oxg button').click()");
  assert.ok((await page.locator('.oxc').innerText()).length > 5);
  await page.evaluate("view.querySelector('[data-a=\"move:2\"]').click()");
  assert.equal(await page.evaluate('S.home'), 2);
  await page.evaluate("S.home=HOME.length-1;closeS();show('ev')"); assert.equal(await page.locator('.oxa').count(), 1);
  assert.deepEqual(erreurs, []);
});

test('SkipAd : le temps gagné s’affiche au-dessus du temps, et la fin des coupes est écrite', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("storyTick=drTick=notify=()=>{};document.getElementById('modal').innerHTML='';S.mt=[];S.cols=[];S.staff.monteur=0;S.deal.cb=0;{const p=mtAdd({t:'ESSAI',s:'humour',i:1});p.c=FORM[1][1]*.4-.2}show('sa')");
  const r = await page.evaluate("(()=>{const c=mtSel().c;view.querySelector('.player').click();return [mtSel().c>c,canOn(),view.querySelectorAll('.moins b').length,R.app].join()})()");
  assert.equal(r, 'true,false,1,sa');
  await page.waitForFunction("view.querySelector('.player .stop').textContent==='Tu ne peux plus couper'", null, { timeout: 3000 });
  assert.deepEqual(erreurs, []);
});

test('SkipAd : on passe d’une vidéo à une vidéo de quête ou à une collab, sans que la page remonte', async () => {
  const { page, erreurs } = await ouvrir(partieAvancee());
  await page.evaluate("storyTick=drTick=notify=()=>{};document.getElementById('modal').innerHTML='';S.mt=[];S.cols=[];S.staff.monteur=3;R.au={};mtAdd({t:'UNE',s:'humour',i:2});startCol(5,'humour','DEUX');S.shoot={h:0,k:'q',t:'TROIS',e:now()+6e4,f:1,c:0};show('sa');view.querySelector('.scr').scrollTop=90");
  const y = await page.evaluate("view.querySelector('.scr').scrollTop"); assert.ok(y > 0);
  for (const [a, t] of [['shoot', 'TROIS'], ['c5', 'DEUX']]) {
    await page.evaluate(a => document.querySelector(`[data-a="mtsel:${a}"]`).click(), a);
    assert.equal(await page.locator('.tit b').innerText(), t);
    assert.equal(await page.evaluate("view.querySelector('.scr').scrollTop"), y);
  }
  await page.evaluate("document.querySelector('[data-a=\"mtsel:'+S.mt[0].id+'\"]').click()");
  assert.equal(await page.locator('.tit b').innerText(), 'UNE');
  assert.deepEqual(erreurs, []);
});
