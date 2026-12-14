import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TODAY } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { ACalendar, AChip, ATag, ATextArea } from './ui'
import { BOOKING, SHOP_COPY, placeOfTrip } from './places'
import { log } from '../../research/logger'

export interface BookingDraft { placeId: string; date: string; time: string; people: number; pets: number; note: string }

/** A06 預約店家 (223:1883 v3)— 人數/寵物數超過本店上限時不可預約,也不自動改數字 */
export default function A06Booking() {
  const nav = useNavigate()
  const { id } = useParams()
  const { activeTrip, data } = useApp()
  const place = PLACES.find((p) => p.id === id) ?? PLACES.find((p) => p.id === 'wangwang')!
  const copy = SHOP_COPY[place.id]
  // 預設日期 = 這次行程(或下一個即將出發的行程)的日期
  const tripDate = activeTrip.date || data.trips.find((t) => t.status === 'upcoming')?.date || ''
  // A14「返回修改」回到這頁時保留剛才填的內容(存在這筆歷史紀錄的 state)
  const loc = useLocation()
  const kept = (loc.state as { draft?: BookingDraft } | null)?.draft
  const [draft, setDraft] = useState<BookingDraft>(kept ?? {
    placeId: place.id, date: tripDate >= TODAY ? tripDate : TODAY, time: '12:00', people: 2, pets: 1, note: '',
  })
  const set = (patch: Partial<BookingDraft>) => setDraft((d) => ({ ...d, ...patch }))
  const overPeople = draft.people > BOOKING.maxPeople
  const overPets = draft.pets > BOOKING.maxPets
  const invalid = overPeople || overPets
  const limits = [overPeople && `人數 ${BOOKING.maxPeople} 人`, overPets && `寵物 ${BOOKING.maxPets} 隻`].filter(Boolean).join('、')

  const confirm = () => {
    if (!draft.date || !draft.time || invalid) {
      log('booking_blocked', { missing: [!draft.date && 'date', !draft.time && 'slot'].filter(Boolean), overPeople, overPets })
      return
    }
    log('booking_submitted', { date: draft.date, slot: draft.time, people: draft.people, pets: draft.pets, hasNote: !!draft.note.trim(), noteLength: draft.note.length })
    nav(loc.pathname, { replace: true, state: { draft } })
    nav('/a/14', { state: draft })
  }

  return (
    <Screen title="預約店家" back backFallback={`/a/05/${placeOfTrip(activeTrip.end).id}`} close={`/a/05/${placeOfTrip(activeTrip.end).id}`}>
      <div className="stack" style={{ gap: 4 }}>
        <h2 className="a-h18">{place.name}</h2>
        <span className="text-body text-secondary">營業時間 {copy?.hours ?? place.hours}</span>
        <div className="a-tags">{(copy?.tags ?? place.facilities.slice(0, 4)).map((f) => <ATag key={f}>{f}</ATag>)}</div>
      </div>
      <section className="stack">
        <h3 className="a-h">選擇日期</h3>
        <ACalendar value={draft.date} onChange={(date) => { log('booking_date_selected', { date }); set({ date }) }} />
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <div className="row row--between">
          <h3 className="a-h">選擇時段</h3>
          <span className="a-note">{draft.time ? `已選：${draft.time}` : '尚未選擇'}</span>
        </div>
        <div className="a-slots">
          {BOOKING.slots.map((s) => (
            <button key={s} type="button" className="a-slot" aria-pressed={draft.time === s} onClick={() => { log('booking_slot_selected', { slot: s }); set({ time: s }) }}>{s}</button>
          ))}
        </div>
      </section>
      <ATextArea value={draft.note} placeholder="特別備注：" label="特別備注" onChange={(note) => set({ note })} />
      <section className="stack" style={{ gap: 10 }}>
        <div className="row row--between">
          <h3 className="a-h">人數與寵物</h3>
          <span className={`a-count ${invalid ? 'a-count--bad' : ''}`}>{draft.people} 人・寵物 {draft.pets} 隻</span>
        </div>
        <span className="a-sub">人數（本店上限 {BOOKING.maxPeople} 人）</span>
        <div className="a-chips" style={{ gap: 8 }}>
          {BOOKING.people.map((n) => <AChip key={n} selected={draft.people === n} onClick={() => set({ people: n })}>{n} 人</AChip>)}
        </div>
        <span className="a-sub">寵物數量（本店上限 {BOOKING.maxPets} 隻）</span>
        <div className="a-chips" style={{ gap: 8 }}>
          {BOOKING.pets.map((n) => <AChip key={n} selected={draft.pets === n} onClick={() => set({ pets: n })}>{n} 隻</AChip>)}
        </div>
        {invalid ? (
          <div className="a-limit" role="alert">
            <b>⚠ 超過本店上限（{limits}）</b>
            <span>請減少數量或分批預約；系統不會自動更改你的數字。</span>
          </div>
        ) : (
          <span className="a-ok">人數與寵物數量在本店可接受範圍內</span>
        )}
      </section>
      {invalid
        ? <button type="button" className="a-btn-disabled" aria-disabled onClick={confirm}>超過上限，無法預約</button>
        : <Button icon="check" onClick={confirm}>確認預約</Button>}
    </Screen>
  )
}
