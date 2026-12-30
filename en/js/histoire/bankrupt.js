/* ========== BANKRUPT : LA QUÊTE PRINCIPALE, QUATRE PROJETS ==========
 Étapes : o = choix [texte, effets, suite] · p = à payer · j = à faire dans une appli · w = attente en s · m = match · fin = bilan
 Effets : k karma, f% d'abonnés, q qualité, r revenus en plus, c coût, w durée, d casserole */
const PJ=[
{k:'livre',n:"Write a book",s:"Nobody will read it. Everybody will buy it.",at:25000,st:[
 {t:"A publisher spotted you: “Can you write? Doesn’t matter.” What kind of book?",o:[
  ["Your autobiography, volume 1",{f:1.5,q:1},"You’ve covered your life up to third grade. Page 340."],
  ["A cookbook",{r:.02,q:0},"Nine pasta recipes. The tenth is “pasta, but cold”."],
  ["A fill-it-in-yourself journal",{r:.04,k:-3,q:-1},"200 blank pages. Your name on every one."]]},
 {t:"Now someone has to write it.",o:[
  ["Write it yourself",{k:5,q:2,w:2.5},"You wrote “Chapter 1”. You took a nine-day break."],
  ["Hire a ghostwriter",{q:1,k:-3,w:.5,d:"had someone else write your book"},"She writes fast and well. She corrected your first name."],
  ["Ask Mom",{f:1.5,q:0},"She added photos of you at age 4. In the bath."]]},
 {w:150,t:"The writing is moving along. You can hear typing, sighing, then a fridge."},
 {p:700,t:"The printer wants to be paid up front. He’s worked with influencers before."},
 {j:'en',n:4,f:()=>S.pics,t:"Show off the cover: take 4 photos on Envy."},
 {j:'sa',n:2,f:()=>S.vids,t:"Announce the release: put out 2 videos on SkipAd."},
 {t:"Book signing: 900 people, one pen.",o:[
  ["Sign every last one",{k:6,q:1},"You signed 900 books, an arm and a dog. The dog consented."],
  ["Use a rubber stamp",{r:.02,k:-3},"Four minutes flat. The stamp has its own line now."],
  ["Read an excerpt out loud",{f:1.5,q:-1},"Page 12: “So, yeah.” Silence. Then a standing ovation."]]},
 {fin:1}],
 end:p=>({r:.05+p.r+Math.max(0,p.q)*.01,f:4+p.q,k:0,h:p.q>=3?"A real hit":"#1 bestseller, “misc.” section",x:p.q>=3?"People read it. On purpose. A teacher put it on the syllabus, then apologized.":"It’s already propping up wobbly tables across the country. But it sold."})},
{k:'resto',n:"Open a restaurant",s:"Everyone says it’s a bad idea. Everyone.",at:5e5,st:[
 {t:"A business partner swears that “food always works”. What’s the concept?",o:[
  ["Burgers named after you",{f:1,q:1},"The “Double You” is 14 layers tall. Nobody has the mouth for it."],
  ["Burgers, but in the dark",{c:.85,q:0},"You save on lamps. Customers are biting the napkins."],
  ["Burgers, but standing up",{c:.75,k:-1,q:-1},"No chairs, lower costs, lots of cramps."]]},
 {t:"Who’s in the kitchen?",o:[
  ["A real Michelin-star chef",{c:1.4,q:2},"He looked at the frozen patty. Then he looked at the sea."],
  ['Tony Barbecue',{f:1,q:0},"“Anything can be grilled.” He started with the menu."],
  ["Your team, taking turns",{c:.8,k:-4,q:-1},"The editors edit the burgers. They cut the best part."]]},
 {t:"Where do we put it?",o:[
  ["In a train station",{f:1,q:1},"40,000 people a day. All of them late."],
  ["Oceanfront, in the mountains",{c:.7,q:0},"The realtor laughed a lot. Then they shook your hand."],
  ["Top floor of a parking garage",{c:.8,f:.5,q:-1},"The view is wide open. So is the smell."]]},
 {p:30000,t:"Construction, fridges, fryers and a sign bigger than the dining room."},
 {j:'sa',n:3,f:()=>S.vids,t:"Announce the opening everywhere: put out 3 videos on SkipAd."},
 {j:'ba',n:1,f:()=>S.lives,t:"Film the ribbon-cutting: start a live on Basement."},
 {w:150,t:"It’s open. The line goes around the building. Inside, someone is looking for the salt."},
 {t:p=>"Three weeks later. "+[["Nobody can bite into a “Double You”. Two customers got their jaws stuck.","In the dark, 30 people left without paying. And without their shoes.","The customers sat on the floor. So did the health inspector."][p.a[0]],["The Michelin chef resigned by certified mail, in chalk.","Tony grilled the cash register. Literally.","The fryer was “exported in 4K”. Nobody knows where."][p.a[1]],["The 6:12 train came. All the customers were on it.","The ocean never showed up.","A car parked on table 6."][p.a[2]]].join(' ')+" You have to close. How do you break the news?",o:[
  ["“Why I closed”, the video",{f:6,k:-1},"Your best video of the year. At least the restaurant was good for something."],
  ["Refund everybody",{k:12,f:1,x:.35},"You refunded everything, even the napkins. People applaud you in the street."],
  ["Blame the weather",{f:3,k:-6,d:"blamed the weather for closing your restaurant"},"The National Weather Service replied. Calmly. With charts."]]},
 {fin:1}],
 end:p=>p.q>=2?{r:.12+p.q*.02,f:3,k:0,h:"Your restaurant is open!",x:"You chose well, so it’s holding up. Still, keep some cash aside: a restaurant always has <b>one little problem</b>."}:({r:0,f:0,k:0,h:"The restaurant closed",x:"Too little quality from the start: it didn’t survive week three. But now you know how to <b>read a quote</b>: your next business will cost you <b>25% less</b>."})},
{k:'marque',n:"Launch your brand",s:"Doctor W knows an agent. The agent knows a factory.",at:8e6,st:[
 {t:"The agent puts three samples on the table. What are you selling?",o:[
  ["A drink",{r:.08,q:1,z:1},"“Success” flavor. It tastes a lot like peach."],
  ["Clothes",{f:2,q:1},"A plain hoodie. Your name is on the inside, for modesty."],
  ["A deodorant",{k:3,r:.03,q:0},"It’s called “Collab”. It lasts until the end of the video."]]},
 {t:"And the quality?",o:[
  ["A really good product",{c:1.5,q:3,k:4},"The factory asked if it was a mistake."],
  ["A decent product, a pretty jar",{q:1,r:.04},"The jar won an award. The contents got a mention."],
  ["A label, we’ll figure out the rest",{c:.6,r:.1,q:-2,k:-6,d:"sold a “luxury” product that cost 40 cents"},"The contents are described as “present”."]]},
 {p:4e5,t:p=>"The factory fires up the machine. One million units, all at once."+(S.pr.lec?" Thanks to the restaurant, you talked the quote down by 25%.":'')},
 {j:'sa',n:4,f:()=>S.vids,t:"Casually bring it up: put out 4 videos on SkipAd."},
 {j:'en',n:8,f:()=>S.pics,t:"The product has to be everywhere: take 8 photos on Envy."},
 {w:200,t:"The trucks roll out. One of them honks your theme song."},
 {t:"Sold out in 11 minutes. Supermarkets are calling, parents are crying. What do you do?",o:[
  ["Restart production",{x:.25,r:.1,k:2},"The shelves are full. The parents are asleep."],
  ["Let the hype build",{f:5,k:-5},"An empty shelf got 9 million views."],
  ["Sell the empty boxes",{r:.14,k:-10,d:"sold empty boxes to your own fans"},"“Air Edition”. Also sold out."]]},
 {fin:1}],
 end:p=>({r:.2+p.r+Math.max(0,p.q)*.02,f:5+p.q,k:0,h:"Your brand is in stores",x:"Between the sponges and the batteries, at knee height. It’s the best spot: that’s where the kids are."})},
{k:'esport',n:"Build your esports team",s:"Captain Keyboard has been told. He laughed. For a long time.",at:8e7,st:[
 {t:"Which game will your team train on?",o:[
  ["Shack Royale",{q:1,r:.05,z:2},"Your team builds a shack in 0.4 seconds. They don’t know how to get out."],
  ["Supreme Hill",{q:2,c:1.1},"Three players, one hill, lots of therapy."],
  ["Chess, but with screaming",{f:3,q:0},"The king is down. So is the player. The crowd is on its feet."]]},
 {t:"Who do you recruit?",o:[
  ["Three overpriced stars",{c:1.6,q:3},"They demanded chairs that recline exactly 11 degrees."],
  ["Strangers found in an attic",{c:.7,q:1,k:4},"They blink in the light. They are lethal."],
  ["Randomly picked followers",{c:.5,q:-1,f:4},"One of them is 71. The fastest of the bunch."]]},
 {t:"And the coach?",o:[
  ["John Biceps",{q:1,k:1},"Before every game: 40 push-ups. Their fingers are huge."],
  ["Enzo and Lolo",{f:3,q:0},"The strategy fits in one word: “banana”."],
  ["Mom",{q:1,k:3,c:.95},"She turns off the Wi-Fi at 10. Their level has skyrocketed."]]},
 {p:3.5e6,t:"Salaries, jerseys, a bus and a room with blue lights. So many blue lights."},
 {j:'ba',n:2,f:()=>S.lives,t:"Introduce your team to the public: do 2 lives on Basement."},
 {w:180,t:"Intensive training. All you can hear is clicking and a microwave."},
 {m:1},
 {fin:1}],
 end:p=>({r:.35+p.r+Math.max(0,p.q)*.02,f:8,k:3,h:"Champion!",x:"Captain Keyboard handed you the cup, then took it back, then gave it to you for real. Your empire is complete: a book, a brand, a team… and a restaurant "+(rsOuvre()?"still standing.":"that closed.")})}];
