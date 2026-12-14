# 2026 연말 결산 · 나의 2027 생존 캐릭터 테스트

연말에 인스타 스토리/카톡으로 돌리기 좋은 **8문항 성격 테스트** 웹앱.
서버·DB·유료 API 없이 100% 브라우저에서 돌아간다.

- 라이브: https://jdjdjehejehejd-bot.github.io/2026-year-end-test/
- 스택: Vite + React + TypeScript, 정적 배포(GitHub Pages, GitHub Actions 자동 배포)

## 쓰는 법

| 하고 싶은 것 | 고칠 파일 |
| --- | --- |
| 질문/보기 바꾸기 | `src/data/questions.ts` |
| 캐릭터(8종) 문구·등급·궁합 바꾸기 | `src/data/characters.ts` |
| 광고(AdSense/AdFit)·후원 링크 | `src/config.ts` |
| 공유 카드 디자인(1080×1350 PNG) | `src/lib/card.ts` |
| 색/타이포/레이아웃 | `src/styles.css` |

## 광고·후원 붙이는 곳

결과 화면 맨 아래 `AdBannerSlot` 컴포넌트가 자리다.
**`src/config.ts` 한 곳만 고치면 된다.**

```ts
// Google AdSense 승인 후
adsense: { client: 'ca-pub-...', slot: '...' },

// 또는 카카오 AdFit 광고단위
adfit: { unit: 'DAN-...' },

// 후원 링크(카카오페이/토스/BMAC). 비우면 버튼 숨김
donationUrl: 'https://...',
```

- `adsense`가 채워지면 → AdSense 배너
- `adfit`이 채워지면 → AdFit 배너 (adsense 비었을 때)
- 둘 다 비고 `showPlaceholder: true`면 → 점선 "AD" 자리만 표시
- 아무것도 없으면 → 아무것도 안 그린다(레이아웃 영향 없음)

## 로컬 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입체크 + 빌드 (dist/)
npm run preview  # 빌드 결과 미리보기
```

## 배포

`main`에 푸시하면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages로 올린다.

- Settings → Pages → Source: **GitHub Actions**
- 커스텀 도메인을 붙이면 `vite.config.ts`의 `base`를 `'/'`로 바꾸고
  `index.html`의 `og:image`/`og:url` 절대 주소도 같이 바꿀 것.

## 참고

- 링크 공유 시 `?type=owl` 같은 파라미터가 붙어, 친구가 열면 랜딩에 "친구는 XX 유형이래"가 뜬다.
- 결과 이미지 저장은 캔버스로 그려서 내려받는다(외부 이미지 요청 없음).
- 참여자 수는 서버가 없어서 시드 + 날짜 기반으로 계산한다(`src/lib/quiz.ts`).
