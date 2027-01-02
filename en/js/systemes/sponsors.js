/* ========== SPONSORS : trois offres toutes les heures, payées tout de suite ==========
 Onglet Sponsors de Ghosted. Louche et Sérieux se bloquent l'un l'autre, Envy fait monter l'argent et ouvre des exclusivités.
 En bas, les contrats longue durée : ils arrivent par message et passent par Agent Genhar.
 S.sp : t début de l'heure · v numéro de l'heure · o les trois offres (b famille, l marque, s argent reçu, f abonnés) · h dernières signatures · vpn le VPN choisi · vu Boréal fermé déjà montré */
/* p : minutes de revenus payées d'un coup · a : part des abonnés, presque toujours perdue · k : karma · no : famille pas compatible.
 Dans m, les quatre premières marques vont de la plus petite à la plus grosse ; les suivantes sont d'une taille moyenne */
const SPB=[
 {n:"Serious",c:'#1f6ae0',m:['sav','ctM','ctE','ctJ','npA','ctA','ctC'],p:5,a:[-.004,-.004,-.004,-.004,-.003,-.003,-.004],k:2,no:2},
 {n:'Fun',c:'#c2570c',m:['ctD','ctB','ctN','ctL','frig','voA','ctO'],p:5,a:[.004,-.003,-.003,.004,-.003,-.003,-.004],k:0},
 {n:"Shady",c:'#a3213f',m:['form','land','rug','casi','vpn','mob'],p:14,a:[-.02,-.02,-.03,-.03,-.02,-.02],k:-4,no:0},
 {n:"Envy exclusive",c:'#b3204e',m:['ctG','ctK','luxe','ctI','ctF','ctH'],p:10,a:[-.01,-.01,-.01,-.01,-.01,-.01],k:0}];
/* SPF : abonnés qu'il faut pour les quatre tailles · SPB5 : pour les autres marques · SPH : une heure · SPEX : boost demandé par chaque exclusivité */
const SPF=[0,0,3e5,1e6],SPB5={npA:5e5,mob:3e5},SPH=36e5,SPEX=[30,40,60,80,40,40];
/* Paranoïa (louche) arrive tôt, Boréal (sérieux, paie le double) à 500 000 abonnés : signer l'un ferme l'autre pour toujours */
const VP={npA:'vpn',vpn:'npA'},SPQ={npA:"Hello, Boreal VPN. No shouting, no ski mask. Just a clean contract."};
const spK=(b,l)=>SPB[b].m[l],spM=(b,l)=>MK[spK(b,l)];
/* les sponsors s'ouvrent à 20 000 abonnés, dès que Maman a écrit (ou que Genhar est là) */
const spOn=()=>S.peak>=SPMIN&&maOk();
/* les marques possibles d'une famille. Boréal fermé se montre une seule fois */
function spPeut(b){const q=S.sp,l=SPB[b].m.map((k,i)=>i).filter(i=>S.peak>=(i>3?SPB5[spK(b,i)]||0:SPF[i])),mx=l.filter(i=>i<4).length;
 return l.filter(i=>{const k=spK(b,i);return(i>3||i>mx-4)&&!(q?.vpn&&VP[k]&&k!==q.vpn&&(q.vu||k==='vpn'))})}
function spTire(f){const q=S.sp;return(f||shuffle(open_('en')?[0,1,2,3]:[0,1,2]).slice(0,3)).map(b=>{const d=q?.o.find(o=>o.b===b)?.l,c=spPeut(b).filter(x=>x!==d),l=c.length?pick(c):0;if(q?.vpn==='vpn'&&spK(b,l)==='npA')q.vu=1;return{b,l,s:0,f:0}})}
const spNeuf=f=>({t:now(),v:1,o:spTire(f),h:[],vpn:S.sp?.vpn||(S.deal.np?'npA':''),vu:S.sp?.vu||0});
/* le boost : ×1 à ×2 selon la cote Envy. Toutes paient un peu mieux avec la notoriété (SPM) */
const fois=c=>'×'+String(1+Math.round(c/10)/10).slice(0,3).replace('.',','),spX=()=>1+Math.round(S.cote/10)/10;
function spGain(b,l){const B=SPB[b],n=l>3?1.3:1+l*.2,a=B.a[l];
 return{c:Math.max(20,Math.max(.3,cashR())*60*(spK(b,l)==='npA'?2*SPB[2].p:B.p)*n)*spX()*Math.sqrt(SPM[tier()])*LV[lvl()].fee*(has('agent',3)?1.3:has('agent',2)?1.15:1)*(S.mood.F>now()?.6:1)*(S.mood.P>now()?1.35:1),f:fans()*a*(a<0&&has('agent',5)?.5:1),k:B.k}}
const spContre=b=>S.sp.h.find(h=>SPB[h.b].no===b&&h.v>=S.sp.v-1);
/* pourquoi une offre est fermée : [dessin, raison, geste, bouton] */
function spVerrou(o){const k=spK(o.b,o.l),q=S.sp,x=spContre(o.b);
 if(q.vpn&&VP[k]&&k!==q.vpn)return[CADN,"Blocked by "+MK[q.vpn].n];
 if(x)return[CADN,"Clashes with "+spM(x.b,x.l).n];
 if(o.b===3&&S.cote<SPEX[o.l]-5)return[CADN,"Opens at Envy "+fois(SPEX[o.l]),'spEn',"Post"];
 return null}