const pjc=()=>PJ[S.pj.i],pjs=()=>S.pj.s<0?null:pjc()?.st[S.pj.s];
const pjOpen=()=>!!pjc()&&S.peak>=pjc().at&&(pjc().k!=='marque'||!!S.pr.wb);
const pjCost=()=>Math.round(pjs().p*S.pj.c*(pjc().k==='marque'&&S.pr.lec?.75:1)/50)*50;
const pjN=()=>Math.max(0,Math.min(pjs().n,Math.floor(pjs().f()-S.pj.n0)));
const bizV=()=>Object.keys(S.biz).reduce((a,k)=>a+bizK(k),0);
function pjInit(){const x=pjs(),p=S.pj;if(!x)return;if(x.j)p.n0=x.f();if(x.w)p.e=now()+x.w*p.w*1e3;if(x.m)Object.assign(p,{win:0,los:0,rs:[],vu:0,fi:0})}
function pjNext(t,lc){S.pj.lc=lc||null;S.pj.s++;
 /* un restaurant de qualité saute l'étape de la fermeture */
 if(pjc()?.k==='resto'&&S.pj.s===PJ[1].st.length-2&&S.pj.q>=RS_Q)S.pj.s++;S.pj.l=t||'';R.btab=null;pjInit();pjShow()}
