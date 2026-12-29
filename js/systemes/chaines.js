/* ---------- vie des autres créateurs ---------- */
/* une collab colle si le style du créateur est aussi celui de la chaîne qui l'accueille */
const colF=(i,st,c)=>colGain(i,colM(st,CR[i].s))*(c&&fit(c,st)>1?1.25:1)*(c?brand(c):1)*(st==='drama'?1.3:1);
const rkOf=(i,st)=>CR[i].rk?Math.min(.6,CR[i].rk+(st==='drama'?DRAMA_RK:0)+(st?FARK[far(st,CR[i].s)]*(1-mit()):0))*(has('casting',5)?.75:1):0;
const rkI=p=>p<.08?0:p<.2?1:2,rkT=p=>p?['faible','moyen','élevé'][rkI(p)]+' ('+Math.max(1,Math.round(p*100))+' %)':'nul';
const hot=i=>S.hot[i]>now();
function drift(k=1){for(let q=0;q<k;q++)CR.forEach((c,i)=>{if(i===13)return;const g=i===12?c.b:c.b*(1+Math.min(.3,S.play/36e3*.2)),w=i===12||i===16?.0006:.004;S.cf[i]=c.f*(1+rnd(-w,w)+(1-c.f/g)*(hot(i)?0:.006))})}
function ranks(quiet){const F=fans();CR.forEach((c,i)=>{if(i===13)return;const a=c.f>F?1:0,b=S.ab[i];if(b==null)S.ab[i]=a;else if(a!==b&&(a?c.f>F*1.01:1)){S.ab[i]=a;if(!quiet&&on('va')&&!(R.rk?.[i]>now())){R.rk={...R.rk,[i]:now()+3e5};if(a)notify('va',c.n+' te repasse devant',fmt(c.f)+' abonnés contre '+fmt(F));else notify('va','Tu dépasses '+c.n,on('col')?'Tu peux maintenant l’inviter dans tes vidéos.':'Un de moins devant toi.')}}})}
/* un créateur tombe : ses abonnés s'effondrent, et tu es éclaboussé si vous avez tourné ensemble */
function fall(i,mine){const c=CR[i],w=fresh('why',WHY);const f0=c.f;S.cf[i]=c.f*rnd(.45,.7);S.hot[i]=now()+HOT;if(S.collab?.i===i&&!mine){S.collab=null}ranks();
 feed(Math.random()<.4&&i!==1?1:'S',(Math.random()<.5?'On a tout vérifié : ':'Ça y est, c’est sorti. ')+c.n+' '+w,{i:mine?undefined:i,e:'Abonnés : '+c.n+' −'+Math.round((1-S.cf[i]/f0)*100)+' %',rp:[[i,FEL[freshI('fl',FEL)]],...reacs(2,[i,1],.3)]});
 if(mine)drStart('col',{i,w});else notify('ra','Drama : '+c.n,'On apprend que '+c.n+' '+w+'.')}
/* ---------- chaînes ---------- */
const logo=(d)=>`<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="${d.br?COL[d.co][1]:'#8b909b'}"/>${LOGO[d.lg][2]}</svg>`;
const chName=c=>c.n||'@'+S.name;
function ideas(c){const k=cat(c)||(lean(c).t?lean(c).k:null),n=k?RING.indexOf(k):0,l=k?[k,RING[(n+(Math.random()<.5?1:3))%4],RING[(n+2)%4]]:shuffle(RING).slice(0,3);c.id=l.map(s=>({s,t:fresh('id'+RING.indexOf(s),IDEA[s])}))}
/* chaque vidéo tire la chaîne vers son style ; les anciennes comptent de moins en moins */
function learn(c,s){theme(s,2);const a=cat(c);for(const k in c.x)c.x[k]*=.85;c.x[s]+=1;c.bv++;const b=cat(c);if(!c.k&&b&&a!==b)notify('sa','Ta chaîne devient : '+STY[b],'Ce style y rapporte 30 % de plus, le style opposé 30 % de moins.');if(on('brand')&&c.br&&c.bv===BRV)notify('sa',chName(c)+' a pris un coup de vieux','Rafraîchis son image pour retrouver 10 %.')}
const stt=c=>{const k=cat(c);return k?STY[k]:'Sans style'};
const bestCh=s=>{const i=S.ch.findIndex(c=>cat(c)===s);return i<0?0:i};
const slot=()=>SUB[S.ch.length-1];
/* fiche branding, pour créer une sous-chaîne ou refaire une image */
function brSheet(keep){const b=R.br,c=b.i==null?{...newCh(b.k)}:S.ch[b.i],k=b.i==null?b.k:cat(c),free=b.i!=null&&!c.br,cost=b.i==null?slot()[1]:free?0:brP(),d={...b,br:1,bv:0};
 const sc=k?brs({...c,k},d):[0,0,1],ok=S.cash>=cost;
 sheet(`<h2>${b.i==null?'Nouvelle sous-chaîne':'Image de la chaîne'}</h2>${b.i==null?`<b>Style</b><div class="pickr">${Object.keys(STY).map(x=>`<button data-a="brk:${x}" class="${x===b.k?'on':''}" aria-pressed="${x===b.k}">${STY[x]}</button>`).join('')}</div>`:''}<div class="brand">${logo(d)}<label><b>Nom</b><input id="brn" maxlength="18" autocomplete="off" value="${esc(b.n)}"></label></div><b>Couleur</b><div class="pickr c6">${COL.map((x,i)=>`<button data-a="brc:${i}" class="${i===b.co?'on':''}" aria-pressed="${i===b.co}" aria-label="${x[0]}" style="background:${x[1]}"></button>`).join('')}</div><b>Logo</b><div class="pickr">${LOGO.map((x,i)=>`<button data-a="brl:${i}" class="${i===b.lg?'on':''}" aria-pressed="${i===b.lg}" aria-label="${x[0]}">${logo({...d,lg:i})}</button>`).join('')}</div><div class="effs">${[['Couleur',sc[0]],['Logo',sc[1]],['Fraîcheur',1]].map(([n,v],q)=>`<div class="${v?'y':''}">${n}<b>${v?'+10 %':k?'0 %':'à voir'}</b></div>`).join('')}</div><p class="note" style="min-height:42px">${k?`Pour « ${STY[k]} », cherche une couleur et un logo qui vont avec.`:'Couleur et logo rapporteront quand ta chaîne aura une catégorie.'}</p><button class="btn big" data-a="brok" aria-disabled="${!ok}">${b.i==null?'Ouvrir la chaîne':'Adopter cette image'} · ${cost?eur(cost):'gratuit'}</button><button class="btn big" style="--a:#fff;--ai:#17181b" data-a="shut">Annuler</button>`,keep);
 if(!keep)document.activeElement?.blur()}
const brKeep=()=>{const n=$('brn');if(n){R.br.n=n.value;0}};
