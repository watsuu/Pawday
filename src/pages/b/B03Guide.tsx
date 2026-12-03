import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, ListItem, Section } from '../../components/Display'

const STEPS = [
  { title: '先移到陰涼安全處', meta: '讓毛孩休息,鬆開胸背帶,遠離車流與人群。' },
  { title: '觀察呼吸與精神', meta: '注意是否喘得厲害、牙齦發白或叫不太醒。' },
  { title: '少量補水,不要強餵', meta: '每次少量給水;嘔吐時先暫停進食。' },
]

/** B03 問題指引 (52:1240) */
export default function B03Guide() {
  const nav = useNavigate()
  return (
    <Screen title="問題指引" tab="help" footer={
      <>
        <Button onClick={() => nav('/b/04')}>記錄狀況</Button>
        <div className="row" style={{ gap: 12 }}>
          <Button variant="outline" icon="hospital" onClick={() => nav('/b/08')}>找動物醫院</Button>
          <Button variant="warning" icon="phone" onClick={() => nav('/b/05')}>緊急求救</Button>
        </div>
      </>
    }>
      <p className="text-body text-secondary">毛孩看起來不舒服?先照以下步驟處理,情況未改善請立即就醫。</p>
      <div className="stack stack--12">
        {STEPS.map((s, i) => (
          <Card key={s.title} style={{ flexDirection: 'row', gap: 12 }}>
            <span className="map__pin-dot" style={{ background: 'var(--primary)', color: 'var(--text-primary)', flexShrink: 0 }}>{i + 1}</span>
            <div className="stack" style={{ gap: 2 }}>
              <span className="text-title-sm">{s.title}</span>
              <span className="text-body text-secondary">{s.meta}</span>
            </div>
          </Card>
        ))}
      </div>
      <Section title="出現以下情況請立即就醫">
        <ListItem icon="alert" title="持續嘔吐、無法站立" meta="可能是中暑或誤食" onClick={() => nav('/b/08')} />
        <ListItem icon="alert" title="呼吸急促超過 10 分鐘" meta="立即聯絡最近的動物醫院" onClick={() => nav('/b/08')} />
      </Section>
    </Screen>
  )
}
