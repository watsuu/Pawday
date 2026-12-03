import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { PlaceInfo } from '../shared/PlaceInfo'
import { AChip } from './ui'
import { log } from '../../research/logger'

/** A05 目的地資訊 (223:1851) */
export default function A05PlaceInfo() {
  const nav = useNavigate()
  const { id } = useParams()
  const { activeTrip, updateTrip, setRideDraft, showToast } = useApp()
  const place = PLACES.find((p) => p.id === id) ?? PLACES[0]

  const addToTrip = () => {
    if (!activeTrip.stops.includes(place.name) && activeTrip.end !== place.name) {
      updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    }
    log('place_added_to_trip', { placeId: place.id })
    showToast(`已將「${place.name}」加入行程`)
    nav('/a/08')
  }

  return (
    <Screen title="目的地資訊" tab="settings" footer={
      <Button variant="outline" icon="route" onClick={() => { log('place_ride_clicked', { placeId: place.id }); setRideDraft({ to: place.name, purpose: '前往景點' }); nav('/c/01') }}>叫車前往景點</Button>
    }>
      <PlaceInfo
        place={place}
        actions={
          <>
            <AChip icon="calendar" onClick={() => { log('place_book_clicked', { placeId: place.id }); nav(`/a/06/${place.id}`) }}>預約店家</AChip>
            <AChip icon="plus" onClick={addToTrip}>加入行程</AChip>
          </>
        }
        rows={[['停車場', place.parking], ['建議攜帶', place.bring]]}
      />
    </Screen>
  )
}
