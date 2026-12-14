/**
 * 수익화 설정 — 나중에 광고/후원을 붙일 때 고치는 곳은 여기 한 파일뿐이다.
 * (컴포넌트는 src/components/AdBannerSlot.tsx)
 */
export const MONETIZATION = {
  /**
   * 1) Google AdSense
   *    AdSense 승인 후 아래 두 값을 채우면 결과 화면 하단에 실제 배너가 뜬다.
   *    client: 'ca-pub-0000000000000000'
   *    slot:   '0000000000'
   */
  adsense: {
    client: '',
    slot: '',
  },

  /**
   * 2) 카카오 AdFit
   *    광고단위 ID(예: 'DAN-xxxxxxxx')를 넣으면 AdSense 대신 AdFit 배너가 뜬다.
   */
  adfit: {
    unit: '',
  },

  /**
   * 3) 심사 전에 자리만 미리 보고 싶을 때 true.
   *    true면 방문자에게도 점선 "AD" 자리가 보인다. (운영 중에는 false 권장)
   */
  showPlaceholder: false,

  /**
   * 4) 후원 링크 (카카오페이 송금 링크, Buy Me a Coffee, 토스 송금 링크 등)
   *    비워두면 후원 버튼이 아예 숨겨진다. 링크를 넣으면 결과 화면 하단에 조그맣게 나타난다.
   */
  donationUrl: '',
  donationLabel: '제작자 응원하기 ☕',
}
