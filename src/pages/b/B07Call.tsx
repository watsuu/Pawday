import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { log } from '../../research/logger'
import './b.css'
import { custom } from '../../images/slots'

/** B07 模擬通話(新增)(484:3621) — ① 掛斷 → 回上一頁 */
export default function B07Call() {
  const nav = useNavigate()
  const name = (useLocation().state as { name?: string } | null)?.name ?? '動物醫院（1.2 km）'
  const [sec, setSec] = useState(8)
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(false)
  const [keypad, setKeypad] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const mmss = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`

  return (
    <div className="device b07">
      <span className="b07-avatar" aria-hidden style={custom('B07-1') ? { background: `url(${custom('B07-1')}) center / cover no-repeat` } : undefined}>{!custom('B07-1') && '醫院'}</span>
      <h1 className="b07-name">{name}</h1>
      <p className="b07-status" aria-live="off">通話中 {mmss}</p>
      <div className="b07-controls">
        <button type="button" className="b07-ctl" aria-pressed={muted} onClick={() => { log('call_control', { control: 'mute', on: !muted }); setMuted(!muted) }}>靜音</button>
        <button type="button" className="b07-ctl" aria-pressed={speaker} onClick={() => { log('call_control', { control: 'speaker', on: !speaker }); setSpeaker(!speaker) }}>擴音</button>
        <button type="button" className="b07-ctl" aria-pressed={keypad} onClick={() => { log('call_control', { control: 'keypad', on: !keypad }); setKeypad(!keypad) }}>鍵盤</button>
      </div>
      <button type="button" className="b07-ctl b07-hangup" onClick={() => { log('call_ended', { seconds: sec }); nav(-1) }}>掛斷</button>
      <span className="home-indicator" />
    </div>
  )
}
