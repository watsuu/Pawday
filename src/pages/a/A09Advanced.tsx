import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import type { Transport } from '../../store/types'
import { ADropdown, AMap, spreadStops, type APin } from './ui'
import { log } from '../../research/logger'

const TRANSPORTS: Transport[] = ['寵物計程車', '自行開車', '大眾運輸', '步行']
/** 建議停靠點 484:3281(Figma 文案,display-only) */
const SUGGESTED = [
  { name: '富陽自然生態公園', km: '0.8 km', fac: '飲水台・遮蔭休息區' },
  { name: '汪汪森林寵物餐廳', km: '1.2 km', fac: '寵物餐・水碗・冷氣' },
  { name: '毛孩友善便利商店', km: '1.6 km', fac: '飲水・拾便袋補給' },
  { name: '寵物用品補給站', km: '2.1 km', fac: '零食・牽繩・急救包' },
  { name: '大安森林公園狗活動區', km: '2.5 km', fac: '草地・飲水台・寵物廁所' },
]
const START = { x: 46, y: 316 }
const END = { x: 296, y: 56 }

/** A09 進階選擇 — 建議停靠點(多選,最多 6 個)(223:1969 / 653:7212) */
export default function A09Advanced() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip } = useApp()
  const names = SUGGESTED.map((s) => s.name)
  const [sel, setSel] = useState<string[]>(trip.stops.filter((s) => names.includes(s)))
  const kept = trip.stops.filter((s) => !names.includes(s))
  const room = 6 - kept.length
  const toggle = (n: string) => {
    const on = !sel.includes(n)
    if (!on || sel.length < room) log('stop_toggled', { stop: n, on })
    setSel((s) => (s.includes(n) ? s.filter((x) => x !== n) : s.length >= room ? s : [...s, n]))
  }
  const stops = [...kept, ...sel]

  const pins: APin[] = [
    { ...START, text: '起', tone: 'dark' },
    ...spreadStops(stops.length, START, END).map((p, i) => ({ ...p, x: p.x + 2, y: p.y + 2, text: String(i + 1), tone: 'primary' as const })),
    { ...END, text: '終', tone: 'dark' },
  ]

  return (
    <Screen title="進階選擇" footer={
      <Button onClick={() => { log('stops_confirmed', { stops: stops.length, names: stops.filter((s) => names.includes(s)) }); updateTrip(trip.id, { stops }); nav('/a/08') }}>{sel.length ? `加入 ${sel.length} 個停靠點` : '確定'}</Button>
    }>
      <ADropdown style={{ width: 171 }} value={trip.transport || '寵物計程車'} options={TRANSPORTS} onChange={(transport) => updateTrip(trip.id, { transport })} />
      <AMap height={373} layer={560} route pins={pins} pinSize={28} hint="拖曳地圖查看路線與停靠點" hintStyle="pill" />
      <section className="stack" style={{ gap: 8 }}>
        <h2 style={{ font: '500 14px/normal var(--font-family)' }}>建議停靠點（點選加入並查看設備）</h2>
        <div className="a-hscroll" style={{ gap: 10 }}>
          {SUGGESTED.map((s, i) => {
            const on = sel.includes(s.name)
            return (
              <button key={s.name} type="button" className="a-stop" aria-pressed={on} onClick={() => toggle(s.name)}>
                <span className="a-stop__head"><span className="a-stop__no">{i + 1}</span>{on ? '已加入' : '＋ 加入'}</span>
                <span className="a-stop__name">{s.name}</span>
                <span className="a-stop__km">{s.km}</span>
                {on && <span className="a-stop__fac">設備：{s.fac}</span>}
              </button>
            )
          })}
        </div>
      </section>
    </Screen>
  )
}
