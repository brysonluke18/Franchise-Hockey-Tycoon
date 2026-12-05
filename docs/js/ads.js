// Rewarded ads (rescouts, the film session, and the other "Watch ad" buttons).
//
// In the phone app (iOS and Android), ads go through the AdMob plugin (@capacitor-community/admob in mobile/package.json). For now every
// build uses Google's TEST app ID (Info.plist; .github/workflows/android.yml) and TEST rewarded unit (below), the same as Deckscavate's test builds:
// tapping real ads in your own game counts as invalid traffic and can get the AdMob account closed. Swap in the real
// app IDs and ad units only for the store build, once they exist in AdMob.
//
// Everyone gets child-safe settings, like Deckscavate: G-rated ads, child-directed, under the age of consent,
// non-personalised, and no tracking permission prompt (so the advertising ID stays zeros).
//
// In a browser (the web version, the test artifact) there is no ad software, and the placeholder ad break plays.
(function (G) {
  'use strict';
  const TEST_REWARDED = { ios: 'ca-app-pub-3940256099942544/1712485313', android: 'ca-app-pub-3940256099942544/5224354917' };
  // the plugin's event names (RewardAdPluginEvents)
  const EV = { rewarded: 'onRewardedVideoAdReward', dismissed: 'onRewardedVideoAdDismissed', failedShow: 'onRewardedVideoAdFailedToShow' };
  let plugin = null, started = false, ready = false, loading = null;

  function native() {
    const C = window.Capacitor;
    return C && C.isNativePlatform && C.isNativePlatform() && C.Plugins && C.Plugins.AdMob ? C.Plugins.AdMob : null;
  }
  function unit() { const C = window.Capacitor; return TEST_REWARDED[C && C.getPlatform ? C.getPlatform() : 'ios'] || TEST_REWARDED.ios; }

  // Google's consent step (its UMP SDK) runs first: where the law asks for it (the EU, the UK, Switzerland) it shows
  // Google's own form, set up in the AdMob account under Privacy & messaging. With the under-age-of-consent tag it
  // normally asks nothing, but it still decides whether ads may load. If it says no, the placeholder break plays instead.
  // privacyRequired(): whether Settings must offer "Ad privacy choices" (Google's form to change the answer later)
  let privacyReq = false;
  async function consent(p) {
    try {
      let info = await p.requestConsentInfo({ tagForUnderAgeOfConsent: true });
      if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') info = await p.showConsentForm();
      privacyReq = !!(info && info.privacyOptionsRequirementStatus === 'REQUIRED');
      return !info || info.canRequestAds !== false;
    } catch (e) { return true; }   // no answer (offline, or no form set up yet): child-safe, non-personalised ads still apply
  }
  async function start() {
    if (started) return; started = true;
    const p = native(); if (!p) return;
    try {
      if (!(await consent(p))) return;
      await p.initialize({ initializeForTesting: true, tagForChildDirectedTreatment: true, tagForUnderAgeOfConsent: true, maxAdContentRating: 'General' });
      plugin = p;
      preload();
    } catch (e) { plugin = null; }
  }
  function privacyRequired() { return privacyReq; }
  async function privacyForm() { const p = native(); if (!p) return; try { await p.showPrivacyOptionsForm(); await consent(p); } catch (e) { /* closed */ } }
  function preload() {
    if (!plugin || ready) return Promise.resolve(ready);
    if (!loading) {
      loading = plugin.prepareRewardVideoAd({ adId: unit(), isTesting: true, npa: true })
        .then(() => { ready = true; }, () => { ready = false; })
        .then(() => { loading = null; return ready; });
    }
    return loading;
  }
  function available() { return !!plugin; }

  // show a rewarded ad. done(true): watched, pay the reward. done(false): closed early, no reward.
  // done(null): no ad could be shown (no ad software, or nothing loaded), so the caller falls back to the placeholder
  async function show(done) {
    if (!plugin) { done(null); return; }
    if (!ready && !(await preload())) { done(null); preload(); return; }
    ready = false;
    let earned = false, finished = false;
    const subs = [];
    const finish = ok => {
      if (finished) return; finished = true;
      subs.forEach(s => { try { s.remove(); } catch (e) { /* already gone */ } });
      if (G.AUDIO && G.AUDIO.unlock) try { G.AUDIO.unlock(); } catch (e) { /* ignore */ }
      done(ok);
      setTimeout(preload, 1000);
    };
    try {
      subs.push(await plugin.addListener(EV.rewarded, () => { earned = true; }));
      // the reward can arrive just after the ad closes, so wait a moment before deciding
      subs.push(await plugin.addListener(EV.dismissed, () => setTimeout(() => finish(earned), 400)));
      subs.push(await plugin.addListener(EV.failedShow, () => finish(earned ? true : null)));
      plugin.showRewardVideoAd().then(r => { if (r) earned = true; }, () => finish(earned ? true : null));
    } catch (e) { finish(earned ? true : null); }
  }

  G.ADS = { start, available, show, privacyRequired, privacyForm };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window.BK = window.BK || {});
