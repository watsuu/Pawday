import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import type { Trip } from '../../store/types'
import { ADropdown, TripMap } from './ui'
import { tripPlaceById } from './places'
import {
  HOME_LABEL, ROUTES, ROUTE_IDS, START_OPTIONS, TRAVEL_MODES, isTravelMode, modeHeadline, routeByName, stopAdvice, stopMeta, tripStops,
  type RouteStop, type TravelMode,
} from '../../data/routes'
import { log } from '../../research/logger'

type StartOption = (typeof START_OPTIONS)[number]
const END_OPTIONS = ROUTE_IDS.map((id) => ROUTES[id].name)

/**
 * A08 行程規劃(規格 §B2–§B4;Figma ⑫ v4:六個目的地 × 步行/開車/大眾運輸、⑰ 停靠點已加入)
 * 起訖點列「家 → 目的地」,點「修改」原地展開起點/終點下拉,選完收合。
 * 交通方式、起訖點、已加入停靠點直接存在目前行程;切換交通方式或終點會清空停靠點。
 * 榕錦/好事貓/麗明為示意地圖(直線距離),停靠建議只有一段文字。
 */
export default function A08TripPlan() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, showToast } = useApp()
  const set = (patch: Partial<Trip>) => updateTrip(trip.id, patch)
  const route = routeByName(trip.end) ?? ROUTES.daan
  const place = tripPlaceById(route.id)!
  const mode: TravelMode = isTravelMode(trip.transport) ? trip.transport : '步行'
  const info = route.modes[mode]
  const advice = stopAdvice(route, mode)
  const added = tripStops(route, mode, trip.stops)
  const walking = mode === '步行'
  const [editing, setEditing] = useState(false)
  const startLabel = trip.start === '目前位置' ? '目前位置' : '家'

  const onMode = (m: TravelMode) => {
    if (m === mode && trip.transport === m) return
    log('transport_selected', { transport: m, route: route.id })
    set({ transport: m, stops: [] })
  }
  const toggleStop = (s: RouteStop) => {
    const on = !added.some((a) => a.id === s.id)
    const next = on ? [...added, s] : added.filter((a) => a.id !== s.id)
    log(on ? 'stop_added' : 'stop_removed', { stopId: s.id, route: route.id, transport: mode, count: next.length })
    // 依路線順序存名稱
    set({ stops: advice.stops.filter((x) => next.some((n) => n.id === x.id)).map((x) => x.name) })
  }
  const persist = () => {
    const patch: Partial<Trip> = { transport: mode, stops: added.map((s) => s.name) }
    if (trip.title === '新的行程') patch.title = `${place.name}晨間散步`
    return patch
  }
  const save = () => {
    log('trip_saved', { stops: added.length, transport: mode, start: trip.start, route: route.id })
    set({ ...persist(), status: trip.date ? 'upcoming' : 'draft' })
    showToast('已儲存行程')
    nav('/a/15')
  }
  const next = () => {
    log('next_to_prep', { stops: added.length, transport: mode, route: route.id })
    set(persist())
    nav('/a/11')
  }

  const startValue: StartOption = trip.start === '目前位置' ? '目前位置' : HOME_LABEL
  const stacked = added.length > 0

  return (
    <Screen title="行程規劃" back backFallback="/a/07" close="/a/01" footerRow={!stacked} footer={
      <div className={stacked ? 'stack ap-foot' : 'ap-foot ap-foot--row'}>
        <Button variant="outline" onClick={save}>儲存行程</Button>
        <Button onClick={next}>下一步</Button>
      </div>
    }>
      {/* 間距照 Figma 4161:13044:交通方式 → 起訖點 8、→ 地圖 16、其餘 12 */}
      <div className="stack" style={{ gap: 12 }}>
      <div className="stack" style={{ gap: 8 }}>
      <div className="ap-modes" role="group" aria-label="交通方式">
        {TRAVEL_MODES.map((m) => (
          <button key={m} type="button" className="ap-mode" aria-pressed={m === mode} onClick={() => onMode(m)}>{m}</button>
        ))}
      </div>
      <div className="stack" style={{ gap: 8 }}>
        <div className="ap-od">
          <span className="ap-od__text">{startLabel}<span aria-hidden>  →  </span>{route.name}</span>
          <button type="button" className="ap-od__edit" aria-expanded={editing}
            onClick={() => { if (!editing) log('od_edit_opened', { route: route.id }); setEditing(!editing) }}>{editing ? '完成' : '修改'}</button>
        </div>
        {editing && (
          <div className="stack" style={{ gap: 8 }}>
            <ADropdown variant="outline" value={startValue} options={START_OPTIONS} display={(o) => `起點：${o}`}
              onChange={(o) => { const start = o === HOME_LABEL ? '家' : '目前位置'; log('trip_start_set', { start }); set({ start }); setEditing(false) }} />
            <ADropdown variant="outline" value={route.name} options={END_OPTIONS} display={(o) => `終點：${o}`}
              onChange={(o) => {
                const r = routeByName(o)
                log('trip_end_set', { route: r?.id ?? '' })
                if (o !== trip.end) set({ end: o, stops: [] })
                setEditing(false)
              }} />
          </div>
        )}
      </div>
      </div>
      <div style={{ height: 4 }} aria-hidden />
      <TripMap key={`${route.id}-${mode}`} place={place} variant="route" height={237} walkway={walking} legend={walking}
        startLabel={startLabel} badge={info.badge}
        stopMarks={added.map((s) => ({ fraction: s.fraction, name: s.name }))} />
      <div className="ap-info">
        <b>{modeHeadline(route, mode)}</b>
        <span>{info.note}</span>
      </div>
      {walking && place.map && (place.walkway ? (
        <button type="button" className="a-walkway" onClick={() => { log('walkway_info_opened', { placeId: place.id }); nav('/a/23') }}>
          <Icon name="route" size={18} />
          <span>人行步道：{place.walkway.summary}</span>
          <span aria-hidden>›</span>
        </button>
      ) : (
        <p className="a-map-note">綠色虛線路段為人行步道（OpenStreetMap 資料，僅供參考）</p>
      ))}
      <section className="stack" style={{ gap: 8, marginTop: 4 }}>
        <h2 className="ap-section-title">{advice.stops.length ? `建議停靠點（已加入 ${added.length} 個）` : '建議停靠點'}</h2>
        <p className="ap-sub">{advice.need ? advice.text : `距離 ${route.distanceKm} km（2 km 以內）`}</p>
        {!advice.need && <div className="ap-nostop">{advice.text}。</div>}
        {advice.hint && <div className="ap-nostop">{advice.hint}</div>}
        {advice.stops.map((s) => {
          const on = added.some((a) => a.id === s.id)
          return (
            <div key={s.id} className="ap-stop">
              <div className="ap-stop__body">
                <span className="ap-stop__name">{s.name}</span>
                <span className="ap-stop__meta">{stopMeta(route, s)}</span>
              </div>
              <button type="button" className="ap-stop__btn" aria-pressed={on} aria-label={`${on ? '移除' : '加入'}${s.name}`}
                onClick={() => toggleStop(s)}>{on ? '✓ 已加入' : '＋ 加入'}</button>
            </div>
          )
        })}
      </section>
      </div>
    </Screen>
  )
}