/* effets d'un choix, en étiquettes */
function pjChips(e){const r=[];const a=(v,n,s)=>v&&r.push([v>0?'pos':'neg',n+' '+(v>0?'+':'−').repeat(s)]);a(e.r,"Income",e.r>.07?3:e.r>.03?2:1);a(e.f,"Followers",e.f>=4?3:e.f>=2?2:1);if(e.k){const k=kGain(e.k);a(k,'Karma',step3(Math.abs(k),3,7))}a(e.q,"Quality",Math.min(3,Math.abs(e.q)));
 if(e.c)r.push(e.c>1?['neg',"pricier"]:['pos',"cheaper"]);if(e.w)r.push(e.w>1?['neg',"slower"]:['pos',"faster"]);if(e.x)r.push(['neg',"Money − −"]);if(e.d)r.push(['neg',"leaves a skeleton"]);
 if(e.z===1&&(S.deal.am||S.deal.cb))r.push(['neg',"loses your deal with "+(S.deal.am?'Amen':'Cardiac')]);if(e.z===2&&S.code)r.push(EXT.V);return`<span class="chips">${(r.length?r:[['',"no consequences"]]).map(x=>`<i class="chip ${x[0]}">${x[1]}</i>`).join('')}</span>`}
function pjEnd(){const P=pjc(),p=S.pj,tient=P.k==='resto'&&p.q>=RS_Q;if(!tient)evt(P.k);if(P.k==='resto'){rsDebut(p.q);if(tient)feed('S',"@{n} opened a restaurant. It’s still open. We check every hour.")}const e=P.end(p),f=fans()*e.f/100;if(e.r)S.biz[P.k]=Math.min(1,e.r);if(P.k==='resto'&&!tient)S.pr.lec=1;if(f>0)spread(f);if(e.k)karma(e.k,P.n);chime();
 S.pj={i:p.i+1,s:-1,a:[],q:0,r:0,c:1,w:1,n0:0,e:0,l:''};if(P.k==='esport')show('pj',1);else pjShow(1);sheet(`<div class="conf">${mk(28,i=>`<i style="left:${i*3.6}%;background:${pick(['#ffd23e','#c8f04b','#e8553d'])};animation-delay:${rnd(0,.9).toFixed(2)}s"></i>`)}</div><h2>${e.h}</h2><p>${e.x}</p><div>${e.r?`<div class="stat"><span>Income, forever</span><b>+${Math.round(S.biz[P.k]*100)}%</b></div>`:''}${f>0?`<div class="stat"><span>Followers</span><b>+${fmt(f)}</b></div>`:''}</div><button class="btn big" data-a="shut">${tient?"Off to the kitchen":P.k==='resto'?"Never again":"On to the next one"}</button>`);save()}
