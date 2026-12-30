// Google AdMob Configuration (멍냥이 돌봄수첩 / Pet Care Log)
// Real production AdMob IDs configured for WOD Maker Studio
window.PET_ADMOB_CONFIG = {
  isTesting: false,
  appId: 'ca-app-pub-9335705370466183~6763198248',
  bannerAdId: 'ca-app-pub-9335705370466183/9886330238',       // pet-care-banner
  interstitialAdId: 'ca-app-pub-9335705370466183/9583077908', // pet-care-interstitial
  interstitialEveryNSaves: 4, // Max 1 interstitial every 4 vet log saves (never interrupts breathing timer or meds)
};

(function initPetAds() {
  let saveCount = 0;
  let admobReady = false;

  function getAdMob() {
    try {
      if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) {
        return window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
      }
    } catch {}
    return null;
  }

  async function setup() {
    const AdMob = getAdMob();
    if (!AdMob || admobReady) return;
    try {
      const cfg = window.PET_ADMOB_CONFIG;
      await AdMob.initialize({ initializeForTesting: !!cfg.isTesting });
      admobReady = true;
      await AdMob.showBanner({
        adId: cfg.bannerAdId,
        adSize: 'ADAPTIVE_BANNER',
        position: 'BOTTOM_CENTER',
        margin: 64,
        isTesting: !!cfg.isTesting
      });
    } catch (e) {
      console.warn('AdMob init skipped:', e);
    }
  }

  window.onPetLogSavedForAds = async function() {
    const AdMob = getAdMob();
    if (!AdMob || !admobReady) return;
    const cfg = window.PET_ADMOB_CONFIG;
    saveCount += 1;
    if (saveCount % (cfg.interstitialEveryNSaves || 4) !== 0) return;
    try {
      await AdMob.prepareInterstitial({
        adId: cfg.interstitialAdId,
        isTesting: !!cfg.isTesting
      });
      await AdMob.showInterstitial();
    } catch (e) {
      console.warn('AdMob interstitial skipped:', e);
    }
  };

  document.addEventListener('DOMContentLoaded', setup);
})();
