import test from 'node:test';
import assert from 'node:assert/strict';
import { ROUTES } from '../data/shuttleData.js';
import { getScheduleInfo, getUpcomingBuses } from './timeUtils.js';

const route = id => ROUTES.find(item => item.id === id);
const next = (id, date, direction = 'to_school') => getUpcomingBuses(route(id), new Date(date), direction)[0];

test('방학 평일 시간표의 첫 차편을 안내한다', () => {
  const asan = next('cheonan_asan_tangjeong', '2026-12-15T08:00:00');
  assert.deepEqual([asan.depLocation, asan.depTimeStr, asan.destTimeStr], ['천안아산역', '08:25', '08:40']);
  const cheonan = next('cheonan_station', '2026-12-15T08:00:00');
  assert.deepEqual([cheonan.depLocation, cheonan.depTimeStr, cheonan.destTimeStr], ['천안역', '08:20', '08:45']);
  assert.equal(next('cheonan_station', '2026-12-15T08:00:00', 'to_station').depTimeStr, '12:20');
});

test('2/5까지만 운행하는 천안터미널 차편은 2/6부터 제외한다', () => {
  const until = getUpcomingBuses(route('cheonan_terminal'), new Date('2027-02-05T08:00:00'));
  assert.deepEqual(until.map(b => b.depTimeStr), ['08:05', '08:23', '11:00', '12:30', '12:55', '17:00', '18:00', '19:00']);
  const after = getUpcomingBuses(route('cheonan_terminal'), new Date('2027-02-10T08:00:00'));
  assert.deepEqual(after.map(b => b.depTimeStr), ['08:05', '11:00', '12:55', '17:00', '19:00']);
  const afterOut = getUpcomingBuses(route('cheonan_terminal'), new Date('2027-02-10T08:00:00'), 'to_station');
  assert.deepEqual(afterOut.map(b => b.depTimeStr), ['10:30', '12:25', '16:30', '18:30']);
});

test('온양 노선은 등교와 하교 모두 같은 정류장의 이름과 시간을 연결한다', () => {
  const inbound = next('onyang_asan', '2026-12-15T10:00:00');
  assert.deepEqual([inbound.depLocation, inbound.depTimeStr, inbound.destTimeStr], ['온양온천역', '13:00', '13:30']);
  const outbound = next('onyang_asan', '2026-12-15T10:00:00', 'to_station');
  assert.deepEqual([outbound.depTimeStr, outbound.destLocation, outbound.destTimeStr], ['12:25', '온양온천역', '13:00']);
  assert.equal(outbound.destTimeLabel, '정류장 출발 기준');
});

test('방학 기간 경계는 포함하고 기간 밖은 미운행으로 단정하지 않는다', () => {
  for (const date of ['2026-12-15', '2027-02-26']) {
    assert.ok(getScheduleInfo(new Date(`${date}T08:00:00`), ROUTES[0]).activeSchedule.length > 0);
  }
  for (const date of ['2026-12-14', '2027-02-27', '2027-03-02']) {
    const info = getScheduleInfo(new Date(`${date}T08:00:00`), ROUTES[0]);
    assert.equal(info.isOutsideTerm, true);
    assert.equal(info.isNoService, false);
    assert.deepEqual(info.activeSchedule, []);
    for (const direction of ['to_school', 'to_station']) {
      assert.deepEqual(getUpcomingBuses(ROUTES[0], new Date(`${date}T08:00:00`), direction), []);
    }
  }
});

test('방학 중 토/일요일과 공휴일은 모든 노선 미운행', () => {
  for (const date of ['2026-12-19', '2026-12-20', '2027-02-20']) {
    for (const r of ROUTES) {
      const info = getScheduleInfo(new Date(`${date}T08:00:00`), r);
      assert.equal(info.isNoService, true, `${date} ${r.id}`);
      assert.deepEqual(info.activeSchedule, []);
    }
    assert.equal(getScheduleInfo(new Date(`${date}T08:00:00`)).isNoService, true);
  }
  for (const date of ['2026-12-25', '2027-01-01', '2027-02-08', '2027-02-09']) {
    const info = getScheduleInfo(new Date(`${date}T08:00:00`), ROUTES[0]);
    assert.equal(info.isNoService, true, date);
    assert.ok(info.holidayRule, date);
  }
  assert.equal(getScheduleInfo(new Date('2027-02-10T08:00:00'), ROUTES[0]).isNoService, false);
});

test('방학 중에는 금요일 제외 차편과 학생회관 경유를 적용하지 않는다', () => {
  const fri = getScheduleInfo(new Date('2026-12-18T08:00:00'), ROUTES[0]);
  assert.equal(fri.scheduleType, 'friday');
  assert.equal(fri.hasFridayExclusions, false);
  assert.equal(fri.activeSchedule.length, ROUTES[0].schedule.length);
  const outbound = next(ROUTES[0].id, '2026-12-15T13:35:00', 'to_station');
  assert.equal(outbound.depTimeStr, '16:25');
  assert.doesNotMatch(outbound.boardingNotice, /학생회관/);
  assert.doesNotMatch(next(ROUTES[0].id, '2026-12-15T18:00:00', 'to_station').boardingNotice, /학생회관/);
});
