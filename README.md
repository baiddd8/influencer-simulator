# Influencer Simulator

Jeu mobile en HTML, CSS et JavaScript, sans bibliothèque et sans installation.
Pour jouer en local, ouvre `index.html` dans un navigateur.

## Où trouver quoi

| Dossier | Contenu |
|---|---|
| `index.html` | La page, et l'ordre de chargement des fichiers |
| `css/` | L'apparence |
| `js/noyau/` | Les réglages (`economie.js`), les outils, les dessins, la boucle du jeu et la sauvegarde |
| `js/contenu/` | Les textes, les dialogues, les marques, les décors |
| `js/histoire/` | Enzo, les créateurs, les projets, les quêtes |
| `js/systemes/` | Contrats, Ratio, Vanity, messages, musique, événements |
| `js/interface/` | Les écrans et les boutons |
| `assets/` | Icône et polices |
| `outils/assembler.js` | Recolle le tout en un seul fichier, dans `dist/` |

## À savoir

- Pour changer un prix ou un seuil, commence par `js/noyau/economie.js`.
- Les fichiers partagent leurs variables et se chargent dans l'ordre de `index.html`. Un nouveau fichier doit y être ajouté au bon endroit.
- À chaque mise en ligne, change le numéro `?v=21` partout dans `index.html`, sinon les téléphones peuvent garder d'anciens fichiers.
- La partie est enregistrée dans le navigateur, sur le téléphone. Elle ne change pas d'adresse toute seule : il faut passer par le code des Réglages.
