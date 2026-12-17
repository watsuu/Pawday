import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import type { Memory } from '../../store/types'
import { ATag, starText, weekdayOf } from './ui'
import { log } from '../../research/logger'
import { MEMORY_COPY, memoryPhotoFor, memoryShortTitle } from './places'

/** Figma 示範的大安回憶(seed 沒有,display-only) */
const DEMO_DAAN: Memory = {
  id: 'demo-daan', tripTitle: MEMORY_COPY['demo-daan'].title!, date: MEMORY_COPY['demo-daan'].date!, mood: '開心', rating: 4,
  tags: [], text: '', photos: [], companion: '麻糬', summary: '',
}

/** 套用 Figma 文案(只對示範資料;使用者自己存的回憶照原樣顯示) */
function view(m: Memory) {
  // seed 的 m3(11/29 大安)套用 Figma 520:6780 的大安文案
  const c = MEMORY_COPY[m.id] ?? (m.id === 'm3' ? MEMORY_COPY['demo-daan'] : undefined)
  return {
    ...m,
    mood: c?.mood ?? m.mood,
    rating: c?.rating ?? m.rating,
    text: c?.text ?? m.text,
    tags: c?.tags ?? m.tags,
    summary: c?.summary ?? m.summary,
    photo: m.photos[0] ?? c?.photo ?? memoryPhotoFor(m.tripTitle),
    time: c?.time ?? '上午 07:30',
  }
}

/** A16 回憶卡 (520:6780;華山 2004:22143、河濱 2004:22182) */
export default function A16MemoryCard() {
  const nav = useNavigate()
  const { id } = useParams()
  const { data } = useApp()
  const all = [...data.memories, ...(data.memories.some((x) => x.tripTitle === DEMO_DAAN.tripTitle) ? [] : [DEMO_DAAN])]
    .sort((a, b) => b.date.localeCompare(a.date))
  const found = all.find((x) => x.id === id) ?? all[0]
  const m = found ? view(found) : null
  const others = all.filter((x) => x.id !== found?.id).slice(0, 2).map(view)
  // 以回憶 id 記錄:切換到其他回憶或重新進頁時自動回到未分享
  const [sharedId, setSharedId] = useState<string | null>(null)
  const shared = !!found && sharedId === found.id
  const sharePawday = () => {
    if (!found || shared) return
    setSharedId(found.id)
    log('memory_shared', { target: 'pawday' })
  }

  return (
    <Screen title="回憶卡" backFallback="/a/21" close="/a/01" footerRow footer={m ? (
      <>
        <Button icon="paw" aria-pressed={shared} onClick={sharePawday}>{shared ? '已分享' : '在PAWDAY上分享'}</Button>
        <Button variant="outline" icon="share" onClick={() => log('memory_share_other_clicked')}>分享到......</Button>
      </>
    ) : undefined}>
      {!m ? <p className="text-body text-secondary center">還沒有回憶紀錄</p> : (
        <div className="a-card a-memory">
          <div className="a-memory__photo" role="img" aria-label="回憶照片" style={{ backgroundImage: `url(${m.photo})` }} />
          <div className="a-memory__body">
            <span className="a-memory__date">{m.date.replaceAll('-', '/')}（{weekdayOf(m.date)}）・{m.time}</span>
            <h2 className="a-h18">{m.tripTitle}</h2>
            <div className="a-tags">
              <ATag accent>心情：{m.mood}</ATag>
              <ATag accent>{starText(m.rating)} {m.rating.toFixed(1)}</ATag>
              <ATag>同行：{m.companion}</ATag>
            </div>
            {m.text && <p className="text-body" style={{ lineHeight: 'normal' }}>{m.text}</p>}
            {m.tags.length > 0 && <div className="a-tags">{m.tags.map((t) => <ATag key={t}>{t}</ATag>)}</div>}
            <span className="a-memory__date">{m.summary}</span>
          </div>
        </div>
      )}
      {others.length > 0 && (
        <section className="stack" style={{ gap: 8 }}>
          <h2 className="a-h14">其他回憶</h2>
          <div className="row" style={{ gap: 12 }}>
            {others.map((o) => (
              <button key={o.id} type="button" className="a-mini" onClick={() => { log('memory_opened', { from: 'other_memories' }); nav(`/a/16/${o.id}`, { replace: true }) }}>
                <span className="a-mini__thumb" style={{ backgroundImage: `url(${o.photo})` }} />
                <span className="stack" style={{ gap: 2, minWidth: 0 }}>
                  <span className="a-mini__date">{Number(o.date.slice(5, 7))}/{Number(o.date.slice(8))}</span>
                  <span className="a-mini__title">{memoryShortTitle(o.tripTitle)}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </Screen>
  )
}
