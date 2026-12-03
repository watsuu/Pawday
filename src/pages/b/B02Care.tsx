import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { ProblemMeta } from './ProblemMeta'
import { PROBLEM_GROUPS } from './problems'
import { log } from '../../research/logger'
import './b.css'

/** B02 關心頁面 (52:1197) — 協助 tab 首頁:① 常見問題 → B03 ② 立即求救 → B05 */
export default function B02Care() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const groups = PROBLEM_GROUPS
    .map((g) => ({ ...g, items: g.items.filter((i) => !q.trim() || i.text.includes(q.trim()) || g.title.includes(q.trim())) }))
    .filter((g) => g.items.length)

  return (
    <Screen title="我需要協助" tab="help" footer={<Button variant="dark" icon="alert" onClick={() => { log('sos_clicked'); nav('/b/05') }}>立即求救</Button>}>
      <div className="b-body b02-body">
        <h2 className="b-subtitle">遇到了什麼問題？</h2>
        <form className="b02-search" role="search" onSubmit={(e) => { e.preventDefault(); log('problem_search_submitted', { length: q.trim().length, results: groups.reduce((n, g) => n + g.items.length, 0) }) }}>
          <label className="b02-search__box text-body">
            <Icon name="search" size={18} />
            <input type="search" value={q} placeholder="搜尋問題" aria-label="搜尋問題" onChange={(e) => setQ(e.target.value)} />
          </label>
          <button type="submit" className="b02-search__go" aria-label="搜尋"><Icon name="search" size={24} /></button>
        </form>
        <div className="b-panels b02-groups">
          {groups.map((g, gi) => (
            <section key={g.title} className={`b-panel ${gi === 0 && !q ? 'b-panel--outlined' : ''}`}>
              <h3 className="b-card-title">{g.title}</h3>
              {g.items.map((p) => <ProblemMeta key={p.text} problem={p} viaSearch={!!q.trim()} />)}
            </section>
          ))}
          {!groups.length && <p className="text-body text-secondary b-empty">找不到相關問題</p>}
        </div>
      </div>
    </Screen>
  )
}
