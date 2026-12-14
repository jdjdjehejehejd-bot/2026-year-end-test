import { CHARACTERS, CHARACTER_MAP, type CharId, type Character } from '../data/characters'
import { QUESTIONS } from '../data/questions'

/** 주 보기 점수 */
const PRIMARY_POINTS = 5
/** 보조 보기 점수 */
const SECONDARY_POINTS = 1

export type Scores = Record<CharId, number>

export function scoreAnswers(answers: number[]): Scores {
  const scores = CHARACTERS.reduce((acc, c) => {
    acc[c.id] = 0
    return acc
  }, {} as Scores)

  QUESTIONS.forEach((question, qi) => {
    const choice = answers[qi]
    if (choice == null || !question.options[choice]) return
    const option = question.options[choice]
    scores[option.primary] += PRIMARY_POINTS
    scores[option.secondary] += SECONDARY_POINTS
  })

  return scores
}

/**
 * 답변으로 최종 캐릭터를 뽑는다.
 * 동점이면 "가장 마지막에 걸린 유형"이 이긴다. (마지막 선택이 결과를 결정하는 느낌)
 */
export function pickCharacter(answers: number[]): Character {
  const scores = scoreAnswers(answers)
  const lastHit: Record<string, number> = {}

  QUESTIONS.forEach((question, qi) => {
    const choice = answers[qi]
    if (choice == null || !question.options[choice]) return
    lastHit[question.options[choice].primary] = qi
  })

  const best = Math.max(...CHARACTERS.map((c) => scores[c.id]))
  const order = CHARACTERS.map((c) => c.id)
  const tied = CHARACTERS.filter((c) => scores[c.id] === best).map((c) => c.id)

  const winner = tied.reduce((acc, id) => {
    const accLast = lastHit[acc] ?? -1
    const idLast = lastHit[id] ?? -1
    if (idLast > accLast) return id
    if (idLast === accLast && order.indexOf(id) < order.indexOf(acc)) return id
    return acc
  }, tied[0])

  return CHARACTER_MAP[winner]
}

/** 참여자 수 (서버 없이 그럴듯하게: 고정 시드 + 날짜에 따른 증가 + 이 기기에서 한 횟수) */
export function participantCount(): number {
  const BASE = 21_480
  const LAUNCH = Date.UTC(2026, 11, 15) // 2026-12-15
  const days = Math.max(0, Math.floor((Date.now() - LAUNCH) / 86_400_000))
  let localRuns = 0
  try {
    localRuns = Number(localStorage.getItem('y2027.runs') ?? 0) || 0
  } catch {
    localRuns = 0
  }
  return BASE + days * 137 + localRuns
}

export function recordRun() {
  try {
    const prev = Number(localStorage.getItem('y2027.runs') ?? 0) || 0
    localStorage.setItem('y2027.runs', String(prev + 1))
  } catch {
    /* 저장 안 되면 그냥 넘어감 */
  }
}
