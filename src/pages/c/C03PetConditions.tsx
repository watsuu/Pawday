import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button, ChipSelect } from '../../components/Buttons'
import { Card, Notice, Section } from '../../components/Display'
import { Stepper, SwitchRow } from '../../components/Fields'
import { Icon } from '../../components/Icon'
import { emptyRide, useApp } from '../../store/AppData'
import type { PetSize } from '../../store/types'

const SIZES: PetSize[] = ['小型', '中型', '大型']
const RULES = ['寵物需全程裝籠或繫牽繩', '上車前請先讓寵物如廁', '如有弄髒車內需支付清潔費', '請勿讓寵物把頭伸出窗外']

/** C03 寵物乘車條件(新增)(52:1617) */
export default function C03PetConditions() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft ?? { ...emptyRide(), petSize: data.pet.size }
  const reserve = !!r.scheduledAt

  return (
    <Screen title="寵物乘車條件" footer={
      <>
        <Button onClick={() => nav(reserve ? '/c/04?mode=reserve' : '/c/04')}>下一步:選擇車種</Button>
        {!reserve && <Button variant="outline" icon="calendar" onClick={() => { setRideDraft({ scheduledAt: '2026-11-29 13:00' }); nav('/c/05') }}>改為預約接送</Button>}
      </>
    }>
      <Section title={<span className="row">寵物條件快速設定 <span className="tag tag--new">NEW</span></span>}>
        <span className="text-label text-secondary">體型</span>
        <ChipSelect options={SIZES} value={r.petSize} onChange={(petSize) => setRideDraft({ petSize })} columns={3} />
        <Stepper label="寵物數量" value={r.petCount} min={1} max={4} unit=" 隻" onChange={(petCount) => setRideDraft({ petCount })} />
        <SwitchRow icon="paw" label="有外出籠" desc="司機會預留後座空間" checked={r.hasCarrier} onChange={(hasCarrier) => setRideDraft({ hasCarrier })} />
        <SwitchRow icon="user" label="需要協助上下車" desc="行動不便或大型犬" checked={r.needHelp} onChange={(needHelp) => setRideDraft({ needHelp })} />
      </Section>
      <Section title="乘車規範">
        <Card muted>
          <ul className="stack">
            {RULES.map((x) => <li key={x} className="row text-body"><Icon name="check" size={18} className="text-accent" />{x}</li>)}
          </ul>
        </Card>
      </Section>
      <Notice>{data.pet.name || '毛孩'}的資料({data.pet.breed || data.pet.species}・{r.petSize})會一併提供給司機。</Notice>
    </Screen>
  )
}
