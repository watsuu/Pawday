import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { uid, useApp } from '../../store/AppData'
import photo1 from '../../assets/b/b04-report-1.jpg'
import photo2 from '../../assets/b/b04-report-2.png'
import photo3 from '../../assets/b/b04-report-3.png'
import { log } from '../../research/logger'
import './b.css'

const SAMPLE_PHOTOS = [photo1, photo2, photo3]
const MAX_PHOTOS = 3
const CUSTOM = '✎ 自行輸入新標題'
const mmdd = (d: string) => d.slice(5).replace('-', '/')

/** 下拉選單 / 選擇行程 (307:2391):未選 / 展開 / 選項 / 自行輸入 */
function TripPicker({ value, options, onChange }: { value: string; options: string[]; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false)
  const [custom, setCustom] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])
  useEffect(() => { if (custom) input.current?.focus() }, [custom])

  return (
    <div className="b04-trip" ref={ref}>
      {custom ? (
        <label className="b04-trip__btn text-label">
          <Icon name="edit" size={20} />
          <input ref={input} value={value} aria-label="行程標題" onChange={(e) => onChange(e.target.value)}
            onBlur={() => !value.trim() && setCustom(false)} onKeyDown={(e) => e.key === 'Enter' && input.current?.blur()} />
        </label>
      ) : (
        <button type="button" className="b04-trip__btn text-label" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name="edit" size={20} />
          {value || '[日期] - [行程標題]'}
        </button>
      )}
      {open && (
        <div className="b04-trip__menu" role="listbox" aria-label="選擇行程">
          {[...options, CUSTOM].map((o) => (
            <button key={o} type="button" role="option" aria-selected={o === value} className="b-option"
              onClick={() => { log('report_trip_selected', { custom: o === CUSTOM }); setOpen(false); if (o === CUSTOM) { onChange(''); setCustom(true) } else onChange(o) }}>
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** 照片上傳(B04)2004:23539:縮圖 + 「＋ 新增照片 n / 3 張」(模擬上傳),滿 3 張改為「↺ 重選」 */
function PhotoSlots({ photos, onChange }: { photos: string[]; onChange: (p: string[]) => void }) {
  const [uploading, setUploading] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const add = () => {
    if (uploading) return
    setUploading(true)
    timer.current = window.setTimeout(() => {
      onChange([...photos, SAMPLE_PHOTOS[photos.length % SAMPLE_PHOTOS.length]])
      setUploading(false)
    }, 700)
  }
  const full = photos.length >= MAX_PHOTOS
  return (
    <div className="b04-photos">
      {photos.map((p, i) => <img key={i} className="b04-photo" src={p} alt={`照片 ${i + 1}`} />)}
      <button type="button" className="b04-add" aria-busy={uploading}
        onClick={full ? () => { log('report_photo_reset', { count: photos.length }); onChange([]) } : add}>
        <span className="b04-add__main">{uploading ? '上傳中…' : full ? '↺ 重選' : '＋ 新增照片'}</span>
        <span className="b04-add__count">{photos.length} / {MAX_PHOTOS} 張</span>
      </button>
    </div>
  )
}

/** B04 寵物狀況回報記錄 (52:1374) — ① 送出記錄(深藍大按鈕,按下更深)→ B06;✕ → A01 */
export default function B04Report() {
  const nav = useNavigate()
  const { data, update, showToast } = useApp()
  /** 最近 3 趟(行程 + 回憶,依日期新到舊),其餘可自行輸入 */
  const tripOptions = [...new Set([
    ...data.trips.filter((t) => t.date).map((t) => ({ date: t.date, title: t.title })),
    ...data.memories.map((m) => ({ date: m.date, title: m.tripTitle })),
  ].sort((a, b) => b.date.localeCompare(a.date)).map((t) => `${mmdd(t.date)} ${t.title}`))].slice(0, 3)
  const [trip, setTrip] = useState('')
  const [checks, setChecks] = useState(() => Array.from({ length: 4 }, () => ({ label: '', checked: false })))
  const [text, setText] = useState('')
  const [photos, setPhotos] = useState<string[]>([])
  const setCheck = (i: number, patch: Partial<(typeof checks)[number]>) => setChecks(checks.map((c, j) => (j === i ? { ...c, ...patch } : c)))

  const save = () => {
    const filled = checks.filter((c) => c.label.trim() || c.checked).map((c) => ({ label: c.label.trim(), checked: c.checked, note: '' }))
    log('report_submitted', { checks: filled.length, textLength: text.length, photos: photos.length })
    update((d) => ({ ...d, reports: [{ id: uid(), tripTitle: trip || '未選擇行程', createdAt: new Date().toISOString(), checks: filled, text, photos }, ...d.reports] }))
    showToast('已儲存狀況紀錄,就醫時可出示給醫生')
    nav('/b/06')
  }

  return (
    <Screen title="寵物狀況回報記錄" tab="help" close footer={<Button variant="dark" onClick={save}>送出記錄</Button>}>
      <div className="b-body b04-body">
        <TripPicker value={trip} options={tripOptions} onChange={setTrip} />

        <section className="b-panel b-panel--gray">
          <h2 className="b-card-title">健康檢查事項</h2>
          {checks.map((c, i) => (
            <div key={i} className="b04-check">
              <button type="button" role="checkbox" aria-checked={c.checked} aria-label={`勾選檢查項目 ${i + 1}`}
                className="b04-check__box" onClick={() => { log('report_check_toggled', { index: i, on: !c.checked }); setCheck(i, { checked: !c.checked }) }}>
                {c.checked && <Icon name="check" size={12} />}
              </button>
              <input className="b-input" value={c.label} placeholder="點此輸入檢查項目" aria-label={`檢查項目 ${i + 1}`}
                onChange={(e) => setCheck(i, { label: e.target.value })} />
            </div>
          ))}
        </section>

        <section className="b-panel b-panel--gray b-panel--gap8">
          <h2 className="b-card-title b-panel__label"><label htmlFor="b04-text">文字記錄區</label></h2>
          <textarea id="b04-text" className="b-input b04-text" value={text} maxLength={500}
            placeholder="點此輸入今天的狀況紀錄…" onChange={(e) => setText(e.target.value)} />
        </section>

        <section className="b-panel b-panel--gray b-panel--gap8">
          <h2 className="b-card-title b-panel__label">照片上傳區</h2>
          <PhotoSlots photos={photos} onChange={(p) => { if (p.length > photos.length) log('report_photo_added', { count: p.length }); setPhotos(p) }} />
        </section>
      </div>
    </Screen>
  )
}
