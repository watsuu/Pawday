import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { Dialog, Sheet } from '../../components/Overlay'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { CMap } from './parts'
import { log } from '../../research/logger'

const REST = [
  { name: '公園涼亭', meta: '120m・有遮蔭', x: 70, y: 170 },
  { name: '寵物友善咖啡', meta: '250m・可內用', x: 180, y: 50 },
  { name: '河堤長椅', meta: '300m・通風', x: 200, y: 190 },
]

/**
 * C07 等待司機 (52:1856)
 * ① 安撫事項 → C11 ② 休息地點 → 附近休息地點地圖(彈窗)③ 目的地資訊 → A05 ④ 司機已抵達 → C08
 * 上標 ✕:確認後取消叫車
 */
export default function C07Waiting() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'waiting')
  const [km, setKm] = useState(1.2)
  const [cancel, setCancel] = useState(false)
  const [rest, setRest] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setKm((k) => Math.max(0, +(k - 0.1).toFixed(1))), 2000)
    return () => clearInterval(t)
  }, [])
  const p = 1 - km / 1.2
  const dest = ride?.to.split('(')[0] ?? '大安森林公園'
  const place = PLACES.find((x) => dest.includes(x.name) || x.name.includes(dest))

  const doCancel = () => {
    log('ride_cancelled')
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'cancelled' } : r)) }))
    nav('/c/01', { replace: true })
  }

  const items: [string, () => void][] = [
    ['等待過程中可以進行的安撫事項', () => nav('/c/11')],
    ['查看附近可以坐下來休息的地點', () => setRest(true)],
    ['查詢更多目的地資訊', () => nav(`/a/05${place ? `/${place.id}` : ''}`)],
  ]

  return (
    <Screen title="等待司機" headerRight={
      <button className="icon-button" aria-label="取消叫車" onClick={() => { log('ride_cancel_opened'); setCancel(true) }}><Icon name="close" /></button>
    } footer={<Button onClick={() => { log('driver_arrived_clicked'); nav('/c/08') }}>司機已抵達</Button>}>
      <div className="c-flow" style={{ paddingTop: 5, gap: 24 }}>
        <CMap height={200} badge={km === 0 ? '司機已抵達會合點' : `司機距離 ${km} km・約 ${Math.max(1, Math.round(km * 3.4))} 分鐘抵達`} pins={[
          { x: 110 + p * 120, y: 60 + p * 60, icon: 'yellow', label: '司機・寵物友善專車' },
          { x: 240, y: 125, icon: 'red', label: '你在這裡（會合點）' },
        ]} />
        <div className="c-flow c-gap-12">
          {items.map(([t, go]) => (
            <button key={t} type="button" className="c-list-item text-label" onClick={() => { log('waiting_item_opened', { item: t }); go() }}>
              {t}<Icon name="chevron-right" size={20} />
            </button>
          ))}
        </div>
      </div>
      <Sheet open={rest} onClose={() => setRest(false)} title="附近可以坐下來休息的地點">
        <CMap height={240} pins={[
          { x: 150, y: 120, icon: 'red', label: '你在這裡' },
          ...REST.map((r, i) => ({ x: r.x, y: r.y, icon: 'yellow' as const, label: `${i + 1} ${r.name}` })),
        ]} />
        <div className="c-flow c-gap-12">
          {REST.map((r, i) => (
            <button key={r.name} type="button" className="c-list-item" onClick={() => setRest(false)}>
              <span className="c-rest"><span className="text-label">{i + 1}. {r.name}</span><span className="text-body text-secondary">{r.meta}</span></span>
              <Icon name="chevron-right" size={20} />
            </button>
          ))}
        </div>
      </Sheet>
      <Dialog open={cancel} onClose={() => setCancel(false)} title="確定要取消叫車嗎?">
        <p className="text-body text-secondary">司機已在路上,目前取消不收費。</p>
        <Button variant="warning" onClick={doCancel}>取消叫車</Button>
        <Button variant="ghost" onClick={() => setCancel(false)}>繼續等待</Button>
      </Dialog>
    </Screen>
  )
}
