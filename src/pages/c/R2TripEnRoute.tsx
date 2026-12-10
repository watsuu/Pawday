import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { tripOf } from './maps'
import { InfoBox, TripMap } from './parts'
import { log } from '../../research/logger'

/**
 * R2 前往目的地中(華山草原 2004:16756 / 古亭河濱公園 2004:17111)
 * ① 已抵達目的地 → A13 出遊回憶紀錄 ← 返回 → R1(上一頁)✕ → A01 主頁
 * (Figma 圖層名「撥打醫院電話 / 已抵達醫院」為醫院流程複製殘留,按鈕文字用目的地用語)
 */
export default function R2TripEnRoute() {
  const nav = useNavigate()
  const { place } = useParams()
  const { data } = useApp()
  const trip = tripOf(place)
  if (!trip) return <Navigate to="/c/01" replace />

  const arrived = () => {
    log('trip_ride_arrived', { place: trip.id, destination: trip.name })
    nav('/a/13')
  }

  return (
    <Screen title="前往目的地" close footer={<Button onClick={arrived}>已抵達目的地</Button>}>
      <div className="c-flow c-gap-16" style={{ paddingTop: 1 }}>
        <TripMap trip={trip} height={420} badge={`預計 ${trip.minutes} 分鐘抵達`} />
        <InfoBox rows={[
          ['目的地', trip.name],
          ['司機', '寵物友善專車・已出發'],
          ['建議', `讓${data.pet.name}繫好牽繩或待在外出籠，保持通風`],
        ]} />
      </div>
    </Screen>
  )
}
