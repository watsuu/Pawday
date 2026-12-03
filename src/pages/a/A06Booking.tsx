import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { ACalendar, AChip, ATag, ATextArea, PLACE_COPY } from './ui'
import { log } from '../../research/logger'

const SLOTS = ['10:00', '12:00', '14:00', '16:00']

export interface BookingDraft { placeId: string; date: string; time: string; people: number; pets: number; note: string }

/** A06 預約店家 (223:1883) */
export default function A06Booking() {
  const nav = useNavigate()
  const { id } = useParams()
  const { showToast } = useApp()
  const place = PLACES.find((p) => p.id === id) ?? PLACES.find((p) => p.id === 'wangwang')!
  const copy = PLACE_COPY[place.id]
  const [draft, setDraft] = useState<BookingDraft>({ placeId: place.id, date: '', time: '', people: 0, pets: 0, note: '' })
  const set = (patch: Partial<BookingDraft>) => setDraft((d) => ({ ...d, ...patch }))
  const num = (v: string) => Math.max(0, Math.min(20, Number(v.replace(/\D/g, '')) || 0))

  const confirm = () => {
    if (!draft.date || !draft.time) {
      log('booking_blocked', { missing: [!draft.date && 'date', !draft.time && 'slot'].filter(Boolean) })
      showToast('請選擇日期與時段'); return
    }
    log('booking_submitted', { date: draft.date, slot: draft.time, people: draft.people || 1, pets: draft.pets || 1, hasNote: !!draft.note.trim() })
    nav('/a/14', { state: { ...draft, people: draft.people || 1, pets: draft.pets || 1 } })
  }

  return (
    <Screen title="預約店家" footer={<Button variant="outline" icon="check" onClick={confirm}>確認預約</Button>}>
      <div className="stack" style={{ gap: 4 }}>
        <h2 className="text-title-lg" style={{ fontWeight: 700 }}>{place.name}</h2>
        <span className="text-body text-secondary">營業時間 {copy?.hours ?? place.hours}</span>
        <div className="a-tags">{(copy?.tags ?? place.facilities.slice(0, 4)).map((f) => <ATag key={f}>{f}</ATag>)}</div>
      </div>
      <section className="stack">
        <h3 className="a-h">選擇日期</h3>
        <ACalendar value={draft.date} onChange={(date) => set({ date })} />
      </section>
      <section className="stack">
        <h3 className="a-h">選擇時段</h3>
        <div className="row row--between">
          {SLOTS.map((s) => <AChip key={s} selected={draft.time === s} onClick={() => set({ time: s })}>{s}</AChip>)}
        </div>
      </section>
      <section className="stack">
        <h3 className="a-h">人數與寵物</h3>
        <div className="row" style={{ gap: 16 }}>
          <div className="grow"><TextField type="number" value={draft.people ? String(draft.people) : ''} placeholder="人數" onChange={(v) => set({ people: num(v) })} /></div>
          <div className="grow"><TextField type="number" value={draft.pets ? String(draft.pets) : ''} placeholder="寵物數量" onChange={(v) => set({ pets: num(v) })} /></div>
        </div>
      </section>
      <ATextArea value={draft.note} placeholder="特別備注：" label="特別備注" onChange={(note) => set({ note })} />
    </Screen>
  )
}
