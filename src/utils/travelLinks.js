export const TRAVEL_SERVICES = [
  {
    id: 'commuter',
    name: '통학버스',
    webUrl: 'https://smu.busro.net:456/rsvc/login.html?goUrl=/rsvc/'
  },
  {
    id: 'kakao',
    name: '카카오맵',
    webUrl: 'https://map.kakao.com/',
    // Official cross-platform mobile app bridge:
    // https://apis.map.kakao.com/ios_v2/docs/getting-started/urlscheme/
    mobileUrl: 'https://m.map.kakao.com/scheme/open'
  },
  {
    id: 'korail',
    name: '코레일',
    webUrl: 'https://www.korail.com/',
    // Main-screen scheme used by Korail's official web bundle (iOS only:
    // the Android app is driven through a JS bridge, not this scheme).
    mobileUrl: 'korailtalk://gotoMainViewContoller',
    // Android (코레일+, com.korail.talk): Chrome/Samsung Internet intent link.
    // Opens the app if it accepts the scheme; otherwise falls back to the
    // Play Store page, whose "열기" button launches the installed app.
    androidUrl: 'intent://gotoMainViewContoller#Intent;scheme=korailtalk;package=com.korail.talk;'
      + `S.browser_fallback_url=${encodeURIComponent('https://play.google.com/store/apps/details?id=com.korail.talk')};end`
  }
];

export function getTravelLink(service, device = {}) {
  const userAgent = device.userAgent || '';
  if (/Android/i.test(userAgent) && service.androidUrl) return service.androidUrl;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(userAgent)
    || (device.platform === 'MacIntel' && device.maxTouchPoints > 1);
  return isMobile && service.mobileUrl ? service.mobileUrl : service.webUrl;
}
