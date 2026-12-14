import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Notice } from '../../components/Display'
import { useApp } from '../../store/AppData'
import { CHECK_ITEMS } from './places'
import { ROUTES, isTravelMode, prepReminders, routeByName, tripStops, type TravelMode } from '../../data/routes'
import './a.css'
import './plan.css'
import { log } from '../../research/logger'

/**
 * A11 準備物品清單(規格 §B6;Figma ⑯ 兩欄可打勾 + 新增物品)
 * 勾選狀態存在行程;提醒依路線 × 交通方式(routes.ts prepReminders)。
 */
export default function A11Prep() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, data } = useApp()
  const list = trip.checklist.length ? trip.checklist : CHECK_ITEMS.map((label, i) => ({ label, done: i < 2 }))
  const [adding, setAdding] = useState(false)
  const [newItem, setNewItem] = useState('')
  const setList = (checklist: typeof list) => updateTrip(trip.id, { checklist })
  const name = data.pet.name || '毛孩'
  const route = routeByName(trip.end) ?? ROUTES.daan
  const mode: TravelMode = isTravelMode(trip.transport) ? trip.transport : '步行'
  const stops = tripStops(route, mode, trip.stops)
  const reminders = prepReminders(route.id, mode, name)

  const add = () => {
    const v = newItem.trim()
    if (v) { log('checklist_item_added', { length: v.length, total: list.length + 1 }); setList([...list, { label: v, done: true }]) }
    setNewItem('')
    setAdding(false)
  }
  const toggle = (i: number) => {
    const on = !list[i].done
    log('checklist_toggled', { index: i, on, preset: CHECK_ITEMS.includes(list[i].label) })
    setList(list.map((x, j) => (j === i ? { ...x, done: on } : x)))
  }

  return (
    <Screen title="準備物品清單" back backFallback="/a/08" close="/a/08" footer={
      <Button icon="navigation" onClick={() => { log('prep_done', { checked: list.filter((x) => x.done).length, total: list.length }); nav('/a/12') }}>準備好了，開始導航</Button>
    }>
      <div className="ap-trip-sum" aria-label="行程摘要">
        <b>{route.name}・{mode}</b>
        {stops.length ? (
          <>
            <span>停靠點（{stops.length} 個）</span>
            <ol>{stops.map((s) => <li key={s.id}>{s.name}</li>)}</ol>
          </>
        ) : <span>停靠點：未加入</span>}
      </div>
      <section className="stack" style={{ gap: 6 }}>
        <div className="row row--between">
          <h2 className="a-h">需帶物品清單</h2>
          <span className="a-hint">點一下可打勾</span>
        </div>
        <div className="a-checkgrid">
          {list.map((item, i) => (
            <button key={item.label + i} type="button" role="checkbox" aria-checked={item.done} className="a-check" onClick={() => toggle(i)}>
              <span className="a-check__box" aria-hidden />{item.label}
            </button>
          ))}
        </div>
        {adding ? (
          <input autoFocus value={newItem} placeholder="輸入物品名稱" aria-label="新增物品" className="a-add-item a-add-item--input"
            maxLength={20} onChange={(e) => setNewItem(e.target.value)} onBlur={add} onKeyDown={(e) => { if (e.key === 'Enter') add() }} />
        ) : (
          <button type="button" className="a-add-item" onClick={() => setAdding(true)}>＋ 新增物品</button>
        )}
      </section>
      <section className="stack" style={{ gap: 8 }}>
        <h2 className="a-h">提醒／注意事項</h2>
        <ul className="a-bullets a-bullets--box text-body">{reminders.map((r) => <li key={r}>• {r}</li>)}</ul>
      </section>
      <div className="a-notice-dark"><Notice icon="bell">{name}準備好出門了，祝你們有美好的一天！</Notice></div>
    </Screen>
  )
}
