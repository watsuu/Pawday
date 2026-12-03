import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Photo, Section } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'

const POPULAR = [
  { quote: '「草地超大,麻糬玩瘋了!」', place: '月興里農場', id: 'farm' },
  { quote: '「河堤散步好舒服,傍晚最美」', place: '大稻埕碼頭', id: 'dadaocheng' },
  { quote: '「店員會主動準備水碗」', place: '汪汪森林寵物餐廳', id: 'wangwang' },
]

const HOURS = [
  { t: '現在', temp: 22, icon: '☀️' },
  { t: '10:00', temp: 24, icon: '☀️' },
  { t: '12:00', temp: 26, icon: '⛅' },
  { t: '14:00', temp: 27, icon: '⛅' },
  { t: '16:00', temp: 24, icon: '🌦️' },
]

/** A01 主頁總覽 (450:4623) */
export default function A01Home() {
  const nav = useNavigate()
  const { data } = useApp()
  const upcoming = data.trips.find((t) => t.status === 'upcoming')
  return (
    <Screen
      title="Pawday"
      back={false}
      tab="plan"
      headerRight={<button className="icon-button" aria-label="我的行程" onClick={() => nav('/a/15')}><Icon name="calendar" /></button>}
      footer={
        <>
          <Button icon="route" onClick={() => nav('/a/03')}>開始規劃行程</Button>
          <Button variant="outline" icon="map" onClick={() => nav('/a/04')}>探索附近景點</Button>
        </>
      }
    >
      <p className="text-title-xl">{data.pet.name || '毛孩'}今天想去散步 🐾</p>

      <Section title="最近大家都去哪裡">
        <div className="carousel">
          {POPULAR.map((p) => (
            <Card key={p.id} style={{ width: 260, padding: 0, overflow: 'hidden' }} onClick={() => nav(`/a/05/${p.id}`)}>
              <Photo height={150} radius={0} label="熱門景點照片" />
              <div className="stack" style={{ padding: '0 15px 15px', gap: 4 }}>
                <span className="text-title-sm">{p.quote}</span>
                <span className="text-body text-secondary">{p.place}・左右滑看更多 ›</span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="天氣資訊">
        <Card>
          <div className="row row--between">
            <div className="row"><Icon name="weather" size={32} className="text-accent" /><span className="text-title-lg">22°C</span></div>
            <span className="text-body text-secondary">台北市大安區・降雨 20%</span>
          </div>
          <p className="text-body">早上適合出門散步,16:00 後可能有短暫陣雨,記得帶毛巾。</p>
          <div className="row row--between" style={{ marginTop: 4 }}>
            {HOURS.map((h) => (
              <div key={h.t} className="stack center" style={{ gap: 2 }}>
                <span className="text-label text-secondary">{h.t}</span>
                <span aria-hidden>{h.icon}</span>
                <span className="text-label">{h.temp}°</span>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {upcoming && (
        <Section title="即將出發">
          <Card onClick={() => nav('/a/15')}>
            <span className="text-title-sm">{upcoming.title}</span>
            <span className="text-body text-secondary">
              {upcoming.date.slice(5).replace('-', '/')} {upcoming.departTime} 出發・{upcoming.stops.length} 個停靠點・終點 {PLACES.find((p) => p.name === upcoming.end)?.name ?? upcoming.end}
            </span>
          </Card>
        </Section>
      )}
    </Screen>
  )
}
