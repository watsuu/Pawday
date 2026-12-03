import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, ChipMulti } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { TextArea, TextField } from '../../components/Fields'
import { MapView } from '../../components/MapView'
import { useApp } from '../../store/AppData'

const CHANNELS = ['LINE', 'Instagram', 'Facebook', 'Pawday 社群'] as const
type Channel = (typeof CHANNELS)[number]

/** A10 分享行程 (223:2006) */
export default function A10Share() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, showToast } = useApp()
  const [title, setTitle] = useState(trip.title)
  const [note, setNote] = useState(trip.shareNote ?? '')
  const [to, setTo] = useState<Channel[]>(['Pawday 社群'])

  return (
    <Screen title="分享行程" footer={
      <Button disabled={!to.length} onClick={() => { updateTrip(trip.id, { title, shareNote: note }); showToast(`已分享至 ${to.join('、')}`); nav(-1) }}>完成分享</Button>
    }>
      <Card style={{ padding: 0, overflow: 'hidden' }}>
        <MapView height={150} route hint="" pins={[
          { x: 30, y: 75, text: '起', kind: 'me' },
          ...trip.stops.slice(0, 2).map((_, i) => ({ x: 42 + i * 8, y: 58 - i * 10, text: String(i + 1) })),
          { x: 62, y: 28, text: '終', kind: 'dest' as const },
        ]} />
        <div className="stack" style={{ padding: '0 15px 15px' }}>
          <span className="text-title-sm">{title || '行程標題'}</span>
          <span className="text-body text-secondary">{[trip.start, ...trip.stops, trip.end].join(' → ')}</span>
        </div>
      </Card>
      <TextField label="行程標題" value={title} onChange={setTitle} />
      <Section title="分享至"><ChipMulti options={CHANNELS} values={to} onChange={setTo} /></Section>
      <TextArea label="造訪心得" value={note} placeholder="分享這趟行程的亮點、注意事項…" onChange={setNote} />
    </Screen>
  )
}
