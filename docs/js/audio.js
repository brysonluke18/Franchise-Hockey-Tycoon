/* Franchise Hockey Tycoon — sound effects and music, all synthesized with Web Audio (no audio files to load) */
(function (G) {
  'use strict';
  let ctx = null, master = null, sfxBus = null, musBus = null, musDuck = null, leadBus = null, echo = null, room = null;
  let NOISE = null, WAVE = {}, CURVE = null, musTimer = 0, sfxOn = true;
  const LS = 'breakaway.audio.v1';
  let cfg = { sfx: true, music: false, horn: true, vol: 0.8 };
  try { cfg = Object.assign(cfg, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { /* private mode: defaults */ }
  sfxOn = cfg.sfx;
  function saveCfg() { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { /* ignore */ } }

  // mix levels (balanced so taps sit under rewards, rewards under the horn, and music under everything)
  const SFX_LEVEL = 0.7, MUS_LEVEL = 0.12;

  // everything that hangs off one audio context: buses, a glue compressor, the arena reverb, the lead echo,
  // and the shared noise buffer and waveforms (built once instead of on every sound)
  function setup(c) {
    ctx = c;
    master = c.createGain(); master.gain.value = cfg.vol; master.connect(c.destination);
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 8; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
    comp.connect(master);
    sfxBus = c.createGain(); sfxBus.gain.value = SFX_LEVEL; sfxBus.connect(comp);
    musDuck = c.createGain(); musDuck.connect(comp);
    musBus = c.createGain(); musBus.gain.value = MUS_LEVEL; musBus.connect(musDuck);
    // the melody goes through a dotted-eighth echo, like an old arcade board
    leadBus = c.createGain(); leadBus.connect(musBus);
    echo = c.createDelay(1); echo.delayTime.value = 0.3;
    const fb = c.createGain(); fb.gain.value = 0.28; const wet = c.createGain(); wet.gain.value = 0.2;
    const dark = c.createBiquadFilter(); dark.type = 'lowpass'; dark.frequency.value = 2600;
    leadBus.connect(echo); echo.connect(dark); dark.connect(fb); fb.connect(echo); dark.connect(wet); wet.connect(musBus);
    // a big room for the horn and the crowd: a decaying stereo noise tail
    room = c.createConvolver();
    const len = Math.floor(c.sampleRate * 1.8), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    room.buffer = ir;
    const roomOut = c.createGain(); roomOut.gain.value = 0.3; room.connect(roomOut); roomOut.connect(comp);
    NOISE = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const nd = NOISE.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    // pulse waves (the classic 12.5% and 25% duty cycles) and a drawbar organ
    const pulse = d => { const n = 48, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) { re[k] = Math.sin(2 * Math.PI * k * d) / (k * Math.PI); im[k] = 2 * Math.pow(Math.sin(Math.PI * k * d), 2) / (k * Math.PI); } return c.createPeriodicWave(re, im); };
    const organ = () => { const h = [0, 1, 0.85, 0.55, 0.45, 0, 0.3, 0, 0.25], re = new Float32Array(h.length), im = new Float32Array(h); return c.createPeriodicWave(re, im); };
    WAVE = { p12: pulse(0.125), p25: pulse(0.25), organ: organ() };
    CURVE = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; CURVE[i] = Math.tanh(2.6 * x) / Math.tanh(2.6); }
  }

  // browsers only allow sound after a tap. iPhones only count the end of a touch or a click (not pointerdown or
  // touchstart), and they pause the context after a phone call or a trip to the background ("interrupted"), so every
  // tap checks it and starts it again, with a silent one-sample sound that fully wakes older iPhones
  function unlock() {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ctx) { try { setup(new AC()); } catch (e) { return; } if (cfg.music) startMusic(); }
    if (ctx.state === 'running') return;
    try { const s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, 22050); s.connect(ctx.destination); s.start(0); } catch (e) { /* ignore */ }
    const p = ctx.resume(); if (p && p.catch) p.catch(() => {});
  }
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  // the app in the background goes quiet
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    const p = document.hidden ? ctx.suspend() : ctx.resume(); if (p && p.catch) p.catch(() => {});
  });

  function osc(type, f, t0) {
    const o = ctx.createOscillator();
    if (WAVE[type]) o.setPeriodicWave(WAVE[type]); else o.type = type;
    o.frequency.setValueAtTime(f, t0);
    return o;
  }
  // one note: attack, an optional decay to a sustain level, then a release at the end; optional glide and vibrato
  function tone(f, t0, dur, o) {
    o = o || {};
    const s = osc(o.type || 'sine', f, t0), g = ctx.createGain();
    if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t0 + (o.glide || dur));
    if (o.det) s.detune.value = o.det;
    const v = o.vol == null ? 0.5 : o.vol, a = o.att || 0.006;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + a);
    if (o.sus != null) {
      const sv = Math.max(0.0002, v * o.sus), dec = a + (o.dec || 0.08), rel = o.rel || 0.05;
      g.gain.exponentialRampToValueAtTime(sv, t0 + dec);
      g.gain.setValueAtTime(sv, t0 + Math.max(dec, dur - rel));
    }
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    if (o.vib && dur > 0.25) {
      const l = ctx.createOscillator(), lg = ctx.createGain();
      l.frequency.value = 5.6; lg.gain.setValueAtTime(0, t0); lg.gain.linearRampToValueAtTime(o.vib, t0 + Math.min(0.3, dur * 0.5));
      l.connect(lg); lg.connect(s.detune); l.start(t0); l.stop(t0 + dur + 0.03);
    }
    s.connect(g); g.connect(o.bus || sfxBus); s.start(t0); s.stop(t0 + dur + 0.03);
    return g;
  }
  function noise(t0, dur, o) {
    o = o || {};
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = NOISE; src.loop = true;
    f.type = o.ft || 'bandpass'; f.frequency.setValueAtTime(o.f || 1800, t0); f.Q.value = o.q || 1;
    if (o.fto) f.frequency.exponentialRampToValueAtTime(o.fto, t0 + dur);
    const v = o.vol || 0.4;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + (o.att || 0.002));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(o.bus || sfxBus);
    src.start(t0, Math.random() * 1.5); src.stop(t0 + dur + 0.02);
    return g;
  }
  const N = s => 440 * Math.pow(2, (s - 69) / 12);   // midi note to Hz

  // music dips under the big moments, then comes back
  function duck(t, depth, back) {
    if (!musDuck) return;
    const g = musDuck.gain; g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(depth, t + 0.08); g.setValueAtTime(depth, t + back * 0.6); g.linearRampToValueAtTime(1, t + back);
  }

  // the goal horn: three big brassy reeds that scoop up to pitch as the air hits them, a rasp from overdriving them,
  // the arena ringing round it and the crowd going up underneath. It blows for a second, then fades quickly.
  function horn(t, hold) {
    hold = hold || 1.0;
    const fade = 0.7, end = t + hold + fade;
    const mix = ctx.createGain(); mix.gain.value = 0.16;
    const drive = ctx.createGain(); drive.gain.value = 2.4;
    const sh = ctx.createWaveShaper(); sh.curve = CURVE; sh.oversample = '2x';
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 110;
    const bell = ctx.createBiquadFilter(); bell.type = 'peaking'; bell.frequency.value = 1000; bell.Q.value = 1.1; bell.gain.value = 7;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400; lp.Q.value = 0.6;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0.0001, t); out.gain.exponentialRampToValueAtTime(0.5, t + 0.06);
    out.gain.setValueAtTime(0.5, t + hold); out.gain.exponentialRampToValueAtTime(0.0001, end);
    mix.connect(drive); drive.connect(sh); sh.connect(hp); hp.connect(bell); bell.connect(lp); lp.connect(out);
    out.connect(sfxBus);
    const send = ctx.createGain(); send.gain.value = 0.55; out.connect(send); send.connect(room);
    [N(51), N(55), N(58)].forEach((f, i) => {
      [['sawtooth', -9], ['sawtooth', 8], ['square', 0]].forEach(([ty, det]) => {
        const o = ctx.createOscillator(); o.type = ty; o.detune.value = det + i * 2;
        o.frequency.setValueAtTime(f * 0.92, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.13);
        const g = ctx.createGain(); g.gain.value = ty === 'square' ? 0.5 : 1;
        o.connect(g); g.connect(mix); o.start(t); o.stop(end + 0.05);
      });
    });
    // the crowd: a roar that swells after the horn hits and falls away with it
    const crowd = (f, q, v) => {
      const src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = NOISE; src.loop = true; bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.4);
      g.gain.setValueAtTime(v * 0.85, t + hold); g.gain.exponentialRampToValueAtTime(0.0001, end + 0.35);
      src.connect(bp); bp.connect(g); g.connect(sfxBus); g.connect(room); src.start(t, Math.random()); src.stop(end + 0.4);
    };
    crowd(800, 0.7, 0.16); crowd(2300, 1.2, 0.06);
    duck(t, 0.2, hold + fade + 0.6);
  }

  const FX = {
    // a stick on the puck: short and woody
    tap(t) { noise(t, 0.05, { f: 2400, q: 2, vol: 0.5 }); tone(180, t, 0.06, { type: 'triangle', to: 90, vol: 0.44 }); },
    golden(t) { [76, 81, 88].forEach((n, i) => tone(N(n), t + i * 0.06, 0.25, { type: 'p25', vol: 0.2 })); },
    // your goal: the horn
    horn(t) { if (cfg.horn) horn(t); },
    // the other team scores: the old low buzz
    goal(t) { if (!cfg.horn) return; [N(45), N(52), N(57)].forEach(f => tone(f, t, 1.3, { type: 'sawtooth', vol: 0.17, att: 0.05 })); noise(t, 1.2, { ft: 'lowpass', f: 900, vol: 0.19 }); duck(t, 0.4, 1.6); },
    win(t) { [72, 76, 79, 84].forEach((n, i) => tone(N(n), t + i * 0.09, 0.32, { type: 'square', vol: 0.17 })); },
    loss(t) { [67, 63, 60].forEach((n, i) => tone(N(n), t + i * 0.14, 0.35, { type: 'triangle', vol: 0.25 })); },
    reward(t) { [79, 84, 91].forEach((n, i) => tone(N(n), t + i * 0.07, 0.4, { type: 'sine', vol: 0.19 })); },
    promo(t) { [60, 64, 67, 72, 76].forEach((n, i) => tone(N(n), t + i * 0.06, 0.45, { type: 'triangle', vol: 0.2 })); },
    click(t) { tone(900, t, 0.03, { type: 'square', vol: 0.16 }); },
    // a Legendary reveal: a rising sweep, then a bright chord
    legend(t) {
      tone(220, t, 1.1, { type: 'sawtooth', to: 1760, vol: 0.07, att: 0.2 }); noise(t, 1.0, { ft: 'highpass', f: 3000, vol: 0.07 });
      [72, 76, 79, 84, 88].forEach(n => tone(N(n), t + 1.05, 1.4, { type: 'triangle', vol: 0.11, att: 0.02 }));
      duck(t, 0.35, 2.6);
    },
    // a goalie goal: horn plus a fanfare
    gg(t) { if (cfg.horn) horn(t); [72, 72, 72, 77, 81, 84].forEach((n, i) => tone(N(n), t + 0.5 + i * 0.13, 0.3, { type: 'square', vol: 0.08 })); },
    // a title: a longer blast of the horn, the crowd, then a brass-style fanfare ending on a held chord
    title(t) {
      if (cfg.horn) horn(t, 1.6);
      noise(t, 2.6, { ft: 'bandpass', f: 700, q: 0.5, vol: 0.12, att: 0.3 });
      const fan = [[67, 0], [67, 0.16], [67, 0.32], [72, 0.48], [76, 0.9], [74, 1.1], [76, 1.3]];
      fan.forEach(([n, d]) => tone(N(n), t + 0.7 + d, 0.36, { type: 'sawtooth', vol: 0.06, att: 0.02 }));
      [60, 64, 67, 72, 79].forEach(n => tone(N(n), t + 2.2, 1.8, { type: 'triangle', vol: 0.09, att: 0.04 }));
      duck(t, 0.2, 4.2);
    }
  };
  function play(k) {
    if (!sfxOn || !ctx || ctx.state !== 'running' || !FX[k]) return;
    try { FX[k](ctx.currentTime + 0.01); } catch (e) { /* never let a sound break the game */ }
  }

  // ---------------------------------------------------------------- music
  // Four short arcade tracks with an arena feel: pulse-wave melodies, a triangle bass, drum-machine kit,
  // organ and brass-style stabs, and crowd claps. Each plays through twice, then the next one starts.
  // Melodies are written as note:length (length in 16ths, 2 = an eighth), '-' is a rest. Chords are one per bar
  // ('F.G' splits the bar). Drum lines are 16 steps a bar: x hit, o soft hit.
  const SONGS = [
    { name: 'Puck Drop', bpm: 148, lead: 'p25', lv: 0.13, bass: 'bounce', stab: 'square', st: '..x...x...x...x.',
      dr: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.xo' },
      fill: { k: 'x.......x.......', s: '....x.......xoxx', h: 'x.x.x.x.x.x.....' },
      parts: {
        A: { ch: 'C G Am F', mel: 'G4 C5 E5 G5:4 E5 G5 C6 | B5:4 G5 D5 B4:4 D5 G5 | A5:3 G5:1 E5 C5 E5:4 A5:4 | F5 A5 C6 A5 G5:4 -:4' },
        a: { ch: 'C G Am F.G', mel: 'G4 C5 E5 G5:4 E5 G5 C6 | B5:4 G5 D5 B4:4 D5 G5 | A5:3 G5:1 E5 C5 E5:4 A5:4 | F5 A5 C6 A5 B5 G5 D5 B4' },
        B: { ch: 'F G Em Am F G C C', mel: 'A5:4 G5 F5 E5:4 F5 G5 | B5:4 A5 G5 D5:8 | G5 E5 B4 E5 G5:4 B5:4 | C6:4 B5 A5 E5:8 | A5 C6 A5 F5 C5:4 F5:4 | D5 G5 B5 D6 B5:4 G5:4 | E6:4 D6 C6 G5:4 E5:4 | C6:8 -:8' }
      }, order: 'AaBa' },
    { name: 'Power Play', bpm: 160, lead: 'p12', lv: 0.12, bass: 'drive', stab: 'p25', st: 'x.......x.......',
      dr: { k: 'x.x.....x.x.....', c: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      fill: { k: 'x.x.....x.x.x.x.', s: '........xoxoxxxx', c: '....x...........' },
      parts: {
        A: { ch: 'Am F G Em', mel: 'A4 C5 E5 A5 G5 E5 C5 E5 | F5:4 E5 C5 A4:4 C5:4 | D5 G5 B5 D6 C6 B5 G5 D5 | E5:6 D5 E5:4 B4:4' },
        B: { ch: 'Dm Am E E', mel: 'D5 F5 A5:4 F5 A5 D6:4 | C6:4 B5 A5 E5:4 C5:4 | B4 E5 G#5 B5 E6:4 D6 B5 | G#5:4 B5:4 E6:8' }
      }, order: 'AABA' },
    { name: 'Organ Rally', bpm: 136, lead: 'organ', lv: 0.11, bass: 'walk', stab: 'organ', st: '....x.......x...',
      dr: { k: 'x.......x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
      fill: { k: 'x...x...x...x...', s: '............xxxx', h: 'x.x.x.x.x.x.....' },
      parts: {
        A: { ch: 'G C D G', mel: 'G4 B4 D5 G5 - D5 G5:4 | E5 G5 C6:4 B5 A5 G5:4 | F#5 A5 D6:4 C6 A5 F#5:4 | G5:6 - G4 A4 B4 D5' },
        // the climb, then the crowd takes over: clap, clap, clap-clap-clap with the organ hitting along
        B: { ch: 'D D D G', mel: 'D5:1 D#5:1 E5:1 F5:1 F#5:1 G5:1 G#5:1 A5:1 A#5:1 B5:1 C6:1 C#6:1 D6:4 | -:16 | D5:1 D#5:1 E5:1 F5:1 F#5:1 G5:1 G#5:1 A5:1 A#5:1 B5:1 C6:1 C#6:1 D6:4 | -:16',
          st: ['', 'x...x...x.x.x...', '', 'x...x...x.x.x...'], dr: { k: 'x...x...x...x...', c: 'x...x...x.x.x...', h: '..x...x...x...x.' } }
      }, order: 'AABA' },
    { name: 'Intermission', bpm: 118, lead: 'p12', lv: 0.1, bass: 'walk', stab: 'triangle', st: '....x.......x...',
      dr: { k: 'x.........x.....', s: '........x.......', h: 'o.o.o.o.o.o.o.o.' },
      fill: { k: 'x.........x.....', s: '........x...o.o.', h: 'o.o.o.o.o.o.....' },
      parts: {
        A: { ch: 'F Dm Bb C', mel: 'C5:4 A4 C5 F5:6 E5 | D5:4 F5 A5 D5:8 | Bb4 D5 F5 Bb5 A5:4 F5:4 | G5:4 E5 C5 G4:8' },
        B: { ch: 'Bb C Am Dm Gm C F F', mel: 'D5:4 F5:4 Bb5:4 A5 G5 | E5:4 G5:4 C6:8 | C6 B5 A5 E5 C5:4 E5:4 | D5 F5 A5 D6 C6:4 A5:4 | Bb5:4 G5 D5 Bb4:4 D5:4 | C5 E5 G5 Bb5 A5:4 G5:4 | F5:6 C5 A4:4 C5:4 | F5:8 -:8' }
      }, order: 'AAB' }
  ];
  const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const QUAL = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], sus: [0, 5, 7], dim: [0, 3, 6] };
  const pc = s => (PC[s[0]] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0) + 12) % 12;
  function chord(name) {
    const acc = name[1] === '#' || name[1] === 'b' ? 2 : 1, r = pc(name), q = QUAL[name.slice(acc)] || QUAL[''];
    const root = 55 + ((r - 7 + 12) % 12);   // stab voicing between G3 and F#4
    return { bass: 40 + ((r - 4 + 12) % 12), notes: q.map(i => root + i) };   // bass root between E2 and D#3 (phone speakers can play it)
  }
  function midi(s) { const m = /^([A-G][#b]?)(\d)$/.exec(s); return m ? 12 * (+m[2] + 1) + pc(m[1]) : 0; }
  // turn each part into per-bar chords and a per-step note table once
  SONGS.forEach(S => Object.keys(S.parts).forEach(k => {
    const P = S.parts[k], bars = P.ch.split(' ');
    P.bars = bars.length;
    P.chords = bars.map(b => { const h = b.split('.'); return [chord(h[0]), chord(h[1] || h[0])]; });
    P.notes = {}; let at = 0;
    P.mel.split(/\s+/).forEach(tok => {
      if (!tok || tok === '|') return;
      const [n, l] = tok.split(':'), len = l ? +l : 2;
      if (n !== '-') P.notes[at] = [midi(n), len];
      at += len;
    });
    P.len = at;
  }));

  let song = 0, plan = [], planAt = 0, step = 0, nextT = 0, passes = 0;
  function planFor(S) { const out = []; S.order.split('').forEach(k => { const P = S.parts[k]; for (let b = 0; b < P.bars; b++) out.push({ P, b }); }); return out; }
  function patAt(p, b) { return Array.isArray(p) ? p[b] || '' : p || ''; }
  const DR = {
    k(t, v) {   // kick: a falling thump plus a click so it still lands on a phone speaker
      const s = osc('sine', 210, t), g = ctx.createGain();
      s.frequency.exponentialRampToValueAtTime(50, t + 0.11);
      g.gain.setValueAtTime(0.9 * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      s.connect(g); g.connect(musBus); s.start(t); s.stop(t + 0.22);
      noise(t, 0.015, { ft: 'highpass', f: 2500, vol: 0.18 * v, bus: musBus });
    },
    s(t, v) { noise(t, 0.15, { f: 1900, q: 0.7, vol: 0.34 * v, bus: musBus }); tone(200, t, 0.08, { type: 'triangle', to: 140, vol: 0.3 * v, bus: musBus }); },
    h(t, v) { noise(t, 0.03, { ft: 'highpass', f: 7500, vol: 0.12 * v, bus: musBus }); },
    c(t, v) { [0, 0.011, 0.023].forEach((d, i) => noise(t + d, i === 2 ? 0.11 : 0.018, { f: 1300, q: 1.3, vol: 0.3 * v, bus: musBus })); }
  };
  function stepAt(S, P, b, s, t, sd) {
    const at = b * 16 + s, ch = P.chords[b][s < 8 ? 0 : 1];
    // melody
    const m = P.notes[at];
    if (m) tone(N(m[0]), t, m[1] * sd * 0.94, { type: S.lead, vol: S.lv, att: 0.004, sus: S.lead === 'organ' ? 0.85 : 0.62, dec: 0.09, rel: 0.04, vib: m[1] >= 4 ? 14 : 0, bus: leadBus });
    // bass
    const r = ch.bass;
    if (S.bass === 'bounce' && s % 2 === 0) tone(N(s % 4 === 0 ? r : r + 12), t, sd * 1.8, { type: 'triangle', vol: 0.36, sus: 0.8, rel: 0.03 , bus: musBus });
    if (S.bass === 'drive' && s % 2 === 0) tone(N(r), t, sd * 1.7, { type: 'triangle', vol: s % 4 === 0 ? 0.4 : 0.3, sus: 0.7, rel: 0.03, bus: musBus });
    if (S.bass === 'walk' && s % 4 === 0) tone(N(r + [0, 7, 12, 7][s / 4]), t, sd * 3.6, { type: 'triangle', vol: 0.38, sus: 0.75, rel: 0.05, bus: musBus });
    // stabs
    const sp = patAt(P.st != null ? P.st : S.st, b);
    if (sp[s] === 'x') ch.notes.forEach(n => tone(N(n), t, sd * 1.5, { type: S.stab, vol: S.stab === 'triangle' ? 0.08 : 0.035, sus: 0.5, dec: 0.05, rel: 0.03, bus: musBus }));
    // drums: the song's kit, the part's own if it has one, a fill on the last bar of the pass
    const kit = P.dr || S.dr, last = planAt === plan.length - 1 || (plan[planAt + 1] && plan[planAt + 1].P !== P);
    const d = last && S.fill && !P.dr ? S.fill : kit;
    for (const k in d) { const c = d[k][s]; if (c === 'x') DR[k](t, 1); else if (c === 'o') DR[k](t, 0.5); }
  }
  function startMusic() {
    if (!ctx || musTimer) return;
    plan = planFor(SONGS[song]); planAt = 0; step = 0; nextT = ctx.currentTime + 0.12;
    echo.delayTime.value = 60 / SONGS[song].bpm * 0.75;   // a dotted eighth at the song's tempo
    musTimer = setInterval(() => {
      if (!ctx || document.hidden) return;
      if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.05;   // back from the background: pick up from now
      const S = SONGS[song], sd = 60 / S.bpm / 4;
      while (nextT < ctx.currentTime + 0.3) {
        const cur = plan[planAt];
        try { stepAt(S, cur.P, cur.b, step, nextT, sd); } catch (e) { /* a bad note never stops the game */ }
        nextT += sd; step++;
        if (step === 16) {
          step = 0; planAt++;
          if (planAt >= plan.length) {
            planAt = 0; passes++;
            // each song plays through twice, then two beats' breath and the next one
            if (passes >= 2) {
              passes = 0; song = (song + 1) % SONGS.length; plan = planFor(SONGS[song]);
              nextT += 60 / SONGS[song].bpm * 2; echo.delayTime.setValueAtTime(60 / SONGS[song].bpm * 0.75, nextT);
              return;
            }
          }
        }
      }
    }, 60);
  }
  function stopMusic() { clearInterval(musTimer); musTimer = 0; }

  G.AUDIO = {
    play, unlock,
    get sfx() { return cfg.sfx; }, get music() { return cfg.music; }, get horn() { return cfg.horn; }, get vol() { return cfg.vol; },
    setSfx(on) { cfg.sfx = sfxOn = !!on; saveCfg(); if (on) play('click'); },
    setMusic(on) { cfg.music = !!on; saveCfg(); if (on) { unlock(); startMusic(); } else stopMusic(); },
    setHorn(on) { cfg.horn = !!on; saveCfg(); if (on) play('horn'); },
    setVol(v) { cfg.vol = Math.max(0, Math.min(1, +v || 0)); saveCfg(); if (master) master.gain.value = cfg.vol; }
  };
})(window.BK = window.BK || {});
