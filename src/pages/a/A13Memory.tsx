import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, ChipMulti, ChipSelect } from '../../components/Buttons'
import { Section } from '../../components/Display'
import { TextArea } from '../../components/Fields'
import { PhotoUploader, StarRating, TODAY } from '../../components/Pickers'
import { uid, useApp } from '../../store/AppData'

const MOODS = ['開心', '放鬆', '有點累'] as const
const FEEDBACK = ['景點友善', '路線順暢', '寵物開心'] as const

/** A13 出遊回憶紀錄 (223:2103) */
export default function A13Memory() {
  const nav = useNavigate()
  const { activeTrip: trip, update, updateTrip, data, showToast } = useApp()
  const [photos, setPhotos] = useState<string[]>([])
  const [mood, setMood] = useState<(typeof MOODS)[number] | ''>('開心')
  const [rating, setRating] = useState(4)
  const [tags, setTags] = useState<(typeof FEEDBACK)[number][]>([])
  const [text, setText] = useState('')

  const save = () => {
    const id = uid()
    update((d) => ({
      ...d,
      memories: [{
        id, tripTitle: trip.title, date: trip.date || TODAY, mood, rating, tags, text, photos, companion: data.pet.name,
        summary: `路程 3.2 km・停留 1 小時 20 分・${trip.stops.length} 個停留點`,
      }, ...d.memories],
    }))
    updateTrip(trip.id, { status: 'done' })
    showToast('已儲存回憶')
    nav(`/a/16/${id}`)
  }

  return (
    <Screen title="出遊回憶紀錄" footer={
      <div className="row" style={{ gap: 12 }}>
        <Button variant="outline" icon="share" onClick={() => nav('/a/10')}>分享行程</Button>
        <Button onClick={save}>儲存回憶</Button>
      </div>
    }>
      <div className="stack" style={{ gap: 2 }}>
        <span className="text-label text-secondary">{(trip.date || TODAY).replaceAll('-', '/')}</span>
        <h2 className="text-title-xl">{trip.title}</h2>
      </div>
      <Section title="上傳照片"><PhotoUploader photos={photos} onChange={setPhotos} /></Section>
      <Section title="今天的心情"><ChipSelect options={MOODS} value={mood} onChange={setMood} columns={3} /></Section>
      <Section title="評價此次行程體驗">
        <StarRating value={rating} onChange={setRating} />
        <ChipMulti options={FEEDBACK} values={tags} onChange={setTags} />
      </Section>
      <TextArea label="留言" value={text} placeholder={`記錄今天和${data.pet.name}的點點滴滴…`} onChange={setText} />
    </Screen>
  )
}
