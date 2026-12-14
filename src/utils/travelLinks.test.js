import test from 'node:test';
import assert from 'node:assert/strict';
import { getTravelLink, TRAVEL_SERVICES } from './travelLinks.js';

const service = id => TRAVEL_SERVICES.find(item => item.id === id);
const GALAXY = { userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/26.0 Chrome/122.0 Mobile Safari/537.36' };
const IPHONE = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' };
const DESKTOP = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel', maxTouchPoints: 0 };

test('안드로이드는 코레일+ 패키지 인텐트와 플레이스토어 폴백을 쓴다', () => {
  const url = getTravelLink(service('korail'), GALAXY);
  assert.match(url, /^intent:\/\/.*#Intent;scheme=korailtalk;package=com\.korail\.talk;/);
  assert.match(url, /S\.browser_fallback_url=https%3A%2F%2Fplay\.google\.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom\.korail\.talk;end$/);
});

test('iOS와 데스크톱 코레일 링크는 그대로 유지한다', () => {
  assert.equal(getTravelLink(service('korail'), IPHONE), 'korailtalk://gotoMainViewContoller');
  assert.equal(getTravelLink(service('korail'), DESKTOP), 'https://www.korail.com/');
  assert.equal(getTravelLink(service('kakao'), GALAXY), 'https://m.map.kakao.com/scheme/open');
});
