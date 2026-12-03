import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { Trip } from '../../store/types'
import { ATag, routeMinutes, weekdayOf } from './ui'

const mmdd = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`

/** A15 我的行程(新增)(484:3570) */
export default function A15MyTrips() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const upcoming = data.trips.filter((t) => t.status === 'upcoming')
  const drafts = data.trips.filter((t) => t.status === 'draft')
  const rides = data.rides.filter((r) => r.status === 'scheduled')
  const bookings = data.bookings.filter((b) => b.status === 'confirmed')

  const open = (t: Trip) => { update((d) => ({ ...d, activeTripId: t.id })); nav('/a/08') }

  return (
    <Screen title="我的行程" footer={<Button variant="outline" onClick={() => nav('/')}>回到主頁</Button>}>
      <div className="a-hint-box">✓ 已儲存，可在這裡查看你的行程</div>
      <section className="stack">
        <h2 className="a-h" style={{ fontWeight: 700 }}>即將出發</h2>
        {upcoming.length === 0 && <p className="text-body text-secondary">目前沒有安排出發時間的行程</p>}
        {upcoming.map((t) => {
          const tb = bookings.filter((b) => b.date === t.date)
          const tr = rides.filter((r) => r.scheduledAt?.startsWith(t.date))
          return (
            <div key={t.id} role="button" tabIndex={0} className="a-trip-card a-trip-card--upcoming" onClick={() => open(t)}
              onKeyDown={(e) => { if (e.key === 'Enter') open(t) }}>
              <span className="a-trip-card__title">{mmdd(t.date)}（{weekdayOf(t.date)}）{t.title}</span>
              <span className="a-trip-card__meta">{t.departTime} 出發・{t.stops.length} 個停靠點・約 {Math.max(1, Math.round(routeMinutes(t.stops.length) / 20))} 小時</span>
              {(tb.length > 0 || tr.length > 0) && (
                <div className="a-tags" style={{ marginTop: 6 }}>
                  {tb.map((b) => <ATag key={b.id} accent>✓ {PLACES.find((p) => p.id === b.placeId)?.name} {b.time} 已預約</ATag>)}
                  {tr.map((r) => (
                    <span key={r.id} role="link" tabIndex={0} onClick={(e) => { e.stopPropagation(); nav(`/c/12/${r.id}`) }}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); nav(`/c/12/${r.id}`) } }}>
                      <ATag accent>✓ 預約叫車 {r.scheduledAt?.slice(11)}</ATag>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </section>
      <section className="stack">
        <h2 className="a-h" style={{ fontWeight: 700 }}>已儲存的行程</h2>
        {drafts.map((t) => (
          <button key={t.id} type="button" className="a-trip-card a-trip-card--draft" onClick={() => open(t)}>
            <span className="a-trip-card__title">{t.title.replace('(草稿)', '（草稿）')}</span>
            <span className="a-trip-card__meta">尚未安排出發時間</span>
          </button>
        ))}
        {drafts.length === 0 && <p className="text-body text-secondary">沒有草稿</p>}
      </section>
    </Screen>
  )
}
