import { useCallback, useEffect, useMemo, useState } from 'react'
import Landing from './components/Landing'
import Quiz from './components/Quiz'
import Result from './components/Result'
import AllTypes from './components/AllTypes'
import { CHARACTER_MAP, isCharId, type Character } from './data/characters'
import { pickCharacter, participantCount, recordRun } from './lib/quiz'

type Phase = 'landing' | 'quiz' | 'result'

export default function App() {
  const [phase, setPhase] = useState<Phase>('landing')
  const [result, setResult] = useState<Character | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [participants] = useState(() => participantCount())

  // 친구가 보낸 링크(?type=owl)로 들어오면 랜딩에 살짝 알려준다
  const friend = useMemo(() => {
    const param = new URLSearchParams(window.location.search).get('type')
    return isCharId(param) ? CHARACTER_MAP[param] : null
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [phase])

  const handleComplete = useCallback((answers: number[]) => {
    const character = pickCharacter(answers)
    recordRun()
    setResult(character)
    setPhase('result')

    const url = new URL(window.location.href)
    url.searchParams.set('type', character.id)
    window.history.replaceState({}, '', url.toString())
  }, [])

  const handleRetake = useCallback(() => {
    setResult(null)
    setPhase('quiz')

    const url = new URL(window.location.href)
    url.searchParams.delete('type')
    window.history.replaceState({}, '', url.toString())
  }, [])

  return (
    <div className="app">
      <main className="shell">
        {phase === 'landing' && (
          <Landing
            participants={participants}
            friend={friend}
            onStart={() => setPhase('quiz')}
            onShowAll={() => setShowAll(true)}
          />
        )}

        {phase === 'quiz' && (
          <Quiz onComplete={handleComplete} onExit={() => setPhase(result ? 'result' : 'landing')} />
        )}

        {phase === 'result' && result && (
          <Result character={result} onRetake={handleRetake} onShowAll={() => setShowAll(true)} />
        )}
      </main>

      <AllTypes open={showAll} current={result?.id ?? friend?.id ?? null} onClose={() => setShowAll(false)} />
    </div>
  )
}
