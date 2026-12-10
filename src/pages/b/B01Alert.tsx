import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { AlertPanel } from './AlertPanel'
import './b.css'

/** B01 行程中異常通知 (192:1303) — ① 我需要協助 → B02 ② 查看替代路線 → A08 ③ 沒事，繼續導航 → A12 */
export default function B01Alert() {
  const nav = useNavigate()
  return (
    <Screen title="行程中異常通知" close tab="plan">
      <div className="b-body">
        <AlertPanel onContinue={() => nav('/a/12')} />
      </div>
    </Screen>
  )
}
