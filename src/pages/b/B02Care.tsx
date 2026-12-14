import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Icon } from '../../components/Icon'
import { CATEGORIES } from './problems'
import { log } from '../../research/logger'
import './b.css'

/**
 * B02 協助（第一層：問題分類）(52:1197) — 協助 tab 首頁,開啟協助直接進入(不再先出現安撫小卡介紹)
 * ① 分類(依嚴重程度由上到下):寵物安撫 → B02-4、交通 → B02-3、走失 → B02-2、健康 → B02-1
 * ② 最下方 緊急就醫 / 立即求救 → B05;✕ → A01
 */
export default function B02Care() {
  const nav = useNavigate()
  return (
    <Screen title="我需要協助" tab="help" close backFallback="/">
      <div className="b-body b02-body">
        <h2 className="b02-heading">遇到了什麼問題？先選分類</h2>
        <ul className="b02-cats">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <button type="button" className="b02-cat" onClick={() => { log('problem_category_selected', { category: c.id }); nav(`/b/02/${c.id}`) }}>
                {typeof c.icon === 'string'
                  ? <Icon name={c.icon} size={28} className="b02-cat__icon" />
                  : <img src={c.icon.src} width={28} height={28} alt="" className="b02-cat__icon" />}
                <span className="b02-cat__title">{c.title}</span>
                <span className="b02-cat__sub">{c.sub}</span>
                <span className="b02-cat__chevron" aria-hidden>›</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="b02-hint">越往下越嚴重・分類 → 具體問題 → 處理步驟</p>

        <button type="button" className="b02-sos" onClick={() => { log('sos_clicked', { from: 'B02' }); nav('/b/05') }}>
          <Icon name="hospital" size={36} className="b02-sos__icon" />
          <span className="b02-sos__title">緊急就醫</span>
          <span className="b02-sos__sub">找附近動物醫院、撥打電話、導航</span>
          <span className="b02-sos__cta">立即求救 ›</span>
        </button>
      </div>
    </Screen>
  )
}
