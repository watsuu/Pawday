import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Photo, Section, Tag } from '../../components/Display'
import { StarRating } from '../../components/Pickers'
import { useApp } from '../../store/AppData'

const WEEK = ['日', '一', '二', '三', '四', '五', '六']

/** A16 回憶紀錄卡片(新增)(520:6780) */
export default function A16MemoryCard() {
  const nav = useNavigate()
  const { id } = useParams()
  const { data } = useApp()
  const m = data.memories.find((x) => x.id === id) ?? data.memories[0]
  if (!m) return null
  const d = new Date(`${m.date}T00:00`)
  const others = data.memories.filter((x) => x.id !== m.id)

  return (
    <Screen title="回憶紀錄" footer={
      <div className="row" style={{ gap: 12 }}>
        <Button variant="outline" icon="share" onClick={() => nav('/a/10')}>分享行程</Button>
        <Button onClick={() => nav('/')}>回到主頁</Button>
      </div>
    }>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        {m.photos.length > 0
          ? <div className="carousel" style={{ margin: 0, padding: 0, gap: 0 }}>{m.photos.map((p, i) => <Photo key={i} src={p} height={220} width="100%" radius={0} />)}</div>
          : <Photo height={200} radius={0} label="回憶照片" />}
        <div className="stack" style={{ padding: 15 }}>
          <span className="text-label text-secondary">{m.date.replaceAll('-', '/')}({WEEK[d.getDay()]})・上午 07:30</span>
          <h2 className="text-title-lg">{m.tripTitle}</h2>
          <div className="row row--between">
            <span className="text-body">心情:{m.mood}</span>
            <span className="row"><StarRating value={m.rating} size={16} /><span className="text-label">{m.rating.toFixed(1)}</span></span>
          </div>
          <span className="text-body text-secondary">同行:{m.companion}</span>
          {m.text && <p className="text-body">{m.text}</p>}
          {m.tags.length > 0 && <div className="tags">{m.tags.map((t) => <Tag key={t} accent>{t}</Tag>)}</div>}
          <span className="text-label text-secondary">{m.summary}</span>
        </div>
      </Card>
      {others.length > 0 && (
        <Section title="其他回憶">
          <div className="carousel">
            {others.map((o) => (
              <Card key={o.id} style={{ width: 160 }} onClick={() => nav(`/a/16/${o.id}`)}>
                <Photo src={o.photos[0]} height={90} label="" />
                <span className="text-label text-secondary">{o.date.slice(5).replace('-', '/')}</span>
                <span className="text-label">{o.tripTitle}</span>
              </Card>
            ))}
          </div>
        </Section>
      )}
    </Screen>
  )
}
