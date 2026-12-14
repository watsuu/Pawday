import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { TripMap } from './ui'
import { TRIP_PLACES, placeOfTrip } from './places'
import { log } from '../../research/logger'

/** A07 目的地輸入 (223:1919 v3) */
export default function A07Destination() {
  const nav = useNavigate()
  const { activeTrip, updateTrip } = useApp()
  const [sel, setSel] = useState(() => placeOfTrip(activeTrip.end))
  const [q, setQ] = useState(sel.name)
  const [focus, setFocus] = useState(false)
  const results = focus && q !== sel.name ? TRIP_PLACES.filter((p) => !q || p.name.includes(q) || p.address.includes(q)) : []

  return (
    <Screen title="目的地輸入" close="/a/01" tab="plan" footer={
      <Button variant="outline" icon="route" onClick={() => {
        log('route_plan_started', { destination: sel.name })
        if (activeTrip.end !== sel.name) updateTrip(activeTrip.id, { end: sel.name, stops: [] })
        nav('/a/08')
      }}>立即規劃路線</Button>
    }>
      <div style={{ position: 'relative' }}>
        <input className="a-dd__control a-dd__control--outline text-body" style={{ width: '100%' }} value={q} aria-label="目的地"
          placeholder="輸入目的地" onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          onChange={(e) => setQ(e.target.value)} />
        {results.length > 0 && (
          <div className="a-results">
            {results.map((p) => (
              <button key={p.id} type="button" className="a-dd__option" onClick={() => { log('destination_set', { destination: p.name }); setSel(p); setQ(p.name); setFocus(false) }}>
                <Icon name="pin" size={18} />{p.name}<span className="text-secondary" style={{ marginLeft: 'auto' }}>{p.km} km</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <TripMap place={sel} variant="destination" height={316} badge="拖曳地圖查看周邊" />
      <button type="button" className="a-place-card" onClick={() => nav(`/a/05/${sel.id}`)}>
        <span className="a-h" style={{ fontWeight: 700 }}>{sel.name}</span>
        <span className="text-body">步行約 {sel.km} 公里・開放中</span>
        <span className="text-body text-secondary">{sel.short}</span>
      </button>
    </Screen>
  )
}
