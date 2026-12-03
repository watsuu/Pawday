import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon } from '../../components/Icon'
import { useApp } from '../../store/AppData'
import { CallOverlay } from './BOverlay'
import thumb1 from '../../assets/b/b05-hospital-1.png'
import thumb2 from '../../assets/b/b05-hospital-2.png'
import thumb3 from '../../assets/b/b05-hospital-3.png'
import { log } from '../../research/logger'
import './b.css'

const HOSPITALS = [
  { name: '動物醫院', distance: '1.2 km', thumb: thumb1 },
  { name: '動物醫院', distance: '2.5 km', thumb: thumb2 },
  { name: '動物醫院', distance: '3.1 km', thumb: thumb3 },
]

/** B05 緊急求救(新增)(52:1419) — 點醫院卡片 → B08;電話 → Overlay 撥打電話 → B07;一鍵叫車 → C03 */
export default function B05Emergency() {
  const nav = useNavigate()
  const { setRideDraft } = useApp()
  const [callOpen, setCallOpen] = useState(false)

  return (
    <Screen title="緊急求救" tab="help">
      <div className="b-body b05-body">
        <h2 className="b-subtitle">附近動物醫院</h2>
        <ul className="b-panels b05-list">
          {HOSPITALS.map((h) => (
            <li key={h.distance} className="b05-card" onClick={() => { log('hospital_selected', { name: h.name, distance: h.distance }); nav('/b/08') }}>
              <img className="b05-card__thumb" src={h.thumb} alt="" />
              <div className="b05-card__info">
                <a href="#/b/08" className="b-card-title b05-card__link" onClick={(e) => { e.stopPropagation(); log('hospital_selected', { name: h.name, distance: h.distance }) }}>{h.name}</a>
                <span className="b-card-text">{h.distance}・營業中</span>
                <span className="b05-card__rating">★4.8</span>
              </div>
              <button type="button" className="b05-call" aria-label={`撥打電話給${h.name}（${h.distance}）`}
                onClick={(e) => { e.stopPropagation(); log('call_dialog_opened', { name: h.name, distance: h.distance }); setCallOpen(true) }}>
                <Icon name="phone" size={22} />電話
              </button>
            </li>
          ))}
        </ul>
        <Button className="b05-ride" icon="car" onClick={() => {
          log('ride_to_hospital', { from: 'B05' })
          setRideDraft({ purpose: '就醫', to: '動物醫院（1.2 km）', from: '目前位置' })
          nav('/c/03')
        }}>一鍵叫車前往附近醫院</Button>
      </div>
      <CallOverlay open={callOpen} onClose={() => setCallOpen(false)} onCall={(name) => { log('call_started', { target: name }); setCallOpen(false); nav('/b/07', { state: { name } }) }} />
    </Screen>
  )
}
