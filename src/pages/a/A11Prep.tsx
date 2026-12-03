import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { TextField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { CheckItem } from '../../components/Pickers'
import { useApp } from '../../store/AppData'

const DEFAULT_ITEMS = ['牽繩與項圈', '飲用水與折疊水碗', '拾便袋', '擦腳毛巾', '訓練零食', '寵物健康手冊']

/** A11 行前注意 (223:2033) */
export default function A11Prep() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, data } = useApp()
  const list = trip.checklist.length ? trip.checklist : DEFAULT_ITEMS.map((label) => ({ label, done: false }))
  const [newItem, setNewItem] = useState('')
  const setList = (checklist: typeof list) => updateTrip(trip.id, { checklist })
  const name = data.pet.name || '毛孩'
  const reminders = [
    `出門前先讓${name}上廁所`,
    '中午地面溫度高,避開柏油路面',
    '公園內全程牽繩',
    '每 30 分鐘補充一次水分',
    '留意草叢中的蜱蟲',
    '叫車時告知司機有寵物同行',
  ]
  const add = () => {
    if (!newItem.trim()) return
    setList([...list, { label: newItem.trim(), done: false }])
    setNewItem('')
  }
  const done = list.filter((i) => i.done).length

  return (
    <Screen title="行前注意" footer={<Button icon="navigation" onClick={() => nav('/a/12')}>準備好了,開始導航</Button>}>
      <Section title="需帶物品清單" action={<span className="text-label text-secondary">{done} / {list.length}</span>}>
        <div className="stack">
          {list.map((item, i) => (
            <CheckItem key={item.label + i} label={item.label} checked={item.done}
              onChange={(v) => setList(list.map((x, j) => (j === i ? { ...x, done: v } : x)))} />
          ))}
        </div>
        <div className="row" style={{ alignItems: 'flex-end' }}>
          <div className="grow"><TextField value={newItem} onChange={setNewItem} placeholder="新增物品" /></div>
          <Button size="sm" variant="outline" icon="plus" onClick={add} style={{ height: 48 }}>新增</Button>
        </div>
      </Section>
      <Section title="提醒/注意事項">
        <Card muted>
          <ul className="stack">
            {reminders.map((r) => <li key={r} className="row text-body"><Icon name="alert" size={16} className="text-accent" />{r}</li>)}
          </ul>
        </Card>
      </Section>
    </Screen>
  )
}
