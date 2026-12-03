import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, Section } from '../../components/Display'
import { Select, TextArea } from '../../components/Fields'
import { CheckItem, PhotoUploader } from '../../components/Pickers'
import { uid, useApp } from '../../store/AppData'

const CHECKS = ['精神/活動力', '食慾與飲水', '排便/排尿', '呼吸/體溫']

/** B04 寵物狀況回報記錄 (52:1374) */
export default function B04Report() {
  const nav = useNavigate()
  const { data, update, showToast } = useApp()
  const tripOptions = [
    ...data.trips.map((t) => `${t.date ? `${t.date.slice(5).replace('-', '/')} ` : ''}${t.title}`),
    ...data.memories.map((m) => `${m.date.slice(5).replace('-', '/')} ${m.tripTitle}`),
    '其他(不在行程中)',
  ]
  const [trip, setTrip] = useState(tripOptions[0])
  const [checks, setChecks] = useState(CHECKS.map((label) => ({ label, checked: false, note: '' })))
  const [text, setText] = useState('')
  const [photos, setPhotos] = useState<string[]>([])

  const save = () => {
    update((d) => ({ ...d, reports: [{ id: uid(), tripTitle: trip, createdAt: new Date().toISOString(), checks, text, photos }, ...d.reports] }))
    showToast('已儲存狀況紀錄,就醫時可出示給醫生')
    nav('/b/02')
  }

  return (
    <Screen title="寵物狀況回報" tab="help" footer={<Button onClick={save} disabled={!checks.some((c) => c.checked) && !text}>儲存紀錄</Button>}>
      <Select label="選擇行程" value={trip} options={tripOptions} onChange={setTrip} />
      <Section title="健康檢查項目" action={<span className="text-label text-secondary">勾選有異狀的項目</span>}>
        {checks.map((c, i) => (
          <div key={c.label} className="stack" style={{ gap: 4 }}>
            <CheckItem label={c.label} checked={c.checked} onChange={(v) => setChecks(checks.map((x, j) => (j === i ? { ...x, checked: v } : x)))} />
            {c.checked && (
              <input className="field__control text-body" placeholder="描述狀況,例如:走路一跛一跛" value={c.note}
                onChange={(e) => setChecks(checks.map((x, j) => (j === i ? { ...x, note: e.target.value } : x)))} />
            )}
          </div>
        ))}
      </Section>
      <TextArea label="文字記錄" value={text} placeholder="發生時間、經過、做了哪些處理…" onChange={setText} />
      <Section title="照片上傳"><PhotoUploader photos={photos} onChange={setPhotos} /></Section>
      {data.reports.length > 0 && (
        <Section title="過去紀錄">
          {data.reports.slice(0, 3).map((r) => (
            <Card key={r.id} muted>
              <span className="text-label">{new Date(r.createdAt).toLocaleString('zh-TW', { dateStyle: 'short', timeStyle: 'short' })}・{r.tripTitle}</span>
              <span className="text-body text-secondary">{r.checks.filter((c) => c.checked).map((c) => c.label).join('、') || '無勾選項目'}{r.text && `・${r.text}`}</span>
            </Card>
          ))}
        </Section>
      )}
    </Screen>
  )
}
