import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon, type IconName } from '../../components/Icon'
import { log } from '../../research/logger'
import './new.css'

/** 規格 §A:醫院 → B05、避雨 → A04(找室內友善景點)、返程 → A08;維持原路線 → 回上一頁 */
const OPTIONS: { key: string; icon: IconName; title: string; desc: string; to: string; danger?: boolean }[] = [
  { key: 'hospital', icon: 'hospital', title: '寵物不舒服：去動物醫院', desc: '查看附近醫院、可看診物種，一鍵導航', to: '/b/05', danger: true },
  { key: 'rain_shelter', icon: 'car', title: '下大雨：先找地方避雨', desc: '查看附近的室內寵物友善景點', to: '/a/04' },
  { key: 'go_home', icon: 'home', title: '想早點回家：規劃返程', desc: '回到行程規劃選擇返程路線', to: '/a/08' },
]

/** A18 替代路線(2003:8176) */
export default function A18AltRoute() {
  const nav = useNavigate()
  const pick = (option: string, to: string) => { log('alt_route_selected', { option }); nav(to) }
  const keep = () => {
    log('alt_route_selected', { option: 'keep_route' })
    if ((window.history.state?.idx ?? 0) > 0) nav(-1)
    else nav('/a/12')
  }

  return (
    <Screen title="替代路線" backFallback="/a/12" close="/a/12" footer={
      <Button variant="outline" onClick={keep}>維持原路線，繼續導航</Button>
    }>
      <div>
        <section className="n-howto">
          <h2>怎麼用？</h2>
          <ol>
            <li>1. 看下面三個選項，依目前狀況挑一個</li>
            <li>2. 點選後會直接帶你到對應的景點或醫院清單</li>
            <li>3. 不想改路線，按「維持原路線」</li>
          </ol>
        </section>
        <div className="n-rows">
          {OPTIONS.map((o) => (
            <button key={o.key} type="button" className={`n-row ${o.danger ? 'n-row--danger' : ''}`} onClick={() => pick(o.key, o.to)}>
              <Icon name={o.icon} />
              <span className="n-row__body">
                <span className="n-row__title">{o.title}</span>
                <span className="n-row__desc">{o.desc}</span>
              </span>
              <span className="n-row__chev" aria-hidden>›</span>
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
