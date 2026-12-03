import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { DriverCard } from './parts'
import { log } from '../../research/logger'

const ITEMS = ['寵物已進籠／箱', '牽繩與項圈已繫好', '已準備尿布墊', '寵物情緒穩定']

/** C08 上車前檢查(新增)(52:1905) — ① 確認上車 → C09 上車後 */
export default function C08PreBoard() {
  const nav = useNavigate()
  const { data, update, showToast } = useApp()
  const [checked, setChecked] = useState<boolean[]>(ITEMS.map(() => false))
  const left = checked.filter((c) => !c).length

  const board = () => {
    if (left) { log('boarding_blocked', { checked: ITEMS.length - left, total: ITEMS.length }); showToast(`還有 ${left} 項上車前檢查未勾選`); return }
    log('boarding_confirmed', { checked: ITEMS.length - left, total: ITEMS.length })
    const ride = [...data.rides].reverse().find((r) => r.status === 'waiting')
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'riding' } : r)) }))
    nav('/c/09', { replace: true })
  }

  return (
    <Screen title="上車前檢查" close footer={<Button icon="check" onClick={board}>確認上車</Button>}>
      <div className="c-flow" style={{ marginTop: -3 }}>
        <DriverCard car status="● 司機已抵達會合點・請核對車牌" rows={[['會合點', '新生南路側門（會合點）・司機已等候 1 分鐘']]} />
        <h2 className="c-subtitle" style={{ marginTop: 18 }}>上車前檢查</h2>
        <div className="c-checks">
          {ITEMS.map((it, i) => (
            <button key={it} type="button" role="checkbox" aria-checked={checked[i]} className="c-check"
              onClick={() => { log('boarding_check_toggled', { item: it, on: !checked[i] }); setChecked(checked.map((c, j) => (j === i ? !c : c))) }}>
              <span className="c-check__box">{checked[i] && '✓'}</span>{it}
            </button>
          ))}
        </div>
        <div className="c-reminder" style={{ marginTop: 12 }}>安撫小提醒：輕聲說話、給熟悉的毯子</div>
      </div>
    </Screen>
  )
}
