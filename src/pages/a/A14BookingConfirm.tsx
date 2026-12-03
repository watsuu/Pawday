import { useLocation, useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, InfoRows, Notice } from '../../components/Display'
import { formatDate } from '../../components/Pickers'
import { uid, useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { BookingDraft } from './A06Booking'

const FALLBACK: BookingDraft = { placeId: 'wangwang', date: '2026-11-29', time: '12:00', people: 2, pets: 1, note: '麻糬怕吵,想坐戶外角落' }

/** A14 預約確認(新增)(484:3521) */
export default function A14BookingConfirm() {
  const nav = useNavigate()
  const b = (useLocation().state as BookingDraft | null) ?? FALLBACK
  const { update, activeTrip, updateTrip, showToast } = useApp()
  const place = PLACES.find((p) => p.id === b.placeId)!

  const confirm = () => {
    update((d) => ({ ...d, bookings: [...d.bookings, { id: uid(), ...b, status: 'confirmed' }] }))
    if (!activeTrip.stops.includes(place.name)) updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    showToast('預約成功')
    nav('/a/15')
  }

  return (
    <Screen title="預約確認" footer={
      <div className="row" style={{ gap: 12 }}>
        <Button variant="outline" onClick={() => nav(-1)}>返回修改</Button>
        <Button onClick={confirm}>確認預約</Button>
      </div>
    }>
      <h2 className="text-title-lg">請確認預約內容</h2>
      <Card>
        <InfoRows rows={[
          ['店家', place.name],
          ['日期', formatDate(b.date)],
          ['時段', b.time],
          ['人數', `${b.people} 人・寵物 ${b.pets} 隻`],
          ['備註', b.note || '—'],
        ]} />
      </Card>
      <Notice icon="route">
        <span className="text-label" style={{ display: 'block' }}>會加入你今天的行程</span>
        {activeTrip.end} → {place.name}({b.time})→ 返家
      </Notice>
    </Screen>
  )
}
