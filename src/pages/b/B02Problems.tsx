import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { categoryOf, PROBLEMS } from './problems'
import B02Calm from './B02Calm'
import { log } from '../../research/logger'
import './b.css'

/**
 * B02-1 / B02-2 / B02-3 第二層問題清單(2003:8173–8175);/b/02/4 = B02-4 寵物安撫(安撫小卡)
 * ① 問題列 → B03 該問題指引 ② 情況緊急：找動物醫院 → B05;返回 → B02;✕ → A01
 */
export default function B02Problems() {
  const nav = useNavigate()
  const category = categoryOf(useParams().category)
  if (!category) return <Navigate to="/b/02" replace />
  if (category.id === '4') return <B02Calm />

  return (
    <Screen title={category.title} tab="help" close backFallback="/b/02"
      footer={
        <Button className="b-btn-red" onClick={() => { log('sos_clicked', { from: `B02-${category.id}` }); nav('/b/05') }}>
          情況緊急：找動物醫院
        </Button>
      }>
      <div className="b-body b02n-body">
        <p className="b-caption">選擇目前遇到的狀況</p>
        <ul className="b02n-list">
          {category.problems.map((id) => (
            <li key={id}>
              <button type="button" className="b-row" onClick={() => { log('problem_selected', { problem: id, via: 'list' }); nav(`/b/03/${id}`) }}>
                {PROBLEMS[id].title}
                <span className="b-row__chevron" aria-hidden>›</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  )
}
