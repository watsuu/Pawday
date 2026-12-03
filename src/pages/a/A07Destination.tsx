import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { AMap, PLACE_COPY } from './ui'
import { log } from '../../research/logger'

/** A07 目的地輸入 (223:1919) */
export default function A07Destination() {
  const nav = useNavigate()
  const { activeTrip, updateTrip } = useApp()
  const [selId, setSelId] = useState('daan')
  const sel = PLACES.find((p) => p.id === selId)!
  const [q, setQ] = useState(sel.name)
  const [focus, setFocus] = useState(false)
  const results = focus && q !== sel.name ? PLACES.filter((p) => !q || p.name.includes(q) || p.category.includes(q)) : []
  const copy = PLACE_COPY[sel.id]

  return (
    <Screen title="目的地輸入" tab="plan" footer={
      <Button variant="outline" icon="route" onClick={() => { log('route_plan_started', { destination: sel.name }); updateTrip(activeTrip.id, { end: sel.name }); nav('/a/08') }}>立即規劃路線</Button>
    }>
      <div style={{ position: 'relative' }}>
        <input className="a-dd__control a-dd__control--outline text-body" style={{ width: '100%' }} value={q} aria-label="目的地"
          placeholder="輸入目的地" onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          onChange={(e) => setQ(e.target.value)} />
        {results.length > 0 && (
          <div className="a-results">
            {results.map((p) => (
              <button key={p.id} type="button" className="a-dd__option" onClick={() => { log('destination_set', { destination: p.name }); setSelId(p.id); setQ(p.name); setFocus(false) }}>
                <Icon name="pin" size={18} />{p.name}<span className="text-secondary" style={{ marginLeft: 'auto' }}>{p.distance}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <AMap height={316} layer={560} pins={[
        { x: 157, y: 157, text: '★', tone: 'primary', label: sel.name },
        { x: 97, y: 227, text: '我', tone: 'dark', label: '目前位置' },
      ]} />
      <button type="button" className="a-place-card" onClick={() => nav(`/a/05/${sel.id}`)}>
        <span className="a-h" style={{ fontWeight: 700 }}>{sel.name}</span>
        <span className="text-body">距離 {copy?.distance ?? sel.distance}・開放中</span>
        <span className="text-body text-secondary">{copy?.short ?? sel.facilities.slice(0, 3).join('・')}</span>
      </button>
    </Screen>
  )
}
