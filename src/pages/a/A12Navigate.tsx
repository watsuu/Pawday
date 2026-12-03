import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { AMap } from './ui'

/** A12 開始導航 (223:2079)— Figma 註記:8 秒後或點地圖 → B01 健康警示 */
export default function A12Navigate() {
  const nav = useNavigate()
  const { activeTrip: trip } = useApp()
  const next = trip.stops[0] ?? trip.end
  useEffect(() => {
    const t = setTimeout(() => nav('/b/01'), 8000)
    return () => clearTimeout(t)
  }, [nav])

  return (
    <Screen title="開始導航" footerRow footer={
      <>
        <Button icon="pin" onClick={() => nav('/a/13')}>抵達目的地</Button>
        <Button variant="outline" icon="help" onClick={() => nav('/b/02')}>協助</Button>
      </>
    }>
      <div className="a-nav-head">
        <span className="a-h">10:42 出發・預計 10:50 抵達</span>
        <span className="text-body text-secondary">下一站：{next}（1.2 公里）</span>
      </div>
      <AMap height={380} layer={560} route pinSize={28} onClick={() => nav('/b/01')}
        badge="導航中・剩 1.2 km・約 8 分鐘" badgeBold={false}
        pins={[{ x: 96, y: 286, text: '我', tone: 'dark' }, { x: 236, y: 96, text: '終', tone: 'primary' }]} />
      <div className="a-direction">
        <span className="a-h" style={{ fontWeight: 700 }}>200 公尺後右轉</span>
        <span className="text-body">進入新生南路二段，沿人行道直行</span>
      </div>
    </Screen>
  )
}
