/* ========== LE STUDIO : ce que veulent tes employés ========== */
const OFF={
 desk:{n:'Tables',f:1,t:["A door on two boxes","Folding tables","Real desks","Standing desks","Desks that rise on their own","Desks that give massages"]},
 sofa:{n:"Couches",f:.8,t:["The floor","Leaky beanbags","Used couch","New couch","Giant sectional","Couch tested by Chill Bro"]},
 scr:{n:"Screens",f:1.2,t:["One screen for three","Dumpster screens","Decent screens","Dual screens","Curved screens","Wall of screens"]},
 lap:{n:"Laptops",f:1.5,t:["Their PC from 2009","Refurbished laptops","Decent laptops","Thin laptops","Overpowered laptops","Laptops that work by themselves"]},
 tel:{n:"Phones",f:1.1,t:["One landline for everybody","Flip phones","Used Kabooms","Company Smug 16s",'Smug 17 Pro',"Smug 17 Ultras for all"]},
 caf:{n:"Coffee",f:.6,t:["Cold coffee","A coffee maker","Pod machine","Bean-to-cup machine","A barista","A barista who remembers names"]}};
const OK_=Object.keys(OFF),OFP=[1500,18e3,22e4,3e6,4e7],OFS=[40,70,100,140,200];
const offP=k=>Math.ceil(Math.max(OFP[S.off[k]]*OFF[k].f,cashR()*OFS[S.off[k]]*OFF[k].f));
/* le groupe secret de l'équipe n'arrive qu'une fois le restaurant ouvert (ou déjà passé) */
const stuPret=()=>S.pj.i>=2||rsOuvre(),stuOn=()=>stuPret()&&stuW().length>=2;
/* noms affichés dans le groupe, et leur tête */
const STN={cousin:'Enzo',stage:"The intern",monteur:"The editor",photo:'Camille',casting:"The cast",mini:"The thumbnail artist",modo:"The mod",cm:"The community manager",agent:'Agent Genhar',ferme:"The 400-phones guy",algo:"Number 7"};
const stuW=()=>Object.keys(STN).filter(k=>S.staff[k]>0);
const STK=Object.fromEntries(Object.entries(STN).map(x=>[x[1],x[0]]));
GRP.stu={id:'g-stu',n:"The studio (minus the boss)",get m(){return stuW().map(k=>STN[k])}};
QM('stu',"The studio (minus the boss)",'#117a46',['·'],[['·',0,0,0,''],['·',0,0,0,''],['·',0,0,0,'']],[['',''],['',''],['','']],undefined,{w:1});
/* A, B et C deviennent trois employés tirés au sort */
function stu(l){const w=shuffle(stuW()).map(k=>STN[k]),m={A:w[0],B:w[1]||w[0],C:w[2]||w[0],S:"Group",L:"Link"};push({k:'stu',x:0,c:now(),tx:l.map(z=>`<b>${m[z[0]]} :</b> ${z.slice(2)}`).join('<br>'),o:[[0,0],[1,0],[2,0]]});save()}
/* une envie = l'objet, et le niveau qu'ils attendent */
const WISH={
 desk:[["A:my table collapsed","B:it was a cardboard box","A:a box that loved me","C:can we get real tables? even folding ones?","A:don’t ask the boss, you’ll get a “soon”"],
  ["B:the table folded","A:on?","B:on me","C:we need REAL desks. with drawers.","A:a drawer of my very own… i’d put my problems in it"],
  ["C:my back hurts","A:you’re 24","C:exactly","B:we need STANDING DESKS. we want standing desks so bad.","A:standing at 9, sitting at 9:04"],
  ["A:who lowered the desk while i was typing AGAIN","B:the crank turned all by itself","C:there are desks that rise ALL BY THEMSELVES","A:the dream. you walk in, it says good morning."],
  ["B:my desk rises but it judges me","A:our competitor has desks that give MASSAGES","C:massages?","A:massages.","B:…we live like animals"]],
 sofa:[["A:i’ve been eating on the floor since monday","B:i found a comfy corner. it’s the radiator.","C:just a beanbag. ONE BEANBAG. we’re not asking for the moon."],
  ["B:the beanbag leaked","C:there are beads inside the microphone","A:a couch. even used. even ugly.","B:ESPECIALLY ugly. it’ll have a past."],
  ["A:the used couch smells like someone","B:do we know who?","A:no. but his name was Bernard.","C:ok we need a NEW couch"],
  ["C:four people on the couch means somebody’s on the armrest","A:it’s always me","B:a SECTIONAL. a giant one. we could live on it.","C:we already live here"],
  ["A:Chill Bro reviewed couches on his channel","B:what did he give ours?","A:a sigh.","C:i want the one he TESTED. he fell asleep during the test."]],
 scr:[["B:it’s my turn with the screen, it’s 2:00","A:you said 2:10","C:one screen for three people, we’re losing it. any screen. even an old one."],
  ["A:my screen is green","B:like a green setting?","A:like it’s GREEN","C:could we get decent screens? with all the colors?"],
  ["C:i edit the video on the left and read the comments… nowhere","A:you need TWO screens","C:two screens. (i’m crying)","B:two EACH. not two total."],
  ["B:i arranged my screens in a curve","A:with what?","B:duct tape and hope","C:they make CURVED screens, you know"],
  ["A:picture a WALL of screens","B:what for?","A:…to have it","C:ok now i need it too"]],
 lap:[["C:my PC took 40 minutes to turn on","A:mine sounds like a plane","B:mine took off","C:laptops. even refurbished. we could work from home."],
  ["A:my refurbished laptop still has somebody’s vacation photos on it","B:where’d they go?","A:Delaware","C:anyway, we need decent laptops to WORK FROM HOME"],
  ["B:i carried my laptop to the subway. i’m at the chiropractor.","C:they make THIN laptops now","B:how thin?","C:thin like the boss’s patience"],
  ["A:i started a render on tuesday","B:it’s friday","A:it’s at 12%","C:we need OVERPOWERED laptops, this can’t go on"],
  ["C:my cousin has a computer that works ALL BY ITSELF","B:so what does he do?","C:he watches it. he’s very proud.","A:i want that cousin. i mean computer."]],
 tel:[["A:PHONE!","B:who’s it for?","A:dunno, the cord won’t reach","C:one phone each would be nice. even flip phones."],
  ["B:i flipped my flip phone shut too hard","C:and?","B:now i have two phones","A:how about smartphones? even used?"],
  ["C:my Kaboom’s running hot","A:how hot?","C:i made a grilled cheese","B:we need COMPANY Smugs. with a case. and a fire extinguisher."],
  ["A:my phone is “decent”","B:the boss has a 17 Pro","C:we film THEIR videos on OUR phones","A:one 17 Pro each and i’ll drop it. not the phone."],
  ["B:nine lenses. the boss’s phone has NINE lenses.","A:what do we have?","B:reading glasses","C:i want the ULTRA. for everyone."]],
 caf:[["A:the coffee’s cold","B:it’s from yesterday","C:it’s from before i was hired","A:a coffee maker. that’s all i ask of this life."],
  ["C:the coffee maker said “error”","B:it doesn’t have a screen","C:it said it OUT LOUD","A:one pod machine and we never speak of this again"],
  ["B:there’s only “hazelnut” pods left","A:nobody has ever bought hazelnut","C:they’re breeding","A:a machine with real BEANS. real coffee. we’d work twice as fast. well, once as fast."],
  ["A:it took me 11 minutes to make a coffee","B:and?","A:it was tea","C:we need a BARISTA. a real one. with a mustache."],
  ["C:the barista called me “Kevin”","B:your name’s not Kevin?","C:we’ve worked together for a year","A:a barista who REMEMBERS NAMES. bare minimum."]]};
