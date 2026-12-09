import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import './c.css'
import bgCircle from '../../assets/c/calm-bg-circle.svg'
import ear1 from '../../assets/c/calm1-ear.svg'
import head1 from '../../assets/c/calm1-head.svg'
import mouth1 from '../../assets/c/calm1-mouth.svg'
import eye1 from '../../assets/c/calm1-eye.svg'
import nose1 from '../../assets/c/calm1-nose.svg'
import hand1 from '../../assets/c/calm1-hand.svg'
import calm2 from '../../assets/c/calm2.svg'
import boneEnd from '../../assets/c/calm3-bone-end.svg'
import ear3 from '../../assets/c/calm3-ear.svg'
import head3 from '../../assets/c/calm3-head.svg'
import mouth3 from '../../assets/c/calm3-mouth.svg'
import eye3 from '../../assets/c/calm3-eye.svg'
import nose3 from '../../assets/c/calm3-nose.svg'
import { log } from '../../research/logger'
import { custom } from '../../images/slots'

/** 插圖區(可替換圖片)的一個圖層:[src, left, top, width, height] */
type Layer = [string, number, number, number, number]
const img = ([src, left, top, width, height]: Layer, k: number, style?: CSSProperties) =>
  <img key={k} src={src} alt="" style={{ left, top, width, height, ...style }} />
const glyph = (ch: string, left: number, top: number, size: number, color: string, k: string) =>
  <span key={k} className="c-illust__glyph" style={{ left, top, fontSize: size, color }}>{ch}</span>

const DOG1: Layer[] = [
  [bgCircle, 50, 25, 180, 160], [ear1, 77.2, 82, 33, 61.6], [ear1, 149.8, 82, 33, 61.6], [head1, 80.5, 71, 99, 92.4],
  [mouth1, 102.5, 117.2, 55, 39.6], [eye1, 105.8, 99.6, 11, 11], [eye1, 143.2, 99.6, 11, 11], [nose1, 121.2, 121.6, 17.6, 12.1],
]
const DOG3: Layer[] = [
  [boneEnd, 115, 115, 22, 22], [boneEnd, 115, 135, 22, 22], [boneEnd, 205, 115, 22, 22], [boneEnd, 205, 135, 22, 22],
  [ear3, 36.8, 63, 27, 50.4], [ear3, 96.2, 63, 27, 50.4], [head3, 39.5, 54, 81, 75.6], [mouth3, 57.5, 91.8, 45, 32.4],
  [eye3, 60.2, 77.4, 9, 9], [eye3, 90.8, 77.4, 9, 9], [nose3, 72.8, 95.4, 14.4, 9.9],
]

const CARDS: { title: string; body: string; art: ReactNode }[] = [
  {
    title: '輕聲說話，保持平靜',
    body: '用平常的語氣叫牠的名字，動作放慢、避免大聲。你的情緒穩定，牠也會比較安心。',
    art: (
      <div className="c-illust">
        {DOG1.map((l, i) => img(l, i))}
        {/* 手:64×40 旋轉 20°,外框 73.8×59.5 置於 (156.3, 43) */}
        {img([hand1, 156.32 + (73.821 - 64) / 2, 43 + (59.477 - 40) / 2, 64, 40], 99, { transform: 'rotate(20deg)' })}
        {glyph('♥', 210, 25, 22, '#ed6b61', 'h1')}
        {glyph('♥', 232, 53, 14, '#ed6b61', 'h2')}
      </div>
    ),
  },
  {
    title: '給熟悉的毯子或玩具',
    body: '帶有家裡味道的物品能降低陌生環境的緊張感，可以鋪在外出籠或腿上。',
    art: <div className="c-illust c-illust--plain">{img([calm2, 0, 0, 280, 210], 0)}</div>,
  },
  {
    title: '小份量零食轉移注意',
    body: '在牠安靜下來時給一小塊零食，讓「等車」和好事產生連結。',
    art: (
      <div className="c-illust">
        {img([bgCircle, 50, 25, 180, 160], 0)}
        <span style={{ left: 125, top: 125, width: 90, height: 22, borderRadius: 11, background: '#f7e5c7' }} />
        {DOG3.map((l, i) => img(l, i + 1))}
        {glyph('✦', 210, 45, 18, 'var(--primary)', 's1')}
        {glyph('✦', 240, 75, 12, 'var(--primary)', 's2')}
        {glyph('✦', 180, 30, 10, 'var(--primary)', 's3')}
      </div>
    ),
  },
]

/** C11 安撫小卡(新增)(484:3653) — ① 我知道了 → 回 C07 等待司機 */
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
    <Screen title="安撫小卡" footer={<Button onClick={() => { log('comfort_done', { maxIndex: seen.current.max }); back() }}>我知道了</Button>}>
      <div className="c-flow" style={{ marginTop: 1 }}>
        <p className="text-secondary" style={{ font: '400 14px/normal var(--font-family)' }}>等車時，跟著小卡一步步安撫毛孩</p>
        <div className="c-cards" ref={ref} onScroll={onScroll} style={{ marginTop: 12 }}>
          {CARDS.map((c, i) => (
            <article key={c.title} className="c-calm" aria-label={`步驟 ${i + 1}`}>
              {custom(`C11-${i + 1}`)
                ? <div className="c-illust c-illust--plain"><img src={custom(`C11-${i + 1}`)} alt="" style={{ left: 0, top: 0, width: 280, height: 210, objectFit: 'contain' }} /></div>
                : c.art}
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
