/* ---------- outils ---------- */
const $=i=>document.getElementById(i),view=$('view'),phone=$('phone');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const U=[[1e15,'Brd'],[1e12,'Bn'],[1e9,'Md'],[1e6,'M'],[1e3,'k']];
const fmt=(n,d=0)=>{for(const[v,u]of U)if(n>=v*.99995){const x=n/v;return x.toLocaleString('fr-FR',{maximumFractionDigits:x<10?2:x<100?1:0})+' '+u}return n.toLocaleString('fr-FR',{maximumFractionDigits:n<10?d:0})};
const eur=n=>fmt(n,2)+' €';
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a);
/* état temporaire, jamais sauvegardé (créé tôt : on peut toucher l'écran pendant le chargement) */
const R={app:'lock',toi:now(),au:{},heat:0,buzz:0,live:null,off:null,zone:50,shot:0,sc:0,cap:0,thread:null,q:[],showing:0,nextEv:now()+4e4,rest:0,taps:[],fmt:0,vtab:'n',gtab:'m',conc:null};
/* durée écrite comme sur une vidéo : 0:30, 3:00, 1:02:05 */
const mss=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const dur=s=>s>=3600?Math.floor(s/3600)+' h '+String(Math.floor(s%3600/60)).padStart(2,'0'):s>=60?Math.floor(s/60)+' min '+String(Math.floor(s%60)).padStart(2,'0'):Math.ceil(s)+' s';
let ac;
function beep(f,d=.07,t='triangle',v=.05){if(!S.snd||!S.volS)return;v*=S.volS/.7;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch{}}
const chime=()=>{beep(660,.1);setTimeout(()=>beep(990,.16),80)};

