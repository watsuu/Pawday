import { useNavigate } from 'react-router-dom'
import type { Problem } from './problems'

/** 按壓 / B02 Meta(307:2666):一行問題 + ›,按下時主色黃高亮,前往 B03 問題指引 */
export function ProblemMeta({ problem }: { problem: Problem }) {
  const nav = useNavigate()
  return (
    <button type="button" className="b-meta b-card-text" onClick={() => nav('/b/03', { state: { problem: problem.short } })}>
      {problem.text}
      <span className="b-meta__chevron" aria-hidden>›</span>
    </button>
  )
}
