/* ========== MUSIQUE ========== */
const GameMusic = (() => {
  const THEMES = {
    accueil: {
      name: 'Accueil', desc: 'S’enrichit avec les abonnés', layers: true, bpm: 82, swing: .16,
      lead: 'sine', leadVol: .2, pad: true,
      chords: [[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59],[53,57,60,64],[52,55,59,62],[50,53,57,60],[55,59,62,65]],
      melody: [[76,0,0,72,0,69,72,0],[74,0,71,0,67,0,0,0],[72,0,0,69,0,65,69,0],[71,0,67,0,64,0,0,0],
               [76,0,0,79,0,76,72,0],[74,0,76,0,71,0,0,0],[69,0,72,0,74,0,72,0],[71,0,0,0,74,0,0,0]],
      kick: 'x......x..x.....', snare: '....x.......x...', hat: 'x.x.x.x.x.x.x.x.', bass: 'x......x..x.....'
    },
    buzz: {
      name: 'Buzz', desc: 'Joyeux, quand les abonnés montent', bpm: 116, swing: 0,
      lead: 'triangle', leadVol: .25, stab: true,
      chords: [[60,64,67],[55,59,62],[57,60,64],[53,57,60],[60,64,67],[55,59,62],[53,57,60],[55,59,62]],
      melody: [[79,0,76,79,0,84,0,79],[78+1,0,74,0,71,74,0,0],[76,0,72,76,0,81,0,76],[77,0,76,0,72,0,0,0],
               [79,0,76,79,0,84,0,86],[83,0,79,0,74,79,0,0],[81,0,77,81,0,84,0,81],[83,0,79,0,83,0,86,0]],
      kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bass: '..x...x...x...x.'
    },
    live: {
      name: 'Live', desc: 'Nerveux, style 8-bit, pour les streams', bpm: 138, swing: 0,
      lead: 'square', leadVol: .09, arp: true,
      chords: [[57,60,64],[53,57,60],[60,64,67],[55,59,62],[57,60,64],[53,57,60],[50,53,57],[52,56,59]],
      melody: [[81,0,81,84,0,83,81,0],[77,0,77,81,0,79,77,0],[79,0,76,79,0,84,0,0],[83,0,79,0,74,0,0,0],
               [81,0,81,84,0,88,86,0],[84,0,81,0,77,0,81,0],[86,0,84,0,81,0,77,0],[80,0,83,0,88,0,0,0]],
      kick: 'x.....x.x.....x.', snare: '....x.......x..x', hat: 'x.xxx.xxx.xxx.xx', bass: 'x.x.x.x.x.x.x.x.'
    }
  };
  // Abonnés nécessaires pour chaque palier du thème Accueil
  const LEVELS = [0, 1e3, 1e5, 1e7, 1e9];
  const SCALE = [0, 2, 4, 5, 7, 9, 11];
  const thirdBelow = m => { const i = SCALE.indexOf(m % 12); return m - m % 12 + (i < 2 ? SCALE[i + 5] - 12 : SCALE[i - 2]); };
  let level = 0, wanted = 0;
  let vite = 1, robot = false; // canette : même morceau, plus rapide · Glaude : même morceau, joué par des machines
  let ctx, out, master, bus, noise, timer, step, next, theme, vol = .7;
  const hz = m => 440 * 2 ** ((m - 69) / 12);

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = vol;
    const comp = ctx.createDynamicsCompressor();
    out = ctx.createGain(); master.connect(comp).connect(out).connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone(type, midi, t, dur, v, cut) {
    if (robot) { if (type !== 'sawtooth') { type = 'square'; v *= .42; } dur *= .55; cut = Math.min(cut || 6000, 2600); }
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = hz(midi);
    f.type = 'lowpass'; f.frequency.value = cut || 6000;
    g.gain.setValueAtTime(.0001, t);
    g.gain.linearRampToValueAtTime(v, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(f).connect(g).connect(bus);
    o.start(t); o.stop(t + dur + .02);
  }
  function kick(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .12);
    g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.0001, t + .25);
    o.connect(g).connect(bus); o.start(t); o.stop(t + .27);
  }
  function hiss(t, dur, v, freq) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = 'highpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f).connect(g).connect(bus); s.start(t); s.stop(t + dur + .02);
  }
  function playStep(T, n, t) {
    const s = n % 16, bar = Math.floor(n / 16), six = 15 / T.bpm / vite, c = T.chords[bar];
    if (s % 2 && !robot) t += T.swing * six;
    if (robot) { // petite séquence de synthé et grosse caisse régulière par-dessus
      tone('sawtooth', c[[0, 2, 1, 2][s % 4]] + (s % 8 > 5 ? 24 : 12), t, six * 1.3, .04, 2400);
      if (s % 4 === 0) kick(t); if (s % 4 === 2) hiss(t, .05, .07, 8000);
    }
    if (vite > 1) { // canette : batterie qui pousse et petite montée à chaque fin de mesure, sur le même palier
      if (s % 4 === 0) kick(t);
      hiss(t, .03, s % 2 ? .035 : .06, 8500);
      if (s === 4 || s === 12) hiss(t, .13, .15, 1800);
      if (s % 2 === 0) tone('triangle', c[0] - 12 + (s % 4 ? 12 : 0), t, six * 1.4, .16, 1100);
      if (s >= 12) tone('triangle', c[(s - 12) % c.length] + 12, t, six * 1.2, .07, 4000);
    }
    if (T.layers) return layered(T, s, bar, six, c, t);
    if (T.kick[s] === 'x') kick(t);
    if (T.snare[s] === 'x') hiss(t, .16, .2, 1500);
    if (T.hat[s] === 'x') hiss(t, .04, .07, 7500);
    if (T.bass[s] === 'x') tone('triangle', c[0] - 12, t, six * 2.2, .32, 900);
    if (T.pad && s === 0) c.forEach(m => tone('triangle', m, t, six * 15, .07, 1200));
    if (T.stab && s % 4 === 2) c.forEach(m => tone('sawtooth', m, t, six * 1.6, .05, 2200));
    if (T.arp) tone('square', c[s % 3] + 12, t, six * .9, .035, 3500);
    const m = s % 2 === 0 && T.melody[bar][s / 2];
    if (m) tone(T.lead, m, t, six * 3.4, T.leadVol, 5000);
  }
  function layered(T, s, bar, six, c, t) {
    if (s === 0) level = wanted; // le palier change au début d'une mesure, sans couper la musique
    if (s === 0) out.gain.setTargetAtTime(level === 4 ? 1.05 : 1, t, .05); // le final sonne plus fort
    const L = level, m = s % 2 === 0 && T.melody[bar][s / 2];
    // 0 : mélodie seule sur un accord discret
    if (m) tone('sine', m, t, six * 3.4, .2, 5000);
    if (s === 0) c.forEach(n => tone('triangle', n, t, six * 15, L >= 2 ? .07 : .04, 1200));
    // 1 000 : basse, grosse caisse et charleston
    if (L >= 1 && T.bass[s] === 'x') tone('triangle', c[0] - 12, t, six * 2.2, .3, 900);
    if (L >= 1 && T.kick[s] === 'x') kick(t);
    if (L >= 1 && T.hat[s] === 'x') hiss(t, .04, .06, 7500);
    // 100 000 : caisse claire et arpège
    if (L >= 2 && T.snare[s] === 'x') hiss(t, .16, .18, 1500);
    if (L >= 2 && s % 2 === 0) tone('triangle', c[(s / 2) % 4] + 12, t, six * 1.8, .055, 3000);
    // 10 millions : deuxième voix, cordes et mélodie doublée à l'octave
    if (L >= 3 && m) tone('triangle', thirdBelow(m), t, six * 3.2, .1, 3500);
    if (L >= 3 && s === 0) c.forEach(n => { tone('sawtooth', n + 12, t, six * 15.5, .022, 1800); });
    if (L >= 3 && m) tone('triangle', m + 12, t, six * 2.5, .05, 6000);
    // 1 milliard : grand final, avec cuivres, basse grave, timbales, cymbales et montée avant la reprise
    if (L >= 4) {
      if (m) [-.06, .06].forEach(d => tone('sawtooth', m - 12 + d, t, six * 4.5, .085, 2600));
      if (s === 0 || s === 6 || s === 8) c.forEach(n => tone('sawtooth', n, t, six * (s === 6 ? 2 : 7), .045, 2000));
      if (s === 0) { tone('sawtooth', c[0] - 24, t, six * 15, .16, 420); c.forEach(n => tone('triangle', n + 12, t, six * 15.5, .04, 3000)); }
      if (s === 0 || s === 8 || s === 11) drum(t, c[0] - 24, .5);
      if (s === 4 || s === 12) hiss(t, .32, .22, 900);
      if (s === 0 && bar % 2 === 0) hiss(t, 1.6, bar % 4 ? .1 : .2, 4500);
      if (bar === 7) { hiss(t, .09, .03 + s * .014, 1500); if (s >= 8) drum(t, c[0] - 24, .15 + (s - 8) * .05); }
    }
  }
  function drum(t, midi, v) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(hz(midi) * 2.2, t); o.frequency.exponentialRampToValueAtTime(hz(midi) * 1.5, t + .1);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .6);
    o.connect(g).connect(bus); o.start(t); o.stop(t + .62);
  }
  function tick() {
    // Onglet resté en arrière-plan : on repart proprement au lieu de rattraper les notes
    if (next < ctx.currentTime) next = ctx.currentTime + .05;
    while (next < ctx.currentTime + .15) {
      playStep(theme, step, next);
      next += 15 / theme.bpm / vite;
      step = (step + 1) % 128;
    }
  }
  function stop() {
    clearInterval(timer); timer = null;
    if (bus) {
      const old = bus; bus = null;
      old.gain.setTargetAtTime(0, ctx.currentTime, .04);
      setTimeout(() => old.disconnect(), 400);
    }
  }
  function play(id) {
    if (!ctx) init();
    ctx.resume(); stop(); out.gain.setTargetAtTime(1, ctx.currentTime, .02);
    bus = ctx.createGain(); bus.connect(master);
    theme = THEMES[id]; step = 0; level = wanted; next = ctx.currentTime + .08;
    timer = setInterval(tick, 25);
  }
  return { wake(){ if(ctx&&ctx.state!=='running') ctx.resume(); }, sleep(){ if(ctx) ctx.suspend(); }, state(){ return {on:!!timer,level,wanted,ctx:ctx&&ctx.state,v:master&&master.gain.value}; }, THEMES, LEVELS, mode(v, r) { vite = v; robot = r; }, subscribers(n) { wanted = LEVELS.filter(x => n >= x).length - 1; }, play, stop, volume(v) { vol = v; if (master) master.gain.value = v; } };
})();


