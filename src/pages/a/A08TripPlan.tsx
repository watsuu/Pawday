import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import type { Transport } from '../../store/types'
import { AChip, ADropdown, TripMap } from './ui'
import { TRIP_ENDS, placeOfTrip } from './places'
import { log } from '../../research/logger'

const STARTS = ['家', '目前位置'] as const
const TRANSPORTS: Transport[] = ['寵物計程車', '自行開車', '大眾運輸', '步行']

/**
 * A08 行程規劃 (223:1940 v3;停靠點變體 653:6488…6756;華山 2004:15437、古亭 2004:16086)
 * 地圖與文案依行程終點而定;停靠點沿路線平均分佈。
 */
export default function A08TripPlan() {
  const nav = useNavigate()
  const { activeTrip: trip, updateTrip, setRideDraft, showToast } = useApp()
  const set = (patch: Parameters<typeof updateTrip>[1]) => updateTrip(trip.id, patch)
  const place = placeOfTrip(trip.end)
  // 華山/古亭(寬範圍地圖)的 Figma 版本沒有進階選擇與人行步道列
  const nearby = !place.map.wide

  const onTransport = (t: Transport) => {
    log('transport_selected', { transport: t })
    set({ transport: t })
    if (t === '寵物計程車') {
      setRideDraft({ from: trip.start === '家' ? '家(大安區和平東路二段)' : '目前位置', to: trip.stops[0] ?? trip.end, purpose: '出遊' })
      nav('/c/01')
    }
  }

  const save = () => {
    log('trip_saved', { stops: trip.stops.length, transport: trip.transport || '步行', start: trip.start, end: trip.end })
    set({ status: trip.date ? 'upcoming' : 'draft', title: trip.title === '新的行程' ? `${place.name}晨間散步` : trip.title })
    showToast('已儲存行程')
    nav('/a/15')
  }

  return (
    <Screen title="行程規劃" back onBack={() => nav('/a/07')} close="/a/01" footer={
      <>
        <Button variant="outline" onClick={save}>儲存行程</Button>
        <Button icon="navigation" onClick={() => { log('trip_depart_clicked', { stops: trip.stops.length }); nav('/a/11') }}>出發</Button>
      </>
    }>
      <ADropdown value={trip.transport || '步行'} options={TRANSPORTS} onChange={onTransport} />
      <div className="stack" style={{ gap: 12 }}>
        <ADropdown variant="outline" value={trip.start as (typeof STARTS)[number]} options={STARTS}
          display={(o) => (o === '家' ? '起點：家（大安區和平東路）' : `起點：${o}`)} onChange={(start) => { log('trip_start_set', { start }); set({ start }) }} />
        <ADropdown variant="outline" value={place.name} options={TRIP_ENDS}
          display={(o) => `終點：${o}`} onChange={(end) => { log('trip_end_set', { end }); set({ end }) }} />
      </div>
      <div className="row" style={{ gap: 12, justifyContent: 'flex-end' }}>
        {nearby && <AChip icon="plus" onClick={() => nav('/a/09')}>進階選擇</AChip>}
        <AChip icon="share" onClick={() => nav('/a/10')}>分享行程</AChip>
      </div>
      <TripMap place={place} variant="route" height={237} stops={trip.stops.length}
        badge={nearby ? `步行約 ${place.km} 公里・可看人行步道` : `步行約 ${place.km} 公里`} />
      {place.walkway ? (
        <button type="button" className="a-walkway" onClick={() => { log('walkway_info_opened', { placeId: place.id }); nav('/a/23') }}>
          <Icon name="route" size={18} />
          <span>人行步道：{place.walkway.summary}</span>
          <span aria-hidden>›</span>
        </button>
      ) : (
        <p className="a-map-note">綠色虛線路段為人行步道（OpenStreetMap 資料，僅供參考）</p>
      )}
    </Screen>
  )
}
