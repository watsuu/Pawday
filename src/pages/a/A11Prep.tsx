import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Notice } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'

const DEFAULT_ITEMS = ['牽繩與項圈', '飲用水與折疊水碗', '拾便袋', '擦腳毛巾', '訓練零食', '寵物健康手冊']

/** A11 行前注意 (223:2033) */
export default function A11Prep() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, data } = useApp()
  const list = trip.checklist.length ? trip.checklist : DEFAULT_ITEMS.map((label) => ({ label, done: false }))
  const [adding, setAdding] = useState(false)
  const [newItem, setNewItem] = useState('')
  const setList = (checklist: typeof list) => updateTrip(trip.id, { checklist })
  const name = data.pet.name || '毛孩'
  const reminders = [`出門前先讓${name}上廁所`, '中午地面溫度高，避開柏油路面', '公園內全程牽繩', '每 30 分鐘補充一次水分']
  const add = () => {
    if (newItem.trim()) log('checklist_item_added', {})
    if (newItem.trim()) setList([...list, { label: newItem.trim(), done: false }])
    setNewItem('')
    setAdding(false)
  }

  return (
    <Screen title="行前注意" footer={<Button icon="navigation" onClick={() => { log('prep_done', { checked: list.filter((x) => x.done).length, total: list.length }); nav('/a/12') }}>準備好了，開始導航</Button>}>
      <section className="stack">
        <h2 className="a-h">需帶物品清單</h2>
        <div className="a-checklist" style={{ height: 'auto', maxHeight: 219 }}>
          {list.map((item, i) => (
            <button key={item.label + i} type="button" role="checkbox" aria-checked={item.done} className="a-check"
              onClick={() => { log('checklist_toggled', { item: item.label, on: !item.done }); setList(list.map((x, j) => (j === i ? { ...x, done: !x.done } : x))) }}>
              <span className="a-check__box">{item.done ? '✓' : ''}</span>{item.label}
            </button>
          ))}
        </div>
        {adding ? (
            <span className="a-add">
              <Icon name="plus" size={20} />
              <input autoFocus value={newItem} placeholder="新增物品" aria-label="新增物品" className="text-body"
                onChange={(e) => setNewItem(e.target.value)} onBlur={add} onKeyDown={(e) => { if (e.key === 'Enter') add() }} />
            </span>
          ) : (
            <button type="button" className="a-add text-body" onClick={() => setAdding(true)}><Icon name="plus" size={20} />新增物品</button>
          )}
      </section>
      <section className="stack">
        <h2 className="a-h">提醒／注意事項</h2>
        <ul className="a-bullets text-body">{reminders.map((r) => <li key={r}>• {r}</li>)}</ul>
      </section>
      <div className="a-notice-dark"><Notice icon="bell">{name}準備好出門了，祝你們有美好的一天！</Notice></div>
    </Screen>
  )
}
