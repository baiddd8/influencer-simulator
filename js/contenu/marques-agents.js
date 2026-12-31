/* ========== LES MARQUES : MAMAN, PUIS VICO ========== */
const maVi=m=>m.ag==='V';
const RELA={
 frig:['C’est une boîte avec une carotte dedans. UNE carotte, mon chéri. Ils avaient l’air si fiers. Tu ferais une petite pub pour eux ?','Des guignols qui vendent une carotte dans 14 sachets. Je te jure. UNE carotte. Ils paient, alors bon.'],
 vpn:['Des messieurs très inquiets. Ils disent que quelqu’un est dans ton wifi. J’ai regardé derrière la box, il n’y a personne. Ils voudraient que tu parles d’eux.','Les paranos du wifi. Le type chuchotait au téléphone. J’ai gueulé, il a raccroché, il a rappelé avec plus d’argent.'],
 form:['Un jeune homme très motivé. Il apprend aux gens à apprendre aux gens. Je n’ai pas tout compris, mais il souriait beaucoup. Trop, peut-être.','Un charlatan en costard trop petit. Il vend du vent, mais au kilo. C’est toi qui vois, moi j’ai besoin d’une douche.'],
 land:['Des vêtements pas chers du tout, 1,99 €. J’en ai lavé un pour voir. Je ne l’ai jamais retrouvé, mon chéri. Ils aimeraient que tu les montres.','Des fringues de merde à deux balles. J’ai éternué, le pull s’est ouvert en deux. Ils veulent un déballage.'],
 mob:['Un petit jeu de téléphone, avec des dragons. Ils voudraient que tu dises que tu y joues tous les jours. Tu y joues, toi ? Tu ne me racontes plus rien.','Un jeu à la con. 300 persos, zéro jeu. Ils veulent que tu mentes en souriant. T’as l’habitude.'],
 card:['Une boisson qui réveille. J’en ai donné à ton père : il a repeint le garage. La nuit. Fais attention à ton petit cœur, d’accord ?','Leur jus réveille les cadavres. J’en ai bu une, j’ai vu ma grand-mère. Elle m’a engueulé. Le chèque est propre.'],
 rug:['Une pièce qui n’existe pas, mais qui vaut très cher. J’ai demandé à la toucher. Il y a eu un silence. Je ne le sens pas trop, mon cœur.','Une arnaque avec un tapis. Le mec m’a dit « fais-moi confiance », putain. On me l’avait plus faite depuis 1987.'],
 casi:['Un casino. L’homme s’appelle « Tonton », mais ce n’est pas ton oncle, j’ai vérifié. Je préférerais que tu dises non. Mais tu es grand.','Le casino de Tonton. Des ordures, mais des ordures ponctuelles. Tes gamins vont perdre leur chemise, je te préviens.'],
 sav:['Oh, eux, je les aime bien ! Ils font du savon. Il lave. Le monsieur m’a demandé comment j’allais. Personne ne me demande jamais.','Des gens… normaux. Ils font du savon. J’ai cherché l’embrouille deux heures. Y en a pas. Ça m’a foutu le cafard.'],
 luxe:['Des gens très chics te prêtent une veste. Il ne faut pas s’asseoir, ni respirer. Mets un tee-shirt en dessous, il fait frais.','Des bourges avec un balai dans le cul. Ils te prêtent une veste, tu respires pas dedans. Ça paie bien, le mépris.'],
 ctA:['Des bougies qui n’éclairent pas. Ça m’a rappelé ton grand-père. Ils ont adoré tes jolies photos !','Des bougies qui éclairent pas. Je répète : des bougies. Qui éclairent pas. Bordel.'],
 ctB:['Des coussins tout mous. J’en ai serré un, je ne voulais plus le lâcher. Ils te trouvent très photogénique, et ils ont raison.','Des coussins dépressifs. C’est leur concept. Je me suis assis dessus, j’ai pensé à mon ex.'],
 ctC:['Une jolie gourde ! Bois beaucoup d’eau, mon chéri. Elle est un peu snob, la gourde, mais elle garde le froid.','Une gourde. À 90 balles. Elle m’a regardé de haut. UNE GOURDE.'],
 ctD:['Ils vendent les chaussettes une par une. Je leur ai proposé toutes celles que tu as perdues. Ils veulent une photo de ton pied gauche.','Ils vendent UNE chaussette. Une seule. Pour l’autre, faut rappeler. J’ai dit des mots que je regrette pas.'],
 ctE:['Des montres très belles, très en retard. Ils devaient t’écrire en mars. Pauvres choux. Ils te proposent un joli contrat.','Des montres qui donnent pas l’heure. Ils avaient rendez-vous à 9 h. Ils sont arrivés jeudi, ces cons.'],
 ctF:['Un hôtel sans fenêtre. J’ai demandé s’ils avaient une veilleuse pour toi. Ils ont dit oui, c’est gentil.','Un hôtel sans fenêtre. Ça s’appelle une cave, putain. Mais une cave à 400 la nuit.'],
 ctG:['Un parfum qui sent le couloir. Ça m’a fait penser à l’école, le jour où je t’y ai laissé la première fois. Ils cherchent un visage.','Un parfum « courant d’air ». Tu paies, t’as rien, ça sent la porte. Chapeau, les mecs.'],
 ctH:['Des valises qui ne s’ouvrent pas. J’avais déjà plié tes affaires, du coup elles sont à côté. Ils aimeraient des photos de voyage.','Des valises qui s’ouvrent pas. J’ai mis un coup de pied dedans. J’ai mal au pied. Le contrat est bon.'],
 ctI:['On te prête un grand bateau ! Il ne bouge pas, je suis rassurée. Prends quand même un gilet.','Un yacht qui sort jamais du port. Comme mon beau-frère. Mais lui il paie pas.'],
 ctJ:['Une villa magnifique où tout est faux. La piscine est peinte ! J’ai failli plonger, mon chéri. Ils veulent des photos.','Une villa en carton. J’ai posé mon verre sur une table peinte. Il est tombé. Ils se sont excusés en chèque.'],
 ctK:['Un collier de 11 kilos. Pense à ton dos. Ils ont prévu un kiné, je leur ai demandé son nom, il a l’air bien.','Un collier de 11 kilos. C’est plus un bijou, c’est une punition. Mais t’as vu le chiffre, en bas ?'],
 ctL:['Un avion ! Il est en panne, c’est parfait, comme ça tu restes au sol. Ils te le prêtent pour des photos.','Un jet qui vole pas. Un camping-car avec des ailes, quoi. Fais ta photo et casse-toi.'],
 npA:['D’autres messieurs du wifi, mais polis, ceux-là. Ils ont dit « bonjour » et « au long terme ». Je leur ai fait un café.','Boréal. Les pros du VPN. Pas de cagoule, pas de chuchotement. Contrat à l’année. Fais pas le con, sur celui-là.'],
 amA:['Une poudre rose qui a le goût « nuage ». J’ai goûté : c’est vrai, on ne sent rien. Ils te voudraient toute l’année.','Amen, la boisson en poudre. 14 goûts, 14 fois rien. Ils veulent te signer à l’année, ces illuminés.'],
 cbA:['La boisson du garage repeint. Ils disent que tu en commandes beaucoup. Mon chéri, est-ce que tu DORS ?','Cardiac. Ils ont ton historique d’achat, ces tarés. Ils te veulent comme athlète. Toi. Athlète. J’ai ri, puis j’ai vu le prix.'],
 rvA:['Un jeu avec une colline et des cris. C’est pour jouer un soir chez eux. Tu mettras ton casque, pour les voisins.','Colline Suprême. Trois abrutis sur une butte. Ils te paient une fortune pour tromper Cabane Royale. C’est sale. J’adore.'],
 rvB:['Un jeu de soldats qui courent bizarrement. Je leur ai demandé s’ils avaient mal quelque part. Ils te veulent une semaine.','Zone de Gêne. 900 Go de mise à jour. J’ai le temps de crever trois fois. Par contre, le chèque se télécharge vite.'],
 rvC:['Un jeu où l’on s’insulte avec respect. Je n’aime pas trop ça, mais le monsieur était très poli au téléphone.','Valeur Morale. Des gamins de 12 ans vont insulter ta mère. Je les ai prévenus : c’est MON boulot. Enfin non. Enfin bref.'],
 voA:['Une banque. Leur offre est toute petite. Je crois qu’ils attendent que tu discutes. Ton père faisait pareil, au marché.','Volte-Face, la banque. Leur première offre, c’est une insulte. J’ai répondu par une autre insulte. Négocie, bordel.'],
 saA:['Trois grandes maisons de jeux vidéo t’invitent le même soir ! Mega Box, Funtime et Superbro. Tu mets quelle chemise ?','LE GROS POISSON. Mega Box, Funtime et Superbro font leur soirée LE MÊME SOIR, ces crétins. Mega Box a le fric, Funtime a le public, Superbro a un peu des deux. Tu vas où ?'],
 ctM:['Une chaise avec 14 réglages. Tiens-toi droit, mon chéri. Ils la trouvent faite pour toi.','Une chaise de joueur à 14 réglages. J’en ai touché un, elle m’a éjecté. Je les attaque ou tu signes ?'],
 ctN:['De belles affiches en métal. J’en ai mis une chez moi : c’est toi à 6 ans, en spationaute. Ils aimeraient en faire d’autres.','Des affiches en ferraille. Ça tient avec des aimants et de l’optimisme. Ils paient. Je m’en tape.'],
 ctO:['Un programme pour aller sur l’Internet, qui clignote. J’ai cliqué, il a chanté. J’ai chanté aussi.','Un navigateur qui clignote comme un sapin. J’ai mal aux yeux, j’ai mal au crâne, et j’ai mal pour eux.'],
 refu:['Le refuge ! 34 petits chiens, mon chéri. Ils ont froid. Ils n’ont pas d’argent, mais moi j’ai déjà tricoté onze pulls. On les aide ?','Le refuge des clebs. Y a pas un rond à prendre. …Y en a un qui m’a léché la main. Réponds-leur, merde.'],
 mair:['La mairie voudrait que tu viennes inaugurer un rond-point. J’ai déjà dit à toute la rue que tu y serais. Mais ne te sens pas obligé.','La mairie d’un bled. Un rond-point. Ils ont un rond-point et ils sont CONTENTS, putain.'],
 jour:['Un journaliste veut écrire sur toi. Je lui ai parlé une heure de ta varicelle. C’est peut-être mieux que tu lui répondes.','Un journaleux. Il cherche une saloperie à écrire. Je l’ai envoyé chier, il a écrit que je l’avais envoyé chier.'],
 tele:['LA TÉLÉ, mon chéri ! LA TÉLÉ ! Il n’y a pas de dentifrice sur leur île, je t’en ai mis quatre tubes.','La télé. Des has-been sur une île. Ils veulent te faire bouffer des insectes contre un micro-ondes.'],
 impo:['Les impôts. Reste calme. J’ai gardé tous tes tickets depuis 2009, dans une boîte à chaussures.','Les impôts. Moi, j’existe pas. On s’est jamais parlé. Tu connais pas de Genhar.'],
 mini:['Un ministère ! Ils veulent que tu protèges les jeunes des arnaques. Je suis si fière que j’ai appelé la voisine.','Un ministère. Ils savent pas envoyer une pièce jointe, mais ils veulent te donner une médaille.'],
 cire:['Un musée veut faire ta statue. En cire. J’ai demandé qu’ils te fassent un pull. Elle aura froid.','Un musée veut te couler dans la cire. J’en connais qui paieraient pour que ce soit pas une statue.']};
