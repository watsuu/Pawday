import { useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { useApp } from '../../store/AppData'
import { PlaceInfo } from '../shared/PlaceInfo'
import { AChip } from './ui'
import { spotById } from './spots'
import { ROUTES } from '../../data/routes'
import { log } from '../../research/logger'

/**
 * A05 目的地資訊 — Figma ⑱ 景點專屬頁(大安 4129:12788、古亭 12832、榕錦 12876、好事貓 12920、華山 12964、麗明 13008)
 * /a/05/:id;舊的分類 id(hospital/shop…)導到最接近的景點,其他未知 id 回 A04。
 */
export default function A05PlaceInfo() {
  const nav = useNavigate()
  const { id } = useParams()
  const { activeTrip, updateTrip, showToast } = useApp()
  const spot = spotById(id)
  useEffect(() => { if (spot) log('place_viewed', { place: spot.id }) }, [spot])
  if (!spot) return <Navigate to="/a/04" replace />
  const route = ROUTES[spot.id]

  const addToTrip = () => {
    log('place_added_to_trip', { placeId: spot.id })
    // 景點 = 終點(換終點時清空停靠點)
    if (activeTrip.end !== route.name) updateTrip(activeTrip.id, { end: route.name, stops: [] })
    showToast(`已將「${route.name}」設為終點`)
    nav('/a/08')
  }
  const primary = () => {
    const a = spot.primary.action
    log('place_primary_clicked', { placeId: spot.id, action: a })
    if (a === 'book') nav('/a/06/wangwang')
    else if (a === 'map') nav('/a/23')
    else nav('/b/07/liming')
  }

  return (
    <Screen title="目的地資訊" back backFallback="/a/04" close="/a/01" tab="plan">
      <PlaceInfo
        place={spot}
        actions={
          <>
            <AChip onClick={primary}>{spot.primary.label}</AChip>
            <AChip selected onClick={addToTrip}>＋ 加入行程</AChip>
          </>
        }
      />
    </Screen>
  )
}
