import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'

const CARDS = [
  { mark: '♥', title: '輕聲說話,保持平靜', body: '用平常的語氣叫牠的名字,動作放慢、避免大聲。你的情緒穩定,牠也會比較安心。' },
  { mark: '♥', title: '給熟悉的毯子或玩具', body: '帶有家裡味道的物品能降低陌生環境的緊張感,可以鋪在外出籠或腿上。' },
  { mark: '✦', title: '小份量零食轉移注意', body: '在牠安靜下來時給一小塊零食,讓「等車」和好事產生連結。' },
]

/** C11 安撫小卡(新增)(484:3653) — ① 我知道了 → 回 C07 */
export default function C11Calm() {
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const onScroll = () => {
    const el = ref.current
    if (el) setIdx(Math.round(el.scrollLeft / (el.firstElementChild as HTMLElement).offsetWidth))
  }
  return (
    <Screen title="安撫小卡" footer={<Button onClick={() => nav(-1)}>我知道了</Button>}>
      <p className="text-title-sm">等車時,跟著小卡一步步安撫毛孩</p>
      <div className="carousel" ref={ref} onScroll={onScroll}>
        {CARDS.map((c, i) => (
          <Card key={c.title} style={{ width: 300, minHeight: 320, background: 'var(--primary-subtle)', borderColor: 'var(--primary)', gap: 12 }}>
            <span className="text-label text-secondary">步驟 {i + 1} / {CARDS.length}</span>
            <span style={{ fontSize: 40, color: 'var(--primary-text)' }} aria-hidden>{c.mark}</span>
            <h2 className="text-title-lg">{c.title}</h2>
            <p className="text-body">{c.body}</p>
          </Card>
        ))}
      </div>
      <div className="row" style={{ justifyContent: 'center' }} aria-label={`第 ${idx + 1} 張,共 ${CARDS.length} 張`}>
        {CARDS.map((_, i) => <span key={i} style={{ width: i === idx ? 20 : 8, height: 8, borderRadius: 4, background: i === idx ? 'var(--primary-text)' : 'var(--gray-divider)', transition: 'width .2s' }} />)}
      </div>
      <span className="text-label text-secondary center">← 左右滑動看下一張 →</span>
    </Screen>
  )
}
