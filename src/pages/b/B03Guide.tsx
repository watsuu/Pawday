import { useLocation, useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { ProblemMeta } from './ProblemMeta'
import { ALL_PROBLEMS } from './problems'
import { log } from '../../research/logger'
import './b.css'

const STEPS = [
  { title: '步驟一：立即移至陰涼處', text: '立刻停止活動，將寵物移至通風、陰涼的地方，避免繼續曝曬。' },
  { title: '步驟二：協助降溫與補水', text: '使用常溫或微涼的水濕潤身體，並在寵物清醒且能正常吞嚥時少量多次提供飲水，避免使用冰水。' },
  { title: '步驟三：儘速送醫檢查', text: '若出現呼吸急促、虛弱、嘔吐或意識異常，應立即聯絡動物醫院並送醫，不要因症狀暫時改善而延誤就診。' },
]

/** B03 問題指引 (52:1240) — ① 了解 → B06 ② 記錄寵物狀況 → B04 ③ 仍需協助 → B05 */
export default function B03Guide() {
  const nav = useNavigate()
  const problem = (useLocation().state as { problem?: string } | null)?.problem ?? '中暑'
  const related = ALL_PROBLEMS.filter((p) => p.short !== problem && p.short !== '中暑').slice(0, 2)

  return (
    <Screen title="問題指引" tab="help" footer={
      <div className="b03-footer">
        <Button variant="outline" icon="edit" onClick={() => { log('guide_to_report'); nav('/b/04') }}>記錄寵物狀況</Button>
        <Button variant="outline" icon="alert" onClick={() => { log('guide_still_need_help'); nav('/b/05') }}>仍需協助</Button>
      </div>
    }>
      <div className="b-body b03-body">
        <h2 className="b-subtitle">發生{problem}時該怎麼辦？</h2>
        <ol className="b-panels b-panels--tight b03-steps">
          {STEPS.map((s) => (
            <li key={s.title} className="b-panel b-panel--gap12 b03-step">
              <h3 className="b-card-title">{s.title}</h3>
              <p className="b-card-text">{s.text}</p>
            </li>
          ))}
        </ol>
        <section className="b-panel b-panel--gray b03-related">
          <h3 className="b-card-title">你可能想找：</h3>
          {related.map((p) => <ProblemMeta key={p.text} problem={p} />)}
        </section>
        <Button className="b03-ok" onClick={() => { log('guide_understood', { problem }); nav('/b/06') }}>了解</Button>
      </div>
    </Screen>
  )
}
