import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { hospitalOf } from './hospitals'
import { log } from '../../research/logger'
import './b.css'

/** 通話按鈕(元件 2004:23567):關 / 開 兩態 */
const CONTROLS = [
  { key: 'mute', off: '靜音', on: '已靜音' },
  { key: 'speaker', off: '擴音', on: '擴音中' },
  { key: 'keypad', off: '鍵盤', on: '收鍵盤' },
] as const
type ControlKey = (typeof CONTROLS)[number]['key']

/**
 * B07 模擬通話 (484:3621 安心;變體 2004:12236 森活、2004:12251 晴天) — /b/07/:hospital
 * /b/07/liming = A05 麗明動物醫院急診專線。
 * ① 靜音 / 擴音 / 鍵盤 切換 ② 掛斷 → 回上一頁
 */
export default function B07Call() {
  const nav = useNavigate()
  const param = useParams().hospital
  const h = hospitalOf(param)
  // A05 麗明動物醫院「撥打急診專線」(Figma ⑱ 4129:13008)
  const callee = param === 'liming' ? { id: 'liming', title: '麗明動物醫院（急診專線 02-8687-3377）' } : { id: h.id, title: `${h.name}（示意・${h.phone}）` }
  const [sec, setSec] = useState(8)
  const [on, setOn] = useState<Record<ControlKey, boolean>>({ mute: false, speaker: false, keypad: false })
  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const mmss = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`

  return (
    <div className="device b07">
      <span className="b07-avatar" aria-hidden>醫院</span>
      <h1 className="b07-name">{callee.title}</h1>
      <p className="b07-status" aria-live="off">通話中 {mmss}</p>
      <div className="b07-controls">
        {CONTROLS.map((c) => (
          <button key={c.key} type="button" className="b07-ctl" aria-pressed={on[c.key]}
            onClick={() => { log('call_control', { control: c.key, on: !on[c.key] }); setOn({ ...on, [c.key]: !on[c.key] }) }}>
            {on[c.key] ? c.on : c.off}
          </button>
        ))}
      </div>
      <button type="button" className="b07-ctl b07-hangup" onClick={() => { log('call_ended', { seconds: sec, hospital: callee.id }); nav(-1) }}>掛斷</button>
      <span className="home-indicator" />
    </div>
  )
}
