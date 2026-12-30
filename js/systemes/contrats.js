/* ========== CONTRATS : accepter, négocier, refuser ========== */
const DLV={npA:['np',.12],amA:['am',.1],cbA:['cb',.22]};
const CTR=new Set([...vKeys].filter(k=>MK[k].ad&&k!=='saA'));
for(const k of CTR)NEG[k]??=2;
Object.assign(ACT,{acc:['Accepter'],neg:['Négocier'],ref:['Refuser']});
const VOXG=['','D’accord, on monte un peu.','Bon. Vous êtes dur en affaires.','Là, c’est notre maximum.','Trop, c’est trop. On baisse, et c’est la dernière.','Parfait, on signe !'];
const negNew=m=>{const o=MK[m.k].o[0][0],d=DLV[m.k];return{bk:m.k==='voA'?1:0,v:d?d[1]:o[1],k:o[2],d:o[5]?1:0,x:'',t:0,last:0,cl:[],op:['acc','neg','ref']}};
const nOf=m=>m.n||(CTR.has(m.k)&&m.a==null?negNew(m):null);
/* Maman demande gentiment, Genhar pousse plus fort et risque plus */
const negUp=(m,n)=>n.bk?[3,4,1.5][n.t]||1.5:DLV[m.k]?(maVi(m)?1.25:1.15):maVi(m)?1.4:1.2;
const negPr=(m,n)=>n.bk?[.95,.85,.45][n.t]??.45:Math.max(.2,Math.min(.95,(maVi(m)?.72:.85)-n.t*.2+(lvl()===3?.06:lvl()===0?-.08:0)+COTN[cLv()]));
const negLb=(m,n)=>DLV[m.k]?'+'+Math.round(n.v*100)+' % de revenus':eur(fee(n.v,m.k));
const NSAY={
 M:{acc:['D’accord, dis-leur oui','On accepte, Maman','C’est bon pour moi, tu peux dire oui'],neg:['Tu peux demander un petit peu plus ?','Essaie de leur demander mieux, gentiment','Et si on demandait un peu plus ?'],ref:['Dis-leur non, gentiment','Non merci, pas celle-là','Celle-là, je préfère pas']},
 V:{acc:['Ok, on signe','Vas-y, dis oui','Ça me va. Signe.'],neg:['C’est trop peu. Demande plus.','Fais-les monter','Tu peux gratter encore ?'],ref:['Non. Laisse tomber.','Envoie-les balader','Pas celle-là']}};
const NREF={M:['Je leur ai dit non, avec des fleurs. Ils ont compris.','C’est fait. Je leur ai souhaité une bonne journée. Et une bonne année.','J’ai dit que tu avais piscine. Ils ont été très compréhensifs.'],V:['Fait. Ils pleurent encore.','J’ai raccroché avant la fin de ton message.','Je leur ai dit « non ». En plus long. En beaucoup plus long.']};
const NCTX=['Pas de contrat, et ta communauté apprécie.','Une pub de moins. Personne ne s’en plaint.','Offre refusée. Le monde continue de tourner.'];
/* quand ça rate : soit une dernière offre plus basse, soit plus rien du tout */
const negKo=m=>maVi(m)?.5:.35;
const NKO={M:['Oh mon chéri… ils ont raccroché. J’ai peut-être trop insisté. Je m’en veux un peu. Tu veux du gratin ?','Ils ont dit « tant pis ». J’ai rappelé, c’est la dame du répondeur, maintenant. Elle est très gentille.','C’est tombé à l’eau, mon cœur. Ce n’est pas grave. Moi, je t’aurais payé le double.'],V:['Bon. Ils se sont barrés. Le contrat est mort. J’ai peut-être dit un mot de trop. Ou neuf.','C’est foutu. Ils m’ont raccroché au nez, ces enfoirés. J’ai rappelé pour raccrocher en premier.','Plus de contrat. J’ai tapé du poing sur la table, la table a cassé, et eux aussi.']};
function ctrOpts(m){const n=nOf(m),o=MK[m.k].o[0][0],dl=DLV[m.k];return n.op.map(a=>{
 if(a==='acc')return{t:'Accepter : '+negLb(m,n),c:tchips(trend3(['',0,n.k,o[3],'',n.d,o[6]])),can:true};
 if(a==='neg'){const u=negUp(m,n);return{t:'Négocier',c:tchips([['pos',u>=1.5?'offre ×'+fmt(u,1):'offre +'+Math.round((u-1)*100)+' %'],['neg','tout perdre : '+Math.max(1,Math.round((1-negPr(m,n))*negKo(m)*100))+' %']]),can:true}}
 return{t:'Refuser',c:tchips([['pos','Karma +']]),can:true}})}
function ctrStep(m,i){const w=maVi(m)?'V':'M',n=m.n||(m.n=negNew(m)),a=n.op[i],V=VOX[m.k]||VOXG,o=MK[m.k].o[0][0],me=fresh('ns'+w+a,NSAY[w][a]);m.log=m.log||[];const T=rep=>m.log.push({me,rep}),at=g=>{m.s=Math.max(0,m.o.findIndex(q=>q[0]===g))};
 if(a==='acc'){at(0);T(V[5]);m.sg=1;const d=DLV[m.k];finishTalk(m,['Contrat signé',d?0:n.v,n.k,o[3],'',o[5],o[6]],o[4]);if(d)S.deal[d[0]]=n.v;if(/^rv/.test(m.k))codeUp(-1);gameOn(m.k);return}
 if(a==='ref'){at(2);m.log.push({me,rep:fresh('nr'+w,NREF[w]),dit:1});finishTalk(m,['Contrat refusé',0,4,0,'',undefined,''],/^rv/.test(m.k)?'Cabane Royale l’a appris. Ils apprécient : ton code rapporte plus.':fresh('nc',NCTX));if(/^rv/.test(m.k))codeUp(1);return}
 const u=negUp(m,n);if(Math.random()<negPr(m,n)){n.v*=u;n.t++;if(n.t>=3){n.last=1;T(V[3])}else T(V[n.t%2?1:2])}else if(Math.random()<negKo(m)){at(1);m.log.push({me,rep:fresh('nk'+w,NKO[w]),dit:1});return finishTalk(m,['Négociation ratée',0,0,0,'',undefined,''],'Le contrat est tombé à l’eau. Tu repars avec rien.')}else{n.v*=.85;n.last=1;n.t++;T(VOXG[4])}
 n.op=n.last?['acc','ref']:['acc','neg','ref']}
for(const k of CTR)delete HK[k];
