/* ========== JEUX EN DIRECT ==========
 Une collab avec un jeu : pendant tes lives, le jeu prend l'écran et tu passes dans la petite fenêtre. */
const GAM={ca:'Cabane Royale',rvA:'Colline Suprême',rvB:'Zone de Gêne',rvC:'Valeur Morale',mob:'Shadow Wallet Legends',co0:'Rallye Mega Box',co1:'Papa de la Neige',co2:'Super Saut 12'};
const GMT_=20*6e4;                                           /* une collab ponctuelle reste au programme 20 minutes */
const gameOn=k=>{if(GAM[k])S.game={k,e:now()+GMT_}};
/* collab en cours d'abord ; sinon Cabane Royale, un live sur deux, tant que tu as ton code créateur */
const gameK=()=>S.game&&S.game.e>now()?S.game.k:S.lives%2?null:S.deal.co&&(!S.code||S.lives%6===4)?'co'+S.pr.cons:S.code?'ca':null;
/* les images des jeux sont en pixel art, dans js/dessin/jeux-pixel.js */
const GSC=ART.JEUX;
const GCH={ca:['construis !!!','il a planté son propre toit','derrière toi','c’est quoi cette cabane','un enfant de 9 ans l’a eu','la tempête arrive','CODE CRÉATEUR ACTIVÉ'],rvA:['c’est SA colline','AAAAAH','ils crient plus fort que moi','pousse-le','personne ne gagne jamais','ma mère a cru que je me battais'],rvB:['pourquoi il court comme ça','la mise à jour a fini ?','il s’est tiré dans le pied','campe pas','c’est réaliste, il a mal au dos','900 Go pour ça'],rvC:['bien joué monsieur','quel tir. raté mais quel tir','il s’excuse après chaque élimination','achète un bouclier','insulte avec respect stp'],mob:['c’est où le jeu ?','il appuie sur « passer »','89 € l’épée','la croix est minuscule','t’y joues vraiment tous les jours ?','mon oncle est niveau 400'],co0:['freine','FREINE','il a mis son clignotant','pas dans le lac','c’est beau le lac'],co1:['je pleure déjà','fils.','il a dit combien de mots ?','trois heures de neige, chef-d’œuvre','la hache est triste aussi'],co2:['SAUTE','trop tard','c’est le même niveau depuis 1990 et c’est PARFAIT','le chapeau !!!','ma petite sœur le finit en 4 min']};
/* l'écran du live : le jeu en grand, toi dans le coin */
const gameS=k=>`<svg class="gsc" viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART.jeu(k)}</svg><div class="gcam">${room(S.home,{mood:'shock',vb:'86 92 190 170'})}</div>`;

