import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { CMap } from './parts'
import { log } from '../../research/logger'

const pad = (n: number) => String(n).padStart(2, '0')

/** C09 上車後 (52:1953) — ① 我需要協助 → B02 關心頁面 ② 已抵達目的地 → C10 下車 */
export default function C09Riding() {
  const nav = useNavigate()
  const { data } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'riding')
  const to = ride?.to.split('(')[0] ?? '大安森林公園'
  const [min, setMin] = useState(12)
  const [eta] = useState(() => new Date(Date.now() + 12 * 60000))
  useEffect(() => {
    const t = setInterval(() => setMin((m) => Math.max(0, m - 1)), 2500)
    return () => clearInterval(t)
  }, [])
  const p = 1 - min / 12

  return (
    <Screen title="上車後" close footer={
      <div className="c-flow c-gap-8">
        <Button icon="help" onClick={() => { log('ride_help'); nav('/b/02') }}>我需要協助</Button>
        <Button onClick={() => { log('ride_arrived'); nav('/c/10') }}>已抵達目的地</Button>
      </div>
    }>
      <div className="c-flow c-gap-8">
        <div className="c-eta text-label">抵達目的地時間: {pad(eta.getHours())}:{pad(eta.getMinutes())}</div>
        <CMap height={400} badge={min === 0 ? `已抵達 ${to}` : `預計 ${min} 分鐘抵達`} pins={[
          { x: 90 + p * 150, y: 110 + p * 170, icon: 'yellow', label: '目前位置（行駛中）' },
          { x: 250, y: 290, icon: 'red', label: to },
        ]} />
      </div>
    </Screen>
  )
}
