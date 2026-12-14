// 2026 동계방학 선문대학교 셔틀버스 시간표 데이터 (2026.12.15 ~ 2027.2.26)
// - 방학 중 토/일요일·공휴일 운행 없음
// - 학생회관 승강장 경유는 학기 중에만 적용
// - validUntil: 해당 날짜(포함)까지만 운행하는 차편
export const SCHEDULE_PERIOD = {
  startDate: '2026-12-15',
  endDate: '2027-02-26',
  label: '2026 동계방학',
  weekendService: false,
  weekendNoServiceMessage: '방학 중 토요일/일요일/공휴일에는 셔틀버스를 운행하지 않습니다.',
  studentHallStop: false
};

export const HOLIDAY_NOTICES = [
  { title: '주말 운행 없음', date: '매주 토·일요일', note: '방학 중 셔틀버스 운행 없음', type: 'off' },
  { title: '성탄절', date: '12.25(금)', note: '셔틀버스 운행 없음', type: 'off' },
  { title: '신정', date: '1.1(금)', note: '셔틀버스 운행 없음', type: 'off' },
  { title: '설날', date: '2.8(월) ~ 2.9(화)', note: '셔틀버스 운행 없음', type: 'off' }
];

export const GENERAL_INFO = {
  payment: '모든 선·후불 교통카드 (수협, 씨티 제외) 사용 가능, 현금 사용 불가',
  stopLocationNotice: '학기 중 평일 학생회관 승강장 정차시간: 13:30~15:30 / 19:30~막차까지 이용 가능 (이외 시간은 공대 승강장)',
  contact: '010-5350-7666',
  term: '2026. 12. 15.(화) ~ 2027. 2. 26.(금)',
  safetyRules: [
    '출퇴근 시간 교통량 증가, 공사, 기상 및 재해 등으로 일부 지연될 수 있습니다.',
    '탑승자의 안전을 위해 입석 승차는 탑승정원의 25% 내외로 제한됩니다.',
    '중간경유지 승차장소에서는 차량 확인 후 손을 들어 승차표시를 해주세요.',
    '하차 시에는 미리 하차벨을 눌러 기사님께 알려주세요.',
    '음주 탑승은 자제해 주세요. 안전과 위생을 위해 탑승이 거부될 수 있습니다.',
    '승차 후에는 큰소리 대화를 자제하고 음악 소리는 최대한 낮춰주세요.'
  ]
};

