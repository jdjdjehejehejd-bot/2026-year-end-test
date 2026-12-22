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

  /**
   * 5) 후원 버튼 미리보기 (2026-12-22 T2 검수용)
   *    donationUrl이 비어 있을 때 true면 결과 화면 하단에 '제작자 응원하기' 버튼을
   *    보여 주되, 누르면 결제 페이지 대신 화면 안에 미리보기 안내 문구만 표시한다.
   *    노출·클릭은 이 기기의 테스트용 집계(localStorage 'y2027.preview')에만 남고
   *    실제 유입·후원 집계와 섞이지 않는다. 실제 후원 링크는 donationUrl에 넣는다.
   */
  supportPreview: true,
  previewNotice: '미리보기: 결제는 진행되지 않아요',
}
