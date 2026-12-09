import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { useApp } from '../../store/AppData'
import { log } from '../../research/logger'
import './b.css'
import { custom } from '../../images/slots'

const NAME = '安心動物醫院'
const INFO: [string, string][] = [
  ['急診時段', '24 小時（夜間另收急診費）'],
  ['可看診', '犬・貓・兔'],
  ['停車', '醫院地下 B1，可停 6 台'],
]
/** 示意插圖的窗戶位置(相對建築左上角) */
const WINDOWS = [[14, 28], [140, 28], [14, 62], [56, 62], [98, 62], [140, 62]]

/** B08 醫院資訊(新增)(520:6436) — ① 撥打電話 → B07 ② 一鍵叫車前往此醫院 → C03 */
export default function B08Hospital() {
  const nav = useNavigate()
  const { setRideDraft } = useApp()
  return (
    <Screen title="醫院資訊" tab="help">
      <div className="b-body b08-body">
        <div className="b08-head">
          <h2 className="text-title-xl">{NAME}</h2>
          <p className="text-body">台北市大安區和平東路二段 100 號・距離 1.2 km</p>
          <p className="text-body">24 小時急診・犬貓專科・院內有停車位</p>
        </div>
        <div className="b08-actions">
          <Button size="sm" variant="outline" icon="phone" className="b08-call" onClick={() => { log('call_started', { target: NAME }); nav('/b/07', { state: { name: '動物醫院（1.2 km）' } }) }}>撥打電話</Button>
        </div>
        {custom('B08-1') ? (
          <div className="b08-illust" role="img" aria-label="醫院照片" style={{ background: `url(${custom('B08-1')}) center / cover no-repeat` }} />
        ) : (
        <div className="b08-illust" role="img" aria-label="醫院（示意插圖）">
          <span className="b08-illust__grass" />
          <span className="b08-illust__building" />
          <span className="b08-illust__roof" />
          {WINDOWS.map(([x, y]) => (
            <span key={`${x}-${y}`} className="b08-illust__win" style={{ left: `calc(50% - 90px + ${x}px)`, top: 30 + y }} />
          ))}
          <span className="b08-illust__door" />
          <span className="b08-illust__sign" />
          <span className="b08-illust__cross-v" />
          <span className="b08-illust__cross-h" />
        </div>
        )}
        <dl className="b08-info">
          {INFO.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="b08-review">
          <p className="b08-review__stars">★★★★★ 4.8</p>
          <p className="b08-review__text">「半夜急診也很快處理，醫師很有耐心解釋狀況。」</p>
        </div>
        <Button variant="outline" icon="route" className="b08-ride" onClick={() => {
          log('ride_to_hospital', { from: 'B08' })
          setRideDraft({ purpose: '就醫', to: `${NAME}（和平東路二段 100 號）`, from: '目前位置' })
          nav('/c/03')
        }}>一鍵叫車前往此醫院</Button>
      </div>
    </Screen>
  )
}
