import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { StreetMap } from '../../components/StreetMap'
import { useApp } from '../../store/AppData'
import { C09_CENTER, C09_ROUTE, PARK, pointAlong } from './maps'
import { log } from '../../research/logger'

const pad = (n: number) => String(n).padStart(2, '0')
/** 家 → 大安森林公園 1.4 km・約 8 分鐘 */
const TRIP_MIN = 8

/** C09 上車後 (52:1953) — 地圖 = ⑨ 地圖 / C09 行駛中 2003:10415;① 我需要協助 → B02 關心頁面 ② 已抵達目的地 → C10 下車 */
export default function C09Riding() {
  const nav = useNavigate()
  const { data } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'riding')
  const to = ride?.to.split('(')[0] ?? '大安森林公園'
  const [min, setMin] = useState(TRIP_MIN)
  const [eta] = useState(() => new Date(Date.now() + TRIP_MIN * 60000))
  useEffect(() => {
    const t = setInterval(() => setMin((m) => Math.max(0, m - 1)), 2500)
    return () => clearInterval(t)
  }, [])
  const car = pointAlong(C09_ROUTE, 1 - min / TRIP_MIN)

  return (
    <Screen title="上車後" close footer={
      <div className="c-flow c-gap-8">
        <Button icon="help" onClick={() => { log('ride_help'); nav('/b/02') }}>我需要協助</Button>
        <Button onClick={() => { log('ride_arrived'); nav('/c/10') }}>已抵達目的地</Button>
      </div>
    }>
      <div className="c-flow c-gap-8">
        <div className="c-eta text-label">抵達目的地時間: {pad(eta.getHours())}:{pad(eta.getMinutes())}</div>
        <StreetMap height={400} initialCenter={C09_CENTER} route={C09_ROUTE}
          badge={min === 0 ? `已抵達 ${to}` : `預計 ${min} 分鐘抵達`} pins={[
            { ...PARK, text: '終', tone: 'primary', label: to },
            { ...car, text: '車', tone: 'primary', label: '目前位置' },
          ]} />
      </div>
    </Screen>
  )
}
