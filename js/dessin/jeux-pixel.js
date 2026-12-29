/* ================= LES JEUX, EN PIXEL ART =================
 Un écran fait 96 × 72 gros pixels. ART.jeu('ca') donne l'image d'un jeu, ART.JEUX la liste.
 calque(p=>…) : p.r rectangle, p.d disque, p.s petit dessin fait de lettres, p.t texte. */
Object.assign(ART,(()=>{
const LX=96,LY=72;
/* police 3 × 5 : chaque lettre, ligne par ligne, en bits */
const F35={A:[2,5,7,5,5],B:[6,5,6,5,6],C:[3,4,4,4,3],D:[6,5,5,5,6],E:[7,4,6,4,7],F:[7,4,6,4,4],G:[3,4,5,5,3],H:[5,5,7,5,5],I:[7,2,2,2,7],J:[1,1,1,5,2],K:[5,5,6,5,5],L:[4,4,4,4,7],M:[17,27,21,17,17],N:[9,13,11,9,9],O:[2,5,5,5,2],P:[6,5,6,4,4],Q:[2,5,5,6,3],R:[6,5,6,5,5],S:[3,4,2,1,6],T:[7,2,2,2,2],U:[5,5,5,5,7],V:[5,5,5,5,2],W:[17,17,21,27,17],X:[5,5,2,5,5],Y:[5,5,2,2,2],Z:[7,1,2,4,7],0:[7,5,5,5,7],1:[2,6,2,2,7],2:[6,1,2,4,7],3:[6,1,2,1,6],4:[5,5,7,1,1],5:[7,4,6,1,6],6:[3,4,7,5,7],7:[7,1,2,2,2],8:[7,5,7,5,7],9:[7,5,7,1,6],'€':[3,6,4,6,3],'!':[2,2,2,0,2],'?':[6,1,2,0,2],'.':[0,0,0,0,2],',':[0,0,0,2,4],':':[0,2,0,2,0],'/':[1,1,2,4,4],'-':[0,0,7,0,0],'+':[0,2,7,2,0],'%':[5,1,2,4,5],'#':[5,7,5,7,5],'@':[7,5,5,4,7],'*':[5,2,7,2,5],'×':[0,5,2,5,0]};
const larg=k=>k==='M'||k==='W'?5:k==='N'?4:k===' '||'!.,:'.includes(k)&&k!=='!'?2:3;
function calque(f,cl=''){const b=new Array(LX*LY),p={
 r(x,y,w,h,c){for(let j=Math.max(0,y|0);j<Math.min(LY,(y|0)+h);j++)for(let i=Math.max(0,x|0);i<Math.min(LX,(x|0)+w);i++)b[j*LX+i]=c},
 d(x,y,r,c){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)p.r(x+i,y+j,1,1,c)},
 s(x,y,l,pal,m){l.forEach((q,j)=>[...q].forEach((k,i)=>{const c=pal[k];if(c)p.r(x+(m?q.length-1-i:i),y+j,1,1,c)}))},
 t(t,x,y,c){for(const k of t){const l=larg(k);(F35[k]||[]).forEach((v,j)=>{for(let i=0;i<l;i++)if(v>>(l-1-i)&1)p.r(x+i,y+j,1,1,c)});x+=l+1}},
 /* texte centré sur une petite plaque sombre */
 tb(t,x,y,c,o='#14121c'){const w=[...t].reduce((a,k)=>a+larg(k)+1,-1),X=Math.round(x-w/2);p.r(X-2,y-2,w+4,9,o);p.t(t,X,y,c)}};
 f(p);const co={};for(let y=0;y<LY;y++)for(let x=0;x<LX;){const c=b[y*LX+x];let n=1;if(c){while(x+n<LX&&b[y*LX+x+n]===c)n++;(co[c]=co[c]||[]).push(`M${x} ${y}h${n}v1h-${n}z`)}x+=n}
 return`<g${cl?` class="${cl}"`:''}>${Object.entries(co).map(([c,l])=>`<path fill="${c}" d="${l.join('')}"/>`).join('')}</g>`}
/* petits personnages : k contour, h tête, s peau, t haut, p bas, b pieds */
const GARS=['..kkkk..','.khhhhk.','khhhhhhk','khsssshk','ksksksk.','kssssssk','.kkkkkk.','kttttttk','stttttts','stttttts','.kttttk.','.kppppk.','.kpkkpk.','.kpkkpk.','.kbkkbk.'];
const pal=(h,t,p='#3b4a8c',s='#f2b48f',b='#5a3a22')=>({k:'#14121c',h,t,p,s,b});
const degrade=(p,l,y0=0,hh=LY)=>l.forEach((c,i)=>p.r(0,y0+Math.round(i*hh/l.length),LX,Math.ceil(hh/l.length)+1,c));
const vie=(p,x,y,w,n,c='#e0303f')=>{p.r(x-1,y-1,w+2,5,'#14121c');p.r(x,y,w,3,'#4a2030');p.r(x,y,Math.round(w*n),3,c);p.r(x,y,Math.round(w*n),1,'#ffffff')};
const JEUX={
/* bataille royale : on construit plus vite que son ombre */
ca:()=>calque(p=>{degrade(p,['#4aa3ea','#62b5f2','#7cc6f8','#9ad7fb'],0,44);for(const[x,y]of[[10,20],[38,16],[58,25]]){p.r(x,y,12,3,'#ffffff');p.r(x+2,y-2,7,2,'#ffffff');p.r(x+1,y+3,10,1,'#cfe9fb')}
  for(let x=0;x<LX;x++){const h=36+Math.round(Math.sin(x/9)*4+Math.sin(x/4)*1.5);p.r(x,h,1,40,'#3f8f4a');p.r(x,h,1,1,'#57ad5a')}
  for(let x=0;x<LX;x++){const h=51+Math.round(Math.sin(x/13+1)*2);p.r(x,h,1,24,'#6cc24a');p.r(x,h,1,2,'#8fe06a');if(x%7===3)p.r(x,h+5+x%4,2,1,'#57a83a')}
  /* la tempête */for(let y=0;y<LY;y++){const x=78+Math.round(Math.sin(y/5)*2);for(let i=x;i<LX;i++)if((i+y)%2)p.r(i,y,1,1,'#7b3fd0');p.r(x,y,1,1,'#c79bff')}
  /* la cabane */const m='#b9763c',f='#8a5226',c='#d99a5c';for(const[x,y,w,h]of[[26,36,22,17],[26,20,22,15]]){p.r(x,y,w,h,m);for(let i=0;i<w;i+=4)p.r(x+i,y,1,h,f);p.r(x,y,w,1,c);p.r(x,y+h-1,w,1,f);p.r(x,y,1,h,'#14121c');p.r(x+w,y,1,h+1,'#14121c')}
  for(let i=0;i<14;i++)p.r(24+i,19-i+3,27-i*2,1,i%3?'#7a4319':'#94561f');p.r(32,43,8,10,'#3a200c');p.r(33,25,6,6,'#8fd8ff');p.r(35,25,1,6,'#14121c');for(let i=0;i<18;i++){p.r(8+i,53-i,3,2,i%2?m:c);p.r(8+i,55-i,3,1,f)}},'')
 +calque(p=>{p.s(54,38,GARS,pal('#ffd23e','#ff4fd8'));p.r(62,38,1,9,'#6b4423');p.r(59,37,7,1,'#c9d2da');p.r(58,38,2,1,'#c9d2da');p.r(65,38,2,1,'#c9d2da')},'gB')
 +calque(p=>{p.s(6,55,GARS,pal('#5fd38a','#2f6fe0'));p.r(70,8,9,6,'#2f6fe0');p.r(70,8,9,1,'#8fc2ff');p.r(66,3,17,4,'#ff5a4a');p.r(68,1,13,2,'#ff8a7a');p.r(68,7,1,2,'#14121c');p.r(80,7,1,2,'#14121c')},'gA'),
/* roi de la colline */
rvA:()=>calque(p=>{degrade(p,['#ff8f5a','#ffa766','#ffc078','#ffd793','#ffe9b5'],0,60);p.d(76,16,7,'#fff6cf');for(let x=0;x<LX;x++){const h=48+Math.round(Math.sin(x/7)*3);p.r(x,h,1,30,'#c4704a')}
  for(let i=0;i<9;i++){const w=16+i*9,x=48-(w>>1),y=26+i*5;p.r(x,y,w,6,'#8a4a24');p.r(x,y,w,2,'#6cc24a');p.r(x,y,w,1,'#a4e67a');for(let k=2;k<w-2;k+=6)p.r(x+k+i%3,y+3,2,1,'#6b3618')}},'')
 +calque(p=>{p.r(55,3,1,23,'#14121c');p.r(56,3,11,7,'#e0303f');p.r(56,3,11,1,'#ff8a8f');p.r(65,3,2,2,'#ffa766');p.r(65,8,2,2,'#ffa766');p.r(59,5,1,3,'#ffd23e');p.r(61,5,1,3,'#ffd23e');p.r(59,7,3,1,'#ffd23e')},'gA')
 +calque(p=>{p.s(43,11,GARS,pal('#7b5cff','#7b5cff','#3a2a7a'));p.r(44,8,6,3,'#ffd23e');p.r(44,7,1,1,'#ffd23e');p.r(47,7,1,1,'#ffd23e');p.r(49,7,1,1,'#ffd23e')},'gB')
 +calque(p=>{p.s(16,41,GARS,pal('#ff5a4a','#ff5a4a','#7a2a2a'));p.s(70,36,GARS,pal('#2fa7c4','#2fa7c4','#1d5560'),1);for(const[x,y]of[[30,30],[33,27],[64,28],[61,25]])p.r(x,y,2,2,'#ffffff');p.tb('MA COLLINE!',24,31,'#ffffff')}),
/* la guerre, avec 900 Go de mise à jour */
rvB:()=>calque(p=>{degrade(p,['#8f8a63','#a39d74','#b8b08a','#c9c29c'],0,40);const im=(x,y,w,c,o)=>{p.r(x,y,w,44-y,c);p.r(x+w-3,y,3,44-y,o);for(let i=x+3;i<x+w-5;i+=6)for(let j=y+4;j<40;j+=7){p.r(i,j,3,4,(i*j)%5?'#2f2d20':'#ffb02e')}for(let i=0;i<w;i+=3)if((i+x)%2)p.r(x+i,y-1,2,1,c)};
  im(2,20,17,'#6f6b4c','#57543a');im(22,12,13,'#7a7553','#605c40');im(64,16,18,'#6f6b4c','#57543a');im(84,24,14,'#7a7553','#605c40');p.r(0,44,LX,30,'#7d7750');for(let i=0;i<60;i++)p.r((i*37)%LX,46+(i*13)%26,3,1,i%2?'#6a6442':'#8f8860');p.r(30,40,34,5,'#57543a');for(let i=0;i<7;i++)p.r(30+i*5,40,4,3,i%2?'#a08a55':'#8a7546');for(let j=0;j<14;j++)p.r(76+Math.round(Math.sin(j/2)*2),14-j,5+(j>>2),1,'#4a4732')},'')
 +calque(p=>{p.s(43,26,GARS.map(l=>l),pal('#3a4a2a','#4d5a3a','#3a3f2a','#d9a07a'));p.r(39,34,6,2,'#14121c')},'gB')
 +calque(p=>{p.s(42,40,['kkkkkkkkkkkkkk'],{k:'#57543a'});const g='#33363d',c='#4a4f5c';for(let i=0;i<20;i++)p.r(50+(i>>1),52+i,9+(i>>1),1,i%5?g:c);p.r(50,49,5,4,c);p.r(51,46,2,4,g);for(let i=0;i<9;i++)p.r(50+i,60+i,6,3,'#6a5a3a');
  for(const[x,y,w,h]of[[47,28,1,4],[47,36,1,4],[41,33,4,1],[50,33,4,1]])p.r(x,y,w,h,'#ffffff');p.d(9,20,7,'#1f2a18');p.d(9,20,6,'#2f4a26');p.r(9,14,1,7,'#7ff09a');p.r(12,17,2,2,'#ff4a3d');p.tb('MAJ 900 GO',72,13,'#ffd23e')},''),
/* tir tactique, très poli */
rvC:()=>calque(p=>{p.r(0,0,LX,LY,'#22304a');for(let i=0;i<26;i++){p.r(i,i>>1,1,LY-i,'#2f4060');p.r(LX-1-i,i>>1,1,LY-i,'#2f4060')}for(let i=0;i<26;i+=6){p.r(i,i>>1,1,LY-i,'#22304a');p.r(LX-1-i,i>>1,1,LY-i,'#22304a')}p.r(26,13,44,33,'#3a4f78');p.r(26,13,44,4,'#d13b4c');p.r(26,13,44,1,'#ff7a86');for(let y=46;y<LY;y++){const k=y-46;p.r(26-k,y,44+k*2,1,(k>>2)%2?'#4a5f80':'#54698c')}
  p.r(39,24,18,22,'#141d30');p.r(38,23,20,1,'#6a80aa');for(const[x,y,w,h]of[[28,36,10,10],[60,34,9,12]]){p.r(x,y,w,h,'#c98e54');p.r(x,y,w,1,'#e9b56c');p.r(x,y,1,h,'#8a5a34');p.r(x+2,y+3,w-4,1,'#8a5a34');p.r(x+2,y+6,w-4,1,'#8a5a34')}},'')
 +calque(p=>{p.s(43,31,GARS,pal('#d13b4c','#d13b4c','#3a1a2a'))},'gB')
 +calque(p=>{p.r(58,18,29,10,'#14121c');p.r(59,19,27,8,'#ffffff');p.r(58,28,3,2,'#14121c');p.t('PARDON',60,21,'#d13b4c');p.r(6,31,34,10,'#14121c');p.r(7,32,32,8,'#ffffff');p.t('DE RIEN!',8,34,'#22304a');
  const g='#33c4b0',c='#1f8a7c';p.r(45,49,8,23,'#14121c');p.r(46,50,6,14,'#6b7694');p.r(47,50,1,14,'#aeb8d4');p.r(48,47,2,3,'#14121c');p.r(46,64,6,8,'#4a5470');p.r(41,60,16,12,'#14121c');p.r(42,61,14,11,g);p.r(42,61,14,2,'#7ff0de');for(const y of[64,67,70])p.r(42,y,14,1,c);p.r(47,35,1,3,g);p.r(47,41,1,3,g);p.r(42,39,3,1,g);p.r(50,39,3,1,g);},''),
/* le jeu mobile gratuit (89 €) */
mob:()=>calque(p=>{degrade(p,['#2a0f40','#3a1656','#4f2070','#6b2f86','#8a3f8f'],0,54);for(let x=0;x<LX;x++){const h=30+Math.abs((x*7%40)-20)*.7|0;p.r(x,h,1,30,'#2f0f40')}p.d(14,12,5,'#ffe9b0');p.d(16,11,4,'#3a1656');p.r(0,52,LX,20,'#7a2e1f');p.r(0,52,LX,2,'#c4553a');for(let i=0;i<30;i++)p.r((i*23)%LX,56+(i*7)%15,4,1,i%2?'#5f2016':'#94402c')},'')
 +calque(p=>{p.s(14,34,['....kkkkk...','...kgggggk..','..kgggggggk.','..kgkkkkkgk.','..kgkskskgk.','..kgkkkkkgk.','...kgggggk..','.kkkkkkkkkk.','krrkdddddkgk','krrkdddddkgk','.kkkdyyydkk.','...kdddddk..','...kddkddk..','...kggkggk..','...kggkggk..','..kkkkkkkk..'],{k:'#14121c',g:'#c9d2da',d:'#5b74c4',y:'#ffd23e',r:'#e0303f',s:'#ffffff'});for(let i=0;i<13;i++)p.r(26+(i>>1),44-i,2,1,i<3?'#8a5a34':'#ffffff')},'gB')
 +calque(p=>{p.s(49,36,['k............k..','kk..kkkkkk..kk..','kgkkggggggkkgk..','.kgggggggggggk..','.kggwwgggwwggk..','.kggwkgggwkggk..','.kgggggggggggk..','.kggkkkkkkkggk..','.kggkwkwkwkggk..','..kggkkkkkggk...','.kkggggggggkkk..','kgggkooooookgggk','kgggkooooookgggk','kggk.kooook.kggk','.kk..kggggk..kk.','....kggkkggk....','....kggkkggk....','....kggkkggk....','...kkkkkkkkkk...'],{k:'#14121c',g:'#5fae78',w:'#ffffff',o:'#c98e54'})},'gA')
 +calque(p=>{vie(p,12,29,18,.35);vie(p,48,31,18,.95);p.r(18,11,60,17,'#14121c');p.r(19,12,58,15,'#ffd23e');p.r(19,12,58,2,'#fff0a8');p.t('HEROS LEGENDE',22,15,'#7a2e1f');p.t('89€',42,21,'#e0303f');p.r(75,13,1,1,'#7a6a2a');p.tb('-9999',34,58,'#ffffff')},''),
/* rallye */
co0:()=>calque(p=>{degrade(p,['#3a7fd0','#5a9fe4','#86c2f2','#bfe4fb'],0,32);p.d(20,14,5,'#fff6cf');for(let x=0;x<LX;x++){p.r(x,24+Math.abs((x*5%36)-18)*.5|0,1,14,'#4a6f9a');p.r(x,29+Math.abs((x*3%22)-11)*.4|0,1,12,'#3f8f4a')}
  for(let y=36;y<LY;y++){const k=y-36,w=8+k*2.1,b=Math.floor(90/(k+3))%2,c=48+Math.round(Math.sin(k/14)*3);p.r(0,y,LX,1,b?'#4fae4a':'#46a042');p.r(c-w/2-3-k/8,y,w+6+k/4,1,b?'#ffffff':'#e0303f');p.r(c-w/2,y,w,1,b?'#565a68':'#505462');if(!b)p.r(c-(k>>4),y,1+(k>>3),1,'#ffffff')}
  for(const[x,y,h]of[[8,30,8],[86,28,10],[74,33,4],[24,33,4]]){p.r(x,y+h-2,2,4,'#6b4423');for(let i=0;i<h;i++)p.r(x+1-(i>>1),y-4+i,(i>>1)*2+1,1,i%2?'#2f7a3a':'#3a9048')}},'')
 +calque(p=>{p.s(28,48,['.......kkkkkkkkkk.......','......kwwwwwwwwwwk......','.....kwwbbbbbbbbwwk.....','....kggkbbbbbbbbkggk....','..kkggggkkkkkkkkggggkk..','.kggggggggggggggggggggk.','.kgrrrgggggggggggggrrrgk','.kgrrrggwwwwwwwwgggrrrgk','.kgggggkkkkkkkkkkggggggk','.kkkkkkkkkkkkkkkkkkkkkkk','.kttttk..........kttttk.','.kttttk..........kttttk.','..kkkk............kkkk..'],{k:'#14121c',g:'#22b04f',w:'#dff5e6',b:'#22303a',r:'#ff4a3d',t:'#33363d'});p.r(24,58,3,2,'#d9c9a8');p.r(20,61,4,3,'#e9dcc0');p.r(54,60,4,2,'#d9c9a8')},'gB'),
/* le père, le fils, la hache, la neige */
co1:()=>calque(p=>{degrade(p,['#6f86ac','#879dc0','#a3b8d4','#c3d3e6'],0,44);const mt=(cx,y0,w,a,b)=>{for(let y=y0;y<50;y++){const k=(y-y0)*w|0;p.r(cx-k,y,k*2+1,1,a);p.r(cx,y,k+1,1,b);if(y-y0<8+((y*3)%3))p.r(cx-k,y,k*2+1,1,y%2&&y-y0>5?a:'#ffffff')}};mt(22,14,1.1,'#7a90b4','#64799c');mt(72,8,1.2,'#8ba0c2','#7085a8');for(let x=0;x<LX;x++){const h=46+Math.round(Math.sin(x/11)*2);p.r(x,h,1,30,'#e6eef8');p.r(x,h,1,1,'#ffffff');if(x%9===4)p.r(x,h+7+x%5,4,1,'#c9d6e8')}
  for(const[x,y,h]of[[4,28,20],[88,26,22],[79,34,13]]){p.r(x+1,y+h-3,2,5,'#4a3220');for(let i=0;i<h-2;i++){const w=1+((i%6)+(i/6|0)*2);p.r(x+2-w/2,y+i,w+1,1,i%6<2?'#ffffff':'#2f6a4f')}}},'')
 +calque(p=>{p.s(34,26,['....kkkkkk....','...kssssssk...','...kssssssk...','..kkskskskkk..','..kskkskkssk..','..kbssssssbk..','..kbbkkkkbbk..','...kbbbbbbk...','.kkkkbbbbkkkk.','kffffkbbkffffk','kffffrkkrffffk','ksskfrrrrfkssk','ksskttrrttkssk','ksskttttttkssk','.kk.tyyyyt.kk.','....kttttk....','....kttkttk...','....kttkttk...','....kffkffk...','...kkkkkkkkk..'],{k:'#14121c',s:'#e8c0a0',b:'#8a3f1d',f:'#8a7a6a',r:'#b0303f',t:'#5a4030',y:'#ffd23e'});p.r(48,26,2,24,'#6b4423');p.s(49,25,['.www..','wwwww.','wwwwww','wwwwww','.wwww.'],{w:'#c9d2da'});p.r(51,26,3,1,'#ffffff')},'gB')
 +calque(p=>{p.s(21,35,GARS.slice(0,15),pal('#6b3a1d','#c98e54','#5a4030','#f2c9ae'));p.tb('FILS.',22,28,'#ffffff');p.r(7,65,1,1,'#fff')},'')+calque(p=>{for(let i=0;i<34;i++)p.r((i*31+7)%LX,(i*19+3)%66,1+(i%5===0),1+(i%5===0),'#ffffff')},'gA'),
/* plateforme */
co2:()=>calque(p=>{p.r(0,0,LX,LY,'#5fb8ff');for(const[x,y]of[[8,14],[56,9],[78,24]]){p.r(x,y+2,16,4,'#ffffff');p.r(x+3,y,9,2,'#ffffff');p.r(x+1,y+6,14,1,'#bfe4ff')}for(let x=0;x<LX;x++){const h=50-Math.max(0,14-Math.abs(x-18))-Math.max(0,10-Math.abs(x-74));p.r(x,h,1,30,'#8fdc8f')}
  const sol=(x,w,y)=>{p.r(x,y,w,LY-y,'#b0632c');for(let j=y+4;j<LY;j+=4)for(let i=x+((j>>2)%2?0:3);i<x+w;i+=6)p.r(i,j,1,3,'#8a4a1d');for(let j=y+7;j<LY;j+=4)p.r(x,j,w,1,'#8a4a1d');p.r(x,y,w,4,'#4fc04a');p.r(x,y,w,1,'#a4f07a');for(let i=x;i<x+w;i+=3)p.r(i,y+4,2,1,'#4fc04a')};sol(0,30,56);sol(42,54,56);
  const br=(x,y)=>{p.r(x,y,8,8,'#14121c');p.r(x,y,7,7,'#ff9a2e');p.r(x,y,7,1,'#ffd98a');p.r(x,y+3,7,1,'#c4661a');p.r(x+3,y+1,1,2,'#c4661a');p.r(x+1,y+4,1,3,'#c4661a');p.r(x+5,y+4,1,3,'#c4661a')},qs=(x,y)=>{p.r(x,y,8,8,'#14121c');p.r(x,y,7,7,'#ffd23e');p.r(x,y,7,1,'#fff6b0');p.t('?',x+2,y+1,'#a85a10')};br(28,34);qs(36,34);br(44,34);qs(60,22);
  p.r(50,46,12,10,'#14121c');p.r(51,46,10,10,'#2fae4a');p.r(48,43,16,5,'#14121c');p.r(49,43,14,4,'#3fd05e');p.r(51,43,2,13,'#a4f07a')},'')
 +calque(p=>{p.s(32,17,GARS,pal('#2fbf71','#7b5cff','#7b5cff'))},'gB')+calque(p=>{for(const[x,y]of[[61,13],[70,26],[78,26],[14,42],[21,42]]){p.d(x+2,y+2,2,'#14121c');p.r(x+1,y,3,5,'#ffd23e');p.r(x+2,y+1,1,3,'#fff6b0')}p.s(66,48,['..kkkkkk..','.krrrrrrk.','krwrrrrwrk','krrrwwrrrk','kkkkkkkkkk','.kskssksk.','.kssssssk.','..kkkkkk..'],{k:'#14121c',r:'#e0303f',w:'#ffffff',s:'#ffe0c2'})},'gA')+calque(p=>{p.t('×3',5,13,'#14121c')},'')};
const jeu=k=>`<g shape-rendering="crispEdges">${JEUX[k]()}</g>`;
return{jeu,JEUX}})());
