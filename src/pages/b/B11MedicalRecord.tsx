import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { uid, useApp } from '../../store/AppData'
import { fullName, hospitalOf } from './hospitals'
import { InfoTable } from './parts'
import { usePetLabel } from './usePetLabel'
import { log } from '../../research/logger'
import './b.css'

/**
 * B11 就醫紀錄 (2004:12268 安心、2004:12271 森活、2004:12274 晴天) — /b/11/:hospital
 * ① 補充寵物狀況紀錄 → B04 ② 完成，回到主頁 → A01(存成一筆健康紀錄);返回 → B10;✕ → A01
 */
export default function B11MedicalRecord() {
  const nav = useNavigate()
  const { update, showToast } = useApp()
  const h = hospitalOf(useParams().hospital)
  const pet = usePetLabel()
  const [notes, setNotes] = useState('')

  const save = () => {
    log('medical_record_saved', { hospital: h.id, textLength: notes.length })
    update((d) => ({
      ...d,
      reports: [{ id: uid(), tripTitle: `就醫紀錄・${fullName(h)}`, createdAt: new Date().toISOString(), checks: [], text: notes, photos: [] }, ...d.reports],
    }))
    showToast('已儲存就醫紀錄')
    nav('/')
  }

  return (
    <Screen title="就醫紀錄" close onBack={() => nav(`/b/10/${h.id}`)} footer={
      <>
        <Button variant="outline" onClick={() => { log('medical_record_to_report', { hospital: h.id }); nav('/b/04') }}>補充寵物狀況紀錄</Button>
        <Button onClick={save}>完成，回到主頁</Button>
      </>
    }>
      <div className="b-body b11-body">
        <p className="b-caption">已為你帶入本次就醫地點</p>
        <InfoTable rows={[
          ['醫院', fullName(h)],
          ['地址', h.address],
          ['電話', h.phone],
          ['日期', '今天'],
          ['寵物', pet],
        ]} />
        <label className="b08-h b11-label" htmlFor="b11-notes">症狀與醫囑</label>
        <textarea id="b11-notes" className="b11-notes" value={notes} maxLength={500}
          placeholder="點此記錄症狀、用藥與回診時間…" onChange={(e) => setNotes(e.target.value)} />
      </div>
    </Screen>
  )
}