const OUVM=['Mon chéri, quelqu’un a appelé pour toi. J’ai pris un stylo.','Coucou mon cœur. Tu as mangé ? Bon. J’ai une petite proposition.','C’est encore moi. Je ne te dérange pas ? J’ai fait un résumé au propre.','Bonjour mon grand. J’ai bien écouté, et j’ai dit merci quatre fois.','On a reçu un message très gentil. Enfin, je l’ai trouvé gentil.','Ne t’inquiète pas, rien de grave ! C’est pour le travail.'];
const OUVV=['Ouais, c’est moi. Lis et fais pas chier.','J’ai un truc. C’est pas l’affaire du siècle.','T’es réveillé ? M’en fous. Écoute.','Encore des clowns. Tiens.','J’ai douze secondes. Onze. Bon.','Putain de téléphone, il s’arrête jamais.','Je te résume, parce que leur mail fait trois pages de merde.'];
const REPM=[['Je leur ai dit, tout doucement. Ils ont répondu : ',' C’est bien, non ?'],['J’ai transmis, avec un petit cœur. Leur réponse : ',' Couvre-toi bien.'],['Ils disent : ',' Je leur ai dit merci de ta part.'],['Alors, attends, je relis : ',' Voilà. Je suis fière de toi, dans tous les cas.']];
const REPV=[['Ils répondent : ',' Voilà. Passionnant.'],['Je te lis leur connerie : ',' J’ai raccroché au milieu.'],['Alors ils disent, tiens-toi bien : ',' Je t’épargne la suite.'],['Leur grand chef a dit : ',' Je lui ai dit de se calmer.']];
const hsh=(m,q=0)=>{let h=q*7+(+m.x||0)*13+(m.o?.[0]?.[0]||0)*5;for(const c of m.k)h=(h*31+c.charCodeAt(0))%99991;return h};
const relT_=m=>RELA[m.k]?.[maVi(m)?1:0]||MK[m.k].x[m.x];
const relR=(m,t,j)=>{const l=maVi(m)?REPV:REPM,q=l[(hsh(m)+j)%l.length];return`${q[0]}«${'\u00a0'}${t}${'\u00a0'}»${q[1]}`};
const mAv=()=>`<span class="av" style="overflow:hidden">${visage('maman',1)}</span>`;
/* Genhar envoie balader les marques nulles sans demander */
const VNO={
 rug:['le RugCoin a rappelé|j’ai dit « allez vous faire foutre »|ils ont dit « combien ? »|j’ai dit « loin »|voilà c’est réglé'],
 casi:['Tonton Jackpot voulait te parler|je lui ai chanté une chanson|une chanson très sale|il a pleuré je crois|de rien'],
 form:['l’autre charlatan à 997 €|il m’a demandé mon « pourquoi »|je lui ai montré la sortie|c’était mon « pourquoi »'],
 land:['Landfill t’avait envoyé un pull|je l’ai ouvert|il a disparu dans mes mains|j’ai dit non pour nous deux'],
 mob:['Shadow Wallet Machin|ils voulaient ton visage sur un orc|j’ai dit que l’orc méritait mieux|non attends|j’ai dit que TU méritais mieux|bref dégagés'],
 vpn:['les paranos du wifi|ils m’ont dit « on sait où vous êtes »|j’ai dit « venez, connards »|ils sont pas venus'],
 frig:['la boîte à carotte|je leur ai renvoyé la carotte|avec un mot|je répéterai pas le mot'],
 sav:['j’ai envoyé chier une marque de savon|très fort|puis j’ai lu leur mail|c’était des gens bien|merde|j’ai rappelé pour m’excuser|ils ont été gentils|c’est pire'],
 luxe:['les bourges à la veste|ils ont dit que t’étais « presque » assez bien|PRESQUE|j’ai plus de voix']};
const isV=m=>m.k==='spa'&&String(m.c)[0]==='V';
const REACV=[['T’as raison de me dire merci.|80 %.','Ouais ouais.|Au boulot.'],['Marre-toi.|Moi j’ai plus de cordes vocales.','Au moins y en a un qui rigole ici.'],['Quoi ?|J’ai été poli.|J’ai dit « au revoir ».','Tu préfères ta mère, c’est ça ?|…|Moi aussi, un peu. Elle fait des quiches.']];
function vnoGo(k){push({k:'spa',c:'V'+k,x:0,o:[[0,0],[1,0],[2,0]],a:0,s:0,log:[],ctx:'Offre refusée : '+MK[k].n+'.',fx:'+1 karma',u:1},1);karma(1,'Genhar a refusé '+MK[k].n);if(k==='vpn')S.vno++;const l=spT('V'+k).split('|');notify('gh',VICO,l.at(-1));if(R.app==='gh'&&!R.thread)show('gh')}
MK.bg2.x=[MK.bg2.x[0]+' (Oui. La dame du dessous, dans le groupe de l’immeuble. C’était moi.)'];
