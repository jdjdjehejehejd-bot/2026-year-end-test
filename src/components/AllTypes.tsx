import { useEffect } from 'react'
import { CHARACTERS, type CharId } from '../data/characters'

interface Props {
  open: boolean
  current: CharId | null
  onClose: () => void
}

export default function AllTypes({ open, current, onClose }: Props) {
  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="sheet-backdrop" onClick={onClose} role="presentation">
      <div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label="8개 유형 전체 보기"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-head">
          <h2>8개 유형 전체</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="닫기">
            ✕
          </button>
        </div>
        <p className="sheet-sub">너는 어디에 있었어? 친구는 어디일 것 같아?</p>

        <div className="type-list">
          {CHARACTERS.map((c) => (
            <div
              key={c.id}
              className={`type-card${current === c.id ? ' is-mine' : ''}`}
              style={{ ['--c1' as string]: c.gradient[0], ['--c2' as string]: c.gradient[1] }}
            >
              <span className="type-emoji" aria-hidden="true">
                {c.emoji}
              </span>
              <div className="type-body">
                <div className="type-title-row">
                  <strong>{c.title}</strong>
                  {current === c.id && <span className="type-mine">내 유형</span>}
                </div>
                <p>{c.summary}</p>
                <small>
                  {c.tier} · 생존확률 {c.survival}%
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
