import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { BOverlay } from './BOverlay'
import iconBg from '../../assets/b/b01-icon-bg.svg'
import restMap from '../../assets/b/b01-rest-map.png'
import { log } from '../../research/logger'
import './b.css'

const REST_PINS = [
  { text: '● 你在這裡', x: 140, y: 120 },
  { text: '① 公園涼亭 120m', x: 60, y: 190 },
  { text: '② 寵物友善咖啡 250m', x: 200, y: 60 },
  { text: '③ 河堤長椅 300m', x: 220, y: 220 },
]

/** B01 行程中異常通知 (192:1303) — ① 我需要協助 → B02 ② 查看替代路線 → A08 ③ 沒事，繼續導航 → A12 */
export default function B01Alert() {
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [typing, setTyping] = useState(false)
  const [restOpen, setRestOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const startTyping = () => { setTyping(true); requestAnimationFrame(() => input.current?.focus()) }
  const submit = () => { log('shelter_search', { length: query.length }); log('rest_overlay_opened'); setTyping(false); input.current?.blur(); setRestOpen(true) }
  const state = typing ? 'typing' : query ? 'filled' : 'default'

  return (
    <Screen title="行程中異常通知" close tab="plan">
      <div className="b-body">
        <section className="b01-sheet" aria-labelledby="b01-title">
          <span className="b01-icon">
            <img src={iconBg} width={56} height={56} alt="" />
            <Icon name="alert" size={28} />
          </span>
          <h2 id="b01-title" className="text-title-md b01-sheet__title">偵測到異常停留／天候劇變</h2>
          <p className="b-subtitle b01-sheet__desc">前方路段大雨，建議調整路線</p>
          <div className="b01-sheet__actions">
            <form
              className={`b01-search b01-search--${state} text-label`}
              role="search"
              onClick={startTyping}
              onSubmit={(e) => { e.preventDefault(); submit() }}
            >
              <Icon name="search" size={22} />
              <input
                ref={input}
                value={query}
                aria-label="搜尋附近避雨地點"
                placeholder={typing ? '' : '搜尋附近避雨地點'}
                onFocus={() => setTyping(true)}
                onBlur={() => setTyping(false)}
                onChange={(e) => setQuery(e.target.value)}
              />
            </form>
            <Button variant="outline" icon="help" onClick={() => { log('alert_option', { option: '我需要協助' }); nav('/b/02') }}>我需要協助</Button>
            <Button variant="outline" icon="route" onClick={() => { log('alert_option', { option: '查看替代路線' }); nav('/a/08') }}>查看替代路線</Button>
            <Button icon="navigation" onClick={() => { log('alert_option', { option: '沒事，繼續導航' }); nav('/a/12') }}>沒事，繼續導航</Button>
          </div>
        </section>
      </div>

      <BOverlay open={restOpen} onClose={() => setRestOpen(false)} label="附近可以坐下來休息的地點">
        <div className="b01-rest">
          <h2 className="b-overlay__title">附近可以坐下來休息的地點</h2>
          <div className="b01-rest__map" tabIndex={0} aria-label="地圖（可拖曳）">
            <div className="b01-rest__canvas">
              <img src={restMap} alt="" />
              {REST_PINS.map((p) => (
                <span key={p.text} className="b01-rest__pin" style={{ left: p.x, top: p.y }}>{p.text}</span>
              ))}
            </div>
          </div>
          <p className="b01-rest__legend">① 公園涼亭・有遮蔭　② 寵物友善咖啡・可內用　③ 河堤長椅・通風</p>
          <Button className="b01-rest__close" onClick={() => setRestOpen(false)}>關閉</Button>
        </div>
      </BOverlay>
    </Screen>
  )
}
