import { useEffect, useState } from 'react'
import { CHARACTER_MAP, type Character } from '../data/characters'
import { MONETIZATION } from '../config'
import { copyText, saveResultCard, shareResult, shareText, shareUrl } from '../lib/share'
import AdBannerSlot from './AdBannerSlot'

interface Props {
  character: Character
  onRetake: () => void
  onShowAll: () => void
}

/** T2 검수용: 후원 버튼 미리보기 노출·클릭을 이 기기의 테스트 집계에만 남긴다 (실제 유입과 분리) */
const PREVIEW_STORE_KEY = 'y2027.preview'

type PreviewAgg = { supportImpressions: number; supportClicks: number }

function bumpPreviewAgg(field: keyof PreviewAgg) {
  try {
    const prev = JSON.parse(localStorage.getItem(PREVIEW_STORE_KEY) ?? '{}') as Partial<PreviewAgg>
    const next: PreviewAgg = {
      supportImpressions: Number(prev.supportImpressions ?? 0) || 0,
      supportClicks: Number(prev.supportClicks ?? 0) || 0,
    }
    next[field] += 1
    localStorage.setItem(PREVIEW_STORE_KEY, JSON.stringify(next))
  } catch {
    /* 저장 안 되면 그냥 넘어감 */
  }
}

export default function Result({ character, onRetake, onShowAll }: Props) {
  const [busy, setBusy] = useState<'card' | 'share' | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [previewClicked, setPreviewClicked] = useState(false)

  const best = CHARACTER_MAP[character.best]
  const worst = CHARACTER_MAP[character.worst]
  const previewMode = !MONETIZATION.donationUrl && MONETIZATION.supportPreview

  useEffect(() => {
    if (previewMode) bumpPreviewAgg('supportImpressions')
  }, [previewMode])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(timer)
  }, [toast])

  async function handleSave() {
    if (busy) return
    setBusy('card')
    try {
      await saveResultCard(character)
      setToast('결과 이미지를 저장했어!')
    } catch {
      setToast('저장이 안 됐어. 화면을 캡처해서 올려줘!')
    } finally {
      setBusy(null)
    }
  }

  async function handleShare() {
    if (busy) return
    setBusy('share')
    try {
      const outcome = await shareResult(character)
      if (outcome === 'copied') setToast('공유가 안 되는 환경이라 링크를 복사했어!')
      if (outcome === 'failed') setToast('공유가 막혔어. "링크 복사"를 눌러줘!')
    } finally {
      setBusy(null)
    }
  }

  async function handleCopy() {
    const ok = await copyText(`${shareText(character)}\n${shareUrl(character)}`)
    setToast(ok ? '링크를 복사했어! 친구한테 붙여넣기 👀' : '복사가 안 됐어. 주소창 링크를 보내줘!')
  }

  return (
    <div
      className="screen result"
      style={{
        ['--c1' as string]: character.gradient[0],
        ['--c2' as string]: character.gradient[1],
      }}
    >
      <section className="hero">
        <p className="hero-label">나의 2027 생존 캐릭터</p>
        <div className="hero-emoji" aria-hidden="true">
          {character.emoji}
        </div>
        <div className="tier">
          {character.tier} · 생존확률 {character.survival}%
        </div>
        <h1>{character.title}</h1>
        <p className="summary">{character.summary}</p>

        <div className="survival">
          <div className="survival-bar">
            <span style={{ width: `${character.survival}%` }} />
          </div>
          <div className="survival-meta">
            <span>2027 생존력</span>
            <span>{character.survival}/100</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel-title">이런 사람이야</h2>
        <ul className="traits">
          {character.traits.map((trait) => (
            <li key={trait}>{trait}</li>
          ))}
        </ul>
      </section>

      <section className="panel panel--tip">
        <h2 className="panel-title panel-title--accent">2027 생존 팁</h2>
        <p>{character.tip}</p>
      </section>

      <section className="panel">
        <h2 className="panel-title">궁합</h2>
        <div className="match">
          <div className="match-row">
            <span className="match-tag match-tag--good">찰떡궁합</span>
            <span className="match-emoji">{best.emoji}</span>
            <span>{best.title}</span>
          </div>
          <div className="match-row">
            <span className="match-tag match-tag--bad">상극</span>
            <span className="match-emoji">{worst.emoji}</span>
            <span>{worst.title}</span>
          </div>
        </div>
        <p className="match-note">
          친구 결과랑 비교해봐. “너 이거 해봐, 나랑 상극이래”가 제일 잘 먹혀.
        </p>
      </section>

      <div className="actions">
        <button type="button" className="btn-primary" onClick={handleSave} disabled={busy === 'card'}>
          {busy === 'card' ? '이미지 만드는 중…' : '결과 이미지 저장하기'}
        </button>
        <div className="btn-row">
          <button type="button" className="btn-secondary" onClick={handleShare} disabled={busy === 'share'}>
            {busy === 'share' ? '공유 중…' : '공유하기'}
          </button>
          <button type="button" className="btn-secondary" onClick={handleCopy}>
            링크 복사
          </button>
        </div>
        <button type="button" className="link-btn" onClick={onShowAll}>
          다른 7개 유형 보기 →
        </button>
      </div>

      {/* 광고 자리: src/config.ts 에 IDs를 넣으면 여기에 배너가 뜬다 */}
      <AdBannerSlot />

      {MONETIZATION.donationUrl ? (
        <a
          className="support-btn"
          href={MONETIZATION.donationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {MONETIZATION.donationLabel}
        </a>
      ) : (
        previewMode && (
          <>
            <button
              type="button"
              className="support-btn support-btn--preview"
              onClick={() => {
                bumpPreviewAgg('supportClicks')
                setPreviewClicked(true)
                setToast(MONETIZATION.previewNotice)
              }}
            >
              {MONETIZATION.donationLabel}
            </button>
            {previewClicked && (
              <p className="support-note" role="status">
                {MONETIZATION.previewNotice}
              </p>
            )}
          </>
        )
      )}

      <footer className="result-foot">
        <p>재미로 보는 테스트야. 진짜 2027은 네가 만드는 거고.</p>
        <button type="button" className="link-btn link-btn--muted" onClick={onRetake}>
          다시 테스트하기
        </button>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
