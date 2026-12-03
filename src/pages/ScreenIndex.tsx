import { useNavigate } from 'react-router-dom'
import { Screen } from '../components/Layout'
import { ListItem, Section } from '../components/Display'

const FLOWS: { title: string; screens: [string, string, string][] }[] = [
  {
    title: '① 行程規劃',
    screens: [
      ['A01', '主頁總覽', '/'], ['A02', '寵物資料設定', '/a/02'], ['A03', '其他飼主分享的行程', '/a/03'], ['A04', '探索景點選單', '/a/04'],
      ['A05', '目的地資訊', '/a/05/daan'], ['A06', '預約店家', '/a/06/wangwang'], ['A07', '目的地輸入', '/a/07'], ['A08', '行程規劃', '/a/08'],
      ['A09', '進階選擇', '/a/09'], ['A10', '分享行程', '/a/10'], ['A11', '行前注意', '/a/11'], ['A12', '開始導航', '/a/12'],
      ['A13', '出遊回憶紀錄', '/a/13'], ['A14', '預約確認', '/a/14'], ['A15', '我的行程', '/a/15'], ['A16', '回憶紀錄卡片', '/a/16'],
    ],
  },
  {
    title: '② 行程中',
    screens: [
      ['B01', '行程中異常通知', '/b/01'], ['B02', '關心頁面', '/b/02'], ['B03', '問題指引', '/b/03'], ['B04', '寵物狀況回報記錄', '/b/04'],
      ['B05', '緊急求救', '/b/05'], ['B06', '後續行程選擇', '/b/06'], ['B07', '模擬通話', '/b/07'], ['B08', '醫院資訊', '/b/08'],
    ],
  },
  {
    title: '③ 友善交通平台叫車',
    screens: [
      ['C01', '乘車目的', '/c/01'], ['C02', '開始叫車', '/c/02'], ['C03', '寵物乘車條件', '/c/03'], ['C04', '車種比價與選擇', '/c/04'],
      ['C05', '預約接送時間', '/c/05'], ['C06', '確認訂單與付款', '/c/06'], ['C07', '等待司機', '/c/07'], ['C08', '上車前檢查', '/c/08'],
      ['C09', '上車後', '/c/09'], ['C10', '下車', '/c/10'], ['C11', '安撫小卡', '/c/11'], ['C12', '查看訂單', '/c/12'],
    ],
  },
]

/** 原型畫面索引(非 Figma 畫面,方便逐頁檢視) */
export default function ScreenIndex() {
  const nav = useNavigate()
  return (
    <Screen title="畫面索引" back={false}>
      {FLOWS.map((f) => (
        <Section key={f.title} title={f.title}>
          <div className="stack">
            {f.screens.map(([code, name, to]) => <ListItem key={code} title={`${code} ${name}`} onClick={() => nav(to)} />)}
          </div>
        </Section>
      ))}
    </Screen>
  )
}
