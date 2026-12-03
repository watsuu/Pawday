import { useNavigate, useSearchParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Card, Notice } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { CAR_TYPES } from '../../store/seed'

/** C04 車種比價與選擇 (52:1693) / 預約版 (484:3764) */
export default function C04CarTypes() {
  const nav = useNavigate()
  const reserve = useSearchParams()[0].get('mode') === 'reserve'
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft
  const ok = (id: string) => !(r?.petSize === '大型' && (id === 'pet-s' || id === 'taxi'))

  return (
    <Screen title={reserve ? '選擇車種(預約)' : '車種比價與選擇'}>
      {reserve && <Notice icon="calendar">預約 {r?.scheduledAt?.replace(/^\d{4}-(\d\d)-(\d\d)/, '$1/$2')} 上車</Notice>}
      <div className="stack stack--12">
        {CAR_TYPES.map((c) => (
          <Card key={c.id} selected={r?.carType === c.name}
            onClick={ok(c.id) ? () => { setRideDraft({ carType: c.name, price: c.price }); nav(reserve ? '/c/06?mode=reserve' : '/c/06') } : undefined}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 12, opacity: ok(c.id) ? 1 : 0.45 }}>
            <span className="list-item__icon"><Icon name="car" /></span>
            <span className="grow stack" style={{ gap: 0 }}>
              <span className="text-title-sm">{c.name}</span>
              <span className="text-body text-secondary">{ok(c.id) ? c.desc : '不適合大型犬'}</span>
            </span>
            <span className="stack" style={{ gap: 0, alignItems: 'flex-end' }}>
              <span className="text-title-sm">NT$ {c.price}</span>
              {!reserve && <span className="text-label text-secondary">{c.eta}</span>}
            </span>
          </Card>
        ))}
      </div>
    </Screen>
  )
}
