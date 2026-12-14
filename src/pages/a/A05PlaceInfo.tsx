import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { useApp } from '../../store/AppData'
import { PlaceInfo } from '../shared/PlaceInfo'
import { AChip } from './ui'
import { CATEGORY_PLACES, placeView } from './places'
import { log } from '../../research/logger'

/**
 * A05 目的地資訊 (223:1851 v3;分類變體 ⑩ 2115:11272)— /a/05/:id
 * id = daan / huashan / guting(行程景點)、hospital / restaurant / shop / trail / indoor(A04 分類)或 seed 店家。
 */
export default function A05PlaceInfo() {
  const nav = useNavigate()
  const { id } = useParams()
  const { activeTrip, updateTrip, showToast } = useApp()
  const place = placeView(id)
  const tp = place.tripPlace
  const isCategory = place.id in CATEGORY_PLACES

  const addToTrip = () => {
    log('place_added_to_trip', { placeId: place.id })
    if (tp) {
      // 行程景點 = 終點(換終點時清空停靠點)
      if (activeTrip.end !== tp.name) updateTrip(activeTrip.id, { end: tp.name, stops: [] })
      showToast(`已將「${tp.name}」設為終點`)
    }
    nav('/a/08')
  }

  return (
    <Screen title="目的地資訊" back backFallback="/a/03" close="/a/01" tab="plan">
      <PlaceInfo
        place={place}
        actions={
          <>
            <AChip onClick={() => { log('place_book_clicked', { placeId: place.id }); nav(`/a/06/${tp || isCategory ? 'wangwang' : place.id}`) }}>{place.bookLabel}</AChip>
            <AChip selected onClick={addToTrip}>＋ 加入行程</AChip>
          </>
        }
      />
    </Screen>
  )
}