/* ils râlent si ça traîne, ils fondent quand ça arrive */
const GRUM={desk:["A:still no table","B:i write on the intern’s back","C:very stable"],sofa:["B:my butt handed in its resignation","A:i sleep standing up","C:like a horse. a sad horse."],scr:["A:i drew a screen on the wall","B:works better than the old one","C:always did"],lap:["C:my computer asked for sick leave","A:approved?","C:it printed the form itself"],tel:["B:i answered a call with a banana","A:who was it?","B:the bank. they said the line was great."],caf:["A:i ate the ground coffee","B:with a spoon?","A:we don’t have a spoon. one request at a time, remember."]};
const YES={desk:["A:GUYS","A:THERE ARE TABLES","B:I’M CRYING ON MINE","C:not too much, it’s new","A:the boss isn’t that bad"],sofa:["C:THE COUCH IS HERE","A:nobody’s talking","A:life is GOOD","B:who’s working?","C:…tomorrow"],scr:["B:I CAN SEE COLORS","A:i can see my mistakes","C:i can see YOURS","B:thanks boss (they’ll never read this)"],lap:["A:i’m working from my bed","B:i’m in my bathtub","C:are you nuts","B:it’s empty","A:long live the boss"],tel:["C:HELLO?","A:HELLO!","B:we’re in the same room","C:HELLO IT’S BEAUTIFUL"],caf:["A:i drank a REAL coffee","B:your eyes are open, it’s weird","C:the barista cleaned the studio. in four minutes.","A:I CAN SEE TIME"]};
const NOPE=["A:the boss bought: {x}","B:that’s nice","C:we said: {y}","A:shh. it’s still nice."];
/* bavardages : une fois chacun, quand l'occasion se présente */
const BAV=[
 ['b1',()=>1,["A:you think the boss knows about this group?","B:nah, the boss never reads anything","C:we got a thumbs up yesterday","B:a thumbs up on what?","C:…on nothing. just a thumb."]],
 ['b2',()=>S.home>=2,["A:new office!!!","B:there’s a WINDOW","C:it faces a wall","B:but it’s a WINDOW"]],
 ['b3',()=>!!S.cat,["A:the cat took my chair","B:he took my job","C:he got a contract before me"]],
 ['b4',()=>S.dirt.length>=2,["B:did you see what they’re saying about the boss?","A:we say nothing. we have rent.","C:i told my own mother “no comment”"]],
 ['b5',()=>rF(),["C:there are 4,000 burgers left from the restaurant","A:is that our bonus?","C:that’s our bonus."]],
 ['b6',()=>!!S.staff.agent,["A:Agent Genhar called me a “meatloaf”","B:that’s affection","C:he called me “whatsyourface”. i wept with joy."]],
 ['b7',()=>S.peak>=1e6,["A:ONE MILLION","B:are we getting a raise?","C:we’re getting a balloon. it says “1”.","A:it’s a really nice balloon"]],
 ['b8',()=>S.offn>=8,["B:honestly it’s nice here","A:don’t say that, the boss might read it","C:the boss doesn’t read","B:ok then it’s REALLY nice here"]],
 ['b9',()=>S.peak>=5e7,["C:my mom asked who i work with","A:what’d you say?","C:i said “friends”",'B:…',"A:i’ve got something in my eye. a keyboard."]]];
