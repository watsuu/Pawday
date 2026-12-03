import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, ChipSelect } from '../../components/Buttons'
import { Section, Tag } from '../../components/Display'
import { Stepper, TextArea } from '../../components/Fields'
import { Calendar } from '../../components/Pickers'
import { PLACES } from '../../store/seed'

const SLOTS = ['11:00', '12:00', '13:00', '18:00'] as const

export interface BookingDraft { placeId: string; date: string; time: string; people: number; pets: number; note: string }

/** A06 預約店家 (223:1883) */
export default function A06Booking() {
  const nav = useNavigate()
  const { id } = useParams()
  const place = PLACES.find((p) => p.id === id) ?? PLACES.find((p) => p.id === 'wangwang')!
  const [draft, setDraft] = useState<BookingDraft>({ placeId: place.id, date: '2026-11-29', time: '12:00', people: 2, pets: 1, note: '' })
  const set = (patch: Partial<BookingDraft>) => setDraft((d) => ({ ...d, ...patch }))

  return (
    <Screen title="預約店家" footer={<Button disabled={!draft.date || !draft.time} onClick={() => nav('/a/14', { state: draft })}>確認預約</Button>}>
      <div className="stack">
        <h2 className="text-title-xl">{place.name}</h2>
        <span className="text-body text-secondary">營業時間 {place.hours}</span>
        <div className="tags">{place.facilities.slice(0, 4).map((f) => <Tag key={f}>{f}</Tag>)}</div>
      </div>
      <Section title="選擇日期"><Calendar value={draft.date} onChange={(date) => set({ date })} /></Section>
      <Section title="選擇時段"><ChipSelect options={SLOTS} value={draft.time as (typeof SLOTS)[number]} onChange={(time) => set({ time })} columns={4} /></Section>
      <Section title="人數與寵物">
        <Stepper label="人數" value={draft.people} min={1} unit=" 人" onChange={(people) => set({ people })} />
        <Stepper label="寵物數量" value={draft.pets} min={0} max={5} unit=" 隻" onChange={(pets) => set({ pets })} />
      </Section>
      <TextArea label="特別備註" value={draft.note} placeholder="例如:麻糬怕吵,想坐戶外角落" onChange={(note) => set({ note })} />
    </Screen>
  )
}