export const ROUTES = [
  {
    id: 'cheonan_asan_tangjeong',
    name: '천안아산역 · 탕정역',
    shortName: '아산/탕정역',
    color: '#2563eb',
    badge: '인기 노선',
    pathSummary: {
      to_school: '천안아산역 ➔ 아산캠퍼스',
      to_station: '아산캠퍼스 ➔ 탕정역 ➔ 중흥S클래스2차 ➔ 천안아산역'
    },
    travelTime: {
      to_school: '약 15분 소요',
      to_station: '약 20분 소요 (탕정역 경유)'
    },
    trafficNotice: {
      to_school: null,
      to_station: null
    },
    stops: [
      { id: 'campusDep', name: '아산캠퍼스 출발', type: 'dep' },
      { id: 'asanDep', name: '천안아산역 출발', type: 'waypoint' },
      { id: 'campusArr', name: '아산캠퍼스 도착', type: 'arr' }
    ],
    schedule: [
      { id: 1, campusDep: '08:05', asanDep: '08:25', campusArr: '08:40', note: '' },
      { id: 2, campusDep: null, asanDep: '09:00', campusArr: '09:15', note: '' },
      { id: 3, campusDep: '10:30', asanDep: '10:50', campusArr: '11:05', note: '' },
      { id: 4, campusDep: '12:20', asanDep: '12:40', campusArr: '12:55', note: '' },
      { id: 5, campusDep: '16:25', asanDep: '16:45', campusArr: '17:00', note: '' },
      { id: 6, campusDep: '18:30', asanDep: '18:50', campusArr: '19:05', note: '' }
    ],
    saturdaySchedule: [],
    sundaySchedule: []
  },
  {
    id: 'cheonan_station',
    name: '천안역 노선',
    shortName: '천안역',
    color: '#d97706',
    badge: '1호선 연계',
    pathSummary: {
      to_school: '천안역 ➔ 하이렉스파 건너편 ➔ 용암마을 ➔ 아산캠퍼스',
      to_station: '아산캠퍼스 ➔ 월봉동1단지 ➔ 쌍용동하이마트 ➔ 천안역'
    },
    travelTime: {
      to_school: '약 25분 소요',
      to_station: '약 30분 소요'
    },
    trafficNotice: {
      to_school: '(천안 서부역 출구 변경으로 승차장소까지 시간이 더 걸려요)',
      to_station: '(퇴근 체증 시 지연 가능)'
    },
    stops: [
      { id: 'campusDep', name: '아산캠퍼스 출발', type: 'dep' },
      { id: 'cheonanDep', name: '천안역 출발', type: 'waypoint' },
      { id: 'campusArr', name: '아산캠퍼스 도착', type: 'arr' }
    ],
    schedule: [
      { id: 1, campusDep: '07:50', cheonanDep: '08:20', campusArr: '08:45', note: '' },
      { id: 2, campusDep: '12:20', cheonanDep: '12:50', campusArr: '13:15', note: '' },
      { id: 3, campusDep: '16:30', cheonanDep: '17:00', campusArr: '17:25', note: '' }
    ],
    saturdaySchedule: [],
    sundaySchedule: []
  },
  {
    id: 'cheonan_terminal',
    name: '천안터미널 노선',
    shortName: '천안터미널',
    color: '#059669',
    badge: '시외/두정동',
    pathSummary: {
      to_school: '천안터미널 ➔ 두정동 맥도날드 ➔ 홈마트 ➔ 서울대정병원 ➔ 아산캠퍼스',
      to_station: '아산캠퍼스 ➔ 불당상업지구 ➔ 한양병원 ➔ 천안터미널'
    },
    travelTime: {
      to_school: '약 30분 소요',
      to_station: '약 30분 소요'
    },
    trafficNotice: {
      to_school: '(~2/5 운행편은 한교원 전용차량, 재학생 탑승 가능)',
      to_station: '(~2/5 운행편은 한교원 전용차량, 재학생 탑승 가능)'
    },
    stops: [
      { id: 'campusDep', name: '아산캠퍼스 출발', type: 'dep' },
      { id: 'terminalDep', name: '천안터미널 출발', type: 'waypoint' },
      { id: 'campusArr', name: '아산캠퍼스 도착', type: 'arr' }
    ],
    schedule: [
      { id: 1, campusDep: null, terminalDep: '08:05', campusArr: '08:35', note: '' },
      { id: 2, campusDep: null, terminalDep: '08:23', campusArr: '08:53', validUntil: '2027-02-05', note: '2/5까지 운행' },
      { id: 3, campusDep: '10:30', terminalDep: '11:00', campusArr: '11:30', note: '' },
      { id: 4, campusDep: '12:00', terminalDep: '12:30', campusArr: '13:00', validUntil: '2027-02-05', note: '2/5까지 운행' },
      { id: 5, campusDep: '12:25', terminalDep: '12:55', campusArr: '13:25', note: '' },
      { id: 6, campusDep: '16:30', terminalDep: '17:00', campusArr: '17:30', note: '' },
      { id: 7, campusDep: '17:30', terminalDep: '18:00', campusArr: '18:30', validUntil: '2027-02-05', note: '2/5까지 운행' },
      { id: 8, campusDep: '18:30', terminalDep: '19:00', campusArr: '19:30', note: '' }
    ],
    saturdaySchedule: [],
    sundaySchedule: []
  },
  {
    id: 'onyang_asan',
    name: '온양온천역 / 아산터미널',
    shortName: '온양/아산',
    color: '#ec4899',
    badge: '아산 시내',
    pathSummary: {
      to_school: '주은아파트 ➔ 온양온천역 ➔ 아산터미널 ➔ 권곡초 ➔ 아산캠퍼스',
      to_station: '아산캠퍼스 ➔ 주은아파트 ➔ 온양온천역 ➔ 아산터미널'
    },
    travelTime: {
      to_school: '약 25~30분 소요',
      to_station: '약 25~35분 소요'
    },
    trafficNotice: {
      to_school: '(온양역 30분 / 터미널 25분)',
      to_station: '(주은아파트 25분 / 온양역 35분)'
    },
    stops: [
      { id: 'campusDep', name: '아산캠퍼스 출발', type: 'dep' },
      { id: 'jugongDep', name: '주은아파트', type: 'waypoint' },
      { id: 'onyangDep', name: '온양온천역', type: 'waypoint' },
      { id: 'terminalDep', name: '아산터미널', type: 'waypoint' },
      { id: 'campusArr', name: '아산캠퍼스 도착', type: 'arr' }
    ],
    schedule: [
      { id: 1, campusDep: null, jugongDep: '08:00', onyangDep: '08:10', terminalDep: '08:15', campusArr: '08:40', note: '' },
      { id: 2, campusDep: '12:25', jugongDep: '12:50', onyangDep: '13:00', terminalDep: '13:05', campusArr: '13:30', note: '' },
      { id: 3, campusDep: '16:30', jugongDep: '16:55', onyangDep: '17:05', terminalDep: '17:10', campusArr: '17:30', note: '' }
    ],
    saturdaySchedule: [], // 주말 운행 없음
    sundaySchedule: []    // 주말 운행 없음
  }
];

// 2026 동계방학 공휴일 및 특별 운행 규칙
export const SPECIAL_SCHEDULE_RULES_2026 = [
  {
    startDate: '2026-12-25',
    endDate: '2026-12-25',
    name: '성탄절',
    type: 'no_service',
    badgeText: '성탄절',
    message: '성탄절 공휴일로 셔틀버스를 운행하지 않습니다.'
  },
  {
    startDate: '2027-01-01',
    endDate: '2027-01-01',
    name: '신정',
    type: 'no_service',
    badgeText: '신정',
    message: '신정 공휴일로 셔틀버스를 운행하지 않습니다.'
  },
  {
    startDate: '2027-02-08',
    endDate: '2027-02-09',
    name: '설날 연휴',
    type: 'no_service',
    badgeText: '설날 연휴',
    message: '설날 연휴 기간으로 셔틀버스를 운행하지 않습니다.'
  }
];
