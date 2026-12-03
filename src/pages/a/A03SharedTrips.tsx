import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, Chip } from '../../components/Buttons'
import { Card, Tag } from '../../components/Display'
import { SearchField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { SHARED_TRIPS } from '../../store/seed'

const FREQUENT = ['大安區', '中正區', '大同區']

/** A03 其他飼主分享的行程 (223:1815) */
export default function A03SharedTrips() {
  const nav = useNavigate()
  const { newTrip } = useApp()
  const [q, setQ] = useState('')
  const [picked, setPicked] = useState<string | null>(null)
  const list = SHARED_TRIPS.filter((t) => !q || t.title.includes(q) || t.stops.some((s) => s.includes(q)))

  const apply = () => {
    const t = SHARED_TRIPS.find((s) => s.id === picked)
    if (!t) return
    newTrip({ title: t.title, start: t.stops[0], end: t.stops[t.stops.length - 1], stops: t.stops.slice(1, -1) })
    nav('/a/08')
  }

  return (
    <Screen title="其他飼主分享的行程" tab="plan" footer={<Button disabled={!picked} onClick={apply}>套用此行程</Button>}>
      <div className="stack stack--12">
        <SearchField value={q} onChange={setQ} placeholder="搜尋行程/地區" />
        <div className="row">
          <span className="text-label text-secondary">常去:</span>
          {FREQUENT.map((f) => <Chip key={f} selected={q === f} onClick={() => setQ(q === f ? '' : f)}>{f}</Chip>)}
        </div>
      </div>
      <div className="stack stack--12">
        {list.map((t) => (
          <Card key={t.id} selected={picked === t.id} onClick={() => setPicked(t.id)}>
            <div className="row row--between">
              <span className="text-title-sm">{t.title}</span>
              <span className="row text-label text-secondary"><Icon name="heart" size={16} />{t.likes}</span>
            </div>
            <span className="text-body text-secondary">{t.stops.join(' → ')}</span>
            <div className="tags"><Tag>{t.author}</Tag><Tag>{t.duration}</Tag></div>
          </Card>
        ))}
        {list.length === 0 && <p className="text-body text-secondary center">找不到符合的行程</p>}
      </div>
      <button type="button" className="link-button text-label" onClick={() => nav('/a/04')}>或自己探索景點 ›</button>
    </Screen>
  )
}