/* un employé colle un lien : « objet:niveau ». Le toucher ouvre le produit dans Hoarder */
const lienS=k=>'L:'+k+':'+(S.off[k]+1);
const lienH=t=>{const[k,l]=t.split(':');if(!OFF[k]||!OFF[k].t[+l])return'';const ok=S.off[k]>=+l,b=`<span class="glp">${px3(ODR[k](+l))}</span><span><b>${OFF[k].t[+l]}</b><small>${ok?"Delivered":'Hoarder · '+eur(offP(k))}</small></span>`;return ok?`<div class="glien">${b}</div>`:`<button class="glien" data-a="voir:${k}">${b}<em>View</em></button>`};
const offTot=()=>OK_.reduce((a,k)=>a+S.off[k],0);
function stuTick(n){if(!on('gh')||!stuOn()||S.crisis||R.live||R.anim||S.q&&qs()?.live)return;const w=S.wish;
 if(!S.seen.stu0){S.seen.stu0=1;S.stT=n+7e4;return stu(["S:{0} created the group".replace('{0}',STN[stuW()[0]]),"S:{0} added everyone. Even you, by accident.".replace('{0}',STN[stuW()[0]]),"A:we can say anything here, the boss isn’t around","B:finally, a place to complain","C:i’ll start: i’m hungry"])}
 if(S.wish&&!eqRattrape())S.wish=null;
 if(n<S.stT)return;
 if(w){if(!w.g&&n>w.at+72e4){w.g=1;S.stT=n+12e4;return stu([...GRUM[w.k],lienS(w.k)])}}
 else if(eqRattrape()){const l=OK_.filter(k=>S.off[k]<5),mn=Math.min(...l.map(k=>S.off[k])),c=l.filter(k=>S.off[k]<=mn+1&&k!==S.wl);if(l.length){const k=pick(c.length?c:l);S.wish={k,at:n,g:0};S.wl=k;S.stT=n+15e4;return stu([...WISH[k][S.off[k]],lienS(k)])}}
 const b=BAV.find(z=>!S.seen['q'+z[0]]&&z[1]());if(b&&n>(S.bvT||0)){S.seen['q'+b[0]]=1;S.bvT=n+42e4;S.stT=n+9e4;return stu(b[2])}
 S.stT=n+3e4}
