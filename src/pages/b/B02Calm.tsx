import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import art1 from '../../assets/b/calm-card-1.jpg'
import art2 from '../../assets/b/calm-card-2.jpg'
import art3 from '../../assets/b/calm-card-3.jpg'
import { log } from '../../research/logger'
import './b.css'

/** 安撫小卡;插圖 = Figma 插圖區(可替換圖片)4081:13821 / 13838 / 13859 */
const CARDS = [
  { title: '輕聲說話，保持平靜', body: '用平常的語氣叫牠的名字，動作放慢、避免大聲。你的情緒穩定，牠也會比較安心。', art: art1 },
  { title: '給熟悉的毯子或玩具', body: '帶有家裡味道的物品能降低陌生環境的緊張感，可以鋪在外出籠或腿上。', art: art2 },
  { title: '小份量零食轉移注意', body: '在牠安靜下來時給一小塊零食，讓「等待」和好事產生連結。', art: art3 },
]
/** 卡寬 320 + 間距 12 */
const PITCH = 332

/**
 * B02-4 寵物安撫 (4081:13766) — /b/02/4
 * ① 3 張安撫小卡左右滑,頁碼點跟著變 ② 情況緊急：找動物醫院 → B05;返回 → B02;✕ → A01
 */
export default function B02Calm() {
  const nav = useNavigate()
  const ref = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const i = Math.max(0, Math.min(CARDS.length - 1, Math.round(el.scrollLeft / PITCH)))
    if (i !== idx) { log('calm_card_viewed', { index: i }); setIdx(i) }
  }
  const goTo = (i: number) => ref.current?.scrollTo({ left: i * PITCH, behavior: 'smooth' })

  return (
    <Screen title="寵物安撫" tab="help" close backFallback="/b/02"
      footer={
        <Button className="b-btn-red" onClick={() => { log('sos_clicked', { from: 'B02-4' }); nav('/b/05') }}>
          情況緊急：找動物醫院
        </Button>
      }>
      <div className="b-body b024-body">
        <p className="b024-lead">這個時候，跟著小卡一步步安撫毛孩</p>
        <div className="b024-cards" ref={ref} onScroll={onScroll} aria-label="安撫小卡（可左右滑）">
          {CARDS.map((c, i) => (
            <article key={c.title} className="b024-card" aria-label={`步驟 ${i + 1} / ${CARDS.length}`}>
              <img className="b024-card__art" src={c.art} width={280} height={210} alt="" />
              <span className="b024-card__step">步驟 {i + 1} / {CARDS.length}</span>
              <h2 className="b024-card__title">{c.title}</h2>
              <p className="b024-card__body">{c.body}</p>
            </article>
          ))}
        </div>
        <div className="b024-dots" role="tablist" aria-label={`第 ${idx + 1} 張，共 ${CARDS.length} 張`}>
          {CARDS.map((c, i) => (
            <button key={c.title} type="button" role="tab" aria-selected={i === idx} aria-label={`步驟 ${i + 1}`}
              className={i === idx ? 'is-on' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
        <p className="b024-hint">← 左右滑動看下一張 →</p>
      </div>
    </Screen>
  )
}
