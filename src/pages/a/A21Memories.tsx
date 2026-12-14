import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { weekday } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import { memoryDistance, memoryRating, memoryThumb } from './memories'
import './new.css'

/** A21 我的出遊回憶總覽(2003:8180)— 統計為 Figma 示意資料,列表來自 data.memories */
export default function A21Memories() {
  const nav = useNavigate()
  const { data } = useApp()
  const memories = [...data.memories].sort((a, b) => b.date.localeCompare(a.date))

  const open = (id: string) => { log('memory_opened', { id, from: 'memories' }); nav(`/a/16/${id}`) }

  return (
    <Screen title="我的出遊回憶總覽" tab="settings" backFallback="/a/17" close="/a/17">
      <div className="n-memories">
        <div className="n-stats">
          <div className="n-stat"><b>24</b><span>次出遊</span></div>
          <div className="n-stat"><b>86</b><span>公里</span></div>
          <div className="n-stat"><b>9</b><span>個景點</span></div>
        </div>
        <p className="n-footnote">2026 年 1–11 月（示意資料）</p>
        <Button className="n-btn-52" onClick={() => { log('year_review_clicked'); nav('/a/22') }}>查看年度外出回顧</Button>

        <h2 className="n-h">出遊紀錄（點選看詳情）</h2>
        {memories.length === 0 ? <p className="n-empty">還沒有回憶紀錄，出遊後記錄一下吧！</p> : (
          <div className="n-mem-list">
            {memories.map((m) => {
              const dist = memoryDistance(m)
              return (
                <button key={m.id} type="button" className="n-mem" onClick={() => open(m.id)}>
                  <img className="n-mem__thumb" src={memoryThumb(m)} alt="" />
                  <span className="n-mem__body">
                    <span className="n-mem__date">{Number(m.date.slice(5, 7))}/{Number(m.date.slice(8))}（{weekday(m.date)}）</span>
                    <span className="n-mem__title">{m.tripTitle}</span>
                    <span className="n-mem__meta">{dist ? `${dist}・` : ''}★ {memoryRating(m).toFixed(1)}</span>
                  </span>
                  <span className="n-row__chev" aria-hidden>›</span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </Screen>
  )
}
