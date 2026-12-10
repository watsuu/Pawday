import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { SearchField } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { AChip } from './ui'
import { SHARED_CARDS, tripPlaceById, type TripPlaceId } from './places'
import { log } from '../../research/logger'

/** 常去地點 → 該景點的 A05 */
const FREQUENT: [string, TripPlaceId][] = [['大安森林公園', 'daan'], ['華山草原', 'huashan'], ['河濱公園', 'guting']]

/** A03 其他飼主分享的行程 (223:1815 v3) */
export default function A03SharedTrips() {
  const nav = useNavigate()
  const { newTrip, data, update } = useApp()
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const list = SHARED_CARDS.filter((t) => !q || t.title.includes(q) || (tripPlaceById(t.place)?.name ?? '').includes(q))

  const toggleFav = (id: string) => {
    log('shared_trip_favorited', { id, on: !data.favorites.includes(id) })
    update((d) => ({ ...d, favorites: d.favorites.includes(id) ? d.favorites.filter((f) => f !== id) : [...d.favorites, id] }))
  }

  const select = (id: string, title: string) => {
    const on = picked !== id
    if (on) log('shared_trip_selected', { tripId: id, title })
    setPicked(on ? id : null)
  }

  const apply = () => {
    const t = SHARED_CARDS.find((s) => s.id === picked)
    if (!t) { log('trip_apply_blocked'); return }
    const place = tripPlaceById(t.place)!
    log('trip_applied', { id: t.id, title: t.title })
    newTrip({ title: t.title, start: '家', end: place.name, stops: t.stops, transport: '步行' })
    nav('/a/08')
  }

  return (
    <Screen title="其他飼主分享的行程" close="/a/01" tab="none" footer={
      <>
        {picked
          ? <Button icon="plus" onClick={apply}>套用此行程</Button>
          : <button type="button" className="a-btn-disabled" aria-disabled onClick={apply}>請先點選一個行程</button>}
        <button type="button" className="a-link" style={{ marginTop: -6 }} onClick={() => nav('/a/04')}>或自己探索景點 ›</button>
      </>
    }>
      <div className="stack" style={{ gap: 16 }}>
        <div className="a-search-muted"><SearchField value={q} onChange={setQ} placeholder="搜尋行程／地區" /></div>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <span className="text-caption text-secondary" style={{ lineHeight: 'normal' }}>常去：</span>
          {FREQUENT.map(([label, id]) => (
            <AChip key={label} onClick={() => { log('shared_trip_filter', { chip: label, on: true }); nav(`/a/05/${id}`) }}>{label}</AChip>
          ))}
        </div>
        {list.map((t) => {
          const sel = picked === t.id
          const fav = data.favorites.includes(t.id)
          return (
            <div key={t.id} role="button" tabIndex={0} aria-pressed={sel} className={`a-trip ${sel ? 'a-trip--selected' : ''}`}
              onClick={() => select(t.id, t.title)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(t.id, t.title) } }}>
              <span className="a-trip__thumb" style={{ backgroundImage: `url(${t.thumb})` }} role="img" aria-label={`${t.title}照片`} />
              <span className="a-trip__body">
                <span className="a-trip__title">{t.title}</span>
                <span>{t.meta}</span>
                <span className="a-trip__rating">★4.8・120 位飼主收藏</span>
              </span>
              {sel && <span className="a-trip__badge">✓ 已選擇</span>}
              <button type="button" className={`a-fav ${fav ? 'a-fav--on' : ''}`} aria-pressed={fav}
                onClick={(e) => { e.stopPropagation(); toggleFav(t.id) }}>
                <span className="a-fav__icon">{fav ? '♥' : '♡'}</span>
                <span className="a-fav__label">{fav ? '已收藏' : '收藏'}</span>
              </button>
            </div>
          )
        })}
        {list.length === 0 && <p className="text-body text-secondary center">找不到符合的行程</p>}
      </div>
    </Screen>
  )
}