/* part : ce qu'on touche quand Genhar signe à ta place */
function spSigne(o,part=1){const g=spGain(o.b,o.l),k=spK(o.b,o.l);g.c*=part;o.s=g.c;o.f=g.f;if(part===1){if(VP[k])S.sp.vpn=k;S.sp.h=[...S.sp.h,{b:o.b,l:o.l,v:S.sp.v}].slice(-9)}
 earn(g.c);if(g.f>0)spread(g.f);else lose(-g.f/Math.max(1,fans())*100);if(g.k)karma(g.k,"Sponsor: "+MK[k].n);S.bil.P++;if(!S.sw)S.sw=swDe(k);return g}
/* à la fin de l'heure, Genhar signe ce que tu as oublié. Jamais les louches, ni Boréal */
function spGenhar(){if(!auto('agent'))return;let c=0;for(const o of S.sp.o)if(!o.s&&o.b!==2&&!VP[spK(o.b,o.l)]&&!spVerrou(o))c+=spSigne(o,auA()).c;if(c)notify('@agent',"Genhar signed for you",'+'+eur(c)+". You would have made more signing it yourself.",'sp')}
let spCo=-1,spEC=-1;
const spVu=()=>R.app==='gh'&&R.gtab==='s'&&!R.thread&&!$('modal').innerHTML;
function spTemps(n){if(!spOn()){if(!S.crisis&&!R.live&&ripe('msI'))storyGo('msI');return}const q=S.sp;
 if(!q){if(n-(S.lt.msI||0)<25e3)return;S.sp=spNeuf();notify('gh',"Sponsors are open","Three offers are waiting for you in Ghosted.",'sp');if(spVu())show('gh');return}
 if(n-q.t>=SPH){spGenhar();q.t=n-(n-q.t)%SPH;q.v++;q.o=spTire();notify('gh',"3 new offers","They stay for one hour.",'sp');if(spVu())show('gh')}
 const k=spX();if(k!==spCo){spCo=k;if(spVu())show('gh')}
 if(R.app==='en'&&spEC!==S.cote){spEC=S.cote;const e=view.querySelector('.spe2');if(e)e.outerHTML=spoE()}}
T.spt=()=>S.sp?mss(Math.max(0,(S.sp.t+SPH-now())/1e3)):'';

/* ---------- les dessins ---------- */
const spLogo=(n,c)=>`<span class="spa" style="--c:${c}">${n.match(/[a-zA-ZÀ-ÿ]/)[0].toUpperCase()}</span>`;
const spAb=f=>f?`<i class="po ${f<0?'neg':'pos'}">${f<0?'−':'+'}${fmt(Math.abs(f))}${pic('ab')}</i>`:'';
const spKa=k=>{const v=Math.abs(kGain(k));return k?`<i class="po ${k<0?'neg':'pos'}">${k<0?'−':'+'}${v.toLocaleString("en-US",{maximumFractionDigits:1})}${pic('ka')}</i>`:''};
/* une seule forme pour tous les états : mêmes places, même hauteur */
function spCarte(o,i){const B=SPB[o.b],m=spM(o.b,o.l),v=o.s?null:spVerrou(o),g=o.s?null:spGain(o.b,o.l),k=spK(o.b,o.l);
 const tete=`<div class="spl">${v?`<span class="spa">${v[0]}</span>`:spLogo(m.n,B.c)}<div><div class="lig"><small>${o.b===3?m.ty:B.n+' · '+m.ty}</small>${o.s||!open_('en')?'':`<i class="po env">${o.b===3?"Envy exclusive":'Envy '+fois(S.cote)}</i>`}</div><b>${m.n}</b></div></div><p>« ${SPQ[k]||nmx(m.x[0])} »</p>`;
 const prix=o.s?`<i class="po pos">+${eur(o.s)}</i>${spAb(o.f)}`:`<i class="po pos">+${eur(g.c)}</i>${spAb(g.f)}${spKa(g.k)}${v?`<u></u><i class="po rai">${v[0]}${v[1]}</i>`:B.no!=null?`<i class="po blq">${CADN}Blocks ${SPB[B.no].n}</i>`:''}`;
 const geste=o.s?"<span class=\"ok2\">✓ Signed</span>":v?v[2]?`<button class="btn" data-a="${v[2]}">${v[3]}</button>`:'':`<button class="btn" data-a="spS:${i}">Sign</button>`;
 return`<div class="spo ${o.s?'sig':v?'fer':o.b===3?'exc':''}">${tete}<div class="spb"><span class="oxp">${prix}</span>${geste}</div></div>`}
