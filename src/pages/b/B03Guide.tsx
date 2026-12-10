import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { DEFAULT_PROBLEM, isProblemId, PROBLEMS } from './problems'
import { log } from '../../research/logger'
import './b.css'

/**
 * B03 問題指引 (52:1240 中暑;變體 2004:11075–11083 各問題) — /b/03/:problem,/b/03 = 中暑
 * ① 你可能想找 → 另一問題 B03 ② 記錄寵物狀況 → B04 ③ 找動物醫院 → B05 ④ 了解，選擇後續行程 → B06;返回 → 所屬 B02-n
 */
export default function B03Guide() {
  const nav = useNavigate()
  const param = useParams().problem
  const p = PROBLEMS[isProblemId(param) ? param : DEFAULT_PROBLEM]

  return (
    <Screen title="問題指引" tab="help" close onBack={() => nav(`/b/02/${p.category}`)} footer={
      <>
        <div className="b03-footer">
          <Button variant="outline" className="b03-btn" onClick={() => { log('guide_to_report', { problem: p.id }); nav('/b/04') }}>記錄寵物狀況</Button>
          <Button className="b03-btn b-btn-red" onClick={() => { log('guide_still_need_help', { problem: p.id }); nav('/b/05') }}>找動物醫院</Button>
        </div>
        <Button variant="outline" className="b03-ok" onClick={() => { log('guide_understood', { problem: p.id }); nav('/b/06') }}>了解，選擇後續行程</Button>
      </>
    }>
      <div className="b-body b03-body">
        <h2 className="b03-title">{p.title}</h2>
        <ol className="b03-steps">
          {p.steps.map((s) => (
            <li key={s.title} className="b03-step">
              <h3 className="b03-step__title">{s.title}</h3>
              <p className="b03-step__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="b-note">示意內容，不能取代獸醫診斷。</p>
        <section className="b03-related" aria-labelledby="b03-related">
          <h3 id="b03-related" className="b03-related__title">你可能想找：</h3>
          {p.related.map((id) => (
            <button key={id} type="button" className="b-link"
              onClick={() => { log('problem_selected', { problem: id, via: 'related' }); nav(`/b/03/${id}`) }}>
              {PROBLEMS[id].title} ›
            </button>
          ))}
        </section>
      </div>
    </Screen>
  )
}
