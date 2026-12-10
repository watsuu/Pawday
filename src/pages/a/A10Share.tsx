import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { SwitchRow } from '../../components/Fields'
import { useApp } from '../../store/AppData'
import { AChip, ATextArea, TripMap } from './ui'
import { placeOfTrip } from './places'
import { log } from '../../research/logger'

const CHANNELS = ['LINE', 'IG', 'FB', '複製連結'] as const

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

  const place = placeOfTrip(trip.end)
  const n = trip.stops.length

  const done = () => {
    log('trip_shared', { channel: to, public: pub, noteLength: note.length })
    updateTrip(trip.id, { shareNote: note })
    showToast(to.length ? `已分享至 ${to.join('、')}` : '已完成分享')
    nav('/a/01')
  }

  return (
    <Screen title="分享行程" back onBack={() => nav('/a/08')} close="/a/08" footer={<Button variant="outline" icon="share" onClick={done}>完成分享</Button>}>
      <div className="a-summary">
        <TripMap place={place} variant="route" height={150} stops={n} badge={`分享路線 ${place.km} 公里`} style={{ borderRadius: 10 }} />
        <span className="a-summary__title">{trip.title.replace('(草稿)', '')}</span>
        <span className="text-body">{n ? `${n} 個停靠點` : '直達'}・{place.duration}・{place.km} 公里</span>
      </div>
      <section className="stack">
        <h2 className="a-h" style={{ fontWeight: 700 }}>分享至</h2>
        <div className="row" style={{ gap: 12 }}>
          {CHANNELS.map((c) => <AChip key={c} selected={to.includes(c)} onClick={() => toggle(c)}>{c}</AChip>)}
        </div>
      </section>
      <SwitchRow label="公開到「其他飼主分享的行程」" checked={pub} onChange={(on) => { log('share_public_toggled', { on }); setPub(on) }} />
      <ATextArea value={note} placeholder="造訪心得：" label="造訪心得" onChange={setNote} />
    </Screen>
  )
}
