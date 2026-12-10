import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import mapUrl from '../assets/map/street-map.jpg'

/**
 * 地圖區(可拖曳・可縮放)— Figma v3 共用地圖元件。
 *
 * 座標系:Figma「遠」圖層的像素,850×850。zoom 1 = 850px 顯示,zoom 2 = Figma「近」(1700px)。
 * 從 Figma 換算:x = 釘子 left + size/2 − 圖層 left;y 同理。
 *   例:A08 圖層 left −330.37 / top −432.73 → 起 {620.32, 626.02}、終 {408.5, 484.75}。
 * 初始畫面:initialCenter = 視窗中心對應的地圖座標(A08 358×237 框 → {509.37, 551.23})。
 */
export const MAP_W = 850
export const MAP_H = 850

export interface MapPoint { x: number; y: number }
export interface StreetMapPin extends MapPoint {
  /** 釘子旁的白色名稱標籤 */
  label?: string
  /** 釘子內文字,例:起 / 終 / 1 / 我 */
  text?: string
  tone?: 'primary' | 'dark' | 'accent' | 'white'
  /** 直徑,預設 26(中途停靠點 22) */
  size?: number
}
export interface StreetMapProps {
  height?: number | string
  pins?: StreetMapPin[]
  route?: MapPoint[]
  /** 左上白色訊息標籤 */
  badge?: ReactNode
  legend?: boolean
  scale?: boolean
  initialCenter?: MapPoint
  initialZoom?: number
  minZoom?: number
  maxZoom?: number
  /** 點擊地圖(拖曳後不觸發) */
  onClick?: (e: MouseEvent<HTMLDivElement>) => void
  /** 放在地圖座標內、隨地圖縮放的額外元素 */
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

interface View { zoom: number; cx: number; cy: number }

export function StreetMap({
  height = 237, pins = [], route, badge, legend = true, scale = true,
  initialCenter = { x: MAP_W / 2, y: MAP_H / 2 }, initialZoom = 1, minZoom = 1, maxZoom = 2,
  onClick, children, className = '', style,
}: StreetMapProps) {
  const box = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 358, h: typeof height === 'number' ? height : 237 })
  const [view, setView] = useState<View>({ zoom: initialZoom, cx: initialCenter.x, cy: initialCenter.y })
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const moved = useRef(0)

  const clamp = useCallback((v: View, w = size.w, h = size.h): View => {
    const zMin = Math.max(minZoom, w / MAP_W, h / MAP_H)
    const zoom = Math.min(maxZoom, Math.max(zMin, v.zoom))
    const hw = w / 2 / zoom, hh = h / 2 / zoom
    return { zoom, cx: Math.min(MAP_W - hw, Math.max(hw, v.cx)), cy: Math.min(MAP_H - hh, Math.max(hh, v.cy)) }
  }, [size.w, size.h, minZoom, maxZoom])

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width, h = e.contentRect.height
      setSize({ w, h })
      setView((v) => clamp(v, w, h))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [clamp])

  /** 以畫面座標 (px, py) 為錨點縮放 */
  const zoomAt = useCallback((factor: number, px = size.w / 2, py = size.h / 2) => {
    setView((v) => {
      const zoom = Math.min(maxZoom, Math.max(minZoom, v.zoom * factor))
      const mx = v.cx + (px - size.w / 2) / v.zoom
      const my = v.cy + (py - size.h / 2) / v.zoom
      return clamp({ zoom, cx: mx - (px - size.w / 2) / zoom, cy: my - (py - size.h / 2) / zoom })
    })
  }, [clamp, size.w, size.h, minZoom, maxZoom])

  // 滾輪縮放(需 passive:false 才能阻止頁面捲動)
  useEffect(() => {
    const el = box.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const r = el.getBoundingClientRect()
      zoomAt(Math.exp(-e.deltaY * 0.002), e.clientX - r.left, e.clientY - r.top)
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [zoomAt])

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as Element).closest('.street-map__ctrl')) return
    ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.current.size === 1) moved.current = 0
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    const pts = [...pointers.current.entries()]
    if (pts.length === 1) {
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y
      moved.current += Math.abs(dx) + Math.abs(dy)
      setView((v) => clamp({ ...v, cx: v.cx - dx / v.zoom, cy: v.cy - dy / v.zoom }))
    } else if (pts.length === 2) {
      const other = pts.find(([id]) => id !== e.pointerId)![1]
      const d0 = Math.hypot(prev.x - other.x, prev.y - other.y)
      const d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y)
      const r = box.current!.getBoundingClientRect()
      moved.current += 10
      if (d0 > 0) zoomAt(d1 / d0, (e.clientX + other.x) / 2 - r.left, (e.clientY + other.y) / 2 - r.top)
    }
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }
  const onPointerUp = (e: React.PointerEvent) => { pointers.current.delete(e.pointerId) }

  const tx = size.w / 2 - view.cx * view.zoom
  const ty = size.h / 2 - view.cy * view.zoom
  const atMax = view.zoom >= maxZoom - 0.001
  const atMin = view.zoom <= Math.max(minZoom, size.w / MAP_W, size.h / MAP_H) + 0.001

  return (
    <div
      ref={box}
      className={`street-map ${className}`}
      style={{ height, ...style }}
      role="region"
      aria-label="地圖(可拖曳、可縮放)"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={(e) => { if (moved.current < 5 && !(e.target as Element).closest('.street-map__ctrl')) onClick?.(e) }}
    >
      <div className="street-map__layer" style={{ transform: `translate(${tx}px, ${ty}px) scale(${view.zoom})` }}>
        <img src={mapUrl} width={MAP_W} height={MAP_H} alt="" draggable={false} />
        {route && route.length > 1 && (
          <svg className="street-map__route" viewBox={`0 0 ${MAP_W} ${MAP_H}`} width={MAP_W} height={MAP_H} aria-hidden>
            <polyline points={route.map((p) => `${p.x},${p.y}`).join(' ')} vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        {children}
      </div>

      {pins.map((p, i) => {
        const s = p.size ?? 26
        return (
          <span key={i} className={`street-map__pin street-map__pin--${p.tone ?? 'white'}`}
            style={{ left: p.x * view.zoom + tx, top: p.y * view.zoom + ty, width: s, height: s }}>
            {p.text}
            {p.label && <span className="street-map__label">{p.label}</span>}
          </span>
        )
      })}

      {badge && <span className="street-map__badge">{badge}</span>}
      <div className="street-map__ctrl street-map__zoom">
        <button type="button" aria-label="放大" className={atMax ? 'is-off' : ''} aria-disabled={atMax} onClick={() => !atMax && zoomAt(1.5)}>＋</button>
        <button type="button" aria-label="縮小" className={atMin ? 'is-off' : ''} aria-disabled={atMin} onClick={() => !atMin && zoomAt(1 / 1.5)}>−</button>
      </div>
      {scale && (
        <span className="street-map__scale" aria-hidden>
          <i /><b>{view.zoom < 1.5 ? '400 m' : '200 m'}</b>
        </span>
      )}
      {legend && <span className="street-map__legend" aria-hidden><i /><i /><i />人行步道</span>}
      <span className="street-map__credit">© OpenStreetMap 貢獻者</span>
    </div>
  )
}
