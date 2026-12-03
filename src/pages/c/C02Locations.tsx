import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { TextField } from '../../components/Fields'
import { MapView } from '../../components/MapView'
import { Tag } from '../../components/Display'
import { emptyRide, useApp } from '../../store/AppData'

const QUICK = ['大安森林公園', '華山 1914 草原', '動物醫院(和平東路二段)', '家(大安區和平東路二段)']

/** C02 開始叫車 (52:1582) */
export default function C02Locations() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft ?? emptyRide()
  return (
    <Screen title="開始叫車" footer={<Button disabled={!r.from || !r.to} onClick={() => nav('/c/03')}>下一步</Button>}>
      <TextField label="上車地點" icon="pin" value={r.from ?? ''} placeholder="選擇所在地" onChange={(from) => setRideDraft({ from })} />
      <TextField label="目的地" icon="pin" value={r.to ?? ''} placeholder="輸入目的地" onChange={(to) => setRideDraft({ to })} />
      <div className="tags">
        {QUICK.map((q) => <button key={q} type="button" style={{ border: 0, padding: 0, background: 'none' }} onClick={() => setRideDraft({ to: q })}><Tag accent={r.to === q}>{q.split('(')[0]}</Tag></button>)}
      </div>
      <MapView height={280} route pins={[
        { x: 40, y: 75, text: '●', kind: 'me', label: '目前位置' },
        { x: 55, y: 28, text: '★', kind: 'dest', label: r.to.split('(')[0] || '目的地' },
      ]} />
    </Screen>
  )
}
