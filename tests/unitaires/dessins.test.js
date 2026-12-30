const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

// Les dessins portent des numéros qui montent sans arrêt : après une longue partie,
// un numéro comme « c10234 » ressemblait à une couleur et le découpage des bouches cassait.
test('après une longue partie, chaque découpage retrouve toujours sa forme', () => {
  const jeu = chargerJeu();
  jeu("S.av={...AV0};S.name='t';S.cat=1;S.plq=3");
  for (let tour = 0; tour < 14; tour++) {
    for (const s of jeu("[room(0,{set:'mai',vb:WIDE}),room(2,{vb:WIDE,duo:2}),room(1,{}),visage('lola'),gameS('ca'),scene('C1')]")) {
      const noms = new Set([...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
      const perdus = [...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]).filter(x => !noms.has(x));
      assert.deepEqual(perdus.slice(0, 3), [], 'tour ' + tour);
    }
    jeu("for(let i=0;i<150;i++)figure('lola')");
  }
});

test('les effets deviennent des pictogrammes, le reste garde ses mots', () => {
  const jeu = chargerJeu(), p = x => jeu(`picT(${JSON.stringify(x)})`);
  for (const [texte, image, sens, dit] of [['Karma ++', 'karma', 'pos', '+'], ['−4 karma', 'karma', 'neg', '−4'], ['−12,5 k abonnés', 'abonnés', 'neg', '−12,5 k'], ['+300 €', 'argent', 'pos', '+300 €'], ['+1,2 M €', 'argent', 'pos', '+1,2 M €'], ['− amitié', 'amitié', 'neg', '−'], ['Pif et Rigolo −6 % d’abonnés', 'abonnés', 'neg', 'Pif et Rigolo−6 %']]) {
    const h = p(texte);
    assert.ok(h.includes(`aria-label="${image}"`) && h.includes('po ' + sens), texte);
    assert.equal(h.replace(/<[^>]*>/g, '').replace(/\s/g, ' '), dit);
  }
  for (const x of ['lance une quête', 'Goldfish interdit 3 min', 'overdose de pubs : −3 k abonnés, −3 karma', '2 min 30 de tournage']) assert.equal(p(x), '');
  assert.ok(!/\d/.test(jeu("apercu(tchips([['pos','Karma ++'],['neg','Argent −'],['neg','très risqué']]))").replace(/<[^>]*>/g, '')));
});

test('selfies d’Envy : tous les lieux et tous les invités se dessinent, et ça ne se répète pas', () => {
  const jeu = chargerJeu();
  jeu("S=DEF();S.name='t';S.av={...AV0};S.home=5;S.pj.i=4;S.enz.st=6;for(const s of STAFF)S.staff[s[0]]=1;CR.forEach((c,i)=>S.rel[i]=1)");
  for (const l of jeu('sfLieux()')) assert.doesNotMatch(jeu(`sfDessin('S:${l}:6:maman:1')`), /undefined|NaN/, l);
  for (const k of jeu('sfGens()')) assert.doesNotMatch(jeu(`sfDessin('S:plage:enzo:${k}:0')+sfCap('S:plage:1:${k}:0')`), /undefined|NaN/, k);
  const vus = Array.from({ length: 40 }, () => jeu("R.sc=selfieN()"));
  assert.ok(vus.every(c => jeu(`scOk('${c}')`)));
  assert.ok(new Set(vus).size > 34);
});
