import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { MapView } from '../../components/MapView'
import { useApp } from '../../store/AppData'
import { PLACES, SUGGESTED_STOPS } from '../../store/seed'

/** A09 進階選擇 — 建議停靠點(多選,最多 6 個)(223:1969 / 653:7212) */
export default function A09Advanced() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip } = useApp()
  const [stops, setStops] = useState<string[]>(trip.stops)
  const toggle = (name: string) =>
    setStops((s) => (s.includes(name) ? s.filter((x) => x !== name) : s.length >= 6 ? s : [...s, name]))
  const places = SUGGESTED_STOPS.map((n) => PLACES.find((p) => p.name === n)!).filter((p) => p.name !== trip.end)

  return (
    <Screen title="新增停靠點" footer={<Button onClick={() => { updateTrip(trip.id, { stops }); nav(-1) }}>確定({stops.length})</Button>}>
      <MapView height={200} route hint="拖曳地圖查看路線與停靠點" pins={[
        { x: 40, y: 80, text: '起', kind: 'me' },
        ...stops.map((s, i) => { const p = PLACES.find((x) => x.name === s); return { x: p?.x ?? 30, y: p?.y ?? 50, text: String(i + 1) } }),
        { x: 52, y: 30, text: '終', kind: 'dest' as const },
      ]} />
      <Section title="建議停靠點">
        {places.map((p) => {
          const idx = stops.indexOf(p.name)
          return (
            <Card key={p.id} selected={idx >= 0} onClick={() => toggle(p.name)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <span className="check-item__box" style={idx >= 0 ? { background: 'var(--primary)', borderColor: 'var(--primary)' } : undefined}>
                {idx >= 0 ? <span className="text-label">{idx + 1}</span> : null}
              </span>
              <span className="grow stack" style={{ gap: 0 }}>
                <span className="text-title-sm">{p.name}</span>
                <span className="text-body text-secondary">{p.category}・繞路約 {Math.round(p.x / 10) + 3} 分鐘・★ {p.rating}</span>
              </span>
              <Icon name="pin" className="text-secondary" />
            </Card>
          )
        })}
        <span className="text-label text-secondary">已選 {stops.length} / 6 個停靠點</span>
      </Section>
    </Screen>
  )
}
