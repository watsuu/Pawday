import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { MapView } from '../../components/MapView'
import { useApp } from '../../store/AppData'

/** C09 上車後 (52:1953) */
export default function C09Riding() {
  const nav = useNavigate()
  const { data } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'riding')
  const to = ride?.to.split('(')[0] ?? '大安森林公園'
  const [min, setMin] = useState(12)
  useEffect(() => {
    const t = setInterval(() => setMin((m) => Math.max(0, m - 1)), 2500)
    return () => clearInterval(t)
  }, [])
  const p = 1 - min / 12

  return (
    <Screen title="行駛中" back={false} footer={
      <>
        <Button onClick={() => nav('/c/10')}>{min === 0 ? '已抵達,下車' : '抵達下車'}</Button>
        <Button variant="outline" icon="help" onClick={() => nav('/b/02')}>毛孩不舒服?尋求協助</Button>
      </>
    }>
      <span className="tag tag--accent text-label" style={{ alignSelf: 'flex-start' }}>行程進行中</span>
      <MapView height={300} route pins={[
        { x: 40 + p * 12, y: 78 - p * 48, text: '🚗', kind: 'driver', label: '目前位置(行駛中)' },
        { x: 52, y: 30, text: '★', kind: 'dest', label: to },
      ]} />
      <Card>
        <span className="text-title-md" aria-live="polite">{min === 0 ? `已抵達 ${to}` : `預計 ${min} 分鐘抵達`}</span>
        <span className="text-body text-secondary">{ride?.carType ?? '寵物友善專車・中型'}・陳志明 司機・ABC-1234</span>
      </Card>
    </Screen>
  )
}
