import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { ListItem, Section } from '../../components/Display'
import { MapView } from '../../components/MapView'
import { Dialog } from '../../components/Overlay'
import { useApp } from '../../store/AppData'

/** C07 等待司機 (52:1856) */
export default function C07Waiting() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'waiting')
  const [km, setKm] = useState(1.2)
  const [cancel, setCancel] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setKm((k) => Math.max(0, +(k - 0.1).toFixed(1))), 2000)
    return () => clearInterval(t)
  }, [])
  const progress = 1 - km / 1.2

  const doCancel = () => {
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'cancelled' } : r)) }))
    nav('/c/01', { replace: true })
  }

  return (
    <Screen title="等待司機" back={false} footer={
      <Button onClick={() => nav('/c/08')}>{km === 0 ? '司機已抵達,前往上車檢查' : '司機抵達了'}</Button>
    }>
      <MapView height={260} route pins={[
        { x: 25 + progress * 20, y: 25 + progress * 45, text: '🚗', kind: 'driver', label: '司機・寵物友善專車' },
        { x: 45, y: 72, text: '●', kind: 'me', label: '你在這裡(會合點)' },
      ]} />
      <span className="text-title-sm" aria-live="polite">
        {km === 0 ? '司機已抵達會合點' : `司機距離 ${km} km・約 ${Math.max(1, Math.round(km * 3.4))} 分鐘抵達`}
      </span>
      <Section title="等待過程中可以進行">
        <div className="stack">
          <ListItem icon="heart" title="安撫小卡" meta="跟著 3 步驟安撫毛孩" onClick={() => nav('/c/11')} />
          <ListItem icon="phone" title="聯絡司機" meta="陳志明・ABC-1234" onClick={() => nav('/b/07', { state: { name: '陳志明 司機' } })} />
          <ListItem icon="close" title="取消叫車" meta="司機出發 3 分鐘內免費取消" onClick={() => setCancel(true)} />
        </div>
      </Section>
      <Dialog open={cancel} onClose={() => setCancel(false)} title="確定要取消叫車嗎?">
        <p className="text-body text-secondary">司機已在路上,目前取消不收費。</p>
        <Button variant="warning" onClick={doCancel}>取消叫車</Button>
        <Button variant="ghost" onClick={() => setCancel(false)}>繼續等待</Button>
      </Dialog>
    </Screen>
  )
}
