import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { uid, useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { BookingDraft } from './A06Booking'
import { fmtDate } from './ui'
import { BOOKING, placeOfTrip } from './places'
import { log } from '../../research/logger'
import './new.css'

const FALLBACK: BookingDraft = { placeId: 'wangwang', date: '2026-11-29', time: '12:00', people: 2, pets: 1, note: '麻糬怕吵，想坐戶外角落' }

/** A14 預約確認(新增)(484:3521) */
export default function A14BookingConfirm() {
  const nav = useNavigate()
  const initial = (useLocation().state as BookingDraft | null) ?? FALLBACK
  /** 摘要可直接改時段(規格 §A A14) */
  const [time, setTime] = useState(initial.time)
  const [editing, setEditing] = useState(false)
  const b = { ...initial, time }
  const { update, activeTrip, updateTrip, showToast } = useApp()
  const place = PLACES.find((p) => p.id === b.placeId)!

  const confirm = () => {
    log('booking_confirmed', { date: b.date, slot: b.time, slotChanged: b.time !== initial.time })
    update((d) => ({ ...d, bookings: [...d.bookings, { id: uid(), ...b, status: 'confirmed' }] }))
    if (!activeTrip.stops.includes(place.name)) updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    showToast('預約成功')
    nav('/a/15')
  }

  const dest = placeOfTrip(activeTrip.end)
  const rows: [string, string][] = [
    ['店家', place.name],
    ['日期', fmtDate(b.date)],
  ]
  const rows2: [string, string][] = [
    ['人數', `${b.people} 人・寵物 ${b.pets} 隻`],
    ['備註', b.note || '—'],
  ]

  return (
    <Screen title="預約確認" close={`/a/05/${dest.id}`} footer={
      <>
        <Button variant="outline" onClick={() => { log('booking_edit'); if ((window.history.state?.idx ?? 0) > 0) nav(-1); else nav('/a/06') }}>返回修改</Button>
        <Button onClick={confirm}>確認預約</Button>
      </>
    }>
      <h2 className="text-title-lg" style={{ fontWeight: 700 }}>請確認預約內容</h2>
      <div className="a-card" style={{ gap: 12 }}>
        {rows.map(([k, v]) => <div key={k} className="a-kv"><span>{k}</span><span>{v}</span></div>)}
        <div className="a-kv">
          <span>時段</span>
          <span style={{ flex: 1 }}>已選：{b.time}</span>
          <button type="button" className="a-link-sm" aria-expanded={editing} onClick={() => { log('booking_slot_edit', { open: !editing }); setEditing(!editing) }}>
            {editing ? '完成' : '更改時段'}
          </button>
        </div>
        {editing && (
          <div className="a-slots a-slots--compact" role="group" aria-label="選擇時段">
            {BOOKING.slots.map((s) => (
              <button key={s} type="button" className="a-slot" aria-pressed={time === s}
                onClick={() => { log('booking_slot_changed', { slot: s }); setTime(s) }}>{s}</button>
            ))}
          </div>
        )}
        {rows2.map(([k, v]) => <div key={k} className="a-kv"><span>{k}</span><span>{v}</span></div>)}
      </div>
      <div className="a-review">
        <span className="text-caption text-secondary">會加入你今天的行程</span>
        <span className="text-body" style={{ fontWeight: 500 }}>{dest.name} → {place.name}→ 返家</span>
      </div>
    </Screen>
  )
}
