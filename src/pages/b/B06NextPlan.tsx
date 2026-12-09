import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { img } from '../../images/slots'

const cloud = img('WX-1')
import { log } from '../../research/logger'
import './b.css'

const FORECAST = [
  { temp: '20℃', time: '上午10時' },
  { temp: '20℃', time: '上午11時' },
  { temp: '21℃', time: '下午12時' },
  { temp: '20℃', time: '下午1時' },
]

const Cloud = () => <img src={cloud} width={17.5} height={14.5} alt="多雲" />

/** B06 後續行程選擇(新增)(52:1482) — ① 繼續導航 → A12 ② 返程路線 → A08 ③ 新行程推薦 → A03 */
export default function B06NextPlan() {
  const nav = useNavigate()
  return (
    <Screen title="後續行程選擇" tab="help">
      <div className="b-body">
        <section className="b06-card" aria-label="天氣與後續行程">
          <div className="b06-now">
            <h2 className="b-subtitle">現在天氣</h2>
            <p className="b06-now__temp"><span className="text-title-xl">19℃</span><Cloud /></p>
          </div>
          <ul className="b06-forecast" aria-label="逐時預報">
            {FORECAST.map((f) => (
              <li key={f.time} className="b06-forecast__item">
                <span className="b-card-text">{f.temp}</span>
                <Cloud />
                <span className="b-card-text">{f.time}</span>
              </li>
            ))}
          </ul>
          <div className="b06-actions">
            <Button icon="navigation" onClick={() => { log('next_plan_option', { option: '繼續導航' }); nav('/a/12') }}>繼續導航</Button>
            <Button variant="outline" icon="home" onClick={() => { log('next_plan_option', { option: '返程路線' }); nav('/a/08') }}>返程路線</Button>
            <Button variant="outline" icon="route" onClick={() => { log('next_plan_option', { option: '新行程推薦' }); nav('/a/03') }}>新行程推薦</Button>
          </div>
        </section>
      </div>
    </Screen>
  )
}
