import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { TripMap } from './ui'
import { TRIP_PLACES, placeOfTrip } from './places'

/** A23 路線人行步道資訊 (2004:14865)— 從 A08「人行步道」列進入 */
export default function A23Walkway() {
  const nav = useNavigate()
  const { activeTrip } = useApp()
  const current = placeOfTrip(activeTrip.end)
  const place = current.walkway ? current : TRIP_PLACES[0]
  const w = place.walkway!

  return (
    <Screen title="人行步道資訊" back onBack={() => nav('/a/08')} close="/a/08" footer={
      <Button onClick={() => nav('/a/08')}>回到行程規劃</Button>
    }>
      <TripMap place={place} variant="route" height={260} badge="綠色虛線＝人行步道" />
      <section className="stack" style={{ gap: 8 }}>
        <h2 className="a-h15">逐段狀況（步行約 {place.km} 公里・約 {w.minutes} 分鐘）</h2>
        {w.segments.map((s) => (
          <div key={s.road} className="a-segment">
            <div className="row row--between">
              <b>{s.road}</b>
              <span className="a-walk-tag">有人行步道</span>
            </div>
            <span className="a-segment__meta">約 {s.meters} 公尺・圖資顯示約 {s.percent}% 路段旁有步道</span>
            <span className="a-segment__note">{s.note}</span>
          </div>
        ))}
        <p className="a-remind a-remind--plain">步道寬度、施工與路面溫度未包含在圖資中，出發前請以現場為準。（圖資：OpenStreetMap）</p>
      </section>
    </Screen>
  )
}
