import { TutorialGate } from '../t/tutorial'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { log } from '../../research/logger'
import { HOME_DATE_LINE, HOME_PICKS, SPOTS } from './spots'
import './new.css'

/**
 * A01 主頁總覽 (450:4623 v4):今天推薦去哪裡(3 張直式推薦卡,真實活動;日期與標記照 Figma 固定)
 * → 景點專屬頁 ⑱;往下滑:我的出遊回憶 → A21;固定底部:開始安排行程 → A03。
 */
export default function A01Home() {
  const nav = useNavigate()
  return (
    <>
    <TutorialGate />
    <Screen
      title="主頁"
      back={false}
      tab="home"
      footer={<div className="footer--plain"><Button icon="plus" onClick={() => nav('/a/03')}>開始安排行程</Button></div>}
    >
      <div className="stack" style={{ gap: 12 }}>
      <div className="stack" style={{ gap: 8 }}>
        <h2 className="a-h18">今天推薦去哪裡</h2>
        <p className="a01-date">{HOME_DATE_LINE}</p>
      </div>
      {HOME_PICKS.map((p) => {
        const s = SPOTS[p.id]
        return (
          <button key={p.id} type="button" className="a01-pick" onClick={() => { log('place_opened', { place: p.id, from: 'home' }); nav(`/a/05/${p.id}`) }}>
            <span className="a01-pick__photo" style={{ backgroundImage: `url(${p.photo})` }}>
              <span className="a01-pick__badge">{p.badge}</span>
            </span>
            <span className="a01-pick__body">
              <span className="a01-pick__row">
                <span className="a01-pick__name">{s.name}</span>
                <span className="a01-pick__km">直線約 {s.km} km</span>
              </span>
              <span className="a01-pick__desc">{p.desc}</span>
              <span className="a01-pick__event">{p.event}</span>
            </span>
          </button>
        )
      })}
      {/* 列 / 我的出遊回憶(4081:13758)→ A21 */}
      <button type="button" className="n-row n-row--home" onClick={() => { log('memories_opened', { from: 'home' }); nav('/a/21') }}>
        <Icon name="photo" />
        <span className="n-row__body"><span className="n-row__title">我的出遊回憶</span></span>
        <span className="n-row__chev" aria-hidden>›</span>
      </button>
      </div>
    </Screen>
    </>
  )
}
