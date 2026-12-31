const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');
const jeu = chargerJeu();

test('chaque message a un auteur, un texte et trois réponses', () => {
  const rates = jeu("Object.entries(MK).filter(([,m])=>!m.n||!(m.x&&m.x.length)||!(m.o&&m.o.length===3)).map(([k])=>k)");
  assert.deepEqual([...rates], []);
});

test('chaque moment de l’histoire pointe vers un message qui existe', () => {
  assert.deepEqual([...jeu('Object.keys(STORY).filter(k=>!MK[k])')], []);
});

test('chaque quête a un nom, des étapes et une fin', () => {
  assert.deepEqual([...jeu('Object.entries(QST).filter(([,q])=>!q.n||!q.st.length||!q.st.at(-1).fin).map(([k])=>k)')], []);
});

test('chaque projet a au moins un choix et une fin', () => {
  assert.deepEqual([...jeu('PJ.filter(p=>!p.st.some(e=>e.o)||!p.st.at(-1).fin||!p.end).map(p=>p.k)')], []);
});

test('chaque objectif a un texte et une avancée', () => {
  assert.equal(jeu("GOALS.every(g=>g[0]&&typeof g[1]()==='number')"), true);
});
