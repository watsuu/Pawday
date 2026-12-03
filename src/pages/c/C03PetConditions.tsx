import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, Chip } from '../../components/Buttons'
import { emptyRide, useApp } from '../../store/AppData'
import type { PetSize } from '../../store/types'
import { ToggleRow } from './parts'
import { log } from '../../research/logger'

const SIZES: PetSize[] = ['小型', '中型', '大型']
const RULES = ['不拒載', '大型犬可', '免裝籠', '寵物坐墊'] as const
const COUNTS = [1, 2, 3, 4]

/** C03 寵物乘車條件(新增)(52:1617) — ① 立即呼叫 → C04 ② 預約出遊接送時間 → C05 */
export default function C03PetConditions() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft ?? { ...emptyRide(), petSize: data.pet.size }
  const [cushion, setCushion] = useState(false)
  const [urgent, setUrgent] = useState(r.purpose === '突發狀況')
  const [rules, setRules] = useState<string[]>([])
  const toggleRule = (x: string) => {
    log('ride_rule_toggled', { rule: x, on: !rules.includes(x) })
    setRules(rules.includes(x) ? rules.filter((v) => v !== x) : [...rules, x])
  }

  return (
    <Screen title="寵物乘車條件" close footer={
      <>
        <Button onClick={() => { log('ride_mode', { mode: 'now' }); setRideDraft({ scheduledAt: undefined }); nav('/c/04') }}>立即呼叫寵物友善專車</Button>
        <Button variant="outline" icon="calendar" onClick={() => { log('ride_mode', { mode: 'reserve' }); setRideDraft({ scheduledAt: r.scheduledAt ?? '2026-11-29 13:00' }); nav('/c/05') }}>預約出遊接送時間</Button>
      </>
    }>
      <div className="c-flow" style={{ paddingTop: 15 }}>
        <h2 className="c-subtitle">寵物條件快速設定</h2>
        <div className="c-size-row" style={{ marginTop: 12 }}>
          <div className="c-size" role="radiogroup" aria-label="體型">
            {SIZES.map((s) => <Chip key={s} selected={r.petSize === s} onClick={() => { log('ride_pet_size', { size: s }); setRideDraft({ petSize: s }) }}>{s}</Chip>)}
          </div>
          <select className="c-count" aria-label="寵物數量" value={r.petCount} onChange={(e) => { log('ride_pet_count', { count: Number(e.target.value) }); setRideDraft({ petCount: Number(e.target.value) }) }}>
            {COUNTS.map((n) => <option key={n} value={n}>{n}隻</option>)}
          </select>
        </div>
        <div className="c-flow c-gap-12" style={{ marginTop: 29 }}>
          <ToggleRow label="免裝籠選項" checked={!r.hasCarrier} onChange={(v) => { log('ride_option_toggled', { option: '免裝籠選項', on: v }); setRideDraft({ hasCarrier: !v }) }} />
          <ToggleRow label="需要寵物坐墊/防護" checked={cushion} onChange={(v) => { log('ride_option_toggled', { option: '需要寵物坐墊/防護', on: v }); setCushion(v) }} />
          <ToggleRow label="緊急就醫優先派車" checked={urgent} onChange={(v) => { log('ride_option_toggled', { option: '緊急就醫優先派車', on: v }); setUrgent(v) }} />
        </div>
        <h2 className="c-subtitle" style={{ marginTop: 41 }}>乘車規範</h2>
        <div className="c-rules" style={{ marginTop: 10 }}>
          {RULES.map((x) => (
            <button key={x} type="button" className="c-rule" aria-pressed={rules.includes(x)} onClick={() => toggleRule(x)}>{x}</button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
