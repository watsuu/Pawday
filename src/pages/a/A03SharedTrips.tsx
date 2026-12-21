import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { SearchField } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { AChip } from './ui'
import { SHARED_CARDS, tripPlaceById, type TripPlaceId } from './places'
import { ROUTES, SEARCH_DEMOS, SEARCH_ITEMS } from '../../data/routes'
import { log } from '../../research/logger'

/** 常去地點 → 該景點的 A05(Figma「小按鈕」互動 → A05 大安/華山/古亭) */
const FREQUENT: [string, TripPlaceId][] = [['大安森林公園', 'daan'], ['華山1914', 'huashan'], ['河濱公園', 'guting']]

/** 不分大小寫找出第一個符合處,符合的字加粗 */
function Highlight({ text, q }: { text: string; q: string }) {
  const i = text.toLowerCase().indexOf(q.toLowerCase())
  if (i < 0) return <>{text}</>
  return <>{text.slice(0, i)}<b>{text.slice(i, i + q.length)}</b>{text.slice(i + q.length)}</>
}

/** A03 其他飼主分享的行程(223:1815 v3;搜尋建議 ⑬ 4007:12325,規格 §B1) */
export default function A03SharedTrips() {
  const nav = useNavigate()
  const { newTrip, activeTrip, updateTrip, data, update } = useApp()
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const query = q.trim()
  const searching = query.length > 0
  const suggestions = searching ? SEARCH_ITEMS.filter((s) => s.label.toLowerCase().includes(query.toLowerCase())) : []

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
    newTrip({ title: t.title, start: '家', end: place.name, stops: [], transport: '步行' })
    nav('/a/08')
  }

  const pickSuggestion = (s: (typeof SEARCH_ITEMS)[number], index: number) => {
    const end = ROUTES[s.route].name
    log('search_suggestion_clicked', { route: s.route, kind: s.kind, index, queryLength: query.length, results: suggestions.length })
    log('trip_end_set', { end, via: 'search' })
    if (activeTrip.end !== end) updateTrip(activeTrip.id, { end, stops: [] })
    nav('/a/08')
  }

  return (
    <Screen title="其他飼主分享的行程" close="/a/01" tab="plan" footer={searching ? undefined : (
      <>
        {picked
          ? <Button icon="plus" onClick={apply}>套用此行程</Button>
          : <button type="button" className="a-btn-disabled" aria-disabled onClick={apply}>請先點選一個行程</button>}
        <button type="button" className="a-link" style={{ marginTop: -6 }} onClick={() => nav('/a/04')}>或自己探索景點 ›</button>
      </>
    )}>
      <div className="stack" style={{ gap: 16 }}>
        <div className="a-search-muted"><SearchField value={q} onChange={setQ} placeholder="搜尋行程／地區"
          onSubmit={() => log('search_submitted', { queryLength: query.length, results: suggestions.length })} /></div>
        {searching ? (
          <>
            <div className="ap-demo">
              <span className="ap-demo__label">示範輸入</span>
              {SEARCH_DEMOS.map((d) => (
                <button key={d} type="button" className="ap-pill" aria-pressed={query === d} onClick={() => setQ(d)}>{d}</button>
              ))}
            </div>
            <h2 className="ap-section-title">搜尋建議（依「{query}」）</h2>
            {suggestions.map((s, i) => (
              <button key={s.label} type="button" className="ap-suggest" onClick={() => pickSuggestion(s, i)}>
                <span className="ap-suggest__label"><Highlight text={s.label} q={query} /></span>
                <span className="ap-suggest__sub">{s.sub}</span>
                <span className="ap-suggest__go" aria-hidden>›</span>
              </button>
            ))}
            {suggestions.length === 0 && (
              <div className="ap-empty">
                <button type="button" className="a-link" onClick={() => { log('search_no_result_explore', { queryLength: query.length }); nav('/a/04') }}>
                  找不到相符的景點，試試自己探索景點 ›
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              <span className="text-caption text-secondary" style={{ lineHeight: 'normal' }}>常去：</span>
              {FREQUENT.map(([label, id]) => (
                <AChip key={label} onClick={() => { log('shared_trip_filter', { chip: label, on: true }); nav(`/a/05/${id}`) }}>{label}</AChip>
              ))}
            </div>
            {SHARED_CARDS.map((t) => {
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
                  {sel && <span className="a-trip__badge">已選擇</span>}
                  <button type="button" className={`a-fav ${fav ? 'a-fav--on' : ''}`} aria-pressed={fav}
                    onClick={(e) => { e.stopPropagation(); toggleFav(t.id) }}>
                    <span className="a-fav__icon">{fav ? '♥' : '♡'}</span>
                    <span className="a-fav__label">{fav ? '已收藏' : '收藏'}</span>
                  </button>
                </div>
              )
            })}
          </>
        )}
      </div>
    </Screen>
  )
}
