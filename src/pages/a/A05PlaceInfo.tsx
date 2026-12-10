import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { PlaceInfo } from '../shared/PlaceInfo'
import { AChip } from './ui'
import { placeView } from './places'
import { log } from '../../research/logger'

/** A05 目的地資訊 (223:1851 v3)— /a/05/:id,id = daan / huashan / guting(或 seed 店家) */
export default function A05PlaceInfo() {
  const nav = useNavigate()
  const { id } = useParams()
  const { activeTrip, updateTrip, newTrip, setRideDraft, showToast } = useApp()
  const place = placeView(id)
  const tp = place.tripPlace

  const addToTrip = () => {
    log('place_added_to_trip', { placeId: place.id })
    if (tp) {
      // 公園景點 = 行程終點
      if (activeTrip.end !== tp.name && !tp.aliases.includes(activeTrip.end)) {
        newTrip({ title: `${tp.name}晨間散步`, start: '家', end: tp.name, stops: [], transport: '步行' })
      }
    } else if (!activeTrip.stops.includes(place.name) && activeTrip.end !== place.name) {
      updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    }
    showToast(`已將「${place.name}」加入行程`)
    nav('/a/08')
  }

  const ride = () => {
    log('place_ride_clicked', { placeId: place.id })
    setRideDraft({ to: place.name, purpose: '前往景點' })
    nav(tp && tp.id !== 'daan' ? `/c/r1/${tp.id}` : '/c/01')
  }

  return (
    <Screen title="目的地資訊" back close="/a/01" tab="none">
      <PlaceInfo
        place={place}
        actions={
          <>
            <AChip icon="calendar" onClick={() => { log('place_book_clicked', { placeId: place.id }); nav(`/a/06/${tp ? 'wangwang' : place.id}`) }}>{place.bookLabel}</AChip>
            <AChip selected icon="plus" onClick={addToTrip}>加入行程</AChip>
          </>
        }
        end={<Button variant="outline" icon="car" onClick={ride}>叫車前往景點</Button>}
      />
    </Screen>
  )
}
