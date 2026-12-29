/* ---------- cote Envy ---------- */
function cote(d){const a=cLv();if(d>0)d*=1-S.cote/140;S.cote=Math.max(0,Math.min(100,S.cote+d));if(cLv()>a)notify('en','Ta cote : '+COTE[cLv()][1],'Les marques paient ×'+String(COTM[cLv()]).replace('.',',')+' dans Ghosted.')}
function conTick(n,dt){if(!open_('en'))return;if(n-S.lastPic>18e4&&S.cote>cMin())S.cote=Math.max(cMin(),S.cote-dt/45);
 /* une marque de ton niveau de cote t'écrit toutes les 5 à 8 minutes */
 if(cLv()&&on('gh')&&n>(S.conN||0)&&!S.crisis){if(S.msgs.some(m=>MK[m.k]?.ct&&m.a==null)){S.conN=n+6e4;return}S.conN=n+rnd(5,8)*6e4;push({k:oldest(CT[cLv()]),x:0,o:shuffle([[0,0],[1,0],[2,0]])})}}
const cx=x=>'×'+String(x).replace('.',',');
