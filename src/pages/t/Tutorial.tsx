import { useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/Buttons'
import { Icon, type IconName } from '../../components/Icon'
import { log } from '../../research/logger'
import ringOuter from '../../assets/a/new/tut-ring-outer.svg'
import ringInner from '../../assets/a/new/tut-ring-inner.svg'
import ringOuterDanger from '../../assets/a/new/tut-ring-outer-danger.svg'
import ringInnerDanger from '../../assets/a/new/tut-ring-inner-danger.svg'
import alertIcon from '../../assets/a/new/tut-icon-alert.svg'
import { markTutorialSeen } from './tutorial'
import '../a/new.css'

/** 導覽提示列 4 格(與底部 tab 相同:主頁、協助、規劃、設定) */
const TABS = ['主頁', '協助', '規劃', '設定'] as const

/** T01–T04 文案(2003:8167–8170);T03 為緊急(深紅)配色 */
const STEPS: { icon: IconName; title: string; lead: string; bullets: [string, string]; tab: (typeof TABS)[number]; danger?: boolean }[] = [
  { icon: 'paw', title: '歡迎使用 Pawday', lead: '帶毛孩出門前，花 30 秒認識主要功能。', bullets: ['主頁：熱門景點、天氣、開始安排行程', '底部導覽列隨時可以回到主頁'], tab: '主頁' },
  { icon: 'map', title: '規劃行程與停靠點', lead: '選景點、選交通方式，看人行步道與停靠點建議。', bullets: ['規劃：地圖、路線、停靠點', '行前注意：物品清單與提醒事項'], tab: '規劃' },
  { icon: 'alert', title: '遇到狀況按「協助」', lead: '先選分類，再選問題；緊急時用深紅色按鈕。', bullets: ['協助：分層找到處理步驟', '深紅色代表緊急就醫'], tab: '協助', danger: true },
  { icon: 'photo', title: '記錄回憶、生成回憶卡', lead: '出遊後留下照片，年底回顧一整年的足跡。', bullets: ['設定：我的出遊回憶、年度回顧', '設定：寵物資料、我的行程、重看教學'], tab: '設定' },
]

/** T01–T04 新手教學(④ 2003:8166)— 路由 /t/1 … /t/4 */
export default function Tutorial() {
  const nav = useNavigate()
  const step = Number(useParams().step)
  const valid = Number.isInteger(step) && step >= 1 && step <= STEPS.length

  useEffect(() => { if (valid) log('tutorial_step', { step }) }, [step, valid])

  if (!valid) return <Navigate to="/t/1" replace />
  const s = STEPS[step - 1]
  const last = step === STEPS.length

  const finish = (skipped: boolean) => {
    markTutorialSeen()
    log(skipped ? 'tutorial_skipped' : 'tutorial_done', skipped ? { step } : {})
    nav('/', { replace: true })
  }

  return (
    <div className="device t-screen">
      <div className="t-top">
        {step > 1
          ? <button type="button" className="t-prev" onClick={() => { log('tutorial_prev', { step }); nav(`/t/${step - 1}`, { replace: true }) }}>‹ 上一步</button>
          : <span />}
        <button type="button" className="t-skip" onClick={() => finish(true)}>跳過</button>
      </div>

      <div className="t-hero" aria-hidden>
        <img src={s.danger ? ringOuterDanger : ringOuter} width={200} height={200} alt="" />
        <img src={s.danger ? ringInnerDanger : ringInner} width={140} height={140} alt="" className="t-hero__inner" />
        {s.danger
          ? <img src={alertIcon} width={72} height={72} alt="" className="t-hero__icon" />
          : <Icon name={s.icon} size={72} className="t-hero__icon" />}
      </div>

      <h1 className={`t-title ${s.danger ? 't-title--danger' : ''}`}>{s.title}</h1>
      <p className="t-lead">{s.lead}</p>

      <ul className="t-bullets">
        {s.bullets.map((b) => <li key={b}>• {b}</li>)}
      </ul>

      <div className="t-tabs" aria-label={`底部導覽列:${s.tab}`}>
        {TABS.map((t) => <span key={t} className={t === s.tab ? 'is-on' : ''}>{t}</span>)}
      </div>

      <div className="t-dots" role="img" aria-label={`第 ${step} 頁,共 ${STEPS.length} 頁`}>
        {STEPS.map((_, i) => <i key={i} className={i + 1 === step ? 'is-on' : ''} />)}
      </div>

      <div className="t-footer">
        {last
          ? <Button onClick={() => finish(false)}>開始使用</Button>
          : <Button onClick={() => { log('tutorial_next', { step }); nav(`/t/${step + 1}`, { replace: true }) }}>下一步</Button>}
      </div>
      <span className="home-indicator home-indicator--floating" />
    </div>
  )
}
