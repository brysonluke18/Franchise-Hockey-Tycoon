/* Franchise Hockey Tycoon — boot, clock and events */
(function (G) {
  'use strict';
  const D = G.DATA, M = G.M, ST = G.ST, UI = G.UI, P = G.PRACTICE, A = G.ART, IAP = G.IAP;
  const $ = s => document.querySelector(s);

  // ---------------------------------------------------------- onboarding
  const kit = { c1: '#c8102e', c2: '#ffffff', c3: '#101820', pattern: 'yoke', crest: 'shield', fav: 'CA', gmode: 'm' };
  function obGender() {
    $('#obGender').innerHTML = [['m', 'Men'], ['f', 'Women'], ['mix', 'Mixed']].map(([v, n]) => '<button type="button" class="chip' + (kit.gmode === v ? ' on' : '') + '" data-obg="' + v + '">' + n + '</button>').join('');
  }
  function obPreview() {
    kit.c1 = $('#c1').value; kit.c2 = $('#c2').value; kit.c3 = $('#c3').value;
    $('#jerseyPrev').innerHTML = UI.jerseySVG(kit, 116);
  }
  function obChips() {
    $('#obPatterns').innerHTML = D.PATTERNS.map(p => '<button type="button" class="chip' + (p === kit.pattern ? ' on' : '') + '" data-pat="' + p + '">' + p[0].toUpperCase() + p.slice(1) + '</button>').join('');
    $('#obCrests').innerHTML = D.CRESTS.map(c => '<button type="button" class="chip crest' + (c === kit.crest ? ' on' : '') + '" data-crest="' + c + '">' + UI.crestSVG(c, 'currentColor', 16) + '</button>').join('');
    $('#obFlag').innerHTML = A.flag(kit.fav, 26);
  }
  function shuffleName() {
    $('#obCity').value = M.pick(D.CITY_BY_NAT[kit.fav] || D.CITIES);
    $('#obName').value = M.pick(D.MASCOTS);
  }
  function initOnboard() {
    const sel = $('#obFav');
    sel.innerHTML = D.NATIONS.filter(n => n.w > 0).sort((a, b) => a.n.localeCompare(b.n)).map(n => '<option value="' + n.c + '"' + (n.c === kit.fav ? ' selected' : '') + '>' + n.n + '</option>').join('');
    sel.addEventListener('change', () => { kit.fav = sel.value; obChips(); shuffleName(); });
    // language first, so everything below reads in it; then men / women / mixed
    const I = G.I18N, ls = $('#obLang');
    if (I && ls) {
      ls.innerHTML = I.LANGS.map(([c, n]) => '<option value="' + c + '"' + (I.lang === c ? ' selected' : '') + '>' + n + '</option>').join('');
      ls.addEventListener('change', () => I.setLang(ls.value));
    }
    obGender();
    obChips(); shuffleName(); obPreview();
    // other save files: a way back to an existing team from the new-team screen
    const others = []; for (let i = 0; i < ST.SLOTS; i++) { const s = i !== ST.curSlot() && ST.slotInfo(i); if (s) others.push([i, s]); }
    const ob = $('#obSlots');
    if (ob && others.length) {
      ob.innerHTML = '<span>Or go back to a saved team</span>' + others.map(([i, s]) => '<button class="btn sm" data-obslot="' + i + '">' + s.city + ' ' + s.name + ' · Div ' + s.div + '</button>').join('');
      ob.addEventListener('click', e => { const b = e.target.closest('[data-obslot]'); if (b && ST.useSlot(+b.dataset.obslot)) location.reload(); });
    }
    ['c1', 'c2', 'c3'].forEach(id => $('#' + id).addEventListener('input', obPreview));
    $('#obShuffle').addEventListener('click', shuffleName);
    $('#obStart').addEventListener('click', () => {
      const city = ($('#obCity').value || 'Harbor').trim().slice(0, 14);
      const name = ($('#obName').value || 'Club').trim().slice(0, 14);
      ST.newGame({ city, name, abbr: (city.replace(/[^A-Za-z]/g, '').slice(0, 3) || 'HAR').toUpperCase(), c1: kit.c1, c2: kit.c2, c3: kit.c3, pattern: kit.pattern, crest: kit.crest, fav: kit.fav, gmode: kit.gmode });
      enterApp();
      if (IAP) IAP.sync(false);   // unlocks already bought on this store account come with you to a new club
    });
    document.addEventListener('click', e => {
      if (!$('#app').classList.contains('hidden')) return;
      const pat = e.target.closest('[data-pat]'); if (pat) { kit.pattern = pat.dataset.pat; obChips(); obPreview(); }
      const cr = e.target.closest('[data-crest]'); if (cr) { kit.crest = cr.dataset.crest; obChips(); obPreview(); }
      const gb = e.target.closest('[data-obg]'); if (gb) { kit.gmode = gb.dataset.obg; obGender(); }
    });
  }
  // r: what happened while you were away (catchUp), shown first, before any reward sheets it queued
  function enterApp(r) {
    $('#onboard').classList.add('hidden');
    $('#app').classList.remove('hidden');
    UI.applyTextSize();
    const dailyReady = ST.checkDaily();
    UI.render();
    startClock();
    const st = ST.get();
    // a brand-new club meets the owner first; everyone else gets a short tip from them
    if (st && st.owner && !st.ownerIntro) { UI.holdSheets(false); setTimeout(() => UI.ownerIntro(0), 400); return; }
    away(r);
    setTimeout(() => UI.ownerTip(), 2500);
    if (dailyReady && !awayShown) setTimeout(() => { if (!UI.modalOpen()) UI.dailySheet(); }, 1200);
  }
  // the welcome-back summary after 5+ minutes away (or any games played) comes first; award, milestone and reward
  // sheets from the catch-up wait behind it (UI.holdSheets) and follow once it is closed. Its button claims the daily reward.
  let awayShown = false;
  function away(r) {
    awayShown = !!(r && (r.games || r.awaySec >= 300)) && !UI.modalOpen();
    if (awayShown) UI.awaySheet(r);
    UI.holdSheets(false);
    if (!awayShown) UI.maybeSheets();
  }

  // ---------------------------------------------------------- clock
  // each regular-season game is simulated when its window opens, played out on the
  // Season panel, and its result lands when the window closes
  let clock = 0, live = null, livePO = null, lastTick = 0, hdrAt = 0;
  G.CLOCK = { current: () => livePO || live };
  function startClock() { if (clock) clearInterval(clock); lastTick = Date.now(); clock = setInterval(step, 250); }
  function step() {
    const st = ST.get(); if (!st) return;
    // hidden: everything waits for the away catch-up on return (browsers run background timers unevenly)
    if (document.hidden) return;
    const now = Date.now();
    // the clock stood still for a while without the page ever reporting it was hidden (an iPhone app put to sleep, a
    // locked phone, a laptop lid): that was time away too, so it gets the away catch-up instead of a single game
    if (lastTick && now - lastTick > 15000) { comeBack(); return; }
    ST.tickPassive(Math.min(5, (now - lastTick) / 1000));
    lastTick = now;
    if (now - hdrAt > 1000) { hdrAt = now; UI.header(); }
    if (livePO) { watchGG(livePO, null); if (now - livePO.start >= livePO.dur + 1200) finishPlayoffGame(); return; }
    if (st.phase !== 'season') { live = null; paintTick(0, 0); return; }
    if (st.held) { live = null; paintTick(0, 0); return; }   // a new club: season 1 waits for the Start button
    const iv = D.TUNING.gameIntervalSec * 1000;
    if (!live || live.pre.idx !== st.gameIndex || live.pre.season !== st.season) {
      const pre = ST.prepareGame();
      live = pre ? { pre, start: st.lastTick || now, dur: iv } : null;
      if (UI.tab === 'season') UI.render();
    }
    if (!live) { ST.playNextGame(); UI.render(); return; }
    live.dur = iv;
    const since = now - (st.lastTick || now);
    watchGG(live, since / iv);
    if (since >= iv) commitLive();
    else paintTick(since / iv, Math.ceil((iv - since) / 1000));
  }
  // a goalie goal gets a banner on every screen the moment it goes in on the live clock
  function watchGG(lv, frac) {
    const pre = lv.pre, tl = pre && pre.tl; if (!tl || lv.ggShown) return;
    const g = tl.ev.find(e => e.tag === 'gg' && e.s === 'a'); if (!g) { lv.ggShown = true; return; }
    let min;
    if (pre.kind === 'playoff') min = G.LIVE.playoffClock(Date.now() - lv.start, lv.dur, pre.res.ot).min;
    else min = tl.total * Math.min(1, frac);
    if (min >= g.t) { lv.ggShown = true; UI.ggBanner(g.scId); }
  }
  function commitLive() {
    const st = ST.get();
    const out = ST.commitGame(live && live.pre);
    st.lastTick = Date.now();
    live = null;
    if (out) UI.pushFeed(out);
    if (UI.tab === 'season' || UI.tab === 'team') UI.render();
    UI.header();
  }
  function paintTick(frac, secs) {
    const b = $('#tickBar'), t = $('#tickTxt');
    if (b) b.style.width = (frac * 100).toFixed(1) + '%';
    if (t) t.textContent = secs ? secs + 's' : '';
  }
  function startPlayoffGame() {
    if (livePO) return;
    const pre = ST.preparePlayoff();
    if (!pre) return;
    livePO = { pre, start: Date.now(), dur: D.TUNING.playoffGameSec * 1000 };
    UI.render();
  }
  function finishPlayoffGame() {
    const pre = livePO.pre;
    livePO = null;
    const out = ST.commitPlayoff(pre);
    if (out) {
      let msg = (out.win ? 'W ' : 'L ') + out.gf + '–' + out.ga + (out.ot ? ' OT' : '');
      if (out.champion) { msg = '🏆 Champions! ' + msg; UI.titleFx(); } else if (out.eliminated) msg += ' — eliminated'; else if (out.seriesDone) msg += ' — series won';
      UI.toast(msg, out.win ? 'win' : 'loss');
    }
    UI.render();
  }

  // ---------------------------------------------------------- away and back
  // leaving saves the moment you left and schedules the phone notifications; coming back plays the banked games
  // (ST.catchUp) and shows the welcome-back summary. Several signals can report the same return, so a second one
  // within two seconds is ignored.
  const NOTICES = { schedule() {}, cancel() {} };
  let isAway = false, backAt = 0;
  function goAway() {
    const st = ST.get(); if (!st || isAway) return;
    isAway = true;
    stopHold(); UI.stopPractice(); st.lastSeen = Date.now(); ST.save(); NOTICES.schedule();
  }
  function comeBack() {
    const st = ST.get(); if (!st) return;
    const now = Date.now();
    isAway = false; lastTick = now;
    if (now - backAt < 2000) return;
    backAt = now;
    NOTICES.cancel(); live = null;
    UI.holdSheets(true); const r = ST.catchUp(); const dr = ST.checkDaily(); UI.render(); away(r);
    if (dr && !awayShown) setTimeout(() => { if (!UI.modalOpen()) UI.dailySheet(); }, 1200);
  }

  // ---------------------------------------------------------- taps that must feel instant
  function onPointer(e) {
    const g = e.target.closest('.golden');
    if (g) { e.preventDefault(); UI.clickTap(e.clientX, e.clientY, true); return; }
    const pk = e.target.closest('#ckArena');
    if (pk) {
      e.preventDefault(); UI.clickTap(e.clientX, e.clientY, false);
      // hold-to-tap ($0.99 unlock): keep a finger down and it taps twice a second, multiplier capped at 2.5x
      const st = ST.get();
      if (st && st.holdTap) { stopHold(); hold = { x: e.clientX, y: e.clientY, t: setTimeout(() => { hold.i = setInterval(() => UI.clickTap(hold.x, hold.y, false, true), 500); UI.holdState(true); }, 450) }; }
    }
  }
  let hold = null;
  function stopHold() { if (hold) { clearTimeout(hold.t); clearInterval(hold.i); hold = null; UI.holdState(false); } }
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => document.addEventListener(t, stopHold));
  document.addEventListener('pointermove', e => { if (hold) { const ar = e.target.closest && e.target.closest('#ckArena'); if (ar) { hold.x = e.clientX; hold.y = e.clientY; } else stopHold(); } });
  document.addEventListener('visibilitychange', stopHold);

  // ---------------------------------------------------------- events
  function onClick(e) {
    const st = ST.get();
    const T = e.target;
    if (!st || T.closest('#ckArena') || T.closest('.golden')) return;
    // reward and results sheets cannot be tapped past, and ignore taps for a moment after opening
    if (T.closest('#sheet') && UI.arming()) return;
    if (T.id === 'modal') { if (!UI.locked()) UI.closeModal(); return; }

    const gt = T.closest('[data-gotab]'); if (gt) { UI.setTab(gt.dataset.gotab); return; }
    const tab = T.closest('#nav button');
    if (tab) { UI.setTab(tab.dataset.tab); return; }
    if (T.closest('#btnTune')) { UI.tuneSheet(); return; }
    const sl = T.closest('[data-slot]'); if (sl) { if (ST.useSlot(+sl.dataset.slot)) location.reload(); return; }
    const sd = T.closest('[data-slotdel]');
    if (sd) {
      const i = +sd.dataset.slotdel;
      if (!sd.dataset.sure) { sd.dataset.sure = '1'; sd.textContent = 'Tap again to delete'; sd.classList.add('danger'); return; }
      const cur = i === ST.curSlot(); ST.deleteSlot(i); if (cur) location.reload(); else UI.savesSheet(); return;
    }

    const kp = T.closest('[data-kpat]'), kc = T.closest('[data-kcrest]'), kpal = T.closest('[data-kpal]'), klg = T.closest('[data-klogo]'), ksw = T.closest('[data-act="kswap"]');
    if ((kp || kc || kpal || klg || ksw) && UI.kitDraft) {
      const k = UI.kitDraft;
      k.city = $('#kCity').value; k.name = $('#kName').value; k.abbr = $('#kAbbr').value;
      if (kp) k.pattern = kp.dataset.kpat;
      else if (kc) k.crest = kc.dataset.kcrest;
      else if (klg) k.lstyle = klg.dataset.klogo;
      else if (ksw) { const c = k.c1; k.c1 = k.c2; k.c2 = c; }
      else { const c = UI.KIT_PRESETS[+kpal.dataset.kpal]; k.c1 = c[0]; k.c2 = c[1]; k.c3 = c[2]; }
      const sc = document.querySelector('#sheet').scrollTop; UI.kitSheet(); document.querySelector('#sheet').scrollTop = sc; return;
    }

    const el = sel => T.closest(sel);
    let x;
    if ((x = el('[data-fuse]'))) { UI.fuseAsk(x.dataset.fuse); return; }
    if ((x = el('[data-trade]'))) { UI.tradeSheet(+x.dataset.trade); return; }
    if ((x = el('[data-farescout]'))) {
      if (x.dataset.farescout === 'token') { if (ST.faRescout('token')) UI.render(); }
      else UI.adBreak(3, () => { ST.faRescout('ad'); UI.closeModal(); UI.render(); });
      return;
    }
    if ((x = el('[data-cedit]'))) { UI.coachEdit(x.dataset.cedit, x.dataset.val); return; }
    if ((x = el('[data-tin]'))) { UI.tinToggle(x.dataset.tin); return; }
    if ((x = el('[data-tinall]'))) { UI.tinAll(x.dataset.tinall); return; }
    if ((x = el('[data-tinclear]'))) { UI.tinClear(); return; }
    if ((x = el('[data-tinkind]'))) { UI.tinKindSet(x.dataset.tinkind); return; }
    if ((x = el('[data-dotin]'))) { UI.tinDo(); return; }
    if ((x = el('[data-batch]'))) { ST.batchTrade(+x.dataset.batch); UI.render(); UI.header(); return; }
    if ((x = el('[data-lock]'))) { ST.toggleLock(x.dataset.lock); UI.playerSheet(x.dataset.lock); UI.render(); return; }
    if ((x = el('[data-fach]'))) { if (ST.offerFach(x.dataset.fach)) UI.fachSheet(); return; }
    if ((x = el('[data-fachpick]'))) { if (ST.takeFach(x.dataset.fachpick)) { UI.closeModal(); UI.render(); } return; }
    if ((x = el('[data-psel]'))) { UI.togglePrest(x.dataset.psel); return; }
    if ((x = el('[data-tauto]'))) { UI.autoTrade(+x.dataset.tauto); return; }
    if ((x = el('[data-tclear]'))) { UI.clearTrade(+x.dataset.tclear); return; }
    if ((x = el('[data-tpos]'))) { UI.setTradePos(+x.dataset.ti, x.dataset.tpos); return; }
    if ((x = el('[data-tsel]'))) { UI.toggleTrade(+x.dataset.ti, x.dataset.tsel); return; }
    if ((x = el('[data-dotrade]'))) { UI.doTrade(+x.dataset.dotrade); return; }
    if ((x = el('[data-draft]'))) { if (ST.openBoard(+x.dataset.draft)) { UI.render(); UI.boardSheet(); } return; }
    if ((x = el('[data-board]'))) { const r = ST.chooseBoard(+x.dataset.board); if (r) { UI.render(); UI.draftReveal(r); } return; }
    if ((x = el('[data-fa]'))) { if (ST.signAgent(+x.dataset.fa)) UI.render(); return; }
    if ((x = el('[data-salvall]'))) { UI.salvageAllAsk(x.dataset.salvall); return; }
    if ((x = el('[data-tradeup]'))) { UI.tradeUpAsk(x.dataset.tradeup); return; }
    if ((x = el('[data-freeboost]'))) { if (ST.freeBoost(x.dataset.freeboost)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-boost]'))) { if (ST.activateBoost(x.dataset.boost)) UI.render(); return; }
    if ((x = el('[data-claim]'))) { ST.claimAch(+x.dataset.claim); UI.render(); return; }
    if ((x = el('[data-altdrop]'))) { if (ST.setLead(x.dataset.pid, 'A', x.dataset.altdrop)) { UI.playerSheet(x.dataset.pid); UI.render(); } return; }
    if ((x = el('[data-altback]'))) { UI.playerSheet(x.dataset.altback); return; }
    if ((x = el('[data-lead]'))) {
      if (x.dataset.lead === 'A') { UI.altAsk(x.dataset.pid); return; }
      if (ST.setLead(x.dataset.pid, x.dataset.lead)) { UI.playerSheet(x.dataset.pid); UI.render(); } return;
    }
    if ((x = el('[data-gender]'))) {
      if (ST.setGender(x.dataset.pid, x.dataset.gender)) {
        const p = st.team.roster.find(q => q.id === x.dataset.pid);
        if (UI.lookDraft && p) { if (p.g === 'f') UI.lookDraft.beard = 'none'; }
        document.querySelectorAll('[data-gender]').forEach(b => b.classList.toggle('on', b.dataset.gender === x.dataset.gender));
        if (UI.lookDraft) UI.setLook('beard', UI.lookDraft.beard || 'none');
        UI.render();
      }
      return;
    }
    if ((x = el('[data-buypick]'))) { if (ST.buyPick(+x.dataset.buypick)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-s2p]'))) { if (ST.shardsToPick(x.dataset.s2p)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-tsize]'))) { UI.setTextSize(x.dataset.tsize); UI.tuneSheet(); return; }
    if ((x = el('[data-gmode]'))) { ST.setGenderMode(x.dataset.gmode); UI.tuneSheet(); return; }
    if ((x = el('[data-lang]'))) { if (G.I18N) G.I18N.setLang(x.dataset.lang); UI.tuneSheet(); return; }
    if ((x = el('[data-style]'))) { ST.setStyle(x.dataset.style); UI.coachSheet(); return; }

    // player tiles: open the card, or select and swap in Edit lines
    if ((x = el('[data-p]'))) {
      const id = x.dataset.p;
      if (UI.editMode && UI.tab === 'team') {
        if (!UI.selSwap) UI.selSwap = id;
        else if (UI.selSwap === id) UI.selSwap = null;
        else if (ST.canSwap(UI.selSwap, id)) { ST.lineupSwap(UI.selSwap, id); UI.selSwap = null; }
        else UI.selSwap = id;
        UI.render(); return;
      }
      UI.playerSheet(id); return;
    }

    if ((x = el('[data-act]'))) {
      const a = x.dataset.act;
      switch (a) {
        case 'close': UI.closeModal(); return;
        case 'back': UI.playerSheet(x.dataset.pid); return;
        case 'history': UI.historySheet(); return;
        case 'coach': UI.coachSheet(); return;
        case 'editlines': UI.editMode = !UI.editMode; UI.render(); return;
        case 'autotrain': UI.trainAsk(); return;
        case 'autoequip': { const n = ST.autoEquip(UI.autoAll); UI.toast(n ? 'Equipped ' + n + ' piece' + (n > 1 ? 's' : '') + ', best gear to best players' : 'Nothing to change: everyone already has their best available gear'); UI.render(); return; }
        case 'nextseason': ST.beginNextSeason(); UI.clearFeed(); UI.render(); return;
        case 'startseason': st.held = false; st.lastTick = Date.now(); ST.save(); UI.render(); return;
        case 'playoffgame': startPlayoffGame(); return;
        case 'drill': UI.drillMode = true; UI.render(); return;
        case 'drillback': UI.drillMode = false; UI.render(); return;
        case 'startround': UI.startRound(); return;
        case 'again': UI.closeModal(); UI.render(); setTimeout(UI.startRound, 60); return;
        case 'spend': UI.closeModal(); UI.drillMode = false; UI.setTab('team'); return;
        case 'topractice': UI.closeModal(); UI.setTab('train'); return;
        case 'learngo': UI.closeModal(); UI.setTab(x.dataset.tab); return;
        case 'film': if (ST.filmLeft()) UI.adBreak(5, () => { const v = ST.claimFilm(); UI.closeModal(); if (v) ST.toast('Film session: +' + ST.fmt(v) + ' pucks', 'claim'); UI.render(); }); return;
        case 'tobench': UI.closeModal(); UI.setTab('team'); setTimeout(() => { const b = document.querySelector('.bgrid'); if (b) b.scrollIntoView({ block: 'center' }); }, 50); return;
        case 'demo': if (!st.dev) return; ST.setDemo(!st.demo); st.lastTick = Date.now(); live = null; UI.render(); return;
        case 'rescout': { const pid = x.dataset.pid, rd = +x.dataset.round; UI.rescoutAsk(pid, () => UI.adBreak(3, () => { const r = ST.rescout(pid, rd); UI.render(); if (r) UI.draftReveal(r); else UI.closeModal(); })); return; }
        case 'devmode': st.dev = !st.dev; if (!st.dev) { UI.resetTuning(); if (st.demo) { ST.setDemo(false); st.lastTick = Date.now(); live = null; } } ST.save(); UI.tuneSheet(); UI.render(); return;
        case 'draftall': { const out = []; if (st.board) { const d0 = ST.chooseBoard(ST.scoutPick(st.board)); if (d0) out.push(d0); } for (let r = 1; r <= 7; r++) while (st.picks && st.picks[r] > 0) { const d = ST.autoDraft(r); if (!d) break; out.push(d); } UI.render(); if (out.length) UI.draftAllSheet(out); return; }
        case 'board': UI.boardSheet(); return;
        case 'boardrescout': UI.adBreak(3, () => { ST.rescoutBoard(); UI.boardSheet(); }); return;
        case 'prestige': UI.prestigeSheet(); return;
        case 'doprestige':
          if (x.dataset.sure) { if (ST.prestige(UI.prestSel)) { UI.closeModal(); const tb = document.querySelector('[data-tab=team]'); if (tb) tb.click(); else UI.render(); UI.header(); } }
          else { x.dataset.sure = '1'; x.textContent = 'Tap again to start the new franchise'; }
          return;
        case 'daily': UI.dailySheet(); return;
        case 'claimdaily': ST.claimDaily(); UI.closeModal(); UI.render(); UI.header(); setTimeout(() => UI.maybeSheets(), 300); return;
        case 'lookreset': UI.resetLook(); return;
        case 'poinstant': if (!livePO && st.phase === 'playoffs') { startPlayoffGame(); if (livePO) finishPlayoffGame(); } return;
        case 'poskip': if (livePO) finishPlayoffGame(); return;
        case 'skip': if (st.dev && st.phase === 'season') { if (!live) step(); if (live) commitLive(); } return;
        case 'devgrant': if (!st.dev) return; ST.devGrant(); UI.closeModal(); UI.render(); return;
        case 'hint': st.hintClosed = true; ST.save(); UI.render(); return;
        case 'cleanlocker': UI.cleanSheet(); return;
        case 'cleanconfirm': ST.cleanLocker(); UI.closeModal(); UI.render(); return;
        case 'cfok': UI.confirmOk(); return;
        case 'cfback': UI.confirmBack(); return;
        case 'sfx': if (G.AUDIO) G.AUDIO.setSfx(!G.AUDIO.sfx); UI.tuneSheet(); return;
        case 'music': if (G.AUDIO) G.AUDIO.setMusic(!G.AUDIO.music); UI.tuneSheet(); return;
        case 'horn': if (G.AUDIO) G.AUDIO.setHorn(!G.AUDIO.horn); UI.tuneSheet(); return;
        case 'npref': ST.setPref(x.dataset.k, !ST.pref(x.dataset.k, true)); if (ST.pref(x.dataset.k, true) && G.NOTIFY) G.NOTIFY.ask(); UI.tuneSheet(); return;
        case 'ownertips': ST.setPref('ownerTips', !ST.pref('ownerTips', true)); UI.tuneSheet(); return;
        case 'intronext': UI.ownerIntro(UI.introStep + 1); return;
        case 'introskip': case 'introdone':
          UI.introDone(); UI.render(); if (G.NOTIFY) setTimeout(G.NOTIFY.ask, 800);
          // then day 1 of the daily rewards
          if (ST.checkDaily()) setTimeout(() => { if (!UI.modalOpen()) UI.dailySheet(); }, 900);
          return;
        case 'tipclose': { const t = $('#ownerTip'); if (t) t.classList.add('hidden'); return; }
        case 'kit': UI.kitDraft = null; UI.kitSheet(); return;
        case 'saves': UI.savesSheet(); return;
        case 'tradein': UI.tradeInSheet(); return;
        case 'help': UI.helpSheet(); return;
        case 'myths': UI.mythSheet(); return;
        case 'coachedit': UI.coachEditSheet(); return;
        case 'coachsave': UI.coachSave(); return;
        case 'chemnotes': st.showChem = !st.showChem; ST.save(); UI.render(); return;
        case 'kitclose': UI.kitDraft = null; UI.closeModal(); return;
        case 'savekit': {
          const k = UI.kitDraft, t = st.team;
          k.city = ($('#kCity').value || t.city).trim().slice(0, 14);
          k.name = ($('#kName').value || t.name).trim().slice(0, 14);
          k.abbr = (($('#kAbbr').value || t.abbr).replace(/[^A-Za-z0-9]/g, '').slice(0, 3) || t.abbr).toUpperCase();
          Object.assign(t, { c1: k.c1, c2: k.c2, c3: k.c3, pattern: k.pattern, crest: k.crest, city: k.city, name: k.name, abbr: k.abbr, lstyle: k.lstyle });
          const me = ST.teamById('me'); if (me) { me.name = k.city + ' ' + k.name; me.abbr = k.abbr; }
          UI.kitDraft = null; ST.save(); UI.closeModal(); UI.render(); return;
        }
        case 'reroll': ST.rerollPick(); UI.pendingSheet(); return;
        case 'supporter':
          if (IAP && IAP.available()) { IAP.buy('supporter'); return; }
          if (!x.dataset.sure) { x.dataset.sure = '1'; x.textContent = 'Tap again: $0.99 (demo)'; return; }
          st.supporter = true; ST.save(); UI.render(); UI.header(); return;
        case 'restore': if (IAP) IAP.restore(); return;
        case 'privacy': if (G.ADS && G.ADS.privacyForm) G.ADS.privacyForm(); return;
        case 'wipe':
          if (x.dataset.sure) { ST.wipe(); location.reload(); }
          else { x.dataset.sure = '1'; x.textContent = 'Tap again to delete everything'; x.classList.add('danger'); }
          return;
        case 'savename': {
          const p = st.team.roster.find(q => q.id === x.dataset.pid);
          if (UI.lookDraft) p.look = Object.assign({}, UI.lookDraft);
          const v = ($('#rnName').value || '').trim(), n = parseInt($('#rnNum').value, 10);
          if (v) p.name = v.slice(0, 22);
          if (n >= 1 && n <= 99 && n !== p.num) { const clash = st.team.roster.find(q => q.num === n && q.id !== p.id); if (clash) clash.num = p.num; p.num = n; }
          ST.save(); UI.playerSheet(p.id); UI.render(); return;
        }
      }
    }

    if ((x = el('[data-trainmax]'))) { UI.trainAsk(x.dataset.trainmax); return; }
    if ((x = el('[data-trainback]'))) { UI.playerSheet(x.dataset.trainback); return; }
    if ((x = el('[data-trainok]'))) {
      const id = x.dataset.trainok === 'all' ? null : x.dataset.trainok, r = ST.autoTrain(id);
      UI.toast(r.n ? (id ? '' : 'Auto-train: ') + r.n + ' upgrade' + (r.n > 1 ? 's' : '') + ' for ' + ST.fmt(r.spent) + ' pucks' : 'Nothing affordable to train');
      if (id) UI.playerSheet(id); else UI.closeModal();
      UI.header(); UI.render(); return;
    }
    if ((x = el('[data-trainall]'))) { const p = st.team.roster.find(q => q.id === x.dataset.trainall); M.attrKeys(p).forEach(k => ST.spendUpgrade(p.id, k)); UI.playerSheet(p.id); UI.render(); return; }
    if ((x = el('[data-up]'))) { if (ST.spendUpgrade(x.dataset.pid, x.dataset.up)) { UI.playerSheet(x.dataset.pid); UI.header(); } return; }
    if ((x = el('[data-look]'))) { UI.setLook(x.dataset.look, x.dataset.val); return; }
    if ((x = el('[data-buyshard]'))) { if (ST.buyShards(x.dataset.buyshard)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-bringback]'))) {
      if (x.dataset.sure) { const sc = $('#sheet').scrollTop; if (ST.bringBack(x.dataset.bringback)) { UI.historySheet(); $('#sheet').scrollTop = sc; UI.render(); } }
      else { if ((st.legendTokens || 0) < 1) { x.textContent = 'Needs a Legend token'; return; } x.dataset.sure = '1'; x.textContent = 'Tap again to use 1 Legend token'; }
      return;
    }
    // paid items: in the phone apps the store's own sheet confirms and charges (IAP); in a browser it is a free demo
    if ((x = el('[data-holdbuy]'))) {
      if (IAP && IAP.available()) { IAP.buy('holdtap'); return; }
      if (x.dataset.sure) { st.holdTap = true; ST.save(); ST.toast('Hold to tap unlocked. Keep a finger on the ice.', 'gold'); UI.render(); }
      else { x.dataset.sure = '1'; x.textContent = 'Confirm $0.99 (demo)'; }
      return;
    }
    if ((x = el('[data-tokbuy]'))) {
      const pid = $('#sheet') && $('#sheet').dataset.pid, after = () => { if (pid && UI.modalOpen()) UI.playerSheet(pid); else UI.render(); };
      if (IAP && IAP.available()) { IAP.buy('tokens5', after); return; }
      if (x.dataset.sure) { ST.buyTokens(); after(); }
      else { x.dataset.sure = '1'; x.textContent = 'Confirm $0.99 (demo)'; }
      return;
    }
    if ((x = el('[data-legbuy]'))) {
      if (x.dataset.sure) { if (ST.buyLegend(x.dataset.legbuy)) { UI.playerSheet(x.dataset.legbuy); UI.render(); } }
      else { x.dataset.sure = '1'; x.textContent = 'Tap again to spend ' + ST.LEGEND_COST + ' token' + (ST.LEGEND_COST > 1 ? 's' : ''); }
      return;
    }
    if ((x = el('[data-promote]'))) { if (ST.promote(x.dataset.promote)) UI.playerSheet(x.dataset.promote); return; }
    if ((x = el('[data-gslot]'))) { UI.gearPicker(x.dataset.pid, x.dataset.gslot); return; }
    if ((x = el('[data-equip]'))) { ST.equip(x.dataset.pid, x.dataset.equip); UI.playerSheet(x.dataset.pid); UI.render(); return; }
    if ((x = el('[data-unequip]'))) { ST.unequip(x.dataset.pid, x.dataset.unequip); UI.playerSheet(x.dataset.pid); UI.render(); return; }
    if ((x = el('[data-salv]'))) { const pid = x.dataset.pid, slot = x.dataset.gs; UI.salvageAsk(x.dataset.salv, () => UI.gearPicker(pid, slot)); return; }
    if ((x = el('[data-mythpick]'))) { if (!x.dataset.sure) { x.dataset.sure = '1'; x.textContent = 'Tap again'; return; } const p = ST.buyMythPick(); if (p) { UI.render(); UI.header(); UI.playerSheet(p.id); } return; }
    if ((x = el('[data-legacy]'))) { if (ST.buyLegacy(x.dataset.legacy)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-alum]'))) { UI.alumniSheet(x.dataset.alum); return; }
    if ((x = el('[data-mythview]'))) { UI.mythView(x.dataset.mythview); return; }
    if ((x = el('[data-swap]'))) { if (ST.swapShards(x.dataset.swap[0], x.dataset.swap[1])) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-retend]'))) { if (ST.rerollTend(x.dataset.retend, +x.dataset.ti)) { UI.playerSheet(x.dataset.retend); UI.header(); } return; }
    if ((x = el('[data-glevel]'))) {
      const g = ST.findGear(x.dataset.glevel);
      const owner = g && st.team.roster.find(p => Object.keys(p.gear).some(k => p.gear[k] && p.gear[k].id === g.id));
      if (ST.levelGear(x.dataset.glevel) && owner) UI.playerSheet(owner.id);
      return;
    }
    if ((x = el('[data-setxf]'))) { ST.setXF(x.dataset.pid, x.dataset.setxf, +x.dataset.xslot || 1); UI.playerSheet(x.dataset.pid); return; }
    if ((x = el('[data-xf]'))) { UI.xfPicker(x.dataset.xf, +x.dataset.xslot || 1); return; }
    if ((x = el('[data-rename]'))) { UI.renameSheet(x.dataset.rename, x.dataset.focus); return; }
    if ((x = el('[data-take]'))) { ST.takePick(+x.dataset.take); UI.closeModal(); UI.render(); return; }
    if ((x = el('[data-nat]'))) { ST.takeChampionPack(x.dataset.nat); UI.closeModal(); UI.render(); return; }
    if ((x = el('[data-shop]'))) {
      const it = st.shop[+x.dataset.shop];
      if (!it || it.sold || st.pucks < it.cost) return;
      st.pucks -= it.cost; it.sold = true; st.gear.push(it.g);
      ST.toast('Bought ' + M.gearName(it.g) + '. It is in your locker; Auto-equip on the Team tab will fit it.', 'win'); ST.save(); UI.render();
      return;
    }
    if ((x = el('[data-tape]'))) { if (st.tape < 40) return; st.tape -= 40; st.shards[x.dataset.tape] += 5; ST.save(); UI.render(); return; }
    if ((x = el('[data-ascrap]'))) { ST.setAutoScrap(+x.dataset.ascrap); UI.render(); return; }
    if ((x = el('[data-fac]'))) { if (ST.buildFac(x.dataset.fac)) { UI.render(); UI.header(); } return; }
    if ((x = el('[data-coach]'))) { if (ST.upgradeCoach(x.dataset.coach)) UI.coachSheet(); return; }
  }

  function onInput(e) {
    const kc = e.target.closest('[data-kc]');
    if (kc && UI.kitDraft) { UI.kitDraft[kc.dataset.kc] = kc.value; UI.kitPreview(); return; }
    if (e.target.id === 'kAbbr' && UI.kitDraft) { UI.kitDraft.abbr = e.target.value; const n = document.getElementById('kitPrev'); if (n) UI.kitPreview(); return; }
    if (e.target.id === 'rnNum') {
      const n = parseInt(e.target.value, 10), j = document.querySelector('.rename-jersey');
      if (j) j.innerHTML = UI.jerseySVG(ST.get().team, 92, n >= 1 && n <= 99 ? n : '');
      return;
    }
    if (e.target.id === 'audVol' && G.AUDIO) { G.AUDIO.setVol(e.target.value); return; }
    const t = e.target.closest('[data-tune]');
    if (!t) return;
    D.TUNING[t.dataset.tune] = parseFloat(t.value);
    const o = document.getElementById('tv_' + t.dataset.tune); if (o) o.textContent = D.TUNING[t.dataset.tune];
  }

  // ---------------------------------------------------------- boot
  function boot() {
    document.addEventListener('click', onClick);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('input', onInput);
    ST.on((ev, data) => {
      if (ev === 'toast') UI.toast(data.msg, data.kind);
      if (ev === 'pending') UI.maybeSheets();
      if (ev === 'card') UI.queueCard(data);
      if (ev === 'gg') UI.ggBanner(data.pid);
      if (ev === 'seasonEnd' || ev === 'playoffs' || ev === 'missed') { live = null; if (UI.tab === 'season') UI.render(); }
    });
    // leaving and coming back. iPhone web views don't always report the page as hidden before the app is suspended,
    // so leaving is also taken from pagehide and the app's own pause / resume events, and the clock catches a long
    // silence on its own (step). Whichever reports the return first runs the catch-up; the rest are ignored.
    document.addEventListener('visibilitychange', () => { if (document.hidden) goAway(); else comeBack(); });
    window.addEventListener('pagehide', goAway);
    window.addEventListener('pageshow', e => { if (e.persisted) comeBack(); });
    const AppP = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (AppP && AppP.addListener) { try { AppP.addListener('pause', goAway); AppP.addListener('resume', comeBack); AppP.addListener('backButton', onBack); } catch (e) { /* plugin missing */ } }
    // Android's back button / back gesture: close the open sheet, leave the shooting drill, go back to the Team tab,
    // and only from there put the app in the background (it keeps running, like pressing Home)
    function onBack() {
      if (!ST.get() || $('#app').classList.contains('hidden')) { minimize(); return; }
      if (UI.modalOpen()) { if (!UI.locked()) UI.closeModal(); return; }
      if (UI.drillMode) { UI.drillMode = false; UI.render(); return; }
      if (UI.tab !== 'team') { UI.setTab('team'); return; }
      minimize();
    }
    function minimize() { try { if (AppP.minimizeApp) AppP.minimizeApp(); else AppP.exitApp(); } catch (e) { /* ignore */ } }
    // ------------------------------------------------------ notifications (phone app only)
    // scheduled when the app goes to the background, all cancelled when it comes back. They only ever tell you
    // something is ready; nothing is played for you.
    const LN = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
    let askedLN = false;
    function scheduleNotices() {
      const ln = LN(), st = ST.get(); if (!ln || !st) return;
      const list = [], now = Date.now(), team = st.team.city + ' ' + st.team.name, r = ST.whatsReady();
      // the playoffs: games left in the regular season (capped by the daily away allowance) times the game clock
      if (ST.pref('n_playoffs', true)) {
        if (st.phase === 'season') {
          const left = st.schedule.length - st.gameIndex, cap = ST.offlineCap() - ((st.offDay && st.offDay.games) || 0);
          if (left > 0 && left <= cap) list.push({ id: 1, at: now + left * D.TUNING.gameIntervalSec * 1000 + 60e3, title: 'The playoffs are here', body: team + ' finished the regular season. Drop the puck when you are ready.' });
        } else if (r.playoffs) list.push({ id: 1, at: now + 2 * 3600e3, title: 'Your playoff game is waiting', body: 'Game time for the ' + team + '. Nothing plays until you do.' });
      }
      if (ST.pref('n_daily', true)) { const t = new Date(); t.setHours(24, 5, 0, 0); if (!r.daily) list.push({ id: 2, at: +t + 9 * 3600e3, title: 'Daily reward ready', body: 'Keep the streak going: today’s reward is waiting.' }); }
      if (ST.pref('n_away', true)) list.push({ id: 3, at: now + ST.offlineHours() * 3600e3, title: 'Away earnings are full', body: 'The ' + team + ' have banked all they can while you were away.' });
      if (!list.length) return;
      const L = s => G.I18N ? G.I18N.t(s) : s;
      const go = () => ln.schedule({ notifications: list.map(n => ({ id: n.id, title: L(n.title), body: L(n.body), schedule: { at: new Date(n.at), allowWhileIdle: true } })) }).catch(() => {});
      ln.checkPermissions().then(p => { if (p && p.display === 'granted') go(); }).catch(() => {});
    }
    // permission is asked in the open, never from the background: after the owner's intro, or when a notice is switched on
    G.NOTIFY = { ask() { const ln = LN(); if (!ln || askedLN) return; askedLN = true; ln.requestPermissions().catch(() => {}); } };
    function cancelNotices() { const ln = LN(); if (ln) ln.cancel({ notifications: [{ id: 1 }, { id: 2 }, { id: 3 }] }).catch(() => {}); }
    NOTICES.schedule = scheduleNotices; NOTICES.cancel = cancelNotices;
    if (ST.load()) { UI.holdSheets(true); const r = ST.catchUp(); enterApp(r); }
    else initOnboard();
    studioSplash();
    if (IAP) IAP.start();
  }
  // the GeuseBox Studios logo stays up until about 1.8 s after launch (the game loads behind it), then fades;
  // a tap skips it. The tap stops here, so it never lands on a button underneath
  function studioSplash() {
    const s = document.getElementById('studio'); if (!s) return;
    const done = () => { if (s.classList.contains('out')) return; s.classList.add('out'); setTimeout(() => s.remove(), 600); };
    s.addEventListener('click', e => { e.stopPropagation(); done(); });
    setTimeout(done, Math.max(300, 1800 - performance.now()));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.BK = window.BK || {});
