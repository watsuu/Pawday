/**
 * ① 行程規劃流程(A01–A16)頁面專用元件。
 * 共用元件無法表達的 Figma 樣式寫在這裡,樣式見 a.css。
 */
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Button } from '../../components/Buttons'
import { Icon, type IconName } from '../../components/Icon'
import { TODAY, toISO } from '../../components/Pickers'
import { StreetMap, type StreetMapPin } from '../../components/StreetMap'
import wideMap from '../../assets/a/map-wide.jpg'
import { offsetPolyline, pointAlong, stopsAlong, type TripPlace } from './places'
import './a.css'
import './plan.css'

const WEEK = ['日', '一', '二', '三', '四', '五', '六']
/** 「11 月 29 日（日）」(Figma 用全形括號) */
export const fmtDate = (iso: string) => {
  if (!iso) return '尚未安排'
  const d = new Date(`${iso}T00:00`)
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日（${WEEK[d.getDay()]}）`
}
export const weekdayOf = (iso: string) => WEEK[new Date(`${iso}T00:00`).getDay()]

/** 小按鈕(Figma 小按鈕 71:854:左右 13、框線 文字用 色) */
export function AChip({ selected = false, onClick, icon, children }: {
  selected?: boolean; onClick: () => void; icon?: IconName; children: ReactNode
}) {
  return (
    <Button size="sm" variant={selected ? 'primary' : 'outline'} icon={icon} aria-pressed={selected} className="a-chip" onClick={onClick}>
      {children}
    </Button>
  )
}

/** 資訊標籤(不可點)484:2735 */
export function ATag({ children, accent }: { children: ReactNode; accent?: boolean }) {
  return <span className={`a-tag ${accent ? 'a-tag--accent' : ''}`}>{children}</span>
}

/** 下拉選單(物種 484:2895 / 品種 484:2968 / 交通方式 484:3158:實心;起點 484:3198 / 終點 484:3235:框線) */
export function ADropdown<T extends string>({ value, options, onChange, display, placeholder, variant = 'filled', style, menuWidth }: {
  value: T | ''; options: readonly T[]; onChange: (v: T) => void; display?: (v: T) => string
  placeholder?: string; variant?: 'filled' | 'outline'; style?: CSSProperties; menuWidth?: number
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: globalThis.PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  const label = value ? (display ? display(value) : value) : placeholder
  return (
    <div className="a-dd" ref={ref} style={style}>
      <button type="button" className={`a-dd__control a-dd__control--${variant} text-body`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className={`a-dd__value ${value ? '' : 'text-secondary'}`}>{label}</span>
        {variant === 'filled' && <Icon name="chevron-down" size={20} />}
      </button>
      {open && (
        <div className="a-dd__menu" role="listbox" style={menuWidth ? { width: menuWidth } : undefined}>
          {options.map((o) => (
            <button key={o} type="button" role="option" aria-selected={o === value}
              className={`a-dd__option ${o === value ? 'a-dd__option--selected' : ''}`}
              onClick={() => { onChange(o); setOpen(false) }}>
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** 框線多行輸入(特別備注 / 造訪心得 / 留言:358×107) */
export function ATextArea({ value, onChange, placeholder, label }: {
  value: string; onChange: (v: string) => void; placeholder: string; label?: string
}) {
  return (
    <textarea className="a-textarea text-body" value={value} placeholder={placeholder} aria-label={label ?? placeholder}
      maxLength={200} onChange={(e) => onChange(e.target.value)} />
  )
}

/** 星等 484:2578(★ 30px,40×40 點擊區) */
export function AStars({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="a-stars" role="radiogroup" aria-label={`評分 ${value} 顆星`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <button key={i} type="button" role="radio" aria-checked={i <= value} aria-label={`${i} 顆星`}
          className={i <= value ? 'is-on' : ''} onClick={() => onChange(i === value ? 0 : i)}>★</button>
      ))}
    </div>
  )
}

export const starText = (r: number) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r))

/** 日曆 516:10589(單選;‹ › 切換月份) */
export function ACalendar({ value, onChange, minDate = TODAY }: { value: string; onChange: (v: string) => void; minDate?: string }) {
  const init = new Date(`${value || minDate}T00:00`)
  const [view, setView] = useState({ y: init.getFullYear(), m: init.getMonth() })
  const min = new Date(`${minDate}T00:00`)
  const canPrev = view.y > min.getFullYear() || (view.y === min.getFullYear() && view.m > min.getMonth())
  const first = new Date(view.y, view.m, 1)
  const days = new Date(view.y, view.m + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array<null>(first.getDay()).fill(null),
    ...Array.from({ length: days }, (_, i) => toISO(new Date(view.y, view.m, i + 1))),
  ]
  const shift = (k: number) => setView(({ y, m }) => ({ y: m + k < 0 ? y - 1 : m + k > 11 ? y + 1 : y, m: (m + k + 12) % 12 }))
  return (
    <div className="a-cal">
      <div className="a-cal__head">
        <span className="a-cal__title">{view.y} 年 {view.m + 1} 月</span>
        <span className="a-cal__nav">
          <button type="button" aria-label="上個月" disabled={!canPrev} onClick={() => shift(-1)}>‹</button>
          <button type="button" aria-label="下個月" onClick={() => shift(1)}>›</button>
        </span>
      </div>
      <div className="a-cal__grid">
        {WEEK.map((w) => <span key={w} className="a-cal__dow">{w}</span>)}
        {cells.map((iso, i) =>
          iso ? (
            <button key={iso} type="button" disabled={iso < minDate} aria-pressed={iso === value}
              className={`a-cal__day ${iso === value ? 'a-cal__day--selected' : ''}`} onClick={() => onChange(iso)}>
              <span>{Number(iso.slice(8))}</span>
            </button>
          ) : <span key={`e${i}`} />,
        )}
      </div>
    </div>
  )
}

/** 縮圖後轉 dataURL(localStorage 容量) */
export function resizeImage(file: File, max = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(img.src)
      resolve(c.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = reject
    img.src = URL.createObjectURL(file)
  })
}

export function useFilePicker(onFiles: (urls: string[]) => void, multiple = false) {
  const ref = useRef<HTMLInputElement>(null)
  const input = (
    <input ref={ref} type="file" accept="image/*" multiple={multiple} hidden
      onChange={async (e) => {
        const files = [...(e.target.files ?? [])]
        e.target.value = ''
        if (files.length) onFiles(await Promise.all(files.map((f) => resizeImage(f))))
      }} />
  )
  return { open: () => ref.current?.click(), input }
}

/* ================= 行程地圖(共用 StreetMap)================= */

const WIDE_ZOOM = 520 / 850

/** A08 停靠點標記(依路線順序編號;標籤超出地圖右緣時改放左側) */
export interface StopMark { fraction: number; name: string }

/**
 * 行程地圖:依景點資料畫出真實街道地圖、路線與釘子。
 * destination = A07(★ 目的地 + 我);route = A08/A23(起・停靠點・終);nav = A12(我 + 終)。
 * 華山/古亭用寬範圍圖(800 m),以 StreetMap children 疊在 850 圖層上。
 * stopMarks:A08 已加入的停靠點(黃底深藍框數字 + 白底黃框標籤);walkway:步行時的綠色虛線人行步道。
 */
export function TripMap({ place, height, variant, stops = 0, stopMarks, walkway = false, badge, legend = true, startLabel = '家', onClick, className = '', style, width = 358 }: {
  place: TripPlace; height: number; variant: 'destination' | 'route' | 'nav'; stops?: number; stopMarks?: StopMark[]; walkway?: boolean
  badge?: ReactNode; legend?: boolean; startLabel?: string; onClick?: () => void; className?: string; style?: CSSProperties; width?: number
}) {
  const m = place.map
  if (!m) {
    return <SchematicMap height={height} endLabel={place.name} badge={badge}
      startLabel={variant === 'destination' ? '目前位置' : startLabel}
      me={variant === 'nav' ? 1 - place.nav.remain / place.km : undefined} />
  }
  const me = pointAlong(m.route, 1 - place.nav.remain / place.km)
  const center = variant === 'nav' && !m.wide ? { x: (me.x + m.end.x) / 2 + 30, y: (me.y + m.end.y) / 2 } : m.center
  const zoom = m.wide ? WIDE_ZOOM : 1
  const marks: StreetMapPin[] = [...(stopMarks ?? [])].sort((a, b) => a.fraction - b.fraction).map((s, i) => {
    const p = pointAlong(m.route, s.fraction)
    const sx = (p.x - center.x) * zoom + width / 2
    const labelW = s.name.length * 11 + 24
    const flip = sx + 12 + 4 + labelW > width - 8
    return { ...p, text: String(i + 1), label: s.name, tone: flip ? 'dark' as const : 'accent' as const, size: 24 }
  })
  const pins: StreetMapPin[] =
    variant === 'destination' ? [
      { ...m.start, text: '我', tone: 'white', label: '目前位置' },
      { ...m.end, text: '★', tone: 'primary', label: place.name },
    ] : variant === 'nav' ? [
      { ...me, text: '我', tone: 'primary' },
      ...marks,
      { ...m.end, text: '終', tone: 'primary', label: place.name },
    ] : [
      { ...m.start, text: '起', tone: 'white', label: startLabel },
      ...stopsAlong(m.route, stopMarks ? 0 : stops).map((p, i) => ({ ...p, text: String(i + 1), tone: 'white' as const, size: 22 })),
      ...marks,
      { ...m.end, text: '終', tone: 'primary', label: place.name },
    ]
  const showRoute = variant !== 'destination'
  const walk = walkway && showRoute ? offsetPolyline(m.route, 7 / zoom) : null
  const map = (
    <StreetMap
      key={place.id}
      height={height}
      pins={pins}
      route={showRoute && !m.wide ? m.route : undefined}
      badge={badge}
      legend={legend}
      scale={!m.wide}
      initialCenter={center}
      initialZoom={zoom}
      minZoom={zoom}
      maxZoom={zoom * 2}
      onClick={onClick}
      className={`a-stopmap ${className}`}
      style={style}
    >
      {m.wide && <img src={wideMap} alt="" className="a-wide-map" draggable={false} />}
      {m.wide && showRoute && (
        <svg className="street-map__route" viewBox="0 0 850 850" width={850} height={850} aria-hidden>
          <polyline points={m.route.map((p) => `${p.x},${p.y}`).join(' ')} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      {walk && (
        <svg className="street-map__route a-walkpath" viewBox="0 0 850 850" width={850} height={850} aria-hidden>
          <polyline points={walk.map((p) => `${p.x},${p.y}`).join(' ')} vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </StreetMap>
  )
  if (!m.wide) return map
  return (
    <div className="a-map-wrap">
      {map}
      <span className="street-map__scale a-wide-scale" aria-hidden><i /><b>800 m</b></span>
    </div>
  )
}

/**
 * 示意地圖(Figma ⑫ v4 4161:13120「地圖區(路線示意)」):灰色格線 + 起訖直線 + 起/終標記。
 * 榕錦/好事貓/麗明尚未串接地圖,A07/A08/A12 共用。me = 導航中「我」的位置(0–1)。
 */
const SCHEMATIC_ROUTE = [[70, 190], [150, 150], [215, 105], [285, 62]]
export function SchematicMap({ startLabel = '家', endLabel, badge, me, height = 237 }: {
  startLabel?: string; endLabel: string; badge?: ReactNode; me?: number; height?: number
}) {
  const scaleY = height / 237
  const pts = SCHEMATIC_ROUTE.map(([x, y]) => [x, y * scaleY])
  const at = (t: number) => {
    const seg = Math.min(2, Math.floor(t * 3)), k = t * 3 - seg
    const [a, b] = [pts[seg], pts[seg + 1]]
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
  }
  const pin = (x: number, y: number) => ({ left: x - 13, top: y - 13 })
  const mePt = me !== undefined ? at(me) : null
  return (
    <div className="ap-schematic" style={{ height }} role="img" aria-label={`路線示意：${startLabel}到${endLabel}`}>
      <svg width={358} height={height} style={{ left: 0, top: 0 }} aria-hidden>
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="var(--primary)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {badge && <span className="ap-schematic__chip" style={{ left: 8, top: 8 }}>{badge}</span>}
      <span className="ap-schematic__pin" style={pin(pts[0][0], pts[0][1])}>起</span>
      <span className="ap-schematic__chip" style={{ left: 88, top: pts[0][1] - 12 }}>{startLabel}</span>
      <span className="ap-schematic__pin ap-schematic__pin--end" style={pin(pts[3][0], pts[3][1])}>終</span>
      <span className="ap-schematic__chip" style={{ right: 92, top: pts[3][1] - 12 }}>{endLabel}</span>
      {mePt && <span className="ap-schematic__pin ap-schematic__pin--end" style={pin(mePt[0], mePt[1])}>我</span>}
      <span className="ap-schematic__chip ap-schematic__chip--note">路線為示意，地圖尚未串接</span>
    </div>
  )
}

export function Spacer() { return <span className="a-spacer" aria-hidden /> }

/** 「＋ 自訂標籤」(A02 性格標籤 / A13 回憶標籤 2004:17702):點擊後變成輸入框,Enter 或離開時加入 */
export function AAddChip({ onAdd, label = '＋ 自訂標籤' }: { onAdd: (v: string) => void; label?: string }) {
  const [editing, setEditing] = useState(false)
  const [v, setV] = useState('')
  const done = () => {
    const t = v.trim()
    if (t) onAdd(t)
    setV('')
    setEditing(false)
  }
  if (!editing) return <button type="button" className="a-add-chip" onClick={() => setEditing(true)}>{label}</button>
  return (
    <input autoFocus className="a-add-chip a-add-chip--input" value={v} maxLength={8} placeholder="輸入標籤" aria-label="自訂標籤"
      onChange={(e) => setV(e.target.value)} onBlur={done}
      onKeyDown={(e) => { if (e.key === 'Enter') done(); if (e.key === 'Escape') { setV(''); setEditing(false) } }} />
  )
}
