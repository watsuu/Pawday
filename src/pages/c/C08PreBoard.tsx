import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, InfoRows, Notice, Section } from '../../components/Display'
import { CheckItem } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { DriverHead } from './DriverHead'

const ITEMS = ['核對車牌 ABC-1234', '外出籠已固定在後座', '寵物已繫好牽繩', '確認寵物已如廁']

/** C08 上車前檢查(新增)(52:1905) */
export default function C08PreBoard() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const [checked, setChecked] = useState<boolean[]>(ITEMS.map(() => false))
  const all = checked.every(Boolean)

  const board = () => {
    const ride = [...data.rides].reverse().find((r) => r.status === 'waiting')
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'riding' } : r)) }))
    nav('/c/09', { replace: true })
  }

  return (
    <Screen title="上車前檢查" footer={<Button disabled={!all} onClick={board}>{all ? '確認上車' : `還有 ${checked.filter((c) => !c).length} 項未確認`}</Button>}>
      <Notice>● 司機已抵達會合點・請核對車牌</Notice>
      <Card>
        <DriverHead />
        <InfoRows rows={[['車牌', 'ABC-1234'], ['車輛', '白色 Toyota Sienna'], ['會合點', '新生南路側門(會合點)・司機已等候 1 分鐘']]} />
      </Card>
      <Section title="上車前檢查">
        <div className="stack">
          {ITEMS.map((it, i) => <CheckItem key={it} label={it} checked={checked[i]} onChange={(v) => setChecked(checked.map((c, j) => (j === i ? v : c)))} />)}
        </div>
      </Section>
    </Screen>
  )
}
