import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

const pad = (n: number) => String(n).padStart(2, '0')
export const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const WEEK = ['日', '一', '二', '三', '四', '五', '六']
export const weekday = (iso: string) => WEEK[new Date(`${iso}T00:00`).getDay()]
export const formatDate = (iso: string) => {
  if (!iso) return '尚未安排'
  const d = new Date(`${iso}T00:00`)
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日(${WEEK[d.getDay()]})`
}
/** 原型的「今天」:Figma 範例日期在 2026/11 底,固定以 11/28 為今天 */
export const TODAY = '2026-11-28'

/** 日曆(單選)— 516:10589 */
export function Calendar({ value, onChange, minDate = TODAY }: { value: string; onChange: (v: string) => void; minDate?: string }) {
  const init = new Date(`${value || minDate}T00:00`)
  const [view, setView] = useState({ y: init.getFullYear(), m: init.getMonth() })
  const first = new Date(view.y, view.m, 1)
  const days = new Date(view.y, view.m + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array<null>(first.getDay()).fill(null),
    ...Array.from({ length: days }, (_, i) => toISO(new Date(view.y, view.m, i + 1))),
  ]
  const shift = (k: number) => setView(({ y, m }) => ({ y: m + k < 0 ? y - 1 : m + k > 11 ? y + 1 : y, m: (m + k + 12) % 12 }))
  return (
    <div className="calendar card">
      <div className="calendar__head">
        <button type="button" className="icon-button" aria-label="上個月" onClick={() => shift(-1)}><Icon name="back" size={20} /></button>
        <span className="text-title-sm">{view.y} 年 {view.m + 1} 月</span>
        <button type="button" className="icon-button" aria-label="下個月" onClick={() => shift(1)}><Icon name="chevron-right" size={20} /></button>
      </div>
      <div className="calendar__grid text-label">
        {WEEK.map((w) => <span key={w} className="calendar__dow">{w}</span>)}
        {cells.map((iso, i) =>
          iso ? (
            <button key={iso} type="button" disabled={iso < minDate}
              aria-pressed={iso === value}
              className={`calendar__day ${iso === value ? 'calendar__day--selected' : ''} ${iso === TODAY ? 'calendar__day--today' : ''}`}
              onClick={() => onChange(iso)}>
              {Number(iso.slice(8))}
            </button>
          ) : <span key={`e${i}`} />,
        )}
      </div>
    </div>
  )
}

/** 星等評分 — 484:2578 */
export function StarRating({ value, onChange, size = 32 }: { value: number; onChange?: (v: number) => void; size?: number }) {
  return (
    <div className={`stars ${onChange ? '' : 'stars--readonly'}`} role={onChange ? 'radiogroup' : 'img'} aria-label={`評分 ${value} 顆星`}>
      {[1, 2, 3, 4, 5].map((i) =>
        onChange ? (
          <button key={i} type="button" role="radio" aria-checked={i <= value} aria-label={`${i} 顆星`} onClick={() => onChange(i === value ? 0 : i)}>
            <Icon name="star" size={size} filled={i <= value} />
          </button>
        ) : (
          <span key={i} className={i <= value ? 'is-on' : ''} style={{ color: i <= value ? undefined : 'var(--gray-divider)' }}>
            <Icon name="star" size={size} filled={i <= value} />
          </span>
        ),
      )}
    </div>
  )
}

/** 勾選清單項目 — 484:2625 */
export function CheckItem({ label, checked, onChange, children }: {
  label: string; checked: boolean; onChange: (v: boolean) => void; children?: React.ReactNode
}) {
  return (
    <button type="button" role="checkbox" aria-checked={checked} className="check-item" onClick={() => onChange(!checked)}>
      <span className="check-item__box">{checked && <Icon name="check" size={16} />}</span>
      <span className="check-item__label text-body grow">{label}</span>
      {children}
    </button>
  )
}

/** 單選列表(付款方式 484:2693 等) */
export function RadioList<T extends string>({ options, value, onChange, describe }: {
  options: readonly T[]; value: T | ''; onChange: (v: T) => void; describe?: (o: T) => string
}) {
  return (
    <div className="stack" role="radiogroup">
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={o === value} className="radio-item" onClick={() => onChange(o)}>
          <span className="radio-item__dot" />
          <span className="grow">
            <span className="text-label" style={{ display: 'block' }}>{o}</span>
            {describe && <span className="text-body text-secondary">{describe(o)}</span>}
          </span>
        </button>
      ))}
    </div>
  )
}

/** 縮圖後轉 dataURL,避免 localStorage 爆量 */
function resize(file: File, max = 480): Promise<string> {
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

/** 上傳照片(最多 n 張)— 484:2834、照片上傳(B04) */
export function PhotoUploader({ photos, onChange, max = 3, label = '上傳照片' }: {
  photos: string[]; onChange: (p: string[]) => void; max?: number; label?: string
}) {
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const pick = async (files: FileList | null) => {
    if (!files?.length) return
    setBusy(true)
    const add = await Promise.all([...files].slice(0, max - photos.length).map((f) => resize(f)))
    onChange([...photos, ...add])
    setBusy(false)
  }
  return (
    <div className="uploader">
      {photos.map((p, i) => (
        <div key={i} className="uploader__slot uploader__slot--filled" style={{ backgroundImage: `url(${p})` }}>
          <button type="button" className="uploader__remove" aria-label="移除照片" onClick={() => onChange(photos.filter((_, j) => j !== i))}>
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
      {photos.length < max && (
        <button type="button" className="uploader__slot text-label" onClick={() => input.current?.click()}>
          <Icon name={busy ? 'upload' : 'plus'} />
          {busy ? '上傳中…' : label}
        </button>
      )}
      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => { pick(e.target.files); e.target.value = '' }} />
    </div>
  )
}

/** 時間滾輪(上下滑動)— C05 */
export function TimeWheel({ value, onChange, hours = range(6, 22), minutes = [0, 10, 20, 30, 40, 50] }: {
  value: string; onChange: (v: string) => void; hours?: number[]; minutes?: number[]
}) {
  const [h, m] = value.split(':').map(Number)
  return (
    <div className="wheel wheel__frame">
      <WheelCol items={hours} value={h} onChange={(v) => onChange(`${pad(v)}:${pad(m)}`)} label="時" />
      <span className="text-title-md">:</span>
      <WheelCol items={minutes} value={m} onChange={(v) => onChange(`${pad(h)}:${pad(v)}`)} label="分" />
    </div>
  )
}
function range(a: number, b: number) { return Array.from({ length: b - a + 1 }, (_, i) => a + i) }

function WheelCol({ items, value, onChange, label }: { items: number[]; value: number; onChange: (v: number) => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const timer = useRef<number>(0)
  useEffect(() => {
    const i = items.indexOf(value)
    if (ref.current && i >= 0) ref.current.scrollTop = i * 44
    // 只在掛載時定位
  }, [])
  const onScroll = () => {
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const i = Math.round((ref.current?.scrollTop ?? 0) / 44)
      const v = items[Math.max(0, Math.min(items.length - 1, i))]
      if (v !== value) onChange(v)
    }, 90)
  }
  return (
    <div className="wheel__col" ref={ref} onScroll={onScroll} role="listbox" aria-label={label}>
      {items.map((v, i) => (
        <button key={v} type="button" role="option" aria-selected={v === value}
          className={`wheel__item ${v === value ? 'wheel__item--selected' : ''}`}
          onClick={() => { ref.current?.scrollTo({ top: i * 44, behavior: 'smooth' }); onChange(v) }}>
          {pad(v)}
        </button>
      ))}
    </div>
  )
}
