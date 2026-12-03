import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { Icon, type IconName } from '../../components/Icon'
import { Dialog } from '../../components/Overlay'

const CONTACTS: { icon: IconName; name: string; meta: string }[] = [
  { icon: 'hospital', name: '動物醫院', meta: '1.2 km・24 小時急診' },
  { icon: 'user', name: '家人(緊急聯絡人)', meta: '0912-345-678' },
  { icon: 'alert', name: '動物保護專線', meta: '1959' },
]

/** B05 緊急求救(新增)(52:1419) */
export default function B05Emergency() {
  const nav = useNavigate()
  const [call, setCall] = useState<string | null>(null)
  return (
    <Screen title="緊急求救" tab="help" footer={<Button variant="warning" icon="phone" onClick={() => setCall(CONTACTS[0].name)}>一鍵撥打最近的動物醫院</Button>}>
      <div className="stack">
        <h2 className="text-title-xl">需要立即協助嗎?</h2>
        <p className="text-body text-secondary">選擇要聯絡的對象,我們會同時傳送你目前的位置。</p>
      </div>
      <div className="stack stack--12">
        {CONTACTS.map((c) => (
          <Card key={c.name} onClick={() => setCall(c.name)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <span className="list-item__icon"><Icon name={c.icon} /></span>
            <span className="grow stack" style={{ gap: 0 }}>
              <span className="text-title-sm">{c.name}</span>
              <span className="text-body text-secondary">{c.meta}</span>
            </span>
            <Icon name="phone" className="text-accent" />
          </Card>
        ))}
      </div>
      <button type="button" className="link-button text-label" onClick={() => nav('/b/08')}>查看醫院資訊 ›</button>
      <Dialog open={!!call} onClose={() => setCall(null)} title="撥打電話給">
        <p className="text-title-md">{call}</p>
        <p className="text-body text-secondary">將同時傳送你的位置與{' '}寵物資料</p>
        <Button icon="phone" onClick={() => nav('/b/07', { state: { name: call } })}>撥打</Button>
        <Button variant="ghost" onClick={() => setCall(null)}>取消</Button>
      </Dialog>
    </Screen>
  )
}
