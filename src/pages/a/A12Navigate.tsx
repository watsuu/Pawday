import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { MapView } from '../../components/MapView'
import { useApp } from '../../store/AppData'

/** A12 開始導航 (223:2079) */
export default function A12Navigate() {
  const nav = useNavigate()
  const { activeTrip: trip } = useApp()
  const [km, setKm] = useState(1.2)
  useEffect(() => {
    const t = setInterval(() => setKm((k) => Math.max(0, +(k - 0.1).toFixed(1))), 3000)
    return () => clearInterval(t)
  }, [])
  const next = trip.stops[0] ?? trip.end

  return (
    <Screen title="導航中" flush footer={
      <>
        <Button onClick={() => nav('/a/13')}>抵達目的地</Button>
        <Button variant="outline" icon="help" onClick={() => nav('/b/02')}>協助</Button>
      </>
    }>
      <div style={{ position: 'relative' }}>
        <MapView full height={420} route pins={[
          { x: 42, y: 80, text: '我', kind: 'me' },
          ...trip.stops.map((_, i) => ({ x: 34 + i * 10, y: 60 - i * 8, text: String(i + 1) })),
          { x: 55, y: 22, text: '終', kind: 'dest' as const, label: trip.end },
        ]} />
        <div style={{ position: 'absolute', left: 16, right: 16, top: 15 }}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12, background: 'var(--text-primary)', color: 'var(--white)', borderColor: 'transparent' }}>
            <Icon name="navigation" size={32} />
            <div className="stack" style={{ gap: 0 }}>
              <span className="text-title-md">200 公尺後右轉</span>
              <span className="text-body" style={{ opacity: 0.8 }}>進入新生南路二段</span>
            </div>
          </Card>
        </div>
      </div>
      <div className="stack" style={{ padding: '15px 16px' }}>
        <span className="text-title-sm">導航中・剩 {km} km・約 {Math.max(1, Math.round(km * 6.5))} 分鐘</span>
        <div className="row row--between text-body">
          <span className="text-secondary">下一站</span><span>{next}</span>
        </div>
        <div className="row row--between text-body">
          <span className="text-secondary">預計抵達</span><span>09:{String(12 + Math.round(km * 6)).padStart(2, '0')}</span>
        </div>
      </div>
    </Screen>
  )
}
