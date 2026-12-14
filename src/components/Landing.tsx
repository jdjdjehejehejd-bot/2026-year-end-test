import { CHARACTERS, type Character } from '../data/characters'

interface Props {
  participants: number
  friend: Character | null
  onStart: () => void
  onShowAll: () => void
}

export default function Landing({ participants, friend, onStart, onShowAll }: Props) {
  return (
    <div className="screen landing">
      <div className="landing-top">
        <span className="pill">
          <span className="pill-dot" />
          2026 연말 결산 · 8문항 · 30초
        </span>

        <h1>
          2026년의 나로 뽑는
          <br />
          <span className="accent">2027년 생존 캐릭터</span>
        </h1>

        <p className="lede">
          2026년에 어떻게 살아남았는지 8개만 물어볼게.
          <br />
          결과는 이미지로 저장해서 친구랑 궁합까지 볼 수 있어.
        </p>

        {friend && (
          <div className="friend-note">
            <span className="friend-note-emoji">{friend.emoji}</span>
            <p>
              친구는 <b>{friend.title}</b>
              <br />
              <span className="muted">너는 뭐 나올까?</span>
            </p>
          </div>
        )}
      </div>

      <div className="landing-hero">
        <div className="emoji-strip" aria-hidden="true">
          {CHARACTERS.map((c) => (
            <span key={c.id} style={{ ['--g1' as string]: c.gradient[0], ['--g2' as string]: c.gradient[1] }}>
              {c.emoji}
            </span>
          ))}
        </div>
        <div className="count">
          <span className="live-dot" />
          지금까지 <b>{participants.toLocaleString('ko-KR')}</b>명 참여
        </div>
      </div>

      <div className="landing-actions">
        <button type="button" className="btn-primary" onClick={onStart}>
          테스트 시작하기
        </button>
        <button type="button" className="btn-ghost" onClick={onShowAll}>
          8개 유형 먼저 구경하기
        </button>
        <p className="foot">
          100% 무료 · 로그인 없음 · 결과는 이 기기에서만 계산돼
          <br />
          재미로 보는 테스트야. 2027은 네가 만드는 거고.
        </p>
      </div>
    </div>
  )
}
