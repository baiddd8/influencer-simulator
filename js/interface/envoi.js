/* ---------- Goldfish : la mise en ligne ---------- à gauche, aussi haut que la colonne d'icônes de droite : même bas, même haut. Chaque vidéo est une bille : elle naît transparente en bas avec sa flèche,
   devient pleine au milieu et garde sa flèche jusqu'en haut. La coche n'arrive que quand elle éclate.
   Toutes les billes vont à la même vitesse et ne se touchent jamais : au-delà de EVD billes par seconde, une bille compte pour un paquet de vidéos */
const EVQ=['cousin','stage','ferme'],evR=()=>EVQ.reduce((s,k)=>s+(S.staff[k]&&auto(k)?1/auT(k):0),0);
const evU=()=>`<span class="evw" aria-hidden="true"><canvas class="evb" width="1" height="1"></canvas></span>`;
/* l : les billes (y = chemin fait) · e : les éclats · q : billes qui attendent · a : celles de l'équipe · v : vitesse */
const EVD=11,EV={l:[],e:[],q:0,a:0,v:330,t:0,n:null,W:68,H:245,X:34,R:15,L:190,P:36},evE=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
/* u=0 la flèche, u=1 la coche */
function evPic(g,x,y,u,k){const l=(...a)=>a.forEach(([p,q],i)=>g[i?'lineTo':'moveTo'](x+p*k,y+q*k));g.beginPath();if(u)l([-5.6,.4],[-1.6,4.4],[6,-4.2]);else{l([-5,-.8],[0,-5.8],[5,-.8]);l([0,-5.8],[0,6.2])}g.stroke()}
function evLoop(t){requestAnimationFrame(evLoop);const E=EV,dt=Math.min(.05,(t-E.t)/1e3);E.t=t;if(R.app!=='gf'||document.hidden)return;const c=view.querySelector('.evb');if(!c)return;
 if(E.n==null||S.taps<E.n)E.n=S.taps;if(S.taps>E.n){E.q=Math.min(2,E.q+S.taps-E.n);E.n=S.taps}
 const n=now(),mt=R.taps.filter(x=>n-x<700).length/.7,r=Math.min(EVD,evR()+mt);E.a=Math.min(1,E.a+dt*Math.min(EVD,evR()));if(E.a>=1&&E.q<2){E.a-=1;E.q++}
 /* la file accélère en douceur, juste assez pour que tout passe */
 E.v+=(Math.max(330,r*E.P*1.08)-E.v)*Math.min(1,dt*5);for(const b of E.l)b.y+=E.v*dt;
 const d=E.l.at(-1);if(E.q>=1&&(!d||d.y>=E.P)){E.q--;/* si elle a un peu de retard, elle garde l'écart exact */E.l.push({y:d&&d.y<E.P*1.3?d.y-E.P:0})}
 while(E.l.length&&E.l[0].y>=E.L){E.l.shift();E.e.push({t:0})}
 for(const x of E.e)x.t+=dt/(x===E.e.at(-1)?.34:.1);E.e=E.e.filter(x=>x.t<1);
 const vif=E.l.length+E.e.length>0;if(!vif&&!E.p)return;E.p=vif;
 const k=Math.min(3,devicePixelRatio||1),w=Math.round(E.W*k),h=Math.round(E.H*k);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const g=c.getContext('2d'),X=E.X,B=E.H-E.R-2,T=B-E.L;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,E.W,E.H);g.lineCap=g.lineJoin='round';
 /* l'éclat : la coche reste au centre, tout monte ensemble derrière la bille suivante. */
 g.strokeStyle='#fff';for(const x of E.e){const v=1-(1-x.t)**3,z=1-x.t,y=T-6*v;g.globalAlpha=1-evE(.35,1,x.t);
  g.lineWidth=3*z+.6;g.beginPath();g.arc(X,y,E.R*(1+v*.6),0,6.3);g.stroke();
  if(x===E.e.at(-1)){g.lineWidth=3.400;evPic(g,X-.2,y-.1,1,1.08+.14*v)}}
 for(const b of E.l){const p=b.y/E.L,y=B-b.y,a=evE(0,.26,p),s=.62+.38*evE(0,.35,p)+.08*evE(.86,1,p);g.globalAlpha=a;g.fillStyle='#fff';g.beginPath();g.arc(X,y,E.R*s,0,6.3);g.fill();g.strokeStyle='#17181b';g.lineWidth=2.900*s;evPic(g,X,y,0,s)}g.globalAlpha=1}
requestAnimationFrame(evLoop);
