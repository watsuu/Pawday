import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { fullName, hospitalOf } from './hospitals'
import { HospitalMap, InfoTable } from './parts'
import { log } from '../../research/logger'
import './b.css'

/**
 * B10 前往醫院中 (2004:12267 安心、2004:12270 森活、2004:12273 晴天) — /b/10/:hospital
 * 自行前往導航中,地圖可拖曳・縮放。① 撥打醫院電話 → B07 ② 已抵達醫院 → B11;返回 → B09;✕ → B02
 */
export default function B10ToHospital() {
  const nav = useNavigate()
  const h = hospitalOf(useParams().hospital)
  const { pet } = useApp().data
  useEffect(() => { log('hospital_nav_started', { hospital: h.id }) }, [h.id])

  return (
    <Screen title="前往醫院中" close="/b/02" backFallback={`/b/09/${h.id}`} footer={
      <>
        <Button variant="outline" className="b-btn-red-outline" onClick={() => { log('call_started', { target: h.id, from: 'B10' }); nav(`/b/07/${h.id}`) }}>撥打醫院電話</Button>
        <Button onClick={() => { log('hospital_arrived', { hospital: h.id }); nav(`/b/11/${h.id}`) }}>已抵達醫院</Button>
      </>
    }>
      <div className="b-body b09-body">
        <HospitalMap hospital={h} height={420} badge={`預計 ${h.minutes} 分鐘抵達`} />
        <InfoTable rows={[
          ['目的地', fullName(h)],
          ['交通', '導航中・自行前往'],
          ['建議', `讓${pet.name || '寵物'}平躺或待在外出籠，保持通風`],
        ]} />
      </div>
    </Screen>
  )
}
