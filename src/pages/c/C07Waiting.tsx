import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { Dialog, Sheet } from '../../components/Overlay'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { StreetMap } from '../../components/StreetMap'
import { C07_CAR, C07_CENTER, HOME, REST } from './maps'
import { log } from '../../research/logger'

const START_M = 900

/**
 * C07 等待司機 (52:1856) — 地圖 = ⑨ 地圖 / C07 等待司機 2003:10328
 * ① 安撫事項 → C11 ② 休息地點 → 附近休息地點地圖(彈窗)③ 目的地資訊 → A05 ④ 司機已抵達 → C08
 * 上標 ✕:確認後取消叫車
 */
export default function C07Waiting() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'waiting')
  const [m, setM] = useState(START_M)
  const [cancel, setCancel] = useState(false)
  const [rest, setRest] = useState(false)
  useEffect(() => {
    const t = setInterval(() => setM((v) => Math.max(0, v - 100)), 2000)
    return () => clearInterval(t)
  }, [])
  const p = 1 - m / START_M
  const car = { x: C07_CAR.x + (HOME.x - C07_CAR.x) * p, y: C07_CAR.y + (HOME.y - C07_CAR.y) * p }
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
        <StreetMap height={200} initialCenter={C07_CENTER}
          badge={m === 0 ? '司機已抵達會合點' : `司機距離 ${m} 公尺・約 ${Math.max(1, Math.ceil(m / 225))} 分鐘`} pins={[
            { ...HOME, text: '我', label: '會合點' },
            { ...car, text: '車', tone: 'primary', label: '司機' },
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
        <StreetMap height={240} initialCenter={HOME} initialZoom={1.6} legend={false} pins={[
          { ...HOME, text: '我', label: '你在這裡' },
          ...REST.map((r, i) => ({ x: r.x, y: r.y, text: String(i + 1), tone: 'primary' as const, size: 22, label: r.name })),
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
