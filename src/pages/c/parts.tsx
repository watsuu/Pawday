import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import './c.css'
import mapImg from '../../assets/c/map.png'
import pinSolidYellow from '../../assets/c/pin-solid-yellow.svg'
import pinSolidRed from '../../assets/c/pin-solid-red.svg'
import pinYellow from '../../assets/c/pin-yellow.svg'
import pinRed from '../../assets/c/pin-red.svg'
import toggleOn from '../../assets/c/toggle-on.svg'
import toggleOff from '../../assets/c/toggle-off.svg'
import avatar from '../../assets/c/driver-avatar.svg'
import carPhoto from '../../assets/c/driver-car.svg'

/** 顯示用:半形括號轉 Figma 使用的全形括號 */
export const fw = (s: string) => s.replace(/\(/g, '（').replace(/\)/g, '）')

const PINS = { 'solid-yellow': pinSolidYellow, 'solid-red': pinSolidRed, yellow: pinYellow, red: pinRed }
export interface CPin { x: number; y: number; icon: keyof typeof PINS; label: string }

/**
 * 地圖(可拖曳)325:2011 — Figma 的地圖圖層(560×560)+ Icon/pin + 地圖資訊泡泡。
 * pins 座標為地圖圖層上的 px(與 Figma 相同)。
 */
export function CMap({ height, pins, badge, bleed }: { height: number; pins: CPin[]; badge?: ReactNode; bleed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [off, setOff] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const down = (e: PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y }
    ;(e.currentTarget as Element).setPointerCapture?.(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    const el = ref.current
    if (!d || !el) return
    const clamp = (v: number, min: number) => Math.max(Math.min(0, min), Math.min(0, v))
    setOff({ x: clamp(d.ox + e.clientX - d.x, el.clientWidth - 560), y: clamp(d.oy + e.clientY - d.y, el.clientHeight - 560) })
  }
  const up = () => { drag.current = null }
  return (
    <div ref={ref} className={`c-map ${bleed ? 'c-map--bleed c-bleed' : ''}`} style={{ height }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      role="img" aria-label={`地圖:${pins.map((p) => p.label).join('、')}`}>
      <div className="c-map__layer" style={{ transform: `translate(${off.x}px, ${off.y}px)` }}>
        <img className="c-map__img" src={mapImg} alt="" draggable={false} />
        {pins.map((p) => (
          <div key={p.label} className="c-map__pin" style={{ left: p.x, top: p.y }}>
            <img src={PINS[p.icon]} alt="" draggable={false} />
            <span className="c-bubble">{p.label}</span>
          </div>
        ))}
      </div>
      <span className="c-bubble c-bubble--hint">拖曳地圖查看周邊</span>
      {badge && <span className="c-bubble c-bubble--strong c-bubble--badge" aria-live="polite">{badge}</span>}
    </div>
  )
}

/** 搜尋元件「開關」變體:分隔線色底 + 開關 icon(71:653 / 52:168) */
export function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="c-toggle-row" onClick={() => onChange(!checked)}>
      <span>{label}</span>
      <img src={checked ? toggleOn : toggleOff} alt="" />
    </button>
  )
}

/** 司機資訊卡(C08 已抵達 512:2528 / C10 495:2739) */
export function DriverCard({ status, rows, car }: { status?: string; rows: [string, ReactNode][]; car?: boolean }) {
  return (
    <div className="c-driver">
      {status && <span className="c-pill">{status}</span>}
      <div className="c-driver__head">
        <img src={avatar} alt="陳志明 司機的大頭貼" />
        <div className="c-flow" style={{ gap: 4, alignItems: 'flex-start' }}>
          <span className="c-driver__name">陳志明 司機</span>
          <span className="c-pill c-pill--sm">✓ 寵物友善認證司機</span>
          <span className="c-driver__stat">★ 4.9・已完成 328 趟・服務寵物 152 次</span>
        </div>
      </div>
      <hr />
      {car && (
        <div className="c-driver__car">
          <img src={carPhoto} alt="車輛照片" />
          <div className="c-flow" style={{ gap: 2 }}>
            <span className="c-plate-label">車牌</span>
            <span className="c-plate">ABC-1234</span>
            <span className="c-driver__stat">白色 Toyota Sienna</span>
          </div>
        </div>
      )}
      {rows.map(([k, v]) => <div key={k} className="c-row"><span>{k}</span><span>{v}</span></div>)}
    </div>
  )
}
