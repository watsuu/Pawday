import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, ListItem, Section } from '../../components/Display'
import { Icon, type IconName } from '../../components/Icon'
import { CATEGORIES, PLACES } from '../../store/seed'

const CAT_ICON: Record<string, IconName> = {
  公園綠地: 'map', 寵物餐廳: 'heart', 河濱步道: 'route', 農場體驗: 'paw', 寵物用品: 'payment', 動物醫院: 'hospital',
}

/** A04 探索景點選單 (223:1832) */
export default function A04Explore() {
  const nav = useNavigate()
  const [cat, setCat] = useState<string>(CATEGORIES[0])
  return (
    <Screen title="探索景點" footer={<Button variant="outline" icon="map" onClick={() => nav('/a/07')}>在地圖上查看</Button>}>
      <Section title="景點分類">
        <div className="chip-group--grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {CATEGORIES.map((c) => (
            <Card key={c} selected={cat === c} onClick={() => setCat(c)} style={{ alignItems: 'center', padding: 12 }}>
              <Icon name={CAT_ICON[c]} size={28} />
              <span className="text-label">{c}</span>
            </Card>
          ))}
        </div>
      </Section>
      <Section title={cat}>
        <div className="stack">
          {PLACES.filter((p) => p.category === cat).map((p) => (
            <ListItem key={p.id} icon="pin" title={p.name} meta={`${p.distance}・★ ${p.rating}`} onClick={() => nav(`/a/05/${p.id}`)} />
          ))}
        </div>
      </Section>
    </Screen>
  )
}