function offBuy(k){if(!CAN.off(k))return no();S.cash-=offP(k);S.off[k]++;S.offn++;const ok=S.wish?.k===k,y=S.wish&&OFF[S.wish.k].n.toLowerCase();S.offb+=ok?.04:.015;R.bought=k;R.boT=now();chime();notify('ho',OFF[k].t[S.off[k]]+" delivered",ok?"Exactly what they wanted! Team +4%.":"Team +1.5%."+(y?" But it’s not what they were hoping for.":''));if(ok){karma(2,"Listened to the team");S.wish=null;S.stT=now()+24e4;setTimeout(()=>stu(YES[k]),R.fast?0:2500)}else if(y){const x=OFF[k].n.toLowerCase();setTimeout(()=>stu(NOPE.map(z=>z.replace('{x}',x).replace('{y}',y))),R.fast?0:2500)}show('ho')}
/* dessins : chaque niveau ajoute quelque chose */
const OCOL=['#b98a55','#c9ccd2','#8a5a2b','#2fa7c4','#7b4dff','#ffb02e'];
const ODR={
 desk:l=>`<rect x="10" y="${l>2?36:48}" width="80" height="8" rx="3" fill="${OCOL[l]}"/>${l>2?'<path d="M26 44v42M74 44v42" stroke="#5c606b" stroke-width="8"/><path d="M14 88h24M62 88h24" stroke="#17202b" stroke-width="6"/>':l===2?'<path d="M16 56h22v32H16zM62 56h22v32H62z" fill="#6d4a2b"/><path d="M22 66h10M22 78h10M68 66h10M68 78h10" stroke="#ffd23e" stroke-width="3"/>':'<path d="M22 56 76 90M78 56 24 90" stroke="#8b929c" stroke-width="5"/>'}<rect x="36" y="${l>2?14:26}" width="28" height="19" rx="3" fill="#17202b"/><rect x="39" y="${l>2?17:29}" width="22" height="13" fill="#8fd0ef"/>${l>3?'<path d="M50 84V54M42 62l8-9 8 9" stroke="#117a46" stroke-width="5" fill="none"/>':''}${l>4?'<path d="M8 20c6-6 6-10 0-16M92 20c-6-6-6-10 0-16" stroke="#e2475b" stroke-width="4" fill="none"/>':''}`,
 sofa:l=>l===1?'<path d="M14 80c0-50 72-50 72 0 0 12-72 12-72 0z" fill="#e8553d"/><path d="M60 60l10 6-8 6" stroke="#17202b" stroke-width="3" fill="none"/><g fill="#fff"><circle cx="78" cy="84" r="3"/><circle cx="88" cy="88" r="3"/><circle cx="84" cy="78" r="2.500"/></g>':`<path d="M16 34h68v30H16z" fill="${OCOL[l]}"/><path d="M6 50h16v34H6zM78 50h16v34H78z" fill="${OCOL[l]}"/><path d="M20 58h60v24H20z" fill="${l===2?'#a87545':'#fff5'}"/><path d="M50 58v24" stroke="#0003" stroke-width="3"/><path d="M12 84v8M88 84v8" stroke="#17202b" stroke-width="5"/>${l===2?'<path d="M28 40h12v10H28z" fill="#59a05a"/>':''}${l>3?'<rect x="24" y="44" width="16" height="16" rx="3" fill="#ffd23e"/><rect x="60" y="44" width="16" height="16" rx="3" fill="#ff4f9a"/>':''}${l>4?'<text x="66" y="26" font-size="22" font-weight="900" fill="#2b3a67">Zzz</text>':''}`,
 scr:l=>{const m=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#17202b"/><rect x="${x+3}" y="${y+3}" width="${w-6}" height="${h-6}" fill="${c}"/>`;return l===5?[0,1,2].flatMap(i=>[0,1,2].map(j=>m(8+i*29,14+j*24,27,22,['#8fd0ef','#ffb02e','#ff4f9a','#59d08a'][(i+j*2)%4]))).join(''):(l>2?m(4,26,44,36,'#8fd0ef')+m(52,26,44,36,'#ffb02e'):m(18,18,64,48,l===1?'#59d08a':'#8fd0ef'))+(l===4?'<path d="M4 22q46 14 92 0" stroke="#7b4dff" stroke-width="4" fill="none"/>':'')+(l===1?'<path d="M60 24l-8 12 8 6-6 12" stroke="#17202b" stroke-width="2" fill="none"/>':'')+'<path d="M50 62v18M32 84h36" stroke="#5c606b" stroke-width="7"/>'},
 lap:l=>`<path d="M22 22h56v40H22z" fill="${OCOL[l]}"/><path d="M27 27h46v30H27z" fill="${l>3?'#17202b':'#8fd0ef'}"/><path d="M${l>2?'10 66h80l-4 6H14z':'8 62h84v14H8z'}" fill="${l>2?'#5c606b':'#8b929c'}"/>${l===1?'<path d="M60 30h9v9h-9z" fill="#ffd23e"/><path d="M30 60l10-6" stroke="#e6002d" stroke-width="4"/>':''}${l>3?'<path d="M52 30l-12 14h9l-3 11 13-15h-9z" fill="#ffd23e"/>':''}${l>4?'<path d="M10 50l12 8M90 50l-12 8" stroke="#f2b48f" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="18" r="3" fill="#59d08a"/>':''}`,
 tel:l=>l===1?'<rect x="30" y="8" width="40" height="38" rx="6" fill="#5c606b"/><rect x="36" y="14" width="28" height="24" fill="#8fd0ef"/><rect x="30" y="50" width="40" height="42" rx="6" fill="#3a3f4a"/><g fill="#fff">'+[0,1,2].flatMap(i=>[0,1,2].map(j=>`<rect x="${37+i*10}" y="${56+j*11}" width="6" height="6" rx="1"/>`)).join('')+'</g>':tel(OCOL[l],30+l*3,58+l*5,[0,0,2,3,5,9][l]),
 caf:l=>l<4?`<path d="M${l===1?'24 20h44v14H24z':'18 14h58v18H18z'}" fill="${OCOL[l]}"/><path d="M${l===1?'26 34h8v44h-8z':'18 32h14v50H18z'}" fill="${OCOL[l]}"/><path d="M16 80h64v10H16z" fill="#17202b"/><path d="M40 52h28v26H40z" fill="${l===1?'#8fd0ef88':'#fff'}"/><path d="M40 62h28v16H40z" fill="#5a3418"/><path d="M68 56c12 0 12 16 0 16" stroke="${l===1?'#8fd0ef':'#fff'}" stroke-width="4" fill="none"/>${l===3?'<path d="M34 2h26v12H34z" fill="#8fd0ef"/><circle cx="42" cy="9" r="3" fill="#5a3418"/><circle cx="51" cy="8" r="3" fill="#5a3418"/>':''}<path d="M48 46c-4-5 4-7 0-12M59 46c-4-5 4-7 0-12" stroke="#c9ccd2" stroke-width="3" fill="none"/>`:`<path d="M20 96c0-34 60-34 60 0z" fill="${l===5?'#117a46':'#8a5a2b'}"/><path d="M38 66h24v30H38z" fill="#fff"/><circle cx="50" cy="40" r="21" fill="#f2b48f"/><path d="M29 38c-2-30 44-30 42 0-10-12-32-12-42 0z" fill="#3a221b"/><path d="M36 50c6-6 10-4 14 0 4-4 8-6 14 0-6 5-10 4-14 1-4 3-8 4-14-1z" fill="#3a221b"/><circle cx="43" cy="41" r="2.500" fill="#17202b"/><circle cx="57" cy="41" r="2.500" fill="#17202b"/>${l===5?'<rect x="42" y="74" width="18" height="10" rx="2" fill="#ffd23e"/><path d="M45 79h12" stroke="#17202b" stroke-width="2"/>':''}`};
const offC=k=>{const l=S.off[k],mx=l>=5,nw=R.bought===k&&now()-R.boT<2500,n=mx?5:l+1;return`<article class="pd" id="o-${k}"><div class="pi ${nw?'neuf':''}">${px3(ODR[k](nw?l:n))}${nw?"<em>Delivered!</em>":''}</div><p class="pt">${OFF[k].n}</p><b>${OFF[k].t[n]}</b><span class="pips" aria-label="Level ${l} of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</span><p class="pt">${mx?"Nothing better exists.":"They have: "+OFF[k].t[l]}</p>${mx?"<span class=\"pmax\">Maxed out</span>":cost('off',k,t('oprice',k))}</article>`};
/* en haut de Hoarder : ce que l'équipe réclame en ce moment. Trop cher ? La demande reste là jusqu'à l'achat */
const demC=()=>{const k=stuOn()&&S.wish?.k;if(!k)return'';const l=S.off[k];return`<h3>Your team wants</h3><article class="pd large dem" id="o-${k}"><div class="pi">${px3(ODR[k](l+1))}</div><div><b>${OFF[k].t[l+1]}</b><p class="pt">They have: ${OFF[k].t[l]}</p><p class="pg">Whole team +4%</p>${cost('off',k,t('oprice',k))}<button class="lirg" data-a="stuopen">Read their group</button></div></article>`};
const offL=()=>{if(!stuOn())return'';const w=S.wish?.k;return`<h3>For your team</h3>${eqRattrape()?'':"<p class=\"note pn\">The gear from before your break is still here. Your new team doesn’t need anything for now.</p>"}<p class="note pn">Team: +${fmt(S.offb*100,1)}% so far. Each purchase adds 1.5%, or 4% if they asked for it.</p><div class="pgrid">${OK_.filter(k=>k!==w).map(offC).join('')}</div>${w?'':"<button class=\"lirg\" data-a=\"stuopen\">Read their group</button>"}`};
