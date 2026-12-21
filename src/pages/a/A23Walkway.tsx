import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { TripMap } from './ui'
import { placeOfTrip } from './places'
import { log } from '../../research/logger'

type Role = 'iris' | 'chris'
/** 圖層:第一個為已開啟(真實圖資或已規劃),其餘灰色「規劃中」(對應旅程地圖機會點) */
const LAYERS: Record<Role, string[]> = {
  iris: ['人行步道', '安靜綠蔭', '友善分級', '5 分鐘安靜備案'],
  chris: ['沿途休息站', '停車場', '備案景點', '店家規則'],
}
const CHECKPOINTS = [
  { title: '沿途休息站建議', tag: '機會點 S3', desc: '依行車時間與毛孩狀態，自動建議休息點', note: '可一鍵加入行程；資料尚未串接' },
  { title: '目的地停車與店家規則快查', tag: '機會點 S1', desc: '停車位置與入店規定（牽繩／入籠）合併顯示', note: '各景點頁已預留欄位；資料待查證' },
  { title: '即時備案景點', tag: '機會點 S4', desc: '目的地臨時不適合時，推薦同路線上的替代景點', note: '點選即可替換行程；資料尚未串接' },
]

/**
 * A23 路線人行步道資訊|Iris(步行/大眾運輸)2004:14865、路線檢查點|Chris(開車)4131:13003
 * 上方切換角色,圖層與下方清單一併更換;從 A08 進入時,開車預設 Chris,其他預設 Iris。
 */
export default function A23Walkway() {
  const nav = useNavigate()
  const { activeTrip } = useApp()
  const place = placeOfTrip(activeTrip.end)
  const [role, setRole] = useState<Role>(activeTrip.transport === '自行開車' ? 'chris' : 'iris')
  const w = place.walkway
  const pick = (r: Role) => { if (r !== role) { log('a23_role_switched', { role: r }); setRole(r) } }

  return (
    <Screen title="人行步道資訊" back backFallback="/a/08" close="/a/08" footer={
      <Button onClick={() => nav('/a/08')}>回到行程規劃</Button>
    }>
      <div className="stack" style={{ gap: 10 }}>
        <div className="a23-roles" role="tablist" aria-label="角色">
          <button type="button" role="tab" aria-selected={role === 'iris'} onClick={() => pick('iris')}>Iris・步行／大眾運輸</button>
          <button type="button" role="tab" aria-selected={role === 'chris'} onClick={() => pick('chris')}>Chris・開車</button>
        </div>
        <div className="a23-layers">
          {LAYERS[role].map((l, i) => (
            <span key={l} className={`a23-layer ${i === 0 ? 'is-on' : ''}`} aria-label={i === 0 ? `${l}（已開啟）` : `${l}（規劃中）`}>{l}</span>
          ))}
        </div>
      </div>
      <TripMap place={place} variant="route" height={260} badge="綠色虛線＝人行步道" walkway={role === 'iris'} />
      {role === 'iris' ? (
        <section className="stack" style={{ gap: 8 }}>
          {w ? (
            <>
              <h2 className="a-h15">逐段狀況（步行約 {place.km} 公里・約 {w.minutes} 分鐘）</h2>
              {w.segments.map((s) => (
                <div key={s.road} className="a-segment">
                  <div className="row row--between">
                    <b>{s.road}</b>
                    <span className="a-walk-tag">有人行步道</span>
                  </div>
                  <span className="a-segment__meta">約 {s.meters} 公尺・圖資顯示約 {s.percent}% 路段旁有步道</span>
                  <span className="a-segment__note">{s.note}</span>
                </div>
              ))}
            </>
          ) : (
            <p className="a-remind a-remind--plain">{place.map ? '此路線尚無逐段人行步道資料，請參考地圖上的綠色虛線。' : '此路線為示意，尚無逐段人行步道資料。'}</p>
          )}
          <p className="a-remind a-remind--plain">步道寬度、施工與路面溫度未包含在圖資中，出發前請以現場為準。（圖資：OpenStreetMap） 灰色圖層為規劃中（對應旅程地圖機會點），資料尚未串接。</p>
        </section>
      ) : (
        <section className="stack" style={{ gap: 8 }}>
          <h2 className="a-h15">出發前與沿途檢查點（規劃中）</h2>
          {CHECKPOINTS.map((c) => (
            <div key={c.title} className="a-segment">
              <div className="row row--between">
                <b>{c.title}</b>
                <span className="a-walk-tag">{c.tag}</span>
              </div>
              <span className="a-segment__meta">{c.desc}</span>
              <span className="a-segment__note">{c.note}</span>
            </div>
          ))}
        </section>
      )}
    </Screen>
  )
}
