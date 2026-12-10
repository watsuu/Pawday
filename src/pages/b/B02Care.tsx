import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Icon } from '../../components/Icon'
import { CATEGORIES } from './problems'
import { log } from '../../research/logger'
import './b.css'

/**
 * B02 協助（第一層：問題分類）(52:1197) — 協助 tab 首頁
 * ① 緊急就醫 / 立即求救 → B05 ② 分類 → B02-1 / B02-2 / B02-3
 */
export default function B02Care() {
  const nav = useNavigate()
  return (
    <Screen title="我需要協助" tab="help" close onBack={() => nav('/')}>
      <div className="b-body b02-body">
        <button type="button" className="b02-sos" onClick={() => { log('sos_clicked', { from: 'B02' }); nav('/b/05') }}>
          <Icon name="hospital" size={36} className="b02-sos__icon" />
          <span className="b02-sos__title">緊急就醫</span>
          <span className="b02-sos__sub">找附近動物醫院、撥打電話、叫車</span>
          <span className="b02-sos__cta">立即求救 ›</span>
        </button>

        <h2 className="b02-heading">遇到了什麼問題？先選分類</h2>
        <ul className="b02-cats">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <button type="button" className="b02-cat" onClick={() => { log('problem_category_selected', { category: c.id }); nav(`/b/02/${c.id}`) }}>
                <Icon name={c.icon} size={28} className="b02-cat__icon" />
                <span className="b02-cat__title">{c.title}</span>
                <span className="b02-cat__sub">{c.sub}</span>
                <span className="b02-cat__chevron" aria-hidden>›</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="b02-hint">操作方式：分類 → 具體問題 → 處理步驟</p>
      </div>
    </Screen>
  )
}
