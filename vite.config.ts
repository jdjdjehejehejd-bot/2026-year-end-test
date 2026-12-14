import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 프로젝트 사이트라서 base 경로가 저장소 이름과 같아야 한다.
// (커스텀 도메인을 붙이면 '/'로 바꾸면 됨)
export default defineConfig({
  plugins: [react()],
  base: '/2026-year-end-test/',
  build: {
    target: 'es2019',
    cssMinify: true,
  },
})
