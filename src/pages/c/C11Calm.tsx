import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import './c.css'
import art1 from '../../assets/c/calm-card-1.jpg'
import art2 from '../../assets/c/calm-card-2.jpg'
import art3 from '../../assets/c/calm-card-3.jpg'
import { log } from '../../research/logger'

/** 小卡內容;插圖 = Figma 插圖區(可替換圖片)495:2764 / 495:2771 / 495:2778 */
const CARDS = [
  {
    title: '輕聲說話，保持平靜',
    body: '用平常的語氣叫牠的名字，動作放慢、避免大聲。你的情緒穩定，牠也會比較安心。',
    art: art1,
  },
  {
    title: '給熟悉的毯子或玩具',
    body: '帶有家裡味道的物品能降低陌生環境的緊張感，可以鋪在外出籠或腿上。',
    art: art2,
  },
  {
    title: '小份量零食轉移注意',
    body: '在牠安靜下來時給一小塊零食，讓「等車」和好事產生連結。',
    art: art3,
  },
]

/** C11 安撫小卡(新增)(484:3653) — ① 我知道了 / ✕ / 返回 → 回上一頁(C07 等待司機) */
export default function C11Calm() {
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const seen = useRef({ last: 0, max: 0 })
  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const i = Math.min(CARDS.length - 1, Math.round(el.scrollLeft / 332))
    if (i !== seen.current.last) { seen.current = { last: i, max: Math.max(seen.current.max, i) }; log('comfort_card_viewed', { index: i }) }
    setIdx(i)
  }
  const back = () => ((window.history.state?.idx ?? 0) > 0 ? nav(-1) : nav('/c/07'))
  return (
    <Screen title="安撫小卡" onBack={back} headerRight={
      <button className="icon-button" aria-label="關閉" onClick={() => { log('comfort_closed', { maxIndex: seen.current.max }); back() }}><Icon name="close" /></button>
    } footer={<Button onClick={() => { log('comfort_done', { maxIndex: seen.current.max }); back() }}>我知道了</Button>}>
      <div className="c-flow" style={{ marginTop: 1 }}>
        <p className="text-secondary" style={{ font: '400 14px/normal var(--font-family)' }}>等車時，跟著小卡一步步安撫毛孩</p>
        <div className="c-cards" ref={ref} onScroll={onScroll} style={{ marginTop: 12 }}>
          {CARDS.map((c, i) => (
            <article key={c.title} className="c-calm" aria-label={`步驟 ${i + 1}`}>
              <img className="c-illust" src={c.art} alt="" />
              <span className="c-pill c-pill--step">步驟 {i + 1} / {CARDS.length}</span>
              <h2 className="c-calm__title">{c.title}</h2>
              <p className="c-calm__body">{c.body}</p>
            </article>
          ))}
        </div>
        <div className="c-dots" style={{ marginTop: 16 }} aria-label={`第 ${idx + 1} 張,共 ${CARDS.length} 張`}>
          {CARDS.map((_, i) => <span key={i} className={i === idx ? 'is-on' : ''} />)}
        </div>
        <p className="c-hint" style={{ marginTop: 12 }}>← 左右滑動看下一張 →</p>
      </div>
    </Screen>
  )
}
