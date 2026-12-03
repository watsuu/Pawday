import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'

const FORECAST = [
  { t: '現在', w: '☁️', temp: '23°', rain: '40%' },
  { t: '10:00', w: '🌦️', temp: '22°', rain: '80%' },
  { t: '11:00', w: '🌧️', temp: '21°', rain: '90%' },
  { t: '12:00', w: '⛅', temp: '23°', rain: '30%' },
]

/** B06 後續行程選擇(新增)(52:1482) */
export default function B06NextPlan() {
  const nav = useNavigate()
  const { activeTrip, setRideDraft } = useApp()
  return (
    <Screen title="後續行程選擇" tab="help" footer={
      <>
        <Button onClick={() => nav('/a/12')}>繼續原行程</Button>
        <Button variant="outline" onClick={() => nav('/a/04')}>改去室內景點</Button>
        <Button variant="outline" icon="car" onClick={() => { setRideDraft({ purpose: '回家', to: '家(大安區和平東路二段)', from: '目前位置' }); nav('/c/03') }}>叫車返家</Button>
      </>
    }>
      <Card>
        <div className="row"><Icon name="weather" size={28} className="text-accent" /><span className="text-title-md">接下來 1 小時有陣雨</span></div>
        <p className="text-body text-secondary">建議先到室內休息,雨停後再繼續;或直接叫車返家。</p>
        <div className="row row--between" style={{ marginTop: 4 }}>
          {FORECAST.map((f) => (
            <div key={f.t} className="stack center" style={{ gap: 0 }}>
              <span className="text-label text-secondary">{f.t}</span>
              <span aria-hidden>{f.w}</span>
              <span className="text-label">{f.temp}</span>
              <span className="text-label text-accent">{f.rain}</span>
            </div>
          ))}
        </div>
      </Card>
      <Section title="目前行程">
        <Card muted>
          <span className="text-title-sm">{activeTrip.title}</span>
          <span className="text-body text-secondary">{[activeTrip.start, ...activeTrip.stops, activeTrip.end].join(' → ')}</span>
        </Card>
      </Section>
    </Screen>
  )
}
