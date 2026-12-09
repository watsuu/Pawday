import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { SearchField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { SHARED_TRIPS } from '../../store/seed'
import { AChip } from './ui'
import { log } from '../../research/logger'
import { img } from '../../images/slots'

/** 常去地點(使用紀錄):顯示文字 → 搜尋關鍵字 */
const FREQUENT: [string, string][] = [['大安森林公園', '大安'], ['華山草原', '華山'], ['河濱公園', '河濱']]
/** 行程卡的星等(seed 沒有,display-only) */
const RATING: Record<string, string> = { s1: '4.8', s2: '4.6', s3: '4.5' }

/** A03 其他飼主分享的行程 (223:1815;行程卡 495:2404) */
export default function A03SharedTrips() {
  const nav = useNavigate()
  const { newTrip, data, update, showToast } = useApp()
  const [q, setQ] = useState('')
  const [freq, setFreq] = useState<string | null>(null)
  const [picked, setPicked] = useState<string | null>(null)
  const key = FREQUENT.find(([l]) => l === freq)?.[1] ?? ''
  const match = (t: (typeof SHARED_TRIPS)[number], k: string) => !k || t.title.includes(k) || t.stops.some((s) => s.includes(k))
  const list = SHARED_TRIPS.filter((t) => match(t, q) && match(t, key))

  const toggleFav = (id: string) => {
    log('shared_trip_favorited', { id, on: !data.favorites.includes(id) })
    update((d) => ({ ...d, favorites: d.favorites.includes(id) ? d.favorites.filter((f) => f !== id) : [...d.favorites, id] }))
  }

  const apply = () => {
    const t = SHARED_TRIPS.find((s) => s.id === picked)
    if (!t) { log('trip_apply_blocked'); showToast('請先選擇一個行程'); return }
    log('trip_applied', { id: t.id, title: t.title })
    newTrip({ title: t.title, start: t.stops[0], end: t.stops[t.stops.length - 1], stops: t.stops.slice(1, -1) })
    nav('/a/08')
  }

  return (
    <Screen title="其他飼主分享的行程" tab="settings" footer={
      <>
        <Button variant="outline" icon="plus" onClick={apply}>套用此行程</Button>
        <button type="button" className="a-link" style={{ marginTop: -6 }} onClick={() => nav('/a/04')}>或自己探索景點 ›</button>
      </>
    }>
      <div className="stack" style={{ gap: 16 }}>
        <div className="a-search-muted"><SearchField value={q} onChange={setQ} placeholder="搜尋行程／地區" /></div>
        <div className="row" style={{ gap: 8 }}>
          <span className="text-caption text-secondary" style={{ lineHeight: 'normal' }}>常去：</span>
          {FREQUENT.map(([label]) => (
            <AChip key={label} selected={freq === label} onClick={() => { log('shared_trip_filter', { chip: label, on: freq !== label }); setFreq(freq === label ? null : label) }}>{label}</AChip>
          ))}
        </div>
        {list.map((t) => {
          const sel = picked === t.id
          const fav = data.favorites.includes(t.id)
          return (
            <div key={t.id} role="button" tabIndex={0} aria-pressed={sel} className={`a-trip ${sel ? 'a-trip--selected' : ''}`}
              onClick={() => { if (!sel) log('shared_trip_selected', { tripId: t.id, title: t.title }); setPicked(sel ? null : t.id) }} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { if (!sel) log('shared_trip_selected', { tripId: t.id, title: t.title }); setPicked(t.id) } }}>
              <span className="a-trip__thumb" style={img(`A03-${t.id.slice(1)}`) ? { backgroundImage: `url(${img(`A03-${t.id.slice(1)}`)})` } : undefined}>
                {!img(`A03-${t.id.slice(1)}`) && <Icon name="photo" />}
              </span>
              <span className="a-trip__body">
                <span className="a-trip__title">{t.title}</span>
                <span>{t.stops.length} 個地點・{t.duration}</span>
                <span className="a-trip__rating">★{RATING[t.id] ?? '4.5'}・{t.likes} 位飼主收藏</span>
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
