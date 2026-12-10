import { useLocation, useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { uid, useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { BookingDraft } from './A06Booking'
import { fmtDate } from './ui'
import { placeOfTrip } from './places'
import { log } from '../../research/logger'

const FALLBACK: BookingDraft = { placeId: 'wangwang', date: '2026-11-29', time: '12:00', people: 2, pets: 1, note: '麻糬怕吵，想坐戶外角落' }

/** A14 預約確認(新增)(484:3521) */
export default function A14BookingConfirm() {
  const nav = useNavigate()
  const b = (useLocation().state as BookingDraft | null) ?? FALLBACK
  const { update, activeTrip, updateTrip, showToast } = useApp()
  const place = PLACES.find((p) => p.id === b.placeId)!

  const confirm = () => {
    log('booking_confirmed', { date: b.date, slot: b.time })
    update((d) => ({ ...d, bookings: [...d.bookings, { id: uid(), ...b, status: 'confirmed' }] }))
    if (!activeTrip.stops.includes(place.name)) updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    showToast('預約成功')
    nav('/a/15')
  }

  const dest = placeOfTrip(activeTrip.end)
  const rows: [string, string][] = [
    ['店家', place.name],
    ['日期', fmtDate(b.date)],
    ['時段', `已選：${b.time}`],
    ['人數', `${b.people} 人・寵物 ${b.pets} 隻`],
    ['備註', b.note || '—'],
  ]

  return (
    <Screen title="預約確認" close={`/a/05/${dest.id}`} footer={
      <>
        <Button variant="outline" onClick={() => { log('booking_edit'); nav(-1) }}>返回修改</Button>
        <Button onClick={confirm}>確認預約</Button>
      </>
    }>
      <h2 className="text-title-lg" style={{ fontWeight: 700 }}>請確認預約內容</h2>
      <div className="a-card" style={{ gap: 12 }}>
        {rows.map(([k, v]) => <div key={k} className="a-kv"><span>{k}</span><span>{v}</span></div>)}
      </div>
      <div className="a-review">
        <span className="text-caption text-secondary">會加入你今天的行程</span>
        <span className="text-body" style={{ fontWeight: 500 }}>{dest.name} → {place.name}→ 返家</span>
      </div>
    </Screen>
  )
}
