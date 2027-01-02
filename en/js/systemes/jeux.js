/* ========== JEUX EN DIRECT ==========
 Une collab avec un jeu : pendant tes lives, le jeu prend l'écran et tu passes dans la petite fenêtre. */
const GAM={ca:"Shack Royale",rvA:"Supreme Hill",rvB:"Cringe Zone",rvC:"Moral Valor",mob:'Shadow Wallet Legends',co0:"Mega Box Rally",co1:"Snow Dad",co2:"Super Jump 12"};
const GMT_=20*6e4;                                           /* une collab ponctuelle reste au programme 20 minutes */
const gameOn=k=>{if(GAM[k])S.game={k,e:now()+GMT_}};
/* collab en cours d'abord ; sinon Cabane Royale, un live sur deux, tant que tu as ton code créateur */
const gameK=()=>S.game&&S.game.e>now()?S.game.k:S.lives%2?null:S.deal.co&&(!S.code||S.lives%6===4)?'co'+S.pr.cons:S.code?'ca':null;
/* les images des jeux sont en pixel art, dans js/dessin/jeux-pixel.js */
const GSC=ART.JEUX;
const GCH={ca:["build!!!","he fell off his own roof","behind you","what is that shack","a 9-year-old got him","storm’s coming","CREATOR CODE ACTIVATED"],rvA:["that’s HIS hill",'AAAAAH',"they yell louder than me",'pousse-le',"nobody ever wins","my mom thought i was in a fight"],rvB:["why does he run like that","is the update done yet?","he shot himself in the foot","stop camping","so realistic, his back hurts","900 GB for this"],rvC:["well played sir","what a shot. missed but what a shot","he apologizes after every elimination","buy a shield","insult respectfully pls"],mob:["where’s the game?","he’s pressing “skip”","€89 for a sword","the X is microscopic","you really play this every day?","my uncle is level 400"],co0:['freine',"BRAKE","he used his turn signal","not the lake","the lake is pretty"],co1:["already crying",'fils.',"how many words has he said?","three hours of snow, masterpiece","the axe is sad too"],co2:["JUMP","too late","it’s been the same level since 1990 and it’s PERFECT","the hat!!!","my little sister beats it in 4 min"]};
/* l'écran du live : le jeu en grand, toi dans le coin */
const gameS=k=>`<svg class="gsc" viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART.jeu(k)}</svg><div class="gcam">${room(S.home,{mood:'shock',vb:'86 92 190 170'})}</div>`;

