import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { DriverCard } from './parts'
import { log } from '../../research/logger'

/** C10 下車 (52:1999) — ① 星等可點選 ② 完成並送出評論 → A13 出遊回憶紀錄 ③ ✕ → A01 主頁 */
export default function C10DropOff() {
  const nav = useNavigate()
  const { data, update, showToast } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'riding')
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')

  const finish = () => {
    log('rating_submitted', { stars: rating, feedbackLength: feedback.length })
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'done', rating, feedback } : r)) }))
    showToast(rating ? '感謝你的評分!' : '已完成本次乘車')
    nav('/a/13', { replace: true })
  }

  return (
    <Screen title="下車" close="/" footer={
      <div className="c-flow c-gap-8">
        <Button icon="check" onClick={finish}>完成並送出評論</Button>
        <p className="c-hint">送出後，點右上角 ✕ 即可回到首頁</p>
      </div>
    }>
      <div className="c-flow" style={{ paddingTop: 13 }}>
        <DriverCard rows={[
          ['車輛', 'Toyota Sienna・白色・可放中型外出籠'],
          ['車牌', 'ABC-1234'],
          ['本次行程', `${ride?.from.split('(')[0] ?? '家'} → ${ride?.to.split('(')[0] ?? '大安森林公園'}・4.2 km・18 分鐘`],
        ]} />
        <h2 className="c-rate-label" style={{ marginTop: 24 }}>為這次乘車評分</h2>
        <div className="c-stars" role="radiogroup" aria-label={`評分 ${rating} 顆星`} style={{ marginTop: 4 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={i <= rating} aria-label={`${i} 顆星`} onClick={() => { log('rating_set', { stars: i }); setRating(i) }}>★</button>
          ))}
        </div>
        <div className="c-strong-ph" style={{ marginTop: 16 }}>
          <TextField value={feedback} placeholder="填寫回饋" onChange={setFeedback} />
        </div>
      </div>
    </Screen>
  )
}
