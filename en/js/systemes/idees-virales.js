/* ========== IDÉES DU MOMENT : ta vie dans le jeu devient une vidéo à fort potentiel ========== */
/* [clé, quand, style, titres] : chacune n'arrive qu'une fois */
const VIE=[
 ...[['h1','défi',["MOVING OUT OF MY MOM’S (SHE’S CRYING, I’M CRYING)","MY FIRST NIGHT IN 90 SQUARE FEET"]],['h2','humour',["MY NEW APARTMENT HAS EXPOSED BRICK. IT’S WALLPAPER.","MOVING WITH 14 BOXES AND A POSTER OF MYSELF"]],['h3','défi',["LOFT HOUSE TOUR (EVEN THE BATHROOM IS OPEN-PLAN)","I LIVE IN AN OPEN-PLAN OFFICE, ALONE"]],['h4','sérieux',["I GOT A MANSION. ON A LOAN. FOR 90 YEARS.","VISITING MY OWN POOL FOR THE FIRST TIME"]],['h5','défi',["LOST IN MY OWN TOWER (42 FLOORS)","WHAT DO THE PEOPLE ON 38 DO? LET’S FIND OUT."]]].map(([k,s,t],i)=>[k,()=>S.home>=i+1,s,t]),
 ['e1',()=>!!S.staff.cousin,'humour',["MY COUSIN RUNS MY CHANNEL FOR 24 HOURS","I HIRED A MIDDLE SCHOOLER (BEST ONE WE’VE GOT)"]],
 ['e2',()=>!!S.staff.photo,'drama',["I HIRED MY EX. YES. I KNOW.","MY EX TAKES MY PHOTOS: THE VIBE IS ARCTIC"]],
 ['e3',()=>!!S.staff.agent,'drama',["MY AGENT INSULTS EVERYONE (COMPILATION)","I FOLLOWED AGENT GENHAR FOR A DAY"]],
 ['e4',()=>!!S.staff.algo,'sérieux',["HE BUILT THE ALGORITHM. HE REGRETS IT.","THE ENGINEER WHO KNOWS IT ALL WON’T TALK"]],
 ['e5',()=>staffN()>=10,'défi',["I DID EVERY EMPLOYEE’S JOB FOR A DAY","MY EMPLOYEES CONTROL MY LIFE FOR 24 HOURS"]],
 ['m1',()=>S.seen.mum0&&S.peak>=1500,'humour',["MY MOM REACTS TO MY VIDEOS (SHE FIXES MY GRAMMAR)","READING MY MOM’S TEXTS OUT LOUD"]],
 ['p3',()=>S.plq>=3,'défi',["I GOT THE SILVER PLAQUE (IT FELL)"]],
 ['p4',()=>S.plq>=4,'sérieux',["THE GOLD PLAQUE: WHAT’S REALLY INSIDE"]],
 ['g1',()=>S.gear.phone>=5,'humour',["THIS PHONE HAS 9 LENSES. I TOOK A BLURRY SELFIE."]],
 ['g2',()=>S.gear.cam>=4,'sérieux',["I BOUGHT A CAMERA THAT COSTS MORE THAN MY CAR"]],
 ['g3',()=>S.gear.light>=5,'humour',["I BOUGHT A SUN (IT’S HOT IN HERE)"]],
 ['ca',()=>!!S.cat,'humour',["I ADOPTED {chat} AND NOW HE’S IN CHARGE","{chat} PICKS MY MEALS FOR 24 HOURS"]],
 ['ma',()=>!!S.qd.mam,'humour',["GRANDMA IS MORE FAMOUS THAN ME","GRANDMA RATES MY VIDEOS (SHE’S BRUTAL)"]],
 ['cl',()=>!!S.qd.clb,'sérieux',["THE PACT: THREE CREATORS, ONE FRIDGE, ONE PROMISE"]],
 ['mc',()=>!!S.qd.mai,'drama',["WHY WE LEFT THE HOUSE (THE TRUTH ABOUT THE MILK)"]],
 ['px',()=>S.qd.pix!=null,'défi',["WE DEFENDED 24 SQUARES AGAINST A TORTILLA"]],
 ['tu',()=>!!S.qd.tub,'humour',["MY HIT SONG PLAYS IN THE FROZEN AISLE (I WENT)"]],
 ['fo',()=>!!S.qd.foo,'défi',["I PLAYED A MATCH WITH MY MOM AND A CHAMPION"]],
 ['ze',()=>!!S.qd.zev,'sérieux',["54 HOURS LIVE: WHAT YOU DIDN’T SEE"]],
 ['tt',()=>!!S.qd.tro,'défi',["60,000 PEOPLE SAW ME ON A SCOOTER"]],
 ['l1',()=>S.pj.i>=1,'sérieux',["I WROTE A BOOK AND PEOPLE READ IT","GOING TO A BOOKSTORE TO CHECK THAT MY BOOK EXISTS"]],
 ['l5',()=>rsOuvre()&&S.resto.n>=1,'humour',["MY RESTAURANT IS SURVIVING (I NO LONGER SLEEP)","EATING AT MY OWN RESTAURANT, LIVE FROM THE ER"]],
 ['l2',()=>rF(),'drama',["WHY MY RESTAURANT CLOSED (EVERYTHING)","EATING THE LAST 4,000 BURGERS"]],
 ['l3',()=>S.pj.i>=3,'défi',["FINDING MY PRODUCT IN STORES WITHOUT GETTING SPOTTED","MY BRAND IS ON SHELVES: I’M HIDING BEHIND IT"]],
 ['l4',()=>S.pj.i>=4,'défi',["MY TEAM WON (I DID NOTHING)"]],
 ['n1',()=>S.enz.st>=1,'drama',["MY COUSIN LEFT. LET’S TALK ABOUT IT.","ENZO STARTED HIS OWN CHANNEL. I’M FINE."]],
 ['n2',()=>S.enz.st>=6&&!S.comN,'humour',["WE MADE UP OVER A CASSEROLE"]],
 ['sy',()=>!!S.pr.fall,'drama',["MISTER NICE: WHAT I KNEW (NOTHING)"]],
 ['cr',()=>!!S.seen.crisis1,'sérieux',["I SURVIVED A SCANDAL. HERE’S HOW.","READING THE WORST COMMENTS ABOUT ME"]],
 ['st',()=>S.offn>=4,'humour',["STUDIO TOUR: MY EMPLOYEES HAVE CHAIRS NOW"]],
 ['ba',()=>!!S.lt.bpG,'drama',["RESPONDING TO BABY POOL (HE’S FILMING RIGHT NOW)"]],
 ['br',()=>!!S.lt.bg2,'humour',["MY HATER LIVES DOWNSTAIRS"]],
 ['co',()=>!!S.code,'défi',["BUILDING A REAL SHACK IN MY LIVING ROOM"]],
 ['am',()=>Object.values(S.am).some(v=>v>=2),'humour',["TESTING MY CREATOR FRIENDS WITHOUT TELLING THEM"]],
 ...[[1e5,'100 000'],[1e6,"ONE MILLION "],[1e7,"TEN MILLION "],[1e8,"ONE HUNDRED MILLION "]].map(([n,t],i)=>['k'+i,()=>S.peak>=n,'sérieux',[t+(i?'':' ')+"FOLLOWERS: THANK YOU (I’M CRYING A LITTLE)"]])];
