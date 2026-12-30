/* ========== LE MATCH D'E-SPORT : UN BRAS DE FER ==========
   Une barre au milieu. Tu tapotes pour la pousser chez eux, Capitaine Clavier pousse dans l'autre sens. Premier à 2 manches.
   Une bonne équipe le ralentit. Après chaque pause, il pousse plus fort : une deuxième partie doit rester un défi.
   S.pj : win, los · rs = [appuis, secondes, gagnée] par manche · vu = on montre la dernière manche · fi = résultat final
   R.tf : la manche en cours (x = position de la barre, 0 perdu, 1 gagné) */
const TFT=10,TFP=.032,TFE=[.125,.15,.175];
const tfDur=()=>1+Math.min(.4,S.comN*.2);
/* la force de Clavier, par seconde ; il s'énerve par à-coups, et pousse un peu plus sur la fin */
const tfForce=(m,t,q=S.pj.q)=>TFE[Math.min(2,m)]*(1-.03*Math.max(-2,Math.min(6,q)))*tfDur()*(1+.4*Math.sin(t*2.3))*(t>TFT-3?1.15:1);
function tfTap(){const f=R.tf;if(!f?.run)return;f.x+=TFP;f.n++;beep(420+f.x*500,.025);const b=$('tfb');if(b){b.classList.remove('tac');void b.offsetWidth;b.classList.add('tac')}if(f.x>=1)tfFin(1)}
/* avance la manche de dt secondes */
function tfPas(dt){const f=R.tf;f.t+=dt;f.x-=tfForce(S.pj.win+S.pj.los,f.t)*dt;if(f.x<=0)return tfFin(0);if(f.t>=TFT)tfFin(f.x>=.5?1:0)}
function tfBoucle(t){const f=R.tf;if(!f)return;if(R.app!=='pj'||!$('tfk')){R.tf=null;return}
 const dt=Math.min(.05,(t-f.l)/1e3);f.l=t;
 if(!f.run){f.cd-=dt;const n=Math.ceil(f.cd/.6);txt($('tfc'),n>0?String(n):'Tape !');if(n!==f.cn){f.cn=n;beep(n>0?440:880,.08)}if(f.cd<=0){f.run=1;$('tfb').classList.add('go')}}
 else{tfPas(dt);if(R.tf!==f)return;txt($('tfc'),Math.ceil(TFT-f.t)+' s')}
 $('tfk').style.left=$('tfm').style.width=Math.max(0,Math.min(1,f.x))*100+'%';requestAnimationFrame(tfBoucle)}
function tfFin(g){const f=R.tf,p=S.pj;R.tf=null;g?p.win++:p.los++;p.rs=[...(p.rs||[]),[f.n,Math.max(1,Math.round(f.t)),g]].slice(-5);p.vu=1;g?beep(880,.2):beep(180,.3);if(R.app==='pj')show('pj');save()}

/* ---------- l'écran ---------- */
const maScore=p=>`<div class="mas"><div>${moi(p.fi?p.win>p.los?1:3:R.tf?4:6)}<b>Toi</b></div><p><b>${p.win}</b><i></i><b>${p.los}</b></p><div>${visage('clavier')}<b>Clavier</b></div></div>`;
const maVue=()=>{const p=S.pj,l=p.rs||[],d=l.at(-1),m=p.win+p.los+1;
 if(p.fi){const g=p.win>p.los;return`${maScore(p)}<div class="mar ${g?'g':'b'}" role="status"><b>${g?'Victoire !':'Défaite'}</b><span>${g?'Capitaine Clavier a jeté son clavier. Il en a d’autres.':'Capitaine Clavier fait un tour d’honneur. En trottinette.'}</span></div><div class="mal">${l.map((x,i)=>`<div><span>Manche ${i+1}</span><em>${x[0]} appuis en ${x[1]} s</em><b class="${x[2]?'g':'b'}">${x[2]?'Gagnée':'Perdue'}</b></div>`).join('')}</div><button class="btn big" data-a="mafin">${g?'Soulever la coupe':'Retourner s’entraîner'}</button>${g?'':'<p class="pjl">3 minutes d’entraînement. Ton équipe en sortira plus forte.</p>'}`}
 if(p.vu&&d)return`${maScore(p)}<div class="mar ${d[2]?'g':'b'}" role="status"><b>${d[2]?'Manche gagnée !':'Manche perdue'}</b><span>${d[0]} appuis en ${d[1]} s, soit ${fmt(d[0]/d[1],1)} par seconde.</span></div><button class="btn big" data-a="masuite">${p.win>=2||p.los>=2?'Voir le résultat':'Manche suivante'}</button>`;
 const f=R.tf,x=(f?f.x:.5)*100;
 return`${maScore(p)}<div class="tfz"><i id="tfm" style="width:${x}%"></i><b id="tfk" style="left:${x}%"></b></div><p class="tfc" id="tfc">${f?'':'Manche '+m}</p>${f?`<button class="tfb ${f.run?'go':''}" id="tfb" data-a="tftap" data-tf aria-label="Pousser la barre">${taMain}</button>`:`<button class="btn big" data-a="tfgo">Commencer</button>`}<p class="pjl tfl">Tapote le plus vite possible pour pousser la barre chez Clavier.</p>`};
const taMain='<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M22 34V13a5 5 0 0 1 10 0v14l13 3a6 6 0 0 1 5 7l-2 12a8 8 0 0 1-8 7H29a9 9 0 0 1-7-4L11 38a4.500 4.500 0 0 1 7-6z" fill="#fff" stroke="#17181b" stroke-width="3.500" stroke-linejoin="round"/></svg>';
Object.assign(A,{
 tfgo(){const p=S.pj;if(!pjs()?.m||p.vu||p.fi||R.tf)return;R.tf={x:.5,t:0,n:0,run:0,cd:1.8,cn:9,l:performance.now()};show('pj');requestAnimationFrame(tfBoucle)},
 tftap(_,ev){if(ev&&ev.detail===0)tfTap()},
 masuite(){const p=S.pj;if(!pjs()?.m||!p.vu)return;p.vu=0;if(p.win>=2||p.los>=2){p.fi=1;p.win>=2?chime():beep(160,.4)}show('pj');save()},
 mafin(){const p=S.pj;if(!pjs()?.m||!p.fi)return;if(p.win>=2)pjNext('Vous êtes champions !');else{p.q++;p.s--;p.l='';p.fi=0;pjInit();show('pj')}save()}});
/* plusieurs doigts comptent ; c'est le doigt posé qui pousse */
phone.addEventListener('pointerdown',e=>{if(R.tf?.run&&e.target.closest('[data-tf]')){e.preventDefault();tfTap()}});
