import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { TODAY } from '../../components/Pickers'
import { uid, useApp } from '../../store/AppData'
import { AChip, AStars, ATextArea, fmtDate, useFilePicker } from './ui'
import { log } from '../../research/logger'

const FEEDBACK = ['景點友善', '路線順暢', '寵物開心']

/** A13 出遊回憶紀錄 (223:2103) */
export default function A13Memory() {
  const nav = useNavigate()
  const { activeTrip: trip, update, updateTrip, data, showToast } = useApp()
  const [photos, setPhotos] = useState<string[]>([])
  const [rating, setRating] = useState(0)
  const [tags, setTags] = useState<string[]>([])
  const [text, setText] = useState('')
  const picker = useFilePicker((urls) => setPhotos((p) => [...p, ...urls].slice(0, 3)), true)
  const toggle = (t: string) => setTags((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]))

  const save = () => {
    log('memory_saved', { photos: photos.length, stars: rating, chips: tags.length, textLength: text.length })
    update((d) => ({
      ...d,
      memories: [{
        id: uid(), tripTitle: trip.title, date: trip.date || TODAY, mood: '開心', rating, tags, text, photos, companion: data.pet.name,
        summary: `路程 3.2 km・停留 1 小時 20 分・${trip.stops.length} 個停留點`,
      }, ...d.memories],
    }))
    updateTrip(trip.id, { status: 'done' })
    showToast('已儲存回憶')
    nav('/')
  }

  return (
    <Screen title="出遊回憶紀錄" footerRow footer={
      <>
        <Button variant="outline" icon="share" onClick={() => nav('/a/10')}>分享行程</Button>
        <Button icon="photo" onClick={save}>儲存回憶</Button>
      </>
    }>
      <div className="stack" style={{ gap: 2 }}>
        <span className="text-body text-secondary">{fmtDate(trip.date || TODAY)}</span>
        <h2 className="text-title-lg" style={{ fontWeight: 700 }}>{trip.title}</h2>
      </div>
      <section className="stack">
        <h3 className="a-h">上傳照片</h3>
        <div className="a-photos">
          <button type="button" className="a-photo-slot a-photo-slot--add" onClick={picker.open} disabled={photos.length >= 3} aria-label="新增照片">
            <Icon name="plus" size={20} />
          </button>
          {[0, 1, 2].map((i) => (
            <span key={i} className="a-photo-slot" style={photos[i] ? { backgroundImage: `url(${photos[i]})` } : undefined}>
              {!photos[i] && `照片 ${i + 1}`}
            </span>
          ))}
        </div>
        {picker.input}
      </section>
      <section className="stack">
        <h3 className="a-h">今天的心情</h3>
        <ATextArea value={text} placeholder="留言：" label="留言" onChange={setText} />
      </section>
      <section className="stack">
        <h3 className="a-h">評價此次行程體驗</h3>
        <AStars value={rating} onChange={setRating} />
        <div className="row" style={{ gap: 12 }}>
          {FEEDBACK.map((t) => <AChip key={t} selected={tags.includes(t)} onClick={() => toggle(t)}>{t}</AChip>)}
        </div>
      </section>
    </Screen>
  )
}
