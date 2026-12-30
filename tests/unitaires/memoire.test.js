// La mémoire des parties : les choix et les personnages d'une partie à l'autre.
const test = require('node:test'), assert = require('node:assert/strict');
const { chargerJeu } = require('../charger');
const pret = (code = '') => { const jeu = chargerJeu(); jeu("hideN=show=notify=sheet=()=>{};S.name='t';S.peak=2e6;for(const p of PK)S.f[p]=5e5;" + code); return jeu; };

test('chaque partie a son tiroir, et une partie pas encore jouée ne contient rien', () => {
  const jeu = pret("retient('km1',0);S.am[2]=2;S.karma=90;S.cat=2;S.qd.mam=1;S.staff={photo:1};A.leave2()");
  assert.equal(jeu('partie()'), 2);
  assert.equal(jeu("choix('km1',1)"), 0);
  assert.equal(jeu("choix('km1')"), null);
  assert.equal(jeu("avant('mamieAge',2)"), null);
  assert.equal(jeu('mamieAge()'), 83);
  assert.equal(jeu('mamieChaine()'), true);
  assert.equal(jeu('S.cat'), 2);
  assert.equal(jeu('S.am[2]'), 2);
  assert.equal(jeu('S.karma'), 50);
  assert.equal(jeu('S.com'), 2);
});
test('le chat adopté garde son nom, et sa quête ne revient pas', () => {
  const jeu = pret("S.cat=2;A.leave2();S.peak=5e5;for(const p of PK)S.f[p]=1e5;S.lt={}");
  assert.equal(jeu("etat('chat')"), 'Wifi');
  assert.equal(jeu('!!STORY.chA[1]()'), false);
});
test('Camille renvoyée ne revient dans aucune partie', () => {
  const jeu = pret("S.staff={photo:1};camPart('message');A.leave2();S.cash=1e9;S.peak=1e6;S.home=3");
  assert.equal(jeu("CAN.staff('photo')"), false);
  assert.equal(jeu("etat('camille')"), 'renvoyee');
  assert.equal(jeu("!!STORY.km4[1]()"), true);
  assert.equal(jeu("!!STORY.km3[1]()"), false);
});
test('Enzo parti : plus de message de paie, et un seul fil avec Banane Studio', () => {
  const jeu = pret("A.leave2();S.peak=100;for(const p of PK)S.f[p]=25;S.msgs=[]");
  jeu('for(let i=0;i<200;i++){S.msgs=S.msgs.filter(m=>m.k==="cous");msg()}');
  assert.equal(jeu('S.msgs.some(m=>m.k==="cous")'), false);
  assert.equal(jeu("who1({k:'dem',c:13})===who1({k:'enL'})"), true);
});
test('le matériel reste, et personne ne réclame rien avant que l’équipe ait rattrapé la précédente', () => {
  const jeu = pret("S.staff={stage:8,monteur:2};S.off.desk=3;A.leave2();S.staff={stage:3}");
  assert.equal(jeu('S.off.desk'), 3);
  assert.equal(jeu('S.wish'), null);
  assert.equal(jeu('eqRattrape()'), false);
  jeu('S.staff.stage=10');
  assert.equal(jeu('eqRattrape()'), true);
});
test('la mémoire survit à une sauvegarde, et une ancienne partie retrouve celle d’avant', () => {
  const jeu = pret("retient('mmB',1);A.leave2();save()");
  const s = JSON.parse(jeu.memoire.get('influsim2')), j2 = chargerJeu(s);
  assert.equal(j2("choix('mmB',1)"), 1);
  delete s.tours; s.rec.qd = { mam: 1 };
  const j3 = chargerJeu(s);
  assert.equal(j3("avant('mamieFete')"), 1);
  assert.equal(j3('mamieChaine()'), true);
});
