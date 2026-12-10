import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Dialog } from '../../components/Overlay'
import { formatDate } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { fw } from './fare'
import { log } from '../../research/logger'

/** C12 查看訂單(新增)(484:3701) — ① 回到主頁 → A01 ② 取消預約 → 上一頁 ✕ → A01;由 C06「確認預約時段(不立即叫車)」進入 */
export default function C12Order() {
  const nav = useNavigate()
  const { id } = useParams()
  const { data, update, showToast } = useApp()
  const ride = data.rides.find((r) => r.id === id) ?? [...data.rides].reverse().find((r) => r.status === 'scheduled')
  const [confirm, setConfirm] = useState(false)
  if (!ride) {
    return <Screen title="我的訂單" close footer={<Button onClick={() => { log('order_home'); nav('/') }}>回到主頁</Button>}><p className="text-body text-secondary">沒有預約中的訂單</p></Screen>
  }
  const cancelled = ride.status === 'cancelled'

  const cancel = () => {
    log('reservation_cancelled')
    update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'cancelled' } : r)) }))
    showToast('已取消預約')
    setConfirm(false)
    nav(-1)
  }

  const rows: [string, string][] = [
    ['預約時間', ride.scheduledAt ? `${fw(formatDate(ride.scheduledAt.slice(0, 10)))}${ride.scheduledAt.slice(11)}` : '—'],
    ['起點', fw(ride.from)],
    ['終點', fw(ride.to)],
    ['車種', fw(ride.carType)],
    ['寵物', `${data.pet.name}・${ride.petSize}${data.pet.species === '貓' ? '貓' : '犬'}`],
    ['付款', ride.payment || '信用卡'],
    ...(ride.returnTime && ride.returnTime !== '不需要回程' ? [['回程', ride.returnTime] as [string, string]] : []),
    ['預估費用', `NT$ ${ride.price}`],
  ]

  return (
    <Screen title="我的訂單" close footer={
      <>
        {!cancelled && <Button variant="outline" onClick={() => setConfirm(true)}>取消預約</Button>}
        <Button onClick={() => { log('order_home'); nav('/') }}>回到主頁</Button>
      </>
    }>
      <div className="c-flow" style={{ paddingTop: 5 }}>
        <span className="c-badge">{cancelled ? '已取消' : '✓ 預約成功'}</span>
        <div className="c-order" style={{ marginTop: 12 }}>
          {rows.map(([k, v]) => <div key={k} className="c-row"><span>{k}</span><span>{v}</span></div>)}
        </div>
        {!cancelled && <p className="c-info" style={{ marginTop: 47 }}>司機會在預約時間前 10 分鐘通知你，可在「我的行程」隨時查看。</p>}
      </div>
      <Dialog open={confirm} onClose={() => setConfirm(false)} title="確定取消預約?">
        <p className="text-body text-secondary">預約時間 2 小時前取消不收費。</p>
        <Button variant="warning" onClick={cancel}>取消預約</Button>
        <Button variant="ghost" onClick={() => setConfirm(false)}>保留預約</Button>
      </Dialog>
    </Screen>
  )
}
