import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Sheet } from '../../components/Overlay'
import { ListItem } from '../../components/Display'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { PlaceInfo } from '../shared/PlaceInfo'

/** A05 目的地資訊 (223:1851) */
export default function A05PlaceInfo() {
  const nav = useNavigate()
  const { id } = useParams()
  const { data, update, activeTrip, updateTrip, setRideDraft, showToast } = useApp()
  const [howOpen, setHowOpen] = useState(false)
  const place = PLACES.find((p) => p.id === id) ?? PLACES[0]
  const fav = data.favorites.includes(place.id)

  const toggleFav = () =>
    update((d) => ({ ...d, favorites: fav ? d.favorites.filter((f) => f !== place.id) : [...d.favorites, place.id] }))

  const addToTrip = () => {
    if (!activeTrip.stops.includes(place.name) && activeTrip.end !== place.name) {
      updateTrip(activeTrip.id, { stops: [...activeTrip.stops, place.name].slice(0, 6) })
    }
    showToast(`已將「${place.name}」加入行程`)
    nav('/a/08')
  }

  return (
    <Screen
      title="目的地資訊"
      tab="plan"
      footer={
        <>
          {place.category === '寵物餐廳' && <Button onClick={() => nav(`/a/06/${place.id}`)}>預約店家</Button>}
          <div className="row" style={{ gap: 12 }}>
            <Button variant="outline" onClick={addToTrip}>加入行程</Button>
            <Button variant="outline" onClick={() => setHowOpen(true)}>如何前往</Button>
          </div>
        </>
      }
    >
      <PlaceInfo
        place={place}
        actions={
          <>
            <Button size="sm" variant={fav ? 'primary' : 'outline'} icon="heart" onClick={toggleFav}>{fav ? '已收藏' : '收藏'}</Button>
            <Button size="sm" variant="outline" icon="share" onClick={() => showToast('已複製景點連結')}>分享</Button>
          </>
        }
        rows={[['營業時間', place.hours], ['停車場', place.parking], ['建議攜帶', place.bring]]}
      />
      <Sheet open={howOpen} onClose={() => setHowOpen(false)} title="如何前往">
        <div className="stack">
          <ListItem icon="car" title="叫寵物友善車" meta="約 5 分鐘抵達" onClick={() => { setRideDraft({ to: place.name, purpose: '前往景點' }); nav('/c/02') }} />
          <ListItem icon="route" title="規劃路線" meta="加入行程並設定交通方式" onClick={addToTrip} />
        </div>
      </Sheet>
    </Screen>
  )
}
