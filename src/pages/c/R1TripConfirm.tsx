import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { tripOf } from './maps'
import { InfoBox, TripMap } from './parts'
import { log } from '../../research/logger'

/**
 * R1 確認叫車(華山草原 2004:16737 / 古亭河濱公園 2004:17092)
 * 由 A05 目的地資訊「叫車前往景點」進入(/c/r1/huashan、/c/r1/guting)。
 * ① 確認叫車 → R2 前往目的地中 ← 返回 → A05(上一頁)✕ → A01 主頁
 */
export default function R1TripConfirm() {
  const nav = useNavigate()
  const { place } = useParams()
  const { data } = useApp()
  const trip = tripOf(place)
  if (!trip) return <Navigate to="/c/01" replace />
  const pet = `${data.pet.name}（${data.pet.size}${data.pet.species === '貓' ? '貓' : '犬'}）`

  const confirm = () => {
    log('trip_ride_confirmed', { place: trip.id, destination: trip.name })
    nav(`/c/r2/${trip.id}`)
  }

  return (
    <Screen title="確認叫車" close footer={<Button onClick={confirm}>確認叫車</Button>}>
      <div className="c-flow c-gap-16" style={{ paddingTop: 1 }}>
        <TripMap trip={trip} height={260} badge="黃線為建議路線" />
        <InfoBox rows={[
          ['起點', '目前位置'],
          ['終點', trip.name],
          ['距離', trip.distance],
          ['車種', '寵物友善專車（可載中型犬）'],
          ['寵物', pet],
          ['提醒', '上車前請繫好牽繩或使用外出籠'],
        ]} />
      </div>
    </Screen>
  )
}
