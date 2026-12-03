import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import daanImg from '../../assets/a/place-daan.jpg'
import { ATag, starText, weekdayOf } from './ui'

/** A16 回憶紀錄卡片(新增)(520:6780) */
export default function A16MemoryCard() {
  const nav = useNavigate()
  const { id } = useParams()
  const { data } = useApp()
  const m = data.memories.find((x) => x.id === id) ?? data.memories[0]
  const others = data.memories.filter((x) => x.id !== m?.id).slice(0, 2)

  return (
    <Screen title="回憶紀錄" footerRow footer={
      <>
        <Button variant="outline" icon="share" onClick={() => nav('/a/10')}>分享回憶</Button>
        <Button icon="photo" onClick={() => nav('/a/13')}>編輯回憶</Button>
      </>
    }>
      {!m ? <p className="text-body text-secondary center">還沒有回憶紀錄</p> : (
        <div className="a-card a-memory">
          <div className="a-memory__photo" role="img" aria-label="回憶照片" style={{ backgroundImage: `url(${m.photos[0] ?? daanImg})` }} />
          <div className="a-memory__body">
            <span className="text-body text-secondary">{m.date.replaceAll('-', '/')}（{weekdayOf(m.date)}）・上午 07:30</span>
            <h2 className="text-title-lg" style={{ fontWeight: 700 }}>{m.tripTitle}</h2>
            <div className="a-tags">
              <ATag accent>心情：{m.mood}</ATag>
              <ATag accent>{starText(m.rating)} {m.rating.toFixed(1)}</ATag>
              <ATag>同行：{m.companion}</ATag>
            </div>
            {m.text && <p className="text-body">{m.text}</p>}
            {m.tags.length > 0 && <div className="a-tags">{m.tags.map((t) => <ATag key={t}>{t}</ATag>)}</div>}
            <span className="text-body text-secondary">{m.summary}</span>
          </div>
        </div>
      )}
      {others.length > 0 && (
        <section className="stack">
          <h2 className="a-h" style={{ fontWeight: 700 }}>其他回憶</h2>
          <div className="row" style={{ gap: 12 }}>
            {others.map((o) => (
              <button key={o.id} type="button" className="a-mini" onClick={() => nav(`/a/16/${o.id}`)}>
                <span className="a-mini__thumb" style={o.photos[0] ? { backgroundImage: `url(${o.photos[0]})` } : undefined} />
                <span className="stack" style={{ gap: 0, minWidth: 0 }}>
                  <span className="text-caption text-secondary">{Number(o.date.slice(5, 7))}/{Number(o.date.slice(8))}</span>
                  <span className="text-body" style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{o.tripTitle}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </Screen>
  )
}
