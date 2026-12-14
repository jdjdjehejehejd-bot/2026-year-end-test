import type { CharId } from './characters'

export interface QuizOption {
  /** 보기 문구 */
  label: string
  /** 이 보기를 고르면 가장 크게 오르는 유형 */
  primary: CharId
  /** 살짝만 오르는 유형 (미세 보정) */
  secondary: CharId
}

export interface QuizQuestion {
  id: string
  /** 질문 */
  q: string
  /** 보기 (2~4개) */
  options: QuizOption[]
}

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    q: '2026년, 하루 중 가장 "나다운" 순간은?',
    options: [
      { label: '밤 11시를 넘기면 갑자기 뇌가 켜질 때', primary: 'owl', secondary: 'room' },
      { label: '이불 속에서 알고리즘 여행 중일 때', primary: 'room', secondary: 'lowbat' },
      { label: '사람들 사이에서 웃음 터뜨릴 때', primary: 'party', secondary: 'free' },
    ],
  },
  {
    id: 'q2',
    q: '친구가 "오늘 8시에 보자"라고 하면?',
    options: [
      { label: '이미 6시부터 준비 완료', primary: 'party', secondary: 'money' },
      { label: '"어디? 몇 명? 누구 와?" 눈치 계산부터', primary: 'mask', secondary: 'owl' },
      { label: '"8시? 지금 나감"', primary: 'free', secondary: 'wolf' },
    ],
  },
  {
    id: 'q3',
    q: '2026년 내 통장을 한 단어로 표현하면?',
    options: [
      { label: '"다음 달엔 진짜 모을 거야" (열세 번째 다짐)', primary: 'money', secondary: 'owl' },
      { label: '잔고도 기운도 늘 부족함', primary: 'lowbat', secondary: 'mask' },
      { label: '쓸 땐 쓰는데 왜 이렇게 빨리 없지', primary: 'free', secondary: 'money' },
    ],
  },
  {
    id: 'q4',
    q: '시험이나 일이 망친 날, 나는?',
    options: [
      { label: '조용히 이불 속으로 들어가 영상 봄', primary: 'room', secondary: 'lowbat' },
      { label: '"괜찮아~" 하고 웃고 나서 밤에 혼자 복기', primary: 'mask', secondary: 'wolf' },
      { label: '자책 3분 후 바로 다음 계획표 씀', primary: 'owl', secondary: 'money' },
    ],
  },
  {
    id: 'q5',
    q: '새벽 2시, 나는 뭐 하고 있나?',
    options: [
      { label: '메모장에 아이디어 20개 적는 중', primary: 'owl', secondary: 'money' },
      { label: '배달앱 메뉴 탐색 중 (결국 안 시킴)', primary: 'money', secondary: 'free' },
      { label: '혼자 유튜브 보면서 조용히 충전', primary: 'wolf', secondary: 'room' },
    ],
  },
  {
    id: 'q6',
    q: '내 방(내 자리) 상태는?',
    options: [
      { label: '나만 아는 질서가 있음', primary: 'room', secondary: 'owl' },
      { label: '사람 자주 오고 간식 재고 완비', primary: 'party', secondary: 'free' },
      { label: '정리는 2027년 과제로 넘김', primary: 'lowbat', secondary: 'mask' },
    ],
  },
  {
    id: 'q7',
    q: '2027년 목표를 물으면?',
    options: [
      { label: '숫자로 정리해뒀음 (금액·기간까지)', primary: 'money', secondary: 'owl' },
      { label: '그때 가서 생각', primary: 'free', secondary: 'party' },
      { label: '무탈하게, 조용히 살기', primary: 'wolf', secondary: 'room' },
    ],
  },
  {
    id: 'q8',
    q: '에너지가 5% 남았을 때 마지막으로 하는 일은?',
    options: [
      { label: '그냥 버티기, 괜찮은 척', primary: 'mask', secondary: 'lowbat' },
      { label: '잠. 내일의 나에게 위임', primary: 'lowbat', secondary: 'wolf' },
      { label: '혼자 음악 들으면서 충전', primary: 'wolf', secondary: 'room' },
    ],
  },
]
