import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { CATEGORY_IDS, PLACE_CATEGORIES, type PlaceCategory } from '../../data/routes'
import './a.css'
import './plan.css'
import { log } from '../../research/logger'

/** A04 探索景點選單 (223:1832)— 分類單選,確認 → 該分類的 A05(公園綠地 = 大安森林公園) */
export default function A04Explore() {
  const nav = useNavigate()
  const [sel, setSel] = useState<PlaceCategory | null>(null)
  const pick = (c: PlaceCategory) => {
    log('category_selected', { category: c, on: sel !== c })
    setSel(sel === c ? null : c)
  }

  const confirm = () => {
    if (!sel) { log('categories_confirm_blocked'); return }
    log('categories_confirmed', { categories: [sel] })
    nav(`/a/05/${CATEGORY_IDS[sel]}`)
  }

  return (
    <Screen title="探索景點選單" back backFallback="/a/03" close="/a/01" footer={
      sel ? <Button onClick={confirm}>確認</Button>
        : <button type="button" className="a-btn-disabled" aria-disabled onClick={confirm}>請先選擇一個分類</button>
    }>
      <section className="stack" style={{ gap: 25 }}>
        <h2 className="text-title-sm">景點分類</h2>
        <div className="stack" role="radiogroup" aria-label="景點分類" style={{ gap: 12 }}>
          {PLACE_CATEGORIES.map((c) => (
            <button key={c} type="button" role="radio" className="a-cat ap-cat" aria-checked={sel === c} aria-pressed={sel === c} onClick={() => pick(c)}>
              {c}
            </button>
          ))}
        </div>
      </section>
    </Screen>
  )
}
