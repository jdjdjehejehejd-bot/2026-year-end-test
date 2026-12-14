import { useEffect, useRef } from 'react'
import { MONETIZATION } from '../config'

/**
 * 결과 화면 맨 아래 광고 자리.
 *
 * ★ 광고를 실제로 붙이는 법 (설정은 src/config.ts 한 곳만 고치면 된다)
 *
 *   [Google AdSense]
 *   1. AdSense에서 사이트 승인을 받는다.
 *   2. src/config.ts 의 MONETIZATION.adsense.client / slot 을 채운다.
 *   3. 끝. 이 컴포넌트가 스크립트를 불러오고 <ins class="adsbygoogle"> 를 그린다.
 *
 *   [카카오 AdFit]
 *   1. AdFit에서 매체 등록 후 광고단위를 만든다.
 *   2. src/config.ts 의 MONETIZATION.adfit.unit 에 'DAN-...' 값을 넣는다.
 *   3. 끝. AdSense가 비어 있으면 자동으로 AdFit이 쓰인다.
 *
 *   설정이 비어 있으면 이 컴포넌트는 아무것도 그리지 않는다(레이아웃 영향 0).
 */
export default function AdBannerSlot() {
  const holderRef = useRef<HTMLDivElement | null>(null)
  const { adsense, adfit, showPlaceholder } = MONETIZATION

  const hasAdsense = Boolean(adsense.client && adsense.slot)
  const hasAdfit = Boolean(adfit.unit)

  useEffect(() => {
    if (!hasAdsense) return

    const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense.client}`
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement('script')
      script.async = true
      script.crossOrigin = 'anonymous'
      script.src = src
      document.head.appendChild(script)
    }

    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      w.adsbygoogle = w.adsbygoogle || []
      w.adsbygoogle.push({})
    } catch {
      /* 광고 스크립트가 막혀도 앱은 그대로 동작 */
    }
  }, [hasAdsense, adsense.client])

  useEffect(() => {
    if (!hasAdfit || hasAdsense) return
    if (!document.querySelector('script[src*="kas/static/ba.min.js"]')) {
      const script = document.createElement('script')
      script.async = true
      script.src = 'https://t1.daumcdn.net/kas/static/ba.min.js'
      document.head.appendChild(script)
    }
  }, [hasAdfit, hasAdsense])

  if (hasAdsense) {
    return (
      <div className="ad-slot" ref={holderRef} aria-label="광고">
        <ins
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={adsense.client}
          data-ad-slot={adsense.slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    )
  }

  if (hasAdfit) {
    return (
      <div className="ad-slot" ref={holderRef} aria-label="광고">
        <ins
          className="kakao_ad_area"
          style={{ display: 'none' }}
          data-ad-unit={adfit.unit}
          data-ad-width="320"
          data-ad-height="100"
        />
      </div>
    )
  }

  // 아직 광고가 설정되지 않은 상태
  if (!showPlaceholder) return null

  return (
    <div className="ad-slot ad-slot--empty" aria-hidden="true">
      <span>AD · 파트너 배너 자리</span>
    </div>
  )
}
