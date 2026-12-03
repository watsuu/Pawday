import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { PLACES } from '../../store/seed'
import './a.css'
import { log } from '../../research/logger'

/** Figma 景點分類 495:2602 → seed 景點類別 */
const CATEGORIES: [string, string | null][] = [
  ['動物醫院', '動物醫院'],
  ['公園綠地', '公園綠地'],
  ['寵物友善餐廳', '寵物餐廳'],
  ['寵物用品店', '寵物用品'],
  ['戶外步道', '河濱步道'],
  ['室內展館', null],
]

/** A04 探索景點選單 (223:1832) — 分類可多選,確認 → A05 */
export default function A04Explore() {
  const nav = useNavigate()
  const [sel, setSel] = useState<string[]>([])
  const toggle = (c: string) => {
    log('category_selected', { category: c, on: !sel.includes(c) })
    setSel((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]))
  }

  const confirm = () => {
    const cats = CATEGORIES.filter(([c]) => sel.includes(c)).map(([, k]) => k)
    const place = PLACES.find((p) => cats.includes(p.category)) ?? PLACES[0]
    log('categories_confirmed', { categories: sel })
    nav(`/a/05/${place.id}`)
  }

  return (
    <Screen title="探索景點選單" footer={<Button onClick={confirm}>確認</Button>}>
      <section className="stack" style={{ gap: 25 }}>
        <h2 className="text-title-sm">景點分類</h2>
        <div className="stack" style={{ gap: 12 }}>
          {CATEGORIES.map(([c]) => {
            const on = sel.includes(c)
            return (
              <button key={c} type="button" className="a-cat" aria-pressed={on} onClick={() => toggle(c)}>
                {c}<span className="a-cat__check">{on ? '✓' : ''}</span>
              </button>
            )
          })}
        </div>
      </section>
    </Screen>
  )
}
