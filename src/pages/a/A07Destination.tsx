import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { SearchField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { MapView } from '../../components/MapView'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'

/** A07 目的地輸入 (223:1919) */
export default function A07Destination() {
  const nav = useNavigate()
  const { activeTrip, updateTrip } = useApp()
  const [q, setQ] = useState('')
  const [selId, setSelId] = useState('daan')
  const sel = PLACES.find((p) => p.id === selId)!
  const results = q ? PLACES.filter((p) => p.name.includes(q) || p.category.includes(q)) : []

  return (
    <Screen title="目的地" tab="plan" footer={
      <Button icon="route" onClick={() => { updateTrip(activeTrip.id, { end: sel.name }); nav('/a/08') }}>立即規劃路線</Button>
    }>
      <div className="select" style={{ position: 'relative' }}>
        <SearchField value={q} onChange={setQ} placeholder="搜尋目的地、景點" />
        {results.length > 0 && (
          <div className="select__menu">
            {results.map((p) => (
              <button key={p.id} type="button" className="select__option text-body" onClick={() => { setSelId(p.id); setQ('') }}>
                <Icon name="pin" size={18} />{p.name}<span className="text-secondary" style={{ marginLeft: 'auto' }}>{p.distance}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <MapView height={300} pins={[
        { x: 40, y: 72, label: '我', kind: 'me', text: '●' },
        ...PLACES.slice(0, 7).map((p) => ({ x: p.x, y: p.y, kind: p.id === selId ? 'dest' as const : 'stop' as const, text: p.id === selId ? '★' : '', label: p.id === selId ? p.name : undefined })),
      ]} />
      <Card onClick={() => nav(`/a/05/${sel.id}`)}>
        <div className="row row--between">
          <span className="text-title-sm">★ {sel.name}</span>
          <Icon name="chevron-right" size={20} className="text-secondary" />
        </div>
        <span className="text-body text-secondary">{sel.category}・{sel.distance}・評價 {sel.rating}</span>
        <span className="text-body">{sel.facilities.join('・')}</span>
      </Card>
    </Screen>
  )
}
