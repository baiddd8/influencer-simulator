# Influencer Simulator

Jeu mobile en HTML, CSS et JavaScript, sans bibliothèque et sans installation.
Pour jouer en local, ouvre `index.html` dans un navigateur.

## Où trouver quoi

| Dossier | Contenu |
|---|---|
| `index.html` | La page, et l'ordre de chargement des fichiers |
| `css/` | L'apparence |
| `js/dessin/` | Tous les dessins : les personnages, les six logements, les lieux d’événement |
| `js/noyau/` | Les réglages (`economie.js`), les outils, les dessins, la boucle du jeu et la sauvegarde |
| `js/contenu/` | Les textes, les dialogues, les marques, les décors |
| `js/histoire/` | Enzo, les créateurs, les projets, les quêtes |
| `js/systemes/` | Contrats, Ratio, Vanity, messages, musique, événements, `metiers.js` (le geste de chaque employé) , `montage.js` (la file de montage) et `serie.js` (le bonus de régularité) |
| `js/interface/` | Les écrans et les boutons |
| `assets/` | Icône et polices |
| `tests/` | Les tests, lancés par GitHub à chaque envoi |
| `langue/`, `en/` | L’anglais. `langue/en.json` est le dictionnaire, `en/` est fabriqué par `node outils/traduire.js` : on n’y touche jamais à la main |
| `outils/assembler.js` | Recolle le tout en un seul fichier, dans `dist/` |

## À savoir

- Après chaque changement dans `js/` ou `index.html` : `node outils/traduire.js`. Il liste les phrases à ajouter dans `langue/en.json`.
- Pour changer un prix ou un seuil, commence par `js/noyau/economie.js`.
- Les fichiers partagent leurs variables et se chargent dans l'ordre de `index.html`. Un nouveau fichier doit y être ajouté au bon endroit.
- À chaque mise en ligne, change le numéro `?v=103` partout dans `index.html`, sinon les téléphones peuvent garder d'anciens fichiers.
- La partie est enregistrée dans le navigateur, sur le téléphone. Elle ne change pas d'adresse toute seule : il faut passer par le code des Réglages.

## Tests

GitHub lance les tests à chaque envoi et à chaque pull request (onglet Actions). Pour les lancer chez toi, avec Node 22 :

```sh
npm test                    # économie, sauvegarde, textes, fichiers
npm install
npx playwright install chromium
npm run test:navigateur     # le jeu dans un vrai navigateur
npm run simulation          # joue des parties entières, écrit rapport/bilan.html
```

À chaque envoi, GitHub prépare aussi un **bilan de test** : le temps pour atteindre chaque palier selon la façon de jouer. Il se lit en bas de la page de l'exécution (onglet Actions), et se télécharge sous le nom `bilan-de-test`.

Si tu changes exprès un réglage vérifié par un test (un prix, un seuil), change aussi le test.

## La mémoire des parties

Les choix et l'état des personnages sont rangés par partie dans `S.tours` (voir `js/histoire/memoire.js`). `node outils/arbre.js` fabrique l'arbre des choix, partie par partie, dans `rapport/arbre.html`.
