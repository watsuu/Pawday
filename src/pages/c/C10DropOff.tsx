import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Card, InfoRows, Section } from '../../components/Display'
import { TextArea } from '../../components/Fields'
import { StarRating } from '../../components/Pickers'
import { useApp } from '../../store/AppData'
import { DriverHead } from './DriverHead'

/** C10 下車 (52:1999) */
export default function C10DropOff() {
  const nav = useNavigate()
  const { data, update, showToast } = useApp()
  const ride = [...data.rides].reverse().find((r) => r.status === 'riding')
  const [rating, setRating] = useState(0)
  const [feedback, setFeedback] = useState('')

  const finish = () => {
    if (ride) update((d) => ({ ...d, rides: d.rides.map((r) => (r.id === ride.id ? { ...r, status: 'done', rating, feedback } : r)) }))
    showToast(rating ? '感謝你的評分!' : '已完成本次乘車')
    nav('/', { replace: true })
  }

  return (
    <Screen title="已抵達" back={false} footer={<Button onClick={finish}>{rating ? '送出評分' : '完成'}</Button>}>
      <Card>
        <DriverHead />
        <InfoRows rows={[
          ['車輛', 'Toyota Sienna・白色・可放中型外出籠'],
          ['車牌', 'ABC-1234'],
          ['本次行程', `${ride?.from.split('(')[0] ?? '家'} → ${ride?.to.split('(')[0] ?? '大安森林公園'}・4.2 km・18 分鐘`],
          ['付款', `${ride?.payment || '信用卡'}・NT$ ${ride?.price || 420}`],
        ]} />
      </Card>
      <Section title="為這次乘車評分">
        <div style={{ alignSelf: 'center' }}><StarRating value={rating} onChange={setRating} size={40} /></div>
      </Section>
      <TextArea label="填寫回饋" value={feedback} placeholder="司機服務、車內環境、毛孩狀況…" onChange={setFeedback} />
      <span className="text-label text-secondary center">送出後將回到首頁</span>
    </Screen>
  )
}