function pjTick(n){const p=S.pj,P=pjc();if(!P||!on('pj'))return;
 if(p.s<0){if(pjOpen()&&!S.seen['p'+p.i]){S.seen['p'+p.i]=1;if(p.i)notify(pjA(),"New project: "+P.n,P.s);pjShow()}return}
 const x=pjs();if(x.j&&x.f()-p.n0>=x.n){notify(pjA(),P.n,"Step complete. The next one’s waiting.");pjNext()}else if(x.w&&n>=p.e){notify(pjA(),P.n,"It’s ready. The next step’s waiting.");pjNext()}}
const pjAct=()=>{if(!on('pj')||!pjc())return 0;if(S.pj.s<0)return pjOpen()?1:0;const x=pjs();return x.o||x.m||x.fin||x.p&&S.cash>=pjCost()?1:0};
const PJI={
 livre:'<path d="M14 20c14-6 26-4 36 4 10-8 22-10 36-4v58c-14-6-26-4-36 4-10-8-22-10-36-4z" fill="#e8553d"/><path d="M20 24c11-4 21-2 28 4v48c-8-6-18-8-28-4zM80 24c-11-4-21-2-28 4v48c8-6 18-8 28-4z" fill="#fff6e4"/><path d="M26 36c6-1 11 0 16 3M26 46c6-1 11 0 16 3M58 39c5-3 10-4 16-3M58 49c5-3 10-4 16-3" stroke="#c9b48c" stroke-width="3.500" fill="none" stroke-linecap="round"/>',
 resto:'<path d="M16 46c0-34 68-34 68 0z" fill="#e39a45"/><path d="M34 30l4 3M50 25v5M64 31l-4 3" stroke="#fff3d6" stroke-width="4" stroke-linecap="round"/><path d="M12 50c8-6 12 4 19 0s12 4 19 0 12 4 19 0 12 4 19 0v8H12z" fill="#6fbf4a"/><path d="M14 58h72v11H14z" fill="#7a3d22"/><path d="M16 69h68c0 10-6 15-14 15H30c-8 0-14-5-14-15z" fill="#e39a45"/>',
 marque:'<path d="M16 34l34-16 34 16v36L50 88 16 70z" fill="#d9a35a"/><path d="M16 34l34 16 34-16-34-16z" fill="#f0c98a"/><path d="M50 50v38L16 70V34z" fill="#c08a42"/><path d="M33 26l34 16v13l-9 4V46L24 30z" fill="#7b4dff"/>',
 esport:'<path d="M28 14h44v22c0 18-10 27-22 27S28 54 28 36z" fill="#ffd23e"/><path d="M28 20H14c0 16 6 23 17 24M72 20h14c0 16-6 23-17 24" fill="none" stroke="#e0a800" stroke-width="6"/><path d="M45 62h10v12H45z" fill="#e0a800"/><path d="M30 74h40v12H30z" fill="#5a4632"/><path d="M38 20v16c0 8 3 13 6 16" stroke="#fff6c9" stroke-width="5" fill="none" stroke-linecap="round"/>'};