const vieT=t=>t.replaceAll('{chat}',(CATN[S.cat]||"MY CAT").toUpperCase());
const VMX=3,VMI=1.4,VPR=.6;                     /* 60% de chances de faire ×3, sinon ×1,4 */
const vieOk=()=>S.sj&&S.sj.e>now()?S.sj:null;
/* une idée à la fois, valable 12 minutes, puis une petite pause */
function vieTick(n){if(!open_('sa')||S.crisis)return;if(S.sj&&S.sj.e<=n){S.sj=null;S.sjT=n+15e4;if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
 if(S.sj||n<(S.sjT||0))return;const l=VIE.filter(v=>!S.seen['w'+v[0]]&&v[1]());if(!l.length)return;const v=l.at(-1);S.seen['w'+v[0]]=1;S.sj={t:vieT(pick(v[3])),s:v[2],e:n+72e4};if(R.app==='sa'&&!$('modal').innerHTML)show('sa')}
const upI='<svg class="upv" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 10h-5.500v8h-7v-8H3z" fill="currentColor"/></svg>';
/* une idée de vidéo : miniature avec sa durée, titre, puis ce qu'elle rapporte. Toute la ligne se touche */
const MOOD={humour:'smile','défi':'shock',drama:'shock','sérieux':'duck'};
/* x.set, x.prop, x.duo : le décor de la vidéo, quand ce n'est pas chez toi · x.q : une vidéo demandée par une quête */
const ideeV=(a,x,g,plus,vir)=>`<button class="idee${vir?' vir':x.q?' que':''}" data-a="${a}"><div class="th">${mini(S.home,{mood:MOOD[x.s],graine:x.t,bare:1,vb:MINI,cat:0,set:x.set,prop:x.prop,duo:x.duo})}<span class="tps">${mss(x.sec||FORM[R.fmt][1]*vT())}</span></div><div>${vir?`<span class="pot">${upI}Viral? Often ×3</span>`:x.q?`<span class="pot">${quI}${x.lab||"Quest to do"}${x.n?' · '+x.n:''}</span>`:''}<b>${x.t}</b><span class="gain">${vir?"up to ":''}+${fmt(g.f)} followers${g.c?' · +'+eur(g.c):''}</span><span class="sty" ${x.s?`style="--c:${SCOL[x.s]}"`:'hidden'}>${STY[x.s]||''}${x.s==='drama'?'<em class="ko">−1 karma</em>':''}${plus}</span></div></button>`;
function vieRow(c){const v=vieOk();if(!v)return'';const g=vidGain(R.fmt,c,v.s);return ideeV('filmV',{...v,set:v.ev},{f:g.f*VMX,c:g.c*VMX},"<em class=\"ok\">idea good for <span class=\"cpt\" data-t=\"vie\"></span></em>",1)}
/* les vidéos demandées par une quête sont dans la même liste que les autres, en premier. Pendant le montage, elles sont en haut de la page */
const quI='<svg class="upv" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3h12l-2 4.500 2 4.500H8v10z" fill="currentColor"/></svg>';
function queRow(c){let h='';const x=qs();
 if(S.spec&&!mtPlein()){const t=S.spec.t;h+=ideeV('special',{t:SPN[t][1],s:'humour',q:1,lab:"Party: "+SPN[t][0],set:'co'+t},speG(t),"<em class=\"ok\">still <span class=\"cpt\" data-t=\"spec\"></span></em>")}
 if(x?.vid&&qApp()==='sa'&&!qvOn()&&!mtPlein()){const g=qvG();h+=ideeV('qvid',{t:x.vid,q:1,set:SETS[S.q.k]?S.q.k:undefined},{f:g.f,c:mon('sa')?g.c:0},'')}
 if(!mtPlein())for(const{x,q,n}of misAll('sa')){const v=misV(x);if(!S.mt.some(p=>p.th===v.th))h+=ideeV('filmM:'+q,{t:v.t,s:v.s,q:1,n:n+' / '+x.n,prop:v.th,duo:v.d},vidGain(R.fmt,c,v.s),'')}
 if(!mtPlein())S.cola.forEach((x,j)=>{h+=ideeV('colgo:'+j,{t:esc(x.t),s:x.s,q:1,lab:"Collab with "+CR[x.i].n,sec:COLT,duo:x.i},{f:x.pt?fans()*x.pt:colF(x.i,x.s,S.ch[x.ch]||S.ch[0]),c:0},'')});
 return h}
