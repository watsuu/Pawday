import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { StreetMap, type StreetMapPin } from '../../components/StreetMap'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import { memoryThumb } from './memories'
import './new.css'

/** 每月出遊次數(Figma 長條圖 / 每月出遊趨勢 2004:22394,示意資料);最後一個月為深色 */
const MONTHLY = [1, 2, 1, 3, 2, 1, 2, 3, 2, 3, 4]
const BAR_UNIT = 22 // 1 次 = 22px

/** 常去地點(示意資料),長條 180px = 9 次 */
const FREQUENT = [
  { name: '大安森林公園', count: 9 },
  { name: '古亭河濱公園', count: 6 },
  { name: '華山1914', count: 4 },
  { name: '其他 6 個景點', count: 5 },
]
const FREQ_MAX = 9

/**
 * 地圖 / 年度回顧地點(2004:22658「遠」):Figma 圖層 520px,換算到 StreetMap 850 座標(×850/520),
 * 再以大安森林公園對齊 A08 終點 {408.5, 484.75}。
 */
/** Figma「遠」圖層 520px ÷ 850 → 初始縮放,「近」= zoom 1 以上 */
const MAP_ZOOM = 520 / 850
const PINS: StreetMapPin[] = [
  { x: 408.5, y: 484.75, text: '9', tone: 'primary', size: 30, label: '大安森林公園' },
  { x: 330, y: 264, text: '4', tone: 'primary', label: '華山1914' },
  { x: 255, y: 651, text: '6', tone: 'primary', label: '古亭河濱' },
]

/** A22 年度外出回顧(2003:8181) */
export default function A22YearReview() {
  const nav = useNavigate()
  const { data } = useApp()
  const photos = [...data.memories].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  useEffect(() => { log('year_review_opened') }, [])

  return (
    <Screen title="年度外出回顧" tab="settings" backFallback="/a/21" close="/a/21">
      <div className="n-year">
        <h2 className="n-year__title">2026 年和{data.pet.name || '毛孩'}的足跡</h2>
        <p className="n-year__sub">1–11 月・以下為示意資料</p>
        <div className="n-cards">
          <div className="n-card"><b>24</b><span>外出總次數</span></div>
          <div className="n-card"><b>86 km</b><span>外出總距離</span></div>
          <div className="n-card"><b>9</b><span>去過景點數</span></div>
          <div className="n-card n-card--hl"><b>大安 9 次</b><span>最常去：大安森林公園</span></div>
        </div>

        <h2 className="n-h">每月出遊趨勢（次）</h2>
        <div className="n-chart" role="img" aria-label={`每月出遊次數:${MONTHLY.map((n, i) => `${i + 1}月 ${n} 次`).join('、')}`}>
          {MONTHLY.map((n, i) => {
            const h = n * BAR_UNIT
            return (
              <div key={i} className="n-chart__col" aria-hidden>
                <span className="n-chart__val" style={{ top: 124 - h - 18 }}>{n}</span>
                <span className={`n-chart__bar ${i === MONTHLY.length - 1 ? 'is-now' : ''}`} style={{ height: h }} />
                <span className="n-chart__mon">{i + 1}月</span>
              </div>
            )
          })}
        </div>

        <h2 className="n-h">常去地點</h2>
        <StreetMap height={290} pins={PINS} badge="年度足跡・3 個常去地點"
          initialCenter={{ x: 318, y: 458 }} initialZoom={MAP_ZOOM} minZoom={MAP_ZOOM} />
        <div className="n-freq">
          {FREQUENT.map((f) => (
            <div key={f.name} className="n-freq__row">
              <span>{f.name}</span>
              <span className="n-freq__track" aria-hidden><i style={{ width: `${(f.count / FREQ_MAX) * 100}%` }} /></span>
              <span>{f.count} 次</span>
            </div>
          ))}
        </div>

        {photos.length > 0 && (
          <>
            <h2 className="n-h n-photos-h">照片回憶</h2>
            <div className="n-photos">
              {photos.map((m) => (
                <button key={m.id} type="button" className="n-photo" onClick={() => { log('memory_opened', { id: m.id, from: 'year_review' }); nav(`/a/16/${m.id}`) }}>
                  <img src={memoryThumb(m)} alt={m.tripTitle} />
                  <span>{Number(m.date.slice(5, 7))}/{Number(m.date.slice(8))} {m.tripTitle.slice(0, 2)}</span>
                </button>
              ))}
            </div>
          </>
        )}
        <Button variant="outline" className="n-btn-48" onClick={() => nav('/a/21')}>回到回憶總覽</Button>
      </div>
    </Screen>
  )
}
