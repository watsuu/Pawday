import { useNavigate, useSearchParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, InfoRows, Section } from '../../components/Display'
import { RadioList } from '../../components/Pickers'
import { emptyRide, useApp } from '../../store/AppData'
import type { Payment } from '../../store/types'

const PAYMENTS: Payment[] = ['信用卡', 'LINE Pay', 'Apple Pay', '合作叫車 App 第三方金流']

/** C06 確認訂單與付款(新增)(52:1803) / 預約版 (484:3775) */
export default function C06Checkout() {
  const nav = useNavigate()
  const reserve = useSearchParams()[0].get('mode') === 'reserve'
  const { data, update, setRideDraft, showToast } = useApp()
  const draft = data.rideDraft ?? emptyRide()
  // 直接開啟本頁(無草稿)時以中型專車示範
  const r = draft.price ? draft : { ...draft, carType: '寵物友善專車・中型(可放外出籠)', price: 420, to: draft.to || '大安森林公園(新生南路側門)' }
  const petFee = 80
  const mileage = 90
  const base = r.price - petFee - mileage
  const [, mm, dd] = (r.scheduledAt ?? '').slice(0, 10).split('-')

  const submit = () => {
    const ride = { ...r, payment: r.payment || '信用卡', status: reserve ? 'scheduled' as const : 'waiting' as const }
    update((d) => ({ ...d, rides: [...d.rides.filter((x) => x.id !== ride.id), ride], rideDraft: null }))
    showToast(reserve ? '預約成功' : '已為你叫車')
    nav(reserve ? `/c/12/${ride.id}` : '/c/07', { replace: true })
  }

  return (
    <Screen title={reserve ? '確認預約與付款' : '確認訂單與付款'} footer={
      <Button disabled={!r.payment} onClick={submit}>{reserve ? '確認預約' : `確認叫車・NT$ ${r.price}`}</Button>
    }>
      <Section title="訂單摘要">
        <Card>
          <InfoRows rows={[
            ['時間', reserve ? `預約 ${Number(mm)} 月 ${Number(dd)} 日 ${r.scheduledAt?.slice(11)} 上車` : '立即叫車・司機約 5 分鐘抵達'],
            ['起點', r.from],
            ['終點', r.to],
            ['車種', r.carType || '—'],
            ['乘客', `2 人・${data.pet.name}(${r.petSize}${data.pet.species === '貓' ? '貓' : '犬'})`],
          ]} />
        </Card>
      </Section>
      <Section title="費用明細">
        <Card>
          <InfoRows
            rows={[['基本車資', `NT$ ${base}`], ['寵物服務費', `NT$ ${petFee}`], ['里程費(約 4.2 km)', `NT$ ${mileage}`]]}
            total={['合計(預估)', `NT$ ${r.price}`]}
          />
        </Card>
      </Section>
      <Section title="付款方式">
        <RadioList options={PAYMENTS} value={r.payment} onChange={(payment) => setRideDraft({ payment })} />
      </Section>
    </Screen>
  )
}
