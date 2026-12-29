const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');

// Les dessins portent des numéros qui montent sans arrêt : après une longue partie,
// un numéro comme « c10234 » ressemblait à une couleur et le découpage des bouches cassait.
test('après une longue partie, chaque découpage retrouve toujours sa forme', () => {
  const jeu = chargerJeu();
  jeu("S.av={...AV0};S.name='t';S.cat=1;S.own=['g4','d3'];S.put={tete:null,mur:['g4',null],table:['d3',null]};S.plq=3");
  for (let tour = 0; tour < 14; tour++) {
    for (const s of jeu("[room(0,{set:'mai',vb:WIDE}),room(2,{vb:WIDE,duo:2}),room(1,{}),visage('lola'),gameS('ca'),scene('C1')]")) {
      const noms = new Set([...s.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
      const perdus = [...s.matchAll(/url\(#([^)]+)\)/g)].map(m => m[1]).filter(x => !noms.has(x));
      assert.deepEqual(perdus.slice(0, 3), [], 'tour ' + tour);
    }
    jeu("for(let i=0;i<150;i++)figure('lola')");
  }
});
