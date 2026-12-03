import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { SwitchRow } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { AChip, AMap, ATextArea, spreadStops, type APin } from './ui'
import { log } from '../../research/logger'

const CHANNELS = ['LINE', 'IG', 'FB', '複製連結'] as const
const START = { x: 48, y: 108 }
const END = { x: 258, y: 28 }

/** A10 分享行程 (223:2006) */
export default function A10Share() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, showToast } = useApp()
  const [note, setNote] = useState(trip.shareNote ?? '')
  const [to, setTo] = useState<string[]>([])
  const [pub, setPub] = useState(true)
  const toggle = (c: string) => {
    log('share_channel_selected', { channel: c, on: !to.includes(c) })
    setTo((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))
  }

  const pins: APin[] = [
    { ...START, text: '起', tone: 'dark' },
    ...spreadStops(trip.stops.length, START, END).map((p, i) => ({ ...p, text: String(i + 1), tone: 'primary' as const })),
    { ...END, text: '終', tone: 'dark' },
  ]

  const done = () => {
    log('trip_shared', { channel: to, public: pub, noteLength: note.length })
    updateTrip(trip.id, { shareNote: note })
    showToast(to.length ? `已分享至 ${to.join('、')}` : '已完成分享')
    nav('/')
  }

  return (
    <Screen title="分享行程" footer={<Button variant="outline" icon="share" onClick={done}>完成分享</Button>}>
      <div className="a-summary" style={{ gap: 8 }}>
        <AMap height={150} radius={10} hint="" pinSize={24} route pins={pins} />
        <span className="a-h" style={{ fontWeight: 700 }}>{trip.title}</span>
        <span className="text-body text-secondary">{trip.stops.length} 個停靠點・2 小時・2.3 公里</span>
      </div>
      <section className="stack">
        <h2 className="a-h">分享至</h2>
        <div className="row" style={{ gap: 12 }}>
          {CHANNELS.map((c) => <AChip key={c} selected={to.includes(c)} onClick={() => toggle(c)}>{c}</AChip>)}
        </div>
      </section>
      <SwitchRow label="公開到「其他飼主分享的行程」" checked={pub} onChange={(on) => { log('share_public_toggled', { on }); setPub(on) }} />
      <ATextArea value={note} placeholder="造訪心得：" label="造訪心得" onChange={setNote} />
    </Screen>
  )
}