/* les contrats longue durée : Cabane Royale, une boisson (la leur ou la tienne), une console. Boréal reste pour les parties qui l'avaient signé à l'année */
const spLongs=()=>[S.code&&["Shack Royale",'#6a3fd0',codeV(),"Signing with a rival game costs it 10%."],
 S.pr.bo?["Your drink",'#0e7c66',S.biz.marque||0,"You have your own brand: Amen and Cardiac won’t write to you anymore."]:S.deal.am?['Amen','#e0559b',S.deal.am,"Cardiac Energy won’t write to you anymore."]:S.deal.cb&&['Cardiac Energy','#c62828',S.deal.cb,"Amen won’t write to you anymore."],
 S.deal.co&&[SPN[S.pr.cons||0][0],['#16803a','#1f5fd0','#d11f2d'][S.pr.cons||0],S.deal.co,"Now and then, your Basement stream switches to its game."],
 S.deal.np&&["Boreal VPN",'#2a5fd0',S.deal.np,"Signed for the year. Paranoia won’t come back."]].filter(Boolean);
const spPc=v=>'+'+Math.round(v*100)+'%';
function spLong(){const l=spLongs();return`<div class="sph4"><h3>Long term</h3></div>${S.staff.agent||l.length?`<div class="lgd">${l.map((x,i)=>`<button data-a="spL:${i}">${spLogo(x[0],x[1])}<span>${x[0]}</span>${x[2]?`<i class="po pos">${spPc(x[2])}</i>`:''}</button>`).join('')}${'<div class="lbr"><u>+</u></div>'.repeat(Math.max(0,3-l.length))}</div>`:`<div class="lgv"><span class="av" style="overflow:hidden">${mug('agent')}</span><div><b>You need Agent Genhar</b><small>Only he lands these deals.</small></div><button class="btn" data-a="to:hu">Hire</button></div>`}`}
function spoH(){if(!spOn())return`<div class="verrou"><div class="pair">${spLogo('S','#1f6ae0')}${spLogo('F','#c2570c')}${spLogo('L','#a3213f')}</div><b>${CADN}Sponsors locked</b></div>`;
 if(!S.sp)return"<p class=\"note\" style=\"margin-top:14px\">Mom is reading your emails. The first offers are on their way.</p>";return`<div class="sph4"><h3>This hour’s offers</h3><span>Next ones in <b data-t="spt"></b></span></div>${S.sp.o.map(spCarte).join('')}${spLong()}`}
/* sur Envy : le boost, qui monte à chaque photo */
const spoE=()=>`<button class="spe2" data-a="spGh"><div class="spz"><strong>${fois(S.cote)}</strong><div><b>Envy boost</b><div class="cbar"><i style="width:${Math.max(3,S.cote)}%"></i></div><small>${now()-S.lastPic>18e4&&S.cote>cMin()?"It’s dropping: post a photo.":spOn()?"Your sponsors pay "+fois(S.cote)+'.':"Every photo raises it."}</small></div></div></button>`;

/* ---------- les créateurs à inviter, sur SkipAd ---------- */
function creL(){const c=S.cols[0],F=fans();
  return !on('col')?`<div class="verrou"><div class="pair">${face(0)}${face(5)}${face(2)}</div><b>${CADN}Collabs locked</b></div>`:`${c?`<div class="card" style="margin-top:6px"><div class="pic">${room(S.home,{mood:'shock',duo:c.i,vb:WIDE})}</div><div><b>${esc(c.t)}</b><p class="note">Your video with ${CR[c.i].n} is being edited on SkipAd.</p><button class="btn big" data-a="stab:">See the edit</button></div></div>`:''}<p class="note" style="margin:4px 0">${open_('sa')?`Tap a creator to see their channel. With your reputation, ${Math.round(yesP()*100)}% say yes.`:"Collab videos come out on SkipAd, from 1,000 followers."}</p>${CR.map((x,i)=>[x,i]).sort((a,b)=>a[0].f-b[0].f).map(([x,i])=>{if(i===13&&!dash()||i===3&&S.pr.fall)return '';const cd=S.ccd[i]>now(),big=!libre(i),rel=S.rel[i]||0;return `<div class="cre ${big?'no':''}"><button class="who" data-a="prof:${i}">${face(i)}<span><b>${x.n}</b><p>${fmt(x.f)} followers · ${STY[x.s]}${ami(i)?" <span class=\"tag ami\">Friend</span>":''}${S.ch.some(h=>cat(h)===x.s)?" <span class=\"tag\" style=\"margin:0\">Good match</span>":''}</p>${on('sc')?`<p>Risk: <span class="risk r${rkI(x.rk)}">${rkT(x.rk)}</span></p>`:''}</span></button>${i===13&&S.enz.st<6?`<span class="note">Mad at you</span>`:enCol(i)||S.cola.some(c=>c.i===i)?`<button class="btn" data-a="stab:">SkipAd</button>`:hot(i)?`<span class="note">Mid-<br>scandal</span>`:big?"<span class=\"note\">Too<br>famous</span>":cd?`<span class="note">Resting<br>${dur((S.ccd[i]-now())/1000)}</span>`:`<button class="btn" data-a="invite:${i}" aria-disabled="${colBloc(i)||!open_('sa')}">Invite</button>`}</div>`}).join('')}`;}
