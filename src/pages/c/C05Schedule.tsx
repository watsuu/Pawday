import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Select } from '../../components/Fields'
import { Calendar, TimeWheel } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { ToggleRow } from './parts'
import { log } from '../../research/logger'

const NO_RETURN = '不需要回程'
const RETURNS = ['15:00', '16:00', '17:00', '18:00', '19:00']

/** C05 預約接送時間(新增)(52:1754) — ① 確認預約,開始選擇車種 → C04(預約時間存於 rideDraft) */
export default function C05Schedule() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft
  const [date, setDate] = useState(r?.scheduledAt?.slice(0, 10) ?? '2026-11-29')
  const [time, setTime] = useState(r?.scheduledAt?.slice(11) ?? '13:00')
  const [ret, setRet] = useState(r?.returnTime && r.returnTime !== NO_RETURN ? r.returnTime : '')
  const [needReturn, setNeedReturn] = useState(!!ret)

  const next = () => {
    log('reserve_confirmed', { date, time, return: needReturn && ret ? ret : false })
    setRideDraft({ scheduledAt: `${date} ${time}`, returnTime: needReturn && ret ? ret : NO_RETURN })
    nav('/c/04')
  }

  return (
    <Screen title="預約接送時間" close footer={<Button icon="calendar" onClick={next}>確認預約，開始選擇車種</Button>}>
      <div className="c-flow" style={{ paddingTop: 5 }}>
        <h2 className="c-subtitle">接送日期</h2>
        <div className="c-cal"><Calendar value={date} onChange={(v) => { log('reserve_date_set', { date: v }); setDate(v) }} /></div>
        <h2 className="c-subtitle" style={{ marginTop: 16 }}>接送時間</h2>
        <div className="c-wheel">
          <TimeWheel value={time} onChange={(v) => { log('reserve_time_set', { time: v }); setTime(v) }} />
          <span className="c-wheel__hint">上下滑動</span>
        </div>
        <div className="c-flow" style={{ marginTop: 16, gap: 15 }}>
          <ToggleRow label="需要回程接送" checked={needReturn} onChange={(v) => { log('reserve_return_toggled', { on: v }); setNeedReturn(v); if (!v) setRet('') }} />
          <div className="c-outline-select">
            <Select value={needReturn ? ret : ''} options={RETURNS} placeholder="回程時間"
              renderOption={(o) => `回程時間 ${o}`} onChange={(v) => { setRet(v); setNeedReturn(true) }} />
          </div>
        </div>
      </div>
    </Screen>
  )
}
