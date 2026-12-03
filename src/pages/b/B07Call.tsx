import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Icon, type IconName } from '../../components/Icon'

/** B07 模擬通話(新增)(484:3621) — ① 掛斷 → 回上一頁 */
export default function B07Call() {
  const nav = useNavigate()
  const name = (useLocation().state as { name?: string } | null)?.name ?? '醫院'
  const [sec, setSec] = useState(8)
  const [muted, setMuted] = useState(false)
  const [speaker, setSpeaker] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setSec((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])
  const mmss = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`

  const ctl = (icon: IconName, label: string, on: boolean, toggle: () => void) => (
    <button type="button" onClick={toggle} aria-pressed={on} className="stack center" style={{ border: 0, background: 'none', color: 'var(--white)', alignItems: 'center' }}>
      <span style={{ width: 64, height: 64, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? 'var(--white)' : 'rgb(255 255 255 / 0.15)', color: on ? 'var(--text-primary)' : 'var(--white)' }}>
        <Icon name={icon} size={28} />
      </span>
      <span className="text-label">{label}</span>
    </button>
  )

  return (
    <div className="device" style={{ background: 'var(--text-primary)', color: 'var(--white)', justifyContent: 'space-between', padding: 'calc(var(--size-status-bar) + 52px) 32px 64px' }}>
      <div className="stack center" style={{ alignItems: 'center' }}>
        <span style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--primary)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="hospital" size={44} />
        </span>
        <span className="text-label" style={{ opacity: 0.7 }}>醫院</span>
        <h1 className="text-title-xl">{name === '醫院' ? '動物醫院(1.2 km)' : name}</h1>
        <span className="text-body" style={{ opacity: 0.7 }} aria-live="polite">通話中 {mmss}</span>
      </div>
      <div className="stack" style={{ gap: 40, alignItems: 'center' }}>
        <div className="row" style={{ gap: 32 }}>
          {ctl(muted ? 'mic-off' : 'mic', '靜音', muted, () => setMuted(!muted))}
          {ctl('speaker', '擴音', speaker, () => setSpeaker(!speaker))}
          {ctl('keypad', '鍵盤', false, () => {})}
        </div>
        <button type="button" onClick={() => nav(-1)} className="stack center" style={{ border: 0, background: 'none', color: 'var(--white)', alignItems: 'center' }}>
          <span style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--accent-red)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="phone-off" size={32} />
          </span>
          <span className="text-label">掛斷</span>
        </button>
      </div>
    </div>
  )
}
