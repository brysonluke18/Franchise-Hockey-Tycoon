/* Franchise Hockey Tycoon — views */
(function (G) {
  'use strict';
  const D = G.DATA, M = G.M, ST = G.ST, P = G.PRACTICE, A = G.ART, IAP = G.IAP;   // iap.js loads before this file
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = A.icon;
  let tab = 'team', selSwap = null, practiceOn = false, feed = [], editMode = false, drillMode = false, autoAll = false;
  const crestSVG = A.crestSVG, jerseySVG = A.jerseySVG;

  // ------------------------------------------------------------ helpers
  const fmt = n => ST.fmt(n);
  const rcol = p => p.myth ? D.MYTH_COLOR : M.isGold(p) ? D.GOLD : M.rarityOf(p).color;
  // an award winner's face in the trophy case: on the roster, in franchise history (players left behind when a new
  // franchise starts), or, for anyone else who has left, drawn again from the award record (looks are seeded from id
  // and country; newer records also keep the edited look, position and Mythical)
  function winnerFace(a, size) {
    const st = ST.get(), w = a.winner || {};
    const p = st.team.roster.find(x => x.id === w.pid) || (st.alumni || []).find(x => x.id === w.pid);
    if (p) return A.portrait(p, st.team, size, rcol(p));
    if (!w.pid) return '';
    const pos = w.pos || (a.k === 'gwins' || a.k === 'goalie' ? 'G' : a.k === 'def' ? 'D' : 'C');
    return '<span class="aw-gone" title="No longer with the club">' + A.portrait({ id: w.pid, nat: w.nat || 'CA', pos, g: w.g, look: w.look, myth: w.myth }, st.team, size, 'rgba(255,255,255,.25)') + '</span>';
  }
  const rname = p => p.myth ? 'Mythical' : M.isGold(p) ? 'HoF' : M.rarityOf(p).n;
  const natOf = p => M.nationOf(p);
  // Mythical lands (Andromeda, the North Pole...) only show on a Mythical's own card and in the collection;
  // everywhere else a Mythical gets a star instead of a flag
  const MYTHLAND = {}; D.NATIONS.forEach(n => { if (!n.w) MYTHLAND[n.c] = 1; });
  const REAL_NATIONS = () => D.NATIONS.filter(n => n.w > 0);
  const flag = (code, w) => MYTHLAND[code] ? '<span class="mstar" title="Mythical">' + ic('star', Math.round((w || 16) * 0.8)) + '</span>' : A.flag(code, w || 16);
  const landFlag = (code, w) => A.flag(code, w || 16);
  // captain and alternate letters
  const leadBadge = p => p && p.lead ? '<span class="capl ' + (p.lead === 'C' ? 'c' : 'a') + '" title="' + (p.lead === 'C' ? 'Captain: +2 to every attribute' : 'Alternate captain: +1 to every attribute') + '">' + p.lead + '</span>' : '';
  const AU = k => { if (G.AUDIO) G.AUDIO.play(k); };
  const last = p => { const s = p.name.split(' '); return s.length > 1 ? s.slice(1).join(' ') : p.name; };
  const first = p => p.name.split(' ')[0];
  const team = () => ST.get().team;
  const pucks = n => '<span class="pk">' + ic('puck', 13) + fmt(n) + '</span>';
  const stars = n => '<span class="stars' + (n === 5 ? ' max' : '') + '">' + [0, 1, 2, 3, 4].map(i => ic('star', 10, i < n ? 'on' : '')).join('') + '</span>';
  const ovr = (p, big) => '<span class="ovr' + (big ? ' big' : '') + (M.isGold(p) ? ' gold' : '') + '" style="--rc:' + rcol(p) + '">' + M.overall(p) + '</span>';
  const sh = (title, extra) => '<div class="sec-h"><h2>' + title + '</h2>' + (extra || '') + '</div>';
  const poolOf = p => p.pos === 'G' ? 'G' : p.pos === 'D' ? 'D' : 'F';
  const POOLC = { F: '#ff8a4c', D: '#5cc8ff', G: '#c58bff' };
  const POOLN = { F: 'Forward', D: 'Defense', G: 'Goalie' };
  // player-type codes (SNP, OFD...) in the player's language
  const typeAb = s => G.I18N && G.I18N.ab ? G.I18N.ab(s) : s;
  const typeTag = p => { if (p.myth) return ''; const t = M.typeOf(p); return '<span class="ttag" title="' + esc(t.n) + '">' + typeAb(t.ab) + '</span>'; };   // Mythicals have no type
  const shardIc = (k, s) => ic('shard', s || 15).replace('class="ic"', 'class="ic" style="color:' + POOLC[k] + '"');

  // ------------------------------------------------------------ TEAM
  let gtilePromo = null;
  function renderTeam() {
    const st = ST.get(), t = st.team, L = t.lineup;
    gtilePromo = ST.alerts();
    const by = {}; t.roster.forEach(p => by[p.id] = p);
    const me = ST.teamById('me');
    let h = '';
    if (!st.hintClosed) {
      h += '<section class="hint"><div class="hint-h"><b>How Franchise Hockey Tycoon works</b><button class="xbtn" data-act="hint" aria-label="Dismiss">' + ic('close', 16) + '</button></div>' +
        '<div class="hint-steps">' +
        '<div>' + ic('season', 22) + '<span>The games sim on their own, one every ' + D.TUNING.gameIntervalSec + ' seconds.</span></div>' +
        '<div>' + ic('practice', 22) + '<span>Tap on Train for pucks. A better team earns more per tap and while idle.</span></div>' +
        '<div>' + ic('dumbbell', 22) + '<span>Spend pucks on players. Their next game uses it.</span></div>' +
        '<div>' + ic('trophy', 22) + '<span>Top 8 make the playoffs (16 in Division 1). Win it all to move up.</span></div></div><button class="btn sm" data-act="help" style="margin-top:8px">How to play: everything explained</button></section>';
    }
    h += '<section class="club" style="--tc:' + t.c1 + '"><div class="club-jersey">' + jerseySVG(t, 92) + '</div>' +
      '<div class="club-main"><div class="eyebrow">Division ' + st.div + ' · ' + esc(ST.div().n) + '</div>' +
      '<h1 class="club-name"><span>' + esc(t.city) + '</span>' + esc(t.name) + '</h1>' +
      '<div class="club-stats"><div><b>' + Math.round(ST.teamOvr()) + '</b><i>team ovr</i></div>' +
      '<div><b>' + (me ? me.w + '-' + me.l + '-' + me.otl : '—') + '</b><i>season ' + st.season + '</i></div>' +
      '<div><b>' + st.totals.cups + '</b><i>titles</i></div></div></div></section>';
    h += '<div class="quick"><button class="qbtn" data-act="history">' + ic('season', 20) + '<span>History</span></button>' +
      '<button class="qbtn coachq" data-act="coach">' + A.coachPortrait(st.coach, t, 26) + '<span>Coach</span></button>' +
      '<button class="qbtn" data-act="kit">' + ic('jersey', 20) + '<span>Jersey + Logo</span></button>' +
      '<button class="qbtn" data-act="saves">' + ic('swap', 20) + '<span>Saves</span></button></div>';
    h += '<div class="wallet">' + ['F', 'D', 'G'].map(k => '<span class="wchip" title="' + POOLN[k] + ' shards">' + shardIc(k) + '<b>' + fmt(st.shards[k]) + '</b><i>' + k + ' shards</i></span>').join('') +
      '<span class="wchip">' + ic('tape', 15) + '<b>' + fmt(st.tape) + '</b><i>tape</i></span>' +
      '<span class="wchip">' + ic('token', 15) + '<b>' + ST.pickCount() + '</b><i>picks</i></span>' +
      '<span class="wchip">' + A.gearIcon('stick', 'var(--dim)', 15) + '<b>' + st.gear.length + '</b><i>spare gear</i></span></div>';

    h += sh('Lineup', '<span class="sec-btns"><button class="btn sm chemtg' + (st.showChem ? ' primary' : '') + '" data-act="chemnotes">Chem details</button><button class="btn sm' + (editMode ? ' primary' : '') + '" data-act="editlines">' + ic(editMode ? 'check' : 'swap', 15) + (editMode ? ' Done' : ' Edit lines') + '</button></span>');
    h += '<div class="gearbar"><button class="btn sm' + (ST.alerts().gear ? ' alert' : '') + '" data-act="autoequip">' + ic('gear', 15) + ' Auto-equip gear</button>' +
      '<label class="chk"><input type="checkbox" id="autoAll"' + (autoAll ? ' checked' : '') + '><span>' + ic('check', 12) + '</span>Re-fit all gear</label>' +
      '<button class="btn sm" data-act="autotrain">' + ic('up', 15) + ' Auto-train</button></div>' +
      '<div class="mk-key"><span><i class="mk g">' + ic('gear', 9) + '</i>better gear</span><span><i class="mk t">' + ic('up', 9) + '</i>can train</span><span><i class="mk r">' + ic('star', 9) + '</i>can promote</span></div>';
    if (editMode) {
      const sp = selSwap && by[selSwap];
      h += '<div class="editbar">' + ic('swap', 18) + '<span>' + (sp ? 'Moving <b translate="no">' + esc(last(sp)) + '</b>. Tap a highlighted spot to swap.' : 'Tap a player, then tap a highlighted spot. Players only play their own position.') + '</span></div>';
    }
    const slotLbl = ['LW', 'C', 'RW'];
    const pct = v => (v >= 0 ? '+' : '−') + Math.abs(Math.round(v * 100)) + '%';
    // unit Overall includes gear, trophies, legacy and active boosts, so weak spots show at a glance
    const unitOvr = ids => { const ps = ids.map(id => by[id]).filter(Boolean); return ps.length ? Math.round(ps.reduce((s, p) => s + M.overall(p), 0) / ps.length) : 0; };
    const chemBlock = (info, ov) => '<div class="lg-chem"><b class="u-ovr">' + ov + '</b><span class="chem">Chem ' + stars(info.stars) + '</span><em>' + pct(info.mult - 1) + '</em></div>';
    const chemNotes = (info) => '<div class="lg-n"><span class="cn g">' + info.games + ' GP together ' + pct(info.gb) + '</span>' +
      info.parts.map(x => x.leader ? '<span class="cn p">Born Leader: bad fit wiped</span>' : '<span class="cn ' + (x.v >= 0 ? 'p' : 'm') + '">' + esc(x.t) + ' ' + pct(x.v) + (x.faded ? ' (fading)' : '') + '</span>').join('') + '</div>';
    const leader = L.lines.flat().concat(L.pairs.flat()).some(id => M.hasXF(by[id], 'bornleader'));
    if (editMode) {
      // chemistry overview while editing: the average bonus, the weakest unit and why, and what the swap badges mean
      const infos = L.lines.map((u, i) => ['Line ' + (i + 1), u]).concat(L.pairs.map((u, i) => ['Pair ' + (i + 1), u]))
        .map(([n, u]) => ({ n, i: M.chemInfo(u, t.chem, u.map(id => by[id]), leader) }));
      const avg = infos.reduce((s, x) => s + x.i.mult - 1, 0) / infos.length;
      const weak = infos.slice().sort((a, b) => a.i.mult - b.i.mult)[0], bad = weak.i.parts.filter(x => x.v < 0).map(x => x.t);
      h += '<div class="chemsum"><div class="cs-h"><b>Chemistry</b><span><span class="chem">' + stars(M.chemStars(1 + avg)) + '</span> ' + pct(avg) + ' on average</span></div>' +
        '<p>Weakest: ' + weak.n + ', ' + pct(weak.i.mult - 1) + (bad.length ? ' (' + esc(bad.join(', ')) + ')' : '') + '.</p>' +
        '<p>Most chemistry comes from games played together, and it keeps growing while a unit stays together. Fit adds a little right away: mixed roles and a shared country help, and two of one type hurts. On D, OFD + DFD or two TWDs help.</p>' +
        '<p>Pick a player, and each highlighted spot shows how that swap changes chemistry.</p></div>';
    }
    h += '<section class="lgrid' + (editMode ? ' editing' : '') + (st.showChem || editMode ? ' notes' : '') + '">';
    for (let i = 0; i < 4; i++) {
      const f = L.lines[i], d = i < 3 ? L.pairs[i] : L.goalies;
      const fi = M.chemInfo(f, t.chem, f.map(id => by[id]), leader), di = i < 3 ? M.chemInfo(d, t.chem, d.map(id => by[id]), leader) : null;
      h += '<div class="lg-row"><div class="lg-h"><b>Line ' + (i + 1) + '</b></div><div class="lg-body">' +
        '<div class="lg-col">' + chemBlock(fi, unitOvr(f)) + '<div class="lg-tiles f">' + f.map((id, j) => gtile(by[id], slotLbl[j])).join('') + '</div>' + chemNotes(fi) + '</div>' +
        '<i class="lg-gap"></i>' +
        '<div class="lg-col dcol">' + (di ? chemBlock(di, unitOvr(d)) : '<div class="lg-chem"><b class="u-ovr">' + unitOvr(d.slice(0, 1)) + '</b><span class="chem">Starter · no chem</span></div>') +
        '<div class="lg-tiles d">' + d.map((id, j) => gtile(by[id], i < 3 ? 'D' : (j === 0 ? 'Starter' : 'Backup'))).join('') + '</div>' + (di ? chemNotes(di) : '') + '</div>' +
        '</div></div>';
    }
    h += '</section><div class="note chemnote' + (st.showChem ? ' on' : '') + '">Chemistry is mostly <b>games played together</b>: it keeps growing the longer a unit stays together, and by ' + M.CHEM_FADE + ' games it fully erases any bad fit. Fit is a small instant bonus: mixed roles and a shared country help a line, two of one type hurts. OFD with DFD or two TWDs help a pair; two OFDs or two DFDs hurt. Goalies have no chemistry. The backup starts about 30% of regular-season games.</div>';
    const extras = ST.bench().sort((a, b) => M.overall(b) - M.overall(a));
    h += sh('Bench', '<span class="sec-note">' + extras.length + ' player' + (extras.length === 1 ? '' : 's') + '</span>');
    h += extras.length ? '<section class="bgrid' + (editMode ? ' editing' : '') + '">' + extras.map(p => { const same = [];
      L.lines.forEach(l => l.forEach((id, j) => { if (['LW', 'C', 'RW'][j] === p.pos && by[id]) same.push(by[id]); }));
      if (p.pos === 'D') L.pairs.forEach(pr => pr.forEach(id => { if (by[id]) same.push(by[id]); }));
      if (p.pos === 'G') L.goalies.forEach(id => { if (by[id]) same.push(by[id]); });
      const worst = same.reduce((m, q) => Math.min(m, M.overall(q)), Infinity);
      return gtile(p, p.pos, same.length && M.overall(p) > worst); }).join('') + '</section>' +
      '<div class="note">Signed, drafted, and spare players wait here. Use Edit lines to play one, or trade them on the Office tab.</div>'
      : '<div class="empty">' + ic('team', 24) + '<span>Nobody on the bench. Players you sign or draft land here.</span></div>';
    return h;
  }
  function gearMini(p) {
    const slots = D.GEAR_SLOTS[p.pos === 'G' ? 'goalie' : 'skater'];
    return '<span class="gmini">' + slots.map(s => { const g = p.gear[s.k]; return A.gearIcon(s.k, g ? A.gearColor(g) : 'var(--line2)', 11); }).join('') + '</span>';
  }
  // how a swap would change chemistry: the summed change in the bonus of every line and pair (a Born Leader moving
  // in or out of the lineup changes them all)
  function swapChem(a, b) {
    const t = ST.get().team, L = t.lineup, units = L.lines.concat(L.pairs), flat = units.flat();
    const sw = id => id === a ? b : id === b ? a : id, lead = ids => ids.some(id => M.hasXF(ST.byId(id), 'bornleader'));
    const l0 = lead(flat), l1 = lead(flat.map(sw));
    let d = 0;
    units.forEach(u => {
      if (l0 === l1 && u.indexOf(a) < 0 && u.indexOf(b) < 0) return;
      const u2 = u.map(sw);
      d += M.chemInfo(u2, t.chem, u2.map(ST.byId), l1).mult - M.chemInfo(u, t.chem, u.map(ST.byId), l0).mult;
    });
    return d;
  }
  function gtile(p, slot, better) {
    if (!p) return '<span class="gt empty"></span>';
    const al = !editMode && gtilePromo, onBench = better !== undefined, marks = al ? (al.gearP[p.id] && !onBench ? '<i class="mk g" title="Better gear in the locker">' + ic('gear', 9) + '</i>' : '') + (al.train[p.id] ? '<i class="mk t" title="Can train an attribute">' + ic('up', 9) + '</i>' : '') + (al.promo[p.id] ? '<i class="mk r" title="Can promote">' + ic('star', 9) + '</i>' : '') : '';
    const sel = selSwap === p.id, can = editMode && selSwap && !sel && ST.canSwap(selSwap, p.id);
    const cd = can ? swapChem(selSwap, p.id) : 0, cdB = Math.abs(cd) >= 0.005 ? '<span class="gt-cd ' + (cd > 0 ? 'up' : 'dn') + '">' + (cd > 0 ? '+' : '−') + Math.max(1, Math.abs(Math.round(cd * 100))) + '%</span>' : '';
    const off = ['LW', 'C', 'RW'].indexOf(slot) >= 0 && p.pos !== slot;
    return '<button class="gt' + (sel ? ' sel' : '') + (can ? ' can' : '') + (editMode && selSwap && !sel && !can ? ' dim' : '') + '" data-p="' + p.id + '">' +
      (marks ? '<span class="gt-mk">' + marks + '</span>' : '') + (better ? '<span class="gt-better" title="Better than a ' + p.pos + ' in your lineup">' + ic('up', 11) + '</span>' : '') + (p.locked ? '<span class="lk">' + ic('lock', 11) + '</span>' : '') + '<span class="gt-slot' + (off ? ' off' : '') + '">' + (p.myth && onBench ? 'ANY' : off ? slot + '·' + p.pos : slot) + '</span>' +
      '<span class="pt-face">' + A.portrait(p, team(), 44, rcol(p)) + leadBadge(p) + ovr(p) + cdB + '</span>' +
      '<span class="gt-n" translate="no">' + flag(p.nat, 12) + esc(last(p)) + '</span>' +
      '<span class="gt-m">' + typeTag(p) + gearMini(p) + '</span></button>';
  }

  // ------------------------------------------------------------ TRAIN
  function renderTrain() {
    const st = ST.get();
    if (drillMode) {
      return '<section class="hud"><div class="hud-row"><div class="hud-c"><b id="pCombo">0</b><span>combo</span></div>' +
        '<div class="hud-c mult"><b id="pMult">1.0×</b><span>multiplier</span></div><div class="hud-c bank"><b id="pPending">0</b><span>earned</span></div></div>' +
        '<div class="combo-bar"><i id="pDecay" style="width:0%"></i></div><div class="hud-foot"><span>Shooting Drill</span><span class="num" id="pTime">30s</span></div>' +
        '<div class="timebar"><i id="pTimeBar" style="width:100%"></i></div></section>' +
        '<div class="rink-wrap"><div class="rink" id="rink"></div>' +
        '<div class="rink-start" id="rinkStart"><div class="rs-card"><div class="rs-ic">' + ic('net', 30) + '</div><h3>Shooting Drill</h3>' +
        '<ul><li>A hole in the tarp lights up. Tap it before its ring runs out.</li><li>Inside 0.3s is a SNIPE: double combo.</li><li>Up to five holes lit at once. Each hit pays 3× a normal tap, times your combo.</li><li>Finish with 10+ hits for an accuracy bonus.</li></ul>' +
        '<div class="grid2"><button class="btn" data-act="drillback">Back</button><button class="btn primary" data-act="startround">Start · 30s</button></div></div></div></div>';
    }
    const rush = ST.activeBoosts().find(b => b.k === 'rush');
    let h = '<section class="clicker">' +
      '<div class="ck-top"><div><b id="ckVal">+' + fmt(ST.clickValue()) + '</b><i>per tap</i></div>' +
      '<div class="c"><b id="ckRate">0.0</b><i>taps/s</i></div>' +
      '<div class="r"><b id="ckPass">+' + fmt(ST.passiveRate()) + '/s</b><i>passive</i></div></div>' +
      '<div class="ck-arena" id="ckArena"><button class="ck-puck" id="ckPuck" aria-label="Tap for pucks"><span class="ck-ring"></span>' + ic('puck', 92) + '</button></div>' +
      '<div class="ck-combo"><div><b id="ckCombo">0</b><i>combo</i></div><div class="ck-bar"><i id="ckDecay"></i></div><div class="r"><b id="ckMult">1.0×</b><i>multiplier</i></div></div>' +
      '<div class="ck-goal" id="ckGoal">' + goalHTML() + '</div>' + '<div class="ck-goal wk" id="ckWeek">' + weekHTML() + '</div>' +
      (rush ? '<div class="boost-on">' + ic('bolt', 14) + ' Puck Rush: double income</div>' : (!ST.freeBoostLeft('rush') ? '<button class="btn sm" data-freeboost="rush">' + ic('bolt', 14) + ' Free Puck Rush</button>' : st.boosts.rush ? '<button class="btn sm" data-boost="rush">' + ic('bolt', 14) + ' Use Puck Rush (' + st.boosts.rush + ')</button>' : '<span class="boost-wait">' + ic('bolt', 13) + ' Free Puck Rush in ' + Math.ceil(ST.freeBoostLeft('rush') / 60e3) + 'm</span>')) +
      '</section>';
    h += '<div class="note c">Team overall ' + Math.round(ST.teamOvr()) + ' sets tap and passive income. Upgrade players and both go up. A golden puck shows up now and then: tap it for 25 taps’ worth.</div>';
    h += sh(ic('net', 18) + ' Shooting Drill') + '<section class="panel drillcard"><div class="dc-ic">' + ic('net', 30) + '</div>' +
      '<div><b>30-second tarp round</b><i>Hectic: up to five lit holes. 3× per hit plus an accuracy bonus.</i></div>' +
      '<button class="btn primary sm" data-act="drill">Play</button></section>' +
      (st.holdTap
        ? '<div class="note">' + ic('practice', 14) + ' <b>Hold to tap</b> is on: keep a finger on the ice and it taps twice a second, multiplier up to ' + P.HOLD_MULT + '×.</div>'
        : '<section class="panel drillcard"><div class="dc-ic">' + ic('practice', 30) + '</div><div><b>Hold to tap</b><i>Keep a finger on the ice and it taps for you, twice a second. The multiplier tops out at ' + P.HOLD_MULT + '× while held.</i></div>' +
          '<button class="btn sm gold" data-holdbuy="1">' + esc(IAP ? IAP.price('holdtap') : '$0.99') + '</button></section>');
    return h;
  }

  let goldenAt = 0, golden = null, ckRaf = 0;
  function clickLoop() {
    cancelAnimationFrame(ckRaf);
    if (!goldenAt) goldenAt = performance.now() + 15000 + Math.random() * 15000;
    const frame = now => {
      if (tab !== 'train' || drillMode || !$('#ckPuck')) return;
      // toasts and sheets freeze the combo timer while they are up
      P.setPaused(modalOpen() || !!($('#toasts') && $('#toasts').children.length));
      const s = P.clickState();
      if (holding) s.mult = Math.min(s.mult, P.HOLD_MULT);
      // taps per second over the last 1.5 seconds
      while (tapTimes.length && now - tapTimes[0] > 1500) tapTimes.shift();
      const rt = $('#ckRate'); if (rt) rt.textContent = (tapTimes.length / 1.5).toFixed(1);
      const c = $('#ckCombo'), m = $('#ckMult'), d = $('#ckDecay');
      if (c) { c.textContent = s.combo; m.textContent = s.mult.toFixed(1) + '×'; d.style.width = (s.decay * 100).toFixed(1) + '%'; m.parentNode.classList.toggle('hot', s.mult >= 3); }
      const ar = $('#ckArena');
      if (!golden && now > goldenAt && ar) {
        golden = document.createElement('button');
        golden.className = 'golden'; golden.setAttribute('aria-label', 'Golden puck');
        golden.innerHTML = ic('puck', 34);
        golden.style.left = (12 + Math.random() * 70) + '%'; golden.style.top = (10 + Math.random() * 65) + '%';
        golden.dataset.until = now + 2600;
        ar.appendChild(golden);
      }
      if (golden && now > +golden.dataset.until) { golden.remove(); golden = null; goldenAt = now + 18000 + Math.random() * 14000; }
      ckRaf = requestAnimationFrame(frame);
    };
    ckRaf = requestAnimationFrame(frame);
  }
  // daily and weekly goals under the clicker
  const tapTimes = [];
  function weekHTML() {
    const w = ST.tapWeek(), G = ST.WEEK_GOALS, next = G[w.got], prev = w.got ? G[w.got - 1].n : 0;
    if (!next) return '<div class="cg-h"><b>Weekly goals done · new ones Monday</b><i>nice work</i></div><div class="cg-bar"><i style="width:100%"></i></div>';
    const pct = Math.min(100, 100 * (w.n - prev) / (next.n - prev));
    const pay = next.r === 'shards' ? 'shards' : next.r === 'gear' ? 'gear and a 3rd-round pick' : 'a Legend token and a 2nd-round pick';
    return '<div class="cg-h"><b>Weekly goal ' + (w.got + 1) + '/' + G.length + ': ' + fmt(w.n) + ' / ' + fmt(next.n) + ' taps</b><i>' + pay + '</i></div><div class="cg-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>';
  }
  function goalHTML() {
    const t = ST.tapDay(), G = ST.TAP_GOALS, next = G[t.got], prev = t.got ? G[t.got - 1].n : 0;
    if (!next) { const E = ST.TAP_DROP_EVERY, past = t.n - G[G.length - 1].n, into = past % E; return '<div class="cg-h"><b>Daily goals done · bonus drop: ' + into + ' / ' + E + ' taps</b><i>gear, a pick, shards, or a rescout token</i></div><div class="cg-bar"><i style="width:' + (100 * into / E).toFixed(1) + '%"></i></div>'; }
    const pct = Math.min(100, 100 * (t.n - prev) / (next.n - prev));
    return '<div class="cg-h"><b>Daily goal ' + (t.got + 1) + '/' + G.length + ': ' + fmt(t.n) + ' / ' + fmt(next.n) + ' taps</b><i>+' + next.s + ' shards' + (next.pick ? ' + a ' + ST.ord(next.pick) + '-round pick' : '') + '</i></div>' +
      '<div class="cg-bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>';
  }
  let holding = false;
  function holdState(on) { holding = on; const ar = $('#ckArena'); if (ar) ar.classList.toggle('holding', on); }
  function clickTap(x, y, isGolden, held) {
    const ar = $('#ckArena'); if (!ar) { if (held) holdState(false); return; }
    const r = ar.getBoundingClientRect();
    const out = isGolden ? P.tapGolden() : P.tap(!!held);
    if (!out.v) return;
    if (!isGolden) tapTimes.push(performance.now());
    AU(isGolden ? 'golden' : 'tap');
    const cg = $('#ckGoal'); if (cg) cg.innerHTML = goalHTML();
    const cw = $('#ckWeek'); if (cw) cw.innerHTML = weekHTML();
    if (isGolden && golden) { golden.remove(); golden = null; goldenAt = performance.now() + 18000 + Math.random() * 14000; }
    const pop = document.createElement('div');
    pop.className = 'ckpop' + (isGolden ? ' gold' : '');
    pop.textContent = '+' + fmt(out.v);
    pop.style.left = (x - r.left) + 'px'; pop.style.top = (y - r.top) + 'px';
    ar.appendChild(pop);
    setTimeout(() => pop.remove(), 650);
    const pk = $('#ckPuck'); if (pk) { pk.classList.remove('hit'); void pk.offsetWidth; pk.classList.add('hit'); }
    header();
  }

  function drillEvent(ev) {
    if (ev.type === 'end') { roundOver(ev); return; }
    const c = $('#pCombo'); if (!c) return;
    c.textContent = ev.combo || 0;
    $('#pMult').textContent = (ev.mult || 1).toFixed(1) + '×';
    if (ev.type === 'tick') {
      $('#pPending').textContent = fmt(ev.banked || 0);
      $('#pDecay').style.width = ((ev.decay || 0) * 100).toFixed(1) + '%';
      $('#pTime').textContent = Math.ceil(ev.left / 1000) + 's';
      $('#pTimeBar').style.width = (100 * ev.left / ev.dur).toFixed(1) + '%';
      header();
    }
  }
  function startRound() {
    const rink = $('#rink'); if (!rink || P.running || modalOpen()) return;
    $('#rinkStart').classList.add('hidden');
    const v = $('#view'), hud = document.querySelector('.hud');
    v.scrollTop += rink.parentNode.getBoundingClientRect().top - (v.getBoundingClientRect().top + (hud ? hud.offsetHeight : 0) + 10);
    document.body.classList.add('drilling');
    practiceOn = true;
    P.start(rink, drillEvent);
  }
  function roundOver(out) {
    practiceOn = false;
    document.body.classList.remove('drilling');
    header();
    openModal('<div class="result"><div class="eyebrow">Shooting Drill · ' + out.sec + 's</div><h2 class="big-title">Round over</h2>' +
      '<div class="result-pucks">' + ic('puck', 34) + '<b>+' + fmt(out.banked) + '</b></div>' +
      (out.bonus ? '<div class="note c">Accuracy ' + out.acc + '% · finish bonus +' + fmt(out.bonus) + ' pucks</div>' : '') + '<div class="trio"><div><b>' + out.best + '</b><i>best combo</i></div><div><b>' + out.hits + '</b><i>hits</i></div><div><b>' + out.misses + '</b><i>misses</i></div></div>' +
      '<div class="grid2"><button class="btn" data-act="again">Run it again</button><button class="btn primary" data-act="spend">Spend on the team</button></div></div>', true);
  }
  function stopPractice() {
    if (!practiceOn) return;
    practiceOn = false;
    document.body.classList.remove('drilling');
    P.stop(); header(); ST.save();
  }

  // ------------------------------------------------------------ SEASON
  function badgeFor(t, s) {
    if (t.id === 'me') { const k = team(); return '<span class="tb" style="width:' + s + 'px;height:' + s + 'px;background:' + k.c1 + '">' + crestSVG(k.crest, k.c2, Math.round(s * .62), k.c1) + '</span>'; }
    return A.teamBadge(t.name, s);
  }
  function renderSeason() {
    const st = ST.get(), d = ST.div();
    let h = '';
    if (st.phase === 'season') {
      const done = st.gameIndex, total = st.schedule.length, me = ST.teamById('me');
      const seed = ST.sorted().findIndex(t => t.id === 'me') + 1;
      h += '<section class="panel"><div class="ss-top"><div><div class="eyebrow">Regular season · ' + esc(d.n) + '</div>' +
        '<div class="ss-rec"><b>' + me.w + '-' + me.l + '-' + me.otl + '</b><span class="pill ' + (seed <= ST.poTeams() ? 'good' : 'bad') + '">' + ST.ord(seed) + (seed <= ST.poTeams() ? ' · in playoff spot' : ' · out of playoff spot') + '</span></div></div>' +
        '<div class="ss-prog"><b>' + done + '<small>/' + total + '</small></b><i>games</i></div></div>' +
        (st.held ? '<p class="sub">Your first season is ready. Look around first if you like: no games are played until you start.</p>' +
          '<button class="btn primary big" data-act="startseason">Start season ' + st.season + '</button></section>' :
        livePanel('Game ' + (done + 1)) +
        '<div class="tick"><span>Next result</span><span class="tickbar"><i id="tickBar"></i></span><span id="tickTxt" class="num"></span></div>' +
        (st.dev ? '<div class="ss-tools"><button class="toggle' + (st.demo ? ' on' : '') + '" data-act="demo"><span class="tg-dot"></span>Demo clock ' + (st.demo ? 'on · 8s' : 'off · 30s') + '</button>' +
        '<button class="btn sm devb" data-act="skip">' + ic('skip', 14) + ' Skip game (dev)</button></div>' : '') + '</section>');
    } else if (st.phase === 'playoffs') h += playoffPanel();
    else {
      const lastS = st.history[0], champ = lastS && lastS.result === 'Champion';
      h += '<section class="panel offseason' + (champ ? ' champ' : '') + '"><div class="off-ic">' + ic(champ ? 'trophy' : 'season', 36) + '</div><div class="eyebrow">Offseason</div>' +
        (lastS ? '<h2 class="big-title">' + (champ ? 'Champions' : esc(lastS.result)) + '</h2><p class="sub">Season ' + lastS.season + ' · ' + esc(lastS.divName) + ' · ' + lastS.w + '-' + lastS.l + '-' + lastS.otl + '</p>' : '') +
        (champ && lastS.div > 1 ? '<p class="sub">Promoted to <b>' + esc(d.n) + '</b>. Expect a season of catching up.</p>' : champ ? '<p class="sub">Elite champions. The league will be gunning for you.</p>' : '<p class="sub">Nothing is lost. Roster, pucks, and gear carry over.</p>') +
        '<button class="btn primary big" data-act="nextseason">Start season ' + st.season + '</button></section>';
      if (ST.canPrestige()) h += '<section class="panel prest"><div class="eyebrow">New franchise available</div><h3>Start Franchise ' + ((st.prestige || 0) + 2) + '</h3>' +
        '<p>Start over in the Rec League against a tougher league, with permanent bonuses. You pick who comes with you on the next screen. Not ready? Just start next season; this stays available every offseason.</p>' +
        fpBox() +
        '<div class="fr-deal"><div class="up"><b>You get</b><span>+' + ST.fpPreview() + ' Franchise pucks</span><span>+' + (((st.prestige || 0) + 1) * 10) + '% income for good</span><span>' + ST.keepLimit() + ' Legacy slot' + (ST.keepLimit() > 1 ? 's' : '') + '</span><span>' + Math.min(5, (st.prestige || 0) + 1) + ' 1st-round pick' + (Math.min(5, (st.prestige || 0) + 1) > 1 ? 's' : '') + '</span><span>' + (60 * ((st.prestige || 0) + 1)) + ' shards of each kind</span><span>A Franchise Builder reward</span></div>' +
        '<div class="down"><b>The league gets tougher</b><span>Every rival is stronger than last time</span><span>You will need a more maxed-out team to climb</span></div></div>' +
        '<button class="btn gold" data-act="prestige">' + ic('trophy', 16) + ' Start Franchise ' + ((st.prestige || 0) + 2) + ' →</button></section>';
    }
    if (feed.length) h += sh('Results') + '<div class="feed">' + feed.slice(0, 20).map(f => '<span class="fchip ' + (f.win ? 'w' : 'l') + '"><b>' + (f.win ? 'W' : 'L') + '</b>' + f.gf + '–' + f.ga + (f.ot ? '<i>' + (f.so ? 'SO' : 'OT') + '</i>' : '') + '<em>' + esc(f.oppAbbr) + '</em></span>').join('') + '</div>';

    const table = ST.sorted();
    h += sh('Standings', '<span class="sec-note">Top ' + ST.poTeams() + ' make the playoffs</span>') +
      '<section class="panel flush"><div class="scroll-x"><table class="stand"><thead><tr><th>#</th><th>Team</th><th>W</th><th>L</th><th>OT</th><th>PTS</th><th>DIFF</th></tr></thead><tbody>' +
      table.map((t, i) => (i === ST.poTeams() ? '<tr class="cut"><td colspan="7"><span>Playoff line</span></td></tr>' : '') +
        '<tr class="' + (t.id === 'me' ? 'me' : '') + '"><td>' + (i + 1) + '</td><td><span class="tn">' + badgeFor(t, 20) + '<span>' + esc(t.name) + '</span></span></td>' +
        '<td>' + t.w + '</td><td>' + t.l + '</td><td>' + t.otl + '</td><td><b>' + (t.w * 2 + t.otl) + '</b></td>' +
        '<td class="' + (t.gf - t.ga > 0 ? 'pos' : t.gf - t.ga < 0 ? 'neg' : '') + '">' + (t.gf - t.ga > 0 ? '+' : '') + (t.gf - t.ga) + '</td></tr>').join('') +
      '</tbody></table></div></section>';

    const sk = st.team.roster.filter(p => p.pos !== 'G' && p.season.gp);
    const gs = st.team.roster.filter(p => p.pos === 'G' && p.season.gp && p.season.sa);
    if (sk.length) {
      const cats = [
        ['Goals', p => p.season.g, v => v], ['Assists', p => p.season.a, v => v], ['Points', p => p.season.p, v => v],
        ['Penalty minutes', p => p.season.pim || 0, v => v], ['Plus-minus', p => p.season.pm, v => (v > 0 ? '+' : '') + v]
      ];
      h += sh('Team leaders') + '<section class="panel flush leaders">' + cats.map(([n, f, show]) => {
        const p = sk.slice().sort((a, b) => f(b) - f(a))[0];
        return '<button class="lead" data-p="' + p.id + '"><span class="lead-c">' + n + '</span>' + A.portrait(p, st.team, 30, rcol(p)) +
          '<span class="lead-n"><b>' + esc(last(p)) + '</b><i>' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + '</i></span><span class="lead-p">' + show(f(p)) + '</span></button>';
      }).join('') + (gs.length ? (() => {
        const g = gs.slice().sort((a, b) => (1 - b.season.ga / b.season.sa) - (1 - a.season.ga / a.season.sa))[0];
        return '<button class="lead" data-p="' + g.id + '"><span class="lead-c">Save %</span>' + A.portrait(g, st.team, 30, rcol(g)) +
          '<span class="lead-n"><b>' + esc(last(g)) + '</b><i>' + g.season.gp + ' GP · ' + g.season.w + ' W</i></span><span class="lead-p">' + (1 - g.season.ga / g.season.sa).toFixed(3).slice(1) + '</span></button>';
      })() : '') + '</section>';
    }
    return h;
  }

  function playoffPanel() {
    const st = ST.get(), po = st.playoff, d = ST.div();
    const names = ST.roundNames();
    let h = '<section class="panel po"><div class="eyebrow">Playoffs · best of ' + d.series + '</div>';
    h += '<div class="bracket">' + names.map((n, i) => '<div class="bk' + (i < po.round ? ' won' : i === po.round ? ' now' : '') + '">' + (i < po.round ? ic('check', 14) : '') + n + '</div>').join('') + '</div>';
    const opp = po.opp || { name: '—', abbr: '—' };
    h += '<div class="matchup"><div class="mu-side">' + badgeFor({ id: 'me' }, 44) + '<b>' + esc(st.team.abbr) + '</b><i>' + ST.ord(po.mySeed || 0) + ' seed</i></div>' +
      '<div class="mu-score"><div class="mu-lbl">Series · <em>' + (po.w > po.l ? 'You lead' : po.w < po.l ? 'You trail' : 'Tied') + '</em></div><b>' + po.w + '–' + po.l + '</b><div class="series-dots">' +
      Array.from({ length: d.series }, (_, i) => { const g = po.log[i]; return '<i class="' + (g ? (g.win ? 'w' : 'l') : '') + '"></i>'; }).join('') + '</div></div>' +
      '<div class="mu-side">' + A.teamBadge(opp.name, 44) + '<b>' + esc(opp.abbr) + '</b><i>' + ST.ord(po.oppSeed || 0) + ' seed</i></div></div>' +
      '<div class="mu-name">vs ' + esc(opp.name) + '</div>';
    if (po.results && po.results.length) h += '<div class="mu-other">' + po.results.slice(-3).map(esc).join(' · ') + '</div>';
    const lv = G.CLOCK && G.CLOCK.current();
    if (lv && lv.pre.kind === 'playoff') {
      h += livePanel('Game ' + (lv.pre.game + 1), true) + '<button class="btn sm ghost skipf" data-act="poskip">' + ic('skip', 14) + ' Skip to final</button><div class="muted-c">The starter plays every playoff game.</div>';
    } else {
      h += ('<div class="dropdev"><button class="btn primary big" data-act="playoffgame">Drop the puck · Game ' + (po.log.length + 1) + '</button><button class="btn skipb" data-act="poinstant" aria-label="Skip to the result">' + ic('skip', 16) + ' Skip</button></div>') +
        '<div class="muted-c">Playoff games never play while you are away.</div>';
    }
    return h + '</section>';
  }

  function livePanel(label, playoff) {
    const st = ST.get(), lv = G.CLOCK && G.CLOCK.current();
    return '<div class="live"><div class="lv-top">' +
      '<span class="lv-side">' + badgeFor({ id: 'me' }, 24) + '<b>' + esc(st.team.abbr) + '</b><em id="lvA">0</em></span>' +
      '<span class="lv-clock"><b id="lvPer">—</b><i id="lvTime"></i></span>' +
      '<span class="lv-side r"><em id="lvB">0</em><b>' + (lv ? esc(lv.pre.oppAbbr) : '—') + '</b>' + (lv ? A.teamBadge(lv.pre.oppName, 24) : '') + '</span></div>' +
      '<div class="lv-rink"><canvas id="lvCanvas" class="lv-canvas"></canvas><div id="lvPop" class="lv-pop" aria-live="polite"></div></div>' +
      '<div class="lv-bot"><span>' + esc(label) + (lv ? ' · ' + esc(lv.pre.oppName) : '') + '</span><b id="lvPP" class="lv-pp"></b><span id="lvShots" class="num"></span></div>' +
      '<div class="lv-log" id="lvLog"></div>' +
      (playoff ? '<table class="lv-per"><thead><tr><th></th><th>1st</th><th>2nd</th><th>3rd</th><th>OT</th><th>T</th></tr></thead><tbody id="lvPerT"></tbody></table>' : '') + '</div>';
  }
  let liveRaf = 0, logKey = '', popKey = '', oppSeen = { k: '', n: 0 };
  const POP_WORDS = { hit: ['BIG HIT!', 'BOOM!', 'CRUNCH!', 'WHAM!', 'LIGHTS OUT!'], save: ['BIG SAVE!', 'ROBBED!', 'DENIED!', 'WHAT A SAVE!', 'STONEWALLED!'] };
  function popHTML(h) {
    const p = ST.byId(h.id); if (!p) return '';
    const w = POP_WORDS[h.k], word = h.word || w[Math.floor(h.t * 7) % w.length];
    const sub = h.k === 'save' ? ' · G' : h.k === 'goal' ? (h.tag === 'pp' ? ' · PPG' : h.tag === 'sh' ? ' · SHG' : ' · #' + (p.num || '')) : ' · #' + (p.num || '');
    return '<div class="hlpop pop-' + h.k + '"><span class="pop-face">' + A.portrait(p, team(), 42, rcol(p)) + '</span>' +
      '<span class="pop-burst">' + (h.k === 'goal' ? '<span class="lamp"><span class="glow"></span></span>' : '') + '<b>' + word + '</b><i>' + esc(last(p)) + sub + '</i></span></div>';
  }
  // place the pop-up on the player it is about: face on the spot, burst toward the middle of the rink
  function placePop(el, a, at) {
    const pop = el.firstChild; if (!pop || !a || !at) return;
    const W = el.clientWidth, H = el.clientHeight, pw = pop.offsetWidth, ph = pop.offsetHeight, right = at.x > W / 2;
    pop.classList.toggle('r', right);
    let x = right ? at.x + 24 - pw : at.x - 24, y = at.y - ph / 2;
    x = Math.max(2, Math.min(W - pw - 2, x)); y = Math.max(2, Math.min(H - ph - 2, y));
    pop.style.left = Math.round(x) + 'px'; pop.style.top = Math.round(y) + 'px';
    pop.style.transformOrigin = (right ? 'right' : 'left') + ' center';
  }
  function liveLoop() {
    cancelAnimationFrame(liveRaf); logKey = ''; popKey = ''; oppSeen = { k: '', n: 0 };
    const frame = now => {
      const cv = $('#lvCanvas');
      if (!cv || tab !== 'season') return;
      const lv = G.CLOCK && G.CLOCK.current(), st = ST.get();
      if (!st) return;   // save being switched
      if (lv) {
        const pre = lv.pre, tl = pre.tl, el = Date.now() - lv.start;
        let min, inter = null;
        if (pre.kind === 'playoff') { const c = G.LIVE.playoffClock(el, lv.dur, pre.res.ot); min = c.min; inter = c.inter; }
        else min = Math.min(tl.total, tl.total * el / lv.dur);
        const fin = min >= tl.total - 0.001, sc = G.LIVE.score(tl, min);
        const frac = Math.min(1, min / Math.max(60, tl.total));
        $('#lvA').textContent = sc.a; $('#lvB').textContent = sc.b;
        $('#lvPer').textContent = inter ? 'INT' : G.LIVE.period(min, tl).toUpperCase();
        $('#lvTime').textContent = inter ? 'after ' + ['', '1st', '2nd', '3rd'][inter] : G.LIVE.clock(min, tl);
        $('#lvShots').textContent = 'Shots ' + Math.round(pre.res.a.shots * frac) + '–' + Math.round(pre.res.b.shots * frac);
        const pens = tl.pens || [];
        const past = tl.ev.concat(pens.map(p => Object.assign({ pen: true }, p))).filter(e => e.t <= min).sort((x, y) => x.t - y.t);
        const key = past.length + '|' + pre.idx + pre.game;
        if (key !== logKey) {
          logKey = key;
          $('#lvLog').innerHTML = past.slice().reverse().map(e => '<div class="lg ' + (e.pen ? 'pen' : e.s) + '"><span>' + G.LIVE.stamp(e) + '</span><b>' + (e.s === 'a' ? esc(st.team.abbr) : esc(pre.oppAbbr)) + '</b><i>' +
            (e.pen ? (e.who ? esc(e.who) + ' · ' : '') + '2 min penalty' : esc(G.LIVE.goalLine(e))) + '</i></div>').join('');
        }
        const pt = $('#lvPerT');
        if (pt) {
          const r = G.LIVE.perScores(tl, min);
          const row = (name, i) => '<tr><td>' + esc(name) + '</td>' + r.map((x, p) => '<td>' + (min > p * 20 || x[i] ? x[i] : '·') + '</td>').join('') + '<td><b>' + (i ? sc.b : sc.a) + '</b></td></tr>';
          pt.innerHTML = row(st.team.abbr, 0) + row(pre.oppAbbr, 1);
        }
        // power play: who is short and how long is left
        const pen = !fin && !inter ? pens.find(p => min >= p.t && min < p.end) : null, ppEl = $('#lvPP');
        if (ppEl) { ppEl.textContent = pen ? (pen.s === 'b' ? 'POWER PLAY ' : 'PENALTY KILL ') + G.LIVE.mmss(pen.end - min) : ''; ppEl.className = 'lv-pp' + (pen ? (pen.s === 'b' ? ' pp' : ' pk') : ''); }
        const an = G.LIVE.draw(cv, { anim: now, min, tl, final: fin, inter, pen, c1: st.team.c1, c2: st.team.c2, oppAbbr: pre.oppAbbr });
        // pop-ups: your goals (how it went in), big hits, big saves
        let hl = null;
        if (!fin && !inter) {
          const g = tl.ev.find(e => e.s === 'a' && !e.so && e.scId && min >= e.t && min - e.t < 3);
          hl = g ? { k: 'goal', t: g.t, id: g.scId, word: g.kind, tag: g.tag } : (tl.hl || []).find(x => min >= x.t && min - x.t < 3) || null;
        }
        // the other team scoring gets its own (older, lower) horn; goals already up when you open the game stay quiet
        const oppKey = pre.idx + '|' + pre.game, oppN = !fin ? tl.ev.filter(e => e.s === 'b' && !e.so && e.t <= min).length : -1;
        if (oppN >= 0) { if (oppSeen.k === oppKey && oppN > oppSeen.n) AU('goal'); oppSeen = { k: oppKey, n: oppN }; }
        const pk = hl ? hl.k + hl.t : '';
        if (pk !== popKey) {
          if (hl && hl.k === 'goal' && hl.tag !== 'gg') AU('horn');
          popKey = pk; const el = $('#lvPop');
          if (el) { el.innerHTML = hl ? popHTML(hl) : ''; if (hl && an) placePop(el, an, hl.k === 'goal' ? an.net : hl.k === 'save' ? an.g : an.hit || an.pk); }
        }
      } else G.LIVE.draw(cv, { anim: now, min: 0, final: false, inter: 1, c1: st.team.c1, c2: st.team.c2 });
      liveRaf = requestAnimationFrame(frame);
    };
    liveRaf = requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------ HELP
  // what a player needs to know, in plain words (no sim internals)
  const HELP = [
    ['Getting started', [
      'You own a club in the Rec League, the bottom of 15 divisions. Elite (Division 1) is the top.',
      'Nothing plays until you hit Start season on the Season tab. Then the games sim on their own: one every 20 seconds while the game is open. Playoff games always wait for you.',
      'Your job is to make the team better between games: train players, fit gear, draft, sign, trade, and set your lines.',
      'The tabs: Team (lineup, players, and gear), Train (tap for pucks), Season (games, standings, and playoffs), Office (facilities, coach, trade-ins, and the locker), Store (free agents, draft picks, boosts, and gear), and Trophies (achievements and the Franchise store).']],
    ['The season and playoffs', [
      'A season is 16 games in the Rec League and grows to 64 in Elite. Your record is wins, losses, and overtime losses (W-L-OTL).',
      'The top 8 make the playoffs (the top 16 in Elite). Series are best of 3 in the lowest divisions, best of 5 from Major Junior, and best of 7 from Pro up.',
      'Each playoff round you win lets you pick a reward. Win the title and you move up a division with a champion pack. Every season, win or lose, ends with shards and late-round picks.']],
    ['Pucks and tapping', [
      'Pucks are the main currency. You earn them by tapping the puck on the Train tab, passively while the game is open (a better team earns more), and while you are away.',
      'Tap fast to build a combo that multiplies every tap, up to 5×. Stop for about a second and it runs down, even on another tab. It only pauses while a pop-up covers the puck.',
      'A golden puck shows up now and then: tap it for 25 taps’ worth. The Shooting Drill is a 30-second round of lit targets: each hit pays 3× a tap, plus an accuracy bonus.',
      'Daily goals: 200, 800, and 2,000 taps pay shards, and the last one adds a 5th-round pick. After that, every 500 taps drops a bonus.',
      'Weekly goals: 4,000 taps pay shards, 9,000 pay gear and a 3rd-round pick, and 15,000 pay a Legend token and a 2nd-round pick.',
      'Tap milestones pay a Legend token too: 25,000, 75,000, 150,000, 300,000, and 500,000 taps in total, then every 250,000.']],
    ['Training players', [
      'Tap a player to open the player card, then spend pucks on attributes. Each attribute stops at its cap.',
      'Caps come from rarity and player type. Strengths top out at 30 for Common, 45 for Uncommon, 60 for Rare, 78 for Epic, and 99 for Legendary. A Sniper’s shooting reaches the cap, while grit stays lower.',
      'Your captain (C) gets +2 to every attribute, and the two alternates (A) get +1. Give the letters to anyone from the player card.',
      'Auto-train on the Team tab spreads your pucks across the lineup. “Spend all pucks” on a player card puts them into one player.',
      'Markers on a tile: a green arrow means you can afford training, a blue skate means better gear is in the locker, and a gold star means you can afford a promotion.',
      'Tap the pencil next to a player’s name to change the name, number, look, or whether the player is a man or a woman.']],
    ['Rarity and promotions', [
      'Promoting moves a player up a rarity and raises their caps. Their stats stay where they are. It costs shards of their kind: forward, defense, or goalie (goalies cost 1.5×).',
      'Up to Juniors A you can promote to Rare. From Major Junior up you can promote to Epic.',
      'Epic is as far as promotion goes. A Legend token makes an Epic player Legendary. Otherwise, Legendaries come from the draft, free agency, title packs, and the three-for-one trade.',
      'A fully trained Legendary reads 99 Overall. Gear, trophies, and Legacy bonuses can push a player past 99, which makes a Hall of Famer.']],
    ['Shards', [
      'Shards (F, D, and G) pay for promotions and tendency rerolls.',
      'You get them from tap goals, daily rewards, season awards, trade-ins, and the shard exchange in the Office (for tape or pucks).',
      'In the Office you can swap any kind for any other at 20 for 15. Spare shards can also become a 3rd-round pick.']],
    ['Gear', [
      'Skaters wear a helmet, gloves, a stick, and skates. Goalies wear a glove, a blocker, a stick, and pads. Gear adds attributes on top of the caps.',
      'The skate button on the Team tab (Auto-equip) gives the best gear to your best players. Tick “Re-fit all gear” to deal everything out again.',
      'Spare gear can be salvaged for tape or fused: any 5 of a rarity become 1 of the next, or 3 of the same slot (plus tape) keep that slot. Clean up locker (Office) keeps the two best of every slot and salvages the rest.',
      'Hall of Fame gear comes from franchise achievements and survives every new franchise.']],
    ['Lines and chemistry', [
      'You dress 4 forward lines, 3 defense pairs, and 2 goalies. Better lines play more, and the starting goalie plays most nights (the backup about 30%).',
      'Tap Edit lines on the Team tab, tap a player, then tap a highlighted spot. While you edit, each spot shows how that swap would change chemistry.',
      'Most chemistry comes from games played together, and it keeps growing while a unit stays together. By 1,000 games it fully erases any bad fit.',
      'Fit adds a little right away. A line with mixed roles, a pair of an offensive and a defensive defenseman (or two two-way D), and a shared country all help. Two of one type hurts. A Born Leader in the lineup cancels bad fits.',
      'Chemistry carries over to a new franchise.']],
    ['Player types, tendencies, and traits', [
      'Every player has a type (Sniper, Playmaker, Two-Way Forward, and so on) that shapes their caps and their role in games.',
      'Each player has three tendencies, good (green) or bad (red), such as Shoots first or Hothead. Legendary and Hall of Fame players can reroll a tendency for shards.',
      'Traits are superstar powers from franchise achievements. Legendary players wear one, and Hall of Famers two. They carry over to every new franchise.']],
    ['Draft picks and scouting', [
      'Picks wait in the Store. Each one opens a board of prospects, and you choose one. Earlier rounds are better. You start with two prospects to choose from, and a better Scouting Dept adds more, up to six.',
      'Rounds 5 to 7 sometimes turn up a late-round steal who rates like a 2nd-rounder.',
      'You always see position and country. The Scouting Dept (Office) reveals more: type, then rarity, then an Overall range that narrows as your scouts improve, until you see the exact Overall.',
      'Auto-draft lets your scouts choose for you. The Store also sells extra picks for pucks, a little pricier with each one you buy in a season.']],
    ['Free agents', [
      'Three at a time in the Store, each scouted for a need: your thinnest position, a line or pair that needs mixing up, or your country core. The reason disappears once your lines no longer need it.',
      'They are rated against your team, so a good one can step right into the lineup.',
      'A new set arrives every 4 hours and after every title. You can also watch an ad every 30 minutes or use a rescout token.']],
    ['Trade-ins', [
      'On the Office tab, trade any bench players for draft picks, a gear pack, shards, or pucks. Rarer and better players fetch more.',
      'Lock a player on their card to keep them off the trade desk. Three Legendaries can be traded for a Legendary of the country and position you choose.']],
    ['Facilities, coach, and boosts', [
      'Facilities (Office) are permanent upgrades for this franchise: cheaper training, more income, better scouting, and better gear drops. Each division raises how high they go.',
      'Your coach sets the team’s style and has staff to upgrade: more away time and banked games, more puck income, and faster chemistry.',
      'Boosts last a few minutes: Hot Sticks, Lockdown, Fresh Legs, Brick Wall, and Puck Rush (double income). Each one is free every 30 minutes in the Store.']],
    ['Daily rewards and film sessions', [
      'A daily reward is ready every day, starting on day 1. Claim it every day for a 7-day streak that ends with a jackpot. Miss a day and the streak starts over.',
      'In the Store, a film session pays 10 minutes of passive income for watching a short ad, up to 5 times a day.']],
    ['Away from the game', [
      'While you are away, regular-season games keep playing (up to 10 a day, or 40 with a fully upgraded Bench boss) and you earn 30% of your passive income (up to 4 hours a day, or 8 with the Bench boss).',
      'Away for most of a day? You get a welcome-back bonus: an hour of income and a Puck Rush, plus a pick after three days.',
      'Playoff games never play without you. In the phone app you can get a notification when they are waiting.']],
    ['Achievements and Legend tokens', [
      'Achievements (Trophies tab) count what you do in this franchise and pay a reward pick when claimed.',
      'Franchise achievements never reset. Each one pays Hall of Fame gear or a trait.',
      'Season awards give the winner a small permanent stat bonus.',
      'Legend tokens are scarce on purpose but always earnable: your first title in each of the top five divisions (Pro to Elite), the last weekly goal, and tap milestones. Most Legendaries come from the draft, title rewards, and trades. Buying tokens is only a shortcut.']],
    ['New franchise and Legacy', [
      'Once you have won the Elite title, or played ' + 3 + ' seasons in Elite, you can start a new franchise at the end of any season: back to the Rec League against a tougher league, with more income, a head start, and some players carried over as Legacy players.',
      'Everyone else retires to Franchise history (History on the Team tab), where you can bring one back for a Legend token.',
      'Starting a new franchise pays Franchise pucks for how the last one went: titles, Elite titles (each repeat pays more), and franchise achievements. Spend them in the Franchise store on the Trophies tab on permanent upgrades and Mythical picks.']],
    ['Mythicals', [
      'One-of-a-kind players (Sasquatch, Santa, Grandma Rose, Krampus, and more). A Mythical pick in the Franchise store brings one you don’t have yet, at random. Each pick costs more than the last.',
      'Mythicals arrive a little above your lineup with every cap at the top, so they never need promotions. Each has three signature tendencies that can’t be rerolled.',
      'They play any position, goal included. They have no player type, never hurt a line’s chemistry, and count as every country. A goalie’s skills and a skater’s skills are trained separately, so train them for the spot you use them in.',
      'One Mythical can’t be picked: Goldenboy joins your team at 1,000,000 taps in total. Every one of his attributes is 99.',
      'They never retire, can’t be traded, and come with you to every new franchise. The Collection shows the ones you’re still missing as silhouettes.']],
    ['Save files', [
      'You have three save slots: open Settings, then Save files. Saves live on this device.']]
  ];
  function helpSheet() {
    let h = sheetHead('How to play', 'Everything you need to know, a topic at a time.', 'data-act="close"');
    h += '<div class="help">' + HELP.map(([t, ps], i) => '<details' + (i === 0 ? ' open' : '') + '><summary>' + t + '</summary>' + ps.map(x => '<p>' + x + '</p>').join('') + '</details>').join('') + '</div>';
    openModal(h);
  }

  // ------------------------------------------------------------ OFFICE
  function renderOffice() {
    const st = ST.get(), bench = ST.bench();
    let h = '<div class="note top">The front office: build up the club, and turn spare players and gear into something useful.</div>';
    const fmax = ST.facMax();
    h += sh(ic('office', 18) + ' Facilities', '<span class="sec-note">Max level ' + fmax + ' in Division ' + st.div + '</span>');
    h += '<section class="panel flush facs">' + D.FACILITIES.map(f => {
      const lv = ST.facLvl(f.k), cost = ST.facCost(f.k), top = lv >= fmax;
      return '<div class="fac"><span class="fac-ic">' + ic(f.ic, 20) + '</span><span class="fac-t"><b>' + f.n + ' <em>Lv ' + lv + '</em></b>' +
        '<i>' + f.d.replace('{v}', ST.facVal(f.k)) + (top ? '' : ' · next ' + (f.k === 'scout' ? '+' + f.per * (lv + 1) : f.per * (lv + 1) + '%')) + '</i>' +
        '<span class="fac-bar">' + Array.from({ length: fmax }, (_, i) => '<i class="' + (i < lv ? 'on' : '') + '"></i>').join('') + '</span></span>' +
        '<button class="buy" data-fac="' + f.k + '"' + (top || st.pucks < cost ? ' disabled' : '') + '>' + (top ? 'Max' : fmt(cost)) + '</button></div>';
    }).join('') + '</section><div class="note">Each promotion raises the facility cap by 2. Costs climb steeply, so pick what matters to you.</div>';
    const tradeN = bench.filter(ST.tradeable).length;
    h += sh(ic('swap', 18) + ' Trade desk', '<span class="sec-note">' + tradeN + ' tradeable on the bench</span>');
    h += '<section class="panel tradein"><div><b>Trade in players</b><i>Pick any bench players, then choose picks, gear, shards, or pucks. Better and rarer players are worth more.</i></div>' +
      '<button class="btn primary sm" data-act="tradein"' + (tradeN ? '' : ' disabled') + '>Choose players</button></section>';
    const li = ST.TRADES.findIndex(t => t.legend), lAll = bench.filter(p => p.rarity === 'legendary'), lHave = lAll.filter(ST.tradeable).length;
    h += '<section class="panel tradein"><div><b>Three for one Legendary</b><i>Trade 3 Legendary bench players for a new Legendary of the country and position you choose. You have ' + lHave + ' tradeable' + (lAll.length > lHave ? ' (' + (lAll.length - lHave) + ' locked)' : '') + '.</i></div>' +
      '<button class="btn sm" data-trade="' + li + '"' + (lHave >= 3 ? '' : ' disabled') + '>Choose 3</button></section><div class="note">Only bench players can be traded; lock a player on their card to keep them off the desk. Gear and traits go back to your locker.</div>';

    h += sh(A.gearIcon('stick', 'currentColor', 18) + ' Spare gear: salvage and fuse', '<span class="sec-note">' + st.gear.length + ' spare pieces</span>');
    h += '<section class="panel tradein"><div><b>Clean up locker</b><i>Keeps the two best spares for every slot (and all Hall of Fame gear) and salvages the rest for tape. One tap instead of sorting by hand.</i></div>' +
      '<button class="btn sm primary" data-act="cleanlocker"' + (st.gear.length > 2 ? '' : ' disabled') + '>Clean up</button></section>';
    const as = st.autoScrap == null ? -1 : st.autoScrap;
    h += '<section class="panel autoscrap"><div class="as-h"><b>Auto-scrap new drops</b><i>' + (st.scrapped ? st.scrapped + ' scrapped so far' : 'Turned into tape the moment they drop') + '</i></div>' +
      '<div class="chips">' + [[-1, 'Off'], [0, 'Common'], [1, 'Uncommon & below'], [2, 'Rare & below']].map(([v, n]) =>
        '<button class="chip' + (as === v ? ' on' : '') + '" data-ascrap="' + v + '">' + n + '</button>').join('') + '</div>' +
      '<label class="chk"><input type="checkbox" id="autoUp"' + (st.autoUp ? ' checked' : '') + '><span>' + ic('check', 12) + '</span>Auto-fuse: every 5 spares of a rarity fuse into 1 of the next</label></section>';
    h += '<section class="panel flush bulk">' + D.RARITY.map((r, i) => {
      const list = st.gear.filter(g => g.rarity === r.k && !g.hof);   // Hall of Fame gear is never salvaged or fused
      if (!list.length) return '';
      const tape = list.reduce((s, g) => s + ST.salvageValue(g), 0);
      return '<div class="bk-row"><span class="dot" style="background:' + r.color + '"></span><span class="bk-t"><b>' + list.length + ' ' + r.n.toLowerCase() + '</b><i>' + tape + ' tape if salvaged</i></span>' +
        '<button class="buy" data-salvall="' + r.k + '">Salvage all</button>' +
        (i < 4 ? '<button class="buy" data-tradeup="' + r.k + '"' + (list.length >= 5 ? '' : ' disabled') + '>5 → 1 ' + D.RARITY[i + 1].n.toLowerCase() + '</button>' : '') + '</div>';
    }).join('') + (st.gear.length ? '' : '<div class="empty">' + ic('gear', 22) + '<span>No spare gear in the locker.</span></div>') + '</section>' +
      '<div class="note">Salvage turns spares into tape. <b>Fuse 5</b> is free: your five weakest spares of a rarity, any slots, become one piece of the next rarity in the slot your team needs most. <b>Matched fusing</b> below costs tape but keeps the slot you choose.</div>';

    const fg = ST.fuseGroups();
    h += sh(ic('fuse', 18) + ' Matched fusing', '<span class="sec-note">' + ic('tape', 12) + ' ' + fmt(st.tape) + ' tape</span>');
    h += '<section class="panel">' + (fg.length ? fg.map(f => {
      const r = D.RARITY[D.RIDX[f.rarity]], nx = D.RARITY[D.RIDX[f.rarity] + 1], slot = D.GEAR_SLOTS[f.kind].find(s => s.k === f.slot);
      return '<div class="fuse-row"><span class="fuse-in">' + [0, 1, 2].map(() => A.gearIcon(f.slot, r.color, 22)).join('') + '</span>' + ic('chev', 16, 'dimc') +
        '<span class="fuse-out" style="--rc:' + nx.color + '">' + A.gearIcon(f.slot, nx.color, 30) + '</span>' +
        '<span class="fuse-t"><b>' + nx.n + ' ' + slot.n + '</b><i>same slot, fresh roll · you hold ' + f.count + '</i></span>' +
        '<button class="buy" data-fuse="' + f.key + '"' + (st.tape < f.cost ? ' disabled' : '') + '>' + ic('tape', 12) + ' ' + f.cost + '</button></div>';
    }).join('') : '<div class="empty">' + ic('fuse', 26) + '<span>Nothing to match yet. Three spare pieces of the same rarity and slot fuse into one of the next rarity in that same slot, for tape. (Fuse 5 above works on any mix of slots.) To turn bench players into something, use the Trade desk above.</span></div>') + '</section>';

    h += sh(ic('shard', 18) + ' Shard exchange', '<span class="sec-note">Tape, pucks, or other shards</span>');
    // grouped by the shard you GET: every way to earn D shards sits together under D shards
    const sc = ST.shardPrice();
    h += '<div class="xgroups">' + ['F', 'D', 'G'].map(k => {
      const SW = ST.SHARD_SWAP;
      const swaps = ['F', 'D', 'G'].filter(a => a !== k).map(a => '<button class="xopt" data-swap="' + a + k + '"' + (st.shards[a] < SW.give ? ' disabled' : '') + '><span>' + shardIc(a, 14) + SW.give + '</span><b>+' + SW.get + '</b></button>').join('');
      return '<div class="xgroup" style="--pc:' + POOLC[k] + '"><div class="xg-h">' + shardIc(k, 18) + '<b>' + POOLN[k] + ' shards</b><i>you have ' + fmt(st.shards[k]) + '</i></div><div class="xg-opts">' +
        '<button class="xopt" data-tape="' + k + '"' + (st.tape < 40 ? ' disabled' : '') + '><span>' + ic('tape', 14) + '40</span><b>+5</b></button>' +
        '<button class="xopt" data-buyshard="' + k + '"' + (st.pucks < sc ? ' disabled' : '') + '><span>' + ic('puck', 14) + fmt(sc) + '</span><b>+5</b></button>' + swaps +
        '<button class="xopt topick" data-s2p="' + k + '"' + (st.shards[k] < ST.shardPickCost() ? ' disabled' : '') + '><span>' + shardIc(k, 14) + ST.shardPickCost() + '</span><b>3rd-rd pick</b></button></div></div>';
    }).join('') + '</div>' +
      '<div class="note">Buying shards with pucks gets 5% pricier with each purchase; the price resets every season. Got more shards than you can use? ' + ST.shardPickCost() + ' of one kind become a 3rd-round pick (more in higher divisions).</div>';
    return h;
  }

  // ------------------------------------------------------------ STORE
  function renderStore() {
    const st = ST.get();
    st.picksSeen = ST.pickCount();   // seen: clears the Store dot until a new pick arrives
    refreshShop();
    ST.refreshAgents();
    const left = Math.max(0, 4 * 3600e3 - (Date.now() - st.shopAt));
    const restock = '<span class="sec-note">Restocks in ' + Math.floor(left / 3600e3) + 'h ' + Math.floor(left % 3600e3 / 60e3) + 'm</span>';
    let h = sh(ic('team', 18) + ' Free agents', restock);
    h += '<div class="fa">' + st.fa.map((a, i) => {
      const p = a.p, rc = A.rarityColor(p.rarity), nat = natOf(p), why = a.sold ? null : ST.faWhy(a);
      return '<div class="fa-card"><span class="pt-face">' + A.portrait(p, { c1: '#3c4a5e', c2: '#d6dde6', c3: '#111' }, 48, rc) + ovr(p) + '</span>' +
        '<div class="fa-t"><span class="rpill" style="--rc:' + rc + '">' + D.RARITY[D.RIDX[p.rarity]].n + '</span><b>' + esc(p.name) + '</b>' +
        '<i>' + p.pos + ' · ' + esc(M.typeOf(p).n) + ' · ' + flag(p.nat, 14) + ' ' + nat.n + '</i>' + (why ? '<em class="fa-why">' + ic('check', 11) + esc(why) + '</em>' : '') + '</div>' +
        (a.sold ? '<span class="gc-sold">Signed</span>' : '<button class="buy" data-fa="' + i + '"' + (st.pucks < a.cost ? ' disabled' : '') + '>' + ic('puck', 12) + fmt(a.cost) + '</button>') + '</div>';
    }).join('') + '</div>';
    // rescout: a free refresh (watch an ad) every 30 minutes, or spend a rescout token any time
    const rl = ST.faRescoutLeft(), tk = st.faTokens || 0;
    h += '<div class="fa-rs"><span>' + ic('swap', 14) + ' New free agents: ' + (rl ? 'ad rescout in ' + Math.ceil(rl / 60e3) + ' min' : 'ad rescout ready') + (tk ? ' · ' + tk + ' token' + (tk > 1 ? 's' : '') : '') + '</span>' +
      '<button class="btn sm" data-farescout="ad"' + (rl ? ' disabled' : '') + '>Watch ad</button>' + (tk ? '<button class="btn sm primary" data-farescout="token">Use token</button>' : '') + '</div>';

    // film session: a short ad for 10 minutes of passive income, five a day
    const fl = ST.filmLeft();
    h += sh(ic('film', 18) + ' Film session', '<span class="sec-note">' + fl + ' of ' + ST.FILM_DAY + ' left today</span>') +
      '<section class="panel tradein film"><div><b>Watch the tape: +' + fmt(ST.filmReward()) + ' pucks</b><i>A short ad pays 10 minutes of passive income.</i></div>' +
      '<button class="btn sm' + (fl ? ' primary' : '') + '" data-act="film"' + (fl ? '' : ' disabled') + '>' + (fl ? ic('film', 14) + ' Watch' : 'Tomorrow') + '</button></section>';
    const cap = ST.maxRarity();
    h += sh(ic('token', 18) + ' Draft picks', ST.pickCount() > 1 ? '<button class="btn sm primary" data-act="draftall">' + ic('token', 14) + ' Auto-draft ' + ST.pickCount() + '</button>' : '<span class="sec-note">1st-round Legendary chance: ' + ST.pickOdds(1)[4] + '%</span>');
    if (st.board) h += '<section class="panel tradein"><div><b>Your ' + ST.ord(st.board.round) + '-round board is open</b><i>' + st.board.list.length + ' prospects are waiting. Pick one before drafting again.</i></div><button class="btn primary sm" data-act="board">Open board</button></section>';
    h += '<section class="panel flush draft">' + [1, 2, 3, 4, 5, 6, 7].map(r => {
      const n = (st.picks && st.picks[r]) || 0, odds = ST.pickOdds(r);
      return '<div class="dp' + (n ? '' : ' none') + '"><span class="dp-r"><b>' + r + '</b><i>' + ST.ord(r).replace(/\d+/, '') + '</i></span>' +
        '<span class="dp-m"><span class="odds">' + odds.map((o, i) => o ? '<i style="width:' + o + '%;background:' + D.RARITY[i].color + '"></i>' : '').join('') + '</span>' +
        '<span class="odds-l">' + odds.map((o, i) => o ? '<em style="color:' + D.RARITY[i].color + '">' + D.RARITY[i].n + ' ' + o + '%</em>' : '').join('') + '</span></span>' +
        '<span class="dp-a"><span class="dp-n">×' + n + '</span><button class="buy' + (n ? ' primary' : '') + '" data-draft="' + r + '"' + (n ? '' : ' disabled') + '>Draft</button></span></div>';
    }).join('') + '</section>' +
      '<div class="sec-h in"><h2>Buy extra picks</h2><span class="sec-note">Prices rise 25% with each buy, reset every season</span></div><section class="panel flush draft">' + [1, 2, 3].map(r => {
        const c = ST.pickBuyCost(r);
        return '<div class="dp"><span class="dp-r"><b>' + r + '</b><i>' + ST.ord(r).replace(/\d+/, '') + '</i></span><span class="dp-m"><span class="odds-l">A ' + ST.ord(r) + '-round pick for pucks</span></span>' +
          '<span class="dp-a"><button class="buy" data-buypick="' + r + '"' + (st.pucks < c ? ' disabled' : '') + '>' + ic('puck', 12) + fmt(c) + '</button></span></div>';
      }).join('') + '</section><div class="note">Early rounds can step straight into your lineup, and late rounds are depth, with the odd steal. Scouts lean toward your weakest position. Rarity odds improve as you climb, and a 1st-round pick always has a Legendary chance (1% in Division 15, up to 20% in Division 1).</div>';

    h += sh(ic('bolt', 18) + ' Boosts', '<span class="sec-note">Free every 30 minutes, plus any you win</span>');
    h += '<section class="panel flush boosts">' + D.BOOSTS.map(b => {
      const own = st.boosts[b.k] || 0, act = ST.activeBoosts().find(x => x.k === b.k);
      return '<div class="bo"><span class="bo-ic">' + ic(b.income ? 'puck' : 'bolt', 20) + '</span><span class="bo-t"><b>' + b.n + '</b><i>' + b.d + ' · ' + b.mins + ' min</i>' +
        (act ? '<i class="on">Active · ' + Math.ceil((act.until - Date.now()) / 60e3) + ' min left</i>' : '') + '</span>' +
        (ST.freeBoostLeft(b.k) ? '<button class="buy" disabled>Free in ' + Math.ceil(ST.freeBoostLeft(b.k) / 60e3) + 'm</button>' : '<button class="buy primary" data-freeboost="' + b.k + '">Free</button>') +
        (own ? '<button class="buy" data-boost="' + b.k + '">Use (' + own + ')</button>' : '') + '</div>';
    }).join('') + '</section>';

    h += sh(ic('store', 18) + ' Gear market', restock);
    h += '<section class="panel flush gm">' + st.shop.map((it, i) => {
      const g = it.g, r = D.RARITY[D.RIDX[g.rarity]], slot = D.GEAR_SLOTS[g.kind].find(s => s.k === g.slot);
      return '<div class="gm-row"><span class="gm-ic" style="--rc:' + r.color + '">' + A.gearIcon(g.slot, r.color, 24) + '</span>' +
        '<span class="gm-t"><b>' + r.n + ' ' + slot.n + (g.kind === 'goalie' ? ' (G)' : '') + '</b><i>+' + g.p + ' ' + D.ATTR_LABEL[slot.p] + (g.s ? ' · +' + g.s + ' ' + D.ATTR_LABEL[slot.s] : '') + '</i></span>' +
        (it.sold ? '<span class="muted">Sold</span>' : '<button class="buy" data-shop="' + i + '"' + (st.pucks < it.cost ? ' disabled' : '') + '>' + ic('puck', 12) + fmt(it.cost) + '</button>') + '</div>';
    }).join('') + '</section>';

    if (st.dev) h += sh(ic('wrench', 18) + ' Developer') + '<section class="panel dev"><p>Testing tools. Not part of the real game.</p>' +
      '<button class="btn" data-act="devgrant">' + ic('plus', 15) + ' Add currencies</button></section>';
    // Legend tokens: a small row near the bottom (How to play explains why they are scarce)
    const nt = ST.nextTapToken();
    h += sh(ic('star', 18) + ' Legend tokens', '<span class="sec-note">You have ' + (st.legendTokens || 0) + '</span>') +
      '<section class="panel tradein"><div><b>Next free token at ' + fmt(nt) + ' taps</b><i>' + fmt(nt - (st.tapsAll || 0)) + ' to go. The last weekly goal and your first title in each of the top five divisions pay one too.</i></div>' +
      '<button class="btn sm gold" data-tokbuy="1">Buy 5 · ' + esc(IAP ? IAP.price('tokens5') : '$0.99') + '</button></section>';
    h += sh(ic('heart', 18) + ' Support the game') + '<section class="panel support"><p>Everything that helps your team can be earned by playing. Buying only gets it sooner, and this badge is just for show.</p>' +
      (st.doubler ? '<div class="note">' + ic('check', 14) + ' You own the old Puck doubler, and it stays active.</div>' : '') +
      '<button class="btn" data-act="supporter"' + (st.supporter ? ' disabled' : '') + '>' + (st.supporter ? ic('check', 16) + ' Supporter badge on your club' : ic('star', 16) + ' Supporter badge · cosmetic gold star by your club name') + '</button>' +
      (IAP && IAP.available() ? '<button class="btn sm" data-act="restore" style="margin-top:8px">' + ic('swap', 14) + ' Restore purchases</button>' : '') + '</section>';
    return h;
  }
  function refreshShop() {
    const st = ST.get(), now = Date.now();
    if (!st.shop || st.shop.length !== 3 || now - st.shopAt > 4 * 3600 * 1000) {
      const i = ST.tierIdx();
      ST.refreshAgents(true);
      st.shop = [];
      for (let n = 0; n < 3; n++) {
        const w = [[60, 40, 0, 0, 0], [40, 46, 14, 0, 0], [24, 44, 28, 4, 0], [12, 38, 40, 10, 0], [6, 28, 44, 20, 2], [3, 18, 42, 32, 5], [1, 10, 34, 44, 11], [1, 5, 24, 48, 22]][i];
        const rk = D.RARITY[M.weightedIndex(w)].k;
        const g = M.makeGear(rk, M.rand() < 0.1 ? 'goalie' : 'skater');
        st.shop.push({ g, cost: Math.round((180 + g.p * 55) * Math.pow(1.5, D.RIDX[rk]) * ST.payout()), sold: false });
      }
      st.shopAt = now;
    }
  }

  // ------------------------------------------------------------ TROPHIES
  // Franchise store: permanent upgrades and Mythical picks, paid in Franchise pucks earned when a franchise ends
  function franchiseStoreHTML(st) {
    const fp = ST.legacyPucks();
    let h = sh(ic('star', 18) + ' Franchise store', '<span class="sec-note">' + fp + ' Franchise pucks</span>');
    const left = ST.mythLeft().length, mc = ST.mythCost(), owned = Object.keys(st.myths || {}).length;
    const gb = (st.myths || {}).goldenboy ? 'Goldenboy is yours.' : 'Goldenboy joins at 1,000,000 taps (' + fmt(Math.max(0, D.MYTH_TAPS - (st.tapsAll || 0))) + ' to go).';
    h += '<section class="panel tradein myth-pick"><div><b>Mythical draft pick</b><i>' + (left ? 'One random Mythical you don’t have yet joins your bench. They never retire and carry over to every franchise.' : 'You have every Mythical you can pick!') + ' (' + owned + ' / ' + D.MYTHICALS.length + ' collected) ' + gb + '</i></div>' +
      '<span class="myth-b">' + (left ? '<button class="btn sm gold" data-mythpick="1"' + (fp < mc ? ' disabled' : '') + '>' + mc + ' FP</button>' : '') + '<button class="btn sm" data-act="myths">Collection</button></span></section>';
    h += '<section class="panel flush facs">' + ST.LEGACY_UP.map(u => { const lv = ST.legacyLvl(u.k), c = ST.legacyCost(u.k), top = lv >= u.max;
      return '<div class="fac"><span class="fac-ic">' + ic('star', 20) + '</span><span class="fac-t"><b>' + u.n + ' <em>Lv ' + lv + ' / ' + u.max + '</em></b><i>' + u.d + '</i>' +
        '<span class="fac-bar">' + Array.from({ length: u.max }, (_, i) => '<i class="' + (i < lv ? 'on' : '') + '"></i>').join('') + '</span></span>' +
        '<button class="buy" data-legacy="' + u.k + '"' + (top || fp < c ? ' disabled' : '') + '>' + (top ? 'Max' : c + ' FP') + '</button></div>'; }).join('') + '</section>' +
      '<div class="note">Franchise pucks are paid when you start a new franchise: more for titles, and much more for every extra Elite title you win before moving on. Upgrades and Mythicals are permanent.</div>';
    return h;
  }
  // live check for the two "win a title with..." franchise achievements: green when your team qualifies right now
  function fachLive(k) {
    const st = ST.get();
    if (k === 'world') {
      const n = new Set(st.team.roster.map(p => p.nat)).size, ok = n >= 20;
      return '<span class="fa-live' + (ok ? ' ok' : '') + '">' + ic(ok ? 'check' : 'team', 12) + '<span>Countries on your roster: <b>' + n + ' / 20</b>' + (ok ? ' · win the title to claim' : '') + '</span></span>';
    }
    if (k === 'home') {
      const dressed = ST.lineupIds().map(id => st.team.roster.find(p => p.id === id)).filter(Boolean), real = dressed.filter(p => !p.myth);
      const n = Math.max(1, new Set(real.map(p => p.nat)).size), ok = n === 1;
      return '<span class="fa-live' + (ok ? ' ok' : '') + '">' + ic(ok ? 'check' : 'team', 12) + '<span>Countries in your lineup: <b>' + n + ' / 1</b>' + (ok ? ' · win the title to claim' : ' (Mythicals count as any country)') + '</span></span>';
    }
    return '';
  }
  // the Mythical collection: owned ones in full, missing ones as a dark silhouette
  // TEMP (dev): every Mythical is revealed and tappable in the Collection, owned or not.
  // REVERT BEFORE THE FINAL APP BUILD: set MYTH_REVEAL to false (missing ones go back to "???" silhouettes).
  const MYTH_REVEAL = true;
  function mythSheet() {
    const st = ST.get(), own = st.myths || {};
    let h = sheetHead('Mythicals', Object.keys(own).length + ' of ' + D.MYTHICALS.length + ' collected', 'data-act="close"');
    h += '<div class="myth-grid">' + D.MYTHICALS.map(m => {
      const got = own[m.k], show = got || MYTH_REVEAL, fake = { id: 'myth-' + m.k, myth: m.k, pos: m.pos, nat: m.nat, look: {}, type: 'myth' };
      return '<' + (show ? 'button data-mythview="' + m.k + '"' : 'div') + ' class="myth' + (show ? ' got' : '') + (got ? '' : ' missing') + '"><span class="myth-face">' + A.portrait(fake, st.team, 72, show ? D.MYTH_COLOR : '#222') + '</span>' +
        '<b>' + (show ? esc(m.n) : '???') + '</b><i>' + (show ? 'Any position · ' + landFlag(m.nat, 12) + ' ' + esc(m.from) : 'Not found yet') + '</i>' + (show ? '<em>' + esc(m.d) + '</em>' : '') +
        (show && !got ? '<i class="myth-nf">' + (m.unlock ? 'Unlocks at 1,000,000 taps' : 'Not collected yet') + '</i>' : '') + '</' + (show ? 'button' : 'div') + '>';
    }).join('') + '</div>';
    openModal(h);
  }
  // a Mythical's profile: the real player card if you own it, otherwise a preview of who they are
  function mythView(k) {
    const st = ST.get(), m = D.MYTHICALS.find(x => x.k === k); if (!m) return;
    const own = st.team.roster.find(p => p.myth === k); if (own) { playerSheet(own.id); return; }
    const fake = { id: 'myth-' + k, myth: k, pos: m.pos, nat: m.nat, look: {}, type: 'myth' };
    let h = '<div class="phero" style="--rc:' + D.MYTH_COLOR + '"><button class="xbtn phero-x" data-act="myths" aria-label="Back">' + ic('close', 16) + '</button>' +
      '<div class="phero-face">' + A.portrait(fake, st.team, 104, D.MYTH_COLOR) + '</div>' +
      '<div class="phero-main"><span class="rpill" style="--rc:' + D.MYTH_COLOR + '">Mythical</span> <span class="tpill">Any position</span>' +
      '<h2 class="phero-last">' + esc(m.n) + '</h2><div class="phero-meta">' + landFlag(m.nat, 16) + ' ' + esc(m.from) + '</div><div class="phero-body">' + M.heightText(m.ht) + ' · ' + m.wt + ' lb</div></div></div>';
    h += '<div class="tbonus myth-note">' + ic('star', 16) + '<span>' + esc(m.d) + '</span></div>';
    h += '<div class="tends">' + m.tend.map(t => D.TENDENCIES[t]).filter(Boolean).map(t => '<span class="tend up"><b>+</b>' + esc(t.n) + '<i>' + esc(t.d) + '</i></span>').join('') + '</div>' +
      '<div class="tend-lock myth-sig">' + ic('star', 12) + ' Signature tendencies: one of a kind, and they never change.</div>';
    h += '<div class="note">' + (m.unlock ? 'Not unlocked yet: he joins your team at 1,000,000 taps in total (' + fmt(Math.max(0, D.MYTH_TAPS - (st.tapsAll || 0))) + ' to go).' : 'Not collected yet. Mythical picks are in the Franchise store on the Trophies tab.') + '</div><button class="btn" data-act="myths" style="margin-top:10px">Back to the collection</button>';
    openModal(h);
  }
  function renderTrophies() {
    const st = ST.get();
    let h = '';
    const dd = ST.dailyState();
    h += '<button class="dailyrow' + (dd.ready ? ' ready' : '') + '" data-act="daily">' + ic('season', 22) + '<span><b>Daily rewards</b><i>' +
      (dd.ready ? 'Day ' + dd.day + ' is ready to claim' : 'Day ' + dd.claimed + ' of 7 claimed · next one tomorrow') + '</i></span>' + ic('chev', 16, 'dimc') + '</button>';
    const ready = st.achClaim || [];
    h += sh(ic('medal', 18) + ' Ready to claim', '<span class="sec-note">' + ready.length + ' waiting</span>');
    h += ready.length ? '<section class="panel flush claims">' + ready.map((c, i) => {
      const a = D.ACHIEVEMENTS.find(x => x.k === c.k);
      return '<div class="cl"><span class="cl-ic">' + ic('medal', 22) + '</span><span class="cl-t"><b>' + a.n + '</b><i>Reached ' + c.t + '</i></span><button class="buy primary" data-claim="' + i + '">Claim</button></div>';
    }).join('') + '</section>' : '<div class="empty">' + ic('medal', 24) + '<span>Nothing to claim. Reached achievements show up here and pay a reward pick when you claim them.</span></div>';

    h += sh(ic('star', 18) + ' Achievements') + '<div class="achs">';
    D.ACHIEVEMENTS.forEach(a => {
      const lv = st.ach[a.k] || 0, done = lv >= a.tiers.length;
      h += '<div class="ach' + (lv ? ' got' : '') + '"><span class="ach-ic">' + ic(done ? 'trophy' : 'star', 18) + '</span><b>' + a.n + '</b>' +
        '<i>' + (done ? 'Complete' : 'Next: ' + a.tiers[lv]) + '</i><span class="ach-pips">' + a.tiers.map((t, i) => '<em class="' + (i < lv ? 'on' : '') + '"></em>').join('') + '</span></div>';
    });
    h += '</div>';
    h += sh(ic('trophy', 18) + ' Franchise achievements', '<span class="sec-note">Never reset · pick Hall of Fame gear or a trait</span>');
    h += '<section class="panel flush fach">' + ST.FACH.map(a => {
      const got = (st.fach && st.fach[a.k]) || 0, need = ST.fachNeed(a, got), v = ST.fachValue(a.k), done = need == null, can = !done && v >= need;
      return '<div class="fa-r"><span class="fa-ic">' + ic('trophy', 20) + '</span><span class="fa-t"><b>' + a.n + ' <em>' + (a.repeat ? '×' + got : got + '/' + a.tiers.length) + '</em></b><i>' + a.d + ' · ' + fmt(v) + (done ? '' : ' / ' + fmt(need)) + '</i>' +
        '<span class="cg-bar"><i style="width:' + (done ? 100 : Math.min(100, 100 * v / need)) + '%"></i></span>' + (done ? '' : fachLive(a.k)) + '</span>' +
        (done ? '<span class="fa-done">' + ic('check', 16) + '</span>' : '<button class="buy' + (can ? ' primary' : '') + '" data-fach="' + a.k + '"' + (can ? '' : ' disabled') + '>Claim</button>') + '</div>';
    }).join('') + '</section>';
    h += franchiseStoreHTML(st);

    const won = [];
    st.history.forEach(s => (s.awards || []).forEach(a => { if (a.winner.mine) won.push({ a, s }); }));
    h += sh(ic('trophy', 18) + ' Trophy case', '<span class="sec-note">' + won.length + ' won</span>');
    h += won.length ? '<div class="awards">' + won.map(({ a, s }) => {
      return '<div class="aw mine"><span class="aw-ic">' + A.awardIcon(a.k, 22) + '</span><span class="aw-t"><b>' + a.n + '</b><i>' + esc(a.winner.name) + ' · ' + esc(a.winner.stat || '') + ' · F' + (s.fr || 1) + ' S' + s.season + ' ' + esc(s.divName) + '</i></span>' +
        winnerFace(a, 34) + '</div>';
    }).join('') + '</div>' : '<div class="empty">' + ic('trophy', 24) + '<span>Season awards are handed out after every season. Winners also earn a permanent stat bonus.</span></div>';
    const cups = st.history.filter(s => s.result === 'Champion');
    if (cups.length) h += sh('Banners') + '<div class="wall">' + cups.map(s => '<div class="banner"><span>' + ic('trophy', 22) + '</span><b>' + esc(s.divName) + '</b><i>Franchise ' + (s.fr || 1) + ' · Season ' + s.season + '</i></div>').join('') + '</div>';
    return h;
  }

  // ------------------------------------------------------------ modals
  let armedAt = 0;
  function openModal(html, lock) {
    $('#sheet').innerHTML = html; $('#sheet').dataset.pid = '';
    $('#modal').classList.remove('hidden');
    $('#modal').classList.toggle('locked', !!lock);
    $('#sheet').scrollTop = 0;
    // reward and results sheets ignore taps for a moment so a fast thumb cannot skip them
    armedAt = lock ? Date.now() + 650 : 0;
    $('#sheet').classList.toggle('arming', !!lock);
    if (lock) setTimeout(() => $('#sheet').classList.remove('arming'), 650);
    placeSheetX();
    requestAnimationFrame(fitText);
  }
  // a close button that stays on screen while a long sheet is scrolled (the sheet's own X scrolls away)
  function placeSheetX() {
    const x = $('#sheetX'), sh = $('#sheet'); if (!x || !sh) return;
    if (!x.firstChild) x.innerHTML = ic('close', 16);
    const show = modalOpen() && !locked() && sh.scrollTop > 50;
    x.classList.toggle('hidden', !show);
    if (show) { const r = sh.getBoundingClientRect(); x.style.top = Math.max(8, r.top + 10) + 'px'; x.style.right = Math.max(8, window.innerWidth - r.right + 10) + 'px'; }
  }
  document.addEventListener('DOMContentLoaded', () => { const sh = $('#sheet'); if (sh) sh.addEventListener('scroll', placeSheetX, { passive: true }); window.addEventListener('resize', placeSheetX); });
  function closeModal() { $('#modal').classList.add('hidden'); $('#sheetX').classList.add('hidden'); $('#modal').classList.remove('locked'); setTimeout(maybeSheets, 200); }
  function modalOpen() { return !$('#modal').classList.contains('hidden'); }
  function locked() { return $('#modal').classList.contains('locked'); }
  function arming() { return Date.now() < armedAt; }
  // Auto-train and Spend all pucks: say what goes before anything is spent
  function trainAsk(pid) {
    const p = pid ? ST.byId(pid) : null, r = ST.autoTrain(pid || null, true);
    if (!r.n) { toast(pid ? 'Nothing affordable to train' : 'Nothing affordable to train right now'); return; }
    openModal(sheetHead(pid ? 'Spend all pucks on ' + esc(last(p)) + '?' : 'Auto-train the lineup?', fmt(r.spent) + ' pucks for ' + r.n + ' upgrade' + (r.n > 1 ? 's' : ''), pid ? 'data-trainback="' + pid + '"' : 'data-act="close"') +
      '<div class="note">' + (pid ? 'Every affordable upgrade goes to ' + esc(last(p)) + ', cheapest attribute first.' : 'The cheapest upgrades across your lineup, so ' + r.players + ' player' + (r.players === 1 ? '' : 's') + ' rise evenly.') + ' You keep ' + fmt(r.left) + ' pucks.</div>' +
      '<div class="grid2 clean-go"><button class="btn" ' + (pid ? 'data-trainback="' + pid + '"' : 'data-act="close"') + '>Cancel</button><button class="btn primary" data-trainok="' + (pid || 'all') + '">' + ic('up', 15) + ' Train</button></div>');
  }
  function sheetHead(title, sub, close) {
    return '<div class="sheet-h"><div><h2 class="sheet-t">' + title + '</h2>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>' +
      (close ? '<button class="xbtn" ' + close + ' aria-label="Close">' + ic('close', 16) + '</button>' : '') + '</div>';
  }

  // stat headers: a goalie's SO is shutouts (in the standings SO is the shootout), so it gets its own translation key
  const TH_KEY = { SO: 'SO (shutouts)', G: 'G (goals)', A: 'A (assists)', P: 'P (points)' };
  const thc = s => '<th' + (TH_KEY[s] ? ' data-tr="' + TH_KEY[s] + '"' : '') + '>' + s + '</th>';
  function playerSheet(id) {
    const st = ST.get(), p = st.team.roster.find(x => x.id === id);
    if (!p) return;
    const isG = p.pos === 'G', keys = isG ? D.GOALIE_ATTRS : D.SKATER_ATTRS;
    const nat = natOf(p), ri = D.RIDX[p.rarity], next = D.RARITY[ri + 1], pool = poolOf(p), rc = rcol(p), ty = M.typeOf(p);
    let h = '<div class="phero" style="--rc:' + rc + '"><button class="xbtn phero-x" data-act="close" aria-label="Close">' + ic('close', 16) + '</button>' +
      '<div class="phero-face">' + A.portrait(p, st.team, 104, rc) + leadBadge(p) +
      (p.myth ? '' : '<button class="pencil face" data-rename="' + p.id + '" data-focus="look" aria-label="Change appearance">' + ic('edit', 14) + '</button>') + '</div>' +
      '<div class="phero-main"><span class="rpill" style="--rc:' + rc + '">' + rname(p) + '</span> <span class="tpill">' + (p.myth ? 'Any position' : esc(ty.n)) + '</span> <button class="lockbtn' + (p.locked ? ' on' : '') + '" data-lock="' + p.id + '" aria-label="Trade lock">' + ic('lock', 12) + '<span>' + (p.locked ? 'Locked' : 'Lock') + '</span></button>' +
      '<div class="phero-first" translate="no">' + esc(first(p)) + '</div><h2 class="phero-last"><span translate="no">' + esc(last(p)) + '</span><button class="pencil" data-rename="' + p.id + '" data-focus="name" aria-label="Change name and number">' + ic('edit', 14) + '</button></h2>' +
      '<div class="phero-meta"><b>#' + p.num + '</b> · ' + (p.myth ? (ST.lineupIds().indexOf(p.id) >= 0 ? 'playing ' + p.pos : 'on the bench') : p.pos) + ' · ' + (p.myth ? landFlag(p.nat, 16) : flag(p.nat, 16)) + ' ' + nat.n + '</div><div class="phero-body">' + M.heightText(p.ht) + ' · ' + p.wt + ' lb</div></div>' +
      '<div class="phero-ovr">' + ovr(p, true) + '<i>overall</i></div></div>';
    h += '<div class="note how">' + ic('team', 14) + ' ' + esc(p.how || 'Founding roster, season 1') + '</div>';
    // leadership: one captain (+2 to every attribute), two alternates (+1)
    h += '<div class="leadrow"><span class="lead-l">' + (p.lead === 'C' ? '<b>Captain</b> · +2 to every attribute' : p.lead === 'A' ? '<b>Alternate captain</b> · +1 to every attribute' : '<b>Leadership</b> · captain +2, alternates +1') + '</span>' +
      (p.lead === 'C' ? '' : '<button class="btn sm" data-lead="C" data-pid="' + p.id + '">Make captain</button>') +
      (p.lead ? '' : '<button class="btn sm" data-lead="A" data-pid="' + p.id + '">Make alternate</button>') + '</div>';
    if (p.awards && p.awards.length) {
      // one chip per award, with how many times he won it
      const grp = {};
      p.awards.forEach(a => { (grp[a.k] = grp[a.k] || { n: a.n, k: a.k, list: [] }).list.push(a); });
      h += '<div class="ptro">' + Object.values(grp).sort((a, b) => b.list.length - a.list.length).map(g => {
        const lastA = g.list[g.list.length - 1];
        return '<span class="ptro-b">' + A.awardIcon(g.k, 15) + g.n + (g.list.length > 1 ? ' <b>×' + g.list.length + '</b>' : '') + '<i>' + (g.list.length > 1 ? 'last ' : '') + 'F' + (lastA.fr || 1) + ' S' + lastA.season + '</i></span>';
      }).join('') + '</div>';
    }
  // season and career side by side in one compact table (takes less room than the old four big tiles)
    // tendencies: how he plays, good in green, bad in red
    // Legendary and Hall of Fame players can reroll a tendency for pucks (the cost rises with each reroll)
    const canRr = ST.canRerollTend(p), rrCost = canRr ? ST.tendRerollCost(p) : 0;
    if ((p.tend || []).length) h += '<div class="tends">' + p.tend.map((k, i) => { const t = D.TENDENCIES[k]; return t ? '<span class="tend ' + (t.good ? 'up' : 'down') + '" title="' + esc(t.d) + '"><b>' + (t.good ? '+' : '−') + '</b>' + esc(t.n) + '<i>' + esc(t.d) + '</i>' +
      (canRr ? '<button class="tend-rr" data-retend="' + p.id + '" data-ti="' + i + '"' + (st.shards[poolOf(p)] < rrCost ? ' disabled' : '') + '>' + ic('swap', 11) + ' ' + shardIc(poolOf(p), 12) + rrCost + '</button>' : '') + '</span>' : ''; }).join('') + '</div>' +
      (p.myth ? '<div class="tend-lock myth-sig">' + ic('star', 12) + ' Signature tendencies: one of a kind, and they never change.</div>' : canRr ? '' : '<div class="tend-lock">' + ic('lock', 12) + ' Rerolling tendencies unlocks at Legendary.</div>');
    const sv = l => l.sa ? (1 - l.ga / l.sa).toFixed(3).slice(1) : '—', pmf = v => (v > 0 ? '+' : '') + (v || 0);
    const cols = isG ? [['GP', l => l.gp || 0], ['W', l => l.w || 0], ['L', l => l.l || 0], ['SO', l => l.so || 0], ['SV%', sv], ['G', l => l.g || 0]]
      : [['GP', l => l.gp || 0], ['G', l => l.g || 0], ['A', l => l.a || 0], ['P', l => l.p || 0], ['+/-', l => pmf(l.pm)], ['PIM', l => l.pim || 0]];
    h += '<table class="pstats"><thead><tr><th></th>' + cols.map(c => thc(c[0])).join('') + '</tr></thead><tbody>' +
      [['Season ' + st.season, p.season], ['Career', p.career]].map(([n, l]) => '<tr><td>' + n + '</td>' + cols.map(c => '<td>' + c[1](l || {}) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';

    h += '<div class="sec-h in"><h2>Attributes</h2><span class="sec-note">' + pucks(st.pucks) + '</span></div><div class="attrs">';
    keys.forEach(k => {
      const base = p.a[k], e = M.eff(p, k), cap = M.attrCap(p, k), tro = ((p.tb && p.tb[k]) || 0) + (p.legacyB || 0), bonus = e - base - tro;
      const cost = M.upgradeCost(base), maxed = base >= cap;
      const tag = ty.str.indexOf(k) >= 0 ? '<sup class="str">▲</sup>' : ty.weak.indexOf(k) >= 0 ? '<sup class="weak">▼</sup>' : '';
      h += '<div class="attr"><span class="attr-n">' + D.ATTR_LABEL[k] + tag + '</span>' +
        '<span class="attr-bar"><i style="width:' + Math.min(100, base) + '%"></i>' +
        (bonus > 0 ? '<u style="left:' + Math.min(100, base) + '%;width:' + Math.max(0, Math.min(100 - Math.min(100, base), bonus)) + '%"></u>' : '') +
        (tro ? '<u class="tro" style="left:' + Math.min(100, base + Math.max(0, bonus)) + '%;width:' + Math.max(0, Math.min(100 - Math.min(100, base + Math.max(0, bonus)), tro)) + '%"></u>' : '') +
        '<em style="left:' + cap + '%" title="cap ' + cap + '"></em></span>' +
        '<span class="attr-v">' + base + (bonus > 0 ? '<small>+' + bonus + '</small>' : '') + (tro ? '<small class="tro">+' + tro + '</small>' : '') + '</span>' +
        '<button class="buy" data-up="' + k + '" data-pid="' + p.id + '"' + (maxed || st.pucks < cost ? ' disabled' : '') + '>' + (maxed ? 'MAX ' + cap : ic('puck', 12) + fmt(cost)) + '</button></div>';
    });
    h += '</div>';
    const allCost = keys.reduce((s, k) => s + (p.a[k] < M.attrCap(p, k) ? M.upgradeCost(p.a[k]) : 0), 0);
    if (allCost) h += '<button class="btn primary" data-trainall="' + p.id + '"' + (st.pucks < allCost ? ' disabled' : '') + '>' + ic('dumbbell', 16) + ' Train every attribute +1 · ' + fmt(allCost) + '</button>';
    if (allCost) h += '<button class="btn" data-trainmax="' + p.id + '" style="margin-top:6px">' + ic('up', 16) + ' Spend all pucks on ' + esc(last(p)) + '</button>';
    h += '<div class="legend"><span><i class="lg-t"></i>trained</span><span><i class="lg-g"></i>gear, boosts</span><span><i class="lg-tr"></i>trophies, legacy</span><span><i class="lg-c"></i>cap</span><span><sup class="str">▲</sup> strength</span><span><sup class="weak">▼</sup> weakness</span></div>';
    if (p.legacyB) h += '<div class="tbonus">' + ic('trophy', 16) + '<span><b>Legacy +' + p.legacyB + '</b> to every attribute, earned by carrying ' + (p.myth ? 'this Mythical' : M.him(p)) + ' into a new franchise.' + (p.myth ? '' : ' Legacy players come back Legendary, so they can grow all the way.') + '</span></div>';
    const tb = Object.keys(p.tb || {}).filter(k => p.tb[k]);
    if (tb.length) h += '<div class="tbonus">' + ic('trophy', 16) + '<span><b>Trophy stats</b> (up to 5 wins per award count)<br>' + Object.keys(p.tbc || {}).filter(k => p.tbc[k]).map(k => { const aw = ST.AWARDS.find(x => x.k === k), b = D.TROPHY_BONUS[k] || {}; return esc(aw ? aw.n : k) + ' ×' + p.tbc[k] + ': ' + Object.keys(b).filter(a => p.a[a] != null).map(a => '+' + b[a] * p.tbc[k] + ' ' + D.ATTR_LABEL[a]).join(', '); }).join('<br>') + '</span></div>';

    if (p.myth) h += '<div class="sec-h in"><h2>Mythical</h2><span class="sec-note">One of a kind</span></div><div class="tbonus myth-note">' + ic('star', 16) + '<span>' + esc((D.MYTHICALS.find(m => m.k === p.myth) || {}).d || '') + ' Mythicals need no promotions: every cap is already at the top' + (p.myth === 'goldenboy' ? ', and every one of his attributes stays at 99' : '') + '. They play any position, goal included, and have no player type, so they never hurt chemistry: they fit any role and count as every country. They never retire, can’t be traded, and come back to every new franchise a little above your roster.</span></div>';
    else h += '<div class="sec-h in"><h2>Rarity</h2><span class="sec-note">Promotion raises caps only</span></div><div class="ladder">' + D.RARITY.map((r, i) =>
      '<span class="lr' + (i < ri ? ' past' : i === ri ? ' cur' : '') + (i > ST.promoCap() ? ' locked' : '') + '" style="--rc:' + r.color + '"><i></i><b>' + r.n + '</b><em>' + (i === 4 && ri < 4 ? 'acquire' : r.cap) + '</em></span>').join('') + '</div>';
    if (p.myth) { /* no rarity ladder for Mythicals */ }
    else if (next && ST.canPromote(p)) {
      const have = st.shards[pool], need = ST.promoCost(p), can = have >= need;
      h += '<div class="promo"><div class="promo-bar"><i style="width:' + Math.min(100, 100 * have / need) + '%;background:' + POOLC[pool] + '"></i></div>' +
        '<div class="promo-row"><span>' + shardIc(pool, 14) + ' ' + have + ' / ' + need + ' ' + POOLN[pool].toLowerCase() + ' shards</span>' +
        '<button class="btn sm' + (can ? ' primary' : '') + '" data-promote="' + p.id + '"' + (can ? '' : ' disabled') + '>Promote to ' + next.n + '</button></div>' +
        '<div class="note">Caps rise to ' + next.cap + ' for strengths. Stats stay where they are.' + (isG ? ' Goalies cost 1.5× shards.' : '') + '</div></div>';
    } else if (next && ri >= 3) {
      h += '<div class="promo brk"><div class="note">Epic is as far as promotion goes. A Legend token takes this player further; otherwise <b style="color:' + D.RARITY[4].color + '">Legendary</b> players come from the draft, free agency, title packs, and the three-for-one trade.</div>' +
        '<div class="legbuy"><div><b>Legend upgrade</b><i>Make ' + esc(last(p)) + ' Legendary right now: Legendary caps (strengths up to 99, weaker skills lower by type) and a trait slot.</i></div>' +
        '<div class="legbtns"><button class="btn sm gold" data-legbuy="' + p.id + '"' + ((st.legendTokens || 0) >= ST.LEGEND_COST ? '' : ' disabled') + '>Use ' + ST.LEGEND_COST + ' token' + (ST.LEGEND_COST > 1 ? 's' : '') + '</button>' +
        '<button class="btn sm" data-tokbuy="1">Buy 5 · ' + esc(IAP ? IAP.price('tokens5') : '$0.99') + '</button><span class="legtok">You have ' + (st.legendTokens || 0) + ' Legend token' + ((st.legendTokens || 0) === 1 ? '' : 's') + '. Earn them free from your first title in each of the top five divisions, the last weekly goal, and tap milestones.</span></div></div></div>';
    }
    else if (next) h += '<div class="note">Division ' + st.div + ' allows promotions up to ' + D.RARITY[ST.promoCap()].n + '. Move up a division to go further.</div>';
    else if (!p.myth) h += '<div class="note">Top tier. Train to 99 and gear past it to reach <b style="color:var(--gold)">HoF</b>.</div>';

    h += '<div class="sec-h in"><h2>Equipment</h2><span class="sec-note">Gear stacks on top of the cap</span></div><div class="slots">';
    D.GEAR_SLOTS[isG ? 'goalie' : 'skater'].forEach(s => {
      const g = p.gear[s.k], col = g ? A.gearColor(g) : 'var(--line2)';
      h += '<div class="slot' + (g ? '' : ' empty') + '" style="--rc:' + col + '"><button class="slot-main" data-gslot="' + s.k + '" data-pid="' + p.id + '">' + A.gearIcon(s.k, g ? col : 'var(--dim2)', 32) +
        '<b>' + s.n + '</b><i>' + (g ? '+' + M.gearBonus(g) + ' ' + D.ATTR_LABEL[s.p] + (g.s ? ' · +' + g.s + ' ' + D.ATTR_LABEL[s.s] : '') : 'Empty · tap to equip') + '</i></button></div>';
    });
    h += '</div>';
    const slots = M.xfSlots(p);
    h += '<div class="sec-h in"><h2>Traits</h2><span class="sec-note">' + (slots ? slots + ' slot' + (slots > 1 ? 's' : '') : 'Legendary and Hall of Fame only') + '</span></div>';
    if (!slots) h += '<div class="empty">' + ic('lock', 20) + '<span>Traits are superstar powers. Legendary players get one trait slot; Hall of Famers (over 99 Overall) get two.</span></div>';
    [1, 2].slice(0, slots).forEach(n => {
      const key = n === 2 ? p.xf2 : p.xf, xf = key && D.XFACTORS.find(x => x.k === key);
      h += '<button class="xfslot" data-xf="' + p.id + '" data-xslot="' + n + '" style="--rc:' + (xf ? A.rarityColor(xf.r) : 'var(--line2)') + '"><span class="xf-ic">' + ic('bolt', 22) + '</span>' +
        '<span><b>' + (xf ? xf.n : 'Empty slot') + '</b><i>' + (xf ? esc(xf.d) : 'Traits are Hall of Fame rewards from franchise achievements.') + '</i></span>' + ic('chev', 16, 'dimc') + '</button>';
    });
    if (p.history.length) {
      h += '<div class="sec-h in"><h2>Season by season</h2></div><div class="scroll-x"><table class="hist"><thead><tr><th>Sn</th><th>Div</th><th>OVR</th>' +
        (isG ? ['GP', 'W', 'SV%', 'SO'].map(thc).join('') : ['GP', 'G', 'A', 'P', 'PIM'].map(thc).join('')) + '</tr></thead><tbody>' +
        p.history.slice().reverse().map(x => '<tr><td>' + ((x.fr || 1) > 1 ? 'F' + x.fr + ' ' : '') + x.season + '</td><td>' + x.div + '</td><td>' + (x.ovr0 != null ? x.ovr0 + '→' + x.ovr1 : '—') + '</td>' +
          (isG ? '<td>' + x.line.gp + '</td><td>' + x.line.w + '</td><td>' + (x.line.sa ? (1 - x.line.ga / x.line.sa).toFixed(3).slice(1) : '—') + '</td><td>' + x.line.so + '</td>'
            : '<td>' + x.line.gp + '</td><td>' + x.line.g + '</td><td>' + x.line.a + '</td><td><b>' + x.line.p + '</b></td><td>' + (x.line.pim || 0) + '</td>') + '</tr>').join('') + '</tbody></table></div>';
    }
    // (name, number and look: the pencils by the name and face; lineup moves: Edit lines on the Team tab)
    // re-rendering the same player (train, promote, equip) keeps your place on the card so you can tap repeatedly
    const sh = $("#sheet"), same = modalOpen() && sh.dataset.pid === id, top = sh.scrollTop;
    openModal(h); sh.dataset.pid = id;
    if (same) { sh.scrollTop = top; sh.style.animation = "none"; } else sh.style.animation = "";
  }

  let lookDraft = null, lookPid = null;
  function renameSheet(pid, focus) {
    const p = ST.get().team.roster.find(x => x.id === pid); if (!p) return;
    lookPid = pid; lookDraft = Object.assign({}, A.lookOf(p));
    const isG = p.pos === 'G';
    const sw = (key, cols) => '<div class="lk-sw">' + cols.map((c, i) => '<button class="lk-c' + (lookDraft[key] === i ? ' on' : '') + '" data-look="' + key + '" data-val="' + i + '" style="background:' + c + '" aria-label="' + key + ' ' + (i + 1) + '"></button>').join('') + '</div>';
    const chips = (key, list, names) => '<div class="chips lk-ch">' + list.map(v => '<button class="chip' + (lookDraft[key] === v ? ' on' : '') + '" data-look="' + key + '" data-val="' + v + '">' + names[v] + '</button>').join('') + '</div>';
    let look = '<div class="sec-h in" id="lkSec"><h2>Look</h2><span class="sec-note">' + (isG ? 'Goalies show off the mask' : 'Every skater wears the team helmet') + '</span></div>';
    look += '<div class="fld"><span>Player</span><div class="chips">' + [['m', 'Man'], ['f', 'Woman']].map(([g, n]) => '<button class="chip' + ((p.g || 'm') === g ? ' on' : '') + '" data-gender="' + g + '" data-pid="' + p.id + '">' + n + '</button>').join('') + '</div></div>';
    if (isG) look += '<div class="fld"><span>Mask</span>' + chips('mask', A.MASKS, A.MASK_N) + '</div>';
    else {
      look += '<div class="fld"><span>Hair</span>' + chips('hair', A.HAIR_STYLES, A.HAIR_N) + '</div>' +
        '<div class="fld"><span>Hair colour</span>' + sw('hc', A.HAIR) + '</div>' +
        '<div class="fld"><span>Beard</span>' + chips('beard', A.BEARDS, A.BEARD_N) + '</div>';
    }
    look += '<div class="fld"><span>Skin</span>' + sw('skin', A.SKIN) + '</div>' +
      '<button class="btn ghost sm" data-act="lookreset">Back to the original look</button>';
    // Mythicals are drawn one of a kind (their jersey still takes your team colours), so there is no look to edit
    if (p.myth) look = '<div class="sec-h in"><h2>Look</h2></div><div class="note">' + ic('star', 14) + ' Mythicals keep their own one-of-a-kind look. Their jersey always wears your team colours.</div>';
    openModal(sheetHead(p.myth ? 'Name &amp; number' : 'Name, number &amp; look', 'Free, any time. Records keep whatever you call them.', 'data-act="back" data-pid="' + pid + '"') +
      '<div class="rn-top"><div class="rename-jersey">' + jerseySVG(team(), 92, p.num) + '</div><div class="lk-prev" id="lkPrev">' + lookPreview() + '</div></div>' +
      '<label class="fld"><span>Name</span><input id="rnName" class="txt" maxlength="22" value="' + esc(p.name) + '"></label>' +
      '<label class="fld"><span>Jersey number (1–99)</span><input id="rnNum" class="txt" type="number" min="1" max="99" inputmode="numeric" value="' + p.num + '"></label>' +
      '<div class="note">Taking a number someone else wears swaps the two.</div>' + look +
      '<button class="btn primary" data-act="savename" data-pid="' + pid + '">Save</button>');
    if (focus === 'look') { const s = $('#lkSec'); if (s) setTimeout(() => s.scrollIntoView({ block: 'start' }), 30); }
    else if (focus === 'name') { const n = $('#rnName'); if (n) setTimeout(() => n.focus(), 60); }
  }
  function lookPreview() {
    const p = ST.get().team.roster.find(x => x.id === lookPid); if (!p) return '';
    return A.portrait(Object.assign({}, p, { look: lookDraft }), team(), 112, rcol(p));
  }
  function setLook(key, val) {
    if (!lookDraft) return;
    lookDraft[key] = /^\d+$/.test(val) ? +val : val;
    document.querySelectorAll('[data-look="' + key + '"]').forEach(b => b.classList.toggle('on', b.dataset.val === String(val)));
    const pv = $('#lkPrev'); if (pv) pv.innerHTML = lookPreview();
  }
  function resetLook() {
    const p = ST.get().team.roster.find(x => x.id === lookPid); if (!p) return;
    lookDraft = Object.assign({}, A.lookOf(Object.assign({}, p, { look: null })));
    Object.keys(lookDraft).forEach(k => document.querySelectorAll('[data-look="' + k + '"]').forEach(b => b.classList.toggle('on', b.dataset.val === String(lookDraft[k]))));
    const pv = $('#lkPrev'); if (pv) pv.innerHTML = lookPreview();
  }
  function gearCard(g, foot) {
    const r0 = D.RARITY[D.RIDX[g.rarity]], r = g.hof ? { n: 'Hall of Fame', color: D.GOLD } : r0, slot = D.GEAR_SLOTS[g.kind].find(s => s.k === g.slot);
    return '<div class="gcard" style="--rc:' + r.color + '"><div class="gc-art">' + A.gearIcon(g.slot, r.color, 34) + '</div><div class="gc-r">' + r.n + '</div><b class="gc-n">' + slot.n + '</b>' +
      '<div class="gc-s">+' + M.gearBonus(g) + ' ' + D.ATTR_LABEL[slot.p] + (g.s ? '<br>+' + g.s + ' ' + D.ATTR_LABEL[slot.s] : '') + '</div>' + (foot || '') + '</div>';
  }
  function gearPicker(pid, slotKey) {
    const st = ST.get(), p = st.team.roster.find(x => x.id === pid);
    const kind = p.pos === 'G' ? 'goalie' : 'skater', slot = D.GEAR_SLOTS[kind].find(s => s.k === slotKey);
    const list = st.gear.filter(g => g.kind === kind && g.slot === slotKey).sort((a, b) => M.gearValue(b) - M.gearValue(a));
    let h = sheetHead(slot.n, 'for ' + esc(p.name), 'data-act="back" data-pid="' + pid + '"');
    if (p.gear[slotKey]) h += '<div class="cur-gear">' + gearCard(p.gear[slotKey], '<button class="buy wide" data-unequip="' + slotKey + '" data-pid="' + pid + '">Unequip</button>') + '<div class="cur-l">Equipped now</div></div>';
    if (!list.length) h += '<div class="empty">' + A.gearIcon(slotKey, 'var(--dim2)', 30) + '<span>No spare ' + slot.n.toLowerCase() + ' in the locker. Win games or check the Store.</span></div>';
    else h += '<div class="ggrid">' + list.map(g => gearCard(g, '<div class="gc-btns">' + (g.hof ? '' : '<button class="buy" data-salv="' + g.id + '" data-pid="' + pid + '" data-gs="' + slotKey + '">Salvage</button>') + '<button class="buy primary" data-equip="' + g.id + '" data-pid="' + pid + '">Equip</button></div>')).join('') + '</div>';
    openModal(h);
  }
  function xfPicker(pid, slot) {
    const st = ST.get(), p = st.team.roster.find(x => x.id === pid);
    const kind = p.pos === 'G' ? 'goalie' : 'skater';
    const list = st.xfs.map(k => D.XFACTORS.find(x => x.k === k)).filter((x, i, arr) => x && x.pos === kind && x.k !== (slot === 2 ? p.xf : p.xf2) && arr.indexOf(x) === i);
    let h = sheetHead('Trait slot ' + slot, 'for ' + esc(p.name), 'data-act="back" data-pid="' + pid + '"');
    if (!list.length) h += '<div class="empty">' + ic('bolt', 26) + '<span>No traits in the locker for this position. Traits only come from franchise achievements on the Trophies tab, and they stay with you through every new franchise.</span></div>';
    h += list.map(x => '<button class="xfslot" data-setxf="' + x.k + '" data-pid="' + pid + '" data-xslot="' + slot + '" style="--rc:' + A.rarityColor(x.r) + '"><span class="xf-ic">' + ic('bolt', 22) + '</span><span><b>' + x.n + '</b><i>' + x.d + '</i></span></button>').join('');
    openModal(h);
  }

  function pendingSheet() {
    const st = ST.get(), pd = st.pending;
    if (!pd) return;
    if (pd.kind === 'champion') {
      const favN = st.fav && D.NATIONS.find(n => n.c === st.fav);
      const list = (favN && favN.w ? [favN] : []).concat(REAL_NATIONS().filter(n => n !== favN).slice(0, 23));
      openModal('<div class="result"><div class="cup-art">' + ic('trophy', 56) + '</div><h2 class="big-title">' + pd.title + '</h2><p class="sub">' + esc(pd.sub) + '</p></div>' +
        '<div class="nations">' + list.map(n => '<button class="nat" data-nat="' + n.c + '">' + flag(n.c, 22) + n.n + '</button>').join('') + '</div>', true);
      return;
    }
    let h = '<div class="pick-h"><div class="eyebrow">Reward</div><h2 class="big-title">' + esc(pd.title) + '</h2><p class="sub">Pick one. The other two are gone.</p></div><div class="picks">';
    h += pd.options.map((o, i) => {
      let art = '', col = 'var(--ice)', kind = '', line = '';
      if (o.t === 'gear') { col = A.rarityColor(o.rarity); const slot = D.GEAR_SLOTS[o.g.kind].find(s => s.k === o.g.slot); art = A.gearIcon(o.g.slot, col, 44); kind = D.RARITY[D.RIDX[o.rarity]].n + (o.g.kind === 'goalie' ? ' · G' : ''); line = slot.n + '<small>+' + o.g.p + ' ' + D.ATTR_LABEL[slot.p] + '</small>'; }
      else if (o.t === 'shards') { col = POOLC[o.pos]; art = ic('shard', 44); kind = 'Shards'; line = o.n + ' ' + POOLN[o.pos].toLowerCase() + '<small>for promotions</small>'; }
      else if (o.t === 'xf') { col = A.rarityColor(o.rarity); art = ic('bolt', 44); kind = 'Trait'; const x = D.XFACTORS.find(y => y.k === o.xf); line = x.n + '<small>' + esc(x.d) + '</small>'; }
      else if (o.t === 'scout') { col = '#5cc8ff'; art = ic('swap', 44); kind = 'Free agents'; line = 'Rescout token' + (o.n > 1 ? ' ×' + o.n : '') + '<small>a fresh set of free agents, any time</small>'; }
      else if (o.t === 'boost') { col = '#ffc54d'; art = ic('bolt', 44); kind = 'Boost'; const b = D.BOOSTS.find(y => y.k === o.k); line = b.n + (o.n > 1 ? ' ×' + o.n : '') + '<small>' + esc(b.d) + '</small>'; }
      else { col = '#d6dde6'; art = ic('puck', 44); kind = 'Pucks'; line = fmt(o.n) + '<small>straight into upgrades</small>'; }
      return '<button class="pick" data-take="' + i + '" style="--rc:' + col + '"><span class="pick-art">' + art + '</span><span class="pick-k">' + kind + '</span><b>' + line + '</b></button>';
    }).join('') + '</div>';
    h += pd.rerolled ? '<div class="muted-c">Reroll used. The first set is gone.</div>' : '<button class="btn ghost" data-act="reroll">▶ Watch an ad for a fresh set of three</button><div class="muted-c">Same odds. Another look, not a better one.</div>';
    openModal(h, true);
  }

  // franchise history: players who retired when you started a new franchise, best first, each one
  // can be brought back as a Legacy player
  // a retired player's profile (read-only), opened from Franchise history
  function alumniSheet(id) {
    const st = ST.get(), p = (st.alumni || []).find(x => x.id === id); if (!p) return;
    const ty = M.typeOf(p), rc = rcol(p), isG = p.pos === 'G', keys = isG ? D.GOALIE_ATTRS : D.SKATER_ATTRS, c = p.career || {};
    let h = '<div class="phero" style="--rc:' + rc + '"><button class="xbtn phero-x" data-act="history" aria-label="Back">' + ic('close', 16) + '</button>' +
      '<div class="phero-face">' + A.portrait(p, st.team, 96, rc) + '</div><div class="phero-main"><div class="eyebrow">Retired · Franchise ' + (p.fr || 1) + '</div>' +
      '<div class="phero-last">' + esc(p.name) + '</div><div class="phero-meta">' + p.pos + ' · ' + esc(ty.n) + ' · ' + flag(p.nat, 14) + ' ' + esc(natOf(p).n) + ' · peak ' + (p.peak || M.overall(p)) + ' ovr</div></div></div>';
    const cols = isG ? [['GP', c.gp], ['W', c.w], ['SO', c.so], ['SV%', c.sa ? (1 - c.ga / c.sa).toFixed(3).slice(1) : '—'], ['G', c.g || 0]] : [['GP', c.gp], ['G', c.g], ['A', c.a], ['P', c.p], ['PIM', c.pim || 0]];
    h += '<table class="pstats"><thead><tr><th></th>' + cols.map(x => thc(x[0])).join('') + '</tr></thead><tbody><tr><td>Career</td>' + cols.map(x => '<td>' + (x[1] || 0) + '</td>').join('') + '</tr></tbody></table>';
    if ((p.tend || []).length) h += '<div class="tends">' + p.tend.map(k => { const t = D.TENDENCIES[k]; return t ? '<span class="tend ' + (t.good ? 'up' : 'down') + '"><b>' + (t.good ? '+' : '−') + '</b>' + esc(t.n) + '<i>' + esc(t.d) + '</i></span>' : ''; }).join('') + '</div>';
    if ((p.awards || []).length) h += '<div class="sec-h in"><h2>Awards</h2></div><div class="note">' + p.awards.map(a => esc(a.n) + ' (S' + a.season + ')').join(' · ') + '</div>';
    h += '<div class="sec-h in"><h2>Attributes</h2></div><div class="al-attrs">' + keys.map(k => '<span>' + D.ATTR_LABEL[k] + ' <b>' + (p.a[k] || 0) + '</b></span>').join('') + '</div>';
    h += '<button class="btn gold big" data-bringback="' + p.id + '" style="margin-top:12px">Bring back · 1 Legend token</button><div class="note">' + esc(last(p)) + ' returns as a Legacy player: Legendary, +2 to every attribute, about 5 Overall above your lineup average.</div>';
    openModal(h);
  }
  function alumniHTML(st) {
    const al = (st.alumni || []).slice().sort((a, b) => ((b.career && b.career.gp) || 0) - ((a.career && a.career.gp) || 0));
    let h = '<div class="sec-h in" id="alumni"><h2>Franchise history</h2><span class="sec-note">' + al.length + ' retired</span></div>';
    if (!al.length) return h + '<div class="empty">' + ic('team', 24) + '<span>When you start a new franchise, everyone you do not carry over retires here. You can bring any of them back later as a Legacy player.</span></div>';
    al.forEach(p => {
      const c = p.career || {}, line = p.pos === 'G' ? (c.gp || 0) + ' GP · ' + (c.w || 0) + ' W · ' + (c.so || 0) + ' SO' : (c.gp || 0) + ' GP · ' + (c.g || 0) + ' G · ' + (c.p || 0) + ' P';
      h += '<div class="rec al"><button class="al-open" data-alum="' + p.id + '">' + A.portrait(p, st.team, 34, rcol(p)) + '<span class="rec-l">' + flag(p.nat, 13) + ' ' + esc(p.name) + ' <em class="al-f">F' + (p.fr || 1) + '</em><i>' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · peak ' + (p.peak || M.overall(p)) + ' ovr · ' + line + ((p.awards || []).length ? ' · ' + p.awards.length + ' award' + (p.awards.length > 1 ? 's' : '') : '') + '</i></span></button>' +
        '<button class="btn sm gold" data-bringback="' + p.id + '">Bring back · 1 token</button></div>';
    });
    return h + '<div class="note">Bringing a player back costs one Legend token. They return as a Legacy player: Legendary, +2 to every attribute, and about 5 Overall above your lineup average, on your bench.</div>';
  }
  function historySheet() {
    const st = ST.get();
    let h = sheetHead('History &amp; records', 'Season ' + st.season + ' · ' + st.history.length + ' archived', 'data-act="close"');
    h += '<div class="sec-h in"><h2>Franchise records</h2></div><div class="recs">';
    const all = st.team.roster;
    [['Most goals, season', p => p.best.g || 0], ['Most points, season', p => p.best.p || 0], ['Career goals', p => p.career.g || 0], ['Career points', p => p.career.p || 0], ['Career PIM', p => p.career.pim || 0]].forEach(([label, f]) => {
      const p = all.filter(x => x.pos !== 'G').sort((a, b) => f(b) - f(a))[0];
      h += !p || !f(p) ? '<div class="rec"><span class="rec-l">' + label + '</span><span class="muted">—</span></div>'
        : '<div class="rec">' + A.portrait(p, st.team, 32, rcol(p)) + '<span class="rec-l">' + label + '<i>' + flag(p.nat, 14) + ' ' + esc(p.name) + '</i></span><b>' + f(p) + '</b></div>';
    });
    const g = all.filter(x => x.pos === 'G').sort((a, b) => (b.career.so || 0) - (a.career.so || 0))[0];
    if (g && g.career.so) h += '<div class="rec">' + A.portrait(g, st.team, 32, rcol(g)) + '<span class="rec-l">Career shutouts<i>' + flag(g.nat, 14) + ' ' + esc(g.name) + '</i></span><b>' + g.career.so + '</b></div>';
    h += '</div>' + alumniHTML(st);
    h += '<div class="sec-h in"><h2>Season archive</h2></div>';
    if (!st.history.length) h += '<div class="empty">' + ic('season', 26) + '<span>Nothing archived yet. Finish a season.</span></div>';
    // each season: where it ended, the record spelled out, and the top three scorers with goals, assists, and points
    if (st.history.length) h += '<div class="note">Record is wins-losses-overtime losses. G, A, and P are goals, assists, and points.</div>';
    st.history.forEach(s => {
      h += '<div class="arch"><div class="arch-h"><b>' + ((s.fr || 1) > 1 || (ST.get().prestige || 0) ? 'F' + (s.fr || 1) + ' · ' : '') + 'Season ' + s.season + '</b><span class="arch-d">' + esc(s.divName) + '</span></div>' +
        '<div class="arch-r"><span class="pill ' + (s.result === 'Champion' ? 'gold' : '') + '">' + s.result + '</span><span>Record ' + s.w + '-' + s.l + '-' + s.otl + '</span><span>' + s.gf + ' goals for, ' + s.ga + ' against</span></div>' +
        (s.leaders.length ? '<div class="arch-sc">' + s.leaders.map(l => '<div><span>' + flag(l.nat, 13) + ' ' + esc(l.name) + '</span><i>' + (l.g || 0) + ' G · ' + (l.a || 0) + ' A · ' + l.p + ' P</i></div>').join('') + '</div>' : '') + '</div>';
    });
    openModal(h);
  }

  // edit the head coach: name, country and look
  let coachDraft = null;
  function coachEditSheet(keep) {
    const st = ST.get(), c = st.coach;
    if (!keep || !coachDraft) coachDraft = Object.assign({ name: c.name, nat: c.nat }, A.coachLook(c));
    else { const n = $('#cName'); if (n) coachDraft.name = n.value; }
    const d = coachDraft, prev = Object.assign({}, c, { name: d.name, nat: d.nat, look: { skin: d.skin, hc: d.hc, hair: d.hair, face: d.face, glasses: d.glasses } });
    const chips = (field, vals, names) => '<div class="chips">' + vals.map(v => '<button class="chip' + (d[field] === v ? ' on' : '') + '" data-cedit="' + field + '" data-val="' + v + '">' + names[v] + '</button>').join('') + '</div>';
    const sw = (field, cols) => '<div class="lk-sw">' + cols.map((col, i) => '<button class="lk-c' + (d[field] === i ? ' on' : '') + '" style="background:' + col + '" data-cedit="' + field + '" data-val="' + i + '" aria-label="Colour ' + (i + 1) + '"></button>').join('') + '</div>';
    let h = sheetHead('Head coach', 'Free, any time.', 'data-act="coach"');
    h += '<div class="coach-hero">' + A.coachPortrait(prev, st.team, 96) + '<div><h2 class="sheet-t">' + esc(d.name) + '</h2><div class="sub">' + flag(d.nat, 16) + ' ' + M.nationOf({ nat: d.nat }).n + '</div></div></div>';
    h += '<label class="fld"><span>Name</span><input id="cName" class="txt" maxlength="24" value="' + esc(d.name) + '"></label>';
    h += '<div class="fld"><span>Country</span><div class="favrow"><span>' + flag(d.nat, 24) + '</span><select id="cNat" class="txt">' + REAL_NATIONS().sort((a, b) => a.n.localeCompare(b.n)).map(n => '<option value="' + n.c + '"' + (n.c === d.nat ? ' selected' : '') + '>' + n.n + '</option>').join('') + '</select></div></div>';
    h += '<div class="sec-h in"><h2>Skin</h2></div>' + sw('skin', A.SKIN);
    h += '<div class="sec-h in"><h2>Hair</h2></div>' + chips('hair', A.COACH_HAIR, A.COACH_HAIR_N) + sw('hc', A.COACH_HAIRC);
    h += '<div class="sec-h in"><h2>Face</h2></div>' + chips('face', A.COACH_FACE, A.COACH_FACE_N) +
      '<div class="chips"><button class="chip' + (d.glasses ? ' on' : '') + '" data-cedit="glasses" data-val="' + (d.glasses ? '0' : '1') + '">Glasses</button></div>';
    h += '<button class="btn primary big" data-act="coachsave" style="margin-top:14px">Save coach</button>';
    const sc = keep ? $('#sheet').scrollTop : 0;
    openModal(h); if (keep) $('#sheet').scrollTop = sc;
    const ns = $('#cNat'); if (ns) ns.addEventListener('change', () => { coachDraft.name = $('#cName').value; coachDraft.nat = ns.value; coachEditSheet(true); });
  }
  function coachEdit(field, val) {
    if (!coachDraft) return;
    coachDraft[field] = field === 'skin' || field === 'hc' ? +val : field === 'glasses' ? val === '1' : val;
    coachEditSheet(true);
  }
  function coachSave() {
    const st = ST.get(), c = st.coach, d = coachDraft; if (!d) return;
    const n = $('#cName'); if (n) d.name = n.value;
    c.name = (d.name || '').trim().slice(0, 24) || c.name; c.nat = d.nat;
    c.look = { skin: d.skin, hc: d.hc, hair: d.hair, face: d.face, glasses: d.glasses };
    coachDraft = null; ST.save(); coachSheet(); render();
  }
  function coachSheet() {
    const st = ST.get(), c = st.coach;
    const styles = [['bal', 'Balanced', 'No tilt'], ['off', 'Run and gun', 'Offense +4%, defense −3%'], ['def', 'Trap', 'Defense +4%, offense −3%']];
    let h = '<div class="coach-hero">' + A.coachPortrait(c, st.team, 84) + '<div><div class="eyebrow">Head coach</div><h2 class="sheet-t">' + esc(c.name) + '</h2>' +
      '<div class="sub">' + flag(c.nat, 16) + ' ' + M.nationOf({ nat: c.nat }).n + '</div><button class="btn sm" data-act="coachedit" style="margin-top:8px">' + ic('edit', 14) + ' Name, look &amp; country</button></div><button class="xbtn" data-act="close" aria-label="Close">' + ic('close', 16) + '</button></div>';
    h += '<div class="sec-h in"><h2>System</h2><span class="sec-note">Applies to every game</span></div><div class="styles">' + styles.map(([k, n, d]) =>
      '<button class="style' + (c.style === k ? ' on' : '') + '" data-style="' + k + '"><b>' + n + '</b><i>' + d + '</i></button>').join('') + '</div>' +
      '<div class="note">An offense far ahead of its defense leaks goals, and the reverse cannot score. Trap helps a lopsided roster; Run and gun suits a defense that can cover.</div>';
    h += '<div class="sec-h in"><h2>Staff</h2><span class="sec-note">' + pucks(st.pucks) + '</span></div>';
    [['bench', 'Bench boss', 'season', 'Away allowance per day: ' + ST.offlineCap() + ' games, ' + ST.offlineHours().toFixed(1) + 'h of earnings'], ['skills', 'Skills coach', 'practice', 'All puck income +' + (c.skills * 2.5).toFixed(1) + '%'], ['video', 'Video coach', 'pass', 'Chemistry +' + (c.video * 3) + '% per game']].forEach(([k, n, icn, d]) => {
      const lv = c[k], cost = ST.coachCost(k);
      h += '<div class="coach"><span class="coach-ic">' + ic(icn, 24) + '</span><div class="coach-m"><div class="coach-t"><b>' + n + '</b><i>Level ' + lv + ' / 20</i></div>' +
        '<div class="seg20">' + Array.from({ length: 20 }, (_, i) => '<i class="' + (i < lv ? 'on' : '') + '"></i>').join('') + '</div><div class="note">' + d + '</div></div>' +
        '<button class="buy" data-coach="' + k + '"' + (lv >= 20 || st.pucks < cost ? ' disabled' : '') + '>' + (lv >= 20 ? 'MAX' : ic('puck', 12) + fmt(cost)) + '</button></div>';
    });
    openModal(h);
  }

  const TUNE_ROWS = [['gameIntervalSec', 'Game interval (s)', 5, 300, 5], ['comboDecayMs', 'Combo decay (ms)', 400, 3000, 50], ['comboMaxMult', 'Max multiplier', 2, 20, 1],
    ['starExp', 'Star-share exponent', 1, 3, 0.05], ['mismatchExp', 'Mismatch exponent', 0, 1.2, 0.05], ['gammaShape', 'Gamma shape (lower = wilder)', 1, 20, 1]];
  const TUNE0 = {}; TUNE_ROWS.forEach(([k]) => { TUNE0[k] = D.TUNING[k]; });
  function resetTuning() { Object.keys(TUNE0).forEach(k => { D.TUNING[k] = TUNE0[k]; }); }
  // three save files on this device: switch teams or start a new one
  function savesSheet() {
    const cur = ST.curSlot(), ago = t => { if (!t) return ''; const m = Math.round((Date.now() - t) / 60000); return m < 2 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' d ago'; };
    let h = sheetHead('Save files', 'Up to ' + ST.SLOTS + ' teams on this device. Switching saves your current team first.', 'data-act="close"');
    h += '<div class="svfs">';
    for (let i = 0; i < ST.SLOTS; i++) {
      const s = i === cur ? (() => { const st = ST.get(); return { team: st.team, city: st.team.city, name: st.team.name, div: st.div, divName: ST.div().n, fr: (st.prestige || 0) + 1, season: st.season, cups: st.totals.cups, last: Date.now() }; })() : ST.slotInfo(i);
      h += '<div class="svf' + (i === cur ? ' cur' : '') + (s ? '' : ' empty') + '"><span class="svf-n">' + (i + 1) + '</span>' +
        (s ? '<span class="svf-j">' + jerseySVG(s.team, 44) + '</span><span class="svf-t"><b>' + esc(s.city + ' ' + s.name) + '</b><i>Div ' + s.div + ' · ' + esc(s.divName) + ' · Franchise ' + s.fr + ' · Season ' + s.season + (s.cups ? ' · ' + s.cups + ' title' + (s.cups > 1 ? 's' : '') : '') + '</i>' + (i === cur ? '<em>Playing now</em>' : '<em>Last played ' + ago(s.last) + '</em>') + '</span>'
          : '<span class="svf-t"><b>Empty slot</b><i>Start a brand new team here.</i></span>') +
        '<span class="svf-b">' + (i === cur ? '' : '<button class="btn sm' + (s ? ' primary' : '') + '" data-slot="' + i + '">' + (s ? 'Play' : 'New team') + '</button>') +
        (s ? '<button class="btn sm danger-ghost" data-slotdel="' + i + '">Delete</button>' : '') + '</span></div>';
    }
    h += '</div><div class="note">Saves live in this browser on this device. Deleting a slot can’t be undone.</div>';
    openModal(h);
  }
  function tuneSheet() {
    const T = D.TUNING, st = ST.get();
    let h = sheetHead('Settings', st.dev ? 'Developer mode is on. These tools are for testing only.' : 'Your save lives on this device.', 'data-act="close"');
    h += '<button class="btn wide" data-act="help" style="margin-bottom:8px">' + ic('trophy', 15) + ' How to play</button>';
    h += '<button class="btn wide" data-act="saves" style="margin-bottom:12px">' + ic('team', 15) + ' Save files (' + ST.SLOTS + ' slots)</button>';
    h += '<button class="toggle wide' + (st.dev ? ' on' : '') + '" data-act="devmode"><span class="tg-dot"></span>Developer mode ' + (st.dev ? 'on' : 'off') + '</button>' +
      '<div class="note">Developer mode shows the tuning sliders, the demo clock, Skip game, and Add currencies. Turning it off puts every number back to normal.</div>';
    if (st.dev) {
      TUNE_ROWS.forEach(([k, label, lo, hi, step]) => {
        h += '<div class="tune"><div class="tune-h"><span>' + label + '</span><b class="num" id="tv_' + k + '">' + T[k] + '</b></div><input type="range" id="tune_' + k + '" min="' + lo + '" max="' + hi + '" step="' + step + '" value="' + T[k] + '" data-tune="' + k + '"></div>';
      });
      h += '<button class="btn" data-act="devgrant" style="margin-top:12px">' + ic('wrench', 15) + ' Add currencies (dev)</button>';
    }
    h += settingsHTML();
    h += '<button class="btn danger-ghost" data-act="wipe">Delete save and start over</button>';
    openModal(h);
  }
  // ------------------------------------------------------------ settings: sound, text, players, language, notices
  const TEXT_SIZES = [['s', 'Small', 0.9], ['m', 'Normal', 1], ['l', 'Large', 1.15], ['xl', 'Extra large', 1.3]];
  // the privacy policy page (breakaway/privacy.html), published with the web version on GitHub Pages. The App Store and
  // Google Play listings need this same address
  const PRIVACY_URL = 'https://brysonluke18.github.io/Franchise-Hockey-Tycoon/privacy.html';
  function applyTextSize() {
    let k = 'm'; try { k = localStorage.getItem('breakaway.text') || 'm'; } catch (e) { /* default */ }
    const z = (TEXT_SIZES.find(t => t[0] === k) || TEXT_SIZES[1])[2];
    document.documentElement.style.setProperty('--tz', z);
    // the top bar grows at most 1.1×: any bigger and the team name and record no longer fit on a phone
    document.documentElement.style.setProperty('--tzh', (Math.min(z, 1.1) / z).toFixed(4));
    document.documentElement.classList.toggle('tz', z !== 1);
    return k;
  }
  function setTextSize(k) { try { localStorage.setItem('breakaway.text', k); } catch (e) { /* ignore */ } applyTextSize(); requestAnimationFrame(() => fitText()); }
  function settingsHTML() {
    const st = ST.get(), AUD = G.AUDIO, I = G.I18N, tz = applyTextSize();
    const chip = (attr, v, n, on) => '<button class="chip' + (on ? ' on' : '') + '" ' + attr + '="' + v + '">' + n + '</button>';
    const tog = (act, on, label) => '<button class="toggle wide' + (on ? ' on' : '') + '" data-act="' + act + '"><span class="tg-dot"></span>' + label + '</button>';
    let h = '<div class="sec-h in"><h2>Sound</h2></div>';
    if (AUD) h += tog('sfx', AUD.sfx, 'Sound effects') + tog('horn', AUD.horn, 'Goal horn') + tog('music', AUD.music, 'Music') +
      '<div class="tune"><div class="tune-h"><span>Volume</span></div><input type="range" min="0" max="1" step="0.05" value="' + AUD.vol + '" id="audVol"></div>' +
      '<div class="note">No sound on an iPhone? Make sure it isn’t in silent mode.</div>';
    h += '<div class="sec-h in"><h2>Text size</h2></div><div class="chips">' + TEXT_SIZES.map(t => chip('data-tsize', t[0], t[1], tz === t[0])).join('') + '</div>';
    h += '<div class="sec-h in"><h2>Players you draft and face</h2></div><div class="chips">' + [['m', 'Men'], ['f', 'Women'], ['mix', 'Mixed']].map(([v, n]) => chip('data-gmode', v, n, (st.gmode || 'm') === v)).join('') + '</div>' +
      '<div class="note">New draftees, free agents, award rivals, and opposing teams follow this. Your current players stay as they are; change any of them with the pencil on their card.</div>';
    if (I) h += '<div class="sec-h in"><h2>Language</h2></div><div class="chips">' + I.LANGS.map(([c, n]) => chip('data-lang', c, n, I.lang === c)).join('') + '</div>' +
      '<div class="note">Player, team, and Mythical names stay as written in every language.</div>';
    h += '<div class="sec-h in"><h2>Notifications</h2></div>';
    const app = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    h += [['n_playoffs', 'Playoffs are waiting'], ['n_daily', 'Daily reward is ready'], ['n_away', 'Away earnings are full']].map(([k, n]) => tog('npref" data-k="' + k, ST.pref(k, true), n)).join('') +
      '<div class="note">' + (app ? 'Sent only while the app is closed. Nothing ever plays for you: the playoffs wait until you drop the puck.' : 'Notifications work in the phone app. In a browser these settings are saved for when you install it.') + '</div>';
    h += '<div class="sec-h in"><h2>Owner tips</h2></div>' + tog('ownertips', ST.pref('ownerTips', true), 'A tip from ' + esc(st.owner ? st.owner.name : 'the owner') + ' when you open the game');
    // purchases and privacy: Restore purchases (the stores require it), the ad privacy form where the law asks for one
    // (Google's consent form, shown in Europe), and the privacy policy, which opens in the browser
    h += '<div class="sec-h in"><h2>Purchases and privacy</h2></div>';
    if (IAP && IAP.available()) h += '<button class="btn wide" data-act="restore" style="margin-bottom:8px">' + ic('swap', 15) + ' Restore purchases</button>';
    if (G.ADS && G.ADS.privacyRequired && G.ADS.privacyRequired()) h += '<button class="btn wide" data-act="privacy" style="margin-bottom:8px">' + ic('shield', 15) + ' Ad privacy choices</button>';
    h += '<a class="btn wide" href="' + PRIVACY_URL + '" target="_blank" rel="noopener" style="margin-bottom:8px">' + ic('shield', 15) + ' Privacy policy</a>' +
      '<div class="note">No account and no sign-in: your saves stay on this device. Ads are child-safe and never personalised.</div>';
    return h;
  }
  // ------------------------------------------------------------ the owner
  function ownerFace(size) { const st = ST.get(); return st.owner ? A.ownerPortrait(st.owner, st.team, size || 56) : ''; }
  // first launch: the owner walks you through the basics, one card at a time
  let introStep = 0;
  const INTRO = [
    o => ['Welcome to the ' + o.team + '!', 'I’m ' + o.name + ', and I own this club. I just bought us a spot in the ' + o.div + '. That’s the bottom: ' + D.DIVISIONS.length + ' divisions to climb.'],
    () => ['The games sim on their own', 'A game every ' + D.TUNING.gameIntervalSec + ' seconds while the game is open. While you’re away, up to ' + ST.offlineCap() + ' games a day keep playing, and you bank up to ' + Math.round(ST.offlineHours()) + ' hours of earnings a day. Your job is to make the team better between games.'],
    () => ['Tap for pucks', 'On the Train tab, every tap earns pucks. A better team earns more per tap, and the club earns a trickle on its own.'],
    () => ['Spend pucks on players', 'Tap a player to train attributes. Your captain (C) gets +2 to everything, and the alternates (A) get +1.'],
    () => ['Win it all to move up', 'Top 8 make the playoffs. Win the title and we go up a division. Nothing plays until you hit Start season on the Season tab, and the playoffs wait for you too.'],
    () => ['Stuck? Read How to play', 'Tap the gear at the top right for How to play. It explains everything, one topic at a time. Sound, text size, and language are there too.']
  ];
  function ownerIntro(step) {
    const st = ST.get(); if (!st || !st.owner) return;
    introStep = step || 0;
    const o = { name: st.owner.name, team: st.team.city + ' ' + st.team.name, div: ST.div().n }, [t, b] = INTRO[introStep](o), last = introStep === INTRO.length - 1;
    openModal('<div class="result owner"><div class="own-face">' + ownerFace(88) + '</div><div class="eyebrow">' + esc(st.owner.name) + ' · Owner</div>' +
      '<h2 class="big-title">' + esc(t) + '</h2><p class="sub">' + esc(b) + '</p>' +
      '<div class="dots">' + INTRO.map((_, i) => '<i class="' + (i === introStep ? 'on' : '') + '"></i>').join('') + '</div>' +
      // the last card has one button, centred across the sheet
      (last ? '<button class="btn primary" data-act="introdone">Let’s go</button>'
        : '<div class="grid2"><button class="btn" data-act="introskip">Skip</button><button class="btn primary" data-act="intronext">Next</button></div>') + '</div>', true);
  }
  function introDone() { const st = ST.get(); st.ownerIntro = true; st.hintClosed = true; ST.save(); closeModal(); if (st.held) tab = 'season'; learnAt = Date.now() + 8000; }
  // Clean up locker: show what stays and what is salvaged before anything happens
  // one row per gear piece or player, for the locker and warning sheets
  function gearRow(g) {
    const r = D.RARITY[D.RIDX[g.rarity]], slot = D.GEAR_SLOTS[g.kind].find(s => s.k === g.slot);
    return '<div class="gm-row"><span class="gm-ic" style="--rc:' + r.color + '">' + A.gearIcon(g.slot, r.color, 22) + '</span>' +
      '<span class="gm-t"><b>' + r.n + ' ' + slot.n + (g.kind === 'goalie' ? ' (G)' : '') + '</b><i>+' + g.p + ' ' + D.ATTR_LABEL[slot.p] + (g.s ? ' · +' + g.s + ' ' + D.ATTR_LABEL[slot.s] : '') + (g.hof ? ' · Hall of Fame' : '') + '</i></span></div>';
  }
  function playerRow(p) {
    return '<div class="gm-row">' + A.portrait(p, ST.get().team, 36, rcol(p)) +
      '<span class="gm-t"><b>' + esc(p.name) + '</b><i><span style="color:' + rcol(p) + '">' + rname(p) + '</span> · ' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · ' + M.overall(p) + ' ovr</i></span></div>';
  }
  const byR = (a, b) => D.RIDX[b.rarity] - D.RIDX[a.rarity] || M.gearValue(b) - M.gearValue(a);
  // a warning before anything valuable (Epic or better) is salvaged, fused, traded away or rescouted
  let cfOk = null, cfBack = null;
  function confirmSheet(o) {
    cfOk = o.ok; cfBack = o.back || null;
    openModal(sheetHead(o.title, o.sub, 'data-act="cfback"') +
      '<div class="warnbox">' + ic('flame', 16) + '<span>' + o.warn + ' This can’t be undone.</span></div>' +
      (o.rows ? '<section class="panel flush gm">' + o.rows + '</section>' : '') +
      '<div class="grid2 clean-go"><button class="btn" data-act="cfback">Cancel</button><button class="btn danger" data-act="cfok">' + o.go + '</button></div>');
  }
  function confirmOk() { const f = cfOk; cfOk = cfBack = null; if (f) f(); }
  function confirmBack() { const f = cfBack; cfOk = cfBack = null; if (f) f(); else closeModal(); }
  // Make alternate: with both A's taken, you pick who hands theirs over
  function altAsk(pid) {
    const st = ST.get(), p = st.team.roster.find(q => q.id === pid); if (!p) return;
    const as = st.team.roster.filter(q => q.lead === 'A');
    if (as.length < 2) { if (ST.setLead(pid, 'A')) { playerSheet(pid); render(); } return; }
    openModal(sheetHead('Make alternate', 'Both A’s are taken. Who hands theirs to ' + esc(last(p)) + '?', 'data-altback="' + pid + '"') +
      '<section class="panel flush gm">' + as.map(q => '<button class="gm-row altdrop" data-altdrop="' + q.id + '" data-pid="' + pid + '">' + A.portrait(q, st.team, 36, rcol(q)) +
        '<span class="gm-t"><b>' + esc(q.name) + '</b><i>' + q.pos + ' · ' + typeAb(M.typeOf(q).ab) + ' · ' + M.overall(q) + ' ovr</i></span><span class="tpill">Remove A</span></button>').join('') + '</section>' +
      '<button class="btn wide" data-altback="' + pid + '">Cancel</button>');
  }
  const valuable = x => !!x.myth || D.RIDX[x.rarity] >= 3;
  const nRar = (list, w) => { const e = list.filter(x => x.rarity === 'epic').length, l = list.length - e; return [l ? l + ' Legendary' : '', e ? e + ' Epic' : ''].filter(Boolean).join(' and ') + ' ' + w + (list.length > 1 ? 's' : ''); };
  // one spare piece from the gear picker
  function salvageAsk(gid, back) {
    const g = ST.get().gear.find(x => x.id === gid); if (!g) { back(); return; }
    const go = () => { ST.salvage(gid); back(); };
    if (!valuable(g)) { go(); return; }
    confirmSheet({ title: 'Salvage this piece?', sub: 'You get ' + ST.salvageValue(g) + ' tape', warn: 'This is ' + (g.rarity === 'epic' ? 'an Epic' : 'a Legendary') + ' piece. Fusing three of a slot, or five of a rarity, turns pieces like it into Legendary gear.',
      rows: gearRow(g), go: 'Salvage', ok: go, back });
  }
  // every spare of one rarity (Office)
  function salvageAllAsk(rk) {
    const list = ST.get().gear.filter(g => g.rarity === rk && !g.hof);
    const go = () => { ST.salvageAll(rk); closeModal(); render(); };
    if (!list.length) return;
    if (!valuable(list[0])) { ST.salvageAll(rk); render(); return; }
    confirmSheet({ title: 'Salvage all ' + D.RARITY[D.RIDX[rk]].n + ' gear?', sub: 'You get ' + fmt(list.reduce((s, g) => s + ST.salvageValue(g), 0)) + ' tape', warn: 'You’re about to salvage ' + nRar(list, 'piece') + '. Clean up locker keeps the two best for each slot instead.',
      rows: list.slice().sort(byR).map(gearRow).join(''), go: 'Salvage ' + list.length, ok: go });
  }
  // five Epic spares into one Legendary (Office): show which five go
  function tradeUpAsk(rk) {
    const st = ST.get(), list = st.gear.filter(g => g.rarity === rk && !g.hof).sort((a, b) => M.gearValue(a) - M.gearValue(b)).slice(0, 5);
    const go = () => { ST.tradeUpGear(rk); closeModal(); render(); };
    if (list.length < 5) return;
    if (!valuable(list[0])) { if (ST.tradeUpGear(rk)) render(); return; }
    confirmSheet({ title: 'Fuse five Epic pieces?', sub: 'Your five weakest Epic spares become one Legendary piece', warn: 'These five Epic pieces will be used up.', rows: list.map(gearRow).join(''), go: 'Fuse 5', ok: go });
  }
  // three of a slot, matched fusing (Office)
  function fuseAsk(key) {
    const [rarity, kind, slot] = key.split('|'), st = ST.get();
    const list = st.gear.filter(x => x.rarity === rarity && x.kind === kind && x.slot === slot && !x.hof).sort((a, b) => M.gearBonus(a) - M.gearBonus(b)).slice(0, 3);
    const go = () => { if (ST.fuse(key)) { closeModal(); render(); } };
    if (!list.length || !valuable(list[0])) { if (ST.fuse(key)) render(); return; }
    confirmSheet({ title: 'Fuse three Epic pieces?', sub: 'They become one Legendary piece in the same slot', warn: 'These three Epic pieces will be used up.', rows: list.map(gearRow).join(''), go: 'Fuse 3', ok: go });
  }
  function cleanSheet() {
    const pl = ST.cleanPlan();
    if (!pl.gone.length) { toast('Nothing to clean up: you only have the two best spares for each slot.'); return; }
    const row = gearRow;
    const big = pl.gone.filter(g => D.RIDX[g.rarity] >= 3).length;
    openModal(sheetHead('Clean up locker', 'Salvage ' + pl.gone.length + ' spare' + (pl.gone.length > 1 ? 's' : '') + ' for ' + fmt(pl.tape) + ' tape', 'data-act="close"') +
      (big ? '<div class="note">' + ic('flame', 14) + ' Includes ' + big + ' Epic or better piece' + (big > 1 ? 's' : '') + '. Each is outranked by two better spares for the same slot.</div>' : '') +
      '<div class="grid2 clean-go"><button class="btn" data-act="close">Cancel</button><button class="btn primary" data-act="cleanconfirm">Salvage ' + pl.gone.length + '</button></div>' +
      sh('Salvaged for tape', '<span class="sec-note">' + pl.gone.length + '</span>') + '<section class="panel flush gm">' + pl.gone.slice().sort(byR).map(row).join('') + '</section>' +
      sh('Kept', '<span class="sec-note">' + pl.keep.length + '</span>') + '<section class="panel flush gm">' + pl.keep.slice().sort(byR).map(row).join('') + '</section>');
  }
  // later launches: a short word from the owner about what is worth doing now (dismissable, off in Settings).
  // Each tip is said once per club; when they have all been said, the owner stays quiet
  function ownerTip() {
    const st = ST.get(); if (!st || !st.owner || !st.ownerIntro || !ST.pref('ownerTips', true)) return;
    // never on top of a sheet: wait until it is closed
    if (modalOpen()) { ownerTip.n = (ownerTip.n || 0) + 1; if (ownerTip.n < 30) setTimeout(ownerTip, 3000); return; }
    const r = ST.whatsReady(), tips = [];
    if (r.playoffs) tips.push(['playoffs', 'The playoffs are waiting for us. Head to the Season tab and drop the puck.']);
    if (r.held) tips.push(['held', 'Season 1 is ready when you are. Hit Start season on the Season tab.']);
    if (r.offseason) tips.push(['offseason', 'The season is over. Start the next one on the Season tab.']);
    if (r.picks) tips.push(['picks', 'We have ' + r.picks + ' draft pick' + (r.picks > 1 ? 's' : '') + ' in the Store. Early rounds can step right into the lineup.']);
    if (r.ach) tips.push(['ach', r.ach + ' achievement' + (r.ach > 1 ? 's are' : ' is') + ' ready on the Trophies tab.']);
    if (ST.alerts().gear) tips.push(['gear', 'There’s better gear in the locker. Auto-equip on the Team tab fits it in one tap.']);
    if (st.gear.length > 30) tips.push(['locker', 'The locker is overflowing. Clean up locker in the Office keeps the best and salvages the rest.']);
    tips.push(['captain', 'Captains matter: the C gets +2 to every attribute. Hand the letter to whoever you like on the player card.']);
    tips.push(['help', 'Not sure how something works? How to play is behind the gear at the top right.']);
    tips.push(['pencil', 'Can’t find a player’s name or look? Tap the pencil next to their name.']);
    tips.push(['pucks', 'Pucks pile up? The Store sells extra draft picks, and the Office turns spare shards into picks.']);
    // a topic with a first-time card still to come waits for that card instead
    const pend = {}; Object.keys(LEARN_TIP).forEach(k => { if (!(st.learn && st.learn[k])) pend[LEARN_TIP[k]] = 1; });
    const seen = st.tipsSeen || (st.tipsSeen = {}), next = tips.find(x => !seen[x[0]] && !pend[x[0]]);
    if (!next) return;
    seen[next[0]] = 1; ST.save();
    const t = next[1];
    let b = $('#ownerTip');
    if (!b) { b = document.createElement('div'); b.id = 'ownerTip'; b.className = 'ownertip'; document.body.appendChild(b); }
    b.innerHTML = '<span class="ot-face">' + ownerFace(40) + '</span><span class="ot-t"><b>' + esc(st.owner.name) + '</b>' + esc(t) + '</span><button class="xbtn" data-act="tipclose" aria-label="Dismiss">' + ic('close', 14) + '</button>';
    b.classList.remove('hidden');
    clearTimeout(ownerTip.t); ownerTip.t = setTimeout(() => b.classList.add('hidden'), 12000);
  }
  // ------------------------------------------------------------ goalie goal: a banner over whatever screen you are on
  let ggAt = 0;
  function ggBanner(pid) {
    if (Date.now() - ggAt < 30000) return;
    ggAt = Date.now();
    const st = ST.get(), p = st && st.team.roster.find(x => x.id === pid);
    let b = $('#ggBanner');
    if (!b) { b = document.createElement('div'); b.id = 'ggBanner'; document.body.appendChild(b); }
    b.className = 'ggbanner';
    b.innerHTML = '<div class="gg-in">' + (p ? '<span class="gg-face">' + A.portrait(p, st.team, 64, rcol(p)) + '</span>' : '') +
      '<span class="gg-t"><em>Empty net</em><b>GOALIE GOAL!</b><i>' + (p ? esc(p.name) + ' scores from ' + M.his(p) + ' own end' : 'Your goalie scores') + '</i></span></div>';
    void b.offsetWidth; b.classList.add('show');
    AU('gg');
    if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate([60, 40, 120]); } catch (e) { /* ignore */ }
    clearTimeout(ggBanner.t); ggBanner.t = setTimeout(() => b.classList.remove('show'), 4200);
  }
  // ------------------------------------------------------------ Legendary and Mythical draft reveal
  function legendFx(p, done) {
    const myth = !!p.myth, col = myth ? D.MYTH_COLOR : D.RARITY[4].color;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AU('legend');
    if (reduce) { done(); return; }
    const o = document.createElement('div'); o.className = 'legfx'; o.style.setProperty('--lc', col);
    o.innerHTML = '<div class="lf-rays"></div><div class="lf-card"><div class="lf-back">' + ic('puck', 64) + '</div></div><div class="lf-word">' + (myth ? 'MYTHICAL' : 'LEGENDARY') + '</div>' +
      Array.from({ length: 24 }, (_, i) => '<i class="lf-sp" style="--a:' + (i * 15) + 'deg;--d:' + (60 + (i % 5) * 18) + 'px;--t:' + (0.9 + (i % 4) * 0.12) + 's"></i>').join('');
    document.body.appendChild(o);
    let fin = false; const end = () => { if (fin) return; fin = true; o.classList.add('out'); setTimeout(() => { o.remove(); done(); }, 260); };
    o.addEventListener('click', end);
    setTimeout(end, 2300);
  }
  // ------------------------------------------------------------ title celebration: trophy, confetti in the club colours, fanfare
  function titleFx() {
    const st = ST.get(), s = st && st.history && st.history[0]; if (!s) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const up = s.div > st.div, elite = s.div === 1;
    const sub = elite ? 'Elite champions. The best club in the world.' : up ? 'Promoted to Division ' + st.div + ': ' + esc((D.DIVISIONS.find(d => d.d === st.div) || {}).n || '') + '!' : '';
    AU('title');
    if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate([80, 60, 80, 60, 200]); } catch (e) { /* ignore */ }
    const cols = [st.team.c1, st.team.c2, D.GOLD || '#f5c542', '#ffffff'];
    const o = document.createElement('div'); o.className = 'titlefx' + (reduce ? ' still' : '');
    o.innerHTML = (reduce ? '' : '<div class="tf-rays"></div>' + Array.from({ length: 70 }, (_, i) =>
      '<i class="tf-c" style="left:' + ((i * 37) % 100) + '%;background:' + cols[i % cols.length] + ';--t:' + (2.2 + (i % 7) * 0.35) + 's;--dl:' + ((i % 10) * 0.12) + 's;--r:' + ((i * 53) % 360) + 'deg;--x:' + (((i * 29) % 60) - 30) + 'px"></i>').join('')) +
      '<div class="tf-in"><div class="tf-cup">' + ic('trophy', 92) + '</div><div class="tf-word">CHAMPIONS</div>' +
      '<div class="tf-team">' + esc(st.team.city + ' ' + st.team.name) + '</div>' +
      '<div class="tf-sub">' + esc(s.divName) + ' · Season ' + s.season + ' · ' + s.w + '-' + s.l + '-' + s.otl + '</div>' +
      (sub ? '<div class="tf-up">' + sub + '</div>' : '') + '<div class="tf-tap">Tap to continue</div></div>';
    document.body.appendChild(o);
    let fin = false; const end = () => { if (fin) return; fin = true; o.classList.add('out'); setTimeout(() => o.remove(), 300); };
    setTimeout(() => o.addEventListener('click', end), 600);
    setTimeout(end, 6500);
  }

  // ------------------------------------------------------------ draft, trades, awards
  // batch draft: every pick at once, best first, with the same Overall-based luck for each
  function draftAllSheet(list) {
    const st = ST.get();
    list.sort((a, b) => M.overall(b.p) - M.overall(a.p));
    let h = sheetHead('Draft class', list.length + ' pick' + (list.length > 1 ? 's' : '') + ' made. Everyone joins your bench.', 'data-act="close"');
    h += '<div class="dclass">' + list.map(r => {
      const p = r.p, rc = rcol(p), hot = r.topPct <= 20;
      return '<button class="dc-r" data-p="' + p.id + '" style="--rc:' + rc + '">' + A.portrait(p, st.team, 44, rc) +
        '<span class="dc-t"><b>' + esc(p.name) + '</b><i>' + ST.ord(r.round) + ' round · ' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · ' + flag(p.nat, 12) + '</i>' +
        '<em class="' + (hot || r.steal ? 'hot' : '') + '">' + (r.steal ? 'Late-round steal!' : r.topPct >= 50 ? 'Bottom ' + Math.max(1, Math.round(100 - r.topPct)) + '%' : 'Top ' + r.topPct + '%') + (r.steal ? '' : ' for the round') + '</em></span>' +
        '<span class="dc-o"><span class="rpill" style="--rc:' + rc + '">' + rname(p) + '</span>' + ovr(p) + '</span></button>';
    }).join('') + '</div>';
    h += '<div class="note">Auto-draft lets your scouts choose from each board using what they can see. Draft one at a time to choose yourself.</div>' +
      '<button class="btn primary" data-act="tobench">See the bench</button>';
    openModal(h);
  }
  // draft board: 2 to 6 prospects, see what your scouts can see, take one
  function boardSheet() {
    const st = ST.get(), b = st.board; if (!b) return;
    const si = ST.scoutInfo(), q = '<b class="unk">?</b>';
    const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'], nw = n => NUM[n] || String(n), bn = b.list.length, nextN = ST.boardSize() < 6 ? ' and adds prospects' : '';
    const nextTip = !si.type ? 'Scouting Dept Lv 1 reveals player type.' : !si.rarity ? 'Scouting Dept Lv 3 reveals rarity.' : si.range == null ? 'Scouting Dept Lv 5 shows an Overall range.' : si.range ? 'Each Scouting Dept level shrinks the Overall ranges' + nextN + '.' : 'Your scouts see everything.';
    let h = sheetHead(ST.ord(b.round) + '-round pick', 'Choose one of ' + nw(bn) + '. Your scouts (Lv ' + si.lvl + ') can see ' + ['position', 'country'].concat(si.type ? ['type'] : [], si.rarity ? ['rarity'] : [], si.range != null ? [si.range ? 'an Overall range' : 'exact Overall'] : []).reduce((s, x, i, a) => s + (i === 0 ? '' : a.length === 2 ? ' and ' : i === a.length - 1 ? ', and ' : ', ') + x, '') + '.', 'data-act="close"');
    h += '<div class="board">' + b.list.map((p, i) => {
      const rc = si.rarity ? rcol(p) : '#5d6b7d';
      const r = ST.scoutRange(p), ov = !r ? q : r[0] === r[1] ? '<b>' + r[0] + '</b>' : '<b>' + r[0] + '–' + r[1] + '</b>';
      return '<div class="bd-r"><span class="bd-f">' + A.portrait(p, { c1: '#3c4a5e', c2: '#d6dde6', c3: '#111' }, 46, rc) + '</span>' +
        '<span class="bd-t"><b>' + esc(p.name) + '</b><i>' + p.pos + ' · ' + flag(p.nat, 13) + ' ' + esc(natOf(p).n) + '</i>' +
        '<span class="bd-tags">' + (si.type ? '<span class="tpill">' + esc(M.typeOf(p).n) + '</span>' : '<span class="tpill unk">Type ?</span>') +
        (si.rarity ? '<span class="rpill" style="--rc:' + rc + '">' + rname(p) + '</span>' : '<span class="tpill unk">Rarity ?</span>') + '</span></span>' +
        '<span class="bd-o">' + ov + '<i>ovr</i></span><button class="btn sm primary" data-board="' + i + '">Draft</button></div>';
    }).join('') + '</div>';
    h += '<div class="note">' + esc(nextTip) + ' Upgrade it on the Office tab.</div>';
    h += b.rescouted ? '<div class="muted-c">Board rescouted. These ' + nw(bn) + ' are final.</div>'
      : '<button class="btn ghost wide" data-act="boardrescout">▶ Watch an ad for a new board</button>';
    openModal(h);
  }
  // rescouting an Epic or better draftee sends him back to the pool: warn first, and Cancel returns to his card
  let lastReveal = null;
  function rescoutAsk(pid, go) {
    const p = ST.byId(pid), res = lastReveal;
    if (!p || !valuable(p)) { go(); return; }
    confirmSheet({ title: 'Rescout ' + esc(p.name) + '?', sub: 'You draft again' + (res ? ' at the same ' + ST.ord(res.round) + '-round odds' : ''),
      warn: M.He(p) + ' is ' + (p.rarity === 'epic' ? 'Epic' : 'Legendary') + ' and goes back to the pool. The new pick could be a lower rarity.',
      rows: playerRow(p), go: 'Rescout', ok: go, back: res && res.p.id === pid ? () => draftReveal(res, true) : null });
  }
  function draftReveal(res, shown) {
    lastReveal = res;
    if (!shown && (res.p.rarity === 'legendary' || res.p.myth)) { legendFx(res.p, () => draftReveal(res, true)); return; }
    const st = ST.get(), p = res.p, rc = rcol(p), nat = natOf(p);
    if (res.steal && !shown) AU('reward');
    const luck = res.steal ? 'Late-round steal! Rates like a 2nd-rounder, one rarity up' : res.topPct >= 50 ? 'Below-average Overall for a ' + ST.ord(res.round) + '-rounder (bottom ' + Math.max(1, Math.round(100 - res.topPct)) + '%)' : 'Top ' + res.topPct + '% Overall for a ' + ST.ord(res.round) + '-rounder';
    openModal('<div class="result mcard" style="--rc:' + rc + '"><div class="eyebrow">' + ST.ord(res.round) + '-round pick</div>' +
      '<div class="mc-face">' + A.portrait(p, st.team, 120, rc) + '<span class="mc-num">#' + p.num + '</span></div>' +
      '<span class="rpill" style="--rc:' + rc + '">' + rname(p) + '</span> <span class="tpill">' + esc(M.typeOf(p).n) + '</span>' +
      '<h2 class="big-title">' + esc(p.name) + '</h2><div class="mc-n">' + p.pos + ' · ' + flag(p.nat, 16) + ' ' + nat.n + ' · ' + M.overall(p) + ' overall</div>' +
      '<div class="luck' + (res.steal || res.topPct <= 20 ? ' hot' : '') + '">' + ic(res.steal || res.topPct <= 20 ? 'flame' : 'star', 18) + '<span>' + luck + '</span></div>' +
      '<div class="odds big">' + res.odds.map((o, i) => o ? '<i class="' + (i === res.ri ? 'hit' : '') + '" style="width:' + o + '%;background:' + D.RARITY[i].color + '"></i>' : '').join('') + '</div>' +
      '<div class="odds-l c">' + res.odds.map((o, i) => o ? '<em style="color:' + D.RARITY[i].color + '">' + (i === res.ri ? '▲ ' : '') + D.RARITY[i].n + ' ' + o + '%</em>' : '').join('') + '</div>' +
      (res.board ? '' : res.rescouted ? '<div class="muted-c">Rescouted. This is your pick.</div>'
        : '<button class="btn ghost wide" data-act="rescout" data-pid="' + p.id + '" data-round="' + res.round + '">▶ Watch an ad to rescout</button>' +
          '<div class="muted-c">Once per pick. ' + M.He(p) + ' goes back to the pool and you draft again at the same odds.</div>') +
      '<div class="note">' + M.He(p) + ' joins your bench. Use Edit lines on the Team tab to play ' + M.him(p) + '.</div>' +
      '<div class="grid2"><button class="btn" data-act="close">Keep drafting</button><button class="btn primary" data-act="tobench">See the bench</button></div></div>', true);
  }
  // stand-in for a rewarded video ad: a short locked countdown, then the reward
  // a rewarded ad: the real (test) ad in the phone app; in a browser, or if no ad could load, a short placeholder
  // countdown, so a missing ad never locks anyone out of a reward
  function adBreak(sec, done) {
    if (G.ADS && G.ADS.available() && !adBreak.fake) {
      G.ADS.show(ok => {
        if (ok) done();
        else if (ok === false) toast('Watch the whole ad to get the reward.', 'loss');
        else { adBreak.fake = true; adBreak(sec, done); adBreak.fake = false; }
      });
      return;
    }
    openModal('<div class="result adbreak"><div class="eyebrow">Ad break</div><div class="ad-box">' + ic('puck', 48) + '<span>Your ad would play here</span></div>' +
      '<div class="ad-t">Reward in <b id="adT">' + sec + '</b>s</div><div class="ad-bar"><i id="adBar"></i></div></div>', true);
    const t0 = Date.now();
    const tick = setInterval(() => {
      const left = sec - (Date.now() - t0) / 1000, el = $('#adT'), bar = $('#adBar');
      if (el) el.textContent = Math.max(0, Math.ceil(left));
      if (bar) bar.style.width = Math.min(100, 100 * (1 - left / sec)) + '%';
      if (left <= 0) { clearInterval(tick); done(); }
    }, 100);
  }
  let tradeSel = [], tradeOpt = { nat: null, pos: 'C' };
  // trade-in: choose any bench players and one kind of reward; the quote updates as you pick
  let tinSel = [], tinKind = 'picks';
  function tradeInSheet(keep) {
    if (!keep) { tinSel = []; }
    const st = ST.get(), list = ST.bench().slice().sort((a, b) => D.RIDX[a.rarity] - D.RIDX[b.rarity] || M.overall(a) - M.overall(b));
    tinSel = tinSel.filter(id => list.some(p => p.id === id));
    let h = sheetHead('Trade in players', 'Pick bench players, then the reward. Rarer and better players are worth more.', 'data-act="close"');
    h += '<div class="tauto">' + D.RARITY.slice(0, 4).map(r => list.some(p => p.rarity === r.k && ST.tradeable(p)) ? '<button class="btn sm" data-tinall="' + r.k + '">All ' + r.n.toLowerCase() + '</button>' : '').join('') +
      (tinSel.length ? '<button class="btn sm ghost" data-tinclear="1">Clear</button>' : '') + '</div>';
    h += '<div class="tsel">' + list.map(p => {
      const on = tinSel.indexOf(p.id) >= 0, ok = ST.tradeable(p);
      return '<button class="tsel-r' + (on ? ' on' : '') + (ok ? '' : ' locked') + '" data-tin="' + p.id + '"' + (ok ? '' : ' disabled') + '>' + A.portrait(p, st.team, 40, rcol(p)) +
        '<span class="tsel-t"><b>' + esc(p.name) + '</b><i>' + (ok ? '<span style="color:' + rcol(p) + '">' + rname(p) + '</span> · ' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · ' + M.overall(p) + ' ovr · worth ' + ST.tradeValue(p).toFixed(1) : 'Locked · unlock on the player card to trade') + '</i></span>' +
        '<span class="tsel-c">' + (on ? ic('check', 16) : '') + '</span></button>';
    }).join('') + '</div>';
    h += '<div class="sec-h in"><h2>Reward</h2></div><div class="chips">' + [['picks', 'Draft picks'], ['gear', 'Gear pack'], ['shards', 'Shards'], ['pucks', 'Pucks']].map(([k, n]) =>
      '<button class="chip' + (tinKind === k ? ' on' : '') + '" data-tinkind="' + k + '">' + n + '</button>').join('') + '</div>';
    const q = ST.tradeQuote(tinSel, tinKind);
    h += '<div class="tin-q">' + (q.n ? (q.text ? 'You get <b>' + esc(q.text) + '</b> for ' + q.n + ' player' + (q.n > 1 ? 's' : '') : 'Not enough for a pick in this division. Add players or choose another reward.') : 'Select players to see what you would get.') + '</div>';
    h += '<button class="btn primary" data-dotin="1"' + (q.n && q.text ? '' : ' disabled') + '>Trade ' + q.n + ' player' + (q.n === 1 ? '' : 's') + '</button>';
    h += '<div class="note">Rarer and better players fetch more. Picks are priced by what they usually produce in your division. Gear and traits go back to your locker.</div>';
    const sc = keep ? $('#sheet').scrollTop : 0;
    openModal(h); if (keep) $('#sheet').scrollTop = sc;
  }
  function tinToggle(id) { const i = tinSel.indexOf(id); if (i >= 0) tinSel.splice(i, 1); else tinSel.push(id); tradeInSheet(true); }
  function tinAll(rk) { ST.bench().filter(p => p.rarity === rk && ST.tradeable(p)).forEach(p => { if (tinSel.indexOf(p.id) < 0) tinSel.push(p.id); }); tradeInSheet(true); }
  function tinClear() { tinSel = []; tradeInSheet(true); }
  function tinKindSet(k) { tinKind = k; tradeInSheet(true); }
  function tinDo(sure) {
    const big = tinSel.map(id => ST.byId(id)).filter(p => p && valuable(p));
    if (big.length && !sure) {
      const q = ST.tradeQuote(tinSel, tinKind); if (!q.n || !q.text) return;
      confirmSheet({ title: 'Trade away ' + nRar(big, 'player') + '?', sub: 'You get ' + esc(q.text) + ' for ' + q.n + ' player' + (q.n > 1 ? 's' : ''),
        warn: 'Epic and Legendary players are hard to replace: Epic is as high as promotion goes, and Legendaries take a Legend token or a lucky pick.',
        rows: big.map(playerRow).join(''), go: 'Trade ' + q.n, ok: () => tinDo(true), back: () => tradeInSheet(true) });
      return;
    }
    const q = ST.tradeIn(tinSel, tinKind); if (!q) return; tinSel = []; closeModal(); render(); header();
  }
  function tradeSheet(ti, keep) {
    if (!keep) { tradeSel = []; tradeOpt = { nat: ST.get().fav || 'CA', pos: 'C' }; }
    const t = ST.TRADES[ti], st = ST.get();
    const list = ST.bench().filter(p => p.rarity === t.r).sort((a, b) => M.overall(a) - M.overall(b));
    const title = t.legend ? 'Three Legendaries for one' : 'Trade for a ' + ST.ord(t.round) + '-rounder';
    const sub = 'Pick ' + t.n + ' ' + D.RARITY[D.RIDX[t.r]].n.toLowerCase() + ' bench player' + (t.n > 1 ? 's' : '') + ' to send away.';
    let h = sheetHead(title, sub, 'data-act="close"');
    h += '<div class="tauto"><button class="btn sm" data-tauto="' + ti + '">' + ic('bolt', 14) + ' Auto-select the ' + (t.n > 1 ? t.n + ' weakest' : 'weakest') + '</button>' +
      (tradeSel.length ? '<button class="btn sm ghost" data-tclear="' + ti + '">Clear</button>' : '') + '</div>';
    h += '<div class="tsel">' + list.map(p => {
      const on = tradeSel.indexOf(p.id) >= 0, ok = ST.tradeable(p);
      return '<button class="tsel-r' + (on ? ' on' : '') + (ok ? '' : ' locked') + '" data-tsel="' + p.id + '" data-ti="' + ti + '"' + (ok ? '' : ' disabled') + '>' + A.portrait(p, st.team, 40, rcol(p)) +
        '<span class="tsel-t"><b>' + esc(p.name) + '</b><i>' + (ok ? p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · ' + M.overall(p) + ' ovr · ' + (p.pos === 'G' ? (p.career.w || 0) + ' career wins' : (p.career.p || 0) + ' career pts') : 'Locked · unlock on the player card to trade') + '</i></span><span class="tsel-c">' + (on ? ic('check', 16) : '') + '</span></button>';
    }).join('') + '</div>';
    if (t.legend) {
      h += '<div class="fld"><span>Country</span><div class="favrow"><span>' + flag(tradeOpt.nat, 24) + '</span><select id="tNat" class="txt">' +
        REAL_NATIONS().map(n => '<option value="' + n.c + '"' + (n.c === tradeOpt.nat ? ' selected' : '') + '>' + n.n + '</option>').join('') + '</select></div></div>' +
        '<div class="fld"><span>Position</span><div class="chips">' + ['LW', 'C', 'RW', 'D', 'G'].map(ps => '<button class="chip' + (tradeOpt.pos === ps ? ' on' : '') + '" data-tpos="' + ps + '" data-ti="' + ti + '">' + ps + '</button>').join('') + '</div></div>';
    }
    h += '<button class="btn primary" data-dotrade="' + ti + '"' + (tradeSel.length === t.n ? '' : ' disabled') + '>Trade ' + tradeSel.length + ' / ' + t.n + (t.legend ? ' for a Legendary' : ' for a ' + ST.ord(t.round) + '-round pick') + '</button>';
    openModal(h);
    const ns = $('#tNat'); if (ns) ns.addEventListener('change', () => { tradeOpt.nat = ns.value; tradeSheet(ti, true); });
  }
  function toggleTrade(ti, id) { const t = ST.TRADES[ti], i = tradeSel.indexOf(id); if (i >= 0) tradeSel.splice(i, 1); else if (tradeSel.length < t.n) tradeSel.push(id); tradeSheet(ti, true); }
  function autoTrade(ti) {
    const t = ST.TRADES[ti];
    tradeSel = ST.bench().filter(p => p.rarity === t.r && ST.tradeable(p)).sort((a, b) => M.overall(a) - M.overall(b)).slice(0, t.n).map(p => p.id);
    tradeSheet(ti, true);
  }
  function clearTrade(ti) { tradeSel = []; tradeSheet(ti, true); }
  function setTradePos(ti, pos) { tradeOpt.pos = pos; tradeSheet(ti, true); }
  function doTrade(ti, sure) {
    const t = ST.TRADES[ti], big = tradeSel.map(id => ST.byId(id)).filter(p => p && valuable(p));
    if (big.length && !sure) {
      const nat = (REAL_NATIONS().find(n => n.c === tradeOpt.nat) || {}).n;
      confirmSheet({ title: t.legend ? 'Trade three Legendaries?' : 'Trade away ' + nRar(big, 'player') + '?',
        sub: t.legend ? 'For one new Legendary ' + tradeOpt.pos + (nat ? ' from ' + esc(nat) : '') : 'For a ' + ST.ord(t.round) + '-round pick',
        warn: t.legend ? 'All three leave your team for good. Their gear and traits go back to your locker.' : 'Epic and Legendary players are hard to replace.',
        rows: big.map(playerRow).join(''), go: 'Trade', ok: () => doTrade(ti, true), back: () => tradeSheet(ti, true) });
      return;
    }
    const r = ST.tradePlayers(ti, tradeSel, tradeOpt);
    if (!r) return;
    tradeSel = []; closeModal(); render();
    if (r !== true) setTimeout(() => playerSheet(r.id), 250);
  }

  // welcome-back summary after time away
  function awaySheet(r) {
    const st = ST.get(), d = ST.dailyState();
    const hrs = r.awaySec >= 3600 ? Math.floor(r.awaySec / 3600) + 'h ' + Math.round((r.awaySec % 3600) / 60) + 'm' : Math.max(1, Math.round(r.awaySec / 60)) + ' min';
    let h = '<div class="pick-h"><div class="eyebrow">Welcome back</div><h2 class="big-title">While you were away</h2><p class="sub">Gone ' + hrs + '.</p></div><div class="awl">';
    const row = (icn, b, i) => '<div class="aw-r">' + ic(icn, 20) + '<span><b>' + b + '</b>' + (i ? '<i>' + i + '</i>' : '') + '</span></div>';
    if (r.bonus) h += row('star', 'Welcome-back bonus: ' + fmt(r.bonus.pucks) + ' pucks', 'An hour of passive income' + (r.bonus.pick ? ', a free Puck Rush, and a ' + ST.ord(r.bonus.pick) + '-round pick' : ' and a free Puck Rush') + '. Good to have you back.');
    if (r.pucks) h += row('puck', fmt(r.pucks) + ' pucks', 'Away earnings: ' + Math.round(ST.AWAY_RATE * 100) + '% of your passive income, up to ' + ST.offlineHours().toFixed(1) + 'h a day');
    if (r.games) {
      const rc = r.rec || { w: 0, l: 0, otl: 0, gf: 0, ga: 0 };
      h += row('season', r.games + ' game' + (r.games > 1 ? 's' : '') + ' played · ' + rc.w + '-' + rc.l + '-' + rc.otl, 'Goals ' + rc.gf + '–' + rc.ga + (r.gamePucks ? ' · +' + fmt(r.gamePucks) + ' pucks from wins' : ''));
      if (r.rank0 && r.rank1) h += row('trophy', 'Standings: ' + ST.ord(r.rank0) + ' → ' + ST.ord(r.rank1), r.rank1 < r.rank0 ? 'Climbing' : r.rank1 > r.rank0 ? 'Slipping' : 'Holding steady');
      if (r.top) h += row('star', esc(r.top.name) + ' +' + r.top.d + ' pts', 'Your hottest player while you were gone');
      if (r.gear) h += row('gear', r.gear + ' piece' + (r.gear > 1 ? 's' : '') + ' of gear dropped', 'Auto-equip on the Team tab puts it on');
      if (r.playoffs) h += row('trophy', 'The playoffs are here', 'Drop the puck on the Season tab when you are ready');
      if (r.missed) h += row('season', 'The season is over', 'You missed the playoffs. A new season is ready.');
    }
    (r.cards || []).forEach(c => { h += row('medal', esc(c.title) + ' · ' + esc(c.name), esc(c.sub)); });
    if (r.ach) h += row('medal', r.ach + ' achievement' + (r.ach > 1 ? 's' : '') + ' to claim', 'On the Trophies tab');
    if (d.ready && d.broke) h += row('season', 'Your daily streak started over', 'A day went by without a claim. Claim today to start a new week.');
    if (r.capped) h += row('season', 'Today’s away games are used up', 'Up to ' + r.cap + ' games a day play while you are away (the Bench boss adds more). They play live whenever the game is open.');
    else if (r.wait === 'playoffs') h += row('trophy', 'Your playoff game is waiting', 'Playoff games never play without you. Drop the puck on the Season tab.');
    else if (r.wait === 'offseason') h += row('season', 'The next season is waiting', 'Nothing plays in the offseason. Start the new season on the Season tab.');
    else if (r.wait === 'held') h += row('season', 'Season 1 is waiting', 'Start it on the Season tab, and the games play on their own from then on.');
    else if (!r.games && !r.pucks) h += row('season', 'Nothing new yet', 'Games keep playing while you are away, up to ' + ST.offlineCap() + ' a day.');
    h += '</div>' + (d.ready ? '<button class="btn primary" data-act="daily">Claim day ' + d.day + ' daily reward</button>' : '<button class="btn primary" data-act="close">Let’s go</button>');
    openModal('<div class="result">' + h + '</div>');
  }
  // prestige: pick Legacy players (one more slot each franchise) to carry into the reset
  // the Franchise pucks a reset pays right now, line by line, and what one more Elite title would add
  function fpBox() {
    const parts = ST.fpParts(), total = ST.fpPreview(), more = ST.fpNextElite();
    return '<div class="fp-box"><div class="fp-tot"><b>+' + total + '</b><span>Franchise pucks if you start a new franchise now</span></div>' +
      '<div class="fp-rows">' + parts.map(([n, v]) => '<span><i>' + esc(n) + '</i><b>+' + v + '</b></span>').join('') + '</div>' +
      '<p class="fp-more">' + ic('trophy', 14) + '<span>Not in a hurry? Stay in Elite and win another title first: it adds <b>+' + more + ' FP</b>, and every Elite title after that pays even more. Once you have an Elite title (or three seasons in Elite), you can start the new franchise at the end of any season.</span></p></div>';
  }
  let prestSel = [];
  function prestigeSheet(keep) {
    if (!keep) prestSel = [];
    const st = ST.get(), list = st.team.roster.filter(p => !p.myth).sort((a, b) => M.overall(b) - M.overall(a));
    let h = sheetHead('Start Franchise ' + ((st.prestige || 0) + 2), 'This ends Franchise ' + ((st.prestige || 0) + 1) + ' and starts a new one in the Rec League.', 'data-act="close"');
    h += fpBox();
    h += '<div class="sec-h in"><h2>Who comes with you?</h2><span class="sec-note">' + prestSel.length + ' / ' + ST.keepLimit() + ' picked</span></div>' +
      '<p class="prest-how">Pick up to ' + ST.keepLimit() + ' Legacy player' + (ST.keepLimit() > 1 ? 's' : '') + '. They come back Legendary, a little above the new roster, with +2 to every attribute. Your Mythicals always come along. Everyone else retires to Franchise history.</p>';
    h += '<div class="prest-list">' + list.map(p => {
      const on = prestSel.indexOf(p.id) >= 0;
      return '<button class="tsel-r' + (on ? ' on' : '') + '" data-psel="' + p.id + '">' + A.portrait(p, st.team, 40, rcol(p)) +
        '<span class="tsel-t"><b>' + esc(p.name) + (p.legacyB ? ' <em class="leg">Legacy +' + p.legacyB + '</em>' : '') + '</b><i>' + p.pos + ' · ' + typeAb(M.typeOf(p).ab) + ' · ' + M.overall(p) + ' ovr · ' + (p.awards || []).length + ' awards</i></span><span class="tsel-c">' + (on ? ic('check', 16) : '') + '</span></button>';
    }).join('') + '</div>';
    h += '<div class="note">What resets: division, season count, pucks, shards, tape, regular gear, picks, facilities, coach skills, achievements, and daily rewards. What stays: Legacy players (as Legendary, starting about 5 Overall above the new roster, with their trophies and +2 every attribute), Hall of Fame gear, traits (off the players, back in the locker), chemistry, your coach, history, trophy case, franchise achievements, jersey, and logo. You can carry one more Legacy player with every new franchise, with no limit.</div>';
    h += '<button class="btn gold big" data-act="doprestige">' + ic('trophy', 16) + ' Start Franchise ' + ((st.prestige || 0) + 2) + ' with ' + prestSel.length + ' Legacy player' + (prestSel.length === 1 ? '' : 's') + '</button>';
    openModal(h);
  }
  function togglePrest(id) { const i = prestSel.indexOf(id); if (i >= 0) prestSel.splice(i, 1); else if (prestSel.length < ST.keepLimit()) prestSel.push(id); const sc = $('#sheet').scrollTop; prestigeSheet(true); $('#sheet').scrollTop = sc; }
  // franchise achievement reward: pick the Hall of Fame gear or the trait
  function fachSheet() {
    const st = ST.get(), o = st.fachOffer; if (!o) return;
    const a = ST.FACH.find(x => x.k === o.k), x = D.XFACTORS.find(y => y.k === o.x), slot = D.GEAR_SLOTS[o.g.kind].find(s => s.k === o.g.slot);
    let h = '<div class="pick-h"><div class="eyebrow">' + esc(a.n) + ' · tier ' + o.tier + '</div><h2 class="big-title">Pick your reward</h2><p class="sub">One or the other. Hall of Fame gear and traits both survive every new franchise.</p></div><div class="picks two">';
    h += '<button class="pick" data-fachpick="gear" style="--rc:' + D.GOLD + '"><span class="pick-art">' + A.gearIcon(o.g.slot, D.GOLD, 44) + '</span><span class="pick-k">Hall of Fame gear</span><b>' + slot.n + (o.g.kind === 'goalie' ? ' (G)' : '') + '</b><i>+' + o.g.p + ' ' + D.ATTR_LABEL[slot.p] + (o.g.s ? ', +' + o.g.s + ' ' + D.ATTR_LABEL[slot.s] : '') + '</i></button>';
    h += '<button class="pick" data-fachpick="trait" style="--rc:' + A.rarityColor(x.r) + '"><span class="pick-art">' + ic('bolt', 44) + '</span><span class="pick-k">Trait</span><b>' + esc(x.n) + '</b><i>' + esc(x.d) + '</i></button></div>';
    openModal('<div class="result">' + h + '</div>', true);
  }
  // weekly daily-reward calendar
  function dailySheet() {
    const d = ST.dailyState(), ready = d.ready;
    dailySeen = true;
    let h = '<div class="pick-h"><div class="eyebrow">Daily rewards</div><h2 class="big-title">' + (ready ? 'Day ' + d.day + ' is ready' : 'Come back tomorrow') + '</h2>' +
      '<p class="sub">Claim once a day. Miss a day and the week starts over. Day 7 is the jackpot.</p></div><div class="dgrid">';
    ST.DAILY.forEach((r, i) => {
      const day = i + 1, today = ready ? day === d.day : false;
      const done = ready ? day < d.day : day <= d.claimed;
      h += '<div class="dcell' + (today ? ' today' : '') + (done ? ' done' : '') + (day === 7 ? ' big' : '') + '"><em>Day ' + day + '</em>' +
        '<span class="dic">' + ic(done ? 'check' : day === 7 ? 'trophy' : ['puck', 'shard', 'bolt', 'gear', 'tape', 'token'][i], day === 7 ? 26 : 20) + '</span>' +
        '<b>' + r.n + '</b><i>' + r.d + '</i></div>';
    });
    h += '</div>' + (ready ? '<button class="btn primary big" data-act="claimdaily">Claim day ' + d.day + '</button>' : '<button class="btn" data-act="close">Close</button>');
    openModal('<div class="result">' + h + '</div>', ready);
  }
  function awardsSheet(c) {
    const st = ST.get(), mine = c.list.filter(a => a.winner.mine).length;
    let h = '<div class="pick-h"><div class="eyebrow">Season ' + c.season + ' · ' + esc(c.divName) + '</div><h2 class="big-title">' + esc(c.result || 'Season over') + '</h2>' +
      '<p class="sub">' + (mine ? 'Your players took ' + mine + ' of ' + c.list.length + ' awards.' : 'No awards for your team this year.') + '</p>' +
      (c.warn ? '<div class="aw-warn">' + ic('flame', 16) + '<span><b>Players win awards, teams win games.</b> Your stars carried a team that missed the playoffs. Spread the training, fix weak lines, and shore up the defense.</span></div>' : '') +
      (c.shards ? '<div class="shardrow">' + ['F', 'D', 'G'].map(k => '<span>' + shardIc(k, 14) + '+' + c.shards[k] + ' ' + k + '</span>').join('') + '<span>' + ic('token', 14) + ' +picks</span></div>' : '') + '</div><div class="awards">';
    c.list.forEach(a => {
      const w = a.winner, p = w.mine ? st.team.roster.find(x => x.id === w.pid) : null;
      h += '<div class="aw' + (w.mine ? ' mine' : '') + '"><span class="aw-ic">' + A.awardIcon(a.k, 22) + '</span><span class="aw-t"><b>' + a.n + (a.voted ? '<em>voted</em>' : '') + '</b>' +
        '<i>' + (w.nat ? flag(w.nat, 13) + ' ' : '') + esc(w.name) + (w.mine ? '' : ' · ' + esc(w.team)) + (w.stat ? ' · ' + esc(w.stat) : '') + '</i>' +
        (a.bonus ? '<i class="fin">Bonus: ' + esc(a.bonus) + '</i>' : '') +
        (a.finalist ? '<i class="fin">Finalist: ' + esc(a.finalist.name) + ' · ' + esc(a.finalist.stat) + '</i>' : '') + '</span>' +
        (p ? A.portrait(p, st.team, 38, rcol(p)) : A.teamBadge(w.team, 30)) + '</div>';
    });
    h += '</div><button class="btn primary" data-act="close">Continue</button>';
    openModal(h, true);
  }

  let cards = [], held = false;
  // while the app catches up on time away, reward and award sheets wait so the welcome-back summary shows first
  function holdSheets(on) { held = !!on; }
  function queueCard(c) {
    if (c.kind === 'awards') cards.unshift(c); else cards.push(c);
    if (cards.length > 4) cards = cards.slice(0, 4);
    maybeSheets();
  }
  function maybeSheets() {
    const st = ST.get();
    if (!st || P.running || modalOpen() || held) return;
    if (cards.length && cards[0].kind === 'awards') { awardsSheet(cards.shift()); return; }
    if (st.fachOffer) { fachSheet(); return; }
    if (st.pending) { pendingSheet(); return; }
    // the first-loss card sends you to Train, so it waits while you are already there (and never interrupts tapping)
    const i = cards.findIndex(c => !(c.kind === 'diag' && tab === 'train'));
    if (i >= 0) { showCard(cards.splice(i, 1)[0]); return; }
    learnNext();
  }
  // ------------------------------------------------------------ first-time tutorials
  // The first time something new turns up (a promotion you can afford, a draft pick, a Legend token, ...) the owner
  // explains it once on a small card with a "Show me" button. At most one card every 25 seconds, never while you are
  // tapping, and never before the day's reward has been shown.
  const LEARN = [
    ['promo', st => { const a = ST.alerts(); return a.promo && Object.keys(a.promo).length > 0; }, 'team', 'A player can be promoted',
      'Promoting moves a player up a rarity (Common, Uncommon, Rare, Epic) and raises their caps, so they can train higher. It costs shards of their type. Look for the star on their tile, tap the player, then tap Promote.'],
    ['pick', st => ST.pickCount() > 0, 'store', 'You have a draft pick',
      'Picks wait in the Store under Draft picks. Use one and your scouts show you a few prospects to choose from. Earlier rounds bring better players, and a 1st-round pick can even be Legendary.'],
    ['gear', st => !!ST.alerts().gear, 'team', 'Better gear in the locker',
      'Gear adds attributes on top of a player’s caps. The skate button on the Team tab (Auto-equip) fits the best piece on everyone in one tap.'],
    ['token', st => (st.legendTokens || 0) > 0, 'team', 'You earned a Legend token',
      'A Legend token makes an Epic player Legendary (open an Epic player’s card), or brings back a retired player (History on the Team tab). They are rare, so spend it on someone you’ll keep.'],
    ['playoffs', st => st.phase === 'playoffs', 'season', 'We made the playoffs',
      'Each round is a series, and nothing plays until you drop the puck on the Season tab. Win the title and we move up a division.'],
    ['offseason', st => st.phase === 'offseason', 'season', 'The off-season',
      'The season is over and nothing is lost: roster, pucks, and gear carry over. Start the next season on the Season tab when you’re ready.'],
    ['ach', st => (st.achClaim || []).length > 0, 'trophies', 'An achievement is ready',
      'Achievements pay out when you claim them on the Trophies tab. Most give a draft pick.'],
    ['scout', st => (st.faTokens || 0) > 0, 'store', 'You got a rescout token',
      'It refreshes the free agents in the Store without watching an ad.'],
    ['legendary', st => st.team.roster.some(p => !p.myth && D.RIDX[p.rarity] === 4), 'team', 'A Legendary player',
      'Legendaries have the highest caps (strengths up to 99) and a trait slot, and they can reroll a tendency for shards. Fully trained and geared, they can pass 99 and become Hall of Famers.'],
    ['myth', st => st.team.roster.some(p => p.myth), 'team', 'A Mythical joined us',
      'Mythicals are one of a kind. They play any position, goal included, never hurt a line’s chemistry, count as every country, and never retire.'],
    ['prestige', st => ST.canPrestige(), 'season', 'You can start a new franchise',
      'Start over in the Rec League against a tougher league, with permanent bonuses and some players carried over. There’s no rush: it stays available every off-season.']
  ];
  const LEARN_TIP = { pick: 'picks', gear: 'gear', playoffs: 'playoffs', offseason: 'offseason', ach: 'ach' };
  let learnAt = Date.now() + 5000, learnT = 0, dailySeen = false;
  function learnLater(ms) { clearTimeout(learnT); learnT = setTimeout(maybeSheets, Math.max(500, ms)); }
  function learnNext() {
    const st = ST.get();
    if (!st || !st.ownerIntro || !ST.pref('ownerTips', true) || drillMode) return;
    if (!st.learn) {
      // clubs that were already a couple of seasons in when tutorials arrived have seen all this
      st.learn = {};
      if ((st.history || []).length >= 2 || (st.prestige || 0) > 0) LEARN.forEach(l => { st.learn[l[0]] = 1; });
      ST.save();
    }
    const next = LEARN.find(l => !st.learn[l[0]] && l[1](st));
    if (!next) return;
    if (ST.dailyState().ready && !dailySeen) return;
    const now = Date.now(), lastTap = tapTimes.length ? performance.now() - tapTimes[tapTimes.length - 1] : 1e9;
    if (now < learnAt) { learnLater(learnAt - now + 50); return; }
    if (lastTap < 3000) { learnLater(3000); return; }
    st.learn[next[0]] = 1;
    if (LEARN_TIP[next[0]]) (st.tipsSeen || (st.tipsSeen = {}))[LEARN_TIP[next[0]]] = 1;
    ST.save();
    learnAt = now + 25000;
    const tipB = $('#ownerTip'); if (tipB) tipB.classList.add('hidden');
    const go = next[2] !== tab;
    openModal('<div class="result owner learn"><div class="own-face">' + ownerFace(72) + '</div><div class="eyebrow">' + esc(st.owner.name) + ' · Owner</div>' +
      '<h2 class="big-title">' + esc(next[3]) + '</h2><p class="sub">' + esc(next[4]) + '</p>' +
      (go ? '<div class="grid2"><button class="btn" data-act="close">Got it</button><button class="btn primary" data-act="learngo" data-tab="' + next[2] + '">Show me</button></div>'
        : '<button class="btn primary" data-act="close">Got it</button>') + '</div>', true);
  }
  function showCard(c) {
    const st = ST.get();
    if (c.kind === 'awards') { awardsSheet(c); return; }
    if (c.kind === 'diag') {
      openModal('<div class="result"><div class="eyebrow bad">First loss</div><h2 class="big-title">' + esc(c.title) + '</h2><p class="sub">' + esc(c.sub) + '</p>' +
        '<div class="grid2"><button class="btn" data-act="close">Later</button><button class="btn primary" data-act="topractice">' + ic('practice', 16) + ' Go to Train</button></div></div>', true);
      return;
    }
    const p = st.team.roster.find(x => x.id === c.pid);
    if (!p) return maybeSheets();
    openModal('<div class="result mcard' + (M.isGold(p) ? ' gold' : '') + '" style="--rc:' + rcol(p) + '"><div class="eyebrow">Milestone</div>' +
      '<div class="mc-face">' + A.portrait(p, st.team, 120, rcol(p)) + '<span class="mc-num">#' + p.num + '</span></div>' +
      '<h2 class="big-title">' + esc(c.title) + '</h2><div class="mc-n">' + flag(p.nat, 16) + ' ' + esc(p.name) + ' · ' + p.pos + '</div>' +
      '<p class="sub">' + esc(c.sub) + (c.rank ? ' ' + ST.ord(c.rank) + ' in career points on this roster.' : '') + '</p>' +
      '<button class="btn primary" data-act="close">Keep going</button></div>', true);
  }

  // ------------------------------------------------------------ kit
  let kitDraft = null;
  const KIT_PRESETS = [['#c8102e', '#ffffff', '#101820'], ['#0b2a5c', '#ffffff', '#c8102e'], ['#0a5c36', '#f2c230', '#0b1a12'], ['#111111', '#f2b400', '#ffffff'],
    ['#f26b1d', '#ffffff', '#0b2a5c'], ['#007b7f', '#111111', '#ffffff'], ['#4b2582', '#f2c230', '#ffffff'], ['#7a1630', '#f1e6d0', '#1a1a1a'], ['#1f6feb', '#ffffff', '#f2b400'], ['#5b6770', '#c8102e', '#ffffff']];
  function awayKit(k) { return Object.assign({}, k, { c1: k.c2, c2: k.c1 }); }
  function kitStage(k) {
    return '<div class="ks-j"><div>' + jerseySVG(k, 104) + '</div><em>Home</em></div>' +
      '<div class="ks-j"><div>' + jerseySVG(awayKit(k), 104) + '</div><em>Away</em></div>' +
      '<div class="ks-j ks-l"><div>' + A.logoSVG(k, 96) + '</div><em>Logo</em></div>';
  }
  function kitPats(k) { return D.PATTERNS.map(p => '<button type="button" class="ktile' + (p === k.pattern ? ' on' : '') + '" data-kpat="' + p + '">' + jerseySVG(Object.assign({}, k, { pattern: p }), 46) + '<em>' + p[0].toUpperCase() + p.slice(1) + '</em></button>').join(''); }
  function kitCrests(k) { return D.CRESTS.map(c => '<button type="button" class="ktile lg' + (c === k.crest ? ' on' : '') + '" data-kcrest="' + c + '" aria-label="' + c + '">' + A.logoSVG(Object.assign({}, k, { crest: c, abbr: '' }), 44) + '</button>').join(''); }
  function kitSheet() {
    const t = ST.get().team;
    if (!kitDraft) kitDraft = { c1: t.c1, c2: t.c2, c3: t.c3, pattern: t.pattern, crest: t.crest, city: t.city, name: t.name, abbr: t.abbr, lstyle: t.lstyle || 'roundel' };
    const k = kitDraft;
    openModal(sheetHead('Jersey + Logo', 'Free, any time. Every change shows up across the game.', 'data-act="kitclose"') +
      '<div class="kit-stage3" id="kitPrev">' + kitStage(k) + '</div>' +
      '<div class="sec-h in"><h2>Club name</h2></div>' +
      '<div class="krow3"><input id="kCity" class="txt" maxlength="14" value="' + esc(k.city) + '" aria-label="City" placeholder="City">' +
      '<input id="kName" class="txt" maxlength="14" value="' + esc(k.name) + '" aria-label="Nickname" placeholder="Nickname">' +
      '<input id="kAbbr" class="txt" maxlength="3" value="' + esc(k.abbr || '') + '" aria-label="Abbreviation" placeholder="ABC"></div>' +
      '<div class="sec-h in"><h2>Colours</h2><button class="btn sm ghost" data-act="kswap">' + ic('swap', 14) + ' Swap primary &amp; secondary</button></div>' +
      '<div class="kpal">' + KIT_PRESETS.map((c, i) => '<button type="button" class="kp" data-kpal="' + i + '" aria-label="Colour set ' + (i + 1) + '">' + c.map(x => '<i style="background:' + x + '"></i>').join('') + '</button>').join('') + '</div>' +
      '<div class="swatches">' + ['c1', 'c2', 'c3'].map((c, i) => '<label class="sw"><input type="color" id="kc_' + c + '" data-kc="' + c + '" value="' + k[c] + '"><em>' + ['Primary', 'Secondary', 'Trim'][i] + '</em></label>').join('') + '</div>' +
      '<div class="sec-h in"><h2>Jersey pattern</h2></div><div class="kgrid" id="kitPats">' + kitPats(k) + '</div>' +
      '<div class="sec-h in"><h2>Logo</h2></div>' +
      '<div class="chips">' + [['roundel', 'Round badge'], ['shield', 'Shield'], ['crest', 'Emblem only']].map(([v, n]) => '<button type="button" class="chip' + (k.lstyle === v ? ' on' : '') + '" data-klogo="' + v + '">' + n + '</button>').join('') + '</div>' +
      '<div class="kgrid lg" id="kitCrests">' + kitCrests(k) + '</div>' +
      '<button class="btn primary" data-act="savekit">Save jersey + logo</button>');
  }
  function kitPreview() {
    if (!kitDraft) return;
    const n = $('#kitPrev'); if (n) n.innerHTML = kitStage(kitDraft);
    const p = $('#kitPats'); if (p) p.innerHTML = kitPats(kitDraft);
    const c = $('#kitCrests'); if (c) c.innerHTML = kitCrests(kitDraft);
  }

  // ------------------------------------------------------------ chrome
  const NAV_IC = { team: 'team', train: 'practice', season: 'season', office: 'office', store: 'store', trophies: 'medal' };
  function chrome() {
    document.querySelectorAll('#nav button').forEach(b => { const i = b.querySelector('i'); if (i && !i.dataset.done) { i.innerHTML = A.icon(NAV_IC[b.dataset.tab], 21); i.dataset.done = '1'; } });
    const t = $('#btnTune'); if (t && !t.dataset.done) { t.innerHTML = ic('cog', 20); t.dataset.done = '1'; }
    if (!$('#artDefs')) { const d = document.createElement('div'); d.id = 'artDefs'; d.innerHTML = A.defs(); document.body.appendChild(d); }
  }
  function header() {
    const st = ST.get(); if (!st) return;
    chrome();
    $('#curPucks').innerHTML = ic('puck', 15) + fmt(st.pucks);
    $('#curRate').textContent = '+' + fmt(ST.passiveRate()) + '/s';
    $('#hdrTeam').innerHTML = esc(st.team.city + ' ' + st.team.name) + (st.supporter ? ' <span class="sup-star" title="Supporter">★</span>' : '');
    $('#hdrDiv').textContent = (st.prestige ? 'F' + (st.prestige + 1) + ' · ' : '') + 'Div ' + st.div + ' · ' + ST.div().n + ' · S' + st.season;
    // record and place, always visible (handy while tapping)
    { const me = ST.teamById('me'), place = ST.sorted().findIndex(t => t.id === 'me') + 1, n = st.standings.length, hr = $('#hdrRec');
      if (hr && me) hr.innerHTML = '<b>' + me.w + '-' + me.l + '-' + me.otl + '</b> · ' + ST.ord(place) + ' of ' + n + (st.phase === 'playoffs' && st.playoff ? ' · playoffs ' + st.playoff.w + '-' + st.playoff.l
        // in a playoff spot (green) or out of one (red)
        : ' · <span class="po-spot ' + (place <= ST.poTeams() ? 'in">in playoff spot' : 'out">out of playoff spot') + '</span>'); }
    // both lines shrink to fit beside the pucks box once translated (long league names in some languages)
    requestAnimationFrame(() => fitText('#hdrDiv, #hdrRec'));
    $('#hdrCrest').innerHTML = A.logoSVG(st.team, 36);
    document.documentElement.style.setProperty('--tc', st.team.c1);
    const act = ST.activeBoosts();
    $('#boosts').innerHTML = act.map(b => { const d = D.BOOSTS.find(x => x.k === b.k); const s = Math.max(0, Math.ceil((b.until - Date.now()) / 1000)); return '<span class="bchip">' + ic('bolt', 12) + d.n + ' <b>' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + '</b></span>'; }).join('');
    $('#boosts').classList.toggle('hidden', !act.length);
    // red dots: something to do on that tab (gear to fit, a promotion, picks to draft, a game to play, rewards)
    const al = ST.alerts();
    ['store', 'season', 'trophies'].forEach(k => {
      const b = document.querySelector('#nav [data-tab=' + k + ']'); if (!b) return;
      b.dataset.badge = al[k] ? (k === 'season' ? '!' : al[k]) : '';
    });
    // playoff banner on every other tab while a game is waiting to be played
    let pb = document.getElementById('poBanner');
    if (!pb) { pb = document.createElement('button'); pb.id = 'poBanner'; pb.className = 'pobanner hidden'; pb.dataset.gotab = 'season'; $('#boosts').after(pb); }
    const lv = G.CLOCK && G.CLOCK.current(), waiting = st.phase === 'playoffs' && st.playoff && !(lv && lv.pre.kind === 'playoff') && tab !== 'season';
    pb.classList.toggle('hidden', !waiting);
    if (waiting) pb.innerHTML = ic('trophy', 16) + '<span>Playoffs · Game ' + (st.playoff.log.length + 1) + ' vs ' + esc(st.playoff.opp ? st.playoff.opp.abbr : '') + ' is waiting. Series ' + st.playoff.w + '–' + st.playoff.l + '</span><b>Play</b>';
  }
  function render() {
    const v = $('#view');
    if (tab === 'train' && P.running) { header(); return; }
    if (tab !== 'train') { stopPractice(); drillMode = false; }
    const keep = v.scrollTop;
    v.innerHTML = tab === 'team' ? renderTeam() : tab === 'train' ? renderTrain() : tab === 'season' ? renderSeason()
      : tab === 'office' ? renderOffice() : tab === 'store' ? renderStore() : renderTrophies();
    v.dataset.tab = tab;
    v.scrollTop = keep;
    if (tab === 'season') liveLoop(); else cancelAnimationFrame(liveRaf);
    if (tab === 'train' && !drillMode) clickLoop();
    const aa = $('#autoAll'); if (aa) aa.addEventListener('change', () => { autoAll = aa.checked; });
    const au = $('#autoUp'); if (au) au.addEventListener('change', () => { ST.setAutoUp(au.checked); });
    header();
    document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    requestAnimationFrame(() => fitText());
    maybeSheets();
  }
  // labels (lineup slots and surnames, the bottom tabs, the rarity ladder, wallet words, attribute names, the header lines)
  // shrink to fit instead of being cut off,
  // in every language and at every text size
  function fitText(sel) {
    document.querySelectorAll(typeof sel === 'string' ? sel : '.gt-slot, .gt-n, #nav button span, .lr b, .wchip i, .attr-n, .hdr-team, #hdrDiv, #hdrRec').forEach(el => {
      el.style.fontSize = '';
      // scrollWidth is rounded, so under the text-size zoom a fraction of a pixel too wide still shows "…": measure the text too
      const rg = document.createRange(); rg.selectNodeContents(el);
      const over = () => el.scrollWidth > el.clientWidth + 0.5 || rg.getBoundingClientRect().width > el.getBoundingClientRect().width + 0.05;
      if (!over()) return;
      let fs = parseFloat(getComputedStyle(el).fontSize); const min = fs * 0.68;
      while (over() && fs > min) { fs -= 0.5; el.style.fontSize = fs + 'px'; }
    });
  }
  function setTab(t) { if (t !== tab) { selSwap = null; editMode = false; } tab = t; render(); const v = $('#view'); if (v) v.scrollTop = 0; }
  function toast(msg, kind) {
    const n = document.createElement('div');
    n.className = 'toast ' + (kind || ''); n.textContent = msg;
    AU(kind === 'win' || kind === 'cup' ? 'win' : kind === 'loss' ? 'loss' : kind === 'claim' || kind === 'promo' || kind === 'gold' || kind === 'ach' || kind === 'milestone' ? 'reward' : 'click');
    $('#toasts').appendChild(n);
    setTimeout(() => { n.style.opacity = '0'; n.style.transition = '.3s'; setTimeout(() => n.remove(), 320); }, 2600);
    const kids = $('#toasts').children; while (kids.length > 3) kids[0].remove();
  }
  function pushFeed(f) { feed.unshift(f); if (feed.length > 60) feed.pop(); }

  // the combo runs down at the same speed wherever you are (another tab, the drill, the app in the background), so
  // leaving the Train tab loses it in the usual time. Only a sheet or toast popping up over the puck itself freezes it,
  // since that is the game interrupting you. Checked ten times a second.
  setInterval(() => {
    const covered = tab === 'train' && !drillMode && !!$('#ckArena') && (modalOpen() || !!($('#toasts') && $('#toasts').children.length));
    P.setPaused(covered);
  }, 100);
  G.UI = {
    render, setTab, header, toast, openModal, closeModal, holdSheets, playerSheet, gearPicker, xfPicker, pendingSheet, historySheet, coachSheet, tuneSheet, savesSheet, popHTML, placePop,
    jerseySVG, crestSVG, KIT_PRESETS, setLook, resetLook, get lookDraft() { return lookDraft; }, pushFeed, stopPractice, startRound, refreshShop, queueCard, maybeSheets, kitSheet, kitPreview, renameSheet,
    coachEditSheet, coachEdit, coachSave, helpSheet, mythSheet, mythView,
    ggBanner, legendFx, titleFx, ownerIntro, ownerTip, introDone, fitText, trainAsk, cleanSheet, confirmOk, confirmBack, altAsk, salvageAsk, salvageAllAsk, tradeUpAsk, fuseAsk, rescoutAsk, get introStep() { return introStep; }, setTextSize, applyTextSize,
    alumniSheet,
    tradeInSheet, tinToggle, tinAll, tinClear, tinKindSet, tinDo,
    boardSheet,
    tradeSheet, fachSheet, resetTuning, draftReveal, draftAllSheet, awaySheet, prestigeSheet, togglePrest, get prestSel() { return prestSel; }, dailySheet, adBreak, toggleTrade, autoTrade, clearTrade, setTradePos, doTrade, clickTap, holdState, locked, arming, modalOpen,
    get kitDraft() { return kitDraft; }, set kitDraft(v) { kitDraft = v; },
    get tab() { return tab; },
    get selSwap() { return selSwap; }, set selSwap(v) { selSwap = v; },
    get editMode() { return editMode; }, set editMode(v) { editMode = v; if (!v) selSwap = null; },
    get drillMode() { return drillMode; }, set drillMode(v) { drillMode = v; },
    get autoAll() { return autoAll; },
    clearFeed() { feed = []; }
  };
})(window.BK = window.BK || {});
