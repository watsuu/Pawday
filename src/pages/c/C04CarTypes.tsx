import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { CAR_TYPES } from '../../store/seed'
import { fareOf } from './fare'
import { log } from '../../research/logger'
import './c.css'

/**
 * C04 車種比價與選擇 (52:1693) — 車種卡片 → C06。
 * v3 刪除預約版 (484:3764):從 C05 預約時段過來也走同一頁,預約時間保留在 rideDraft.scheduledAt。
 */
export default function C04CarTypes() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft
  const reserve = !!r?.scheduledAt
  const ok = (id: string) => !(r?.petSize === '大型' && (id === 'pet-s' || id === 'taxi'))

  return (
    <Screen title="車種比價與選擇" close>
      <div className="c-flow c-gap-12">
        {CAR_TYPES.map((c) => {
          const price = fareOf(c.price)
          return (
            <button key={c.id} type="button" className="c-car" disabled={!ok(c.id)} aria-pressed={r?.carType === c.name}
              onClick={() => { log('car_selected', { car: c.name, price, reserve }); setRideDraft({ carType: c.name, price }); nav('/c/06') }}>
              <span className="c-car__body">
                <span className="text-label">{c.name.replace('(', '（').replace(')', '）')}・NT$ {price}</span>
                <span className="c-car__sub">
                  {ok(c.id) ? `預計 ${c.eta.replace(/\D/g, '')} 分鐘抵達・${c.desc}` : '不適合大型犬'}
                </span>
              </span>
              <Icon name="chevron-right" size={20} />
            </button>
          )
        })}
      </div>
    </Screen>
  )
}
