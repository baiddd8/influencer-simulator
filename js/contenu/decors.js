/* ========== DÉCORS D'ÉVÉNEMENT ==========
 Les images sont dans js/dessin/evenements.js. room() les utilise dès que o.set ou o.prop porte un nom connu ici. */
const SETS=ART.EV;
const tx_=(t,x,y,s,c='#fff',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="Rubik,sans-serif" font-weight="900" font-size="${s}" fill="${c}" stroke="none">${t}</text>`;
const raceC=()=>S.q?.k==='rac'?S.q.c:S.pr.r7===1?7:11;
/* qui est là avec toi, deux personnes au maximum */
const AVEC_TOI={zev:()=>['zero','lola'],foo:()=>(S.ft?.l||[0,5]).slice(0,2).map(i=>i==='M'?'maman':CRK[i]),tub:()=>['nadege','titouan'],mam:()=>['mamie','maman'],gra:()=>['maman'],cha:()=>['gardien','voisine'],clb:()=>['papy','piscine'],mai:()=>['lola','maxi'],livre:()=>['lecteur','lectrice'],resto:()=>['chef','client'],esport:()=>['joueur1','joueur2'],tro:()=>['presse','fourchette'],rac:()=>[CRK[raceC()]],cin:()=>['fourchette','frerot']};
/* variante du lieu : le camp de la course, ou ton produit. Avec Presse-Agrume, on est toujours chez lui */
const argDe=(k,o)=>/^co\d$/.test(k)?k:k==='pix'?pxMask(Math.min(2,S.pr.px|0)):k==='rac'&&o.duo===11?11:k==='rac'?raceC():+(String(o.prop||'').split(':')[1]||S.pj.a?.[0]||0);
function setRoom(k,o){let l=k==='rac'&&o.duo===11?[]:AVEC_TOI[k]?.()||[];if(o.duo!=null)l=[CRK[o.duo],...l.filter(x=>x!==CRK[o.duo])].slice(0,2);
 return ART.scene(k,clr(),{arg:argDe(k,o),o:av(),bouche:expr(o.mood||'smile',o.graine),fmt:formatDe(o.vb),cadre:o.cadre||'',invites:l.map(x=>figure(x))})}
/* le décor à utiliser maintenant sur une appli : la mission ou la quête en cours */
const setNow=ap=>{const m=misOf(ap);const k=m?m.x.th||(m.q?S.q.k:''):'';return SETS[k]?k:''};
/* la lumière qui t'éclaire en ce moment sur Goldfish */
const lumGf=()=>{const k=setNow('gf');return k?ART.lumiere(k,argDe(k,{})):clr()};
