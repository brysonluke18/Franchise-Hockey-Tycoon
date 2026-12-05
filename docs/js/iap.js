// In-app purchases: the App Store and Google Play, through @capgo/native-purchases (mobile/package.json).
//
// Three products, with the same IDs on both stores (create them in App Store Connect and the Google Play Console):
//   com.geuseboxstudios.hockeytycoon.tokens5    consumable       5 Legend tokens
//   com.geuseboxstudios.hockeytycoon.holdtap    non-consumable   Hold to tap
//   com.geuseboxstudios.hockeytycoon.supporter  non-consumable   Supporter badge
// Prices come from the store (shown in the player's own currency); $0.99 is shown until they load.
//
// The unlocks are checked again at every start (a new phone, a reinstall, another save slot) and by Restore purchases
// in Settings, which Apple requires. In a browser (the web version, the test artifact) there is no store, and the
// buttons keep the free demo: two taps, marked "(demo)".
(function (G) {
  'use strict';
  const PRE = 'com.geuseboxstudios.hockeytycoon.';
  const P = { tokens5: { consumable: true }, holdtap: {}, supporter: {} };
  const idOf = k => PRE + k;
  const keyOf = id => (id && id.indexOf(PRE) === 0 && P[id.slice(PRE.length)]) ? id.slice(PRE.length) : null;
  const prices = {};
  let plugin = null, busy = false;

  function native() {
    const C = window.Capacitor;
    return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.NativePurchases ? C.Plugins.NativePurchases : null;
  }
  const isApple = () => { const C = window.Capacitor; return !!(C && C.getPlatform && C.getPlatform() === 'ios'); };
  function available() { return !!plugin; }
  function price(k) { return prices[k] || '$0.99'; }
  function refresh() { const U = G.UI; if (U && G.ST.get()) { U.render(); U.header(); } }

  // what each product does to the save. quiet: no toast (the start-up check puts unlocks back without a fuss)
  function grant(k, quiet) {
    const ST = G.ST, st = ST.get(); if (!st) return false;
    if (k === 'tokens5') { ST.buyTokens(); return true; }
    if (k === 'holdtap') { if (st.holdTap) return false; st.holdTap = true; ST.save(); if (!quiet) ST.toast('Hold to tap unlocked. Keep a finger on the ice.', 'gold'); return true; }
    if (k === 'supporter') { if (st.supporter) return false; st.supporter = true; ST.save(); if (!quiet) ST.toast('Thank you! The Supporter star is on your club.', 'gold'); return true; }
    return false;
  }

  async function start() {
    plugin = native(); if (!plugin) return;
    try {
      const r = await plugin.getProducts({ productIdentifiers: Object.keys(P).map(idOf), productType: 'inapp' });
      ((r && r.products) || []).forEach(p => { const k = keyOf(p.identifier); if (k && p.priceString) prices[k] = p.priceString; });
    } catch (e) { /* store not reachable: the default prices stay */ }
    await sync(false);
    refresh();
  }

  // puts owned unlocks back on this save. On Google Play, a token pack that was paid for but never delivered (the app
  // closed mid-purchase, or a pending payment that has since gone through) is delivered now. Returns how many, -1 on error
  async function sync(loud) {
    if (!plugin || !G.ST.get()) return 0;
    let n = 0;
    try {
      const r = await plugin.getPurchases({ productType: 'inapp' });
      for (const t of (r && r.purchases) || []) {
        const k = keyOf(t.productIdentifier); if (!k) continue;
        if (t.purchaseState === '0') continue;   // Google Play: payment still pending
        if (P[k].consumable) {
          if (isApple() || !t.purchaseToken) continue;   // the App Store finishes token packs as they are bought
          try { await plugin.consumePurchase({ purchaseToken: t.purchaseToken }); if (grant(k, !loud)) n++; } catch (e) { /* next start */ }
        } else if (grant(k, !loud)) n++;
      }
    } catch (e) { return -1; }
    return n;
  }

  // the store shows its own confirmation sheet, so one tap here is enough. after(): runs once it is delivered
  async function buy(k, after) {
    if (!plugin || busy || !P[k]) return;
    busy = true;
    try {
      const t = await plugin.purchaseProduct({ productIdentifier: idOf(k), productType: 'inapp', quantity: 1, isConsumable: !!P[k].consumable });
      if (t && t.purchaseState === '0') G.ST.toast('Purchase pending. It arrives as soon as the store approves it.', 'gold');
      else { grant(k); if (after) after(); }
    } catch (e) {
      const m = String((e && (e.message || e.code)) || e || '');
      if (/already/i.test(m)) await sync(true);   // owned already (another device, or bought before a reinstall)
      else if (!/cancel/i.test(m)) G.ST.toast('The purchase didn’t go through. Try again in a moment.', 'loss');
    } finally { busy = false; refresh(); }
  }

  async function restore() {
    if (!plugin || busy) return;
    busy = true;
    try { await plugin.restorePurchases(); } catch (e) { /* getPurchases below still answers */ }
    const n = await sync(true);
    busy = false;
    if (n === 0) G.ST.toast('Nothing to restore: no earlier purchases on this store account.');
    else if (n < 0) G.ST.toast('Couldn’t reach the store. Try again later.', 'loss');
    refresh();
  }

  G.IAP = { start, sync, buy, restore, available, price };
})(window.BK = window.BK || {});
