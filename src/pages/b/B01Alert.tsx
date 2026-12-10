import { useNavigate } from 'react-router-dom'
import { AlertPanel } from './AlertPanel'
import './b.css'

/**
 * B01 行程中異常通知 (192:1303) — v3 為覆蓋在導航畫面上的視窗:半透明黑底 + 卡片,無上標與 tab。
 * ① 我需要協助 → B02 ② 查看替代路線 → A18 ③ 知道了，繼續導航 / ✕ → 關閉視窗(回 A12 導航)
 */
export default function B01Alert() {
  const nav = useNavigate()
  return (
    <div className="device b01-page" role="dialog" aria-modal="true" aria-label="行程中異常通知">
      <AlertPanel onContinue={() => nav('/a/12')} />
      <span className="home-indicator home-indicator--floating" />
    </div>
  )
}
