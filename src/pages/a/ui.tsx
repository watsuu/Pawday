/**
 * ① 行程規劃流程(A01–A16)頁面專用元件。
 * 共用元件無法表達的 Figma 樣式寫在這裡,樣式見 a.css。
 */
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Button } from '../../components/Buttons'
import { Icon, type IconName } from '../../components/Icon'
import type { TabKey } from '../../components/Layout'
import { TODAY, toISO } from '../../components/Pickers'
import mapImg from '../../assets/a/map-taipei.png'
import './a.css'

/** Figma 的 A01/A02/A03/A05 畫面帶 tab 但沒有選中項:傳入不存在的 key 讓 TabBar 不標示選中 */
export const NO_TAB = 'none' as TabKey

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

/* ================= 示意地圖(Figma 地圖區:可拖曳)================= */

export interface APin {
  x: number; y: number // 地圖圖層座標(px,標記左上角)
  text: string
  tone: 'dark' | 'primary'
  label?: string
}

/** 起點→終點之間平均配置 n 個停靠點(依 Figma A08 變體的排法) */
export function spreadStops(n: number, from: { x: number; y: number }, to: { x: number; y: number }) {
  const step = n <= 1 ? 0 : Math.min(1 / 6, 0.8 / (n - 1))
  return Array.from({ length: n }, (_, i) => {
    const t = 0.5 + (i - (n - 1) / 2) * step
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }
  })
}

/**
 * 地圖區(可拖曳):地圖圖層 layer×layer px,圖片以 166.67% 放大、偏移 -58.33% / -66.67%(同 Figma)。
 * route=true 時依序以 主色黃 連線。
 */
export function AMap({ height, layer = 520, pins, pinSize = 26, route, hint = '拖曳地圖查看周邊', hintStyle = 'tag', badge, badgeBold = true, radius = 12, onClick }: {
  height: number; layer?: number; pins: APin[]; pinSize?: number; route?: boolean
  hint?: string; hintStyle?: 'tag' | 'pill'; badge?: string; badgeBold?: boolean; radius?: number; onClick?: () => void
}) {
  const box = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; sl: number; st: number; moved: boolean } | null>(null)
  const down = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !box.current) return // 觸控用原生捲動
    drag.current = { x: e.clientX, y: e.clientY, sl: box.current.scrollLeft, st: box.current.scrollTop, moved: false }
  }
  const move = (e: PointerEvent) => {
    const d = drag.current
    if (!d || !box.current) return
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 3) d.moved = true
    box.current.scrollLeft = d.sl - (e.clientX - d.x)
    box.current.scrollTop = d.st - (e.clientY - d.y)
  }
  const up = () => {
    const d = drag.current
    drag.current = null
    if (d && !d.moved) onClick?.()
  }
  const c = pinSize / 2
  return (
    <div className="a-map" style={{ height, borderRadius: radius }}>
      <div className="a-map__scroll" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={() => { drag.current = null }}
        onClick={(e) => { if (e.detail === 0) onClick?.() }}
        role="img" aria-label={`地圖:${pins.map((p) => p.label ?? p.text).join('、')}`}>
        <div className="a-map__layer" style={{ width: layer, height: layer }}>
          <img src={mapImg} alt="" className="a-map__img" draggable={false} />
          {route && pins.length > 1 && (
            <svg className="a-map__route" width={layer} height={layer} aria-hidden>
              <polyline points={pins.map((p) => `${p.x + c},${p.y + c}`).join(' ')} />
            </svg>
          )}
          {pins.map((p, i) => (
            <span key={i}>
              <span className={`a-map__pin a-map__pin--${p.tone}`} style={{ left: p.x, top: p.y, width: pinSize, height: pinSize, fontSize: pinSize >= 28 ? 11 : 10 }}>{p.text}</span>
              {p.label && <span className="a-map__tag" style={{ left: p.x + pinSize + 3, top: p.y + 2 }}>{p.label}</span>}
            </span>
          ))}
        </div>
      </div>
      {hint && <span className={hintStyle === 'tag' ? 'a-map__tag a-map__hint' : 'a-map__pill'}>{hint}</span>}
      {badge && <span className="a-map__tag a-map__badge" style={{ fontWeight: badgeBold ? 700 : 500 }}>{badge}</span>}
    </div>
  )
}

/** 路線時間(Figma:1 個停靠點 25 分鐘、4 個 49 分鐘) */
export const routeMinutes = (stops: number) => 17 + 8 * Math.max(1, stops)

/** 主頁天氣、行程卡等 display-only 的 Figma 文案(不改 seed) */
export const PLACE_COPY: Record<string, { facilities?: string; review?: string; hours?: string; tags?: string[]; distance?: string; short?: string }> = {
  daan: {
    facilities: '大草地・飲水台・拾便袋箱・無障礙廁所',
    review: '草地很大，假日人多記得牽繩，早上七點前最舒服。',
    distance: '2.3 公里',
    short: '寵物友善・大草地・飲水台',
  },
  wangwang: { hours: '11:00–20:00（週一公休）', tags: ['大型犬可', '室內可', '免簽繩區', '提供水碗'] },
}

export function Spacer() { return <span className="a-spacer" aria-hidden /> }
