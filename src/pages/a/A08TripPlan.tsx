import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { Select } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { MapView, type Pin } from '../../components/MapView'
import { formatDate, TODAY } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import type { Transport } from '../../store/types'

const STARTS = ['家', '目前位置'] as const
const ENDS = ['大安森林公園', '華山 1914 草原', '大稻埕河濱公園', ...PLACES.filter((p) => !['daan', 'huashan', 'riverside', 'hospital'].includes(p.id)).map((p) => p.name)]
const TRANSPORTS: Transport[] = ['寵物計程車', '自行開車', '大眾運輸', '步行']
const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(`${TODAY}T00:00`)
  d.setDate(d.getDate() + i + 1)
  return d.toISOString().slice(0, 10)
})
const TIMES = ['07:30', '08:30', '09:30', '10:30', '13:00', '15:00', '16:30']

const coord = (name: string, fallback: { x: number; y: number }) => {
  const p = PLACES.find((pl) => pl.name === name)
  return p ? { x: p.x, y: p.y } : fallback
}

/** A08 行程規劃 (223:1940;停靠點 1–6 個變體 653:6488…6756) */
export default function A08TripPlan() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, setRideDraft, showToast } = useApp()
  const set = (patch: Parameters<typeof updateTrip>[1]) => updateTrip(trip.id, patch)
  const minutes = 17 + 8 * Math.max(1, trip.stops.length)

  const pins: Pin[] = [
    { ...coord(trip.start, { x: 40, y: 78 }), text: '起', kind: 'me', label: trip.start },
    ...trip.stops.map((s, i) => ({ ...coord(s, { x: 30 + i * 9, y: 60 - i * 6 }), text: String(i + 1) })),
    { ...coord(trip.end, { x: 52, y: 30 }), text: '終', kind: 'dest' as const, label: trip.end },
  ]

  const onTransport = (t: Transport) => {
    set({ transport: t })
    if (t === '寵物計程車') {
      setRideDraft({ from: trip.start === '家' ? '家(大安區和平東路二段)' : '目前位置', to: trip.stops[0] ?? trip.end, purpose: '出遊' })
      nav('/c/01')
    }
  }

  const save = () => {
    set({ status: trip.date ? 'upcoming' : 'draft', title: trip.title === '新的行程' ? `${trip.end}散步` : trip.title })
    showToast('已儲存行程')
    nav('/a/15')
  }

  return (
    <Screen title="行程規劃" footer={
      <>
        <Button onClick={() => nav('/a/11')}>下一步:行前準備</Button>
        <Button variant="outline" onClick={save}>儲存行程</Button>
      </>
    }>
      <MapView pins={pins} route height={220} />
      <span className="text-label">路線約 {minutes} 分鐘・{trip.stops.length} 個中途停靠點</span>

      <Section>
        <Select label={<span className="row"><span className="tag tag--new">起</span>起點</span>} value={trip.start as (typeof STARTS)[number]} options={STARTS}
          renderOption={(o) => (o === '家' ? '家(大安區和平東路)' : o)} onChange={(start) => set({ start })} />
        <div className="stack">
          {trip.stops.map((s, i) => (
            <Card key={s} style={{ flexDirection: 'row', alignItems: 'center', padding: '10px 12px' }}>
              <span className="map__pin-dot" style={{ background: 'var(--white)', color: 'var(--text-primary)', borderColor: 'var(--text-primary)' }}>{i + 1}</span>
              <span className="text-body grow">{s}</span>
              <button className="icon-button" style={{ width: 32, height: 32 }} aria-label={`移除 ${s}`}
                onClick={() => set({ stops: trip.stops.filter((x) => x !== s) })}><Icon name="close" size={18} /></button>
            </Card>
          ))}
        </div>
        <Select label={<span className="row"><span className="tag tag--new">終</span>終點</span>} value={trip.end} options={ENDS} onChange={(end) => set({ end })} />
        <div className="row">
          <Button size="sm" variant="outline" icon="plus" disabled={trip.stops.length >= 6} onClick={() => nav('/a/09')}>新增停靠點</Button>
          <Button size="sm" variant="outline" icon="share" onClick={() => nav('/a/10')}>分享行程</Button>
        </div>
      </Section>

      <Select label="交通方式" icon="car" value={trip.transport} options={TRANSPORTS} placeholder="選擇交通方式" onChange={onTransport} />
      <div className="row" style={{ gap: 12, alignItems: 'flex-start' }}>
        <div className="grow"><Select label="出發日期" value={trip.date} options={DATES} placeholder="選擇日期" renderOption={formatDate} onChange={(date) => set({ date })} /></div>
        <div style={{ width: 130 }}><Select label="時間" value={trip.departTime} options={TIMES} placeholder="時間" onChange={(departTime) => set({ departTime })} /></div>
      </div>
    </Screen>
  )
}
