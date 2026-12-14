import type { Character } from '../data/characters'
import { renderResultCard } from './card'

/** vite base (예: '/2026-year-end-test/') */
export const BASE_PATH = import.meta.env.BASE_URL

/** 카드/문구에 찍히는 주소 */
export const SITE_LABEL = 'jdjdjehejehejd-bot.github.io/2026-year-end-test'

export function shareUrl(character: Character): string {
  const url = new URL(`${window.location.origin}${BASE_PATH}`)
  url.searchParams.set('type', character.id)
  return url.toString()
}

export function shareText(character: Character): string {
  return [
    `2026 연말 결산 — 내 2027 생존 캐릭터는 "${character.emoji} ${character.title}"`,
    `${character.tier} · 생존확률 ${character.survival}%`,
    '',
    '너는 뭐 나와? 30초면 나옴 👇',
  ].join('\n')
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* 아래 폴백으로 */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-9999px'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

function safeFileName(name: string) {
  return name.replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-')
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 5000)
}

/** 결과 카드 PNG를 만들어 저장한다. */
export async function saveResultCard(character: Character): Promise<void> {
  const blob = await renderResultCard(character, SITE_LABEL)
  triggerDownload(blob, `2027생존캐릭터_${safeFileName(character.title)}.png`)
}

export type ShareOutcome = 'shared' | 'copied' | 'failed'

/**
 * 모바일이면 OS 공유 시트(인스타 스토리·카톡 포함)로, 안 되면 링크 복사로.
 * 이미지도 같이 넘길 수 있으면 카드 PNG를 첨부한다.
 */
export async function shareResult(character: Character): Promise<ShareOutcome> {
  const text = shareText(character)
  const url = shareUrl(character)
  const nav = navigator as Navigator & {
    canShare?: (data?: ShareData) => boolean
    share?: (data?: ShareData) => Promise<void>
  }

  try {
    const blob = await renderResultCard(character, SITE_LABEL)
    const file = new File([blob], `2027생존캐릭터_${safeFileName(character.title)}.png`, {
      type: 'image/png',
    })
    if (nav.share && nav.canShare && nav.canShare({ files: [file] })) {
      await nav.share({ files: [file], text: `${text}\n${url}` })
      return 'shared'
    }
    if (nav.share) {
      await nav.share({ title: '2026 연말 결산 테스트', text, url })
      return 'shared'
    }
  } catch (err) {
    // 사용자가 공유를 취소한 경우는 실패로 보지 않는다
    if (err instanceof DOMException && err.name === 'AbortError') return 'shared'
  }

  return (await copyText(`${text}\n${url}`)) ? 'copied' : 'failed'
}
