import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { hospitalOf } from './hospitals'
import { HospitalMap, InfoTable } from './parts'
import { log } from '../../research/logger'
import './b.css'

/**
 * B08 醫院資訊 (520:6436 安心;變體 2004:12234 森活、2004:12235 晴天) — /b/08/:hospital
 * 可捲動。① 撥打電話 → B07 ② 地圖可拖曳・縮放 ③ 導航前往這家醫院 → B09;✕ → B05
 */
export default function B08Hospital() {
  const nav = useNavigate()
  const h = hospitalOf(useParams().hospital)
  return (
    <Screen title="醫院資訊" tab="help" close="/b/05" backFallback="/b/05">
      <div className="b-body b08-body">
        <span className="b08-tag">示意資料・非真實醫療資訊</span>
        <h2 className="b08-name">{h.name}</h2>
        <p className="b08-address">{h.address}</p>
        <Button variant="outline" className="b-btn-red-outline b08-call" onClick={() => { log('call_started', { target: h.id, from: 'B08' }); nav(`/b/07/${h.id}`) }}>
          撥打 {h.phone}
        </Button>

        <img className="b08-photo" src={h.photo} alt="醫院照片（示意）" />
        <p className="b08-photo-note">照片僅供版面示意，與院名及資訊無關</p>

        <h3 className="b08-h">可看診的動物</h3>
        <ul className="b08-animals">
          {h.animals.map((a) => <li key={a} className="b-tag" aria-pressed="true">{a}</li>)}
        </ul>
        <p className="b08-special">特殊寵物：{h.special}</p>

        <InfoTable rows={[['營業時間', h.hours], ['急診資訊', h.emergencyInfo], ['停車', h.parking]]} />

        <h3 className="b08-h b08-h--route">交通路線</h3>
        <p className="b08-route-note">距離約 {h.distance}・開車約 {h.minutes} 分鐘（示意估算）</p>
        <HospitalMap hospital={h} height={200} badge="拖曳查看醫院位置" />

        <h3 className="b08-h b08-h--reviews">飼主評價 ★ {h.rating}</h3>
        <ul className="b08-reviews">
          {h.reviews.map((r) => <li key={r}>{r}</li>)}
        </ul>
        <Button className="b-btn-red b08-nav" onClick={() => { log('nav_to_hospital', { from: 'B08', hospital: h.id }); nav(`/b/09/${h.id}`) }}>
          導航前往這家醫院
        </Button>
      </div>
    </Screen>
  )
}
