import { tripAlertsEnabled } from './settings'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { TripMap } from './ui'
import { placeOfTrip } from './places'
import { log } from '../../research/logger'
import { BOverlay } from '../b/BOverlay'
import { AlertPanel } from '../b/AlertPanel'

/** A12 開始導航 (223:2079)— 8 秒後或點地圖,在本頁跳出 B01 異常通知視窗(不換頁) */
export default function A12Navigate() {
  const nav = useNavigate()
  const { activeTrip: trip } = useApp()
  const place = placeOfTrip(trip.end)
  useEffect(() => { log('navigation_started') }, [])
  const [alertOpen, setAlertOpen] = useState(false)
  const [alertShown, setAlertShown] = useState(false)
  /** 通知關閉後 = Figma「通知已處理」狀態(2003:8742) */
  const [handled, setHandled] = useState(false)
  const closeAlert = () => { setAlertOpen(false); setHandled(true) }
  const showAlert = (trigger: 'timer' | 'map_click') => {
    if (!tripAlertsEnabled()) return
    log('alert_shown', { trigger, inline: true })
    setAlertShown(true)
    setAlertOpen(true)
  }
  // 自動跳出只發生一次;關閉後可再點地圖叫出
  useEffect(() => {
    if (alertShown) return
    if (!tripAlertsEnabled()) { log('alert_suppressed', { reason: 'settings_off' }); return }
    const t = setTimeout(() => {
      log('alert_shown', { trigger: 'timer', inline: true })
      setAlertShown(true)
      setAlertOpen(true)
    }, 8000)
    return () => clearTimeout(t)
  }, [alertShown])

  return (
    <Screen title="開始導航" back onBack={() => nav('/a/11')} close="/a/08" footerRow footer={
      <>
        <Button icon="pin" onClick={() => { log('arrived_clicked'); nav('/a/13') }}>抵達目的地</Button>
        <Button variant="outline" icon="help" onClick={() => { log('nav_help_clicked'); nav('/b/02') }}>協助</Button>
      </>
    }>
      <div className="a-nav-head" data-alert={handled ? 'handled' : alertShown ? 'open' : 'pending'}>
        <span className="text-body text-secondary">10:42 出發・預計 {place.nav.eta} 抵達</span>
        <span className="a-h">下一站：{place.name}（{place.nav.remain} 公里）</span>
      </div>
      <TripMap place={place} variant="nav" height={380} onClick={() => showAlert('map_click')}
        badge={`導航中・剩 ${place.nav.remain} 公里`} />
      <div className="a-direction">
        <span className="a-h18">{place.nav.turn}</span>
        <span className="text-body">{place.nav.turnSub}</span>
      </div>

      <BOverlay open={alertOpen} onClose={() => { log('alert_dismissed', { via: 'backdrop' }); closeAlert() }} label="行程中異常通知">
        <div className="a12-alert">
          <AlertPanel onContinue={closeAlert} />
        </div>
      </BOverlay>
    </Screen>
  )
}
