import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { ARRIVAL_INFO, ROUTES, routeByName } from '../../data/routes'
import './a.css'
import './plan.css'
import { log } from '../../research/logger'

/** A12-1 抵達目的地(Figma ⑭ 4009:12485;大安/華山/古亭資料見 routes.ts ARRIVAL_INFO) */
export default function A12_1Arrival() {
  const nav = useNavigate()
  const { activeTrip: trip, data } = useApp()
  const route = routeByName(trip.end) ?? ROUTES.daan
  const info = ARRIVAL_INFO[route.id]
  const pet = data.pet.name || '毛孩'
  useEffect(() => { log('arrival_viewed', { route: route.id }) }, [route.id])

  return (
    <Screen title="抵達目的地" back backFallback="/a/12" close="/a/01" footer={
      <Button variant="outline" onClick={() => { log('activity_record_clicked', { route: route.id }); nav('/a/13') }}>開始記錄回憶</Button>
    }>
      <div className="ap-arrive">
        <b>已抵達{route.name}</b>
        <span>{pet}辛苦了！先看看這裡可以做什麼</span>
      </div>
      <section className="stack" style={{ gap: 8 }}>
        <h2 className="ap-section-title">飼主常聚集的地方</h2>
        {info.spots.map(([name, desc]) => (
          <div key={name} className="ap-row"><b>{name}</b><span>{desc}</span></div>
        ))}
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <h2 className="ap-section-title">近期活動（示意資料）</h2>
        {info.events.map(([name, desc]) => (
          <div key={name} className="ap-row ap-row--event"><b>{name}</b><span>{desc}</span></div>
        ))}
      </section>
    </Screen>
  )
}
