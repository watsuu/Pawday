import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Icon } from '../../components/Icon'
import { SPOT_LIST } from './spots'
import './a.css'
import './plan.css'
import { log } from '../../research/logger'

/** A04 探索景點 (223:1832 v4)— 搜尋名稱/地址 + 景點清單(依直線距離排序),點選 → 景點專屬頁 ⑱ */
export default function A04Explore() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const term = q.trim()
  const list = term ? SPOT_LIST.filter((s) => s.name.includes(term) || s.address.includes(term) || s.category.includes(term)) : SPOT_LIST
  const logged = useRef('')
  const onBlur = () => {
    // 只記錄字數與結果數(不記錄輸入內容)
    if (term && logged.current !== term) { logged.current = term; log('place_search', { length: term.length, results: list.length }) }
  }

  return (
    <Screen title="探索景點" back backFallback="/a/03" close="/a/01">
      <label className="ap-search">
        <Icon name="search" size={20} />
        <input type="search" value={q} placeholder="搜尋景點名稱或地址" aria-label="搜尋景點名稱或地址"
          onChange={(e) => setQ(e.target.value)} onBlur={onBlur} />
      </label>
      <section className="stack" style={{ gap: 12 }}>
        <h2 className="ap-section-title">景點（依直線距離排序）</h2>
        {list.length === 0 && <p className="text-body text-secondary">找不到符合的景點</p>}
        <div className="stack" style={{ gap: 10 }}>
          {list.map((s) => (
            <button key={s.id} type="button" className="ap-spot" onClick={() => { onBlur(); log('place_opened', { place: s.id, from: 'explore' }); nav(`/a/05/${s.id}`) }}>
              <span className="ap-spot__thumb" style={{ backgroundImage: `url(${s.thumb})` }} aria-hidden />
              <span className="ap-spot__body">
                <span className="ap-spot__name">{s.name}</span>
                <span className="ap-spot__addr">{s.shortAddress}</span>
                <span className="ap-spot__cat">{s.category}</span>
              </span>
              <span className="ap-spot__km">約 {s.km} km</span>
            </button>
          ))}
        </div>
      </section>
    </Screen>
  )
}
