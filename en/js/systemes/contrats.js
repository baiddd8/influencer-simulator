/* ========== CONTRATS : accepter, négocier, refuser ========== */
const DLV={npA:['np',.12],amA:['am',.1],cbA:['cb',.22]};
const CTR=new Set([...vKeys].filter(k=>MK[k].ad&&k!=='saA'));
for(const k of CTR)NEG[k]??=2;
Object.assign(ACT,{acc:["Accept"],neg:["Negotiate"],ref:["Decline"]});
const VOXG=['',"Okay, we’ll go up a little.","Fine. You drive a hard bargain.","That’s as high as we go.","Enough is enough. We’re going down, and that’s final.","Perfect, let’s sign!"];
const negNew=m=>{const o=MK[m.k].o[0][0],d=DLV[m.k];return{bk:m.k==='voA'?1:0,v:d?d[1]:o[1],k:o[2],d:o[5]?1:0,x:'',t:0,last:0,cl:[],op:['acc','neg','ref']}};
const nOf=m=>m.n||(CTR.has(m.k)&&m.a==null?negNew(m):null);
/* Maman demande gentiment, Genhar pousse plus fort et risque plus */
const negUp=(m,n)=>n.bk?[3,4,1.5][n.t]||1.5:DLV[m.k]?(maVi(m)?1.25:1.15):maVi(m)?1.4:1.2;
const negPr=(m,n)=>n.bk?[.95,.85,.45][n.t]??.45:Math.max(.2,Math.min(.95,(maVi(m)?.72:.85)-n.t*.2+(lvl()===3?.06:lvl()===0?-.08:0)+COTN[cLv()]));
const negLb=(m,n)=>DLV[m.k]?'+'+Math.round(n.v*100)+"% income":eur(fee(n.v,m.k));
const NSAY={
 M:{acc:["Okay, tell them yes","We’ll take it, Mom","Works for me, you can say yes"],neg:["Can you ask for a tiny bit more?","Try asking them for better, nicely","What if we asked for a little more?"],ref:["Tell them no, nicely","No thanks, not that one","I’d rather skip that one"]},
 V:{acc:["Ok, let’s sign","Go ahead, say yes","Works for me. Sign it."],neg:["Too low. Ask for more.","Push them up","Can you squeeze out more?"],ref:["No. Forget it.","Tell them to get lost","Not that one"]}};
const NREF={M:["I told them no, with flowers. They got it.","Done. I wished them a nice day. And a happy new year.","I said you had swim practice. They were very understanding."],V:["Done. They’re still crying.","I hung up before the end of your text.","I told them “no”. But longer. So much longer."]};
const NCTX=["No deal, and your community respects it.","One less ad. Nobody’s complaining.","Offer declined. The Earth keeps spinning."];
/* quand ça rate : soit une dernière offre plus basse, soit plus rien du tout */
const negKo=m=>maVi(m)?.5:.35;
const NKO={M:["Oh sweetie… they hung up. Maybe I pushed too hard. I feel a little bad. Want some casserole?","They said “oh well”. I called back, and now it’s the voicemail lady. She’s very sweet.","It fell through, honey. It’s okay. I would’ve paid you double."],V:["So. They bailed. The deal’s dead. I may have said one word too many. Or nine.","It’s toast. They hung up on me, those weasels. I called back so I could hang up first.","No more deal. I slammed my fist on the table, the table broke, and so did they."]};
function ctrOpts(m){const n=nOf(m),o=MK[m.k].o[0][0],dl=DLV[m.k];return n.op.map(a=>{
 if(a==='acc')return{t:"Accept: "+negLb(m,n),c:tchips(trend3(['',0,n.k,o[3],'',n.d,o[6]])),can:true};
 if(a==='neg'){const u=negUp(m,n);return{t:"Negotiate",c:tchips([['pos',u>=1.5?"offer ×"+fmt(u,1):"offer +"+Math.round((u-1)*100)+'%'],['neg',"lose it all: "+Math.max(1,Math.round((1-negPr(m,n))*negKo(m)*100))+'%']]),can:true}}
 return{t:"Decline",c:tchips([['pos','Karma +']]),can:true}})}
function ctrStep(m,i){const w=maVi(m)?'V':'M',n=m.n||(m.n=negNew(m)),a=n.op[i],V=VOX[m.k]||VOXG,o=MK[m.k].o[0][0],me=fresh('ns'+w+a,NSAY[w][a]);m.log=m.log||[];const T=rep=>m.log.push({me,rep}),at=g=>{m.s=Math.max(0,m.o.findIndex(q=>q[0]===g))};
 if(a==='acc'){at(0);T(V[5]);m.sg=1;const d=DLV[m.k];finishTalk(m,["Deal signed",d?0:n.v,n.k,o[3],'',o[5],o[6]],o[4]);if(d)S.deal[d[0]]=n.v;if(/^rv/.test(m.k))codeUp(-1);gameOn(m.k);return}
 if(a==='ref'){at(2);m.log.push({me,rep:fresh('nr'+w,NREF[w]),dit:1});finishTalk(m,["Deal declined",0,4,0,'',undefined,''],/^rv/.test(m.k)?"Shack Royale heard about it. They’re impressed: your code pays more.":fresh('nc',NCTX));if(/^rv/.test(m.k))codeUp(1);return}
 const u=negUp(m,n);if(Math.random()<negPr(m,n)){n.v*=u;n.t++;if(n.t>=3){n.last=1;T(V[3])}else T(V[n.t%2?1:2])}else if(Math.random()<negKo(m)){at(1);m.log.push({me,rep:fresh('nk'+w,NKO[w]),dit:1});return finishTalk(m,["Negotiation failed",0,0,0,'',undefined,''],"The deal fell through. You leave with nothing.")}else{n.v*=.85;n.last=1;n.t++;T(VOXG[4])}
 n.op=n.last?['acc','ref']:['acc','neg','ref']}
for(const k of CTR)delete HK[k];
