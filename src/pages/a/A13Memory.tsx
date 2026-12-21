import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { TODAY } from '../../components/Pickers'
import { uid, useApp } from '../../store/AppData'
import { AAddChip, AChip, AStars, ATextArea, fmtDate, useFilePicker } from './ui'
import { MEMORY_TAGS, placeOfTrip, speciesShort } from './places'
import { log } from '../../research/logger'

const MAX_PHOTOS = 3

/** A13 出遊回憶紀錄(① 223:2103 大安;⑥ 華山 2004:15516、古亭 2004:16165;回憶標籤 2004:17702) */
export default function A13Memory() {
  const nav = useNavigate()
  const { activeTrip: trip, update, updateTrip, data } = useApp()
  const [photos, setPhotos] = useState<string[]>([])
  const [rating, setRating] = useState(0)
  const [tags, setTags] = useState<string[]>([])
  const [custom, setCustom] = useState<string[]>([])
  const [text, setText] = useState('')
  const picker = useFilePicker((urls) => {
    log('memory_photo_added', { count: urls.length })
    setPhotos((p) => [...p, ...urls].slice(0, MAX_PHOTOS))
  }, true)
  const toggle = (t: string) => {
    const on = !tags.includes(t)
    log('memory_tag_toggled', { custom: custom.includes(t), on })
    setTags((s) => (on ? [...s, t] : s.filter((x) => x !== t)))
  }
  const place = placeOfTrip(trip.end)
  // ⑥:標題依目的地(大安森林公園 / 華山1914 / 古亭河濱公園)+「晨間散步」
  const title = `${place.name}晨間散步`
  const date = trip.date || TODAY

  const save = () => {
    const id = uid()
    log('memory_saved', { photos: photos.length, stars: rating, chips: tags.length, customChips: tags.filter((t) => custom.includes(t)).length, textLength: text.length, place: place.id })
    update((d) => ({
      ...d,
      memories: [{
        id, tripTitle: title, date, mood: '開心', rating, tags, text: text.trim(), photos, companion: data.pet.name,
        summary: `路程 ${place.km} km・停留 1 小時 20 分${trip.stops.length ? `・${trip.stops.length} 個停留點` : ''}`,
      }, ...d.memories],
    }))
    updateTrip(trip.id, { status: 'done' })
    nav(`/a/16/${id}`)
  }

  return (
    <Screen title="出遊回憶紀錄" back backFallback="/a/01" close="/a/01" footer={
      <Button icon="photo" onClick={save}>儲存回憶，生成回憶卡</Button>
    }>
      <div className="row row--between" style={{ alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 0 }}>
          <span className="text-body text-secondary">{fmtDate(date)}</span>
          <h2 className="a-h18">{title}</h2>
        </div>
        <button type="button" className="a-pet-chip" onClick={() => nav('/a/02')}>
          {data.pet.name || '毛孩'}・{speciesShort(data.pet.species, data.pet.breed)}
        </button>
      </div>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h">上傳照片</h3>
        <div className="a-photos">
          <button type="button" className="a-photo-slot a-photo-slot--add" onClick={picker.open} disabled={photos.length >= MAX_PHOTOS} aria-label="新增照片">
            <Icon name="plus" size={20} /><span>新增</span>
          </button>
          {photos.map((p, i) => (
            <span key={i} className="a-photo-slot" style={{ backgroundImage: `url(${p})` }} role="img" aria-label={`照片 ${i + 1}`}>
              <span role="button" tabIndex={0} className="a-photo-remove" aria-label={`移除照片 ${i + 1}`}
                onClick={() => { log('memory_photo_removed', { index: i }); setPhotos((s) => s.filter((_, j) => j !== i)) }}>
                <Icon name="close" size={14} />
              </span>
            </span>
          ))}
        </div>
        {picker.input}
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h">今天的心情</h3>
        <ATextArea value={text} placeholder="留言：" label="留言" onChange={setText} />
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h">評價此次行程體驗</h3>
        <AStars value={rating} onChange={(v) => { log('memory_rating_set', { stars: v }); setRating(v) }} />
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <h3 className="a-h14">這次的回憶標籤</h3>
        <div className="a-chips" style={{ gap: 10 }}>
          {[...MEMORY_TAGS, ...custom].map((t) => <AChip key={t} selected={tags.includes(t)} onClick={() => toggle(t)}>{t}</AChip>)}
          <AAddChip onAdd={(t) => {
            log('memory_tag_custom_added', { length: t.length })
            if (!MEMORY_TAGS.includes(t) && !custom.includes(t)) setCustom((c) => [...c, t])
            setTags((s) => (s.includes(t) ? s : [...s, t]))
          }} />
        </div>
      </section>
    </Screen>
  )
}
