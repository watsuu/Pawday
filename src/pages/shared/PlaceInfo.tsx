import type { ReactNode } from 'react'
import type { Place } from '../../store/types'
import { PLACE_COPY, starText } from '../a/ui'
import daanImg from '../../assets/a/place-daan.jpg'

/** 景點照片(Figma 只有大安森林公園有實際照片) */
const PHOTOS: Record<string, { src: string; credit: string }> = {
  daan: { src: daanImg, credit: '照片：Wikimedia Commons' },
}

/** A05 目的地資訊版型 (223:1851):名稱/地址/設備 → 動作 → 照片 → 停車/攜帶 → 評價 */
export function PlaceInfo({ place, actions, rows }: { place: Place; actions?: ReactNode; rows: [string, string][] }) {
  const copy = PLACE_COPY[place.id]
  const photo = PHOTOS[place.id]
  return (
    <>
      <div className="stack" style={{ gap: 4 }}>
        <h2 style={{ font: '700 22px/normal var(--font-family)' }}>{place.name}</h2>
        <span className="text-body">{place.address}</span>
        <span className="text-body text-secondary">{copy?.facilities ?? place.facilities.join('・')}</span>
      </div>
      {actions && <div className="a-chips" style={{ gap: 12 }}>{actions}</div>}
      <div className="a-place-photo" role="img" aria-label={`${place.name}照片`} style={photo ? { backgroundImage: `url(${photo.src})` } : undefined}>
        {photo && <span className="a-place-photo__credit">{photo.credit}</span>}
      </div>
      <div className="a-info-box">
        {rows.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}
      </div>
      <div className="a-review">
        <span className="a-review__stars">{starText(place.rating)} {place.rating.toFixed(1)}</span>
        <p className="text-body">「{copy?.review ?? place.review}」</p>
      </div>
    </>
  )
}
