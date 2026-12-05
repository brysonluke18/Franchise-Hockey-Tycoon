/* Franchise Hockey Tycoon — random, players, gear, ratings, chemistry */
(function (G) {
  'use strict';
  const D = G.DATA;

  // ---------------------------------------------------------------- rng
  let RNG = Math.random;
  function rand() { return RNG(); }
  // run fn with a repeatable random stream (mulberry32), so the same seed always gives the same results
  function seeded(seed, fn) {
    let s = seed >>> 0; const prev = RNG;
    RNG = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    try { return fn(); } finally { RNG = prev; }
  }
  function hashStr(str) { let h = 2166136261; str = String(str); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function ri(a, b) { return a + Math.floor(rand() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(rand() * arr.length)]; }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
  function gammaUnit(k) { let s = 0; for (let i = 0; i < k; i++) s += -Math.log(1 - rand()); return s / k; }
  function binomial(n, p) { if (p <= 0) return 0; if (p >= 1) return n; let c = 0; for (let i = 0; i < n; i++) if (rand() < p) c++; return c; }
  function weightedIndex(weights) {
    let t = 0; for (let i = 0; i < weights.length; i++) t += weights[i];
    let r = rand() * t;
    for (let i = 0; i < weights.length; i++) { r -= weights[i]; if (r <= 0) return i; }
    return weights.length - 1;
  }
  // ids must stay unique across reloads: a per-load counter collided with saved ids
  function uid(prefix) { return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e9).toString(36); }

  // ---------------------------------------------------------------- nations
  // favourite country: a small nation is lifted to 10% of draws, a big one gains 8 points;
  // everyone else shrinks proportionally so the league still looks like itself
  let fav = null;
  function setFavorite(code) { fav = code || null; }
  function nationWeights() {
    const total = D.NATIONS.reduce((s, n) => s + n.w, 0);
    if (!fav) return D.NATIONS.map(n => n.w / total);
    const f = D.NATIONS.find(n => n.c === fav);
    if (!f) return D.NATIONS.map(n => n.w / total);
    const share = f.w / total;
    const target = share < 0.10 ? 0.10 : Math.min(0.6, share + 0.08);
    const rest = 1 - share;
    return D.NATIONS.map(n => n.c === fav ? target : (n.w / total) * (1 - target) / rest);
  }
  function rollNation(forceCode) {
    if (forceCode) { const f = D.NATIONS.find(n => n.c === forceCode); if (f) return f; }
    return D.NATIONS[weightedIndex(nationWeights())];
  }
  function nationOf(p) { return D.NATIONS.find(n => n.c === p.nat) || D.NATIONS[0]; }
  // never hand out a full name the roster already has, and avoid repeating a surname while there are others
  // (avoid holds full names, and surnames as '~Surname')
  function surname(name) { const s = String(name), i = s.indexOf(' '); return i < 0 ? s : s.slice(i + 1); }
  function nameFor(code, avoid, g) {
    const pool = D.NAMES[code] || D.NAMES._;
    const first = g === 'f' ? (D.FEM_FIRST[code] || D.FEM_FIRST._) : pool.f;
    let n = '';
    for (let i = 0; i < 40; i++) {
      const l = g === 'f' ? femSurname(code, pick(pool.l)) : pick(pool.l);
      n = pick(first) + ' ' + l;
      if (!avoid) break;
      if (!avoid[n] && (i >= 30 || !avoid['~' + l])) break;
    }
    return n;
  }
  // surnames that take a feminine form in their own language
  function femSurname(code, l) {
    if (code === 'CZ' || code === 'SK') {
      if (/y$/.test(l)) return l.slice(0, -1) + 'a';
      if (/[aeiou]$/.test(l)) return l.slice(0, -1) + 'ova';
      return l + 'ova';
    }
    if (code === 'RU' || code === 'BY' || code === 'KZ') {
      if (/(ov|ev|in|yn)$/.test(l)) return l + 'a';
      if (/ski$/.test(l)) return l.slice(0, -3) + 'skaya';
      return l;
    }
    if (code === 'PL') return /(ski|cki|dzki)$/.test(l) ? l.slice(0, -1) + 'a' : l;
    if (code === 'LT') return /(as|is|ys|us)$/.test(l) ? l.slice(0, -2) + 'iene' : l;
    if (code === 'LV') return /ins$/.test(l) ? l.slice(0, -1) + 'a' : /s$/.test(l) ? l.slice(0, -1) + 'a' : l;
    if (code === 'IS') return l.replace(/sson$/, 'sdottir').replace(/son$/, 'dottir');
    return l;
  }
  // who gets drafted, signed and faced: the club's setting, men by default
  let genderMode = 'm';
  function setGenderMode(m) { genderMode = m === 'f' || m === 'mix' ? m : 'm'; }
  function rollGender() { return genderMode === 'f' ? 'f' : genderMode === 'mix' ? (rand() < 0.5 ? 'f' : 'm') : 'm'; }
  // an opponent's skaters by surname: 12 forwards (4 lines of 3) then 6 defenders (3 pairs). The same names every
  // time you meet that team, following the men / women / mixed setting
  const oppCache = {};
  function oppSkaters(teamName) {
    const key = teamName + '|' + genderMode + '|' + (fav || '');
    if (!oppCache[key]) oppCache[key] = seeded(hashStr(key), () => {
      const used = {}, out = [];
      for (let i = 0; i < 18; i++) { const n = nameFor(rollNation().c, used, rollGender()), l = surname(n); used[n] = 1; used['~' + l] = 1; out.push(l); }
      return out;
    });
    return oppCache[key];
  }
  // pronouns for text about one player
  function he(p) { return p && p.g === 'f' ? 'she' : 'he'; }
  function He(p) { return p && p.g === 'f' ? 'She' : 'He'; }
  function his(p) { return p && p.g === 'f' ? 'her' : 'his'; }
  function him(p) { return p && p.g === 'f' ? 'her' : 'him'; }

  // ---------------------------------------------------------------- gear
  function makeGear(rarityKey, kind, slotKey) {
    const slots = D.GEAR_SLOTS[kind];
    const slot = slotKey ? slots.find(s => s.k === slotKey) : pick(slots);
    const band = D.GEAR_BANDS[rarityKey];
    return {
      id: uid('g'), rarity: rarityKey, kind, slot: slot.k, level: 0,
      p: ri(band.p[0], band.p[1]),
      s: band.s[1] > 0 && slot.s ? ri(Math.max(1, band.s[0]), band.s[1]) : 0
    };
  }
  function gearName(g) { const slot = D.GEAR_SLOTS[g.kind].find(s => s.k === g.slot); return (g.hof ? 'Hall of Fame' : D.RARITY[D.RIDX[g.rarity]].n) + ' ' + slot.n; }
  function gearBonus(g) { return g.p; }
  function gearValue(g) { return gearBonus(g) + g.s * 0.6; }

  // ---------------------------------------------------------------- players
  function rollType(pos) {
    if (pos === 'G') return 'goalie';
    const t = D.TYPE_ODDS[pos === 'D' ? 'D' : 'F'];
    return t[weightedIndex(t.map(x => x[1]))][0];
  }
  function typeOf(p) { return D.TYPES[p.type] || D.TYPES[p.pos === 'G' ? 'goalie' : p.pos === 'D' ? 'twd' : 'twoway']; }
  function rarityOf(p) { return D.RARITY[D.RIDX[p.rarity]]; }
  function capOf(p) { return rarityOf(p).cap; }
  // per-attribute cap: strengths reach the rarity cap, other skills 90%, weaknesses 78%; legendary is 99 across the board
  // Type shapes the caps (strengths high, weaknesses low) but never the ceiling: each (position, type)
  // gets a scale so that a fully trained player reaches exactly the rarity cap in Overall.
  const CAP_F = { str: 1, other: 0.88, weak: 0.74 }, capScale = {};
  function capShape(t, key) { return t.str.indexOf(key) >= 0 ? CAP_F.str : t.weak.indexOf(key) >= 0 ? CAP_F.weak : CAP_F.other; }
  function scaleFor(p) {
    const k = p.pos + '|' + p.type;
    if (capScale[k]) return capScale[k];
    const w = D.OVR_W[p.pos] || D.OVR_W.LW, t = typeOf(p);
    let s = 0; for (const a in w) s += w[a] * capShape(t, a);
    return (capScale[k] = 1 / s);
  }
  // Legendary skaters still follow their type: the base is 95 Overall, so strengths reach 99 but a
  // Sniper's grit tops out around 79.
  const LEG_BASE = 95, legCache = {};
  // Overall is scaled per position and type so a fully trained Legendary reads exactly 99, while his weak
  // skills still stop short (a Two-Way winger keeps his modest shot). Goalies need no scaling.
  function legBase() { return LEG_BASE; }
  function ovrK(p) {
    if (p.pos === 'G' || p.myth) return 1;   // no type shaping for goalies or Mythicals: all 99s read 99
    const k = p.pos + '|' + p.type; if (legCache[k]) return legCache[k];
    const w = D.OVR_W[p.pos] || D.OVR_W.LW, t = typeOf(p), sc = scaleFor(p);
    let s = 0; for (const a in w) s += w[a] * Math.min(99, Math.round(LEG_BASE * capShape(t, a) * sc));
    return (legCache[k] = 99 / s);
  }
  // Goldenboy (the 1,000,000-tap Mythical): every attribute is 99, always
  // the attributes that count where he plays now (Mythicals carry both sets; only the current one trains)
  function attrKeys(p) { return p.pos === 'G' ? D.GOALIE_ATTRS : D.SKATER_ATTRS; }
  function maxGolden(p) { if (p && p.myth === 'goldenboy') Object.keys(p.a).forEach(k => { p.a[k] = 99; }); }
  function attrCap(p, key) {
    if (p.myth) return 99;   // Mythicals: every attribute can reach 99 (Goldenboy is simply always there)
    const cap = capOf(p);
    if (p.pos === 'G') return p.rarity === 'legendary' ? 99 : Math.min(99, cap);
    const LB = legBase(p);
    const base = p.rarity === 'legendary' ? LB : Math.min(LB, cap);
    return Math.min(99, Math.round(base * capShape(typeOf(p), key) * scaleFor(p)));
  }

  function blankLine(isG) {
    return isG ? { gp: 0, w: 0, l: 0, ga: 0, sa: 0, so: 0, pim: 0 }
      : { gp: 0, g: 0, a: 0, p: 0, pm: 0, s: 0, hits: 0, blk: 0, ht: 0, pim: 0 };
  }
  // Mythicals play any position, so their stat lines hold both skater and goalie numbers
  function lineFor(p) { return p.myth ? Object.assign(blankLine(false), blankLine(true)) : blankLine(p.pos === 'G'); }
  // ...and they carry both attribute sets (skater and goalie); a missing one starts at the average of the other
  function mythAttrs(p) {
    const vals = Object.keys(p.a).map(k => p.a[k]), avg = Math.round(vals.reduce((s, v) => s + v, 0) / Math.max(1, vals.length));
    D.SKATER_ATTRS.concat(D.GOALIE_ATTRS).forEach(k => { if (p.a[k] == null) p.a[k] = avg; });
  }

  function makePlayer(pos, rarityKey, targetOvr, nationCode, opts) {
    opts = opts || {};
    const isG = pos === 'G';
    const attrs = isG ? D.GOALIE_ATTRS : D.SKATER_ATTRS;
    const nat = rollNation(nationCode);
    const gender = opts.g || rollGender();
    const p = {
      id: uid('p'), name: nameFor(nat.c, opts.avoid, gender), num: 0, nat: nat.c, pos, g: gender,
      type: opts.type || rollType(pos), rarity: rarityKey,
      a: {}, gear: {}, xf: null, xf2: null, tb: {}, tbc: {}, awards: [],
      season: blankLine(isG), career: blankLine(isG), best: blankLine(isG), history: []
    };
    const base = targetOvr == null ? 10 : targetOvr;
    const t = typeOf(p);
    attrs.forEach(k => {
      let v = base + ri(-3, 3);
      if (t.str.indexOf(k) >= 0) v += 3;
      if (t.weak.indexOf(k) >= 0) v -= 3;
      p.a[k] = clamp(Math.round(v), 1, attrCap(p, k));
    });
    p.tend = rollTend(p);
    p.tendV = 2;
    Object.assign(p, bodyFor(p, rand));
    if (opts.avoid) { opts.avoid[p.name] = 1; opts.avoid['~' + surname(p.name)] = 1; }
    return p;
  }
  // height (inches) and weight (lb): flavour only, shaped by position and type, weight follows height
  const BODY = { F: [72.5, 1.9, 194], D: [74, 1.8, 205], G: [74, 1.6, 196] };
  const BODY_TYPE = { power: [0.6, 14], enforcer: [1, 22], sniper: [-0.4, -6], playmaker: [-0.7, -8], twoway: [0, 0], ofd: [-0.5, -6], dfd: [0.8, 10], twd: [0, 0] };
  function bodyFor(p, rnd) {
    const g = p.pos === 'G' ? 'G' : p.pos === 'D' ? 'D' : 'F', b = BODY[g], t = BODY_TYPE[p.type] || [0, 0];
    const gauss = () => (rnd() + rnd() + rnd() - 1.5) * 1.15;
    const ht = clamp(Math.round(b[0] + t[0] + gauss() * b[1]), 67, 80);
    const wt = clamp(Math.round(b[2] + t[1] + (ht - b[0]) * 6.5 + gauss() * 8), 160, 255);
    return { ht, wt };
  }
  function heightText(ht) { return Math.floor(ht / 12) + '′' + (ht % 12) + '″'; }

  // three tendencies, never two from the same group; about half good, half bad
  function rollTend(p, rnd) {
    const r = rnd || rand, pool = Object.keys(D.TENDENCIES).filter(k => !D.TENDENCIES[k].myth && !!D.TENDENCIES[k].g === (p.pos === 'G'));
    const out = [], used = {};
    // weighted by the player's type: Snipers lean Shoots First and Natural Scorer, Enforcers lean Big Hitter and Hothead
    const wt = k => { const t = D.TENDENCIES[k]; return t.w && t.w[p.type] != null ? t.w[p.type] : 1; };
    for (let i = 0; i < 60 && out.length < 3; i++) {
      const free = pool.filter(k => !used[D.TENDENCIES[k].x]); if (!free.length) break;
      const ws = free.map(wt), tot = ws.reduce((s, x) => s + x, 0); let x = r() * tot, j = 0;
      while (j < free.length - 1 && x >= ws[j]) { x -= ws[j]; j++; }
      used[D.TENDENCIES[free[j]].x] = 1; out.push(free[j]);
    }
    return out;
  }
  // reroll one tendency: a new one from a group the other two don't use, weighted by type, never the same again
  function rerollTendOne(p, idx) {
    const cur = (p.tend || [])[idx]; if (!cur) return null;
    const used = {}; p.tend.forEach((k, i) => { if (i !== idx && D.TENDENCIES[k]) used[D.TENDENCIES[k].x] = 1; });
    const pool = Object.keys(D.TENDENCIES).filter(k => !D.TENDENCIES[k].myth && !!D.TENDENCIES[k].g === (p.pos === 'G') && k !== cur && !used[D.TENDENCIES[k].x]);
    if (!pool.length) return null;
    const ws = pool.map(k => { const t = D.TENDENCIES[k]; return t.w && t.w[p.type] != null ? t.w[p.type] : 1; }), tot = ws.reduce((s, x) => s + x, 0);
    let x = rand() * tot, j = 0; while (j < pool.length - 1 && x >= ws[j]) { x -= ws[j]; j++; }
    p.tend[idx] = pool[j]; return pool[j];
  }
  // the combined effect of a player's tendencies on one sim weight (multiplied, or summed for save %)
  function tfx(p, key, playoff) {
    let m = key === 'sv' ? 0 : 1;
    (p && p.tend || []).forEach(k => {
      const f = D.TENDENCIES[k] && D.TENDENCIES[k].fx; if (!f) return;
      if (key === 'sv') { m += (f.sv || 0) + (playoff ? f.po_sv || 0 : 0); return; }
      if (f[key] != null) m *= f[key];
      if (key === 'goal' && playoff && f.po_goal) m *= f.po_goal;
    });
    return m;
  }
  // older saves: goalies had four skills and players had no type
  function migratePlayer(p) {
    if (!p.tend || !p.tendV) { p.tendV = 2; let s = 7; for (let i = 0; i < p.id.length; i++) s = (s * 33 + p.id.charCodeAt(i)) >>> 0; p.tend = rollTend(p, () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }); }
    if (!p.ht) { let s = 0; for (let i = 0; i < p.id.length; i++) s = (s * 31 + p.id.charCodeAt(i)) >>> 0; const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; Object.assign(p, bodyFor(p, r)); }
    if (p.pos === 'G' && p.a.reflexes != null) {
      const r = p.a.reflexes, pos = p.a.positioning || r;
      p.a = { gloveHigh: r, gloveLow: r, blockerHigh: r, blockerLow: r, fiveHole: r, quickness: r, positioning: pos, rebound: p.a.rebound || r, iq: pos, puckhandling: p.a.puckhandling || r };
    }
    if (!p.type) {
      if (p.pos === 'G') p.type = 'goalie';
      else if (p.pos === 'D') p.type = (p.a.passing + p.a.shooting > p.a.defense + p.a.grit + 3) ? 'ofd' : (p.a.defense + p.a.grit > p.a.passing + p.a.shooting + 3) ? 'dfd' : 'twd';
      else {
        const a = p.a, sc = { sniper: a.shooting + a.hands, playmaker: a.passing + a.iq, power: a.shooting + a.grit, twoway: a.defense + a.iq, enforcer: a.grit + a.defense - 4 };
        p.type = Object.keys(sc).sort((x, y) => sc[y] - sc[x])[0];
      }
    }
    p.tb = p.tb || {}; p.tbc = p.tbc || {}; p.awards = p.awards || [];
    if (p.xf2 === undefined) p.xf2 = null;
    if (p.season.pim == null) p.season.pim = 0;
    if (p.career.pim == null) p.career.pim = 0;
    Object.keys(p.a).forEach(k => { p.a[k] = Math.min(p.a[k], attrCap(p, k)); });
  }

  // boosts are applied through a hook the state module installs
  let boostHook = null;
  function setBoostHook(fn) { boostHook = fn; }

  // effective attribute = trained + gear + trophy bonus + active boosts (all sit on top of the cap)
  function eff(p, key) {
    let v = p.a[key] || 0;
    if (p.legacyB && p.a[key] != null) v += p.legacyB;
    const kind = p.pos === 'G' ? 'goalie' : 'skater';
    D.GEAR_SLOTS[kind].forEach(slot => {
      const g = p.gear[slot.k];
      if (!g) return;
      if (slot.p === key) v += gearBonus(g);
      else if (slot.s === key) v += g.s;
    });
    if (p.tb && p.tb[key]) v += p.tb[key];
    if (p.lead && p.a[key] != null) v += LEAD_B[p.lead] || 0;
    if (boostHook) v += boostHook(p, key);
    return v;
  }
  // the captain gets +2 to every attribute, the two alternates +1
  const LEAD_B = { C: 2, A: 1 };
  function effAll(p) { const o = {}; (p.pos === 'G' ? D.GOALIE_ATTRS : D.SKATER_ATTRS).forEach(k => { o[k] = eff(p, k); }); return o; }
  // Overall is the position-weighted average of the attributes, plus a lift that grows toward the top so a fully
  // trained Legendary reads 99: barely anything at low ratings (so Overall matches the attributes you see), the
  // whole gap at the max. Gear and boosts above the max keep adding one for one.
  function ovrShape(p, t) { const top = 99 / ovrK(p), gap = 99 - top; return t <= top ? t + gap * Math.pow(t / top, 3) : t + gap; }
  function overall(p) { const w = D.OVR_W[p.pos] || D.OVR_W.LW; let t = 0; for (const k in w) t += w[k] * eff(p, k); return Math.round(ovrShape(p, t)); }
  function trainedOverall(p) { const w = D.OVR_W[p.pos] || D.OVR_W.LW; let t = 0; for (const k in w) t += w[k] * (p.a[k] || 0); return Math.round(ovrShape(p, t)); }
  // permanent ability: attributes plus trophy and Legacy bonuses, without gear or boosts
  function permOverall(p) { const w = D.OVR_W[p.pos] || D.OVR_W.LW; let t = 0; for (const k in w) t += w[k] * ((p.a[k] || 0) + ((p.tb && p.tb[k]) || 0) + (p.legacyB || 0) + ((p.lead && LEAD_B[p.lead]) || 0)); return Math.round(ovrShape(p, t)); }
  function isGold(p) { return overall(p) > 99; }
  // early points are discounted (about 40% at a rating of 10, full price from 30 up) so the first hours have plenty to buy
  function upgradeCost(value) { const T = D.TUNING, early = Math.max(0.4, Math.min(1, (value + 2) / 32)); return Math.max(1, Math.round(T.costBase * Math.pow(T.costGrowth, value) * early * (T.costMult || 1))); }
  // trait slots: Legendary players get one, Hall of Famers (over 99 Overall) two. A trait in a slot the player
  // no longer has (say he dropped below 100 without his gear) waits there inactive.
  function xfSlots(p) { return isGold(p) ? 2 : p.rarity === 'legendary' ? 1 : 0; }
  function hasXF(p, k) { if (!p) return false; const s = xfSlots(p); return (s >= 1 && p.xf === k) || (s >= 2 && p.xf2 === k); }

  // ---------------------------------------------------------------- chemistry
  // Games together is the big, permanent part: it keeps growing and by 1,000 games it has
  // fully erased any bad fit. Fit (types and countries) is small and instant.
  const CHEM_FADE = 1000;
  function chemMult(games) { return 1 + gamesBonus(games); }
  function gamesBonus(g) { return 0.16 * Math.log(1 + g / 10) / Math.log(101); }
  function pairKey(a, b) { return a < b ? a + '|' + b : b + '|' + a; }
  function avgGames(ids, chem) {
    let t = 0, n = 0;
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { t += chem[pairKey(ids[i], ids[j])] || 0; n++; }
    return n ? t / n : 0;
  }
  function gamesChem(ids, chem) { return 1 + gamesBonus(avgGames(ids, chem)); }
  // fit parts, each { t: label, v: value }
  function fitParts(ps) {
    ps = ps.filter(Boolean);
    // Mythicals have no type: they fill whatever role the unit needs and never cause a negative fit
    const parts = [], types = ps.filter(p => !p.myth).map(p => p.type), nats = ps.map(p => p.nat), anyMyth = ps.some(p => p.myth);
    if (ps.length === 3) {
      const dup = types.length - new Set(types).size;
      if (dup) parts.push({ t: dup === 2 ? 'three of one type' : 'two of one type', v: -0.04 * dup });
      else parts.push({ t: 'mixed roles', v: 0.02 });
    } else if (ps.length === 2 && ps[0].pos === 'D' && anyMyth) {
      parts.push({ t: 'Mythical fit', v: 0.04 });
    } else if (ps.length === 2 && ps[0].pos === 'D') {
      const s = types.slice().sort().join('+');
      if (s === 'dfd+ofd') parts.push({ t: 'OFD + DFD', v: 0.04 });
      else if (s === 'twd+twd') parts.push({ t: 'two TWDs', v: 0.04 });
      else if (s === 'ofd+ofd') parts.push({ t: 'two OFDs', v: -0.04 });
      else if (s === 'dfd+dfd') parts.push({ t: 'two DFDs', v: -0.02 });
    }
    // chemistry tendencies (Leader, and Mythicals like Jolly or Grandma hugs): the best one on the unit counts
    if (ps.length > 1) { let best = null; ps.forEach(p => (p.tend || []).forEach(k => { const t = D.TENDENCIES[k]; if (t && t.fx && t.fx.chem && (!best || t.fx.chem > best.fx.chem)) best = t; })); if (best) parts.push({ t: best.n.toLowerCase(), v: best.fx.chem }); }
    // Mythicals count as every country: they match anyone on their line or pair
    const real = ps.filter(p => !p.myth), rn = new Set(real.map(p => p.nat)).size, wild = ps.length - real.length;
    const natSame = real.length - rn + (wild && ps.length > 1 ? 1 : 0);
    if (ps.length > 1 && rn <= 1) parts.push({ t: rn ? 'all ' + nationOf(real[0]).n : 'all Mythical', v: 0.05 });
    else if (natSame) parts.push({ t: 'shared country', v: 0.015 });
    return parts;
  }
  function fitChem(ps) { const parts = fitParts(ps); return { mult: 1 + parts.reduce((s, x) => s + x.v, 0), notes: parts.map(x => x.t) }; }
  // the full picture for one line or pair: games, fit parts (negatives already faded), total and stars
  // noNeg: a Born Leader in the lineup wipes every negative fit part
  function chemInfo(ids, chem, ps, noNeg) {
    const g = avgGames(ids, chem), fade = Math.max(0, 1 - g / CHEM_FADE);
    const parts = fitParts(ps).filter(x => !(noNeg && x.v < 0)).map(x => ({ t: x.t, v: x.v < 0 ? x.v * fade : x.v, faded: x.v < 0 && fade < 1 }));
    if (noNeg && fitParts(ps).some(x => x.v < 0)) parts.push({ t: 'Born Leader', v: 0, leader: true });
    const gb = gamesBonus(g), mult = 1 + gb + parts.reduce((s, x) => s + x.v, 0);
    return { games: Math.round(g), gb, parts, mult, stars: chemStars(mult) };
  }
  function unitChem(ids, chem, roster) {
    const ps = roster ? ids.map(id => roster.find(p => p.id === id)) : [];
    return chemInfo(ids, chem, ps).mult;
  }
  function chemStars(mult) {
    const gain = mult - 1;
    if (gain >= 0.16) return 5; if (gain >= 0.12) return 4; if (gain >= 0.08) return 3;
    if (gain >= 0.04) return 2; if (gain >= 0.01) return 1; return 0;
  }

  // ---------------------------------------------------------------- roster
  function makeRoster(targetOvr, rarityKey) {
    const r = [], used = {}, avoid = {};
    function num() { let n; do { n = ri(1, 99); } while (used[n]); used[n] = 1; return n; }
    const slots = [];
    for (let i = 0; i < 4; i++) slots.push('LW', 'C', 'RW');
    for (let i = 0; i < 6; i++) slots.push('D');
    slots.push('G', 'G');
    slots.forEach(pos => { const p = makePlayer(pos, rarityKey, targetOvr, null, { avoid }); p.num = num(); r.push(p); });
    return r;
  }
  function defaultLineup(roster) {
    const by = pos => roster.filter(p => p.pos === pos);
    const lw = by('LW'), c = by('C'), rw = by('RW'), d = by('D'), g = by('G');
    const lines = []; for (let i = 0; i < 4; i++) lines.push([lw[i].id, c[i].id, rw[i].id]);
    const pairs = []; for (let j = 0; j < 3; j++) pairs.push([d[j * 2].id, d[j * 2 + 1].id]);
    return { lines, pairs, goalies: [g[0].id, g[1].id] };
  }

  G.M = {
    rand, ri, pick, clamp, gammaUnit, binomial, weightedIndex, uid, seeded, hashStr, oppSkaters,
    setFavorite, nationWeights, rollNation, nameFor, nationOf, surname, femSurname, setGenderMode, rollGender, he, He, his, him,
    makeGear, gearName, gearBonus, gearValue,
    rollType, typeOf, makePlayer, migratePlayer, heightText, blankLine, attrCap,
    LEAD_B, eff, effAll, overall, trainedOverall, permOverall, isGold, rarityOf, capOf, upgradeCost, xfSlots, hasXF, setBoostHook,
    chemMult, chemStars, pairKey, gamesChem, fitChem, unitChem, chemInfo, avgGames, CHEM_FADE,
    makeRoster, defaultLineup, rollTend, tfx, rerollTendOne, maxGolden, lineFor, mythAttrs, attrKeys
  };
})(window.BK = window.BK || {});
