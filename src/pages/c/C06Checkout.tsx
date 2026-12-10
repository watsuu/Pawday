import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { emptyRide, useApp } from '../../store/AppData'
import type { Payment } from '../../store/types'
import radioOn from '../../assets/c/radio-on.svg'
import radioOff from '../../assets/c/radio-off.svg'
import { fareOf, fw, MILEAGE_FEE, PET_FEE, TRIP_KM } from './fare'
import { log } from '../../research/logger'

const PAYMENTS: Payment[] = ['信用卡', 'LINE Pay', 'Apple Pay', '合作叫車 App 第三方金流']
const PAY_LABEL: Record<Payment, string> = {
  信用卡: '信用卡', 'LINE Pay': 'LINE Pay', 'Apple Pay': 'Apple Pay', '合作叫車 App 第三方金流': '合作叫車 App／第三方金流',
}

/**
 * C06 確認訂單與付款(新增)(52:1803)
 * ① 立即叫車 → C07 等待司機
 * ② 確認預約時段(不立即叫車)(2003:8794)→ C12 查看訂單;尚未選預約時段時 → C05 預約接送時間
 * v3 刪除預約版 (484:3775),`?mode=reserve` 不再使用(若帶入則忽略)。
 */
export default function C06Checkout() {
  const nav = useNavigate()
  const { data, update, setRideDraft, showToast } = useApp()
  const draft = data.rideDraft ?? emptyRide()
  // 直接開啟本頁(無草稿)時以中型專車示範
  const r = draft.price ? draft : { ...draft, carType: '寵物友善專車・中型(可放外出籠)', price: fareOf(420), to: draft.to || '大安森林公園(新生南路側門)' }
  const payment: Payment = r.payment || '信用卡'
  const base = r.price - PET_FEE - MILEAGE_FEE
  const slot = r.scheduledAt
  const [, mm, dd] = (slot ?? '').slice(0, 10).split('-')

  const save = (status: 'waiting' | 'scheduled') => {
    const ride = { ...r, payment, status, scheduledAt: status === 'waiting' ? undefined : slot }
    update((d) => ({ ...d, rides: [...d.rides.filter((x) => x.id !== ride.id), ride], rideDraft: null }))
    return ride
  }

  const callNow = () => {
    log('ride_confirmed', { car: r.carType, price: r.price, payment, reserve: false })
    save('waiting')
    showToast('已為你叫車')
    nav('/c/07', { replace: true })
  }

  const reserveSlot = () => {
    if (!slot) {
      log('reserve_slot_needed', { car: r.carType })
      nav('/c/05')
      return
    }
    log('reserve_slot_confirmed', { car: r.carType, price: r.price, payment, scheduledAt: slot, return: r.returnTime ?? '' })
    log('ride_confirmed', { car: r.carType, price: r.price, payment, reserve: true })
    const ride = save('scheduled')
    showToast('預約成功')
    nav(`/c/12/${ride.id}`, { replace: true })
  }

  const summary: [string, string][] = [
    ['時間', slot ? `立即叫車或預約 ${Number(mm)} 月 ${Number(dd)} 日 ${slot.slice(11)}` : '立即叫車或依預約時段'],
    ['起點', fw(r.from)],
    ['終點', fw(r.to)],
    ['車種', fw(r.carType || '—')],
    ['乘客', `2 人・${data.pet.name}（${r.petSize}${data.pet.species === '貓' ? '貓' : '犬'}）`],
  ]

  return (
    <Screen title="確認訂單與付款" close footer={
      <div className="c-flow c-gap-8">
        <Button icon="car" className="c-btn-52" onClick={callNow}>立即叫車</Button>
        <Button variant="outline" className="c-btn-52" onClick={reserveSlot}>確認預約時段（不立即叫車）</Button>
      </div>
    }>
      <div className="c-flow" style={{ paddingTop: 33 }}>
        <section className="c-summary" aria-label="訂單摘要">
          <h2 className="c-summary__title">訂單摘要</h2>
          {summary.map(([k, v]) => <div key={k} className="c-kv"><span>{k}</span><span>{v}</span></div>)}
        </section>
        <h2 className="c-subtitle" style={{ marginTop: 17 }}>付款方式</h2>
        <div className="c-pay" role="radiogroup" aria-label="付款方式" style={{ marginTop: 12 }}>
          {PAYMENTS.map((p) => (
            <button key={p} type="button" role="radio" aria-checked={p === payment} className="c-pay__item" onClick={() => { log('payment_selected', { method: p }); setRideDraft({ payment: p }) }}>
              <img src={p === payment ? radioOn : radioOff} alt="" />
              {PAY_LABEL[p]}
            </button>
          ))}
        </div>
        <section className="c-fees" aria-label="費用明細" style={{ marginTop: 12 }}>
          <div className="c-kv"><span>基本車資</span><span>NT$ {base}</span></div>
          <div className="c-kv"><span>寵物服務費</span><span>NT$ {PET_FEE}</span></div>
          <div className="c-kv"><span>里程費（約 {TRIP_KM} km）</span><span>NT$ {MILEAGE_FEE}</span></div>
          <hr />
          <div className="c-kv c-kv--total"><span>合計（預估）</span><span>NT$ {r.price}</span></div>
        </section>
      </div>
    </Screen>
  )
}
