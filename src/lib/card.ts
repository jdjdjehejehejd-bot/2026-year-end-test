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
    ;(ctx as unknown as { letterSpacing: string }).letterSpacing = `${px}px`
  } catch {
    /* 구형 브라우저는 무시 */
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
  /** 이 섹션 위에 들어갈 여백 */
  gap: number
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

  const glowTop = ctx.createRadialGradient(W * 0.3, H * 0.14, 0, W * 0.3, H * 0.14, W * 0.95)
  glowTop.addColorStop(0, hexAlpha(c1, 0.52))
  glowTop.addColorStop(0.5, hexAlpha(c1, 0.14))
  glowTop.addColorStop(1, 'rgba(8,8,15,0)')
  ctx.fillStyle = glowTop
  ctx.fillRect(0, 0, W, H)

  const glowBottom = ctx.createRadialGradient(W * 0.86, H * 0.94, 0, W * 0.86, H * 0.94, W * 0.85)
  glowBottom.addColorStop(0, hexAlpha(c2, 0.3))
  glowBottom.addColorStop(1, 'rgba(8,8,15,0)')
  ctx.fillStyle = glowBottom
  ctx.fillRect(0, 0, W, H)

  ctx.strokeStyle = 'rgba(255,255,255,0.10)'
  ctx.lineWidth = 2
  roundRect(ctx, 30, 30, W - 60, H - 60, 56)
  ctx.stroke()

  const sections: Section[] = []
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'

  // 1) 상단 라벨
  sections.push({
    gap: 0,
    height: 34,
    draw: (top) => {
      ctx.font = `700 27px ${FONT}`
      setSpacing(ctx, 7)
      ctx.fillStyle = 'rgba(255,255,255,0.55)'
      ctx.textAlign = 'center'
      ctx.fillText('2026 연말 결산', W / 2, top + 26)
      setSpacing(ctx, 0)
    },
  })

  // 2) 이모지
  sections.push({
    gap: 30,
    height: 186,
    draw: (top) => {
      ctx.font = `170px ${EMOJI_FONT}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(character.emoji, W / 2, top + 96)
      ctx.textBaseline = 'alphabetic'
    },
  })

  // 3) 등급 칩
  const chipText = `${character.tier} · 2027 생존확률 ${character.survival}%`
  sections.push({
    gap: 24,
    height: 56,
    draw: (top) => {
      ctx.font = `800 28px ${FONT}`
      const chipW = ctx.measureText(chipText).width + 76
      const chipH = 58
      const x = W / 2 - chipW / 2
      const grad = ctx.createLinearGradient(x, top, x + chipW, top + chipH)
      grad.addColorStop(0, c1)
      grad.addColorStop(1, c2)
      ctx.save()
      ctx.shadowColor = hexAlpha(c1, 0.5)
      ctx.shadowBlur = 36
      ctx.fillStyle = grad
      roundRect(ctx, x, top, chipW, chipH, 29)
      ctx.fill()
      ctx.restore()
      ctx.fillStyle = '#0b0b14'
      ctx.textAlign = 'center'
      ctx.fillText(chipText, W / 2, top + 40)
    },
  })

  // 4) 캐릭터 이름
  const titleFont = 68
  const titleGap = 12
  ctx.font = `800 ${titleFont}px ${FONT}`
  const titleLines = wrap(ctx, character.title, W - 170)
  sections.push({
    gap: 40,
    height: titleLines.length * (titleFont + titleGap),
    draw: (top) => {
      ctx.font = `800 ${titleFont}px ${FONT}`
      ctx.fillStyle = '#f9f9fe'
      ctx.textAlign = 'center'
      titleLines.forEach((line, i) => {
        ctx.fillText(line, W / 2, top + titleFont - 6 + i * (titleFont + titleGap))
      })
    },
  })

  // 5) 한 줄 요약
  ctx.font = `400 32px ${FONT}`
  const summaryLines = wrap(ctx, character.summary, W - 210)
  sections.push({
    gap: 22,
    height: summaryLines.length * 46,
    draw: (top) => {
      ctx.font = `400 32px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.7)'
      ctx.textAlign = 'center'
      summaryLines.forEach((line, i) => {
        ctx.fillText(line, W / 2, top + 32 + i * 46)
      })
    },
  })

  // 6) 특성 3개
  ctx.font = `600 34px ${FONT}`
  const traitLines = character.traits.map((t) => wrap(ctx, t, W - 300))
  const traitHeights = traitLines.map((l) => l.length * 48)
  sections.push({
    gap: 56,
    height:
      traitHeights.reduce((a, b) => a + b, 0) + (character.traits.length - 1) * 22,
    draw: (top) => {
      ctx.textAlign = 'left'
      let y = top + 8
      character.traits.forEach((_, i) => {
        ctx.fillStyle = c2
        ctx.beginPath()
        ctx.arc(110, y - 12, 8, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = `600 34px ${FONT}`
        ctx.fillStyle = 'rgba(255,255,255,0.94)'
        traitLines[i].forEach((line, li) => {
          ctx.fillText(line, 148, y + li * 48)
        })
        y += traitHeights[i] + 22
      })
      ctx.textAlign = 'center'
    },
  })

  // 7) 생존 팁 박스
  ctx.font = `400 32px ${FONT}`
  const tipLines = wrap(ctx, character.tip, W - 300)
  const boxH = 78 + tipLines.length * 44
  sections.push({
    gap: 56,
    height: boxH,
    draw: (top) => {
      const x = 74
      const w = W - 148
      ctx.fillStyle = 'rgba(255,255,255,0.06)'
      ctx.strokeStyle = 'rgba(255,255,255,0.11)'
      ctx.lineWidth = 2
      roundRect(ctx, x, top, w, boxH, 30)
      ctx.fill()
      ctx.stroke()

      ctx.textAlign = 'left'
      ctx.font = `800 23px ${FONT}`
      setSpacing(ctx, 2)
      ctx.fillStyle = c2
      ctx.fillText('2027 생존 팁', x + 40, top + 46)
      setSpacing(ctx, 0)

      ctx.font = `400 32px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.94)'
      tipLines.forEach((line, i) => {
        ctx.fillText(line, x + 40, top + 94 + i * 44)
      })
      ctx.textAlign = 'center'
    },
  })

  // 8) 궁합
  sections.push({
    gap: 48,
    height: 104,
    draw: (top) => {
      const rows: Array<[string, string, Character]> = [
        ['찰떡궁합', c2, best],
        ['상극', 'rgba(255,255,255,0.42)', worst],
      ]
      ctx.textAlign = 'left'
      rows.forEach(([label, color, who], i) => {
        const y = top + 32 + i * 52
        ctx.font = `700 25px ${FONT}`
        ctx.fillStyle = color
        ctx.fillText(label, 92, y)
        ctx.font = `400 26px ${EMOJI_FONT}`
        ctx.fillStyle = '#fff'
        ctx.fillText(who.emoji, 226, y)
        ctx.font = `600 30px ${FONT}`
        ctx.fillStyle = 'rgba(255,255,255,0.92)'
        ctx.fillText(who.title, 274, y)
      })
      ctx.textAlign = 'center'
    },
  })

  // 9) 푸터
  sections.push({
    gap: 46,
    height: 40,
    draw: (top) => {
      ctx.font = `500 24px ${FONT}`
      ctx.fillStyle = 'rgba(255,255,255,0.42)'
      ctx.textAlign = 'center'
      ctx.fillText(siteLabel, W / 2, top + 26)
    },
  })

  // ── 세로 배치: 남는 공간을 섹션 사이 여백으로 고르게 나눈다 ──
  const contentH = sections.reduce((sum, s) => sum + s.height, 0)
  const baseGap = sections.reduce((sum, s) => sum + s.gap, 0)
  const spare = H - 120 - contentH - baseGap
  const extra = spare > 0 ? spare / (sections.length - 1) : 0

  let y = 60 + (spare > 0 ? 0 : spare)
  sections.forEach((section, i) => {
    y += section.gap + (i === 0 ? 0 : extra)
    section.draw(y)
    y += section.height
  })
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
