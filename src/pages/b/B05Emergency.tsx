import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { FILTERS, fullName, HOSPITALS, matchesFilter, NEAREST, type Filter } from './hospitals'
import { log } from '../../research/logger'
import './b.css'

/**
 * B05 緊急求救 (52:1419) — 醫院清單元件 2004:12495(依寵物篩選)
 * ① 醫院卡 → B08 該醫院 ② 電話 → B07 該醫院 ③ 一鍵叫車前往最近的醫院 → B09 安心;返回 / ✕ → B02
 */
export default function B05Emergency() {
  const nav = useNavigate()
  const [filter, setFilter] = useState<Filter>('全部')
  const list = HOSPITALS.filter((h) => matchesFilter(h, filter))

  return (
    <Screen title="緊急求救" tab="help" close="/b/02" onBack={() => nav('/b/02')}>
      <div className="b-body b05-body">
        <h2 className="b05-title">附近動物醫院</h2>
        <p className="b-caption b05-caption" id="b05-filter">我的寵物是（篩選可看診醫院）</p>
        <div className="b05-filters" role="group" aria-labelledby="b05-filter">
          {FILTERS.map((f) => (
            <button key={f} type="button" className="b-tag" aria-pressed={filter === f}
              onClick={() => { setFilter(f); log('hospital_filter', { species: f, results: HOSPITALS.filter((h) => matchesFilter(h, f)).length }) }}>
              {f}
            </button>
          ))}
        </div>
        <ul className="b05-list">
          {list.map((h) => (
            <li key={h.id} className="b05-card" onClick={() => { log('hospital_selected', { hospital: h.id, distance: h.distance }); nav(`/b/08/${h.id}`) }}>
              <img className="b05-card__thumb" src={h.photo} alt="" />
              <div className="b05-card__info">
                <a href={`#/b/08/${h.id}`} className="b05-card__name" onClick={(e) => { e.stopPropagation(); log('hospital_selected', { hospital: h.id, distance: h.distance }) }}>{fullName(h)}</a>
                <span className="b05-card__meta">約 {h.distance}・★ {h.rating}</span>
                <span className={`b05-card__er ${h.emergencyAlert ? 'is-alert' : ''}`}>{h.emergency}</span>
                <span className="b05-card__animals">可看：{h.animals.join('、')}</span>
              </div>
              <button type="button" className="b-tag b05-call" aria-label={`撥打電話給${fullName(h)}`}
                onClick={(e) => { e.stopPropagation(); log('call_started', { target: h.id, from: 'B05' }); nav(`/b/07/${h.id}`) }}>
                電話
              </button>
            </li>
          ))}
        </ul>
        <p className="b-note">{list.length} 家・資料與照片僅為示意，就醫前請先電話確認</p>
        <Button className="b-btn-red b05-ride" onClick={() => { log('ride_to_hospital', { from: 'B05', hospital: NEAREST }); nav(`/b/09/${NEAREST}`) }}>
          一鍵叫車前往最近的醫院
        </Button>
      </div>
    </Screen>
  )
}
