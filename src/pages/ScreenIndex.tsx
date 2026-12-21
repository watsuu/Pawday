import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../components/Layout'
import { ListItem, Section } from '../components/Display'
import { Button } from '../components/Buttons'
import { downloadLocalEvents, localEvents } from '../research/logger'

const FLOWS: { title: string; screens: [string, string, string][] }[] = [
  {
    title: '① 行程規劃',
    screens: [
      ['A01', '主頁總覽', '/'], ['A02', '寵物資料設定', '/a/02'], ['A03', '其他飼主分享的行程', '/a/03'], ['A04', '探索景點', '/a/04'],
      ['A05', '景點・大安森林公園', '/a/05/daan'], ['A05', '景點・古亭河濱公園', '/a/05/guting'], ['A05', '景點・榕錦時光生活園區', '/a/05/rongjin'],
      ['A05', '景點・好事貓 八德店', '/a/05/haoshimao'], ['A05', '景點・華山1914 文創園區', '/a/05/huashan'], ['A05', '景點・麗明動物醫院', '/a/05/liming'],
      ['A06', '預約店家', '/a/06/wangwang'], ['A14', '預約確認', '/a/14'], ['A07', '目的地輸入', '/a/07'], ['A08', '行程規劃', '/a/08'],
      ['A23', '人行步道／路線檢查點（Iris／Chris）', '/a/23'], ['A11', '準備物品清單', '/a/11'], ['A12', '開始導航', '/a/12'], ['A12-1', '抵達後活動推薦', '/a/12-1'],
      ['A13', '出遊回憶紀錄', '/a/13'], ['A16', '回憶紀錄卡片', '/a/16'], ['A15', '我的行程', '/a/15'], ['A18', '替代路線', '/a/18'],
    ],
  },
  {
    title: '② 行程中（協助與緊急）',
    screens: [
      ['B01', '行程異常通知', '/b/01'], ['B02', '協助', '/b/02'],
      ['B02-1', '寵物健康與意外傷害', '/b/02/1'], ['B02-2', '走失與安全意外', '/b/02/2'], ['B02-3', '交通與行程突發狀況', '/b/02/3'], ['B02-4', '寵物安撫', '/b/02/4'],
      ['B03', '問題指引', '/b/03'], ['B04', '寵物狀況回報記錄', '/b/04'], ['B05', '緊急求救', '/b/05'], ['B06', '後續行程選擇', '/b/06'],
      ['B07', '模擬通話', '/b/07'], ['B08', '醫院資訊', '/b/08'],
      ['B09', '導航前往醫院確認', '/b/09/anxin'], ['B10', '前往醫院中', '/b/10/anxin'], ['B11', '就醫紀錄', '/b/11/anxin'],
    ],
  },
  {
    title: '③ 回憶、設定與教學',
    screens: [
      ['A21', '我的出遊回憶總覽', '/a/21'], ['A22', '年度外出回顧', '/a/22'], ['A17', '設定', '/a/17'], ['T01', '新手教學', '/t/1'],
    ],
  },
]

const ROUTE_SWITCH: [string, string][] = [
  ['daan', '大安森林公園（1.4 km）'], ['huashan', '華山1914（3.4 km）'], ['guting', '古亭河濱公園（2.8 km）'],
  ['rongjin', '榕錦時光園區（直線 2.4 km・示意路線）'], ['haoshimao', '好事貓 八德店（直線 2.7 km・示意路線）'], ['liming', '麗明動物醫院（直線 9.7 km・示意路線）'],
]

/** 原型畫面索引(非 Figma 畫面,方便逐頁檢視;含受測路線切換與事件匯出) */
export default function ScreenIndex() {
  const nav = useNavigate()
  const [count] = useState(() => localEvents().length)
  const switchRoute = (id: string) => {
    const u = new URL(window.location.href)
    u.searchParams.set('route', id)
    u.hash = '#/a/08'
    window.location.href = u.toString()
  }
  return (
    <Screen title="畫面索引" back={false}>
      <Section title="受測路線切換（§D）">
        <div className="stack">
          {ROUTE_SWITCH.map(([id, name]) => <ListItem key={id} title={`家 → ${name}`} onClick={() => switchRoute(id)} />)}
        </div>
      </Section>
      {FLOWS.map((f) => (
        <Section key={f.title} title={f.title}>
          <div className="stack">
            {f.screens.map(([code, name, to]) => <ListItem key={code + to} title={`${code} ${name}`} onClick={() => nav(to)} />)}
          </div>
        </Section>
      ))}
      <Section title="互動事件紀錄">
        <p className="text-body" style={{ color: 'var(--text-secondary)' }}>本機已記錄 {count} 筆（只在網址帶 ?pid= 時記錄）</p>
        <Button variant="outline" onClick={() => downloadLocalEvents()}>匯出事件 JSON</Button>
      </Section>
    </Screen>
  )
}
