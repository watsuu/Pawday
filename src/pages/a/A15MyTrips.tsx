import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { Trip } from '../../store/types'
import { ATag, weekdayOf } from './ui'
import { placeOfTrip } from './places'
import { isTravelMode, routeByName } from '../../data/routes'
import { log } from '../../research/logger'
import './new.css'

const mmdd = (iso: string) => `${Number(iso.slice(5, 7))}/${Number(iso.slice(8, 10))}`

/** 行程卡標題:即將出發依目的地(① 大安 484:3570 / ⑥ 華山 2004:16769、古亭 2004:17124) */
/** v4 新目的地(4162:13179 榕錦等):「前往榕錦時光園區」 */
const upcomingTitle = (t: Trip) => (routeByName(t.end)?.schematic ? `前往${placeOfTrip(t.end).name}` : `${placeOfTrip(t.end).name}晨間散步`)

/** 「08:30 出發・2 個停靠點・約 3 小時」/「08:30 出發・直達・約 2 小時」;新目的地:「08:30 出發・步行約 40 分鐘」 */
function tripMeta(t: Trip) {
  const r = routeByName(t.end)
  if (r?.schematic) {
    const mode = isTravelMode(t.transport) ? t.transport : '步行'
    const time = r.modes[mode].time
    const how = mode === '步行' ? `步行${time}` : mode === '自行開車' ? `開車${time}` : time
    return [t.departTime && `${t.departTime} 出發`, how].filter(Boolean).join('・')
  }
  const hours = 2 + Math.ceil(t.stops.length / 2)
  return [t.departTime && `${t.departTime} 出發`, t.stops.length ? `${t.stops.length} 個停靠點` : '直達', `約 ${hours} 小時`].filter(Boolean).join('・')
}

/** 規格 §B4:已加入的停靠點顯示在行程卡上 */
function Stops({ t }: { t: Trip }) {
  if (!t.stops.length) return null
  return <span className="a-trip-card__stops">停靠：{t.stops.map((s, i) => `${i + 1}. ${s}`).join('　')}</span>
}

/** A15 我的行程(484:3570) */
export default function A15MyTrips() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const upcoming = data.trips.filter((t) => t.status === 'upcoming')
  const drafts = data.trips.filter((t) => t.status === 'draft')
  const bookings = data.bookings.filter((b) => b.status === 'confirmed')

  const open = (t: Trip, kind: 'upcoming' | 'draft') => {
    log('trip_card_opened', { kind, stops: t.stops.length })
    update((d) => ({ ...d, activeTripId: t.id }))
    nav('/a/08')
  }

  return (
    <Screen title="我的行程" back backFallback="/a/01" close="/a/01" footer={<Button variant="outline" onClick={() => nav('/a/01')}>回到主頁</Button>}>
      <div className="a-hint-box">✓ 已儲存，可在這裡查看你的行程</div>
      <section className="stack">
        <h2 className="a-h" style={{ fontWeight: 700 }}>即將出發</h2>
        {upcoming.length === 0 && <p className="text-body text-secondary">目前沒有安排出發時間的行程</p>}
        {upcoming.map((t) => {
          const tb = bookings.filter((b) => !t.date || b.date === t.date)
          return (
            <button key={t.id} type="button" className="a-trip-card a-trip-card--upcoming" onClick={() => open(t, 'upcoming')}>
              <span className="a-trip-card__title">{t.date ? `${mmdd(t.date)}（${weekdayOf(t.date)}）` : ''}{upcomingTitle(t)}</span>
              <span className="a-trip-card__meta">{tripMeta(t)}</span>
              <Stops t={t} />
              {tb.length > 0 && (
                <span className="a-tags" style={{ marginTop: 4 }}>
                  {tb.map((b) => <ATag key={b.id}>✓ {PLACES.find((p) => p.id === b.placeId)?.name} 已預約</ATag>)}
                </span>
              )}
            </button>
          )
        })}
      </section>
      <section className="stack">
        <h2 className="a-h" style={{ fontWeight: 700 }}>已儲存的行程</h2>
        {drafts.map((t) => (
          <button key={t.id} type="button" className="a-trip-card a-trip-card--draft" onClick={() => open(t, 'draft')}>
            <span className="a-trip-card__title">{t.title.replace('(草稿)', '').replace('（草稿）', '')}（草稿）</span>
            <span className="a-trip-card__meta">尚未安排出發時間</span>
            <Stops t={t} />
          </button>
        ))}
        {drafts.length === 0 && <p className="text-body text-secondary">沒有草稿</p>}
      </section>
    </Screen>
  )
}
