import { useEffect, useState } from 'react'
import { QUESTIONS } from '../data/questions'

interface Props {
  onComplete: (answers: number[]) => void
  onExit: () => void
}

export default function Quiz({ onComplete, onExit }: Props) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(() => QUESTIONS.map(() => null))
  const [selected, setSelected] = useState<number | null>(null)

  const question = QUESTIONS[index]
  const total = QUESTIONS.length
  const progress = ((index + (selected !== null ? 1 : 0)) / total) * 100

  useEffect(() => {
    setSelected(answers[index])
  }, [index, answers])

  function choose(optionIndex: number) {
    if (selected !== null) return

    const next = [...answers]
    next[index] = optionIndex
    setSelected(optionIndex)
    setAnswers(next)

    window.setTimeout(() => {
      if (index === total - 1) {
        onComplete(next.map((v) => v ?? 0))
      } else {
        setIndex(index + 1)
      }
    }, 210)
  }

  function back() {
    if (index === 0) {
      onExit()
      return
    }
    setIndex(index - 1)
  }

  // 데스크톱: 숫자 키로도 고를 수 있게
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const n = Number(e.key)
      if (!Number.isNaN(n) && n >= 1 && n <= question.options.length) choose(n - 1)
      if (e.key === 'Backspace') back()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="screen quiz">
      <div className="quiz-top">
        <button type="button" className="icon-btn" onClick={back} aria-label="이전 질문">
          ←
        </button>
        <div className="progress" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="step">
          {index + 1}/{total}
        </span>
      </div>

      <div className="quiz-body" key={question.id}>
        <h2 className="q">{question.q}</h2>

        <div className="options">
          {question.options.map((option, i) => (
            <button
              key={option.label}
              type="button"
              className={`option${selected === i ? ' is-selected' : ''}`}
              onClick={() => choose(i)}
            >
              <span className="option-key">{i + 1}</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="quiz-hint">정답은 없어. 3초 안에 떠오른 걸 고르면 돼.</p>
    </div>
  )
}
