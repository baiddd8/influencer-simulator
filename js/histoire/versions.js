/* ========== LES VERSIONS : une base commune, et des écarts selon la partie ==========
   partie() vaut 1 à la première, 2 après la première pause, 3 après la deuxième, et ainsi de suite.
   Tout le contenu du jeu est commun. Pour qu'une chose change, on l'écrit avec selon() :
     selon({ 1: 'texte de base', 2: 'à partir de la partie 2', 4: 'à partir de la partie 4' })
   On prend la version la plus proche sans dépasser : ici, la partie 3 lit le texte 2, et la partie 9 lit le texte 4. */
const partie=()=>(S.comN||0)+1;
const selon=t=>{const n=partie(),k=Object.keys(t).map(Number).filter(x=>x<=n).sort((a,b)=>b-a)[0]??Math.min(...Object.keys(t).map(Number));return t[k]};
