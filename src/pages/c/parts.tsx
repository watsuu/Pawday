import type { ReactNode } from 'react'
import { StreetMap } from '../../components/StreetMap'
import type { Trip } from './maps'
import { WIDE_ZOOM } from './maps'
import mapWide from '../../assets/c/map-wide.jpg'
import './c.css'
import toggleOn from '../../assets/c/toggle-on.svg'
import toggleOff from '../../assets/c/toggle-off.svg'
import avatar from '../../assets/c/driver-avatar.svg'
import carPhoto from '../../assets/c/driver-car.svg'

/** 搜尋元件「開關」變體:分隔線色底 + 開關 icon(71:653 / 52:168) */
export function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="c-toggle-row" onClick={() => onChange(!checked)}>
      <span>{label}</span>
      <img src={checked ? toggleOn : toggleOff} alt="" />
    </button>
  )
}

/** 司機資訊卡(C08 已抵達 512:2528 / C10 495:2739) */
export function DriverCard({ status, rows, car }: { status?: string; rows: [string, ReactNode][]; car?: boolean }) {
  return (
    <div className="c-driver">
      {status && <span className="c-pill">{status}</span>}
      <div className="c-driver__head">
        <img src={avatar} alt="陳志明 司機的大頭貼" />
        <div className="c-flow" style={{ gap: 4, alignItems: 'flex-start' }}>
          <span className="c-driver__name">陳志明 司機</span>
          <span className="c-pill c-pill--sm">✓ 寵物友善認證司機</span>
          <span className="c-driver__stat">★ 4.9・已完成 328 趟・服務寵物 152 次</span>
        </div>
      </div>
      <hr />
      {car && (
        <div className="c-driver__car">
          <img src={carPhoto} alt="車輛照片" />
          <div className="c-flow" style={{ gap: 2 }}>
            <span className="c-plate-label">車牌</span>
            <span className="c-plate">ABC-1234</span>
            <span className="c-driver__stat">白色 Toyota Sienna</span>
          </div>
        </div>
      )}
      {rows.map(([k, v]) => <div key={k} className="c-row"><span>{k}</span><span>{v}</span></div>)}
    </div>
  )
}

/**
 * R1 / R2 的地圖(⑨ 地圖 / 叫車 R1・R2 華山草原・古亭河濱公園):範圍較大的 OpenStreetMap 圖層
 * 疊在 StreetMap 上(座標見 maps.ts),路線畫在該圖層之上。比例尺隨圖層不同,故不顯示共用比例尺。
 */
export function TripMap({ trip, height, badge }: { trip: Trip; height: number; badge: ReactNode }) {
  return (
    <StreetMap className="c-wide-map" height={height} style={{ borderRadius: 8 }} badge={badge} scale={false}
      initialCenter={trip.center} initialZoom={WIDE_ZOOM} minZoom={WIDE_ZOOM} maxZoom={WIDE_ZOOM * 2} pins={trip.pins}>
      <img className="c-wide-map__img" src={mapWide} width={850} height={850} alt="" draggable={false} />
      <svg className="street-map__route" viewBox="0 0 850 850" width={850} height={850} aria-hidden>
        <polyline points={trip.route.map((p) => `${p.x},${p.y}`).join(' ')} vectorEffect="non-scaling-stroke" />
      </svg>
    </StreetMap>
  )
}

/** R1 / R2 資訊框(灰底,標籤 Bold 12 + 內容 Regular 12/18) */
export function InfoBox({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="c-info-box">
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  )
}
