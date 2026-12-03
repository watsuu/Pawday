import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { emptyRide, useApp } from '../../store/AppData'
import { CMap } from './parts'
import { log } from '../../research/logger'

/** C02 開始叫車 (52:1582) — ① 下一步 → C03 寵物乘車條件 */
export default function C02Locations() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft ?? emptyRide()
  return (
    <Screen title="開始叫車" close footer={<Button disabled={!r.from || !r.to} onClick={() => { log('ride_locations_set', { hasFrom: !!r.from, hasTo: !!r.to }); nav('/c/03') }}>下一步</Button>}>
      <div className="c-flow c-gap-16 c-strong-ph" style={{ paddingTop: 21 }}>
        <TextField value={r.from ?? ''} placeholder="選擇所在地" onChange={(from) => setRideDraft({ from })} />
        <TextField value={r.to ?? ''} placeholder="輸入目的地" onChange={(to) => setRideDraft({ to })} />
      </div>
      <div style={{ marginTop: -9, marginBottom: -24 }}>
        <CMap bleed height={432} pins={[
          { x: 120, y: 140, icon: 'solid-yellow', label: '目前位置' },
          { x: 300, y: 330, icon: 'solid-red', label: r.to ? r.to.split('(')[0] : '目的地' },
        ]} />
      </div>
    </Screen>
  )
}
