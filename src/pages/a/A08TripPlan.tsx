import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import type { Transport } from '../../store/types'
import { AChip, ADropdown, AMap, routeMinutes, spreadStops, type APin } from './ui'
import { log } from '../../research/logger'

const STARTS = ['家', '目前位置'] as const
const ENDS = ['大安森林公園', '華山 1914 草原', '大稻埕河濱公園'] as const
const TRANSPORTS: Transport[] = ['寵物計程車', '自行開車', '大眾運輸', '步行']
const START = { x: 77, y: 157 }
const END = { x: 247, y: 57 }

/** A08 行程規劃 (223:1940;停靠點 1–6 個變體 653:6488…6756) */
export default function A08TripPlan() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, setRideDraft, showToast } = useApp()
  const set = (patch: Parameters<typeof updateTrip>[1]) => updateTrip(trip.id, patch)

  const pins: APin[] = [
    { ...START, text: '起', tone: 'dark', label: trip.start },
    ...spreadStops(trip.stops.length, START, END).map((p, i) => ({ ...p, text: String(i + 1), tone: 'primary' as const })),
    { ...END, text: '終', tone: 'dark', label: trip.end },
  ]

  const onTransport = (t: Transport) => {
    log('transport_selected', { transport: t })
    set({ transport: t })
    if (t === '寵物計程車') {
      setRideDraft({ from: trip.start === '家' ? '家(大安區和平東路二段)' : '目前位置', to: trip.stops[0] ?? trip.end, purpose: '出遊' })
      nav('/c/01')
    }
  }

  const save = () => {
    log('trip_saved', { stops: trip.stops.length, transport: trip.transport || '寵物計程車', start: trip.start, end: trip.end })
    set({ status: trip.date ? 'upcoming' : 'draft', title: trip.title === '新的行程' ? `${trip.end}散步` : trip.title })
    showToast('已儲存行程')
    nav('/a/15')
  }

  return (
    <Screen title="行程規劃" footer={
      <div className="row" style={{ gap: 12 }}>
        <Button variant="outline" onClick={save}>儲存行程</Button>
        <Button onClick={() => { log('trip_depart_clicked', { stops: trip.stops.length }); nav('/a/11') }}>出發</Button>
      </div>
    }>
      <ADropdown value={trip.transport || '寵物計程車'} options={TRANSPORTS} onChange={onTransport} />
      <div className="stack" style={{ gap: 12 }}>
        <ADropdown variant="outline" value={trip.start as (typeof STARTS)[number]} options={STARTS}
          display={(o) => (o === '家' ? '起點：家（大安區和平東路）' : `起點：${o}`)} onChange={(start) => { log('trip_start_set', { start }); set({ start }) }} />
        <ADropdown variant="outline" value={trip.end as (typeof ENDS)[number]} options={ENDS}
          display={(o) => `終點：${o}`} placeholder={`終點：${trip.end}`} onChange={(end) => { log('trip_end_set', { end }); set({ end }) }} />
      </div>
      <div className="row" style={{ gap: 12, justifyContent: 'flex-end' }}>
        <AChip icon="share" onClick={() => nav('/a/10')}>分享行程</AChip>
        <AChip icon="plus" onClick={() => nav('/a/09')}>進階選擇</AChip>
      </div>
      <AMap height={237} pins={pins} route badge={`路線約 ${routeMinutes(trip.stops.length)} 分鐘・${trip.stops.length} 個中途停靠點`} />
    </Screen>
  )
}
