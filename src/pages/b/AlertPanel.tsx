import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { StreetMap } from '../../components/StreetMap'
import { BOverlay } from './BOverlay'
import { ME } from './hospitals'
import iconBg from '../../assets/b/b01-icon-bg.svg'
import { log } from '../../research/logger'
import './b.css'

/** 附近休息地點(Overlay 484:3880)— 以共用街道地圖呈現 */
const REST_PINS = [
  { ...ME, text: '我', label: '你在這裡', tone: 'primary' as const },
  { x: 586, y: 676, text: '1', label: '公園涼亭 120m', tone: 'primary' as const, size: 22 },
  { x: 660, y: 560, text: '2', label: '寵物友善咖啡 250m', tone: 'primary' as const, size: 22 },
  { x: 690, y: 700, text: '3', label: '河堤長椅 300m', tone: 'primary' as const, size: 22 },
]

/**
 * 行程異常通知（只跳出一次）(2038:11822「通知中」;§B5)— 同時用於 /b/01 示範與 A12 導航中跳出的疊層。
 * 目前狀況(下大雨)+「避雨地點」輸入欄(預設 → 輸入中 → 已填,484:3416;Enter 開「附近休息地點」484:3880)
 * ① 我需要協助 → B02 ② 查看替代路線 → A18 ③ 知道了，繼續導航 → onContinue ④ 關閉通知 ✕ → onClose(預設同 onContinue)
 */
export function AlertPanel({ onContinue, onClose }: { onContinue: () => void; onClose?: () => void }) {
  const nav = useNavigate()
  const [query, setQuery] = useState('')
  const [typing, setTyping] = useState(false)
  const [restOpen, setRestOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  const startTyping = () => { setTyping(true); requestAnimationFrame(() => input.current?.focus()) }
  const logged = useRef(-1)
  /** 只記長度,不記內容;同一長度不重複記 */
  const logInput = () => { if (query.length && query.length !== logged.current) { logged.current = query.length; log('shelter_input', { length: query.length }) } }
  const submit = () => { logInput(); log('rest_overlay_opened'); setTyping(false); input.current?.blur(); setRestOpen(true) }
  const state = typing ? 'typing' : query ? 'filled' : 'default'

  return (
    <>
      <section className="b01-sheet" aria-labelledby="b01-title">
        <button type="button" className="b01-close" aria-label="關閉通知"
          onClick={() => { log('alert_closed', { via: 'close' }); (onClose ?? onContinue)() }}>✕</button>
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
              onBlur={() => { setTyping(false); logInput() }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <Button variant="outline" icon="help" onClick={() => { log('alert_help_clicked'); nav('/b/02') }}>我需要協助</Button>
          <Button variant="outline" icon="route" onClick={() => { log('alert_alt_route_clicked'); nav('/a/18') }}>查看替代路線</Button>
          <Button icon="navigation" onClick={() => { log('alert_closed', { via: 'continue' }); onContinue() }}>知道了，繼續導航</Button>
        </div>
      </section>

      <BOverlay open={restOpen} onClose={() => setRestOpen(false)} label="附近可以坐下來休息的地點">
        <div className="b01-rest">
          <h2 className="b-overlay__title">附近可以坐下來休息的地點</h2>
          <StreetMap className="b01-rest__map" height={300} pins={REST_PINS} initialCenter={{ x: 640, y: 630 }} legend={false} />
          <p className="b01-rest__legend">① 公園涼亭・有遮蔭　② 寵物友善咖啡・可內用　③ 河堤長椅・通風</p>
          <Button className="b01-rest__close" onClick={() => setRestOpen(false)}>關閉</Button>
        </div>
      </BOverlay>
    </>
  )
}
