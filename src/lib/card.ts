import type { Character } from '../data/characters'
import { CHARACTER_MAP } from '../data/characters'

/** 공유 카드 크기 (인스타 스토리/피드에 잘 맞는 4:5) */
export const CARD_W = 1080
export const CARD_H = 1350

const FONT =
  'system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", "NanumGothic", sans-serif'
const EMOJI_FONT = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'

type Ctx = CanvasRenderingContext2D

function roundRect(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function setSpacing(ctx: Ctx, px: number) {
  try {
    // 일부 브라우저(구형 사파리)에는 없는 속성이라 조용히 넘어간다
    ;(ctx as unknown as { letterSpacing: string }).letterSpacing = `${px}px`
  } catch {
    /* noop */
  }
}

function wrap(ctx: Ctx, text: string, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

interface Section {
  height: number
  draw: (top: number) => void
}

/** 결과 카드를 캔버스에 그린다. (1080x1350 PNG) */
export function drawResultCard(ctx: Ctx, character: Character, siteLabel: string) {
  const W = CARD_W
  const H = CARD_H
  const [c1, c2] = character.gradient
  const best = CHARACTER_MAP[character.best]
  const worst = CHARACTER_MAP[character.worst]

  // ── 배경 ──────────────────────────────────────────────
  ctx.fillStyle = '#08080f'
  ctx.fillRect(0, 0, W, H)

  const glowTop = ctx.createRadialGradient(W * 0.28, H * 0.16, 0, W * 0.28, H * 0.16, W * 0.9)
  glowTop.addColorStop(0, hexAlpha(c1, 0.5))
  glowTop.addColorStop(0.55, hexAlpha(c1, 0.12))
  glowTop.addColorStop(1, 'rgba(8,8,15,0)')
  ctx.fillStyle = glowTop
  ctx.fillRect(0, 0, W, H)

  const glowBottom = ctx.createRadialGradient(W * 0.85, H * 0.92, 0, W * 0.85, H * 0.92, W * 0.8)
  glowBottom.addColorStop(0, hexAlpha(c2, 0.34))
  glowBottom.addColorStop(1, 'rgba(8,8,15,0)')
  ctx.fillStyle = glowBottom
  ctx.fillRect(0, 0, W, H)

  ctx.strokeStyle = 'rgba(255,255,255,0.10)'
  ctx.lineWidth = 2
  roundRect(ctx, 30, 30, W - 60, H - 60, 56)
  ctx.stroke()

  // ── 섹션 준비 ─────────────────────────────────────────
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  const sections: Section[] = []

  // 1) 상단 라벨
  sections.push({
    height: 34,
    draw: (top) => {
      ctx.font = `700 27px ${FONT}`
      setSpacing(ctx, 6)
      ctx.fillStyle = 'rgba(255,255,255,0.52)'
      ctx.textAlign = 'center'
      ctx.fillText('2026 연말 결산', W / 2, top + 26)
      setSpacing(ctx, 0)
    },
  })

  // 2) 이모지
  sections.push({
    height: 214,
    draw: (top) => {
      ctx.font = `190px ${EMOJI_FONT}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(character.emoji, W / 2, top + 110)
      ctx.textBaseline = 'alphabetic'
    },
  })

  // 3) 등급 칩
  const chipText = `${character.tier} · 2027 생존확률 ${character.survival}%`
  sections.push({
    height: 60,
    draw: (top) => {
      ctx.font = `800 27px ${FONT}`
      const textW = ctx.measureText(chipText).width
      const chipW = textW + 70
      const chipH = 54
      const x = W / 2 - chipW / 2
      const y = top + 2
      const grad = ctx.createLinearGradient(x, y, x + chipW, y + chipH)
      grad.addColorStop(0, c1)
      grad.addColorStop(1, c2)
      ctx.save()
      ctx.shadowColor = hexAlpha(c1, 0.55)
      ctx.shadowBlur = 34
      ctx.fillStyle = grad
      roundRect(ctx, x, y, chipW, chipH, 27)
      ctx.fill()
      ctx.restore()
      ctx.fillStyle = '#0b0b14'
      ctx.textAlign = 'center'
      ctx.fillText(chipText, W / 2, y + 37)
    },
  })

  // 4) 캐릭터 이름
  const titleFont = 74
  ctx.font = `800 ${titleFont}px ${FONT}`
  const titleLines = wrap(ctx, character.title, W - 190)
  sections.push({
    height: titleLines.length * (titleFont + 14) + 8,
    draw: (top) => {
      ctx.font = `800 ${titleFont}px ${FONT}`
      ctx.fillStyle = '#f8f8fd'
      ctx.textAlign = 'center'
      titleLines.forEach((line, i) => {
        ctx.fillText(line, W / 2, top + titleFont + i * (titleFont + 14))
      })
    },
  })

  // 5) 한 줄 요약
  ctx.font = `400 33px ${FONT}`
  const summaryLines = wrap(ctx, character.summary, W - 220)
  sections.push({
    height: summaryLines.length * 48 + 18,
    draw: (top) => {
      ctx.font = `400 33px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.72)'
      ctx.textAlign = 'center'
      summaryLines.forEach((line, i) => {
        ctx.fillText(line, W / 2, top + 30 + i * 48)
      })
    },
  })

  // 6) 특성 3개
  ctx.font = `500 32px ${FONT}`
  const traitLines = character.traits.map((t) => wrap(ctx, t, W - 300))
  const traitRowHeights = traitLines.map((l) => l.length * 46)
  sections.push({
    height: traitRowHeights.reduce((a, b) => a + b, 0) + (character.traits.length - 1) * 18 + 10,
    draw: (top) => {
      ctx.textAlign = 'left'
      let y = top + 8
      character.traits.forEach((_, i) => {
        // 점
        ctx.fillStyle = c2
        ctx.beginPath()
        ctx.arc(120, y - 11, 7, 0, Math.PI * 2)
        ctx.fill()
        ctx.font = `500 32px ${FONT}`
        ctx.fillStyle = 'rgba(255,255,255,0.92)'
        traitLines[i].forEach((line, li) => {
          ctx.fillText(line, 152, y + li * 46)
        })
        y += traitRowHeights[i] + 18
      })
      ctx.textAlign = 'center'
    },
  })

  // 7) 생존 팁 박스
  ctx.font = `400 31px ${FONT}`
  const tipLines = wrap(ctx, character.tip, W - 260)
  const boxH = 56 + tipLines.length * 45
  sections.push({
    height: boxH + 26,
    draw: (top) => {
      const x = 78
      const w = W - 156
      ctx.fillStyle = 'rgba(255,255,255,0.055)'
      ctx.strokeStyle = 'rgba(255,255,255,0.10)'
      ctx.lineWidth = 2
      roundRect(ctx, x, top, w, boxH, 30)
      ctx.fill()
      ctx.stroke()

      ctx.textAlign = 'left'
      ctx.font = `800 23px ${FONT}`
      setSpacing(ctx, 2)
      ctx.fillStyle = c2
      ctx.fillText('2027 생존 팁', x + 42, top + 44)
      setSpacing(ctx, 0)

      ctx.font = `400 31px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.94)'
      tipLines.forEach((line, i) => {
        ctx.fillText(line, x + 42, top + 92 + i * 45)
      })
      ctx.textAlign = 'center'
    },
  })

  // 8) 궁합
  sections.push({
    height: 118,
    draw: (top) => {
      const rows: Array<[string, string, Character]> = [
        ['찰떡궁합', c2, best],
        ['상극', 'rgba(255,255,255,0.45)', worst],
      ]
      ctx.textAlign = 'left'
      rows.forEach(([label, color, who], i) => {
        const y = top + 34 + i * 52
        ctx.font = `700 26px ${FONT}`
        ctx.fillStyle = color
        ctx.fillText(label, 96, y)
        ctx.font = `400 27px ${EMOJI_FONT}`
        ctx.fillStyle = '#fff'
        ctx.fillText(who.emoji, 236, y)
        ctx.font = `600 29px ${FONT}`
        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.fillText(who.title, 288, y)
      })
      ctx.textAlign = 'center'
    },
  })

  // 9) 푸터
  sections.push({
    height: 54,
    draw: (top) => {
      ctx.font = `500 24px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.42)'
      ctx.textAlign = 'center'
      ctx.fillText(siteLabel, W / 2, top + 30)
    },
  })

  // ── 세로 중앙 정렬해서 그리기 ─────────────────────────
  const total = sections.reduce((sum, s) => sum + s.height, 0)
  let y = Math.max(58, (H - total) / 2)
  for (const section of sections) {
    section.draw(y)
    y += section.height
  }
}

function hexAlpha(hex: string, alpha: number) {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

/** 결과 카드를 PNG Blob으로 만든다. */
export function renderResultCard(character: Character, siteLabel: string): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_W
  canvas.height = CARD_H
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.reject(new Error('canvas context unavailable'))

  drawResultCard(ctx, character, siteLabel)

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('toBlob failed'))
    }, 'image/png')
  })
}
