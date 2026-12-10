import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/Layout'
import { Button } from '../../components/Buttons'
import { Icon, type IconName } from '../../components/Icon'
import { log } from '../../research/logger'
import './new.css'

/** 依 Figma prototype(A18 2003:8176)的連結:醫院 → B05(52:1419)、專車 → C02(52:1582)、返程 → A08(223:1940)、維持 → A12(2003:8742) */
const OPTIONS: { key: string; icon: IconName; title: string; desc: string; to: string; danger?: boolean }[] = [
  { key: 'hospital', icon: 'hospital', title: '寵物不舒服：去動物醫院', desc: '查看附近醫院、可看診物種，一鍵叫車', to: '/b/05', danger: true },
  { key: 'rain_ride', icon: 'car', title: '下大雨：改搭寵物友善專車', desc: '不用走路，從目前位置叫車', to: '/c/02' },
  { key: 'go_home', icon: 'home', title: '想早點回家：規劃返程', desc: '回到行程規劃選擇返程路線', to: '/a/08' },
]

/** A18 替代路線(2003:8176) */
export default function A18AltRoute() {
  const nav = useNavigate()
  const pick = (option: string, to: string) => { log('alt_route_selected', { option }); nav(to) }

  return (
    <Screen title="替代路線" close="/a/12" footer={
      <Button variant="outline" onClick={() => pick('keep_route', '/a/12')}>維持原路線，繼續導航</Button>
    }>
      <div>
        <section className="n-howto">
          <h2>怎麼用？</h2>
          <ol>
            <li>1. 看下面三個選項，依目前狀況挑一個</li>
            <li>2. 點選後會直接帶你到對應的叫車或醫院清單</li>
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