/* le thème d'accueil s'enrichit avec les abonnés, les lives ont le leur */
function musTick(){const w=!R.arm||!S.mus||!S.volM||document.hidden||!S.name?'':R.live?'live':'accueil';GameMusic.subscribers(S.peak);GameMusic.volume(S.volM);GameMusic.mode(canX(1.45),!!R.gl);if(w===(R.mz||''))return;R.mz=w;try{w?GameMusic.play(w):GameMusic.stop()}catch{}}
/* l'iPhone n'autorise le son qu'après un appui */
const arme=()=>{R.arm=1;if(S&&S.mus){musTick();GameMusic.wake()}};
for(const e of['touchend','click'])document.addEventListener(e,arme,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!S)return;musTick();document.hidden?GameMusic.sleep():GameMusic.wake()});
document.addEventListener('input',e=>{const k=e.target.dataset?.vol;if(!k)return;S[k]=Math.max(0,Math.min(1,e.target.value/100));const o=e.target.parentElement.querySelector('output');if(o)o.textContent=Math.round(S[k]*100)+' %';musTick()});
document.addEventListener('change',e=>{if(e.target.dataset?.vol){if(e.target.dataset.vol==='volS')beep(700,.12);save()}});
const volR=(k,n,on)=>`<label class="vol ${on?'':'off'}"><span>${n}</span><output>${Math.round(S[k]*100)} %</output><input type="range" min="0" max="100" step="5" value="${Math.round(S[k]*100)}" data-vol="${k}" ${on?'':'disabled'}></label>`;
