export type CharId =
  | 'owl'
  | 'room'
  | 'wolf'
  | 'money'
  | 'party'
  | 'mask'
  | 'free'
  | 'lowbat'

export interface Character {
  id: CharId
  /** 이모지 배지 */
  emoji: string
  /** 캐릭터 이름 */
  title: string
  /** 2027 생존 등급 */
  tier: string
  /** 2027 생존 확률 (%) */
  survival: number
  /** 한 줄 요약 */
  summary: string
  /** 특성 3개 */
  traits: [string, string, string]
  /** 2027 생존 팁 */
  tip: string
  /** 찰떡궁합 */
  best: CharId
  /** 상극 */
  worst: CharId
  /** 카드/화면 그라데이션 색 (from, to) */
  gradient: [string, string]
}

export const CHARACTERS: Character[] = [
  {
    id: 'owl',
    emoji: '🦉',
    title: '새벽 2시 풀가동 전략가',
    tier: 'S급',
    survival: 92,
    summary: '낮에는 시체, 밤 11시부터 진짜 뇌가 켜지는 인간.',
    traits: [
      '밤 12시만 넘으면 뭐든 할 수 있을 것 같아짐',
      '계획표는 예쁘게 짜고 첫 줄에서 잠들기',
      '새벽에 산 것들만 모아도 작은 전시회 가능',
    ],
    tip: '새벽 아이디어는 "메모만" 하고 아침에 검토하기. 2027년엔 이것만 지켜도 인생 두 배.',
    best: 'room',
    worst: 'free',
    gradient: ['#8b7bff', '#c084fc'],
  },
  {
    id: 'room',
    emoji: '🛋️',
    title: '무해한 방구석 천재',
    tier: 'A+급',
    survival: 88,
    summary: '밖에 안 나가면 손해인 건 아는데, 이불이 너무 완벽함.',
    traits: [
      '알고리즘 탐험가 — 어제 본 영상 47개는 다 이유가 있음',
      '밖에선 조용, 집에선 혼자 웃음 소리 남',
      '비대면이면 갑자기 말 잘함',
    ],
    tip: '일주일에 한 번 "강제 외출 30분". 방구석 천재도 바깥 접점 하나면 대박 남.',
    best: 'owl',
    worst: 'party',
    gradient: ['#34d399', '#38bdf8'],
  },
  {
    id: 'wolf',
    emoji: '🐺',
    title: '멘탈 강철 고독한 늑대',
    tier: 'S급',
    survival: 90,
    summary: '혼자가 편한 게 아니라, 혼자가 정확해서 혼자인 사람.',
    traits: [
      '혼밥·혼영·혼카페가 마음 편한 존',
      '남 눈치 안 보고 내 페이스로 삼',
      '가끔은 외롭다가도 3초 만에 괜찮아짐',
    ],
    tip: '2027년엔 "정기적으로 보는 한 명"만 정해두기. 늑대도 무리는 필요함.',
    best: 'lowbat',
    worst: 'party',
    gradient: ['#94a3b8', '#cbd5e1'],
  },
  {
    id: 'money',
    emoji: '💰',
    title: '벼락부자 꿈나무',
    tier: 'A급',
    survival: 84,
    summary: '내일부터 진짜 한다는 결심, 지금까지 열세 번째.',
    traits: [
      '수익 인증 스크린샷은 많이 저장, 실행은 조금',
      '부업 아이디어는 하루에 세 개씩 나옴',
      '통장을 세 번 확인해도 결과는 같음',
    ],
    tip: '아이디어 100개 말고 1개를 2주 해보기. 2027년의 부자는 제일 먼저 "시작한" 사람.',
    best: 'free',
    worst: 'mask',
    gradient: ['#fbbf24', '#f97316'],
  },
  {
    id: 'party',
    emoji: '🎪',
    title: '인싸 회로 만렙',
    tier: 'A+급',
    survival: 87,
    summary: '어디 가든 3분이면 아는 사람이 생기는 분위기 담당.',
    traits: [
      '단톡방 안 읽은 메시지 300개인데 다 기억함',
      '웃긴 얘기 보관함이 따로 있음 (쓸려고)',
      '혼자 있는 시간이 제일 어색함',
    ],
    tip: '"괜찮아?" 대신 진짜 속얘기 한 번 들어주기. 그게 2027년의 진짜 인싸력.',
    best: 'free',
    worst: 'wolf',
    gradient: ['#f472b6', '#fb7185'],
  },
  {
    id: 'mask',
    emoji: '🫥',
    title: '괜찮은 척 장인',
    tier: 'B+급',
    survival: 78,
    summary: '"괜찮아"를 제일 많이 말한 사람. 속은 이미 폭풍 5단계.',
    traits: [
      '힘들어도 웃으면서 "전혀 안 힘들어"라고 함',
      '고민 상담은 잘 해주는데 내 고민은 안 꺼냄',
      '새벽에 갑자기 감정이 몰려옴',
    ],
    tip: '2027년엔 하루 한 번, 누군가에게 "나 사실 좀 힘들어"라고 말해보기. 제일 강한 생존 기술.',
    best: 'lowbat',
    worst: 'money',
    gradient: ['#a5b4fc', '#818cf8'],
  },
  {
    id: 'free',
    emoji: '🎢',
    title: '즉흥 인생 환승러',
    tier: 'A급',
    survival: 85,
    summary: '계획을 세우는 순간 지루해지는 타입. 일단 가고 봄.',
    traits: [
      '"8시? 지금 출발함"이 가능한 사람',
      '여행 계획은 도착해서 짬',
      '갑자기 시작한 일을 갑자기 잘함',
    ],
    tip: '즉흥력은 무기. 대신 "돈·시간" 두 개만 안전장치로 걸어두기.',
    best: 'money',
    worst: 'owl',
    gradient: ['#fb923c', '#facc15'],
  },
  {
    id: 'lowbat',
    emoji: '🔋',
    title: '5% 충전 생존러',
    tier: 'B급',
    survival: 74,
    summary: '에너지는 늘 5%, 그런데 그 5%로 다 해냄.',
    traits: [
      '하고 싶은 건 많은데 몸이 안 따라줌',
      '최소 에너지로 최대 효율 뽑는 기술 보유',
      '쉬어도 안 쉰 기분',
    ],
    tip: '"아무것도 안 하는 날"을 캘린더에 먼저 넣기. 충전도 일정이다.',
    best: 'mask',
    worst: 'party',
    gradient: ['#ef4444', '#f59e0b'],
  },
]

export const CHARACTER_MAP: Record<CharId, Character> = CHARACTERS.reduce(
  (acc, c) => {
    acc[c.id] = c
    return acc
  },
  {} as Record<CharId, Character>,
)

export function isCharId(value: string | null | undefined): value is CharId {
  return !!value && value in CHARACTER_MAP
}
