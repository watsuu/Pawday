import { tripAlertsEnabled } from './settings'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { TripMap } from './ui'
import { tripPlaceById } from './places'
import { ROUTES, isTravelMode, modeMinutes, routeByName, stopKm, tripStops, type TravelMode } from '../../data/routes'
import { log } from '../../research/logger'
import { BOverlay } from '../b/BOverlay'
import { AlertPanel } from '../b/AlertPanel'

const DEPART = '10:42'
const addMinutes = (hhmm: string, m: number) => {
  const [h, mm] = hhmm.split(':').map(Number)
  const t = h * 60 + mm + m
  return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

type AlertState = 'pending' | 'open' | 'handled'
const alertKey = (tripId: string) => `pawday:a12-alert:${tripId}`
const readAlert = (tripId: string): AlertState => {
  try { return sessionStorage.getItem(alertKey(tripId)) ? 'handled' : 'pending' } catch { return 'pending' }
}
const writeAlert = (tripId: string) => {
  try { sessionStorage.setItem(alertKey(tripId), '1') } catch { /* 無痕模式 */ }
}

/**
 * A12 開始導航 (223:2079;通知已處理 2003:8742)
 * 進入約 8 秒後在本頁跳出 B01 異常通知(每個行程只出現一次;設定關閉時不出現),關閉後顯示「通知已處理」。
 * 下一站 = 第一個已加入的停靠點,沒有則為目的地。
 */
export default function A12Navigate() {
  const nav = useNavigate()
  const { activeTrip: trip } = useApp()
  const route = routeByName(trip.end) ?? ROUTES.daan
  const place = tripPlaceById(route.id)!
  const mode: TravelMode = isTravelMode(trip.transport) ? trip.transport : '步行'
  const stops = tripStops(route, mode, trip.stops)
  const nextStop = stops[0]
  const nextName = nextStop ? nextStop.name : place.name
  // 「我」已走 (全程 − 剩餘) 公里;到停靠點的剩餘距離
  const nextKm = nextStop
    ? Math.max(0.1, Math.round((stopKm(route, nextStop) - (route.distanceKm - place.nav.remain)) * 10) / 10)
    : place.nav.remain
  const eta = addMinutes(DEPART, modeMinutes(route, mode))

  useEffect(() => { log('navigation_started', { route: route.id, transport: mode, stops: stops.length }) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [alert, setAlert] = useState<AlertState>(() => readAlert(trip.id))
  const closeAlert = () => setAlert('handled')

  useEffect(() => {
    if (alert !== 'pending') return
    if (!tripAlertsEnabled()) { log('alert_suppressed', { reason: 'settings_off' }); return }
    const t = setTimeout(() => {
      log('alert_shown', { trigger: 'timer', inline: true })
      writeAlert(trip.id)
      setAlert('open')
    }, 8000)
    return () => clearTimeout(t)
  }, [alert, trip.id])

  return (
    <Screen title="開始導航" back backFallback="/a/11" close="/a/08" footerRow footer={
      <>
        <Button icon="pin" onClick={() => { log('arrived_clicked', { route: route.id, stops: stops.length }); nav('/a/12-1') }}>抵達目的地</Button>
        <Button variant="outline" icon="help" onClick={() => { log('nav_help_clicked'); nav('/b/02') }}>協助</Button>
      </>
    }>
      <div className="a-nav-head" data-alert={alert}>
        <span className="text-body text-secondary">{DEPART} 出發・預計 {eta} 抵達</span>
        <span className="a-h">下一站：{nextName}（{nextKm} 公里）</span>
        {nextStop && <span className="ap-nav-stop">停靠點 1 / {stops.length}・終點：{place.name}</span>}
        {alert === 'handled' && <span className="ap-nav-stop">通知已處理</span>}
      </div>
      <TripMap place={place} variant="nav" height={380} stopMarks={stops.map((s) => ({ fraction: s.fraction, name: s.name }))}
        badge={`導航中・剩 ${nextKm} 公里`} />
      <div className="a-direction">
        <span className="a-h18">{place.nav.turn}</span>
        <span className="text-body">{nextStop ? `${place.nav.turnSub}，前往${nextStop.name}` : place.nav.turnSub}</span>
      </div>

      <BOverlay open={alert === 'open'} onClose={() => { log('alert_dismissed', { via: 'backdrop' }); closeAlert() }} label="行程中異常通知">
        <div className="a12-alert">
          <AlertPanel onContinue={closeAlert} onClose={() => { log('alert_dismissed', { via: 'close' }); closeAlert() }} />
        </div>
      </BOverlay>
    </Screen>
  )
}
