import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { ListItem, Section } from '../../components/Display'
import { SearchField } from '../../components/Fields'
import type { IconName } from '../../components/Icon'
import { useApp } from '../../store/AppData'

type Item = { icon: IconName; title: string; meta: string; to: string }
const SECTIONS: { title: string; items: Item[] }[] = [
  {
    title: '毛孩狀況',
    items: [
      { icon: 'paw', title: '毛孩好像不舒服', meta: '喘、嘔吐、跛腳…照步驟處理', to: '/b/03' },
      { icon: 'checklist', title: '記錄狀況', meta: '勾選症狀、拍照留存', to: '/b/04' },
      { icon: 'hospital', title: '附近動物醫院', meta: '動物醫院(1.2 km)・24 小時', to: '/b/08' },
    ],
  },
  {
    title: '行程狀況',
    items: [
      { icon: 'weather', title: '天氣變化', meta: '30 分鐘後可能下雨', to: '/b/01' },
      { icon: 'route', title: '調整後續行程', meta: '改室內景點、縮短行程或返家', to: '/b/06' },
      { icon: 'car', title: '叫車返家', meta: '寵物友善專車約 5 分鐘抵達', to: '/c/01' },
    ],
  },
  {
    title: '安撫與照顧',
    items: [
      { icon: 'heart', title: '安撫小卡', meta: '3 步驟讓毛孩放鬆', to: '/c/11' },
      { icon: 'pin', title: '附近休息地點', meta: '涼亭、寵物友善咖啡', to: '/b/01' },
      { icon: 'phone', title: '聯絡家人', meta: '撥打緊急聯絡人', to: '/b/05' },
    ],
  },
]

/** B02 關心頁面 (52:1197) — 協助 tab 首頁 */
export default function B02Care() {
  const nav = useNavigate()
  const { data } = useApp()
  const [q, setQ] = useState('')
  const match = (i: Item) => !q || i.title.includes(q) || i.meta.includes(q)

  return (
    <Screen title="協助" back={false} tab="help" footer={<Button variant="warning" icon="phone" onClick={() => nav('/b/05')}>緊急求救</Button>}>
      <div className="stack" style={{ gap: 4 }}>
        <h2 className="text-title-xl">{data.pet.name || '毛孩'}還好嗎?</h2>
        <p className="text-body text-secondary">遇到狀況別慌張,選擇下方情境,我們一步步陪你處理。</p>
      </div>
      <SearchField value={q} onChange={setQ} placeholder="搜尋狀況,例如:嘔吐、下雨" />
      {SECTIONS.map((s) => {
        const items = s.items.filter(match)
        if (!items.length) return null
        return (
          <Section key={s.title} title={s.title}>
            <div className="stack">{items.map((i) => <ListItem key={i.title} icon={i.icon} title={i.title} meta={i.meta} onClick={() => nav(i.to)} />)}</div>
          </Section>
        )
      })}
    </Screen>
  )
}
