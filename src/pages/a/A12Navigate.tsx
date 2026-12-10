import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { AMap } from './ui'
import { log } from '../../research/logger'
import { BOverlay } from '../b/BOverlay'
import { AlertPanel } from '../b/AlertPanel'

/** A12 開始導航 (223:2079)— 8 秒後或點地圖,在本頁跳出 B01 異常通知視窗(不換頁) */
export default function A12Navigate() {
  const nav = useNavigate()
  const { activeTrip: trip } = useApp()
  const next = trip.stops[0] ?? trip.end
  useEffect(() => { log('navigation_started') }, [])
  const [alertOpen, setAlertOpen] = useState(false)
  const [alertShown, setAlertShown] = useState(false)
  const showAlert = (trigger: 'timer' | 'map_click') => {
    log('alert_shown', { trigger, inline: true })
    setAlertShown(true)
    setAlertOpen(true)
  }
  // 自動跳出只發生一次;關閉後可再點地圖叫出
  useEffect(() => {
    if (alertShown) return
    const t = setTimeout(() => {
      log('alert_shown', { trigger: 'timer', inline: true })
      setAlertShown(true)
      setAlertOpen(true)
    }, 8000)
    return () => clearTimeout(t)
  }, [alertShown])

  return (
    <Screen title="開始導航" footerRow footer={
      <>
        <Button icon="pin" onClick={() => { log('arrived_clicked'); nav('/a/13') }}>抵達目的地</Button>
        <Button variant="outline" icon="help" onClick={() => { log('nav_help_clicked'); nav('/b/02') }}>協助</Button>
      </>
    }>
      <div className="a-nav-head">
        <span className="a-h">10:42 出發・預計 10:50 抵達</span>
        <span className="text-body text-secondary">下一站：{next}（1.2 公里）</span>
      </div>
      <AMap height={380} layer={560} route pinSize={28} onClick={() => showAlert('map_click')}
        badge="導航中・剩 1.2 km・約 8 分鐘" badgeBold={false}
        pins={[{ x: 96, y: 286, text: '我', tone: 'dark' }, { x: 236, y: 96, text: '終', tone: 'primary' }]} />
      <div className="a-direction">
        <span className="a-h" style={{ fontWeight: 700 }}>200 公尺後右轉</span>
        <span className="text-body">進入新生南路二段，沿人行道直行</span>
      </div>

      <BOverlay open={alertOpen} onClose={() => { log('alert_dismissed', { via: 'backdrop' }); setAlertOpen(false) }} label="行程中異常通知">
        <div className="a12-alert">
          <AlertPanel onContinue={() => setAlertOpen(false)} />
        </div>
      </BOverlay>
    </Screen>
  )
}