const PJN={livre:"Book",resto:'Restaurant',marque:"Brand",esport:"Esports"};
/* le chemin des quatre projets, toujours visible en haut */
const pjRoad=()=>`<ol class="pjw">${PJ.map((P,i)=>`<li class="${i<S.pj.i?'ok':i===S.pj.i?'cur':''}"><span>${px3(PJI[P.k])}</span>${PJN[P.k]}<small>${i<S.pj.i?(S.cri.cr?.p===P.k?"In crisis":P.k==='resto'?rsOuvre()?S.resto.cr?"In crisis":S.resto.st===3?"Saved":"Open":"Closed":"Success"):i===S.pj.i?S.pj.s>=0?"In progress":pjOpen()?"Ready to launch":"Coming soon":fmt(P.at)+" foll."}</small></li>`).join('')}</ol>`;
const pjQuoi=x=>x.o?"Your call":x.p?"To pay":x.j?"To do on "+PN[x.j]:x.w?"It’s running on its own":x.m?"First to 2 rounds":"Done";
/* un projet = une carte, une étape à la fois, une seule chose à faire */
const pjCard=()=>{const P=pjc(),p=S.pj,x=pjs(),n=P.st.length,tete=s=>`<div class="pjh">${px3(PJI[P.k])}<div><h3>${P.n.replace("esports","<span style=\"white-space:nowrap\">esports</span>")}</h3><p>${s}</p></div></div>`;
 if(p.s<0){if(pjOpen())return`${tete(P.s)}<div class="pjf"><div><span>Cost</span><b>about ${eur(P.st.find(x=>x.p).p)}</b></div><div><span>Reward</span><b>${P.k==='resto'?"we’ll see":"income for life"}</b></div></div><button class="btn big" data-a="pjstart">Go for it</button>`;
  const ok=S.peak>=P.at;return`${tete(P.s)}<p class="pjq">${ok?"Doctor W has to message you on Ghosted.":"You need "+fmt(P.at)+" followers."}</p>${ok?`<p class="pjl">${S.pr.wb?'':"His message is coming soon."}</p>`:`<div class="pjb"><i data-w="pjo"></i><span data-t="pjo"></span></div><button class="btn big sec" data-a="open:gf">Get followers</button>`}`}
 const t=typeof x.t==='function'?x.t(p):x.t;
 return`${tete(`Step ${p.s+1} of ${n}`)}<div class="pjs" aria-hidden="true">${mk(n,i=>`<i class="${i<p.s?'on':i===p.s?'cur':''}"></i>`)}</div>${p.l?`<div class="pjr">${p.l}${p.lc?.length&&P.st[p.lc[0]]?.o?.[p.lc[1]]?pjChips(P.st[p.lc[0]].o[p.lc[1]][1]):''}</div>`:''}<p class="pjk">${pjQuoi(x)}</p>${
 x.o?`<p class="pjq">${t}</p>${x.o.map((o,i)=>`<button class="pjo" data-a="pjpick:${i}"><b>${o[0]}</b></button>`).join('')}<p class="pjl">You’ll see the consequences later.</p>`:
 x.p?`<p class="pjq">${t}</p><button class="btn big buy" data-a="pjpay" data-can="pjpay"><i data-w="buy:pjpay"></i><span>Pay ${eur(pjCost())}</span><small data-t="wait:pjpay"></small></button>`:
 x.j?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjn"></i><span data-t="pjn"></span></div><button class="btn big" data-a="open:${x.j}">Open ${PN[x.j]}</button>`:
 x.w?`<p class="pjq">${t}</p><div class="pjb"><i data-w="pjw"></i><span data-t="pjw"></span></div><p class="pjl">You can do something else while you wait.</p>`:
 x.m?maVue():
 `<button class="btn big" data-a="pjfin">See the recap</button>`}`};
/* une crise d'abord, puis le projet en cours, puis une carte par projet terminé (crises-projets.js) */
const pjVue=()=>pjRoad()+criCarte()+(S.pj.i>=PJ.length?"<div class=\"pjc\"><h3>Your empire is complete</h3><p>"+(rsOuvre()?"Four projects, and even the restaurant is still standing.":"Four projects, three successes, one neon “CLOSED” sign.")+" All that’s left is to dethrone the egg.</p></div>":`<div class="pjc">${pjEsp()?espResume():pjCard()}</div>`)+pjCartes();
const PN={sa:'SkipAd',en:'Envy',ba:'Basement'};
/* Docteur W présente son agent */
PS('dwB',16,["Ascolta, {n}. I heard about the restaurant. We’ve all been there. I have an agent, a real one, who can put your name on a product. Want to meet him?"],
 [["Yes, right now",0,2,0,"The agent showed up with three samples and an 80-page contract."],["Yes, but you eat with us",0,4,12,"He cooked. The agent signed the tablecloth by mistake."],["Yes, if I stay in control",0,0,0,"The agent nodded. He’s always nodding.",undefined,'P']],
 [["Introduce us!","Bravissimo. He’s already downstairs. He’s been waiting since Tuesday."],["Okay, but you’re making the pasta","Ma certo! Al dente or nothing."],["Okay, but I make the decisions","You decide. He invoices. That’s balance."]],()=>{S.pr.wb=1;if(R.app==='pj')show('pj')});
STORY.dwB=[4,()=>S.pj.i===2&&S.peak>=PJ[2].at&&!S.pr.wb,1];
