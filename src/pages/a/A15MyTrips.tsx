import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Notice, Section, Tag } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { formatDate, weekday } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { Trip } from '../../store/types'

/** A15 我的行程(新增)(484:3570) */
export default function A15MyTrips() {
  const nav = useNavigate()
  const { data, update, newTrip } = useApp()
  const upcoming = data.trips.filter((t) => t.status === 'upcoming')
  const drafts = data.trips.filter((t) => t.status === 'draft')
  const scheduledRides = data.rides.filter((r) => r.status === 'scheduled')
  const bookings = data.bookings.filter((b) => b.status === 'confirmed')

  const open = (t: Trip) => { update((d) => ({ ...d, activeTripId: t.id })); nav('/a/08') }

  return (
    <Screen title="我的行程" tab="plan" footer={<Button variant="outline" onClick={() => nav('/')}>回到主頁</Button>}>
      <Notice icon="check">✓ 已儲存,可在這裡查看你的行程</Notice>
      <Section title="即將出發">
        {upcoming.length === 0 && <p className="text-body text-secondary">目前沒有安排出發時間的行程</p>}
        {upcoming.map((t) => (
          <Card key={t.id} onClick={() => open(t)}>
            <span className="text-title-sm">{t.date.slice(5).replace('-', '/')}({weekday(t.date)}){t.title}</span>
            <span className="text-body text-secondary">{t.departTime} 出發・{t.stops.length} 個停靠點・約 {Math.max(1, Math.round((17 + 8 * t.stops.length) / 20))} 小時</span>
            <div className="tags"><Tag accent icon="pin">{t.end}</Tag>{t.transport && <Tag>{t.transport}</Tag>}</div>
          </Card>
        ))}
        {bookings.map((b) => (
          <Card key={b.id} muted>
            <span className="text-label">🍽 {PLACES.find((p) => p.id === b.placeId)?.name} 預約</span>
            <span className="text-body text-secondary">{formatDate(b.date)} {b.time}・{b.people} 人・寵物 {b.pets} 隻</span>
          </Card>
        ))}
        {scheduledRides.map((r) => (
          <Card key={r.id} muted onClick={() => nav(`/c/12/${r.id}`)}>
            <span className="text-label">🚗 預約叫車</span>
            <span className="text-body text-secondary">{r.scheduledAt}・{r.from.split('(')[0]} → {r.to}</span>
          </Card>
        ))}
      </Section>
      <Section title="已儲存的行程" action={<Button size="sm" variant="outline" icon="plus" onClick={() => { newTrip(); nav('/a/07') }}>新行程</Button>}>
        {drafts.map((t) => (
          <Card key={t.id} onClick={() => open(t)} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <div className="grow stack" style={{ gap: 0 }}>
              <span className="text-title-sm">{t.title}</span>
              <span className="text-body text-secondary">尚未安排出發時間</span>
            </div>
            <Icon name="chevron-right" className="text-secondary" />
          </Card>
        ))}
        {drafts.length === 0 && <p className="text-body text-secondary">沒有草稿</p>}
      </Section>
      {data.memories.length > 0 && (
        <Section title="回憶紀錄">
          {data.memories.slice(0, 3).map((m) => (
            <Card key={m.id} onClick={() => nav(`/a/16/${m.id}`)}>
              <span className="text-label">{m.date.slice(5).replace('-', '/')} {m.tripTitle}</span>
              <span className="text-body text-secondary">心情:{m.mood}・★ {m.rating}</span>
            </Card>
          ))}
        </Section>
      )}
    </Screen>
  )
}
