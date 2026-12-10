import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Notice } from '../../components/Display'
import { useApp } from '../../store/AppData'
import { CHECK_ITEMS, placeOfTrip } from './places'
import { log } from '../../research/logger'

/** A11 行前注意 (223:2033 v3;物品清單 2004:21756 兩欄可打勾 + 新增物品 2004:21976) */
export default function A11Prep() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, data } = useApp()
  const list = trip.checklist.length ? trip.checklist : CHECK_ITEMS.map((label) => ({ label, done: false }))
  const [adding, setAdding] = useState(false)
  const [newItem, setNewItem] = useState('')
  const setList = (checklist: typeof list) => updateTrip(trip.id, { checklist })
  const name = data.pet.name || '毛孩'
  const place = placeOfTrip(trip.end)
  const reminders = [
    `出門前先讓${name}上廁所`, '中午地面溫度高，避開柏油路面', place.prepRule,
    '每 30 分鐘補充一次水分', '留意草叢中的蜱蟲', '叫車時告知司機有寵物同行',
  ]
  const add = () => {
    const v = newItem.trim()
    if (v) { log('checklist_item_added', { length: v.length }); setList([...list, { label: v, done: false }]) }
    setNewItem('')
    setAdding(false)
  }

  return (
    <Screen title="行前注意" back onBack={() => nav('/a/08')} close="/a/08" footer={
      <Button icon="navigation" onClick={() => { log('prep_done', { checked: list.filter((x) => x.done).length, total: list.length }); nav('/a/12') }}>準備好了，開始導航</Button>
    }>
      <section className="stack" style={{ gap: 6 }}>
        <div className="row row--between">
          <h2 className="a-h">需帶物品清單</h2>
          <span className="a-hint">點一下可打勾</span>
        </div>
        <div className="a-checkgrid">
          {list.map((item, i) => (
            <button key={item.label + i} type="button" role="checkbox" aria-checked={item.done} className="a-check"
              onClick={() => { log('checklist_toggled', { item: item.label, on: !item.done }); setList(list.map((x, j) => (j === i ? { ...x, done: !x.done } : x))) }}>
              <span className="a-check__box">{item.done ? '✓' : ''}</span>{item.label}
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
