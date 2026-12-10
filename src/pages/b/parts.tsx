import type { ReactNode } from 'react'
import { StreetMap } from '../../components/StreetMap'
import { fullName, ME, type Hospital } from './hospitals'

/** 醫院地圖(地圖區 可拖曳・可縮放):我 → 醫(黃線為建議路線) */
export function HospitalMap({ hospital, height, badge }: { hospital: Hospital; height: number; badge: ReactNode }) {
  return (
    <StreetMap
      className="b-map"
      height={height}
      badge={badge}
      initialCenter={hospital.map.center}
      route={hospital.map.route}
      pins={[
        { ...ME, text: '我', label: '目前位置' },
        { ...hospital.map.hospital, text: '醫', label: fullName(hospital), tone: 'accent' },
      ]}
    />
  )
}

/** 灰底兩欄資訊表(B08 營業時間、B09–B11 明細) */
export function InfoTable({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="b-info">
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  )
}
