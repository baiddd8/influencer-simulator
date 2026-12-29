// Ouvre le vrai jeu sur un écran de téléphone et vérifie les gestes essentiels.
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), { pathToFileURL } = require('url'), { chromium } = require('playwright');
const { chargerJeu } = require('../charger');
const adresse = pathToFileURL(path.join(__dirname, '../../index.html')).href;

let nav;
test.before(async () => { nav = await chromium.launch(); });
test.after(() => nav?.close());

async function ouvrir(partie) {
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage(), erreurs = [];
  page.on('pageerror', e => erreurs.push(e.message));
  if (partie) await page.addInitScript(p => { if (!localStorage.influsim2) localStorage.influsim2 = p; }, JSON.stringify(partie));
  await page.goto(adresse);
  return { page, erreurs, clic: s => page.evaluate(s => document.querySelector(s).click(), s) };
}
function partieAvancee() {
  const jeu = chargerJeu();
  jeu("S.name='testeur';gain('gf',5e5);gain('sa',7e5);gain('en',3e5);gain('ba',1e5);S.cash=9e4;S.staff={cousin:1,stage:9,monteur:9};S.home=2;S.plq=4;S.goal=9;save()");
  return JSON.parse(jeu.memoire.get('influsim2'));
}

test('une nouvelle partie démarre et Goldfish fait gagner des abonnés', async () => {
  const { page, erreurs, clic } = await ouvrir();
  await clic('[data-a=unlock]');
  await clic('.setup button');
  await page.waitForTimeout(4500);
  await clic('#homebar');
  await clic('.app[data-a="open:gf"]');
  const abonnes = () => page.evaluate('S.f.gf');
  const avant = await abonnes();
  const zone = await page.locator('[data-tap]').first().boundingBox();
  for (let i = 0; i < 5; i++) { await page.touchscreen.tap(zone.x + zone.width / 2, zone.y + zone.height / 2); await page.waitForTimeout(80); }
  assert.ok(await abonnes() > avant, 'les appuis ne rapportent rien');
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
