import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Section } from '../../components/Display'
import { Select, TextField } from '../../components/Fields'
import { Calendar, formatDate, TimeWheel } from '../../components/Pickers'
import { useApp } from '../../store/AppData'

const RETURNS = ['不需要回程', '15:00', '16:00', '17:00', '18:00', '19:00']

/** C05 預約接送時間(新增)(52:1754) */
export default function C05Schedule() {
  const nav = useNavigate()
  const { data, setRideDraft } = useApp()
  const r = data.rideDraft
  const [date, setDate] = useState(r?.scheduledAt?.slice(0, 10) ?? '2026-11-29')
  const [time, setTime] = useState(r?.scheduledAt?.slice(11) ?? '13:00')
  const [ret, setRet] = useState(r?.returnTime ?? '不需要回程')

  const next = () => {
    setRideDraft({ scheduledAt: `${date} ${time}`, returnTime: ret })
    nav('/c/04?mode=reserve')
  }

  return (
    <Screen title="預約接送時間" footer={<Button onClick={next}>確認時間:{formatDate(date)} {time}</Button>}>
      <TextField label="目的地" icon="pin" value={r?.to ?? ''} placeholder="輸入目的地" onChange={(to) => setRideDraft({ to })} />
      <Section title="接送日期"><Calendar value={date} onChange={setDate} /></Section>
      <Section title="接送時間" action={<span className="text-label text-secondary">上下滑動</span>}>
        <TimeWheel value={time} onChange={setTime} />
      </Section>
      <Select label="回程時間" icon="clock" value={ret} options={RETURNS} onChange={setRet} />
    </Screen>
  )
}
