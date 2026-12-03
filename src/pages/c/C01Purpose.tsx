import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card } from '../../components/Display'
import { emptyRide, useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import './c.css'

const HOME = '家(大安區和平東路二段)'

/** C01 乘車目的 (52:1546) — ① 返家 → C02 ② 突發狀況 → 緊急求救(B05) */
export default function C01Purpose() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const active = data.rides.find((r) => r.status === 'waiting' || r.status === 'riding')

  const start = (purpose: string, patch: { from?: string; to: string }) => {
    log('ride_purpose', { purpose })
    update((d) => ({
      ...d,
      rideDraft: { ...emptyRide(), ...(d.rideDraft ?? {}), purpose, ...patch, scheduledAt: undefined, status: 'draft' },
    }))
    nav('/c/02')
  }

  return (
    <Screen title="乘車目的" close tab="ride">
      {active && (
        <Card onClick={() => nav(active.status === 'waiting' ? '/c/07' : '/c/09')} selected>
          <span className="text-label">{active.status === 'waiting' ? '司機正在前往會合點' : '行程進行中'}</span>
          <span className="text-body text-secondary">{active.from.split('(')[0]} → {active.to.split('(')[0]}・點此查看</span>
        </Card>
      )}
      <div className="c-flow c01" style={active ? { paddingTop: 0 } : undefined}>
        <h2 className="c01__title">乘車目的快速選單</h2>
        <div className="c-flow c-gap-12">
          <Button variant="outline" onClick={() => start('返家', { from: '目前位置', to: HOME })}>返家</Button>
          <Button variant="outline" onClick={() => { log('ride_purpose', { purpose: '突發狀況' }); nav('/b/05') }}>突發狀況</Button>
          <Button variant="outline" onClick={() => start('下一個目的地', { from: HOME, to: data.rideDraft?.to || '大安森林公園(新生南路側門)' })}>下一個目的地</Button>
          <Button variant="outline" onClick={() => start('其他', { to: '' })}>其他</Button>
        </div>
      </div>
    </Screen>
  )
}
