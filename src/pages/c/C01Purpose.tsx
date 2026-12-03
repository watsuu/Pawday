import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { Icon } from '../../components/Icon'
import { emptyRide, useApp } from '../../store/AppData'

/** C01 乘車目的 (52:1546) — 乘車目的快速選單 */
export default function C01Purpose() {
  const nav = useNavigate()
  const { data, update } = useApp()
  const draft = data.rideDraft
  const active = data.rides.find((r) => r.status === 'waiting' || r.status === 'riding')

  const start = (purpose: string, to: string, reserve = false) => {
    update((d) => ({
      ...d,
      rideDraft: { ...emptyRide(), ...(d.rideDraft ?? {}), purpose, to: d.rideDraft?.to || to, scheduledAt: reserve ? '2026-11-29 13:00' : undefined, status: 'draft' },
    }))
    nav(reserve ? '/c/05' : '/c/02')
  }

  return (
    <Screen title="叫車" back={false} tab="ride">
      {active && (
        <Card onClick={() => nav(active.status === 'waiting' ? '/c/07' : '/c/09')} selected>
          <span className="text-label">{active.status === 'waiting' ? '司機正在前往會合點' : '行程進行中'}</span>
          <span className="text-body text-secondary">{active.from.split('(')[0]} → {active.to}・點此查看</span>
        </Card>
      )}
      <Section title="乘車目的快速選單">
        <div className="stack stack--12">
          <Button variant="outline" icon="paw" onClick={() => start('出遊', draft?.to || '大安森林公園')}>帶毛孩出遊</Button>
          <Button variant="outline" icon="hospital" onClick={() => start('就醫', '動物醫院(和平東路二段)')}>帶毛孩就醫</Button>
          <Button variant="outline" icon="home" onClick={() => start('回家', '家(大安區和平東路二段)')}>接毛孩回家</Button>
          <Button variant="outline" icon="calendar" onClick={() => start('預約接送', draft?.to || '大安森林公園', true)}>預約接送</Button>
        </div>
      </Section>
      <Card muted>
        <div className="row"><Icon name="paw" className="text-accent" /><span className="text-label">寵物友善專車</span></div>
        <span className="text-body text-secondary">所有司機皆通過寵物友善認證,車內備有防護墊與外出籠固定帶。</span>
      </Card>
    </Screen>
  )
}
