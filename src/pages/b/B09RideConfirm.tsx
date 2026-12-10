import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { fullName, hospitalOf } from './hospitals'
import { HospitalMap, InfoTable } from './parts'
import { usePetLabel } from './usePetLabel'
import { log } from '../../research/logger'
import './b.css'

/**
 * B09 叫車前往醫院確認 (2004:12266 安心、2004:12269 森活、2004:12272 晴天) — /b/09/:hospital
 * ① 先打電話確認 → B07 ② 確認叫車 → B10;返回 → B08 該醫院;✕ → B02
 */
export default function B09RideConfirm() {
  const nav = useNavigate()
  const { setRideDraft } = useApp()
  const h = hospitalOf(useParams().hospital)
  const pet = usePetLabel()

  return (
    <Screen title="叫車前往醫院" close="/b/02" onBack={() => nav(`/b/08/${h.id}`)} footer={
      <>
        <Button variant="outline" className="b-btn-red-outline" onClick={() => { log('call_started', { target: h.id, from: 'B09' }); nav(`/b/07/${h.id}`) }}>先打電話確認</Button>
        <Button className="b-btn-red" onClick={() => {
          log('ride_to_hospital_confirmed', { hospital: h.id })
          setRideDraft({ purpose: '就醫', from: '目前位置', to: fullName(h) })
          nav(`/b/10/${h.id}`)
        }}>確認叫車</Button>
      </>
    }>
      <div className="b-body b09-body">
        <HospitalMap hospital={h} height={260} badge="黃線為建議路線" />
        <InfoTable rows={[
          ['起點', '目前位置'],
          ['終點', fullName(h)],
          ['距離', `約 ${h.distance}・約 ${h.minutes} 分鐘`],
          ['車種', '寵物友善專車・緊急就醫優先派車'],
          ['寵物', pet],
          ['提醒', '出發前請先電話確認可收治'],
        ]} />
      </div>
    </Screen>
  )
}
