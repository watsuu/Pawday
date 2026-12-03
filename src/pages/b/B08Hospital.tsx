import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { PLACES } from '../../store/seed'
import { PlaceInfo } from '../shared/PlaceInfo'

/** B08 醫院資訊(新增)(520:6436) — ① 撥打電話 → B07 ② 一鍵叫車 → C03 */
export default function B08Hospital() {
  const nav = useNavigate()
  const { setRideDraft } = useApp()
  const h = PLACES.find((p) => p.id === 'hospital')!
  return (
    <Screen title="醫院資訊" tab="help" footer={
      <Button icon="car" onClick={() => { setRideDraft({ purpose: '就醫', to: `${h.name}(和平東路二段)`, from: '目前位置' }); nav('/c/03') }}>一鍵叫車前往此醫院</Button>
    }>
      <PlaceInfo
        place={h}
        actions={<Button size="sm" variant="outline" icon="phone" onClick={() => nav('/b/07', { state: { name: '動物醫院(1.2 km)' } })}>撥打電話</Button>}
        rows={[['急診時段', '24 小時(夜間另收急診費)'], ['可看診', '犬・貓・兔'], ['停車', '醫院地下 B1,可停 6 台']]}
      />
    </Screen>
  )
}
