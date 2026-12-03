import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { TextField } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { MapView } from '../../components/MapView'
import { Sheet } from '../../components/Overlay'
import { useApp } from '../../store/AppData'

/** B01 行程中異常通知 (192:1303) */
export default function B01Alert() {
  const nav = useNavigate()
  const { setRideDraft } = useApp()
  const [shelter, setShelter] = useState('')
  const [restOpen, setRestOpen] = useState(false)

  return (
    <Screen title="行程中異常通知" tab="help" footer={
      <>
        <Button onClick={() => setRestOpen(true)}>查看附近避雨/休息地點</Button>
        <Button variant="outline" onClick={() => nav('/b/06')}>調整後續行程</Button>
        <Button variant="outline" icon="car" onClick={() => { setRideDraft({ purpose: '回家', to: '家(大安區和平東路二段)', from: shelter || '目前位置' }); nav('/c/03') }}>叫車返家</Button>
      </>
    }>
      <div className="stack center" style={{ alignItems: 'center', paddingTop: 10 }}>
        <span style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="alert" size={28} className="text-accent" />
        </span>
        <h2 className="text-title-lg">30 分鐘後可能下雨</h2>
        <p className="text-body text-secondary">大安森林公園一帶降雨機率 80%,建議先找地方避雨,或調整後續行程。</p>
      </div>
      <TextField label="避雨地點" icon="pin" value={shelter} onChange={setShelter} placeholder="輸入或選擇附近避雨地點" onFocus={() => !shelter && setRestOpen(true)} />
      <Sheet open={restOpen} onClose={() => setRestOpen(false)} title="附近可以坐下來休息的地點">
        <MapView height={200} pins={[
          { x: 45, y: 60, text: '●', kind: 'me', label: '你在這裡' },
          { x: 30, y: 40, text: '1' }, { x: 62, y: 35, text: '2' }, { x: 70, y: 70, text: '3' },
        ]} />
        <div className="stack">
          {[['公園涼亭', '120m・有遮蔭'], ['寵物友善咖啡', '250m・可內用'], ['河堤長椅', '300m・通風']].map(([n, m], i) => (
            <Card key={n} onClick={() => { setShelter(n); setRestOpen(false) }} style={{ flexDirection: 'row', alignItems: 'center' }}>
              <span className="map__pin-dot" style={{ background: 'var(--white)', color: 'var(--text-primary)', borderColor: 'var(--text-primary)' }}>{i + 1}</span>
              <span className="grow text-label">{n}</span>
              <span className="text-body text-secondary">{m}</span>
            </Card>
          ))}
        </div>
      </Sheet>
    </Screen>
  )
}
