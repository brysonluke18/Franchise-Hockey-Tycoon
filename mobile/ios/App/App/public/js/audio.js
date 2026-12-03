/* Franchise Hockey Tycoon — sound effects and music, all synthesized with Web Audio (no audio files to load) */
(function (G) {
  'use strict';
  let ctx = null, master = null, sfxBus = null, musBus = null, musTimer = 0, musStep = 0, musOn = false, sfxOn = true;
  const LS = 'breakaway.audio.v1';
  let cfg = { sfx: true, music: false, vol: 0.8 };
  try { cfg = Object.assign(cfg, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) { /* private mode: defaults */ }
  sfxOn = cfg.sfx;
  function saveCfg() { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { /* ignore */ } }

  // browsers only allow sound after a tap: the first pointerdown anywhere creates the context
  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = cfg.vol; master.connect(ctx.destination);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(master);
    musBus = ctx.createGain(); musBus.gain.value = 0.16; musBus.connect(master);
    if (cfg.music) startMusic();
  }
  document.addEventListener('pointerdown', unlock, { capture: true, passive: true });
  // the app in the background goes quiet
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume(); });

  function tone(f, t0, dur, o) {
    o = o || {};
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);
    const v = o.vol == null ? 0.5 : o.vol;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + (o.att || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(o.bus || sfxBus); osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  function noise(t0, dur, o) {
    o = o || {};
    const n = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = buf; f.type = o.ft || 'bandpass'; f.frequency.value = o.f || 1800; f.Q.value = o.q || 1;
    g.gain.setValueAtTime(o.vol || 0.4, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(o.bus || sfxBus); src.start(t0);
  }
  const N = s => 440 * Math.pow(2, (s - 69) / 12);   // midi note to Hz

  const FX = {
    // a stick on the puck: short and woody
    tap(t) { noise(t, 0.05, { f: 2400, q: 2, vol: 0.35 }); tone(180, t, 0.06, { type: 'triangle', to: 90, vol: 0.25 }); },
    golden(t) { [76, 81, 88].forEach((n, i) => tone(N(n), t + i * 0.06, 0.25, { type: 'triangle', vol: 0.3 })); },
    // the goal horn: a low, buzzy chord
    goal(t) { [N(45), N(52), N(57)].forEach(f => tone(f, t, 1.3, { type: 'sawtooth', vol: 0.12, att: 0.05 })); noise(t, 1.2, { ft: 'lowpass', f: 900, vol: 0.12 }); },
    win(t) { [72, 76, 79, 84].forEach((n, i) => tone(N(n), t + i * 0.09, 0.32, { type: 'square', vol: 0.12 })); },
    loss(t) { [67, 63, 60].forEach((n, i) => tone(N(n), t + i * 0.14, 0.35, { type: 'triangle', vol: 0.22 })); },
    reward(t) { [79, 84, 91].forEach((n, i) => tone(N(n), t + i * 0.07, 0.4, { type: 'sine', vol: 0.28 })); },
    promo(t) { [60, 64, 67, 72, 76].forEach((n, i) => tone(N(n), t + i * 0.06, 0.45, { type: 'triangle', vol: 0.2 })); },
    click(t) { tone(900, t, 0.03, { type: 'square', vol: 0.06 }); },
    // a Legendary reveal: a rising sweep, then a bright chord
    legend(t) {
      tone(220, t, 1.1, { type: 'sawtooth', to: 1760, vol: 0.08, att: 0.2 }); noise(t, 1.0, { ft: 'highpass', f: 3000, vol: 0.08 });
      [72, 76, 79, 84, 88].forEach(n => tone(N(n), t + 1.05, 1.4, { type: 'triangle', vol: 0.12, att: 0.02 }));
    },
    // a goalie goal: horn plus a fanfare
    gg(t) { FX.goal(t); [72, 72, 72, 77, 81, 84].forEach((n, i) => tone(N(n), t + 0.5 + i * 0.13, 0.3, { type: 'square', vol: 0.1 })); },
    // a title: the horn, crowd roar, then a brass-style fanfare ending on a held chord
    title(t) {
      FX.goal(t); noise(t, 2.6, { ft: 'bandpass', f: 700, q: 0.5, vol: 0.16 });
      const fan = [[67, 0], [67, 0.16], [67, 0.32], [72, 0.48], [76, 0.9], [74, 1.1], [76, 1.3]];
      fan.forEach(([n, d]) => tone(N(n), t + 0.7 + d, 0.36, { type: 'sawtooth', vol: 0.07, att: 0.02 }));
      [60, 64, 67, 72, 79].forEach(n => tone(N(n), t + 2.2, 1.8, { type: 'triangle', vol: 0.1, att: 0.04 }));
    }
  };
  function play(k) {
    if (!sfxOn || !ctx || ctx.state !== 'running' || !FX[k]) return;
    try { FX[k](ctx.currentTime + 0.01); } catch (e) { /* never let a sound break the game */ }
  }

  // music: a rotation of short arena tracks (each a chord loop, bass and melody), scheduled a little ahead.
  // Each plays for its own number of bars, then the next one starts, so it never sounds like one endless loop.
  const TRACKS = [
    // relaxed arena organ
    { beat: 0.42, bars: 16, lead: 'square', pad: 'triangle', chords: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]],
      mel: [69, 72, 76, 72, 71, 69, 67, 69, 65, 69, 72, 69, 67, 64, 67, 71] },
    // upbeat warm-up: major key, quicker
    { beat: 0.3, bars: 16, lead: 'triangle', pad: 'sawtooth', chords: [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]],
      mel: [72, 76, 79, 76, 74, 71, 67, 71, 72, 76, 81, 79, 77, 76, 74, 72] },
    // the build-up: minor, a stomping bass on every beat
    { beat: 0.36, bars: 12, lead: 'square', pad: 'triangle', stomp: true, chords: [[52, 55, 59], [48, 52, 55], [50, 53, 57], [47, 50, 55]],
      mel: [64, 64, 67, 64, 62, 60, 59, 60, 64, 67, 71, 67, 65, 64, 62, 59] },
    // late-night lounge: slow, soft and jazzy
    { beat: 0.55, bars: 8, lead: 'sine', pad: 'sine', chords: [[50, 53, 57, 60], [55, 59, 62, 65], [48, 52, 55, 59], [57, 60, 64, 67]],
      mel: [69, 67, 65, 64, 62, 64, 65, 67, 72, 71, 69, 67, 65, 62, 64, 60] }
  ];
  let trk = 0, trkStep = 0;
  function startMusic() {
    if (!ctx || musTimer) return;
    let next = ctx.currentTime + 0.1;
    musTimer = setInterval(() => {
      if (!ctx || document.hidden) return;
      while (next < ctx.currentTime + 0.6) {
        const T = TRACKS[trk], beat = T.beat;
        const bar = Math.floor(trkStep / 8) % T.chords.length, ch = T.chords[bar], s = trkStep % 8;
        if (s === 0) ch.forEach(n => tone(N(n), next, beat * 7.6, { type: T.pad, vol: T.pad === 'sawtooth' ? 0.03 : 0.08, att: 0.08, bus: musBus }));
        if (T.stomp || s % 2 === 0) tone(N(ch[0] - 12), next, beat * (T.stomp ? 0.8 : 1.6), { type: 'sine', vol: 0.22, bus: musBus });
        if (T.stomp && s % 4 === 2) noise(next, 0.08, { f: 1800, q: 1, vol: 0.12, bus: musBus });   // a clap
        if (s % 2 === 1 || Math.random() < 0.3) tone(N(T.mel[trkStep % T.mel.length]), next, beat * 0.9, { type: T.lead, vol: T.lead === 'sine' ? 0.07 : 0.035, bus: musBus });
        musStep++; trkStep++; next += beat;
        // end of the track: two beats of silence, then the next one
        if (trkStep >= T.bars * 8) { trk = (trk + 1) % TRACKS.length; trkStep = 0; next += beat * 2; }
      }
    }, 120);
  }
  function stopMusic() { clearInterval(musTimer); musTimer = 0; }

  G.AUDIO = {
    play, unlock,
    get sfx() { return cfg.sfx; }, get music() { return cfg.music; }, get vol() { return cfg.vol; },
    setSfx(on) { cfg.sfx = sfxOn = !!on; saveCfg(); if (on) play('click'); },
    setMusic(on) { cfg.music = musOn = !!on; saveCfg(); if (on) { unlock(); startMusic(); } else stopMusic(); },
    setVol(v) { cfg.vol = Math.max(0, Math.min(1, +v || 0)); saveCfg(); if (master) master.gain.value = cfg.vol; }
  };
})(window.BK = window.BK || {});
