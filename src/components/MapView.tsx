import { useRef, useState, type PointerEvent } from 'react'

export interface Pin { x: number; y: number; label?: string; text?: string; kind?: 'me' | 'dest' | 'stop' | 'driver' }

/**
 * 示意地圖(可拖曳)。Figma 中為灰底地圖框 +「拖曳地圖查看周邊」,原型以 SVG 道路示意。
 * pins 座標為 0–100 的百分比。route=true 時依序連線。
 */
export function MapView({ pins = [], height = 237, route, hint = '拖曳地圖查看周邊', full }: {
  pins?: Pin[]; height?: number | string; route?: boolean; hint?: string; full?: boolean
}) {
  const [off, setOff] = useState({ x: 0, y: 0 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const down = (e: PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y }
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d) return
    const clamp = (v: number) => Math.max(-180, Math.min(180, v))
    setOff({ x: clamp(d.ox + e.clientX - d.x), y: clamp(d.oy + e.clientY - d.y) })
  }
  const up = () => { drag.current = null }
  const pts = pins.map((p) => `${p.x}%,${p.y}%`)

  return (
    <div className={`map ${full ? 'map--full' : ''}`} style={{ height }} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      role="img" aria-label={`地圖:${pins.map((p) => p.label ?? p.text).filter(Boolean).join('、')}`}>
      <div className="map__layer" style={{ transform: `translate(${off.x}px, ${off.y}px)` }}>
        <svg width="100%" height="100%" aria-hidden>
          <defs>
            <pattern id="blocks" width="120" height="120" patternUnits="userSpaceOnUse">
              <rect width="120" height="120" fill="var(--map-base)" />
              <path d="M0 60H120M60 0V120" stroke="var(--map-road)" strokeWidth="10" />
              <path d="M0 20H120M20 0V120" stroke="var(--map-road)" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blocks)" />
          <rect x="44%" y="36%" width="14%" height="16%" rx="12" fill="var(--map-park)" />
          <rect x="10%" y="10%" width="9%" height="40%" rx="20" fill="#d4e6f2" />
        </svg>
        <div style={{ position: 'absolute', inset: 200 }}>
          {route && pins.length > 1 && (
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, overflow: 'visible' }} aria-hidden>
              {pts.slice(1).map((p, i) => {
                const [x1, y1] = pts[i].split(',')
                const [x2, y2] = p.split(',')
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--primary-text)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
              })}
            </svg>
          )}
          {pins.map((p, i) => (
            <div key={i} className={`map__pin map__pin--${p.kind ?? 'stop'}`} style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              {p.label && <span className="map__pin-label">{p.label}</span>}
              <span className="map__pin-dot">{p.text ?? ''}</span>
            </div>
          ))}
        </div>
      </div>
      {hint && <span className="map__hint text-label">{hint}</span>}
    </div>
  )
}
